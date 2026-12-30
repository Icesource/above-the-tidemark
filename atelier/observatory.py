"""High tide. Open measuring galleries, meridian gates and an armillary sight."""
from kit import *
from meridian import X,Y,Z,P,pt,radial,muld,mats,facade,rosette
def cast(b,name):
    # The outer deck settled along the same faults as the pendants.
    b.v=[(x,y,z+.085*(y-Y)-.051*(x-X)) for x,y,z in b.v]
    b.finish(name,facade)
def walk():
    b=Batch(*mats)
    # Bronze and tufa steps cut into a gently pitched circular roof.
    for z,rr,m in [(1189,626,1),(1193,595,0),(1197,571,3),(1203,530,0),(1207,482,1),(1211,443,3),(1218,409,0),(1232,377,1),(1238,347,0),(1246,306,3)]:
        b.lathe(P,[(z-34,rr-8),(z-5,rr),(z-4,rr+1.9),(z-1,rr+1.76),(z,rr-2),(z,rr-53),(z-32,rr-63)],[m,2,3,2,m,1],192,cap=False)
    for r,h in [(585,1193),(562,1197),(506,1203),(499,1203),(467,1207),(416,1211),(388,1218),(316,1238)]:
        b.lathe(P,[(h-2,r+2),(h+1,r+.91),(h+1.2,r-1.6),(h-1,r-2)],2,192,cap=False)
    for k in range(128):
        a=k*tau/128
        b.stick(pt(a,577,1193),pt(a,619,1189),1.25,2.1,2 if k%4==0 else 0,7)
        b.stick(pt(a,449,1207),pt(a,530,1203),1.4,1.66,2 if k%16 else 1,7)
        b.lathe(pt(a,611,1188),[(0,3.8),(2,3),(4,1.9),(12 if k%4 else 22,.02)],[1,3,2],6)
    cast(b,'01    /    Graduated deck')
    # Measuring arcade. Twin palm columns; half-bays can be crossed on foot.
    w=tau/64
    for i in range(64):
        if i%4==0:continue
        a=i*w
        for sign in (-1,1):
            R=529+sign*10
            b.lathe(pt(a,R,1202),[(-8,7),(4,7),(7,5),(11,4),(43,3.7),(47,5.6),(50,6.1),(52,5),(53,8),(60,4),(78,.1)],[1,2,3,3,0,2,2,1,0,2],8)
            for s in (-1,1):
                def arc(t,z):
                    return pt(a+s*w*(.041+.459*(1-cos(t*pi/2))),R,1233+21*sin(t*pi/2)+3*t*t+z)
                for offset,m in [(0,3),(5,2)]:
                    b.tube([arc(t,offset) for t in np.linspace(0,1,12)],[3.1-1.5*t for t in np.linspace(0,1,12)],m,6)
            b.stick(pt(a,R,1245),pt(a,R-sign*12,1267),4,2,1,7)
        b.box(pt(a,529,1261),(27,56,4.7),1,a)
        b.box(pt(a,529,1264),(29,56,2.2),3,a)
        b.box(pt(a,529,1266),(24,49,1.8),2,a)
    cast(b,'02    /    Open cloister')
    for i in range(16):
        a=tau*i/16
        for k in range(32):
            d=580-k*8
            z=1195+1.52*k
            b.box(pt(a,d,z-4),(10,32,8.5),6 if k%3 else 3,a)
            b.stick(pt(a-.023,d,z+.8),pt(a+.023,d,z+.8),.44,.44,2,5)
        for side in (-1,1):
            for d,z in [(579,1195),(409,1227),(337,1242)]:
                q=pt(a+side*18/d,d,z)
                b.lathe(q,[(-6,4),(4,4),(7,3),(12,4),(14,3),(25,.1)],[1,0,2,3,2],6)
            b.tube([pt(a+side*17/d,d,z+.5) for d,z in [(580,1194),(430,1223),(321,1245)]],3,1,7)
        # Roofed door to the gallery. The four cardinal vanes are taller.
        q=pt(a,529,1201)
        h=102 if i%4==0 else 68 if i%2==0 else 46
        b.lathe(q,[(42,14),(51,25),(54,26),(57,21),(62,23),(66,21),(72,16),(81,12),(90,8),(94,10),(101,6),(78+h,.15)],[1,2,0,2,3,0,0,3,2,0,2],8)
        for u,v in unit(4,pi/4+a):
            f=q+V((u*20,v*20,0))
            b.lathe(f,[(-14,7),(5,7),(14,4),(41,4),(48,7),(57,6),(61,4),(81,.01)],[1,0,3,3,0,2,2],7)
            b.stick(f+Z*53,q+Z*(74+h*.3),4,1,3,7)
        for s in (-1,1):
            for m in (-1,1):
                b.stick(pt(a,529+s*14,1233),pt(a+m*.054,529+s*11,1254),3.7,1.57,3,7)
    cast(b,'03    /    Sixteen gates')
