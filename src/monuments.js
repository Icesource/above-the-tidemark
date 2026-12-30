import * as T from 'three';
import {shadows} from './light.js';

// RGB reflectance and metalness of the original Blender materials.
const bronze=[.063,.168,.146,.49],dark=[.027,.058,.068,.51],gilt=[.724,.398,.109,.78],
      alabaster=[.704,.64,.501,.073],salt=[.505,.421,.317,.085],coal=[.061,.061,.057,.12],
      jade=[.007,.52,.436,.33],moss=[.062,.116,.017,0],glow=[1.,.452,.129,.143];
export const palettes={
    meridian:[bronze,dark,gilt,[.337,.428,.357,.33],jade,glow,salt,alabaster,[.224,.199,.158,.09]],
    arches:[[.345,.361,.31,.076],[.151,.147,.122,.08],bronze,gilt,salt,[.614,.014,.006,0],dark,coal],
    gate:[[.13,.124,.103,.02],[.224,.181,.116,.022],[.298,.26,.206,.042],coal,
        [.14,.089,.061,.02],bronze,gilt,moss,jade,salt,alabaster,dark,glow,
        [.563,.016,.005,0],[.143,.064,.022,.03],[.059,.024,.009,.01]],
    ship:[[.041,.019,.008,.063],[.006,.032,.054,.123],[.278,.089,.024,.138],gilt,
        [.035,.024,.017,0],[.217,.134,.078,0],[.115,.245,.212,.08],bronze,
        [.88,.692,.408,0],[.636,.017,.007,0],[.801,.629,.391,0],glow,jade,coal,dark,[.548,.017,.007,0]]
};

export const masonryVertex=/* glsl */`
    attribute vec4 patina;
    varying vec3 vPos;
    varying vec3 vLocal;
    varying vec3 vBake;
    flat varying int vType;
    void main() {
        vec3 p=position;
        vLocal=p;
        #ifdef SHIP
        if(patina.x==9. || patina.x==8. || patina.x==10.){
            p.y+=sin(.56*p.x+.823*p.z+uTime*2.7)*.043;
        }
        #endif
        vPos=(modelMatrix*vec4(p,1.)).xyz;
        vType=int(patina.x+.5);
        vBake=patina.yzw/255.;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;

export function masonry(r,type='gate',vert=masonryVertex) {
    const pal=palettes[type];
    const defs={[type.toUpperCase()]:1};
    const lookup=new Float32Array(64);
    pal.forEach((v,i)=>lookup.set(v,4*i));
    const mat=r.shader(vert,shadows+/* glsl */`
        varying vec3 vPos;
        varying vec3 vLocal;
        varying vec3 vBake;
        flat varying int vType;
        uniform vec4 uPalette[16];
        void main(){
            vec3 p=vPos;
            vec3 n=faceNormal(p);
            vec4 swatch=uPalette[vType];
            vec3 base=swatch.rgb;
            float ao=.21+.79*vBake.r;
            float occ=mix(vBake.g,vBake.b,uLate);
            float sun=min(1.,.155+occ*1.173);
            float metal=swatch.a;
            vec3 emit=vec3(0.);
            #ifdef GATE
                vec3 rock=mineral(p*.66,n);
                vec3 micro=mineral(p*3.13,n);
                float moss=smoothstep(.57,.84,rock.g*.708+micro.r*.33+.28*n.z);
                float dust=rock.r*.7+micro.r*.51+micro.g*.36;
                float crack=smoothstep(.69,.94,dust);
                if(vType<5 || vType==9 || vType==10) {
                    base=mix(base,vec3(.497,.49,.413),crack*.21);
                    base=mix(base,vec3(.067,.098,.014),moss*.762);
                }
                base*=max(.181,dust*1.54-.203);
                sun=shade(p,n,sun);
                n=relief(p,n,(rock.r+.21*micro.r)*(.017-.012*metal));
                if(vType==8 || vType==12)emit=base*(.55+1.6*uLate);
            #elif defined(SHIP)
                vec3 grain=mineral(p*vec3(.11,.12,1.76),n);
                base*=.69+.67*grain.r;
                if(vType>=8 && vType<=10){
                    float through=sat(dot(-n,uSun));
                    if(vType==8){
                        vec2 c=vec2((vLocal.x+3.26)*1.063,(vLocal.z-12.14)*.922);
                        float radius=length(c);
                        float a=atan(c.y,c.x);
                        float needle=1.-smoothstep(.36,.428,abs(c.x+.115*c.y)+.109*abs(c.y));
                        float ink=max(needle,(1.-smoothstep(.141,.201,abs(radius-1.494))));
                        ink=max(ink,1.-smoothstep(.022,.056,abs(radius-1.93)));
                        ink=max(ink,step(.397,cos(32.*a))*(1.-smoothstep(.054,.119,abs(radius-1.793))));
                        ink=max(ink,1.-smoothstep(.085,.133,abs(radius-.449)));
                        vec2 seam=abs(fract(c*vec2(1.256,.46))-.5);
                        base=mix(base,vec3(.372,.016,.005),ink*.924);
                        base*=mix(.67,1.,smoothstep(.0,.036,min(seam.x,seam.y)));
                    }
                    emit=base*(.164+through*1.03)*mix(vec3(1.,.78,.6),vec3(1.,.396,.164),uLate);
                }
                if(vType==11 || vType==12)emit=base*2.;
                sun=shade(p,n,sun);
            #else
                float scale=.0123;
                #ifdef ARCHES
                    scale=.067;
                #endif
                vec3 grain=mineral(p*vec3(scale,scale,scale*.62),n);
                vec3 stain=mineral(p*vec3(scale*8.6,scale*8.6,scale*2.5),n);
                base*=max(.35,.25+.75*grain.g+.516*grain.r+.312*stain.r);
                #ifdef MERIDIAN
                    ao=min(1.,ao*1.17);
                    if(vType==4 || vType==5)emit=base*(1.15+uLate*2.);
                    if(vType==0)base=mix(base,dot(stain,vec3(.16,.29,.12))*vec3(.216,.268,.24),.4);
                    if(vType>=6)base*=1.24;
                #endif
                if(distance(cameraPosition,p)<180.)sun=shade(p,n,sun);
                n=relief(p,n,(grain.r+stain.r*.146)*.0046/scale);
            #endif
            vec3 result=lightSurface(base,n,p,metal,ao,sun)+emit;
            gl_FragColor=paint(p,result);
        }`,{uPalette:{value:lookup}},{defines:defs});
    return mat;
}

export function monuments(r,a) {
    const tower=masonry(r,'meridian'),gate=masonry(r),arc=masonry(r,'arches'),vessel=masonry(r,'ship');
    for(const id of ['foot','crown','spire'])r.add(new T.Mesh(a[id],tower));
    r.add(new T.Mesh(a.arches,arc));
    r.add(new T.Mesh(a.gate,gate),false,true);
    const ship=r.add(new T.Mesh(a.ship,vessel),true,true);
    ship.position.set(60,428,-85.91);
    ship.rotation.z=.47;
    return {gate,ship,vessel};
}
