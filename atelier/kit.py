"""Above the Tidemark | scene kit. One Blender unit = one metre."""
import bpy, math, mathutils, random, os, sys, time
from math import *
from mathutils import Vector as V, Matrix, Euler
import numpy as np
from pathlib import Path
from functools import lru_cache

HOME=Path(__file__).resolve().parent.parent
T=time.monotonic()
env=os.environ
def log(*a): print('%.2fs'%(time.monotonic()-T),*a,flush=True)
q=int(env.get('Q','1'))
W=int(env.get('W','1400'))
S=int(env.get('S','6'))
tag=env.get('TAG','study')
def on(k,default='1'): return env.get(k,default)!='0'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.name='潮痕之上   /   Above the Tidemark'
scene.render.engine='CYCLES'
scene.render.resolution_x=W
scene.render.resolution_y=W//2
scene.render.resolution_percentage=100
if env.get('CROP'):
    x0,y0,x1,y1=map(float,env['CROP'].split(','))
    scene.render.use_border=True
    scene.render.use_crop_to_border=True
    scene.render.border_min_x=x0;scene.render.border_max_x=x1
    scene.render.border_min_y=1-y1;scene.render.border_max_y=1-y0
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGB'
scene.render.image_settings.color_depth='8'
scene.render.film_transparent=False
scene.render.filepath=str(HOME/'proofs'/(tag+'.png'))
scene.render.use_file_extension=True
scene.render.use_persistent_data=False
scene.render.threads_mode='AUTO'
scene.render.fps=24
scene.render.dither_intensity=1
scene.view_settings.view_transform='AgX'
scene.view_settings.look=env.get('LOOK','AgX - High Contrast')
scene.view_settings.exposure=float(env.get('EXP','-.063'))
scene.cycles.samples=S
scene.cycles.max_bounces=4
scene.cycles.diffuse_bounces=2
scene.cycles.glossy_bounces=2
scene.cycles.volume_bounces=1
scene.cycles.transparent_max_bounces=10
scene.cycles.use_denoising=True
scene.cycles.use_adaptive_sampling=(S>=16)
scene.cycles.adaptive_threshold=float(env.get('NOISE','.008' if S>=96 else '.016'))
scene.cycles.adaptive_min_samples=16 if S>=96 else 6
scene.cycles.sample_clamp_indirect=7
scene.cycles.caustics_reflective=False
scene.cycles.caustics_refractive=False
scene.cycles.filter_width=1.35
scene.cycles.seed=145
prefs=bpy.context.preferences.addons['cycles'].preferences
if on('GPU') and 'METAL' in {a[0] for a in prefs.get_device_types(bpy.context)}:
    prefs.compute_device_type='METAL'
    prefs.kernel_optimization_level=env.get('KERNEL','OFF')
    prefs.get_devices_for_type('METAL')
    for d in prefs.devices: d.use=(d.type=='METAL')
    scene.cycles.device='GPU'
log('Cycles',scene.cycles.device)

# Object and geometry tools
def collection(name,parent=None):
    c=bpy.data.collections.new(name)
    (parent or scene.collection).children.link(c)
    return c
def obj(name,data,c,loc=(0,0,0)):
    o=bpy.data.objects.new(name,data)
    c.objects.link(o);o.location=loc
    return o
def mesh(name,verts,faces,mats,indices,c,smooth=False,loc=(0,0,0),attr=None):
    if not len(faces): return
    m=bpy.data.meshes.new(name)
    if isinstance(faces,np.ndarray):
        v=np.asarray(verts,dtype='f').ravel()
        f=np.asarray(faces,dtype='i')
        m.vertices.add(len(v)//3)
        m.vertices.foreach_set('co',v)
        m.loops.add(f.size)
        m.loops.foreach_set('vertex_index',f.ravel())
        m.polygons.add(len(f))
        m.polygons.foreach_set('loop_start',np.arange(0,f.size,f.shape[1],dtype='i'))
        m.update(calc_edges=True)
    else:
        m.from_pydata(verts,[],faces)
    for ma in mats: m.materials.append(ma)
    if indices is not None and len(mats)>1:
        m.polygons.foreach_set('material_index',np.asarray(indices,dtype='i').ravel())
    if smooth: m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),dtype=bool))
    if attr:
        for key,data in attr.items():
            a=m.attributes.new(key,'FLOAT','POINT')
            a.data.foreach_set('value',np.asarray(data,'f').ravel())
    m.update()
    return obj(name,m,c,loc)
