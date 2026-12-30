import {clamp} from './common.js';

const actions={
    KeyM:'map',KeyP:'photo',KeyT:'light',KeyH:'hide',KeyR:'centre',KeyF:'use',
    Escape:'escape',Digit1:'gate',KeyV:'audio',KeyC:'run',KeyK:'help',KeyJ:'shot',KeyG:'guide'
};
const moves=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight',
    'KeyQ','KeyE','ShiftLeft','ShiftRight','Space']);
export function controls(canvas,camera,dispatch) {
    const keys=new Set();
    const held=new Set();
    let pointer=null,stick=null,joyX=0,joyY=0,jump=false,run=false;
    const touch=document.getElementById('touch');
    const base=document.getElementById('stick');
    const thumb=document.getElementById('thumb');
    const pointers=new Map();
    const handleAction=(action)=>{
        if(action==='run'){
            run=!run;
            document.body.classList.toggle('running',run);
        }
        dispatch(action,run);
    };
    const resetStick=()=>{
        stick=null;joyX=joyY=0;
        if(thumb)thumb.style.transform='';
        base?.classList.remove('moving');
    };
    function clear(){
        keys.clear();resetStick();pointers.clear();held.clear();
        pointer=null;jump=false;
    }
    window.addEventListener('blur',clear);
    document.addEventListener('visibilitychange',clear);
    window.addEventListener('keydown',e=>{
        if(e.metaKey||e.altKey||e.ctrlKey)return;
        if(document.querySelector('dialog[open]') && !['Escape','KeyM','KeyK'].includes(e.code))return;
        if(e.code==='Space' && e.target.tagName==='BUTTON' && e.target.matches(':focus-visible'))return;
        if(!moves.has(e.code) && !actions[e.code])return;
        e.preventDefault();
        if(e.repeat)return;
        if(actions[e.code])handleAction(actions[e.code]);
        else if(e.code==='Space')jump=true;
        else keys.add(e.code);
    });
    window.addEventListener('keyup',e=>keys.delete(e.code));
    canvas.addEventListener('contextmenu',e=>e.preventDefault());
    canvas.addEventListener('pointerdown',e=>{
        if(e.pointerType==='touch')document.body.classList.add('touch');
        canvas.focus({preventScroll:true});
        canvas.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId,[e.clientX,e.clientY]);
        pointer=e.pointerId;
        canvas.classList.add('turn');
    });
    canvas.addEventListener('pointermove',e=>{
        const pt=pointers.get(e.pointerId);
        if(!pt)return;
        const x=e.clientX,y=e.clientY;
        if(pointers.size===2) {
            const other=[...pointers.values()].find(p=>p!==pt);
            const old=Math.hypot(pt[0]-other[0],pt[1]-other[1]);
            const now=Math.hypot(x-other[0],y-other[1]);
            if(old>12 && now>12)camera.dolly(Math.log(old/now));
        }else if(pointer===e.pointerId){
            const scale=(e.pointerType==='mouse'?3.76:4.54)/Math.max(470,Math.min(innerWidth,innerHeight*1.52));
            camera.orbit((x-pt[0])*scale,(pt[1]-y)*scale*.765);
        }
        pt[0]=x;pt[1]=y;
    });
    function end(e){
        pointers.delete(e.pointerId);
        if(e.pointerId===pointer)pointer=pointers.keys().next().value;
        if(!pointers.size)canvas.classList.remove('turn');
    }
    for(const ev of ['pointerup','lostpointercapture','pointercancel'])canvas.addEventListener(ev,end);
    canvas.addEventListener('wheel',e=>{
        e.preventDefault();
        camera.dolly(clamp(e.deltaY*.00139,-.29,.29));
    },{passive:false});
    function drag(e){
        if(stick!==e.pointerId)return;
        const rect=base.getBoundingClientRect();
        const radius=rect.width*.36;
        const u=(e.clientX-rect.x-rect.width*.5)/radius;
        const v=(e.clientY-rect.y-rect.height*.5)/radius;
        const dist=Math.max(1,Math.hypot(u,v));
        joyX=u/dist;
        joyY=-v/dist;
        thumb.style.transform='translate('+joyX*radius+'px,'+-joyY*radius+'px)';
    }
    if(touch && base) {
        document.querySelector('[data-action="run"]').addEventListener('click',()=>handleAction('run'));
        if(matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>0)document.body.classList.add('touch');
        base.addEventListener('pointerdown',e=>{
            e.preventDefault();
            base.setPointerCapture(e.pointerId);
            base.classList.add('moving');
            stick=e.pointerId;
            drag(e);
        });
        base.addEventListener('pointermove',drag);
        for(const ev of ['pointerup','lostpointercapture','pointercancel'])base.addEventListener(ev,e=>{
            if(stick===e.pointerId)resetStick();
        });
        for(const key of document.querySelectorAll('[data-hold]')){
            const action=key.dataset.hold;
            key.addEventListener('pointerdown',e=>{
                e.preventDefault();
                key.setPointerCapture(e.pointerId);
                if(action==='jump')jump=true;
                else held.add(action);
            });
            for(const ev of ['pointerup','lostpointercapture','pointercancel'])key.addEventListener(ev,()=>held.delete(action));
        }
    }
    function poll(dt) {
        const pressed=(a,b)=>keys.has(a)||keys.has(b)?1:0;
        let x=pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')+joyX;
        let y=pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown')+joyY;
        const spin=pressed('KeyE')-pressed('KeyQ');
        if(spin)camera.orbit(spin*dt*1.953,0);
        const fast=run||keys.has('ShiftLeft')||keys.has('ShiftRight')||held.has('dash');
        const intent={x:Math.abs(x)<.06?0:x,y:Math.abs(y)<.06?0:y,fast,jump};
        jump=false;
        return intent;
    }
    return {clear,poll,handleAction};
}
