from kit import *
from instances import Scatter, rubble, pillars
import ctypes
def scour(z,meters,k):
    module=HOME/'proofs'/'ice.dylib'
    if not module.exists() or not on('ERODE'):return z,z*0
    c=ctypes.CDLL(str(module))
    f=c.scour
    f.restype=None
    f.argtypes=[ctypes.c_void_p,ctypes.c_void_p,ctypes.c_int,ctypes.c_int,ctypes.c_float]
    h=np.array(z/meters,dtype='f',order='C')
    trail=np.zeros_like(h)
    f(h.ctypes.data,trail.ctypes.data,len(h),k,1.15)
    return h*meters,trail
land=collection('03    ·    山川   /   The hanging valley')
crags=collection('绝壁   /   Escarpments',land)
summits=collection('大雪岭   /   Snowline',land)
shores=collection('湖岸   /   Headlands',land)
WATER=-86
def glacier():
    g=Surface('Nunatak    /    雪与黑片麻岩',(.55,.65,.7))
    p=g.p
    s=g.scale(p,(1.0,1.0,.62))
    n=g.noise(s,.0046,7,.64,.26)
    grain=g.noise(s,.089,5,.59,.22)
    z=g.xyz(p)[2]
    h=g.xyz(g.geom('Normal'))[2]
    rock=g.mix(g.rng(g.add(n,g.mul(grain,.45)),.57,.82),(.014,.023,.032),(.164,.181,.199))
    veins=g.noise(g.scale(p,(1,.79,3.8)),.016,6,.68,.32)
    rock=g.scale(rock,g.rng(veins,.44,.62,.44,1.36))
    t=g.add(g.add(g.rng(z,-130,1450,-.39,.58),h),g.mul(g.sub(n,.5),1.46))
    t=g.add(t,g.mul(g.sub(grain,.5),.64))
    snow=g.rng(g.add(t,g.rng(g.attr('Chute'),.21,1.29,0,.138)),.764,.817)
    white=g.mix(g.rng(n,.33,.62),(.53,.69,.86),(.92,.975,1))
    normal=g.bump(g.add(g.add(grain,g.mul(1.7,n)),veins),7.6,.69)
    return g.finish(g.mix(snow,rock,white),normal)
