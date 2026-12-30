import * as T from 'three';
import {random, TAU} from './common.js';
import {field} from './ground.js';
import {shadows} from './light.js';
import {instances} from './range.js';

function patches(n,seed) {
    const rng=random(seed);
    const entries=new Float32Array(4*n);
    for(let i=0;i<entries.length;i++)entries[i]=rng();
    return {seed:[4,entries]};
}

const scatter=field+/* glsl */`
    attribute vec4 seed;
    uniform vec2 uGarden;
    vec2 plant(float side) {
        return uGarden+(fract(seed.xy-uGarden/side)-.5)*side;
    }
    float habit(vec4 t,vec2 p) {
        float path=smoothstep(.57,1.31,t.y+(seed.z-.55)*.481);
        float dh=max(abs(groundAt(p+vec2(.45,0.)).x-t.x),abs(groundAt(p+vec2(.0,.45)).x-t.x));
        return path*(1.-smoothstep(.374,.716,dh))*smoothstep(SEA+.64,SEA+2.,t.x);
    }
    vec2 sway(vec2 p,float h){
        vec2 stepAway=p-uPlayer.xy;
        float d=length(stepAway);
        vec2 feet=stepAway*max(.0,1.-d*1.93)*1.25;
        return (.096*wind(p)+.22)*vec2(-1.,.139)*h+feet;
    }
`;

function sward(r) {
    const m=r.shader(scatter+/* glsl */`
        varying vec3 vPos;
        varying vec3 vTurf;
        varying vec2 vSun;
        void main(){
            float tall=step(.921,seed.w);
            float span=26.;
            vec2 p=plant(span);
            vec4 field=groundAt(p);
            float keep=habit(field,p)*(1.-smoothstep(.37,.496,length(p-uGarden)/span));
            keep*=smoothstep(.34,1.31,length(p-cameraPosition.xy));
            float height=(.083+.157*seed.z+.152*tall)*keep*(.541+.738*field.z)*(.837+.22*field.w);
            float width=(.0055+.0061*seed.w)*(1.-tall*.53)*keep;
            float t=position.y;
            float phase=(seed.w+seed.z*17.)*2.*PI;
            vec2 direction=vec2(cos(phase),sin(phase));
            vec2 axis=rotate2(.996+t*.74)*direction;
            vec2 s=sway(p,height);
            vec2 curve=direction*height*(.123+.656*seed.x)+s;
            vec2 xy=p+axis*(position.x*width)+curve*(t*t);
            vPos=vec3(xy,field.x-.017+t*height*(1.076-.237*seed.x*t));
            vec3 tint=mix(vec3(.336,.373,.046),vec3(.039,.153,.017),sat(field.z*.97+seed.w*.56-.39));
            tint=mix(tint,vec3(.557,.372,.088),sat(tall*(.35+.59*seed.y)));
            vTurf=tint*(.103+t*.62+.131*seed.y)*pow(max(.12,field.w),.65);
            vSun=vec2(.072+.75*t,.24+.61*abs(dot(direction,uSun.xy)));
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
            if(keep<.046)gl_Position=vec4(3.,3.,3.,1.);
        }`,shadows+/* glsl */`
        varying vec3 vPos;
        varying vec3 vTurf;
        varying vec2 vSun;
        void main(){
            float sun=shade(vPos,vec3(0.,0.,1.),1.);
            float transmission=pow(sat(dot(normalize(vPos-cameraPosition),uSun)),4.);
            vec3 c=vTurf*(skyLight(vec3(0.,0.,1.))*.826+sunshine()*sun*vSun.x*(vSun.y+.38*transmission));
            gl_FragColor=paint(vPos,c);
        }`);
    const blade=new T.BufferGeometry();
    blade.setAttribute('position',new T.Float32BufferAttribute([
        -.92,0,0,.92,0,0,-.685,.54,0,.685,.54,0,0,1,0
    ],3));
    blade.setIndex([0,1,3,3,2,0,2,3,4]);
    const g=instances(blade,patches(172000,1687));
    const mesh=r.add(new T.Mesh(g,m),false);
    mesh.frustumCulled=false;mesh.renderOrder=10;
    return mesh;
}

