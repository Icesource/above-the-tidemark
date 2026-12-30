import * as T from 'three';
import {TAU,random,SEA} from './common.js';
import {instances} from './range.js';

const plume=[209+211*3.876/12,1618-665*3.876/12,-15.51];

export function falls(r) {
    const R=random(842);
    const bands=132;
    const drops=[];
    for(let i=0;i<bands;i++){
        drops.push(R(-4.05,4.05),R(2.98,5.25),R(-.931,.667),R(.078,.39));
    }
    const film=r.shader(/* glsl */`
        attribute vec4 spray;
        uniform vec3 uLedge;
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            float time=uv.y*3.829;
            float w=position.x*spray.w;
            float phase=spray.x*16.572+time*11.74-uTime*7.327;
            vec3 flow=vec3(-.30246,.953164,0.);
            vec3 across=vec3(flow.y,-flow.x,0.);
            vPos=uLedge+flow*(spray.y*time-1.+.118*sin(phase))
                 +across*(spray.x+spray.z*time+w*(1.+.39*time)+.112*cos(phase*1.391)*time);
            vPos.z-=4.905*time*time-.13*sin(phase*.62);
            vUv=vec2(spray.x+uv.x*.19,time-uTime);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            if(vPos.z<SEA-.19)discard;
            vec3 flow=texture2D(uStone,vUv*vec2(.324,.132)).rgb;
            float density=flow.r+.48*flow.g;
            if(density<.286)discard;
            vec3 c=vec3(.692,.869,.959)*(.172+density*density);
            c*=mix(vec3(1.03,1.08,1.17),vec3(1.41,.647,.35),uLate);
            gl_FragColor=paint(vPos,c);
        }`,{uLedge:{value:new T.Vector3(...plume)}});
    const geo=instances(new T.PlaneGeometry(1,1,1,65),{spray:[4,drops]});
    geo.boundingSphere=new T.Sphere(new T.Vector3(plume[0]-2,plume[1]+6,-53),57);
    r.add(new T.Mesh(geo,film));
}

