"""Read-only delivery checks, run in a new background Blender process."""
import bpy, math, numpy as np
from pathlib import Path
from collections import Counter
assert not bpy.utils.blend_paths(absolute=True, packed=False)
assert not bpy.data.libraries and not bpy.data.images
a=bpy.context.scene
b=next(s for s in bpy.data.scenes if s.name.startswith('悬潮仪'))
c=next(s for s in bpy.data.scenes if s.name.startswith('归帆'))
assert a.name.startswith('潮痕之上')
assert b.name.startswith('悬潮仪')
assert len({s.camera for s in (a,b,c)})==3
assert all(c in list(b.collection.children) for c in a.collection.children)
for sc,sz in ((a,(7680,3840)),(b,(3840,6400)),(c,(5120,2880))):
    assert (sc.render.resolution_x,sc.render.resolution_y)==sz
    assert sc.render.resolution_percentage==100 and not sc.render.use_border
    assert sc.render.engine=='CYCLES' and sc.cycles.use_denoising
    assert sc.render.image_settings.color_depth=='16' and sc.render.image_settings.color_mode=='RGB'
    assert sc.render.filepath.startswith('//')
    assert sc.render.image_settings.file_format=='PNG'
    assert len([o for o in sc.view_layers[0].objects if o.type=='LIGHT' and o.data.type=='SUN'])==1
    assert all(n.scene==sc for n in sc.compositing_node_group.nodes if n.type=='R_LAYERS')
    lib=next(c for c in sc.view_layers[0].layer_collection.children if c.name.startswith('80'))
    assert lib.exclude
    assert sc.view_layers[0].get('Afterglow',0.)==float(sc==c)
    assert sc.camera.name in sc.view_layers[0].objects
    print('Camera',sc.name,sc.camera.location,sc.camera.data.lens,sz)
assert not any(t.use_module for t in bpy.data.texts)
assert len(bpy.data.texts)==1
pivots=[o for o in bpy.data.objects if o.type=='EMPTY']
for pivot in pivots:
    assert pivot.children and pivot.name.startswith('◎')
    print('Group',pivot.name,len(pivot.children))
survey={}
for obj in bpy.data.objects:
    if obj.type!='MESH':continue
    mesh=obj.data
    coords=np.empty(len(mesh.vertices)*3,dtype=np.float32)
    mesh.vertices.foreach_get('co',coords)
    assert np.isfinite(coords).all(),obj.name
    assert len(coords)>0,obj.name
    for md in obj.modifiers:
        if md.type!='NODES':continue
        nodes=md.node_group
        assert nodes and nodes.is_modifier
        assert all(key in mesh.attributes for key in ('Species','Turn','Growth'))
        keys=np.empty(len(mesh.vertices),dtype=np.int32)
        mesh.attributes['Species'].data.foreach_get('value',keys)
        proto=next(n for n in nodes.nodes if n.bl_idname=='GeometryNodeCollectionInfo').inputs[0].default_value
        assert keys.min()>=0 and keys.max()<len(proto.objects),(md.name,keys.max(),len(proto.objects))
        survey[proto.name]=survey.get(proto.name,0)+len(keys)
for k,v in sorted(survey.items()):
    print('Instances',k,v)
print('Verified',len(bpy.data.objects),'objects',sum(len(m.polygons) for m in bpy.data.meshes),'base polygons',sum(survey.values()),'points')
print('Studio file',Path(bpy.data.filepath).stat().st_size,'bytes')

# Check immersion and clearance at the bow, amidships and the stern. Both
# the hull and the lake are real surfaces, so test the evaluated meshes.
from mathutils import Vector
dg=bpy.context.evaluated_depsgraph_get()
lake=next(o for o in a.objects if o.name.startswith('镜湖'))
islands=[o for o in a.objects if o.name.startswith('层岩 ')]
boats=[o for o in a.objects if o.name.startswith('Lacquered hull')]
assert len(boats)==3
def altitude(o,p):
    down=Vector((0,0,-1))
    start=Vector((p.x,p.y,700))
    local=o.matrix_world.inverted()
    hit,point,_,_=o.ray_cast(local@start,local.to_3x3()@down,depsgraph=dg)
    if hit:return (o.matrix_world@point).z
    return -math.inf
for boat in boats:
    # The first hull loft has twenty-five rings of four vertices each.
    vertices=boat.data.vertices
    def keel(i):
        return boat.matrix_world@vertices[4*i+1].co.lerp(vertices[4*i+2].co,.5)
    depth=[]
    for i in (3,12,21):
        p=keel(i)
        level=altitude(lake,p)
        assert max(altitude(o,p) for o in islands)<p.z,(boat.name,i,'grounded')
        depth.append(round(level-p.z,3))
    print('Draft',boat.name,depth)
    assert all(0<d<.8 for d in depth)

# Exercise the saved Layout workspace, including camera changes and geometry
# evaluation. Only a subset of the full scatter should reach the viewport.
for sc in (b, c, a):
    bpy.context.window.scene=sc
    dg=bpy.context.evaluated_depsgraph_get()
    assert dg.mode=='VIEWPORT'
    views=[area.spaces.active for area in bpy.context.window.screen.areas if area.type=='VIEW_3D']
    assert views and all(v.camera==sc.camera and v.region_3d.view_perspective=='CAMERA' for v in views)
    actual=Counter(i.parent.original.name for i in dg.object_instances if i.is_instance and i.parent)
    expected={}
    for obj in sc.view_layers[0].objects:
        for md in obj.modifiers:
            if md.type!='NODES':continue
            stride=md.node_group.interface.items_tree['Viewport stride'].default_value
            expected[obj.name]=math.ceil(len(obj.data.vertices)/stride)
    assert actual==expected,(sc.name,actual,expected)
    print('Viewport',sc.name,sum(actual.values()),'instances',sc.camera.name)
    if sc==c:
        hull=next(o for o in sc.objects if '龙骨与舷板' in o.name)
        sea=next(o for o in sc.objects if o.name.startswith('近水'))
        assert 'Spindrift' in sea.data.attributes
        # Sample the keel on the front, middle and rear frame. The first
        # four-vertex strake in each frame begins at the keel.
        draft=[]
        for frame in (8,49,90):
            p=hull.matrix_world@hull.data.vertices[4*frame].co
            draft.append(round(altitude(sea,p)-p.z,3))
            assert max(altitude(o,p) for o in islands)<p.z
        print('Draft',hull.name,draft)
        assert all(1.0<d<2.1 for d in draft)
        clearance=sc.camera.location.z-altitude(sea,sc.camera.location)
        print('Camera clearance above swell',round(clearance,3))
        assert 2<clearance<2.7
        assert hull.parent==next(o for o in sc.objects if o.name.startswith('飞沫')).parent
        assert all(o.parent.parent==hull.parent for o in sc.objects if o.name.startswith('Aboard'))
eve=c.view_layers[0].objects
assert lake.name not in eve
assert 'Lacquered hull 01' not in eve
assert any(o.name.startswith('近水') for o in eve)
assert sum(o.name.startswith('Aboard') for o in eve)==9
assert all(o.data.users>=2 for o in eve if o.name.startswith('Aboard'))
assert all(o.parent for o in eve if o.name.startswith('Aboard'))
assert len({s.compositing_node_group for s in (a,b,c)})==3
assert c.world!=a.world and a.world==b.world
assert bpy.context.scene==a
print('Passed all three scene checks')
