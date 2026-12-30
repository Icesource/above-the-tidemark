import {TAU,clamp,smooth,mix,random,noise,SEA} from './common.js';
import {places,paths,descent} from './land.js';

const side=1152;
const X=x=>558+x*1.943;
const Y=y=>765-y*1.943;
const pin=([x,y])=>y>2150?y>2330?[658,150]:[703,66]:[X(x),Y(y)];
const passage=[pin(places[6].xy),[608,226],[682,220],pin(places[7].xy)];
// The open lake is compressed on the chart. Follow the same inked curve
// in both directions instead of projecting metres off the top of the map.
export function atSea(ferry){
    const t=ferry.port?1-ferry.fraction:ferry.fraction;
    const u=1-t,d=ferry.port?-1:1;
    const point=[],v=[];
    for(let i=0;i<2;i++){
        const [a,b,c,e]=passage.map(p=>p[i]);
        point.push(a*u*u*u+3*b*t*u*u+3*c*t*t*u+e*t*t*t);
        v.push(d*((b-a)*u*u+2*(c-b)*u*t+(e-c)*t*t));
    }
    return {point,yaw:Math.atan2(v[0],-v[1])};
}
const stories=[
    '铜盘上最深的那道刻痕，曾经是镜湖的岸。沿系红绸的路灯下行，便是渡口。',
    '日光穿过游针，指向三公里外那座悬在半空的潮仪。',
    '断拱间仍留有悬挂浮标的小环。走到尽头，能看见对岸的雪线。',
    '旧岸的水钟已经停摆。开启环境声，敲一下铜钟，林中的白鸟便会飞起来。',
    '冷杉间的小路通向渡口。顺着下坡的方向走，留意林间的白帆。',
    '石灯的火留给夜航的人。往西绕过山脊，就能走到镜湖。',
    '从木栈桥登上归帆号，穿过断渡槽，去看塔下的白石潮坛。',
    '踏上圆坛，借潮仪登上悬塔。沿南面的栈桥走，可以乘船回到旧岸。',
    '这里比镜湖高出一千一百二十八米。从南侧回望，来时的船已经小得看不清了。'
];

function ink(canvas,land){
    const c=canvas.getContext('2d',{alpha:false});
    const pixels=c.createImageData(side,side),rgb=pixels.data;
    const R=random(7654);
    let cursor=0;
    for(let j=0;j<side;j++){
        const y=(765-j)/1.943;
        for(let i=0;i<side;i++){
            const x=(i-558)/1.943;
            const h=land.sample(x,y)-SEA;
            const grain=R(-4,4)+noise(x*.12,y*.12)*3.;
            let a,b,d;
            if(h>=0){
                const x0=land.sample(x+.76,y)-land.sample(x-.76,y);
                const y0=land.sample(x,y+.76)-land.sample(x,y-.76);
                const shade=clamp(.507+(x0-y0)*.33,.06,1);
                const edge=.14+.36*Math.hypot(x0,y0);
                const lines=Math.abs(h-Math.round(h/4.)*4);
                const large=Math.abs(h-Math.round(h/20.)*20);
                const relief=shade*59+26*clamp(h/123)+grain+9*noise(.061*x,.046*y);
                const contour=(1-smooth(.05,edge,lines))*27+(1-smooth(.0,.743+edge,large))*19;
                const z=relief-contour;
                const shore=1-smooth(0,3.8,h);
                a=42+z*1.41+73*shore;
                b=72+z+47*shore;
                d=61+z*.51+22*shore;
            }else{
                const shallow=smooth(-36,-.5,h);
                const fade=smooth(2,89,j)*smooth(2,79,side-i)*smooth(0,84,i)*smooth(1,72,side-j);
                a=13+shallow*19+grain*.47;
                b=40+fade*11+shallow*40+grain*.67;
                d=48+fade*11+shallow*35+grain*.61;
            }
            rgb[cursor++]=a;rgb[cursor++]=b;rgb[cursor++]=d;rgb[cursor++]=255;
        }
    }
    c.putImageData(pixels,0,0);
    c.strokeStyle='#e3d3a73b';c.lineWidth=.8;
    for(let i=48;i<side;i+=96){
        c.beginPath();c.moveTo(i,0);c.lineTo(i,side);c.stroke();
        c.beginPath();c.moveTo(0,i);c.lineTo(side,i);c.stroke();
    }
    c.strokeStyle='#dabf7a40';
    for(let i=0;i<1850;i++){
        const x=R(-270,284),y=R(-194,386);
        if(land.sample(x,y)>SEA-2)continue;
        c.beginPath();
        c.moveTo(X(x),Y(y));c.lineTo(X(x)+R(1,12),Y(y));c.stroke();
    }
    c.lineJoin='round';c.lineCap='round';
    for(const [w,path] of paths){
        c.beginPath();
        path.forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)));
        c.strokeStyle='#142f31b9';c.lineWidth=6.24*w;c.stroke();
        c.strokeStyle='#ead295ee';c.lineWidth=2.95*w;c.stroke();
    }
    c.beginPath();
    descent.forEach(([x,y],i)=>{
        if(i)c.lineTo(X(x),Y(y));else c.moveTo(X(x),Y(y));
    });
    c.strokeStyle='#e7b27c';c.lineWidth=7.1;c.stroke();
    c.strokeStyle='#ba4b30';c.lineWidth=3.8;c.stroke();
    c.beginPath();
    c.moveTo(...passage[0]);c.bezierCurveTo(...passage[1],...passage[2],...passage[3]);
    c.quadraticCurveTo(644,84,703,66);
    c.strokeStyle='#FAE3AE';c.lineWidth=2.86;c.setLineDash([6,10]);c.stroke();c.setLineDash([]);
    for(let i=0;i<2;i++){
        c.strokeStyle='#eeca848a';c.lineWidth=i===0?1.2:.67;
        const margin=i?18:14;
        c.strokeRect(margin,margin,side-2*margin,side-2*margin);
    }
    c.strokeStyle='#eed395bf';
    c.save();c.translate(143,155);
    for(let r of [45,54,76]){
        c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();
    }
    for(let i=0;i<32;i++){
        c.rotate(TAU/32);
        const length=i%8?i%4?56:81:98;
        c.lineWidth=i%4?1.17:2.6;
        c.beginPath();c.moveTo(0,17);c.lineTo(0,length);c.stroke();
        if(!(i%4)){
            c.fillStyle=i%8?'#d8dfc89f':'#e6c891';
            c.beginPath();c.moveTo(-8,23);c.lineTo(0,length);c.lineTo(0,23);c.fill();
        }
    }
    c.restore();
    c.font='27px Georgia, serif';c.textAlign='center';c.fillStyle='#ffe2a2';
    c.fillText('N',143,51);
    c.font='36px "Songti SC",serif';
    c.fillStyle='#f6d69ebf';c.fillText('镜　湖',415,214);
    c.font='20px Georgia,serif';c.fillStyle='#fff4c9a1';c.fillText('M I R R O R    L A K E',415,253);
    c.fillStyle='#ffebb9';c.fillText('100 m',971,1068);
    c.fillRect(874,1084,194,2);
    for(let x of [874,923,971,1019,1068])c.fillRect(x,1077,2,14);
    c.strokeStyle='#eccb8e9e';c.lineWidth=2;
    c.beginPath();c.moveTo(557,184);c.lineTo(601,184);c.lineTo(594,195);c.lineTo(567,195);c.closePath();c.stroke();
    c.beginPath();c.moveTo(581,184);c.lineTo(581,141);c.lineTo(551,177);c.lineTo(581,177);
    c.lineTo(603,177);c.lineTo(586,150);c.stroke();
}

