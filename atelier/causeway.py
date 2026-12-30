"""Tide road. The elevated channel is still carrying meltwater."""
from kit import *
from land import WATER
from meridian import mats,pt
tide=collection('08    ·    退潮之路   /   The drowned road')
def limestone(foot=False):
    g=Surface('Keel stone    /    浸水石' if foot else 'Grey tufa    /    石灰华',(.14,.126,.086) if foot else (.187,.18,.154))
    a=g.noise(g.p,.19,5,.68)
    b=g.noise(g.scale(g.p,(1,1,.26)),.083,4,.65)
    v=g.add(a,g.mul(b,.89))
    z=g.xyz(g.p)[2]
    base=g.mix(g.rng(v,.73,1.14),(.056,.067,.046),(.403,.377,.284))
    moss=g.mix(g.rng(a,.31,.59),(.013,.031,.009),(.112,.136,.021))
    wet=g.rng(g.add(z,g.mul(b,3)),WATER+21,WATER+9)
    col=g.mix(wet,base,moss)
    # Each course is offset, jointed and pitted. Project along a diagonal
    # of the aqueduct so the mortar turns the corners of a buttress.
    x,y,z=g.xyz(g.p)
    a0=g.noise(g.p,.826,4,.63)
    pits=g.noise(g.p,3.8,4,.65)
    runs=g.noise(g.scale(g.p,(1,1,.086)),1.37,5,.595,.198)
    h=g.mul(g.add(z,g.add(g.mul(a,.4),g.mul(a0,.193))),.379 if foot else .529)
    v0=g.math('FRACT',h)
    j=g.math('FLOOR',h)
    axis=g.add(g.mul(x,.647),g.mul(y,1.255))
    u=g.add(g.add(g.mul(axis,.322),g.mul(a0,.089)),g.math('SINE',g.mul(j,9.81)))
    u0=g.math('FRACT',u)
    slab=g.math('SINE',g.add(g.mul(g.math('FLOOR',u),27.217),g.mul(j,95.097)))
    col=g.scale(col,g.add(1,g.mul(slab,.203)))
    def edge(f):return g.math('MINIMUM',f,g.sub(1,f))
    groove=g.math('MINIMUM',g.mul(edge(u0),1.54),edge(v0))
    spoil=g.rng(g.add(pits,g.mul(runs,.496)),.415,1.011,.032,.093)
    seam=g.rng(g.sub(spoil,groove),.0,.045)
    streak=g.rng(runs,.296,.624,.679,1.16)
    age=g.mul(g.mul(streak,g.sub(1,g.mul(seam,.481))),g.rng(pits,.235,.696,.602,1.273))
    col=g.scale(col,age)
    col=g.scale(col,g.rng(g.add(z,pits),WATER+.84,WATER+1.93,.493,1.))
    if foot:
        col=g.scale(col,(.682,.667,.731))
        col=g.mix(g.rng(g.add(z,g.mul(pits,1.71)),WATER+10,WATER+.63,0,.60),col,(.011,.023,.023))
    v=g.add(v,g.add(g.mul(pits,.359),g.mul(runs,.26)))
    v=g.sub(v,g.mul(seam,.329))
    return g.finish(col,g.bump(v,.281,.739))
