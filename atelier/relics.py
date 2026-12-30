"""Masonry of the strand gate and the processional path."""
from kit import *
from instances import Scatter,rubble
from land import terrain,trail
from botany import fern,grass,spikes,ivy
tideway=collection('05    ·    古道   /   The strand gate')
road=collection('路面   /   Pavement',tideway)
wall=collection('北门   /   Gate pier',tideway)
Z=V((0,0,1))
def weathered(name,lo,hi,wet=.7,lichen=.4):
    g=Surface(name,hi,.77)
    p=g.p;normal=g.geom('Normal')
    n=g.noise(g.scale(p,(1.13,1.08,1.72)),.94,6,.68,.21)
    a=g.noise(p,7.41,6,.62,.34)
    b=g.noise(p,41,4,.63)
    # Dark, discontinuous diaclases and chalk freckles
    warp=g.node('TexNoise',inputs={0:g.scale(p,(1,1,1.43)),'Scale':2.1,'Detail':5,'Roughness':.65}).outputs['Color']
    co=g.node('VectorMath',inputs={0:p,1:g.scale(warp,.113)},operation='ADD').outputs[0]
    v=g.node('TexVoronoi',feature='DISTANCE_TO_EDGE',inputs={0:co,'Scale':3.16}).outputs[0]
    fissure=g.mul(g.rng(v,.022,.002),g.rng(n,.49,.59))
    raw=g.mix(g.rng(g.add(n,g.mul(a,.58)),.577,1.04),lo,hi)
    var=g.add(g.mul(.66,a),g.mul(.4,b))
    flash=g.rng(var,.644,.716)
    raw=g.mix(g.mul(lichen,flash),raw,(.54,.552,.461))
    raw=g.scale(raw,g.rng(b,.31,.69,.58,1.28))
    nz=g.xyz(normal)[2]
    moss=g.rng(g.add(g.add(g.mul(nz,.285),g.mul(g.sub(n,.5),1.44)),var),.605,.724)
    bio=g.mix(g.rng(var,.36,.696),(.014,.028,.004),(.149,.192,.019))
    bio=g.scale(bio,g.rng(b,.36,.63,.36,1.19))
    col=g.mix(g.mul(moss,wet),raw,bio)
    col=g.scale(col,g.sub(1,g.mul(fissure,.624)))
    depth=g.add(g.add(g.mul(n,1.92),g.mul(a,.46)),g.mul(b,.16))
    nm=g.bump(g.add(g.sub(depth,g.mul(fissure,.23)),g.mul(moss,.28)),.049,.77)
    return g.finish(col,nm,Specular_IOR_Level=.25,fog=False)
slate=weathered('Schist   /   青岩',(.047,.048,.041),(.243,.236,.195),.92)
ash=weathered('Calcarenite   /   灰砂岩',(.073,.061,.039),(.325,.287,.196),.99)
light=weathered('Salt bloom   /   盐华',(.105,.092,.068),(.432,.406,.313),.86)
old=weathered('Basalt   /   墨石',(.012,.017,.013),(.148,.151,.117),.79)
paving=weathered('Paving   /   碾过的石路',(.056,.041,.027),(.31,.259,.178),.21,.17)
copper=vein('Aqueduct   /   水门铜饰',(.023,.037,.032),(.212,.298,.205),5,.454,.48,.012,fog=False)
inlay=vein('Inlay   /   黄铜嵌线',(.086,.048,.02),(.731,.42,.122),9,.385,.66,.005,fog=False)
moss=vein('Cushion moss   /   藓',(.012,.023,.003),(.145,.195,.013),8,.88,0,.026,fog=False)
K=(slate,ash,light,old,paving,copper,inlay,moss)
rocks=Scatter('Rubble   /   近景石')
def samples():
    r=random.Random(384)
    for k in range(24):
        b=Batch(*K)
        rubble(b,r,(0,0,0),(1,1,1),[0,0,0,1,3,2,4,0][k%8],0,r.uniform(.81,1.12))
        o=b.finish('R  %02d'%k,rocks.c)
        # subdivide the angular sample before abrading its edges
        be=o.modifiers.new('Clipped corners','BEVEL');be.width=.052;be.segments=2
        be.use_clamp_overlap=True
        sub=o.modifiers.new('Subdivide','SUBSURF');sub.levels=2;sub.render_levels=2
        sub.subdivision_type='SIMPLE'
        tex=bpy.data.textures.new('Erosion %02d'%k,'CLOUDS')
        tex.noise_scale=.41;tex.noise_depth=2
        d=o.modifiers.new('Weathering','DISPLACE');d.texture=tex;d.strength=.161;d.mid_level=.47
        n=o.modifiers.new('Faces','WEIGHTED_NORMAL');n.weight=26
