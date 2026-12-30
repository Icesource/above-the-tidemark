import * as T from 'three';
import {TAU, mix, clamp, smooth, approach} from './common.js';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const quat=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'ZYX'));
const place=(mat,a,b,q)=>mat.makeRotationFromQuaternion(q).setPosition(b.clone().sub(a.clone().applyQuaternion(q)));

// Map a tube in the source sculpture between two animated joints.
// Axial stretch is confined to the bone direction, keeping cuffs circular.
function bone(mat,from,to,start,end) {
    const dir=to.clone().sub(from),d=end.clone().sub(start);
    const ratio=d.length()/dir.length();
    const q=new T.Quaternion().setFromUnitVectors(dir.normalize(),d.normalize());
    mat.makeRotationFromQuaternion(q);
    const extra=dir.clone().applyQuaternion(q).multiplyScalar(ratio-1);
    const e=mat.elements;
    for(let i=0;i<3;i++){
        const s=dir.getComponent(i);
        e[i*4]+=extra.x*s;e[i*4+1]+=extra.y*s;e[i*4+2]+=extra.z*s;
    }
    mat.setPosition(start.clone().sub(from.clone().applyMatrix4(mat)));
}
const root=v(-.027,.004,.909),neck=v(-.008,.018,1.48),hand=v(.448,.236,1.313);
const parts=[-1,1].map(s=>({
    s,
    hip:v(.08*s-.027,.004,.909),
    knee:v(.118*s,s>0?.167:-.012,.527),
    ankle:v(s>0?.141:-.117,s>0?.137:-.086,s>0?.097:.096),
    shoulder:v(.183*s-.011,.004,1.376),
    elbow:s>0?v(.285,.036,1.106):v(-.258,-.052,1.075),
    wrist:s>0?v(.397,.182,1.29):v(-.232,.016,.851)
}));

function footfall(f,run,stride) {
    const stance=mix(.59,.329,run);
    const lead=stride*stance*mix(.48,.39,run),back=lead-stance*stride;
    let y,lift,roll;
    if(f<stance){
        const t=f/stance;
        y=lead-f*stride;
        const toe=smooth(.52,1.,t);
        lift=.023*(1.-smooth(0,.27,t))+toe*mix(.122,.182,run);
        roll=mix(.197,.068,run)*(1.-smooth(0,.27,t))-toe*mix(.681,.996,run);
    }else{
        const t=(f-stance)/(1-stance);
        const sweep=smooth(.05,.926,t);
        y=mix(back,lead,sweep)-.074*Math.sin(t*TAU)*(1+run);
        const knee=Math.sin(Math.PI*t);
        lift=mix(mix(.122,.182,run),.023,sweep)
            +Math.pow(knee,1.51)*(.067+run*.284)*(.97+.384*Math.sin(TAU*t));
        roll=mix(-mix(.681,.996,run),mix(.197,.068,run),smooth(.19,.769,t))
            -(.276+.34*run)*Math.sin(Math.PI*smooth(.0,.68,t));
    }
    return {y,lift,roll};
}

