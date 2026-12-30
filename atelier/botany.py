"""Fescues, spikelets, fern, corymbs, ivy. All geometry, no alpha."""
from kit import *
from instances import Scatter
from land import terrain,trail
flora=collection('06    ·    山花与风   /   The alpine meadow')
up=V((0,0,1))
def organic(name,a,b,t=.22,amt=.72):
    g=Surface(name,b,.81)
    h=g.xyz(g.node('TexCoord').outputs['Generated'])[2]
    base=g.noise(g.p,.86,4,.63)
    tiny=g.noise(g.p,16,2,.61)
    rand=g.node('ObjectInfo').outputs['Random']
    f=g.add(g.add(g.mul(.23,rand),g.mul(h,amt)),g.add(g.mul(g.sub(base,.5),1.25),g.mul(g.sub(tiny,.5),.44)))
    color=g.mix(g.rng(f,.04,.97),a,b)
    trans=g.node('BsdfTranslucent',inputs={0:g.scale(color,(1.33,1.08,.82))})
    sh=g.node('MixShader',inputs={0:t,1:g.bs.outputs[0],2:trans.outputs[0]})
    return g.finish(color,shader=sh.outputs[0],Specular_IOR_Level=.17,fog=False)
sward=organic('Fescue   /   迎风草',(.012,.036,.005),(.325,.538,.054),.28)
shade=organic('Sedge   /   苔草',(.003,.017,.003),(.137,.352,.039),.22)
straw=organic('Hay   /   夏末黄',(.067,.041,.013),(.648,.487,.131),.26)
heath=organic('Hellebore   /   叶脉',(.006,.026,.004),(.095,.228,.027),.19)
bracken=organic('Bracken   /   蕨',(.018,.056,.008),(.297,.416,.041),.34)
def hedera():
    g=Surface('Hedera   /   斑叶常春藤',(.026,.111,.011),.61)
    a=g.attr('Lamina X');t=g.attr('Lamina Y')
    seed=g.attr('Spring')
    mottling=g.noise(g.p,28.7,5,.67,.26)
    speck=g.noise(g.p,144,4,.63)
    bend=g.mul(g.sub(mottling,.5),.041)
    x=g.math('ABSOLUTE',g.add(a,bend))
    line=g.mul(g.rng(x,.016,.001),g.rng(t,1.21,.084,.37,1))
    for y0,slope,size in [(.012,.19,.021),(.052,1.106,.019),(.318,1.31,.014),(.565,1.63,.011)]:
        dv=g.sub(g.sub(g.add(t,bend),y0),g.mul(x,slope))
        slip=g.rng(g.math('ABSOLUTE',dv),size,.0008)
        line=g.math('MAXIMUM',line,g.mul(slip,.71))
    colorvar=g.add(g.mul(seed,.47),g.add(g.mul(mottling,.78),g.mul(speck,.32)))
    leaf=g.ramp(colorvar,[(.41,(.003,.015,.006)),(.64,(.009,.045,.009)),(.88,(.045,.121,.011)),(1.165,(.142,.235,.032))])
    col=g.mix(g.mul(line,.5),leaf,(.174,.267,.043))
    col=g.scale(col,g.rng(t,-.12,1.1,.69,1.09))
    height=g.add(g.mul(speck,.29),g.add(g.mul(line,.25),mottling))
    nm=g.bump(height,.0019,.53)
    trans=g.node('BsdfTranslucent',inputs={0:g.scale(col,(1.27,1.13,.77))})
    sh=g.node('MixShader',inputs={0:.24,1:g.bs.outputs[0],2:trans.outputs[0]})
    return g.finish(col,nm,sh.outputs[0],fog=False,Specular_IOR_Level=.27)