tufa=limestone()
flag=vein('Streamers',(.118,.003,.001),(.591,.033,.007),.124,.71,0,.03)
stone=(tufa,mats[8],mats[0],mats[2],mats[6],flag,mats[1],limestone(True))
up=V((0,0,1))
def shrine(b,p,size,broken=0):
    seat=V(p)
    def at(x=0,y=0,z=0):return seat+V((x,y,z))*size
    def drum(x,y,profile,m,N=12):
        b.lathe(at(x,y),[(z*size,r*size) for z,r in profile],m,N)
    drum(0,0,[(-223,19),(-19,18),(-17,21),(-12,21),(-9,18),(-4,17),(-2,19),(-.1,19),(0,16)],[0,1,1,0,0,1,4,0],16)
    for i,(u,v) in enumerate(unit(8)):
        ht=29+(5 if i%2 else 1)-((3*i+4)%18 if broken else 0)
        drum(12*u,12*v,[(-5,5),(2,5),(4,3.8),(9,2.44),(ht-1,2.24),(ht,2.82),(ht+2,2.38),(ht+4,2.27),(ht+(7 if broken else 12),.043)],[1,1,4,0,4,0,2,2],8)
        b.stick(at(16*u,16*v,-31),at(12*u,12*v,6),4*size,2*size,0)
    if not broken:
        drum(0,0,[(24,10),(28,15),(30,17),(31,17),(36,9),(43,7),(58,2),(61,2.6),(72,.166)],[1,0,3,2,2,2,3,3],12)
        for u,v in unit(8):
            b.stick(at(u*15,v*15,31),at(u*7,v*7,42),.81*size,.19*size,3)
    else:
        drum(0,0,[(0,4),(14,3),(15,4),(19,2),(26,.06)],2,6)
