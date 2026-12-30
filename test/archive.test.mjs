import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {MeshoptDecoder} from 'meshoptimizer/decoder';
import {createHash} from 'node:crypto';
import {editions} from '../src/editions.js';

test('Distributable archive has complete meshes and valid alternate index streams',async()=>{
    const base=new Set(),full=new Set();
    await MeshoptDecoder.ready;
    for(const entry of editions.base){
        const content=verify(entry);
        for(const tag of content){
            base.add(tag);
            if(entry[0]==='valley')full.add(tag);
        }
    }
    for(const entry of editions.detail)for(const tag of verify(entry))full.add(tag);
    assert.deepEqual(full,base);
    for(const name of ['keeper','ship','spire','crown','gate','foot','arches','isles',
        'cloud','schist','snow','nursery','columns','ivy','forest','sloop0','sloop1',
        ...Array.from({length:6},(_,i)=>'block'+i),...Array.from({length:9},(_,i)=>'snow'+i)])
        assert.ok(base.has(name),name);
});

function verify([id,size,version]){
    const source=readFileSync(new URL('../docs/assets/'+id+'.js',import.meta.url),'utf8');
    const prefix='globalThis.TIDEMARK_'+id+'="';
    assert.equal(source.length,size);
    assert.equal(createHash('sha256').update(source).digest('hex').slice(0,12),version);
    assert.ok(source.startsWith(prefix));
    const data=gunzipSync(Buffer.from(source.slice(prefix.length,source.lastIndexOf('"')),'base64'));
    const start=data.readUInt32LE(0)+4;
    const directory=JSON.parse(data.subarray(4,start).toString('utf8'));
    const names=new Set(directory.map(e=>e.tag));
    assert.equal(names.size,directory.length);
    function bytes([offset,length]){
        assert.ok(offset>=0 && length>0 && start+offset+length<=data.length);
        return data.subarray(start+offset,start+offset+length);
    }
    function checkIndices(range,n,limit){
        assert.equal(n%3,0);
        const indices=new Uint32Array(n);
        MeshoptDecoder.decodeIndexBuffer(new Uint8Array(indices.buffer),n,4,bytes(range));
        for(let i=0;i<indices.length;i++)if(indices[i]>=limit)assert.fail('mesh index out of bounds');
    }
    for(const item of directory){
        if(!item.vb){
            const payload=bytes(item.data);
            if(item.type==='image')assert.equal(payload.subarray(8,12).toString('ascii'),'WEBP');
            continue;
        }
        const {count,stride}=item;
        const vertices=new Uint8Array(count*stride);
        MeshoptDecoder.decodeVertexBuffer(vertices,count,stride,bytes(item.vb));
        if(item.tag==='keeper')for(let i=0;i<vertices.length;i+=stride){
            assert.ok(vertices[i+10]<14 && vertices[i+11]<14,'missing bone');
            assert.ok(vertices[i+6]<15,'missing colour');
        }
        checkIndices(item.ib,item.indices,count);
        if(item.lod){
            assert.ok(item.lod.count<item.indices);
            checkIndices(item.lod.data,item.lod.count,count);
        }
    }
    return names;
}