vine=hedera() if on('MIDRIB') else organic('Hedera   /   常春藤',(.004,.018,.008),(.057,.158,.024),.19,.364)
seed=organic('Spikelets   /   麦芒',(.117,.079,.011),(.836,.655,.256),.34)
oxeye=organic('Oxeye   /   雏菊',(.49,.328,.152),(.97,.949,.73),.15)
buttercup=organic('Buttercup   /   金凤',(.764,.217,.007),(1,.741,.021),.19)
lupin=organic('Lupin   /   紫羽',(.061,.007,.172),(.473,.277,.885),.15)
sage=organic('Blue lupin   /   蓝羽',(.011,.026,.152),(.294,.536,.972),.18)
milk=organic('Standard   /   旗瓣',(.405,.319,.521),(.96,.887,.864),.28)
wine=organic('Violet keel   /   紫龙骨',(.041,.001,.076),(.233,.052,.494),.33)
navy=organic('Blue keel   /   靛龙骨',(.005,.007,.071),(.035,.124,.553),.35)
ms=(sward,shade,straw,heath,bracken,vine,seed,oxeye,buttercup,lupin,sage,milk,wine,navy)
grass=Scatter('Festuca  /  苇草'); spikes=Scatter('Bloom  /  山花')
fern=Scatter('Bracken  /  林下'); ivy=Scatter('Ivy  /  常春藤')
def vec(a):return V((cos(a),sin(a),0))
def ribbon(b,ps,w,dir,m,twist=.12):
    rows=[]
    for i,(p,width) in enumerate(zip(ps,w)):
        v=(dir+up*twist*i).normalized()*width
        rows.append((p+v,p-v))
    b.loft(rows,m,False,False)
def tuft(b,r,idx):
    U=r.uniform
    wiry=idx>=9
    for i in range(24 if wiry else 49):
        a=U(0,tau);d=vec(a)
        o=d*(.075*sqrt(r.random()))-up*.024
        t=U(.054,.217) if not wiry else U(.166,.355)
        w=U(.0024,.0066) if not wiry else U(.0016,.0032)
        bend=U(.096,.98)
        m=r.choice(([0,0,1,1,1,1,3] if idx%3==0 else [0,0,0,0,1,1,2])) if not wiry else r.choice([0,2,6])
        pts=[]
        for j in range(5):
            f=j/4
            pts.append(o+up*(t*f*(1-bend*.38*f*f))+(d*bend+V((-.34,.06,0)))*t*f**1.84)
        ribbon(b,pts,[.78*w,w,.875*w,.514*w,w*.022],vec(a+U(.45,2.4)),m,U(-.23,.23))
        if wiry and i%3==0:
            end=pts[-1];axis=(end-pts[-2]).normalized();cross=axis.orthogonal().normalized()
            side=axis.cross(cross)
            arc=norm(axis+up*.263)
            ribbon(b,[end,end+axis*.022,end+arc*.051],[.00091,.00074,.00026],cross,6,.035)
            for j in range(7):
                bend=U(-.008,.008)
                t=j*.128
                start=end.lerp(end+arc*.044,t)
                a=i*.74+j*2.39
                n=cross*cos(a)+side*sin(a)
                w=arc.cross(n)
                end2=start+arc*(.0128+.39*bend)+n*(.0049-.002*t)+d*bend*.23
                ribbon(b,[start,start.lerp(end2,.43)+n*.001,
                          start.lerp(end2,.74)+n*.0008,end2],
                       [.00034,.00232,.00191,.00019],w,6,.036)
                if j%2==0:
                    tail=end2+(end2-start)*.91
                    b.poly([end2-w*.00042,end2+w*.00042,tail],6)
def rosette(b,r,p,s,n=15,m=3):
    U=r.uniform
    for i in range(n):
        d=vec(i*2.4+U(0,.35));side=up.cross(d)
        axis=(up*U(.11,1.7)+d).normalized()
        length=s*U(.53,1.33)
        w=s*U(.065,.21)
        rows=[]
        for j in range(6):
            t=j/5
            v=side*(w*(sin(t*pi*.934)+.021))
            a=p+axis*(length*t)-up*(t*t*length*.361)
            drop=up*(v.length*.29)
            rows.append((a+v-drop,a,a-v-drop))
        b.loft(rows,m,False,False)
