"""Tree line, wind pruned alder copses and firs."""
from kit import *
from instances import Scatter
woods=collection('04    ·    林带   /   Forest succession')
def leaves(name,dark,light):
    g=Surface(name,light,.87)
    base=g.noise(g.p,.37,4,.65)
    fine=g.noise(g.p,2.1,3,.6)
    rand=g.node('ObjectInfo').outputs['Random']
    f=g.rng(g.add(g.add(g.mul(.43,rand),base),g.mul(fine,.51)),.74,1.26)
    col=g.mix(f,dark,light)
    if on('DAPPLE'):
        bs=g.node('BsdfTranslucent',inputs={0:g.scale(col,(1.76,1.35,.96))})
        sh=g.node('MixShader',inputs={0:.135,1:g.bs.outputs[0],2:bs.outputs[0]})
        return g.finish(g.scale(col,1.12),g.bump(fine,.14,.67),sh.outputs[0],Specular_IOR_Level=.18)
    return g.finish(col,g.bump(fine,.14,.67),Specular_IOR_Level=.18)
bark=vein('Pine bark',(.019,.011,.005),(.162,.099,.042),.45,stretch=(1,1,.26))
pine=leaves('Hemlock   /   山铁杉',(.006,.021,.014),(.052,.126,.055))
fir=leaves('Silver fir   /   冷杉',(.009,.025,.024),(.072,.144,.082))
yew=leaves('Yew   /   红豆杉',(.012,.036,.009),(.112,.177,.042))
alder=leaves('Alder   /   桤木',(.024,.077,.012),(.196,.285,.044))
birch=leaves('Birch   /   桦木',(.052,.083,.01),(.325,.399,.056))
gold=leaves('Orchre   /   槭树',(.072,.018,.003),(.582,.151,.009))
Z=V((0,0,1))
def sprays(B,r,p,end,d,w,width,m):
    """Whorled shoots. Each spray has an upswept tip and drooping lateral fans."""
    U=r.uniform
    thickness=min(.014,.093*width+.002)
    B.stick(p,end,.0029,.0006,0,5)
    bough=end-p
    for j in range(13):
        t=j/13
        axial=p+bough*t-Z*(sin(t*pi)*width*.165)
        side=(-1 if j%2 else 1)
        axis=(d*U(.33,1.3)+w*side*U(.71,1.24)+Z*U(-.96,.14)).normalized()
        L=width*U(.28,.65)*(1-t*.58)
        if j==12:
            axis=d+Z*U(.16,.59)
            L=width*.32
        x=Z.cross(axis).normalized()
        v=axis*L
        end0=axial+v+Z*L*.17
        thick=thickness*U(.65,1.22)
        # A dense inner fan, edged with tapered bunches of needles.
        B.poly((axial,axial+v*.39+x*thick*1.28,axial+v*.81+x*thick,end0,
                axial+v*.8-x*thick,axial+v*.37-x*thick*1.29),m)
        for i in range(12):
            s=(-1 if i%2 else 1)
            u=(i+1)/14
            tip=axial+v*u+Z*L*.17*u*u
            length=thick*U(1.13,2.52)*(1-.39*u)
            leaf=(x*s+axis*U(.21,1.6)+Z*U(-1.27,.83)).normalized()*length
            b=axis*min(L*.12,thick*.68)
            B.poly((tip-b,tip+b,tip+leaf+b*.54,tip+leaf*1.24,tip+leaf-b*.58),m)
            if i%3==0:
                up=Z*thick*U(.55,1.39)
                B.poly((tip+leaf*.54-b,tip+leaf*.21+b,tip+leaf*.85+b*.16+up,tip+leaf+up*.37),m)
def leafy(B,r,p,syl,m):
    """Light-catching leaflets on small twigs around each solid inner crown."""
    U=r.uniform
    phase=U(-pi,pi)
    for j in range(58):
        z=1-2*(j+.5)/58;w=sqrt(1-z*z);a=phase+2.4*j
        direction=V((w*cos(a),w*sin(a),z))
        offset=direction*syl
        size=syl[0]*U(.105,.175)
        tip=p+offset*U(.89,1.24)+Z*size
        turn=V((U(-1,1),U(-1,1),U(0,.41)))*size
        base=p+offset*.49
        B.stick(base,tip,.0023,.00046,0,3)
        if j%2==1:B.stick(tip,tip+turn*1.2,.0014,.00046,0,3)
        for i in range(13):
            theta=a+i*2.39
            axis=V((cos(theta),sin(theta),U(-.77,.62)))
            x=V((-axis.y,axis.x,U(-.8,.8)))
            c=base.lerp(tip,U(.64,1.16))+turn*U(-1.04,1.42)
            scale=size*U(.63,1.29)
            x*=scale*U(.45,.97)
            axis*=scale
            f=c+axis*.82+Z*U(-.75,.8)*scale
            end=f+axis*.97-Z*(scale*U(.12,.59))
            root=c-axis*.63
            B.poly((root,c+x*.82,f+x*.69,end),m)
            B.poly((root,c-x*.91,f-x*.75-Z*scale*.361,end),m)
