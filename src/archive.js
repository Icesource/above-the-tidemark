import * as T from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';

function fromBase64(s) {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
    const str=atob(s);
    const a=new Uint8Array(str.length);
    for(let i=0;i<a.length;i++)a[i]=str.charCodeAt(i);
    return a;
}
async function bitmap(data) {
    const blob=new Blob([data],{type:'image/webp'});
    let bmp;
    try {
        bmp=await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'});
    } catch {
        const image=new Image();
        const url=URL.createObjectURL(blob);
        image.src=url;
        try {await image.decode();bmp=image;} finally {URL.revokeObjectURL(url);}
    }
    const tx=new T.Texture(bmp);
    tx.flipY=false;
    tx.wrapS=tx.wrapT=T.RepeatWrapping;
    tx.needsUpdate=true;
    return tx;
}
function decode(item,read) {
    const {lo,span,stride,indices,count,bytes,type}=item;
    const all=new Uint8Array(count*stride),idx=new Uint32Array(indices);
    MeshoptDecoder.decodeVertexBuffer(all,count,stride,read(item.vb));
    MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer),indices,4,read(item.ib));
    const q=new Uint16Array(all.buffer);
    const positions=new Float32Array(count*3);
    const props=type==='glacier'?new Uint16Array(count*2):new Uint8Array(count*bytes);
    for(let i=0,d=0;i<count;i++,d+=stride){
        for(let k=0;k<3;k++)positions[i*3+k]=lo[k]+span[k]*q[(d>>1)+k]/65535;
        if(type==='glacier'){
            props[2*i]=q[(d>>1)+3];props[2*i+1]=q[(d>>1)+4];
        } else {
            for(let k=0;k<bytes;k++)props[bytes*i+k]=all[d+6+k];
        }
    }
    const g=new T.BufferGeometry();
    g.setIndex(new T.BufferAttribute(count<=65534?new Uint16Array(idx):idx,1));
    g.setAttribute('position',new T.BufferAttribute(positions,3));
    if(type==='glacier')g.setAttribute('uv',new T.BufferAttribute(props,2,true));
    else if(type==='keeper'){
        const data=new T.InterleavedBuffer(props,8);
        g.setAttribute('dye',new T.InterleavedBufferAttribute(data,4,0));
        g.setAttribute('bind',new T.InterleavedBufferAttribute(data,4,4));
    } else g.setAttribute('patina',new T.BufferAttribute(props,4));
    g.computeBoundingSphere();
    g.name=item.tag;
    return g;
}

export async function archive(progress) {
    if (!globalThis.TIDEMARK_DATA) throw Error('未能载入山谷资源，请检查网络或重新解压离线包。');
    if(!('DecompressionStream' in globalThis))throw Error('浏览器太旧，请使用较新版的 Chrome、Safari、Firefox 或 Edge。');
    const compressed=fromBase64(globalThis.TIDEMARK_DATA);
    delete globalThis.TIDEMARK_DATA;
    const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    const start=new DataView(bytes.buffer).getUint32(0,true)+4;
    const entries=JSON.parse(new TextDecoder().decode(bytes.subarray(4,start)));
    const read=([pos,length])=>bytes.subarray(start+pos,start+pos+length);
    const bundle={};
    const textures=[];
    for(const entry of entries){
        if(entry.type==='image')textures.push(bitmap(read(entry.data)).then(t=>{
            t.name=entry.tag;
            if(entry.tag==='cloud')t.wrapT=T.ClampToEdgeWrapping;
            if(entry.tag==='schist')t.anisotropy=4;
            bundle[entry.tag]=t;
        }));
        else if(entry.type==='bytes')bundle[entry.tag]=read(entry.data).slice();
    }
    await MeshoptDecoder.ready;
    progress(.23);
    for(let i=0;i<entries.length;i++){
        const entry=entries[i];
        if(!entry.vb)continue;
        bundle[entry.tag]=decode(entry,read);
        if(i%5===0)progress(.23+.23*i/entries.length);
    }
    await Promise.all(textures);
    progress(.5);
    return bundle;
}