def grid(name,x,y,z,mat,c,smooth=True,attr=None):
    d=np.stack(np.broadcast_arrays(x,y,z),axis=-1)
    n,m=d.shape[:2]
    i=np.arange(n*m,dtype='i').reshape(n,m)[:-1,:-1].ravel()
    f=np.stack([i,i+1,i+1+m,i+m],axis=-1)
    return mesh(name,d,f,[mat],None,c,smooth,attr=attr)
def bevel(o,b,segments=1):
    if b<=0 or not o:return
    md=o.modifiers.new('Worn arrises','BEVEL')
    md.width=b;md.segments=segments;md.harden_normals=True
    md.use_clamp_overlap=False
    return o
class Batch:
    def __init__(self,*mats):
        self.v=[];self.f=[];self.i=[];self.mats=list(mats)
    def face(self,ids,m=0):
        self.f.append(tuple(ids));self.i.append(m)
    def poly(self,pts,m=0):
        i=len(self.v);self.v.extend(pts);self.face(range(i,len(self.v)),m)
    def join(self,a,b,n,m,cyclic=True):
        for j in range(n if cyclic else n-1):
            k=(j+1)%n;self.face((a+j,a+k,b+k,b+j),m)
    def loft(self,rows,m=0,cap=True,cyclic=True):
        a=len(self.v)
        for i,row in enumerate(rows):
            j=len(self.v);self.v.extend(row);n=len(self.v)-j
            if i:self.join(j-n,j,n,m if type(m)==int else m[i-1],cyclic)
        if cap:
            self.face(range(a+n-1,a-1,-1),m if type(m)==int else m[0])
            self.face(range(j,j+n),m if type(m)==int else m[-1])
    def box(self,p,size,m=0,r=None,cut=0):
        x,y,z=[v*.5 for v in size]
        points=[(-x,-y),(x,-y),(x,y),(-x,y)] if not cut else [(-x+cut,-y),(x-cut,-y),(x,-y+cut),(x,y-cut),(x-cut,y),(-x+cut,y),(-x,y-cut),(-x,-y+cut)]
        if r is not None:
            R=rot(r);o=V(p)
            self.loft([[tuple(o+R@V((a,b,c))) for a,b in points] for c in (-z,z)],m)
        else:
            u,v,w=p
            self.loft([[(a+u,b+v,c+w) for a,b in points] for c in (-z,z)],m)
    def lathe(self,p,profile,m=0,n=12,r=None,phase=0,cap=True):
        cs=unit(n,phase)
        if r is None:
            x,y,z=p
            self.loft([[(x+a*d,y+b*d,z+h) for a,b in cs] for h,d in profile],m,cap)
        else:
            R=rot(r);o=V(p)
            self.loft([[tuple(o+R@V((a*d,b*d,h))) for a,b in cs] for h,d in profile],m,cap)
    def stick(self,a,b,r1,r2=None,m=0,n=8):
        d=V(b)-V(a)
        self.lathe(a,[(0,r1),(d.length,r1 if r2 is None else r2)],m,n,orient(d))
    def tube(self,pts,radii,m=0,n=6,cap=True):
        pts=list(map(V,pts));rows=[];u=None
        if isinstance(radii,(float,int)): radii=[radii]*len(pts)
        for i,(p,t) in enumerate(zip(pts,radii)):
            w=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
            if u is None: u=w.orthogonal().normalized()
            v=w.cross(u).normalized();u=v.cross(w)
            rows.append([tuple(p+u*(a*t)+v*(b*t)) for a,b in unit(n)])
        self.loft(rows,m,cap)
    def ell(self,p,size,m=0,n=10,l=6,r=None):
        R=rot(r);o=V(p);x,y,z=size
        self.loft([[tuple(o+R@V((x*a*cos(k),y*b*cos(k),z*sin(k)))) for a,b in unit(n)] for k in (pi*(i/l-.5)*.995 for i in range(l+1))],m)
    def finish(self,name,c,smooth=False,loc=(0,0,0),edge=0):
        o=mesh(name,self.v,self.f,self.mats,self.i,c,smooth,loc)
        if edge:bevel(o,edge)
        self.v=[];self.f=[];self.i=[]
        return o
