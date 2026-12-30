"""The drowned meridian. A hanging tide gauge with an open, load-bearing vault."""
from kit import *
from instances import rubble
city=collection('02    ·    悬潮仪   /   The drowned meridian')
arcades=collection('I    潮冠   /   Hypostyle crown',city)
facade=collection('II   天柱   /   Upper spire',city)
relic=collection('III  断面   /   Fracture',city)
foot=collection('IV   旧水位   /   Old datum',city)
X,Y=73,3000
P=V((X,Y,0));Z=V((0,0,1))
def patina():
    g=Surface('Verdigris    /    海绿铜',(.035,.13,.115),.36,.51)
    co=g.scale(g.p,(1,1,.54))
    a=g.noise(co,.023,6,.68,.31)
    b=g.noise(co,.18,4,.6,.35)
    mask=g.add(g.mul(b,.26),a)
    col=g.ramp(mask,[(.36,(.016,.031,.038)),(.49,(.035,.059,.054)),(.57,(.061,.149,.124)),(.69,(.118,.265,.215)),(.83,(.278,.385,.299))])
    if on('TARNISH'):
        streak=g.noise(g.scale(g.p,(1,1,.126)),.336,5,.65,.062)
        mask=g.add(mask,g.mul(g.sub(streak,.5),.227))
        col=g.scale(col,g.rng(streak,.326,.687,.56,1.3))
        col=g.mix(g.rng(mask,.67,.794,0,.49),col,(.139,.347,.264))
    return g.finish(col,g.bump(mask,.84,.57),Metallic=g.rng(mask,.51,.7,.73,.19))
verdigris=patina()
night=vein('Cold bronze    /    深铜',(.009,.014,.026),(.029,.075,.078),.05,.44,.49,.59)
sun=vein('Brass    /    鎏金',(.24,.092,.022),(.882,.546,.166),.136,.275,.7,.33)
edge=vein('Rime    /    铜霜',(.084,.153,.127),(.451,.525,.38),.117,.43,.45,.27)
turq=simple('Tideglass    /    翠水晶',(.012,.43,.41),.23,.29,1.15)
hot=simple('Phosphor    /    灯火',(.97,.42,.092),.25,.25,3.8)
def ivory(name,a,b):
    g=Surface(name,b,.676,.063)
    co=g.scale(g.p,(1,1,.34))
    n=g.noise(co,.04,6,.68,.26)
    p=g.noise(g.p,.151,5,.67,.24)
    v=g.node('TexVoronoi',feature='DISTANCE_TO_EDGE',inputs={0:co,'Scale':.063}).outputs[0]
    veins=g.mul(g.rng(v,.047,.004),g.rng(n,.48,.62))
    f=g.add(n,g.mul(p,.46))
    col=g.mix(g.rng(f,.49,.904),a,b)
    col=g.scale(col,g.sub(1,g.mul(veins,.47)))
    return g.finish(col,g.bump(g.sub(f,g.mul(veins,.61)),2.84,.77))
stone=ivory('Aragonite    /    霰石',(.243,.192,.118),(.905,.793,.601))
lime=ivory('Alabaster    /    凝灰',(.354,.315,.207),(.977,.897,.719))
dark=vein('Brine    /    潮蚀',(.096,.089,.056),(.411,.369,.27),.032,.68,.14,2.1,(1,1,.43))
mats=(verdigris,night,sun,edge,turq,hot,stone,lime,dark)
def radial(a):return V((cos(a),sin(a),0))
def pt(a,r,h):return P+radial(a)*r+Z*h
def muld(b,a,profile,w=1,m=0,base=P):
    # Radial buttress from (z,r,halfwidth,depth)
    u=radial(a);v=Z.cross(u)
    corners=[(-1,-.72),(-.58,-1),(.62,-1),(1,-.39),(1,.39),(.62,1),(-.58,1),(-1,.72)]
    rows=[]
    for z,R,y,x in profile:
        rows.append([tuple(base+Z*z+u*(R+i*x)+v*(j*y*w)) for i,j in corners])
    b.loft(rows,m)
def rosette(b,p,a,r,m=2,petals=6,tilt=0):
    u=radial(a);v=Z.cross(u);h=Z*cos(tilt)-u*sin(tilt)
    for k in range(petals):
        def at(t):
            phi=tau*(k+.5-.4*cos(t))/petals
            return p+(v*cos(phi)+h*sin(phi))*(r*(.60+.39*sin(t)))
        b.tube([at(tau*i/14) for i in range(15)],r*.055,m,5)
    b.tube([p+(v*cos(t)+h*sin(t))*r for t in np.linspace(0,tau,28)],r*.08,m,6)
    b.stick(p-u*r*.13,p+u*r*.17,r*.24,r*.186,4,8)
