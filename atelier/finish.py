"""Final grade. All nodes live in the scene, downstream of Render Layers."""
from kit import *
def grade():
    t=bpy.data.node_groups.new('潮生    /    Light and silver','CompositorNodeTree')
    scene.compositing_node_group=t
    t.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor')
    g=Graph(t)
    raw=g.node('CompositorNodeRLayers','Cycles')
    src=raw.outputs['Image']
    a=g.node('CompositorNodeColorBalance','Cool shadow · amber shoulder',inputs={0:src,4:(.995,1.008,1.014),6:(.988,1.002,.996),8:(1.018,1.012,.994)})
    v=g.node('CompositorNodeHueSat','Pigment',inputs={0:a.outputs[0],'Saturation':float(env.get('SAT','.995'))})
    # Smooth peripheral light falloff in normalised coordinates
    coords=g.node('CompositorNodeImageCoordinates','Optical axis',inputs={0:src}).outputs['Normalized']
    x,y=g.xyz(coords)[:2]
    xx=g.sub(x,.512);yy=g.sub(y,.551)
    r2=g.add(g.mul(xx,xx),g.mul(.72,g.mul(yy,yy)))
    d=g.sub(1.032,g.mul(float(env.get('FALLOFF','1.68')),g.mul(r2,r2)))
    fall=g.node('Mix','Vignette',data_type='RGBA',blend_type='MULTIPLY',inputs={0:1.,6:v.outputs[0],7:d})
    glow=g.node('CompositorNodeGlare','Optical diffusion',inputs={0:fall.outputs[2],'Type':'Bloom','Quality':'High','Threshold':float(env.get('THRESHOLD','.893')),'Smoothness':.398,'Clamp':True,'Maximum':5.,'Strength':float(env.get('BLOOM','.174')),'Tint':(1,.907,.786),'Saturation':.86,'Size':.613})
    out=g.node('NodeGroupOutput',inputs={0:glow.outputs[0]});g.layout(out)
    scene.render.compositor_device='CPU'
