// All light calculations happen in scene-linear RGB. Colours are displayed
// through the same film curve for the lake, distant landscape and figures.
export const shared=/* glsl */`
uniform float uTime,uLate,uMirror;
uniform vec3 uSun,uPlayer;
uniform sampler2D uStone,uPlants,uCloud;
const float SEA=-86.0;
const float PI=3.14159265359;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float pow4(float v){v*=v;return v*v;}
mat2 rotate2(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
float wind(vec2 p){
    return sin(dot(p,vec2(.52,-.216))+uTime*1.76)
        +.36*sin(dot(p,vec2(1.34,.73))+uTime*3.2)
        +.17*sin(dot(p,vec2(4.67,1.3))+uTime*4.74);
}
`;

export const fog=/* glsl */`
vec3 display(vec3 col) {
    col=max(col,vec3(0.));
    col=mix(vec3(dot(vec3(.26,.65,.09),col)),col,.978);
    col=max(vec3(.0),col-.0014);
    vec3 rgb=(col*(2.14*col+.067))/(col*(2.12*col+.832)+.21);
    return sqrt(max(rgb,vec3(.0)));
}
float dither(){
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
}
vec4 finish(vec3 rgb) {return vec4(display(rgb)+.004*dither(),1.);}
vec3 mist(vec3 pos,vec3 col) {
    vec3 d=pos-cameraPosition;
    float dist=length(d);
    float h=max(0.,pos.z+68.);
    float elev=sat(h*.0015);
    float humidity=exp(-h*.0041);
    float low=exp(-h*.013);
    float toward=pow(max(0.,dot(d/max(dist,.001),uSun)),9.);
    float depth=max(dist-14.,0.)*.001;
    float density=depth*(.13+.168*humidity+.071*low);
    vec3 trans=exp(-density*mix(vec3(1.48,1.,.72),vec3(.92,1.,1.18),uLate));
    float lateLight=pow(max(.0,dot(d/max(dist,.001),uSun)),55.);
    vec3 high=mix(vec3(.13,.317,.532),vec3(.29,.156,.154)+toward*vec3(.54,.221,.039),uLate);
    vec3 wash=mix(vec3(.43,.64,.78),vec3(.53,.299,.246)+vec3(1.8,.66,.29)*toward,uLate);
    vec3 glow=mix(high,wash,humidity);
    glow+=low*mix(vec3(.08,.069,.043),vec3(.181,.064,.035),uLate);
    glow+=uLate*lateLight*vec3(1.22,.616,.228);
    vec3 scattered=(1.-exp(-density*vec3(.72,.89,1.12)))*glow;
    scattered*=mix(.54,1.,smoothstep(.01,2.4,depth));
    return col*trans+scattered;
}
vec4 paint(vec3 pos,vec3 col) {
    if(uMirror>.5 && pos.z<SEA-.43)discard;
    return finish(mist(pos,col));
}
vec3 skyLight(vec3 n){
    return mix(vec3(.245,.393,.526),vec3(.138,.151,.239),uLate)*(.694+.306*n.z);
}
vec3 sunshine(){
    return mix(vec3(3.92,2.956,1.959),vec3(4.12,1.602,.643),uLate);
}
vec3 faceNormal(vec3 pos){
    return normalize(cross(dFdx(pos),dFdy(pos)));
}
// A small analytic height perturbation for plaster, woven cloth and stone.
vec3 relief(vec3 pos,vec3 n,float height){
    vec3 x=dFdx(pos),y=dFdy(pos);
    vec3 a=cross(y,n),b=cross(n,x);
    float det=dot(x,a);
    vec3 g=sign(det)*(dFdx(height)*a+dFdy(height)*b);
    return normalize(max(abs(det),1.e-12)*n-g);
}
vec3 mineral(vec3 p,vec3 n){
    vec3 w=n*n; w*=w;
    vec3 t=texture2D(uStone,p.zy).rgb*w.x+texture2D(uStone,p.xz).rgb*w.y+texture2D(uStone,p.xy).rgb*w.z;
    return t/max(.001,w.x+w.y+w.z);
}
vec3 lightSurface(vec3 albedo,vec3 n,vec3 p,float metal,float ao,float shadow){
    vec3 eye=normalize(cameraPosition-p);
    float facing=sat(dot(n,eye));
    float diffuse=max(0.,dot(n,uSun));
    vec3 h=normalize(eye+uSun);
    float highlight=pow(sat(dot(n,h)),mix(29.,74.,metal));
    vec3 edge=vec3(.168,.337,.42)*mix(1.,.47,uLate)*pow4(1.-facing)*(.04+metal);
    vec3 ambient=skyLight(n)+vec3(.089,.062,.025)*(.5-.5*n.z);
    vec3 light=sunshine()*shadow;
    vec3 spec=mix(vec3(.027),albedo*1.13+.124,metal);
    return (albedo*(ambient*ao+light*diffuse*mix(.52,1.,ao))+
            spec*highlight*light*(.28+diffuse)*ao+edge*ao);
}
`;

export const shadows=/* glsl */`
uniform sampler2D uCover;
float hillside(vec2 p) {
    vec2 uv=((p+vec2(239.,212.))*2.+.5)/vec2(1025.,1089.);
    vec2 s=texture2D(uCover,uv).rg;
    return mix(s.r,s.g,uLate);
}
uniform highp sampler2D uShadow;
uniform mat4 uShadeMatrix;
uniform float uShadowStep;
float readShadow(vec2 uv,float z) {
    return step(z,texture2D(uShadow,uv).r);
}
float shade(vec3 p,vec3 n,float farShade) {
    if(uMirror>.5)return farShade;
    vec3 q=(uShadeMatrix*vec4(p+n*.027+uSun*.017,1.)).xyz*.5+.5;
    float border=max(max(abs(q.x-.5),abs(q.y-.5)),abs(q.z-.5));
    if(border>=.499)return farShade;
    float z=q.z-.000116-.000146*(1.-sat(dot(n,uSun)));
    vec2 s=vec2(uShadowStep,0.);
    vec2 uv=q.xy;
    // A rotated grid keeps the penumbra stable as the camera moves.
    float lit=readShadow(uv,z)*2.
        +readShadow(uv+s.xy+s.yx*.37,z)+readShadow(uv+s.yx-s.xy*.37,z)
        +readShadow(uv-s.xy-s.yx*.37,z)+readShadow(uv-s.yx+s.xy*.37,z)
        +readShadow(uv+s*1.68-s.yx*.89,z)+readShadow(uv+s.yx*1.68+s*.89,z)
        +readShadow(uv-s*1.68+s.yx*.89,z)+readShadow(uv-s.yx*1.68-s*.89,z);
    return mix(lit*.1,farShade,smoothstep(.363,.497,border));
}
`;
