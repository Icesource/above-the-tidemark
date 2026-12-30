import {chart} from './chart.js';
import {interaction} from './voyage.js';
import {places} from './land.js';
import {SEA,wrap,TAU} from './common.js';

const $=id=>document.getElementById(id);
const body=document.body;
const button=key=>document.querySelector('[data-action="'+key+'"]');
const prompts={
    land:'直接靠岸',embark:'登船去白石潮坛',return:'乘船返回旧岸',
    ascend:'登上悬潮仪',descend:'返回白石潮坛',bell:'敲响铜钟',sundial:'拨动日晷'
};
let fadeTimer;

export function stage(value,hint){
    $('amount').style.width=(8+92*value)+'%';
    if(hint)$('progress').textContent=hint;
}
export function ready(){
    clearTimeout(fadeTimer);
    $('retry').hidden=true;
    stage(1,'风从湖上来');
    $('loading').classList.add('done');
    fadeTimer=setTimeout(()=>$('loading').hidden=true,760);
    $('canvas').focus({preventScroll:true});
}
export function failure(e){
    clearTimeout(fadeTimer);
    $('loading').classList.remove('done');
    $('loading').hidden=false;
    $('progress').textContent=e.message || '山谷载入中断，请刷新页面。';
    $('retry').hidden=false;
    $('retry').onclick=()=>location.reload();
}
export function hud(land,dispatch,warp){
    const map=$('atlas'),menu=$('settings');
    const chartView=chart(land,i=>{dismiss();warp(i)});
    const ticks=$('ticks'),sign=$('landmark');
    const interact=$('interact');
    let timer,lastPlace='',job='',lastHeight='',nextUpdate=0,mode='';
    function notify(s,ms=1810){
        clearTimeout(timer);
        $('notify').textContent=s;
        $('notify').classList.add('show');
        timer=setTimeout(()=>$('notify').classList.remove('show'),ms);
    }
    function icon(key,svg){
        button(key).querySelector('use').setAttribute('href','#i-'+svg);
    }
    function dismiss(){
        if(map.open)map.close();
        if(menu.open)menu.close();
        $('canvas').focus({preventScroll:true});
    }
    function panel(name,player,yaw,level,ferry) {
        const d=name==='map'?map:menu;
        const open=d.open;
        dismiss();
        if(open)return;
        body.classList.remove('quiet');
        d.showModal();
        d.scrollTop=0;
        if(d===map)chartView(player,yaw,nearest(player),ferry);
        else for(const b of menu.querySelectorAll('[data-level]'))
            b.setAttribute('aria-pressed',String(level===b.dataset.level));
    }
    function nearest(p){
        if(p.z>800)return 8;
        if(p.y>2180)return 7;
        let best=0,dist=Infinity;
        for(let i=0;i<7;i++){
            const [x,y]=places[i].xy;
            const d=(p.x-x)**2+(p.y-y)**2;
            if(d<dist){dist=d;best=i;}
        }
        return best;
    }
    for(const d of [map,menu]){
        d.addEventListener('cancel',e=>{e.preventDefault();dispatch('close')});
        d.addEventListener('click',e=>{
            if(e.target!==d)return;
            const rect=d.getBoundingClientRect();
            if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)dispatch('close');
        });
    }
    for(const b of document.querySelectorAll('[data-action]')){
        if(b.dataset.action==='run')continue;
        b.addEventListener('click',()=>{b.blur();dispatch(b.dataset.action)});
    }
    for(const b of menu.querySelectorAll('[data-level]')){
        b.addEventListener('click',()=>{
            for(const other of menu.querySelectorAll('[data-level]'))other.setAttribute('aria-pressed',String(other===b));
            dispatch('quality',b.dataset.level);
        });
    }
    if(!document.fullscreenEnabled)button('full').hidden=true;
    const rose=[];
    for(let i=0;i<72;i++){
        const cardinal=i%18===0;
        const tick=document.createElement(cardinal?'strong':i%3===0?'b':'span');
        if(cardinal)tick.textContent=['N','E','S','W'][i/18];
        ticks.append(tick);rose.push(tick);
    }
    const needle=document.createElement('span');
    needle.className='goal';ticks.append(needle);
    function compass(yaw,p) {
        for(let i=0;i<rose.length;i++){
            const node=rose[i];
            const x=wrap(TAU*i/72-yaw)*123;
            node.hidden=Math.abs(x)>178;
            if(!node.hidden)node.style.left=x.toFixed(2)+'px';
        }
        const target=p.y>2100?places[0].xy:[73,3000];
        const angle=Math.atan2(target[0]-p.x,target[1]-p.y);
        needle.style.left=(wrap(angle-yaw)*123).toFixed(2)+'px';
    }
    function tick(time,player,chase,ferry,guide) {
        if(chase.engaged || ferry.riding)body.classList.remove('intro');
        if(time<nextUpdate && time>nextUpdate-.2)return;
        nextUpdate=time+.087;
        const current=nearest(player);
        const title=ferry.riding?'归帆号':places[current].name;
        if(title!==lastPlace){
            sign.textContent=title;
            lastPlace=title;
        }
        const height=ferry.riding?'镜 湖  ·  航 行 中':'湖面以上 '+Math.max(0,Math.round(player.z-SEA)).toLocaleString('zh-CN')+' 米';
        if(height!==lastHeight){
            $('height').textContent=height;
            lastHeight=height;
        }
        const hint=prompts[interaction(player,ferry)]||'';
        if(hint!==job){
            job=hint;
            interact.hidden=!hint;
            interact.querySelector('span').textContent=hint;
        }
        if(ferry.riding) {
            $('distance').style.width=(100*ferry.elapsed/ferry.length)+'%';
            const leg=ferry.port?'镜湖渡口':'白石潮坛';
            if(mode!==leg)$('crossing').textContent='归帆号　·　驶向'+leg;
            mode=leg;
        }
        const voyage=!!ferry.riding;
        if($('journey').hidden===voyage){
            $('journey').hidden=!voyage;
            body.classList.toggle('sailing',voyage);
        }
        if(!voyage)compass(chase.yaw,player);
        const auto=$('pilot');
        auto.hidden=!guide.active;
        if(guide.active){
            const text='渡口　'+Math.ceil(guide.remaining)+' m';
            const meter=auto.querySelector('span');
            if(meter.textContent!==text)meter.textContent=text;
        }
    }
    function restore(i){
        nextUpdate=0;
        body.classList.toggle('intro',!i);
    }
    return {tick,restore,notify,panel,dismiss,icon,button,
        isOpen:()=>map.open||menu.open,
        photo:state=>body.classList.toggle('photo',state),
        quiet:()=>body.classList.toggle('quiet'),
        brighten:on=>icon('light',on?'dusk':'sun'),
        audio:on=>{
            icon('audio',on?'audio':'mute');
            button('audio').setAttribute('aria-pressed',String(on));
        }
    };
}
