// Bring some of the gneiss from the Blender cliffs down to human scale.
// Blocks and loose scree use the same material at different weathering scales.
import * as T from 'three';
import {TAU,random,noise,dist2,mix,clamp,smooth,SEA} from './common.js';
import {paths,PLINTHS} from './land.js';
import {instances} from './range.js';
import {shadows} from './light.js';

const closeToGate=(x,y)=>Math.abs(x)<10 && y>-4 && y<23;
const reserved=(x,y)=>{
    if(closeToGate(x,y) || (Math.abs(x-26)<8.6 && y>233) || dist2(x+76,y-64)<273)return true;
    return PLINTHS.some(([u,v,r])=>dist2(x-u,y-v)<(r+4.4)**2);
};

export function outcrop(world,field) {
    const land=world.land,blocks=[],R=random(2871);
    function block(x,y,s,h,yaw,slant=0) {
        const w=s*R(.576,1.),z=land.sample(x,y)-h*R(.076,.48);
        if(z+h<SEA-.1 || land.road(x,y)<1.76+s*1.27 || reserved(x,y))return;
        if(world.resolve(x,y,z+h*.38,.41,true))return;
        const tone=R(.69,1.31);
        const id=Math.floor(R(0,6));
        blocks.push({id,x,y,z,yaw,s,w,h,tone,slant});
        if(z+h>land.sample(x,y)+.247)
            world.disk(x,y,.887*Math.sqrt(s*w),z+h*.941);
        if(s>.246)field.stamp(x,y,s*1.367,z+h,.67,.67);
    }
    function spur(x,y,s,shore=false) {
        const angle=.329+.86*noise(x*.027,y*.024)+R(-.26,.26);
        const count=R(3,8),slant=R(-.187,.27);
        for(let i=0;i<count;i++) {
            const scale=i?s*R(.22,.91):s;
            const a=(i%2?-1:1)*i*.651*s;
            const u=x+Math.cos(angle)*a+R(-.49,.49)*s;
            const v=y+Math.sin(angle)*a+R(-.49,.49)*s;
            const h=scale*R(.58,1.49)*(shore?.821:1.);
            block(u,v,scale,h,angle+R(-.31,.31),slant);
        }
    }
    for(let i=0;i<1480;i++) {
        const x=R(-183,197),y=R(-153,233);
        const z=land.sample(x,y);
        if(z<SEA-4.9 || reserved(x,y))continue;
        const grade=Math.hypot(...land.gradient(x,y,1.3));
        const talus=smooth(.19,1.26,grade);
        if(R()>.122+.589*talus+.19*noise(x*.071,y*.085))continue;
        const s=(1.+1.89*talus)*R(.282,1.37);
        if(y>0 && y<114 && Math.abs(x)<.68*y+4 && z+s*1.86>-.142*y-1.6)continue;
        spur(x,y,s);
    }
    for(let i=0;i<2800;i++) {
        const x=R(-128,168),y=R(174,280),z=land.sample(x,y);
        if(z<SEA-1.54 || z>SEA+1.47)continue;
        const seam=noise(x*.117,y*.132);
        if(seam<.017)continue;
        const s=R(.112,.693)*(.74+seam);
        if(i%5===0)spur(x,y,s,true);
        else block(x,y,s,s*R(.46,.79),R(0,TAU));
    }
    for(const [x,y,s] of [[-5.8,24.7,.76],[7.34,25.,1.074],[11.3,18.42,.84],[13,233,.729],
        [42,244,1.276],[-7,221,1.72],[-8.23,109.8,1.8],[-32,57,1.8],[-53.8,49,1.5]])spur(x,y,s);
    // The west gallery rests on a cut bank. Run tilted beds continuously
    // around its lip, and let fragments thin out towards the lower woods.
    for(let course=0;course<4;course++){
        for(let y=44+R(0,5);y<87;y+=R(1.13,3.83)){
            const x=-58+2.35*course-.013*(y-62)**2+R(-1.3,1.23);
            const z=land.sample(x,y);
            const g=land.gradient(x,y,2.);
            if(Math.hypot(...g)<.76 || land.road(x,y)<5)continue;
            const angle=Math.atan2(g[0],-g[1])+R(-.26,.26);
            const height=R(2.214,4.62)+course*.492;
            const rad=R(1.248,2.351);
            const top=Math.min(-3.64,z+height*R(.31,.91));
            const lean=R(.13,.41),tone=R(.41,.886);
            for(let j=0;j<6;j++){
                const s=j===0?rad:rad*R(.21,.91);
                const h=j===0?height:height*R(.22,1.13);
                const a=x+(j?R(-.61,1.861):0),b=y+(j?R(-2.54,2.54):0);
                const cap=Math.min(top,land.sample(a,b)+h*.683)+R(-.589,.126);
                blocks.push({id:Math.floor(R(0,6)),x:a,y:b,z:cap-h,yaw:angle+R(-.34,.34),
                    s,w:s*R(.58,1.11),h,tone:tone*R(.66,1.32),slant:lean});
            }
            world.disk(x,y,rad,top);
            field.stamp(x,y,rad*1.74,top,.84,.82);
        }
    }
    return blocks;
}

