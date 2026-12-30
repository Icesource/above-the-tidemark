"""Close ripples and the V-shaped wake at the lake-level camera."""
from kit import *
from barque import ORIGIN,COURSE,plan
from land import WATER

def reflection():
    g=Surface('镜波   /   Evening swell',(.011,.078,.096),.073,.148)
    p=g.p
    streak=g.scale(p,(.376,1,1))
    chop=g.noise(g.scale(p,(.46,1,1)),.86,5,.539,.095)
    capillary=g.noise(streak,5.87,4,.58,.067)
    patches=g.noise(p,.0295,6,.668,.433)
    foam=g.attr('Spindrift')
    froth=g.noise(p,7.88,4,.627,.11)
    sea=g.mix(g.rng(patches,.236,.743),(.002,.021,.043),(.022,.208,.202))
    wet=g.sub(foam,g.mul(g.sub(chop,.39),1.26))
    white=g.rng(g.add(wet,g.mul(g.sub(froth,.488),2.72)),.29,.94)
    white=g.mul(white,g.rng(foam,.041,.24))
    col=g.mix(white,sea,(.719,.901,.913))
    rough=g.add(g.rng(chop,.292,.648,.042,.127),g.mul(white,.5))
    height=g.add(g.mul(chop,1.22),g.mul(capillary,.207))
    nm=g.bump(g.add(height,g.mul(white,.312)),float(env.get('RIPPLE','.048')),.491)
    return g.finish(col,nm,Roughness=rough,Metallic=g.sub(.148,g.mul(white,.137)),IOR=1.335,
                    Emission_Color=col,Emission_Strength=g.add(.092,g.mul(.13,white)))

def wake(stern):
    return (.066+.239*stern+1.717*(1-np.exp(-stern*.323))*np.exp(-.044*stern))
def lake_carve(x,y):
    # Deep and short wave trains cross at different headings. Their short
    # wavelengths fade well inside the finely tessellated patch.
    u=x-ORIGIN.x;v=y-ORIGIN.y
    localx=u*cos(COURSE)+v*sin(COURSE)
    localy=v*cos(COURSE)-u*sin(COURSE)
    r=np.sqrt((u-17.)**2*.64+(v+21.)**2)
    fade=smooth((86.-r)*.035)
    spill=fb(x*.026,y*.14,3,155)
    chop=fb(x*.22,y*.57,3,418)
    z=.057*np.sin(.404*u+.712*v+spill*.93)+.042*np.sin(.211*u-.321*v+chop*.216)
    z+=.033*spill+.014*chop
    z+=fade*(.010*np.sin(1.761*u-3.013*v+spill*2.7)+.008*np.sin(4.16*v+.353*u+spill*4.25))
    stern=np.maximum(0,9.663-localx)
    active=smooth((9.83-localx)*1.71)*smooth((49-stern)*.053)*np.exp(-.057*stern)
    width=wake(stern)
    d=np.abs(localy)-width+.13*chop
    radius=.616+stern*.038
    crest=np.exp(-(d/radius)**2)
    tail=np.exp(-((d-.795)/(.62+stern*.071))**2)
    z+=active*(crest*.274-.107*tail)
    z+=active*.072*np.sin(5.19*d-.168*stern+spill)*np.exp(-.041*d*d)
    foam=active*(crest+.32*tail)*1.92
    foam+=active*.46*np.exp(-((d-1.42)/.51)**2)
    foam+=.38*smooth((stern-18.)*.935)*np.exp(-((stern-20.)*.086)**2-(localy*.316)**2)
    return WATER+z,foam

def surface(c):
    # Smoothly grow the cell size with distance, preserving the reflection
    # in the ship's lee and in the foreground specular path.
    detail=float(env.get('LAGOON','1.'))
    def axis(a,b,low,high,n,m):
        n=round(n*detail);m=round(m*detail)
        close=np.linspace(a,b,n,endpoint=False,dtype='f')
        step=(b-a)/n
        t=np.linspace(0,1,m,endpoint=False,dtype='f')
        def outer(size):return t*m*step+(size-m*step)*t**3
        return np.r_[a-outer(a-low)[1:][::-1],close,b+outer(high-b)].astype('f')
    x=axis(82,263,-4200,5300,1192,176)
    y=axis(1152,1269,786,7620,958,162)
    x,y=np.meshgrid(x,y)
    z,foam=lake_carve(x,y)
    grid('近水    /    Waves',x,y,z,reflection(),c,True,{'Spindrift':foam})

def surf(c,rig):
    spec=simple('Spray   /   溅浪',(.636,.814,.91),.286,.04,.131)
    light=simple('Whitecaps   /   碎银',(.946,.775,.524),.174,.18,.79)
    teal=simple('Undertow   /   浪脚',(.23,.484,.544),.28,.061,.092)
    b=Batch(spec,light,teal)
    r=random.Random(15363);U=r.uniform
    rel=rig.rotation_euler.to_matrix().inverted()@rot(COURSE)
    for sign in (-1,1):
        rr=np.random.default_rng(42+sign)
        ss=.09+34.*rr.random(4350 if sign<0 else 1081)**1.85
        qq=wake(ss)+rr.normal(.12,.263+.032*ss)
        # Sample the identical swell as the dense water patch. Only breaking
        # tips become airborne; they fall back onto the pressure ridge.
        x=9.63-ss
        y=qq*sign
        height,_=lake_carve(ORIGIN.x+x*cos(COURSE)-y*sin(COURSE),
                            ORIGIN.y+x*sin(COURSE)+y*cos(COURSE))
        for s,q,z in zip(ss,qq,height):
            a=exp(-s*.144)
            splash=r.random()**6*(.727*a+.063)
            p=rel@V((9.63-s,q*sign,z-WATER+r.gauss(.008,.015)+splash))
            size=U(.017,.082)*(1.04-.62*min(1,splash*3.81))
            m=r.choice((0,0,1,2)) if splash<.091 else r.choice((0,1))
            b.ell(p,(size*1.56,size*U(.51,1.18),size*U(.28,.744)),m,5,3)
        for j in range(48):
            start=.23+r.random()**1.54*8.15
            arch=U(.149,.46)*exp(-start*.138)
            vel=U(.219,1.21)
            bend=U(.16,.88)
            rows=[]
            for t in np.linspace(0,1,15):
                s=start+t*vel
                p=V((9.693-s,sign*(wake(s)+bend*t*t),.041+arch*(.15+sin(pi*t))))
                r0=.059*(1-.83*t)
                rows.append([rel@(p+V((.042,-r0,0))),rel@(p+V((-.042,r0,.023)))])
            b.loft(rows,r.choice([0,2]),False,False)
    o=b.finish('飞沫    /    Bow wave',c,True)
    o.parent=rig
