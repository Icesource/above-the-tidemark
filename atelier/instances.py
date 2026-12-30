from kit import *
library=collection('80    ·    物种与石样   /   Source specimens')
def exclude_library():
    bpy.context.view_layer.layer_collection.children[library.name].exclude=True
class Scatter:
    """Editable species, positions and variation. No linked dependencies."""
    def __init__(self,name):
        self.c=collection(name,library)
        self.name=name
        self.entries=[]
        self.gn=None
    def nodes(self):
        if self.gn:return self.gn
        t=bpy.data.node_groups.new('Distribute    /    '+self.name,'GeometryNodeTree')
        t.is_modifier=True
        for direction in ('INPUT','OUTPUT'):
            t.interface.new_socket(name='Geometry',in_out=direction,socket_type='NodeSocketGeometry')
        stride=t.interface.new_socket(name='Viewport stride',in_out='INPUT',socket_type='NodeSocketInt')
        stride.min_value=1;stride.max_value=200
        stride.default_value=next((v for k,v in [('樟与松',24),('Festuca',8),('Fallen',6),('Columnar',4),('Bloom',3),('Gorse',13)] if self.name.startswith(k)),1)
        stride.description='视口每 N 株显示一株，设为 1 查看全部。不会减少最终渲染的实例。'
        g=Graph(t)
        def attr(name,kind):return g.node('GeometryNodeInputNamedAttribute',data_type=kind,inputs={0:name}).outputs[0]
        src=g.node('GeometryNodeCollectionInfo',inputs={0:self.c,1:True,2:True})
        rot=g.node('FunctionNodeEulerToRotation',inputs={0:attr('Turn','FLOAT_VECTOR')})
        inputs=g.node('NodeGroupInput').outputs
        viewport=g.node('GeometryNodeIsViewport').outputs[0]
        index=g.node('GeometryNodeInputIndex').outputs[0]
        reduced=g.math('LESS_THAN',g.math('MODULO',index,inputs[1]),.5)
        show=g.node('GeometryNodeSwitch','Preview only',input_type='BOOLEAN',inputs={0:viewport,1:True,2:reduced}).outputs[0]
        a=g.node('GeometryNodeInstanceOnPoints',inputs={0:inputs[0],1:show,2:src.outputs[0],3:True,4:attr('Species','INT'),5:rot.outputs[0],6:attr('Growth','FLOAT_VECTOR')})
        out=g.node('NodeGroupOutput',inputs={0:a.outputs[0]});g.layout(out)
        self.gn=t
        return t
    def place(self,p,size,r,index):
        if isinstance(size,(float,int)):size=(size,)*3
        if isinstance(r,(float,int)):r=(0.,0.,r)
        self.entries.append((*p,*size,*r,index))
    def flush(self,name,c):
        if not self.entries:return
        a=np.array(self.entries,dtype='f')
        m=bpy.data.meshes.new(name)
        m.vertices.add(len(a));m.vertices.foreach_set('co',a[:,:3].ravel())
        m.attributes.new('Growth','FLOAT_VECTOR','POINT').data.foreach_set('vector',a[:,3:6].ravel())
        m.attributes.new('Turn','FLOAT_VECTOR','POINT').data.foreach_set('vector',a[:,6:9].ravel())
        m.attributes.new('Species','INT','POINT').data.foreach_set('value',a[:,9].astype('i'))
        m.update()
        o=obj(name,m,c)
        o.modifiers.new(self.name,'NODES').node_group=self.nodes()
        self.entries=[]
        return o

