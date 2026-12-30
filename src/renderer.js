import * as T from 'three';
import {shared,fog} from './light.js';
import {SEA, mix} from './common.js';

T.Object3D.DEFAULT_UP.set(0,0,1);
const day=new T.Vector3(1,-.394,.371).normalize();
const late=new T.Vector3(.34643,.9869,.2946).normalize();
const up=new T.Vector3(0,0,1);
const v=new T.Vector3();
const vec=x=>({value:x});

export function renderer(canvas) {
    const gl=canvas.getContext('webgl2',{
        alpha:false,antialias:true,depth:true,stencil:false,
        powerPreference:'high-performance',preserveDrawingBuffer:false
    });
    if(!gl)throw Error('当前浏览器没有启用 WebGL 2。请开启硬件加速，或在较新版的浏览器中打开。');
    const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true});
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.info.autoReset=false;
    const scene=new T.Scene();
    const camera=new T.PerspectiveCamera(54,1,.14,22600);
    const mirror=new T.PerspectiveCamera();
    const sunView=new T.OrthographicCamera(-25,25,25,-25,.5,178);
    const buffer=new T.WebGLRenderTarget(1024,576,{depthBuffer:true});
    const depth=new T.WebGLRenderTarget(2048,2048,{depthBuffer:true});
    depth.depthTexture=new T.DepthTexture(2048,2048,T.UnsignedIntType);
    depth.texture.generateMipmaps=false;
    depth.texture.minFilter=T.NearestFilter;
    depth.texture.magFilter=T.NearestFilter;
    mirror.layers.set(1);
    sunView.layers.set(2);
    const U={
        uTime:vec(0),uLate:vec(0),uMirror:vec(0),uAbsent:vec(0),
        uSun:vec(day.clone()),uPlayer:vec(new T.Vector3()),
        uWake:vec(new T.Vector4(0,0,0,0)),
        uCloud:vec(null),uStone:vec(null),uPlants:vec(null),
        uShadow:vec(depth.depthTexture),uShadowStep:vec(1/2048),uShadeMatrix:vec(new T.Matrix4()),
        uReflection:vec(buffer.texture),uReflectMatrix:vec(new T.Matrix4())
    };
    const passes=[],detail=[];
    let preset=2;
    const materials=new Set();
    function shader(vert,frag,uniforms={},options={}) {
        const mat=new T.ShaderMaterial({
            uniforms:{...U,...uniforms},
            vertexShader:shared+vert, fragmentShader:shared+fog+frag,
            side:T.DoubleSide,...options
        });
        materials.add(mat);
        return mat;
    }
    function add(mesh, reflect=true, cast=false) {
        const g=mesh.geometry;
        if(g.userData.distant)detail.push({mesh,high:g,low:g.userData.distant});
        if(reflect)mesh.layers.enable(1);
        if(cast){
            mesh.layers.enable(2);
            if(cast!==true)passes.push([mesh,mesh.material,cast]);
            else passes.push([mesh,mesh.material,opaque]);
        }
        scene.add(mesh);
        return mesh;
    }
    const opaque=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
    let reflect=true,mirrorRate=3,frame=0,lastReflect=-50;
    let width=1,height=1;
    const lastDir=new T.Vector3();
    const lastEye=new T.Vector3(0,0,-1e3);
    const forward=new T.Vector3();
    function chooseMeshes(coarse){
        for(const {mesh,low,high} of detail){
            const name=high.name;
            let reduce=coarse || preset===0;
            if(!reduce){
                if(name==='gate')reduce=Math.hypot(camera.position.x+7,camera.position.y-14)>[0,65,161][preset];
                else if(name==='ship')reduce=mesh.position.distanceTo(camera.position)>[0,164,407][preset];
                else if(name==='snow5')reduce=preset===1 || mesh.rotation.z!==0;
                else if(preset===1 && name!=='keeper'){
                    reduce=name==='arches'?Math.abs(camera.position.y-1510)>675:
                        name==='isles'?camera.position.z>240:camera.position.y<1540;
                }
            }
            mesh.geometry=reduce?low:high;
        }
    }
    function shadow() {
        const d=U.uSun.value;
        // Stabilise the shadow texel grid on the path.
        sunView.matrixWorldAutoUpdate=true;
        sunView.position.copy(U.uPlayer.value).addScaledVector(d,83);
        sunView.lookAt(U.uPlayer.value);
        sunView.updateMatrixWorld();
        const e=sunView.matrixWorldInverse.elements;
        const s=50/depth.width;
        e[12]=Math.round(e[12]/s)*s;
        e[13]=Math.round(e[13]/s)*s;
        sunView.matrixWorldAutoUpdate=false;
        U.uShadeMatrix.value.multiplyMatrices(sunView.projectionMatrix,sunView.matrixWorldInverse);
        for(const [object,,cast] of passes)object.material=cast;
        renderer.setRenderTarget(depth);
        renderer.render(scene,sunView);
        for(const [object,main] of passes)object.material=main;
        renderer.setRenderTarget(null);
    }
    function waterView() {
        camera.getWorldDirection(forward);
        if(frame-lastReflect<mirrorRate && lastDir.dot(forward)>.997
            &&lastEye.distanceToSquared(camera.position)<6)return;
        lastReflect=frame;
        lastDir.copy(forward);
        lastEye.copy(camera.position);
        mirror.position.copy(camera.position);
        mirror.position.z=2*SEA-camera.position.z;
        forward.z=-forward.z;
        mirror.up.copy(camera.up);mirror.up.z*=-1;
        mirror.lookAt(v.copy(mirror.position).add(forward));
        mirror.aspect=camera.aspect;
        mirror.fov=Math.min(camera.fov*1.14,136);
        mirror.far=camera.far;
        mirror.near=Math.max(.38,(camera.position.z-SEA)*.17);
        mirror.updateProjectionMatrix();mirror.updateMatrixWorld();
        U.uReflectMatrix.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
        U.uMirror.value=1;
        chooseMeshes(true);
        renderer.setRenderTarget(buffer);
        renderer.render(scene,mirror);
        renderer.setRenderTarget(null);
        U.uMirror.value=0;
    }
    function resources(data){
        U.uCloud.value=data.cloud;
        U.uStone.value=data.schist;
        U.uPlants.value=data.nursery;
        for(const image of [data.schist,data.cloud,data.snow,data.nursery])renderer.initTexture(image);
    }
    // At a frame boundary replace only surface data. Keep the existing
    // meshes, transforms, uniform objects and any active animation.
    function upgrade(data,part){
        for(const [id,fresh] of Object.entries(part)){
            const old=data[id];
            if(fresh.isTexture){
                renderer.initTexture(fresh);
                for(const mat of materials)for(const u of Object.values(mat.uniforms)){
                    if(u.value===old)u.value=fresh;
                }
                for(const u of Object.values(U))if(u.value===old)u.value=fresh;
                if(old.image?.close)old.image.close();
            }else{
                if(id==='keeper')fresh.boundingSphere.radius=1.89;
                scene.traverse(mesh=>{
                    if(mesh.geometry!==old)return;
                    mesh.geometry=fresh;
                    if(fresh.userData.distant)detail.push({mesh,high:fresh,low:fresh.userData.distant});
                });
            }
            data[id]=fresh;
            old.dispose();
        }
        lastReflect=-100;
    }
    function size(w,h,ratio=1,quality=2) {
        preset=quality;
        camera.aspect=w/h;
        camera.updateProjectionMatrix();
        width=Math.max(1,Math.round(w*ratio));
        height=Math.max(1,Math.round(h*ratio));
        renderer.setSize(width,height,false);
        const ratio2=Math.min(quality===0?.37:quality===1?.49:.65,1280/Math.max(width,height));
        const waterWidth=Math.max(160,Math.round(width*ratio2));
        const waterHeight=Math.max(160,Math.round(height*ratio2));
        buffer.setSize(waterWidth,waterHeight);
        const s=quality===0?1024:quality===1?1536:3072;
        depth.setSize(s,s);
        U.uShadowStep.value=1/s;
        lastReflect=-100;
        mirrorRate=[6,4,2][quality]??2;
    }
    function draw(player,t,twilight) {
        frame++;
        renderer.info.reset();
        U.uTime.value=t;
        U.uLate.value=twilight;
        U.uSun.value.copy(day).lerp(late,twilight).normalize();
        U.uPlayer.value.copy(player);
        chooseMeshes(preset<2);
        if(passes.length)shadow();
        if(reflect)waterView();
        chooseMeshes(false);
        renderer.render(scene,camera);
    }
    return {scene,camera,renderer,gl,U,add,shader,resources,upgrade,size,draw,
        invalidate(){lastReflect=-100;},reflect(v){reflect=v;}};
}