def buttresses():
    b=Batch(*mats)
    for i in range(16):
        a=tau*i/16
        major=not i%2
        q=pt(a,359 if major else 374,1224)
        sz=1 if major else .63
        def tower(q,sz):
            profile=[(-63,28),(22,32),(25,34),(31,31),(49,24),(103,19),(112,24),(117,26),(123,25),(128,17),(168,13),(174,21),(178,23),(184,19),(187,19),(212,9),(242,6),(251,8),(257,5),(326,.13)]
            b.lathe(q,[(z*sz,r*sz) for z,r in profile],[0,2,3,0,1,3,2,3,0,1,0,2,3,2,0,0,2,0,2],12)
            for k,(u,v) in enumerate(unit(8)):
                seat=q+V((u*23,v*23,0))*sz
                b.lathe(seat,[(z*sz,r*sz) for z,r in [(-26,8),(26,8),(53,5),(113,4),(127,6),(158,2.5),(188,.12)]],[0,3,3,2,0,2],6)
                f=q+V((u*15,v*15,131))*sz
                b.stick(f,f+Z*43*sz,3.2*sz,3.4*sz,3,6)
                b.stick(q+V((u*19,v*19,183))*sz,q+V((u*6,v*6,232))*sz,1.88*sz,.53*sz,2,6)
        tower(q,sz)
        for side in (-1,1):
            a0=a+side*.048
            foot=pt(a0,347,1240)
            for dh in (0,57):
                arc=[pt(a0,r,h+dh) for r,h in [(357,1280),(348,1324),(318,1364),(271,1395),(203,1418)]]
                b.tube(arc,[9.6,10.8,11,11,13],3 if dh==0 else 0,8)
                b.tube([f+Z*10 for f in arc],3,2,6)
                if dh:continue
                for l in range(1,len(arc)):
                    for t in (.16,.65):
                        point=arc[l-1].lerp(arc[l],t)
                        b.stick(point,point+Z*57,3.4,3.7,3,6)
            if major:
                b.tube([pt(a0,r,h) for r,h in [(343,1394),(325,1447),(272,1503),(182,1541)]],[8,7,9,13],0,8)
        if major:
            for d in (-1,1):
                tower(pt(a+d*.081,307,1228),.58)
    b.finish('04    /    Lantern towers',facade)

