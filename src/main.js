import * as T from 'three';
import {renderer} from './renderer.js';
import {archive} from './archive.js';
import {sky,lake} from './sky.js';
import {range} from './range.js';
import {monuments} from './monuments.js';
import {generate,places} from './land.js';
import {ground} from './ground.js';
import {keeper} from './keeper.js';
import {Walkable,Traveller,Chase} from './walk.js';
import {controls} from './controls.js';
import {approach} from './common.js';
import {meadow} from './meadow.js';
import {shadeField} from './daylight.js';
import {forest} from './woods.js';
import {courts} from './courts.js';
import {Passage} from './voyage.js';
import {falls,vapour,motes} from './spray.js';
import {migration} from './flocks.js';
async function start(){
    const r=renderer(document.getElementById('canvas'));
    const a=await archive(()=>{});
    r.resources(a);
    sky(r);lake(r);range(r,a);
    const buildings=monuments(r,a);
    const land=generate();
    const field=shadeField(r,land),floor=ground(r,land);
    const world=new Walkable(land),actor=new Traveller(world),player=actor.position;
    const hero=keeper(r,a),chase=new Chase(r.camera,actor);
    const flora=meadow(r,a);
    const woods=forest(r,world,field);
    const sites=courts(r,buildings.gate,world,field);
    const ferry=new Passage(r,buildings,actor,chase);
    field.finish();
    migration(r);
    falls(r);vapour(r);motes(r);
    let time=0,dusk=0,evening=false,free=false;
    function warp(i){
        actor.warp(i);chase.warp(i);ferry.prepare(i);free=false;r.invalidate();
    }
    const input=controls(document.getElementById('canvas'),chase,name=>{
        if(name==='centre')chase.centre();
        if(name==='light')evening=!evening;
        if(name==='gate')warp(0);
        if(name==='use'){
            if(ferry.riding)warp(ferry.port?6:7);
            else if(player.z>800)warp(7);
            else if(player.y>2382)warp(8);
            else ferry.start();
        }
    });
    function resize(){r.size(innerWidth,innerHeight);}
    resize();
    window.onresize=resize;
    function view(x=-.171,y=.11,z=-.052,yaw=.01588,pitch=.159,fov=2*Math.atan(.69364/r.camera.aspect)*180/Math.PI,late=0){
        free=true;
        r.camera.position.set(x,y,z);
        r.camera.fov=fov;
        r.camera.updateProjectionMatrix();
        r.camera.lookAt(x+Math.sin(yaw),y+Math.cos(yaw),z+Math.tan(pitch));
        dusk=late;evening=late;r.invalidate();
    }
    let tick=performance.now(),frame=0;
    function loop(now){
        const dt=Math.min(.1,(now-tick)/1000);time+=dt;
        tick=now;
        const intent=input.poll(dt);
        if(ferry.advance(dt))warp(ferry.port?6:7);
        if(!free && !ferry.riding){
            actor.move(intent,chase.yaw,dt);
            chase.update(dt,intent);
        }
        dusk=approach(dusk,Number(evening),2.59,dt);
        ferry.pose(time);
        if(!actor.pause)hero.update(time,dt,actor,ferry.riding?ferry.deck:world.floor);
        flora(player,r.camera.position);woods(player);
        sites.rotate(time);
        floor(player.x,player.y,player.z);r.draw(player,time,dusk);
        frame++;
        requestAnimationFrame(loop);
    }
    loop(tick);
    function stand(i,yaw,pitch=-.12,late=0){
        const [x,y]=places[i].xy;
        const z=land.sample(x,y);
        player.set(x,y,z);
        view(x,y,z+1.67,yaw??places[i].yaw,pitch,58,late);
    }
    if(__DIAGNOSTICS__)globalThis.valley={r,a,player,view,land,stand,actor,hero,buildings,world,warp,chase,ferry,frame:()=>frame};
}
start().catch(e=>{console.error(e);document.body.append(e.message)});
