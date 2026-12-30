import * as T from 'three';
import { SEA } from './common.js';

export function sky(r) {
    const dome=r.shader(/* glsl */`
        varying vec3 vRay;
        void main(){
            vRay=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
            gl_Position=vec4(position.xy,1.,1.);
        }`,/* glsl */`
        varying vec3 vRay;
        vec3 heavens(vec3 ray) {
            float h=max(.0,ray.z);
            vec3 midday=mix(vec3(1.38,1.81,2.2),vec3(.132,.521,1.03),smoothstep(.0,.147,h));
            midday=mix(midday,vec3(.014,.22,.59),smoothstep(.087,.38,h));
            midday=mix(midday,vec3(.005,.069,.235),smoothstep(.25,.89,h));
            vec3 evening=mix(vec3(.813,.407,.335),vec3(.18,.17,.266),smoothstep(.0,.35,h));
            evening=mix(evening,vec3(.024,.048,.155),smoothstep(.235,.832,h));
            float glare=sat(dot(ray,normalize(vec3(.721,.98,.412))));
            float sun=sat(dot(ray,uSun));
            vec3 atm=mix(midday,evening,uLate);
            atm+=vec3(.82,.453,.206)*pow(sun,9.);
            atm+=mix(pow(glare,89.)*vec3(3.21,1.78,.723),vec3(2.94,1.349,.634)*pow(sun,34.),uLate);
            vec3 path=normalize(ray+vec3(.143*sin(uTime*.0097),.051*sin(uTime*.0061),0.)*h);
            vec2 uv=vec2(.5+atan(path.x,path.y)/(2.*PI),asin(sat(path.z))*2./PI);
            vec2 n=textureLod(uStone,uv*vec2(17.,6.)+vec2(.004,.0002)*uTime,1.).rg;
            vec3 layer=textureLod(uCloud,uv+(n-.5)*vec2(.0013,.0033),0.).rgb;
            float clear=1.-.91*smoothstep(.71,.92,ray.y)*(1.-smoothstep(.15,.43,abs(ray.x)));
            float a=layer.r*clear;
            float lit=sat(mix(layer.g,layer.b,uLate)/(layer.r+.004));
            vec3 shadow=mix(vec3(.39,.46,.644),vec3(.178,.137,.185),uLate);
            vec3 light=mix(vec3(2.64,2.28,1.94),vec3(1.94,.846,.442),uLate);
            vec3 cloud=mix(shadow,light,lit*(.7+lit*.37));
            cloud+=mix(vec3(1.82,.886,.245)*pow(glare,71.),vec3(2.,.84,.215)*pow(sun,32.),uLate);
            vec3 c=mix(atm,cloud,sat(a*1.14)*smoothstep(.045,.147,h));
            c+=pow(sun,382.)*vec3(3.6,2.4,1.18)*uLate;
            c+=smoothstep(.99969,.99975,sun)*vec3(12.,9.,6.)*(1.-a*.92);
            return c;
        }
        void main(){gl_FragColor=finish(heavens(normalize(vRay)));}
        `,{},{depthWrite:false});
    const sky=r.add(new T.Mesh(new T.PlaneGeometry(2,2),dome));
    sky.frustumCulled=false;
    sky.renderOrder=500;
}

export function lake(r) {
    const water=r.shader(/* glsl */`
        uniform mat4 uReflectMatrix;
        varying vec3 vPos;
        varying vec4 vReflect;
        void main(){
            vPos=vec3(position.xy+cameraPosition.xy,SEA);
            vReflect=uReflectMatrix*vec4(vPos,1.);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,/* glsl */`
        uniform sampler2D uReflection;
        uniform vec4 uWake;
        varying vec3 vPos;
        varying vec4 vReflect;
        void main(){
            vec3 eye=cameraPosition-vPos;
            float dist=length(eye);
            eye/=dist;
            vec2 p=vPos.xy;
            vec2 drift=vec2(uTime*.027,uTime*-.061);
            vec3 w1=texture2D(uStone,p*vec2(.015,.048)+drift*.41).rgb;
            vec3 w2=texture2D(uStone,p*vec2(.132,.345)-drift*.63).rgb;
            vec3 w3=texture2D(uStone,p*vec2(.47,.83)+drift*2.).rgb;
            vec2 waves=(w1.rg-.5)*.24+(w2.rg-.5)*.214+(w3.rg-.5)*.143;
            waves+=.027*sin(vec2(p.x*.317+p.y*.19+uTime*1.3,p.y*.86+p.x*.156-uTime*.89));
            waves*=mix(.98,.36,smoothstep(42.,895.,dist));
            vec3 n=normalize(vec3(waves,1.));
            vec2 uv=.5+.5*vReflect.xy/vReflect.w;
            vec2 q=uv+waves*vec2(.13,.41)*(.55+.45*sat(112./dist));
            vec3 reflected=texture2D(uReflection,clamp(q,vec2(.001),vec2(.999))).rgb;
            vec3 water=mix(vec3(.006,.137,.147),vec3(.014,.073,.102),sat(.21+dist*.0022+w1.g*.36));
            water=mix(water,vec3(.019,.046,.069),uLate);
            vec3 body=display(mist(vPos,water));
            float f=sat(dot(n,eye));
            float fresnel=(.127+.73*pow(1.-f,3.8))*(1.-smoothstep(1516.,6411.,dist));
            vec3 col=mix(body,reflected*vec3(.922,.97,.972),fresnel);
            vec2 wake=rotate2(-uWake.z)*(p-uWake.xy);
            float fromBow=9.6-wake.x;
            float fade=smoothstep(.03,4.,fromBow)*(1.-smoothstep(8.,65.,fromBow));
            float ridge=abs(wake.y)-min(fromBow*.591,2.1+fromBow*(.105+uWake.w*.184));
            float echo=abs(ridge+(1.1+1.32*sin(fromBow*.46))*(w1.g-.51));
            float crest=(1.-smoothstep(.072,.6+.041*max(0.,fromBow),echo));
            float ridges=sin(ridge*10.+w1.r*16.+fromBow*.644+uTime*4.68)*.318+.67;
            col+=vec3(.381,.497,.513)*fade*crest*ridges*(.19+w2.r)*max(.036,uWake.w);
            col*=.76+.24*smoothstep(.5,4.7,abs(wake.y)+max(-wake.x-10.,max(wake.x-8.1,0.)));
            vec3 horizon=mix(vec3(1.38,1.81,2.2),vec3(.813,.407,.335),uLate);
            float fog=smoothstep(3173.,12564.,dist);
            col=mix(col,display(horizon),fog);
            vec3 h=normalize(eye+uSun);
            float spec=sat(dot(n,h));
            vec3 solar=vec3(1.,.809,.504)*mix(.7,1.,uLate);
            col+=solar*(pow(spec,3740.)*1.67+pow(spec,296.)*.21)*(.45+uLate*.55);
            gl_FragColor=vec4(col+dither()*.006,1.);
        }`);
    const plane=r.add(new T.Mesh(new T.PlaneGeometry(38500,38500),water),false);
    plane.frustumCulled=false;
    plane.renderOrder=70;
}
