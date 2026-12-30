import * as T from 'three';
import {TAU,mix} from './common.js';
import {PLINTHS,SKY_H,SKY_X,SKY_A,SKY_B,skyY} from './land.js';
import {Stonework,v,ray,axes,east,north,up,point,above} from './stonework.js';
import {COURT,COURT_R,COURT_X,COURT_Y,DECK,PIER_END,PIER_TOP} from './walk.js';

function pavement(b,p,radius,rich=false) {
    const n=radius>20?11:5;
    const ring1=radius/n;
    const level=rich?9:1;
    b.lathe(p,[[-6,radius-.38],[-.317,radius-.22],[-.232,radius-.09],[-.128,radius],[-.041,radius]], [0,5,0,3],64);
    b.lathe(p,[[-.13,ring1],[0.,ring1]],level,32);
    for(let i=1;i<n;i++){
        const inner=i*radius/n,outer=(i+1)*radius/n;
        const count=i<3?24:i<6?40:64;
        for(let j=0;j<count;j++){
            const start=(j+(i%2?.5:0))*TAU/count;
            const size=TAU/count;
            const tile=[ray(start+.008/inner,inner+.009),ray(start+.008/outer,outer-.009),
                ray(start+size-.008/outer,outer-.009),ray(start+size-.008/inner,inner+.009)];
            const h=b.R(-.018,.001);
            b.loft([tile.map(q=>q.clone().add(above(p,-.081))),tile.map(q=>q.clone().add(above(p,h)))],
                b.R()<.281?(rich?10:2):level,true,true,b.R(181,242));
        }
    }
    const marks=radius>20?64:32;
    const k=radius>20?.34:.088;
    for(const d of [.317,.361,.712,.845,.933,.949,.995]){
        b.ring(above(p,.001),east,north,d*radius,k*(d===.933?.6:.337),d>.94?5:6,marks*2,5);
    }
    for(let j=0;j<marks;j++){
        const a=TAU*j/marks;
        const q=ray(a,.919*radius,.021).add(p);
        b.rod(q,ray(a,radius*(j%4?.868:.726),.017).add(p),.531*k,6,6,.178*k);
        if(j%4===0){
            const r=radius*.501;
            const base=ray(a,r,.013).add(p);
            for(const sign of [-1,1]){
                const A=ray(a+sign*.09,r,.013).add(p);
                b.face([A,ray(a,radius*.702,.013).add(p),base],5);
                b.face([A,ray(a,radius*.374,.013).add(p),base],j%8===0?6:5);
            }
            b.orb(base,k*.69,8,7);
        }
    }
}
function pedestal(b,p,r,h){
    b.lathe(p,[[0,r],[.068*h,r],[.154*h,.922*r],[.18*h,.905*r],[.197*h,.835*r],
        [.26*h,.835*r],[.346*h,.636*r],[.68*h,.521*r],[.716*h,.562*r],[.74*h,.573*r],
        [.781*h,.733*r],[.873*h,.736*r],[.914*h,.79*r],[.99*h,.792*r],[h,.736*r]],
        [0,2,6,3,5,1,2,5,6,0,11,6,5,2],16);
    for(let i=0;i<16;i++){
        const a=TAU*i/16;
        b.rod(ray(a,.636*r,.348*h).add(p),ray(a,.554*r,.719*h).add(p),r*.018,6,5);
    }
}
export function armillary(b,world,field,p,k) {
    const hub=above(p,4.59*k);
    pedestal(b,p,1.39*k,1.83*k);
    b.lathe(above(p,1.716*k),[[0.,.31*k],[.276*k,.276*k],[3.52*k,.087*k],[5.78*k,.014*k]], [6,5,6],12);
    const u=ray(.328);
    b.wheel(hub,u,up,2.69*k,32,5);
    b.ring(hub,u,up,2.694*k,.065*k,6,64,7);
    b.ring(hub,east,north,2.14*k,.074*k,5,64);
    b.ring(hub,east,north,2.22*k,.027*k,6,64);
    for(let j=0;j<4;j++){
        const t=.328+j*TAU/4;
        const base=ray(t,2.797*k).add(p);
        b.pier(base,k*.292,4.55*k,2);
        b.orb(above(base,4.614*k),.138*k,6);
        b.rod(above(base,4.6*k),ray(t,1.965*k).add(hub),.069*k,5);
        world.disk(base.x,base.y,.331*k,base.z+4.57*k);
    }
    b.orb(hub,.47*k,8,24);
    b.ring(hub,u,up,.526*k,.037*k,6,33);
    world.disk(p.x,p.y,1.38*k,hub.z+2.9*k);
    field.stamp(p.x,p.y,2.2*k,hub.z,.56);
    return hub;
}
function freeRings(r,mat,hub,k) {
    const b=new Stonework();
    b.wheel(v(),east,up,1.518*k,24,6);
    b.ring(v(),north,up,1.298*k,.068*k,5,48);
    for(let i=0;i<6;i++)b.orb(ray(i*TAU/6,k*1.299),.082*k,6,10);
    const rings=b.mesh(r,mat,'游针 · The inner orrery');
    rings.position.copy(hub);
    return t=>{
        rings.rotation.set(.277+.372*Math.sin(t*.288),.497,t*.164);
    };
}
function ringsCourt(r,mat,world,field) {
    const [x,y,radius,h]=PLINTHS[0];
    const p=v(x,y,h);
    const b=new Stonework(227);
    pavement(b,p,radius);
    const hub=armillary(b,world,field,p,1.);
    for(let i=0;i<16;i++){
        if([0,2,9,12,13,14,15].includes(i))continue;
        const t=TAU*i/16;
        const q=ray(t,radius*.916).add(p);
        const size=b.R(1.6,4.6);
        b.pier(q,.485,size,1,true);
        world.disk(q.x,q.y,.617,q.z+size);
        field.stamp(q.x,q.y,1.,q.z+size);
        if(i%2===0)b.orb(above(q,size+.238),.226,5);
    }
    b.mesh(r,mat,'风向与潮汐 · Sun court');
    return freeRings(r,mat,hub,1.);
}
function westGallery(r,mat,world,field) {
    const b=new Stonework(4208);
    const home=v(-76,64,-4.01);
    const angle=.371;
    const [u,d]=axes(angle);
    const offset=(x,y,z=0)=>above(point(home,u,x,d,y),z);
    for(let i=0;i<6;i++){
        const y=(i-2.5)*5.28;
        const broken=i===4||i===2;
        for(const s of [-1,1]){
            const p=offset(s*4.667,y);
            const h=(i===4&&s===1 || i===2&&s===-1)?b.R(2.1,3.8):7.52;
            b.pier(p,.886,h,1,h<7);
            world.disk(p.x,p.y,.974,p.z+h);
            field.stamp(p.x,p.y,1.73,p.z+h,.523);
            b.block(above(p,-1.23),2.02,2.02,2.49,3,angle);
            if(h<7)continue;
            b.block(above(p,h-.11),2.19,2.271,.404,2,angle);
            if(i%2===0){
                const cap=above(p,h);
                b.lathe(cap,[[0,.763],[.29,.812],[.521,.59],[1.3,.52],[1.47,.56],[1.58,.65],[1.743,.632],[3.3,.031]], [0,2,1,5,6,5,5],8,angle);
                b.orb(above(cap,3.274),.084,6);
            }
            if(i<5 && !((i===3&&s===1)||(i===1&&s===-1))){
                const a=offset(s*4.667,y,7.53),c=offset(s*4.667,y+5.28,7.53);
                b.arch(a,c,3.065,.436,1.114,1,8);
                b.rod(above(a,.114),above(c,.114),.072,5,8);
                const mid=a.clone().lerp(c,.5);
                b.wheel(above(mid,1.678),d,up,.732,16,5);
                b.rod(above(mid,2.38),above(mid,3.1),.061,5);
            }
        }
        if(!broken){
            b.arch(offset(-4.667,y,7.61),offset(4.667,y,7.61),5.41,.671,1.58,2,13);
            if(i===0 || i===5){
                const hub=offset(0.,y,11.31);
                b.wheel(hub,u,up,1.084,24,5);
                b.rod(above(hub,1.12),above(hub,1.88),.083,5);
            }
        }
    }
    for(let i=0;i<76;i++){
        const x=b.R(-3.64,3.64),y=b.R(-12.2,12.2);
        const p=offset(x,y);
        const z=world.land.sample(p.x,p.y);
        p.z=z-.065;
        b.block(p,b.R(.5,1.64),b.R(.6,1.4),.178,4,angle+b.R(-.09,.09),.041);
    }
    b.mesh(r,mat,'西风回廊 · Broken arches');
}

