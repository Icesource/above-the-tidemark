// Optional hands-free route. Steering is expressed as analogue input, so
// the keeper still moves on foot with the same acceleration and collisions.
import {descent} from './land.js';
import {clamp,wrap,dist2,approach,mix,smooth} from './common.js';

const legs=[];
let length=0;
for(let i=1;i<descent.length;i++){
    const [x,y]=descent[i-1],[x1,y1]=descent[i];
    const d=Math.hypot(x1-x,y1-y);
    if(d<.00001)continue;
    legs.push({x,y,dx:(x1-x)/d,dy:(y1-y)/d,d,start:length});
    length+=d;
}

function nearest(p){
    let s=0,best=Infinity;
    for(const l of legs){
        const x=p.x-l.x,y=p.y-l.y;
        const u=clamp(x*l.dx+y*l.dy,0,l.d);
        const d=dist2(x-u*l.dx,y-u*l.dy);
        if(d<best){s=l.start+u;best=d;}
    }
    return {s,gap:Math.sqrt(best)};
}
function at(s){
    const l=legs.find(l=>s<l.start+l.d)||legs.at(-1);
    const u=clamp(s-l.start,0,l.d);
    return [l.x+u*l.dx,l.y+u*l.dy];
}

export class Guide {
    constructor(actor,chase){
        this.actor=actor;
        this.chase=chase;
        this.active=false;
        this.remaining=length;
    }
    near(){
        const {s,gap}=nearest(this.actor.position);
        return gap<3.86 && s<length-3.;
    }
    begin(){
        if(!this.near())return false;
        this.active=true;
        this.sincePan=8;
        this.lastPan=this.chase.pan;
        this.remaining=length-nearest(this.actor.position).s;
        this.stalled=0;
        this.chase.engaged=true;
        return true;
    }
    stop(){this.active=false;}
    drive(dt,input){
        if(!this.active)return input;
        if(input.x || input.y || input.jump){
            this.stop();
            return input;
        }
        const {position:p,speed}=this.actor;
        const {s,gap}=nearest(p);
        this.remaining=length-s;
        const c=this.chase;
        this.stalled=speed<.19?this.stalled+dt:0;
        if(this.remaining<.531 || this.stalled>1.28 || gap>4.5){
            this.stop();return input;
        }
        const quick=smooth(2.,5.9,speed);
        const [u,v]=at(s+mix(1.37,2.52,quick));
        const forward=Math.atan2(u-p.x,v-p.y);
        // Observe the next bend, but don't fight the user as they look
        // around. Release camera control for a few seconds after each pan.
        if(this.lastPan!==c.pan){this.sincePan=0;this.lastPan=c.pan;}
        this.sincePan+=dt;
        const correction=smooth(3.41,5.02,this.sincePan);
        const [x,y]=at(s+mix(5.2,7.63,quick));
        const angle=Math.atan2(x-p.x,y-p.y);
        const rate=clamp(4.65*wrap(angle-c.yaw),-1.785,1.785);
        c.yaw=wrap(c.yaw+rate*dt*correction);
        c.pitch=approach(c.pitch,-.102,2.41*correction,dt);
        const speedScale=mix(.394,1.,smooth(.131,2.4,this.remaining));
        return {...input,x:speedScale*Math.sin(forward-c.yaw),y:speedScale*Math.cos(forward-c.yaw)};
    }
}
