from kit import *
from land import terrain
pilgrim=collection('00    ·    归潮人   /   Tidewatcher')
up=V((0,0,1));right=V((1,0,0));fwd=V((0,1,0))
def fabric(name,a,b,soft=.19,rough=.74):
    g=Surface(name,b,rough)
    thread=g.noise(g.p,318,2,.61)
    n=g.noise(g.p,9,6,.64)
    v=g.mix(g.rng(g.add(n,g.mul(thread,.31)),.48,.834),a,b)
    return g.finish(v,g.bump(thread,.0014,.48),fog=False,Sheen_Weight=soft,Specular_IOR_Level=.24)
boots=fabric('Cordovan',(.013,.005,.002),(.065,.024,.01),.05,.47)
leather=fabric('Harness',(.048,.014,.003),(.235,.067,.013),.049,.5)
indigo=fabric('Indigo',(.003,.009,.016),(.019,.046,.069))
rock=fabric('Gaiters',(.081,.046,.023),(.25,.171,.098))
linen=fabric('Raw flax',(.196,.104,.032),(.594,.451,.264))
hair=vein('Hair   /   Dark chestnut',(.004,.001,.0004),(.073,.021,.005),64,.58,.012,.0038,(1,1,.28),False)
skin=simple('Sun-worn',(.36,.138,.059),.63,fog=False)
red=fabric('Vermilion   /   守潮人的斗篷',(.165,.003,.001),(.704,.022,.004),.114)
madder=fabric('Madder   /   里衬',(.046,.001,.003),(.298,.008,.001),.097)
brass=vein('Antique gold',(.266,.083,.012),(.923,.473,.083),96,.275,.72,.00086,fog=False)
blue=simple('Beads',(.006,.336,.306),.21,.35,.23,False)
thread=fabric('Bullion fringe',(.269,.099,.009),(.908,.564,.153),.13)
iron=simple('Steel',(.084,.104,.109),.38,.67,fog=False)
M=(boots,leather,indigo,rock,linen,hair,skin,red,madder,brass,blue,thread,iron)
r=random.Random(384)
U=r.uniform
yaw=-.225
center=V((float(env.get('WALK_X','-2.065')),float(env.get('WALK_Y','11.86')),0));center.z=terrain(center.x,center.y)+.034
def finish(b,name,smooth=True):
    o=b.finish(name,pilgrim,smooth,center)
    o.rotation_euler.z=yaw
    return o
def profile(b,levels,m=0,n=20,f=.018,folds=0):
    rows=[]
    for j,(z,x,y,w,d) in enumerate(levels):
        loop=[]
        for i,(u,v) in enumerate(unit(n)):
            wave=1+f*(.57*sin(6.7*i+.44*j)+.67*cos(7*tau*i/n-.37*j)+.21*sin(13*tau*i/n))
            loop.append((x+w*u*wave,y+d*v*wave,z+folds*(u*cos(1.63*j)+v*sin(.47*j))))
        rows.append(loop)
    b.loft(rows,m)
def torus(b,p,radius,width,m,axis=up,n=32):
    p=V(p);w=V(axis).normalized();u=w.orthogonal().normalized();v=w.cross(u)
    b.tube([p+(u*cos(a)+v*sin(a))*radius for a in np.linspace(0,tau,n+1)],width,m,8)
def limb(b,a,c,profile,m,n=17,wrinkle=.024):
    d=V(c)-V(a);u=d.orthogonal().normalized();v=d.normalized().cross(u)
    b.loft([[V(a)+d*t+(u*x+v*y)*s*(1+wrinkle*(sin(i*3.4+j*.66)+.4*sin(8*i-2*j))) for i,(x,y) in enumerate(unit(n))] for j,(t,s) in enumerate(profile)],m)