function gravel(land) {
    const R=random(86137),cells=new Map();
    const cell=10;
    function put(x,y,s,w,h,yaw,tone) {
        const z=land.sample(x,y);
        if(z<SEA-.01 || y>=244 && Math.abs(x-26)<3.12)return;
        for(const [u,v,r] of PLINTHS)if(dist2(x-u,y-v)<(r+.51)**2)return;
        const [dx,dy]=land.gradient(x,y,.31);
        const k=Math.floor(x/cell)+1024*Math.floor(y/cell);
        if(!cells.has(k))cells.set(k,[]);
        cells.get(k).push([x,y,z-h*R(.22,.66),yaw,s,w,h,tone,dx,dy,0,R()]);
    }
    for(const [width,path] of paths){
        for(let i=1;i<path.length;i++){
            const [x0,y0]=path[i-1],[x1,y1]=path[i];
            const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy);
            if(d<.003)continue;
            const a=Math.atan2(dy,dx);
            const density=clamp(.596+.656*noise(x0*.29,y0*.29),.088,1.);
            const n=Math.floor(d*7.3*density+R());
            for(let j=0;j<n;j++){
                const t=R();
                const l=(R()<.5?-1:1)*(R()<.23?R(.0,.63):R(.56,1.18))*width;
                const x=mix(x0,x1,t)-l*dy/d,y=mix(y0,y1,t)+l*dx/d;
                const size=(.32+.68*smooth(.0,.96,Math.abs(l)/width))*R(.026,.132);
                for(let m=0;m<3;m++){
                    const s=m?size*R(.146,.54):size;
                    put(x+R(-.138,.138),y+R(-.132,.132),s,s*R(.396,1.),s*R(.261,.731),R(0,TAU),R(.439,1.6));
                }
            }
            // Only a few runs of the original paving still break the soil.
            if(width<1.09 || noise(x0*.125+61,y0*.123)<.437 || Math.abs(y0)<19)continue;
            for(let t=0;t<d;t+=R(.44,.61)){
                for(let j=-1;j<2;j++){
                    if(R()<.46)continue;
                    const l=j*.57+R(-.11,.11);
                    put(x0+(t*dx-l*dy)/d,y0+(t*dy+l*dx)/d,R(.182,.297),R(.191,.36),
                        R(.047,.104),a+R(-.24,.24),R(.757,1.223));
                }
            }
        }
    }
    return {cell,cells};
}