def raceme(b,tip,axis,m,seed):
    """Blue and violet lupins. Each corolla has an upright standard, two
    curved wings and a deeper-coloured keel. Buds close towards the tip.
    """
    rnd=random.Random(seed)
    U=rnd.uniform
    n=rnd.randint(32,42)
    h=U(.124,.147)
    direction=norm(up*.72+axis*.28)
    drift=vec(U(0,tau))*U(.002,.016)
    def at(t):
        return tip+direction*(h*t)+drift*(t*t)
    b.tube([at(j/8) for j in range(9)],np.linspace(.0028,.0006,9),3,5)
    for k in range(n):
        t=(k+U(.22,.91))/n
        az=2.4*k+U(-.17,.17)
        opening=1-clamp((t-.53)*2.12)
        d=vec(az);side=up.cross(d)
        petal=norm(d*(.28+opening*.72)+up*(1.09-opening))
        height=petal.cross(side)
        sz=U(.0124,.0167)*(1-.19*t-.44*t**4)
        start=at(t)
        p=start+sz*(d*(.206+.18*opening)+up*.158)
        b.stick(start,p,.00147,.00197,3,4)
        def place(rad,a,z):
            return p+(petal*rad+side*a+height*z)*sz
        # Cupped flag, out-turned at the upper edge, with a pale blaze.
        cort=[(.03,.086,-.073),(.46,.51,.29),(.573,.607,.663),(.361,.51,.939),(.236,.183,1.076)]
        for i,(f,w,z) in enumerate(cort):
            a=len(b.v)
            for x in (-1,-.38,0,.38,1):
                b.v.append(place(f+.171*x*x,w*x,z-.143*x*x))
            if i:
                for j in range(4):
                    pale=j in (1,2) and i in (2,3) and t<.9
                    b.face((a-5+j,a-4+j,a+1+j,a+j),11 if pale else m)
        for sign in (-1,1):
            rows=[]
            for depth,dx,dz,w in [(.02,.016,.047,.061),(.458,.297,.03,.259),
                                 (.884,.285,-.011,.243),(1.044,.086,-.054,.102)]:
                rows.append([place(depth,sign*(dx+.121*(1-u*u)),dz+w*u) for u in (-1,0,1)])
            b.loft(rows,m,False,False)
        b.loft([[place(a,u*width,z+.089*u*u) for u in (-1,0,1)]
                for a,width,z in [(0,.089,-.079),(.54,.214,-.277),(.949,.128,-.216),(1.14,.026,-.036)]],
               m+3,False,False)

def flowers(b,r,idx):
    U=r.uniform
    m=[7,7,7,8,8,8,9,9,10,10][idx]
    rosette(b,r,V(),.109,12,3)
    for j in range(r.randint(2,5)):
        h=U(.1,.265) if idx<6 else U(.24,.48)
        axis=norm((U(-.71,.36),U(-.28,.28),1))
        p=vec(U(0,tau))*U(.01,.066)-up*.018
        tip=p+axis*h
        def on_stem(t):return p.lerp(tip,t)+V((.018*sin(pi*t),0,0))
        b.tube([on_stem(i/6) for i in range(7)],np.linspace(.0036,.00243,7),1,6)
        for k in range(4):
            q=on_stem(U(.19,.66))
            d=vec(k*2.4)
            if idx<6:
                ribbon(b,[q,q+d*.032+up*.026,q+d*.069+up*.038],[.002,.013,.0001],up.cross(d),3)
            else:
                # Palmate leaves emerge on long, bending petioles.
                joint=q+d*.047+up*.044
                b.stick(q,joint,.0019,.0013,3,5)
                for l in range(8):
                    u=vec(l*tau/8+k*.51)
                    a=joint+up*.014+u*(.038+.006*sin(12*l+4*k))
                    ribbon(b,[joint,joint.lerp(a,.63)+up*.006,a],[.0009,.0068,.0006],up.cross(u),3,.14)
        if idx<6:
            # Heads tilted as one corolla
            axis=norm(axis+V((U(-.41,.4),U(-.95,.28),.04)))
            x=axis.orthogonal().normalized();y=axis.cross(x)
            b.ell(tip,(.009,.009,.006),8,n=7,l=3,r=orient(axis))
            for u,v in unit(11 if m==7 else 6):
                a=x*u+y*v;side=a.cross(axis)
                R=U(.018,.031)
                w=U(.0041,.0077) if m==7 else U(.008,.015)
                ribbon(b,[tip,tip+a*(R*.62)+axis*.003,tip+a*R+axis*U(.003,.012)],[.001,w,.54*w],side,m,.02)
        else:
            raceme(b,tip,axis,m,19047+idx*177+j*5)
