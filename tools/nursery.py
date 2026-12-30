"""Bake the master tree and understorey models into 36 transparent materials."""
import sys,os
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'atelier'))
os.environ.update(Q='3',S='14',BRANCHES='1',DAPPLE='1',MIDRIB='1')
from kit import *
import woods as w,botany as herbs

# Each cell lives on a separate depth plane. No cross-cell shadows.
garden=collection('Herbarium')
for c in scene.collection.children:
    if c!=garden:
        c.hide_render=True
rng=random.Random(23)
def place(i,o,size,x=.0,z=.0,a=0):
    t=obj('Specimen %d'%i,o.data,garden,((i%6-2.5+x)*2,i*11,(2.5-i//6+z)*2))
    t.scale=(2*size,)*3
    t.rotation_euler.z=a
    return t

def source(n,i):
    return next(o for o in bpy.data.objects if o.name.startswith('%s  %02d'%(n,i)))

for i in range(16):
    # Fixed world sizes for both the close and remote tree representations.
    scale=.762 if i<8 else .712
    place(i,source('TR',i+17+(i==15)),scale,0,-.339)
for i in range(6):
    b=Batch(w.bark,w.pine,w.fir,w.yew,w.alder,w.birch,w.gold)
    m=[1,2,3,3,4,5][i]
    if i<3:
        # Branch starts at the lower edge. The camera looks along the fan.
        d=V((0,0,1))
        for j in range(7):
            p=V((0,0,-.466+.056*j))
            tip=V((rng.uniform(-.119,.12),rng.uniform(-.04,.04),.413-.082*j))
            w.sprays(b,rng,p,tip,d,V((1,0,0)),.52-.021*j,m)
        b.stick(V((0,0,-.483)),V((0,0,.323)),.014,.002,0,7)
    else:
        for j in range(4):
            w.leafy(b,rng,V((rng.uniform(-.132,.132),rng.uniform(-.07,.07),rng.uniform(-.086,.096))),
                    V((.233,.19,.238)),m)
    o=b.finish('Foliage',garden)
    o.location=((16+i)%6*2-5,(16+i)*11,5-(16+i)//6*2)
    o.scale=(2,)*3
for i in range(3):
    place(i+22,source('pendant',i),.53,0,.449,-pi/2)
    for j in range(2):
        place(i+25,source('frond',i+j),.86,0,-.21,i+j*2)
for i in range(4):
    for j in range(7 if i<2 else 4):
        k=3*i+rng.randrange(3) if i<2 else 6+(2*i+j)%4
        size=(2.26 if i<2 else 1.412)*rng.uniform(.63,1.04)
        place(28+i,source('flowers',k),size,rng.uniform(-.213,.213),-.401,rng.random()*tau)
    for j in range(17):
        k=rng.randrange(9) if i<3 else rng.randrange(9,12)
        scale=rng.uniform(.92,1.7) if i<3 else rng.uniform(.74,1.34)
        place(32+i,source('tuft',k),scale,rng.uniform(-.265,.265),-.33+.05*rng.random(),rng.uniform(-1.6,1.6))

world=scene.world=bpy.data.worlds.new('Overcast')
world.use_nodes=True
world.node_tree.nodes.get('Background').inputs[0].default_value=(.75,.812,.874,1)
sun=bpy.data.lights.new('High key','SUN')
sun.energy=3.12
sun.angle=.286
lamp=obj('Sun',sun,garden)
lamp.rotation_euler=V((-.9,.53,-.68)).to_track_quat('-Z','Y').to_euler()
cam=scene.camera=obj('Sheet',bpy.data.cameras.new('Sheet'),garden,(0,-19,0))
cam.rotation_euler.x=pi*.5
cam.data.type='ORTHO'
cam.data.ortho_scale=12.
cam.data.clip_end=640
scene.render.film_transparent=True
scene.render.image_settings.color_mode='RGBA'
scene.render.resolution_x=scene.render.resolution_y=6*720
scene.view_settings.view_transform='Standard'
scene.view_settings.look='None'
scene.view_settings.exposure=-.38
scene.cycles.filter_width=1.
scene.cycles.use_denoising=False
scene.render.filepath=str(HOME/'proofs'/'specimens.png')
bpy.ops.render.render(write_still=True)
