import * as T from 'three';
import {clamp,smooth,mix,SEA,TAU} from './common.js';
import {PLINTHS} from './land.js';

// Evaluate the same rule for the prompt and the action, including at the
// exact seam where the landing becomes the white court.
export function interaction(p,ferry){
    if(ferry.riding)return 'land';
    const port=ferry.nearest();
    if(port===0)return 'embark';
    if(port===1)return 'return';
    if(p.z>800)return 'descend';
    if(p.y>=2382)return 'ascend';
    const near=([x,y],radius)=>Math.hypot(p.x-x,p.y-y)<radius;
    if(near(PLINTHS[1],9.26))return 'bell';
    if(near(PLINTHS[0],8.71))return 'sundial';
    return '';
}

export const channel=[
    [26,274.3],[42,274.6],[61,285],[63,322],[31,374],[5,442],[8,548],[35,622],
    [73,733],[113,911],[139,1061],[177,1197],[213,1344],[203,1430],
    [185,1490],[154,1527],[103,1582],[73,1640],[64,1759],[26,1846],
    [12,1928],[18,2007],[54,2096],[82,2179],[101,2287],[106,2321],[91,2346],[73,2347.4]
];
export function fairway(){
    const curve=new T.CatmullRomCurve3(channel.map(([x,y])=>new T.Vector3(x,y,SEA)),false,'centripetal');
    curve.arcLengthDivisions=1536;
    return curve;
}
const bow=new T.Vector3(6.177,-1.014,2.463);
const origin=new T.Vector3(),eye=new T.Vector3();
export class Passage {
    constructor(r,buildings,actor,chase){
        this.ship=buildings.ship;
        this.actor=actor;this.chase=chase;this.r=r;
        this.curve=fairway();
        this.riding=false;
        this.elapsed=0;this.length=51;
        this.port=0;
        this.deck=()=>this.actor.position.z-.01;
    }
    nearest(){
        const {x,y}=this.actor.position;
        if(Math.abs(x-26)<=7 && y>=245 && y<273)return 0;
        if(Math.abs(x-73)<8 && y>2349 && y<2382)return 1;
        return -1;
    }
    prepare(i){
        this.riding=false;
        this.port=i>=7?1:0;
        this.elapsed=0;
    }
    start(dock=this.nearest()){
        if(dock<0 || this.riding)return false;
        this.port=dock;
        this.riding=true;
        this.elapsed=0;
        this.actor.speed=0;
        this.actor.velocity.set(0,0);
        this.actor.lift=0;this.actor.turn=0;
        this.actor.jumping=false;this.actor.air=0;this.actor.slope=0;
        this.chase.yaw=0;this.chase.pitch=.0;this.chase.zoom=4.67;
        this.r.invalidate();
        return true;
    }
    advance(dt){
        if(!this.riding)return false;
        this.elapsed+=dt;
        return this.elapsed>=this.length;
    }
    get fraction(){
        const s=this.riding?clamp(this.elapsed/this.length):0;
        return .5-.5*Math.cos(Math.PI*s);
    }
    pose(t) {
        const {riding,actor,ship,port}=this;
        const s=riding?clamp(this.elapsed/this.length):0;
        const f=this.fraction,u=port?1-f:f;
        const point=this.curve.getPointAt(u);
        const d=this.curve.getTangentAt(u);
        const angle=Math.atan2(d.y,d.x)+(port&&riding?Math.PI:0);
        const speed=riding?Math.sin(s*Math.PI):0;
        ship.rotation.set(.017*Math.sin(t*1.228),.009*Math.sin(t*1.367+.17),angle,'ZYX');
        ship.position.copy(point);
        ship.position.z+=.083*Math.sin(t*1.451)+.03;
        this.r.U.uWake.value.set(point.x,point.y,angle,speed);
        if(!riding)return;
        actor.position.copy(bow).applyQuaternion(ship.quaternion).add(ship.position);
        actor.yaw=Math.PI*.5-angle;
        const chase=this.chase;
        const cam=this.r.camera;
        // An uninterrupted tracking shot. The horizon stays level as the
        // bow yaws. The traveller can orbit and zoom throughout the passage.
        const meander=.53*Math.sin(TAU*(1.672*f-.25))+.201+.497*Math.exp(-((f-.515)**2)*51.);
        const forward=port?Math.PI:0;
        const yaw=forward+chase.yaw+meander;
        const pitch=clamp(.034+.067*Math.cos(f*TAU*1.57)-chase.pitch,-.125,.975);
        const distance=(39.57+Math.sin(f*TAU*2.7)*5.24)*chase.zoom/4.67;
        origin.copy(point);origin.z+=10.32+2.06*Math.sin(s*TAU);
        eye.set(-distance*Math.sin(yaw)*Math.cos(pitch),-distance*Math.cos(yaw)*Math.cos(pitch),
            distance*Math.sin(pitch));
        cam.position.copy(origin).add(eye);
        cam.position.z=Math.max(SEA+1.78,cam.position.z);
        cam.fov=50+19*smooth(1.43,.694,cam.aspect);
        cam.updateProjectionMatrix();cam.lookAt(origin);
    }
}

// Lighters at anchor. The mooring lines limit each craft to a different
// arc so that their masts do not all roll in unison.
export function flotilla(r,a,material){
    const moorings=[
        [-125,559, .41,.936],[-78,608,-1.23,.86],[-180,947,-.045,.824],[-80,1260,-.8,1.26],
        [442,1606,.659,.92],[191,1811,2.01,.807],[-231,2259,.477,1.023],
        [272,2370,2.891,1.16],[322,2358,2.559,.923],[-274,2373,.078,1.114]
    ];
    const fleet=moorings.map(([x,y,yaw,scale],i)=>{
        const mesh=r.add(new T.Mesh(a['sloop'+(i%2)],material));
        mesh.name='驳船 '+(i+1);
        mesh.scale.setScalar(scale);
        return {mesh,x,y,yaw};
    });
    return time=>{
        for(const {mesh,x,y,yaw} of fleet){
            const t=time*.049+x*.317;
            mesh.position.set(x+4.*Math.cos(t),y+5.1*Math.sin(t),SEA+.037+.14*Math.sin(t*21.83));
            mesh.rotation.set(.039*Math.sin(t*19.37),.026*Math.cos(t*22.67),yaw+.172*Math.sin(t),'ZYX');
        }
    };
}