def mantle(detail,shoulder,elbow):
    """Two overlapping pieces of tooled leather in the windward shoulder."""
    axis=norm(elbow-shoulder)
    back=norm(axis.cross(right))
    out=back.cross(axis)
    def pos(t,a,w):
        return shoulder.lerp(elbow,t)+(out*cos(a)+back*sin(a))*w
    for row in (0,1):
        def place(f,a,dist=0):
            drop=.07*cos(a)
            t=.204-row*.154+f*.141+drop
            rad=.085+row*.0052+sin(pi*f)*.002+f*.003
            return pos(t,a,rad+dist)
        p=np.linspace(-1.77,1.678,32)
        points=[[place(f,a) for a in p] for f in (0,.081,.17,.43,.69,.89,.947,1)]
        for s,f in [(1,1),(0,0)]:
            pts=[place(f,a,-.006) for a in p]
            if s:points.append(pts)
            else:points.insert(0,pts)
        detail.loft(points,[0,0,1,1,1,1,9,0,0],False,False)
        for t in (.242,.71):
            detail.tube([place(t,a,.00081) for a in p],.00072,3,5)
        for a in np.linspace(-1.61,1.61,8):
            detail.ell(place(.48,a,.00074),(.0038,.0038,.0038),9,7,4)

def sleeve(b,shoulder,elbow,wrist):
    """Continuous indigo sleeve with a curved elbow and compressed fabric
    on the inside of the arm. Transport its cross section along the fold.
    """
    a=elbow-shoulder;d=wrist-elbow
    pole=norm(a.cross(d))
    u=norm(a);v=norm(d)
    rows=[];mm=[]
    def row(center,dir,r,compress=0,m=2):
        j=len(rows)
        outside=dir.cross(pole)
        loop=[]
        for i,(x,y) in enumerate(unit(36)):
            t=tau*i/36
            flutes=.039*sin(9*t+.33*j)+.023*sin(14*t-.61*j)+.016*sin(4*t+.21*j)
            creases=.0043*sin(j*2.4+t*3+.4*sin(4*t))*compress
            rad=r*(1+flutes)-compress*.014*max(-y,0)**3+creases
            loop.append(center+rad*(x*pole+y*outside))
        if j:mm.append(m)
        rows.append(loop)
    for t,w in [(-.112,.069),(.115,.083),(.226,.081),(.31,.075),(.54,.074),(.6,.069),(.66,.071),(.72,.074),(.76,.064)]:
        row(shoulder+a*t,u,w)
    p=shoulder+a*.76
    q=elbow+d*.228
    for t in (.11,.23,.33,.449,.568,.69,.79,.92):
        o=p.lerp(elbow,t).lerp(elbow.lerp(q,t),t)
        row(o,norm(u.lerp(v,t)),.062+.006*sin(pi*t),sin(pi*t)**.88)
    for t,w,m in [(.228,.06,2),(.301,.057,2),(.405,.049,2),(.84,.041,2),(1.086,.034,4)]:
        row(elbow+d*t,v,w,0,m)
    b.loft(rows,mm)

