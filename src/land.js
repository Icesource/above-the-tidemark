// Authoritative ground in metres. Rendering, walking, planting, camera
// obstruction and the chart all read the same half-metre samples.
import {mix,smooth,clamp,dist2,noise,ridge,SEA} from './common.js';

export const GATE=[-2.065,11.86];
export const QUAY=[26,267];
export const TERRACE=[73,2385];
export const SKY_H=1042,SKY_X=98,SKY_A=-6,SKY_B=202;
export const skyY=x=>3000-Math.sqrt(Math.max(0,716**2-(x-73)**2));
export const HALF=2;
export const WEST=-239,SOUTH=-212;
export const NX=1025,NY=1089;
export const trail=y=>-2.31+1.18*Math.cos(.365*(y-5.7))+.10*Math.sin(.95*y);
// Circular foundations. Their top surfaces are also used by the walk mesh.
export const PLINTHS=[[-48,-59,10.3,12.58],[87.5,37.5,6.52,4.34],[102.1,182,6.52,-55.72]];

export const places=[
    {name:'旧岸山门',sub:'STRAND GATE',xy:GATE,yaw:.016,pitch:.16},
    {name:'日晷台',sub:'THE SUN COURT',xy:[-46,-67],yaw:-.24,pitch:.261},
    {name:'西风回廊',sub:'WEST GALLERY',xy:[-72,49],yaw:-.38,pitch:.083},
    {name:'鸣钟草甸',sub:'THE BELFRY',xy:[88.16,29.75],yaw:-.062,pitch:.347},
    {name:'冷杉径',sub:'FIR PASS',xy:[-16,111],yaw:.35,pitch:-.072},
    {name:'旧灯岬',sub:'LANTERN CAPE',xy:[95.3,175.45],yaw:.911,pitch:.11},
    {name:'镜湖渡口',sub:'MIRROR QUAY',xy:[26,259],yaw:.04,pitch:.187},
    {name:'白石潮坛',sub:'THE OLD DATUM',xy:TERRACE,yaw:.018,pitch:.234},
    {name:'悬潮仪',sub:'THE CROWN',xy:[SKY_X+1.79,skyY(SKY_X)-20.9],yaw:-3.088,pitch:-.331}
];

export const routes=[
    // Width is the distance from the centre to the tufted verge.
    [1.32,[[-44,-61],[-30,-50],[-24,-38],[-9,-33],[-6,-26],[-8,-18],[-3,-11],[trail(-7),-7],[trail(-5),-5]]],
    [.91,Array.from({length:28},(_,i)=>[trail(i-6),i-6])],
    [1.38,[[trail(20),20],[2,26],[4,32],[-3,42],[-14,46],[-20,51],[-22,59],[-14,69],[-3,73],
        [4,81],[8,87],[6,95],[-9,101],[-16,111],[-12,120],[1,127],[18,129],[25,137],[28,149],[23,154],
        [7,158],[-2,165],[-8,176],[-6,187],[1,193],[20,192],[31,204],[34,215],[24,223],[22,232],[26,244],[26,259]]],
    [1.04,[[-14,46],[-28,42],[-44,36],[-57,35],[-72,49],[-76,60],[-81,71],[-72,87],[-53,91],[-42,98],[-31,110],[-16,111]]],
    [1.12,[[-46,-67],[-53.44,-69.84],[-67,-64],[-81,-51],[-91,-34],[-102,-27],[-98,-6],[-85,15],[-76,24],[-72,49]]],
    [1.08,[[-81,71],[-82.51,77.64],[-93,85],[-89,102],[-85,123],[-68,131],[-55,131],[-33,139],[-9,123],[-12,120]]],
    [1.11,[[-46,-67],[-41,-76],[-16,-87],[11,-77],[25,-73],[43,-60],[51,-43],[65,-27],[72,-19],[83,-4],[86,18],[78,29]]],
    [1.02,[[trail(-5),-5],[15,-14],[29,-15],[46,-6],[53,12],[66,23],[78,29],[81.3,36.4],[80.99,44],[81,52],[70,60],[55,64],[37,79],[25,83],[8,87]]],
    [.83,[[4,32],[17,33],[34,26],[53,12]]],
    [1.15,[[70,60],[72,79],[82,98],[77,114],[84,131],[96,154],[95,175],[94.8,183],[96.2,189],[91,202],[77,208],[58,206],[44,216],[34,215]]],
    [1.0,[[28,149],[44,155],[57,167],[73,169],[82,162],[96,154]]],
    [.88,[[-8,176],[-24,177],[-39,172],[-47,179],[-53,193],[-45,206],[-33,216],[-18,231],[3,236],[22,232]]]
];

