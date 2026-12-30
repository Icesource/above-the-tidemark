import * as T from 'three';
import {TAU, random, noise, ridge} from './common.js';

function snow(r,assets) {
    const m=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            vPos=(modelMatrix*vec4(position,1.)).xyz;
            vUv=uv;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        uniform sampler2D uSnow;
        void main(){
            vec3 p=vPos;
            vec3 tex=texture2D(uSnow,vUv).rgb;
            float light=mix(tex.g,tex.b,uLate);
            vec3 q=texture2D(uStone,(p.xy*.45+p.z*vec2(.121,.33))*.008).rgb;
            float drift=smoothstep(.04,.93,tex.r+.514*(q.r-.5));
            vec3 snow=mix(vec3(.107,.112,.129),vec3(.967,1.,1.02),drift);
            vec3 ambient=mix(vec3(.197,.339,.606),vec3(.114,.112,.195),uLate);
            vec3 col=snow*(ambient+sunshine()*(light*.813))*(.51+.91*q.r);
            float slope=1.-smoothstep(395.,1320.,p.z);
            col=mix(col,vec3(.034,.079,.077)+col*.78,slope);
            gl_FragColor=paint(p,col);
        }`,{uSnow:{value:assets.snow}});
    for(let i=0;i<9;i++){
        const ridge=r.add(new T.Mesh(assets['snow'+i],m));
        if(i===5||i===6||i===1||i===4) {
            for(const a of [-1.132,-2.31,1.3,2.682]){
                const copy=r.add(new T.Mesh(ridge.geometry,m));
                copy.rotation.z=a;
                copy.position.y=1327;
                copy.scale.setScalar(i===5?.77:.95);
                copy.scale.z*=1+.18*Math.sin(a);
            }
        }
    }
}

export function instances(geom,arrays){
    const g=new T.InstancedBufferGeometry();
    g.index=geom.index;
    for(const [name,attr] of Object.entries(geom.attributes))g.setAttribute(name,attr);
    let count=0;
    for(const [name,[width,data]] of Object.entries(arrays)){
        g.setAttribute(name,new T.InstancedBufferAttribute(data instanceof Float32Array ? data : new Float32Array(data),width));
        count=data.length/width;
    }
    g.instanceCount=count;
    return g;
}

function read(bytes,rock) {
    const ns=new Uint16Array(bytes.buffer);
    const origin=[],size=[];
    for(let i=0;i<bytes.length;i+=12){
        const j=i>>1;
        const x=ns[j]/11-3000,y=ns[j+1]/15,z=ns[j+2]/104-100;
        const w=bytes[i+6]*(rock?.25:.14),l=bytes[i+7]*(rock?.25:.14),h=bytes[i+8]*(rock?1.125:.14);
        const yaw=bytes[i+9]*TAU/255,tilt=(bytes[i+11]/255-.5)*.5;
        origin.push(x,y,z,rock?yaw:bytes[i+10]%16);
        size.push(w,rock?l:yaw,h,tilt);
    }
    return {origin:[4,origin],growth:[4,size]};
}

const cliffFragment=/* glsl */`
    varying vec3 vPos;
    varying vec3 vLight;
    #ifdef SMOOTHED
    varying vec3 vNormal;
    #endif
    void main() {
        vec3 p=vPos;
        vec3 n=faceNormal(p);
        #ifdef SMOOTHED
        n=normalize(vNormal+.216*n);
        #endif
        vec3 macro=mineral(p*vec3(.008,.008,.003),n);
        vec3 cracks=mineral(p*vec3(.044,.045,.0137),n);
        vec3 fine=mineral(p*.23,n);
        float strata=.5+.5*sin(p.z*1.52+macro.g*12.+cracks.r*4.);
        float f=(cracks.g*.528+cracks.r*.416+macro.g*.431+fine.r*.184+strata*.065);
        vec3 c=mix(vec3(.037,.045,.042),vec3(.32,.276,.198),sat(1.34*f-.621));
        float grass=smoothstep(.937,1.37,.594*n.z+.48*macro.r+.382*cracks.g+.36*fine.g);
        c=mix(c,mix(vec3(.014,.036,.012),vec3(.103,.111,.022),macro.g),grass);
        c*=.482+.75*cracks.r+.23*fine.b;
        float ao=.21+.79*vLight.x;
        float sun=.117+.844*mix(vLight.y,vLight.z,uLate);
        float cloud=smoothstep(.178,.737,.71*macro.g+.26*macro.r+.15);
        n=relief(p,n,macro.r*5.2+cracks.r*1.31+fine.r*.208);
        vec3 rgb=lightSurface(c,n,p,.0,ao,sun*cloud);
        float darken=mix(.37,1.,smoothstep(-86.,168.,p.z));
        rgb*=darken;
        gl_FragColor=paint(p,rgb);
    }`;

function headlands(r,a) {
    const base=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec3 vLight;
        attribute vec4 patina;
        void main(){
            vPos=(modelMatrix*vec4(position,1.)).xyz;
            vLight=patina.rgb/255.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,cliffFragment);
    r.add(new T.Mesh(a.isles,base));
    const pillars=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec3 vLight;
        attribute vec4 origin,growth;
        void main(){
            vec3 p=position*growth.xyz;
            p.x+=growth.w*p.z;
            p.xy=rotate2(origin.w)*p.xy;
            vPos=origin.xyz+p;
            vLight=vec3(.51+.36*(1.+position.z),.49+.42*(1.+position.z),.9);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,cliffFragment);
    const randomize=random(234);
    const xyz=[],idx=[];
    const sides=7;
    for(let j=0;j<3;j++){
        for(let i=0;i<sides;i++){
            const t=i*TAU/sides+.117;
            const size=(j===2?.385:.502)*randomize(.857,1.209);
            const z=j===0?-1:j===1?randomize(-.081,-.024):randomize(-.028,.018);
            xyz.push(Math.cos(t)*size,Math.sin(t)*size,z);
            if(j===0)continue;
            const a=j*sides+i,b=j*sides+(i+1)%sides;
            idx.push(a-sides,b-sides,b,b,a,a-sides);
            if(j===2 && i>0 && i<sides-1)idx.push(j*sides,a,b);
        }
    }
    const p=new T.BufferGeometry();
    p.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    p.setIndex(idx);
    const cliffs=r.add(new T.Mesh(instances(p,read(a.columns,true)),pillars));
    cliffs.frustumCulled=false;
}

export const leaves=/* glsl */`
    vec4 leafSample(vec2 coord) {
        vec4 sampleColor=texture2D(uPlants,coord);
        if(sampleColor.a<.32)discard;
        sampleColor.rgb=sampleColor.rgb*sampleColor.rgb;
        return sampleColor;
    }`;

export function distantForest(r,trees) {
    const mat=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec2 vColor;
        attribute vec4 origin,growth;
        void main(){
            float id=origin.w;
            float scale=id<7.5?.762:.712;
            vec2 side=normalize((viewMatrix[0].xx*vec2(1.,.0)+vec2(0.,viewMatrix[1].x)));
            vPos=origin.xyz;
            float z=(position.y+.339)/scale;
            vPos.xy+=side*position.x*growth.x/scale+vec2(z*growth.w*growth.z,.0);
            vPos.z+=z*growth.z;
            vUv=(vec2(mod(id,6.),floor(id/6.))+(vec2(uv.x,1.-uv.y)-.5)*.989+.5)/6.;
            vColor=vec2(.65+.19*sin(growth.y)+.22*z,position.x);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,leaves+/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec2 vColor;
        void main(){
            vec3 green=leafSample(vUv).rgb;
            float lit=sat(.49+vColor.y*1.18);
            vec3 light=mix(vec3(.25,.39,.39),vec3(.14,.135,.17),uLate);
            light+=sunshine()*.35*lit*mix(.28,1.,smoothstep(-75.,219.,vPos.z));
            vec3 col=green*light*vColor.x;
            gl_FragColor=paint(vPos,col);
        }`);
    const geometry=instances(new T.PlaneGeometry(1,1),trees);
    const mesh=r.add(new T.Mesh(geometry,mat));
    mesh.frustumCulled=false;
    mesh.renderOrder=5;
    return mesh;
}
export function range(r,a){
    rim(r);
    snow(r,a);
    headlands(r,a);
    distantForest(r,read(a.forest,false));
}