export function lantern(b,p,k=1) {
    b.lathe(p,[[-.18,.285],[.0,.285],[.076,.234],[.141,.272],[.23,.261],[.789,.209],[.816,.287],[.899,.272],[.946,.349],[1.19,.093],[1.253,.043]]
        .map(row=>row.map(x=>x*k)),[5,6,11,6,12,6,11,6,5,6],8);
    for(let i=0;i<6;i++)b.rod(ray(i*TAU/6,.27*k,.226*k).add(p),ray(i*TAU/6,.225*k,.83*k).add(p),.023*k,5,5);
    b.orb(above(p,1.267*k),.076*k,6);
}

function belfry(r,mat,world,field,coast=false) {
    const [x,y,radius,h]=PLINTHS[coast?2:1];
    const p=v(x,y,h);
    const b=new Stonework(coast?41:268);
    pavement(b,p,radius);
    const sides=coast?6:4,phi=coast?.69:Math.PI*.25;
    const radius2=coast?3.056:4.15;
    const pillars=[];
    const high=coast?4.94:8.23;
    for(let i=0;i<sides;i++){
        const a=i*TAU/sides+phi,q=ray(a,radius2).add(p);
        b.pier(q,coast?.583:.843,high,coast?0:2);
        world.disk(q.x,q.y,coast?.676:1.034,h+high);
        field.stamp(q.x,q.y,1.28,h+high);
        pillars.push(above(q,high));
        const ob=ray(a,5.78).add(p);
        pedestal(b,ob,.46,1.321);
        lantern(b,above(ob,1.31),.83);
        world.disk(ob.x,ob.y,.45,ob.z+2.71);
    }
    const rise=coast?1.98:3.72;
    for(let i=0;i<sides;i++)b.arch(pillars[i],pillars[(i+1)%sides],rise,coast?.493:.751,coast?.972:1.57,2,10);
    const roof=above(p,high+rise+.24);
    const scale=coast?.681:1.;
    let pendulum;
    for(let i=0;i<sides;i++){
        const pillar=pillars[i];
        b.lathe(pillar,[[0,.52],[rise+.71,.41],[rise+.85,.39],[rise+2.04,.04]], [1,6,5],8);
    }
    b.lathe(roof,[[-.28,4.21],[-.11,4.54],[.081,4.63],[.18,4.42],[.4,4.37],[.61,4.53],
        [.74,4.55],[1.316,4.13],[1.62,3.62],[1.7,3.46],[2.65,3.119],[2.84,3.32],
        [3.04,3.27],[3.21,3.11],[4.12,2.38],[5.801,1.51],[7.612,.751],[9.037,.19],[9.515,.037]]
        .map(([z,r])=>[z*scale,r*scale]),[0,2,9,5,1,6,2,2,6,5,0,6,11,5,5,5,6,6],16,phi);
    for(let i=0;i<16;i++){
        const a=i*TAU/16+phi;
        b.tube([[3.211,3.092],[4.151,2.378],[5.84,1.515],[7.64,.749],[9.12,.148]]
            .map(([z,r])=>ray(a,r*scale,z*scale).add(roof)),.052*scale,i%2?11:6);
    }
    const tip=above(roof,9.512*scale);
    b.orb(tip,.319*scale,8);
    b.rod(tip,above(tip,1.627*scale),.103*scale,6,7,.01);
    if(coast){
        pedestal(b,p,1.91,2.28);
        lantern(b,above(p,2.221),2.654);
        world.disk(x,y,1.922,h+5.8);
        b.ring(above(p,3.551),east,north,2.53,.129,5,48);
    }else{
        pedestal(b,p,.879,.923);b.orb(above(p,1.03),.191,8);
        world.disk(x,y,.87,h+1.34);
        pendulum=hangingBell(r,mat,p,roof);
    }
    b.mesh(r,mat,coast?'灯岬 · Beacon':'悬钟 · Belfry');
    return pendulum;
}