def body():
    b=Batch(*M);detail=Batch(*M)
    for side in (-1,1):
        p=V((.141 if side==1 else -.117,.137 if side==1 else -.086,.003 if side==1 else .002))
        # articulated hiking boots and broad folded cuffs
        x,y,z=p
        heel=[]
        for h,front,w,l in [(.001,.043,.053,.138),(.018,.04,.056,.139),(.036,.039,.058,.134),(.072,.041,.054,.131),(.09,.02,.051,.096),(.124,-.006,.051,.066),(.149,-.005,.046,.059)]:
            heel.append((h+z,x,y+front,w,l))
        profile(b,heel,[0,0,1,0,0,0],24,.03)
        axle=p+up*.094
        knee=V((side*.118,.167 if side==1 else -.012,.527))
        hip=V((side*.08-.027,.004,.909))
        limb(b,axle,knee,[(0,.046),(.23,.044),(.53,.063),(.72,.067),(.96,.051),(1.05,.052)],2)
        limb(b,axle,knee,[(.022,.056),(.084,.067),(.134,.054),(.194,.065),(.26,.061),(.48,.073),(.69,.079),(.744,.078),(.751,.084),(.8,.083),(.806,.062)],0)
        axis=(knee-axle).normalized()
        for u,w in [(.18,.059),(.64,.076),(.755,.082)]:
            torus(detail,axle.lerp(knee,u),w,.007 if u!=.64 else .012,1,axis)
        for t in range(6):
            ht=.249+.065*t;s=.074+.0013*t
            limb(b,axle,knee,[(ht,s*.987),(ht+.023,s+.003),(ht+.064,s+.0036),(ht+.084,s)],4 if t%3 else 3)
        if on('WRAP'):
            for handed in [-1,1]:
                pp=[]
                for a in np.linspace(0,tau*1.28,67):
                    h=.255+.417*a/(tau*1.28)
                    pp.append(axle.lerp(knee,h)+(right*cos(a*handed)+axis.cross(right)*sin(a*handed))*(.081+.012*(h-.25)))
                detail.tube(pp,.0063,1,7)
        b.ell(knee,(.065,.071,.078),2)
        limb(b,knee,hip,[(-.037,.051),(.03,.066),(.11,.071),(.136,.068),(.23,.077),(.54,.093),(.72,.09),(.93,.097),(1.04,.094)],2,20,.05)
        for t in (.141,.224):
            limb(b,knee,hip,[(t-.025,.078),(t,.081),(t+.041,.078)],1)
        for u in (.19,.633,.758):detail.ell(axle.lerp(knee,u)+right*side*.077,(.006,.021,.011),9)
    profile(b,[(.667,-.008,.044,.219,.164),(.69,-.011,.036,.215,.163),(.74,-.013,.028,.203,.15),(.869,-.02,0,.19,.136),(.974,-.022,0,.155,.112),(1.04,-.023,0,.137,.098),(1.141,-.025,.003,.136,.092),(1.26,-.013,.003,.166,.113),(1.354,-.014,.004,.184,.117),(1.40,-.016,.005,.194,.099),(1.437,-.014,.011,.147,.079),(1.468,-.016,.014,.083,.071)], [11,3,2,2,2,2,2,2,2,2,2],36,.046,.008)
    profile(b,[(.952,-.025,0,.172,.143),(.976,-.023,.008,.17,.133),(1.014,-.023,.008,.161,.128),(1.04,-.025,.008,.156,.121)],[8,1,0])
    for side in (-1,1):
        shoulder=V((side*.183-.011,.004,1.376))
        elbow=V((-.258,-.052,1.075)) if side<0 else V((.285,.036,1.106))
        wrist=V((-.232,.016,.851)) if side<0 else V((.397,.182,1.29))
        hand=wrist+(-up*.062+fwd*.016 if side<0 else right*.027+up*.017+fwd*.043)
        b.ell(shoulder,(.082,.091,.087),2)
        sleeve(b,shoulder,elbow,wrist)
        if side>0:mantle(detail,shoulder,elbow)
        limb(b,shoulder,elbow,[(.316,.082),(.332,.084),(.399,.083),(.425,.0815),(.48,.079),(.499,.078)],
             [0,0,1,1,0],n=32,wrinkle=.007)
        torus(detail,shoulder.lerp(elbow,.466),.0796,.0024,9,shoulder-elbow)
        limb(b,elbow,wrist,[(.221,.056),(.237,.064),(.31,.061),(.62,.052),(.69,.054),(.781,.047),(.888,.049),(.923,.044)], [9,1,0,1,0,1,9])
        for t,sz in [(.323,.061),(.686,.052),(.85,.046)]:
            torus(detail,elbow.lerp(wrist,t),sz,.0041,9,wrist-elbow)
        for t in (.917,.972,1.018):
            w=.0425-(t-.91)*.042
            limb(detail,elbow,wrist,[(t,w),(t+.026,w+.0017),(t+.066,w-.0004)],4 if t<1 else 0,n=28)
        torus(detail,elbow.lerp(wrist,.993),.04,.0025,1,wrist-elbow)
        b.ell(hand,(.044,.049,.056),0,15,9)
        b.ell(hand.lerp(wrist,.58),(.04,.04,.053),0)
        if side>0:
            detail.tube([hand+V((-.014,-.023,-.01)),hand+V((.004,-.027,.023)),
                         hand+V((.018,-.019,.05)),hand+V((.043,-.004,.047))],
                        [.019,.016,.013,.009],0,12)
            detail.tube([hand+V((.01,-.049,-.031)),hand+V((.012,-.052,-.014)),
                         hand+V((.013,-.051,.004)),hand+V((.018,-.045,.027))],.002,1,6)
        for i in range(4):
            q=hand+(up*(i-1.6)*.021 if side>0 else right*.008+fwd*(i-1.5)*.021)
            if side>0:
                detail.tube([q,q+right*.032-fwd*.016,q+right*.054+fwd*.012,q+right*.04+fwd*.041],[.013,.011,.011,.009],0,9)
            else:
                detail.tube([q,q-up*.041,q-up*.074+right*.031],[.013,.012,.01],0,8)
    finish(b,'01    /    The climb')
    finish(detail,'02    /    Gaiters and gloves')