const wildflowerVertex=scatter+/* glsl */`
    attribute vec4 patina;
    varying vec3 vPos;
    varying vec2 vTone;
    flat varying int vType;
    #ifdef IVY
        attribute vec4 wall;
    #endif
    void main() {
        vec3 p=position;
        #ifdef IVY
            float stretch=wall.w;
            p.xy=rotate2(seed.x)*p.xy;
            p*=stretch;
            p.y+=smoothstep(.0,1.41,-p.z)*(.041*wind(wall.xy+position.yz)+.036);
            p.x+=.027*sin(6.7*p.z+2.6*uTime+seed.x*8.);
            vPos=wall.xyz+p;
            vTone=patina.yz/255.;
        #else
            #ifdef LUPIN
                float width=19.;
            #else
                float width=17.;
            #endif
            vec2 xy=plant(width);
            vec4 terrain=groundAt(xy);
            float d=distance(xy,uGarden);
            float alive=habit(terrain,xy)*(1.-smoothstep(.311,.492,d/width));
            alive*=smoothstep(.46,1.57,length(xy-cameraPosition.xy));
            p*=alive*(.697+seed.z*.778)*(.81+.571*terrain.z);
            p.xy=rotate2(seed.w*6.283)*p.xy;
            p.xy+=sway(xy,p.z)*max(0.,p.z)*1.2;
            vPos=p+vec3(xy,terrain.x-.008);
            vTone=vec2(seed.z,terrain.w*(.51+patina.y/362.));
        #endif
        vType=int(patina.x+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;

const wildflowerFragment=shadows+/* glsl */`
    varying vec3 vPos;
    varying vec2 vTone;
    flat varying int vType;
    uniform vec3 uPetal[14];
    void main(){
        vec3 n=faceNormal(vPos);
        vec3 b=uPetal[vType];
        #ifdef IVY
            b=mix(vec3(.009,.032,.006),vec3(.122,.229,.024),vTone.x*vTone.x);
        #endif
        b*=.37+.482*vTone.y;
        float sun=shade(vPos,n,.819);
        float facing=abs(dot(n,uSun));
        vec3 c=b*(skyLight(n)+sunshine()*sun*(.148+.747*facing));
        c+=sun*.04*vec3(.391,.691,.458)*pow(sat(dot(n,normalize(uSun+normalize(cameraPosition-vPos)))),19.);
        gl_FragColor=paint(vPos,c);
    }`;

export function flowers(r,a,isIvy=false) {
    const petal=new Float32Array([
        .088,.121,.016,.067,.183,.022,.47,.339,.071,.044,.126,.011,.197,.311,.041,.046,.16,.017,
        .716,.51,.106,.918,.846,.653,.955,.558,.013,.342,.053,.651,.092,.218,.861,
        .943,.831,.988,.129,.006,.226,.007,.036,.172
    ]);
    const uniforms={uPetal:{value:petal}};
    const bloom=r.shader(wildflowerVertex,wildflowerFragment,uniforms,{defines:{LUPIN:1}});
    const leaves=r.shader(wildflowerVertex,wildflowerFragment,uniforms,{defines:{IVY:1}});
    const cast=r.shader(wildflowerVertex,'void main(){gl_FragColor=vec4(0.);}',{}, {defines:{IVY:1},colorWrite:false});
    const result=[];
    if(!isIvy){
        const small=r.shader(wildflowerVertex,wildflowerFragment,uniforms);
        for(const [id,count] of [[0,229],[4,194],[6,88],[9,73]]){
            const g=instances(a['sprig'+id],patches(count,406+id));
            const plant=r.add(new T.Mesh(g,id<5?small:bloom),false);
            plant.frustumCulled=false;
            plant.renderOrder=14;
            result.push(plant);
        }
    } else {
        const ivy=new Float32Array(a.ivy.buffer);
        for(let group=0;group<3;group++){
            const walls=[],seeds=[];
            for(let i=0;i<ivy.length;i+=10){
                if(ivy[i+9]%3!==group)continue;
                walls.push(ivy[i],ivy[i+1],ivy[i+2],ivy[i+5]);
                seeds.push(ivy[i+8],0,0,0);
            }
            const g=instances(a['vine'+group],{wall:[4,walls],seed:[4,seeds]});
            g.boundingSphere=new T.Sphere(new T.Vector3(-6,15,0),11);
            const plant=r.add(new T.Mesh(g,leaves),false,cast);
            result.push(plant);
        }
    }
    return result;
}

function banks(r) {
    const m=r.shader(scatter+/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vLight;
        void main(){
            vec2 p=plant(93.);
            vec4 terrain=groundAt(p);
            float far=length(uGarden-p);
            float keep=habit(terrain,p)*(1.-smoothstep(35.,46.,far));
            keep*=smoothstep(.54,1.81,length(p-cameraPosition.xy));
            float id=32.+floor(seed.z*3.86);
            if(seed.y<.107){
                id=28.+floor(seed.z*3.992);
                keep*=smoothstep(4.,8.,far);
            }else if(seed.y<.147){
                id=25.+floor(seed.z*2.99);
                keep*=smoothstep(.34,.59,terrain.z);
            }
            float size=keep*(.792+.617*seed.w)*(.787+.57*terrain.z);
            if(id<28.)size*=1.32;
            float angle=seed.x*8.46+seed.w*27.;
            vec2 right=vec2(cos(angle),sin(angle));
            float dx=position.x*size;
            float t=uv.y;
            float offset=id<28.?.31:(id<32.?.124:.191);
            vec2 xy=p+right*dx;
            float z=groundAt(xy).x;
            vec2 gust=sway(p,size*.621);
            vPos=vec3(xy+t*t*gust,z+size*(t-offset)-.046-.037*(1.-uv.y));
            vLight=vec3(.69+.314*seed.x,terrain.w,.291+.709*t);
            vUv=(vec2(mod(id,6.),floor(id/6.))+(vec2(uv.x,1.-uv.y)-.5)*.972+.5)/6.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,shadows+/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vLight;
        void main(){
            vec4 c=texture2D(uPlants,vUv);
            if(c.a<.371)discard;
            float shadow=shade(vPos,vec3(0.,0.,1.),vLight.y*hillside(vPos.xy));
            vec3 b=c.rgb*c.rgb*vec3(.86,.814,.71);
            vec3 lit=skyLight(vec3(.0,.0,1.))*.813+sunshine()*.412*shadow;
            gl_FragColor=paint(vPos,b*lit*vLight.x*(.51+.515*vLight.z)*(.422+.578*vLight.y));
        }`);
    const mesh=r.add(new T.Mesh(instances(new T.PlaneGeometry(1,1),patches(39100,344)),m),false);
    mesh.frustumCulled=false;mesh.renderOrder=8;
    return mesh;
}

export function meadow(r,a) {
    const origin=new T.Vector2();
    r.U.uGarden={value:origin};
    const grass=sward(r);
    const clumps=banks(r);
    const bloom=flowers(r,a);
    flowers(r,a,true);
    const plants=[grass,clumps,...bloom];
    for(const g of plants)g.userData.n=g.geometry.instanceCount;
    return function(player,camera,q=2){
        origin.set(.58*player.x+.42*camera.x,.58*player.y+.42*camera.y);
        for(const plant of plants) {
            plant.visible=player.y<330;
            plant.geometry.instanceCount=Math.floor(plant.userData.n*[.31,.68,1.][q]);
        }
    };
}
