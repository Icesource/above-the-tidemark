import * as T from 'three';
import {TAU,clamp,smooth,wrap,approach,mix,SEA} from './common.js';
import {places,PLINTHS,SKY_H,SKY_X,SKY_A,SKY_B,skyY} from './land.js';
export const DECK=-84.64,COURT=-82.45;
export const COURT_X=73,COURT_Y=2424,COURT_R=55;
export const PIER_TOP=270,PIER_END=2352;
const CELL=6;
const hash=(x,y)=>(x+1024)+8192*y;

export function paving(x,y){
    if(y<1000){
        for(const [cx,cy,r,h] of PLINTHS)if((x-cx)**2+(y-cy)**2<r*r)return h;
        if(y>=244 && y<=PIER_TOP && Math.abs(x-26)<=(y>=261?5.8:2.33))return DECK;
    }else if(y>2330){
        if(Math.hypot(x-COURT_X,y-COURT_Y)<COURT_R ||
           (Math.abs(x-73)<3.6 && y>=PIER_END && y<=2383))return COURT;
    }else if(y>2247){
        for(const c of [SKY_X,SKY_A,SKY_B])if(Math.hypot(x-c,y-skyY(c))<(c===SKY_X?23.:13.5))return SKY_H;
        if(x>=SKY_A && x<=SKY_B && Math.abs(y-skyY(x))<3.86)return SKY_H;
    }
    return SEA-72;
}
const floorAt=(land,x,y)=>Math.max(land.sample(x,y),paving(x,y));

// A grid of oriented rectangles and cylinders serves both the feet and the
// camera arm. The mesh remains independent from the collision representation.
export class Walkable {
    constructor(land){
        this.land=land;
        this.cells=new Map();
        this.floor=(x,y)=>floorAt(land,x,y);
        this.box(-7.327,15.46,2.739,16.98,.001,5.51);
        this.disk(-5.96,12.41,.532,2.08);
        this.disk(-5.58,15.91,.533,1.26);
    }
    add(shape,radius){
        const {x,y}=shape;
        for(let i=Math.floor((x-radius-.85)/CELL);i<=Math.floor((x+radius+.85)/CELL);i++)
            for(let j=Math.floor((y-radius-.85)/CELL);j<=Math.floor((y+radius+.85)/CELL);j++){
                const k=hash(i,j);
                if(!this.cells.has(k))this.cells.set(k,[]);
                this.cells.get(k).push(shape);
            }
    }
    disk(x,y,r,z=this.floor(x,y)+2.5){
        this.add({x,y,r,z},r);
    }
    box(x,y,width,length,angle=0,z=this.floor(x,y)+5){
        this.add({x,y,w:width*.5,h:length*.5,c:Math.cos(angle),s:Math.sin(angle),z},Math.hypot(width,length)*.5);
    }
    resolve(x,y,z,radius,ray=false){
        for(let pass=0;pass<(ray?1:3);pass++){
            const things=this.cells.get(hash(Math.floor(x/CELL),Math.floor(y/CELL)));
            if(!things)break;
            let hit=false;
            for(const a of things){
                if(z>a.z+(ray?.11:.0))continue;
                const dx=x-a.x,dy=y-a.y;
                if(a.r){
                    const d2=dx*dx+dy*dy;
                    const R=a.r+radius;
                    if(d2>=R*R)continue;
                    if(ray)return true;
                    if(d2<1.e-10)x=a.x+R;
                    else {
                        const t=R/Math.sqrt(d2);
                        x=a.x+dx*t;y=a.y+dy*t;
                    }
                } else {
                    const u=a.c*dx+a.s*dy,v=a.c*dy-a.s*dx;
                    const du=a.w+radius-Math.abs(u),dv=a.h+radius-Math.abs(v);
                    if(du<=0 || dv<=0)continue;
                    if(ray)return true;
                    const push=du<dv?du*Math.sign(u||1):dv*Math.sign(v||1);
                    x+=du<dv?a.c*push:-a.s*push;
                    y+=du<dv?a.s*push:a.c*push;
                }
                hit=true;
            }
            if(!hit)break;
        }
        return ray?false:[x,y];
    }
    // A glimpse of water below the cliff is fine, a camera inside the bank
    // is not. March from the shoulder to find the first clear arm length.
    ray(start,end){
        const d=start.distanceTo(end);
        const n=Math.ceil(d/.128);
        for(let i=1;i<=n;i++){
            const t=i/n;
            const x=mix(start.x,end.x,t),y=mix(start.y,end.y,t),z=mix(start.z,end.z,t);
            if(z<Math.max(SEA,this.floor(x,y))+.23 || this.resolve(x,y,z,.228,true))return Math.max(.22,(i-1)/n*d);
        }
        return d;
    }
    allowed(x,y,fromZ){
        const h=this.floor(x,y);
        return h>=SEA+.012 && Math.abs(fromZ-h)<.331;
    }
    slide(start,dx,dy) {
        const {x,y}=start;
        const h=this.floor(x,y);
        let [a,b]=this.resolve(x+dx,y+dy,h+.246,.267);
        if(!this.allowed(a,b,h)){
            if(this.allowed(a,y,h))b=y;
            else if(this.allowed(x,b,h))a=x;
            else return;
        }
        const distance=Math.hypot(a-x,b-y);
        if(distance<.0000001)return;
        const grade=Math.abs(this.floor(a,b)-h)/distance;
        if(grade>1.45 && this.land.road(a,b)>1.24 && this.floor(a,b)>h) {
            const [nx,ny]=this.land.gradient(a,b);
            const N=nx*nx+ny*ny;
            if(N>1.53){
                const forward=((a-x)*nx+(b-y)*ny)/N;
                if(forward>0){
                    a-=nx*forward;b-=ny*forward;
                    if(!this.allowed(a,b,h))return;
                }
            }
        }
        start.x=a;start.y=b;
    }
}

