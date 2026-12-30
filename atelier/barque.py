"""The Sounder. A carvel-planked two-masted lake boat. The hull, spars,
rigging, sewn sails, and deck load all share a single waterline pivot.
"""
from kit import *
Z=V((0,0,1))
X=V((1,0,0))
Y=V((0,1,0))
ORIGIN=V((145,1228,-86))
COURSE=float(env.get('COURSE','.251'))

def timber(name,dark,high,rough=.52):
    g=Surface(name,high,rough)
    p=g.node('TexCoord').outputs['Object']
    grain=g.noise(g.scale(p,(.61,8.7,9.1)),1.54,6,.63,1.36)
    worn=g.noise(p,2.1,5,.741)
    mix=g.add(g.mul(grain,.816),g.mul(worn,.448))
    col=g.mix(g.rng(mix,.435,.774),dark,high)
    pits=g.noise(p,77,3,.6)
    return g.finish(col,g.bump(g.add(grain,g.mul(pits,.24)),.0064,.67),Specular_IOR_Level=.34)

def cloth(name,lo,hi,emblem=False):
    """Warp, weft and the tide symbol all follow the billowing panels."""
    g=Surface(name,hi,.72)
    x=g.attr('Bolt width')
    y=g.attr('Luff')
    v=g.combine(x,y,0.)
    wear=g.noise(v,.711,6,.682,.383)
    fibre=g.noise(g.scale(v,(.23,1,.9)),44,3,.63)
    h=g.add(g.mul(wear,.68),g.mul(fibre,.36))
    pigment=g.mix(g.rng(h,.35,.76),lo,hi)
    def line(x,d,thick):
        return g.rng(g.math('ABSOLUTE',g.sub(x,d)),thick+.013,thick-.009)
    def strip(t,scale):
        return g.rng(g.math('FRACT',g.mul(t,scale)),.033,.002)
    seam=g.math('MAXIMUM',strip(x,1.256),strip(y,.468))
    if emblem:
        # Pale scarlet lake-pilot's insignia. Rotate the double needle just
        # off the vertical. A broken outside ring records the old water level.
        a=g.add(x,g.mul(g.sub(wear,.54),.086))
        b=g.add(y,g.mul(g.sub(fibre,.51),.056))
        dist=g.math('SQRT',g.add(g.mul(a,a),g.mul(b,b)))
        ang=g.math('ARCTAN2',b,a)
        ring=g.math('MAXIMUM',line(dist,1.494,.164),line(dist,1.931,.039))
        teeth=g.mul(line(dist,1.785,.106),g.rng(g.math('COSINE',g.mul(ang,32)),.114,.378))
        needle=g.add(g.math('ABSOLUTE',g.add(a,g.mul(.115,b))),g.mul(.109,g.math('ABSOLUTE',b)))
        needle=g.rng(needle,.404,.365)
        q=g.math('MAXIMUM',g.math('MAXIMUM',ring,teeth),needle)
        q=g.math('MAXIMUM',q,line(dist,.478,.104))
        q=g.mul(q,g.rng(wear,.207,.396,.316,.981))
        q=g.math('MAXIMUM',q,line(y,-5.796,.073))
        dye=g.mix(g.rng(h,.356,.687),(.084,.0019,.0007),(.448,.048,.004))
        pigment=g.mix(q,pigment,dye)
    color=g.scale(pigment,g.sub(1,g.mul(seam,.316)))
    nm=g.bump(g.add(g.mul(fibre,.46),seam),.004,.49)
    transmitted=g.node('BsdfTranslucent',inputs={0:g.scale(color,(1.28,.884,.586)),1:nm})
    shader=g.node('MixShader',inputs={0:.304,1:g.bs.outputs[0],2:transmitted.outputs[0]})
    return g.finish(color,nm,shader.outputs[0],Sheen_Weight=.128,Specular_IOR_Level=.19)

