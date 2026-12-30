import * as T from 'three';
import {WEST,SOUTH,NX,NY,HALF} from './land.js';
import {shadows} from './light.js';
import {clamp} from './common.js';

// A set of concentric square rings. Collapse alternate boundary vertices to
// match the next level. The low ring continues below the surface of the lake.
function rings(){
    const pos=[],indices=[];
    const N=64;
    for(let i=0;i<6;i++) {
        const d=2**i/HALF;
        const grid=new Map();
        function vertex(x,y){
            if(Math.abs(x)===N)y&=~1;
            if(Math.abs(y)===N)x&=~1;
            const key=(y+N)*(2*N+1)+x+N;
            if(grid.has(key))return grid.get(key);
            const id=pos.length/3;
            grid.set(key,id);
            pos.push(x*d,y*d,d);
            return id;
        }
        for(let y=-N;y<N;y++){
            for(let x=-N;x<N;x++){
                if(i>0 && Math.max(Math.abs(x+.5),Math.abs(y+.5))<N*.5)continue;
                const a=vertex(x,y),b=vertex(x+1,y),c=vertex(x+1,y+1),f=vertex(x,y+1);
                if(a!==b && b!==c)indices.push(a,b,c);
                if(a!==f && f!==c)indices.push(a,c,f);
            }
        }
    }
    const geo=new T.BufferGeometry();
    geo.setIndex(indices);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    return geo;
}

export const field=/* glsl */`
uniform highp sampler2D uLand;
const ivec2 bounds=ivec2(${NX-1},${NY-1});
const vec2 corner=vec2(${WEST}.,${SOUTH}.);
const float freq=${HALF}.;
vec4 tap(ivec2 p) {
    return texelFetch(uLand,clamp(p,ivec2(0),bounds),0);
}
vec4 groundAt(vec2 xy) {
    vec2 g=(xy-corner)*freq;
    ivec2 k=ivec2(floor(g));
    vec2 f=fract(g);
    return mix(mix(tap(k),tap(k+ivec2(1,0)),f.x),mix(tap(k+ivec2(0,1)),tap(k+ivec2(1,1)),f.x),f.y);
}
`;

const groundVertex=field+/* glsl */`
    uniform vec2 uCentre;
    varying vec3 vPos;
    varying vec3 vGrade;
    varying vec3 vNormal;
    void main(){
        vec2 xy=position.xy+uCentre;
        ivec2 k=ivec2((xy-corner)*freq+.5);
        vec4 t=tap(k);
        vPos=vec3(xy,t.x);
        vGrade=t.yzw;
        const ivec2 d=ivec2(1,0);
        vNormal=normalize(vec3(tap(k-d).x-tap(k+d).x,tap(k-d.yx).x-tap(k+d.yx).x,2./freq));
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;

export function ground(r,land){
    const map=new T.DataTexture(land.data,NX,NY,T.RGBAFormat,T.FloatType);
    map.magFilter=map.minFilter=T.NearestFilter;
    map.needsUpdate=true;
    const origin=new T.Vector2();
    r.U.uLand={value:map};
    r.U.uCentre={value:origin};
    const mat=r.shader(groundVertex,shadows+/* glsl */`
        uniform float uAbsent;
        varying vec3 vPos;
        varying vec3 vGrade;
        varying vec3 vNormal;
        void main(){
            vec3 p=vPos;
            if(p.z<SEA-.1)discard;
            vec3 n=normalize(vNormal);
            vec2 uv=p.xy;
            float dist=length(p-cameraPosition);
            vec3 wide=texture2D(uStone,uv*.024).rgb;
            vec3 lichen=mineral(p*.176,n);
            vec3 soil=texture2D(uStone,uv*.477).rgb;
            vec3 grit=texture2D(uStone,uv*1.95).rgb;
            float edge=vGrade.x+lichen.r*.69+soil.g*.76+.22*grit.b-.852;
            float turf=smoothstep(.601,1.37,edge);
            float slope=smoothstep(.57,.846,n.z+.134*(lichen.r-.5));
            float damp=sat(vGrade.y*.71+.432*wide.g+.487*lichen.g-.268);
            float sand=(soil.r*.58+soil.g*.29+lichen.r*.276+grit.r*.453+grit.g*.39-.412);
            float pebble=smoothstep(.352,.841,soil.b+.263*(grit.g-.5));
            vec3 dirt=mix(vec3(.068,.036,.012),vec3(.269,.174,.085),sat(sand));
            dirt=mix(dirt,vec3(.228,.177,.138)*(.57+grit.r),pebble*.46)*max(.31,sand+.382);
            vec3 moss=mix(vec3(.202,.208,.032),vec3(.026,.079,.014),damp);
            moss*=max(.15,.16+.51*lichen.g+.52*soil.r+.34*grit.r);
            vec3 rock=mix(vec3(.042,.049,.043),vec3(.253,.225,.178),sat(lichen.r+wide.g-.49));
            rock*=.636*grit.r+.52*soil.r+.37*lichen.g+.261;
            vec3 b=mix(dirt,mix(rock,moss,slope),turf);
            float dry=smoothstep(SEA+.3,SEA+2.+wide.g+grit.r,p.z);
            b=mix(mix(rock,dirt,.522),b,dry);
            b*=.62+.38*smoothstep(SEA,SEA+.56,p.z);
            float h=mix(soil.r*.0067+pebble*.00135+grit.r*.001,
                lichen.r*.036+soil.r*.0069+grit.r*.0018,turf);
            float ao=mix(.88,.631,turf)*vGrade.z;
            float contact=length((p-uPlayer)*vec3(1.,.876,1.));
            ao*=mix(.391+.609*smoothstep(.023,.843,contact),1.,uAbsent);
            float sun=shade(p,n,hillside(p.xy)*(.87+.16*wide.r))*mix(.62,1.,vGrade.z);
            n=relief(p,n,h);
            vec3 col=lightSurface(b,n,p,.0,ao,sun);
            float surf=1.-smoothstep(SEA,SEA+.096+soil.g*.036,p.z);
            col+=vec3(.451,.746,.669)*surf*soil.g;
            gl_FragColor=paint(p,col);
        }`);
    const depth=r.shader(groundVertex,'void main(){gl_FragColor=vec4(0.);}',{}, {colorWrite:false});
    const landMesh=r.add(new T.Mesh(rings(),mat),true,depth);
    landMesh.frustumCulled=false;
    landMesh.renderOrder=-50;
    return function(x,y,z){
        origin.set(Math.round(clamp(x,-180,192)*HALF)/HALF,Math.round(clamp(y,-165,269)*HALF)/HALF);
        landMesh.visible=y<1160 || z>800;
    };
}