export function vapour(r) {
    const R=random(2889);
    const home=[],scale=[];
    function puff(x,y,z,w,h,opacity,type=0){
        home.push(x,y,z,opacity);
        scale.push(w,h,R(-1e2,1e2),type);
    }
    const [x,y]=plume;
    for(let i=0;i<21;i++){
        puff(x-3+R(-6,4),y+14+R(-4,8),SEA+R(.37,9.42),R(13,42),R(8,21),R(.19,.62),1);
    }
    for(let i=0;i<16;i++){
        puff(x-1+R(-4,7),y+9+R(-3,4),SEA+R(13,56),R(7,22),R(19,38),R(.13,.25),1);
    }
    for(const [x,y,z,w,h,a] of [
        [1687,4386,624,926,301,.36],[1953,4527,941,1196,237,.37],
        [1463,4491,343,996,121,.419],[804,3264,165,804,181,.28],
        [-829,2987,171,817,126,.25],[98,1851,-18,572,98,.38],
        [285,1563,-43,484,66,.39],[-119,1125,-64,408,52,.37],
        [134,884,-62,292,37,.321],[24,1751,162,1650,331,.068],
        [82,2569,615,1212,179,.11],[759,2682,277,1256,286,.25],
        [-540,1301,161,402,84,.18],[847,903,172,522,98,.239],
        [370,698,83,238,79,.16],[-375,815,91,178,42,.329],
        [362,987,-61,369,75,.291],[11,665,-69,238,43,.36],
        [-40,531,-68,219,38,.246],[-153,396,-61,279,39,.33],
        [-131,-45,10,89,13,.19],[-104,102,-13,62,12,.208],
        [135,-54,23,104,15,.173],[-52,195,-77,65,11,.24],
        [57,2234,924,838,214,.096],[-343,2347,1021,506,75,.18],
        [456,2151,916,569,168,.17]
    ])puff(x,y,z,w,h,a);
    for(let i=0;i<23;i++){
        const a=TAU*i/23;
        puff(117+R(310,671)*Math.cos(a),1548+R(667,889)*Math.sin(a),SEA+R(8,76),R(330,854),R(59,138),R(.12,.31));
    }
    const haze=r.shader(/* glsl */`
        attribute vec4 place,scale;
        varying vec3 vPos;
        varying vec4 vCover;
        varying vec2 vCloud;
        void main(){
            vec3 p=place.xyz;
            float rapid=scale.w;
            float seed=scale.z;
            float age=fract(uTime*.235+seed);
            float strength=mix(1.,(1.-abs(age*2.-1.)),rapid);
            float move=sin(.047*uTime+seed)*scale.x*.091;
            p.x+=move*.424-rapid*age*4.4;
            p.z+=rapid*age*7.;
            vec2 side=vec2(viewMatrix[0].x,viewMatrix[1].x);
            vPos=p+vec3(side*position.x*scale.x,position.y*scale.y);
            vCover=vec4(position.xy*2.,place.w*strength,rapid);
            vCloud=uv*vec2(.39,.166)+vec2(seed+uTime*mix(.0031,.039,rapid),seed*.271-uTime*.00376);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,/* glsl */`
        varying vec3 vPos;
        varying vec4 vCover;
        varying vec2 vCloud;
        void main(){
            float radial=dot(vCover.xy,vCover.xy);
            if(radial>1. || vPos.z<SEA-.21)discard;
            vec3 weather=texture2D(uStone,vCloud).rgb;
            vec2 q=texture2D(uStone,vCloud*2.83-vec2(uTime*.003,0.)).rg;
            float d=distance(vPos,cameraPosition);
            float rho=weather.g*.62+weather.r*.35+q.y*.38+q.x*.16;
            float a=1.-smoothstep(.0,.994,radial);
            a*=sat(1.596*rho-.391)*vCover.z*smoothstep(3.,73.,d)*mix(.71,.96,vCover.w);
            vec3 fog=mix(vec3(.836,.891,.947),vec3(.971,.669,.471),uLate);
            float bright=pow(sat(dot(normalize(vPos-cameraPosition),uSun)),13.);
            fog+=vec3(.237,.154,.064)*(bright+vCover.w);
            gl_FragColor=vec4(fog,a);
        }`,{},{transparent:true,depthWrite:false,forceSinglePass:true});
    const cloud=r.add(new T.Mesh(instances(new T.PlaneGeometry(1,1),{place:[4,home],scale:[4,scale]}),haze));
    cloud.frustumCulled=false;cloud.renderOrder=121;
}

// Airborne seed husks between the player and the shrubs.
export function motes(r) {
    const R=random(1034),data=[];
    for(let i=0;i<1340;i++)data.push(R(),R(),R(),R());
    const m=r.shader(/* glsl */`
        attribute vec4 seed;
        varying float vBright;
        varying vec2 vUv;
        void main(){
            vec3 span=vec3(31.,31.,16.);
            vec3 t=vec3(-uTime*.876,uTime*.071+.289*sin(seed.y*52.+1.678*uTime),uTime*.052+.416*sin(seed.w*42.+uTime*1.29));
            vec3 pos=uPlayer+(fract(seed.xyz+(t-uPlayer)/span)-.5)*span;
            float d=length(pos-uPlayer);
            vBright=(1.-smoothstep(8.,14.,d))*smoothstep(.56,2.1,d)*(.526+.474*sin(uTime*3.36+seed.w*64.));
            vUv=uv;
            vec4 p=viewMatrix*vec4(pos,1.);
            p.xy+=position.xy*(.022+.077*seed.z*seed.z*seed.x);
            gl_Position=projectionMatrix*p;
        }`,/* glsl */`
        varying float vBright;
        varying vec2 vUv;
        void main(){
            float d=length(vUv-.5);
            float alpha=vBright*(1.-smoothstep(.0,.49,d));
            gl_FragColor=vec4(1.,.876,.534,alpha);
        }`,{},{transparent:true,depthWrite:false,forceSinglePass:true});
    const seeds=r.add(new T.Mesh(instances(new T.PlaneGeometry(1,1),{seed:[4,data]}),m),false);
    seeds.frustumCulled=false;seeds.renderOrder=128;
}