export class Traveller {
    constructor(world) {
        this.world=world;
        this.position=new T.Vector3();
        this.velocity=new T.Vector2();
        this.travel=0;
        this.warp(0);
    }
    warp(i) {
        const {xy,yaw}=places[i];
        const [x,y]=xy;
        this.position.set(x,y,this.world.floor(x,y)+.014);
        this.yaw=i?yaw:.225;
        this.speed=this.slope=this.turn=this.lift=0;
        this.air=0;this.jumping=false;
        this.velocity.set(0,0);
    }
    move(input,yaw,dt) {
        const {x,y,fast}=input;
        const amount=clamp(Math.hypot(x,y));
        const active=amount>.047;
        const desired=amount*(fast?5.96:2.046);
        if(input.jump && !this.jumping){
            this.jumping=true;
            this.air=5.39;
        }
        const heading=active?yaw+Math.atan2(x,y):this.yaw;
        const dif=wrap(heading-this.yaw);
        const turnSpeed=this.jumping?7:13.6;
        const v=clamp(dif*turnSpeed,-10.93,10.93);
        this.turn=approach(this.turn,v,8.52,dt);
        this.yaw=wrap(this.yaw+v*dt);
        const adjust=this.jumping?3.5:active?11.2:17.27;
        const speed=desired*(1-.38*clamp(Math.abs(dif)/Math.PI));
        const target=speed/Math.sqrt(1+.82*this.slope**2);
        this.velocity.x=approach(this.velocity.x,Math.sin(heading)*target,adjust,dt);
        this.velocity.y=approach(this.velocity.y,Math.cos(heading)*target,adjust,dt);
        const p=this.position;
        const x0=p.x,y0=p.y,z0=this.world.floor(x0,y0);
        const n=Math.max(1,Math.ceil(dt*120));
        if(this.velocity.lengthSq()>.000004){
            for(let j=0;j<n;j++)
                this.world.slide(p,this.velocity.x*dt/n,this.velocity.y*dt/n);
        }
        const d=Math.hypot(p.x-x0,p.y-y0),z=this.world.floor(p.x,p.y);
        this.travel+=d;
        this.slope=approach(this.slope,d>.00025?clamp((z-z0)/d,-1,1):0,11,dt);
        this.speed=approach(this.speed,dt>0?Math.min(6.65,d/dt):0,28,dt);
        if(this.jumping){
            this.air-=15.75*dt;
            this.lift+=this.air*dt+z0-z;
            if(this.lift<0){this.lift=0;this.jumping=false;}
        }
        p.z=z+.014+this.lift;
    }
}