@lru_cache(None)
def unit(n,phase=0): return [(cos(phase+tau*i/n),sin(phase+tau*i/n)) for i in range(n)]
def rot(r):
    if r is None: return Matrix.Identity(3)
    if isinstance(r,(float,int)):return Matrix.Rotation(r,3,'Z')
    if isinstance(r,Matrix):return r
    return Euler(r).to_matrix()
def orient(d):return V(d).to_track_quat('Z','Y').to_matrix()
def norm(v):return V(v).normalized()
def clamp(a,m=0,M=1):return min(max(a,m),M)
def smooth(t):
    t=np.clip(t,0,1)
    return t*t*(3-2*t)
def lerp(a,b,t):return a+(b-a)*t
# Periodic tables are only used for mesh displacement and ecological masks
values=np.random.default_rng(108).uniform(-1,1,1048576).astype('f')
def noise(x,y,k=0):
    i=np.floor(x).astype('i');j=np.floor(y).astype('i')
    u=x-i;v=y-j
    u*=u*(3-2*u);v*=v*(3-2*v)
    a=i*53+j*1559+(k%1024)*32461
    return lerp(lerp(values[a&1048575],values[(a+53)&1048575],u),lerp(values[(a+1559)&1048575],values[(a+1612)&1048575],u),v)
def fb(x,y,n=5,k=0,g=.51,ridge=False):
    a=1.;out=0.
    for i in range(n):
        t=noise(x,y,k+i)
        out+=a*(.36-np.abs(t) if ridge else t)
        x,y=(x*1.72+y*1.18),(y*1.72-x*1.18)
        a*=g
    return out
# Shader graph helper
def rgba(c):return (*c,1.) if isinstance(c,(tuple,list)) and len(c)==3 else c
class Graph:
    def __init__(self,t,clear=True):
        self.t=t
        if clear:t.nodes.clear()
    def set(self,n,i,v):
        socket=n.inputs[i]
        if isinstance(v,bpy.types.NodeSocket):self.t.links.new(v,socket)
        elif v is not None:socket.default_value=rgba(v) if socket.type=='RGBA' else v
    def node(self,key,name='',inputs=None,**kw):
        n=self.t.nodes.new(key if key.startswith(('Node','Compositor','GeometryNode','FunctionNode')) else 'ShaderNode'+key)
        if name:n.label=name;n.name=name
        for k,v in kw.items():setattr(n,k,v)
        for i,v in (inputs or {}).items():self.set(n,i,v)
        return n
    def math(self,k,*args,cl=False):
        return self.node('Math',inputs=dict(enumerate(args)),operation=k,use_clamp=cl).outputs[0]
    def add(self,a,b):return self.math('ADD',a,b)
    def sub(self,a,b):return self.math('SUBTRACT',a,b)
    def mul(self,a,b):return self.math('MULTIPLY',a,b)
    def scale(self,v,f):
        if isinstance(f,tuple):return self.node('VectorMath',inputs={0:v,1:f},operation='MULTIPLY').outputs[0]
        return self.node('VectorMath',inputs={0:v,'Scale':f},operation='SCALE').outputs[0]
    def xyz(self,v):return self.node('SeparateXYZ',inputs={0:v}).outputs
    def combine(self,x,y,z):return self.node('CombineXYZ',inputs={0:x,1:y,2:z}).outputs[0]
    def rng(self,v,a,b,c=0,d=1,cl=True):
        return self.node('MapRange',inputs={0:v,1:a,2:b,3:c,4:d},clamp=cl).outputs[0]
    def mix(self,t,a,b,mode='MIX'):
        return self.node('MixRGB',inputs={0:t,1:a,2:b},blend_type=mode).outputs[0]
    def ramp(self,v,stops,mode='LINEAR'):
        n=self.node('ValToRGB',inputs={0:v})
        r=n.color_ramp;r.interpolation=mode
        r.elements.remove(r.elements[-1])
        for i,(p,c) in enumerate(stops):
            e=r.elements[0] if not i else r.elements.new(p)
            e.position=p;e.color=rgba(c)
        return n.outputs[0]
    def noise(self,co,s,d=5,r=.58,dist=0):
        return self.node('TexNoise',inputs={'Vector':co,'Scale':s,'Detail':d,'Roughness':r,'Distortion':dist}).outputs[0]
    def bump(self,h,dist,strength=.55,normal=None):
        return self.node('Bump',inputs={'Height':h,'Distance':dist,'Strength':strength,'Normal':normal}).outputs[0]
    def attr(self,key):return self.node('Attribute',attribute_name=key).outputs['Fac']
    def geom(self,k='Position'):return self.node('NewGeometry').outputs[k]
    def layout(self,out):
        levels={};ys={}
        def visit(n,col):
            if levels.get(n,-1)>=col:return
            levels[n]=col
            for i in n.inputs:
                for link in i.links:visit(link.from_node,col+1)
        visit(out,0)
        for n,i in levels.items():
            n.location=(300-i*270,ys.get(i,300))
            ys[i]=n.location.y-({'ShaderNodeBsdfPrincipled':680,'ShaderNodeTexNoise':465,'ShaderNodeValToRGB':340,'ShaderNodeNewGeometry':425,'ShaderNodeMapRange':380}.get(n.bl_idname,280))
            if n.bl_idname=='ShaderNodeValToRGB':n.width=230
