// Small construction kit for the structures reached on foot. Each district
// is built in world space, batched and culled as a single indexed mesh.
import * as T from 'three';
import {random,TAU,mix,clamp} from './common.js';

export const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const north=v(0,1,0),east=v(1,0,0),up=v(0,0,1);
export const ray=(a,r=1,h=0)=>v(Math.cos(a)*r,Math.sin(a)*r,h);
export const axes=(a=0)=>[ray(a),ray(a+Math.PI*.5)];
export const point=(p,u,d,w,h)=>p.clone().addScaledVector(u,d).addScaledVector(w,h);
export const above=(p,h)=>p.clone().addScaledVector(up,h);

export class Stonework{
    constructor(seed=274) {
        this.position=[];this.index=[];this.tints=[];this.R=random(seed);
    }
    vert(p,m,ao,light=255) {
        const k=this.position.length/3;
        this.position.push(p.x,p.y,p.z);
        this.tints.push(m,clamp(Math.round(ao),0,255),light,light);
        return k;
    }
    face(ps,m,ao=211){
        const h=ps.map(p=>this.vert(p,m,ao));
        for(let i=1;i<h.length-1;i++)this.index.push(h[0],h[i],h[i+1]);
    }
    loft(rows,material,closed=true,caps=true,ao=211){
        const fn=typeof material==='number'?()=>material:(i=>material[Math.min(material.length-1,i)]);
        let last=null,previous=-1;
        for(let i=1;i<rows.length;i++){
            const mat=fn(i-1);
            const first=i===1?ao*.701:ao;
            if(previous!==mat)last=rows[i-1].map(p=>this.vert(p,mat,first));
            const now=rows[i].map(p=>this.vert(p,mat,ao));
            for(let j=0;j<last.length-(closed?0:1);j++){
                const k=(j+1)%last.length;
                this.index.push(last[j],last[k],now[k],last[j],now[k],now[j]);
            }
            previous=mat;last=now;
        }
        if(caps){
            this.face(rows[0],fn(0),ao*.693);
            this.face(rows.at(-1),fn(rows.length-2),ao);
        }
    }
    block(p,w,l,h,m=1,angle=0,bevel=.043) {
        const [u,d]=axes(angle),r=Math.min(w*.21,l*.21,h*.316,bevel);
        const row=(height,b)=>{
            const x=.5*w-b,y=.5*l-b,edge=Math.max(0,r-b*.73);
            const c=above(p,height);
            return [[x-edge,-y],[x,-y+edge],[x,y-edge],[x-edge,y],[-x+edge,y],[-x,y-edge],[-x,-y+edge],[-x+edge,-y]]
                .map(([a,b])=>point(c,u,a,d,b));
        };
        this.loft(r?[row(-h*.5,r),row(-h*.5+r,0),row(h*.5-r,0),row(h*.5,r)]:
            [row(-h*.5,0),row(h*.5,0)],m,true,true,this.R(175,249));
    }
    lathe(p,profile,material,sides=12,angle=0,caps=true){
        const rows=profile.map(([z,r])=>Array.from({length:sides},(_,i)=>ray(TAU*i/sides+angle,r,z).add(p)));
        this.loft(rows,material,true,caps);
    }
    tube(path,width,m,n=7,caps=true){
        const rows=[];
        let last;
        for(let i=0;i<path.length;i++){
            const dir=path[Math.min(path.length-1,i+1)].clone().sub(path[Math.max(0,i-1)]).normalize();
            const u=last?last.clone().addScaledVector(dir,-last.dot(dir)).normalize():
                (Math.abs(dir.z)>.74?north:east).clone().cross(dir).normalize();
            if(u.lengthSq()<.001)u.copy(up).cross(dir).normalize();
            last=u;
            const y=dir.clone().cross(u);
            const r=typeof width==='number'?width:width[i];
            rows.push(Array.from({length:n},(_,k)=>point(path[i],u,r*Math.cos(k*TAU/n),y,r*Math.sin(k*TAU/n))));
        }
        this.loft(rows,m,true,caps);
    }
    rod(a,b,w,m=6,n=7,end=w){this.tube([a,b],[w,end],m,n);}
    ring(p,x,z,r,w,m=6,n=36,k=6){
        const rows=Array.from({length:n+1},(_,i)=>{
            const a=TAU*i/n;
            const t=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(z,Math.sin(a));
            const normal=x.clone().cross(z);
            return Array.from({length:k},(_,j)=>point(p,t,r+w*Math.cos(TAU*j/k),normal,w*Math.sin(TAU*j/k)));
        });
        this.loft(rows,m,true,false);
    }
    orb(p,r,m=8,n=10){
        const profile=Array.from({length:7},(_,i)=>{
            const a=(i/6-.5)*Math.PI*.978;
            return [r*Math.sin(a),r*Math.cos(a)];
        });
        this.lathe(p,profile,m,n);
    }
    // A fluted octagonal pier, its copper bearings and weather mouldings.
    pier(p,r,h,type=1,broken=false){
        const m=type,b=broken?.68:1.;
        const s=r*b;
        this.lathe(p,[[-r*1.22,r*1.242],[.028*r,r*1.247],[.19*r,1.203*r],[.25*r,r*1.168],
            [.29*r,1.028*r],[.38*r,r*1.024],[.483*r,r*.927],[.56*r,.812*r],
            [.72*r,.792*r],[.814*r,r*.684],[h-1.11*r,.641*s],[h-.9*r,.71*s],[h-.84*r,.78*s],
            [h-.746*r,.79*s],[h-.666*r,.73*s],[h-.49*r,.747*s],[h-.28*r,.95*s],
            [h-.202*r,.99*s],[h-.177*r,1.148*s],[h-.051*r,1.15*s],[h,1.083*s]],
            [3,0,m,2,5,6,0,m,5,m,m,2,5,6,5,m,2,5,2,1],12,Math.PI/12);
        for(let i=0;i<8;i++){
            const a=i*TAU/8,rad=ray(a);
            const start=point(p,up,r*.687,rad,r*.651);
            const end=point(p,up,h-.792*r,rad,s*.618);
            this.rod(start,end,.103*r,i%2?m:2,7,.087*s);
            if(i%2===0){
                const x=point(p,up,r*.898,rad,r*.751);
                const y=point(p,up,h-.874*r,rad,s*.72);
                this.rod(x,y,.017*r,5,5);
            }
        }
        for(const z of [.762*r,h-.789*r])this.ring(above(p,z),east,north,z<r?.797*r:.791*s,.024*r,6,20,5);
    }
    arch(a,b,rise,width,depth,m=1,count=11){
        const centre=a.clone().lerp(b,.5);
        const r=a.distanceTo(b)*.5;
        const x=b.clone().sub(a).normalize(),side=up.clone().cross(x);
        const angle=Math.acos(.33);
        const trace=(sign,t,offset,w)=>{
            const co=Math.cos(t*angle),si=Math.sin(t*angle);
            return point(centre,x,sign*((co-.33)*r/.67+co*offset),up,
                         rise*si/Math.sin(angle)+si*offset).addScaledVector(side,w);
        };
        for(const sign of [-1,1]){
            for(let i=0;i<count;i++){
                const left=i/count+.0017,right=(i+1)/count-.0017;
                const z0=this.R(-.019,.001)*width;
                const wt=width*(i===count-1?1.27:this.R(.973,1.042));
                const x0=-depth*.5,x1=depth*.5;
                const section=(t,f)=>[[z0+f,x0+f],[wt-f,x0+f],[wt-f,x1-f],[z0+f,x1-f]].map(([u,w])=>trace(sign,t,u,w));
                this.loft([section(left,width*.033),section(left+.002,0),section(right-.002,0),section(right,width*.033)],
                     i===count-1?2:(this.R()<.24?0:m),true,true,this.R(171,247));
            }
            for(const side of [-.5,.5]){
                for(const [w,dye,thick] of [[.078,2,.099],[.203,5,.029],[.815,0,.089],[.958,2,.067]]){
                    const curve=Array.from({length:count+3},(_,i)=>trace(sign,i/(count+2),w*width,.93*depth*side));
                    this.tube(curve,thick*width,dye,7);
                }
            }
        }
        this.block(above(centre,rise+width*.393),width*.872,depth*1.09,width*1.232,2,Math.atan2(x.y,x.x),.097*width);
        for(let s of [-1,1])this.orb(point(centre,up,rise+width*.362,side,s*depth*.549),.189*width,6,9);
    }
    wheel(p,u,w,r,marks=32,stone=5){
        this.ring(p,u,w,r,.046*r,stone,48,8);
        this.ring(p,u,w,r*.896,.018*r,6,48);
        this.ring(p,u,w,r*.651,.029*r,stone,48,6);
        for(let j=0;j<marks;j++){
            const a=TAU*j/marks;
            const axis=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a));
            const normal=u.clone().multiplyScalar(-Math.sin(a)).addScaledVector(w,Math.cos(a));
            const n=j%4===0;
            const t=point(p,axis,r*.868,w,0);
            this.rod(t,p.clone().addScaledVector(axis,r*(n?.406:.761)),r*(n?.022:.012),6,5,r*.007);
            if(n){
                const q=p.clone().addScaledVector(axis,r*.726);
                const s=p.clone().addScaledVector(axis,r*(j%8?.973:1.168));
                this.face([s,q.clone().addScaledVector(normal,r*.056),q.clone().addScaledVector(normal,-r*.056)],6);
                this.orb(q,r*.031,8,7);
            }
        }
        this.orb(p,r*.067,8);
    }
    mesh(r,material,name,reflect=true,cast=true){
        const g=new T.BufferGeometry();
        g.setIndex(this.index);
        g.setAttribute('position',new T.Float32BufferAttribute(this.position,3));
        g.setAttribute('patina',new T.Uint8BufferAttribute(this.tints,4));
        g.computeBoundingSphere();
        const obj=new T.Mesh(g,material);
        obj.name=name;
        return r.add(obj,reflect,cast);
    }
}
