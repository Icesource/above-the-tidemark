"""Scene organisation, selection pivots and hand-off settings."""
from kit import *
import meridian as tower, pilgrim, relics, causeway, land, light, terns
def control(name,c,p,items,size):
    parent=obj(name,None,c,p)
    parent.empty_display_type='CIRCLE'
    parent.empty_display_size=size
    parent.show_in_front=False
    for o in items:
        if o==parent:continue
        o.parent=parent
        o.matrix_parent_inverse=Matrix.Translation(-V(p))
    return parent
def stage():
    scene.unit_settings.system='METRIC'
    scene.unit_settings.length_unit='METERS'
    scene.render.filepath='//输出/潮痕之上_'
    scene.render.image_settings.color_depth='16'
    scene.render.image_settings.compression=28
    scene.render.image_settings.color_mode='RGB'
    scene.render.use_file_extension=True
    # Keep pivot hierarchies confined to independent set pieces.
    control('◎   旅人    /    Watcher',pilgrim.pilgrim,pilgrim.center,list(pilgrim.pilgrim.objects),.5)
    free=list(tower.arcades.objects)+list(tower.facade.objects)+[o for o in tower.relic.objects if 'Upper' in o.name or 'Keel' in o.name]
    grounded=list(tower.foot.objects)+[o for o in tower.relic.objects if o not in free]
    top=control('◎   悬塔    /    Zenith',tower.city,(tower.X,tower.Y,1000),free,652)
    base=control('◎   地基    /    Datum',tower.city,(tower.X,tower.Y,-86),grounded,380)
    control('◎   悬潮仪    /    Meridian',tower.city,(tower.X,tower.Y,0),[top,base],440)
    control('◎   旧水门    /    Shore gate',relics.wall,(-6.19,12.34,-1.34),list(relics.wall.objects),1.4)
    control('◎   渡槽    /    Causeway',causeway.tide,(302,1256,-50),[o for o in causeway.tide.objects if 'temples' not in o.name],66)
    control('◎   鸟群    /    Terns',terns.sky,(17,433,81),list(terns.sky.objects),23)
    for c in scene.collection.children:
        if c.name.startswith('归鸟'):c.name='09    ·    '+c.name
        n=int(c.name[:2]);c.color_tag='COLOR_%02d'%({0:1,1:3,2:4,3:5,4:4,5:2,6:3,7:6,8:2,9:5}.get(n,8))
    # Frame the hero camera on launch. Geometry Nodes automatically thin only
    # the viewport, with per-modifier sampling controls for close editing.
    for scr in bpy.data.screens:
        for a in scr.areas:
            if a.type=='VIEW_3D':
                s=a.spaces.active
                s.clip_start=.08;s.clip_end=65000
                s.camera=scene.camera
                s.use_local_camera=False
                s.overlay.show_overlays=False
                s.shading.type='SOLID';s.shading.color_type='MATERIAL'
                s.shading.show_specular_highlight=False
                s.region_3d.view_distance=14.5
                s.region_3d.view_location=(0,12,0)
                s.region_3d.view_perspective='CAMERA'
                s.region_3d.view_camera_zoom=16.5
            elif a.type=='PROPERTIES':a.spaces.active.context='RENDER'
    bpy.context.view_layer.objects.active=scene.camera
    scene.camera.select_set(True)
    readme=bpy.data.texts.new('00    •    潮痕之上    /    场景说明')
    readme.write("""潮痕之上    ABOVE THE TIDEMARK
——————————————————————————————————————
潮水退入谷底，山门的铜针还停在最后一次涨潮的刻度上。

Blender 5.2.1 LTS   ·   Cycles   ·   米制   ·   2 ∶ 1
打开工程即为主镜头。按 F12 渲染，比例可在输出属性中修改。
从顶部场景选择器切换机位。三个场景都有自己的相机和合成节点树。
「潮痕之上」  7680 × 3840    山门旁向北望，湖面比山门低约 86 米。
「悬潮仪」    3840 × 6400    从西崖仰视塔针和三道铜环。
「归帆」      5120 × 2880    夕阳下的渡口，镜头在水面上方约两米。
三个场景共用悬塔、山体、森林和渡槽。编辑这些物体会影响所有构图。
默认实体视图按材质着色，部分实例已为编辑减量，云体以线框显示。
可用视口右上角的叠加层开关查看辅助对象。

00  旅人。选中带 ◎ 的父对象即可整体移动。
01  相机、暖阳与映照湖岸的面光。
02  悬潮仪。悬塔和地基有各自的控制空物体，可独立改变断口。
03  山体、侵蚀后的积雪山脊、风浪水面与前景山径。
04  树群和西崖石缝里的草木。05  旧水门和路面。06  草甸。
07  高云和局部水汽，由体积材质生成。
08  断渡槽、测潮亭与落水。09  银燕鸥。
10  湖上的帆船。每艘船的原点都在自己的水线上。
11  西崖机位、高空云带和第二群银燕鸥，仅用于竖幅。
12  归帆号、湖面波形与船上旅人，另有夕照、晚云和贴水掠过的飞鸟。
    归帆机位换用近景船和水面。视图层已排除 03 中的远景水面及 10。
    山门和船上的旅人共用网格，可以分别移动。船上的旅人跟随船体。
    船首飞沫跟随船体，湖面波纹与船迹已经建在水面网格上。
80  植被与岩石样本库。因原型都在原点，默认从视图层排除。
    编辑样本时可暂时勾选该集合，编辑后再次取消勾选。

实例使用点网格与几何节点。移动点即可改动分布。
Species、Turn 与 Growth 分别控制样本编号、欧拉角和缩放。
修改器 Viewport stride 为视口抽样间隔，1 表示全部，渲染始终全量。
材质组 Aerial perspective 控制空气透视。归帆视图层的 Afterglow 属性
调节暮色的比例。合成树「潮生」「云巅」「返照」分别控制各幅的柔光与色调。
工程使用本地网格和程序化材质。渲染无需外接图片、缓存、脚本或插件。
本作按三个静帧机位布景。旅人为固定姿势，画外区域没有完整铺设。

试渲染可先将输出比例改为 25%，并将 Cycles 最大采样改为 32。
本机成片使用 Metal，内核优化选项为 Off。该选项属于 Blender 偏好设置，
不会随工程保存。若遇到 Metal 内核编译问题，可改用同一设置或切到 CPU。
""")
    log('Data',len(bpy.data.objects),'objects,',sum(len(m.polygons) for m in bpy.data.meshes),'base polygons,',sum(len(o.data.vertices) for o in bpy.data.objects if any(m.type=='NODES' for m in o.modifiers)),'instances')