function hangingBell(r,mat,p,roof){
    const b=new Stonework(158);
    const bell=above(p,4.602);
    b.rod(above(bell,4.33),roof,.309,11);
    b.lathe(bell,[[0,2.154],[.12,2.281],[.38,2.229],[.452,2.139],[.533,2.098],[.776,1.933],
        [2.4,1.62],[2.55,1.71],[2.669,1.61],[3.5,1.54],[3.763,1.481],[4.03,1.29],[4.37,.742],[4.49,.47]],
        [6,5,6,5,11,5,6,6,5,11,5,5,6],32,0,false);
    b.lathe(bell,[[0,2.154],[0,2.017],[.344,1.891],[2.,1.61],[3.49,1.04]], [6,11,11,3],32,0,false);
    b.lathe(bell,[[3.41,1.109],[3.49,1.113]],11,32);
    b.rod(above(bell,-.385),above(bell,2.1),.128,11);
    b.orb(above(bell,-.487),.373,6,14);
    for(let i=0;i<12;i++){
        const a=i*TAU/12;
        const pos=ray(a,1.786,1.52).add(bell);
        const across=ray(a+Math.PI*.5);
        const axial=up.clone().addScaledVector(ray(a),-.19).normalize();
        b.ring(pos,across,axial,.458,.046,6,24);
        b.orb(pos,.109,8);
    }
    const mesh=b.mesh(r,mat,'鸣钟 · Bronze bell');
    mesh.geometry.translate(-roof.x,-roof.y,-roof.z);
    mesh.position.copy(roof);
    return mesh;
}

