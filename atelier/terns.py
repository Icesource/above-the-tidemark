"""High-altitude silver terns. Sweep and bank vary across a long gyre."""
from kit import *
from air import screen
sky=collection('归鸟    /    The silver migration')
ivory=simple('Tern   /   Down',(.83,.874,.941),.68,0,.329)
white=simple('Tern   /   Primaries',(1,.981,.895),.64,0,1.83)
navy=simple('Tern   /   Mantle',(.041,.062,.083),.78)
silver=simple('Tern   /   Silver tips',(.44,.55,.69),.71,0,.24)
bill=simple('Tern   /   Bill',(.64,.097,.015),.71)
plumage=(ivory,white,navy,silver,bill)

def foreground(b,p,size,roll,yaw,pitch,beat,pale):
    """Narrow forked tail, curved airfoil, swept tips and overlapping remiges."""
    R=rot((pitch,roll,yaw))
    def at(x,y,z):
        return p+R@V((x*size,y*size,z*size))
    k=1 if pale else 0
    body=[]
    for y,r,h in [(-.39,.022,.035),(-.21,.074,.018),(-.078,.104,0),(.04,.107,-.004),(.146,.086,.011),(.211,.065,.028),(.264,.07,.042),(.322,.053,.045),(.354,.035,.038)]:
        body.append([at(u*r,y,h+v*r*1.03) for u,v in unit(12)])
    b.loft(body[::-1],0)
    b.ell(at(0,.271,.064),(.071*size,.086*size,.061*size),2,11,7,R)
    b.ell(at(0,.277,.033),(.074*size,.092*size,.064*size),0,11,7,R)
    b.stick(at(0,.33,.043),at(0,.455,.027),size*.03,.004*size,4,8)
    b.stick(at(0,.43,.031),at(0,.47,.026),size*.011,.0006*size,2,6)
    for s in (-1,1):
        b.ell(at(.065*s,.297,.066),(.011*size,.012*size,.013*size),2,7,5,R)
        for j in range(5):
            x=j/4
            tip=.465+.172*x**2
            d=.011+.156*x
            strand=[]
            for h in (0,.51,.86,1):
                q=lerp(.055*x,d,h)
                w=.031*(1-h**5)+.003
                y=lerp(-.182, -tip, h)
                z=.013+.048*h+.017*h*x
                strand.append([at((q-w)*s,y,z),at(q*s,y,z+.01),at((q+w)*s,y,z-.007)])
            b.loft(strand,k,False,False)
        jx=jz=0
        rows=[];mm=[]
        n=37
        for j in range(n+1):
            t=j/n
            if j:
                # The wrist flexes in a different plane from the shoulder.
                a=beat+.165-(.74+.34*beat)*smooth((t-.302)/.387)+.262*t**6
                jx+=cos(a)*1.17/n
                jz+=sin(a)*1.17/n
            w=(.145+.034*sin(pi*(t+.012)))*(1-t**2.84)+.002
            y=.098*sin(pi*t)-.24*t**3.71+.011
            z=jz+.052*sin(t*pi)
            chord=[]
            for u,h in [(-1,-.064),(-.62,.041),(-.24,.148),(.29,.215),(.74,.162),(.97,.09),(1,.034),(.84,-.024),(.44,-.056),(-.36,-.075)]:
                chord.append(at(s*jx,y+u*w,z+h*w))
            rows.append(chord)
            if j:mm.append((3 if pale else 2) if t>.882 else (3 if t>.742 and not pale else k))
            if j>6 and t<.97:
                # Overlapping, tapered trailing feathers.
                x=jx
                length=w*(1.12+.09*t)
                delta=.04*(1-.46*t)
                b.poly([at(s*(x-delta),y-w*.61,z-.038*w),
                        at(s*(x+.021),y-w*.51,z-.031*w),
                        at(s*(x+delta*1.48),y-length,z-w*.083),
                        at(s*(x+delta*.41),y-length*1.022,z-w*.087)],mm[-1])
        b.loft(rows,mm)

def bird(b,p,size,roll,yaw,pitch,beat,pale):
    R=rot((pitch,roll,yaw))
    def P(x,y,z):
        return p+R@V((x*size,y*size,z*size))
    k=1 if pale else 0
    b.ell(p,(.109*size,.334*size,.12*size),k,8,4,R)
    b.ell(P(0,.27,.046),(.084*size,.125*size,.081*size),0,8,4,R)
    b.stick(P(0,.346,.044),P(0,.507,.015),size*.044,.003,2,5)
    for s in (-1,1):
        a=beat+.16
        h0=sin(a)*.514
        d0=.548*cos(a)
        a1=a-.56
        h1=h0+.612*sin(a1)
        d1=d0+.612*cos(a1)
        b.poly([P(.06*s,-.119,0),P(.18*s,-.539,.081),P(0,-.395,.047)],0)
        rows=[(0,-.016,0,.169),(.23*cos(a),.024,sin(a)*.26,.191),(d0,.092,h0,.164),
              (lerp(d0,d1,.54),.041,lerp(h0,h1,.41),.112),(d1,-.129,h1,.006)]
        grid=[[P(x*s,y-w,z-.041),P(x*s,y+.26*w,z+.038),P(x*s,y+w,z)] for x,y,z,w in rows]
        b.loft(grid,[k,k,k,0 if pale else 2],False,False)
        for i in range(4):
            t=.55+.108*i
            x=lerp(d0,d1,t)
            h=lerp(h0,h1,t)
            b.poly([P(x*s,.027,h),P((x+.08)*s,.032,h),P((x+.123)*s,-.194,h-.064)],k)
def migration():
    b=Batch(*plumage)
    r=random.Random(92103)
    U=r.uniform
    # Long broken helix through the negative space
    for group,count in enumerate([156,102,41,17,11]):
        for i in range(count):
            if group==0:
                u=r.gauss(.514,.064)
                v=.449-.026*sin((u-.505)*31)
                d=U(451,963)
                spread=.009+.01*abs(u-.527)*9
            elif group==1:
                u=r.gauss(.574,.057)
                v=.443-.29*(u-.566)+.016*sin((u-.53)*24)
                d=U(261,813)
                spread=.013+.016*abs(u-.58)*7
            elif group==2:
                u=r.gauss(.439,.043)
                v=.462+.67*(u-.459)
                d=U(238,549)
                spread=.024
            elif group==3:
                u=U(.548,.688);v=.438-.77*(u-.585)
                d=U(149,369)
                spread=.014
            else:
                u=U(.276,.345);v=.388+.71*(u-.32)
                d=U(123,239)
                spread=.025
            p=screen(.514+(u-.514)*.826,r.gauss(v,spread),d*1.04)
            size=U(.67,1.34)
            fn=foreground if d<219 else bird
            fn(b,p,size,r.gauss(.14,.41),U(.31,1.49)+(pi if group==2 else 0),U(-.23,.25),U(-.44,1.15),r.random()<.54)
    b.finish('Storm terns    /    上升气流',sky,True)
