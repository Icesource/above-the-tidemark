import * as T from 'three';
import {random,noise,ridge,TAU,smooth,dist2,SEA} from './common.js';
import {shadows} from './light.js';
import {instances,leaves} from './range.js';

const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const UP=v(0,0,1);
const radial=(a,h=0)=>v(Math.cos(a),Math.sin(a),h);

function sapling(id){
    const R=random(id*74+186),stems=[],st=[],branch=[],uv=[],shade=[],indices=[],twigs=[];
    const conifer=id<2;
    const trunk=conifer?.012:.028;
    function wood(a,b,r,s,k){
        const normal=b.clone().sub(a).normalize();
        const u=(Math.abs(normal.z)>.8?v(1,0,0):UP.clone()).cross(normal).normalize();
        const w=normal.clone().cross(u);
        let j=stems.length/3;
        for(let i=0;i<k;i++){
            const t=TAU*i/k;
            const n=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w,Math.sin(t));
            stems.push(...a.clone().addScaledVector(n,r).toArray(),...b.clone().addScaledVector(n,s).toArray());
            st.push(.5+.5*n.z,.5+.5*n.z);
            const h=j+2*i,l=j+2*((i+1)%k);
            indices.push(h,l,h+1,h+1,l,l+1);
        }
    }
    function leaf(centre,horizontal,vertical,tile,shadow=1){
        const first=branch.length/3;
        for(let i=0;i<4;i++){
            const a=(i===1||i===2)?1:0,b=i>1?1:0;
            const p=centre.clone().addScaledVector(horizontal,a-.5).addScaledVector(vertical,b-.5);
            branch.push(p.x,p.y,p.z);
            uv.push((tile%6+.01+.98*a)/6,(Math.floor(tile/6)+.99-.98*b)/6);
            const d=radial(Math.atan2(p.y,p.x),p.z-.484).normalize();
            shade.push(shadow*R(.681,1.21)*(.761+.3*b),d.x,d.y);
        }
        twigs.push(first,first+1,first+2,first+2,first+3,first);
    }
    let base=v(0,0,-.074);
    const nodes=[base];
    const bend=R(-.12,.135),cap=conifer?.994:.593;
    for(let i=0;i<7;i++){
        const f=(i+1)/7;
        const p=v((f*f*bend+Math.sin(f*7)*.013)*(conifer?.21:1.),Math.sin(f*5)*.021*(conifer?.41:1.),f*cap);
        wood(base,p,trunk*(1-(f-1/7)*.864)*(i===0?1.463:1.),trunk*(1-f*.864),i<3?10:7);
        nodes.push(p);base=p;
    }
    for(let k=0;k<8;k++){
        const a=k*2.39;
        wood(nodes[1].clone(),radial(a,-.42).multiplyScalar(trunk*3.4),trunk*.71,trunk*.18,5);
    }
    if(conifer){
        const start=R(.13,.21);
        const width=R(.189,.241);
        const count=82;
        for(let i=0;i<count;i++){
            const q=i/count,t=start+q*(1-start);
            const k=Math.floor(t*7);
            const a=i*2.4+R(-.27,.28);
            const p=nodes[k].clone().lerp(nodes[k+1],t*7-k);
            const length=width*(.122+.921*(1-q)**.76)*R(.68,1.37)*Math.min(1,.52+q*7);
            const d=radial(a,R(-.51,.02)+q*.659).multiplyScalar(length);
            const shape=radial(a+1.57).multiplyScalar(length*R(.911,1.462));
            const end=p.clone().add(d);
            if(i%2===0)wood(p,end,.0039,.00064,4);
            const centre=p.clone().lerp(end,.487);
            const tile=16+Math.floor(R(0,3));
            leaf(centre,shape,d,tile,.78+q*.22);
            leaf(centre,shape.clone().applyAxisAngle(d.clone().normalize(),1.18),d,tile,.67+q*.367);
            if(i<58){
                const fan=d.clone().applyAxisAngle(UP,R(-.641,.641));
                fan.z-=length*.32;
                leaf(p.clone().lerp(end,.64),shape,fan,tile,.79);
            }
        }
        for(let i=0;i<4;i++)leaf(nodes[7],radial(i*TAU/4).multiplyScalar(.097),v(0,0,.169),16,.95);
    }else{
        // Several height tiers and crooked scaffolds, with overlapping fans
        // of the actual alder and birch sprays from the Blender scene.
        const branches=id===2?11:9;
        for(let i=0;i<branches;i++){
            const a=i*2.399+R(-.41,.35);
            const p=nodes[i===0?6:2+Math.floor(R(0,4))];
            const d=radial(a).multiplyScalar(i===0?.046:R(.115,.345));
            d.z=(i===0?.874:R(.51,.81))-p.z;
            const elbow=p.clone().addScaledVector(d,.51).addScaledVector(radial(a),.048);
            const tip=p.clone().add(d);
            wood(p,elbow,.0156,.0081,7);wood(elbow,tip,.0081,.004,6);
            for(let j=0;j<5;j++){
                const direction=2.41*j+a;
                const end=tip.clone().addScaledVector(radial(direction,R(-.476,.937)),R(.035,.141));
                wood(tip,end,.0047,.001,4);
                const size=R(.177,.37);
                for(let l=0;l<3;l++){
                    const angle=direction+l*1.04;
                    const chord=radial(angle).multiplyScalar(size);
                    const fan=radial(angle+Math.PI*.5).multiplyScalar(R(-.71,.622)*size);
                    fan.z=size*R(.681,1.22);
                    if(l===1)fan.applyAxisAngle(chord.clone().normalize(),1.171);
                    const t=id===2?19:id===3?20:(j%2?20:21);
                    leaf(end,chord,fan,t,R(.749,1.241));
                }
            }
        }
    }
    const bark=new T.BufferGeometry(),leaves=new T.BufferGeometry();
    bark.setAttribute('position',new T.Float32BufferAttribute(stems,3));
    bark.setAttribute('tone',new T.Float32BufferAttribute(st,1));
    bark.setIndex(indices);
    leaves.setAttribute('position',new T.Float32BufferAttribute(branch,3));
    leaves.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    leaves.setAttribute('crown',new T.Float32BufferAttribute(shade,3));
    leaves.setIndex(twigs);
    return {bark,leaves};
}