ice=glacier()
def granite():
    g=Surface('Gneiss    /    纵裂的山体',(.127,.15,.13))
    co=g.scale(g.p,(1,1,.31))
    rip=g.noise(co,.042,6,.61,.41)
    fine=g.noise(co,.36,5,.68,.26)
    sediment=g.noise(g.scale(g.p,(.34,.26,1)),.16,5,.66,.29)
    warp=g.node('TexNoise',inputs={0:co,'Scale':.084,'Detail':5,'Roughness':.65}).outputs['Color']
    broken=g.node('VectorMath',inputs={0:co,1:g.scale(warp,3.8)},operation='ADD').outputs[0]
    joints=g.node('TexVoronoi',feature='DISTANCE_TO_EDGE',inputs={0:broken,'Scale':.103}).outputs[0]
    fracture=g.mul(g.rng(joints,.076,.008),g.rng(sediment,.31,.52))
    rock=g.add(g.add(rip,g.mul(fine,.73)),g.mul(sediment,.49))
    stone=g.mix(g.rng(rock,.89,1.29),(.014,.02,.025),(.132,.129,.107))
    stone=g.scale(stone,g.sub(1,g.mul(fracture,.82)))
    z=g.xyz(g.geom('Normal'))[2]
    if on('WEATHER'):
        humus=g.noise(g.p,.232,5,.632,.46)
        patch=g.add(g.mul(g.sub(rip,.5),1.68),g.mul(g.sub(humus,.5),1.24))
        moss=g.rng(g.add(z,patch),.281,.83)
        grain=g.noise(g.scale(g.p,(1,1,.76)),1.54,4,.63)
        stone=g.scale(stone,g.rng(grain,.22,.71,.67,1.18))
        stone=g.scale(stone,g.rng(g.add(humus,sediment),.64,1.31,.61,1.32))
        if on('BEDDING'):
            slips=g.scale(g.p,(.57,.79,1.91))
            slips=g.node('VectorMath',inputs={0:slips,1:g.scale(warp,6.1)},operation='ADD').outputs[0]
            joints2=g.node('TexVoronoi',feature='DISTANCE_TO_EDGE',inputs={0:slips,'Scale':.143}).outputs[0]
            scars=g.mul(g.rng(joints2,.054,.003),g.rng(rip,.36,.67))
            scars=g.mul(scars,g.rng(humus,.33,.62,.22,1))
            stone=g.scale(stone,g.sub(1,g.mul(scars,.81)))
            stone=g.scale(stone,g.rng(g.mul(grain,sediment),.128,.311,.73,1.12))
        if on('LICHEN'):
            # Silica veins on flaked slabs and irregular colonies of yellow
            # crustose lichen. The colonies thin out on overhangs.
            mineral=g.noise(g.scale(g.p,(.698,.753,1.746)),.135,5,.636,1.07)
            high=g.noise(g.p,4.79,4,.628,.219)
            s=g.add(g.add(g.mul(humus,.78),g.mul(grain,.62)),g.mul(high,.417))
            s=g.add(s,g.mul(g.sub(mineral,.5),.568))
            lich=g.mul(g.rng(s,1.076,1.178),g.rng(z,-.174,.21))
            crust=g.mix(g.rng(humus,.52,.757),(.079,.118,.043),(.268,.199,.037))
            crust=g.scale(crust,g.rng(high,.34,.664,.58,1.263))
            vein=g.rng(g.math('ABSOLUTE',g.sub(mineral,.523)),.027,.001)
            vein=g.mul(vein,g.rng(s,.881,1.276))
            stone=g.scale(stone,g.rng(mineral,.35,.64,.706,1.167))
            stone=g.mix(g.mul(vein,.456),stone,(.249,.217,.177))
            stone=g.mix(g.mul(lich,.785),stone,crust)
            fleck=g.rng(g.add(g.mul(high,.61),grain),.676,.948)
            stone=g.scale(stone,g.add(.767,g.mul(.349,fleck)))
            strata0=g.add(g.sub(high,g.mul(fleck,.39)),g.mul(lich,.34))
    else:
        moss=g.rng(g.add(z,g.mul(g.sub(rip,.5),1.31)),.26,.52)
    turf=g.mix(g.rng(g.add(rip,g.mul(fine,.55)),.62,.965),(.006,.026,.004),(.136,.205,.031))
    ht=g.add(g.xyz(g.p)[2],g.mul(g.sub(rip,.5),4))
    tide=g.rng(ht,WATER+7,WATER+5)
    body=g.mix(moss,stone,turf)
    body=g.mix(tide,body,g.scale(body,1.96))
    body=g.scale(body,g.rng(ht,WATER+.4,WATER+2.6,.47,1))
    strata=g.sub(g.add(g.mul(.48,sediment),rock),g.mul(fracture,.47))
    if on('WEATHER'):
        ridge=g.bump(g.add(strata,g.mul(humus,.22)),1.61,.64)
        if on('BEDDING'):ridge=g.bump(g.sub(sediment,g.mul(scars,.66)),.65,.67,ridge)
        inset=g.bump(g.add(grain,g.mul(moss,.5)),.161,.53,ridge)
        if on('LICHEN'):inset=g.bump(strata0,.072,.571,inset)
        return g.finish(body,inset,Specular_IOR_Level=.225)
    return g.finish(body,g.bump(strata,3.2,.84),Specular_IOR_Level=.22)
cliff=granite()
def lake():
    g=Surface('Palaeolake    /    蓝铜之水',(.018,.116,.14),.081,.37)
    co=g.scale(g.p,(.31,1,1))
    big=g.noise(co,.018,5,.55)
    wave=g.noise(co,.35,4,.58,.35)
    col=g.mix(g.rng(big,.33,.655),(.002,.063,.09),(.026,.296,.245))
    return g.finish(col,g.bump(g.add(wave,g.mul(big,1.1)),.165,.61),IOR=1.4,Emission_Color=col,Emission_Strength=.42)
