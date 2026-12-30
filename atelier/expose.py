"""Render the existing .blend without changing it or saving preferences.

The normal interactive entry point is F12. For a Metal preview, run from
the project folder with Blender 5.2.1 on PATH.

W=1920 S=32 STILL="$PWD/proofs/wide.png" blender -b --factory-startup --disable-autoexec \
    "潮痕之上/潮痕之上.blend" --python-exit-code 1 -P atelier/expose.py
PORT=1 W=1152 H=1920 S=32 STILL="$PWD/proofs/vertical.png" blender -b --factory-startup --disable-autoexec \
    "潮痕之上/潮痕之上.blend" --python-exit-code 1 -P atelier/expose.py
PORT=2 W=1920 H=1080 S=32 STILL="$PWD/proofs/passage.png" blender -b --factory-startup --disable-autoexec \
    "潮痕之上/潮痕之上.blend" --python-exit-code 1 -P atelier/expose.py

Omit W, H and S for the full 16-bit render settings stored in the scene.
For matching plaster studies set CLAY=1 S=64 and the same PORT. This
overrides the atmosphere and materials for that process only. A left-hand
fill reveals the ship's planking and the stone courses on the aqueduct.
"""
import bpy
import os, time
from pathlib import Path
from mathutils import Vector

env=os.environ
t0=time.monotonic()
if env.get('PORT','0')=='1':
    bpy.context.window.scene=next(s for s in bpy.data.scenes if s.name.startswith('悬潮仪'))
if env.get('PORT','0')=='2':
    bpy.context.window.scene=next(s for s in bpy.data.scenes if s.name.startswith('归帆'))
scene=bpy.context.scene
root=Path(__file__).resolve().parents[1]
def log(*args):
    print('%8.2f s'%(time.monotonic()-t0),*args,flush=True)
prefs=bpy.context.preferences.addons['cycles'].preferences
if 'METAL' in {a[0] for a in prefs.get_device_types(bpy.context)}:
    prefs.compute_device_type='METAL'
    prefs.kernel_optimization_level='OFF'
    prefs.get_devices_for_type('METAL')
    for d in prefs.devices:
        d.use=(d.type=='METAL')
        if d.use:log(d.name,'/ Metal')
external=bpy.utils.blend_paths(absolute=True, packed=False)
log('Source',bpy.data.filepath)
log('Unpacked dependencies',external)
log('Linked libraries',len(bpy.data.libraries),'images',list(bpy.data.images.keys()))
log('Cameras',[(s.name,s.camera.name,s.render.resolution_x,s.render.resolution_y) for s in bpy.data.scenes])
log('Master',scene.name,scene.render.engine,scene.camera.name,scene.camera.data.lens)
log('Native',scene.render.resolution_x,scene.render.resolution_y,scene.render.resolution_percentage,scene.render.image_settings.color_depth,scene.cycles.samples,scene.cycles.adaptive_threshold)
log('Collections',list(scene.collection.children.keys()))
log('Objects',len(bpy.data.objects),'materials',len(bpy.data.materials),'node groups',len(bpy.data.node_groups),'meshes',len(bpy.data.meshes))
log('Base polygons',sum(len(m.polygons) for m in bpy.data.meshes),'points',sum(len(o.data.vertices) for o in bpy.data.objects if any(m.type=='NODES' for m in o.modifiers)))
log('Control empties',[(o.name,len(o.children)) for o in bpy.data.objects if o.type=='EMPTY'])
assert not external and not bpy.data.libraries
assert not scene.render.use_border
assert scene.camera and scene.compositing_node_group
for node in scene.compositing_node_group.nodes:
    if node.type=='R_LAYERS':assert node.scene==scene