def roll(b):
    # The outer ring has slipped out of true by six degrees
    def warp(x,y,z):
        radius=hypot(x-X,y-Y)
        raised=clamp((646-radius)/451)*182
        amt=min(raised,max(0,(1210-z)*.61))
        return x,y,z+amt+.085*(y-Y)-.051*(x-X)
    b.v=[warp(*p) for p in b.v]
def ring():
    r=random.Random(381)
    N=32;w=tau/N;start=-pi/2-w*.31
    b=Batch(*mats)
    for profile,m in [
        ([(799,184),(846,252),(898,386),(935,457),(999,557),(1039,619),(1072,645),(1137,653),(1172,615),(1199,298),(1280,199)],1),
        ([(1074,598),(1089,675),(1096,676),(1101,664),(1124,665),(1134,673),(1141,678),(1149,645)],0),
        ([(1120,664),(1124,671),(1126,671),(1132,661)],2),
        ([(1096,652),(1098,676),(1103,677),(1107,652)],3),
        ([(1140,643),(1143,681),(1148,681),(1152,666),(1154,663),(1158,642)],3),
        ([(1151,656),(1153,669),(1157,657)],2),
        ([(964,455),(979,541),(994,576),(1011,553)],0),
        ([(921,399),(934,475),(943,471),(974,487)],0),
        ([(924,439),(932,474),(935,476),(956,446)],3),
        ([(861,291),(877,366),(894,372),(903,362)],0),
        ([(874,342),(883,378),(887,379),(898,365)],2),
        ([(802,183),(813,232),(846,271),(853,270),(863,248)],0)
    ]:b.lathe(P,profile,m,N*3,phase=start,cap=False)
    roll(b);b.finish('01   /   Seven circles',arcades)
    panels=Batch(*mats);flutes=Batch(*mats);jewels=Batch(*mats)
    for k in range(N):
        a=start+k*w
        major=(k%4==0)
        h=868 if major else 908+(k%2)*16
        s=1.28 if major else 1
        # The blade hangs from a stepped pier
        muld(b,a,[(h,670,.51,.68),(h+20,671,3,7),(1004,671,8,21),(1034,666,11,33),
                  (1061,665,18,38),(1086,663,15,37),(1104,668,13,31),(1119,666,11,24),(1149,662,9,23),(1160,658,7,17),(1179 if major else 1167,655,.35,1)],s,[2,0,0,0,0,3,0,0,3,0])
        muld(b,a,[(h-2,670,.27,.54),(h+43,684,1.84,2),(1032,698,2.36,3.1),(1059,703,3.6,4),(1095,699,3.46,3.6),(1117,690,2.43,3.1),(1153,684,.46,1)],s,2)
        u=radial(a);v=Z.cross(u)
        for side in (-1,1):
            muld(b,a+side*.017,[(h+35,674,.4,1),(1026,677,4.7,12),(1075,678,5,16),(1118,668,4,12),(1138,669,.8,4)],s,3)
            # Ogee ribs spring to a pointed keystone
            def arc(t,rise=0,R=672):
                f=.108+.892*(t**1.67)
                height=988+rise+106*t+9*sin(t*tau)
                return pt(a+side*w*.5*f,R+9.2*cos(t*pi*.65),height)
            path=np.linspace(0,1,25)
            for rise,R,rad,m in [(0,672,4,3),(4,676,1.7,2),(15,666,4.1,0),(26,671,2.5,3),(31,669,1.2,2)]:
                flutes.tube([arc(t,rise,R) for t in path],[rad*(1.46-.61*t) for t in path],m,7)
            rows=[]
            for t in path:
                p=arc(t,1,667)
                q=arc(t,1,603)
                rows.append([p,q,q+Z*(1123-q.z),p+Z*(1123-p.z)])
            panels.loft(rows,1)
            if on('VAULT'):
                # The smaller return vault closes the rear silhouette.
                ribs=[];skin=[]
                for t in path:
                    u=1-cos(pi*.5*t)
                    ag=a+w*side*.5*u
                    z=931+70*sin(t*pi*.5)+24*t**3-(28 if major else 0)*(1-t)**2
                    flare=clamp(t/.52)
                    flare=flare**2*(3-2*flare)
                    c=pt(ag,665,z);d=pt(ag,664-(18+28*t)*flare,z+6*flare)
                    ribs.append(c)
                    skin.append([c,d,d+Z*(1104-d.z),c+Z*(1104-c.z)])
                panels.loft(skin,1)
                flutes.tube(ribs,[2.1+t*1.17 for t in path],0,6)
                flutes.tube([v+Z*6 for v in ribs],1.2,2,6)
            for i in range(7):
                t=.39+i*.085
                x=arc(t,13,670)
                jewels.stick(x,x+Z*9,1.22,.21,2,5)
            def shoulder(t):
                return pt(a+w*side*.5*t,656+9*sin(t*pi),1211-(56 if major else 42)*(t**.5)+3*sin(6.28*t)-(0 if major else 14))
            pts=[shoulder(t) for t in np.linspace(0,1,14)]
            flutes.tube(pts,4.1,0,7);flutes.tube([v+Z*3 for v in pts],1.65,2,6)
            for f,g in zip(pts,pts[1:]):
                panels.poly([f,g,V((g.x,g.y,1145)),V((f.x,f.y,1145))],0)
            for j in range(1,8):
                pt0=shoulder(j/8)
                jewels.stick(pt0,pt0+Z*(7+(j%3)*1.8),1.6,.19,2,5)
        # 32 exposed vault ribs and intermediate flying buttresses
        for offset,m in [(0,0),(.5,1)]:
            angle=a+w*offset
            curve=[(173,741),(222,792),(305,861),(402,923),(505,966),(597,1007),(652,1036)]
            for R,z0 in [(0,0),(0,15)]:
                pts=[pt(angle,rr,hh+z0) for rr,hh in curve]
                b.tube(pts,[18,17,14,12,10,9,6] if not offset else [9,11,9,8,6,6,4],m,8)
            flutes.tube([pt(angle,d,h-11) for d,h in curve],[4,4,4,3,3,3,2],0 if offset else 3,6)
            for j in range(2,6):
                d,h0=curve[j]
                jewels.lathe(pt(angle,d,h0-3),[(-26,.32),(-11,6),(-6,7),(0,7),(9,2)],3 if j%2 else 2,6)
        for i in range(10):
            ang=a+w*(i+.5)/10
            ht=5.1 if i%2 else 8.6
            pos=pt(ang,669,1113)
            jewels.box(pos,(6,6,ht+4),1,ang)
            jewels.box(pt(ang,672,1113),(2,2.4,ht),4 if r.random()<.16 else 0,ang)
            jewels.box(pt(ang,671,1137),(4.1,7.3,1.44),2,ang)
        if on('VAULT'):
            for i in range(14):
                ang=a+w*(i+.5)/14
                R=451 if i%7 else 445
                jewels.box(pt(ang,R,927.3),(18 if i%7==0 else 8.5,2.5,4.2),1,ang)
                jewels.box(pt(ang,466,931),(2,1.7,3.8),2,ang)
            for i in range(5):
                ang=a+w*(i+.5)/5
                jewels.lathe(pt(ang,528,964),[(-13,.1),(-3,4),(0,6),(16,5)],0,7)
        fin=1212 if major else 1188 if k%2==0 else 1175
        b.lathe(pt(a,651,0),[(1147,17),(1167,13),(fin-3,6),(fin,8),(fin+5,5),(fin+(41 if major else 19),.29)],0,7)
        jewels.lathe(pt(a,651,fin),[(-4,7),(0,9),(3,7),(9,3)],2,7)
        if major:rosette(jewels,pt(a,707,1077),a,15,2,5)
        # open pendent lancet in every tympanum
        mpt=pt(a+w*.5,677,1086)
        jewels.lathe(mpt,[(-22,.23),(-10,3),(0,5),(5,3),(20,1)],2,5)
        if on('PENDANT'):
            az=a+w*.5
            # A calibrated drop of water is embossed on the inside of each bay.
            muld(jewels,az,[(1023,666,.22,1),(1040,669,6.8,4),(1047,669,7.6,4),(1068,668,3.8,3),(1079,671,1.8,1)],1,0)
            jewels.lathe(pt(az,675,1046),[(-13,.05),(-3,2.4),(0,3.1),(12,1.5),(24,.33)],[2,4 if k%4==0 else 3,2,2],6)
            for side in (-1,1):
                trace=[pt(az+side*t,671,z) for t,z in [(0,1078),(.008,1061),(.013,1048),(.011,1041),(.002,1027)]]
                jewels.tube(trace,[.5,1.23,1.37,1.36,.49],2,5)
                for j in range(3):
                    z=1058-4.1*j
                    jewels.stick(pt(az+side*.014,671,z),pt(az+side*(.026+.004*j),671,z-4),.96,.29,3,5)
    for m,name in [(b,'02   /   Pendants'),(panels,'03   /   Spandrels'),(flutes,'04   /   Tracery'),(jewels,'05   /   Tide bells')]:
        roll(m);m.finish(name,arcades)
    log('Crown')
