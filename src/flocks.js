import * as T from 'three';
import {TAU,random,SEA} from './common.js';
import {instances} from './range.js';

function tern(){
    const coords=[],tones=[],index=[];
    function vertex(x,y,z,wing,color){
        coords.push(x,y,z);
        tones.push(wing,color);
        return coords.length/3-1;
    }
    function body(rows,m=1){
        let last;
        for(const [x,y,z,rx,rz] of rows){
            const row=Array.from({length:8},(_,i)=>vertex(x+rx*Math.cos(i*TAU/8),y,z+rz*Math.sin(i*TAU/8),0,m));
            if(last)for(let i=0;i<8;i++){
                const next=(i+1)%8;
                index.push(last[i],last[next],row[next],row[next],row[i],last[i]);
            }
            last=row;
        }
    }
    body([[0,-.441,.007,.023,.024],[0,-.215,0,.076,.067],[0,0,0,.095,.089],[0,.171,.011,.078,.073],[0,.279,.043,.076,.072],[0,.33,.041,.046,.048]]);
    body([[0,.287,.032,.039,.037],[0,.48,.015,.001,.001]],.138);
    for(const sign of [-1,1]){
        index.push(vertex(0,-.256,0,0,1),vertex(.081*sign,-.183,0,0,1),vertex(.166*sign,-.599,.054,0,.881));
        index.push(vertex(0,-.256,0,0,1),vertex(0,-.382,0,0,.956),vertex(.166*sign,-.599,.054,0,.884));
        let previous;
        for(const [x,y,z,w] of [[.031,0,0,.114],[.232,.026,.015,.183],[.552,.112,0,.141],[.83,.081,-.008,.109],[1.079,-.04,-.043,.056],[1.208,-.121,-.073,.003]]) {
            const c=x>.978?.283:1.;
            const row=[vertex(x*sign,y-w,z-.043,1,c),vertex(x*sign,y+.023,z+.026,1,c),vertex(x*sign,y+w,z,1,c)];
            if(previous)for(let i=0;i<2;i++){
                index.push(previous[i],previous[i+1],row[i+1],row[i+1],row[i],previous[i]);
            }
            previous=row;
        }
        for(let i=0;i<5;i++){
            const x=.709+.074*i;
            index.push(vertex(sign*x,.026,0,1,1),vertex(sign*(x+.088),.037,.018,1,.861),
                vertex(sign*(x+.186),-.189,-.064,1,.561));
        }
    }
    const geo=new T.BufferGeometry();
    geo.setIndex(index);
    geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    geo.setAttribute('colour',new T.Float32BufferAttribute(tones,2));
    return geo;
}