export class Chase {
    constructor(camera,player){
        this.camera=camera;
        this.player=player;
        this.world=player.world;
        this.target=new T.Vector3();
        this.eye=new T.Vector3();
        this.pan=0;
        this.focus=new T.Vector3();
        this.warp(0);
    }
    warp(i){
        const p=places[i];
        this.yaw=p.yaw;
        this.pitch=i?p.pitch:-.109;
        this.zoom=4.67;
        this.opening=i===0?0:1;
        this.engaged=!!i;
        this.arm=20;
        this.rise=0;
        this.dip=0;
        this.smoothZ=this.player.position.z;
        this.update(0,{},true);
    }
    orbit(dx,dy){
        this.pan++;
        this.engaged=true;
        this.yaw=wrap(this.yaw+dx);
        this.pitch=clamp(this.pitch+dy,-1.048,1.236);
    }
    dolly(n){
        this.engaged=true;
        this.zoom=clamp(this.zoom*Math.exp(n),1.655,11.38);
    }
    centre(){
        this.engaged=true;
        this.yaw=this.player.yaw;
        this.pitch=-.142;
        this.zoom=4.67;
    }
    update(dt,input={},snap=false) {
        if(input.x || input.y || input.jump)this.engaged=true;
        if(this.engaged)this.opening=Math.min(1,this.opening+dt*.918);
        const camera=this.camera,p=this.player.position;
        const home=smooth(0,1,this.opening);
        const speed=smooth(2,5.7,this.player.speed);
        const lens=clamp(Math.atan(.69364/camera.aspect)*360/Math.PI,35.,73.);
        const lift=smooth(1.59,.66,camera.aspect);
        camera.fov=mix(lens,53.42+lift*9.24+speed*3.1,home);
        camera.updateProjectionMatrix();
        const yaw=this.yaw;
        // Look a few metres down the trail when descending. Let a deliberate
        // upward pan override the correction so the tower is always in reach.
        const floor=this.world.floor(p.x,p.y);
        const ahead=this.world.floor(p.x+Math.sin(yaw)*3,p.y+Math.cos(yaw)*3);
        const downhill=clamp((floor-ahead-.22)/3)*smooth(.39,-.08,this.pitch);
        const dip=(Math.abs(ahead-floor)<5 && floor<500)?Math.min(.307,downhill*.497):0;
        this.dip=snap?dip:approach(this.dip,dip,5.46,dt);
        const pitch=this.pitch-this.dip;
        const right=clamp(.39+speed*.16,.28,.654)*this.zoom/4.67*(1.-lift*.82);
        this.smoothZ=snap?p.z:approach(this.smoothZ,p.z,16.,dt);
        this.target.set(p.x+right*Math.cos(yaw),p.y-right*Math.sin(yaw),
            Math.max(p.z+.951,this.smoothZ+1.566+.18*speed));
        const distance=this.zoom*(1.+.112*lift);
        this.eye.set(Math.sin(yaw)*Math.cos(pitch),Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch));
        this.eye.multiplyScalar(-distance).add(this.target);
        // A rising bank behind the traveller used to compress the arm into
        // the cape on descents. Lift the eye first. Keep stone walls solid.
        let rise=0;
        for(let i=1;i<=9;i++){
            const t=i/9,x=mix(p.x,this.eye.x,t),y=mix(p.y,this.eye.y,t);
            const floor=Math.max(this.world.floor(x,y),SEA);
            rise=Math.max(rise,(floor+.58-mix(p.z+1.344,this.eye.z,t))/t);
        }
        rise=Math.min(rise,distance*.79);
        this.rise=snap?rise:Math.max(rise,approach(this.rise,rise,7.86,dt));
        this.eye.z+=this.rise;
        const openingPitch=.159+lift*.196;
        if(home<1){
            this.eye.lerp(new T.Vector3(-.171,.11,-.052),1-home);
            this.target.lerp(new T.Vector3(-.171+12*Math.sin(.01588),.11+12*Math.cos(.01588),
                -.052+12*Math.tan(openingPitch)),1-home);
        }
        this.focus.copy(p);this.focus.z+=1.344;
        let want=this.world.ray(this.focus,this.eye);
        if(!this.engaged)want=20;
        this.arm=snap?want:Math.min(want,approach(this.arm,want,9.76,dt));
        const line=this.eye.distanceTo(this.focus);
        const f=clamp(this.arm/Math.max(.0001,line));
        camera.position.lerpVectors(this.focus,this.eye,f);
        camera.position.z=Math.max(camera.position.z,this.world.floor(camera.position.x,camera.position.y)+.18,SEA+.28);
        // Keep the frame centred when the spring arm contracts.
        if(f>=.999)camera.lookAt(this.target);
        else {
            const direction=this.target.sub(this.eye).normalize();
            const p0=camera.position.clone().add(direction);
            camera.lookAt(p0);
        }
    }
}
