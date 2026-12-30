import {renderer} from './renderer.js';
import {archive,stream} from './archive.js';
import {sky,lake} from './sky.js';
import {range} from './range.js';
import {monuments} from './monuments.js';
import {generate,places} from './land.js';
import {ground} from './ground.js';
import {keeper} from './keeper.js';
import {Walkable,Traveller,Chase} from './walk.js';
import {controls} from './controls.js';
import {Guide} from './guide.js';
import {approach} from './common.js';
import {meadow} from './meadow.js';
import {shadeField} from './daylight.js';
import {forest} from './woods.js';
import {shore} from './shore.js';
import {lights} from './waymarks.js';
import {courts} from './courts.js';
import {Passage,flotilla,interaction} from './voyage.js';
import {falls,vapour,motes} from './spray.js';
import {migration} from './flocks.js';
import {valleySound} from './sound.js';
import {stage,ready,failure,hud} from './interface.js';

const paint=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const el=id=>document.getElementById(id);
const canvas=el('canvas');

async function start(){
    stage(.064,'展开行旅图');
    await paint();
    const r=renderer(canvas);
    const a=await archive((v,s)=>stage(v,s||'绘制山脊'));
    r.resources(a);
    sky(r);lake(r);range(r,a);
    const buildings=monuments(r,a);
    stage(.61,'铺设旧岸山径');
    await paint();
    const land=generate();
    const field=shadeField(r,land),floor=ground(r,land);
    const world=new Walkable(land),actor=new Traveller(world),player=actor.position;
    const hero=keeper(r,a),chase=new Chase(r.camera,actor);
    const guide=new Guide(actor,chase);
    const flora=meadow(r,a);
    const woods=forest(r,world,field);
    const sites=courts(r,buildings.gate,world,field);
    lights(r,buildings.gate,world,field);
    const stone=shore(r,a,world,field);
    const ferry=new Passage(r,buildings,actor,chase);
    const pilots=flotilla(r,a,buildings.vessel);
    field.finish();
    const startle=migration(r);
    falls(r);vapour(r);motes(r);
    const sound=valleySound();
    let time=0,dusk=0,evening=false,free=false;
    let photo=false,figure=true,snapshot=false,transitioning=false;
    const touch=matchMedia('(pointer:coarse)').matches;
    let q=touch?1:2,level='auto',measure=0,frames=0;
    let rescale=true;
    const ui=hud(land,dispatch,i=>travel(i));
    const input=controls(canvas,chase,dispatch);

    function warp(i){
        guide.stop();
        actor.warp(i);
        chase.warp(i);
        ferry.prepare(i);
        free=false;
        r.invalidate();
        ui.restore(i);
    }
    function curtain(change){
        if(transitioning)return;
        transitioning=true;
        input.clear();
        el('fade').classList.add('on');
        setTimeout(()=>{
            change();
            input.clear();
            el('fade').classList.remove('on');
            transitioning=false;
        },364);
    }
    function travel(i){
        ui.dismiss();
        if(photo)dispatch('photo');
        curtain(()=>warp(i));
    }
    function interact(){
        if(photo || transitioning)return;
        const job=interaction(player,ferry);
        switch(job){
            case 'land':travel(ferry.port?6:7);break;
            case 'descend':travel(7);break;
            case 'ascend':travel(8);break;
            case 'embark':case 'return':
                // Reserve the berth before decelerating under the fade.
                guide.stop();curtain(()=>ferry.start(job==='return'?1:0));
                break;
            case 'sundial':dispatch('light');break;
            case 'bell':
                if(sites.ring(time)){
                    startle(time);
                    if(!sound.bell())ui.notify('开启环境声后可以听见钟声');
                }
                break;
        }
    }
    async function dispatch(name,param){
        if(name==='escape'){
            if(ui.isOpen())name='close';
            else if(document.body.classList.contains('quiet'))name='hide';
            else if(photo)name='photo';
            else name='help';
        }
        switch(name){
            case 'close':input.clear();ui.dismiss();break;
            case 'map':case 'help':
                input.clear();
                ui.panel(name,player,chase.yaw,level,ferry);
                el('trace').textContent=guide.active?'结束循灯':guide.near()?'循灯下山':'从山门循灯下山';
                break;
            case 'guide':case 'trace':
                if(transitioning)return;
                ui.dismiss();
                if(guide.active){guide.stop();break;}
                if(photo)dispatch('photo');
                if(!guide.begin()){
                    if(name==='trace')curtain(()=>{warp(0);guide.begin();});
                    else ui.notify('靠近红绸路灯或打开行旅图，即可循灯下山',2970);
                }
                break;
            case 'centre':
                ui.dismiss();
                if(ferry.riding){chase.yaw=0;chase.pitch=0;chase.zoom=4.67;}
                else chase.centre();
                break;
            case 'light':
                evening=!evening;
                ui.brighten(evening);
                break;
            case 'gate':travel(0);break;
            case 'use':interact();break;
            case 'run':
                el('dash').setAttribute('aria-pressed',String(param));
                ui.notify(param?'奔跑':'漫步',960);
                break;
            case 'audio':
                try{
                    const active=await sound.toggle();
                    ui.audio(active);
                    ui.notify(active?'环境声已开启':'已静音');
                } catch {ui.notify('浏览器暂未允许播放声音');}
                break;
            case 'photo':
                photo=!photo;figure=true;
                document.body.classList.remove('quiet');
                ui.photo(photo);
                ui.button('figure').setAttribute('aria-pressed','true');
                break;
            case 'figure':
                figure=!figure;
                ui.button('figure').setAttribute('aria-pressed',String(figure));
                break;
            case 'shot':snapshot=true;break;
            case 'hide':ui.quiet();break;
            case 'full':
                try{
                    if(document.fullscreenElement)await document.exitFullscreen();
                    else await document.documentElement.requestFullscreen();
                }catch{ui.notify('此浏览器未允许全屏');}
                ui.dismiss();break;
            case 'quality':
                level=param;
                q=level==='auto'?(touch?1:2):Number(level);
                rescale=true;
                break;
        }
    }

    function resize(){
        const w=Math.max(2,innerWidth),h=Math.max(2,innerHeight);
        const area=[850000,1590000,level==='auto'?2850000:4860000][q];
        const dpr=Math.min(devicePixelRatio,q===0?.85:q===1?1.26:2.05,Math.sqrt(area/(w*h)));
        document.body.classList.toggle('landscape',w>h);
        r.size(w,h,dpr,q);
        measure=frames=0;rescale=false;
    }
    function adapt(delta) {
        if(level!=='auto' || time<1.6 || photo || transitioning || delta>.35)return;
        measure+=delta;frames++;
        if(measure>=2.65){
            if(q>0 && frames/measure<(q===2?38:26)){
                q--;rescale=true;
            }
            measure=frames=0;
        }
    }
    function saveShot(){
        const title=el('landmark').textContent;
        canvas.toBlob(blob=>{
            if(!blob){ui.notify('未能保存画面');return;}
            const a=document.createElement('a');
            a.download='潮痕之上 · '+title+' '+new Date().toISOString().slice(0,19).replaceAll(':','-')+'.png';
            const url=URL.createObjectURL(blob);
            a.href=url;
            document.body.append(a);
            a.click();a.remove();
            setTimeout(()=>URL.revokeObjectURL(url),20000);
            ui.notify('已生成 PNG 画面');
        },'image/png');
    }
    addEventListener('resize',()=>{rescale=true;});
    document.addEventListener('visibilitychange',()=>{
        sound.freeze(document.hidden);tick=performance.now();measure=frames=0;
    });
    let lost=false;
    canvas.addEventListener('webglcontextlost',event=>{
        event.preventDefault();lost=true;failure(Error('图形设备暂时中断，正在等待浏览器恢复。'));
    });
    canvas.addEventListener('webglcontextrestored',()=>{
        r.invalidate();rescale=true;lost=false;ready();
    });
    let tick=performance.now(),frame=0;
    function loop(now){
        requestAnimationFrame(loop);
        const delta=Math.max(0,(now-tick)/1000);
        tick=now;
        if(document.hidden||lost)return;
        const paused=ui.isOpen();
        if(paused&&!rescale&&!snapshot)return;
        if(rescale)resize();
        const dt=paused?0:Math.min(.098,delta);
        time+=dt;
        const intent=guide.drive(dt,input.poll(dt));
        if(ferry.advance(dt)&&!transitioning)travel(ferry.port?6:7);
        if(!free && !ferry.riding && !paused){
            actor.move(transitioning?{x:0,y:0}:intent,chase.yaw,dt);
            chase.update(dt,intent);
        }
        dusk=approach(dusk,Number(evening),2.59,dt);
        ferry.pose(time);
        pilots(time);
        hero.mesh.visible=figure;
        r.U.uAbsent.value=figure?0:1;
        if(!actor.pause){
            const step=hero.update(time,dt,actor,ferry.riding?ferry.deck:world.floor);
            sound.update(time,actor,step,ferry.riding);
        }
        flora(player,r.camera.position,q);woods(player,q);
        stone(player,q);
        sites.rotate(time);
        floor(player.x,player.y,player.z);
        ui.tick(time,player,chase,ferry,guide);
        if(snapshot){
            const target=touch?1920:3200;
            r.size(innerWidth,innerHeight,target/Math.max(innerWidth,innerHeight),2);
        }
        r.draw(player,time,dusk);
        if(snapshot){saveShot();snapshot=false;rescale=true;}
        frame++;
        adapt(delta);
    }
    stage(.86,'点亮悬潮仪');
    await paint();
    tick=performance.now();loop(tick);
    await paint();ready();
    async function polish(pending){
        if(location.protocol==='file:')return;
        const status=el('stream');
        status.hidden=false;status.disabled=true;
        status.textContent='高清细节　0%';
        const missed=await stream(part=>r.upgrade(a,part),fraction=>{
            status.textContent='高清细节　'+Math.min(99,Math.floor(fraction*100))+'%';
        },pending);
        if(missed.length){
            status.disabled=false;
            status.textContent='重新载入高清细节 ↻';
            status.onclick=()=>polish(missed);
        }else{
            status.hidden=true;
            document.body.classList.add('polished');
        }
    }
    polish();

    if(__DIAGNOSTICS__){
        function view(x=-.171,y=.11,z=-.052,yaw=.01588,pitch=.159,fov=2*Math.atan(.69364/r.camera.aspect)*180/Math.PI,late=0){
            free=true;
            r.camera.position.set(x,y,z);
            r.camera.fov=fov;
            r.camera.updateProjectionMatrix();
            r.camera.lookAt(x+Math.sin(yaw),y+Math.cos(yaw),z+Math.tan(pitch));
            dusk=late;evening=late;r.invalidate();
        }
        function stand(i,yaw,pitch=-.12,late=0){
            const [x,y]=places[i].xy;
            const z=world.floor(x,y);
            player.set(x,y,z);
            view(x,y,z+1.67,yaw??places[i].yaw,pitch,58,late);
        }
        globalThis.valley={r,a,player,view,land,stand,actor,hero,buildings,world,warp,chase,ferry,dispatch,
            frame:()=>frame,quality:()=>q};
    }
}
start().catch(e=>{console.error(e);failure(e)});
