import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {SEA,dist2} from '../src/common.js';
import {places,paths,SKY_A,SKY_B,skyY} from '../src/land.js';
import {Traveller,Chase,COURT,DECK} from '../src/walk.js';
import {Rig} from '../src/rig.js';
import {Guide} from '../src/guide.js';
import {Passage,interaction} from '../src/voyage.js';
import {atSea} from '../src/chart.js';
import {makeValley} from './world.mjs';

const world=makeValley();
const still={x:0,y:0};
function traveller(){
    const actor=new Traveller(world);
    const camera=new T.PerspectiveCamera(54,16/9,.14,22600);
    camera.up.set(0,0,1);
    const chase=new Chase(camera,actor);
    return {actor,camera,chase};
}

test('All destinations have clear ground, a camera and a standing pose',()=>{
    const {actor,camera,chase}=traveller();
    const rig=new Rig();
    assert.equal(places.length,9);
    for(const [i,place] of places.entries()){
        actor.warp(i);
        chase.warp(i);
        const {x,y,z}=actor.position;
        assert.ok(z>SEA,place.name);
        assert.equal(world.resolve(x,y,z+.245,.32,true),false,place.name);
        const c=camera.position;
        assert.ok(c.z>world.floor(c.x,c.y),place.name);
        rig.pose(1,1/60,actor,world.floor);
        for(const m of rig.bones)assert.ok(m.elements.every(Number.isFinite));
    }
});

// Steer only through normal player input. A missed waypoint indicates an
// obstacle, a grade discontinuity or a gap at the junction of two surfaces.
function follow(points,fast=true,dt=1/60) {
    const actor=new Traveller(world);
    const p=actor.position;
    p.set(...points[0],world.floor(...points[0])+.014);
    for(const [x,y] of points.slice(1)){
        let ticks=0;
        while(dist2(x-p.x,y-p.y)>.355**2){
            const yaw=Math.atan2(x-p.x,y-p.y);
            actor.move({x:0,y:1,fast},yaw,dt);
            assert.ok(p.z>SEA,'underwater');
            if(++ticks>4/dt)assert.fail('stuck near '+p.toArray().join(', ')+' towards '+x+', '+y);
        }
    }
    return actor;
}