function strand(r,mat,world,field) {
    const b=new Stonework(874);
    for(let i=0;i<5;i++){
        const y=16.95+1.671*i;
        const top=-1.613-i*.29;
        const z=world.floor(-7.,y);
        for(let j=0;j<5;j++){
            const h=top-.49*j;
            if(h<z-.92)break;
            b.block(v(-7.12,y,h),2.561,1.733,.53,j%3===0?3:0,.009,.071);
        }
    }
    for(const [x,y,h] of [[6.92,-.13,5.737],[7.16,2.066,3.93],[7.21,4.061,2.62]]){
        const z=world.floor(x,y);
        for(let j=z-2.;j<h;j+=.657)b.block(v(x,y,j),1.987,2.061,.675,b.R()<.38?1:0,b.R(-.041,.041),.108);
        b.pier(v(x-.933,y,z),.38,h-z+.511,1);
        world.box(x-.126,y,2.26,2.037,0,h);
        field.stamp(x,y,1.89,h);
    }
    b.mesh(r,mat,'东岸墙 · Eastern buttress',false);
}

export function courts(r,mat,world,field) {
    strand(r,mat,world,field);
    const rotate=ringsCourt(r,mat,world,field);
    westGallery(r,mat,world,field);
    const bell=belfry(r,mat,world,field);
    belfry(r,mat,world,field,true);
    docks(r,mat,world,field);
    const farRing=whiteAltar(r,mat,world,field);
    upperWalk(r,mat,world);
    let struck=-100;
    return {
        rotate(t){
            rotate(t);farRing(t);
            const age=t-struck;
            bell.rotation.y=.173*Math.sin(2.4*age)*Math.exp(-age*.472);
        },
        ring(t){
            if(t-struck<2.61)return false;
            struck=t;
            return true;
        }
    };
}