def palette():
    pitch=timber('Keel · pitch pine',(.003,.004,.004),(.033,.016,.006),.53)
    hull=timber('Bilge · midnight glaze',(.002,.011,.014),(.029,.086,.084),.39)
    teak=timber('Varnished elm',(.021,.004,.001),(.259,.076,.011),.36)
    gold=vein('Polished copper · rub rail',(.278,.069,.004),(.93,.506,.122),17,.34,.64,.0012)
    hemp=vein('Tarred hemp',(.014,.007,.002),(.128,.061,.024),57,.791,0,.0013)
    line=vein('Running rigging',(.081,.036,.009),(.419,.27,.12),32,.78,0,.0013)
    red=timber('Painted strake',(.071,.004,.001),(.355,.021,.002))
    bronze=vein('Cast bronze · fitting',(.017,.056,.051),(.063,.243,.195),15,.41,.38,.0034)
    flax=cloth('Pilot linen · sundial',(.47,.322,.172),(.985,.837,.58),True)
    russet=cloth('Madder · lateen sail',(.214,.007,.001),(.744,.088,.012))
    cream=cloth('Staysail · unbleached canvas',(.377,.194,.08),(.889,.689,.357))
    glass=simple('Waxed paper lantern',(1,.425,.104),.63,0,8.3)
    enamel=simple('Hub stone',(.003,.346,.249),.27,.45,.44)
    return (pitch,hull,teak,gold,hemp,line,red,bronze,flax,russet,cream,glass,enamel)

def setpiece(name,b,group,rig,smooth=False,edge=0):
    piece=b.finish(name,group,smooth,edge=edge)
    piece.parent=rig
    return piece

def breadth(t):
    return .047+.622*(1-t)*.5+2.35*max(0.,1-t*t)**.812
def rail(t):
    return 2.094+.122*t+.094*t*t+.996*abs(t)**3+.744*max(t,0)**5
def plan(t,u=0.,dh=0.):
    return V((t*10.06,u*breadth(t),rail(t)+dh))
def shell(t,s,side):
    # Fair section lines. A convex sheer with a raked cutwater.
    beam=breadth(t)
    h=rail(t)
    x=t*(9.44+.62*s)-.63*(1-s)**3
    r=(.092+.938*sin(s**.724*pi*.581))*(1-.055*s**8)
    return V((x,side*beam*r,h*s-1.42*(1-s)))

def hull(c,rig,mats):
    b=Batch(*mats);g=Batch(*mats)
    line=np.linspace(-1,1,99)
    for side in (-1,1):
        for j in range(20):
            lo=j*.05;hi=(j+1)*.05
            mat=0 if j<9 else (1 if j<15 else (6 if j<18 else 2))
            rows=[]
            for t in line:
                rib=[]
                for f,lip in ((lo,.001),(lo+.006,.021),(hi-.003,.016),(hi,.001)):
                    rib.append(shell(t,f,side)+Y*lip*side)
                rows.append(rib)
            b.loft(rows,mat,False,False)
        for t in (-1,1):
            b.loft([[shell(t,s,side),shell(t,s,side)+V((-.14*t,-side*.032,0))] for s in np.linspace(0,1,30)],2,False,False)
        for h,w,m in ((.5,.053,2),(.72,.086,0),(.738,.024,3),(.841,.043,2),(.945,.071,3),(.992,.101,2)):
            g.tube([shell(t,h,side)+Y*side*.021 for t in line],w,m,8)
        # Repeated ribs and bronze fastenings, fading to pitch at the water.
        for j,t in enumerate(np.linspace(-.97,.959,43)):
            a=shell(t,.703,side)+side*Y*.044
            d=plan(t,side,.049)
            g.tube([a,shell(t,.88,side)+Y*side*.036,d],[.041,.032,.066],0,6)
            for s in (.775,.892):
                g.ell(shell(t,s,side)+side*Y*.058,(.034,.026,.034),3,6,3)
            if j%2==0:
                t1=plan(t,.974*side,.694)
                b.stick(d,t1,.065,.044,2,7)
                g.lathe(t1,[(0,.077),(.038,.081),(.097,.05),(.14,.013)],[0,3,2],7)
        for z,r,m in ((.24,.024,4),(.671,.051,2),(.718,.019,3)):
            g.tube([plan(t,.974*side,z) for t in np.linspace(-.993,.977,65)],r,m,7)
        for j in range(7):
            t=(j-3)*.153
            base=shell(t,.591,side)+Y*(side*.036)
            g.lathe(base,[(0,.176),(.052,.185),(.074,.131),(.077,.126)],[2,3,0],16,orient(Y*side))
            g.stick(base+Y*side*.075,base+Y*side*.083,.119,.119,11 if j in (0,1,5) else 7,12)
        # Rope fenders and closed hawses.
        for t in (-.81,-.593,.517):
            for j in range(11):
                m=4 if j%2 else 5
                q=plan(t,side,.212)-Z*j*.052-Y*side*(.04-.019*j)
                g.lathe(q,[(0,.124),(.053,.133)],m,8)
            g.stick(plan(t,side,.212),plan(t,side,.69),.022,.025,4,6)
    for t in (-1.,1.):
        b.loft([[shell(t,h,-1),shell(t,h,1)] for h in np.linspace(0,1,32)],2,False,False)
    b.loft([[shell(t,0,-1),shell(t,0,1)] for t in line],0,False,False)
    for j in range(24):
        b.loft([[plan(t,j/12-1,-.068),plan(t,(j+.99)/12-1,-.068)] for t in line],2 if j%4 else 0,False,False)
    # Bronze and mahogany wave cutter, with a high hooked head.
    for sign in (-1,1):
        pts=[shell(sign,z,1)-Y*shell(sign,z,1).y for z in np.linspace(0,1,14)]
        for t in np.linspace(.035,1,20):
            p=plan(sign)+Z*(1.48*t)+X*(sign*(2.03*t-.976*t**4))
            pts.append(p)
        g.tube(pts,np.linspace(.261,.137,len(pts)),2,10)
        g.tube([v+X*.194*sign for v in pts],.052,3,6)
        tip=pts[-1]
        g.lathe(tip,[(-.13,.19),(.03,.213),(.12,.156),(.22,.202),(.49,.042)],[3,7,3,3],10)
        for side in (-1,1):
            q=tip-.302*Z+Y*(.16*side)
            g.lathe(q,[(-.08,.315),(.051,.316),(.11,.246),(.14,.164),(.22,.023)],[2,3,7,12],16,orient(Y*side))
            for j in range(4):
                t=np.linspace(0,1,34)
                plume=[q+X*sign*((1.062+j*.378)*-f)+Y*side*.08-Z*((.639+.11*j)*sin(2.81*f)-.446*f) for f in t]
                g.tube(plume,[.054+.034*sin(4*f) for f in t],7 if j%2 else 3,6)
            for k in range(3):
                cordStart=plan(.945*sign,side,.51)
                g.tube([cordStart,cordStart.lerp(q,.51)+Z*.13*k,q],.036,3 if k==1 else 2,6)
    setpiece('01   /   龙骨与舷板   ·   Hull',b,c,rig,True)
    setpiece('02   /   青铜护舷   ·   Strakes',g,c,rig)

