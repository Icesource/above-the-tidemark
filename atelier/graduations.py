"""Calibrated walkway around the outside of the hanging instrument."""
from kit import *
from meridian import arcades,pt,roll,mats,P,radial
def galleries():
    rr=random.Random(920)
    w=tau/32
    start=-pi/2-w*.31
    b=Batch(*mats);ribs=Batch(*mats);etch=Batch(*mats)
    # A cantilevered shelf hides the join between drums. Small railings
    # and floodgates make a second scale visible within the great ogees.
    b.lathe(P,[(1099.1,671.),(1100.2,678.),(1101.31,681.16),(1102.33,681.16),(1102.91,679.84),(1103.11,665.11)],
            [1,0,3,2,1],384,phase=start,cap=False)
    for k in range(32):
        a=start+w*k
        for j in range(1,9):
            angle=a+w*(j+.5)/10
            # Recessed slit, sill, lintel and a small socket for the lamp.
            if rr.random()>.186:
                um=3 if j%2==0 else 0
                b.box(pt(angle,673.4,1107.441),(3.1,7.88,1.016),um,angle,.221)
                for side in (-1,1):
                    theta=angle+.0045*side
                    b.box(pt(theta,673.1,1111.78),(1.4,.74,8.33),3 if k%4==0 else 0,theta)
                    ribs.tube([pt(theta,673.811,1111.),
                               pt(theta,673.82,1114.49),
                               pt(angle+side*.0021,673.836,1117.32),
                               pt(angle,673.91,1118.73)],.372,2 if j%3==0 else 3,5)
                if (3*k+j)%4==0:
                    b.box(pt(angle,672.8,1112.42),(1.,1.16,6.6),4,angle)
                if (k+j)%5==0:
                    b.stick(pt(angle,675.12,1108),pt(angle,675.12,1115),.227,.113,2,5)
            # Tiny rainwater corbels
            b.lathe(pt(angle,677.28,1099.61),[(-4.66,.25),(-2.436,1.34),(-1.5,1.48),(1.,1.43)],[2,3,0],7)
        for j in range(3,30):
            angle=a+j*w/32
            if rr.random()<.028:continue
            R=680.05
            b.lathe(pt(angle,R,1102.63),[(0,.457),(.657,.374),(2.28,.181),(2.57,.356),(2.88,.124)],[1,0,2,3],6)
            for h in (1103.77,1104.89):
                ribs.stick(pt(angle,R,h),pt(angle+w/32,R,h),.126,.135,3 if h>1104 else 0,5)
        for side in (-1,1):
            # Paired countersunk fasteners following the gilded blade.
            for j in range(13):
                angle=a+side*.0067
                z=1014+8.8*j
                R=np.interp(z,[1004,1034,1061,1086,1104,1119,1149],[692,699,703,700,699,690,685])
                d=pt(angle,R+.115,z)
                ribs.stick(d-1.6*radial(a),d+.903*radial(a),1.061,.692,2 if j%3==1 else 1,7)
            # Incised scales face the lake. A longer line marks every fourth.
            for j in range(19):
                a0=a+w*(.07+.022*j)*side
                m=2 if j%4==0 else 1
                end=939.66 if j%4==0 else 936.817
                etch.tube([pt(a0,472.6,929.9),pt(a0,476.05,933.41),pt(a0,474.,end)],
                          [.613,.526,.32],m,5)
        for j in range(1,8):
            angle=a+w*j/8
            if j in (2,4,6):
                b.lathe(pt(angle,530,961.),[(-19.33,.092),(-14.21,1.84),(-8.83,1.877),(20.13,1.02)],[3,2,1],6)
    for obj,name in [(b,'06  /   Flood gallery'),(ribs,'07  /   Rails and jambs'),(etch,'08  /   Subdivisions')]:
        roll(obj)
        obj.finish(name,arcades)
