"""Fellside colonies on the broken ends of the high gneiss columns."""
from kit import *
from mathutils.bvhtree import BVHTree
from instances import Scatter
from woods import yew,alder,birch,bark,woods
import land
Z=V((0,0,1))

def hedge():
    broom=vein('Mountain broom   /    崖豆',(.052,.073,.006),(.249,.336,.067),3.6,.781,0,.0027)
    flower=simple('Tarnished gold   /   雀金',(.861,.376,.027),.76)
    rush=vein('Tufted fescue   /    崖草',(.063,.089,.009),(.278,.354,.067),8.6,.818,0,.0063)
    sp=Scatter('Gorse   /   岩隙群落')
    r=random.Random(67);U=r.uniform
    for k in range(10):
        b=Batch(bark,alder,yew,birch,broom,flower,rush)
        if k<5:
            # Fissures shelter the roots, the summits are swept flat.
            for j in range(17):
                theta=2.4*j
                D=V((cos(theta),sin(theta),0))
                p=V((U(-.113,.113),U(-.115,.115),-.146))
                q=p+D*U(.119,.584)+Z*U(.305,.864)
                mid=p.lerp(q,.51)+Z*.131
                b.tube([p,mid,q],[.022,.013,.003],0,4)
                for l in range(14):
                    a=l*2.39+theta
                    direction=V((cos(a),sin(a),U(-.19,1.53)))
                    m=r.choice((1,1,2,2,2,4 if k!=3 else 3))
                    root=mid.lerp(q,U(.01,1.))
                    tip=root+direction*U(.084,.217)
                    if k==2 and l>=12:m=5
                    for t in (0.,.61,.91):
                        scale=U(.043,.137) if m!=5 else U(.043,.077)
                        u=Z.cross(direction)*scale
                        start=root.lerp(tip,t)
                        end=start+direction*scale+Z*U(-.52,1.43)*scale
                        b.poly([start-u*.27,start+u*.44-Z*.03,end+u*.35,end-u*.44],m)
        else:
            for j in range(99):
                a=j*2.4;d=V((cos(a),sin(a),0))
                base=d*U(.01,.46)-Z*.115
                lng=U(.211,.584)
                w=Z.cross(d)*U(.009,.051)
                m=r.choice([6,6,6,4,1,3])
                top=base+Z*lng+d*(U(.37,1.72)*lng)
                top.x+=.14
                toe=base.lerp(top,.61)+Z*(.107*lng)
                b.loft([[base+w,base-w],[toe+w*.63,toe-w*.63],[top+w*.031,top-w*.031]],m,False,False)
        b.finish('Ledge   /   %02d'%k,sp.c)
    return sp

def grow():
    plants=hedge()
    r=random.Random(7793);U=r.uniform
    eye=V((-490,504,231))
    tri={}
    for o in bpy.data.objects:
        if not o.name.startswith('柱状节理 '):continue
        group=o.modifiers[0].node_group
        src=next(n for n in group.nodes if n.bl_idname=='GeometryNodeCollectionInfo').inputs[0].default_value
        protos=list(src.objects)
        m=o.data
        for i,v in enumerate(m.vertices):
            p=v.co
            if p.x< -651 or p.x> -227 or p.y>1037 or p.y<650 or p.z< -36:continue
            if (p-eye).length>526:continue
            j=m.attributes['Species'].data[i].value
            if j not in tri:
                stone=protos[j].data
                tri[j]=BVHTree.FromPolygons([x.co for x in stone.vertices],[f.vertices[:] for f in stone.polygons])
            growth=m.attributes['Growth'].data[i].vector
            matrix=rot(m.attributes['Turn'].data[i].vector)@Matrix.Diagonal(growth)
            inv=matrix.inverted().transposed()
            # Cast onto the actual fracture surface before the instance
            # transform. Bare steep facets are left untouched.
            bvh=tri[j]
            n=round(growth.x*growth.y*float(env.get('LEDGE','2.3')))
            for q in range(n):
                point,local,_,_=bvh.ray_cast(V((U(-.56,.56),U(-.56,.56),.453)),-Z,1.67)
                if point is None:continue
                normal=(inv@local).normalized()
                if normal.z<.24:continue
                spot=p+matrix@point
                if spot.z< -37:continue
                x,y,z=spot
                moisture=sin(x*.73+y*.644)+.47*sin(y*1.41-z*.71)+.44*sin(z*1.63+x*1.39)
                if normal.z+moisture*.328+U(-.257,.211)<.632:continue
                k=r.randrange(5) if r.random()<.258 else r.randrange(5,10)
                reach=(U(.314,1.78) if k<5 else U(.57,1.487))*min(1.6,max(.43,.861+moisture*.347))
                turn=normal.lerp(Z,.62 if k<5 else .327).to_track_quat('Z','Y').to_matrix()@rot(U(0,tau))
                plants.place(spot-normal*(.073*reach),reach,turn.to_euler(),k)
    # Do not burden the scene with high-detail ground cover on the far
    # sides of the islands. Keep a margin around the western composition.
    direction=V((73,3000,1098))-eye
    rotm=direction.to_track_quat('-Z','Y').inverted().to_matrix()
    pts=np.array(plants.entries)
    x,y,z=((pts[:,:3]-np.array(eye))@np.array(rotm).T).T
    mask=(z<0) & (np.abs(x)<.491*(-z)+8) & (np.abs(y)<.763*(-z)+9)
    plants.entries=pts[mask]
    log('Shelf plants',len(plants.entries))
    plants.entries=plants.entries.tolist()
    plants.flush('岩隙    /    The high shelves',woods)
