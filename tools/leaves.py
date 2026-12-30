"""Reduce ivy by sampling the vertex rings of each leaf, keeping the outline."""
from bake import np,get,byte,split,write

def ivy(v,k):
    idx=[];props=np.zeros((len(v),4),'u1')
    rng=np.random.default_rng(k+57)
    for branch in range(5):
        start=branch*(50*140+125)
        for j in range(50):
            base=start+j*140
            # Crown, 5 bands of 22 vertices, and centre fill in botany.py
            outer=base+8+4*22
            pts=[outer+n for n in (0,3,5,7,9,11,13,15,17,19)]
            centre=base+8
            for a,b in zip(pts,pts[1:]+pts[:1]):
                idx.append([centre,a,b])
            idx.append([base,centre,centre+11])
            props[base:base+140,0]=5
            props[base:base+140,1]=rng.integers(28,219)
            props[base:base+140,2]=153
            props[pts,2]=238
            props[centre,2]=104
        start+=7000
        for j in range(24):
            for i in [0,2]:
                a=start+j*5+i
                idx.extend([[a,a+2,a+7],[a,a+7,a+5]])
    ids,f=np.unique(np.array(idx),return_inverse=True)
    write('vine%d'%k,v[ids],f.reshape(-1,3),props[ids],'stem')

if __name__=='__main__':
    for e,a in get('botany'):
        name=e['name'];i=int(name[-2:])
        if name.startswith('pendant') and i<3:ivy(a['v'],i)
        if name.startswith('flowers') and i in (0,4,6,9):
            c=a['v']
            extra=byte(np.stack((c[:,2]*2.2+.22, c[:,0]*3+.55,c[:,1]*3+.48),axis=1))
            v,f,m,p=split(c,a['f'],a['m'],extra)
            write('sprig%d'%i,v,f,np.column_stack((m,p)),'stem',.206 if i>5 else .38)
