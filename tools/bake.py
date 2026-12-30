"""Light the static surfaces and bind the traveller's original mesh to joints.

Run with Python 3.13 after tools/extract.py. See requirements.txt.
No Blender install or Python is necessary to run the published game.
"""
from pathlib import Path
import json,sys,time,math,struct
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

root=Path(__file__).resolve().parents[1]
src=root/'proofs'/'raw'
out=root/'proofs'/'baked'
art=root/'docs'/'assets'
for p in (out,art):p.mkdir(exist_ok=True,parents=True)
entries=json.loads((src/'manifest.json').read_text())
clock=time.monotonic()
rng=np.random.default_rng(591431)

def log(*a):print('%6.2f'%(time.monotonic()-clock),*a,flush=True)
def get(*groups):
    for e in entries:
        if e['group'] in groups:
            with np.load(src/(e['key']+'.npz')) as file:
                yield e,dict(file)
def clip(a):return np.clip(a,0.,1.)
def norm(p):
    p=np.asarray(p,dtype='f')
    return p/np.maximum(np.linalg.norm(p,axis=-1,keepdims=True),.0000001)
def byte(a):return (clip(a)*255.+.5).astype('u1')
def tess(rows,cols):
    i=np.arange(rows*cols,dtype='i').reshape(rows,cols)[:-1,:-1].ravel()
    return (i[:,None]+np.array([0,1,cols,1,cols+1,cols],dtype='i')).reshape(-1,3)
def round_xyz(v):return np.array(v,dtype='f').round(4).tolist()
sun=norm([1,-.394,.371])
evening=norm([.34643,.9869,.2946])

def find_surface(groups):
    v=[];f=[];m=[];length=0
    for e,a in get(*groups):
        if e['name']=='Spalled stone': continue
        v.append(a['v'])
        f.append(a['f']+length)
        m.append(a['m'])
        length+=len(v[-1])
    return np.concatenate(v),np.concatenate(f),np.concatenate(m)

class Rays:
    def __init__(self,v,f):
        self.scene=rtcore_scene.EmbreeScene()
        self.mesh=TriangleMesh(self.scene,np.ascontiguousarray(v,'f'),np.ascontiguousarray(f,'i'))
    def distance(self,p,d):
        v=np.ascontiguousarray(p,'f')
        direction=np.broadcast_to(d,v.shape).copy().astype('f')
        return self.scene.run(v,direction,query='DISTANCE')

def ambient(v,ray,scale,steps):
    ao=np.zeros(len(v),dtype='f')
    # A spiral over the whole sphere works for the open and two-sided shell
    # meshes too. Nearer surfaces occlude more of the diffuse hemisphere.
    for i in range(steps):
        a=2.39996323*i+.37
        z=(i+.5)*2/steps-1
        radius=math.sqrt(max(0,1-z*z))
        d=norm([math.cos(a)*radius,math.sin(a)*radius,z])
        dist=ray.distance(v+d*(scale*.00062),d)
        ao+=clip(dist*(1/scale))**.45
    return clip(.095+ao*(1.46/steps))**1.32

def occlusion(v,ray,d,scale):
    return clip(ray.distance(v+d*scale*.0011,d)/scale*.5)**.38

def adjacency_filter(f,shade):
    i=f.reshape(-1)
    j=f[:,(1,2,0)].reshape(-1)
    count=np.bincount(i,minlength=len(shade))
    x=np.bincount(i,weights=shade[j],minlength=len(shade))
    return (shade*.65+.35*x/np.maximum(count,1)).astype('f')

def split(v,f,mat,extra):
    # Split the corners where two metals or pieces of fabric meet.
    ids=f.astype('int64')*64+mat[:,None]
    flat,inds=np.unique(ids,return_inverse=True)
    index=flat//64
    return v[index],inds.reshape(-1,3).astype('<u4'),flat%64,extra[index]

def write(tag,v,f,attrs,kind='static',target=1.):
    v=np.ascontiguousarray(v,dtype='<f4')
    f=np.ascontiguousarray(f,dtype='<u4')
    attrs=np.ascontiguousarray(attrs,dtype='u1')
    assert np.isfinite(v).all() and len(attrs)==len(v)
    assert attrs.shape[1]%2==0 and f.max()<len(v)
    meta=dict(tag=tag,type=kind,verts=len(v),tri=len(f),bytes=attrs.shape[1],target=target)
    (out/(tag+'.json')).write_text(json.dumps(meta))
    with open(out/(tag+'.raw'),'wb') as stream:
        for a in (v,f,attrs):stream.write(a.tobytes())
    log(tag,len(v),len(f))