def bridge(p1,p2,n,deck,missing=(),scale=1):
    from woods import forests,bark,birch,alder,yew
    r=random.Random(967);U=r.uniform
    x,y,z=p1
    d=(V(p2)-V(p1));d.z=0
    length=d.length;side=d.normalized()
    w=length/n;A=atan2(side.y,side.x)
    b=Batch(*stone);f=Batch(*stone);trim=Batch(*stone)
    def at(t,u,h):return V((x,y,deck))+side*(t*w)+up.cross(side)*u*scale+up*h*scale
    def block(t,z,W,D,H,m=0,offset=0):
        b.box(at(t,offset,z),(W*scale,D*scale,H*scale),m,A,min(W,D)*.09*scale)
    ivy=Batch(bark,yew,alder,birch)
    twigs=random.Random(1377);L=twigs.uniform
    normal=up.cross(side)
    def hanging(p,d,reach):
        # A cape of wind-pruned foliage on the ledge, ending in loose vines.
        tangent=d.cross(up)
        for strand in range(twigs.randint(3,8)):
            spread=L(-1,1)
            length=reach*L(.25,1.18)*(.979-.37*abs(spread))
            phase=L(0,tau)
            start=p+spread*tangent*L(.7,1.9)
            steps=round(length*3.86)+6
            pts=[];thick=[]
            for j in range(steps):
                t=j/(steps-1)
                q=start+d*(.226+.12*sin(10*t+phase)+.24*t)+tangent*(.28*sin(7*t+phase)+.431*t*t)-up*(length*t)
                pts.append(q);thick.append(.049-.043*t)
                for k in range(twigs.randrange(2,6)):
                    h=tau*L(0,1)
                    fdir=d*cos(h)+tangent*sin(h)
                    a=q+fdir*.022
                    v=(fdir*L(.51,1.66)-up*L(.18,1.2))*L(.156,.424)*(1.-.74*t**2)
                    axis=up.cross(fdir)*(.364*v.length)
                    c=a+v*.47+up*.035
                    M=twigs.choice((1,1,1,2,2,3))
                    ivy.poly([a,c-axis,a+v,c+axis],M)
            ivy.tube([p-1.42*d,start-.85*d]+pts,[.131,.101]+thick,0,4)
    for i in range(n+1):
        block(i,-76,10.8,19.1,119)
        block(i,-71,14.4,22,18,7)
        block(i,-62.4,15,23,1.94,4)
        block(i,-45.6,12.6,19.6,2.4,1)
        block(i,-41,12.4,20.7,1.34,4)
        block(i,-36,10.2,18.3,18)
        block(i,-26,13.3,19.7,3,1)
        block(i,-12.1,9.3,17.4,24)
        block(i,-4.1,12.3,19.1,2.8,1)
        block(i,-1.7,13.7,19,.83,4)
        block(i,.47,10.2,17.9,3.8,0)
        # A stepped cutwater and iron lewis slots above the flood line.
        block(i,-82,13.6,22.64,4.7,7)
        block(i,-79.86,14.4,22.91,1.12,4)
        block(i,-77,14.85,22.38,.83,0)
        block(i,-65,14.83,22.38,.82,0)
        for u in (-8.4,-5.7,5.7,8.4):
            block(i,-71,14.67,.536,11.81,0,u)
        for u in (-6.36,6.36):
            block(i,-53.8,11.6,1.03,16,1,u)
            block(i,-34.2,11.2,.83,13.7,1,u)
            block(i,-28.7,12.41,1.94,1.34,4,u)
        for h in (-39,-35,-30):
            block(i,h,11.11,9.3,.27,1)
        for u in (-4.2,-2.14,0,2.14,4.2):
            block(i,-54,11.14,.49,9.1 if abs(u)<1 else 6.7,1,u)
        for u in (-3.81,-1.27,1.27,3.81):
            block(i,-71.1,14.643,1.013,3.6,6,u)
        # River face. Flanking blades and small survey plaques reuse the
        # dial motif. Some have lost the pointer and centre pin.
        for sign in (-1,1):
            def atFace(x,h,d=5.56):
                return at(i+d*sign*scale/w,x,h)
            # Bronze mooring rings fitted a little above high water.
            for u in (-6.22,6.22):
                trim.box(atFace(u,-81.9,6.89),(.321,1.74,2.01),2,A,.145)
                trim.stick(atFace(u,-81.6,6.98),atFace(u,-81.6,7.81),.336,.291,6,9)
                for off in (-.687,.687):
                    for zf in (-82.74,-81.14):
                        trim.stick(atFace(u+off,zf,7.04),atFace(u+off,zf,7.26),.101,.086,3)
                trim.tube([atFace(u+.569*cos(t),-82.05+.569*sin(t),7.467)
                           for t in np.linspace(0,tau,22)],.087,3,7)
            for z0,d0 in [(-24.6,6.6),(-40.26,6.23),(-61.5,7.36),(-79,7.27)]:
                if twigs.random()<.54:
                    hanging(atFace(twigs.choice((-1,1))*L(3.9,7.64),z0,d0),side*sign,L(2.16,9.61))
            # Sills of the old service gallery and its flood graduations.
            for low,thick in [(-5.41,6.18),(-24.65,6.67),(-27.33,6.66),(-44.52,6.32),(-63.83,7.23),(-78.23,7.21)]:
                trim.box(atFace(0,low,thick),(.395,scale*17.64,.286),2,A,.077)
            for k in range(-4,5):
                v=atFace(k*1.935,-27.86,5.8)
                trim.box(v,(1.176,.981,1.611),1,A,.116)
                trim.stick(v+side*sign*.58,v+side*sign*.729,.238,.197,3,7)
            for k in range(28):
                v=atFace(7.43,-47.6-.462*k,5.42)
                trim.box(v,(.116,.832 if k%4 else 1.888,.094),4 if k%4==0 else 6,A)
            if (i+sign)%5!=0:
                loc=atFace(0,-34.5,5.41)
                trim.lathe(loc,[(.06*scale,3.27*scale),(.48*scale,3.27*scale),
                               (.72*scale,2.77*scale)],[1,2],16,orient(sign*side))
                trim.tube([atFace(2.24*cos(t),-34.5+2.24*sin(t),6.23)
                           for t in np.linspace(0,tau,37)],.194*scale,4,6)
                trim.tube([atFace(1.38*cos(t),-34.5+1.38*sin(t),6.21)
                           for t in np.linspace(0,tau,32)],.084*scale,3,5)
                for idx,(du,dh) in enumerate(unit(32)):
                    a=1.391 if idx%4==0 else 1.756
                    trim.stick(atFace(du*a,-34.5+dh*a,6.19),atFace(du*2.176,-34.5+dh*2.176,6.22),
                               .078,.114,3 if idx%4==0 else 4,5)
                    if not idx%4:
                        trim.stick(atFace(du*2.81,-34.5+dh*2.81,5.97),
                                   atFace(du*2.81,-34.5+dh*2.81,6.28),.171,.116,3,6)
                if i%4!=3:
                    trim.tube([atFace(0,-39.8,6.21),atFace(0,-34.5,6.69),atFace(0,-28.36,6.21)],
                              [.026*scale,.69*scale,.038*scale],3,6)
        for s in (-1,1):
            for level in (-55,-25,-6,2):
                if twigs.random()<.78:
                    hanging(at(i+L(-.021,.021),s*(11.28 if level<0 else 9.79),level),normal*s,L(2.28,12.41))
            block(i,-28.1,4.7,2.8,54,1,s*9.11)
            b.lathe(at(i,s*8.15,0),[(a*scale,t*scale) for a,t in [(0,2.76),(2,2.97),(3,2),(6,2),(11,.14)]],[1,4,0,2],6)
            for h in [-62,-56,-46,-26,-23,-6,-2]:
                block(i,h,5.7,4.1,U(.47,1.3),r.choice((0,1,4)),s*9.16)
            for j in [-1,1]:
                p=at(i+j*.034,s*10.36,-29)
                trim.stick(p-up*27*scale,p+up*23*scale,.72*scale,.51*scale,4,6)
            for j in range(18):
                p=at(i+U(-.066,.066),s*U(6.7,10.8),r.choice([-63,-6,-26,1,2]))
                forests.place(p-up*1.65,U(1.69,5.46),U(0,6.28),r.randrange(8,15))
                if r.random()<.54:
                    f.tube([p,p+V((.28,.19,-2)),p+V((-.091,.28,U(-12,-3)))],[.436,.21,.019],0)
    for i in range(n):
        ruined=i in missing
        for direction in (1,-1):
            def atCurve(t,dh,du):
                # elliptical arcade with a pointed crown
                x=.047+.453*(1-cos(.5*pi*t))
                h=-36+28.6*sin(.5*pi*t)+2.4*t**3
                return at(i+(x if direction>0 else 1-x),du,h+dh)
            rows=[];rims=[]
            last=.22 if ruined else 1.
            for t in np.linspace(0,last,17):
                base=[atCurve(t,0,u) for u in (-6.5,6.5)]
                rows.append([*base,V((base[1].x,base[1].y,deck)),V((base[0].x,base[0].y,deck))])
                rims.append(atCurve(t,1.2,-6.76))
            b.loft(rows,0)
            for du in (-6.14,-4.94,4.94,6.14):
                trim.tube([atCurve(t,-.074,du) for t in np.linspace(0,last,28)],.312*scale,1,6)
            for j in range(17):
                t0=j/17
                if t0+.057>last:break
                mat=1 if (j+direction+i)%4==0 else 0
                for s in (-1,1):
                    h1=3.72+twigs.uniform(-.26,.27)
                    trim.loft([[atCurve(t,h,s*ofs) for h,ofs in [(-.18,7.22),(.28,8.48),(h1,8.14),(h1+.122,6.42),(.18,6.24)]]
                               for t in (t0,t0+.028,t0+.0567)],mat)
            for s in (-1,1):
                if not ruined:
                    for j in range(twigs.randrange(1,4)):
                        t=twigs.uniform(.21,.98)
                        pos=atCurve(t,1.84,s*8.46)
                        hanging(pos,normal*s,L(1.21,6.47))
                for dh,du,m,t in [(1.26,s*6.66,1,1.72),(3.4,s*6.58,4,.49)]:
                    trim.tube([atCurve(ti,dh,du) for ti in np.linspace(0,last,23)],t*scale,m,7)
                for t in np.linspace(.212,last,10):
                    base=atCurve(t,0,s*7)
                    hi=atCurve(t,3.46,s*7)
                    trim.stick(base,hi,.37*scale,.35*scale,0,5)
            seg=(1-cos(.5*pi*last))*.46
            c=i+(seg*.5+.047 if direction>0 else 1-seg*.5-.047)
            block(c,-.68,seg*w/scale,17.1,2.14,1)
            for s in (-1,1):
                block(c,1.04,seg*w/scale,1.68,2.25,4,6.77*s)
                block(c,2.36,seg*w/scale,2.56,.86,0,6.77*s)
                for j in range(17):
                    tt=c+U(-.48,.48)*seg
                    if r.random()<.43:forests.place(at(tt,6*s,1.9),U(1.1,3.8),U(0,tau),r.randrange(8,15))
                    block(tt,U(2.4,3.4),U(.62,2.42),1.85,U(.47,1.32),r.choice((0,1,4)),s*6.8)
        if ruined:
            for j in range(19):
                block(i+U(.1,.26),U(-101,-88),U(3,14),U(3,17),U(11,28),r.choice((0,1)),U(-6,13))
    forests.flush('Pier gardens',tide)
    f.finish('Tufa deposits',tide)
    ivy.finish('帘叶    /    Hanging gardens',tide)
    b.finish('Masonry    /    渡槽',tide)
    trim.finish('Intrados    /    拱圈',tide)
    return at

