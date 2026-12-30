"""Tileable mineral fields, grain and padded cutout textures."""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree

work=Path(__file__).resolve().parents[1]/'proofs'
out=work/'baked'
out.mkdir(parents=True,exist_ok=True)

def nursery():
    rgba=np.array(Image.open(work/'specimens.png').convert('RGBA').resize((3072,3072),Image.Resampling.LANCZOS))
    for j in range(6):
        for i in range(6):
            tile=rgba[512*j:512*j+512,512*i:512*i+512]
            mask=tile[:,:,3]<47
            near=nd.distance_transform_edt(mask,return_distances=False,return_indices=True)
            tile[mask,:3]=tile[near[0,mask],near[1,mask],:3]
            # Pad transparent edges so that low LOD mipmaps stay green.
            a=tile[:,:,3]/255
            if j<3 or j>3:
                a=a**.83
            a[a<.044]=0
            tile[:,:,3]=np.round(a*31)*255/31
    Image.fromarray(rgba).save(out/'nursery.webp',method=6,quality=88,exact=True)

def surface(n=1024):
    rng=np.random.default_rng(1284)
    y,x=np.mgrid[0:n,0:n].astype('f')/n
    def field(scale,r=1.):
        a,b=int(scale),round(scale*r)
        data=rng.standard_normal((a,b)).astype('f')
        if a==b==n:return data
        return nd.map_coordinates(data,[y*a,x*b],order=3,mode='grid-wrap')
    def fb(s,f,levels):
        return sum(field(s*2**i)*f**i for i in range(levels))
    warp=fb(5,.54,6)
    def distance(count,bend):
        points=rng.uniform(size=(count,2))
        d=cKDTree(points,boxsize=1).query(np.stack(((x+bend*warp)%1,(y+bend*fb(6,.57,6))%1),axis=2).astype('d')%.9999999999,2,workers=6)[0]
        return ((d[:,:,1]-d[:,:,0])*np.sqrt(count)).astype('f')
    chip=distance(1837,.0024)
    joint=distance(24,.0126)
    perlin=fb(7,.689,7)
    strata=field(79,.081)+field(196,.171)*.85
    dust=field(n)
    grain=fb(57,.832,5)
    fractures=np.clip(1.-joint*21,0,1)*np.clip(.77+.21*perlin,0.,1.)
    relief=(.54+.076*perlin+.023*strata+.058*grain+.039*dust-.267*fractures-.071*np.clip(1.-chip*6.,0,1))
    # Height, broader mineral variation, and the distance inside a chip.
    plate=np.stack((relief,.5+.174*warp+.039*grain,np.clip(chip*1.57,0,1)**.69*.86+.063*grain),2)
    Image.fromarray((np.clip(plate,0.,1.)*255.).round().astype('u1')).save(out/'schist.webp',quality=96,method=6)

if __name__=='__main__':
    nursery()
    surface()
