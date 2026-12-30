from kit import *
c=collection('01    ·    日照与镜头   /   Light & lens')
def setup():
    a=bpy.data.cameras.new('Four winds')
    cam=obj('归潮   /   The return',a,c)
    scene.camera=cam
    a.lens=float(env.get('LENS','25.95'));a.sensor_width=36;a.clip_start=.08;a.clip_end=65000
    a.name=f'{a.lens:.2f} mm   /   Four winds'
    a.shift_y=float(env.get('SHIFT','.021'))
    cam.rotation_euler=(radians(float(env.get('PITCH','97.5'))),0,radians(float(env.get('YAW','-.91'))))
    cam.location=(float(env.get('CX','-.171')),float(env.get('CY','.11')),float(env.get('CZ','-.052')))
    a.passepartout_alpha=1
    sun_vec=norm((1,float(env.get('AZ','-.394')),float(env.get('ALT','.317'))))
    light=bpy.data.lights.new('Highland sun','SUN')
    light.energy=float(env.get('SUN','13.5'))
    light.color=tuple(map(float,env.get('TINT','1,.742,.469').split(',')))
    light.angle=radians(2.4)
    sun=obj('西风   /   Westering',light,c,(3,1,9))
    sun.rotation_euler=(-sun_vec).to_track_quat('-Z','Y').to_euler()
    world=bpy.data.worlds.new('大气   /   Cobalt')
    scene.world=world;world.use_nodes=True
    g=Graph(world.node_tree)
    path=g.node('LightPath').outputs
    eye=g.math('MAXIMUM',path['Is Camera Ray'],path['Is Glossy Ray'])
    d=g.node('TexCoord').outputs['Generated']
    x,y,z=g.xyz(d)
    h=g.math('MAXIMUM',z,.01)
    col=g.ramp(h,[(0,(1.59,2.38,2.7)),(.115,(.235,.814,1.398)),(.206,(.059,.392,.871)),(.471,(.033,.156,.444)),(1,(.021,.067,.21))],'EASE')
    sun_dot=g.node('VectorMath',operation='DOT_PRODUCT',inputs={0:d,1:sun_vec}).outputs['Value']
    warm=g.math('POWER',g.math('MAXIMUM',sun_dot,0),9)
    col=g.mix(warm,col,(2.3,1.77,1.38),'ADD')
    west=g.math('POWER',g.rng(x,.02,.65),5.4)
    col=g.mix(west,col,(1.65,.814,.252),'ADD')
    # Mie shoulder of the western sky, through a break above the escarpment
    pole=norm((.721,.98,.412))
    cosine=g.node('VectorMath',inputs={0:d,1:pole},operation='DOT_PRODUCT').outputs['Value']
    gold=g.math('POWER',g.math('MAXIMUM',cosine,0),138)
    col=g.mix(g.mul(gold,float(env.get('GOLD','1'))),col,(4.9,2.935,1.113),'ADD')
    diffuse=g.mix(g.rng(z,-.3,.5),(.38,.51,.73),(.32,.54,.88))
    sky=g.mix(eye,g.scale(diffuse,float(env.get('FILL','.71'))),col)
    bg=g.node('Background',inputs={0:sky,1:1})
    out=g.node('OutputWorld',inputs={0:bg.outputs[0]});g.layout(out)
    world.cycles.sampling_method='AUTOMATIC'
    return sun_vec
SUN=setup()
def cloudbounce():
    d=bpy.data.lights.new('Lake cloud bounce','AREA')
    d.shape='DISK';d.size=356
    d.energy=float(env.get('BOUNCE','1460000'))
    d.color=(.854,.956,1)
    bounce=obj('Lake caustic   /   湖光',d,c,(195,611,422))
    bounce.rotation_euler=V((.68,.46,-1)).to_track_quat('-Z','Y').to_euler()
if on('BOUNCE'):cloudbounce()