function grove(world,fields) {
    const land=world.land,R=random(34963);
    const trees=[];
    function plant(x,y,id,h,scale=1) {
        const z=land.sample(x,y)-.065;
        const fir=id<2;
        const angle=R(0,TAU);
        const w=scale*R(.78,1.17);
        const radius=(fir?.014:.032)*h*w;
        trees.push({x,y,z,id,h,w,angle,tone:R(.731,1.29),tint:R(),species:fir?Math.floor(R(0,8)):Math.floor(R(8,16))});
        world.disk(x,y,Math.max(.061,radius),z+h*(fir?.87:.5));
        fields.stamp(x,y,(fir?.254:.563)*h*w,z+h*(fir?.937:.832),.776,fir?.623:.856);
    }
    for(let y=-174;y<269;y+=3.14){
        for(let x=-199;x<222;x+=3.14){
            const px=x+R(-1.32,1.32),py=y+R(-1.32,1.32);
            const h=land.sample(px,py);
            if(h<SEA+1.97 || land.road(px,py)<2.32 || Math.hypot(...land.gradient(px,py))>1.41)continue;
            if(dist2(px,py-6)<339 || (px>-12 && py>-14 && px<11 && py<30))continue;
            if(dist2(px+48,py+59)<269 || dist2(px+76,py-64)<319 || dist2(px-85,py-37)<196 ||
               dist2(px-102,py-182)<165 || dist2(px-26,py-251)<263)continue;
            const density=ridge(px*.023,py*.029)+.31*noise(.13*px,.137*py)
                +.64*smooth(96,164,Math.abs(px))+.384*smooth(59,76,py)*smooth(153,113,py);
            if(R()>.665*smooth(-.436,.811,density))continue;
            const fir=noise(px*.043,py*.039)+R(-.38,.49)+density*.27>.176;
            const id=fir?Math.floor(R(0,2)):Math.floor(R(2,5));
            let height=(fir?R(6.6,18.3):R(4.5,10.5))*(.716+.428*smooth(.0,.827,density));
            if(py>0 && py<114 && Math.abs(px)<.67*py+5.73 && h+height>-.124*py-1.6){
                height=-.121*py-1.68-h;if(height<3.12)continue;
            }
            if(py>0 && py<40 && Math.abs(px)<7.2+py*.346)continue;
            plant(px,py,id,height);
        }
    }
    for(const args of [[8.39,-1.32,3,10.31],[9.31,-.14,2,8.35],[5.3,-4.76,3,7.63],
        [-9.72,6.17,2,6.8],[-12.6,13.55,0,12.82],[-12.6,17.1,3,5.51],[-16.1,18.,2,7.61],
        [-11.9,-5.24,2,8.7],[-14.,-9.76,1,13.81],[9.45,-14.24,1,12.51],[13.2,15.4,1,5.6],
        [18.4,15.91,2,9.6],[-20.,126.,4,8.43],[-17.,124.,0,12.29]])plant(...args);
    return trees;
}