def quarried(b,rows,p,R,z,skew,m):
    """Keep the basal and top cuts separate, with a continuous chipped arris.
    The recessed support loops let Catmull-Clark round only the worn edge.
    """
    a=np.asarray(rows)
    def soften(loop,weight):
        return loop*(1-2*weight)+weight*(np.roll(loop,1,axis=0)+np.roll(loop,-1,axis=0))
    middle=soften(a[2],.068)
    def lip(sign):
        top=soften(a[2+2*sign],.173)
        edge=soften(a[2+sign],.158)
        h=sign*z
        hub=np.asarray(p+R@V((h*skew,0,h)))
        # A shallow taper remains on the dressed face. Use matching vertex
        # indices on the two caps so fine displacement cannot split the seam.
        inner=top*.77+hub*.23
        rim=top*.894+edge*.106
        shoulder=edge*.876+top*.124
        wall=edge*.78+middle*.22
        return [inner,top,rim,shoulder,wall]
    b.loft([*lip(-1),middle,*reversed(lip(1))],m)

def worn_blocks(b,label):
    item=b.finish(label,wall,True)
    sub=item.modifiers.new('雨蚀   /   Eroded corners','SUBSURF')
    sub.levels=1;sub.render_levels=2
    sub.use_limit_surface=False
    sub.quality=1
    salt=bpy.data.textures.new('Salt spalling','CLOUDS')
    salt.noise_scale=.071;salt.noise_depth=2
    dis=item.modifiers.new('风化   /   Flaking surface','DISPLACE')
    dis.texture=salt;dis.strength=.024;dis.mid_level=.5
    return item

def ashlar(b,r,p,size,m=0,turn=0,wear=.056,skew=0,dressed=False):
    U=r.uniform
    x,y,z=V(size)*.5
    R=rot(turn);p=V(p)
    limits=min(min(x,y)*.48,z*.55,wear)
    c=np.array([U(.35,2.1)*min(x*.19,y*.22,wear) for i in range(8)])
    outline=[(-x+c[0],-y),(x-c[1],-y),(x,-y+c[2]),(x,y-c[3]),(x-c[4],y),(-x+c[5],y),(-x,y-c[6]),(-x,-y+c[7])]
    pts=[]
    for a,d in zip(outline,outline[1:]+outline[:1]):
        pts.append(a)
        n=int(hypot(a[0]-d[0],a[1]-d[1])/.093)
        for i in range(n):
            t=(i+1)/(n+1)
            pts.append((lerp(a[0],d[0],t),lerp(a[1],d[1],t)))
    def layer(t,f):
        L=[]
        for a,d in pts:
            v=limits*U(.22,1.34)
            if r.random()<.097:v*=1.71
            da=(abs(a)/x)**2*copysign(v*f,a)+limits*U(-.107,.11)
            dd=(abs(d)/y)**2*copysign(v*f,d)+limits*U(-.094,.12)
            h=z*t
            if abs(t)==1:h+=limits*U(-.12,.12)
            elif t:h=copysign(z-min(z*.67,v),t)
            L.append(tuple(p+R@V((a-da+skew*h,d-dd,h))))
        return L
    rows=[layer(-1,1),layer(-.67,.04),layer(0,0),layer(.67,.05),layer(1,1)]
    if dressed:
        return quarried(b,rows,p,R,z,skew,m)
    b.loft(rows,m,cap=False)
    for row,h in [(rows[-1],z),(rows[0][::-1],-z)]:
        tip=tuple(p+R@V((h*skew,0,h)))
        for a,d in zip(row,row[1:]+row[:1]):b.poly((a,d,tip),m)