def whitewater(name,veil=False):
    """Faster filaments break up into a warm veil of aerosol at dusk."""
    g=Surface(name,(.443,.645,.702),.36,.047)
    co=g.scale(g.p,(1,1,.147))
    churn=g.noise(co,.841,4,.54,.212)
    ripple=g.noise(co,5.86,3,.637,.367)
    t=g.rng(g.xyz(g.p)[2],-13,WATER)
    phase=g.add(g.mul(churn,.692),g.mul(ripple,.476))
    bubbles=g.rng(g.add(phase,g.mul(t,.149)),.472,.794)
    sunset=g.node('Attribute','Last light',attribute_type='VIEW_LAYER',attribute_name='Afterglow').outputs['Fac']
    dark=g.mix(sunset,(.041,.262,.312),(.157,.319,.376))
    lit=g.mix(sunset,(.753,.912,.997),(.979,.851,.692))
    albedo=g.mix(bubbles,dark,lit)
    # Direct light scattered forward through the aerated flow.
    glint=g.math('POWER',g.rng(phase,.475,.795),2)
    glow=g.add(.219 if not veil else .341,g.mul(glint,.784 if not veil else 1.44))
    emission=g.mix(sunset,albedo,g.scale(albedo,(1.01,.837,.636)))
    nm=g.bump(g.add(churn,ripple),.083,.473)
    layer=g.rng(phase,.372,.761,.087,.646) if veil else g.rng(phase,.344,.699,.539,.972)
    layer=g.mul(layer,g.rng(t,.61,.985,1.,.269 if veil else .35))
    through=g.node('BsdfTransparent')
    mix=g.node('MixShader',inputs={0:layer,1:through.outputs[0],2:g.bs.outputs[0]})
    return g.finish(albedo,nm,mix.outputs[0],Roughness=g.rng(churn,.28,.69,.19,.68),
                    Emission_Color=emission,Emission_Strength=glow,IOR=1.339)