def spire():
    b=Batch(*mats)
    b.lathe(P,[(1078,306),(1160,296),(1220,214),(1350,165),(1670,155),(1890,130),(2080,98),(2330,43),(2630,15),(2950,.5)],0,36)
    for z,r,h in [(1210,267,20),(1280,222,39),(1610,176,11),(1790,159,27),(2000,129,20),(2200,89,29),(2400,54,10)]:
        b.lathe(P,[(z-h,r*.72),(z-4,r),(z,r+3),(z+h*.34,r),(z+2*h,r*.67)],[1,2,3,0],48)
    b.finish('Meridian   /   Zenith',facade)
    for k in range(24):
        a=k*tau/24
        muld(b,a,[(1110,286,42,37),(1212,244,27,42),(1340,202,18,34),(1520,174,11,25),(1638,172,13,23),(1744,153,16,27),(1903,140,4,23),(1990,110,1,6)],1,[1,0,0,0,0,3,2])
        for offset in (-1,1):
            p=[pt(a+.069*offset,r,h) for h,r in [(1190,271),(1301,231),(1463,191),(1583,184),(1755,172),(1860,164)]]
            b.tube(p,[7,5,4,3,2,1],3 if k%2 else 2)
        b.tube([pt(a,h,i) for h,i in [(290,1208),(244,1341),(211,1465),(196,1517),(192,1611)]],[6,4,3,4,2],2)
        muld(b,a+.129,[(1221,213,3,3),(1300,201,13,16),(1354,187,11,20),(1540,156,7,11),(1598,152,1,11)],1,1)
        b.stick(pt(a+.129,204,1340),pt(a+.129,166,1548),3,1,4,7)
        if k%3==0:
            b.lathe(pt(a,324,0),[(1099,43),(1221,32),(1274,28),(1279,32),(1283,25),(1311,20),(1317,18),(1370,8),(1419,.8)],[1,0,3,2,0,2,0,2],10)
    b.finish('Gnomon   /   Vertical ribs',facade)