def rigging(c,rig,mats):
    b=Batch(*mats)
    rope=Batch(*mats)
    sail=Batch(*mats)
    loom=[]
    def cord(start,end,w=.022,m=4,sag=.091):
        start,end=V(start),V(end)
        rope.tube([start.lerp(end,t)+V((-.36,-.17,-1))*sin(pi*t)*sag for t in np.linspace(0,1,15)],w,m,5)
    def canvas(fn,pattern,nx,ny,w,h):
        for i in range(ny+1):
            f=i/ny;start=len(sail.v)
            for j in range(nx+1):
                u=j/nx
                sail.v.append(fn(u,f))
                loom.append(((u-.518)*w,(f-.577)*h))
            if i:sail.join(start-nx-1,start,nx+1,pattern,False)
    def edging(fn,m,width=.022):
        for f in (0,1):
            rope.tube([fn(t,f) for t in np.linspace(0,1,47)],width,m,6)
            rope.tube([fn(f,t) for t in np.linspace(0,1,51)],width,m,6)
    def lantern(point,size=.41):
        q=V(point)
        b.lathe(q,[(z*size,r*size) for z,r in [(-1.06,0),(-.78,.53),(-.61,.547),(-.49,.429),(.53,.417),(.61,.571),(.712,.58),(.866,.246),(1,.076)]],[3,2,3,11,3,0,3,7],8)
        for x,y in unit(8):
            b.stick(q+V((x,y,-1.2))*.41*size,q+V((x,y,1.52))*.41*size,.019,.016,7,5)
    for mx,H,W,m in [(1.496,20.44,9.818,8),(-6.679,12.41,4.611,9)]:
        def mast(z):return V((mx-.037*z,0,z))
        b.stick(mast(1.63),mast(H+.584),.241,.083,2,16)
        for z in [2.4,2.53,3.54,4.71,H-2.565,H-1.32,H-.07,H+.163]:
            radius=.25-.008*(z-2.4)
            b.lathe(mast(z),[(-.052,radius),(-.041,radius+.035),(.064,radius+.038),(.083,radius)],[0,3,0],12)
        b.lathe(mast(H+.43),[(0,.074),(.187,.141),(.392,.072),(.809,.014)],[7,3,3],10)
        def panel(u,f):
            z=4.43+(H-6.46)*f+u*(3.25*f-.419)
            amp=sin(u*pi)*(.291+.68*sin(f*pi*.839+.39))
            belly=amp*W*.154
            ridge=.076*sin(7.21*pi*f+u*.88)*sin(pi*u)
            fringe=.1*cos(28*f)*u**6+.055*sin(61*u-2.5*f)*(1-f)**5
            return mast(z)+V((-.149-W*u*(.871+.122*f)+.128*sin(4*pi*f)*u,
                              .151+belly+ridge+fringe-u*(1.68 if m==8 else -.34),
                              -.514*sin(u*pi)*(1-.67*f)+.086*fringe))
        canvas(panel,m,96,98,W,H-6.46)
        edging(panel,5)
        for f in (0,1):
            a=panel(0,f)
            d=panel(1,f)
            b.stick(a.lerp(d,-.078),d.lerp(a,-.045),.129,.076,2,12)
            for t in (.044,.066,.947,.96):
                q=a.lerp(d,t)
                b.stick(q,q+norm(d-a)*.078,.14,.132,3,10)
            cord(a.lerp(d,.87),mast(H+.256),.024,4,.098)
        for j in range(1,7):
            f=j/7
            rope.tube([panel(t,f) for t in np.linspace(0,1,39)],.019,5,5)
            if j%2:cord(panel(1,f),panel(1,f-.123),.016,4,.073)
        if m==8:
            for t in (-.104,.024,.39):
                for sign in (-1,1):
                    q=plan(t,sign,.54)
                    p=mast(H-1.216)
                    cord(q,p,.034,4,.06)
                    b.ell(q+Z*.221,(.111,.108,.174),2)
                    cord(q+sign*.16*Y,p,.015,5,.037)
            # Shrouds on the mast, clear of the insignia.
            for j in range(19):
                a=plan(.294,-1,.46).lerp(mast(H-3.1),.603*j/19)
                d=plan(.39,-1,.46).lerp(mast(H-3.1),.603*j/19)
                cord(a,d,.018,5,.048)
            for t in (.294,.39):
                cord(plan(t,-1,.46),mast(H-3.1),.032,4,.01)
            lantern(mast(5.33)-.36*Y,.316)
        else:
            for sign in (-1,1):
                cord(plan(-.935,sign,.61),mast(H),.036)
        for i in range(1,17):
            u=i/17
            start=panel(0,1).lerp(panel(1,1),u)
            cord(start,panel(u,.978),.017,5,.018)
            cord(mast(panel(0,u).z),panel(.015,u),.016,5,.022)
        for j in range(2 if m==8 else 1):
            def pennon(u,f):
                length=6.9 if m==8 else 4.12
                height=(.88 if j==0 else .293)*(1-.84*u)
                return mast(H-.17-j*.44)+V((-length*u*(1-.216*j),
                       -.19-.254*sin(8*u+.3*j)*u,.693*sin(u*4.74+j*.245)-.347*u+f*height))
            canvas(pennon,9,65,6,6,.67)
            rope.tube([pennon(t,0) for t in np.linspace(0,1,48)],.022,3,5)
    b.stick((6.433,0,2.464),(14.126,0,6.642),.16,.093,2,13)
    for k in range(8):
        t=k*.184
        b.stick((13.93-t,0,6.532-.543*t),(13.85-t,0,6.489-.543*t),.142,.143,3,9)
    def jib(u,f):
        return V((1.76-.946*f+8.81*u*(1-f),.118+1.53*sin(u*pi)*(1-f)*(.54+sin(f*pi)),
                  6.647+10.984*f+u*(1-f)*.97-.411*sin(u*pi)*(1-f)))
    canvas(jib,10,57,51,9.8,12.46)
    edging(jib,5)
    cord((.853,0,19.1),(14.116,0,6.642),.045)
    cord((.869,-.042,18.271),(11.81,0,5.51),.024)
    cord(jib(1,0),plan(.852,-1,.5),.031)
    cord(jib(0,0),plan(.213,-1,.52),.027)
    cord(jib(1,0),(13.66,0,6.36),.033)
    cord((14.126,0,6.642),(.5*shell(1,.69,-1)+.5*shell(1,.69,1)),.061)
    b.ell((14.05,0,6.603),(.134,.126,.136),3)
    cord((.738,0,20.723),(-7.117,0,12.581),.029,4,.24)
    for h in (-.81,.808):
        for s in (-1,1):
            q=plan(h,s,1.176)
            b.stick(q-Z*.622,q+Z*.479,.046,.039,0,8)
            lantern(q)
    setpiece('03   /   桅与桁   ·   Spars',b,c,rig)
    setpiece('04   /   索具   ·   Shrouds',rope,c,rig,True)
    cloth=setpiece('05   /   测潮帆   ·   Canvas',sail,c,rig,True)
    for k,name in enumerate(('Bolt width','Luff')):
        stream=cloth.data.attributes.new(name,'FLOAT','POINT')
        stream.data.foreach_set('value',np.array(loom,dtype='f')[:,k].copy())

