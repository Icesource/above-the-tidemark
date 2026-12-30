import * as T from 'three';
import {paths} from './land.js';
import {Stonework,above,v,ray,east,north,up} from './stonework.js';
import {lantern} from './courts.js';
import {shadows} from './light.js';

// Red silk is reserved for the lights on the old post road. Stand them on
// the far side of the junctions so the correct path can be read from afar.
const bends=[10,22,42,58,77,97,111,131,150,170,187,203,222,236,250,265];
export function marks(world,field){
    const road=paths[2][1],result=[];
    for(const i of bends){
        let found=false;
        for(const offset of [0,1,-1,2,-2]) {
            const j=i+offset;
            const [px,py]=road[j],[u,w]=road[j+1];
            const yaw=Math.atan2(w-py,u-px);
            for(const sign of [-1,1]){
                const x=px-sign*Math.sin(yaw)*2.12;
                const y=py+sign*Math.cos(yaw)*2.12;
                const z=world.land.sample(x,y);
                if(world.land.road(x,y)<1.186 || world.resolve(x,y,z+.23,.566,true))continue;
                result.push(v(x,y,z));
                world.disk(x,y,.278,z+2.644);
                field.stamp(x,y,.714,z+1.93,.473);
                found=true;break;
            }
            if(found)break;
        }
    }
    return result;
}

export function lights(r,mat,world,field){
    const b=new Stonework(87216);
    const poles=marks(world,field),cloth=[],uv=[],indices=[];
    for(const p of poles){
        b.lathe(p,[[-.55,.283],[0,.279],[.16,.306],[.227,.281],[.3,.207],[.389,.199],[.437,.211],
            [.484,.162],[.536,.113],[1.327,.079],[1.376,.116],[1.461,.091],[1.49,.21]],
            [0,2,1,6,0,6,5,11,14,5,6,5],8);
        for(let i=0;i<4;i++){
            const a=i*Math.PI*.5+.317;
            b.rod(ray(a,.124,.516).add(p),ray(a,.084,1.31).add(p),.014,6,5);
        }
        lantern(b,above(p,1.504),.922);
        const hub=above(p,2.973);
        b.rod(above(p,2.582),above(p,3.376),.039,6,7,.011);
        b.ring(hub,east,up,.214,.029,5,20,5);
        b.ring(hub,north,up,.193,.015,6,20,5);
        b.orb(hub,.081,8,7);
        // Two tapering streamers, one split and one narrow.
        for(let side=0;side<2;side++){
            const start=cloth.length/3;
            const height=side?2.798:2.949;
            const length=side?.886:1.393, width=side?.14:.268;
            for(let i=0;i<=20;i++)for(let j=0;j<=4;j++) {
                const f=i/20,t=j/4;
                const x=-length*f+Math.max(0,1-Math.abs(t-.5)*2)*.24*f**4;
                cloth.push(p.x+x,p.y+.107*side,p.z+height+(t-.5)*width-.473*f-.24*side*f);
                uv.push(f,t);
                if(!i || !j)continue;
                const k=start+i*5+j;
                indices.push(k-6,k-5,k,k-6,k,k-1);
            }
        }
    }
    b.mesh(r,mat,'系红绸的路灯 · Post road',false);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(cloth,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);
    const m=r.shader(/* glsl */`
        varying vec2 vUv;
        varying vec3 vPos;
        void main(){
            vPos=position;vUv=uv;
            float t=uv.x;
            float curl=dot(position,vec3(.39,.21,.9))+t*6.8-uTime*4.186;
            vPos.y+=.286*t*sin(curl)+.147*t*wind(position.xy)+.32*t;
            vPos.z+=t*(.167*sin(curl*1.217)+.097*sin(curl*2.08)+.003*uv.y);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,shadows+/* glsl */`
        varying vec2 vUv;
        varying vec3 vPos;
        void main(){
            vec3 n=faceNormal(vPos);
            if(distance(cameraPosition,vPos)<1.213+dither()*.65)discard;
            float light=shade(vPos,n,.694);
            float border=min(min(vUv.y,1.-vUv.y),1.-vUv.x);
            vec3 tint=mix(vec3(.683,.012,.003),vec3(.971,.591,.16),1.-smoothstep(.007,.036,abs(border-.064)));
            vec3 rgb=lightSurface(tint,n,vPos,0.,.97,light)+tint*(.193+.67*light*abs(dot(n,uSun)));
            gl_FragColor=paint(vPos,rgb);
        }`);
    r.add(new T.Mesh(g,m),false);
}