def sight():
    # The last habitable levels. The flanks of the zenith narrow to a gold needle.
    b=Batch(*mats)
    for z,r,n in [(1544,189,48),(1679,184,48),(1764,173,48),(1874,159,36),(1972,166,48),(2005,164,48),(2183,123,36),(2214,124,36),(2381,81,24)]:
        b.lathe(P,[(z-27,r*.79),(z-9,r),(z-7,r+1.4),(z,r+1.4),(z+3,r-3),(z+9,r-6),(z+11,r-16),(z+5,r*.86)],[1,2,0,3,2,0,1],n*2,cap=False)
        for i in range(n):
            a=i*tau/n
            b.lathe(pt(a,r,z),[(-24,1),(-6,4),(1,5),(6,3),(11,4),(18,.2)],[0,2,0,2,2],5)
    for i in range(24):
        a=tau*i/24
        wide=i%3==0
        muld(b,a,[(1578,173,6,6),(1610,178,9,7),(1652,177,6,9),(1760,165,10,9),(1836,158,11,12),(1911,146,7,11),(1979,139,8,14),(2017,144,9,12),(2097,132,7,8),(2165,115,3,5),(2210,110,7,11),(2269,85,6,7),(2378,70,.1,.1)],1,[3,2,0,3,3,0,1,0,3,0,2,3])
        b.tube([pt(a,d,h) for d,h in [(171,1802),(166,1859),(154,1940),(159,2014),(138,2108),(116,2196),(92,2303)]],3.7 if wide else 1.65,2,6)
        for s in (-1,1):
            b.tube([pt(a+s*t*.13,151-6*t,1870+92*sin(t*pi*.5)) for t in np.linspace(0,1,13)],3,3,6)
            b.tube([pt(a+s*.078*t,154-29*t,2028+113*t**.68) for t in np.linspace(0,1,11)],3,0,6)
        if wide:
            p=pt(a,179,1640)
            b.lathe(p,[(-202,4),(-67,15),(-37,18),(-27,22),(11,18),(43,17),(77,13),(126,10),(223,1)],[0,2,3,0,3,0,2,3],8)
            b.lathe(pt(a,151,1986),[(-133,3),(-53,16),(-12,19),(11,16),(38,16),(55,19),(59,23),(69,21),(78,11),(101,8),(151,5),(157,7),(250,.3)],[0,3,1,0,3,2,3,0,3,0,2,2],10)
            rosette(b,pt(a,177,2047),a,11,2,5)
    b.finish('05    /    Last watch',facade)
    for h,rad in [(2276,89),(2428,67),(2459,72),(2506,51),(2579,38),(2650,35),(2665,34),(2771,23)]:
        b.lathe(P,[(h-28,rad*.48),(h-7,rad),(h-2,rad+3),(h+5,rad+3),(h+9,rad),(h+21,rad*.55)],[1,3,2,3,0],24)
    for i in range(16):
        a=tau*i/16
        b.tube([pt(a,r,h) for r,h in [(111,2186),(86,2249),(67,2322),(56,2429),(50,2482),(38,2530),(27,2649),(15,2772),(4,2910)]],[11,8,6,5,7,4,4,3,1],2 if i%2 else 3,7)
        if i%2==0:
            b.lathe(pt(a,44,2435),[(-37,2),(-7,12),(29,11),(73,8),(86,11),(91,10),(113,7),(199,.7)],[0,3,1,2,3,0,2],8)
    b.lathe(P,[(2626,17),(2687,22),(2725,17),(2775,19),(2785,17),(2805,9),(2860,8),(2994,.1)],[3,0,1,2,0,3,2],12)
    b.finish('06    /    Spindle',facade)
    centre=pt(0,0,2380)
    # Three nested sighting circles, fastened to a shared hub.
    def ring(R,rx,ry,r0,material,count):
        orient=rot((rx,ry,.34))
        def pos(a,r):return centre+orient@V((r*cos(a),r*sin(a),0))
        b.tube([pos(a,R) for a in np.linspace(0,tau,181)],r0,material,8)
        b.tube([pos(a,R-12) for a in np.linspace(0,tau,181)],r0*.43,2,6)
        for i in range(count):
            a=i*tau/count
            major=i%(count//4)==0
            b.stick(pos(a,R-15),pos(a,R+(14 if i%4==0 else 5)),2.3 if i%4==0 else 1.3,1.3,2,6)
            if major:
                b.stick(pos(a,38),pos(a,R-13),3,5.1,2,6)
                b.ell(pos(a,R),(9,9,9),3)
                b.stick(pos(a,R),pos(a,R+41),6.2,.19,2,6)
    ring(207,.08,-.24,5.4,0,96)
    ring(174,1.07,.42,4.2,2,64)
    ring(137,-.91,.73,3.1,0,64)
    b.finish('07    /    Armillary sight',facade)
def build():
    walk();buttresses();sight()
    log('High gallery')