test('Every trail can be run in both directions',()=>{
    for(const [,points] of paths){
        follow(points);
        follow([...points].reverse(),true,1/32);
    }
});
test('Guide reaches the ferry even while looking around, and yields to manual input',()=>{
    for(const [fast,rate] of [[false,30],[true,60],[true,12]]){
        const {actor,chase}=traveller();
        const g=new Guide(actor,chase);
        assert.ok(g.begin());
        g.drive(1/rate,{x:.93,y:0,fast});
        assert.equal(g.active,false);
        assert.ok(g.begin());
        const limit=rate*250;
        for(let i=0;i<limit && g.active;i++){
            if(i%Math.round(rate*6.32)===10)chase.orbit(-1.72,.34);
            const intent=g.drive(1/rate,{...still,fast});
            actor.move(intent,chase.yaw,1/rate);
            chase.update(1/rate,intent);
        }
        assert.equal(g.active,false);
        assert.ok(actor.position.y>258 && Math.abs(actor.position.x-26)<1);
        assert.equal(g.begin(),false);
        actor.warp(8);
        assert.equal(g.begin(),false);
    }
});
test('Walk continuously from the gate onto the pier and along the high bridge',()=>{
    const path=[places[0].xy,...paths[1][1].filter(([,y])=>y>12&&y<20),...paths[2][1],[26,265]];
    const {position,travel}=follow(path,false,1/45);
    assert.ok(travel>335);
    assert.ok(Math.abs(position.z-DECK)<.03);
    const span=SKY_B-SKY_A-8;
    const bridge=Array.from({length:span+1},(_,i)=>[i+SKY_A+4,skyY(i+SKY_A+4)]);
    follow(bridge);
    follow(bridge.reverse());
});
test('Walking, running and jumping are stable at different frame rates',()=>{
    for(const rate of [20,30,60,120]){
        const {actor}=traveller();
        actor.warp(7);
        const forward={x:0,y:1};
        const distance=(fast)=>{
            const before=actor.travel;
            for(let i=0;i<rate;i++)actor.move({...forward,fast},0,1/rate);
            return actor.travel-before;
        };
        const steps=distance(false),sprint=distance(true);
        assert.ok(steps>1.8 && steps<2.1);
        assert.ok(sprint>steps*2.7 && sprint<6);
        for(let i=0;i<rate;i++){
            actor.move({...still,jump:i===0},0,1/rate);
            if(i===Math.round(rate*.3))assert.ok(actor.lift>.70 && actor.lift<1.);
        }
        assert.equal(actor.jumping,false);
        assert.ok(Math.abs(actor.position.z-COURT)<.02);
        for(let i=0;i<rate*4;i++)actor.move({x:0,y:-1,fast:true},0,1/rate);
        assert.ok(actor.position.z>SEA);
    }
});
test('The camera arm retracts in front of masonry and recovers in the open',()=>{
    const {actor,chase,camera}=traveller();
    const start=actor.position.clone().add(new T.Vector3(0,0,1.3));
    const target=start.clone().add(new T.Vector3(-8,0,0));
    const clear=world.ray(start,target);
    assert.ok(clear>1 && clear<5);
    chase.orbit(Math.PI/2-chase.yaw,0);
    for(let i=0;i<110;i++)chase.update(1/60);
    assert.ok(camera.position.distanceTo(start)<4);
    chase.orbit(Math.PI,0);
    for(let i=0;i<80;i++)chase.update(1/60);
    assert.ok(camera.position.distanceTo(start)>4);
});
test('Interactions follow the keeper at both sides of each landing',()=>{
    const {actor,chase}=traveller();
    const ferry=new Passage({invalidate(){}},{},actor,chase);
    const action=()=>interaction(actor.position,ferry);
    const expected=['','sundial','','bell','','','embark','ascend','descend'];
    for(const [i,name] of expected.entries()){
        actor.warp(i);
        assert.equal(action(),name,places[i].name);
    }
    actor.warp(7);
    actor.position.y=2382;
    assert.equal(action(),'ascend');
    actor.position.y-=.03;
    assert.equal(action(),'return');
    const reserved=ferry.nearest();
    actor.position.y+=.17;
    actor.jumping=true;
    assert.ok(ferry.start(reserved));
    assert.equal(ferry.port,1);
    assert.equal(actor.jumping,false);
    assert.equal(action(),'land');
    assert.equal(ferry.start(0),false);
});
test('Return sailing is the same continuous route in reverse',()=>{
    const {actor,camera,chase}=traveller();
    const r={camera,U:{uWake:{value:new T.Vector4()}},invalidate(){}};
    const ship=new T.Object3D();
    const ferry=new Passage(r,{ship},actor,chase);
    assert.equal(ferry.start(),false);
    const first=[],chart=[];
    for(const port of [0,1]){
        actor.warp(port?7:6);chase.warp(port?7:6);
        ferry.prepare(port?7:6);
        if(port)actor.position.y=2363;
        assert.equal(ferry.nearest(),port);
        assert.ok(ferry.start());
        for(let i=0;i<=510;i++){
            ferry.pose(i/10);
            const {x,y,z}=ship.position;
            const mark=atSea(ferry);
            assert.ok(mark.point.every(n=>n>0 && n<1152));
            if(!port)chart.push(mark);
            else{
                const out=chart[510-i];
                assert.ok(Math.hypot(out.point[0]-mark.point[0],out.point[1]-mark.point[1])<.001);
                assert.ok(Math.cos(out.yaw-mark.yaw)<-.99999);
            }
            assert.ok(Number.isFinite(x+y+z));
            assert.ok(actor.position.z>SEA && camera.position.z>SEA);
            if(port)assert.ok(first[510-i].distanceTo(new T.Vector2(x,y))<.001);
            else first.push(new T.Vector2(x,y));
            ferry.advance(.1);
        }
        assert.ok(ferry.advance(.1));
    }
});
