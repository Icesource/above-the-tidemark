export const TAU = Math.PI * 2;
export const SEA = -86;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a,b,t) => a+(b-a)*t;
export const approach = (a,b,k,dt) => mix(a,b,1-Math.exp(-k*dt));
export const smooth = (a,b,x) => {
    const t=clamp((x-a)/(b-a));
    return t*t*(3-2*t);
};
export const wrap = a => a-TAU*Math.round(a/TAU);
export const dist2 = (x,y) => x*x+y*y;

// Fast seeded streams keep foliage, landmarks and the map in agreement.
export function random(seed) {
    return function(a=0,b=1) {
        seed=(seed+0x6d2b79f5)|0;
        let t=Math.imul(seed^(seed>>>15),1|seed);
        t^=t+Math.imul(t^(t>>>7),61|t);
        return mix(a,b,((t^(t>>>14))>>>0)/4294967296);
    };
}
const field=new Float32Array(512*512);
const gen=random(2918);
for(let i=0;i<field.length;i++)field[i]=gen(-1,1);
export function noise(x,y) {
    const u=Math.floor(x),v=Math.floor(y);
    let dx=x-u,dy=y-v;
    dx*=dx*(3-2*dx);
    dy*=dy*(3-2*dy);
    const i=u&511,h=(u+1)&511,j=(v&511)*512,k=((v+1)&511)*512;
    return mix(mix(field[j+i],field[j+h],dx),mix(field[k+i],field[k+h],dx),dy);
}
export function ridge(x,y) {
    return noise(x,y)*.72+.35*noise(x*1.71-y*1.14,y*1.71+x*1.14)
        +.18*noise(y*4.29+97,x*4.29);
}