def buildings():
    for name,groups,distance,target in [
        ('spire',['spire'],90,.52),('crown',['crown'],79,.52),
        ('foot',['shear','city'],85,.62),('arches',['aqueduct'],22,.59),
        ('gate',['gate'],.78,.52),('ship',['vessel'],1.78,.58)]:
        v,f,m=find_surface(groups)
        log('Baking',name)
        scene=Rays(v,f)
        ao=adjacency_filter(f,ambient(v,scene,distance,36))
        lit=occlusion(v,scene,sun,distance*3.1)
        dusk=occlusion(v,scene,evening,distance*3.1)
        color=byte(np.stack((ao,lit,dusk),axis=1))
        v,f,m,color=split(v,f,m,color)
        write(name,v,f,np.column_stack((m,color)),target=target)

def skeleton(n,p):
    # Vertex ranges follow the loft order in atelier/pilgrim.py.
    # Palette 0 pelvis, 1 spine, 2 head, 3–8 legs, 9–12 arms, 13 rod.
    count=len(p)
    attr=np.zeros((count,4),dtype='u1')
    def part(i,j,bone,other=None,w=0,mode=0):
        reg=slice(i,j)
        attr[reg,0]=bone
        attr[reg,1]=other if other!=None else bone
        attr[reg,2]=byte(w) if np.isscalar(w) else byte(w[reg])
        attr[reg,3]=mode
    x,y,z=p.T
    if n==1:
        assert count==5766
        for start,b in [(0,3),(1217,6)]:
            part(start,start+168,b+2)
            part(start+168,start+865,b+1)
            part(start+865,start+935,b+1,b,.5)
            part(start+935,start+1217,b)
        part(2434,2946,0,1,(z-.905)*3.3,1)
        for start,b in [(2946,9),(4356,11)]:
            part(start,start+70,b,1,.43)
            i=start+70
            t=((np.arange(792)//36)-6.5)/9
            part(i,i+792,b,b+1)
            attr[i:i+792,2]=byte(t)
            part(i+792,i+984,b)
            part(i+984,min(i+1340,count),b+1)
    elif n==2:
        assert count==9176
        part(0,1940,4)
        part(1940,3880,7)
        part(3880,4144,9)
        part(4144,5548,10)
        part(5548,7652,11)
        part(7652,None,12)
    elif n==3:part(0,None,1,2,(z-1.42)*10.)
    elif n==4:part(0,None,2,mode=5)
    elif n in (5,6):part(0,None,1,mode=2)
    elif n==7:part(0,None,1,mode=3)
    elif n==8:part(0,None,13)
    elif n==9:part(0,None,0,1,(z-1.035)*3.6)
    return attr

def hero():
    xyz=[];idx=[];props=[];start=0
    for e,a in get('hero'):
        n=int(e['name'][:2])
        v=a['v'];f=a['f']
        rig=skeleton(n,v)
        normal=a['n']
        # A few hundred fine tubes at the temples are subpixel in play.
        if n==4:
            f=f[f.max(1)<12500]
        color=byte(normal*.5+.5)
        v,f,m,props_i=split(v,f,a['m'][:len(f)],np.column_stack((color,rig)))
        xyz.append(v)
        idx.append(f+start)
        props.append(np.column_stack((m,props_i)).astype('u1'))
        start+=len(v)
    from visor import mask
    mv,mi,mp=mask()
    xyz.append(mv)
    idx.append(mi+start)
    props.append(mp)
    write('keeper',np.vstack(xyz),np.vstack(idx),np.vstack(props),'keeper')

def shoreline():
    # Six of the fractured blocks used on the cliffs in the original .blend.
    # These are instances at beach and footpath scale in the walking edition.
    for i,(entry,model) in enumerate(get('rocks')):
        if i>=6:break
        v=model['v']
        write('block'+str(i),v,model['f'],np.zeros((len(v),4),'u1'),'stone')

    # Keep the pilot boats' rigging, discard the sculpted wake. The ripples
    # are part of the lake shader. Reuse the ferry's material table.
    for i,(entry,model) in enumerate(get('sloop')):
        if i>1:break
        v=model['v']
        m=model['m']
        keep=m!=3
        dye=np.take([0,10,9,0,3,6,3,11,2],m[keep])
        colors=np.tile([201,237,237],(len(v),1))
        v,f,m,c=split(v,model['f'][keep],dye,colors)
        write('sloop'+str(i),v,f,np.column_stack((m,c)),'sloop',.156)

if __name__=='__main__':
    for op in sys.argv[1:] or ['hero','buildings','shoreline']:
        globals()[op]()
