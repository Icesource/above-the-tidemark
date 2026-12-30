"""First-pass texture atlas for streaming on slow networks."""
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]/'proofs'
mini=root/'small'
mini.mkdir(exist_ok=True)
for key,width,q in [('cloud',2048,79),('nursery',1536,81),('snow',896,83),('schist',512,86)]:
    path=root/'baked'/(key+'.webp')
    with Image.open(path) as texture:
        small=texture.resize((width,width*texture.height//texture.width),Image.Resampling.LANCZOS)
        small.save(mini/path.name,method=6,quality=q,alpha_quality=68)
        print(key,small.size,(mini/path.name).stat().st_size)