const pos=(el,x,y)=>{
    el.style.left=100*x/side+'%';el.style.top=100*y/side+'%';
};
export function chart(land,warp) {
    const canvas=document.getElementById('parchment');
    const marker=document.getElementById('position');
    const hint=document.getElementById('caption');
    let ready=false;
    const buttons=places.map((place,i)=>{
        const page=document.createElement('button');
        const icon=document.createElement('button');
        page.type=icon.type='button';
        icon.className='pin'+([1,2,4].includes(i)?' reverse':'');
        pos(icon,...pin(place.xy));
        icon.innerHTML='<span>'+place.name+'</span>';
        icon.setAttribute('aria-label','前往'+place.name);
        page.innerHTML='<b>0'+(i+1)+'</b>'+place.name+'<span></span>';
        for(const target of [page,icon]){
            target.addEventListener('mouseenter',()=>highlight(i));
            target.addEventListener('focus',()=>highlight(i));
            target.addEventListener('click',()=>warp(i));
        }
        document.getElementById('pins').append(icon);
        document.getElementById('catalog').append(page);
        return [page,icon];
    });
    function highlight(i){
        hint.textContent=stories[i];
        buttons.forEach(([p,b],j)=>{
            p.classList.toggle('chosen',i===j);
            b.classList.toggle('chosen',i===j);
        });
    }
    return function draw(player,yaw,current,ferry){
        if(!ready){ink(canvas,land);ready=true;}
        const {x,y,z}=player;
        const ship=ferry.riding?atSea(ferry):null;
        const point=z>800?pin(places[8].xy):y>2320?pin(places[7].xy):[X(x),Y(y)];
        pos(marker,...(ship?.point??point));
        marker.style.transform='translate(-50%,-50%) rotate('+(ship?.yaw??yaw)+'rad)';
        buttons.forEach(([btn],i)=>{
            const [a,b]=places[i].xy;
            const d=Math.hypot(x-a,y-b);
            btn.lastElementChild.textContent=!ship&&current===i&&d<21?'当前':i===8&&z<800?'浮塔':i===7&&y<2320?'湖心':d>999?(d/1000).toFixed(1)+' km':Math.round(d)+' m';
        });
        if(ship){
            const dest=ferry.port?6:7;
            highlight(dest);
            hint.textContent='归帆号正驶向'+places[dest].name+'，约 '+Math.max(1,Math.ceil(ferry.length-ferry.elapsed))+' 秒后靠岸。收起行旅图即可继续航行。';
        }else highlight(current);
    };
}
