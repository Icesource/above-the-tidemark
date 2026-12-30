// Make a playable, low-bandwidth scene and independent detail packages.
// The web reads the payload as data. File URLs load a classic script per
// package so an extracted download also runs without an HTTP server.
import { readFileSync as read, writeFileSync as write, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { MeshoptEncoder as encoder, MeshoptSimplifier as simplify } from 'meshoptimizer';
await Promise.all([encoder.ready,simplify.ready]);
const path='proofs/baked/';
const packages=new Map();
function bundle(id,detail=false){
    if(packages.has(id))return packages.get(id);
    const blobs=[],directory=[];
    let total=0;
    function add(data){
        const range=[total,data.byteLength];
        blobs.push(Buffer.from(data));total+=data.byteLength;
        return range;
    }
    const result={id,blobs,directory,add,detail};
    packages.set(id,result);
    return result;
}

function pack({tag,type,verts,tri,bytes,target},{add,directory},preview=false){
    const r=read(path+tag+'.raw');
    const xyz=new Float32Array(r.buffer,r.byteOffset,verts*3);
    let idx=new Uint32Array(r.buffer,r.byteOffset+verts*12,tri*3);
    const props=new Uint8Array(r.buffer,r.byteOffset+(verts+tri)*12,verts*bytes);
    function reduce(ratio,error,flags=['Permissive','Prune']){
        const n=3*Math.round(idx.length/3*ratio);
        if(tag!=='keeper')return simplify.simplify(idx,xyz,3,n,error,flags)[0];
        // The narrow metallic hem deforms along with the cloth. Protect
        // every vertex there so that its two ribbons cannot separate.
        const lock=new Uint8Array(verts),normals=new Float32Array(verts*3);
        for(let i=0;i<verts;i++){
            const j=i*bytes,mode=props[j+7];
            if(mode===2 && xyz[i*3+2]<.683)lock[i]=1;
            for(let k=0;k<3;k++)normals[i*3+k]=props[j+1+k]/127.5-1.;
        }
        return simplify.simplifyWithAttributes(idx,xyz,3,normals,3,[.006,.006,.006],lock,n,error,[])[0];
    }
    if(preview){
        const factors={gate:.11,keeper:.247,ship:.108,crown:.041,spire:.054,foot:.069,arches:.064,isles:.282};
        const ratio=factors[tag]??(tag==='snow5'?.139:.31);
        const error=tag==='keeper'?.0063:type==='glacier'?.0021:.014;
        idx=reduce(ratio,error);
    }else if(target<1){
        const flags=['Permissive','Prune'];
        const tolerance=tag==='gate'?.00081:tag==='ship'?.00065:type==='stem'?.029:type==='sloop'?.008:.00125;
        idx=reduce(target,tolerance,flags);
    }
    // Alternate index streams share all vertex data and materials. They are
    // used for reflections, distant meshes and the lighter graphics presets.
    const fraction=({arches:.26,foot:.23,gate:.25,ship:.22,keeper:.52,spire:.181,crown:.234,
                    snow5:.282,isles:.54})[tag];
    let simplified;
    if(!preview && fraction){
        const error=tag==='keeper'?.0023:tag==='snow5'?.0018:.0061;
        simplified=reduce(fraction,error);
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

for(const file of readdirSync(path).sort()){
    const tag=file.split('.')[0];
    if(file.endsWith('.webp')){
        const first=tag==='schist'||tag==='nursery'?'petals':'range';
        for(const [group,dir] of [[bundle(first),'proofs/small/'],[bundle(tag,true),path]]){
            group.directory.push({type:'image',tag,data:group.add(read(dir+file))});
        }
        continue;
    }
    if(file.endsWith('.bytes')){
        const group=bundle('valley');
        group.directory.push({type:'bytes',tag,data:group.add(read(path+file))});
        continue;
    }
    if(!file.endsWith('.json'))continue;
    const source=JSON.parse(read(path+file));
    if(/^(block|sprig|vine|sloop)/.test(tag)){
        pack(source,bundle('valley'));
        continue;
    }
    const first=/^(ship|gate|keeper)$/.test(tag)?'strand':
        /^(snow|isles)/.test(tag)?'range':'meridian';
    const full=/^snow/.test(tag)?'glaciers':({gate:'quay',ship:'quay',foot:'datum',keeper:'traveller',arches:'islets',isles:'islets'})[tag]||tag;
    pack(source,bundle(first),true);
    pack(source,bundle(full,true));
}

const catalog={base:[],detail:[]};
for(const {id,directory,blobs,detail} of packages.values()){
    const json=Buffer.from(JSON.stringify(directory)),header=Buffer.alloc(4);
    header.writeUInt32LE(json.length);
    const payload=gzipSync(Buffer.concat([header,json,...blobs]),{level:9});
    const script='globalThis.TIDEMARK_'+id+'="'+payload.toString('base64')+'";\n';
    const version=createHash('sha256').update(script).digest('hex').slice(0,12);
    write('docs/assets/'+id+'.js',script);
    catalog[detail?'detail':'base'].push([id,script.length,version]);
}
const order=['nursery','schist','traveller','crown','glaciers','datum','snow','spire','cloud','islets','quay'];
catalog.detail.sort(([a],[b])=>order.indexOf(a)-order.indexOf(b));
for(const [kind,files] of Object.entries(catalog)){
    console.log(kind,files.reduce((s,[id,n])=>s+n,0),'bytes',files.map(([id,n])=>id+'='+Math.round(n/1024)+'KiB').join(', '));
}
write('src/editions.js','// Generated by tools/pack.mjs\nexport const editions='+JSON.stringify(catalog,null,2)+';\n');
