from kit import *
from land import WATER
from meridian import pt,mats,X,Y,relic
Z=V((0,0,1))
def linen():
    g=Surface('Flax sail',(.884,.75,.47),.78)
    fibre=g.noise(g.p,1.93,6,.587,.33)
    tint=g.mix(g.rng(fibre,.281,.766),(.516,.343,.193),(.946,.782,.561))
    wax=g.node('BsdfTranslucent',inputs={0:g.scale(tint,(1.061,.954,.746))})
    mix=g.node('MixShader',inputs={0:.138,1:g.bs.outputs[0],2:wax.outputs[0]})
    return g.finish(tint,g.bump(fibre,.019,.41),mix.outputs[0],Emission_Color=tint,Emission_Strength=.191)

def boats():
    fleet=collection('10    ·    过湖   /   Passage')
    red=vein('Ochre linen',(.214,.018,.002),(.745,.095,.019),1.2,.73,0,.026)
    canvas=linen()
    hull=simple('Tar',(.031,.012,.003),.64)
    spray=simple('Wake',(.563,.776,.873),.23,0,.32)
    spar=vein('Gilded sheer strake   /   舷材',(.22,.063,.013),(.648,.333,.077),2.6,.48,.12,.016)
    blue=simple('Dyed flax   /   靛布',(.011,.046,.069),.82)
    scarlet=simple('Sun disk   /   帆记',(.463,.036,.004),.67)
    amber=simple('Wick   /   引水灯',(1,.389,.072),.53,0,5.75)
    skin=simple('Bronze tan   /   渔人',(.406,.169,.054),.73)
    for k,(x,y,scale,a) in enumerate([(145,1228,.91,2.77),(205,1363,.56,2.38),(106,1316,.37,3.51)]):
        b=Batch(hull,canvas,red,spray,spar,blue,scarlet,amber,skin)
        p=V((x,y,WATER))
        r=random.Random(855+k);U=r.uniform
        u=V((cos(a),sin(a),0));v=Z.cross(u)
        def local(a,b,c):return p+scale*(u*float(a)+v*float(b)+Z*float(c))
        rows=[]
        for i in np.linspace(-1,1,25):
            w=(1.03-abs(i)**2)*2.8
            z=2.18+abs(i)**3*1.67
            rows.append([local(i*11,-w,z),local(i*11,-w*.58,-.4),local(i*11,w*.58,-.4),local(i*11,w,z)])
        b.loft(rows,0)
        for side in (-1,1):
            for h,w,m in [(2.32,.225,2),(2.56,.087,4),(1.72,.117,4)]:
                b.tube([local(i*11,side*(1.03-i*i)*2.8,h+abs(i)**3*1.67) for i in np.linspace(-1,1,25)],w*scale,m,6)
            for i in np.linspace(-.9,.9,12):
                aa=local(i*11,side*(1.03-i*i)*2.8,2.31+abs(i)**3*1.67)
                b.stick(aa,aa+Z*.76*scale,.096*scale,.076*scale,0,6)
            b.tube([local(i*11,side*(1.03-i*i)*2.8,3.05+abs(i)**3*1.67) for i in np.linspace(-.9,.9,21)],.108*scale,4,6)
            b.tube([local(i*11,side*(1.03-i*i)*2.6,.933+abs(i)**3*1.12) for i in np.linspace(-.98,.98,26)],.108*scale,4,6)
            for i in (-8,-1,5,9):
                b.stick(local(i,side*1.11,2.8),local(2,0,19),.07*scale,.06*scale,0,5)
        # A tapered bowsprit, the steering oar and the helmsman on the afterdeck.
        b.stick(local(7,0,2.2),local(13.87,0,5.51),.253*scale,.121*scale,4,8)
        b.stick(local(13.66,0,5.43),local(2,0,19.1),.061*scale,.061*scale,0,5)
        b.stick(local(-7.3,1,4.14),local(-12.4,1,-.34),.097*scale,.194*scale,0,6)
        b.stick(local(-8.8,.2,3.21),local(-12,.2,6.11),.28*scale,.091*scale,4)
        for xx in (-9.64,9.78):
            base=local(xx,.56,3.24)
            b.stick(base,base+Z*.948,.071,.061,4,7)
            b.lathe(base,[(.641,.22),(.687,.239),(.731,.161),(.968,.162),(1.034,.23),(1.16,.045)],[0,4,7,0,4],7)
        crew=[(-7.31,.91,5),(-.025,1.716,2),(6.68,1.36,5)]
        for xx,yy,m in crew[:3-k]:
            p0=local(xx,yy,2.19+1.67*abs(xx/11)**3)
            h=.86 if k==2 else 1.698
            for sign in (-1,1):
                b.stick(p0+v*sign*.12,p0+Z*h*.529+v*sign*.085,.084,.096,0,6)
                b.tube([p0+Z*h*.76+v*sign*.19,p0+Z*h*.624+v*sign*.267+u*.16,
                        p0+Z*(h*.64+.132*sign)+u*.427+v*sign*.128],[.094,.088,.054],m,6)
            b.lathe(p0,[(h*.38,.221),(h*.59,.158),(h*.766,.243),(h*.825,.197),(h*.86,.087)],m,8)
            b.ell(p0+Z*h*.934+u*.063,(.119,.12,.145),8,8,4)
            b.lathe(p0+Z*h*.982+u*.063,[(-.021,.287),(.021,.312),(.117,.109),(.14,.059)],[0,4,4],13)
        for t,h in [(2,21),(-5,12)]:
            b.stick(local(t,0,.43),local(t,0,h+.64),.21*scale,.11*scale,0)
            b.stick(local(t-h*.37,0,h+1),local(t+1,0,h-2),.12*scale,.082*scale,0)
            cloth=1 if t>0 or k==1 else 2
            def silk(u,f):
                bow=sin(u*pi)*(1-f*.55)
                foot=(5.88,6.99,6.24)[k]
                return local(t-.663-h*(.41*u-.033*f)+.57*sin(f*pi),
                             bow*2.158+.158*sin(12*pi*f)*sin(pi*u),
                             foot+(h-1.51-foot)*f+u*(2.83*f-.8)-bow*.419)
            # The circular maker's mark is dyed into the curved canvas.
            n=52
            for j in range(n+1):
                for i in range(n+1):
                    q=len(b.v)
                    b.v.append(silk(i/n,j/n))
                    if not i or not j:continue
                    u0=(i-.5)/n;v0=(j-.5)/n
                    rx=(u0-.472)*.41*h;rz=(v0-.602)*(h-6)
                    m=cloth
                    if cloth==1 and min(u0,1-u0,v0,1-v0)<.025:m=4
                    if k==1 and (j in (4,47) or (i==49 and t>0)):m=5
                    if k==0 and t>0 and (1.51<hypot(rx,rz)<1.956 or
                         abs(rx)<.312*(1.04-abs(rz)/3.3) or hypot(rx,rz)<.53):m=6
                    b.face((q-1,q,q-n-1,q-n-2),m)
            for f in (0.,.333,.666,1.):
                b.tube([silk(u,f) for u in np.linspace(0,1,18)],(.085 if f in (0.,1.) else .036)*scale,4,5)
            if k==1:
                for f in (.166,.499,.833):
                    b.tube([silk(u,f) for u in np.linspace(0,1,22)],.031,0,5)
                for a0 in (0.,1.):
                    b.tube([silk(a0,f) for f in np.linspace(0,1,29)],.038,0,5)
                b.stick(silk(.76,1),local(t,0,h+.164),.039,.028,0,5)
            b.stick(silk(1.,.04),local(-9.9,0,3.65),.058*scale,.04*scale,0,5)
            ribbon=[]
            for l in range(17):
                f=l/16
                p0=local(t-5.8*f,-.446*sin(f*8),h+.151+.328*sin(4*f))
                ribbon.append([p0,p0+Z*(1.04-.98*f**3)*scale])
            b.loft(ribbon,2,False,False)
        b.poly([local(2,0,16.3),local(9,0,4.7),local(3,0,4.9)],1)
        for sign in (-1,1):
            for j in range(379):
                f=r.random()**1.65
                y=(1.03+7.82*f+1.376*sin(4*f)+U(-.57,.82)*(.566+f))
                h=.019+r.random()**6*.391*(1-f)**4
                q=local(10.49-36.6*f,y*sign,h)
                sz=scale*U(.051,.227)*(1.08-f*.752)
                b.ell(q,(sz*U(1.05,2.61),sz*.69,sz*U(.276,.728)),3,5,3)
        b.v=[V(point)-p for point in b.v]
        b.finish('Lacquered hull %02d'%(k+1),fleet,loc=p)
def echo():
    # An interrupted filigree of tiny prismatic fragments in free fall.
    dawn=simple('Ephemeris   /   日珥',(1,.525,.189),.26,.49,9.3)
    ray=simple('Sun thread    /    天丝',(.656,.892,1),.18,.21,6.1)
    b=Batch(*mats,dawn,ray)
    r=random.Random(38491)
    U=r.uniform
    for j in range(62):
        t=U(0,tau)
        d=U(36,159)
        z=U(489,626)
        h=U(2,13)
        b.lathe(pt(t,d,z),[(-h*.6,.021),(0,h*.251),(h*.4,.031)],r.choice([8,2,8,7,9]),5)
    b.stick((X,Y,413),(X,Y,707),1.91,.73,10,7)
    for j in range(3):
        z=557-j*12
        R=[96,73,53][j]
        for k in range(4):
            ts=np.linspace(k*pi/2+.065,(k+1)*pi/2-.078,32)
            b.tube([pt(a,R,z) for a in ts],1.47,2,5)
            b.tube([pt(a,R,z+2) for a in ts],.59,9,5)
    b.lathe((X,Y,539),[(-26,.01),(-4,8),(2,9),(20,.06)],9,6)
    b.finish('Zero tide    /    悬刻',relic)