def frond(b,r,idx):
    U=r.uniform
    rosette(b,r,V(),.11,14,3)
    for j in range(13):
        t=j/13
        d=vec(2.4*j);w=up.cross(d)
        s=U(.21,.56)
        def at(f):return d*(s*f**1.42*(.65+t*.57))+up*(s*f*(1.9-t*.75-f*.99))
        pts=[at(i/12) for i in range(13)]
        b.tube(pts,np.linspace(.0044,.0011,13),4,4)
        for k in range(2,23):
            f=k/23
            p=at(f)
            size=s*(.142*sin(f*pi)**.82+.016)*(1.4-f)
            for sign in (-1,1):
                a=w*sign+d*U(.36,.91)+up*U(-.25,.25)
                tip=p+a*size
                ribbon(b,[p,p.lerp(tip,.48)+up*.007,tip],[.004,.012*(1.22-f),.00036],d,r.choice([3,4,4]))
def pendant(b,r,idx):
    U=r.uniform
    rr=random.Random(9217+idx)
    b.lamina=[]
    outline=[(0,0),(.28,-.109),(.47,.02),(.66,.04),(.58,.186),(.32,.288),(.348,.41),(.49,.59),(.29,.572),(.19,.587),(.10,.82),(0,1.14)]
    shape=outline+[(-x,y) for x,y in outline[-2:0:-1]]
    for t in range(5):
        length=U(.46,1.64)
        if t>=3:length*=.51
        pts=[]
        for j in range(25):
            f=j/24
            p=V((.024+.053*sin(11*f+t),(.088+.059*t)*sin(f*6+idx+t),-length*f))
            pts.append(p)
            for side in (-1,1):
                root=norm((U(.42,1.36),side*U(.43,1.1),U(-.31,.24)))
                d=norm((U(.13,.74),side*U(.11,1.),U(-1.24,-.26)))
                w=norm((U(-.59,.48),1,0)).cross(d).cross(d).normalized()
                n=d.cross(w).normalized()
                if n.x<0:n=-n
                D=U(.044,.109)*(1.12-f*.366)
                q=p+root*D
                b.stick(p,q,.00164,.0011,3,4)
                def at(x,y):return q+D*(x*w+y*d+n*(.084*sin(y*3.14)-.28*x*x-.14*y*y))
                mid=at(0,.39)
                uv=[(x+U(-.02,.02),y+U(-.026,.03)) for x,y in shape]
                pp=[at(x,y) for x,y in uv]
                m=r.choice((5,5,5,5,3,1))
                if on('MIDRIB'):
                    # Interpolate cupped leaf coordinates over five rings.
                    spring=rr.uniform(.08,.98)
                    tip=rr.uniform(-.234,.09)
                    wind=rr.uniform(-.28,.236)
                    scale=rr.uniform(.87,1.17)
                    sides=len(uv)
                    start=len(b.v)
                    b.lamina.extend([(0,0,0)]*(start-len(b.lamina)))
                    for j in range(5):
                        k=(j+1)/5
                        for xi,yi in uv:
                            x=xi*k;y=lerp(.313,yi,k)
                            px=scale*x+.066*sin(y*3.14)*wind
                            curl=.024*sin(x*14.1+3.1*y+idx)+.048*abs(x)+tip*y**3+wind*x*y
                            b.v.append(at(px,y)+n*D*curl)
                            b.lamina.append((x,y,spring))
                        if j:b.join(start+(j-1)*sides,start+j*sides,sides,5)
                    b.poly([b.v[start+i] for i in range(sides)],5)
                    b.lamina.extend(b.lamina[start:start+sides])
                    continue
                b.loft([pp,[u.lerp(mid,.55)+.0031*n for u in pp]],m,False)
                b.poly([u.lerp(mid,.55)+.0031*n for u in pp],m)
                b.tube([at(0,k/7)+n*.0036 for k in range(8)],.00052,4,3)
        b.tube(pts,np.linspace(.0053,.0012,25),3,5)
