// Convert the offline light bake to compact, indexed WebGL meshes.
// The final archive uses a regular script so it also opens over file://.
import { readFileSync as read, writeFileSync as write, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { MeshoptEncoder as encoder, MeshoptSimplifier as simplify } from 'meshoptimizer';
await Promise.all([encoder.ready,simplify.ready]);
const path='proofs/baked/';
const blobs=[],directory=[];
let total=0;
function add(data){
    const range=[total,data.byteLength];
    blobs.push(Buffer.from(data)); total+=data.byteLength;
    return range;
}
for(const file of readdirSync(path).sort()){
    if(file.endsWith('.webp')){
        const tag=file.split('.')[0];
        directory.push({type:'image',tag,data:add(read(path+file))});
        continue;
    }
    if(file.endsWith('.bytes')){
        directory.push({type:'bytes',tag:file.split('.')[0],data:add(read(path+file))});
        continue;
    }
    if(!file.endsWith('.json'))continue;
    const {tag,type,verts,tri,bytes,target}=JSON.parse(read(path+file));
    const r=read(path+tag+'.raw');
    const xyz=new Float32Array(r.buffer,r.byteOffset,verts*3);
    let idx=new Uint32Array(r.buffer,r.byteOffset+verts*12,tri*3);
    const props=new Uint8Array(r.buffer,r.byteOffset+(verts+tri)*12,verts*bytes);
    if(target<1){
        const flags=['Permissive','Prune'];
        const tolerance=tag==='gate'?.00081:tag==='ship'?.00065:type==='stem'?.029:type==='sloop'?.008:.00125;
        [idx]=simplify.simplify(idx,xyz,3,3*Math.round(tri*target),tolerance,flags);
    }
    // Alternate index streams share all vertex data and materials. They are
    // used for reflections, distant meshes and the lighter graphics presets.
    const fraction=({arches:.26,foot:.23,gate:.25,ship:.22,keeper:.52,spire:.181,crown:.234,
                    snow5:.282,isles:.54})[tag];
    let simplified;
    if(fraction){
        const error=tag==='keeper'?.0023:tag==='snow5'?.0018:.0061;
        [simplified]=simplify.simplify(idx,xyz,3,3*Math.round(idx.length/3*fraction),error,['Permissive','Prune']);
    }
    const [order,count]=encoder.reorderMesh(idx,true,true);
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(let i=0;i<xyz.length;i++){
        const d=i%3;
        lo[d]=Math.min(lo[d],xyz[i]);hi[d]=Math.max(hi[d],xyz[i]);
    }
    const span=lo.map((a,i)=>Math.max(hi[i]-a,.0001));
    const stride=(bytes+9)&~3;
    const xyz16=new Uint16Array(count*stride/2);
    const dst=new Uint8Array(xyz16.buffer);
    for(let i=0;i<verts;i++){
        const o=order[i];
        if(o>=count)continue;
        for(let axis=0;axis<3;axis++)xyz16[o*stride/2+axis]=Math.round(65535*(xyz[i*3+axis]-lo[axis])/span[axis]);
        for(let k=0;k<bytes;k++)dst[o*stride+6+k]=props[i*bytes+k];
    }
    const vb=encoder.encodeVertexBufferLevel(dst,count,stride,3,0);
    const ib=encoder.encodeIndexBuffer(new Uint8Array(idx.buffer,idx.byteOffset,idx.byteLength),idx.length,4);
    console.log(tag.padEnd(12),String(tri).padStart(8),'→',String(idx.length/3).padStart(8),String(count).padStart(8),'vertices',Math.round((ib.length+vb.length)/1024)+' KiB');
    const item={tag,type,lo,span,stride,bytes,count,indices:idx.length,vb:add(vb),ib:add(ib)};
    if(simplified){
        for(let i=0;i<simplified.length;i++){
            simplified[i]=order[simplified[i]];
            if(simplified[i]>=count)throw Error('Invalid coarse mesh for '+tag);
        }
        const small=encoder.encodeIndexBuffer(new Uint8Array(simplified.buffer,simplified.byteOffset,simplified.byteLength),simplified.length,4);
        item.lod={count:simplified.length,data:add(small)};
        console.log('    ↳ low',simplified.length/3,Math.round(small.length/1024)+' KiB');
    }
    directory.push(item);
}
const json=Buffer.from(JSON.stringify(directory));
const header=Buffer.alloc(4);
header.writeUInt32LE(json.length);
const payload=gzipSync(Buffer.concat([header,json,...blobs]),{level:9});
console.log('Packed',payload.length,'bytes');
write('docs/assets/valley.js','globalThis.TIDEMARK_DATA="'+payload.toString('base64')+'";\n');