// Catmull–Rom waypoints are shared with the navigation chart.
export function spline(points,subdivisions=9) {
    const path=[];
    for(let i=0;i<points.length-1;i++){
        const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(i+2,points.length-1)];
        for(let j=0;j<subdivisions;j++){
            const t=j/subdivisions;
            path.push(b.map((v,k)=>v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(-a[k]+3*v-3*c[k]+d[k])))));
        }
    }
    path.push(points.at(-1));
    return path;
}
export const paths=routes.map(([w,p])=>[w,spline(p)]);
export const descent=[GATE,...paths[1][1].filter(([,y])=>y>12&&y<20),...paths[2][1]];

function paintRoads(data) {
    data.fill(10);
    for(const [w,strip] of paths){
        for(let i=1;i<strip.length;i++){
            const [x0,y0]=strip[i-1],[x1,y1]=strip[i];
            const ax=x1-x0,ay=y1-y0,len=dist2(ax,ay);
            if(len<.000001)continue;
            const margin=w*7;
            const i0=Math.floor((Math.min(x0,x1)-WEST-margin)*HALF),i1=Math.ceil((Math.max(x0,x1)-WEST+margin)*HALF);
            const j0=Math.floor((Math.min(y0,y1)-SOUTH-margin)*HALF),j1=Math.ceil((Math.max(y0,y1)-SOUTH+margin)*HALF);
            for(let j=j0;j<=j1;j++){
                const v=j/HALF+SOUTH-y0;
                for(let k=i0;k<=i1;k++){
                    const u=k/HALF+WEST-x0;
                    const t=clamp((ax*u+ay*v)/len);
                    const D=Math.sqrt(dist2(u-t*ax,v-t*ay))/w;
                    const index=(j*NX+k)*4;
                    if(D<data[index+1])data[index+1]=D;
                }
            }
        }
    }
}
const table=[[-212,47],[-147,33],[-113,22],[-79,15.2],[-61,13.4],[-20,1.7],[-6,-1.03],[1,-1.53],[13.2,-1.55],
    [18,-2.61],[33,-10.05],[56,-18.95],[74,-25],[106,-32.84],[126,-37.4],[151,-49.3],[184,-65.91],
    [205,-75.1],[224,-81.22],[241,-84.4],[252,-85.17],[269,-88.71],[288,-92],[332,-98]];
