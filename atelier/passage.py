"""Cross the former shoreline at water level as the sun drops over the pass."""
from kit import *
import barque,lagoon,lastlight,terns,air,land

def shelter(c,sight):
    # Three banks of broken cloud. The directly lit side is peach, leaving a
    # blue-violet core visible against the light.
    first=air.gas('Vesper   /   晚霞',.00296,.0055,.445,.69,(.123,.133,.256),(3.36,.926,.216),.46)
    veil=air.gas('Horse tails    /    流云',.00453,.0044,.446,.72,(.182,.16,.263),(3.472,1.093,.261),.536)
    rim=air.gas('Apricot   /   火烧云',.00428,.0048,.438,.671,(.514,.308,.342),(4.817,1.843,.348),.44)
    for k,(u,v,d,w,h,beta,mat) in enumerate([
        (.023,.124,4380,2890,826,.144,first),(.096,.168,4430,1531,541,.194,veil),
        (.22,.261,4520,1430,328,.113,first),(.34,.317,4670,1182,187,.184,veil),
        (.29,.108,3950,865,124,.249,veil),(.118,.35,3210,730,139,.095,veil),
        (.895,.237,4515,2084,577,-.216,rim),(.814,.286,4516,1166,237,-.242,rim),
        (.91,.082,5317,2536,422,-.22,veil),(.989,.015,5050,2733,847,-.223,first),
        (.553,.424,4220,611,174,-.11,rim),(.372,.417,3750,931,135,.134,veil)]):
        air.billow('Afterglow %02d'%k,c,sight(u,v,d),(w,h*1.72,h),mat,(0,beta,0))
        c.objects[-1].visible_shadow=False
    mist=air.gas('Sunlit haze    /    水汽',.012,.000507,.335,.92,(.191,.247,.371),(2.106,.812,.239),.345)
    for j,(p,sz) in enumerate([((46,1890,-66),(678,346,107)),((327,1933,76),(424,376,107.52)),
                            ((-336,1595,-31),(483,251,178))]):
        air.billow('Inversion %02d'%j,c,p,sz,mist)
        c.objects[-1].visible_shadow=False
    drift=air.gas('Reflected glow    /    返照',.022,.00447,.302,.71,(.294,.346,.465),(1.54,.776,.31),.28)
    air.billow('Drifting gold   /   浮光',c,(106,1336,-78),(83,58,18.3),drift)
    c.objects[-1].visible_shadow=False

def homing(c,sight):
    r=random.Random(306247);U=r.uniform
    warm=simple('Tern   /   Ember',(.714,.529,.317),.88,0,.074)
    light=simple('Tern   /   Rim',(.937,.856,.653),.73,0,.716)
    b=Batch(warm,light,*terns.plumage[2:])
    for i in range(117):
        t=r.gauss(.472,.091)
        y=.415+.018*sin((t-.5)*17)
        if i<78:
            u=t;v=r.gauss(y,.016)
            d=U(229,758)
        else:
            u=r.gauss(.32,.058);v=r.gauss(.381+.45*(u-.32),.025)
            d=U(99,331)
        fn=terns.foreground if d<219 else terns.bird
        fn(b,sight(u,v,d),U(.683,1.126),r.gauss(.14,.28),U(-2.01,-.635),
           U(-.216,.372),U(-.46,1.19),r.random()<.54)
    for u,v,d,roll,yaw,beat in [
        (.092,.376,51.,-.176,-2.083,.69),(.062,.416,82.,.088,-1.762,.41),
        (.111,.429,59.,.27,-1.172,-.04),(.154,.42,110.,-.34,-1.13,1.03),
        (.388,.693,51.,-.192,2.54,.644),(.414,.668,66.,.168,2.242,.042),
        (.444,.679,76.,.273,2.61,.804),(.483,.684,119.,-.313,2.12,.217),
        (.515,.641,158.,-.26,1.14,.416)]:
        terns.foreground(b,sight(u,v,d),1.118,roll,yaw,.093,beat,True)
    b.finish('朝夕    /    Evening flight',c,True)

def prepare():
    eve=scene.copy()
    eve.name='归帆   /   The Crossing'
    eve.render.resolution_x=int(env.get('EW','5120'))
    eve.render.resolution_y=eve.render.resolution_x*9//16
    eve.render.filepath='//输出/归帆_'
    eve.compositing_node_group=scene.compositing_node_group.copy()
    eve.compositing_node_group.name='返照    /    Afterglow'
    for nd in eve.compositing_node_group.nodes:
        if nd.type=='R_LAYERS':nd.scene=eve
        if nd.type=='GLARE':
            nd.inputs['Strength'].default_value=float(env.get('GLINT','.224'))
            nd.inputs['Threshold'].default_value=1.054
    layer=eve.view_layers[0]
    for group in layer.layer_collection.children:
        if group.name.startswith(('00','01','05','06','07','09','10')):group.exclude=True
        if group.name.startswith('03'):group.children[land.shores.name].exclude=True
    all=collection('12    ·    归帆    /    Evening crossing',eve.collection)
    all.color_tag='COLOR_02'
    c=collection('00    ·    暮色与镜头    /    Vespers',all)
    lens=bpy.data.cameras.new('18.42 mm   /    Passage')
    cam=obj('归帆    /    The Crossing',lens,c)
    config=env.get('EVIEW','179,1170,-83.66,35,3000,224,18.42,.022')
    x,y,z,atx,aty,atz,mm,shift=map(float,config.split(','))
    cam.location=(x,y,z)
    q=(V((atx,aty,atz))-cam.location).to_track_quat('-Z','Y')
    cam.rotation_euler=q.to_euler()
    lens.clip_start=.059;lens.clip_end=65000;lens.passepartout_alpha=1.
    lens.sensor_width=36;lens.lens=mm;lens.shift_y=shift
    eve.camera=cam
    def sight(u,v,d):
        f=36./lens.lens
        return cam.location+q@V(((u-.5)*d*f,((.5-v)*9./16+shift)*d*f,-d))
    sun=norm(tuple(map(float,env.get('SETTING','.34643,.9869,.2946').split(','))))
    lastlight.dusk(eve,c,sun)
    close,rig,mats=barque.build(eve,all)
    barque.board(all,rig)
    c=collection('03    ·    水面    /    Ripples',all)
    lagoon.surface(c)
    lagoon.surf(c,rig)
    c.objects.link(bpy.data.objects['Lacquered hull 02'])
    if on('CURTAIN'):
        c=collection('04    ·    霞光    /    Evening cloud',all)
        shelter(c,sight)
    if on('RETURN'):
        c=collection('05    ·    晚归的燕鸥    /    Scudding low',all)
        homing(c,sight)
    log('Crossing at dusk',eve.render.resolution_x,eve.render.resolution_y)
    return eve