water=lake()
def massif(name,cx,cy,top,rx,ry,seed,res,peaks=(),high=True,base=-170):
    # Radial ridges under warped heights. Secondary peaks merge into the shoulder.
    u,v=np.meshgrid(np.linspace(-1,1,res),np.linspace(-1,1,res))
    a=u*rx;b=v*ry
    size=min(rx,ry)
    f=1/size
    k=seed
    dx=fb(a*f*2.7,b*f*2.7,4,k+50)
    dy=fb(a*f*3.1,b*f*3.1,4,k+80)
    x=u+.068*dx;y=v+.064*dy
    w=fb(x*3,y*3,7,k,.52,True)
    h=fb(x*6+dy*.11,y*6+dx*.13,6,k+20,.5)
    height=np.full_like(u,-2.)
    for px,py,val,width in [(0,0,1,1),*peaks]:
        xx=x-px;yy=y-py
        d=np.hypot(xx,yy)
        theta=np.arctan2(yy,xx)
        radial=.15*np.sin(theta*5+k)+.16*np.sin(theta*8-k)+.10*np.sin(theta*16+k)
        r=d*(1+.58*radial+.135*dx)/width
        z=val-1.14*np.maximum(r,0)**.81
        height=np.maximum(z,height)
    height+=w*.114+h*.055
    # a glacial shoulder below the cornices
    if seed==18:
        height=np.minimum(height,.911+.042*x-.033*y+.019*h+.019*w)
        height+=.045*fb(x*12+.32*dy,y*13+.36*dx,6,k+146,.54,True)
    height-=np.maximum(np.maximum(abs(v),abs(u))-.82,0)*5.
    Z=base+(top-base)*height
    Z,channels=scour(Z,2*size/res,k)
    # Tilted bedding and rockfalls displace the eroded surface.
    folds=fb(a*.042-Z*.009,b*.038+Z*.012,4,162,.63)
    gash=fb(a*.018+.012*b,Z*.045-b*.015,5,39,.62,True)
    steep=np.hypot(*np.gradient(Z,2*size/res))
    crag=smooth((steep-.34)*1.13)
    Z+=(4.6*folds+4.1*gash)*crag
    grid(name,cx+a+crag*(5.3*gash+2*folds),cy+b+crag*(4.8*folds+3*gash),Z,ice,summits,True,{'Chute':channels})
def mountain_range():
    mult=[.46,.75,1,1.25][q]
    for i,(x,y,z,rx,ry,s,peaks,N) in enumerate([
        (-6350,11400,1340,4130,3020,37,[(.28,-.04,.83,.88),(.58,.13,1.06,1)],490),
        (-2150,10250,1030,2680,2460,21,[(-.33,.16,.79,.74),(.43,-.1,.68,.7)],520),
        (1500,12100,1240,4630,2830,2,[(.34,.1,.79,.8),(-.21,0,.7,.76)],620),
        (-885,6930,792,1880,1660,6,[(-.38,.14,.87,.75),(.28,0,.84,.59)],490),
        (1560,7370,976,1990,1940,41,[(-.33,0,.79,1),(.29,.2,.86,.89)],510),
        (2140,5400,1770,1740,1530,18,[(.18,.1,.884,.72),(.39,.1,.76,1),(-.27,.12,.639,.65)],1110),
        (4360,6190,1840,1840,1720,38,[(-.43,.2,.84,.83)],530),
        (-460,3560,322,1020,770,19,[(.18,.1,.92,.72)],450),
        (310,3260,204,830,660,3,[(.18,.1,.83,.72)],390)
    ]):
        massif('冰川 %02d    /    North wall'%i,x,y,z,rx,ry,s,int(N*mult),peaks)
    log('Snow')
