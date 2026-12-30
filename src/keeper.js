import * as T from 'three';
import {Rig} from './rig.js';
import {shadows} from './light.js';

const keeperVertex=/* glsl */`
    attribute vec4 bind,dye;
    uniform mat4 uBones[14];
    uniform vec3 uStride;
    varying vec3 vPos,vNormal,vCloth;
    flat varying int vType;
    void main() {
        vec3 p=position;
        float speed=uStride.x,run=uStride.y,turn=uStride.z;
        if(bind.w==1.){
            float edge=1.-smoothstep(.66,.93,p.z);
            float rear=smoothstep(-.156,.119,p.y);
            p.y+=mix(-.084,.136,rear)*edge*speed;
            p.x+=sign(p.x)*speed*.028*edge;
        }
        if(bind.w==2.){
            float l=sat((1.474-p.z)*.961);
            float travel=l*l*(.45+.55*speed);
            float wave=sin(uTime*5.36-l*7.42+p.x*4.74);
            float tremor=cos(uTime*9.24-l*12.01+6.11*p.x);
            p.x+=l*l*(.086*wave+.215*speed+.142*run-turn*.061)
                +.026*l*tremor-.048*l*sin(uTime*1.67);
            p.y+=travel*(.128*wave-.316*speed-.28*run-.054*tremor);
            p.z+=l*l*(.072*wave+.141*speed+.274*run+.035*tremor);
        }
        if(bind.w==3.){
            float l=sat((-p.x-.221)*1.32);
            float flutter=sin(uTime*6.37-l*6.7+p.z*2.);
            p.x+=l*(.186*speed+.244*run+.056*flutter-.032*turn);
            p.z+=l*(.106*flutter+.122*speed);
            p.y+=l*(.124*flutter-.376*speed-.31*run);
        }
        if(bind.w==5.){
            float fall=1.-smoothstep(1.38,1.56,p.z);
            p.x-=fall*.024*sin(uTime*4.1+p.z*27.);
            p.y-=fall*speed*.048;
        }
        mat4 A=uBones[int(bind.x+.5)];
        mat4 B=uBones[int(bind.y+.5)];
        float w=bind.z/255.;
        mat4 skin=modelMatrix*(A*(1.-w)+B*w);
        vCloth=position;
        vPos=(skin*vec4(p,1.)).xyz;
        vNormal=mat3(skin)*(dye.yzw/127.5-1.);
        vType=int(dye.x+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;

const dye=[
    [.059,.019,.008,.066],[.176,.068,.018,.193],[.013,.044,.069,.061],
    [.134,.089,.059,.013],[.559,.376,.192,.025],[.026,.006,.003,.091],
    [.341,.124,.058,.013],[.49,.011,.003,.041],[.124,.003,.002,.031],
    [.813,.371,.073,.773],[.003,.336,.274,.388],[.916,.51,.144,.681],[.079,.099,.108,.63],
    [.021,.096,.083,.46],[.008,.016,.019,.34]
].flat();

export function keeper(r,a){
    const rig=new Rig();
    const stride=new T.Vector3();
    const variables={
        uBones:{value:rig.bones},uStride:{value:stride},uDye:{value:new Float32Array(dye)}
    };
    const mat=r.shader(keeperVertex,shadows+/* glsl */`
        uniform vec4 uDye[15];
        varying vec3 vPos,vNormal,vCloth;
        flat varying int vType;
        void main(){
            int id=vType;
            vec3 p=vPos;
            // Fade only at the hard camera stop, keeping the model and
            // its shadow intact while passing close to a pillar.
            float arm=distance(uPlayer+vec3(0.,0.,1.34),cameraPosition);
            if(arm<1.53 && smoothstep(.78,1.53,arm)<dither()+.5)discard;
            vec3 view=normalize(cameraPosition-p);
            vec3 n=normalize(vNormal);
            if(dot(n,view)<0.)n=-n;
            vec3 face=faceNormal(p);
            if(id==7 || id==8 || id==11)n=normalize(n*.61+face*.39);
            else n=normalize(n*.81+face*.19);
            vec4 swatch=uDye[id];
            vec3 col=swatch.rgb;
            float metal=swatch.w;
            vec2 uv=vec2(vCloth.x+.433*vCloth.y,vCloth.z+.4*vCloth.y);
            vec3 grain=texture2D(uStone,uv*4.21).rgb;
            float ao=.59+.41*smoothstep(-.043,.693,vCloth.z);
            ao*=.86+.23*n.z;
            float sun=shade(p,n,1.);
            col*=.684+.312*grain.g+.334*grain.r;
            vec3 light=lightSurface(col,n,p,metal,ao,sun);
            float rim=pow(1.-sat(dot(view,n)),2.);
            if(id==7 || id==8) {
                light+=col*vec3(.69,.44,.28)*abs(dot(n,uSun))*(.64+.36*sun);
                light+=rim*vec3(.244,.081,.036)*(.51+.49*sun);
            }
            if(id==5)light+=rim*.026*vec3(1.,.693,.441);
            if(id==9 || id==11)light+=rim*col*.254;
            if(id==10)light+=col*(1.9+.43*sin(uTime*2.7));
            gl_FragColor=paint(p,light);
        }`,variables);
    const depth=r.shader(keeperVertex,'void main(){gl_FragColor=vec4(0.);}',variables,{colorWrite:false});
    const mesh=r.add(new T.Mesh(a.keeper,mat),true,depth);
    mesh.name='守潮人';
    mesh.geometry.boundingSphere.radius=1.89;
    function update(t,dt,player,floor) {
        mesh.position.copy(player.position);
        mesh.rotation.z=-player.yaw;
        rig.pose(t,dt,player,floor);
        stride.set(rig.amount,rig.run,Math.min(3,Math.max(-3,player.turn||0)));
        return rig.step;
    }
    return {mesh,update,rig};
}
