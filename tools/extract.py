"""Read the three original scenes without modifying them.

Blender 5.2.1, from the project root:
blender -b --factory-startup --disable-autoexec Above-the-Tidemark.blend \
    --python-exit-code 1 -P tools/extract.py
"""
from pathlib import Path
import json
import numpy as np
import bpy

out=Path(__file__).resolve().parents[1]/'proofs'/'raw'
out.mkdir(parents=True,exist_ok=True)
bpy.context.view_layer.update()
entries=[]

def array(items,attr,dtype,width=1):
    a=np.empty(len(items)*width,dtype=dtype)
    items.foreach_get(attr,a)
    return a.reshape(-1,width) if width!=1 else a

def read(o,group,local=False):
    m=o.data
    xyz=array(m.vertices,'co',np.float32,3)
    if not local:
        mat=np.array(o.matrix_world,dtype='f')
        xyz=xyz@mat[:3,:3].T+mat[None,:3,3]
    attrs={'v':xyz}
    if group in ['island','ice']:
        if group=='ice': attrs['runoff']=array(m.attributes['Chute'].data,'value',np.float32)
    elif group in ['forest','columns','ivy']:
        for k,t,w in [('Growth',np.float32,3),('Species',np.int32,1),('Turn',np.float32,3)]:
            attrs[k]=array(m.attributes[k].data,'vector' if w==3 else 'value',t,w)
    else:
        tris=m.loop_triangles
        attrs['f']=array(tris,'vertices',np.int32,3)
        idx=array(tris,'polygon_index',np.int32)
        attrs['m']=array(m.polygons,'material_index',np.int32)[idx].astype('u1')
        if group in ('hero','tree','botany'):
            attrs['n']=array(m.vertices,'normal',np.float32,3)
    key='%03d'%len(entries)
    np.savez(out/(key+'.npz'),**attrs)
    entries.append(dict(key=key,name=o.name,group=group,materials=[x.name for x in m.materials]))

sections={'I':'crown','II':'spire','III':'shear','IV':'city'}
for o in bpy.data.objects:
    if o.type!='MESH':continue
    c=o.users_collection[0].name.split('  ')[0]
    n=o.name
    if c=='00': read(o,'hero',True)
    elif c in sections: read(o,sections[c])
    elif c=='08' and n.startswith(('Masonry','Intrados','Watch houses','Flood temples','Tufa')):
        read(o,'aqueduct')
    elif c=='北门' and n.startswith(('North gate','Reeding','Benchmarks','Dry joints')):
        read(o,'gate')
    elif c=='01' and '·' in n:read(o,'vessel',True)
    elif n.startswith('Lacquered hull'):read(o,'sloop',True)
    elif n.startswith('层岩 '):read(o,'island')
    elif n.startswith('冰川'):read(o,'ice')
    elif n.startswith('柱状节理'):read(o,'columns')
    elif n.startswith('Forest '):read(o,'forest')
    elif n.startswith('Hanging ivy'):read(o,'ivy')
    elif n.startswith('TR  '):read(o,'tree',True)
    elif n.startswith(('Gneiss ','Block ')):read(o,'rocks',True)
    elif c in ('Bloom','Ivy','Festuca','Bracken'):read(o,'botany',True)
(out/'manifest.json').write_text(json.dumps(entries,ensure_ascii=False))
from collections import Counter
print('Extracted',dict(Counter(e['group'] for e in entries)))