# Rock islands, coordinates in metres
ISLANDS=[
    (-1710,3060,722,770,410,143),(-1110,2810,590,520,268,114),
    (-1090,2200,468,562,248,53),(-813,1980,340,330,128,62),
    (-697,1640,275,380,112,64),(-487,1660,191,360,87,28),
    (-562,1010,302,299,296,58),(-648,1140,255,360,472,18),
    (-414,884,175,227,144,72),(-315,862,136,188,57,12),
    (-204,1030,165,280,2,19),(-185,910,121,160,5,66),
    (-182,750,123,164,-21,15),(-103,821,101,135,-56,14),
    (-69,1030,109,120,-65,17),(90,1460,85,83,-75,96),
    (156,1960,104,144,-71,112),(-28,1720,53,132,-64,108),
    (-236,2260,325,382,-41,183),(-491,2070,201,304,-5,176),
    (940,3160,424,432,383,44),(821,2804,255,390,289,134),
    (985,2370,488,508,184,43),(652,2680,181,243,156,22),
    (535,2190,162,210,29,25),(440,1700,179,286,-26,45),
    (630,1450,211,234,62,105),(606,1120,268,299,75,98),
    (621,970,245,268,96,5),(414,962,115,176,54,52),
    (489,816,163,197,35,85),(314,835,89,138,-20,11),
    (398,577,128,185,46,123),(511,631,137,166,195,7),
    (221,495,105,106,-66,125),(153,531,117,131,-71,124),
    (208,1614,68,95,-30,43),(-527,1711,240,290,142,295),
    (-482,1830,142,204,217,248),
    (709,1019,166,197,362,171),
    (555,871,126,150,172,46),
]
def island(par):
    cx,cy,rx,ry,z,k=par
    a=min(rx,ry)
    N=round((.69+.294*q)*clamp(1150*rx/cy,79,480))
    x,y=np.meshgrid(np.linspace(-1.3,1.3,N),np.linspace(-1.3,1.3,N))
    w=fb(2*x,2*y,4,k)
    v=fb(2.5*x,2.5*y,4,k+31)
    r=np.hypot(x+w*.117,y+v*.108)
    jag=fb((x+.036*v)*6,(y+.043*w)*6,5,k+12,.53,True)
    cr=fb(3*x,3*y,5,k+24)
    h=(z-WATER)*(.98-.065*r-.09*r*r-.24*smooth((r-.35)*8)-.47*smooth((r-.62)*6.8)-.42*smooth((r-.8)*6)+.068*cr+.046*jag)
    h-=np.maximum(0,r-1)*a*1.6
    h+=a*(.019*v+.018*jag)
    h+=np.sin(h*.41+.86*cr)*.88
    return cx+x*rx,cy+y*ry,h+WATER
def weather_rock(o,i):
    """Relieve the split edges and break the straight line of each rock stratum."""
    import bmesh
    me=o.data
    bm=bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.000009)
    bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=2,use_grid_fill=True)
    bmesh.ops.smooth_vert(bm,verts=bm.verts[:],factor=.53,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bm.to_mesh(me)
    bm.free()
    d=np.empty(3*len(me.vertices),dtype='f')
    me.vertices.foreach_get('co',d)
    xyz=d.reshape(-1,3)
    x,y,z=xyz.T.copy()
    k=741+i*47
    rough=fb(x*14.12-z*1.6,y*14.21+z*2.7,4,k+2)
    fault=fb(x*3.47+z*5.13,y*2.97-z*2.71,4,k+6)
    xyz[:,0]+=.019*rough+.028*fault
    xyz[:,1]+=.019*fb(x*14+z*1.32,y*14-z*3.24,4,k+13)-.018*fault
    xyz[:,2]+=.009*fb(x*11+z*.87,y*12-z*1.31,4,k+17)+.003*rough
    me.vertices.foreach_set('co',d)
    me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),dtype=bool))
    me.update()