function docks(r,mat,world,field){
    const b=new Stonework(7203),R=b.R;
    for(let i=0;i<65;i++){
        const y=244.2+i*.4;
        const w=i>=42?11.684:4.683;
        const x=26+R(-.024,.024);
        b.block(v(x,y,DECK-.074+R(-.014,.009)),w+R(-.046,.048),.393,.152,R()>.34?14:15,0,.017);
        if(i%2!==0)continue;
        for(const s of [-1,1]){
            for(const a of [-.088,.088])
                b.rod(v(x+s*w*.419,y+a,DECK-.012),v(x+s*w*.419,y+a,DECK+.011),.018,5,6);
        }
    }
    for(const s of [-1,1]){
        for(let i=0;i<2;i++){
            const start=i?261.11:244,stop=i?269.9:261.45,x=26+s*(i?5.493:2.1);
            const count=i?3:6;
            b.block(v(x,(start+stop)*.5,DECK-.34),.367,stop-start+.45,.448,15);
            for(let j=0;j<=count;j++){
                const y=mix(start,stop,j/count);
                const p=v(x,y,DECK);
                b.lathe(p,[[-6,.224],[-.29,.214],[-.241,.258],[-.093,.261],[-.042,.206],[.746,.191],[.811,.235],[.884,.235],[.899,.197],[.933,.188]],[15,11,5,11,14,15,5,6,14],10);
                for(let l=0;l<4;l++)b.ring(above(p,.461+l*.043),east,north,.202,.024,4,12,5);
                if(j===0||j===count || j%3===0)lantern(b,above(p,.94),.84);
                if(j){
                    const d=(stop-start)/count;
                    b.tube(Array.from({length:11},(_,k)=>v(x,y-d*k/10,DECK+.593-.33*Math.sin(k*Math.PI/10))),.029,4,6);
                }
                world.disk(x,y,.213,DECK+1.6);
            }
            if(!i)world.box(x,(start+stop)*.5,.18,stop-start,0,DECK+.572);
        }
    }
    for(let i=0;i<7;i++){
        const x=21.687+(i%3)*1.162,y=262.42+Math.floor(i/3)*1.181,h=R(.69,1.22);
        const angle=R(-.12,.167);
        const [u,d]=axes(angle);
        const p=v(x,y,DECK+h*.5);
        b.block(p,1.13,.961,h,14,angle);
        for(const s of [-1,1]){
            for(const sign of [-1,1]){
                const q=point(p,u,.445*s,d,sign*.383);
                b.block(q,.084,.227,h+.038,15,angle);
            }
            for(const j of [-.4,.4])b.block(point(p,up,j*h,d,s*.476),1.144,.049,.091,5,angle,.012);
            b.block(point(p,u,.394*s,up,h*.502),.091,1.001,.063,5,angle,.01);
        }
        world.box(x,y,1.138,.979,angle,DECK+h);
    }
    for(let i=0;i<3;i++){
        const x=29.674+(i%2)*.885,y=262.08+.647*i;
        const p=v(x,y,DECK);
        b.lathe(p,[[.0,.38],[.079,.404],[.141,.406],[.241,.421],[.341,.434],[.773,.43],[.823,.429],[.927,.41],[1.09,.398],[1.148,.402],[1.156,.376]],
            [15,5,14,5,14,5,14,14,5,15],16);
        world.disk(p.x,p.y,.449,DECK+1.15);
    }
    for(let i=0;i<13;i++){
        const q=v(29.934,266.456,DECK+i*.041);
        b.ring(q,east,north,R(.425,.636),.034,4,24,6);
    }
    b.mesh(r,mat,'镜湖渡口 · The pier');
}

function whiteAltar(r,mat,world,fields){
    const p=v(COURT_X,COURT_Y,COURT);
    const b=new Stonework(4274);
    pavement(b,p,COURT_R,true);
    const count=24,radius=48;
    function anchor(i){
        const angle=-Math.PI*.5+i*TAU/count;
        return ray(angle,radius).add(p);
    }
    for(let i=1;i<count;i++){
        const a=anchor(i);
        const h=[3,9,16,22].includes(i)?b.R(3.41,12.4):19.25;
        if(i===12 || i===13)continue;
        b.pier(a,2.117,h,9,h<15);
        world.disk(a.x,a.y,2.32,a.z+h);
        if(h<15)continue;
        const top=above(a,h);
        b.lathe(top,[[0.,1.491],[.749,1.348],[2.461,1.21],[3.83,.879],[4.32,.831],[4.59,1.017],[4.75,.829],[8.143,.047]], [10,9,2,5,6,5,5],12);
        b.orb(above(top,8.34),.23,6);
        if(![2,8,11,15,21,23].includes(i))b.arch(top,above(anchor(i+1),h),6.951,1.51,2.43,9,10);
    }
    for(let i=0;i<8;i++){
        const a=TAU*(i+.5)/8,q=ray(a,31.42).add(p);
        pedestal(b,q,1.182,2.432);
        lantern(b,above(q,2.41),1.56);
        world.disk(q.x,q.y,1.211,q.z+4.713);
    }
    const hub=armillary(b,world,fields,p,1.719);
    for(let i=0;i<17;i++){
        const q=v(73,PIER_END+.691+i*1.364,COURT-.563);
        b.block(q,7.23,1.356,1.121,i%5===1?10:9,0,.043);
        if(i%3===0 || i===16)for(const d of [-1,1]){
            const u=above(q,.546);u.x+=d*3.38;
            b.pier(u,.291,1.139,9);
            b.rod(above(u,-8.6),u,.546,0,10);
            lantern(b,above(u,1.136),.912);
            world.disk(u.x,u.y,.301,u.z+2.6);
        }
    }
    b.mesh(r,mat,'白石潮坛 · Old datum');
    return freeRings(r,mat,hub,1.719);
}