function elevation(y){
    let i=0;
    while(i+2<table.length && y>table[i+1][0])i++;
    const [a,A]=table[Math.max(0,i-1)],[b,B]=table[i],[c,C]=table[i+1],[d,D]=table[Math.min(i+2,table.length-1)];
    const f=clamp((y-b)/(c-b));
    return mix(B,C,smooth(0,1,f))+f*(1.-f)*(c-b)*((1-f)*(C-A)/(c-a)-f*(D-B)/(d-b));
}
function hill(x,y,rx,ry) {
    const q=clamp(1-dist2(x/rx,y/ry));
    return q*q*(3-2*q);
}
function surface(x,y,spine,road){
    const slope=ridge(.031*x+22,.039*y-72);
    const n=ridge(.215*x,.215*y-52);
    const near=hill(x+1.1,y-9.2,21,28);
    const shore=smooth(207,268,y);
    const rough=smooth(.41,2.25,road);
    let z=spine;
    // The hills stand on the old bed of a lake. Scour exposes long,
    // tapering headlands and a rim of sheer rock on the western shore.
    z+=(1.-shore)*(
         4.68*slope+1.9*noise(.089*x,.089*y)+.55*n
        +12.43*hill(x+94,y-44,71,117)+17.5*hill(x-99,y-44,71,95)
        -8.7*hill(x+42,y-23,42,79)-9.75*hill(x-33,y-50,36,98)
        +8.21*hill(x-88,y-92,53,79)+9.4*hill(x+50,y-132,41,53)
        +4.38*hill(x-60,y-151,55,50)-8.1*hill(x+47,y-198,39,68)
        +6.7*hill(x-99,y-184,28,55)
        +29.82*hill(x+137,y-4,38,122)+30*hill(x-142,y+28,44,147)
        +24*hill(x-19,y+128,142,40)+38*hill(x+128,y+114,76,45)
        +32*hill(x-126,y+110,79,75)-7.35*hill(x+54,y+57,54,30)
        );
    z+=shore*(.672*slope+.29*n+Math.sin(.071*x-.16*y)*.803);
    z+=rough*(.35*n+.192*noise(.498*x,.498*y))*(1.-.84*shore);
    z+=.051*noise(1.02*x,1.02*y);
    // Flat shelves cut for the gallery, bell and sundial. Keep the
    // transitions in the grass, away from the dressed stone bases.
    z=mix(z,12.58+.053*n,hill(x+46,y+67,33,32));
    z=mix(z,-3.95+.042*n,smooth(32.,12.,Math.sqrt(dist2(x+76,y-64))));
    z=mix(z,4.27+.063*n,smooth(29.,9.,Math.sqrt(dist2(x-85,y-37))));
    z=mix(z,-55.91+.056*n,smooth(24.,8.,Math.sqrt(dist2(x-98,y-182))));
    z=mix(z,-84.97-.158*(y-248)+.022*n,smooth(13,2,Math.abs(x-26))*smooth(230,245,y));
    let old=spine+.075*Math.sin(y*.91+.5)+.086*Math.sin(x*.96+y*.3)
        +.239*smooth(.65,2.3,road*.91)+.093*n+.032*noise(x*1.65,y*1.65)
        +.189*Math.sin(y*.49+x*.46)*smooth(.64,2.64,road*.91)
        -.058*Math.pow(Math.max(x+.48,0),1.69)-.276*smooth(-.86,.29,x)
        -.128*smooth(12.31,15.,y)+.27*smooth(-3.1,-5,x);
    z=mix(z,old,Math.min(1,near*1.32));
    z-=.069*(1-rough);
    const x0=x+7.86*slope;
    const distance=dist2((x0-.12*y)/198,(y-25+9.75*slope)/244);
    const beach=smooth(.575,1.08,distance);
    const beachMask=1.-smooth(172,243,y)*smooth(113,28,Math.abs(x-26));
    z=mix(z,-113+5*n,beach*beachMask);
    // Keep sea-level headlands inside the height-field limits.
    const edge=Math.min(x-WEST,y-SOUTH,WEST+(NX-1)/HALF-x,SOUTH+(NY-1)/HALF-y);
    return mix(-128,z,smooth(3,28,edge));
}
// Build the bench of each trail on contour lines. Blend adjacent grades
// at junctions, limit their steepness, and lift the tidal path above water.
function grade(data) {
    const weights=new Float32Array(NX*NY);
    const bed=new Float32Array(NX*NY);
    for (const [width,strip] of paths){
        let length=0;
        const nodes=strip.map(([x,y],j)=>{
            const [a,b]=strip[Math.max(0,j-1)];
            length+=Math.sqrt(dist2(x-a,y-b));
            const k=Math.round((x-WEST)*HALF)+Math.round((y-SOUTH)*HALF)*NX;
            return {x,y,s:length,h:data[k*4]};
        });
        for(let i=0;i<nodes.length;i++){
            let total=0,avg=0;
            const p=nodes[i];
            for(const q of nodes){
                if(Math.abs(q.s-p.s)>14)continue;
                const w=Math.exp(-.022*(q.s-p.s)**2);
                total+=w;avg+=w*q.h;
            }
            p.z=Math.max(SEA+1.6,avg/total);
            if(p.x>19 && p.y>240)p.z=p.h;
        }
        for(let it=0;it<10;it++){
            for(let i=1;i<nodes.length;i++){
                const a=nodes[i-1],b=nodes[i];
                const d=b.z-a.z,lim=(b.s-a.s)*.513;
                if(Math.abs(d)<lim)continue;
                const push=.5*(d-Math.sign(d)*lim);
                a.z+=push;b.z-=push;
            }
        }
        for(let i=1;i<nodes.length;i++){
            const a=nodes[i-1],b=nodes[i],L=b.s-a.s;
            const n=Math.max(1,Math.ceil(L/.89));
            for(let j=0;j<n;j++){
                const f=(j+.5)/n;
                const x=mix(a.x,b.x,f),y=mix(a.y,b.y,f),z=mix(a.z,b.z,f);
                const ix=Math.round((x-WEST)*HALF),iy=Math.round((y-SOUTH)*HALF);
                const radius=Math.ceil(width*8);
                for(let r=iy-radius;r<=iy+radius;r++){
                    for(let q=ix-radius;q<=ix+radius;q++){
                        const d=dist2(q/HALF+WEST-x,r/HALF+SOUTH-y)/(width*width);
                        if(d>=16)continue;
                        const weight=L/n*Math.exp(-d*.51);
                        const k=q+NX*r;
                        bed[k]+=weight*z;
                        weights[k]+=weight;
                    }
                }
            }
        }
    }
    for(let i=0;i<weights.length;i++){
        if(!weights[i])continue;
        const k=i*4;
        const y=Math.floor(i/NX)/HALF+SOUTH,x=(i%NX)/HALF+WEST;
        const preserve=hill(x,y-8,20,24);
        const h=bed[i]/weights[i]+.067*noise(.51*x,.51*y);
        data[k]=mix(data[k],h,.901*smooth(4,.59,data[k+1])*(1.-preserve));
    }
}
export function generate(){
    const data=new Float32Array(NX*NY*4);
    paintRoads(data);
    for(let j=0;j<NY;j++){
        const y=j/HALF+SOUTH;
        const spine=elevation(y);
        for(let i=0;i<NX;i++){
            const k=(i+j*NX)*4,x=i/HALF+WEST;
            data[k]=surface(x,y,spine,data[k+1]);
            data[k+2]=.5+.392*ridge(.101*x+71,.137*y);
            data[k+3]=1;
        }
    }
    // Path builders cut into the slope and bank the surface on bends.
    grade(data);
    const buffer=new Float32Array(data);
    for(let pass=0;pass<14;pass++){
        const src=(pass&1)?buffer:data,dst=(pass&1)?data:buffer;
        for(let j=1;j<NY-1;j++){
            for(let i=1;i<NX-1;i++){
                const k=4*(i+j*NX);
                if(src[k+1]>=6.1)continue;
                const f=smooth(6.1,.81,src[k+1])*(j>425 && j<462?.115:.866);
                dst[k]=mix(src[k],.25*(src[k-4]+src[k+4]+src[k-NX*4]+src[k+NX*4]),f);
            }
        }
    }
    function sample(x,y,c=0){
        const u=clamp((x-WEST)*HALF,0,NX-1.0001),v=clamp((y-SOUTH)*HALF,0,NY-1.0001);
        const i=Math.floor(u),j=Math.floor(v),k=4*(i+j*NX)+c;
        const f=u-i,g=v-j;
        return mix(mix(data[k],data[k+4],f),mix(data[k+NX*4],data[k+NX*4+4],f),g);
    }
    function gradient(x,y,delta=.5){
        return [(sample(x+delta,y)-sample(x-delta,y))/(2*delta),
                (sample(x,y+delta)-sample(x,y-delta))/(2*delta)];
    }
    for(const [x,y,radius,h] of PLINTHS){
        const n=Math.ceil((radius+7)*HALF);
        for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
            const u=Math.round((x-WEST)*HALF)+i,v=Math.round((y-SOUTH)*HALF)+j;
            const d=Math.hypot(u/HALF+WEST-x,v/HALF+SOUTH-y);
            const k=(u+v*NX)*4;
            data[k]=mix(data[k],h-.067,smooth(radius+6,radius+.46,d));
            data[k+1]=Math.min(data[k+1],Math.max(0,d-radius+.832));
        }
    }
    return {data,sample,gradient,road:(x,y)=>sample(x,y,1),damp:(x,y)=>sample(x,y,2)};
}