export function migration(r) {
    const R=random(92103);
    const home=[],orbit=[],flight=[];
    function add(x,y,z,span,alt,spread,speed,size,angle,bird){
        home.push(x,y,z,size);
        orbit.push(span,alt,spread,speed);
        flight.push(angle,R(0,TAU),R(.32,.918),bird);
    }
    function bell(){return R()+R()+R()+R()-2;}
    for(let i=0;i<327;i++){
        const d=i<227?R(412,914):i<299?R(227,538):R(127,266);
        const t=bell()*.117+(i>300?(i%2?.169:-.169):.021);
        const h=.186-.013*Math.sin(16*t)+.024*bell()+1.374*t*t;
        const span=R(18,76);
        const alt=R(19,46);
        const start=R(-.66,.47)+(i%3===0?Math.PI:0);
        const speed=R(3.19,7.36)/span;
        add(t*d-span*Math.sin(start),d-alt*Math.cos(start),d*h,span,alt,R(1.,5.8),speed,R(.66,1.31),start,1);
    }
    for(const [x,y,z,count,size] of [[-25,193,2,16,.91],[13,386,-73,24,.657],[194,1250,-57,35,.793],
        [109,1509,-44,27,.919],[75,2217,-61,13,.86],[51,2388,-32,23,.947],
        [97,2251,1047,36,1.36],[-52,-23,34,11,.877],[105,56,22,10,1.07]]){
        for(let i=0;i<count;i++){
            const radius=R(18,79);
            add(x+bell()*17,y+bell()*16,z+R(-2.87,8.43),radius,radius*R(.61,1.11),R(.96,4.),R(4.3,9.7)/radius,
                R(.597,1.22)*size,R(0,TAU),0);
        }
    }
    // The roost behind the bell. Each tern takes a slightly different
    // amount of time to clear the canopy after a strike.
    const struck={value:-60.};
    for(let i=0;i<34;i++){
        const side=i%2?1:-1;
        add(87.5+side*R(4.1,14.7),R(41.8,53.8),R(7.,10.1),side*R(5.,11.37),R(2.,9.2),
            R(3.1,7.53),R(.06,1.34),R(.51,.91),R(0,TAU),2);
    }
    const vert=/* glsl */`
        uniform float uStrike;
        attribute vec4 home,orbit,flight;
        attribute vec2 colour;
        varying vec3 vPos;
        varying vec2 vTone;
        void main(){
            float a=flight.x+orbit.w*uTime;
            vec3 bird=home.xyz+vec3(orbit.x*sin(a),orbit.y*cos(a),orbit.z*sin(2.2*a+flight.y));
            float heading=atan(-orbit.y*sin(a),orbit.x*cos(a))-PI*.5;
            float beat=flight.y+uTime*(10.3+flight.z*2.7);
            float flap=smoothstep(.15,.83,sin(1.63*uTime+flight.y));
            if(flight.w>1.5){
                float t=uTime-uStrike-orbit.w;
                if(t<0. || t>17.){gl_Position=vec4(3.,3.,3.,1.);return;}
                vec2 forward=vec2(orbit.x,orbit.y);
                forward.x+=3.14*cos(t*.81+flight.y);
                bird.xy=home.xy+forward*t;
                bird.z=home.z+orbit.z*sqrt(t)+1.78*t+sin(2.07*t+flight.x);
                heading=atan(forward.y,forward.x)-PI*.5;
                flap=max(flap,1.-smoothstep(.0,4.5,t));
            }
            float tilt=.26+.226*sin(1.14*uTime+flight.y);
            vec3 p=position*home.w;
            if(colour.x>.5){
                float alpha=tilt+flap*.81*sin(beat);
                float beta=tilt-.5+flap*.904*sin(beat-1.11);
                float x=min(abs(position.x),.55),y=max(.0,abs(position.x)-.55);
                p.x=sign(position.x)*home.w*(cos(alpha)*x+cos(beta)*y);
                p.z+=home.w*(sin(alpha)*x+sin(beta)*y);
            }
            p.xz=rotate2(.254+.36*cos(2.47*a+flight.y))*p.xz;
            p.xy=rotate2(heading)*p.xy;
            vPos=bird+p;
            vTone=vec2(colour.y,flight.w>1.5?.22:flight.w);
            if(flight.w>1.5){
                float t=uTime-uStrike-orbit.w;
                vPos=bird+p*smoothstep(0.,.44,t)*(1.-smoothstep(12.,17.,t));
            }
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`;
    const frag=/* glsl */`
        varying vec3 vPos;
        varying vec2 vTone;
        void main(){
            vec3 n=faceNormal(vPos);
            float side=abs(dot(n,uSun));
            vec3 white=vec3(1.,.945,.851)*(skyLight(n)+sunshine()*(.19+.761*side));
            white+=vec3(1.267,1.526,1.791)*vTone.y;
            vec3 shade=mix(white,vec3(.086,.048,.057)*(.526+side),uLate*.921);
            gl_FragColor=paint(vPos,shade*mix(.17,1.,vTone.x));
        }`;
    const flock=r.add(new T.Mesh(instances(tern(),{home:[4,home],orbit:[4,orbit],flight:[4,flight]}),r.shader(vert,frag,{uStrike:struck})));
    flock.frustumCulled=false;
    flock.renderOrder=8;
    return t=>{if(t-struck.value>13.7)struck.value=t;};
}