def conifer(B,r,kind=1,thin=.17,fine=False):
    U=r.uniform
    trunk=U(.008,.015)
    B.lathe((0,0,0),[(-.21,trunk*1.72),(.14,trunk),(.56,trunk*.59),(.98,trunk*.12)],0,7)
    a=U(0,.35);level=U(.086,.38)
    start=U(0,tau)
    rings=r.randint(52,80)
    for i in range(rings):
        h=i/rings
        ang=start+2.4*i+U(-.4,.4)
        width=(1-h)**.64*U(.54,1.28)*thin*min(1,h*5+.41)
        z=lerp(level,.997,h)+U(-.021,.021)
        d=V((cos(ang),sin(ang),0));w=V((-d.y,d.x,0));up=V((0,0,1))
        p=V((0,0,z));end=p+d*width+up*width*U(-.47,.16)
        m=r.choice((kind,kind,kind,1,2))
        if fine:sprays(B,fine,p,end,d,w,width,m)
        if i<36 and not fine:B.stick(p,end,.0031,.00038,0,4)
        for j in range(4 if i<54 else 2):
            t=U(.18,.72) if j else .47
            pos=p.lerp(end,t)+up*U(-.011,.019)
            axis=(d+w*(U(-1.3,1.3) if j else 0)).normalized()
            cross=V((-axis.y,axis.x,0))
            size=width*(U(.16,.43) if j else .64)
            pts=[]
            center=pos+up*size*.48
            for k,(x,y) in enumerate(unit(7)):
                pts.append(pos+axis*(x*size)+cross*y*size*.48+up*(U(-.41,.03)-.25*x)*size)
                if k%2==0:
                    pts.append(pts[-1]+axis*(size*.26)+up*size*.24)
            if fine:continue
            a=len(B.v);B.v.extend(pts);B.v.append(center)
            for k in range(len(pts)):B.face([a+k,a+(k+1)%len(pts),a+len(pts)],m)
    if fine:
        B.stick((0,0,.91),(0,0,1.037),.005,.00091,0,5)
        for i,(u,v) in enumerate(unit(18)):
            f=i/18
            z=.904+.122*f
            width=.033*(1-f)+.004
            d=V((cos(i*2.4),sin(i*2.4),0))
            sprays(B,fine,V((0,0,z)),V((0,0,z+.021))+d*width,d,Z.cross(d),width,kind)
    else:
        B.lathe((0,0,.922),[(-.1,.022),(.006,.024),(.092,.001)],kind,6)

def oak(B,r,kind=3,shape=1,fine=False):
    U=r.uniform
    def branch(a,b,base,end):
        d=(b-a).normalized()
        m=a.lerp(b,.55)+V((U(-1,1),U(-1,1),U(-.38,.38)))*(base*1.43)
        B.tube([a,m,b],[base,base*.71,end],0,6)
    mid=V((U(-.053,.053),U(-.045,.045),.32))
    branch(V((0,0,-.17)),mid,U(.027,.051),.021)
    for j in range(9):
        x,y=unit(9)[(j*5)%9]
        tip=mid+V((x*U(.124,.37)*shape,y*U(.174,.36)*shape,U(.12,.43))) if j else mid+V((0,0,.47))
        branch(mid+V((0,0,U(-.086,.096))),tip,.017,.004)
        for h in range(3):
            off=V((U(-.13,.14),U(-.14,.11),U(.015,.14)))
            p=tip+off
            branch(tip,p,.005,.0015)
            rad=U(.094,.187)
            syl=V((rad,rad*U(.7,1.27),rad*U(.59,1.06)))
            m=kind if r.random()<.78 else (kind if kind==5 else r.choice([2,3,4]))
            rings=[]
            for k in (-1.43,-.65,.016,.79,1.5):
                row=[]
                for u,v in unit(7):
                    sk=U(.77,1.25)
                    row.append(p+V((u*cos(k)*syl.x*sk,v*cos(k)*syl.y*sk,sin(k)*syl.z*sk)))
                rings.append(row)
            if fine:
                leafy(B,fine,p,syl,m)
                B.loft([[p.lerp(h,.605) for h in row] for row in rings],m)
            else:B.loft(rings,m)
            for k in range(33):
                d=norm((U(-1,1),U(-1,1),U(-1,1)))
                o=p+d*syl*U(.77,1.24)
                a=d.orthogonal().normalized()*U(.015,.052)
                e=a.cross(d)*U(.8,2)
                if not fine:B.poly((o-a-e,o+a-e,o+a+e+d*.019,o-a+e),m)