def pave():
    r=random.Random(572);U=r.uniform
    # laid in broken courses, then sunk to conform to the sloping trail
    b=Batch(*K)
    for j in range(32):
        y=6.9+j*.428
        f=float(trail(y))
        if r.random()<.24:continue
        slope=atan(float(trail(y+.5)-trail(y-.5)))
        x=-1.24
        while x<.98:
            size=U(.41,.961);x+=size*.5
            px=f+x;py=y-sin(-slope)*x*.43
            if r.random()<.69:
                z=U(-.127,-.048)
                ashlar(b,r,(px,py,z),(size-.018,U(.34,.467),U(.169,.234)),r.choice([0,1,4,4,4,4]),(U(-.073,.076),U(-.061,.067),-.57*slope+U(-.19,.18)),.069)
            x+=size*.5
    v=np.array(b.v)
    v[:,2]+=terrain(v[:,0],v[:,1])
    b.v=v.tolist()
    b.finish('Flagstone trail',road)
    # scree has collected in narrow fans at both shoulders
    count=3200
    y=np.array([U(6.6,20.1) for i in range(count)])
    u=np.array([U(-1.41,1.41) if i%2 else r.choice([-1,1])*r.gauss(.647,.16) for i in range(count)])
    x=trail(y)+u;z=terrain(x,y)
    for a,b,h,d in zip(x,y,z,u):
        sz=U(.004,.012)+r.random()**4*(.026+.084*max(0,abs(d)-.38))
        if r.random()<.052:sz*=2.6
        rocks.place((a,b,h-.002),(sz,sz*U(.56,1.37),sz*U(.22,.62)),(U(-.25,.25),U(-.38,.26),U(-pi,pi)),r.randrange(24))
    rocks.flush('Pebbles and grus',road)
    for j in range(64):
        if j<17:cx,cy=U(-5.86,-4.43),U(8,19.36)
        elif j<26:cx,cy=U(-1.66,1.98),U(13.45,17.09)
        else:cx,cy=U(1.38,7.16),U(8.41,18.)
        s0=U(.1,.56)
        for i in range(r.randint(5,17)):
            x=r.gauss(cx,.46);y=r.gauss(cy,.39)
            sz=s0*(r.random()**2*.88+.21)
            if abs(x-trail(y))<1.17:continue
            h=terrain(x,y)
            rocks.place((x,y,h-sz*.21),(sz*1.41,sz*U(.68,1.32),sz*U(.47,1.06)),(U(-.45,.34),U(-.45,.21),U(-.57,.82)),r.randrange(24))
    rocks.flush('Tumbled rock and voussoirs',road)