// The still-life cameras looked north. Enclose the opposite side of the
// valley with eroded ridges, visible from the ship and the high gallery.
function rim(r){
    const material=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec3 vLight;
        varying vec3 vNormal;
        void main(){
            vPos=position;
            vNormal=normal;
            vLight=vec3(.78,.89,.86);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,cliffFragment,{},{defines:{SMOOTHED:1}});
    const cap=r.shader(/* glsl */`
        varying vec3 vPos;
        varying vec3 vNormal;
        void main(){
            vPos=position;
            vNormal=normal;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,/* glsl */`
        varying vec3 vPos;
        varying vec3 vNormal;
        void main(){
            vec3 p=vPos;
            vec3 n=normalize(vNormal+.081*faceNormal(p));
            vec3 macro=mineral(p*.0056,n);
            vec3 rock=mineral(p*vec3(.019,.023,.009),n);
            n=relief(p,n,macro.r*14.+rock.r*5.7);
            float sun=sat(dot(n,uSun)*1.31);
            float coverage=p.z*.00137+n.z+rock.g*.51+macro.g*.57;
            float snow=smoothstep(2.04,2.38,coverage);
            float dark=smoothstep(.03,.94,n.z)*(1.-smoothstep(123.,721.,p.z));
            vec3 c=mix(vec3(.157,.17,.184),vec3(.022,.069,.051),dark);
            c=mix(c,vec3(.829,.86,.873),snow);
            c*=skyLight(n)+sun*sunshine()*.658;
            c*=.477+.68*rock.r+.438*macro.g;
            gl_FragColor=paint(p,c);
        }`);
    const masses=[
        [-832,-1427,2069,1048,734,.217],[1468,-1036,1719,1091,673,-.193],
        [1564,523,861,1784,516,.489],[-1493,644,941,1796,507,-.278],
        [3161,2150,1621,2595,961,.18],[-3260,1706,1613,2508,1066,-.256],
        [461,-2456,2542,1359,1437,-.015],[-2265,-1679,1993,1853,1569,.37],
        [-298,-336,521,258,263,.219],[173,-355,471,244,197,-.337],
        [363,64,174,382,218,.019],[-438,71,237,461,304,-.279],
        [-327,338,96,189,136,.367],[674,75,268,599,307,-.46],
        [1134,1365,463,749,456,.064],[-1208,1538,564,887,393,-.24]
    ];
    const remote=[],styles=[],rng=random(7660);
    for(const [i,[ox,oy,rx,ry,h,theta]] of masses.entries()){
        const c=Math.cos(theta),s=Math.sin(theta);
        const size=i<8?137:78;
        const g=new T.PlaneGeometry(2,2,size-1,size-1);
        const p=g.attributes.position;
        for(let j=0;j<p.count;j++){
            const x=p.getX(j),y=p.getY(j);
            const base=1.-Math.sqrt(x*x+y*y);
            const a=x*2.19+i*12.49+noise(x*3.18,y*3.89)*.317;
            const b=y*2.51+17.81+noise(x*1.98+41,y*3.59)*.236;
            let density=.0,amplitude=.56,scale=1;
            for(let k=0;k<6;k++){
                const v=noise(a*scale+64.1*k,b*scale);
                density+=amplitude*(.59-Math.abs(v));
                scale*=2.147;amplitude*=.576;
            }
            const height=h*(base*(.743+density*.776)+.124*ridge(a*1.69,b*1.69)+
                .023*noise(a*12.261,b*7.962)-.118);
            const px=ox+x*rx*c-y*ry*s,py=oy+x*rx*s+y*ry*c;
            const z=height-Math.max(0,.075-base)*h*2.6-22.;
            p.setXYZ(j,px,py,z);
        }
        const idx=g.index.array;
        const tris=[];
        for(let j=0;j<idx.length;j+=3){
            const low=Math.max(p.getZ(idx[j]),p.getZ(idx[j+1]),p.getZ(idx[j+2]));
            if(low<-87.)continue;
            tris.push(idx[j],idx[j+1],idx[j+2]);
            if(i<8 || low>h*.87 || rng()>.269)continue;
            const a=idx[j],b=idx[j+1],c=idx[j+2];
            if(p.getZ(a)<-74. || Math.abs(p.getZ(b)-p.getZ(a))>Math.max(3,rx*.043))continue;
            const fir=rng()<.73,scale=fir?rng(8.7,22.):rng(6.,13.);
            remote.push(p.getX(a),p.getY(a),p.getZ(a)-.36,Math.floor(rng(fir?0:8,fir?8:16)));
            styles.push(scale*rng(.83,1.14),rng(0,TAU),scale,0);
        }
        g.setIndex(tris);
        g.computeVertexNormals();
        g.computeBoundingSphere();
        r.add(new T.Mesh(g,i<8?cap:material));
    }
    distantForest(r,{origin:[4,remote],growth:[4,styles]});
}