def deck(c,rig,mats):
    b=Batch(*mats)
    sling=Batch(*mats)
    for t,y,scale in [(-.71,.15,1.3),(-.535,-.48,.91),(-.24,.12,.87),
                      (-.294,.456,.962),(.286,.467,1.1),(.38,.47,.77)]:
        p=plan(t,y,-.101)
        b.lathe(p,[(s*scale,u*scale) for s,u in [(0,.33),(.041,.37),(.188,.398),
                    (.45,.414),(.722,.406),(.916,.367),(.973,.363)]],2,14)
        for z,r in [(.041,.388),(.284,.421),(.718,.412),(.885,.386)]:
            b.lathe(p,[((z-.022)*scale,r*scale),((z+.022)*scale,r*scale)],7,14)
    # Deck boxes, bindings and spools of hemp near the mainmast.
    for j in range(5):
        x=-.471+.082*j
        h=.655 if j in (1,2) else .467
        p=plan(x,-.48,h*.5-.056)
        b.box(p,(.794,.72,h),2,0,.026)
        b.box(p+Z*(h*.49),(.803,.738,.084),0,0,.025)
        for s in (-1,1):
            b.box(p+X*s*.26,(.043,.741,h+.175),7)
            b.ell(p+Z*.087-Y*.38+X*s*.26,(.023,)*3,3,6,3)
    for j in range(3):
        p=plan(.096+.067*j,-.741,.126)
        for a in range(6):
            sling.tube([p+V((.237*cos(t),.223*sin(t),a*.049)) for t in np.linspace(0,tau,22)],.032,5,6)
    for s in (-1,1):
        for t in (-.58,.11,.448):
            q=plan(t,s,.647)
            for a in range(5):
                sling.tube([q+V(((.115+.014*a)*cos(k),s*(.113*sin(k)+.012*a),
                                -(.288+.012*a)+.359*sin(k))) for k in np.linspace(0,tau,31)],.018,5,6)
    p=plan(-.899,0,.328)
    b.stick(p-1.89*X-3.63*Z,p+2.42*X+.523*Z,.163,.084,2)
    b.box(p-1.45*X-2.793*Z,(.716,.129,2.38),0,(0,.47,0),.059)
    b.stick(p-1.218*X-2.032*Z,p-1.08*X-1.11*Z,.131,.083,2,9)
    for x in (-.62,-.51):
        b.stick(plan(x,-.84,-.141),plan(x,-.84,1.22),.056,.063,2)
    a=plan(-.632,-.836,1.24);d=plan(-.504,-.836,1.24)
    b.stick(a,d,.049,.048,2)
    for t in np.linspace(.08,.98,9):
        sling.tube([a.lerp(d,t),a.lerp(d,t)-Z*.74+Y*.11,plan(-.46,-.77,.111)],.022,4,5)
    setpiece('06   /   木桶与行装   ·   The crossing',b,c,rig,False,.006)
    setpiece('07   /   盘索   ·   Rope',sling,c,rig,True)

    # Two boatmen. One tends the helm and the other handles the main sheet.
    coat=vein('Oilskin   /   海员',(.018,.012,.007),(.161,.091,.022),12,.74,0,.003)
    face=simple('Tanned skin',(.331,.139,.054),.73)
    navy=vein('Watch jacket',(.006,.021,.036),(.026,.079,.151),8,.83,0,.004)
    b=Batch(*mats,coat,face,navy)
    for i,(t,y,angle) in enumerate([(-.812,-.36,1.047),(-.085,-.623,.36)]):
        p=plan(t,y,-.046);R=rot(angle)
        def q(x,y,z):return p+R@V((x,y,z))
        def pt(x,y,z):return q(x,y,z-.19*i)
        tunic=13 if not i else 15
        for s in (-1,1):
            foot=q(s*.13,s*.078,.069)
            knee=q(s*.123,.117+s*.068,.488)
            hip=pt(s*.082,.011,.909)
            b.ell(foot,(.073,.143,.078),0,10,5,R)
            b.tube([foot,knee,hip],[.067,.095,.123],0,10)
            for h in (.18,.47,.815):
                b.stick(foot.lerp(knee,h),foot.lerp(knee,h+.071),.089,.091,5 if h!=.815 else 2,8)
            wrist=pt(s*.268,.32,1.147+.19*s)
            b.tube([pt(s*.177,.058,1.373),pt(s*.292,.13,1.132),wrist],[.099,.074,.054],tunic,11)
            b.ell(wrist,(.058,.064,.073),14)
            if i:b.tube([plan(.115,-1,.67),wrist,pt(.126,.355,4.344)],.017,4,5)
            else:b.tube([plan(-.917,-.078,.734),wrist],.036,2,6)
        b.lathe(p,[(z-.19*i,w) for z,w in [(.699,.239),(.771,.233),(.994,.163),(1.044,.162),(1.309,.232),(1.411,.183),(1.501,.097)]],[6,tunic,0,tunic,tunic,6],12)
        b.ell(pt(0,.096,1.546),(.107,.12,.146),14,13,9,R)
        b.lathe(pt(0,.084,1.636),[(-.052,.286),(-.036,.332),(-.019,.303),(.118,.107),(.139,.033)],[0,5,13,5],20)
    setpiece('08   /   舵手与水手   ·   Crew',b,c,rig,True)

    # Fill off the lake lights the near flank and the red wool. The deck
    # lanterns cast small, separate pools of amber light.
    d=bpy.data.lights.new('Lake reflection','AREA')
    d.energy=float(env.get('FLOOD','1116'));d.color=(.644,.833,1)
    d.shape='DISK';d.size=15.4
    lamp=obj('Under the jib   /   水光',d,c,(5.1,-13.6,6.6));lamp.parent=rig
    lamp.rotation_euler=V((-.24,1,-.28)).to_track_quat('-Z','Y').to_euler()
    d=bpy.data.lights.new('Bowsprit bounce','AREA')
    d.energy=106.;d.color=(1,.549,.236)
    d.shape='DISK';d.size=2.51
    lamp=obj('At the bow   /   舷光',d,c,(7,-3.5,6.2));lamp.parent=rig
    lamp.rotation_euler=(plan(.614,-.586,1)-lamp.location).to_track_quat('-Z','Y').to_euler()
    for i,t in enumerate((-.81,.808)):
        d=bpy.data.lights.new('Lantern','POINT')
        d.energy=36.;d.color=(1,.387,.096);d.shadow_soft_size=.52
        lamp=obj('Deck lights %d'%i,d,c,plan(t,-1,1.176)-.17*Y)
        lamp.parent=rig