def abbey():
    r=random.Random(945);U=r.uniform
    b=Batch(*K);o=Batch(*K);green=Batch(*K)
    herbs=random.Random(137)
    shoot=random.Random(7379)
    def drape(x,y,z,s):
        ivy.place((x-.04,y,z-.022),s,U(-.136,.174),r.randrange(6))
    def cap(x,y,z,dx,dy):
        for j in range(ceil(dx*dy*21)):
            px=x+U(-.39,.42)*dx;py=y+U(-.47,.47)*dy
            s=U(.072,.201)
            thick=s*U(.15,.37)
            for i in range(23):
                x0=px+herbs.gauss(0,s*.33)
                y0=py+herbs.gauss(0,s*.53)
                sz=herbs.uniform(.009,.051)
                base=V((x0,y0,z-.022))
                green.ell(base,(sz*1.18,sz*1.32,sz*.687),7,7,3)
                if sz>.033 and x0>-6.7:
                    # Individual shoots break the profile of the moss cushions.
                    for j in range(13):
                        t=shoot.uniform(0,tau);r0=shoot.uniform(.18,.92)
                        out=V((cos(t),sin(t),0))
                        pos=base+sz*(r0*out+Z*(.53-.34*r0*r0))
                        tip=pos+sz*(out*.34+Z*shoot.uniform(.19,.62))
                        w=.0026*Z.cross(out)
                        green.poly([pos-w,pos+w,tip],7)
            grass.place((px,py,z-.014),U(.49,1.12),U(-.64,.52),r.randrange(7))
            if r.random()<.058:fern.place((px,py,z),U(.37,.79),0,r.randrange(5))
    # broken masonry wall following the trail
    lengths=[24.5,23.1,21.4,19.2,17.77,14.61,14.22,12.86,12.08,11.06,10.68,10.28,10.25,10,9.98,9.84,9.88,9.78]
    h=-2.56
    for j,L in enumerate(lengths):
        dh=U(.36,.58) if j not in (4,8,11) else .231
        y=7.39+U(-.37,.37)
        while y<L-.21:
            dy=U(.56,1.71) if L-y>1.82 else L-y
            dx=U(1.32,1.63)+(.25 if dh<.24 else 0)
            x=-6.68+.086*(y-10)+.074*sin(y*1.6)+U(-.046,.043)
            z=h+dh*.5
            top=j+1==len(lengths) or y+dy>lengths[j+1]
            m=r.choice([0,0,1,1,1,2,3])
            ashlar(b,r,(x,y+.5*dy,z),(dx,dy-.017,dh+.013),m,(U(-.021,.02),U(-.034,.037),U(-.093,-.035)),.068,dressed=True)
            if top:
                cap(x,y+.5*dy,h+dh,dx,dy)
                if r.random()<.7:drape(x+.5*dx,y+.5*dy,h+dh,U(.44,1.34))
            elif dh<.24 or r.random()<.077:
                cap(x+.52*dx,y+.5*dy,h+dh,.15,dy)
                if r.random()<.64:drape(x+.5*dx,y+.5*dy,h+dh,U(.47,1.67))
            y+=dy
        h+=dh
    worn_blocks(b,'Dry joints   /   砌石')
    # Pier cut into the flank of the gate
    for k,(x,y,top,R) in enumerate([(-6.48,9.94,5.34,.99),(-5.96,12.84,1.88,.831),(-5.26,16.21,.99,.69),(-4.92,20.02,-.64,.48)]):
        h=-2.12 if k!=3 else -4.1
        while h<top-.05:
            dh=min(top-h,U(.381,.83))
            ashlar(b,r,(x,y,h+.5*dh),(2.02*R,1.67*R,dh+.009),r.choice([0,1,1,2]),U(-.09,-.042),.075,dressed=True)
            if h+dh>=top-.01:
                cap(x,y,h+dh,2*R,1.64*R)
                for _ in range(3):drape(x+R,y+U(-.72,.72)*R,h+dh,U(.3,1.97))
            if h+dh<top-.45 and r.random()<.32:
                ashlar(o,r,(x+R*.134,y,h+dh-.045),(R*1.9,1.775*R,.17),1,-.076,.035)
                cap(x+1.01*R,y,h+dh+.04,.29,1.86*R)
                if r.random()<.41:drape(x+R*1.064,y-.42*R,h+dh+.04,U(.68,1.21))
            h+=dh
        if k<3:
            px=x+R;py=y-.5*R
            # Engaged fluted pillar and ornamental collar
            off=-1.44
            o.lathe((px,py,off),[(-.41,.63*R),(.07,.58*R),(.19,.57*R),(.24,.48*R),(.26,.51*R),(.32,.54*R),(.42,.43*R),(.46,.382*R)],[0,2,1,3,2,1,0],12)
            h=off+.46
            capH=top-U(.11,.34)
            while h<capH-.09:
                dh=min(capH-h,U(.42,.81))
                o.lathe((px,py,h),[(0,.346*R),(.018,.39*R),(dh-.04,.379*R),(dh-.012,.36*R)],r.choice([1,0,2]),12)
                h+=dh
            for u,v in unit(12):
                if u<-.2:continue
                o.stick((px+.37*R*u,py+.37*R*v,-.98),(px+.37*R*u,py+.37*R*v,capH-.04),.036*R,.031*R,0,6)
            for z in [-.79,capH-.23]:
                o.lathe((px,py,z),[(-.058,.384*R),(-.045,.423*R),(.023,.428*R),(.029,.438*R),(.036,.431*R),(.054,.39*R)],[1,5,6,6,0],12)
            cap(px,py,h,.7*R,.66*R)
            drape(px+.367*R,py,h,U(.41,1.21))
    worn_blocks(b,'North gate   /   门柱残体')
    for x,y,h,size in [(-5.41,10.48,3.8,1.98),(-5.43,10.11,4.52,1.87),(-5.46,10.57,2.54,1.11),(-5.81,10.79,1.39,1.48),(-5.1,13.09,1.85,1.01),(-4.6,16.21,.99,1.14)]:
        drape(x,y,h,size)
    dial()
    o.finish('Reeding & collars   /   附柱',wall,edge=.0055)
    green.finish('Cushion moss   /   顶苔',wall,True)
    grass.flush('Wall grass',wall);ivy.flush('Hanging ivy',wall)
    fern.flush('Papery fronds',wall)
    for item in wall.objects:
        item.location.x-=1.09
        item.location.y-=.107
    for i in range(49):
        x=U(-5.36,-4.1);y=U(8.34,18.3)
        fern.place((x,y,terrain(x,y)),U(.62,1.16),U(0,tau),r.randrange(5))
    fern.flush('Wall ferns',wall)
    log('Gate')