def fracture():
    r=random.Random(582942);U=r.uniform
    def column(b,p,A,B,ang,z0,z1,m,tip=1,cracks=2,rough=1):
        # cleave a faceted shaft across and along the grain
        dims=[U(.06,.68) for _ in range(8)]
        a,d,f,g,h,i,j,l=dims
        per=[(-1+a,-1),(1-d,-1),(1,-1+f),(1,1-g),(1-h,1),(-1+i,1),(-1,1-j),(-1,-1+l)]
        pts=[]
        for u,v in zip(per,per[1:]+per[:1]):
            pts.append(u)
            if r.random()<.66:
                pts.append((lerp(u[0],v[0],.49)+U(-.13,.14),lerp(u[1],v[1],.54)+U(-.13,.14)))
        u=radial(ang);v=Z.cross(u)
        skew=U(-.082,.041);lean=U(-.052,.052)
        t1=U(-.48,.46);t2=U(-.41,.4)
        def row(z,f,off,n,tilt):
            result=[]
            for x,y in pts:
                grain=V(p)+u*(A*(x*f+off+U(-n,n)*rough)+skew*(z-z0))+v*(B*(y*f+U(-n,n)*rough)+lean*(z-z0))
                grain.z=z+A*(t1*x+t2*y)*tilt+U(-n,n)*A*rough
                result.append(tuple(grain))
            return result
        cuts=[z0]+sorted(U(z0+.105*(z1-z0),z1-.12*(z1-z0)) for _ in range(cracks))+[z1]
        for j,(z,t) in enumerate(zip(cuts,cuts[1:])):
            dt=t-z
            if dt<.8:continue
            f=U(.87,1.05);off=U(-.08,.08)*rough
            low=(tip==-1 and j==0);high=(tip==1 and j==len(cuts)-2)
            H=min(dt*.27,U(9,24))
            rows=[row(z,f*(U(.44,.9) if low else .85),off,.083,1 if low else .24),
                  row(z+(H if low else min(2,dt*.12)),f,off,.056,.76 if low else .21)]
            if dt>37:
                rows.append(row(z+dt*.49,f*U(.94,1.04),off,.051,.23))
            rows.extend([row(t-(H if high else min(2,dt*.1)),f,off,.04,.65 if high else .21),
                         row(t,f*(U(.27,.88) if high else .88),off,.082,1.2 if high else .24)])
            b.loft(rows,m,cap=False)
            for loop in [rows[0][::-1],rows[-1]]:
                mid=tuple(np.mean(loop,axis=0))
                for u0,v0 in zip(loop,loop[1:]+loop[:1]):b.poly((u0,v0,mid),m)
    for lower in (True,False):
        b=Batch(*mats);ribs=Batch(*mats)
        b.lathe(P,[(5,150),(375,124)] if lower else [(721,122),(1054,161)],8,18)
        for k in range(45):
            a=2.4*k;d=94*sqrt(k/45.)
            size=U(21,46)
            p=pt(a,d,0)
            if lower:h0=-110;h1=418+U(-72,38)+35*cos(a)
            else:h0=674+U(-38,49)+27*cos(a);h1=1036
            column(b,p,size,size*U(.72,1.17),U(-.55,.65),h0,h1,r.choice((6,7,6)),1 if lower else -1,2)
        N=18
        for k in range(N):
            a=k*tau/N+.041
            def heights(a):
                if lower:return -73,418+52*cos(a+.35)+31*sin(a*5.)+U(-33,33)
                return 691+24*cos(a+.13)+16*sin(a*4)+U(-18,37),1022
            az=a+U(-.047,.047)
            lo,hi=heights(az)
            sz=U(25,41)
            d=U(123,143)
            m=r.choice((6,6,6,7,7))
            column(b,pt(az,d,0),sz,U(27,39),a,lo,hi,m,1 if lower else -1,r.randint(2,5))
            for j in range(6):
                f=a+U(-.15,.15)
                height=U(-93,22)
                height=max(height,-65) if not lower else height
                column(b,pt(f,d+U(14,32),0),U(6,17),U(6,21),a,lo if lower else lo-height,hi+height if lower else hi,r.choice([6,7,m,m,8]),1 if lower else -1,r.randint(0,4))
            # The surviving carved meridians are inlaid in the broken rock
            baseLo=hi-U(73,119) if lower else lo+68
            rr=184 if lower else 176
            if lower:
                prof=[(-13,239,24,32),(77,201,18,29),(98,193,12,22),(159,rr,12,17),(172,rr,10,14),(baseLo,rr-5,6,8),(baseLo+42,rr-8,.4,.6)]
                if baseLo<182:continue
            else:
                prof=[(baseLo-34,rr-11,.33,.41),(baseLo,rr-6,5,8),(819,rr,11,14),(871,rr+8,12,21),(901,rr+16,16,19),(974,rr+37,23,27)]
            muld(ribs,a,prof,1,7 if k%3 else 6)
            for side in (-1,1):
                ribs.tube([pt(a+side*.019,d+b*.94,h) for h,d,t,b in prof],[min(2.2,b*.164) for h,d,t,b in prof],2 if k%3==0 else 8,5)
            if not lower:
                muld(ribs,a,[(808,189,.26,.4),(870,200,7,11),(916,218,10,19),(981,248,23,37)],1,0)
                ribs.tube([pt(a,189,806),pt(a,213,881),pt(a,245,933),pt(a,286,985)],[.6,3,3,5],2)
            else:
                # Graduated markers on the exposed tide staffs
                for j in range(12):
                    h=106+j*9.67
                    if h>baseLo-15:break
                    rr=209-max(0,min(h-105,67))*.185
                    ribs.box(pt(a,rr,h),(5,18 if not j%3 else 11,1.91),2 if not j%3 else 8,a)
                ribs.lathe(pt(a,204,94),[(0,8),(12,9),(24,5),(49,2),(68,.18)],[8,2,7,2],8)
                if k%3==0:
                    rosette(ribs,pt(a,200,165),a,11.4,2,6)
                    for side in (-1,1):
                        ribs.tube([pt(a+side*.07,206,93),pt(a+side*.067,196,166),pt(a+side*.041,191,208),pt(a,190,228)],[3.4,2.4,2.7,.5],2)
        b.finish('Lower    /    Sheared limestone' if lower else 'Upper    /    The keel',relic)
        ribs.finish('Copper tide gauges' if lower else 'Keel ribs',relic)
    log('Shear')