def split_rock(r,flats=1,steep=1):
    """Convex rock cut by planes of bedding and fracture. Unit half axes."""
    box=Batch()
    box.box((0,0,0),(2,2,2))
    polygons=[[V(box.v[j]) for j in indices] for indices in box.f]
    def cut(normal,dist):
        nonlocal polygons
        n=norm(normal)
        new=[];edges=[]
        for face in polygons:
            f=[]
            for a,b in zip(face,face[1:]+face[:1]):
                da,db=a.dot(n)-dist,b.dot(n)-dist
                if da<=0:f.append(a)
                if (da<0)!=(db<0):
                    p=a.lerp(b,da/(da-db));f.append(p)
                    if da<0:edges.append(p)
            if len(f)>2:new.append(f)
        if len(edges)>2:
            mid=sum(edges,V())/len(edges)
            u=n.orthogonal();v=n.cross(u)
            new.append(sorted(edges,key=lambda p:atan2(v.dot(p-mid),u.dot(p-mid))))
        polygons=new
    U=r.uniform
    for i in (-1,1):
        for j in (-1,1):
            cut((i*U(.43,1.3),j,U(-.23,.23)*steep),U(.84,1.32))
            cut((i,U(-.6,.6),j*U(.51,1.64)),U(.92,1.42)*flats)
            cut((U(-.6,.6),i,j*U(.51,1.64)),U(.97,1.48)*flats)
            cut((i,j,1),U(1.02,1.4)*flats)
        cut((i,U(-.28,.28),U(-.21,.21)*steep),U(.81,1.04))
        cut((U(-.28,.28),i,U(-.25,.25)*steep),U(.82,1.03))
        cut((U(-.36,.36),U(-.34,.34),i),U(.73,1.03))
    return polygons
def rubble(b,r,p,size,m=0,rotZ=0,flats=1):
    R=rot(rotZ)@Matrix.Diagonal(V(size))
    o=V(p)
    for f in split_rock(r,flats):
        b.poly([tuple(o+R@v) for v in f],m)

def pillars(b,r,height=1):
    """Sets of fissured and exfoliated gneiss blocks."""
    U=r.uniform
    def one(x,y,rx,ry,z,t,theta,fractures):
        A=r.randint(0,4)
        k=U(-.26,.26);slant=U(-.18,.18)
        dims=[U(.065,.61) for _ in range(8)]
        a,d,f,g,h,i,j,l=dims
        per=[(-1+a,-1),(1-d,-1),(1,-1+f),(1,1-g),(1-h,1),(-1+i,1),(-1,1-j),(-1,-1+l)]
        pts=[]
        for u,v in zip(per,per[1:]+per[:1]):
            pts.append(u)
            if abs(u[0]-v[0])+abs(u[1]-v[1])>.83:
                for s in (.27,.54,.79):
                    pts.append((lerp(u[0],v[0],s)+U(-.08,.08),lerp(u[1],v[1],s)+U(-.08,.08)))
        def level(h,sz,sz2,off,n):
            slope=rx if h>z+.03 else 0
            return [(x+rx*((a*sz+off+U(-n,n))*cos(theta)-d*sz2*sin(theta)),y+ry*(a*sz*sin(theta)+(d*sz2+U(-n,n))*cos(theta)),h+slope*(k*a+slant*d+U(-.064,.064))*.49) for a,d in pts]
        cuts=sorted([z,t]+[U(z+.18*(t-z),t-.12*(t-z)) for _ in range(fractures)])
        for i,(l,h) in enumerate(zip(cuts,cuts[1:])):
            s=U(.79,1.06);v=U(.88,1.05);o=U(-.14,.14)
            e=min((h-l)*.29,U(.008,.04))
            rows=[level(l,.86*s,.89*v,o,.05),level(l+e,s,v,o,.043),
                level(l+(h-l)*.48,s*U(.9,1.09),v,o,.076),
                level(h-e,s,v,o,.053),level(h,.69*s,.76*v,o,.067)]
            b.loft(rows,cap=False)
            for row,sz in ((rows[-1],1),(rows[0][::-1],-1)):
                center=tuple(np.mean(row,axis=0))
                for u,v in zip(row,row[1:]+row[:1]):b.poly((u,v,center))
    one(0,0,.51,.51,-1,0,0,r.randint(0,2))
    for j in range(r.randint(5,11)):
        th=tau*j/8
        one(.45*cos(th),.46*sin(th),U(.09,.26),U(.065,.22),-1,U(-.67,.003),U(-.22,.22),r.randint(0,2))