const timber=/* glsl */`
    attribute vec4 trunk,twig;
    varying vec3 vPos;
    #ifdef CROWN
        attribute vec3 crown;
        varying vec2 vUv;
        varying vec3 vColor;
    #endif
    void main(){
        vec3 p=position*vec3(twig.x,twig.x,1.)*trunk.w;
        p.xy=rotate2(twig.y)*p.xy;
        vPos=trunk.xyz+p;
        #ifdef CROWN
            vPos.x+=wind(vPos.xy*.347+position.z)*p.z*(.0072+.003*sin(uTime*3.8+p.z));
            vUv=uv;
            vec2 d=rotate2(twig.y)*crown.yz;
            vColor=vec3(crown.x*twig.z,sat(dot(d,uSun.xy)*.5+.51),sat(position.z));
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;

export function forest(r,world,fields){
    const trees=grove(world,fields);
    const wood=r.shader(timber,shadows+/* glsl */`
        varying vec3 vPos;
        void main(){
            vec3 p=vPos;
            vec3 n=faceNormal(p);
            vec3 bark=mineral(p*vec3(3.017,3.282,.476),n);
            n=relief(p,n,.018*bark.r+.011*bark.b);
            vec3 timber=mix(vec3(.029,.011,.005),vec3(.164,.093,.041),sat(bark.g+bark.r-.492))*(.351+bark.r);
            float s=shade(p,n,.354);
            gl_FragColor=paint(p,lightSurface(timber,n,p,.0,.68,s));
        }`);
    const crown=r.shader(timber,shadows+leaves+/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vColor;
        void main(){
            vec3 green=leafSample(vUv).rgb;
            float ao=(.42+.604*vColor.z)*vColor.x;
            float sun=shade(vPos,vec3(0.,0.,1.),.215+.77*vColor.y);
            vec3 lit=skyLight(vec3(0.,0.,.71))*.918+sunshine()*(.049+.691*sun)*(.23+.78*vColor.y);
            gl_FragColor=paint(vPos,green*ao*lit);
        }`,{},{defines:{CROWN:1}});
    const canopyShadow=r.shader(timber,/* glsl */`
        varying vec2 vUv;
        void main(){if(texture2D(uPlants,vUv).a<.532)discard;gl_FragColor=vec4(0.);}
        `,{},{defines:{CROWN:1},colorWrite:false});
    const boleShadow=r.shader(timber,'void main(){gl_FragColor=vec4(0.);}',{}, {colorWrite:false});
    const classes=[];
    for(let id=0;id<5;id++){
        const model=sapling(id);
        const attrs={trunk:[4,new Float32Array(512*4)],twig:[4,new Float32Array(512*4)]};
        const bark=r.add(new T.Mesh(instances(model.bark,attrs),wood),false,boleShadow);
        const leaves=r.add(new T.Mesh(instances(model.leaves,attrs),crown),false,canopyShadow);
        leaves.renderOrder=7;
        const models=[bark,leaves];
        for(const mesh of models)mesh.frustumCulled=false;
        classes.push({attrs,models,count:0});
    }
    const all=[],growth=[];
    for(const t of trees){
        all.push(t.x,t.y,t.z,t.species);
        growth.push(t.w*t.h,t.angle,t.h,0);
    }
    const farMaterial=r.shader(/* glsl */`
        attribute vec4 origin,growth;
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vShade;
        uniform float uLod;
        void main(){
            float d=distance(origin.xy,uPlayer.xy);
            float scale=origin.w<7.5?.762:.712;
            vec2 side=normalize(vec2(viewMatrix[0].x,viewMatrix[1].x));
            float height=(position.y+.339)/scale;
            vPos=origin.xyz+vec3(side*growth.x*position.x/scale,height*growth.z);
            vShade=vec3(height,.54+.4*position.x,.86+.137*sin(growth.y));
            vUv=(vec2(mod(origin.w,6.),floor(origin.w/6.))+(vec2(uv.x,1.-uv.y)-.5)*.989+.5)/6.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
            if(d<uLod-5. && uMirror<.5)gl_Position=vec4(3.,3.,3.,1.);
        }`,leaves+/* glsl */`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vShade;
        void main(){
            vec3 leaf=leafSample(vUv).rgb;
            float value=sat(vShade.x+.24)*vShade.z;
            vec3 light=skyLight(vec3(.0,.0,.82))+sunshine()*vShade.y*.472;
            gl_FragColor=paint(vPos,leaf*value*light);
        }`,{uLod:{value:55}});
    const far=r.add(new T.Mesh(instances(new T.PlaneGeometry(1,1),{origin:[4,all],growth:[4,growth]}),farMaterial));
    far.frustumCulled=false;far.renderOrder=4;
    let cx=-1e4,cy=-1e4,quality=-1;
    return function draw(p,q=2){
        if(dist2(cx-p.x,cy-p.y)<2.4 && quality===q)return;
        quality=q;cx=p.x;cy=p.y;
        const radius=[28,43,57][q];
        farMaterial.uniforms.uLod.value=radius;
        for(const group of classes)group.count=0;
        for(const t of trees){
            if(dist2(t.x-p.x,t.y-p.y)>radius*radius)continue;
            const target=classes[t.id];
            if(target.count>=512)continue;
            const first=target.count++*4;
            target.attrs.trunk[1].set([t.x,t.y,t.z,t.h],first);
            target.attrs.twig[1].set([t.w,t.angle,t.tone,t.tint],first);
        }
        for(const batch of classes){
            for(const model of batch.models){
                model.visible=batch.count>0;
                model.geometry.instanceCount=batch.count;
                for(const k of ['trunk','twig'])model.geometry.attributes[k].needsUpdate=true;
            }
        }
    };
}
