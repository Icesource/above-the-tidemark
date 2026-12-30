"""An evening sun behind the western break of the aqueduct."""
from kit import *

def glow(g,co,vector):
    dt=g.node('VectorMath',inputs={0:co,1:vector},operation='DOT_PRODUCT').outputs['Value']
    return g.math('MAXIMUM',dt,0.)

def evening_sky(sun,strength=1.,fill=.68):
    world=bpy.data.worlds.new('归帆   /   Evening light')
    world.use_nodes=True
    g=Graph(world.node_tree)
    path=g.node('LightPath').outputs
    eye=g.math('MAXIMUM',path['Is Camera Ray'],path['Is Glossy Ray'])
    d=g.node('TexCoord').outputs['Generated']
    x,y,z=g.xyz(d)
    sky=g.ramp(z,[(0,(.624,.767,.803)),(.139,(.616,.542,.558)),(.377,(.111,.22,.46)),(.612,(.032,.105,.232)),(1,(.011,.029,.103))],'EASE')
    dt=glow(g,d,sun)
    for n,rgb in [(9,(2.21,.74,.148)),(76,(4.32,1.77,.57)),(583,(5.29,2.1,.71))]:
        sky=g.mix(g.mul(strength,g.math('POWER',dt,n)),sky,rgb,'ADD')
    disc=g.rng(dt,cos(.013),cos(.012),0.,strength)
    sky=g.mix(disc,sky,(51.4,32.6,17.1),'ADD')
    bounce=g.mix(g.rng(z,-.3,.52),(.282,.316,.428),(.25,.396,.624))
    col=g.mix(eye,g.scale(bounce,fill),sky)
    bg=g.node('Background',inputs={0:col,1:1})
    out=g.node('OutputWorld',inputs={0:bg.outputs[0]});g.layout(out)
    world.cycles.sampling_method='AUTOMATIC'
    return world
def afterglow(g,z,sun):
    direction=g.geom('Incoming')
    dt=glow(g,direction,-sun)
    horizon=g.mix(g.rng(z,50,1740),(.173,.316,.479),(.162,.207,.389))
    haze=g.mix(g.math('POWER',dt,6),horizon,(1.27,.395,.092),'ADD')
    haze=g.mix(g.math('POWER',dt,51),haze,(1.71,.721,.18),'ADD')
    return haze

def dusk(scn,c,sun):
    scn.world=evening_sky(sun,float(env.get('FIRE','.77')),float(env.get('DUSK_FILL','.55')))
    scn.view_settings.exposure=float(env.get('DUSK_EV','-.332'))
    lamp=bpy.data.lights.new('Lake sunset','SUN')
    lamp.color=(1,.334,.094)
    lamp.energy=float(env.get('DUSK_SUN','12.'))
    lamp.angle=radians(1.43)
    n=obj('落日    /    The last arc',lamp,c,(188,1176,-78))
    n.rotation_euler=(-sun).to_track_quat('-Z','Y').to_euler()
    # Two indirect sources for skylight reflected from either side of the
    # lake. They pick out the ribs in the shadow of the hanging instrument.
    for name,p,at,col,watts,width in [
        ('西岸   /   Indigo',(-280,2307,422),(202,2888,997),(.14,.691,1),1820000,487),
        ('东岸   /   Saffron',(531,2563,512),(373,2816,1044),(1,.347,.089),1270000,321)]:
        d=bpy.data.lights.new('Lake reflection', 'AREA')
        d.energy=watts;d.shape='DISK';d.size=width;d.color=col
        fill=obj(name,d,c,p)
        fill.rotation_euler=(V(at)-fill.location).to_track_quat('-Z','Y').to_euler()
    # A view-layer property keeps the shared surfaces editable across all
    # compositions. Neither daylight scene gets the sunset air colour.
    scn.view_layers[0]['Afterglow']=1.
    g=Graph(HAZE,clear=False)
    e=next(n for n in HAZE.nodes if n.type=='EMISSION')
    day=e.inputs[0].links[0].from_socket
    weight=g.node('Attribute','Afterglow    /    余晖',attribute_type='VIEW_LAYER',attribute_name='Afterglow').outputs['Fac']
    evening=afterglow(g,g.xyz(g.geom())[2],sun)
    g.set(e,0,g.mix(weight,day,evening))
    g.layout(next(n for n in HAZE.nodes if n.type=='GROUP_OUTPUT'))
