import * as T from 'three';
import {editions} from './editions.js';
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
    if(item.lod){
        const low=new Uint32Array(item.lod.count),coarse=new T.BufferGeometry();
        MeshoptDecoder.decodeIndexBuffer(new Uint8Array(low.buffer),low.length,4,read(item.lod.data));
        coarse.setIndex(new T.BufferAttribute(count<=65534?new Uint16Array(low):low,1));
        for(const [key,value] of Object.entries(g.attributes))coarse.setAttribute(key,value);
        coarse.boundingSphere=g.boundingSphere;
        coarse.name=item.tag+' · distant';
        g.userData.distant=coarse;
    }
    return g;
}

async function unpack(compressed) {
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
    for(let i=0;i<entries.length;i++){
        const entry=entries[i];
        if(!entry.vb)continue;
        bundle[entry.tag]=decode(entry,read);
    }
    await Promise.all(textures);
    return bundle;
}

const disk=()=>location.protocol==='file:' || globalThis.TIDEMARK_EMBEDDED===true;

// File URLs use local script tags. All network payloads are read as plain
// data, validated for completeness and streamed without evaluating scripts.
async function load([id,length,version],update){
    const src='./assets/'+id+'.js';
    const name='TIDEMARK_'+id;
    let encoded;
    if(globalThis.TIDEMARK_EMBEDDED===true){
        encoded=globalThis[name];
        delete globalThis[name];
    }else if(disk()){
        const tag=document.createElement('script');
        tag.src=src;
        try{
            await new Promise((ok,fail)=>{
                tag.onload=ok;
                tag.onerror=()=>fail(Error('找不到山谷资源。请将离线包完整解压后再打开。'));
                document.head.append(tag);
            });
            encoded=globalThis[name];
        }finally{
            tag.remove();
            delete globalThis[name];
        }
    }else{
        const ctrl=new AbortController();
        let timer;
        const keepAlive=()=>{
            clearTimeout(timer);
            timer=setTimeout(()=>ctrl.abort(),24000);
        };
        let data='';
        try{
            keepAlive();
            const r=await fetch(src+'?v='+version,{signal:ctrl.signal});
            if(!r.ok)throw Error('暂时无法下载山谷资源，请稍后重试。');
            if(r.body){
                const reader=r.body.getReader(),utf8=new TextDecoder();
                for(;;){
                    const {done,value}=await reader.read();
                    if(done)break;
                    keepAlive();
                    data+=utf8.decode(value,{stream:true});
                    update(data.length);
                }
                data+=utf8.decode();
            }else data=await r.text();
        }finally{clearTimeout(timer);}
        const prefix='globalThis.'+name+'="';
        if(!data.startsWith(prefix)||data.length!==length)
            throw Error('山谷资源不完整，请检查网络后刷新页面。');
        encoded=data.slice(prefix.length,data.lastIndexOf('"'));
    }
    if(!encoded)throw Error('未能载入山谷资源，请重新解压离线包。');
    update(length);
    return unpack(fromBase64(encoded));
}

function measure(list,progress){
    const total=list.reduce((s,p)=>s+p[1],0),done=new Map();
    return item=>async()=>{
        for(let attempt=0;;attempt++){
            try{
                return await load(item,received=>{
                    done.set(item,Math.max(done.get(item)||0,received));
                    let sum=0;
                    for(const n of done.values())sum+=n;
                    progress(sum/total,sum/1000000);
                });
            }catch(err){
                if(disk()||attempt>=1)throw err;
                await new Promise(resolve=>setTimeout(resolve,815));
            }
        }
    };
}

export async function archive(progress) {
    if(!('DecompressionStream' in globalThis))throw Error('浏览器太旧，请使用较新版的 Chrome、Safari、Firefox 或 Edge。');
    // On disk, jump straight to the full edition. "valley" contains shared
    // placements, flowers, loose stone and the small boats in both versions.
    const files=disk()?[...editions.base.filter(([id])=>id==='valley'),...editions.detail]:editions.base;
    const task=measure(files,(f,mb)=>progress(.074+.407*f,'正在载入群山　'+mb.toFixed(1)+' MB'));
    const layers=await Promise.all(files.map(f=>task(f)()));
    progress(.55);
    return Object.assign({},...layers);
}

// The second pass never touches the terrain, colliders, skeleton or input.
// Failure to load a detail package leaves the entire walk available.
export async function stream(upgrade,progress,pending=editions.detail){
    if(disk())return [];
    const files=[...pending],missed=[];
    const task=measure(files,progress);
    async function worker(){
        while(files.length){
            const item=files.shift();
            try{
                const part=await task(item)();
                await new Promise(resolve=>requestAnimationFrame(resolve));
                upgrade(part);
            }catch(error){
                console.warn('未载入高清资源 '+item[0],error);
                missed.push(item);
            }
        }
    }
    await Promise.all([worker(),worker(),worker()]);
    return missed;
}