assert 'CYCLES'==scene.render.engine
if 'W' in env:
    w=int(env['W'])
    scene.render.resolution_x=w
    scene.render.resolution_y=int(env.get('H',w//2))
    scene.render.image_settings.color_depth=env.get('BIT','8')
if 'S' in env:
    s=int(env['S'])
    scene.cycles.samples=s
    scene.cycles.adaptive_threshold=.016 if s<64 else .01
    scene.cycles.adaptive_min_samples=6 if s<64 else 10
    scene.cycles.use_adaptive_sampling=(s>=12)
if 'INSPECT' in env:
    x0,y0,x1,y1=map(float,env['INSPECT'].split(','))
    scene.render.use_border=True
    scene.render.use_crop_to_border=True
    scene.render.border_min_x=x0
    scene.render.border_max_x=x1
    scene.render.border_min_y=1-y1
    scene.render.border_max_y=1-y0
    scene.render.use_compositing=False
if 'VIEW' in env:
    cx,cy,cz,ax,ay,az,lens,shift=map(float,env['VIEW'].split(','))
    c=scene.camera
    c.location=(cx,cy,cz)
    c.rotation_euler=(Vector((ax,ay,az))-c.location).to_track_quat('-Z','Y').to_euler()
    c.data.lens=lens
    c.data.shift_y=shift
if 'CLAY' in env:
    scene.render.use_compositing=False
    for o in bpy.data.objects:
        for slot in o.material_slots:
            mat=slot.material
            if mat and mat.node_tree and any(node.type=='OUTPUT_MATERIAL' and node.inputs['Volume'].is_linked for node in mat.node_tree.nodes):
                o.hide_render=True
    ma=bpy.data.materials.new('Plaster')
    ma.use_nodes=True
    nodes=ma.node_tree.nodes
    links=ma.node_tree.links
    bs=next(n for n in nodes if n.type=='BSDF_PRINCIPLED')
    bs.inputs['Base Color'].default_value=(.35,.336,.31,1)
    bs.inputs['Roughness'].default_value=.79
    out=next(n for n in nodes if n.type=='OUTPUT_MATERIAL')
    view=nodes.new('ShaderNodeGroup')
    view.node_tree=next(n for n in bpy.data.node_groups if n.name.startswith('Aerial perspective'))
    links.new(bs.outputs[0],view.inputs[0])
    links.new(view.outputs[0],out.inputs[0])
    ma.cycles.emission_sampling='NONE'
    bpy.context.view_layer.material_override=ma
    world=bpy.data.worlds.new('Plaster lighting')
    world.use_nodes=True
    world.node_tree.nodes.get('Background').inputs[0].default_value=(.295,.429,.559,1)
    scene.world=world
    for l in bpy.data.lights:
        if l.type=='SUN':
            l.color=(1,.918,.806)
            l.energy=7.6
    layer=scene.view_layers[0]
    if layer.get('Afterglow',0.0) and env.get('CLAY_DUSK','0')!='1':
        layer['Afterglow']=0.
        source=Vector(tuple(map(float,env.get('CLAY_KEY','.34643,.9869,.2946').split(','))))
        for item in layer.objects:
            if item.type!='LIGHT': continue
            if item.data.type=='SUN':
                item.rotation_euler=(-source).to_track_quat('-Z','Y').to_euler()
            else:
                item.data.color=(.854,.956,1)
        fill=bpy.data.lights.new('Plaster side light','SUN')
        fill.energy=float(env.get('CLAY_FILL','4.4'))
        fill.color=(1,.945,.868)
        fill.angle=.12
        fill_object=bpy.data.objects.new(fill.name,fill)
        scene.collection.objects.link(fill_object)
        fill_object.rotation_euler=Vector((1,.365,-.503)).to_track_quat('-Z','Y').to_euler()
        layer.update()
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=-.25
if env.get('RENDER','1')!='0':
    shot=Path(env.get('STILL',str(root/'proofs'/'reopened.png'))).resolve()
    scene.render.filepath=str(shot)
    log('Render',scene.render.resolution_x,scene.render.resolution_y,scene.cycles.samples,scene.cycles.tile_size,scene.cycles.use_auto_tile,shot)
    bpy.ops.render.render(write_still=True,scene=scene.name)
    log('Saved',shot.stat().st_size)