def group(name,ins,outs):
    t=bpy.data.node_groups.new(name,'ShaderNodeTree')
    for mode,sockets in [('INPUT',ins),('OUTPUT',outs)]:
        for key,kind in sockets:t.interface.new_socket(name=key,in_out=mode,socket_type='NodeSocket'+kind)
    g=Graph(t)
    return g,g.node('NodeGroupInput').outputs,g.node('NodeGroupOutput')
def haze_group():
    # Analytic optical depth. Denser air in the lake basin than at high altitude.
    g,ins,out=group('Aerial perspective  /  湖盆逆温层',[('Surface','Shader')],[('Surface','Shader')])
    p=g.geom();x,y,z=g.xyz(p)
    ray=g.node('LightPath').outputs
    d=g.node('CameraData').outputs['View Distance']
    alt=g.math('MAXIMUM',z,-150)
    fall=g.math('EXPONENT',g.mul(alt,-.00165))
    rho=g.add(g.mul(.000155,fall),.000052)
    dist=g.mul(d,float(env.get('HAZE','.67')))
    depth=g.mul(dist,rho)
    f=g.sub(1,g.math('EXPONENT',g.mul(depth,-1)))
    mask=g.math('MAXIMUM',ray['Is Camera Ray'],ray['Is Glossy Ray'])
    m=g.mul(f,mask)
    sky=g.mix(g.rng(z,50,1650),(.38,.69,.97),(.145,.345,.62))
    emission=g.node('Emission',inputs={0:sky,1:1.04}).outputs[0]
    result=g.node('MixShader',inputs={0:m,1:ins[0],2:emission}).outputs[0]
    g.set(out,0,result);g.layout(out);return g.t
HAZE=haze_group()
class Surface(Graph):
    def __init__(self,name,base=(.3,.3,.3),rough=.72,metal=0):
        self.mat=bpy.data.materials.new(name)
        self.mat.use_nodes=True
        self.mat.diffuse_color=rgba(base)
        super().__init__(self.mat.node_tree)
        self.bs=self.node('BsdfPrincipled',inputs={'Base Color':base,'Roughness':rough,'Metallic':metal})
        self._p=None
    @property
    def p(self):
        if self._p is None:self._p=self.geom()
        return self._p
    def finish(self,color=None,normal=None,shader=None,fog=True,**kw):
        bs=self.bs
        self.set(bs,0,color);self.set(bs,'Normal',normal)
        for k,v in kw.items(): self.set(bs,k.replace('_',' '),v)
        s=shader or bs.outputs[0]
        if fog:s=self.node('Group',node_tree=HAZE,inputs={0:s}).outputs[0]
        out=self.node('OutputMaterial',inputs={'Surface':s})
        self.layout(out)
        self.mat.cycles.emission_sampling='NONE'
        return self.mat
def simple(name,col,rough=.75,metal=0,glow=0,fog=True,**kw):
    g=Surface(name,col,rough,metal)
    return g.finish(fog=fog,Emission_Color=col,Emission_Strength=glow,**kw)
def vein(name,a,b,scale=1,rough=.74,metal=0,amp=.03,stretch=(1,1,1),fog=True):
    g=Surface(name,b,rough,metal)
    co=g.scale(g.p,stretch)
    value=g.noise(co,scale,6,.64,.18)
    col=g.mix(g.rng(value,.32,.68),a,b)
    n=None
    if amp:
        speck=g.noise(co,scale*13,4,.63)
        col=g.scale(col,g.rng(speck,.32,.66,.68,1.22))
        n=g.bump(g.add(value,g.mul(speck,.23)),amp,.58)
    return g.finish(col,n,fog=fog)