def build():
    samples();pave();abbey()

def shadow():
    # The unseen eastern gatepost and a wind-pruned alder shade the near verge
    from woods import forests
    r=random.Random(301)
    b=Batch(*K)
    for x,y,z,height in [(7.6,2.,-4.6,6.),(7.,4.39,-4.8,4.41),(6.83,6.12,-4.5,2.1)]:
        b.box((x,y,(z+height)*.5),(1.6,2.46,height-z),1)
    delta=float(env.get('GATE_SHIFT','-1.85'))
    b.finish('East buttress',tideway,loc=(0,delta,0))
    for x,y,z,s in [(8.56,.52,-3.,11.84),(8.64,3.54,-3.63,9.87),(7.7,5.51,-4.26,6.76)]:
        forests.place((x,y+delta,z),s,r.random(),r.randrange(8,15))
    forests.flush('East bank    /    alder',tideway)

def dial():
    glass=simple('Chrysocolla   /   硅孔雀石',(.003,.229,.193),.21,.38,.28,False)
    b=Batch(*K,glass)
    r=random.Random(92127)
    for x,y,z,d in [(-5.129,12.425,.42,.831),(-4.57,15.865,-.051,.69)]:
        a=-1.047
        u=V((cos(a),sin(a),0));w=Z.cross(u)
        p=V((x,y,z))+u*(.387*d)
        def loc(s,t,off):return p+d*(w*s+Z*t+u*off)
        def ring(rad,width,off,m):
            b.tube([loc(rad*cos(t),rad*sin(t),off) for t in np.linspace(0,tau,52)],width*d,m,7)
        b.lathe(p,[(s*d,h*d) for s,h in [(-.138,.287),(-.012,.312),(.022,.31),(.037,.29),(.046,.252),(.051,.228)]],[0,1,1,5,3],16,orient(u))
        ring(.267,.014,.042,5);ring(.218,.007,.057,5)
        if z>0:
            ring(.154,.011,.061,6);ring(.09,.008,.057,5)
        for k in range(32):
            a=k*tau/32
            if z<0 and 5<k<18:continue
            b.stick(loc(.161*cos(a),.161*sin(a),.06),loc(.208*cos(a),.208*sin(a),.061),d*(.008 if k%4 else .012),.003,5 if k%2 or z<0 else 6,5)
        b.stick(loc(0,0,.045),loc(0,0,.118),.068*d,.024*d,5,8)
        if z>0:
            b.tube([loc(0,-.335,.06),loc(0,0,.129),loc(0,.396,.059)],[.001,.038*d,.001],6,6)
            # Bronze axle, bezel and the same blue-green stone as the travel staff.
            b.lathe(p,[(s*d,h*d) for s,h in [(.122,.048),(.146,.049),(.156,.046),(.16,.038),(.174,.037),(.18,.029),(.19,.022),(.196,.007)]],[5,6,5,6,6,8,8],14,orient(u))
            ring(.108,.0041,.054,6)
            ring(.238,.0037,.048,6)
            for k in range(96):
                a=k*tau/96
                v=cos(a);t=sin(a)
                if k%12==0:
                    b.lathe(loc(.256*v,.256*t,.041),[(0,.017*d),(.018*d,.016*d),(.024*d,.01*d)],[5,6],8,orient(u))
                elif k%3==0:
                    b.stick(loc(.107*v,.107*t,.054),loc(.123*v,.123*t,.054),.004*d,.001*d,5,5)
                else:
                    b.stick(loc(.22*v,.22*t,.055),loc(.235*v,.235*t,.053),.0027*d,.002*d,5,4)
            for k in range(8):
                a=(k+.5)*tau/8
                def sunray(t,x):
                    return loc(t*cos(a)-x*sin(a),t*sin(a)+x*cos(a),.055)
                b.tube([sunray(.107,0),sunray(.131,.011),sunray(.151,0),
                        sunray(.131,-.011),sunray(.107,0)],.0026*d,6,5)
        for j in range(13):
            h=-.35-j*.053
            if z+h*d<-.88:continue
            if j in [3,9]:continue
            l=.078 if j%4 else .123
            b.stick(loc(-l,h,.005),loc(l,h,.005),.0072,.009,5 if j%4 else 6,5)
    b.finish('Benchmarks   /   潮标',wall)
