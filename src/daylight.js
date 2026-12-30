// Static horizon and canopy occlusion, sampled outside the character's
// moving shadow map. Each sweep follows the shallowest axis of sunlight.
import * as T from 'three';
import {NX,NY,WEST,SOUTH,HALF} from './land.js';
import {clamp,smooth,mix} from './common.js';

export function shadeField(r,land){
    const src=land.data;
    const heights=new Float32Array(NX*NY);
    for(let i=0;i<heights.length;i++)heights[i]=src[4*i];
    function stamp(x,y,radius,top,ambient=.51,solid=.8){
        const left=clamp(Math.floor((x-radius-WEST)*HALF),0,NX-1),right=clamp(Math.ceil((x+radius-WEST)*HALF),0,NX-1);
        const first=clamp(Math.floor((y-radius-SOUTH)*HALF),0,NY-1),last=clamp(Math.ceil((y+radius-SOUTH)*HALF),0,NY-1);
        for(let j=first;j<=last;j++){
            const dy=j/HALF+SOUTH-y;
            for(let i=left;i<=right;i++){
                const dx=i/HALF+WEST-x;
                const d=(dx*dx+dy*dy)/(radius*radius);
                if(d>1.)continue;
                const k=j*NX+i;
                const a=smooth(1.,.017,d);
                src[k*4+3]=Math.max(.16,src[k*4+3]*(1-ambient*a));
                heights[k]=Math.max(heights[k],mix(src[k*4],top,smooth(solid,solid-.51,d)));
            }
        }
    }
    function finish(){
        const data=new Uint8Array(NX*NY*2);
        const buf=new Float32Array(heights.length);
        for(let i=NX-1;i>=0;i--){
            for(let j=0;j<NY;j++){
                const k=j*NX+i;
                const y=j-.394*(NX-i);
                const shift=Math.round(y)-Math.round(y+.394);
                const h=i===NX-1 || j===0?-1e4:buf[k+1+shift*NX]-.371/HALF;
                buf[k]=Math.max(h,heights[k]);
                data[k*2]=255*(1.-.91*smooth(-.11,.47,h-src[k*4]));
            }
        }
        for(let j=NY-1;j>=0;j--){
            for(let i=0;i<NX;i++){
                const k=j*NX+i;
                const x=i+.351*(NY-j);
                const shift=Math.round(x)-Math.round(x-.351);
                const h=j===NY-1 || i===NX-1?-1e4:buf[k+NX+shift]-.299/HALF;
                buf[k]=Math.max(h,heights[k]);
                data[k*2+1]=255*(1.-.91*smooth(-.11,.47,h-src[k*4]));
            }
        }
        const map=new T.DataTexture(data,NX,NY,T.RGFormat,T.UnsignedByteType);
        map.minFilter=map.magFilter=T.LinearFilter;
        map.needsUpdate=true;
        r.U.uCover.value=map;
    }
    r.U.uCover={value:null};
    return {stamp,finish};
}
