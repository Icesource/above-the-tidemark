"""Windward bronze half-helm worn by the keeper in the walkable edition."""
from math import sin,cos,pi,exp,sqrt
import numpy as np
from scipy.spatial.transform import Rotation

def mask():
    v=[];idx=[];dye=[]
    def point(p,m):
        v.append(p);dye.append(m)
        return len(v)-1
    def grid(rows,m):
        start=len(v)
        w=len(rows[0])
        for j,row in enumerate(rows):
            for i,p in enumerate(row):
                b=point(p,m)
                if i*j:
                    idx.extend([(b-w-1,b-1,b),(b,b-w,b-w-1)])
    def wing(x,z):
        # Millimetres in the tangent frame of the face.
        a=abs(x)*.01142
        y=115.-(z+17.)**2*.0039-61.*a*a-14.*a**5
        bridge=24.*exp(-(x/(8.+.09*abs(z)))**2-((z+25.)/25.)**2)
        ridge=-5.*exp(-((abs(x)-36.)/23.)**2-((z+3.)/12.)**2)
        return y+bridge+ridge
    def edge(z):
        return min(87.,41.+.78*(z+91),88.-max(0.,z-26.)*.84)
    def surface(x,z,w=0):
        return np.array([x,wing(x,z)+w,z],dtype='f')
    def wire(path,r=1.6,m=9,n=7):
        a=np.array(path)
        v=np.gradient(a,axis=0)
        v/=np.linalg.norm(v,axis=1,keepdims=True)+1e-8
        X=np.cross(v,[0,1,0])
        X/=np.linalg.norm(X,axis=1,keepdims=True)+1e-8
        Y=np.cross(X,v)
        grid([[p+r*(cos(t)*x+sin(t)*y) for t in np.linspace(0,2*pi,n+1)] for p,x,y in zip(a,X,Y)],m)
    height=np.r_[-94,-90,-87,-81,-72,-66,np.linspace(-60,47,37),52,56,59,61]
    grid([[surface(edge(z)*s,z) for s in np.linspace(-1,1,47)] for z in height],13)
    for s in (-1,1):
        wire([surface(s*edge(z),z) for z in height],2.65)
        wire([surface(s*(edge(z)-5),z,.9) for z in height],.8,11)
        # Eye aperture inlaid with a dark lens and a narrow jade glint.
        def eye(t,h):
            x=s*(10.+57.*t)
            z=-12.+16.*t+sin(pi*t)**.92*(10.3*h+1.86)
            return surface(x,z,2.+1.2*sin(pi*t))
        ts=np.linspace(0,1,21)
        grid([[eye(t,h) for t in ts] for h in [-1,0,1]],14)
        wire([eye(t,1) for t in ts],1.75)
        wire([eye(t,-1) for t in ts],1.31)
        wire([eye(t,-.06)+[0,1.9,0] for t in np.linspace(.29,.544,13)],1.26,10)
        for i in [0,1,2]:
            wire([surface(s*(11+t*(63-2*i)),3+22*t+6*i+2*sin(4*t),1.) for t in ts],1.88-.39*i,11)
        for i in range(5):
            wire([surface(s*(19+9*i-(8+i*2)*t),-29+3*i-42*t,1) for t in ts],1.12,9)
        wire([surface(s*14*(1-t),-28-18*t,.8) for t in ts],1.35,9)
        for i in [0,1]:
            wire([surface(s*(31+21*i+34*t),12+23*t+i*2,2.) for t in np.linspace(0,.82,8)],1.11,9)
    for z in [-94,59]:
        wire([surface(edge(z)*s,z) for s in np.linspace(-1,1,53)],2.14,9)
    wire([surface(0,z,1.2) for z in np.linspace(-79,57,51)],1.7)
    for radius in (13,18):
        wire([surface(radius*cos(a),30+radius*sin(a),1.2) for a in np.linspace(0,2*pi,32)],1.28)
    for a in np.linspace(0,2*pi,13)[:-1]:
        wire([surface(cos(a)*r,30+r*sin(a),1.) for r in (18,23)],1.2)
    grid([[surface(9*cos(a)*cos(t),30+13*sin(t),3+6*sin(a)*cos(t))
        for a in np.linspace(0,2*pi,12)] for t in np.linspace(-pi/2,pi/2,11)],10)
    r=Rotation.from_euler('xyz',[.19,-.049,-.27])
    p=(r.apply(np.array(v)*.001)+[-.008,.018,1.61]).astype('f')
    f=np.array(idx,'i')
    normals=np.zeros_like(p)
    u=p[f[:,1]]-p[f[:,0]]
    w=p[f[:,2]]-p[f[:,0]]
    for j in range(3):np.add.at(normals,f[:,j],np.cross(u,w))
    normals/=np.maximum(np.linalg.norm(normals,axis=1,keepdims=True),1.e-10)
    prop=np.zeros((len(p),8),dtype='u1')
    prop[:,0]=dye
    prop[:,1:4]=np.round(127.5+127.5*normals)
    prop[:,4:6]=2
    return p,f,prop