def head():
    b=Batch(*M);wisps=Batch(*M)
    # Back view. The crown tips toward the gap, the chin rises slightly
    o=V((-.008,.018,1.61))
    R=rot((.19,-.049,-.27))
    def at(x,y,z):return o+R@V((x,y,z))
    b.stick((-.014,.007,1.39),o,.069,.061,6)
    b.ell(o,(.086,.095,.113),6,24,16,R)
    b.ell(at(0,.026,-.036),(.077,.084,.085),6,21,12,R)
    for side in (-1,1):
        b.ell(at(side*.085,.003,-.017),(.016,.017,.031),6,16,10,R)
        torus(b,at(side*.091,.002,-.051),.015,.0021,9,right)
    b.ell(at(0,-.021,.038),(.096,.096,.105),5,24,14,R)
    b.ell(at(0,-.041,-.015),(.086,.08,.096),5,20,16,R)
    bun=at(-.018,-.095,.128)
    b.ell(bun,(.065,.062,.063),5,21,12,R)
    b.ell(bun+V((.002,-.019,.028)),(.048,.05,.041),5,21,12,R)
    for j in range(32):
        a=j*tau/32
        path=[]
        for t in np.linspace(-1.28,1.42,15):
            rad=.065*(1+.068*cos(7*a-1.6*t))
            path.append(bun+V((rad*cos(t)*cos(a+t*.8),rad*cos(t)*sin(a+t*.8),.07*sin(t))))
        wisps.tube(path,.0048+.0014*sin(a*8),5,6)
    for j in range(42):
        a=U(0,tau);sw=U(-.065,.105)
        path=[at(.095*cos(a+.25*t)*cos(t),-.013+.103*sin(a+.25*t)*cos(t)-t*.03,.027+.11*sin(t)) for t in np.linspace(sw-.29,1.17,11)]
        path.append(bun)
        wisps.tube(path,[U(.004,.012)]*12,5,6)
    for j in range(63):
        side=r.choice((-1,1));l=U(.061,.191)
        a=U(-.86,.24)
        p=at(side*.086,a*.115,U(.002,.061))
        path=[p,p+V((side*.018,-.014,-l*.34)),p+V((side*.016,-.025,-l*.61)),p+V((U(-.058,.01),-.048,-l))]
        wisps.tube(path,[.007,.005,.004,.00039],5,6)
    torus(b,bun-up*.032,.053,.0077,9,(0,-.57,.82))
    b.stick(bun+V((-.123,0,-.036)),bun+V((.119,0,.035)),.001,.005,9)
    b.ell(bun+V((.116,0,.035)),(.01,.01,.014),10)
    wind=random.Random(236)
    for j in range(72):
        a=wind.uniform(0,tau)
        h=wind.uniform(.064,.074)
        points=[]
        for t in np.linspace(-1.07,1.3,18):
            rad=h+.004*cos(7*a-1.6*t)
            points.append(bun+V((rad*cos(t)*cos(a+t*.8),rad*cos(t)*sin(a+t*.8),.071*sin(t))))
        wisps.tube(points,.00094,5,4)
    for j in range(28):
        x=wind.choice((-1,1))*wind.uniform(.063,.082)
        z=wind.uniform(.013,.072)
        length=wind.uniform(.083,.218)
        w=wind.uniform(.055,.122)
        path=[]
        for i in np.linspace(0,1,14):
            path.append(at(x*(1+.297*sin(i*3.1))-w*i**3,-.05-.059*i+.012*sin(6*i),z-i*length))
        wisps.tube(path,[.0015*(1-.83*i) for i in np.linspace(0,1,14)],5,5)
    # Fine locks sweeping into the knot and wind-loosened temple hairs.
    for j in range(161):
        a=wind.uniform(-2.51,.59)
        rad=wind.uniform(.099,.112)
        fall=wind.uniform(-.857,-.226)
        flick=wind.uniform(.223,.49)
        path=[]
        for t in np.linspace(0,1,18):
            elev=lerp(fall,1.174,t)
            theta=a-flick*t+.057*sin(7*t+2*a)
            y=-.015+rad*sin(theta)*cos(elev)-.027*elev-.048*(1-t)**3
            path.append(at(rad*cos(theta)*cos(elev),y,.032+.11*sin(elev)))
        path.append(bun)
        w=wind.uniform(.00049,.00182)
        wisps.tube(path,[w*(1-.84*(1-t)**5) for t in np.linspace(0,1,19)],5,4)
    for j in range(19):
        a=wind.uniform(-2.81,-2.14) if j<13 else wind.uniform(-.59,.04)
        length=wind.uniform(.097,.168)
        flutter=wind.uniform(.041,.125)
        path=[]
        for f in np.linspace(0,1,21):
            x=.093*cos(a)-flutter*f**1.91
            y=-.025+.107*sin(a)-.059*f+.01*cos(7*f+2*a)
            z=.056-length*f+.011*sin(8*f+3*a)
            path.append(at(x,y,z))
        wisps.tube(path,np.linspace(.00127,.00016,21),5,4)
    finish(b,'03    /    Sightline');finish(wisps,'04    /    Wind in hair')

