"""Retain the silhouette, avalanche runoff and lighting of the sculpted snow massifs."""
import math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from bake import get,out,tess,write,clip,byte,norm,Rays,sun,evening,log,ambient,adjacency_filter,occlusion

def fb(h,w,periods,seed):
    v=np.zeros((h,w),'f')
    r=np.random.default_rng(seed)
    for count,amplitude in periods:
        nx=max(2,int(w/44*count))
        ny=max(2,int(h/44*count))
        noise=r.standard_normal((ny,nx)).astype('f')
        v+=amplitude*nd.zoom(noise,(h/ny,w/nx),order=2)
    return v

def quantized_uv(uv):
    return np.ascontiguousarray(clip(uv)*65535.+.5,dtype='<u2').view('u1').reshape(len(uv),4)

def reduced(p,n,limit=-127):
    i=np.linspace(0,len(p)-1,n).round().astype('i')
    xyz=p[i[:,None],i[None,:]].reshape(-1,3)
    f=tess(n,n)
    f=f[np.max(xyz[f,2],axis=1)>limit]
    return xyz,f,i

def mountain_atlas():
    # Up to 1280 pixels on the main right-hand peak. Low frequencies go to
    # geometry; fine normals, channels and self shadow stay in this atlas.
    layout=[(1280,0,384),(1664,0,384),(1280,384,384),
            (1664,384,384),(1280,768,384),(0,0,1280),
            (0,1280,768),(768,1280,512),(1280,1280,512)]
    atlas=np.zeros((2048,2048,3),'u1')
    for j,(e,a) in enumerate(get('ice')):
        tag='snow%d'%j
        r,c,side=layout[j]
        p=a['v']
        N=round(math.sqrt(len(p)))
        G=p.reshape(N,N,3)
        f=tess(N,N)
        f=f[np.max(p[f,2],axis=1)>-171]
        ray=Rays(p,f)
        cv=p[:,2]>-170
        dy,dx=np.gradient(G,axis=(0,1))
        normal=norm(np.cross(dx,dy)).reshape(-1,3)
        # Some cliff faces fold under an eroded cap. Keep the dark undersides.
        grit=fb(N,N,[(1.2,.17),(2.8,.12),(6,.09),(13,.063),(28,.038)],j+145).ravel()
        mask=normal[:,2]+(p[:,2]+130.)*.000607-.39 + .101*clip(a['runoff'])+grit
        snow=clip((mask-.687)*9)
        shadow=np.zeros((len(p),3),'f')
        shadow[:,0]=snow
        for k,d in enumerate([sun,evening]):
            ndl=(normal[cv]*d).sum(1)
            light=clip(.16+.84*ndl)
            occ=clip(ray.distance(p[cv]+d*.562,d)/120.)**.16
            slope=clip(normal[cv,2])
            shadow[cv,k+1]=clip(.13*slope+.87*light*(.084+.916*occ))
        texture=Image.fromarray(byte(shadow.reshape(N,N,3)))
        atlas[c:c+side,r:r+side]=texture.resize((side,side),Image.Resampling.LANCZOS)
        n=[131,107,117,127,103,334,155,79,80][j]
        v,f,i=reduced(G,n)
        xx,yy=np.meshgrid(i,i)
        uv=np.column_stack(((r+.5+(side-1)*xx.ravel()/(N-1))/2048,
                            (c+.5+(side-1)*yy.ravel()/(N-1))/2048))
        take,f=np.unique(f,return_inverse=True)
        write(tag,v[take],f.reshape(-1,3),quantized_uv(uv[take]),'glacier')
        del ray
    Image.fromarray(atlas).save(out/'snow.webp',quality=95,method=6,exact=True)

def islands():
    vv=[];ff=[];start=0
    for j,(e,a) in enumerate(get('island')):
        p=a['v']
        size=round(np.sqrt(len(p)))
        G=p.reshape(size,size,3)
        scale=np.clip(655/(G[:,:,1].mean()+30),.1,1.3)
        span=np.ptp(p,axis=0)
        n=int(np.clip(max(span[:2])**.8*(.159+.324*scale),34,149))
        v,f,i=reduced(G,n,-99)
        ids,inds=np.unique(f,return_inverse=True)
        vv.append(v[ids])
        ff.append(inds.reshape(-1,3)+start)
        start+=len(ids)
    v=np.vstack(vv)
    f=np.vstack(ff).astype('i')
    ray=Rays(v,f)
    ao=adjacency_filter(f,ambient(v,ray,51.,21))
    light=occlusion(v,ray,sun,84.)
    eve=occlusion(v,ray,evening,84.)
    attrs=np.column_stack((byte(ao),byte(light),byte(eve),np.zeros(len(v),dtype='u1')))
    write('isles',v,f,attrs,'island')
    return ray

def specimens(rock):
    # Keep a sample of the original tree and stone placements in centimetre
    # precision. Near the player a separate forest uses collidable trunks.
    r=np.random.default_rng(1086)
    for group in ('columns','forest','ivy'):
        rows=[]
        for e,a in get(group):
            p=a['v'];x,y,z=p.T
            w,d,h=a['Growth'].T
            odds=np.clip(670/np.maximum(90,y),.13,.97)
            if group=='columns':
                odds*=.66*clip(w/9.)
            if group=='forest':
                odds*=.78*clip(h/9.)
            if group=='ivy':odds[:]=1.
            keep=r.random(len(p))<odds
            rows.append(np.column_stack((p[keep],a['Growth'][keep],a['Turn'][keep],a['Species'][keep])))
        arr=np.vstack(rows)
        if group=='forest':
            # Settle the original tree roots onto the reduced cliff meshes.
            origin=arr[:,:3].copy()
            origin[:,2]+=620
            descent=rock.distance(origin,[0,0,-1])
            delta=descent-620.
            arr[:,2]-=np.clip(delta,-4.,48.)+.581
            arr=arr[(delta<48.)&(arr[:,2]>-87.)]
        if group=='ivy':
            (out/'ivy.bytes').write_bytes(arr.astype('<f4').tobytes())
        else:
            # 12 bytes per instance; grove is one of two silhouettes.
            ns=np.zeros((len(arr),6),'<u2')
            ns[:,:3]=np.clip((arr[:,:3]+[3000.,0.,100.])*[11.,15.,104.],0.,65535.).round().astype('u2')
            props=ns.view('u1')
            unit=[.25,.25,1.125] if group=='columns' else [.14,.14,.14]
            props[:,6:9]=np.clip(arr[:,3:6]/unit,1.,255.).round().astype('u1')
            props[:,9]=byte((arr[:,8]/(2*np.pi))%1.)
            props[:,10]=arr[:,9]
            props[:,11]=byte(.5+arr[:,7]*2.)
            (out/(group+'.bytes')).write_bytes(ns.tobytes())
        log(group,len(arr))

if __name__=='__main__':
    specimens(islands())
    mountain_atlas()