HI=on('BRANCHES')
class TreeLine(Scatter):
    def place(self,p,size,r,index):
        if HI and p[1]>40:
            span=max(size) if isinstance(size,(tuple,list)) else size
            dm=V(p).length
            dv=(V(p)-V((-490,504,231))).length
            if span>min(dm*.0072,dv*.0048) and min(dm,dv)<1620:
                index+=17
        super().place(p,size,r,index)
def specimens():
    sp=TreeLine('樟与松   /   The tree line')
    for j in range(34 if HI else 17):
        i=j%17
        if i==0:r=random.Random(497)
        fine=random.Random(364+i) if j>=17 else False
        b=Batch(bark,pine,fir,yew,alder,birch,gold)
        if i<8:conifer(b,r,(1,1,1,2,2,3,2,1)[i],r.uniform(.13,.236),fine)
        else:oak(b,r,[2,3,3,3,3,3,4,4,5][i-8],r.uniform(.76,1.15),fine)
        b.finish('TR  %02d'%j+('    /   Detailed' if fine else ''),sp.c)
    return sp
forests=specimens()
def ledge(p,size,r):
    a,b,h=p
    U=r.uniform
    for k in range(r.randint(2,7)):
        radius=U(1.3,min(size*.76,13.7))
        width=radius*U(1.26,2.1)
        forests.place((a+U(-.29,.29)*size,b+U(-.29,.29)*size,h-radius*.49),(width,width,radius),(0,0,U(0,tau)),r.randrange(8,16))
def scatter(x,y,z,water,idx,x0,y0):
    # Stratified area sampling. Density depends on wind exposure and slope.
    r=np.random.default_rng(idx+1894)
    dx=x[0,1]-x[0,0];dy=y[1,0]-y[0,0]
    gy,gx=np.gradient(z,dy,dx)
    slope=np.hypot(gx,gy)
    mask=(z>water+1.3)&(slope<1.46)&(np.abs(x)<.79*y)&(y<y.mean()+.34*np.ptp(y))
    iy,ix=np.where(mask)
    xx=x[iy,ix];yy=y[iy,ix]
    count=int(len(xx)*dx*dy/17)
    if not count:return
    loc=r.integers(len(xx),size=count)
    u=ix[loc];v=iy[loc]
    j=r.random(count)-.5;k=r.random(count)-.5
    a=x0[v,u]+j*dx;b=y0[v,u]+k*dy
    h=z[v,u]+j*dx*gx[v,u]+k*dy*gy[v,u]
    moisture=fb(a*.016,b*.016,4,27)
    grove=noise(a*.026,b*.026,16)
    density=np.clip(.92-slope[v,u]*.36+moisture*.66,.07,.87)
    lim=(r.random(count)<density)&(h>water+1.02)
    rr=random.Random(9900+idx)
    U=rr.uniform
    tree=forests.place
    for px,py,pz,cl,sl in zip(a[lim],b[lim],h[lim],grove[lim],slope[v,u][lim]):
        s=U(.51,1.16)
        if cl+min(0,.32-pz*.0013)+U(-.39,.39)<-.13:
            e=rr.randrange(8)
            height=s*U(11,25)
        else:
            e=rr.randrange(8,16) if rr.random()>.021 else 16
            height=s*U(5,14)
            if sl>.88 or rr.random()<.25:height*=U(.21,.56)
        width=height*U(.76,1.23)
        tree((px,py,pz-.26),(width,width,height),(U(-.08,.08),U(-.102,.045),U(0,tau)),e)
    if idx%5==4:forests.flush('Forest  %02d'%idx,woods)