def nursery():
    r=random.Random(292)
    for cl,num,fn in [(grass,12,tuft),(spikes,10,flowers),(fern,5,frond),(ivy,6,pendant)]:
        for i in range(num):
            b=Batch(*ms);fn(b,r,i)
            o=b.finish('%s  %02d'%(fn.__name__,i),cl.c,True)
            if fn==pendant and on('MIDRIB'):
                data=np.zeros((len(o.data.vertices),3),dtype='f')
                data[:len(b.lamina)]=b.lamina
                for j,k in enumerate(['Lamina X','Lamina Y','Spring']):
                    attr=o.data.attributes.new(k,'FLOAT','POINT')
                    attr.data.foreach_set('value',data[:,j].ravel())
nursery()

def populate():
    r=np.random.default_rng(1849)
    rng=random.Random(938);U=rng.uniform
    n=int([39400,60700,73800,91600][q])
    y=r.uniform(5.65,23.5,n);x=r.uniform(-9.5,10.4,n)
    band=abs(x-trail(y))
    f=fb(x*1.35,y*1.35,4,43)
    damp=fb(x*.55,y*.55,4,34)
    verge=smooth((band-.58+.11*f)*1.99)
    density=(.83-.072*np.maximum(y-14,0))*(.96+.34*f)*np.maximum(.003,verge**.71)
    use=(r.random(n)<density)&(x>-.76*y)&(x<y*.75)&(x<10.7)&(x>-7.84)
    x=x[use];y=y[use];h=terrain(x,y)-.008
    for px,py,pz,moist,n0,v in zip(x,y,h,damp[use],f[use],verge[use]):
        height=clamp(.84+.21*moist+.16*n0,.38,1.52)*U(.69,1.32)*(.35+v*.74)
        rotation=(U(-.21,.19),U(-.27,.14),U(-1.07,1.17))
        color=rng.choice([0,3,6]) if moist>.34 else rng.randrange(9)
        P=px,py,pz
        grass.place(P,(U(.68,1.62),U(.75,1.44),height),rotation,color)
        if rng.random()<.067+.077*n0:grass.place(P,height*U(.8,1.4),rotation,rng.randrange(9,12))
        if rng.random()<(.016+.049*max(0,n0+.42*moist-.02)):
            tint=rng.randrange(3)
            if moist<-.11:tint=rng.randrange(3,6)
            if moist>.57 or rng.random()<.102:tint=rng.randrange(6,10)
            sz=height*U(.62,1.04)
            turn=U(0,tau)
            if px>-4.29 or py>13.3:
                spikes.place(P,sz,(U(-.096,.096),U(-.18,.096),turn),tint)
        if moist>.23 and n0>.04 and v>.93 and rng.random()<.042:
            fern.place(P,U(.32,.89),U(0,tau),rng.randrange(5))
    log('Grass %d, wildflowers %d, fern %d'%(len(grass.entries),len(spikes.entries),len(fern.entries)))
    grass.flush('01    /   Mountain pasture',flora)
    spikes.flush('02    /   June flowers',flora)
    fern.flush('03    /   Fern banks',flora)