def podium():
    b=Batch(*mats);r=random.Random(7419);U=r.uniform
    for z,R,h,m in [(-125,422,56,8),(-69,396,18,6),(-51,365,31,8),(-20,324,37,6),(17,283,20,7),(37,256,39,6),(76,205,15,7)]:
        b.lathe(P,[(z,R),(z+h*.65,R-5),(z+h*.78,R),(z+h*.9,R-3),(z+h,R-15)],[m,8,7,m],48)
        b.lathe(P,[(z+h*.64,R-6),(z+h*.73,R+2),(z+h*.77,R+2),(z+h*.84,R-4)],2,48)
    b.finish('Littoral terraces',foot)
    for k in range(24):
        a=k*tau/24
        upper=U(102,187)
        muld(b,a,[(-98,396,23,69),(-55,373,21,49),(-25,332,18,38),(11,280,17,37),(77,243,18,32),(upper-36,232,13,22),(upper,216,3,7)],1,7 if k%2 else 6)
        for of in range(5):
            angle=a+(of+.44)*tau/120
            b.lathe(pt(angle,368,0),[(-61,4),(-39,4),(-35,6),(-30,9),(-26,12)],7,7)
        if k%3==1:
            seat=pt(a,326,0)
            b.lathe(seat,[(-49,40),(-21,46),(-4,34),(24,31),(28,33),(31,19),(61,19),(65,32),(74,34),(76,28),(88,24),(118,16),(143,9),(157,4),(191,.51)],[6,7,6,7,2,8,7,6,2,0,0,0,3,2],12)
            for h0,r0 in [(3,37),(24,36),(66,36),(77,33),(83,30),(142,11)]:
                b.lathe(seat,[(h0-3,r0*.86),(h0,r0),(h0+2,r0),(h0+5,r0*.82)],[8,2,7],12)
            for i,(u,v) in enumerate(unit(12)):
                a1=i*tau/12
                q=seat+V((u*27,v*27,0))
                b.lathe(q,[(-16,9),(17,7),(28,8),(32,5),(35,3.6),(59,3.6),(63,6),(71,7),(76,5),(89,3.8),(91,4),(114,.19)],[6,7,2,7,7,7,6,7,0,2,0],7)
                b.tube([seat+V((u*31,v*31,77)),seat+V((u*19,v*19,114)),seat+V((u*10,v*10,142))],[2.5,2.1,1.3],2,5)
        else:
            for j in range(2):
                aa=a-.06+j*.12
                b.lathe(pt(aa,255,0),[(23,14),(83,13),(88,10),(119,8),(124,9),(131,5),(151,.7)],[6,7,6,7,2,0],7)
    b.finish('Gates of the low city',foot)
    for k in range(2880):
        a=U(0,tau)
        d=U(218,516)
        z=63-(d-218)*.71+U(-38,9)
        s=U(3,14)
        if k<187:z+=12;s*=1.52
        rubble(b,r,pt(a,d,z-s*.72),(s,s*U(.6,1.5),s*U(1.05,2.4)),r.choice([6,6,7,8]),(U(-.39,.41),U(-.36,.3),a))
    b.finish('Spalled stone',foot)
    # A two kilometre frieze. Much of it disappears into the scree.
    for d,h,R,n in [(281,43,9,92),(382,-26,13,87),(434,-48,11,118)]:
        b.lathe(P,[(h-R*2,d-7),(h-3,d-5),(h-2,d+4),(h,d+5),(h+3,d),(h+4,d-14)],[8,7,6,7,8],n)
        for i in range(n):
            a=tau*i/n
            b.lathe(pt(a,d,0),[(h-2.84*R,6),(h-1.6*R,4),(h-7,4),(h-3,7),(h+1,8),(h+6,3),(h+10,1)],[8,6,7,7,8,7],6)
            b.tube([pt(a+(1-cos(t))*.5*tau/n,d,h-1.25*R+R*sin(t)) for t in np.linspace(0,pi,15)],2.14,6,6)
    b.finish('Tidal arcade',foot)