def cloak():
    # Rectangular garment gathered at the collar. Coordinates follow the folds,
    # including the braided edge, tide wheel, and meridian stitching.
    b=Batch(*M);hem=Batch(*M)
    def drape(u,t):
        s=u*2-1
        wind=t**1.57
        gather=1-exp(-t*36)
        spread=.119+.124*gather+.19*t
        flutter=.5+.5*cos(s*5+t*6-.35)
        folds=(.017+.032*t)*sin(s*(11.7-1.6*t)+1.4*t)+.014*cos(s*17.82-3*t)+.007*cos(s*23.9+2.6*t)
        x=-.012+s*spread-(.49+.036*cos(s*5-1.3))*wind+.017*sin(11*t+s*4)
        y=-.131-.065*gather+s*s*(.081-.057*gather)+folds*(.22+.78*gather)-.281*t*t-.114*t*sin(t*8+s*1.95)
        z=1.475-.034*s*s-1.032*t+wind*(.087*flutter-.116*s+.021*cos(s*12.3))
        return V((x,y,z))
    times=sorted(set([i/80 for i in range(81)]+[.94,.951,.962,.975,.989]))
    us=sorted(set([i/117 for i in range(118)]+[.012,.025,.039,.043,.958,.964,.977,.986]))
    for i,t in enumerate(times):
        for j,u in enumerate(us):
            idx=len(b.v);b.v.append(drape(u,t))
            if i and j:
                a=idx-len(us)
                e=min(u,1-u)
                m=7
                if e<.018 or t>.979:m=8
                if .008<e<=.015 or .032<e<.04 or .959<t<=.966 or .936<t<.948:m=11
                b.face([idx-1,idx,a,a-1],m)
    # Solar compass in bullion
    def sew(uv,radius=.004,m=11):
        # Follow the normal of the gathered cloth through the pleats. Long
        # stitches need intermediate samples, especially on the lowest hem.
        pts=[]
        def raised(u,t):
            ds=drape(u+.00065,t)-drape(u-.00065,t)
            dt=drape(u,t+.00065)-drape(u,t-.00065)
            return drape(u,t)+norm(dt.cross(ds))*(.0021+.17*radius)
        for (u,t),(v,h) in zip(uv,uv[1:]):
            n=max(1,ceil(hypot(v-u,h-t)/.0048))
            for i in range(n):
                pts.append(raised(lerp(u,v,i/n),lerp(t,h,i/n)))
        pts.append(raised(*uv[-1]))
        hem.tube(pts,radius,m,6)
    for sz in (.137,.174):
        sew([(.5+sz*cos(t),.236+.472*sz*sin(t)) for t in np.linspace(0,tau,71)],.003)
    for a in range(8):
        t=tau*a/8
        scale=[.084,.043,.049,.043,.084,.043,.113,.043][a]
        sew([(.5+sz*cos(t+dt),.236+sz*.471*sin(t+dt)) for sz,dt in [(.15,-.106),(.16+scale,0),(.15,.106)]],.0032)
    for side in (-1,1):
        sew([(.5+side*.075*sin(t),.239+.043*cos(t)) for t in np.linspace(-1.48,1.48,23)],.0063)
    sew([(.5+.003*cos(9*t),t) for t in np.linspace(.144,.624,59)],.0024)
    for t in [.37,.384,.397,.424,.559,.584]:
        sew([(.5-.017,t),(.5,t+.011),(.5+.017,t)],.0038)
    for i in range(32):
        u=(i+.5)/32
        # Thirty-two cusps repeat the outer arcade of the observatory.
        sew([(u-.014,.937),(u-.004,.925),(u,.911 if i%4 else .898),
             (u+.004,.925),(u+.014,.937)],.00186)
        if i%4==0:
            sew([(u-.006,.905),(u,.89),(u+.006,.905)],.0016)
    cape=finish(b,'05    /    Windward cloak')
    m=cape.modifiers.new('Wool','SOLIDIFY');m.thickness=.0038;m.offset=0
    finish(hem,'06    /    Tide wheel')
    b=Batch(*M)
    profile(b,[(1.35,-.011,0,.22,.158),(1.38,-.011,0,.243,.162),(1.417,-.011,0,.234,.166),(1.459,-.011,0,.219,.156),(1.49,-.011,0,.161,.132),(1.51,-.011,0,.138,.131),(1.532,-.011,0,.132,.131),(1.556,-.011,0,.12,.108),(1.555,-.011,0,.078,.075)],[8,7,8,7,7,8,7,8],44,.075,.016)
    for j in range(4):
        b.tube([V((-.01+cos(t)*(.108+j*.019),sin(t)*(.12+j*.009)-.027,1.526-.022*j+.032*sin(t-.4)+.011*cos(3*t+j*.71))) for t in np.linspace(0,tau,44)],.0169,7 if j!=2 else 8,8)
    # loose tabs from the clasp
    for j in range(2):
        def at(t,u):
            return V((-.143-t*(.705 if j else .863),-.098-.21*t-.109*sin(6.7*t)-.091*j+u*.022*sin(9*t),1.482-.232*t+.088*sin(9*t+.45*j)-j*.088+u*(.02+.016*cos(t*4.5))))
        b.loft([[at(t,u) for u in (-1,-.72,.87,1)] for t in np.linspace(0,1,55)],8 if j else 7,False,False)
        b.tube([at(t,-.89) for t in np.linspace(0,1,55)],.0017,11,5)
    finish(b,'07    /    The clasp and sashes')

