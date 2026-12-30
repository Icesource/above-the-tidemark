// Optional diegetic sounds. No tracks are downloaded or played by default.
import {random,SEA,smooth} from './common.js';
import {paving} from './walk.js';

export function valleySound(){
    let ctx=null,output,grain,air,wash,breeze,on=false,nextCall=0;
    const R=random(5415);
    function noiseLoop(freq,q,type='bandpass'){
        const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),level=ctx.createGain();
        source.buffer=grain;
        source.loop=true;
        filter.type=type;
        filter.frequency.value=freq;filter.Q.value=q;
        level.gain.value=0;
        source.connect(filter).connect(level).connect(output);
        source.start(0,R(0,6));
        return {level:level.gain,cut:filter.frequency};
    }
    function init(){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio)return false;
        ctx=new Audio();
        output=ctx.createGain();
        output.gain.value=0;
        output.connect(ctx.destination);
        grain=ctx.createBuffer(2,Math.round(11*ctx.sampleRate),ctx.sampleRate);
        for(let k=0;k<2;k++){
            const data=grain.getChannelData(k);
            for(let i=0;i<data.length;i++)data[i]=R(-1,1);
        }
        breeze=noiseLoop(440,.48);
        air=noiseLoop(190,.51,'lowpass');
        wash=noiseLoop(1942,.91);
        return true;
    }
    async function toggle(){
        if(!ctx&&!init())return false;
        await ctx.resume();
        on=!on;
        output.gain.setTargetAtTime(on?.523:0,ctx.currentTime,.082);
        return on;
    }
    function pulse(freq,amount,duration,delay=0,sound='lowpass'){
        const t=ctx.currentTime+delay;
        const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),envelope=ctx.createGain();
        source.buffer=grain;source.playbackRate.value=R(.88,1.14);
        filter.type=sound;filter.frequency.value=freq;
        filter.Q.value=.843;
        envelope.gain.setValueAtTime(.0001,t);
        envelope.gain.exponentialRampToValueAtTime(amount,t+.011);
        envelope.gain.exponentialRampToValueAtTime(.0001,t+duration);
        source.connect(filter).connect(envelope).connect(output);
        source.start(t,R(0,9),duration+.066);
    }
    function distantCall(t){
        const source=ctx.createOscillator(),level=ctx.createGain();
        const f=R(1890,2900);
        source.frequency.setValueAtTime(f,t);
        source.frequency.exponentialRampToValueAtTime(f*1.41,t+.062);
        source.frequency.exponentialRampToValueAtTime(f*.873,t+.199);
        level.gain.setValueAtTime(.00001,t);
        level.gain.exponentialRampToValueAtTime(.0078,t+.036);
        level.gain.exponentialRampToValueAtTime(.00001,t+.204);
        source.connect(level).connect(output);
        source.start(t);source.stop(t+.219);
    }
    function update(time,actor,step,riding){
        if(!on||!ctx)return;
        const {x,y,z}=actor.position;
        const t=ctx.currentTime,gust=.64+.18*Math.sin(time*.67)+.14*Math.sin(time*.319);
        const water=1.-smooth(0,29,z-SEA);
        const height=smooth(SEA,148,z);
        air.level.setTargetAtTime(.176+.283*gust+.097*height,t,.174);
        air.cut.setTargetAtTime(120+124*gust+5.4*actor.speed,t,.27);
        breeze.level.setTargetAtTime(.094*gust+.027*height+.016*actor.speed,t,.37);
        breeze.cut.setTargetAtTime(432+139*height+131*gust,t,.25);
        wash.level.setTargetAtTime(water*(.086+.047*Math.sin(1.69*time)+.117*Number(riding)),t,.34);
        if(step && actor.speed>.49 && !actor.jumping && !riding){
            const strength=.5+.091*actor.speed;
            const onStone=paving(x,y)>SEA;
            pulse(R(170,327),1.62*strength,.24);
            pulse(onStone?1041:R(1922,3177),strength*(onStone?.139:.211),onStone?.137:.275,.016,'bandpass');
        }
        if(time>nextCall){
            if(!riding && height<.85)distantCall(t+.084);
            nextCall=time+R(7.,23.);
        }
    }
    function freeze(paused){
        if(ctx){
            if(paused)ctx.suspend().catch(()=>{});
            else if(on)ctx.resume().catch(()=>{});
        }
    }
    function bell(){
        if(!ctx || !on)return false;
        const start=ctx.currentTime+.017;
        pulse(733,.138,.141,.02,'bandpass');
        // A single bronze impact. Paired, inharmonic modes decay at
        // different rates and beat against one another as the bell rings.
        for(const [hz,level,duration] of [[85.2,.09,7.3],[192.7,.148,7.8],[242.4,.046,5.1],
            [356.8,.079,4.8],[436.6,.062,5.8],[671.9,.033,2.7],[913.2,.023,1.75],[1472.8,.013,1.21]]){
            for(let i=0;i<2;i++){
                const mode=ctx.createOscillator(),gain=ctx.createGain();
                mode.frequency.value=hz+i*(.8+hz*.0013);
                gain.gain.setValueAtTime(0,start);
                gain.gain.linearRampToValueAtTime(level*(i?.327:.762),start+.008);
                gain.gain.exponentialRampToValueAtTime(.00003,start+duration);
                mode.connect(gain).connect(output);
                mode.start(start);mode.stop(start+duration+.01);
            }
        }
        return true;
    }
    return {toggle,update,freeze,bell};
}