def cascade(p,width,height,N):
    r=random.Random(842)
    U=r.uniform
    flow=norm((-211,665,0))
    across=flow.cross(up)
    flight=sqrt(2*height/9.81)
    plunge=p+flow*(3.93*flight)-across*1.35
    plunge.z=WATER
    film=whitewater('Falls   /   雪水')
    veil=whitewater('Spume   /   轻沫',True)
    dew=simple('Aerosol    /    雾滴',(.901,.865,.741),.314,.03,.472)
    edge=simple('Spindrift   /   浪尖',(.87,.914,.941),.25,.04,1.08)
    foam=simple('Foam   /   水沫',(.382,.565,.658),.64,.01,.217)
    b=Batch(film,veil,dew,edge,foam)
    # The intact centre of the fall follows a family of neighbouring
    # parabolas. Water torn off the surface disperses and lags behind.
    for j in range(N*3):
        fine=j>=N
        edgepos=U(-.496,.496)
        w0=U(.054,.151) if fine else U(.119,.329)
        origin=p+across*(edgepos*width)+up*U(-.64,.379)
        speed=U(3.136,4.81) if not fine else U(2.84,5.641)
        throw=U(-.896,.424) if not fine else U(-1.28,1.17)
        phi=U(0,tau);phase=U(0,tau)
        reach=U(.57,1.078) if fine else (U(.697,.997) if j%5==1 else 1.035)
        points=[];radii=[]
        for k in range(92):
            t=reach*(k/91)**.814
            dt=t*flight
            fall=.5*9.81*dt*dt
            sway=(.038+.252*t)*(.713*sin(27*t+phi)+.396*sin(65*t+phase)+U(-.26,.26))
            wind=throw*dt-.694*t*t+sway
            c=origin+flow*(dt*speed+sway*.63)+across*wind-up*fall
            w=w0*(1.-t*.62+.284*sin(52*t+phi)+.117*sin(123*t+phase)+U(-.131,.114))
            if fine:w*=.87+.28*t
            points.append(c);radii.append(max(.009,w))
            if k>11 and r.random()<(.48 if fine else .29):
                # Spray detaches from the jet and catches the backlight.
                for part in range(2 if fine else 1):
                    v=c+(across*r.gauss(0,1.37)+flow*r.gauss(0,1.14))*t
                    rw=U(.008,.048)
                    stick=up*U(.047,.496)
                    b.poly([v-across*rw,v+across*rw,v-stick+across*rw*.6,v-stick-across*rw*.38],r.choice([1,1,2,3]))
        if fine:
            rows=[[v-across*w,v+across*w+flow*.019] for v,w in zip(points,radii)]
            b.loft(rows,1,False,False)
        else:
            b.tube(points,radii,0,6)
    b.finish('Spillway    /    高坝落水',tide,True)
    # A shallow field of broken froth, fine rising jets and outgoing wakes.
    for j in range(1624):
        x,y=r.gauss(0,4.21),r.gauss(0,3.051)
        h=exp(-.027*(x*x+y*y))
        a=U(.073,.475)*(.36+.87*h)
        pos=plunge+V((x,y,U(-.012,.728)*h+a*.22))
        b.ell(pos,(U(1.,2.8)*a,U(.74,1.78)*a,U(.44,1.23)*a),r.choice([0,2,4,4,3]),7,4)
        if j%3:continue
        drift=V((U(-2.87,2.51),U(-2.43,2.2),0))
        v=pos+drift+up*(U(.15,5.93)*h)
        b.ell(v,(.031,.034,U(.047,.122)),r.choice([2,3]),5,3)
        if j%9:continue
        arc=[pos+drift*t+up*(v.z-pos.z)*sin(t*pi) for t in np.linspace(0,1,14)]
        b.tube(arc,np.linspace(a*.23,.013,14),1,4)
    for j in range(239):
        phi=U(0,tau)
        rad=U(6,23)
        def spot(angle):
            return plunge+V((rad*cos(angle),rad*.68*sin(angle),U(.006,.092)))
        b.tube([spot(phi+.019*k) for k in range(6)],[.016,.053,.077,.064,.053,.013],r.choice([1,2,4]),4)
    b.finish('Boil   /   激浪',tide,True)
    if on('AIR'):
        import air
        haze=air.gas('Water vapour',.109,.087,.383,.513,(.446,.673,.799),(1.474,1.18,.766))
        air.billow('Spindrift',tide,plunge+V((-2,0,4)),(31,18,18),haze)
        mid=air.gas('Water curtain',.173,.071,.357,.516,(.39,.61,.697),(1.186,.936,.629))
        air.billow('Blown foam',tide,plunge+V((1.77,-2.36,26)),(15,17,43),mid,(.177,.074,0))
def build():
    b=Batch(*stone)
    loc=bridge((209,1618,0),(420,953,0),12,-17,[3],.812)
    shrine(b,loc(0,0,0),1.04,1)
    shrine(b,loc(6,0,0),.72,0)
    b.finish('Watch houses    /    渡口',tide)
    shrine(b,(-261,944,39),.72,1)
    shrine(b,(829,2794,304),1.42,1)
    b.finish('Flood temples   /   测潮亭',tide)
    cascade(loc(3.876,0,1.84),8.1,71,62)
    log('Crossing')