def board(c,rig):
    """Linked wardrobe meshes, posed at the bow after boarding."""
    import pilgrim
    outfit=collection('02    ·    旅人登船   /   The passenger',c)
    p=obj('◎   船头   /   Tidewatcher',None,outfit,plan(.614,-.586,-.049))
    p.parent=rig
    p.empty_display_type='CIRCLE'
    p.empty_display_size=.415
    p.rotation_euler=(.016,-.04,-COURSE+.189)
    for o in pilgrim.pilgrim.objects:
        if o.type!='MESH':continue
        twin=o.copy();twin.hide_render=False
        outfit.objects.link(twin)
        twin.name='Aboard  ·   '+o.name
        twin.parent=p
        twin.matrix_parent_inverse=Matrix.Identity(4)
        twin.location=(0,0,0)
    return p

def build(scene,container):
    c=collection('01    ·    归帆号   /   The Sounder',container)
    rig=obj('◎   归帆   /   The Sounder',None,c,ORIGIN)
    rig.empty_display_type='CIRCLE'
    rig.empty_display_size=9.6
    rig.rotation_euler=(.031,-.007,COURSE)
    mats=palette()
    hull(c,rig,mats)
    rigging(c,rig,mats)
    deck(c,rig,mats)
    return c,rig,mats