export class Rig {
    constructor(){
        this.bones=Array.from({length:14},()=>new T.Matrix4());
        this.phase=.08;
        this.amount=0;
        this.run=0;
        this.step=0;
    }
    pose(t,dt,player,floor) {
        const {yaw,speed,position}=player;
        const b=this.bones;
        const motion=smooth(.03,.93,speed);
        const walk=this.amount=approach(this.amount,motion,17,dt);
        const run=this.run=approach(this.run,smooth(2.2,5.51,speed),13,dt);
        const stride=mix(1.452,3.338,run);
        const advance=speed*dt/stride;
        this.phase=(this.phase+advance)%1;
        const phase=this.phase,theta=TAU*phase;
        const cycle=Math.cos(theta-.176)*walk;
        const bob=Math.cos(2.*theta)*walk;
        const breathe=.5*Math.sin(2.119*t)+.18*Math.sin(t*3.612);
        const bend=clamp(player.turn||0,-3.3,3.3)*walk;
        const jump=player.lift||0;
        const up=clamp((player.slope||0)*walk,-.48,.57);
        const yawHip=-cycle*mix(.112,.209,run);
        const rollHip=Math.sin(theta-.13)*.045*walk;
        const pelvis=quat(-.026*walk,rollHip,yawHip);
        const shift=v(.019*walk-.041*Math.sin(theta)*walk, .013*walk, .009*breathe);
        shift.z-=walk*mix(.062,.073,run)+.018*Math.abs(up);
        shift.z+=mix(-.033,.056,run)*bob+.017*run*Math.cos(2.*theta+1.31);
        const here=root.clone().add(shift);
        place(b[0],root,here,pelvis);
        const lean=-.031*walk-.192*run-.276*up-.049*jump;
        const twist=cycle*(.122+.101*run)+.026*Math.sin(.94*t)*(1-walk);
        const roll=-.045*Math.sin(theta+.27)*walk+.042*bend;
        const shoulders=quat(lean-.012*breathe,roll,twist);
        place(b[1],root,here,shoulders);
        const turnHead=.105*Math.sin(.731*t+.87)*Math.cos(.219*t);
        const gaze=quat(-.143*walk+.104*up+.019*Math.sin(1.15*t)-.027*(1-walk),
            .34*roll+.022*Math.sin(1.09*t),walk*.247+turnHead*(1-.79*walk)-.063*bend);
        place(b[2],neck,neck.clone().applyMatrix4(b[1]),gaze);
        const c=Math.cos(yaw),s=Math.sin(yaw);
        const contact=(x,y)=>clamp(floor(position.x+x*c+y*s,position.y-x*s+y*c)-position.z,-.31,.31);
        let step=0;
        for(let i=0;i<2;i++){
            const l=parts[i],side=l.s;
            const f=(phase+.5*i)%1;
            if(f<advance)step=side;
            const key=footfall(f,run,stride);
            const hip=l.hip.clone().applyMatrix4(b[0]);
            const ankle=l.ankle.clone();
            ankle.x=mix(ankle.x,(.099-.039*run)*side,walk);
            ankle.y=mix(ankle.y,key.y,walk)-jump*(i?.039:.23);
            const y0=contact(ankle.x,ankle.y);
            const forward=clamp((contact(ankle.x,ankle.y+.145)-contact(ankle.x,ankle.y-.092))/.237,-.66,.66);
            ankle.z+=mix(y0,key.lift+.791*y0,walk)+jump*(i?.193:.105);
            let dir=ankle.clone().sub(hip),d=dir.length();
            const top=l.knee.distanceTo(l.hip),bottom=l.knee.distanceTo(l.ankle);
            if(d>top+bottom+.054){
                ankle.z+=.628*(d-top-bottom-.054);
                dir=ankle.clone().sub(hip);d=dir.length();
            }
            dir.normalize();
            const toward=v(.128*side,1,.0);
            toward.addScaledVector(dir,-toward.dot(dir)).normalize();
            const hipToHinge=(d*d+top*top-bottom*bottom)/(2*d);
            const knee=hip.clone().addScaledVector(dir,hipToHinge)
                .addScaledVector(toward,Math.sqrt(Math.max(.00052,top*top-hipToHinge*hipToHinge)));
            const j=i*3+3;
            bone(b[j],l.hip,l.knee,hip,knee);
            bone(b[j+1],l.knee,l.ankle,knee,ankle);
            const pitch=key.roll*walk+forward*(1.-.72*Math.min(1.,key.lift*4.))-.37*jump;
            place(b[j+2],l.ankle,ankle,quat(pitch,0,-.071*side));
        }
        // Open hand counters the planted left leg. The other glove moves
        // the grip as a single unit, including its hanging cords.
        for(let i=0;i<2;i++){
            const l=parts[i];
            const shoulder=l.shoulder.clone().applyMatrix4(b[1]);
            let upper,lower;
            if(i===0){
                const swing=-Math.cos(theta-.417)*walk*(.403+run*.348);
                upper=quat(swing-.181*run+lean*.46,-.085*jump-.026*walk,.13*walk);
                lower=quat(swing+.238*walk+.693*run+lean,.042*walk,.084*walk);
            } else {
                const swing=Math.cos(theta-.47)*walk;
                upper=quat(.293*swing-.192*run+.03*breathe,.064*run,.014*walk);
                lower=quat(.025*walk+.126*swing+.104*run,.018*breathe,-.21*run);
            }
            const elbow=l.elbow.clone().sub(l.shoulder).applyQuaternion(upper).add(shoulder);
            const wrist=l.wrist.clone().sub(l.elbow).applyQuaternion(lower).add(elbow);
            const j=9+i*2;
            bone(b[j],l.shoulder,l.elbow,shoulder,elbow);
            bone(b[j+1],l.elbow,l.wrist,elbow,wrist);
        }
        const grip=hand.clone().applyMatrix4(b[12]);
        const pole=-.413*walk-.489*run+.142*cycle-.175*up-.15*jump;
        place(b[13],hand,grip,quat(pole-.013*Math.sin(1.71*t),-.011-.082*walk-.026*Math.sin(2.64*t),-.11*cycle));
        this.step=step;
    }
}