const stoneVertex=/* glsl */`
    attribute vec4 origin,sizes,bed;
    varying vec3 vPos;
    varying vec3 vWeather;
    void main(){
        vec3 p=position;
        #ifdef SHINGLE
            p*=.66+.448*inversesqrt(max(.002,dot(p,p)));
        #else
            p*=.642+.431*inversesqrt(max(.002,dot(p,p)));
            p.z+=.099*sin(origin.x*1.52+origin.y*.526+p.y*3.1+p.x*2.1);
            p.xy*=1.-.145*max(0.,p.z);
        #endif
        p*=sizes.xyz;
        p.x+=bed.z*p.z;
        p.xy=rotate2(origin.w)*p.xy;
        p.z+=dot(p.xy,bed.xy);
        vPos=origin.xyz+p;
        vWeather=vec3(sizes.w,.53+.46*position.z,sizes.x);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;
const fragment=shadows+/* glsl */`
    varying vec3 vPos,vWeather;
    void main(){
        vec3 p=vPos,n=faceNormal(p);
        vec3 seam=mineral(p*vec3(.161,.239,.149),n);
        vec3 warp=p+.29*seam;
        warp.xy=rotate2(.379)*warp.xy;
        vec3 crust=mineral(warp*vec3(.579,.671,1.119),n);
        vec3 grit=mineral(p*vec3(3.2,3.8,4.6)+.371*crust,n);
        vec3 schist=mix(vec3(.045,.044,.036),vec3(.326,.292,.219),sat(.628*crust.r+.891*crust.g+.64*grit.b-.584));
        float ao=.384+.48*sat(vWeather.y);
        #ifdef SHINGLE
            schist=mix(schist,vec3(.176,.112,.063),.473);
            ao+=.13;
        #else
            float patina=smoothstep(.693,.921,.41*seam.r+.41*crust.g+grit.r*.43+n.z*.254)*smoothstep(SEA+.71,SEA+2.,p.z);
            schist=mix(schist,vec3(.089,.112,.021),patina*.911);
            schist*=.49+seam.g*.83+.24*crust.r;
            float vein=abs(sin((p.z+.27*p.x+.19*p.y+crust.r*.198+.039*grit.r)*7.19));
            schist+=vec3(.139,.123,.116)*(1.-smoothstep(.0,.139,vein))*smoothstep(.49,.733,crust.b);
            schist*=.61+.39*smoothstep(SEA,SEA+.48,p.z);
        #endif
        schist*=vWeather.x*max(.281,.461*crust.r+.717*grit.r+.407*grit.g+.124);
        float sun=shade(p,n,(.53+.47*n.z)*(.29+.71*hillside(p.xy)));
        n=relief(p,n,(crust.r*.047+grit.r*.008)*sat(vWeather.z*1.97));
        gl_FragColor=paint(p,lightSurface(schist,n,p,0.,ao,sun));
    }`;

export function shore(r,a,world,field){
    const material=r.shader(stoneVertex,fragment);
    const shadow=r.shader(stoneVertex,'void main(){gl_FragColor=vec4(0.);}',{}, {colorWrite:false});
    const {cells,cell}=gravel(world.land);
    const blocks=outcrop(world,field);
    const slopes=[];
    for(let i=0;i<6;i++) {
        const origin=[],sizes=[],bed=[];
        for(const b of blocks){
            if(b.id!==i)continue;
            origin.push(b.x,b.y,b.z,b.yaw);
            sizes.push(b.s,b.w,b.h,b.tone);
            bed.push(0,0,b.slant,0);
        }
        const g=instances(a['block'+i],{origin:[4,origin],sizes:[4,sizes],bed:[4,bed]});
        const mesh=r.add(new T.Mesh(g,material),true,shadow);
        mesh.frustumCulled=false;
        mesh.name='沿岸岩层 '+i;
        slopes.push(mesh);
    }
    const gravelMat=r.shader(stoneVertex,fragment,{},{defines:{SHINGLE:1}});
    const nearShadow=r.shader(stoneVertex,'void main(){gl_FragColor=vec4(0.);}',{}, {defines:{SHINGLE:1},colorWrite:false});
    const MAX=2350;
    const g=instances(a.block3,{origin:[4,new Float32Array(4*MAX)],sizes:[4,new Float32Array(4*MAX)],bed:[4,new Float32Array(4*MAX)]});
    const layer=r.add(new T.Mesh(g,gravelMat),false,nearShadow);
    layer.name='山径碎石';
    layer.frustumCulled=false;
    let x0=1e5,y0=1e5,q0=-1;
    return (p,q)=>{
        if(dist2(p.x-x0,p.y-y0)<3.24 && q===q0)return;
        x0=p.x;y0=p.y;q0=q;
        for(const m of slopes)m.visible=p.y<1350 || p.z>800;
        const radius=[12,19,27][q];
        const cx=Math.floor(x0/cell),cy=Math.floor(y0/cell),n=Math.ceil(radius/cell);
        let count=0;
        const {origin,sizes,bed}=g.attributes;
        for(let u=cx-n;u<=cx+n;u++)for(let v=cy-n;v<=cy+n;v++){
            const batch=cells.get(u+v*1024);
            if(!batch)continue;
            for(const b of batch){
                if(dist2(x0-b[0],y0-b[1])>radius*radius || count>=MAX || (q===0&&b[11]<.48))continue;
                origin.setXYZW(count,b[0],b[1],b[2],b[3]);
                sizes.setXYZW(count,b[4],b[5],b[6],b[7]);
                bed.setXYZW(count,b[8],b[9],b[10],b[11]);
                count++;
            }
        }
        for(const attr of [origin,sizes,bed])attr.needsUpdate=true;
        layer.visible=count>0;
        g.instanceCount=count;
    };
}
