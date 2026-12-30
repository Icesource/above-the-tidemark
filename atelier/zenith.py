"""Second composition looking up at the meridian, from the western cliffs."""
from kit import *
from air import billow, gas
import terns

def prepare():
    portrait=scene.copy()
    portrait.name='悬潮仪   /   The Meridian'
    portrait.render.filepath='//输出/悬潮仪_'
    portrait.render.resolution_x=int(env.get('PW','3240'))
    portrait.render.resolution_y=portrait.render.resolution_x*5//3
    portrait.compositing_node_group=scene.compositing_node_group.copy()
    portrait.compositing_node_group.name='云巅    /    Crest of cloud'
    for node in portrait.compositing_node_group.nodes:
        if node.type=='R_LAYERS':node.scene=portrait
    west=collection('11    ·    西崖   /   At the western cliffs',portrait.collection)
    west.color_tag='COLOR_06'
    c=bpy.data.cameras.new('25.9 mm    /    Zenith')
    cam=obj('悬潮仪    /    The Meridian',c,west)
    cam.location=(-490,504,231)
    target=V((73,3000,1098))
    R=(target-cam.location).to_track_quat('-Z','Y')
    cam.rotation_euler=R.to_euler()
    c.clip_start=.4;c.clip_end=65000
    c.lens=25.9;c.sensor_width=36
    c.passepartout_alpha=1
    portrait.camera=cam
    def sight(u,v,d):
        f=36/25.9
        return cam.location+R@V(((u-.5)*d*f*.6,(.5-v)*d*f,-d))
    # Additional clouds in the rarified air, above the visible limit of the valley shot.
    cotton=gas('Atlantic   /   海风',.0036,.0077,.437,.72,(.215,.361,.667),(3.926,2.38,1.38),.53)
    feather=gas('Crest   /   峰顶',.0053,.0044,.443,.73,(.2,.39,.72),(3.32,1.84,.96),.61)
    veil=gas('Filament   /   飞絮',.0074,.0032,.428,.66,(.225,.38,.649),(3.33,2.11,1.25),.68)
    tide=collection('高空云带   /   Tailwinds',west)
    for k,(u,v,d,w,h,beta,mat) in enumerate([
        (.042,.169,4550,1550,609,.52,cotton),(.167,.222,4700,1223,424,.54,feather),
        (.067,.058,4931,1904,566,.36,feather),(.29,.269,3580,793,142,.44,veil),
        (.936,.131,5010,1595,405,-.54,feather),(1.032,.229,4780,1302,799,-.54,cotton),
        (.901,.326,4840,1519,646,-.44,cotton),(.957,.42,3805,1852,462,-.17,feather),
        (.702,.373,3300,891,286,-.31,feather),
        (.656,.339,2120,636,143,-.24,veil),(.765,.328,2130,501,138,-.27,veil),
        (.32,.261,2300,606,91,.41,veil),(.685,.035,5400,1540,422,-.27,feather)
    ]):
        billow('Upper wind %02d'%k,tide,sight(u,v,d),(w,h*1.6,h),mat,(0,beta,0))
    b=Batch(*terns.plumage)
    r=random.Random(2431);U=r.uniform
    flock=[]
    for band,count in enumerate((131,63,16,10)):
        for i in range(count):
            if band==0:
                u=r.gauss(.472,.117);v=r.gauss(.636-(u-.54)*.058+.013*sin(16*u),.011)
                d=U(166,485)
            elif band==1:
                u=r.gauss(.286,.088);v=r.gauss(.348+(u-.21)*.12+.011*cos(13*u),.011)
                d=U(274,568)
            elif band==2:
                u=U(.124,.312);v=r.gauss(.337+(u-.25)*.29,.019)
                d=U(88,238)
            else:
                u=U(.025,.184);v=r.gauss(.295+(u-.12)*.45,.016)
                d=U(64,132)
            if d<219 and band>=2:
                # Silhouette clearance between the nearest wing tips.
                vv=v
                for j in range(13):
                    if all(hypot(u-x,(v-y)/.6)>1.21*(1/d+1/z) for x,y,z in flock):break
                    v=vv+(.005+j*.003)*(-1 if j%2 else 1)
                flock.append((u,v,d))
            p=sight(u,v,d)
            fn=terns.foreground if d<247 else terns.bird
            fn(b,p,U(.74,1.26),r.gauss(.28,.29),U(.31,1.49)+(pi if band==1 else 0),U(-.23,.25),U(-.36,1.21),r.random()<.54)
    b.finish('西崖银鸥   /   Western gyre',west,True)
    log('West height',portrait.render.resolution_x,portrait.render.resolution_y)
    return portrait