def provisions():
    b=Batch(*M)
    axis=norm((-.048,-.086,1))
    hand=V((.448,.236,1.313))
    base=hand-axis*1.364
    height=1.892
    def at(t):return base+axis*t
    b.lathe(base,[(0,.009),(.079,.016),(.14,.013),(1.09,.016),(1.112,.024),(1.21,.021),(1.47,.022),(1.546,.017),(1.699,.014),(1.748,.018),(1.766,.019),(1.783,.029),(1.83,.012)], [12,9,1,9,0,0,1,1,9,1,9,9],12,orient(axis))
    for h in np.linspace(1.081,1.21,6):torus(b,at(h),.0226,.0038,9,axis)
    for h in (1.285,1.442,1.54,1.594,1.623):torus(b,at(h),.019,.005,9,axis)
    for radius,w,m in [(.095,.009,9),(.076,.0048,9),(.064,.0028,12)]:torus(b,at(height),radius,w,m,(.2,1,-.15),48)
    b.stick(at(1.782),at(2.073),.006,.0025,9)
    b.lathe(at(height),[(-.052,.001),(-.016,.021),(0,.028),(.011,.026),(.051,.001)],[9,10,10,9],7,orient(axis))
    for a in np.linspace(0,tau,13):
        v=V((cos(a),-.2*cos(a)+.15*sin(a),sin(a)))
        b.stick(at(height)+v*.076,at(height)+v*(.123 if int(round(a*6/pi))%3==0 else .104),.006,.001,9,6)
    for j in range(3):
        p=at(1.76)-right*j*.014
        tip=p+V((-.093-j*.043,-.004,-.146-j*.06))
        def cord(t):return p.lerp(tip,t)-right*(.018*sin(pi*t)+.0023*sin(6*pi*t))+fwd*(.019*sin(t*pi))
        b.tube([cord(t) for t in np.linspace(0,1,23)],.00182,1)
        for t in (.29,.346,.916):
            b.ell(cord(t),(.004,.004,.005),9,9,5)
        b.ell(tip,(.009,.009,.016),[7,10,9][j])
        torus(b,tip+up*.01,.0071,.0024,9)
    finish(b,'08    /    Sounding rod')
    b=Batch(*M)
    # satchel on right hip, and field chart tube
    p=V((.178,-.065,.891))
    b.box(p,(.146,.116,.193),0,(0,.07,-.24),.036)
    b.box(p+V((0,-.01,.028)),(.157,.117,.086),1,(0,.07,-.24),.031)
    b.box(p+V((-.006,-.079,.019)),(.024,.022,.127),1)
    b.box(p+V((-.006,-.091,.004)),(.031,.01,.038),9)
    b.box(p+V((-.006,-.098,.004)),(.02,.01,.023),0)
    b.ell(p+V((-.006,-.102,.004)),(.003,.004,.016),9)
    b.tube([p+V((.065,-.04,.073)),p+V((.079,.01,.061)),p+V((.08,.013,-.012)),p+V((.072,.002,-.067))],.012,0,9)
    b.ell(p+V((.081,.003,-.027)),(.008,.015,.013),9)
    for z in [.063,.055,.048,.041,.034,.027,.02,.013,.006]:
        for side in (-1,1):b.ell(p+V((side*.057,-.068-side*.011,z)),(.002,.003,.0019),3)
    for i in range(2):b.ell(p+V((-.056+i*.094,-.067,.048)),(.009,.007,.009),9)
    b.tube([(.04,-.104,1.432),(.137,-.127,1.211),(.178,-.087,.981)],.021,1,9)
    p=V((.102,-.096,.796));tip=V((.221,-.093,1.145))
    b.stick(p,tip,.037,.036,1,12)
    for t in (.055,.226,.721,.94,.98):torus(b,p.lerp(tip,t),.037,.0056,9,tip-p)
    o=finish(b,'09    /    Map case',False)
    bevel(o,.0033,3)
def build():
    body();head();cloak();provisions()
    log('Watcher')