function upperWalk(r,mat,world){
    // The front pier of the tilted ring. The bridge follows a true circle
    // around the original tower axis at (73, 3000).
    const b=new Stonework(3937);
    function here(x){return v(x,skyY(x),SKY_H);}
    for(let i=0;i<80;i++){
        const x=mix(SKY_A,SKY_B,(i+.5)/80);
        if(Math.abs(x-SKY_X)<=21 || Math.min(x-SKY_A,SKY_B-x)<12.)continue;
        const p=here(x),angle=Math.asin((x-73)/716.);
        const [u,d]=axes(angle);
        const length=2.61/Math.cos(angle);
        b.block(above(p,-1.06),length,7.86,2.1,2,angle,.081);
        b.block(above(p,-2.16),length,8.35,.61,5,angle,.036);
        for(const s of [-1,1]){
            const q=point(p,d,3.535*s,u,0.);
            world.box(q.x,q.y,length+.041,.239,angle,SKY_H+1.123);
            b.block(above(q,-.031),length,.669,.117,5,angle);
            for(const h of [.31,1.023]){
                const g=above(q,h);
                b.rod(g.clone().addScaledVector(u,-length*.54),g.clone().addScaledVector(u,length*.54),.059,6,7);
            }
            b.lathe(q,[[0.,.229],[.28,.197],[.33,.171],[.793,.129],[1.055,.199],[1.166,.216],[1.276,.116]],
                [5,6,11,5,5,6],8,angle);
            if(i%4===0)lantern(b,above(q,1.29),.72);
            if(i%6===0){
                const root=above(q,-2.53);
                b.lathe(root,[[-11.75,.039],[-4.7,.458],[-2.71,.51],[-2.13,.77],[-.16,1.061],[0.,1.072]],[6,5,6,5,1],9);
                b.rod(root,point(root,d,54,up,-37),.846,5,11,3.9);
            }
        }
        b.block(above(p,-.012),length,.054,.039,6,angle,.002);
    }
    for(const c of [SKY_X,SKY_A,SKY_B]){
        const core=c===SKY_X,k=core?23.:13.5;
        const p=here(c);
        pavement(b,p,k);
        b.lathe(p,[[-31,.12],[-19.6,k*.24],[-17.,k*.38],[-14.,.43*k],[-13.,.58*k],[-11.,.65*k],[-7.,.84*k],
            [-6.,.861*k],[-5.7,.975*k],[-4.66,k],[-4.27,k*1.05],[-3.4,k*1.02],[-2.91,k],[-2.19,1.043*k],[-1.85,1.04*k],[-1.2,k]],
            [6,5,3,5,6,5,0,6,11,5,6,5,0,6,5],48);
        const k1=core?36:24;
        for(let i=0;i<k1;i++){
            const t=TAU*i/k1;
            const y=Math.sin(t)*k;
            if(Math.abs(y)<5.27)continue;
            const q=ray(t,k-1).add(p);
            const next=ray(t+TAU/k1,k-1).add(p);
            b.pier(q,.356,1.47,2);
            world.disk(q.x,q.y,.37,q.z+1.52);
            b.orb(above(q,1.598),.163,i%3===0?8:6);
            if(Math.abs(next.y-p.y)>4.47){
                for(const h of [.41,1.05])b.rod(above(q,h),above(next,h),.068,5);
                world.box((q.x+next.x)*.5,(q.y+next.y)*.5,q.distanceTo(next),.14,
                    Math.atan2(next.y-q.y,next.x-q.x),SKY_H+1.146);
            }
            if(i%3===0){
                const z0=above(q,-1.26),z1=above(p,-28.3);
                b.tube([z0,z0.clone().lerp(z1,.48).addScaledVector(ray(t),1.85),z1],[.437,.649,.231],6);
            }
        }
        if(core){
            const r0=18.41;
            const points=[];
            for(let i=0;i<=6;i++){
                const t=.369+i*(Math.PI-.738)/6;
                const q=ray(t,r0).add(p);
                b.pier(q,1.08,11.31,9);
                world.disk(q.x,q.y,1.27,q.z+11.31);
                b.rod(above(q,5.),point(q,north,40,up,18.),.729,5,9,1.31);
                points.push(above(q,11.28));
                if(i)b.arch(points[i-1],points[i],4.63,.98,1.842,2,9);
            }
            b.wheel(above(p,.038),east,north,5.51,32,5);
        }else{
            pedestal(b,p,1.713,2.47);
            world.disk(p.x,p.y,1.77,p.z+5.9);
            lantern(b,above(p,2.43),2.647);
            b.wheel(above(p,4.12),east,up,2.87,32,5);
            b.rod(above(p,1.21),point(p,north,69,up,-34),2.,11,13,5.43);
        }
    }
    b.mesh(r,mat,'云上长廊 · The rim');
}
