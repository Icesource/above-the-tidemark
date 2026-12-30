import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from kit import *
import light, land
import instances
if on('AIR'):
    import air
    air.weather()
    if on('RAYS'):air.rays()
    if on('LAKEMIST'):air.inversion()


land.basin()
if on('SHELVES') and on('FOREST'):
    import shelves
    shelves.grow()
land.meadow()
if on('FIELD'):
    import botany
    botany.populate()
if on('GATE'):
    import relics
    relics.build()
    if on('CANOPY'):relics.shadow()
import meridian
meridian.ring()
if on('CATWALK'):
    import graduations
    graduations.galleries()
meridian.spire()
if on('OBS'):
    import observatory
    observatory.build()
meridian.fracture()
meridian.podium()
if on('BRIDGE'):
    import causeway
    causeway.build()
import pilgrim
pilgrim.build()
import tide
if on('BOATS'):tide.boats()
if on('ECHO','0'):tide.echo()
if on('BIRDS'):
    import terns
    terns.migration()
instances.exclude_library()
if on('GRADE'):
    import finish
    finish.grade()
if on('STAGE','0'):
    import stage
    stage.stage()
    if on('PORTRAIT'):
        import zenith
        zenith.prepare()
    if on('PASSAGE'):
        import passage
        passage.prepare()
log('Scene ready')
if on('SAVE','0'):
    bpy.ops.wm.save_as_mainfile(filepath=str(HOME/'proofs'/(tag+'.blend')),compress=True,relative_remap=False)
if on('RENDER'):
    scene.render.filepath=str(HOME/'proofs'/(tag+'.png'))
    bpy.ops.render.render(write_still=True)
    log('Ready',scene.render.filepath)