def islands():
    if on('FOREST'):import woods
    r=random.Random(984)
    U=r.uniform
    slabs=Scatter('Columnar jointing   /   纵岩')
    stone=Scatter('Fallen blocks   /   崩积岩')
    for i in range(14):
        b=Batch(cliff);pillars(b,r);slab=b.finish('Gneiss %02d'%i,slabs.c)
        if on('WEATHER'):weather_rock(slab,i)
        b=Batch(cliff);rubble(b,r,(0,0,0),(1,1,1));b.finish('Block %02d'%i,stone.c)
    for i,p in enumerate(ISLANDS):
        x,y,z=island(p)
        # Exfoliation over the vertical faces undercuts the ledges
        x0=x+1.6*fb(x*.062+z*.007,y*.062-z*.004,4,i)
        y0=y+1.6*fb(x*.062-z*.004,y*.062+z*.006,4,i+66)
        grid('层岩 %02d'%i,x0,y0,z,cliff,crags)
        if on('FOREST'):woods.scatter(x,y,z,WATER,i,x0,y0)
        cx,cy,rx,ry,H,k=p
        sz=clamp(min(rx,ry)*.094,7,37)
        nY,nX=np.gradient(z,y[1,0]-y[0,0],x[0,1]-x[0,0])
        slope=np.hypot(nY,nX)
        ang=U(-.64,.64);tilt=U(-.125,.125)
        prob=23*rx*ry/(len(x)*sz)**2
        choices=np.random.default_rng(117+i).random(z.shape)
        for iy,ix in np.argwhere((slope>.62)&(z>WATER-1)&(choices<prob)):
            px,py,h=x0[iy,ix],y0[iy,ix],z[iy,ix]
            if py>cy+ry*.6 or abs(px)>py*.81:continue
            s=sz*U(.38,1.21)
            height=U(2.4,5.86)*s
            offset=U(-.04,.34)*s
            a=atan2(nY[iy,ix],nX[iy,ix])
            crown=px-cos(a)*offset,py-sin(a)*offset,h+s*U(.01,.27)
            slabs.place(crown,(s,U(.64,1.24)*s,height),(U(-.067,.07),tilt+U(-.048,.052),ang+U(-.28,.28)),r.randrange(14))
            if on('FOREST') and r.random()<.54 and crown[2]>WATER+3:
                woods.ledge(crown,s,r)
        selection=np.argwhere(z>WATER-2)
        for j in range(int(rx*ry/sz**2*25)):
            iy,ix=r.choice(selection)
            px,py,h=x0[iy,ix],y0[iy,ix],z[iy,ix]
            if slope[iy,ix]>1.36:continue
            s=sz*U(.02,.24)
            stone.place((px,py,h),(s,s*U(.52,1.31),s*U(.36,1.38)),(U(-.28,.28),U(-.39,.39),ang+U(-.34,.34)),r.randrange(14))
        if i%7==6 or i==len(ISLANDS)-1:
            slabs.flush('柱状节理 %02d'%i,crags)
            stone.flush('风化与块石 %02d'%i,crags)
    if on('FOREST'):woods.forests.flush('Forest  end',woods.woods)
    log('Shorelines')
def basin():
    dx=[1.93,1.22,.96,.78][q]
    u,v=np.meshgrid(np.r_[-9600,-3600,-1400,-800,np.arange(-422,638,dx),950,1800,3900,9600],np.r_[-1000,70,230,np.arange(383,2475,dx*1.56),3021,4210,7720,14200])
    a=fb(u*.014,v*.042,3,200,.55)
    f=fb(u*.071,v*.184,4,148,.65)
    swell=.134*a+.067*f+.027*np.sin(v*1.32+u*.36+f*2.7)
    grid('镜湖    /    Lac des marées',u,v,WATER+swell,water,shores)
    mountain_range()
    islands()
def trail(y):
    return -2.31+1.18*np.cos(.365*(y-5.7))+.10*np.sin(.95*y)
def terrain(x,y):
    # Meadow crown and a saddle beyond the path
    a=fb(x*.25,y*.25,4,0)
    ripple=fb(x*1.65,y*1.65,4,20)
    p=trail(y)
    r=abs(x-p)
    h=-1.52+.075*np.sin(y*.91+.5)+.086*np.sin(x*.96+y*.3)
    h+=.24*smooth((r-.65)/1.65)+.076*a+.032*ripple
    h+=.19*np.sin(y*.49+x*.46)*smooth((r-.64)/2.)
    h-=.029*np.maximum(x+.48,0)**2
    h-=.296*smooth((x+.86)*.87)
    h-=.14*smooth((y-12.31)*.39)
    h-=.064*np.maximum(y-14.4,0)**2
    h+=.28*smooth((-x-3.1)*.52)
    return h
def meadow():
    x,y=np.meshgrid(np.linspace(-18,20,261+q*120),np.linspace(2,38,245+q*120))
    z=terrain(x,y)
    g=Surface('湿土    /    Turf',(.19,.225,.04))
    n=g.noise(g.p,.82,6,.59)
    fine=g.noise(g.p,32,5,.64)
    soil=g.noise(g.p,4.2,5,.67)
    dirt=g.mix(g.rng(n,.27,.68),(.047,.031,.013),(.26,.177,.083))
    dirt=g.scale(dirt,g.rng(g.add(soil,fine),.68,1.27,.44,1.45))
    grass=g.mix(g.rng(n,.34,.64),(.036,.065,.012),(.248,.265,.045))
    col=g.mix(g.rng(g.add(g.attr('Verge'),g.mul(n,.64)),1,1.31),dirt,grass)
    m=g.finish(col,g.bump(g.add(fine,soil),.028,.77),fog=False)
    grid('山径    /    Tidemark trail',x,y,z,m,land,attr={'Verge':abs(x-trail(y))})
