(()=>{var Bl=0,fc=1,Vl=2;var pc=1,Gl=2,On=3,Zn=0,Qt=1,vn=2,Qn=0,Ci=1,mc=2,gc=3,bc=4,Hl=5,fi=100,Wl=101,ql=102,Xl=103,jl=104,Kl=200,Yl=201,Jl=202,Zl=203,Gr=204,Hr=205,$l=206,Ql=207,eh=208,th=209,nh=210,ih=211,sh=212,rh=213,ah=214,fa=0,pa=1,ma=2,Pi=3,ga=4,ba=5,va=6,xa=7,vc=0,oh=1,ch=2,ei=0,lh=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var xc=300,ki=301,Oi=302,_a=303,ya=304,sr=306,ls=1e3,Nn=1001,Wr=1002,Lt=1003,gh=1004;var rr=1005;var pn=1006,Ma=1007;var bi=1008;var En=1009,_c=1010,yc=1011,bs=1012,Sa=1013,zn=1014,An=1015,vs=1016,wa=1017,Ta=1018,xs=1020,Mc=35902,Sc=35899,wc=1021,Tc=1022,on=1023,hs=1026,_s=1027,Ec=1028,Ea=1029,ar=1030,Aa=1031;var Ra=1033,or=33776,cr=33777,lr=33778,hr=33779,Ca=35840,Pa=35841,Ia=35842,Da=35843,La=36196,Fa=37492,Ua=37496,Na=37808,ka=37809,Oa=37810,za=37811,Ba=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,qa=37817,Xa=37818,ja=37819,Ka=37820,Ya=37821,Ja=36492,Za=36494,$a=36495,Qa=36283,eo=36284,to=36285,no=36286;var zs=2300,qr=2301,Vr=2302,cc=2400,lc=2401,hc=2402;var bh=3200,vh=3201;var xh=0,_h=1,ti="",$t="srgb",Ii="srgb-linear",Bs="linear",ot="srgb";var Ai=7680;var uc=519,yh=512,Mh=513,Sh=514,Ac=515,wh=516,Th=517,Eh=518,Ah=519,Xr=35044;var Rc="300 es",Dn=2e3,Vs=2001;var $n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var No=Math.PI/180,jr=180/Math.PI;function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function ko(i,e,t){return(1-t)*i+t*e}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],b=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*b,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let x=Math.sqrt(M),w=Math.atan2(x,p*_);g=Math.sin(g*w)/x,a=Math.sin(a*w)/x}let v=a*_;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+b*v,g===1-a){let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new N,Sl=new wn,We=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],_=s[1],M=s[4],v=s[7],x=s[2],w=s[5],A=s[8];return r[0]=o*b+a*_+l*x,r[3]=o*g+a*M+l*w,r[6]=o*p+a*v+l*A,r[1]=c*b+h*_+u*x,r[4]=c*g+h*M+u*w,r[7]=c*p+h*v+u*A,r[2]=d*b+f*_+m*x,r[5]=d*g+f*M+m*w,r[8]=d*p+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zo.makeScale(e,t)),this}rotate(e){return this.premultiply(zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zo=new We;function Cc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=Gs("canvas");return i.style.display="block",i}var wl={};function us(i){i in wl||(wl[i]=!0,console.warn(i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:Tl,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Tl,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var nt=cd();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=Gs("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hd=0,Vo=new N,Kt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=pn,o=bi,a=on,l=En,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=di(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=xc;Kt.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,x=(p+1)/2,w=(h+d)/4,A=(u+b)/4,R=(m+g)/4;return M>v&&M>x?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=A/n):v>x?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=A/r,s=R/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yr=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Yr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),Sr.subVectors(this.max,Us),Zi.subVectors(e.a,Us),$i.subVectors(e.b,Us),Qi.subVectors(e.c,Us),ri.subVectors($i,Zi),ai.subVectors(Qi,$i),Si.subVectors(Zi,Qi);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Si.z,Si.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Si.z,0,-Si.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Si.y,Si.x,0];return!Go(t,Zi,$i,Qi,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Go(t,Zi,$i,Qi,Sr))?!1:(wr.crossVectors(ri,ai),t=[wr.x,wr.y,wr.z],Go(t,Zi,$i,Qi,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new N,new N,new N,new N,new N,new N,new N,new N],Cn=new N,Mr=new pi,Zi=new N,$i=new N,Qi=new N,ri=new N,ai=new N,Si=new N,Us=new N,Sr=new N,wr=new N,wi=new N;function Go(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ud=new pi,Ns=new N,Ho=new N,kn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Ho)),this.expandByPoint(Ns.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xn=new N,Wo=new N,Tr=new N,oi=new N,qo=new N,Er=new N,Xo=new N,Zr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wo.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=oi.dot(this.direction),l=-oi.dot(Tr),c=oi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wo).addScaledVector(Tr,d),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){qo.subVectors(t,e),Er.subVectors(n,e),Xo.crossVectors(qo,Er);let o=this.direction.dot(Xo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);let l=a*this.direction.dot(Er.crossVectors(oi,Er));if(l<0)return null;let c=a*this.direction.dot(qo.cross(oi));if(c<0||l+c>o)return null;let h=-a*oi.dot(Xo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,b,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-b*c,t[9]=-a*l,t[2]=b-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d+b*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=b+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d-b*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,b=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,b=a*c;t[0]=l*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,fd)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ci.crossVectors(n,dn),ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ci.crossVectors(n,dn)),ci.normalize(),Ar.crossVectors(dn,ci),s[0]=ci.x,s[4]=Ar.x,s[8]=dn.x,s[1]=ci.y,s[5]=Ar.y,s[9]=dn.y,s[2]=ci.z,s[6]=Ar.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],_=n[3],M=n[7],v=n[11],x=n[15],w=s[0],A=s[4],R=s[8],y=s[12],S=s[1],P=s[5],D=s[9],U=s[13],V=s[2],z=s[6],H=s[10],G=s[14],F=s[3],Y=s[7],J=s[11],se=s[15];return r[0]=o*w+a*S+l*V+c*F,r[4]=o*A+a*P+l*z+c*Y,r[8]=o*R+a*D+l*H+c*J,r[12]=o*y+a*U+l*G+c*se,r[1]=h*w+u*S+d*V+f*F,r[5]=h*A+u*P+d*z+f*Y,r[9]=h*R+u*D+d*H+f*J,r[13]=h*y+u*U+d*G+f*se,r[2]=m*w+b*S+g*V+p*F,r[6]=m*A+b*P+g*z+p*Y,r[10]=m*R+b*D+g*H+p*J,r[14]=m*y+b*U+g*G+p*se,r[3]=_*w+M*S+v*V+x*F,r[7]=_*A+M*P+v*z+x*Y,r[11]=_*R+M*D+v*H+x*J,r[15]=_*y+M*U+v*G+x*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+b*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],_=u*g*c-b*d*c+b*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*b*c-m*u*c+m*a*f-o*b*f-h*a*p+o*u*p,x=m*u*l-h*b*l-m*a*d+o*b*d+h*a*g-o*u*g,w=t*_+n*M+s*v+r*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=_*A,e[1]=(b*d*r-u*g*r-b*s*f+n*g*f+u*s*p-n*d*p)*A,e[2]=(a*g*r-b*l*r+b*s*c-n*g*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=M*A,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=v*A,e[9]=(m*u*r-h*b*r-m*n*f+t*b*f+h*n*p-t*u*p)*A,e[10]=(o*b*r-m*a*r+m*n*c-t*b*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=x*A,e[13]=(h*b*s-m*u*s+m*n*d-t*b*d-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*b*s-m*n*l+t*b*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,b=o*h,g=o*u,p=a*u,_=l*c,M=l*h,v=l*u,x=n.x,w=n.y,A=n.z;return s[0]=(1-(b+p))*x,s[1]=(f+v)*x,s[2]=(m-M)*x,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+M)*A,s[9]=(g-_)*A,s[10]=(1-(d+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===Dn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Vs)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===Dn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===Vs)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new N,Pn=new yt,dd=new N(0,0,0),fd=new N(1,1,1),ci=new N,Ar=new N,dn=new N,Al=new yt,Rl=new wn,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pd=0,Cl=new N,ts=new wn,jn=new yt,Rr=new N,ks=new N,md=new N,gd=new wn,Pl=new N(1,0,0),Il=new N(0,1,0),Dl=new N(0,0,1),Ll={type:"added"},bd={type:"removed"},ns={type:"childadded",child:null},jo={type:"childremoved",child:null},an=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Tn,n=new wn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new We}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Pl,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Cl.copy(e).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pl,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ks,Rr,this.up):jn.lookAt(Rr,ks,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(jn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new N(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new N,Kn=new N,Ko=new N,Yn=new N,is=new N,ss=new N,Fl=new N,Yo=new N,Jo=new N,Zo=new N,$o=new Mt,Qo=new Mt,ec=new Mt,ui=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),Kn.subVectors(n,t),Ko.subVectors(e,t);let o=In.dot(In),a=In.dot(Kn),l=In.dot(Ko),c=Kn.dot(Kn),h=Kn.dot(Ko),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $o.setScalar(0),Qo.setScalar(0),ec.setScalar(0),$o.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),ec.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),Kn.subVectors(e,t),In.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),In.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,n),ss.subVectors(r,n),Yo.subVectors(e,n);let l=is.dot(Yo),c=ss.dot(Yo);if(l<=0&&c<=0)return t.copy(n);Jo.subVectors(e,s);let h=is.dot(Jo),u=ss.dot(Jo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(is,o);Zo.subVectors(e,r);let f=is.dot(Zo),m=ss.dot(Zo);if(m>=0&&f<=m)return t.copy(r);let b=f*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ss,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Fl.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Fl,a);let p=1/(g+b+d);return o=b*p,a=d*p,t.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=od(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tc(o,r,e+1/3),this.g=tc(o,r,e),this.b=tc(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return nt.workingToColorSpace(jt.copy(this),e),Math.round(Ze(jt.r*255,0,255))*65536+Math.round(Ze(jt.g*255,0,255))*256+Math.round(Ze(jt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=$t){nt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Cr);let n=ko(li.h,Cr.h,t),s=ko(li.s,Cr.s,t),r=ko(li.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new st;st.NAMES=Ph;var vd=0,Di=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Ci,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Hr,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gr&&(n.blendSrc=this.blendSrc),this.blendDst!==Hr&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new N,Pr=new Qe,xd=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xr,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xr&&(e.usage=this.usage),e}};var qs=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Xs=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=0,Sn=new yt,nc=new an,rs=new N,fn=new pi,Os=new pi,Bt=new N,dt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?js:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(fn.min,Os.min),fn.expandByPoint(Bt),Bt.addVectors(fn.max,Os.max),fn.expandByPoint(Bt)):(fn.expandByPoint(Os.min),fn.expandByPoint(Os.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(e,c),Bt.add(rs)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let c=new N,h=new N,u=new N,d=new Qe,f=new Qe,m=new Qe,b=new N,g=new N;function p(R,y,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(b),a[y].add(b),a[S].add(b),l[R].add(g),l[y].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,y=_.length;R<y;++R){let S=_[R],P=S.start,D=S.count;for(let U=P,V=P+D;U<V;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new N,v=new N,x=new N,w=new N;function A(R){x.fromBufferAttribute(s,R),w.copy(x);let y=a[R];M.copy(y),M.sub(x.multiplyScalar(x.dot(y))).normalize(),v.crossVectors(w,y);let P=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,y=_.length;R<y;++R){let S=_[R],P=S.start,D=S.count;for(let U=P,V=P+D;U<V;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let b=0,g=l.length;b<g;b++){a.isInterleavedBufferAttribute?f=l[b]*a.data.stride+a.offset:f=l[b]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ul=new yt,Ti=new Zr,Ir=new kn,Nl=new N,Dr=new N,Lr=new N,Fr=new N,ic=new N,Ur=new N,kl=new N,Nr=new N,Le=class extends an{constructor(e=new dt,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ic.fromBufferAttribute(u,e),o?Ur.addScaledVector(ic,h):Ur.addScaledVector(ic.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Ir.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ir,Nl)===null||Ti.origin.distanceToSquared(Nl)>(e.far-e.near)**2))&&(Ul.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){let w=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=kr(this,p,e,n,c,h,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=kr(this,o,e,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){let w=v,A=v+1,R=v+2;s=kr(this,p,e,n,c,h,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=g,M=g+1,v=g+2;s=kr(this,o,e,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function yd(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Zn,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:i}}function kr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Dr),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Fr);let h=yd(i,e,t,n,Dr,Lr,Fr,kl);if(h){let u=new N;ui.getBarycoord(kl,Dr,Lr,Fr,u),s&&(h.uv=ui.getInterpolatedAttribute(s,a,l,c,u,new Qe)),r&&(h.uv1=ui.getInterpolatedAttribute(r,a,l,c,u,new Qe)),o&&(h.normal=ui.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};ui.getNormal(Dr,Lr,Fr,d.normal),h.face=d,h.barycoord=u}return h}var fs=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(b,g,p,_,M,v,x,w,A,R,y){let S=v/A,P=x/R,D=v/2,U=x/2,V=w/2,z=A+1,H=R+1,G=0,F=0,Y=new N;for(let J=0;J<H;J++){let se=J*P-U;for(let _e=0;_e<z;_e++){let Ne=_e*S-D;Y[b]=Ne*_,Y[g]=se*M,Y[p]=V,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[g]=0,Y[p]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(_e/A),u.push(1-J/R),G+=1}}for(let J=0;J<R;J++)for(let se=0;se<A;se++){let _e=d+se+z*J,Ne=d+se+z*(J+1),Ee=d+(se+1)+z*(J+1),je=d+(se+1)+z*J;l.push(_e,Ne,je),l.push(Ne,Ee,je),F+=6}a.addGroup(f,F,y),f+=F,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Md(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ih={clone:zi,merge:Yt},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ks=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new N,Ol=new Qe,zl=new Qe,Ht=class extends Ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,zl),t.subVectors(zl,Ol)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,$r=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(as,os,e,t);s.layers=this.layers,this.add(s);let r=new Ht(as,os,e,t);r.layers=this.layers,this.add(r);let o=new Ht(as,os,e,t);o.layers=this.layers,this.add(o);let a=new Ht(as,os,e,t);a.layers=this.layers,this.add(a);let l=new Ht(as,os,e,t);l.layers=this.layers,this.add(l);let c=new Ht(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ys=class extends Kt{constructor(e=[],t=ki,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fs(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Qn});r.uniforms.tEquirect.value=t;let o=new Le(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=pn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ri=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Js=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xr,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new N,ms=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fi=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Lt,h=Lt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var sc=new N,Ed=new N,Ad=new We,Fn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sc.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new kn,Rd=new Qe(.5,.5),Or=new N,Qs=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],_=r[12],M=r[13],v=r[14],x=r[15];if(s[0].setComponents(c-o,f-h,p-m,x-_).normalize(),s[1].setComponents(c+o,f+h,p+m,x+_).normalize(),s[2].setComponents(c+a,f+u,p+b,x+M).normalize(),s[3].setComponents(c-a,f-u,p-b,x-M).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,x-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,x-v).normalize(),t===Dn)s[5].setComponents(c+l,f+d,p+g,x+v).normalize();else if(t===Vs)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=Rd.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ui=class extends Kt{constructor(e,t,n=zn,s,r,o,a=Lt,l=Lt,c,h=hs,u=1){if(h!==hs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},er=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Qe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new yt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ic(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var zr=new N,rc=new Ic,ac=new Ic,oc=new Ic,tr=class extends ea{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),c=zr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),rc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,b,g),ac.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,b,g),oc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ac.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),oc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(rc.calc(l),ac.calc(l),oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ft=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-_,0),b.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,v=_+c*(p+1),x=_+1+c*(p+1),w=_+1+c*p;f.push(M,v,w),f.push(v,x,w)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ta=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ia=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=e,a=2*t-n;break;case hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:o=e,l=2*n-t;break;case hc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*b+.5*m,v=f*g-f*b;for(let x=0;x!==a;++x)r[x]=p*o[h+x]+_*o[c+x]+M*o[l+x]+v*o[u+x];return r}},sa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ra=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Vr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=qr;var mi=class extends bn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=zs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var oa=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="number";var ca=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},nr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends bn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=zs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="vector";var ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dh=new ha,ua=class{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends Ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ir=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var da=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dc="\\[\\]\\.:\\/",Pd=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",Id="[^"+Dc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Ld=/(WCOD+)?/.source.replace("WCOD",Id),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Nd=new RegExp("^"+Dd+Ld+Fd+Ud+"$"),kd=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(e){let t=Nd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=dc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fb=new Float32Array(1);function Fc(i,e,t,n){let s=Od(n);switch(t){case wc:return i*e;case Ec:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case ar:return i*e*2/s.components*s.byteLength;case Aa:return i*e*2/s.components*s.byteLength;case Tc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Ra:return i*e*4/s.components*s.byteLength;case or:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case La:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Za:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case En:case _c:return{byteLength:1,components:1};case bs:case yc:case vs:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case zn:case Sa:case An:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ef=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,uf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,df=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ff=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,am=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Vd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:qd,alphatest_pars_fragment:Xd,aomap_fragment:jd,aomap_pars_fragment:Kd,batching_pars_vertex:Yd,batching_vertex:Jd,begin_vertex:Zd,beginnormal_vertex:$d,bsdfs:Qd,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:cf,color_pars_vertex:lf,color_vertex:hf,common:uf,cube_uv_reflection_fragment:df,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:bf,colorspace_fragment:vf,colorspace_pars_fragment:xf,envmap_fragment:_f,envmap_common_pars_fragment:yf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Ff,envmap_vertex:wf,fog_vertex:Tf,fog_pars_vertex:Ef,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Pf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Df,lights_pars_begin:Lf,lights_toon_fragment:Uf,lights_toon_pars_fragment:Nf,lights_phong_fragment:kf,lights_phong_pars_fragment:Of,lights_physical_fragment:zf,lights_physical_pars_fragment:Bf,lights_fragment_begin:Vf,lights_fragment_maps:Gf,lights_fragment_end:Hf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:jf,map_fragment:Kf,map_pars_fragment:Yf,map_particle_fragment:Jf,map_particle_pars_fragment:Zf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Qf,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:cp,normal_vertex:lp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:bp,project_vertex:vp,dithering_fragment:xp,dithering_pars_fragment:_p,roughnessmap_fragment:yp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:wp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ep,skinbase_vertex:Ap,skinning_pars_vertex:Rp,skinning_vertex:Cp,skinnormal_vertex:Pp,specularmap_fragment:Ip,specularmap_pars_fragment:Dp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Fp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:kp,uv_pars_vertex:Op,uv_vertex:zp,worldpos_vertex:Bp,background_vert:Vp,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:Wp,cube_vert:qp,cube_frag:Xp,depth_vert:jp,depth_frag:Kp,distanceRGBA_vert:Yp,distanceRGBA_frag:Jp,equirect_vert:Zp,equirect_frag:$p,linedashed_vert:Qp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:cm,meshphong_vert:lm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:bm,shadow_frag:vm,sprite_vert:xm,sprite_frag:_m},oe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Bn={basic:{uniforms:Yt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([oe.points,oe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([oe.common,oe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([oe.sprite,oe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([oe.common,oe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([oe.lights,oe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Bn.physical={uniforms:Yt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var io={r:0,b:0,g:0},Bi=new Tn,ym=new yt;function Mm(i,e,t,n,s,r,o){let a=new st(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function b(M){let v=!1,x=m(M);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===sr)?(h===void 0&&(h=new Le(new fs(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:zi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(v.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(Bi)),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==ot,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Le(new Ft(2,2),new gn({name:"BackgroundMaterial",uniforms:zi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(io,Pc(i)),n.buffers.color.setClear(io.r,io.g,io.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:b,addToRenderList:g,dispose:_}}function Sm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,P,D,U,V){let z=!1,H=u(U,D,P);r!==H&&(r=H,c(r.object)),z=f(S,U,D,V),z&&m(S,U,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(S,P,D,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,D){let U=D.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let z=V[P.id];z===void 0&&(z={},V[P.id]=z);let H=z[U];return H===void 0&&(H=d(l()),z[U]=H),H}function d(S){let P=[],D=[],U=[];for(let V=0;V<t;V++)P[V]=0,D[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,P,D,U){let V=r.attributes,z=P.attributes,H=0,G=D.getAttributes();for(let F in G)if(G[F].location>=0){let J=V[F],se=z[F];if(se===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),J===void 0||J.attribute!==se||se&&J.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function m(S,P,D,U){let V={},z=P.attributes,H=0,G=D.getAttributes();for(let F in G)if(G[F].location>=0){let J=z[F];J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let se={};se.attribute=J,J&&J.data&&(se.data=J.data),V[F]=se,H++}r.attributes=V,r.attributesNum=H,r.index=U}function b(){let S=r.newAttributes;for(let P=0,D=S.length;P<D;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){let D=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;D[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),V[S]!==P&&(i.vertexAttribDivisor(S,P),V[S]=P)}function _(){let S=r.newAttributes,P=r.enabledAttributes;for(let D=0,U=P.length;D<U;D++)P[D]!==S[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function M(S,P,D,U,V,z,H){H===!0?i.vertexAttribIPointer(S,P,D,V,z):i.vertexAttribPointer(S,P,D,U,V,z)}function v(S,P,D,U){b();let V=U.attributes,z=D.getAttributes(),H=P.defaultAttributeValues;for(let G in z){let F=z[G];if(F.location>=0){let Y=V[G];if(Y===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let J=Y.normalized,se=Y.itemSize,_e=e.get(Y);if(_e===void 0)continue;let Ne=_e.buffer,Ee=_e.type,je=_e.bytesPerElement,j=Ee===i.INT||Ee===i.UNSIGNED_INT||Y.gpuType===Sa;if(Y.isInterleavedBufferAttribute){let Z=Y.data,ce=Z.stride,fe=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let ye=0;ye<F.locationSize;ye++)p(F.location+ye,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ye=0;ye<F.locationSize;ye++)g(F.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ye=0;ye<F.locationSize;ye++)M(F.location+ye,se/F.locationSize,Ee,J,ce*je,(fe+se/F.locationSize*ye)*je,j)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)p(F.location+Z,Y.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<F.locationSize;Z++)g(F.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Z=0;Z<F.locationSize;Z++)M(F.location+Z,se/F.locationSize,Ee,J,se*je,se/F.locationSize*Z*je,j)}}else if(H!==void 0){let J=H[G];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(F.location,J);break;case 3:i.vertexAttrib3fv(F.location,J);break;case 4:i.vertexAttrib4fv(F.location,J);break;default:i.vertexAttrib1fv(F.location,J)}}}}_()}function x(){R();for(let S in n){let P=n[S];for(let D in P){let U=P[D];for(let V in U)h(U[V].object),delete U[V];delete P[D]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let D in P){let U=P[D];for(let V in U)h(U[V].object),delete U[V];delete P[D]}delete n[S.id]}function A(S){for(let P in n){let D=n[P];if(D[S.id]===void 0)continue;let U=D[S.id];for(let V in U)h(U[V].object),delete U[V];delete D[S.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function wm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:x,maxSamples:w}}function Em(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,v=p.clippingState||null;l.value=v,v=h(m,d,M,f);for(let x=0;x!==M;++x)v[x]=t[x];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let p=f+b*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==b;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Am(i){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=ki:a===ya&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_a||a===ya)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qr(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ms=4,Lh=[.125,.215,.35,.446,.526,.582],Hi=20,Uc=new gs,Fh=new st,Nc=null,kc=0,Oc=0,zc=!1,Gi=(1+Math.sqrt(5))/2,ys=1/Gi,Uh=[new N(-Gi,ys,0),new N(Gi,ys,0),new N(-ys,0,Gi),new N(ys,0,Gi),new N(0,Gi,-ys),new N(0,Gi,ys),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Rm=new N,ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Rm}=r;Nc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,kc,Oc),this._renderer.xr.enabled=zc,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:vs,format:on,colorSpace:Ii,depthBuffer:!1},s=Nh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Pm(r,e,t)}return s}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,s,r){let l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Fh),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let b=new Li({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Le(new fs,b),p=!1,_=e.background;_?_.isColor&&(b.color.copy(_),e.background=null,p=!0):(b.color.copy(Fh),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let x=this._cubeSize;so(s,v*x,M>2?x:0,x,x),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ki||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;so(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uh[(s-r-1)%Uh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Le(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let p=[],_=0;for(let A=0;A<Hi;++A){let R=A/b,y=Math.exp(-R*R/2);p.push(y),A===0?_+=y:A<g&&(_+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],x=3*v*(s>M-Ms?s-M+Ms:0),w=4*(this._cubeSize-v);so(t,x,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Uc)}};function Cm(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+Lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ms?l=Lh[o-i+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,_=new Float32Array(b*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,R=w>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(y,b*m*w),M.set(d,g*m*w);let S=[w,w,w,w,w,w];v.set(S,p*m*w)}let x=new dt;x.setAttribute("position",new At(_,b)),x.setAttribute("uv",new At(M,g)),x.setAttribute("faceIndex",new At(v,p)),e.push(x),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nh(i,e,t){let n=new mn(i,e,t);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pm(i,e,t){let n=new Float32Array(Hi),s=new N(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function kh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Oh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Im(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_a||l===ya,h=l===ki||l===Oi;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ao(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ao(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Dm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let _=f.array;b=f.version;for(let M=0,v=_.length;M<v;M+=3){let x=_[M+0],w=_[M+1],A=_[M+2];d.push(x,w,w,A,A,x)}}else if(m!==void 0){let _=m.array;b=m.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let x=M+0,w=M+1,A=M+2;d.push(x,w,w,A,A,x)}}else return;let g=new(Cc(d)?js:Xs)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*b[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Um(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nm(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let v=a.attributes.position.count*M,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*x*4*u),A=new Hs(w,v,x,u);A.type=An,A.needsUpdate=!0;let R=M*4;for(let S=0;S<u;S++){let P=g[S],D=p[S],U=_[S],V=v*x*4*S;for(let z=0;z<P.count;z++){let H=z*R;f===!0&&(s.fromBufferAttribute(P,z),w[V+H+0]=s.x,w[V+H+1]=s.y,w[V+H+2]=s.z,w[V+H+3]=0),m===!0&&(s.fromBufferAttribute(D,z),w[V+H+4]=s.x,w[V+H+5]=s.y,w[V+H+6]=s.z,w[V+H+7]=0),b===!0&&(s.fromBufferAttribute(U,z),w[V+H+8]=s.x,w[V+H+9]=s.y,w[V+H+10]=s.z,w[V+H+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Qe(v,x)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function km(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var iu=new Kt,zh=new Ui(1,1),su=new Hs,ru=new Jr,au=new Ys,Bh=[],Vh=[],Gh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Nt(t,n)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Nt(t,n)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Nt(t,n)}}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zh.compareFunction=Ac,r=zh):r=iu,t.setTexture2D(e||r,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||au,s)}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function ig(i){switch(i){case 5126:return Om;case 35664:return zm;case 35665:return Bm;case 35666:return Vm;case 35674:return Gm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return qm;case 35667:case 35671:return Xm;case 35668:case 35672:return jm;case 35669:case 35673:return Km;case 5125:return Ym;case 36294:return Jm;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function ag(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function og(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function cg(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hg(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ug(i,e){i.uniform1iv(this.addr,e)}function dg(i,e){i.uniform2iv(this.addr,e)}function fg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function xg(i,e,t){let n=this.cache,s=e.length,r=co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||iu,r[o])}function _g(i,e,t){let n=this.cache,s=e.length,r=co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ru,r[o])}function yg(i,e,t){let n=this.cache,s=e.length,r=co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||au,r[o])}function Mg(i,e,t){let n=this.cache,s=e.length,r=co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||su,r[o])}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return cg;case 35675:return lg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return bg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}var Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function qh(i,e){i.seq.push(e),i.map[e.id]=e}function wg(i,e,t){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),o=Bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qh(t,c===void 0?new Vc(a,i,e):new Gc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Hc(a),qh(t,u)),t=u}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tg=37297,Eg=0;function Ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jh=new We;function Rg(i){nt._getMatrix(jh,nt.workingColorSpace,i);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(e),a)}else return r}function Cg(i,e){let t=Rg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pg(i,e){let t;switch(e){case lh:t="Linear";break;case hh:t="Reinhard";break;case uh:t="Cineon";break;case dh:t="ACESFilmic";break;case ph:t="AgX";break;case mh:t="Neutral";break;case fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ro=new N;function Ig(){nt.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ur(i){return i!==""}function Yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(Ug,kg)}var Ng=new Map;function kg(i,e){let t=Ke[e];if(t===void 0){let n=Ng.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wc(t)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(i){return i.replace(Og,zg)}function zg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function Vg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Oi:e="ENVMAP_TYPE_CUBE";break;case sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Oi&&(e="ENVMAP_MODE_REFRACTION"),e}function Hg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:e="ENVMAP_BLENDING_MULTIPLY";break;case oh:e="ENVMAP_BLENDING_MIX";break;case ch:e="ENVMAP_BLENDING_ADD";break}return e}function Wg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bg(t),c=Vg(t),h=Gg(t),u=Hg(t),d=Wg(t),f=Dg(t),m=Lg(r),b=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ur).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(g=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ei?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),o=Wc(o),o=Yh(o,t),o=Jh(o,t),a=Wc(a),a=Yh(a,t),a=Jh(a,t),o=Zh(o),a=Zh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+g+o,v=_+p+a,x=Xh(s,s.VERTEX_SHADER,M),w=Xh(s,s.FRAGMENT_SHADER,v);s.attachShader(b,x),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(b)||"",U=s.getShaderInfoLog(x)||"",V=s.getShaderInfoLog(w)||"",z=D.trim(),H=U.trim(),G=V.trim(),F=!0,Y=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,x,w);else{let J=Kh(s,x,"vertex"),se=Kh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+J+`
`+se)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||G==="")&&(Y=!1);Y&&(P.diagnostics={runnable:F,programLog:z,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(x),s.deleteShader(w),R=new Ss(s,b),y=Fg(s,b)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,Tg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=w,this}var Xg=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}};function jg(i,e,t,n,s,r,o){let a=new Ws,l=new qc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,D,U){let V=D.fog,z=U.geometry,H=y.isMeshStandardMaterial?D.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),F=G&&G.mapping===sr?G.image.height:null,Y=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=J!==void 0?J.length:0,_e=0;z.morphAttributes.position!==void 0&&(_e=1),z.morphAttributes.normal!==void 0&&(_e=2),z.morphAttributes.color!==void 0&&(_e=3);let Ne,Ee,je,j;if(Y){let rt=Bn[Y];Ne=rt.vertexShader,Ee=rt.fragmentShader}else Ne=y.vertexShader,Ee=y.fragmentShader,l.update(y),je=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let Z=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),fe=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,Ve=!!y.map,ht=!!y.matcap,C=!!G,Ce=!!y.aoMap,ge=!!y.lightMap,ue=!!y.bumpMap,me=!!y.normalMap,tt=!!y.displacementMap,ve=!!y.emissiveMap,Ge=!!y.metalnessMap,Ct=!!y.roughnessMap,Rt=y.anisotropy>0,I=y.clearcoat>0,T=y.dispersion>0,B=y.iridescence>0,K=y.sheen>0,Q=y.transmission>0,X=Rt&&!!y.anisotropyMap,De=I&&!!y.clearcoatMap,re=I&&!!y.clearcoatNormalMap,Re=I&&!!y.clearcoatRoughnessMap,Pe=B&&!!y.iridescenceMap,ne=B&&!!y.iridescenceThicknessMap,de=K&&!!y.sheenColorMap,Oe=K&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,le=!!y.specularColorMap,qe=!!y.specularIntensityMap,L=Q&&!!y.transmissionMap,ie=Q&&!!y.thicknessMap,ae=!!y.gradientMap,Me=!!y.alphaMap,ee=y.alphaTest>0,$=!!y.alphaHash,Ae=!!y.extensions,He=ei;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(He=i.toneMapping);let gt={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:Ee,defines:y.defines,customVertexShaderID:je,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:fe,instancingColor:fe&&U.instanceColor!==null,instancingMorph:fe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ii,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:ht,envMap:C,envMapMode:C&&G.mapping,envMapCubeUVHeight:F,aoMap:Ce,lightMap:ge,bumpMap:ue,normalMap:me,displacementMap:d&&tt,emissiveMap:ve,normalMapObjectSpace:me&&y.normalMapType===_h,normalMapTangentSpace:me&&y.normalMapType===xh,metalnessMap:Ge,roughnessMap:Ct,anisotropy:Rt,anisotropyMap:X,clearcoat:I,clearcoatMap:De,clearcoatNormalMap:re,clearcoatRoughnessMap:Re,dispersion:T,iridescence:B,iridescenceMap:Pe,iridescenceThicknessMap:ne,sheen:K,sheenColorMap:de,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:le,specularIntensityMap:qe,transmission:Q,transmissionMap:L,thicknessMap:ie,gradientMap:ae,opaque:y.transparent===!1&&y.blending===Ci&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:ee,alphaHash:$,combine:y.combine,mapUv:Ve&&b(y.map.channel),aoMapUv:Ce&&b(y.aoMap.channel),lightMapUv:ge&&b(y.lightMap.channel),bumpMapUv:ue&&b(y.bumpMap.channel),normalMapUv:me&&b(y.normalMap.channel),displacementMapUv:tt&&b(y.displacementMap.channel),emissiveMapUv:ve&&b(y.emissiveMap.channel),metalnessMapUv:Ge&&b(y.metalnessMap.channel),roughnessMapUv:Ct&&b(y.roughnessMap.channel),anisotropyMapUv:X&&b(y.anisotropyMap.channel),clearcoatMapUv:De&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&b(y.sheenRoughnessMap.channel),specularMapUv:Ie&&b(y.specularMap.channel),specularColorMapUv:le&&b(y.specularColorMap.channel),specularIntensityMapUv:qe&&b(y.specularIntensityMap.channel),transmissionMapUv:L&&b(y.transmissionMap.channel),thicknessMapUv:ie&&b(y.thicknessMap.channel),alphaMapUv:Me&&b(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(me||Rt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ve||Me),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===Qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ae&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&y.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(_(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let S=m[y.type],P;if(S){let D=Bn[S];P=Ih.clone(D.uniforms)}else P=y.uniforms;return P}function x(y,S){let P;for(let D=0,U=h.length;D<U;D++){let V=h[D];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new qg(i,S,y,r),h.push(P)),P}function w(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:x,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function Kg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,b,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function a(u,d,f,m,b,g){let p=o(u,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,b,g){let p=o(u,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Yg),n.length>1&&n.sort(d||Qh),s.length>1&&s.sort(d||Qh)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new eu,i.set(n,[o])):s>=r.length?(o=new eu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new st};break;case"SpotLight":t={position:new N,direction:new N,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function $g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qg=0;function e0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t0(i){let e=new Zg,t=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new yt,o=new yt;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,_=0,M=0,v=0,x=0,w=0,A=0;c.sort(e0);for(let y=0,S=c.length;y<S;y++){let P=c[y],D=P.color,U=P.intensity,V=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],U);A++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=H,f++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[b]=H;let G=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,G.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[b]=G.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=z,v++}b++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=H,g++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let G=P.shadow,F=t.get(P);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=H,m++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(U),H.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==x||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=b,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=x,R.numLightProbes=A,n.version=Qg++)}function l(c,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),b++}}}return{setup:a,setupView:l,state:n}}function tu(i){let e=new t0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function n0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tu(i),e.set(s,[a])):r>=o.length?(a=new tu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function r0(i,e,t){let n=new Qs,s=new Qe,r=new Qe,o=new Mt,a=new ta({depthPacking:vh}),l=new na,c={},h=t.maxTextureSize,u={[Zn]:Qt,[Qt]:Zn,[vn]:vn},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:i0,fragmentShader:s0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Le(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(w,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Qn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==On&&this.type===On,V=p===On&&this.type!==On;for(let z=0,H=w.length;z<H;z++){let G=w[z],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||U===!0||V===!0){let se=this.type!==On?{minFilter:Lt,magFilter:Lt}:{};F.map!==null&&F.map.dispose(),F.map=new mn(s.x,s.y,se),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let J=F.getViewportCount();for(let se=0;se<J;se++){let _e=F.getViewport(se);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),D.viewport(o),F.updateMatrices(G,se),n=F.getFrustum(),v(A,R,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===On&&_(F,R),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,P)};function _(w,A){let R=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,f,b,null)}function M(w,A,R,y){let S=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=S.uuid,U=A.uuid,V=c[D];V===void 0&&(V={},c[D]=V);let z=V[U];z===void 0&&(z=S.clone(),V[U]=z,A.addEventListener("dispose",x)),S=z}if(S.visible=A.visible,S.wireframe=A.wireframe,y===On?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=R}return S}function v(w,A,R,y,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let U=e.update(w),V=w.material;if(Array.isArray(V)){let z=U.groups;for(let H=0,G=z.length;H<G;H++){let F=z[H],Y=V[F.materialIndex];if(Y&&Y.visible){let J=M(w,Y,y,S);w.onBeforeShadow(i,w,A,R,U,J,F),i.renderBufferDirect(R,null,U,J,w,F),w.onAfterShadow(i,w,A,R,U,J,F)}}}else if(V.visible){let z=M(w,V,y,S);w.onBeforeShadow(i,w,A,R,U,z,null),i.renderBufferDirect(R,null,U,z,w,null),w.onAfterShadow(i,w,A,R,U,z,null)}}let D=w.children;for(let U=0,V=D.length;U<V;U++)v(D[U],A,R,y,S)}function x(w){w.target.removeEventListener("dispose",x);for(let R in c){let y=c[R],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var a0={[fa]:pa,[ma]:va,[ga]:xa,[Pi]:ba,[pa]:fa,[va]:ma,[xa]:ga,[ba]:Pi};function o0(i,e){function t(){let L=!1,ie=new Mt,ae=null,Me=new Mt(0,0,0,0);return{setMask:function(ee){ae!==ee&&!L&&(i.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){L=ee},setClear:function(ee,$,Ae,He,gt){gt===!0&&(ee*=He,$*=He,Ae*=He),ie.set(ee,$,Ae,He),Me.equals(ie)===!1&&(i.clearColor(ee,$,Ae,He),Me.copy(ie))},reset:function(){L=!1,ae=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,ie=!1,ae=null,Me=null,ee=null;return{setReversed:function($){if(ie!==$){let Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let He=ee;ee=null,this.setClear(He)}},getReversed:function(){return ie},setTest:function($){$?Z(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function($){ae!==$&&!L&&(i.depthMask($),ae=$)},setFunc:function($){if(ie&&($=a0[$]),Me!==$){switch($){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=$}},setLocked:function($){L=$},setClear:function($){ee!==$&&(ie&&($=1-$),i.clearDepth($),ee=$)},reset:function(){L=!1,ae=null,Me=null,ee=null,ie=!1}}}function s(){let L=!1,ie=null,ae=null,Me=null,ee=null,$=null,Ae=null,He=null,gt=null;return{setTest:function(rt){L||(rt?Z(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(rt){ie!==rt&&!L&&(i.stencilMask(rt),ie=rt)},setFunc:function(rt,Wn,Ln){(ae!==rt||Me!==Wn||ee!==Ln)&&(i.stencilFunc(rt,Wn,Ln),ae=rt,Me=Wn,ee=Ln)},setOp:function(rt,Wn,Ln){($!==rt||Ae!==Wn||He!==Ln)&&(i.stencilOp(rt,Wn,Ln),$=rt,Ae=Wn,He=Ln)},setLocked:function(rt){L=rt},setClear:function(rt){gt!==rt&&(i.clearStencil(rt),gt=rt)},reset:function(){L=!1,ie=null,ae=null,Me=null,ee=null,$=null,Ae=null,He=null,gt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,_=null,M=null,v=null,x=null,w=null,A=new st(0,0,0),R=0,y=!1,S=null,P=null,D=null,U=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=G>=2);let Y=null,J={},se=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Ne=new Mt().fromArray(se),Ee=new Mt().fromArray(_e);function je(L,ie,ae,Me){let ee=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ae;Ae++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(ie+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return $}let j={};j[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Pi),ue(!1),me(fc),Z(i.CULL_FACE),Ce(Qn);function Z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ce(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function fe(L,ie){return u[L]!==ie?(i.bindFramebuffer(L,ie),u[L]=ie,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function ye(L,ie){let ae=f,Me=!1;if(L){ae=d.get(ie),ae===void 0&&(ae=[],d.set(ie,ae));let ee=L.textures;if(ae.length!==ee.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Ae=ee.length;$<Ae;$++)ae[$]=i.COLOR_ATTACHMENT0+$;ae.length=ee.length,Me=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ae)}function Ve(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let ht={[fi]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[ql]:i.FUNC_REVERSE_SUBTRACT};ht[Xl]=i.MIN,ht[jl]=i.MAX;let C={[Kl]:i.ZERO,[Yl]:i.ONE,[Jl]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[$l]:i.DST_ALPHA,[Zl]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[ah]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(L,ie,ae,Me,ee,$,Ae,He,gt,rt){if(L===Qn){b===!0&&(ce(i.BLEND),b=!1);return}if(b===!1&&(Z(i.BLEND),b=!0),L!==Hl){if(L!==g||rt!==y){if((p!==fi||v!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,v=fi),rt)switch(L){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,M=null,x=null,w=null,A.set(0,0,0),R=0,g=L,y=rt}return}ee=ee||ie,$=$||ae,Ae=Ae||Me,(ie!==p||ee!==v)&&(i.blendEquationSeparate(ht[ie],ht[ee]),p=ie,v=ee),(ae!==_||Me!==M||$!==x||Ae!==w)&&(i.blendFuncSeparate(C[ae],C[Me],C[$],C[Ae]),_=ae,M=Me,x=$,w=Ae),(He.equals(A)===!1||gt!==R)&&(i.blendColor(He.r,He.g,He.b,gt),A.copy(He),R=gt),g=L,y=!1}function ge(L,ie){L.side===vn?ce(i.CULL_FACE):Z(i.CULL_FACE);let ae=L.side===Qt;ie&&(ae=!ae),ue(ae),L.blending===Ci&&L.transparent===!1?Ce(Qn):Ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;a.setTest(Me),Me&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function me(L){L!==Bl?(Z(i.CULL_FACE),L!==P&&(L===fc?i.cullFace(i.BACK):L===Vl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),P=L}function tt(L){L!==D&&(H&&i.lineWidth(L),D=L)}function ve(L,ie,ae){L?(Z(i.POLYGON_OFFSET_FILL),(U!==ie||V!==ae)&&(i.polygonOffset(ie,ae),U=ie,V=ae)):ce(i.POLYGON_OFFSET_FILL)}function Ge(L){L?Z(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Ct(L){L===void 0&&(L=i.TEXTURE0+z-1),Y!==L&&(i.activeTexture(L),Y=L)}function Rt(L,ie,ae){ae===void 0&&(Y===null?ae=i.TEXTURE0+z-1:ae=Y);let Me=J[ae];Me===void 0&&(Me={type:void 0,texture:void 0},J[ae]=Me),(Me.type!==L||Me.texture!==ie)&&(Y!==ae&&(i.activeTexture(ae),Y=ae),i.bindTexture(L,ie||j[L]),Me.type=L,Me.texture=ie)}function I(){let L=J[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(L){Ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ne.copy(L))}function Oe(L){Ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function Ie(L,ie){let ae=c.get(ie);ae===void 0&&(ae=new WeakMap,c.set(ie,ae));let Me=ae.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(ie,L.name),ae.set(L,Me))}function le(L,ie){let Me=c.get(ie).get(L);l.get(ie)!==Me&&(i.uniformBlockBinding(ie,Me,L.__bindingPointIndex),l.set(ie,Me))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,J={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,_=null,M=null,v=null,x=null,w=null,A=new st(0,0,0),R=0,y=!1,S=null,P=null,D=null,U=null,V=null,Ne.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ce,bindFramebuffer:fe,drawBuffers:ye,useProgram:Ve,setBlending:Ce,setMaterial:ge,setFlipSided:ue,setCullFace:me,setLineWidth:tt,setPolygonOffset:ve,setScissorTest:Ge,activeTexture:Ct,bindTexture:Rt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:B,texImage2D:Pe,texImage3D:ne,updateUBOMapping:Ie,uniformBlockBinding:le,texStorage2D:re,texStorage3D:Re,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:De,scissor:de,viewport:Oe,reset:qe}}function c0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):Gs("canvas")}function b(I,T,B){let K=1,Q=Rt(I);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(K*Q.width),De=Math.floor(K*Q.height);u===void 0&&(u=m(X,De));let re=T?m(X,De):u;return re.width=X,re.height=De,re.getContext("2d").drawImage(I,0,0,X,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+De+")."),re}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,B,K,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=T;if(T===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),T===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let De=Q?Bs:nt.getTransfer(K);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=De===ot?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(I,T){let B;return I?T===null||T===zn||T===xs?B=i.DEPTH24_STENCIL8:T===An?B=i.DEPTH32F_STENCIL8:T===bs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zn||T===xs?B=i.DEPTH_COMPONENT24:T===An?B=i.DEPTH_COMPONENT32F:T===bs&&(B=i.DEPTH_COMPONENT16),B}function x(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Lt&&I.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),S(T)}function R(I){let T=n.get(I);if(T.__webglInit===void 0)return;let B=I.source,K=d.get(B);if(K){let Q=K[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(I),Object.keys(K).length===0&&d.delete(B)}n.remove(I)}function y(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let B=I.source,K=d.get(B);delete K[T.__cacheKey],o.memory.textures--}function S(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let Q=0;Q<T.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let B=I.textures;for(let K=0,Q=B.length;K<Q;K++){let X=n.get(B[K]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(B[K])}n.remove(I)}let P=0;function D(){P=0}function U(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function V(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function z(I,T){let B=n.get(I);if(I.isVideoTexture&&Ge(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,I,T);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+T)}function H(I,T){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){j(B,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+T)}function G(I,T){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){j(B,I,T);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+T)}function F(I,T){let B=n.get(I);if(I.version>0&&B.__version!==I.version){Z(B,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+T)}let Y={[ls]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},J={[Lt]:i.NEAREST,[gh]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},se={[yh]:i.NEVER,[Ah]:i.ALWAYS,[Mh]:i.LESS,[Ac]:i.LEQUAL,[Sh]:i.EQUAL,[Eh]:i.GEQUAL,[wh]:i.GREATER,[Th]:i.NOTEQUAL};function _e(I,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===pn||T.magFilter===Ma||T.magFilter===rr||T.magFilter===bi||T.minFilter===pn||T.minFilter===Ma||T.minFilter===rr||T.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Lt||T.minFilter!==rr&&T.minFilter!==bi||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(I,T){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let K=T.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let X=V(T);if(X!==I.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[X].usedTimes++;let De=Q[I.__cacheKey];De!==void 0&&(Q[I.__cacheKey].usedTimes--,De.usedTimes===0&&y(T)),I.__cacheKey=X,I.__webglTexture=Q[X].texture}return B}function Ee(I,T,B){return Math.floor(Math.floor(I/B)/T)}function je(I,T,B,K){let X=I.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,B,K,T.data);else{X.sort((ne,de)=>ne.start-de.start);let De=0;for(let ne=1;ne<X.length;ne++){let de=X[De],Oe=X[ne],Ie=de.start+de.count,le=Ee(Oe.start,T.width,4),qe=Ee(de.start,T.width,4);Oe.start<=Ie+1&&le===qe&&Ee(Oe.start+Oe.count-1,T.width,4)===le?de.count=Math.max(de.count,Oe.start+Oe.count-de.start):(++De,X[De]=Oe)}X.length=De+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ne=0,de=X.length;ne<de;ne++){let Oe=X[ne],Ie=Math.floor(Oe.start/4),le=Math.ceil(Oe.count/4),qe=Ie%T.width,L=Math.floor(Ie/T.width),ie=le,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,qe,L,ie,ae,B,K,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function j(I,T,B){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let Q=Ne(I,T),X=T.source;t.bindTexture(K,I.__webglTexture,i.TEXTURE0+B);let De=n.get(X);if(X.version!==De.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let re=nt.getPrimaries(nt.workingColorSpace),Re=T.colorSpace===ti?null:nt.getPrimaries(T.colorSpace),Pe=T.colorSpace===ti||re===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ne=b(T.image,!1,s.maxTextureSize);ne=Ct(T,ne);let de=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Ie=M(T.internalFormat,de,Oe,T.colorSpace,T.isVideoTexture);_e(K,T);let le,qe=T.mipmaps,L=T.isVideoTexture!==!0,ie=De.__version===void 0||Q===!0,ae=X.dataReady,Me=x(T,ne);if(T.isDepthTexture)Ie=v(T.format===_s,T.type),ie&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ie,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ne.width,ne.height,0,de,Oe,null));else if(T.isDataTexture)if(qe.length>0){L&&ie&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,qe[0].width,qe[0].height);for(let ee=0,$=qe.length;ee<$;ee++)le=qe[ee],L?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,le.width,le.height,de,Oe,le.data):t.texImage2D(i.TEXTURE_2D,ee,Ie,le.width,le.height,0,de,Oe,le.data);T.generateMipmaps=!1}else L?(ie&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,ne.width,ne.height),ae&&je(T,ne,de,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,ne.width,ne.height,0,de,Oe,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){L&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ie,qe[0].width,qe[0].height,ne.depth);for(let ee=0,$=qe.length;ee<$;ee++)if(le=qe[ee],T.format!==on)if(de!==null)if(L){if(ae)if(T.layerUpdates.size>0){let Ae=Fc(le.width,le.height,T.format,T.type);for(let He of T.layerUpdates){let gt=le.data.subarray(He*Ae/le.data.BYTES_PER_ELEMENT,(He+1)*Ae/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,He,le.width,le.height,1,de,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,de,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ie,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,de,Oe,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ie,le.width,le.height,ne.depth,0,de,Oe,le.data)}else{L&&ie&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,qe[0].width,qe[0].height);for(let ee=0,$=qe.length;ee<$;ee++)le=qe[ee],T.format!==on?de!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,le.width,le.height,de,le.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ie,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,le.width,le.height,de,Oe,le.data):t.texImage2D(i.TEXTURE_2D,ee,Ie,le.width,le.height,0,de,Oe,le.data)}else if(T.isDataArrayTexture)if(L){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ie,ne.width,ne.height,ne.depth),ae)if(T.layerUpdates.size>0){let ee=Fc(ne.width,ne.height,T.format,T.type);for(let $ of T.layerUpdates){let Ae=ne.data.subarray($*ee/ne.data.BYTES_PER_ELEMENT,($+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,de,Oe,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Oe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ne.width,ne.height,ne.depth,0,de,Oe,ne.data);else if(T.isData3DTexture)L?(ie&&t.texStorage3D(i.TEXTURE_3D,Me,Ie,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Oe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ne.width,ne.height,ne.depth,0,de,Oe,ne.data);else if(T.isFramebufferTexture){if(ie)if(L)t.texStorage2D(i.TEXTURE_2D,Me,Ie,ne.width,ne.height);else{let ee=ne.width,$=ne.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ie,ee,$,0,de,Oe,null),ee>>=1,$>>=1}}else if(qe.length>0){if(L&&ie){let ee=Rt(qe[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ie,ee.width,ee.height)}for(let ee=0,$=qe.length;ee<$;ee++)le=qe[ee],L?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de,Oe,le):t.texImage2D(i.TEXTURE_2D,ee,Ie,de,Oe,le);T.generateMipmaps=!1}else if(L){if(ie){let ee=Rt(ne);t.texStorage2D(i.TEXTURE_2D,Me,Ie,ee.width,ee.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Oe,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ie,de,Oe,ne);g(T)&&p(K),De.__version=X.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Z(I,T,B){if(T.image.length!==6)return;let K=Ne(I,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+B);let X=n.get(Q);if(Q.version!==X.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let De=nt.getPrimaries(nt.workingColorSpace),re=T.colorSpace===ti?null:nt.getPrimaries(T.colorSpace),Re=T.colorSpace===ti||De===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!Pe&&!ne?de[$]=b(T.image[$],!0,s.maxCubemapSize):de[$]=ne?T.image[$].image:T.image[$],de[$]=Ct(T,de[$]);let Oe=de[0],Ie=r.convert(T.format,T.colorSpace),le=r.convert(T.type),qe=M(T.internalFormat,Ie,le,T.colorSpace),L=T.isVideoTexture!==!0,ie=X.__version===void 0||K===!0,ae=Q.dataReady,Me=x(T,Oe);_e(i.TEXTURE_CUBE_MAP,T);let ee;if(Pe){L&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,qe,Oe.width,Oe.height);for(let $=0;$<6;$++){ee=de[$].mipmaps;for(let Ae=0;Ae<ee.length;Ae++){let He=ee[Ae];T.format!==on?Ie!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,He.width,He.height,Ie,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,qe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,He.width,He.height,Ie,le,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,qe,He.width,He.height,0,Ie,le,He.data)}}}else{if(ee=T.mipmaps,L&&ie){ee.length>0&&Me++;let $=Rt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,qe,$.width,$.height)}for(let $=0;$<6;$++)if(ne){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Ie,le,de[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,de[$].width,de[$].height,0,Ie,le,de[$].data);for(let Ae=0;Ae<ee.length;Ae++){let gt=ee[Ae].image[$].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,gt.width,gt.height,Ie,le,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,qe,gt.width,gt.height,0,Ie,le,gt.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,le,de[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,Ie,le,de[$]);for(let Ae=0;Ae<ee.length;Ae++){let He=ee[Ae];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Ie,le,He.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,qe,Ie,le,He.image[$])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ce(I,T,B,K,Q,X){let De=r.convert(B.format,B.colorSpace),re=r.convert(B.type),Re=M(B.internalFormat,De,re,B.colorSpace),Pe=n.get(T),ne=n.get(B);if(ne.__renderTarget=T,!Pe.__hasExternalTextures){let de=Math.max(1,T.width>>X),Oe=Math.max(1,T.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,Re,de,Oe,T.depth,0,De,re,null):t.texImage2D(Q,X,Re,de,Oe,0,De,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ne.__webglTexture,0,tt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ne.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,T,B){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let K=T.depthTexture,Q=K&&K.isDepthTexture?K.type:null,X=v(T.stencilBuffer,Q),De=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=tt(T);ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,X,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,I)}else{let K=T.textures;for(let Q=0;Q<K.length;Q++){let X=K[Q],De=r.convert(X.format,X.colorSpace),re=r.convert(X.type),Re=M(X.internalFormat,De,re,X.colorSpace),Pe=tt(T);B&&ve(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Re,T.width,T.height):ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let Q=K.__webglTexture,X=tt(T);if(T.depthTexture.format===hs)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===_s)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let T=n.get(I),B=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=K}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?ye(T.__webglFramebuffer[0],I):ye(T.__webglFramebuffer,I)}else if(B){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),fe(T.__webglDepthbuffer[K],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),fe(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,T,B){let K=n.get(I);T!==void 0&&ce(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ve(I)}function C(I){let T=I.texture,B=n.get(I),K=n.get(T);I.addEventListener("dispose",A);let Q=I.textures,X=I.isWebGLCubeRenderTarget===!0,De=Q.length>1;if(De||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[re]=[];for(let Re=0;Re<T.mipmaps.length;Re++)B.__webglFramebuffer[re][Re]=i.createFramebuffer()}else B.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)B.__webglFramebuffer[re]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(De)for(let re=0,Re=Q.length;re<Re;re++){let Pe=n.get(Q[re]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ve(I)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let Re=Q[re];B.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[re]);let Pe=r.convert(Re.format,Re.colorSpace),ne=r.convert(Re.type),de=M(Re.internalFormat,Pe,ne,Re.colorSpace,I.isXRRenderTarget===!0),Oe=tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,de,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,B.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(B.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),_e(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ce(B.__webglFramebuffer[re][Re],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re);else ce(B.__webglFramebuffer[re],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let re=0,Re=Q.length;re<Re;re++){let Pe=Q[re],ne=n.get(Pe),de=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),_e(de,Pe),ce(B.__webglFramebuffer,I,Pe,i.COLOR_ATTACHMENT0+re,de,0),g(Pe)&&p(de)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),_e(re,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ce(B.__webglFramebuffer[Re],I,T,i.COLOR_ATTACHMENT0,re,Re);else ce(B.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,re,0);g(T)&&p(re),t.unbindTexture()}I.depthBuffer&&Ve(I)}function Ce(I){let T=I.textures;for(let B=0,K=T.length;B<K;B++){let Q=T[B];if(g(Q)){let X=_(I),De=n.get(Q).__webglTexture;t.bindTexture(X,De),p(X),t.unbindTexture()}}}let ge=[],ue=[];function me(I){if(I.samples>0){if(ve(I)===!1){let T=I.textures,B=I.width,K=I.height,Q=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(I),re=T.length>1;if(re)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ne=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,Q,i.NEAREST),l===!0&&(ge.length=0,ue.length=0,ge.push(i.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ge.push(X),ue.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ne=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function tt(I){return Math.min(s.maxSamples,I.samples)}function ve(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ct(I,T){let B=I.colorSpace,K=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==Ii&&B!==ti&&(nt.getTransfer(B)===ot?(K!==on||Q!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=ht,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ve}function l0(i,e){function t(n,s=ti){let r,o=nt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return i.BYTE;if(n===yc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===on)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===or||n===cr||n===lr||n===hr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Ia||n===Da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Fa||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Fa)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===ka||n===Oa||n===za||n===Ba||n===Va||n===Ga||n===Ha||n===Wa||n===qa||n===Xa||n===ja||n===Ka||n===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===Za||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:h0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new jc,p={},_=t.getContextAttributes(),M=null,v=null,x=[],w=[],A=new Qe,R=null,y=new Ht;y.viewport=new Mt;let S=new Ht;S.viewport=new Mt;let P=[y,S],D=new da,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=x[j];return Z===void 0&&(Z=new ps,x[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=x[j];return Z===void 0&&(Z=new ps,x[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=x[j];return Z===void 0&&(Z=new ps,x[j]=Z),Z.getHandSpace()};function z(j){let Z=w.indexOf(j.inputSource);if(Z===-1)return;let ce=x[Z];ce!==void 0&&(ce.update(j.inputSource,j.frame,c||o),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let j=0;j<x.length;j++){let Z=w[j];Z!==null&&(w[j]=null,x[j].disconnect(Z))}U=null,V=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,fe=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?_s:hs,fe=_.stencil?xs:zn);let Ve={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new mn(d.textureWidth,d.textureHeight,{format:on,type:En,depthTexture:new Ui(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new mn(f.framebufferWidth,f.framebufferHeight,{format:on,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(j){for(let Z=0;Z<j.removed.length;Z++){let ce=j.removed[Z],fe=w.indexOf(ce);fe>=0&&(w[fe]=null,x[fe].disconnect(ce))}for(let Z=0;Z<j.added.length;Z++){let ce=j.added[Z],fe=w.indexOf(ce);if(fe===-1){for(let Ve=0;Ve<x.length;Ve++)if(Ve>=w.length){w.push(ce),fe=Ve;break}else if(w[Ve]===null){w[Ve]=ce,fe=Ve;break}if(fe===-1)break}let ye=x[fe];ye&&ye.connect(ce)}}let F=new N,Y=new N;function J(j,Z,ce){F.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ce.matrixWorld);let fe=F.distanceTo(Y),ye=Z.projectionMatrix.elements,Ve=ce.projectionMatrix.elements,ht=ye[14]/(ye[10]-1),C=ye[14]/(ye[10]+1),Ce=(ye[9]+1)/ye[5],ge=(ye[9]-1)/ye[5],ue=(ye[8]-1)/ye[0],me=(Ve[8]+1)/Ve[0],tt=ht*ue,ve=ht*me,Ge=fe/(-ue+me),Ct=Ge*-ue;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ct),j.translateZ(Ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ye[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Rt=ht+Ge,I=C+Ge,T=tt-Ct,B=ve+(fe-Ct),K=Ce*C/I*Rt,Q=ge*C/I*Rt;j.projectionMatrix.makePerspective(T,B,K,Q,Rt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function se(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Z=j.near,ce=j.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),D.near=S.near=y.near=Z,D.far=S.far=y.far=ce,(U!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,V=D.far),D.layers.mask=j.layers.mask|6,y.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let fe=j.parent,ye=D.cameras;se(D,fe);for(let Ve=0;Ve<ye.length;Ve++)se(ye[Ve],fe);ye.length===2?J(D,y,S):D.projectionMatrix.copy(y.projectionMatrix),_e(j,D,fe)};function _e(j,Z,ce){ce===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=jr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Ne=null;function Ee(j,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let fe=!1;ce.length!==D.cameras.length&&(D.cameras.length=0,fe=!0);for(let C=0;C<ce.length;C++){let Ce=ce[C],ge=null;if(f!==null)ge=f.getViewport(Ce);else{let me=u.getViewSubImage(d,Ce);ge=me.viewport,C===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let ue=P[C];ue===void 0&&(ue=new Ht,ue.layers.enable(C),ue.viewport=new Mt,P[C]=ue),ue.matrix.fromArray(Ce.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ce.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ge.x,ge.y,ge.width,ge.height),C===0&&(D.matrix.copy(ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),fe===!0&&D.cameras.push(ue)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let C=u.getDepthInformation(ce[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(ye&&ye.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ce.length;C++){let Ce=ce[C].camera;if(Ce){let ge=p[Ce];ge||(ge=new er,p[Ce]=ge);let ue=u.getCameraImage(Ce);ge.sourceTexture=ue}}}}for(let ce=0;ce<x.length;ce++){let fe=w[ce],ye=x[ce];fe!==null&&ye!==void 0&&ye.update(fe,Z,c||o)}Ne&&Ne(j,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let je=new nu;je.setAnimationLoop(Ee),this.setAnimationLoop=function(j){Ne=j},this.dispose=function(){}}},Vi=new Tn,d0=new yt;function f0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Pc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(Vi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let x=M.program;n.updateUBOMapping(_,x);let w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let M=u();_.__bindingPointIndex=M;let v=i.createBuffer(),x=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],v=_.uniforms,x=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,A=v.length;w<A;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,S=R.length;y<S;y++){let P=R[y];if(f(P,w,y,x)===!0){let D=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],V=0;for(let z=0;z<U.length;z++){let H=U[z],G=b(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,v,x){let w=_.value,A=M+"_"+v;if(x[A]===void 0)return typeof w=="number"||typeof w=="boolean"?x[A]=w:x[A]=w.clone(),!0;{let R=x[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return x[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(_){let M=_.uniforms,v=0,x=16;for(let A=0,R=M.length;A<R;A++){let y=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,P=y.length;S<P;S++){let D=y[S],U=Array.isArray(D.value)?D.value:[D.value];for(let V=0,z=U.length;V<z;V++){let H=U[V],G=b(H),F=v%x,Y=F%G.boundary,J=F+Y;v+=Y,J!==0&&x-J<G.storage&&(v+=x-J),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=G.storage}}}let w=v%x;return w>0&&(v+=x-w),_.__size=v,_.__cache={},this}function b(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var oo=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,x=!1;this._outputColorSpace=$t;let w=0,A=0,R=null,y=-1,S=null,P=new Mt,D=new Mt,U=null,V=new st(0),z=0,H=t.width,G=t.height,F=1,Y=null,J=null,se=new Mt(0,0,H,G),_e=new Mt(0,0,H,G),Ne=!1,Ee=new Qs,je=!1,j=!1,Z=new yt,ce=new N,fe=new Mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ht(){return R===null?F:1}let C=n;function Ce(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ee,!1),C===null){let k="webgl2";if(C=Ce(k,E),C===null)throw Ce(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ge,ue,me,tt,ve,Ge,Ct,Rt,I,T,B,K,Q,X,De,re,Re,Pe,ne,de,Oe,Ie,le,qe;function L(){ge=new Dm(C),ge.init(),Ie=new l0(C,ge),ue=new Tm(C,ge,e,Ie),me=new o0(C,ge),ue.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),tt=new Um(C),ve=new Kg,Ge=new c0(C,ge,me,ve,ue,Ie,tt),Ct=new Am(v),Rt=new Im(v),I=new Bd(C),le=new Sm(C,I),T=new Lm(C,I,tt,le),B=new km(C,T,I,tt),ne=new Nm(C,ue,Ge),re=new Em(ve),K=new jg(v,Ct,Rt,ge,ue,le,re),Q=new f0(v,ve),X=new Jg,De=new n0(ge),Pe=new Mm(v,Ct,Rt,me,B,f,l),Re=new r0(v,B,ue),qe=new p0(C,tt,ue,me),de=new wm(C,ge,tt),Oe=new Fm(C,ge,tt),tt.programs=K.programs,v.capabilities=ue,v.extensions=ge,v.properties=ve,v.renderLists=X,v.shadowMap=Re,v.state=me,v.info=tt}L();let ie=new Kc(v,C);this.xr=ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(H,G,!1))},this.getSize=function(E){return E.set(H,G)},this.setSize=function(E,k,W=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,G=k,t.width=Math.floor(E*F),t.height=Math.floor(k*F),W===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(H*F,G*F).floor()},this.setDrawingBufferSize=function(E,k,W){H=E,G=k,F=W,t.width=Math.floor(E*W),t.height=Math.floor(k*W),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,k,W,q){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,k,W,q),me.viewport(P.copy(se).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,k,W,q){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,k,W,q),me.scissor(D.copy(_e).multiplyScalar(F).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){me.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,W=!0){let q=0;if(E){let O=!1;if(R!==null){let te=R.texture.format;O=te===Ra||te===Aa||te===Ea}if(O){let te=R.texture.type,he=te===En||te===zn||te===bs||te===xs||te===wa||te===Ta,we=Pe.getClearColor(),xe=Pe.getClearAlpha(),ke=we.r,Be=we.g,Fe=we.b;he?(m[0]=ke,m[1]=Be,m[2]=Fe,m[3]=xe,C.clearBufferuiv(C.COLOR,0,m)):(b[0]=ke,b[1]=Be,b[2]=Fe,b[3]=xe,C.clearBufferiv(C.COLOR,0,b))}else q|=C.COLOR_BUFFER_BIT}k&&(q|=C.DEPTH_BUFFER_BIT),W&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Pe.dispose(),X.dispose(),De.dispose(),ve.dispose(),Ct.dispose(),Rt.dispose(),B.dispose(),le.dispose(),qe.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ln),ie.removeEventListener("sessionend",bl),yi.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let E=tt.autoReset,k=Re.enabled,W=Re.autoUpdate,q=Re.needsUpdate,O=Re.type;L(),tt.autoReset=E,Re.enabled=k,Re.autoUpdate=W,Re.needsUpdate=q,Re.type=O}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let k=E.target;k.removeEventListener("dispose",$),Ae(k)}function Ae(E){He(E),ve.remove(E)}function He(E){let k=ve.get(E).programs;k!==void 0&&(k.forEach(function(W){K.releaseProgram(W)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,W,q,O,te){k===null&&(k=ye);let he=O.isMesh&&O.matrixWorld.determinant()<0,we=td(E,k,W,q,O);me.setMaterial(q,he);let xe=W.index,ke=1;if(q.wireframe===!0){if(xe=T.getWireframeAttribute(W),xe===void 0)return;ke=2}let Be=W.drawRange,Fe=W.attributes.position,$e=Be.start*ke,ct=(Be.start+Be.count)*ke;te!==null&&($e=Math.max($e,te.start*ke),ct=Math.min(ct,(te.start+te.count)*ke)),xe!==null?($e=Math.max($e,0),ct=Math.min(ct,xe.count)):Fe!=null&&($e=Math.max($e,0),ct=Math.min(ct,Fe.count));let Et=ct-$e;if(Et<0||Et===1/0)return;le.setup(O,q,we,W,xe);let xt,ut=de;if(xe!==null&&(xt=I.get(xe),ut=Oe,ut.setIndex(xt)),O.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*ht()),ut.setMode(C.LINES)):ut.setMode(C.TRIANGLES);else if(O.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),me.setLineWidth(Ue*ht()),O.isLineSegments?ut.setMode(C.LINES):O.isLineLoop?ut.setMode(C.LINE_LOOP):ut.setMode(C.LINE_STRIP)}else O.isPoints?ut.setMode(C.POINTS):O.isSprite&&ut.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ue=O._multiDrawStarts,wt=O._multiDrawCounts,it=O._multiDrawCount,hn=xe?I.get(xe).bytesPerElement:1,Yi=ve.get(q).currentProgram.getUniforms();for(let un=0;un<it;un++)Yi.setValue(C,"_gl_DrawID",un),ut.render(Ue[un]/hn,wt[un])}else if(O.isInstancedMesh)ut.renderInstances($e,Et,O.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,Ue);ut.renderInstances($e,Et,wt)}else ut.render($e,Et)};function gt(E,k,W){E.transparent===!0&&E.side===vn&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,yr(E,k,W),E.side=Zn,E.needsUpdate=!0,yr(E,k,W),E.side=vn):yr(E,k,W)}this.compile=function(E,k,W=null){W===null&&(W=E),p=De.get(W),p.init(k),M.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let te=O.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){let we=te[he];gt(we,W,O),q.add(we)}else gt(te,W,O),q.add(te)}),p=M.pop(),q},this.compileAsync=function(E,k,W=null){let q=this.compile(E,k,W);return new Promise(O=>{function te(){if(q.forEach(function(he){ve.get(he).currentProgram.isReady()&&q.delete(he)}),q.size===0){O(E);return}setTimeout(te,10)}ge.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let rt=null;function Wn(E){rt&&rt(E)}function Ln(){yi.stop()}function bl(){yi.start()}let yi=new nu;yi.setAnimationLoop(Wn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(E){rt=E,ie.setAnimationLoop(E),E===null?yi.stop():yi.start()},ie.addEventListener("sessionstart",Ln),ie.addEventListener("sessionend",bl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,k,R),p=De.get(E,M.length),p.init(k),M.push(p),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ee.setFromProjectionMatrix(Z,Dn,k.reversedDepth),j=this.localClippingEnabled,je=re.init(this.clippingPlanes,j),g=X.get(E,_.length),g.init(),_.push(g),ie.enabled===!0&&ie.isPresenting===!0){let te=v.xr.getDepthSensingMesh();te!==null&&Fo(te,k,-1/0,v.sortObjects)}Fo(E,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,J),Ve=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ve&&Pe.addToRenderList(g,E),this.info.render.frame++,je===!0&&re.beginShadows();let W=p.state.shadowsArray;Re.render(W,E,k),je===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,O=g.transmissive;if(p.setupLights(),k.isArrayCamera){let te=k.cameras;if(O.length>0)for(let he=0,we=te.length;he<we;he++){let xe=te[he];xl(q,O,E,xe)}Ve&&Pe.render(E);for(let he=0,we=te.length;he<we;he++){let xe=te[he];vl(g,E,xe,xe.viewport)}}else O.length>0&&xl(q,O,E,k),Ve&&Pe.render(E),vl(g,E,k);R!==null&&A===0&&(Ge.updateMultisampleRenderTarget(R),Ge.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,k),le.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],je===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Fo(E,k,W,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ee.intersectsSprite(E)){q&&fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);let he=B.update(E),we=E.material;we.visible&&g.push(E,he,we,W,fe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ee.intersectsObject(E))){let he=B.update(E),we=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),fe.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),fe.copy(he.boundingSphere.center)),fe.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(we)){let xe=he.groups;for(let ke=0,Be=xe.length;ke<Be;ke++){let Fe=xe[ke],$e=we[Fe.materialIndex];$e&&$e.visible&&g.push(E,he,$e,W,fe.z,Fe)}}else we.visible&&g.push(E,he,we,W,fe.z,null)}}let te=E.children;for(let he=0,we=te.length;he<we;he++)Fo(te[he],k,W,q)}function vl(E,k,W,q){let O=E.opaque,te=E.transmissive,he=E.transparent;p.setupLightsView(W),je===!0&&re.setGlobalState(v.clippingPlanes,W),q&&me.viewport(P.copy(q)),O.length>0&&_r(O,k,W),te.length>0&&_r(te,k,W),he.length>0&&_r(he,k,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xl(E,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?vs:En,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let te=p.state.transmissionRenderTarget[q.id],he=q.viewport||P;te.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),xe=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(V),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Ve&&Pe.render(W);let Be=v.toneMapping;v.toneMapping=ei;let Fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),je===!0&&re.setGlobalState(v.clippingPlanes,q),_r(E,W,q),Ge.updateMultisampleRenderTarget(te),Ge.updateRenderTargetMipmap(te),ge.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ct=0,Et=k.length;ct<Et;ct++){let xt=k[ct],ut=xt.object,Ue=xt.geometry,wt=xt.material,it=xt.group;if(wt.side===vn&&ut.layers.test(q.layers)){let hn=wt.side;wt.side=Qt,wt.needsUpdate=!0,_l(ut,W,q,Ue,wt,it),wt.side=hn,wt.needsUpdate=!0,$e=!0}}$e===!0&&(Ge.updateMultisampleRenderTarget(te),Ge.updateRenderTargetMipmap(te))}v.setRenderTarget(we,xe,ke),v.setClearColor(V,z),Fe!==void 0&&(q.viewport=Fe),v.toneMapping=Be}function _r(E,k,W){let q=k.isScene===!0?k.overrideMaterial:null;for(let O=0,te=E.length;O<te;O++){let he=E[O],we=he.object,xe=he.geometry,ke=he.group,Be=he.material;Be.allowOverride===!0&&q!==null&&(Be=q),we.layers.test(W.layers)&&_l(we,k,W,xe,Be,ke)}}function _l(E,k,W,q,O,te){E.onBeforeRender(v,k,W,q,O,te),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,k,W,q,E,te),O.transparent===!0&&O.side===vn&&O.forceSinglePass===!1?(O.side=Qt,O.needsUpdate=!0,v.renderBufferDirect(W,k,q,O,E,te),O.side=Zn,O.needsUpdate=!0,v.renderBufferDirect(W,k,q,O,E,te),O.side=vn):v.renderBufferDirect(W,k,q,O,E,te),E.onAfterRender(v,k,W,q,O,te)}function yr(E,k,W){k.isScene!==!0&&(k=ye);let q=ve.get(E),O=p.state.lights,te=p.state.shadowsArray,he=O.state.version,we=K.getParameters(E,O.state,te,k,W),xe=K.getProgramCacheKey(we),ke=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?Rt:Ct).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",$),ke=new Map,q.programs=ke);let Be=ke.get(xe);if(Be!==void 0){if(q.currentProgram===Be&&q.lightsStateVersion===he)return Ml(E,we),Be}else we.uniforms=K.getUniforms(E),E.onBeforeCompile(we,v),Be=K.acquireProgram(we,xe),ke.set(xe,Be),q.uniforms=we.uniforms;let Fe=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=re.uniform),Ml(E,we),q.needsLights=id(E),q.lightsStateVersion=he,q.needsLights&&(Fe.ambientLightColor.value=O.state.ambient,Fe.lightProbe.value=O.state.probe,Fe.directionalLights.value=O.state.directional,Fe.directionalLightShadows.value=O.state.directionalShadow,Fe.spotLights.value=O.state.spot,Fe.spotLightShadows.value=O.state.spotShadow,Fe.rectAreaLights.value=O.state.rectArea,Fe.ltc_1.value=O.state.rectAreaLTC1,Fe.ltc_2.value=O.state.rectAreaLTC2,Fe.pointLights.value=O.state.point,Fe.pointLightShadows.value=O.state.pointShadow,Fe.hemisphereLights.value=O.state.hemi,Fe.directionalShadowMap.value=O.state.directionalShadowMap,Fe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Fe.spotShadowMap.value=O.state.spotShadowMap,Fe.spotLightMatrix.value=O.state.spotLightMatrix,Fe.spotLightMap.value=O.state.spotLightMap,Fe.pointShadowMap.value=O.state.pointShadowMap,Fe.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Be,q.uniformsList=null,Be}function yl(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ss.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ml(E,k){let W=ve.get(E);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function td(E,k,W,q,O){k.isScene!==!0&&(k=ye),Ge.resetTextureUnits();let te=k.fog,he=q.isMeshStandardMaterial?k.environment:null,we=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ii,xe=(q.isMeshStandardMaterial?Rt:Ct).get(q.envMap||he),ke=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Fe=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color,Et=ei;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=v.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=xt!==void 0?xt.length:0,Ue=ve.get(q),wt=p.state.lights;if(je===!0&&(j===!0||E!==S)){let Jt=E===S&&q.id===y;re.setState(q,E,Jt)}let it=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==wt.state.version||Ue.outputColorSpace!==we||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==xe||q.fog===!0&&Ue.fog!==te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==ke||Ue.vertexTangents!==Be||Ue.morphTargets!==Fe||Ue.morphNormals!==$e||Ue.morphColors!==ct||Ue.toneMapping!==Et||Ue.morphTargetsCount!==ut)&&(it=!0):(it=!0,Ue.__version=q.version);let hn=Ue.currentProgram;it===!0&&(hn=yr(q,k,O));let Yi=!1,un=!1,Fs=!1,Tt=hn.getUniforms(),yn=Ue.uniforms;if(me.useProgram(hn.program)&&(Yi=!0,un=!0,Fs=!0),q.id!==y&&(y=q.id,un=!0),Yi||S!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(C,"projectionMatrix",E.projectionMatrix),Tt.setValue(C,"viewMatrix",E.matrixWorldInverse);let rn=Tt.map.cameraPosition;rn!==void 0&&rn.setValue(C,ce.setFromMatrixPosition(E.matrixWorld)),ue.logarithmicDepthBuffer&&Tt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Tt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,un=!0,Fs=!0)}if(O.isSkinnedMesh){Tt.setOptional(C,O,"bindMatrix"),Tt.setOptional(C,O,"bindMatrixInverse");let Jt=O.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Tt.setValue(C,"boneTexture",Jt.boneTexture,Ge))}O.isBatchedMesh&&(Tt.setOptional(C,O,"batchingTexture"),Tt.setValue(C,"batchingTexture",O._matricesTexture,Ge),Tt.setOptional(C,O,"batchingIdTexture"),Tt.setValue(C,"batchingIdTexture",O._indirectTexture,Ge),Tt.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Tt.setValue(C,"batchingColorTexture",O._colorsTexture,Ge));let Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ne.update(O,W,hn),(un||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,Tt.setValue(C,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(yn.envMap.value=xe,yn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),un&&(Tt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&nd(yn,Fs),te&&q.fog===!0&&Q.refreshFogUniforms(yn,te),Q.refreshMaterialUniforms(yn,q,F,G,p.state.transmissionRenderTarget[E.id]),Ss.upload(C,yl(Ue),yn,Ge)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ss.upload(C,yl(Ue),yn,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Tt.setValue(C,"center",O.center),Tt.setValue(C,"modelViewMatrix",O.modelViewMatrix),Tt.setValue(C,"normalMatrix",O.normalMatrix),Tt.setValue(C,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Jt=q.uniformsGroups;for(let rn=0,Uo=Jt.length;rn<Uo;rn++){let Mi=Jt[rn];qe.update(Mi,hn),qe.bind(Mi,hn)}}return hn}function nd(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function id(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,W){let q=ve.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ve.get(E.texture).__webglTexture=k,ve.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let W=ve.get(E);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let sd=C.createFramebuffer();this.setRenderTarget=function(E,k=0,W=0){R=E,w=k,A=W;let q=!0,O=null,te=!1,he=!1;if(E){let xe=ve.get(E);if(xe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(xe.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(xe.__hasExternalTextures)Ge.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(xe.__boundDepthTexture!==Fe){if(Fe!==null&&ve.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(he=!0);let Be=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?O=Be[k][W]:O=Be[k],te=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?O=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[W]:O=Be,P.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else P.copy(se).multiplyScalar(F).floor(),D.copy(_e).multiplyScalar(F).floor(),U=Ne;if(W!==0&&(O=sd),me.bindFramebuffer(C.FRAMEBUFFER,O)&&q&&me.drawBuffers(E,O),me.viewport(P),me.scissor(D),me.setScissorTest(U),te){let xe=ve.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,W)}else if(he){let xe=k;for(let ke=0;ke<E.textures.length;ke++){let Be=ve.get(E.textures[ke]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ke,Be.__webglTexture,W,xe)}}else if(E!==null&&W!==0){let xe=ve.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xe.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(E,k,W,q,O,te,he,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){me.bindFramebuffer(C.FRAMEBUFFER,xe);try{let ke=E.textures[we],Be=ke.format,Fe=ke.type;if(!ue.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&W>=0&&W<=E.height-O&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(k,W,q,O,Ie.convert(Be),Ie.convert(Fe),te))}finally{let ke=R!==null?ve.get(R).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,k,W,q,O,te,he,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe)if(k>=0&&k<=E.width-q&&W>=0&&W<=E.height-O){me.bindFramebuffer(C.FRAMEBUFFER,xe);let ke=E.textures[we],Be=ke.format,Fe=ke.type;if(!ue.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,$e),C.bufferData(C.PIXEL_PACK_BUFFER,te.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+we),C.readPixels(k,W,q,O,Ie.convert(Be),Ie.convert(Fe),0);let ct=R!==null?ve.get(R).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,ct);let Et=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ch(C,Et,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,$e),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,te),C.deleteBuffer($e),C.deleteSync(Et),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,W=0){let q=Math.pow(2,-W),O=Math.floor(E.image.width*q),te=Math.floor(E.image.height*q),he=k!==null?k.x:0,we=k!==null?k.y:0;Ge.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,he,we,O,te),me.unbindTexture()};let rd=C.createFramebuffer(),ad=C.createFramebuffer();this.copyTextureToTexture=function(E,k,W=null,q=null,O=0,te=null){te===null&&(O!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let he,we,xe,ke,Be,Fe,$e,ct,Et,xt=E.isCompressedTexture?E.mipmaps[te]:E.image;if(W!==null)he=W.max.x-W.min.x,we=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Be=W.min.y,Fe=W.isBox3?W.min.z:0;else{let Mn=Math.pow(2,-O);he=Math.floor(xt.width*Mn),we=Math.floor(xt.height*Mn),E.isDataArrayTexture?xe=xt.depth:E.isData3DTexture?xe=Math.floor(xt.depth*Mn):xe=1,ke=0,Be=0,Fe=0}q!==null?($e=q.x,ct=q.y,Et=q.z):($e=0,ct=0,Et=0);let ut=Ie.convert(k.format),Ue=Ie.convert(k.type),wt;k.isData3DTexture?(Ge.setTexture3D(k,0),wt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),wt=C.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let it=C.getParameter(C.UNPACK_ROW_LENGTH),hn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Yi=C.getParameter(C.UNPACK_SKIP_PIXELS),un=C.getParameter(C.UNPACK_SKIP_ROWS),Fs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,Be),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);let Tt=E.isDataArrayTexture||E.isData3DTexture,yn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Mn=ve.get(E),Jt=ve.get(k),rn=ve.get(Mn.__renderTarget),Uo=ve.get(Jt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,rn.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let Mi=0;Mi<xe;Mi++)Tt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(E).__webglTexture,O,Fe+Mi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(k).__webglTexture,te,Et+Mi)),C.blitFramebuffer(ke,Be,he,we,$e,ct,he,we,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||ve.has(E)){let Mn=ve.get(E),Jt=ve.get(k);me.bindFramebuffer(C.READ_FRAMEBUFFER,rd),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,ad);for(let rn=0;rn<xe;rn++)Tt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mn.__webglTexture,O,Fe+rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mn.__webglTexture,O),yn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,te,Et+rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jt.__webglTexture,te),O!==0?C.blitFramebuffer(ke,Be,he,we,$e,ct,he,we,C.COLOR_BUFFER_BIT,C.NEAREST):yn?C.copyTexSubImage3D(wt,te,$e,ct,Et+rn,ke,Be,he,we):C.copyTexSubImage2D(wt,te,$e,ct,ke,Be,he,we);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(wt,te,$e,ct,Et,he,we,xe,ut,Ue,xt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(wt,te,$e,ct,Et,he,we,xe,ut,xt.data):C.texSubImage3D(wt,te,$e,ct,Et,he,we,xe,ut,Ue,xt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,te,$e,ct,he,we,ut,Ue,xt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,te,$e,ct,xt.width,xt.height,ut,xt.data):C.texSubImage2D(C.TEXTURE_2D,te,$e,ct,he,we,ut,Ue,xt);C.pixelStorei(C.UNPACK_ROW_LENGTH,it),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Yi),C.pixelStorei(C.UNPACK_SKIP_ROWS,un),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fs),te===0&&k.generateMipmaps&&C.generateMipmap(wt),me.unbindTexture()},this.initRenderTarget=function(E){ve.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Jc=`
uniform float uTime,uLate,uMirror;
uniform vec3 uSun,uPlayer;
uniform sampler2D uStone,uPlants,uCloud;
const float SEA=-86.0;
const float PI=3.14159265359;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float pow4(float v){v*=v;return v*v;}
mat2 rotate2(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
float wind(vec2 p){
    return sin(dot(p,vec2(.52,-.216))+uTime*1.76)
        +.36*sin(dot(p,vec2(1.34,.73))+uTime*3.2)
        +.17*sin(dot(p,vec2(4.67,1.3))+uTime*4.74);
}
`,ou=`
vec3 display(vec3 col) {
    col=max(col,vec3(0.));
    col=mix(vec3(dot(vec3(.26,.65,.09),col)),col,.978);
    col=max(vec3(.0),col-.0014);
    vec3 rgb=(col*(2.14*col+.067))/(col*(2.12*col+.832)+.21);
    return sqrt(max(rgb,vec3(.0)));
}
float dither(){
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
}
vec4 finish(vec3 rgb) {return vec4(display(rgb)+.004*dither(),1.);}
vec3 mist(vec3 pos,vec3 col) {
    vec3 d=pos-cameraPosition;
    float dist=length(d);
    float h=max(0.,pos.z+68.);
    float elev=sat(h*.0015);
    float humidity=exp(-h*.0041);
    float low=exp(-h*.013);
    float toward=pow(max(0.,dot(d/max(dist,.001),uSun)),9.);
    float depth=max(dist-14.,0.)*.001;
    float density=depth*(.13+.168*humidity+.071*low);
    vec3 trans=exp(-density*mix(vec3(1.48,1.,.72),vec3(.92,1.,1.18),uLate));
    float lateLight=pow(max(.0,dot(d/max(dist,.001),uSun)),55.);
    vec3 high=mix(vec3(.13,.317,.532),vec3(.29,.156,.154)+toward*vec3(.54,.221,.039),uLate);
    vec3 wash=mix(vec3(.43,.64,.78),vec3(.53,.299,.246)+vec3(1.8,.66,.29)*toward,uLate);
    vec3 glow=mix(high,wash,humidity);
    glow+=low*mix(vec3(.08,.069,.043),vec3(.181,.064,.035),uLate);
    glow+=uLate*lateLight*vec3(1.22,.616,.228);
    vec3 scattered=(1.-exp(-density*vec3(.72,.89,1.12)))*glow;
    scattered*=mix(.54,1.,smoothstep(.01,2.4,depth));
    return col*trans+scattered;
}
vec4 paint(vec3 pos,vec3 col) {
    if(uMirror>.5 && pos.z<SEA-.43)discard;
    return finish(mist(pos,col));
}
vec3 skyLight(vec3 n){
    return mix(vec3(.245,.393,.526),vec3(.138,.151,.239),uLate)*(.694+.306*n.z);
}
vec3 sunshine(){
    return mix(vec3(3.92,2.956,1.959),vec3(4.12,1.602,.643),uLate);
}
vec3 faceNormal(vec3 pos){
    return normalize(cross(dFdx(pos),dFdy(pos)));
}
// A small analytic height perturbation for plaster, woven cloth and stone.
vec3 relief(vec3 pos,vec3 n,float height){
    vec3 x=dFdx(pos),y=dFdy(pos);
    vec3 a=cross(y,n),b=cross(n,x);
    float det=dot(x,a);
    vec3 g=sign(det)*(dFdx(height)*a+dFdy(height)*b);
    return normalize(max(abs(det),1.e-12)*n-g);
}
vec3 mineral(vec3 p,vec3 n){
    vec3 w=n*n; w*=w;
    vec3 t=texture2D(uStone,p.zy).rgb*w.x+texture2D(uStone,p.xz).rgb*w.y+texture2D(uStone,p.xy).rgb*w.z;
    return t/max(.001,w.x+w.y+w.z);
}
vec3 lightSurface(vec3 albedo,vec3 n,vec3 p,float metal,float ao,float shadow){
    vec3 eye=normalize(cameraPosition-p);
    float facing=sat(dot(n,eye));
    float diffuse=max(0.,dot(n,uSun));
    vec3 h=normalize(eye+uSun);
    float highlight=pow(sat(dot(n,h)),mix(29.,74.,metal));
    vec3 edge=vec3(.168,.337,.42)*mix(1.,.47,uLate)*pow4(1.-facing)*(.04+metal);
    vec3 ambient=skyLight(n)+vec3(.089,.062,.025)*(.5-.5*n.z);
    vec3 light=sunshine()*shadow;
    vec3 spec=mix(vec3(.027),albedo*1.13+.124,metal);
    return (albedo*(ambient*ao+light*diffuse*mix(.52,1.,ao))+
            spec*highlight*light*(.28+diffuse)*ao+edge*ao);
}
`,Wt=`
uniform sampler2D uCover;
float hillside(vec2 p) {
    vec2 uv=((p+vec2(239.,212.))*2.+.5)/vec2(1025.,1089.);
    vec2 s=texture2D(uCover,uv).rg;
    return mix(s.r,s.g,uLate);
}
uniform highp sampler2D uShadow;
uniform mat4 uShadeMatrix;
uniform float uShadowStep;
float readShadow(vec2 uv,float z) {
    return step(z,texture2D(uShadow,uv).r);
}
float shade(vec3 p,vec3 n,float farShade) {
    if(uMirror>.5)return farShade;
    vec3 q=(uShadeMatrix*vec4(p+n*.027+uSun*.017,1.)).xyz*.5+.5;
    float border=max(max(abs(q.x-.5),abs(q.y-.5)),abs(q.z-.5));
    if(border>=.499)return farShade;
    float z=q.z-.000116-.000146*(1.-sat(dot(n,uSun)));
    vec2 s=vec2(uShadowStep,0.);
    vec2 uv=q.xy;
    // A rotated grid keeps the penumbra stable as the camera moves.
    float lit=readShadow(uv,z)*2.
        +readShadow(uv+s.xy+s.yx*.37,z)+readShadow(uv+s.yx-s.xy*.37,z)
        +readShadow(uv-s.xy-s.yx*.37,z)+readShadow(uv-s.yx+s.xy*.37,z)
        +readShadow(uv+s*1.68-s.yx*.89,z)+readShadow(uv+s.yx*1.68+s*.89,z)
        +readShadow(uv-s*1.68+s.yx*.89,z)+readShadow(uv-s.yx*1.68-s*.89,z);
    return mix(lit*.1,farShade,smoothstep(.363,.497,border));
}
`;var Te=Math.PI*2,et=-86,ze=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Se=(i,e,t)=>i+(e-i)*t,qt=(i,e,t,n)=>Se(i,e,1-Math.exp(-t*n)),be=(i,e,t)=>{let n=ze((t-i)/(e-i));return n*n*(3-2*n)},Vn=i=>i-Te*Math.round(i/Te),ft=(i,e)=>i*i+e*e;function St(i){return function(e=0,t=1){i=i+1831565813|0;let n=Math.imul(i^i>>>15,1|i);return n^=n+Math.imul(n^n>>>7,61|n),Se(e,t,((n^n>>>14)>>>0)/4294967296)}}var Ts=new Float32Array(512*512),m0=St(2918);for(let i=0;i<Ts.length;i++)Ts[i]=m0(-1,1);function bt(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;s*=s*(3-2*s),r*=r*(3-2*r);let o=t&511,a=t+1&511,l=(n&511)*512,c=(n+1&511)*512;return Se(Se(Ts[l+o],Ts[l+a],s),Se(Ts[c+o],Ts[c+a],s),r)}function vi(i,e){return bt(i,e)*.72+.35*bt(i*1.71-e*1.14,e*1.71+i*1.14)+.18*bt(e*4.29+97,i*4.29)}an.DEFAULT_UP.set(0,0,1);var cu=new N(1,-.394,.371).normalize(),g0=new N(.34643,.9869,.2946).normalize(),X1=new N(0,0,1),b0=new N,en=i=>({value:i});function lu(i){let e=i.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw Error("当前浏览器没有启用 WebGL 2。请开启硬件加速，或在较新版的浏览器中打开。");let t=new oo({canvas:i,context:e,alpha:!1,antialias:!0});t.outputColorSpace=$t,t.info.autoReset=!1;let n=new Js,s=new Ht(54,1,.14,22600),r=new Ht,o=new gs(-25,25,25,-25,.5,178),a=new mn(1024,576,{depthBuffer:!0}),l=new mn(2048,2048,{depthBuffer:!0});l.depthTexture=new Ui(2048,2048,zn),l.texture.generateMipmaps=!1,l.texture.minFilter=Lt,l.texture.magFilter=Lt,r.layers.set(1),o.layers.set(2);let c={uTime:en(0),uLate:en(0),uMirror:en(0),uAbsent:en(0),uSun:en(cu.clone()),uPlayer:en(new N),uWake:en(new Mt(0,0,0,0)),uCloud:en(null),uStone:en(null),uPlants:en(null),uShadow:en(l.depthTexture),uShadowStep:en(1/2048),uShadeMatrix:en(new yt),uReflection:en(a.texture),uReflectMatrix:en(new yt)},h=[],u=[],d=2,f=new Set;function m(G,F,Y={},J={}){let se=new gn({uniforms:{...c,...Y},vertexShader:Jc+G,fragmentShader:Jc+ou+F,side:vn,...J});return f.add(se),se}function b(G,F=!0,Y=!1){let J=G.geometry;return J.userData.distant&&u.push({mesh:G,high:J,low:J.userData.distant}),F&&G.layers.enable(1),Y&&(G.layers.enable(2),Y!==!0?h.push([G,G.material,Y]):h.push([G,G.material,g])),n.add(G),G}let g=new Li({side:vn,colorWrite:!1}),p=!0,_=3,M=0,v=-50,x=1,w=1,A=new N,R=new N(0,0,-1e3),y=new N;function S(G){for(let{mesh:F,low:Y,high:J}of u){let se=J.name,_e=G||d===0;_e||(se==="gate"?_e=Math.hypot(s.position.x+7,s.position.y-14)>[0,65,161][d]:se==="ship"?_e=F.position.distanceTo(s.position)>[0,164,407][d]:se==="snow5"?_e=d===1||F.rotation.z!==0:d===1&&se!=="keeper"&&(_e=se==="arches"?Math.abs(s.position.y-1510)>675:se==="isles"?s.position.z>240:s.position.y<1540)),F.geometry=_e?Y:J}}function P(){let G=c.uSun.value;o.matrixWorldAutoUpdate=!0,o.position.copy(c.uPlayer.value).addScaledVector(G,83),o.lookAt(c.uPlayer.value),o.updateMatrixWorld();let F=o.matrixWorldInverse.elements,Y=50/l.width;F[12]=Math.round(F[12]/Y)*Y,F[13]=Math.round(F[13]/Y)*Y,o.matrixWorldAutoUpdate=!1,c.uShadeMatrix.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);for(let[J,,se]of h)J.material=se;t.setRenderTarget(l),t.render(n,o);for(let[J,se]of h)J.material=se;t.setRenderTarget(null)}function D(){s.getWorldDirection(y),!(M-v<_&&A.dot(y)>.997&&R.distanceToSquared(s.position)<6)&&(v=M,A.copy(y),R.copy(s.position),r.position.copy(s.position),r.position.z=2*et-s.position.z,y.z=-y.z,r.up.copy(s.up),r.up.z*=-1,r.lookAt(b0.copy(r.position).add(y)),r.aspect=s.aspect,r.fov=Math.min(s.fov*1.14,136),r.far=s.far,r.near=Math.max(.38,(s.position.z-et)*.17),r.updateProjectionMatrix(),r.updateMatrixWorld(),c.uReflectMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c.uMirror.value=1,S(!0),t.setRenderTarget(a),t.render(n,r),t.setRenderTarget(null),c.uMirror.value=0)}function U(G){c.uCloud.value=G.cloud,c.uStone.value=G.schist,c.uPlants.value=G.nursery;for(let F of[G.schist,G.cloud,G.snow,G.nursery])t.initTexture(F)}function V(G,F){for(let[Y,J]of Object.entries(F)){let se=G[Y];if(J.isTexture){t.initTexture(J);for(let _e of f)for(let Ne of Object.values(_e.uniforms))Ne.value===se&&(Ne.value=J);for(let _e of Object.values(c))_e.value===se&&(_e.value=J);se.image?.close&&se.image.close()}else Y==="keeper"&&(J.boundingSphere.radius=1.89),n.traverse(_e=>{_e.geometry===se&&(_e.geometry=J,J.userData.distant&&u.push({mesh:_e,high:J,low:J.userData.distant}))});G[Y]=J,se.dispose()}v=-100}function z(G,F,Y=1,J=2){d=J,s.aspect=G/F,s.updateProjectionMatrix(),x=Math.max(1,Math.round(G*Y)),w=Math.max(1,Math.round(F*Y)),t.setSize(x,w,!1);let se=Math.min(J===0?.37:J===1?.49:.65,1280/Math.max(x,w)),_e=Math.max(160,Math.round(x*se)),Ne=Math.max(160,Math.round(w*se));a.setSize(_e,Ne);let Ee=J===0?1024:J===1?1536:3072;l.setSize(Ee,Ee),c.uShadowStep.value=1/Ee,v=-100,_=[6,4,2][J]??2}function H(G,F,Y){M++,t.info.reset(),c.uTime.value=F,c.uLate.value=Y,c.uSun.value.copy(cu).lerp(g0,Y).normalize(),c.uPlayer.value.copy(G),S(d<2),h.length&&P(),p&&D(),S(!1),t.render(n,s)}return{scene:n,camera:s,renderer:t,gl:e,U:c,add:b,shader:m,resources:U,upgrade:V,size:z,draw:H,invalidate(){v=-100},reflect(G){p=G}}}var dr={base:[["meridian",604877,"6552ccce66a3"],["valley",1095287,"38bda184562b"],["range",972226,"38f7e969bf42"],["strand",476359,"bdef7264d8ea"],["petals",548347,"ec86b53e0e7f"]],detail:[["nursery",1535024,"c669ae14f9c3"],["schist",737455,"9c8b6e57eb59"],["traveller",660090,"60757bccf14f"],["crown",1563230,"77a253f78afb"],["glaciers",994801,"8ce13ab0d214"],["datum",1524214,"316be98ecf63"],["snow",2058705,"a28a7dae1a7e"],["spire",973554,"8bf18b874628"],["cloud",2279586,"5238c6af44c7"],["islets",1339019,"93f4725fee19"],["quay",1204285,"1b632f6596f5"]]};var fr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;lZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk::ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxabaiarcefciGfcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGfgkcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabaiarcufciGfcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkabakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpx:ji:1S:ji:1S:ji:1S:ji:1SaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83ibawarp5bampEd:T:j83ibaocwfaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83ibaoaxp5bampEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgmpklbaiampklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipx:ji:1S:ji:1S:ji:1S:ji:1SaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83iKaiarp5bampEd:T:j83izaiaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83iwaiaxp5bampEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?a(e):a(i),r,o=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var _=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);_[M]=v>96?v-97:v>64?v-39:v+4}for(var x=0,M=0;M<p.length;++M)_[x++]=_[M]<60?n[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,x)}function l(p,_,M,v,x,w,A){var R=p.exports.sbrk,y=v+3&-4,S=R(y*x),P=R(w.length),D=new Uint8Array(p.exports.memory.buffer);D.set(w,P);var U=_(S,v,x,P,w.length);if(U==0&&A&&A(S,y,x),M.set(D.subarray(S,S+v*x)),R(S-R(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(M){var v=M.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(M),x=u.length;x<p;++x)u[x]=f(v);for(var x=p;x<u.length;++x)u[x].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function b(p,_,M,v,x){for(var w=u[0],A=1;A<u.length;++A)u[A].pending<w.pending&&(w=u[A]);return new Promise(function(R,y){var S=new Uint8Array(M),P=++d;w.pending+=p,w.requests[P]={resolve:R,reject:y},w.object.postMessage({id:P,count:p,size:_,source:S,mode:v,filter:x},[S.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(M){try{var v=new Uint8Array(_.count*_.size);l(M,M.exports[_.mode],v,_.count,_.size,_.source,M.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(x){self.postMessage({id:_.id,count:_.count,action:"reject",value:x})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,M,v,x){l(r,r.exports.meshopt_decodeVertexBuffer,p,_,M,v,r.exports[c[x]])},decodeIndexBuffer:function(p,_,M,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,_,M,v)},decodeIndexSequence:function(p,_,M,v){l(r,r.exports.meshopt_decodeIndexSequence,p,_,M,v)},decodeGltfBuffer:function(p,_,M,v,x,w){l(r,r.exports[h[x]],p,_,M,v,r.exports[c[w]])},decodeGltfBufferAsync:function(p,_,M,v,x){return u.length>0?b(p,_,M,h[v],c[x]):o.then(function(){var w=new Uint8Array(p*_);return l(r,r.exports[h[v]],w,p,_,M,r.exports[c[x]]),w})}}})();function v0(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}async function x0(i){let e=new Blob([i],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let s=new Image,r=URL.createObjectURL(e);s.src=r;try{await s.decode(),t=s}finally{URL.revokeObjectURL(r)}}let n=new Kt(t);return n.flipY=!1,n.wrapS=n.wrapT=ls,n.needsUpdate=!0,n}function _0(i,e){let{lo:t,span:n,stride:s,indices:r,count:o,bytes:a,type:l}=i,c=new Uint8Array(o*s),h=new Uint32Array(r);fr.decodeVertexBuffer(c,o,s,e(i.vb)),fr.decodeIndexBuffer(new Uint8Array(h.buffer),r,4,e(i.ib));let u=new Uint16Array(c.buffer),d=new Float32Array(o*3),f=l==="glacier"?new Uint16Array(o*2):new Uint8Array(o*a);for(let b=0,g=0;b<o;b++,g+=s){for(let p=0;p<3;p++)d[b*3+p]=t[p]+n[p]*u[(g>>1)+p]/65535;if(l==="glacier")f[2*b]=u[(g>>1)+3],f[2*b+1]=u[(g>>1)+4];else for(let p=0;p<a;p++)f[a*b+p]=c[g+6+p]}let m=new dt;if(m.setIndex(new At(o<=65534?new Uint16Array(h):h,1)),m.setAttribute("position",new At(d,3)),l==="glacier")m.setAttribute("uv",new At(f,2,!0));else if(l==="keeper"){let b=new Zs(f,8);m.setAttribute("dye",new ms(b,4,0)),m.setAttribute("bind",new ms(b,4,4))}else m.setAttribute("patina",new At(f,4));if(m.computeBoundingSphere(),m.name=i.tag,i.lod){let b=new Uint32Array(i.lod.count),g=new dt;fr.decodeIndexBuffer(new Uint8Array(b.buffer),b.length,4,e(i.lod.data)),g.setIndex(new At(o<=65534?new Uint16Array(b):b,1));for(let[p,_]of Object.entries(m.attributes))g.setAttribute(p,_);g.boundingSphere=m.boundingSphere,g.name=i.tag+" · distant",m.userData.distant=g}return m}async function y0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer()),n=new DataView(t.buffer).getUint32(0,!0)+4,s=JSON.parse(new TextDecoder().decode(t.subarray(4,n))),r=([l,c])=>t.subarray(n+l,n+l+c),o={},a=[];for(let l of s)l.type==="image"?a.push(x0(r(l.data)).then(c=>{c.name=l.tag,l.tag==="cloud"&&(c.wrapT=Nn),l.tag==="schist"&&(c.anisotropy=4),o[l.tag]=c})):l.type==="bytes"&&(o[l.tag]=r(l.data).slice());await fr.ready;for(let l=0;l<s.length;l++){let c=s[l];c.vb&&(o[c.tag]=_0(c,r))}return await Promise.all(a),o}var lo=()=>location.protocol==="file:"||globalThis.TIDEMARK_EMBEDDED===!0;async function M0([i,e,t],n){let s="./assets/"+i+".js",r="TIDEMARK_"+i,o;if(globalThis.TIDEMARK_EMBEDDED===!0)o=globalThis[r],delete globalThis[r];else if(lo()){let a=document.createElement("script");a.src=s;try{await new Promise((l,c)=>{a.onload=l,a.onerror=()=>c(Error("找不到山谷资源。请将离线包完整解压后再打开。")),document.head.append(a)}),o=globalThis[r]}finally{a.remove(),delete globalThis[r]}}else{let a=new AbortController,l,c=()=>{clearTimeout(l),l=setTimeout(()=>a.abort(),24e3)},h="";try{c();let d=await fetch(s+"?v="+t,{signal:a.signal});if(!d.ok)throw Error("暂时无法下载山谷资源，请稍后重试。");if(d.body){let f=d.body.getReader(),m=new TextDecoder;for(;;){let{done:b,value:g}=await f.read();if(b)break;c(),h+=m.decode(g,{stream:!0}),n(h.length)}h+=m.decode()}else h=await d.text()}finally{clearTimeout(l)}let u="globalThis."+r+'="';if(!h.startsWith(u)||h.length!==e)throw Error("山谷资源不完整，请检查网络后刷新页面。");o=h.slice(u.length,h.lastIndexOf('"'))}if(!o)throw Error("未能载入山谷资源，请重新解压离线包。");return n(e),y0(v0(o))}function hu(i,e){let t=i.reduce((s,r)=>s+r[1],0),n=new Map;return s=>async()=>{for(let r=0;;r++)try{return await M0(s,o=>{n.set(s,Math.max(n.get(s)||0,o));let a=0;for(let l of n.values())a+=l;e(a/t,a/1e6)})}catch(o){if(lo()||r>=1)throw o;await new Promise(a=>setTimeout(a,815))}}}async function uu(i){if(!("DecompressionStream"in globalThis))throw Error("浏览器太旧，请使用较新版的 Chrome、Safari、Firefox 或 Edge。");let e=lo()?[...dr.base.filter(([s])=>s==="valley"),...dr.detail]:dr.base,t=hu(e,(s,r)=>i(.074+.407*s,"正在载入群山　"+r.toFixed(1)+" MB")),n=await Promise.all(e.map(s=>t(s)()));return i(.55),Object.assign({},...n)}async function du(i,e,t=dr.detail){if(lo())return[];let n=[...t],s=[],r=hu(n,e);async function o(){for(;n.length;){let a=n.shift();try{let l=await r(a)();await new Promise(c=>requestAnimationFrame(c)),i(l)}catch(l){console.warn("未载入高清资源 "+a[0],l),s.push(a)}}}return await Promise.all([o(),o(),o()]),s}function fu(i){let e=i.shader(`
        varying vec3 vRay;
        void main(){
            vRay=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
            gl_Position=vec4(position.xy,1.,1.);
        }`,`
        varying vec3 vRay;
        vec3 heavens(vec3 ray) {
            float h=max(.0,ray.z);
            vec3 midday=mix(vec3(1.38,1.81,2.2),vec3(.132,.521,1.03),smoothstep(.0,.147,h));
            midday=mix(midday,vec3(.014,.22,.59),smoothstep(.087,.38,h));
            midday=mix(midday,vec3(.005,.069,.235),smoothstep(.25,.89,h));
            vec3 evening=mix(vec3(.813,.407,.335),vec3(.18,.17,.266),smoothstep(.0,.35,h));
            evening=mix(evening,vec3(.024,.048,.155),smoothstep(.235,.832,h));
            float glare=sat(dot(ray,normalize(vec3(.721,.98,.412))));
            float sun=sat(dot(ray,uSun));
            vec3 atm=mix(midday,evening,uLate);
            atm+=vec3(.82,.453,.206)*pow(sun,9.);
            atm+=mix(pow(glare,89.)*vec3(3.21,1.78,.723),vec3(2.94,1.349,.634)*pow(sun,34.),uLate);
            vec3 path=normalize(ray+vec3(.143*sin(uTime*.0097),.051*sin(uTime*.0061),0.)*h);
            vec2 uv=vec2(.5+atan(path.x,path.y)/(2.*PI),asin(sat(path.z))*2./PI);
            vec2 n=textureLod(uStone,uv*vec2(17.,6.)+vec2(.004,.0002)*uTime,1.).rg;
            vec3 layer=textureLod(uCloud,uv+(n-.5)*vec2(.0013,.0033),0.).rgb;
            float clear=1.-.91*smoothstep(.71,.92,ray.y)*(1.-smoothstep(.15,.43,abs(ray.x)));
            float a=layer.r*clear;
            float lit=sat(mix(layer.g,layer.b,uLate)/(layer.r+.004));
            vec3 shadow=mix(vec3(.39,.46,.644),vec3(.178,.137,.185),uLate);
            vec3 light=mix(vec3(2.64,2.28,1.94),vec3(1.94,.846,.442),uLate);
            vec3 cloud=mix(shadow,light,lit*(.7+lit*.37));
            cloud+=mix(vec3(1.82,.886,.245)*pow(glare,71.),vec3(2.,.84,.215)*pow(sun,32.),uLate);
            vec3 c=mix(atm,cloud,sat(a*1.14)*smoothstep(.045,.147,h));
            c+=pow(sun,382.)*vec3(3.6,2.4,1.18)*uLate;
            c+=smoothstep(.99969,.99975,sun)*vec3(12.,9.,6.)*(1.-a*.92);
            return c;
        }
        void main(){gl_FragColor=finish(heavens(normalize(vRay)));}
        `,{},{depthWrite:!1}),t=i.add(new Le(new Ft(2,2),e));t.frustumCulled=!1,t.renderOrder=500}function pu(i){let e=i.shader(`
        uniform mat4 uReflectMatrix;
        varying vec3 vPos;
        varying vec4 vReflect;
        void main(){
            vPos=vec3(position.xy+cameraPosition.xy,SEA);
            vReflect=uReflectMatrix*vec4(vPos,1.);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,`
        uniform sampler2D uReflection;
        uniform vec4 uWake;
        varying vec3 vPos;
        varying vec4 vReflect;
        void main(){
            vec3 eye=cameraPosition-vPos;
            float dist=length(eye);
            eye/=dist;
            vec2 p=vPos.xy;
            vec2 drift=vec2(uTime*.027,uTime*-.061);
            vec3 w1=texture2D(uStone,p*vec2(.015,.048)+drift*.41).rgb;
            vec3 w2=texture2D(uStone,p*vec2(.132,.345)-drift*.63).rgb;
            vec3 w3=texture2D(uStone,p*vec2(.47,.83)+drift*2.).rgb;
            vec2 waves=(w1.rg-.5)*.24+(w2.rg-.5)*.214+(w3.rg-.5)*.143;
            waves+=.027*sin(vec2(p.x*.317+p.y*.19+uTime*1.3,p.y*.86+p.x*.156-uTime*.89));
            waves*=mix(.98,.36,smoothstep(42.,895.,dist));
            vec3 n=normalize(vec3(waves,1.));
            vec2 uv=.5+.5*vReflect.xy/vReflect.w;
            vec2 q=uv+waves*vec2(.13,.41)*(.55+.45*sat(112./dist));
            vec3 reflected=texture2D(uReflection,clamp(q,vec2(.001),vec2(.999))).rgb;
            vec3 water=mix(vec3(.006,.137,.147),vec3(.014,.073,.102),sat(.21+dist*.0022+w1.g*.36));
            water=mix(water,vec3(.019,.046,.069),uLate);
            vec3 body=display(mist(vPos,water));
            float f=sat(dot(n,eye));
            float fresnel=(.127+.73*pow(1.-f,3.8))*(1.-smoothstep(1516.,6411.,dist));
            vec3 col=mix(body,reflected*vec3(.922,.97,.972),fresnel);
            vec2 wake=rotate2(-uWake.z)*(p-uWake.xy);
            float fromBow=9.6-wake.x;
            float fade=smoothstep(.03,4.,fromBow)*(1.-smoothstep(8.,65.,fromBow));
            float ridge=abs(wake.y)-min(fromBow*.591,2.1+fromBow*(.105+uWake.w*.184));
            float echo=abs(ridge+(1.1+1.32*sin(fromBow*.46))*(w1.g-.51));
            float crest=(1.-smoothstep(.072,.6+.041*max(0.,fromBow),echo));
            float ridges=sin(ridge*10.+w1.r*16.+fromBow*.644+uTime*4.68)*.318+.67;
            col+=vec3(.381,.497,.513)*fade*crest*ridges*(.19+w2.r)*max(.036,uWake.w);
            col*=.76+.24*smoothstep(.5,4.7,abs(wake.y)+max(-wake.x-10.,max(wake.x-8.1,0.)));
            vec3 horizon=mix(vec3(1.38,1.81,2.2),vec3(.813,.407,.335),uLate);
            float fog=smoothstep(3173.,12564.,dist);
            col=mix(col,display(horizon),fog);
            vec3 h=normalize(eye+uSun);
            float spec=sat(dot(n,h));
            vec3 solar=vec3(1.,.809,.504)*mix(.7,1.,uLate);
            col+=solar*(pow(spec,3740.)*1.67+pow(spec,296.)*.21)*(.45+uLate*.55);
            gl_FragColor=vec4(col+dither()*.006,1.);
        }`),t=i.add(new Le(new Ft(38500,38500),e),!1);t.frustumCulled=!1,t.renderOrder=70}function S0(i,e){let t=i.shader(`
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            vPos=(modelMatrix*vec4(position,1.)).xyz;
            vUv=uv;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,`
        varying vec3 vPos;
        varying vec2 vUv;
        uniform sampler2D uSnow;
        void main(){
            vec3 p=vPos;
            vec3 tex=texture2D(uSnow,vUv).rgb;
            float light=mix(tex.g,tex.b,uLate);
            vec3 q=texture2D(uStone,(p.xy*.45+p.z*vec2(.121,.33))*.008).rgb;
            float drift=smoothstep(.04,.93,tex.r+.514*(q.r-.5));
            vec3 snow=mix(vec3(.107,.112,.129),vec3(.967,1.,1.02),drift);
            vec3 ambient=mix(vec3(.197,.339,.606),vec3(.114,.112,.195),uLate);
            vec3 col=snow*(ambient+sunshine()*(light*.813))*(.51+.91*q.r);
            float slope=1.-smoothstep(395.,1320.,p.z);
            col=mix(col,vec3(.034,.079,.077)+col*.78,slope);
            gl_FragColor=paint(p,col);
        }`,{uSnow:{value:e.snow}});for(let n=0;n<9;n++){let s=i.add(new Le(e["snow"+n],t));if(n===5||n===6||n===1||n===4)for(let r of[-1.132,-2.31,1.3,2.682]){let o=i.add(new Le(s.geometry,t));o.rotation.z=r,o.position.y=1327,o.scale.setScalar(n===5?.77:.95),o.scale.z*=1+.18*Math.sin(r)}}}function It(i,e){let t=new ir;t.index=i.index;for(let[s,r]of Object.entries(i.attributes))t.setAttribute(s,r);let n=0;for(let[s,[r,o]]of Object.entries(e))t.setAttribute(s,new $s(o instanceof Float32Array?o:new Float32Array(o),r)),n=o.length/r;return t.instanceCount=n,t}function mu(i,e){let t=new Uint16Array(i.buffer),n=[],s=[];for(let r=0;r<i.length;r+=12){let o=r>>1,a=t[o]/11-3e3,l=t[o+1]/15,c=t[o+2]/104-100,h=i[r+6]*(e?.25:.14),u=i[r+7]*(e?.25:.14),d=i[r+8]*(e?1.125:.14),f=i[r+9]*Te/255,m=(i[r+11]/255-.5)*.5;n.push(a,l,c,e?f:i[r+10]%16),s.push(h,e?u:f,d,m)}return{origin:[4,n],growth:[4,s]}}var Zc=`
    varying vec3 vPos;
    varying vec3 vLight;
    #ifdef SMOOTHED
    varying vec3 vNormal;
    #endif
    void main() {
        vec3 p=vPos;
        vec3 n=faceNormal(p);
        #ifdef SMOOTHED
        n=normalize(vNormal+.216*n);
        #endif
        vec3 macro=mineral(p*vec3(.008,.008,.003),n);
        vec3 cracks=mineral(p*vec3(.044,.045,.0137),n);
        vec3 fine=mineral(p*.23,n);
        float strata=.5+.5*sin(p.z*1.52+macro.g*12.+cracks.r*4.);
        float f=(cracks.g*.528+cracks.r*.416+macro.g*.431+fine.r*.184+strata*.065);
        vec3 c=mix(vec3(.037,.045,.042),vec3(.32,.276,.198),sat(1.34*f-.621));
        float grass=smoothstep(.937,1.37,.594*n.z+.48*macro.r+.382*cracks.g+.36*fine.g);
        c=mix(c,mix(vec3(.014,.036,.012),vec3(.103,.111,.022),macro.g),grass);
        c*=.482+.75*cracks.r+.23*fine.b;
        float ao=.21+.79*vLight.x;
        float sun=.117+.844*mix(vLight.y,vLight.z,uLate);
        float cloud=smoothstep(.178,.737,.71*macro.g+.26*macro.r+.15);
        n=relief(p,n,macro.r*5.2+cracks.r*1.31+fine.r*.208);
        vec3 rgb=lightSurface(c,n,p,.0,ao,sun*cloud);
        float darken=mix(.37,1.,smoothstep(-86.,168.,p.z));
        rgb*=darken;
        gl_FragColor=paint(p,rgb);
    }`;function w0(i,e){let t=i.shader(`
        varying vec3 vPos;
        varying vec3 vLight;
        attribute vec4 patina;
        void main(){
            vPos=(modelMatrix*vec4(position,1.)).xyz;
            vLight=patina.rgb/255.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Zc);i.add(new Le(e.isles,t));let n=i.shader(`
        varying vec3 vPos;
        varying vec3 vLight;
        attribute vec4 origin,growth;
        void main(){
            vec3 p=position*growth.xyz;
            p.x+=growth.w*p.z;
            p.xy=rotate2(origin.w)*p.xy;
            vPos=origin.xyz+p;
            vLight=vec3(.51+.36*(1.+position.z),.49+.42*(1.+position.z),.9);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Zc),s=St(234),r=[],o=[],a=7;for(let h=0;h<3;h++)for(let u=0;u<a;u++){let d=u*Te/a+.117,f=(h===2?.385:.502)*s(.857,1.209),m=h===0?-1:h===1?s(-.081,-.024):s(-.028,.018);if(r.push(Math.cos(d)*f,Math.sin(d)*f,m),h===0)continue;let b=h*a+u,g=h*a+(u+1)%a;o.push(b-a,g-a,g,g,b,b-a),h===2&&u>0&&u<a-1&&o.push(h*a,b,g)}let l=new dt;l.setAttribute("position",new at(r,3)),l.setIndex(o);let c=i.add(new Le(It(l,mu(e.columns,!0)),n));c.frustumCulled=!1}var ho=`
    vec4 leafSample(vec2 coord) {
        vec4 sampleColor=texture2D(uPlants,coord);
        if(sampleColor.a<.32)discard;
        sampleColor.rgb=sampleColor.rgb*sampleColor.rgb;
        return sampleColor;
    }`;function gu(i,e){let t=i.shader(`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec2 vColor;
        attribute vec4 origin,growth;
        void main(){
            float id=origin.w;
            float scale=id<7.5?.762:.712;
            vec2 side=normalize((viewMatrix[0].xx*vec2(1.,.0)+vec2(0.,viewMatrix[1].x)));
            vPos=origin.xyz;
            float z=(position.y+.339)/scale;
            vPos.xy+=side*position.x*growth.x/scale+vec2(z*growth.w*growth.z,.0);
            vPos.z+=z*growth.z;
            vUv=(vec2(mod(id,6.),floor(id/6.))+(vec2(uv.x,1.-uv.y)-.5)*.989+.5)/6.;
            vColor=vec2(.65+.19*sin(growth.y)+.22*z,position.x);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,ho+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec2 vColor;
        void main(){
            vec3 green=leafSample(vUv).rgb;
            float lit=sat(.49+vColor.y*1.18);
            vec3 light=mix(vec3(.25,.39,.39),vec3(.14,.135,.17),uLate);
            light+=sunshine()*.35*lit*mix(.28,1.,smoothstep(-75.,219.,vPos.z));
            vec3 col=green*light*vColor.x;
            gl_FragColor=paint(vPos,col);
        }`),n=It(new Ft(1,1),e),s=i.add(new Le(n,t));return s.frustumCulled=!1,s.renderOrder=5,s}function bu(i,e){T0(i),S0(i,e),w0(i,e),gu(i,mu(e.forest,!1))}function T0(i){let e=i.shader(`
        varying vec3 vPos;
        varying vec3 vLight;
        varying vec3 vNormal;
        void main(){
            vPos=position;
            vNormal=normal;
            vLight=vec3(.78,.89,.86);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Zc,{},{defines:{SMOOTHED:1}}),t=i.shader(`
        varying vec3 vPos;
        varying vec3 vNormal;
        void main(){
            vPos=position;
            vNormal=normal;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,`
        varying vec3 vPos;
        varying vec3 vNormal;
        void main(){
            vec3 p=vPos;
            vec3 n=normalize(vNormal+.081*faceNormal(p));
            vec3 macro=mineral(p*.0056,n);
            vec3 rock=mineral(p*vec3(.019,.023,.009),n);
            n=relief(p,n,macro.r*14.+rock.r*5.7);
            float sun=sat(dot(n,uSun)*1.31);
            float coverage=p.z*.00137+n.z+rock.g*.51+macro.g*.57;
            float snow=smoothstep(2.04,2.38,coverage);
            float dark=smoothstep(.03,.94,n.z)*(1.-smoothstep(123.,721.,p.z));
            vec3 c=mix(vec3(.157,.17,.184),vec3(.022,.069,.051),dark);
            c=mix(c,vec3(.829,.86,.873),snow);
            c*=skyLight(n)+sun*sunshine()*.658;
            c*=.477+.68*rock.r+.438*macro.g;
            gl_FragColor=paint(p,c);
        }`),n=[[-832,-1427,2069,1048,734,.217],[1468,-1036,1719,1091,673,-.193],[1564,523,861,1784,516,.489],[-1493,644,941,1796,507,-.278],[3161,2150,1621,2595,961,.18],[-3260,1706,1613,2508,1066,-.256],[461,-2456,2542,1359,1437,-.015],[-2265,-1679,1993,1853,1569,.37],[-298,-336,521,258,263,.219],[173,-355,471,244,197,-.337],[363,64,174,382,218,.019],[-438,71,237,461,304,-.279],[-327,338,96,189,136,.367],[674,75,268,599,307,-.46],[1134,1365,463,749,456,.064],[-1208,1538,564,887,393,-.24]],s=[],r=[],o=St(7660);for(let[a,[l,c,h,u,d,f]]of n.entries()){let m=Math.cos(f),b=Math.sin(f),g=a<8?137:78,p=new Ft(2,2,g-1,g-1),_=p.attributes.position;for(let x=0;x<_.count;x++){let w=_.getX(x),A=_.getY(x),R=1-Math.sqrt(w*w+A*A),y=w*2.19+a*12.49+bt(w*3.18,A*3.89)*.317,S=A*2.51+17.81+bt(w*1.98+41,A*3.59)*.236,P=0,D=.56,U=1;for(let F=0;F<6;F++){let Y=bt(y*U+64.1*F,S*U);P+=D*(.59-Math.abs(Y)),U*=2.147,D*=.576}let V=d*(R*(.743+P*.776)+.124*vi(y*1.69,S*1.69)+.023*bt(y*12.261,S*7.962)-.118),z=l+w*h*m-A*u*b,H=c+w*h*b+A*u*m,G=V-Math.max(0,.075-R)*d*2.6-22;_.setXYZ(x,z,H,G)}let M=p.index.array,v=[];for(let x=0;x<M.length;x+=3){let w=Math.max(_.getZ(M[x]),_.getZ(M[x+1]),_.getZ(M[x+2]));if(w<-87||(v.push(M[x],M[x+1],M[x+2]),a<8||w>d*.87||o()>.269))continue;let A=M[x],R=M[x+1],y=M[x+2];if(_.getZ(A)<-74||Math.abs(_.getZ(R)-_.getZ(A))>Math.max(3,h*.043))continue;let S=o()<.73,P=S?o(8.7,22):o(6,13);s.push(_.getX(A),_.getY(A),_.getZ(A)-.36,Math.floor(o(S?0:8,S?8:16))),r.push(P*o(.83,1.14),o(0,Te),P,0)}p.setIndex(v),p.computeVertexNormals(),p.computeBoundingSphere(),i.add(new Le(p,a<8?t:e))}gu(i,{origin:[4,s],growth:[4,r]})}var uo=[.063,.168,.146,.49],fo=[.027,.058,.068,.51],po=[.724,.398,.109,.78],vu=[.704,.64,.501,.073],$c=[.505,.421,.317,.085],Qc=[.061,.061,.057,.12],el=[.007,.52,.436,.33],E0=[.062,.116,.017,0],tl=[1,.452,.129,.143],A0={meridian:[uo,fo,po,[.337,.428,.357,.33],el,tl,$c,vu,[.224,.199,.158,.09]],arches:[[.345,.361,.31,.076],[.151,.147,.122,.08],uo,po,$c,[.614,.014,.006,0],fo,Qc],gate:[[.13,.124,.103,.02],[.224,.181,.116,.022],[.298,.26,.206,.042],Qc,[.14,.089,.061,.02],uo,po,E0,el,$c,vu,fo,tl,[.563,.016,.005,0],[.143,.064,.022,.03],[.059,.024,.009,.01]],ship:[[.041,.019,.008,.063],[.006,.032,.054,.123],[.278,.089,.024,.138],po,[.035,.024,.017,0],[.217,.134,.078,0],[.115,.245,.212,.08],uo,[.88,.692,.408,0],[.636,.017,.007,0],[.801,.629,.391,0],tl,el,Qc,fo,[.548,.017,.007,0]]},R0=`
    attribute vec4 patina;
    varying vec3 vPos;
    varying vec3 vLocal;
    varying vec3 vBake;
    flat varying int vType;
    void main() {
        vec3 p=position;
        vLocal=p;
        #ifdef SHIP
        if(patina.x==9. || patina.x==8. || patina.x==10.){
            p.y+=sin(.56*p.x+.823*p.z+uTime*2.7)*.043;
        }
        #endif
        vPos=(modelMatrix*vec4(p,1.)).xyz;
        vType=int(patina.x+.5);
        vBake=patina.yzw/255.;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;function mo(i,e="gate",t=R0){let n=A0[e],s={[e.toUpperCase()]:1},r=new Float32Array(64);return n.forEach((a,l)=>r.set(a,4*l)),i.shader(t,Wt+`
        varying vec3 vPos;
        varying vec3 vLocal;
        varying vec3 vBake;
        flat varying int vType;
        uniform vec4 uPalette[16];
        void main(){
            vec3 p=vPos;
            vec3 n=faceNormal(p);
            vec4 swatch=uPalette[vType];
            vec3 base=swatch.rgb;
            float ao=.21+.79*vBake.r;
            float occ=mix(vBake.g,vBake.b,uLate);
            float sun=min(1.,.155+occ*1.173);
            float metal=swatch.a;
            vec3 emit=vec3(0.);
            #ifdef GATE
                vec3 rock=mineral(p*.66,n);
                vec3 micro=mineral(p*3.13,n);
                float moss=smoothstep(.57,.84,rock.g*.708+micro.r*.33+.28*n.z);
                float dust=rock.r*.7+micro.r*.51+micro.g*.36;
                float crack=smoothstep(.69,.94,dust);
                if(vType<5 || vType==9 || vType==10) {
                    base=mix(base,vec3(.497,.49,.413),crack*.21);
                    base=mix(base,vec3(.067,.098,.014),moss*.762);
                }
                base*=max(.181,dust*1.54-.203);
                sun=shade(p,n,sun);
                n=relief(p,n,(rock.r+.21*micro.r)*(.017-.012*metal));
                if(vType==8 || vType==12)emit=base*(.55+1.6*uLate);
            #elif defined(SHIP)
                vec3 grain=mineral(p*vec3(.11,.12,1.76),n);
                base*=.69+.67*grain.r;
                if(vType>=8 && vType<=10){
                    float through=sat(dot(-n,uSun));
                    if(vType==8){
                        vec2 c=vec2((vLocal.x+3.26)*1.063,(vLocal.z-12.14)*.922);
                        float radius=length(c);
                        float a=atan(c.y,c.x);
                        float needle=1.-smoothstep(.36,.428,abs(c.x+.115*c.y)+.109*abs(c.y));
                        float ink=max(needle,(1.-smoothstep(.141,.201,abs(radius-1.494))));
                        ink=max(ink,1.-smoothstep(.022,.056,abs(radius-1.93)));
                        ink=max(ink,step(.397,cos(32.*a))*(1.-smoothstep(.054,.119,abs(radius-1.793))));
                        ink=max(ink,1.-smoothstep(.085,.133,abs(radius-.449)));
                        vec2 seam=abs(fract(c*vec2(1.256,.46))-.5);
                        base=mix(base,vec3(.372,.016,.005),ink*.924);
                        base*=mix(.67,1.,smoothstep(.0,.036,min(seam.x,seam.y)));
                    }
                    emit=base*(.164+through*1.03)*mix(vec3(1.,.78,.6),vec3(1.,.396,.164),uLate);
                }
                if(vType==11 || vType==12)emit=base*2.;
                sun=shade(p,n,sun);
            #else
                float scale=.0123;
                #ifdef ARCHES
                    scale=.067;
                #endif
                vec3 grain=mineral(p*vec3(scale,scale,scale*.62),n);
                vec3 stain=mineral(p*vec3(scale*8.6,scale*8.6,scale*2.5),n);
                base*=max(.35,.25+.75*grain.g+.516*grain.r+.312*stain.r);
                #ifdef MERIDIAN
                    ao=min(1.,ao*1.17);
                    if(vType==4 || vType==5)emit=base*(1.15+uLate*2.);
                    if(vType==0)base=mix(base,dot(stain,vec3(.16,.29,.12))*vec3(.216,.268,.24),.4);
                    if(vType>=6)base*=1.24;
                #endif
                if(distance(cameraPosition,p)<180.)sun=shade(p,n,sun);
                n=relief(p,n,(grain.r+stain.r*.146)*.0046/scale);
            #endif
            vec3 result=lightSurface(base,n,p,metal,ao,sun)+emit;
            gl_FragColor=paint(p,result);
        }`,{uPalette:{value:r}},{defines:s})}function xu(i,e){let t=mo(i,"meridian"),n=mo(i),s=mo(i,"arches"),r=mo(i,"ship");for(let a of["foot","crown","spire"])i.add(new Le(e[a],t));i.add(new Le(e.arches,s)),i.add(new Le(e.gate,n),!1,!0);let o=i.add(new Le(e.ship,r),!0,!0);return o.position.set(60,428,-85.91),o.rotation.z=.47,{gate:n,ship:o,vessel:r}}var _u=[-2.065,11.86];var C0=[73,2385],qi=1042,ni=98,Xi=-6,ji=202,Es=i=>3e3-Math.sqrt(Math.max(0,716**2-(i-73)**2)),Xe=2,kt=-239,Ot=-212,Ye=1025,Dt=1089,pr=i=>-2.31+1.18*Math.cos(.365*(i-5.7))+.1*Math.sin(.95*i),Rn=[[-48,-59,10.3,12.58],[87.5,37.5,6.52,4.34],[102.1,182,6.52,-55.72]],tn=[{name:"旧岸山门",sub:"STRAND GATE",xy:_u,yaw:.016,pitch:.16},{name:"日晷台",sub:"THE SUN COURT",xy:[-46,-67],yaw:-.24,pitch:.261},{name:"西风回廊",sub:"WEST GALLERY",xy:[-72,49],yaw:-.38,pitch:.083},{name:"鸣钟草甸",sub:"THE BELFRY",xy:[88.16,29.75],yaw:-.062,pitch:.347},{name:"冷杉径",sub:"FIR PASS",xy:[-16,111],yaw:.35,pitch:-.072},{name:"旧灯岬",sub:"LANTERN CAPE",xy:[95.3,175.45],yaw:.911,pitch:.11},{name:"镜湖渡口",sub:"MIRROR QUAY",xy:[26,259],yaw:.04,pitch:.187},{name:"白石潮坛",sub:"THE OLD DATUM",xy:C0,yaw:.018,pitch:.234},{name:"悬潮仪",sub:"THE CROWN",xy:[ni+1.79,Es(ni)-20.9],yaw:-3.088,pitch:-.331}],P0=[[1.32,[[-44,-61],[-30,-50],[-24,-38],[-9,-33],[-6,-26],[-8,-18],[-3,-11],[pr(-7),-7],[pr(-5),-5]]],[.91,Array.from({length:28},(i,e)=>[pr(e-6),e-6])],[1.38,[[pr(20),20],[2,26],[4,32],[-3,42],[-14,46],[-20,51],[-22,59],[-14,69],[-3,73],[4,81],[8,87],[6,95],[-9,101],[-16,111],[-12,120],[1,127],[18,129],[25,137],[28,149],[23,154],[7,158],[-2,165],[-8,176],[-6,187],[1,193],[20,192],[31,204],[34,215],[24,223],[22,232],[26,244],[26,259]]],[1.04,[[-14,46],[-28,42],[-44,36],[-57,35],[-72,49],[-76,60],[-81,71],[-72,87],[-53,91],[-42,98],[-31,110],[-16,111]]],[1.12,[[-46,-67],[-53.44,-69.84],[-67,-64],[-81,-51],[-91,-34],[-102,-27],[-98,-6],[-85,15],[-76,24],[-72,49]]],[1.08,[[-81,71],[-82.51,77.64],[-93,85],[-89,102],[-85,123],[-68,131],[-55,131],[-33,139],[-9,123],[-12,120]]],[1.11,[[-46,-67],[-41,-76],[-16,-87],[11,-77],[25,-73],[43,-60],[51,-43],[65,-27],[72,-19],[83,-4],[86,18],[78,29]]],[1.02,[[pr(-5),-5],[15,-14],[29,-15],[46,-6],[53,12],[66,23],[78,29],[81.3,36.4],[80.99,44],[81,52],[70,60],[55,64],[37,79],[25,83],[8,87]]],[.83,[[4,32],[17,33],[34,26],[53,12]]],[1.15,[[70,60],[72,79],[82,98],[77,114],[84,131],[96,154],[95,175],[94.8,183],[96.2,189],[91,202],[77,208],[58,206],[44,216],[34,215]]],[1,[[28,149],[44,155],[57,167],[73,169],[82,162],[96,154]]],[.88,[[-8,176],[-24,177],[-39,172],[-47,179],[-53,193],[-45,206],[-33,216],[-18,231],[3,236],[22,232]]]];function I0(i,e=9){let t=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(n+2,i.length-1)];for(let l=0;l<e;l++){let c=l/e;t.push(r.map((h,u)=>h+.5*c*(o[u]-s[u]+c*(2*s[u]-5*h+4*o[u]-a[u]+c*(-s[u]+3*h-3*o[u]+a[u])))))}}return t.push(i.at(-1)),t}var Gn=P0.map(([i,e])=>[i,I0(e)]),As=[_u,...Gn[1][1].filter(([,i])=>i>12&&i<20),...Gn[2][1]];function D0(i){i.fill(10);for(let[e,t]of Gn)for(let n=1;n<t.length;n++){let[s,r]=t[n-1],[o,a]=t[n],l=o-s,c=a-r,h=ft(l,c);if(h<1e-6)continue;let u=e*7,d=Math.floor((Math.min(s,o)-kt-u)*Xe),f=Math.ceil((Math.max(s,o)-kt+u)*Xe),m=Math.floor((Math.min(r,a)-Ot-u)*Xe),b=Math.ceil((Math.max(r,a)-Ot+u)*Xe);for(let g=m;g<=b;g++){let p=g/Xe+Ot-r;for(let _=d;_<=f;_++){let M=_/Xe+kt-s,v=ze((l*M+c*p)/h),x=Math.sqrt(ft(M-v*l,p-v*c))/e,w=(g*Ye+_)*4;x<i[w+1]&&(i[w+1]=x)}}}}var Wi=[[-212,47],[-147,33],[-113,22],[-79,15.2],[-61,13.4],[-20,1.7],[-6,-1.03],[1,-1.53],[13.2,-1.55],[18,-2.61],[33,-10.05],[56,-18.95],[74,-25],[106,-32.84],[126,-37.4],[151,-49.3],[184,-65.91],[205,-75.1],[224,-81.22],[241,-84.4],[252,-85.17],[269,-88.71],[288,-92],[332,-98]];function L0(i){let e=0;for(;e+2<Wi.length&&i>Wi[e+1][0];)e++;let[t,n]=Wi[Math.max(0,e-1)],[s,r]=Wi[e],[o,a]=Wi[e+1],[l,c]=Wi[Math.min(e+2,Wi.length-1)],h=ze((i-s)/(o-s));return Se(r,a,be(0,1,h))+h*(1-h)*(o-s)*((1-h)*(a-n)/(o-t)-h*(c-r)/(l-s))}function Gt(i,e,t,n){let s=ze(1-ft(i/t,e/n));return s*s*(3-2*s)}function F0(i,e,t,n){let s=vi(.031*i+22,.039*e-72),r=vi(.215*i,.215*e-52),o=Gt(i+1.1,e-9.2,21,28),a=be(207,268,e),l=be(.41,2.25,n),c=t;c+=(1-a)*(4.68*s+1.9*bt(.089*i,.089*e)+.55*r+12.43*Gt(i+94,e-44,71,117)+17.5*Gt(i-99,e-44,71,95)-8.7*Gt(i+42,e-23,42,79)-9.75*Gt(i-33,e-50,36,98)+8.21*Gt(i-88,e-92,53,79)+9.4*Gt(i+50,e-132,41,53)+4.38*Gt(i-60,e-151,55,50)-8.1*Gt(i+47,e-198,39,68)+6.7*Gt(i-99,e-184,28,55)+29.82*Gt(i+137,e-4,38,122)+30*Gt(i-142,e+28,44,147)+24*Gt(i-19,e+128,142,40)+38*Gt(i+128,e+114,76,45)+32*Gt(i-126,e+110,79,75)-7.35*Gt(i+54,e+57,54,30)),c+=a*(.672*s+.29*r+Math.sin(.071*i-.16*e)*.803),c+=l*(.35*r+.192*bt(.498*i,.498*e))*(1-.84*a),c+=.051*bt(1.02*i,1.02*e),c=Se(c,12.58+.053*r,Gt(i+46,e+67,33,32)),c=Se(c,-3.95+.042*r,be(32,12,Math.sqrt(ft(i+76,e-64)))),c=Se(c,4.27+.063*r,be(29,9,Math.sqrt(ft(i-85,e-37)))),c=Se(c,-55.91+.056*r,be(24,8,Math.sqrt(ft(i-98,e-182)))),c=Se(c,-84.97-.158*(e-248)+.022*r,be(13,2,Math.abs(i-26))*be(230,245,e));let h=t+.075*Math.sin(e*.91+.5)+.086*Math.sin(i*.96+e*.3)+.239*be(.65,2.3,n*.91)+.093*r+.032*bt(i*1.65,e*1.65)+.189*Math.sin(e*.49+i*.46)*be(.64,2.64,n*.91)-.058*Math.pow(Math.max(i+.48,0),1.69)-.276*be(-.86,.29,i)-.128*be(12.31,15,e)+.27*be(-3.1,-5,i);c=Se(c,h,Math.min(1,o*1.32)),c-=.069*(1-l);let u=i+7.86*s,d=ft((u-.12*e)/198,(e-25+9.75*s)/244),f=be(.575,1.08,d),m=1-be(172,243,e)*be(113,28,Math.abs(i-26));c=Se(c,-113+5*r,f*m);let b=Math.min(i-kt,e-Ot,kt+(Ye-1)/Xe-i,Ot+(Dt-1)/Xe-e);return Se(-128,c,be(3,28,b))}function U0(i){let e=new Float32Array(Ye*Dt),t=new Float32Array(Ye*Dt);for(let[n,s]of Gn){let r=0,o=s.map(([a,l],c)=>{let[h,u]=s[Math.max(0,c-1)];r+=Math.sqrt(ft(a-h,l-u));let d=Math.round((a-kt)*Xe)+Math.round((l-Ot)*Xe)*Ye;return{x:a,y:l,s:r,h:i[d*4]}});for(let a=0;a<o.length;a++){let l=0,c=0,h=o[a];for(let u of o){if(Math.abs(u.s-h.s)>14)continue;let d=Math.exp(-.022*(u.s-h.s)**2);l+=d,c+=d*u.h}h.z=Math.max(et+1.6,c/l),h.x>19&&h.y>240&&(h.z=h.h)}for(let a=0;a<10;a++)for(let l=1;l<o.length;l++){let c=o[l-1],h=o[l],u=h.z-c.z,d=(h.s-c.s)*.513;if(Math.abs(u)<d)continue;let f=.5*(u-Math.sign(u)*d);c.z+=f,h.z-=f}for(let a=1;a<o.length;a++){let l=o[a-1],c=o[a],h=c.s-l.s,u=Math.max(1,Math.ceil(h/.89));for(let d=0;d<u;d++){let f=(d+.5)/u,m=Se(l.x,c.x,f),b=Se(l.y,c.y,f),g=Se(l.z,c.z,f),p=Math.round((m-kt)*Xe),_=Math.round((b-Ot)*Xe),M=Math.ceil(n*8);for(let v=_-M;v<=_+M;v++)for(let x=p-M;x<=p+M;x++){let w=ft(x/Xe+kt-m,v/Xe+Ot-b)/(n*n);if(w>=16)continue;let A=h/u*Math.exp(-w*.51),R=x+Ye*v;t[R]+=A*g,e[R]+=A}}}}for(let n=0;n<e.length;n++){if(!e[n])continue;let s=n*4,r=Math.floor(n/Ye)/Xe+Ot,o=n%Ye/Xe+kt,a=Gt(o,r-8,20,24),l=t[n]/e[n]+.067*bt(.51*o,.51*r);i[s]=Se(i[s],l,.901*be(4,.59,i[s+1])*(1-a))}}function yu(){let i=new Float32Array(Ye*Dt*4);D0(i);for(let s=0;s<Dt;s++){let r=s/Xe+Ot,o=L0(r);for(let a=0;a<Ye;a++){let l=(a+s*Ye)*4,c=a/Xe+kt;i[l]=F0(c,r,o,i[l+1]),i[l+2]=.5+.392*vi(.101*c+71,.137*r),i[l+3]=1}}U0(i);let e=new Float32Array(i);for(let s=0;s<14;s++){let r=s&1?e:i,o=s&1?i:e;for(let a=1;a<Dt-1;a++)for(let l=1;l<Ye-1;l++){let c=4*(l+a*Ye);if(r[c+1]>=6.1)continue;let h=be(6.1,.81,r[c+1])*(a>425&&a<462?.115:.866);o[c]=Se(r[c],.25*(r[c-4]+r[c+4]+r[c-Ye*4]+r[c+Ye*4]),h)}}function t(s,r,o=0){let a=ze((s-kt)*Xe,0,Ye-1.0001),l=ze((r-Ot)*Xe,0,Dt-1.0001),c=Math.floor(a),h=Math.floor(l),u=4*(c+h*Ye)+o,d=a-c,f=l-h;return Se(Se(i[u],i[u+4],d),Se(i[u+Ye*4],i[u+Ye*4+4],d),f)}function n(s,r,o=.5){return[(t(s+o,r)-t(s-o,r))/(2*o),(t(s,r+o)-t(s,r-o))/(2*o)]}for(let[s,r,o,a]of Rn){let l=Math.ceil((o+7)*Xe);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.round((s-kt)*Xe)+c,d=Math.round((r-Ot)*Xe)+h,f=Math.hypot(u/Xe+kt-s,d/Xe+Ot-r),m=(u+d*Ye)*4;i[m]=Se(i[m],a-.067,be(o+6,o+.46,f)),i[m+1]=Math.min(i[m+1],Math.max(0,f-o+.832))}}return{data:i,sample:t,gradient:n,road:(s,r)=>t(s,r,1),damp:(s,r)=>t(s,r,2)}}function N0(){let i=[],e=[];for(let s=0;s<6;s++){let a=function(l,c){Math.abs(l)===64&&(c&=-2),Math.abs(c)===64&&(l&=-2);let h=(c+64)*129+l+64;if(o.has(h))return o.get(h);let u=i.length/3;return o.set(h,u),i.push(l*r,c*r,r),u},r=2**s/Xe,o=new Map;for(let l=-64;l<64;l++)for(let c=-64;c<64;c++){if(s>0&&Math.max(Math.abs(c+.5),Math.abs(l+.5))<64*.5)continue;let h=a(c,l),u=a(c+1,l),d=a(c+1,l+1),f=a(c,l+1);h!==u&&u!==d&&e.push(h,u,d),h!==f&&f!==d&&e.push(h,d,f)}}let n=new dt;return n.setIndex(e),n.setAttribute("position",new at(i,3)),n}var nl=`
uniform highp sampler2D uLand;
const ivec2 bounds=ivec2(${Ye-1},${Dt-1});
const vec2 corner=vec2(${kt}.,${Ot}.);
const float freq=${Xe}.;
vec4 tap(ivec2 p) {
    return texelFetch(uLand,clamp(p,ivec2(0),bounds),0);
}
vec4 groundAt(vec2 xy) {
    vec2 g=(xy-corner)*freq;
    ivec2 k=ivec2(floor(g));
    vec2 f=fract(g);
    return mix(mix(tap(k),tap(k+ivec2(1,0)),f.x),mix(tap(k+ivec2(0,1)),tap(k+ivec2(1,1)),f.x),f.y);
}
`,Mu=nl+`
    uniform vec2 uCentre;
    varying vec3 vPos;
    varying vec3 vGrade;
    varying vec3 vNormal;
    void main(){
        vec2 xy=position.xy+uCentre;
        ivec2 k=ivec2((xy-corner)*freq+.5);
        vec4 t=tap(k);
        vPos=vec3(xy,t.x);
        vGrade=t.yzw;
        const ivec2 d=ivec2(1,0);
        vNormal=normalize(vec3(tap(k-d).x-tap(k+d).x,tap(k-d.yx).x-tap(k+d.yx).x,2./freq));
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;function Su(i,e){let t=new Fi(e.data,Ye,Dt,on,An);t.magFilter=t.minFilter=Lt,t.needsUpdate=!0;let n=new Qe;i.U.uLand={value:t},i.U.uCentre={value:n};let s=i.shader(Mu,Wt+`
        uniform float uAbsent;
        varying vec3 vPos;
        varying vec3 vGrade;
        varying vec3 vNormal;
        void main(){
            vec3 p=vPos;
            if(p.z<SEA-.1)discard;
            vec3 n=normalize(vNormal);
            vec2 uv=p.xy;
            float dist=length(p-cameraPosition);
            vec3 wide=texture2D(uStone,uv*.024).rgb;
            vec3 lichen=mineral(p*.176,n);
            vec3 soil=texture2D(uStone,uv*.477).rgb;
            vec3 grit=texture2D(uStone,uv*1.95).rgb;
            float edge=vGrade.x+lichen.r*.69+soil.g*.76+.22*grit.b-.852;
            float turf=smoothstep(.601,1.37,edge);
            float slope=smoothstep(.57,.846,n.z+.134*(lichen.r-.5));
            float damp=sat(vGrade.y*.71+.432*wide.g+.487*lichen.g-.268);
            float sand=(soil.r*.58+soil.g*.29+lichen.r*.276+grit.r*.453+grit.g*.39-.412);
            float pebble=smoothstep(.352,.841,soil.b+.263*(grit.g-.5));
            vec3 dirt=mix(vec3(.068,.036,.012),vec3(.269,.174,.085),sat(sand));
            dirt=mix(dirt,vec3(.228,.177,.138)*(.57+grit.r),pebble*.46)*max(.31,sand+.382);
            vec3 moss=mix(vec3(.202,.208,.032),vec3(.026,.079,.014),damp);
            moss*=max(.15,.16+.51*lichen.g+.52*soil.r+.34*grit.r);
            vec3 rock=mix(vec3(.042,.049,.043),vec3(.253,.225,.178),sat(lichen.r+wide.g-.49));
            rock*=.636*grit.r+.52*soil.r+.37*lichen.g+.261;
            vec3 b=mix(dirt,mix(rock,moss,slope),turf);
            float dry=smoothstep(SEA+.3,SEA+2.+wide.g+grit.r,p.z);
            b=mix(mix(rock,dirt,.522),b,dry);
            b*=.62+.38*smoothstep(SEA,SEA+.56,p.z);
            float h=mix(soil.r*.0067+pebble*.00135+grit.r*.001,
                lichen.r*.036+soil.r*.0069+grit.r*.0018,turf);
            float ao=mix(.88,.631,turf)*vGrade.z;
            float contact=length((p-uPlayer)*vec3(1.,.876,1.));
            ao*=mix(.391+.609*smoothstep(.023,.843,contact),1.,uAbsent);
            float sun=shade(p,n,hillside(p.xy)*(.87+.16*wide.r))*mix(.62,1.,vGrade.z);
            n=relief(p,n,h);
            vec3 col=lightSurface(b,n,p,.0,ao,sun);
            float surf=1.-smoothstep(SEA,SEA+.096+soil.g*.036,p.z);
            col+=vec3(.451,.746,.669)*surf*soil.g;
            gl_FragColor=paint(p,col);
        }`),r=i.shader(Mu,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),o=i.add(new Le(N0(),s),!0,r);return o.frustumCulled=!1,o.renderOrder=-50,function(a,l,c){n.set(Math.round(ze(a,-180,192)*Xe)/Xe,Math.round(ze(l,-165,269)*Xe)/Xe),o.visible=l<1160||c>800}}var xn=(i=0,e=0,t=0)=>new N(i,e,t),ii=(i,e,t)=>new wn().setFromEuler(new Tn(i,e,t,"ZYX")),mr=(i,e,t,n)=>i.makeRotationFromQuaternion(n).setPosition(t.clone().sub(e.clone().applyQuaternion(n)));function go(i,e,t,n,s){let r=t.clone().sub(e),o=s.clone().sub(n),a=o.length()/r.length(),l=new wn().setFromUnitVectors(r.normalize(),o.normalize());i.makeRotationFromQuaternion(l);let c=r.clone().applyQuaternion(l).multiplyScalar(a-1),h=i.elements;for(let u=0;u<3;u++){let d=r.getComponent(u);h[u*4]+=c.x*d,h[u*4+1]+=c.y*d,h[u*4+2]+=c.z*d}i.setPosition(n.clone().sub(e.clone().applyMatrix4(i)))}var il=xn(-.027,.004,.909),wu=xn(-.008,.018,1.48),Tu=xn(.448,.236,1.313),Eu=[-1,1].map(i=>({s:i,hip:xn(.08*i-.027,.004,.909),knee:xn(.118*i,i>0?.167:-.012,.527),ankle:xn(i>0?.141:-.117,i>0?.137:-.086,i>0?.097:.096),shoulder:xn(.183*i-.011,.004,1.376),elbow:i>0?xn(.285,.036,1.106):xn(-.258,-.052,1.075),wrist:i>0?xn(.397,.182,1.29):xn(-.232,.016,.851)}));function k0(i,e,t){let n=Se(.59,.329,e),s=t*n*Se(.48,.39,e),r=s-n*t,o,a,l;if(i<n){let c=i/n;o=s-i*t;let h=be(.52,1,c);a=.023*(1-be(0,.27,c))+h*Se(.122,.182,e),l=Se(.197,.068,e)*(1-be(0,.27,c))-h*Se(.681,.996,e)}else{let c=(i-n)/(1-n),h=be(.05,.926,c);o=Se(r,s,h)-.074*Math.sin(c*Te)*(1+e);let u=Math.sin(Math.PI*c);a=Se(Se(.122,.182,e),.023,h)+Math.pow(u,1.51)*(.067+e*.284)*(.97+.384*Math.sin(Te*c)),l=Se(-Se(.681,.996,e),Se(.197,.068,e),be(.19,.769,c))-(.276+.34*e)*Math.sin(Math.PI*be(0,.68,c))}return{y:o,lift:a,roll:l}}var bo=class{constructor(){this.bones=Array.from({length:14},()=>new yt),this.phase=.08,this.amount=0,this.run=0,this.step=0}pose(e,t,n,s){let{yaw:r,speed:o,position:a}=n,l=this.bones,c=be(.03,.93,o),h=this.amount=qt(this.amount,c,17,t),u=this.run=qt(this.run,be(2.2,5.51,o),13,t),d=Se(1.452,3.338,u),f=o*t/d;this.phase=(this.phase+f)%1;let m=this.phase,b=Te*m,g=Math.cos(b-.176)*h,p=Math.cos(2*b)*h,_=.5*Math.sin(2.119*e)+.18*Math.sin(e*3.612),M=ze(n.turn||0,-3.3,3.3)*h,v=n.lift||0,x=ze((n.slope||0)*h,-.48,.57),w=-g*Se(.112,.209,u),A=Math.sin(b-.13)*.045*h,R=ii(-.026*h,A,w),y=xn(.019*h-.041*Math.sin(b)*h,.013*h,.009*_);y.z-=h*Se(.062,.073,u)+.018*Math.abs(x),y.z+=Se(-.033,.056,u)*p+.017*u*Math.cos(2*b+1.31);let S=il.clone().add(y);mr(l[0],il,S,R);let P=-.031*h-.192*u-.276*x-.049*v,D=g*(.122+.101*u)+.026*Math.sin(.94*e)*(1-h),U=-.045*Math.sin(b+.27)*h+.042*M,V=ii(P-.012*_,U,D);mr(l[1],il,S,V);let z=.105*Math.sin(.731*e+.87)*Math.cos(.219*e),H=ii(-.143*h+.104*x+.019*Math.sin(1.15*e)-.027*(1-h),.34*U+.022*Math.sin(1.09*e),h*.247+z*(1-.79*h)-.063*M);mr(l[2],wu,wu.clone().applyMatrix4(l[1]),H);let G=Math.cos(r),F=Math.sin(r),Y=(Ne,Ee)=>ze(s(a.x+Ne*G+Ee*F,a.y-Ne*F+Ee*G)-a.z,-.31,.31),J=0;for(let Ne=0;Ne<2;Ne++){let Ee=Eu[Ne],je=Ee.s,j=(m+.5*Ne)%1;j<f&&(J=je);let Z=k0(j,u,d),ce=Ee.hip.clone().applyMatrix4(l[0]),fe=Ee.ankle.clone();fe.x=Se(fe.x,(.099-.039*u)*je,h),fe.y=Se(fe.y,Z.y,h)-v*(Ne?.039:.23);let ye=Y(fe.x,fe.y),Ve=ze((Y(fe.x,fe.y+.145)-Y(fe.x,fe.y-.092))/.237,-.66,.66);fe.z+=Se(ye,Z.lift+.791*ye,h)+v*(Ne?.193:.105);let ht=fe.clone().sub(ce),C=ht.length(),Ce=Ee.knee.distanceTo(Ee.hip),ge=Ee.knee.distanceTo(Ee.ankle);C>Ce+ge+.054&&(fe.z+=.628*(C-Ce-ge-.054),ht=fe.clone().sub(ce),C=ht.length()),ht.normalize();let ue=xn(.128*je,1,0);ue.addScaledVector(ht,-ue.dot(ht)).normalize();let me=(C*C+Ce*Ce-ge*ge)/(2*C),tt=ce.clone().addScaledVector(ht,me).addScaledVector(ue,Math.sqrt(Math.max(52e-5,Ce*Ce-me*me))),ve=Ne*3+3;go(l[ve],Ee.hip,Ee.knee,ce,tt),go(l[ve+1],Ee.knee,Ee.ankle,tt,fe);let Ge=Z.roll*h+Ve*(1-.72*Math.min(1,Z.lift*4))-.37*v;mr(l[ve+2],Ee.ankle,fe,ii(Ge,0,-.071*je))}for(let Ne=0;Ne<2;Ne++){let Ee=Eu[Ne],je=Ee.shoulder.clone().applyMatrix4(l[1]),j,Z;if(Ne===0){let Ve=-Math.cos(b-.417)*h*(.403+u*.348);j=ii(Ve-.181*u+P*.46,-.085*v-.026*h,.13*h),Z=ii(Ve+.238*h+.693*u+P,.042*h,.084*h)}else{let Ve=Math.cos(b-.47)*h;j=ii(.293*Ve-.192*u+.03*_,.064*u,.014*h),Z=ii(.025*h+.126*Ve+.104*u,.018*_,-.21*u)}let ce=Ee.elbow.clone().sub(Ee.shoulder).applyQuaternion(j).add(je),fe=Ee.wrist.clone().sub(Ee.elbow).applyQuaternion(Z).add(ce),ye=9+Ne*2;go(l[ye],Ee.shoulder,Ee.elbow,je,ce),go(l[ye+1],Ee.elbow,Ee.wrist,ce,fe)}let se=Tu.clone().applyMatrix4(l[12]),_e=-.413*h-.489*u+.142*g-.175*x-.15*v;mr(l[13],Tu,se,ii(_e-.013*Math.sin(1.71*e),-.011-.082*h-.026*Math.sin(2.64*e),-.11*g)),this.step=J}};var Au=`
    attribute vec4 bind,dye;
    uniform mat4 uBones[14];
    uniform vec3 uStride;
    varying vec3 vPos,vNormal,vCloth;
    flat varying int vType;
    void main() {
        vec3 p=position;
        float speed=uStride.x,run=uStride.y,turn=uStride.z;
        if(bind.w==1.){
            float edge=1.-smoothstep(.66,.93,p.z);
            float rear=smoothstep(-.156,.119,p.y);
            p.y+=mix(-.084,.136,rear)*edge*speed;
            p.x+=sign(p.x)*speed*.028*edge;
        }
        if(bind.w==2.){
            float l=sat((1.474-p.z)*.961);
            float travel=l*l*(.45+.55*speed);
            float wave=sin(uTime*5.36-l*7.42+p.x*4.74);
            float tremor=cos(uTime*9.24-l*12.01+6.11*p.x);
            p.x+=l*l*(.086*wave+.215*speed+.142*run-turn*.061)
                +.026*l*tremor-.048*l*sin(uTime*1.67);
            p.y+=travel*(.128*wave-.316*speed-.28*run-.054*tremor);
            p.z+=l*l*(.072*wave+.141*speed+.274*run+.035*tremor);
        }
        if(bind.w==3.){
            float l=sat((-p.x-.221)*1.32);
            float flutter=sin(uTime*6.37-l*6.7+p.z*2.);
            p.x+=l*(.186*speed+.244*run+.056*flutter-.032*turn);
            p.z+=l*(.106*flutter+.122*speed);
            p.y+=l*(.124*flutter-.376*speed-.31*run);
        }
        if(bind.w==5.){
            float fall=1.-smoothstep(1.38,1.56,p.z);
            p.x-=fall*.024*sin(uTime*4.1+p.z*27.);
            p.y-=fall*speed*.048;
        }
        mat4 A=uBones[int(bind.x+.5)];
        mat4 B=uBones[int(bind.y+.5)];
        float w=bind.z/255.;
        mat4 skin=modelMatrix*(A*(1.-w)+B*w);
        vCloth=position;
        vPos=(skin*vec4(p,1.)).xyz;
        vNormal=mat3(skin)*(dye.yzw/127.5-1.);
        vType=int(dye.x+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,O0=[[.059,.019,.008,.066],[.176,.068,.018,.193],[.013,.044,.069,.061],[.134,.089,.059,.013],[.559,.376,.192,.025],[.026,.006,.003,.091],[.341,.124,.058,.013],[.49,.011,.003,.041],[.124,.003,.002,.031],[.813,.371,.073,.773],[.003,.336,.274,.388],[.916,.51,.144,.681],[.079,.099,.108,.63],[.021,.096,.083,.46],[.008,.016,.019,.34]].flat();function Ru(i,e){let t=new bo,n=new N,s={uBones:{value:t.bones},uStride:{value:n},uDye:{value:new Float32Array(O0)}},r=i.shader(Au,Wt+`
        uniform vec4 uDye[15];
        varying vec3 vPos,vNormal,vCloth;
        flat varying int vType;
        void main(){
            int id=vType;
            vec3 p=vPos;
            // Fade only at the hard camera stop, keeping the model and
            // its shadow intact while passing close to a pillar.
            float arm=distance(uPlayer+vec3(0.,0.,1.34),cameraPosition);
            if(arm<1.53 && smoothstep(.78,1.53,arm)<dither()+.5)discard;
            vec3 view=normalize(cameraPosition-p);
            vec3 n=normalize(vNormal);
            if(dot(n,view)<0.)n=-n;
            vec3 face=faceNormal(p);
            if(id==7 || id==8 || id==11)n=normalize(n*.61+face*.39);
            else n=normalize(n*.81+face*.19);
            vec4 swatch=uDye[id];
            vec3 col=swatch.rgb;
            float metal=swatch.w;
            vec2 uv=vec2(vCloth.x+.433*vCloth.y,vCloth.z+.4*vCloth.y);
            vec3 grain=texture2D(uStone,uv*4.21).rgb;
            float ao=.59+.41*smoothstep(-.043,.693,vCloth.z);
            ao*=.86+.23*n.z;
            float sun=shade(p,n,1.);
            col*=.684+.312*grain.g+.334*grain.r;
            vec3 light=lightSurface(col,n,p,metal,ao,sun);
            float rim=pow(1.-sat(dot(view,n)),2.);
            if(id==7 || id==8) {
                light+=col*vec3(.69,.44,.28)*abs(dot(n,uSun))*(.64+.36*sun);
                light+=rim*vec3(.244,.081,.036)*(.51+.49*sun);
            }
            if(id==5)light+=rim*.026*vec3(1.,.693,.441);
            if(id==9 || id==11)light+=rim*col*.254;
            if(id==10)light+=col*(1.9+.43*sin(uTime*2.7));
            gl_FragColor=paint(p,light);
        }`,s),o=i.shader(Au,"void main(){gl_FragColor=vec4(0.);}",s,{colorWrite:!1}),a=i.add(new Le(e.keeper,r),!0,o);a.name="守潮人",a.geometry.boundingSphere.radius=1.89;function l(c,h,u,d){return a.position.copy(u.position),a.rotation.z=-u.yaw,t.pose(c,h,u,d),n.set(t.amount,t.run,Math.min(3,Math.max(-3,u.turn||0))),t.step}return{mesh:a,update:l,rig:t}}var nn=-84.64,yo=-82.45,sl=73,rl=2424,al=55,z0=270,ol=2352,Rs=6,Cu=(i,e)=>i+1024+8192*e;function cl(i,e){if(e<1e3){for(let[t,n,s,r]of Rn)if((i-t)**2+(e-n)**2<s*s)return r;if(e>=244&&e<=z0&&Math.abs(i-26)<=(e>=261?5.8:2.33))return nn}else if(e>2330){if(Math.hypot(i-sl,e-rl)<al||Math.abs(i-73)<3.6&&e>=ol&&e<=2383)return yo}else if(e>2247){for(let t of[ni,Xi,ji])if(Math.hypot(i-t,e-Es(t))<(t===ni?23:13.5))return qi;if(i>=Xi&&i<=ji&&Math.abs(e-Es(i))<3.86)return qi}return et-72}var B0=(i,e,t)=>Math.max(i.sample(e,t),cl(e,t)),vo=class{constructor(e){this.land=e,this.cells=new Map,this.floor=(t,n)=>B0(e,t,n),this.box(-7.327,15.46,2.739,16.98,.001,5.51),this.disk(-5.96,12.41,.532,2.08),this.disk(-5.58,15.91,.533,1.26)}add(e,t){let{x:n,y:s}=e;for(let r=Math.floor((n-t-.85)/Rs);r<=Math.floor((n+t+.85)/Rs);r++)for(let o=Math.floor((s-t-.85)/Rs);o<=Math.floor((s+t+.85)/Rs);o++){let a=Cu(r,o);this.cells.has(a)||this.cells.set(a,[]),this.cells.get(a).push(e)}}disk(e,t,n,s=this.floor(e,t)+2.5){this.add({x:e,y:t,r:n,z:s},n)}box(e,t,n,s,r=0,o=this.floor(e,t)+5){this.add({x:e,y:t,w:n*.5,h:s*.5,c:Math.cos(r),s:Math.sin(r),z:o},Math.hypot(n,s)*.5)}resolve(e,t,n,s,r=!1){for(let o=0;o<(r?1:3);o++){let a=this.cells.get(Cu(Math.floor(e/Rs),Math.floor(t/Rs)));if(!a)break;let l=!1;for(let c of a){if(n>c.z+(r?.11:0))continue;let h=e-c.x,u=t-c.y;if(c.r){let d=h*h+u*u,f=c.r+s;if(d>=f*f)continue;if(r)return!0;if(d<1e-10)e=c.x+f;else{let m=f/Math.sqrt(d);e=c.x+h*m,t=c.y+u*m}}else{let d=c.c*h+c.s*u,f=c.c*u-c.s*h,m=c.w+s-Math.abs(d),b=c.h+s-Math.abs(f);if(m<=0||b<=0)continue;if(r)return!0;let g=m<b?m*Math.sign(d||1):b*Math.sign(f||1);e+=m<b?c.c*g:-c.s*g,t+=m<b?c.s*g:c.c*g}l=!0}if(!l)break}return r?!1:[e,t]}ray(e,t){let n=e.distanceTo(t),s=Math.ceil(n/.128);for(let r=1;r<=s;r++){let o=r/s,a=Se(e.x,t.x,o),l=Se(e.y,t.y,o),c=Se(e.z,t.z,o);if(c<Math.max(et,this.floor(a,l))+.23||this.resolve(a,l,c,.228,!0))return Math.max(.22,(r-1)/s*n)}return n}allowed(e,t,n){let s=this.floor(e,t);return s>=et+.012&&Math.abs(n-s)<.331}slide(e,t,n){let{x:s,y:r}=e,o=this.floor(s,r),[a,l]=this.resolve(s+t,r+n,o+.246,.267);if(!this.allowed(a,l,o))if(this.allowed(a,r,o))l=r;else if(this.allowed(s,l,o))a=s;else return;let c=Math.hypot(a-s,l-r);if(c<1e-7)return;if(Math.abs(this.floor(a,l)-o)/c>1.45&&this.land.road(a,l)>1.24&&this.floor(a,l)>o){let[u,d]=this.land.gradient(a,l),f=u*u+d*d;if(f>1.53){let m=((a-s)*u+(l-r)*d)/f;if(m>0&&(a-=u*m,l-=d*m,!this.allowed(a,l,o)))return}}e.x=a,e.y=l}},xo=class{constructor(e){this.world=e,this.position=new N,this.velocity=new Qe,this.travel=0,this.warp(0)}warp(e){let{xy:t,yaw:n}=tn[e],[s,r]=t;this.position.set(s,r,this.world.floor(s,r)+.014),this.yaw=e?n:.225,this.speed=this.slope=this.turn=this.lift=0,this.air=0,this.jumping=!1,this.velocity.set(0,0)}move(e,t,n){let{x:s,y:r,fast:o}=e,a=ze(Math.hypot(s,r)),l=a>.047,c=a*(o?5.96:2.046);e.jump&&!this.jumping&&(this.jumping=!0,this.air=5.39);let h=l?t+Math.atan2(s,r):this.yaw,u=Vn(h-this.yaw),d=this.jumping?7:13.6,f=ze(u*d,-10.93,10.93);this.turn=qt(this.turn,f,8.52,n),this.yaw=Vn(this.yaw+f*n);let m=this.jumping?3.5:l?11.2:17.27,g=c*(1-.38*ze(Math.abs(u)/Math.PI))/Math.sqrt(1+.82*this.slope**2);this.velocity.x=qt(this.velocity.x,Math.sin(h)*g,m,n),this.velocity.y=qt(this.velocity.y,Math.cos(h)*g,m,n);let p=this.position,_=p.x,M=p.y,v=this.world.floor(_,M),x=Math.max(1,Math.ceil(n*120));if(this.velocity.lengthSq()>4e-6)for(let R=0;R<x;R++)this.world.slide(p,this.velocity.x*n/x,this.velocity.y*n/x);let w=Math.hypot(p.x-_,p.y-M),A=this.world.floor(p.x,p.y);this.travel+=w,this.slope=qt(this.slope,w>25e-5?ze((A-v)/w,-1,1):0,11,n),this.speed=qt(this.speed,n>0?Math.min(6.65,w/n):0,28,n),this.jumping&&(this.air-=15.75*n,this.lift+=this.air*n+v-A,this.lift<0&&(this.lift=0,this.jumping=!1)),p.z=A+.014+this.lift}},_o=class{constructor(e,t){this.camera=e,this.player=t,this.world=t.world,this.target=new N,this.eye=new N,this.pan=0,this.focus=new N,this.warp(0)}warp(e){let t=tn[e];this.yaw=t.yaw,this.pitch=e?t.pitch:-.109,this.zoom=4.67,this.opening=e===0?0:1,this.engaged=!!e,this.arm=20,this.rise=0,this.dip=0,this.smoothZ=this.player.position.z,this.update(0,{},!0)}orbit(e,t){this.pan++,this.engaged=!0,this.yaw=Vn(this.yaw+e),this.pitch=ze(this.pitch+t,-1.048,1.236)}dolly(e){this.engaged=!0,this.zoom=ze(this.zoom*Math.exp(e),1.655,11.38)}centre(){this.engaged=!0,this.yaw=this.player.yaw,this.pitch=-.142,this.zoom=4.67}update(e,t={},n=!1){(t.x||t.y||t.jump)&&(this.engaged=!0),this.engaged&&(this.opening=Math.min(1,this.opening+e*.918));let s=this.camera,r=this.player.position,o=be(0,1,this.opening),a=be(2,5.7,this.player.speed),l=ze(Math.atan(.69364/s.aspect)*360/Math.PI,35,73),c=be(1.59,.66,s.aspect);s.fov=Se(l,53.42+c*9.24+a*3.1,o),s.updateProjectionMatrix();let h=this.yaw,u=this.world.floor(r.x,r.y),d=this.world.floor(r.x+Math.sin(h)*3,r.y+Math.cos(h)*3),f=ze((u-d-.22)/3)*be(.39,-.08,this.pitch),m=Math.abs(d-u)<5&&u<500?Math.min(.307,f*.497):0;this.dip=n?m:qt(this.dip,m,5.46,e);let b=this.pitch-this.dip,g=ze(.39+a*.16,.28,.654)*this.zoom/4.67*(1-c*.82);this.smoothZ=n?r.z:qt(this.smoothZ,r.z,16,e),this.target.set(r.x+g*Math.cos(h),r.y-g*Math.sin(h),Math.max(r.z+.951,this.smoothZ+1.566+.18*a));let p=this.zoom*(1+.112*c);this.eye.set(Math.sin(h)*Math.cos(b),Math.cos(h)*Math.cos(b),Math.sin(b)),this.eye.multiplyScalar(-p).add(this.target);let _=0;for(let A=1;A<=9;A++){let R=A/9,y=Se(r.x,this.eye.x,R),S=Se(r.y,this.eye.y,R),P=Math.max(this.world.floor(y,S),et);_=Math.max(_,(P+.58-Se(r.z+1.344,this.eye.z,R))/R)}_=Math.min(_,p*.79),this.rise=n?_:Math.max(_,qt(this.rise,_,7.86,e)),this.eye.z+=this.rise;let M=.159+c*.196;o<1&&(this.eye.lerp(new N(-.171,.11,-.052),1-o),this.target.lerp(new N(-.171+12*Math.sin(.01588),.11+12*Math.cos(.01588),-.052+12*Math.tan(M)),1-o)),this.focus.copy(r),this.focus.z+=1.344;let v=this.world.ray(this.focus,this.eye);this.engaged||(v=20),this.arm=n?v:Math.min(v,qt(this.arm,v,9.76,e));let x=this.eye.distanceTo(this.focus),w=ze(this.arm/Math.max(1e-4,x));if(s.position.lerpVectors(this.focus,this.eye,w),s.position.z=Math.max(s.position.z,this.world.floor(s.position.x,s.position.y)+.18,et+.28),w>=.999)s.lookAt(this.target);else{let A=this.target.sub(this.eye).normalize(),R=s.position.clone().add(A);s.lookAt(R)}}};var ll={KeyM:"map",KeyP:"photo",KeyT:"light",KeyH:"hide",KeyR:"centre",KeyF:"use",Escape:"escape",Digit1:"gate",KeyV:"audio",KeyC:"run",KeyK:"help",KeyJ:"shot",KeyG:"guide"},V0=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyQ","KeyE","ShiftLeft","ShiftRight","Space"]);function Pu(i,e,t){let n=new Set,s=new Set,r=null,o=null,a=0,l=0,c=!1,h=!1,u=document.getElementById("touch"),d=document.getElementById("stick"),f=document.getElementById("thumb"),m=new Map,b=x=>{x==="run"&&(h=!h,document.body.classList.toggle("running",h)),t(x,h)},g=()=>{o=null,a=l=0,f&&(f.style.transform=""),d?.classList.remove("moving")};function p(){n.clear(),g(),m.clear(),s.clear(),r=null,c=!1}window.addEventListener("blur",p),document.addEventListener("visibilitychange",p),window.addEventListener("keydown",x=>{x.metaKey||x.altKey||x.ctrlKey||document.querySelector("dialog[open]")&&!["Escape","KeyM","KeyK"].includes(x.code)||x.code==="Space"&&x.target.tagName==="BUTTON"&&x.target.matches(":focus-visible")||!V0.has(x.code)&&!ll[x.code]||(x.preventDefault(),!x.repeat&&(ll[x.code]?b(ll[x.code]):x.code==="Space"?c=!0:n.add(x.code)))}),window.addEventListener("keyup",x=>n.delete(x.code)),i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.pointerType==="touch"&&document.body.classList.add("touch"),i.focus({preventScroll:!0}),i.setPointerCapture(x.pointerId),m.set(x.pointerId,[x.clientX,x.clientY]),r=x.pointerId,i.classList.add("turn")}),i.addEventListener("pointermove",x=>{let w=m.get(x.pointerId);if(!w)return;let A=x.clientX,R=x.clientY;if(m.size===2){let y=[...m.values()].find(D=>D!==w),S=Math.hypot(w[0]-y[0],w[1]-y[1]),P=Math.hypot(A-y[0],R-y[1]);S>12&&P>12&&e.dolly(Math.log(S/P))}else if(r===x.pointerId){let y=(x.pointerType==="mouse"?3.76:4.54)/Math.max(470,Math.min(innerWidth,innerHeight*1.52));e.orbit((A-w[0])*y,(w[1]-R)*y*.765)}w[0]=A,w[1]=R});function _(x){m.delete(x.pointerId),x.pointerId===r&&(r=m.keys().next().value),m.size||i.classList.remove("turn")}for(let x of["pointerup","lostpointercapture","pointercancel"])i.addEventListener(x,_);i.addEventListener("wheel",x=>{x.preventDefault(),e.dolly(ze(x.deltaY*.00139,-.29,.29))},{passive:!1});function M(x){if(o!==x.pointerId)return;let w=d.getBoundingClientRect(),A=w.width*.36,R=(x.clientX-w.x-w.width*.5)/A,y=(x.clientY-w.y-w.height*.5)/A,S=Math.max(1,Math.hypot(R,y));a=R/S,l=-y/S,f.style.transform="translate("+a*A+"px,"+-l*A+"px)"}if(u&&d){document.querySelector('[data-action="run"]').addEventListener("click",()=>b("run")),(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0)&&document.body.classList.add("touch"),d.addEventListener("pointerdown",x=>{x.preventDefault(),d.setPointerCapture(x.pointerId),d.classList.add("moving"),o=x.pointerId,M(x)}),d.addEventListener("pointermove",M);for(let x of["pointerup","lostpointercapture","pointercancel"])d.addEventListener(x,w=>{o===w.pointerId&&g()});for(let x of document.querySelectorAll("[data-hold]")){let w=x.dataset.hold;x.addEventListener("pointerdown",A=>{A.preventDefault(),x.setPointerCapture(A.pointerId),w==="jump"?c=!0:s.add(w)});for(let A of["pointerup","lostpointercapture","pointercancel"])x.addEventListener(A,()=>s.delete(w))}}function v(x){let w=(D,U)=>n.has(D)||n.has(U)?1:0,A=w("KeyD","ArrowRight")-w("KeyA","ArrowLeft")+a,R=w("KeyW","ArrowUp")-w("KeyS","ArrowDown")+l,y=w("KeyE")-w("KeyQ");y&&e.orbit(y*x*1.953,0);let S=h||n.has("ShiftLeft")||n.has("ShiftRight")||s.has("dash"),P={x:Math.abs(A)<.06?0:A,y:Math.abs(R)<.06?0:R,fast:S,jump:c};return c=!1,P}return{clear:p,poll:v,handleAction:b}}var Mo=[],Cs=0;for(let i=1;i<As.length;i++){let[e,t]=As[i-1],[n,s]=As[i],r=Math.hypot(n-e,s-t);r<1e-5||(Mo.push({x:e,y:t,dx:(n-e)/r,dy:(s-t)/r,d:r,start:Cs}),Cs+=r)}function hl(i){let e=0,t=1/0;for(let n of Mo){let s=i.x-n.x,r=i.y-n.y,o=ze(s*n.dx+r*n.dy,0,n.d),a=ft(s-o*n.dx,r-o*n.dy);a<t&&(e=n.start+o,t=a)}return{s:e,gap:Math.sqrt(t)}}function Iu(i){let e=Mo.find(n=>i<n.start+n.d)||Mo.at(-1),t=ze(i-e.start,0,e.d);return[e.x+t*e.dx,e.y+t*e.dy]}var So=class{constructor(e,t){this.actor=e,this.chase=t,this.active=!1,this.remaining=Cs}near(){let{s:e,gap:t}=hl(this.actor.position);return t<3.86&&e<Cs-3}begin(){return this.near()?(this.active=!0,this.sincePan=8,this.lastPan=this.chase.pan,this.remaining=Cs-hl(this.actor.position).s,this.stalled=0,this.chase.engaged=!0,!0):!1}stop(){this.active=!1}drive(e,t){if(!this.active)return t;if(t.x||t.y||t.jump)return this.stop(),t;let{position:n,speed:s}=this.actor,{s:r,gap:o}=hl(n);this.remaining=Cs-r;let a=this.chase;if(this.stalled=s<.19?this.stalled+e:0,this.remaining<.531||this.stalled>1.28||o>4.5)return this.stop(),t;let l=be(2,5.9,s),[c,h]=Iu(r+Se(1.37,2.52,l)),u=Math.atan2(c-n.x,h-n.y);this.lastPan!==a.pan&&(this.sincePan=0,this.lastPan=a.pan),this.sincePan+=e;let d=be(3.41,5.02,this.sincePan),[f,m]=Iu(r+Se(5.2,7.63,l)),b=Math.atan2(f-n.x,m-n.y),g=ze(4.65*Vn(b-a.yaw),-1.785,1.785);a.yaw=Vn(a.yaw+g*e*d),a.pitch=qt(a.pitch,-.102,2.41*d,e);let p=Se(.394,1,be(.131,2.4,this.remaining));return{...t,x:p*Math.sin(u-a.yaw),y:p*Math.cos(u-a.yaw)}}};function dl(i,e){let t=St(e),n=new Float32Array(4*i);for(let s=0;s<n.length;s++)n[s]=t();return{seed:[4,n]}}var fl=nl+`
    attribute vec4 seed;
    uniform vec2 uGarden;
    vec2 plant(float side) {
        return uGarden+(fract(seed.xy-uGarden/side)-.5)*side;
    }
    float habit(vec4 t,vec2 p) {
        float path=smoothstep(.57,1.31,t.y+(seed.z-.55)*.481);
        float dh=max(abs(groundAt(p+vec2(.45,0.)).x-t.x),abs(groundAt(p+vec2(.0,.45)).x-t.x));
        return path*(1.-smoothstep(.374,.716,dh))*smoothstep(SEA+.64,SEA+2.,t.x);
    }
    vec2 sway(vec2 p,float h){
        vec2 stepAway=p-uPlayer.xy;
        float d=length(stepAway);
        vec2 feet=stepAway*max(.0,1.-d*1.93)*1.25;
        return (.096*wind(p)+.22)*vec2(-1.,.139)*h+feet;
    }
`;function G0(i){let e=i.shader(fl+`
        varying vec3 vPos;
        varying vec3 vTurf;
        varying vec2 vSun;
        void main(){
            float tall=step(.921,seed.w);
            float span=26.;
            vec2 p=plant(span);
            vec4 field=groundAt(p);
            float keep=habit(field,p)*(1.-smoothstep(.37,.496,length(p-uGarden)/span));
            keep*=smoothstep(.34,1.31,length(p-cameraPosition.xy));
            float height=(.083+.157*seed.z+.152*tall)*keep*(.541+.738*field.z)*(.837+.22*field.w);
            float width=(.0055+.0061*seed.w)*(1.-tall*.53)*keep;
            float t=position.y;
            float phase=(seed.w+seed.z*17.)*2.*PI;
            vec2 direction=vec2(cos(phase),sin(phase));
            vec2 axis=rotate2(.996+t*.74)*direction;
            vec2 s=sway(p,height);
            vec2 curve=direction*height*(.123+.656*seed.x)+s;
            vec2 xy=p+axis*(position.x*width)+curve*(t*t);
            vPos=vec3(xy,field.x-.017+t*height*(1.076-.237*seed.x*t));
            vec3 tint=mix(vec3(.336,.373,.046),vec3(.039,.153,.017),sat(field.z*.97+seed.w*.56-.39));
            tint=mix(tint,vec3(.557,.372,.088),sat(tall*(.35+.59*seed.y)));
            vTurf=tint*(.103+t*.62+.131*seed.y)*pow(max(.12,field.w),.65);
            vSun=vec2(.072+.75*t,.24+.61*abs(dot(direction,uSun.xy)));
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
            if(keep<.046)gl_Position=vec4(3.,3.,3.,1.);
        }`,Wt+`
        varying vec3 vPos;
        varying vec3 vTurf;
        varying vec2 vSun;
        void main(){
            float sun=shade(vPos,vec3(0.,0.,1.),1.);
            float transmission=pow(sat(dot(normalize(vPos-cameraPosition),uSun)),4.);
            vec3 c=vTurf*(skyLight(vec3(0.,0.,1.))*.826+sunshine()*sun*vSun.x*(vSun.y+.38*transmission));
            gl_FragColor=paint(vPos,c);
        }`),t=new dt;t.setAttribute("position",new at([-.92,0,0,.92,0,0,-.685,.54,0,.685,.54,0,0,1,0],3)),t.setIndex([0,1,3,3,2,0,2,3,4]);let n=It(t,dl(172e3,1687)),s=i.add(new Le(n,e),!1);return s.frustumCulled=!1,s.renderOrder=10,s}var wo=fl+`
    attribute vec4 patina;
    varying vec3 vPos;
    varying vec2 vTone;
    flat varying int vType;
    #ifdef IVY
        attribute vec4 wall;
    #endif
    void main() {
        vec3 p=position;
        #ifdef IVY
            float stretch=wall.w;
            p.xy=rotate2(seed.x)*p.xy;
            p*=stretch;
            p.y+=smoothstep(.0,1.41,-p.z)*(.041*wind(wall.xy+position.yz)+.036);
            p.x+=.027*sin(6.7*p.z+2.6*uTime+seed.x*8.);
            vPos=wall.xyz+p;
            vTone=patina.yz/255.;
        #else
            #ifdef LUPIN
                float width=19.;
            #else
                float width=17.;
            #endif
            vec2 xy=plant(width);
            vec4 terrain=groundAt(xy);
            float d=distance(xy,uGarden);
            float alive=habit(terrain,xy)*(1.-smoothstep(.311,.492,d/width));
            alive*=smoothstep(.46,1.57,length(xy-cameraPosition.xy));
            p*=alive*(.697+seed.z*.778)*(.81+.571*terrain.z);
            p.xy=rotate2(seed.w*6.283)*p.xy;
            p.xy+=sway(xy,p.z)*max(0.,p.z)*1.2;
            vPos=p+vec3(xy,terrain.x-.008);
            vTone=vec2(seed.z,terrain.w*(.51+patina.y/362.));
        #endif
        vType=int(patina.x+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,ul=Wt+`
    varying vec3 vPos;
    varying vec2 vTone;
    flat varying int vType;
    uniform vec3 uPetal[14];
    void main(){
        vec3 n=faceNormal(vPos);
        vec3 b=uPetal[vType];
        #ifdef IVY
            b=mix(vec3(.009,.032,.006),vec3(.122,.229,.024),vTone.x*vTone.x);
        #endif
        b*=.37+.482*vTone.y;
        float sun=shade(vPos,n,.819);
        float facing=abs(dot(n,uSun));
        vec3 c=b*(skyLight(n)+sunshine()*sun*(.148+.747*facing));
        c+=sun*.04*vec3(.391,.691,.458)*pow(sat(dot(n,normalize(uSun+normalize(cameraPosition-vPos)))),19.);
        gl_FragColor=paint(vPos,c);
    }`;function Du(i,e,t=!1){let s={uPetal:{value:new Float32Array([.088,.121,.016,.067,.183,.022,.47,.339,.071,.044,.126,.011,.197,.311,.041,.046,.16,.017,.716,.51,.106,.918,.846,.653,.955,.558,.013,.342,.053,.651,.092,.218,.861,.943,.831,.988,.129,.006,.226,.007,.036,.172])}},r=i.shader(wo,ul,s,{defines:{LUPIN:1}}),o=i.shader(wo,ul,s,{defines:{IVY:1}}),a=i.shader(wo,"void main(){gl_FragColor=vec4(0.);}",{},{defines:{IVY:1},colorWrite:!1}),l=[];if(t){let c=new Float32Array(e.ivy.buffer);for(let h=0;h<3;h++){let u=[],d=[];for(let b=0;b<c.length;b+=10)c[b+9]%3===h&&(u.push(c[b],c[b+1],c[b+2],c[b+5]),d.push(c[b+8],0,0,0));let f=It(e["vine"+h],{wall:[4,u],seed:[4,d]});f.boundingSphere=new kn(new N(-6,15,0),11);let m=i.add(new Le(f,o),!1,a);l.push(m)}}else{let c=i.shader(wo,ul,s);for(let[h,u]of[[0,229],[4,194],[6,88],[9,73]]){let d=It(e["sprig"+h],dl(u,406+h)),f=i.add(new Le(d,h<5?c:r),!1);f.frustumCulled=!1,f.renderOrder=14,l.push(f)}}return l}function H0(i){let e=i.shader(fl+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vLight;
        void main(){
            vec2 p=plant(93.);
            vec4 terrain=groundAt(p);
            float far=length(uGarden-p);
            float keep=habit(terrain,p)*(1.-smoothstep(35.,46.,far));
            keep*=smoothstep(.54,1.81,length(p-cameraPosition.xy));
            float id=32.+floor(seed.z*3.86);
            if(seed.y<.107){
                id=28.+floor(seed.z*3.992);
                keep*=smoothstep(4.,8.,far);
            }else if(seed.y<.147){
                id=25.+floor(seed.z*2.99);
                keep*=smoothstep(.34,.59,terrain.z);
            }
            float size=keep*(.792+.617*seed.w)*(.787+.57*terrain.z);
            if(id<28.)size*=1.32;
            float angle=seed.x*8.46+seed.w*27.;
            vec2 right=vec2(cos(angle),sin(angle));
            float dx=position.x*size;
            float t=uv.y;
            float offset=id<28.?.31:(id<32.?.124:.191);
            vec2 xy=p+right*dx;
            float z=groundAt(xy).x;
            vec2 gust=sway(p,size*.621);
            vPos=vec3(xy+t*t*gust,z+size*(t-offset)-.046-.037*(1.-uv.y));
            vLight=vec3(.69+.314*seed.x,terrain.w,.291+.709*t);
            vUv=(vec2(mod(id,6.),floor(id/6.))+(vec2(uv.x,1.-uv.y)-.5)*.972+.5)/6.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Wt+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vLight;
        void main(){
            vec4 c=texture2D(uPlants,vUv);
            if(c.a<.371)discard;
            float shadow=shade(vPos,vec3(0.,0.,1.),vLight.y*hillside(vPos.xy));
            vec3 b=c.rgb*c.rgb*vec3(.86,.814,.71);
            vec3 lit=skyLight(vec3(.0,.0,1.))*.813+sunshine()*.412*shadow;
            gl_FragColor=paint(vPos,b*lit*vLight.x*(.51+.515*vLight.z)*(.422+.578*vLight.y));
        }`),t=i.add(new Le(It(new Ft(1,1),dl(39100,344)),e),!1);return t.frustumCulled=!1,t.renderOrder=8,t}function Lu(i,e){let t=new Qe;i.U.uGarden={value:t};let n=G0(i),s=H0(i),r=Du(i,e);Du(i,e,!0);let o=[n,s,...r];for(let a of o)a.userData.n=a.geometry.instanceCount;return function(a,l,c=2){t.set(.58*a.x+.42*l.x,.58*a.y+.42*l.y);for(let h of o)h.visible=a.y<330,h.geometry.instanceCount=Math.floor(h.userData.n*[.31,.68,1][c])}}function Fu(i,e){let t=e.data,n=new Float32Array(Ye*Dt);for(let o=0;o<n.length;o++)n[o]=t[4*o];function s(o,a,l,c,h=.51,u=.8){let d=ze(Math.floor((o-l-kt)*Xe),0,Ye-1),f=ze(Math.ceil((o+l-kt)*Xe),0,Ye-1),m=ze(Math.floor((a-l-Ot)*Xe),0,Dt-1),b=ze(Math.ceil((a+l-Ot)*Xe),0,Dt-1);for(let g=m;g<=b;g++){let p=g/Xe+Ot-a;for(let _=d;_<=f;_++){let M=_/Xe+kt-o,v=(M*M+p*p)/(l*l);if(v>1)continue;let x=g*Ye+_,w=be(1,.017,v);t[x*4+3]=Math.max(.16,t[x*4+3]*(1-h*w)),n[x]=Math.max(n[x],Se(t[x*4],c,be(u,u-.51,v)))}}}function r(){let o=new Uint8Array(Ye*Dt*2),a=new Float32Array(n.length);for(let c=Ye-1;c>=0;c--)for(let h=0;h<Dt;h++){let u=h*Ye+c,d=h-.394*(Ye-c),f=Math.round(d)-Math.round(d+.394),m=c===Ye-1||h===0?-1e4:a[u+1+f*Ye]-.371/Xe;a[u]=Math.max(m,n[u]),o[u*2]=255*(1-.91*be(-.11,.47,m-t[u*4]))}for(let c=Dt-1;c>=0;c--)for(let h=0;h<Ye;h++){let u=c*Ye+h,d=h+.351*(Dt-c),f=Math.round(d)-Math.round(d-.351),m=c===Dt-1||h===Ye-1?-1e4:a[u+Ye+f]-.299/Xe;a[u]=Math.max(m,n[u]),o[u*2+1]=255*(1-.91*be(-.11,.47,m-t[u*4]))}let l=new Fi(o,Ye,Dt,ar,En);l.minFilter=l.magFilter=pn,l.needsUpdate=!0,i.U.uCover.value=l}return i.U.uCover={value:null},{stamp:s,finish:r}}var Ps=(i=0,e=0,t=0)=>new N(i,e,t),Uu=Ps(0,0,1),Hn=(i,e=0)=>Ps(Math.cos(i),Math.sin(i),e);function W0(i){let e=St(i*74+186),t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=i<2,h=c?.012:.028;function u(M,v,x,w,A){let R=v.clone().sub(M).normalize(),y=(Math.abs(R.z)>.8?Ps(1,0,0):Uu.clone()).cross(R).normalize(),S=R.clone().cross(y),P=t.length/3;for(let D=0;D<A;D++){let U=Te*D/A,V=y.clone().multiplyScalar(Math.cos(U)).addScaledVector(S,Math.sin(U));t.push(...M.clone().addScaledVector(V,x).toArray(),...v.clone().addScaledVector(V,w).toArray()),n.push(.5+.5*V.z,.5+.5*V.z);let z=P+2*D,H=P+2*((D+1)%A);a.push(z,H,z+1,z+1,H,H+1)}}function d(M,v,x,w,A=1){let R=s.length/3;for(let y=0;y<4;y++){let S=y===1||y===2?1:0,P=y>1?1:0,D=M.clone().addScaledVector(v,S-.5).addScaledVector(x,P-.5);s.push(D.x,D.y,D.z),r.push((w%6+.01+.98*S)/6,(Math.floor(w/6)+.99-.98*P)/6);let U=Hn(Math.atan2(D.y,D.x),D.z-.484).normalize();o.push(A*e(.681,1.21)*(.761+.3*P),U.x,U.y)}l.push(R,R+1,R+2,R+2,R+3,R)}let f=Ps(0,0,-.074),m=[f],b=e(-.12,.135),g=c?.994:.593;for(let M=0;M<7;M++){let v=(M+1)/7,x=Ps((v*v*b+Math.sin(v*7)*.013)*(c?.21:1),Math.sin(v*5)*.021*(c?.41:1),v*g);u(f,x,h*(1-(v-1/7)*.864)*(M===0?1.463:1),h*(1-v*.864),M<3?10:7),m.push(x),f=x}for(let M=0;M<8;M++){let v=M*2.39;u(m[1].clone(),Hn(v,-.42).multiplyScalar(h*3.4),h*.71,h*.18,5)}if(c){let M=e(.13,.21),v=e(.189,.241),x=82;for(let w=0;w<x;w++){let A=w/x,R=M+A*(1-M),y=Math.floor(R*7),S=w*2.4+e(-.27,.28),P=m[y].clone().lerp(m[y+1],R*7-y),D=v*(.122+.921*(1-A)**.76)*e(.68,1.37)*Math.min(1,.52+A*7),U=Hn(S,e(-.51,.02)+A*.659).multiplyScalar(D),V=Hn(S+1.57).multiplyScalar(D*e(.911,1.462)),z=P.clone().add(U);w%2===0&&u(P,z,.0039,64e-5,4);let H=P.clone().lerp(z,.487),G=16+Math.floor(e(0,3));if(d(H,V,U,G,.78+A*.22),d(H,V.clone().applyAxisAngle(U.clone().normalize(),1.18),U,G,.67+A*.367),w<58){let F=U.clone().applyAxisAngle(Uu,e(-.641,.641));F.z-=D*.32,d(P.clone().lerp(z,.64),V,F,G,.79)}}for(let w=0;w<4;w++)d(m[7],Hn(w*Te/4).multiplyScalar(.097),Ps(0,0,.169),16,.95)}else{let M=i===2?11:9;for(let v=0;v<M;v++){let x=v*2.399+e(-.41,.35),w=m[v===0?6:2+Math.floor(e(0,4))],A=Hn(x).multiplyScalar(v===0?.046:e(.115,.345));A.z=(v===0?.874:e(.51,.81))-w.z;let R=w.clone().addScaledVector(A,.51).addScaledVector(Hn(x),.048),y=w.clone().add(A);u(w,R,.0156,.0081,7),u(R,y,.0081,.004,6);for(let S=0;S<5;S++){let P=2.41*S+x,D=y.clone().addScaledVector(Hn(P,e(-.476,.937)),e(.035,.141));u(y,D,.0047,.001,4);let U=e(.177,.37);for(let V=0;V<3;V++){let z=P+V*1.04,H=Hn(z).multiplyScalar(U),G=Hn(z+Math.PI*.5).multiplyScalar(e(-.71,.622)*U);G.z=U*e(.681,1.22),V===1&&G.applyAxisAngle(H.clone().normalize(),1.171);let F=i===2?19:i===3||S%2?20:21;d(D,H,G,F,e(.749,1.241))}}}}let p=new dt,_=new dt;return p.setAttribute("position",new at(t,3)),p.setAttribute("tone",new at(n,1)),p.setIndex(a),_.setAttribute("position",new at(s,3)),_.setAttribute("uv",new at(r,2)),_.setAttribute("crown",new at(o,3)),_.setIndex(l),{bark:p,leaves:_}}function q0(i,e){let t=i.land,n=St(34963),s=[];function r(o,a,l,c,h=1){let u=t.sample(o,a)-.065,d=l<2,f=n(0,Te),m=h*n(.78,1.17),b=(d?.014:.032)*c*m;s.push({x:o,y:a,z:u,id:l,h:c,w:m,angle:f,tone:n(.731,1.29),tint:n(),species:Math.floor(d?n(0,8):n(8,16))}),i.disk(o,a,Math.max(.061,b),u+c*(d?.87:.5)),e.stamp(o,a,(d?.254:.563)*c*m,u+c*(d?.937:.832),.776,d?.623:.856)}for(let o=-174;o<269;o+=3.14)for(let a=-199;a<222;a+=3.14){let l=a+n(-1.32,1.32),c=o+n(-1.32,1.32),h=t.sample(l,c);if(h<et+1.97||t.road(l,c)<2.32||Math.hypot(...t.gradient(l,c))>1.41||ft(l,c-6)<339||l>-12&&c>-14&&l<11&&c<30||ft(l+48,c+59)<269||ft(l+76,c-64)<319||ft(l-85,c-37)<196||ft(l-102,c-182)<165||ft(l-26,c-251)<263)continue;let u=vi(l*.023,c*.029)+.31*bt(.13*l,.137*c)+.64*be(96,164,Math.abs(l))+.384*be(59,76,c)*be(153,113,c);if(n()>.665*be(-.436,.811,u))continue;let d=bt(l*.043,c*.039)+n(-.38,.49)+u*.27>.176,f=Math.floor(d?n(0,2):n(2,5)),m=(d?n(6.6,18.3):n(4.5,10.5))*(.716+.428*be(0,.827,u));c>0&&c<114&&Math.abs(l)<.67*c+5.73&&h+m>-.124*c-1.6&&(m=-.121*c-1.68-h,m<3.12)||c>0&&c<40&&Math.abs(l)<7.2+c*.346||r(l,c,f,m)}for(let o of[[8.39,-1.32,3,10.31],[9.31,-.14,2,8.35],[5.3,-4.76,3,7.63],[-9.72,6.17,2,6.8],[-12.6,13.55,0,12.82],[-12.6,17.1,3,5.51],[-16.1,18,2,7.61],[-11.9,-5.24,2,8.7],[-14,-9.76,1,13.81],[9.45,-14.24,1,12.51],[13.2,15.4,1,5.6],[18.4,15.91,2,9.6],[-20,126,4,8.43],[-17,124,0,12.29]])r(...o);return s}var To=`
    attribute vec4 trunk,twig;
    varying vec3 vPos;
    #ifdef CROWN
        attribute vec3 crown;
        varying vec2 vUv;
        varying vec3 vColor;
    #endif
    void main(){
        vec3 p=position*vec3(twig.x,twig.x,1.)*trunk.w;
        p.xy=rotate2(twig.y)*p.xy;
        vPos=trunk.xyz+p;
        #ifdef CROWN
            vPos.x+=wind(vPos.xy*.347+position.z)*p.z*(.0072+.003*sin(uTime*3.8+p.z));
            vUv=uv;
            vec2 d=rotate2(twig.y)*crown.yz;
            vColor=vec3(crown.x*twig.z,sat(dot(d,uSun.xy)*.5+.51),sat(position.z));
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`;function Nu(i,e,t){let n=q0(e,t),s=i.shader(To,Wt+`
        varying vec3 vPos;
        void main(){
            vec3 p=vPos;
            vec3 n=faceNormal(p);
            vec3 bark=mineral(p*vec3(3.017,3.282,.476),n);
            n=relief(p,n,.018*bark.r+.011*bark.b);
            vec3 timber=mix(vec3(.029,.011,.005),vec3(.164,.093,.041),sat(bark.g+bark.r-.492))*(.351+bark.r);
            float s=shade(p,n,.354);
            gl_FragColor=paint(p,lightSurface(timber,n,p,.0,.68,s));
        }`),r=i.shader(To,Wt+ho+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vColor;
        void main(){
            vec3 green=leafSample(vUv).rgb;
            float ao=(.42+.604*vColor.z)*vColor.x;
            float sun=shade(vPos,vec3(0.,0.,1.),.215+.77*vColor.y);
            vec3 lit=skyLight(vec3(0.,0.,.71))*.918+sunshine()*(.049+.691*sun)*(.23+.78*vColor.y);
            gl_FragColor=paint(vPos,green*ao*lit);
        }`,{},{defines:{CROWN:1}}),o=i.shader(To,`
        varying vec2 vUv;
        void main(){if(texture2D(uPlants,vUv).a<.532)discard;gl_FragColor=vec4(0.);}
        `,{},{defines:{CROWN:1},colorWrite:!1}),a=i.shader(To,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),l=[];for(let g=0;g<5;g++){let p=W0(g),_={trunk:[4,new Float32Array(512*4)],twig:[4,new Float32Array(512*4)]},M=i.add(new Le(It(p.bark,_),s),!1,a),v=i.add(new Le(It(p.leaves,_),r),!1,o);v.renderOrder=7;let x=[M,v];for(let w of x)w.frustumCulled=!1;l.push({attrs:_,models:x,count:0})}let c=[],h=[];for(let g of n)c.push(g.x,g.y,g.z,g.species),h.push(g.w*g.h,g.angle,g.h,0);let u=i.shader(`
        attribute vec4 origin,growth;
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vShade;
        uniform float uLod;
        void main(){
            float d=distance(origin.xy,uPlayer.xy);
            float scale=origin.w<7.5?.762:.712;
            vec2 side=normalize(vec2(viewMatrix[0].x,viewMatrix[1].x));
            float height=(position.y+.339)/scale;
            vPos=origin.xyz+vec3(side*growth.x*position.x/scale,height*growth.z);
            vShade=vec3(height,.54+.4*position.x,.86+.137*sin(growth.y));
            vUv=(vec2(mod(origin.w,6.),floor(origin.w/6.))+(vec2(uv.x,1.-uv.y)-.5)*.989+.5)/6.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
            if(d<uLod-5. && uMirror<.5)gl_Position=vec4(3.,3.,3.,1.);
        }`,ho+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vShade;
        void main(){
            vec3 leaf=leafSample(vUv).rgb;
            float value=sat(vShade.x+.24)*vShade.z;
            vec3 light=skyLight(vec3(.0,.0,.82))+sunshine()*vShade.y*.472;
            gl_FragColor=paint(vPos,leaf*value*light);
        }`,{uLod:{value:55}}),d=i.add(new Le(It(new Ft(1,1),{origin:[4,c],growth:[4,h]}),u));d.frustumCulled=!1,d.renderOrder=4;let f=-1e4,m=-1e4,b=-1;return function(p,_=2){if(ft(f-p.x,m-p.y)<2.4&&b===_)return;b=_,f=p.x,m=p.y;let M=[28,43,57][_];u.uniforms.uLod.value=M;for(let v of l)v.count=0;for(let v of n){if(ft(v.x-p.x,v.y-p.y)>M*M)continue;let x=l[v.id];if(x.count>=512)continue;let w=x.count++*4;x.attrs.trunk[1].set([v.x,v.y,v.z,v.h],w),x.attrs.twig[1].set([v.w,v.angle,v.tone,v.tint],w)}for(let v of l)for(let x of v.models){x.visible=v.count>0,x.geometry.instanceCount=v.count;for(let w of["trunk","twig"])x.geometry.attributes[w].needsUpdate=!0}}}var X0=(i,e)=>Math.abs(i)<10&&e>-4&&e<23,ku=(i,e)=>X0(i,e)||Math.abs(i-26)<8.6&&e>233||ft(i+76,e-64)<273?!0:Rn.some(([t,n,s])=>ft(i-t,e-n)<(s+4.4)**2);function j0(i,e){let t=i.land,n=[],s=St(2871);function r(a,l,c,h,u,d=0){let f=c*s(.576,1),m=t.sample(a,l)-h*s(.076,.48);if(m+h<et-.1||t.road(a,l)<1.76+c*1.27||ku(a,l)||i.resolve(a,l,m+h*.38,.41,!0))return;let b=s(.69,1.31),g=Math.floor(s(0,6));n.push({id:g,x:a,y:l,z:m,yaw:u,s:c,w:f,h,tone:b,slant:d}),m+h>t.sample(a,l)+.247&&i.disk(a,l,.887*Math.sqrt(c*f),m+h*.941),c>.246&&e.stamp(a,l,c*1.367,m+h,.67,.67)}function o(a,l,c,h=!1){let u=.329+.86*bt(a*.027,l*.024)+s(-.26,.26),d=s(3,8),f=s(-.187,.27);for(let m=0;m<d;m++){let b=m?c*s(.22,.91):c,g=(m%2?-1:1)*m*.651*c,p=a+Math.cos(u)*g+s(-.49,.49)*c,_=l+Math.sin(u)*g+s(-.49,.49)*c,M=b*s(.58,1.49)*(h?.821:1);r(p,_,b,M,u+s(-.31,.31),f)}}for(let a=0;a<1480;a++){let l=s(-183,197),c=s(-153,233),h=t.sample(l,c);if(h<et-4.9||ku(l,c))continue;let u=Math.hypot(...t.gradient(l,c,1.3)),d=be(.19,1.26,u);if(s()>.122+.589*d+.19*bt(l*.071,c*.085))continue;let f=(1+1.89*d)*s(.282,1.37);c>0&&c<114&&Math.abs(l)<.68*c+4&&h+f*1.86>-.142*c-1.6||o(l,c,f)}for(let a=0;a<2800;a++){let l=s(-128,168),c=s(174,280),h=t.sample(l,c);if(h<et-1.54||h>et+1.47)continue;let u=bt(l*.117,c*.132);if(u<.017)continue;let d=s(.112,.693)*(.74+u);a%5===0?o(l,c,d,!0):r(l,c,d,d*s(.46,.79),s(0,Te))}for(let[a,l,c]of[[-5.8,24.7,.76],[7.34,25,1.074],[11.3,18.42,.84],[13,233,.729],[42,244,1.276],[-7,221,1.72],[-8.23,109.8,1.8],[-32,57,1.8],[-53.8,49,1.5]])o(a,l,c);for(let a=0;a<4;a++)for(let l=44+s(0,5);l<87;l+=s(1.13,3.83)){let c=-58+2.35*a-.013*(l-62)**2+s(-1.3,1.23),h=t.sample(c,l),u=t.gradient(c,l,2);if(Math.hypot(...u)<.76||t.road(c,l)<5)continue;let d=Math.atan2(u[0],-u[1])+s(-.26,.26),f=s(2.214,4.62)+a*.492,m=s(1.248,2.351),b=Math.min(-3.64,h+f*s(.31,.91)),g=s(.13,.41),p=s(.41,.886);for(let _=0;_<6;_++){let M=_===0?m:m*s(.21,.91),v=_===0?f:f*s(.22,1.13),x=c+(_?s(-.61,1.861):0),w=l+(_?s(-2.54,2.54):0),A=Math.min(b,t.sample(x,w)+v*.683)+s(-.589,.126);n.push({id:Math.floor(s(0,6)),x,y:w,z:A-v,yaw:d+s(-.34,.34),s:M,w:M*s(.58,1.11),h:v,tone:p*s(.66,1.32),slant:g})}i.disk(c,l,m,b),e.stamp(c,l,m*1.74,b,.84,.82)}return n}function K0(i){let e=St(86137),t=new Map,n=10;function s(r,o,a,l,c,h,u){let d=i.sample(r,o);if(d<et-.01||o>=244&&Math.abs(r-26)<3.12)return;for(let[g,p,_]of Rn)if(ft(r-g,o-p)<(_+.51)**2)return;let[f,m]=i.gradient(r,o,.31),b=Math.floor(r/n)+1024*Math.floor(o/n);t.has(b)||t.set(b,[]),t.get(b).push([r,o,d-c*e(.22,.66),h,a,l,c,u,f,m,0,e()])}for(let[r,o]of Gn)for(let a=1;a<o.length;a++){let[l,c]=o[a-1],[h,u]=o[a],d=h-l,f=u-c,m=Math.hypot(d,f);if(m<.003)continue;let b=Math.atan2(f,d),g=ze(.596+.656*bt(l*.29,c*.29),.088,1),p=Math.floor(m*7.3*g+e());for(let _=0;_<p;_++){let M=e(),v=(e()<.5?-1:1)*(e()<.23?e(0,.63):e(.56,1.18))*r,x=Se(l,h,M)-v*f/m,w=Se(c,u,M)+v*d/m,A=(.32+.68*be(0,.96,Math.abs(v)/r))*e(.026,.132);for(let R=0;R<3;R++){let y=R?A*e(.146,.54):A;s(x+e(-.138,.138),w+e(-.132,.132),y,y*e(.396,1),y*e(.261,.731),e(0,Te),e(.439,1.6))}}if(!(r<1.09||bt(l*.125+61,c*.123)<.437||Math.abs(c)<19))for(let _=0;_<m;_+=e(.44,.61))for(let M=-1;M<2;M++){if(e()<.46)continue;let v=M*.57+e(-.11,.11);s(l+(_*d-v*f)/m,c+(_*f+v*d)/m,e(.182,.297),e(.191,.36),e(.047,.104),b+e(-.24,.24),e(.757,1.223))}}return{cell:n,cells:t}}var Eo=`
    attribute vec4 origin,sizes,bed;
    varying vec3 vPos;
    varying vec3 vWeather;
    void main(){
        vec3 p=position;
        #ifdef SHINGLE
            p*=.66+.448*inversesqrt(max(.002,dot(p,p)));
        #else
            p*=.642+.431*inversesqrt(max(.002,dot(p,p)));
            p.z+=.099*sin(origin.x*1.52+origin.y*.526+p.y*3.1+p.x*2.1);
            p.xy*=1.-.145*max(0.,p.z);
        #endif
        p*=sizes.xyz;
        p.x+=bed.z*p.z;
        p.xy=rotate2(origin.w)*p.xy;
        p.z+=dot(p.xy,bed.xy);
        vPos=origin.xyz+p;
        vWeather=vec3(sizes.w,.53+.46*position.z,sizes.x);
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,Ou=Wt+`
    varying vec3 vPos,vWeather;
    void main(){
        vec3 p=vPos,n=faceNormal(p);
        vec3 seam=mineral(p*vec3(.161,.239,.149),n);
        vec3 warp=p+.29*seam;
        warp.xy=rotate2(.379)*warp.xy;
        vec3 crust=mineral(warp*vec3(.579,.671,1.119),n);
        vec3 grit=mineral(p*vec3(3.2,3.8,4.6)+.371*crust,n);
        vec3 schist=mix(vec3(.045,.044,.036),vec3(.326,.292,.219),sat(.628*crust.r+.891*crust.g+.64*grit.b-.584));
        float ao=.384+.48*sat(vWeather.y);
        #ifdef SHINGLE
            schist=mix(schist,vec3(.176,.112,.063),.473);
            ao+=.13;
        #else
            float patina=smoothstep(.693,.921,.41*seam.r+.41*crust.g+grit.r*.43+n.z*.254)*smoothstep(SEA+.71,SEA+2.,p.z);
            schist=mix(schist,vec3(.089,.112,.021),patina*.911);
            schist*=.49+seam.g*.83+.24*crust.r;
            float vein=abs(sin((p.z+.27*p.x+.19*p.y+crust.r*.198+.039*grit.r)*7.19));
            schist+=vec3(.139,.123,.116)*(1.-smoothstep(.0,.139,vein))*smoothstep(.49,.733,crust.b);
            schist*=.61+.39*smoothstep(SEA,SEA+.48,p.z);
        #endif
        schist*=vWeather.x*max(.281,.461*crust.r+.717*grit.r+.407*grit.g+.124);
        float sun=shade(p,n,(.53+.47*n.z)*(.29+.71*hillside(p.xy)));
        n=relief(p,n,(crust.r*.047+grit.r*.008)*sat(vWeather.z*1.97));
        gl_FragColor=paint(p,lightSurface(schist,n,p,0.,ao,sun));
    }`;function zu(i,e,t,n){let s=i.shader(Eo,Ou),r=i.shader(Eo,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),{cells:o,cell:a}=K0(t.land),l=j0(t,n),c=[];for(let _=0;_<6;_++){let M=[],v=[],x=[];for(let R of l)R.id===_&&(M.push(R.x,R.y,R.z,R.yaw),v.push(R.s,R.w,R.h,R.tone),x.push(0,0,R.slant,0));let w=It(e["block"+_],{origin:[4,M],sizes:[4,v],bed:[4,x]}),A=i.add(new Le(w,s),!0,r);A.frustumCulled=!1,A.name="沿岸岩层 "+_,c.push(A)}let h=i.shader(Eo,Ou,{},{defines:{SHINGLE:1}}),u=i.shader(Eo,"void main(){gl_FragColor=vec4(0.);}",{},{defines:{SHINGLE:1},colorWrite:!1}),d=2350,f=It(e.block3,{origin:[4,new Float32Array(4*d)],sizes:[4,new Float32Array(4*d)],bed:[4,new Float32Array(4*d)]}),m=i.add(new Le(f,h),!1,u);m.name="山径碎石",m.frustumCulled=!1;let b=1e5,g=1e5,p=-1;return(_,M)=>{if(ft(_.x-b,_.y-g)<3.24&&M===p)return;b=_.x,g=_.y,p=M;for(let D of c)D.visible=_.y<1350||_.z>800;let v=[12,19,27][M],x=Math.floor(b/a),w=Math.floor(g/a),A=Math.ceil(v/a),R=0,{origin:y,sizes:S,bed:P}=f.attributes;for(let D=x-A;D<=x+A;D++)for(let U=w-A;U<=w+A;U++){let V=o.get(D+U*1024);if(V)for(let z of V)ft(b-z[0],g-z[1])>v*v||R>=d||M===0&&z[11]<.48||(y.setXYZW(R,z[0],z[1],z[2],z[3]),S.setXYZW(R,z[4],z[5],z[6],z[7]),P.setXYZW(R,z[8],z[9],z[10],z[11]),R++)}for(let D of[y,S,P])D.needsUpdate=!0;m.visible=R>0,f.instanceCount=R}}var mt=(i=0,e=0,t=0)=>new N(i,e,t),sn=mt(0,1,0),cn=mt(1,0,0),pt=mt(0,0,1),Je=(i,e=1,t=0)=>mt(Math.cos(i)*e,Math.sin(i)*e,t),gr=(i=0)=>[Je(i),Je(i+Math.PI*.5)],zt=(i,e,t,n,s)=>i.clone().addScaledVector(e,t).addScaledVector(n,s),pe=(i,e)=>i.clone().addScaledVector(pt,e),ln=class{constructor(e=274){this.position=[],this.index=[],this.tints=[],this.R=St(e)}vert(e,t,n,s=255){let r=this.position.length/3;return this.position.push(e.x,e.y,e.z),this.tints.push(t,ze(Math.round(n),0,255),s,s),r}face(e,t,n=211){let s=e.map(r=>this.vert(r,t,n));for(let r=1;r<s.length-1;r++)this.index.push(s[0],s[r],s[r+1])}loft(e,t,n=!0,s=!0,r=211){let o=typeof t=="number"?()=>t:(c=>t[Math.min(t.length-1,c)]),a=null,l=-1;for(let c=1;c<e.length;c++){let h=o(c-1),u=c===1?r*.701:r;l!==h&&(a=e[c-1].map(f=>this.vert(f,h,u)));let d=e[c].map(f=>this.vert(f,h,r));for(let f=0;f<a.length-(n?0:1);f++){let m=(f+1)%a.length;this.index.push(a[f],a[m],d[m],a[f],d[m],d[f])}l=h,a=d}s&&(this.face(e[0],o(0),r*.693),this.face(e.at(-1),o(e.length-2),r))}block(e,t,n,s,r=1,o=0,a=.043){let[l,c]=gr(o),h=Math.min(t*.21,n*.21,s*.316,a),u=(d,f)=>{let m=.5*t-f,b=.5*n-f,g=Math.max(0,h-f*.73),p=pe(e,d);return[[m-g,-b],[m,-b+g],[m,b-g],[m-g,b],[-m+g,b],[-m,b-g],[-m,-b+g],[-m+g,-b]].map(([_,M])=>zt(p,l,_,c,M))};this.loft(h?[u(-s*.5,h),u(-s*.5+h,0),u(s*.5-h,0),u(s*.5,h)]:[u(-s*.5,0),u(s*.5,0)],r,!0,!0,this.R(175,249))}lathe(e,t,n,s=12,r=0,o=!0){let a=t.map(([l,c])=>Array.from({length:s},(h,u)=>Je(Te*u/s+r,c,l).add(e)));this.loft(a,n,!0,o)}tube(e,t,n,s=7,r=!0){let o=[],a;for(let l=0;l<e.length;l++){let c=e[Math.min(e.length-1,l+1)].clone().sub(e[Math.max(0,l-1)]).normalize(),h=a?a.clone().addScaledVector(c,-a.dot(c)).normalize():(Math.abs(c.z)>.74?sn:cn).clone().cross(c).normalize();h.lengthSq()<.001&&h.copy(pt).cross(c).normalize(),a=h;let u=c.clone().cross(h),d=typeof t=="number"?t:t[l];o.push(Array.from({length:s},(f,m)=>zt(e[l],h,d*Math.cos(m*Te/s),u,d*Math.sin(m*Te/s))))}this.loft(o,n,!0,r)}rod(e,t,n,s=6,r=7,o=n){this.tube([e,t],[n,o],s,r)}ring(e,t,n,s,r,o=6,a=36,l=6){let c=Array.from({length:a+1},(h,u)=>{let d=Te*u/a,f=t.clone().multiplyScalar(Math.cos(d)).addScaledVector(n,Math.sin(d)),m=t.clone().cross(n);return Array.from({length:l},(b,g)=>zt(e,f,s+r*Math.cos(Te*g/l),m,r*Math.sin(Te*g/l)))});this.loft(c,o,!0,!1)}orb(e,t,n=8,s=10){let r=Array.from({length:7},(o,a)=>{let l=(a/6-.5)*Math.PI*.978;return[t*Math.sin(l),t*Math.cos(l)]});this.lathe(e,r,n,s)}pier(e,t,n,s=1,r=!1){let o=s,l=t*(r?.68:1);this.lathe(e,[[-t*1.22,t*1.242],[.028*t,t*1.247],[.19*t,1.203*t],[.25*t,t*1.168],[.29*t,1.028*t],[.38*t,t*1.024],[.483*t,t*.927],[.56*t,.812*t],[.72*t,.792*t],[.814*t,t*.684],[n-1.11*t,.641*l],[n-.9*t,.71*l],[n-.84*t,.78*l],[n-.746*t,.79*l],[n-.666*t,.73*l],[n-.49*t,.747*l],[n-.28*t,.95*l],[n-.202*t,.99*l],[n-.177*t,1.148*l],[n-.051*t,1.15*l],[n,1.083*l]],[3,0,o,2,5,6,0,o,5,o,o,2,5,6,5,o,2,5,2,1],12,Math.PI/12);for(let c=0;c<8;c++){let h=c*Te/8,u=Je(h),d=zt(e,pt,t*.687,u,t*.651),f=zt(e,pt,n-.792*t,u,l*.618);if(this.rod(d,f,.103*t,c%2?o:2,7,.087*l),c%2===0){let m=zt(e,pt,t*.898,u,t*.751),b=zt(e,pt,n-.874*t,u,l*.72);this.rod(m,b,.017*t,5,5)}}for(let c of[.762*t,n-.789*t])this.ring(pe(e,c),cn,sn,c<t?.797*t:.791*l,.024*t,6,20,5)}arch(e,t,n,s,r,o=1,a=11){let l=e.clone().lerp(t,.5),c=e.distanceTo(t)*.5,h=t.clone().sub(e).normalize(),u=pt.clone().cross(h),d=Math.acos(.33),f=(m,b,g,p)=>{let _=Math.cos(b*d),M=Math.sin(b*d);return zt(l,h,m*((_-.33)*c/.67+_*g),pt,n*M/Math.sin(d)+M*g).addScaledVector(u,p)};for(let m of[-1,1]){for(let b=0;b<a;b++){let g=b/a+.0017,p=(b+1)/a-.0017,_=this.R(-.019,.001)*s,M=s*(b===a-1?1.27:this.R(.973,1.042)),v=-r*.5,x=r*.5,w=(A,R)=>[[_+R,v+R],[M-R,v+R],[M-R,x-R],[_+R,x-R]].map(([y,S])=>f(m,A,y,S));this.loft([w(g,s*.033),w(g+.002,0),w(p-.002,0),w(p,s*.033)],b===a-1?2:this.R()<.24?0:o,!0,!0,this.R(171,247))}for(let b of[-.5,.5])for(let[g,p,_]of[[.078,2,.099],[.203,5,.029],[.815,0,.089],[.958,2,.067]]){let M=Array.from({length:a+3},(v,x)=>f(m,x/(a+2),g*s,.93*r*b));this.tube(M,_*s,p,7)}}this.block(pe(l,n+s*.393),s*.872,r*1.09,s*1.232,2,Math.atan2(h.y,h.x),.097*s);for(let m of[-1,1])this.orb(zt(l,pt,n+s*.362,u,m*r*.549),.189*s,6,9)}wheel(e,t,n,s,r=32,o=5){this.ring(e,t,n,s,.046*s,o,48,8),this.ring(e,t,n,s*.896,.018*s,6,48),this.ring(e,t,n,s*.651,.029*s,o,48,6);for(let a=0;a<r;a++){let l=Te*a/r,c=t.clone().multiplyScalar(Math.cos(l)).addScaledVector(n,Math.sin(l)),h=t.clone().multiplyScalar(-Math.sin(l)).addScaledVector(n,Math.cos(l)),u=a%4===0,d=zt(e,c,s*.868,n,0);if(this.rod(d,e.clone().addScaledVector(c,s*(u?.406:.761)),s*(u?.022:.012),6,5,s*.007),u){let f=e.clone().addScaledVector(c,s*.726),m=e.clone().addScaledVector(c,s*(a%8?.973:1.168));this.face([m,f.clone().addScaledVector(h,s*.056),f.clone().addScaledVector(h,-s*.056)],6),this.orb(f,s*.031,8,7)}}this.orb(e,s*.067,8)}mesh(e,t,n,s=!0,r=!0){let o=new dt;o.setIndex(this.index),o.setAttribute("position",new at(this.position,3)),o.setAttribute("patina",new qs(this.tints,4)),o.computeBoundingSphere();let a=new Le(o,t);return a.name=n,e.add(a,s,r)}};function Ao(i,e,t,n=!1){let s=t>20?11:5,r=t/s,o=n?9:1;i.lathe(e,[[-6,t-.38],[-.317,t-.22],[-.232,t-.09],[-.128,t],[-.041,t]],[0,5,0,3],64),i.lathe(e,[[-.13,r],[0,r]],o,32);for(let c=1;c<s;c++){let h=c*t/s,u=(c+1)*t/s,d=c<3?24:c<6?40:64;for(let f=0;f<d;f++){let m=(f+(c%2?.5:0))*Te/d,b=Te/d,g=[Je(m+.008/h,h+.009),Je(m+.008/u,u-.009),Je(m+b-.008/u,u-.009),Je(m+b-.008/h,h+.009)],p=i.R(-.018,.001);i.loft([g.map(_=>_.clone().add(pe(e,-.081))),g.map(_=>_.clone().add(pe(e,p)))],i.R()<.281?n?10:2:o,!0,!0,i.R(181,242))}}let a=t>20?64:32,l=t>20?.34:.088;for(let c of[.317,.361,.712,.845,.933,.949,.995])i.ring(pe(e,.001),cn,sn,c*t,l*(c===.933?.6:.337),c>.94?5:6,a*2,5);for(let c=0;c<a;c++){let h=Te*c/a,u=Je(h,.919*t,.021).add(e);if(i.rod(u,Je(h,t*(c%4?.868:.726),.017).add(e),.531*l,6,6,.178*l),c%4===0){let d=t*.501,f=Je(h,d,.013).add(e);for(let m of[-1,1]){let b=Je(h+m*.09,d,.013).add(e);i.face([b,Je(h,t*.702,.013).add(e),f],5),i.face([b,Je(h,t*.374,.013).add(e),f],c%8===0?6:5)}i.orb(f,l*.69,8,7)}}}function Is(i,e,t,n){i.lathe(e,[[0,t],[.068*n,t],[.154*n,.922*t],[.18*n,.905*t],[.197*n,.835*t],[.26*n,.835*t],[.346*n,.636*t],[.68*n,.521*t],[.716*n,.562*t],[.74*n,.573*t],[.781*n,.733*t],[.873*n,.736*t],[.914*n,.79*t],[.99*n,.792*t],[n,.736*t]],[0,2,6,3,5,1,2,5,6,0,11,6,5,2],16);for(let s=0;s<16;s++){let r=Te*s/16;i.rod(Je(r,.636*t,.348*n).add(e),Je(r,.554*t,.719*n).add(e),t*.018,6,5)}}function Vu(i,e,t,n,s){let r=pe(n,4.59*s);Is(i,n,1.39*s,1.83*s),i.lathe(pe(n,1.716*s),[[0,.31*s],[.276*s,.276*s],[3.52*s,.087*s],[5.78*s,.014*s]],[6,5,6],12);let o=Je(.328);i.wheel(r,o,pt,2.69*s,32,5),i.ring(r,o,pt,2.694*s,.065*s,6,64,7),i.ring(r,cn,sn,2.14*s,.074*s,5,64),i.ring(r,cn,sn,2.22*s,.027*s,6,64);for(let a=0;a<4;a++){let l=.328+a*Te/4,c=Je(l,2.797*s).add(n);i.pier(c,s*.292,4.55*s,2),i.orb(pe(c,4.614*s),.138*s,6),i.rod(pe(c,4.6*s),Je(l,1.965*s).add(r),.069*s,5),e.disk(c.x,c.y,.331*s,c.z+4.57*s)}return i.orb(r,.47*s,8,24),i.ring(r,o,pt,.526*s,.037*s,6,33),e.disk(n.x,n.y,1.38*s,r.z+2.9*s),t.stamp(n.x,n.y,2.2*s,r.z,.56),r}function Gu(i,e,t,n){let s=new ln;s.wheel(mt(),cn,pt,1.518*n,24,6),s.ring(mt(),sn,pt,1.298*n,.068*n,5,48);for(let o=0;o<6;o++)s.orb(Je(o*Te/6,n*1.299),.082*n,6,10);let r=s.mesh(i,e,"游针 · The inner orrery");return r.position.copy(t),o=>{r.rotation.set(.277+.372*Math.sin(o*.288),.497,o*.164)}}function Y0(i,e,t,n){let[s,r,o,a]=Rn[0],l=mt(s,r,a),c=new ln(227);Ao(c,l,o);let h=Vu(c,t,n,l,1);for(let u=0;u<16;u++){if([0,2,9,12,13,14,15].includes(u))continue;let d=Te*u/16,f=Je(d,o*.916).add(l),m=c.R(1.6,4.6);c.pier(f,.485,m,1,!0),t.disk(f.x,f.y,.617,f.z+m),n.stamp(f.x,f.y,1,f.z+m),u%2===0&&c.orb(pe(f,m+.238),.226,5)}return c.mesh(i,e,"风向与潮汐 · Sun court"),Gu(i,e,h,1)}function J0(i,e,t,n){let s=new ln(4208),r=mt(-76,64,-4.01),o=.371,[a,l]=gr(o),c=(h,u,d=0)=>pe(zt(r,a,h,l,u),d);for(let h=0;h<6;h++){let u=(h-2.5)*5.28,d=h===4||h===2;for(let f of[-1,1]){let m=c(f*4.667,u),b=h===4&&f===1||h===2&&f===-1?s.R(2.1,3.8):7.52;if(s.pier(m,.886,b,1,b<7),t.disk(m.x,m.y,.974,m.z+b),n.stamp(m.x,m.y,1.73,m.z+b,.523),s.block(pe(m,-1.23),2.02,2.02,2.49,3,o),!(b<7)){if(s.block(pe(m,b-.11),2.19,2.271,.404,2,o),h%2===0){let g=pe(m,b);s.lathe(g,[[0,.763],[.29,.812],[.521,.59],[1.3,.52],[1.47,.56],[1.58,.65],[1.743,.632],[3.3,.031]],[0,2,1,5,6,5,5],8,o),s.orb(pe(g,3.274),.084,6)}if(h<5&&!(h===3&&f===1||h===1&&f===-1)){let g=c(f*4.667,u,7.53),p=c(f*4.667,u+5.28,7.53);s.arch(g,p,3.065,.436,1.114,1,8),s.rod(pe(g,.114),pe(p,.114),.072,5,8);let _=g.clone().lerp(p,.5);s.wheel(pe(_,1.678),l,pt,.732,16,5),s.rod(pe(_,2.38),pe(_,3.1),.061,5)}}}if(!d&&(s.arch(c(-4.667,u,7.61),c(4.667,u,7.61),5.41,.671,1.58,2,13),h===0||h===5)){let f=c(0,u,11.31);s.wheel(f,a,pt,1.084,24,5),s.rod(pe(f,1.12),pe(f,1.88),.083,5)}}for(let h=0;h<76;h++){let u=s.R(-3.64,3.64),d=s.R(-12.2,12.2),f=c(u,d),m=t.land.sample(f.x,f.y);f.z=m-.065,s.block(f,s.R(.5,1.64),s.R(.6,1.4),.178,4,o+s.R(-.09,.09),.041)}s.mesh(i,e,"西风回廊 · Broken arches")}function si(i,e,t=1){i.lathe(e,[[-.18,.285],[0,.285],[.076,.234],[.141,.272],[.23,.261],[.789,.209],[.816,.287],[.899,.272],[.946,.349],[1.19,.093],[1.253,.043]].map(n=>n.map(s=>s*t)),[5,6,11,6,12,6,11,6,5,6],8);for(let n=0;n<6;n++)i.rod(Je(n*Te/6,.27*t,.226*t).add(e),Je(n*Te/6,.225*t,.83*t).add(e),.023*t,5,5);i.orb(pe(e,1.267*t),.076*t,6)}function Bu(i,e,t,n,s=!1){let[r,o,a,l]=Rn[s?2:1],c=mt(r,o,l),h=new ln(s?41:268);Ao(h,c,a);let u=s?6:4,d=s?.69:Math.PI*.25,f=s?3.056:4.15,m=[],b=s?4.94:8.23;for(let x=0;x<u;x++){let w=x*Te/u+d,A=Je(w,f).add(c);h.pier(A,s?.583:.843,b,s?0:2),t.disk(A.x,A.y,s?.676:1.034,l+b),n.stamp(A.x,A.y,1.28,l+b),m.push(pe(A,b));let R=Je(w,5.78).add(c);Is(h,R,.46,1.321),si(h,pe(R,1.31),.83),t.disk(R.x,R.y,.45,R.z+2.71)}let g=s?1.98:3.72;for(let x=0;x<u;x++)h.arch(m[x],m[(x+1)%u],g,s?.493:.751,s?.972:1.57,2,10);let p=pe(c,b+g+.24),_=s?.681:1,M;for(let x=0;x<u;x++){let w=m[x];h.lathe(w,[[0,.52],[g+.71,.41],[g+.85,.39],[g+2.04,.04]],[1,6,5],8)}h.lathe(p,[[-.28,4.21],[-.11,4.54],[.081,4.63],[.18,4.42],[.4,4.37],[.61,4.53],[.74,4.55],[1.316,4.13],[1.62,3.62],[1.7,3.46],[2.65,3.119],[2.84,3.32],[3.04,3.27],[3.21,3.11],[4.12,2.38],[5.801,1.51],[7.612,.751],[9.037,.19],[9.515,.037]].map(([x,w])=>[x*_,w*_]),[0,2,9,5,1,6,2,2,6,5,0,6,11,5,5,5,6,6],16,d);for(let x=0;x<16;x++){let w=x*Te/16+d;h.tube([[3.211,3.092],[4.151,2.378],[5.84,1.515],[7.64,.749],[9.12,.148]].map(([A,R])=>Je(w,R*_,A*_).add(p)),.052*_,x%2?11:6)}let v=pe(p,9.512*_);return h.orb(v,.319*_,8),h.rod(v,pe(v,1.627*_),.103*_,6,7,.01),s?(Is(h,c,1.91,2.28),si(h,pe(c,2.221),2.654),t.disk(r,o,1.922,l+5.8),h.ring(pe(c,3.551),cn,sn,2.53,.129,5,48)):(Is(h,c,.879,.923),h.orb(pe(c,1.03),.191,8),t.disk(r,o,.87,l+1.34),M=Z0(i,e,c,p)),h.mesh(i,e,s?"灯岬 · Beacon":"悬钟 · Belfry"),M}function Z0(i,e,t,n){let s=new ln(158),r=pe(t,4.602);s.rod(pe(r,4.33),n,.309,11),s.lathe(r,[[0,2.154],[.12,2.281],[.38,2.229],[.452,2.139],[.533,2.098],[.776,1.933],[2.4,1.62],[2.55,1.71],[2.669,1.61],[3.5,1.54],[3.763,1.481],[4.03,1.29],[4.37,.742],[4.49,.47]],[6,5,6,5,11,5,6,6,5,11,5,5,6],32,0,!1),s.lathe(r,[[0,2.154],[0,2.017],[.344,1.891],[2,1.61],[3.49,1.04]],[6,11,11,3],32,0,!1),s.lathe(r,[[3.41,1.109],[3.49,1.113]],11,32),s.rod(pe(r,-.385),pe(r,2.1),.128,11),s.orb(pe(r,-.487),.373,6,14);for(let a=0;a<12;a++){let l=a*Te/12,c=Je(l,1.786,1.52).add(r),h=Je(l+Math.PI*.5),u=pt.clone().addScaledVector(Je(l),-.19).normalize();s.ring(c,h,u,.458,.046,6,24),s.orb(c,.109,8)}let o=s.mesh(i,e,"鸣钟 · Bronze bell");return o.geometry.translate(-n.x,-n.y,-n.z),o.position.copy(n),o}function $0(i,e,t,n){let s=new ln(874);for(let r=0;r<5;r++){let o=16.95+1.671*r,a=-1.613-r*.29,l=t.floor(-7,o);for(let c=0;c<5;c++){let h=a-.49*c;if(h<l-.92)break;s.block(mt(-7.12,o,h),2.561,1.733,.53,c%3===0?3:0,.009,.071)}}for(let[r,o,a]of[[6.92,-.13,5.737],[7.16,2.066,3.93],[7.21,4.061,2.62]]){let l=t.floor(r,o);for(let c=l-2;c<a;c+=.657)s.block(mt(r,o,c),1.987,2.061,.675,s.R()<.38?1:0,s.R(-.041,.041),.108);s.pier(mt(r-.933,o,l),.38,a-l+.511,1),t.box(r-.126,o,2.26,2.037,0,a),n.stamp(r,o,1.89,a)}s.mesh(i,e,"东岸墙 · Eastern buttress",!1)}function Hu(i,e,t,n){$0(i,e,t,n);let s=Y0(i,e,t,n);J0(i,e,t,n);let r=Bu(i,e,t,n);Bu(i,e,t,n,!0),Q0(i,e,t,n);let o=eb(i,e,t,n);tb(i,e,t);let a=-100;return{rotate(l){s(l),o(l);let c=l-a;r.rotation.y=.173*Math.sin(2.4*c)*Math.exp(-c*.472)},ring(l){return l-a<2.61?!1:(a=l,!0)}}}function Q0(i,e,t,n){let s=new ln(7203),r=s.R;for(let o=0;o<65;o++){let a=244.2+o*.4,l=o>=42?11.684:4.683,c=26+r(-.024,.024);if(s.block(mt(c,a,nn-.074+r(-.014,.009)),l+r(-.046,.048),.393,.152,r()>.34?14:15,0,.017),o%2===0)for(let h of[-1,1])for(let u of[-.088,.088])s.rod(mt(c+h*l*.419,a+u,nn-.012),mt(c+h*l*.419,a+u,nn+.011),.018,5,6)}for(let o of[-1,1])for(let a=0;a<2;a++){let l=a?261.11:244,c=a?269.9:261.45,h=26+o*(a?5.493:2.1),u=a?3:6;s.block(mt(h,(l+c)*.5,nn-.34),.367,c-l+.45,.448,15);for(let d=0;d<=u;d++){let f=Se(l,c,d/u),m=mt(h,f,nn);s.lathe(m,[[-6,.224],[-.29,.214],[-.241,.258],[-.093,.261],[-.042,.206],[.746,.191],[.811,.235],[.884,.235],[.899,.197],[.933,.188]],[15,11,5,11,14,15,5,6,14],10);for(let b=0;b<4;b++)s.ring(pe(m,.461+b*.043),cn,sn,.202,.024,4,12,5);if((d===0||d===u||d%3===0)&&si(s,pe(m,.94),.84),d){let b=(c-l)/u;s.tube(Array.from({length:11},(g,p)=>mt(h,f-b*p/10,nn+.593-.33*Math.sin(p*Math.PI/10))),.029,4,6)}t.disk(h,f,.213,nn+1.6)}a||t.box(h,(l+c)*.5,.18,c-l,0,nn+.572)}for(let o=0;o<7;o++){let a=21.687+o%3*1.162,l=262.42+Math.floor(o/3)*1.181,c=r(.69,1.22),h=r(-.12,.167),[u,d]=gr(h),f=mt(a,l,nn+c*.5);s.block(f,1.13,.961,c,14,h);for(let m of[-1,1]){for(let b of[-1,1]){let g=zt(f,u,.445*m,d,b*.383);s.block(g,.084,.227,c+.038,15,h)}for(let b of[-.4,.4])s.block(zt(f,pt,b*c,d,m*.476),1.144,.049,.091,5,h,.012);s.block(zt(f,u,.394*m,pt,c*.502),.091,1.001,.063,5,h,.01)}t.box(a,l,1.138,.979,h,nn+c)}for(let o=0;o<3;o++){let a=29.674+o%2*.885,l=262.08+.647*o,c=mt(a,l,nn);s.lathe(c,[[0,.38],[.079,.404],[.141,.406],[.241,.421],[.341,.434],[.773,.43],[.823,.429],[.927,.41],[1.09,.398],[1.148,.402],[1.156,.376]],[15,5,14,5,14,5,14,14,5,15],16),t.disk(c.x,c.y,.449,nn+1.15)}for(let o=0;o<13;o++){let a=mt(29.934,266.456,nn+o*.041);s.ring(a,cn,sn,r(.425,.636),.034,4,24,6)}s.mesh(i,e,"镜湖渡口 · The pier")}function eb(i,e,t,n){let s=mt(sl,rl,yo),r=new ln(4274);Ao(r,s,al,!0);let o=24,a=48;function l(h){let u=-Math.PI*.5+h*Te/o;return Je(u,a).add(s)}for(let h=1;h<o;h++){let u=l(h),d=[3,9,16,22].includes(h)?r.R(3.41,12.4):19.25;if(h===12||h===13||(r.pier(u,2.117,d,9,d<15),t.disk(u.x,u.y,2.32,u.z+d),d<15))continue;let f=pe(u,d);r.lathe(f,[[0,1.491],[.749,1.348],[2.461,1.21],[3.83,.879],[4.32,.831],[4.59,1.017],[4.75,.829],[8.143,.047]],[10,9,2,5,6,5,5],12),r.orb(pe(f,8.34),.23,6),[2,8,11,15,21,23].includes(h)||r.arch(f,pe(l(h+1),d),6.951,1.51,2.43,9,10)}for(let h=0;h<8;h++){let u=Te*(h+.5)/8,d=Je(u,31.42).add(s);Is(r,d,1.182,2.432),si(r,pe(d,2.41),1.56),t.disk(d.x,d.y,1.211,d.z+4.713)}let c=Vu(r,t,n,s,1.719);for(let h=0;h<17;h++){let u=mt(73,ol+.691+h*1.364,yo-.563);if(r.block(u,7.23,1.356,1.121,h%5===1?10:9,0,.043),h%3===0||h===16)for(let d of[-1,1]){let f=pe(u,.546);f.x+=d*3.38,r.pier(f,.291,1.139,9),r.rod(pe(f,-8.6),f,.546,0,10),si(r,pe(f,1.136),.912),t.disk(f.x,f.y,.301,f.z+2.6)}}return r.mesh(i,e,"白石潮坛 · Old datum"),Gu(i,e,c,1.719)}function tb(i,e,t){let n=new ln(3937);function s(r){return mt(r,Es(r),qi)}for(let r=0;r<80;r++){let o=Se(Xi,ji,(r+.5)/80);if(Math.abs(o-ni)<=21||Math.min(o-Xi,ji-o)<12)continue;let a=s(o),l=Math.asin((o-73)/716),[c,h]=gr(l),u=2.61/Math.cos(l);n.block(pe(a,-1.06),u,7.86,2.1,2,l,.081),n.block(pe(a,-2.16),u,8.35,.61,5,l,.036);for(let d of[-1,1]){let f=zt(a,h,3.535*d,c,0);t.box(f.x,f.y,u+.041,.239,l,qi+1.123),n.block(pe(f,-.031),u,.669,.117,5,l);for(let m of[.31,1.023]){let b=pe(f,m);n.rod(b.clone().addScaledVector(c,-u*.54),b.clone().addScaledVector(c,u*.54),.059,6,7)}if(n.lathe(f,[[0,.229],[.28,.197],[.33,.171],[.793,.129],[1.055,.199],[1.166,.216],[1.276,.116]],[5,6,11,5,5,6],8,l),r%4===0&&si(n,pe(f,1.29),.72),r%6===0){let m=pe(f,-2.53);n.lathe(m,[[-11.75,.039],[-4.7,.458],[-2.71,.51],[-2.13,.77],[-.16,1.061],[0,1.072]],[6,5,6,5,1],9),n.rod(m,zt(m,h,54,pt,-37),.846,5,11,3.9)}}n.block(pe(a,-.012),u,.054,.039,6,l,.002)}for(let r of[ni,Xi,ji]){let o=r===ni,a=o?23:13.5,l=s(r);Ao(n,l,a),n.lathe(l,[[-31,.12],[-19.6,a*.24],[-17,a*.38],[-14,.43*a],[-13,.58*a],[-11,.65*a],[-7,.84*a],[-6,.861*a],[-5.7,.975*a],[-4.66,a],[-4.27,a*1.05],[-3.4,a*1.02],[-2.91,a],[-2.19,1.043*a],[-1.85,1.04*a],[-1.2,a]],[6,5,3,5,6,5,0,6,11,5,6,5,0,6,5],48);let c=o?36:24;for(let h=0;h<c;h++){let u=Te*h/c,d=Math.sin(u)*a;if(Math.abs(d)<5.27)continue;let f=Je(u,a-1).add(l),m=Je(u+Te/c,a-1).add(l);if(n.pier(f,.356,1.47,2),t.disk(f.x,f.y,.37,f.z+1.52),n.orb(pe(f,1.598),.163,h%3===0?8:6),Math.abs(m.y-l.y)>4.47){for(let b of[.41,1.05])n.rod(pe(f,b),pe(m,b),.068,5);t.box((f.x+m.x)*.5,(f.y+m.y)*.5,f.distanceTo(m),.14,Math.atan2(m.y-f.y,m.x-f.x),qi+1.146)}if(h%3===0){let b=pe(f,-1.26),g=pe(l,-28.3);n.tube([b,b.clone().lerp(g,.48).addScaledVector(Je(u),1.85),g],[.437,.649,.231],6)}}if(o){let u=[];for(let d=0;d<=6;d++){let f=.369+d*(Math.PI-.738)/6,m=Je(f,18.41).add(l);n.pier(m,1.08,11.31,9),t.disk(m.x,m.y,1.27,m.z+11.31),n.rod(pe(m,5),zt(m,sn,40,pt,18),.729,5,9,1.31),u.push(pe(m,11.28)),d&&n.arch(u[d-1],u[d],4.63,.98,1.842,2,9)}n.wheel(pe(l,.038),cn,sn,5.51,32,5)}else Is(n,l,1.713,2.47),t.disk(l.x,l.y,1.77,l.z+5.9),si(n,pe(l,2.43),2.647),n.wheel(pe(l,4.12),cn,pt,2.87,32,5),n.rod(pe(l,1.21),zt(l,sn,69,pt,-34),2,11,13,5.43)}n.mesh(i,e,"云上长廊 · The rim")}var nb=[10,22,42,58,77,97,111,131,150,170,187,203,222,236,250,265];function ib(i,e){let t=Gn[2][1],n=[];for(let s of nb){let r=!1;for(let o of[0,1,-1,2,-2]){let a=s+o,[l,c]=t[a],[h,u]=t[a+1],d=Math.atan2(u-c,h-l);for(let f of[-1,1]){let m=l-f*Math.sin(d)*2.12,b=c+f*Math.cos(d)*2.12,g=i.land.sample(m,b);if(!(i.land.road(m,b)<1.186||i.resolve(m,b,g+.23,.566,!0))){n.push(mt(m,b,g)),i.disk(m,b,.278,g+2.644),e.stamp(m,b,.714,g+1.93,.473),r=!0;break}}if(r)break}}return n}function Wu(i,e,t,n){let s=new ln(87216),r=ib(t,n),o=[],a=[],l=[];for(let u of r){s.lathe(u,[[-.55,.283],[0,.279],[.16,.306],[.227,.281],[.3,.207],[.389,.199],[.437,.211],[.484,.162],[.536,.113],[1.327,.079],[1.376,.116],[1.461,.091],[1.49,.21]],[0,2,1,6,0,6,5,11,14,5,6,5],8);for(let f=0;f<4;f++){let m=f*Math.PI*.5+.317;s.rod(Je(m,.124,.516).add(u),Je(m,.084,1.31).add(u),.014,6,5)}si(s,pe(u,1.504),.922);let d=pe(u,2.973);s.rod(pe(u,2.582),pe(u,3.376),.039,6,7,.011),s.ring(d,cn,pt,.214,.029,5,20,5),s.ring(d,sn,pt,.193,.015,6,20,5),s.orb(d,.081,8,7);for(let f=0;f<2;f++){let m=o.length/3,b=f?2.798:2.949,g=f?.886:1.393,p=f?.14:.268;for(let _=0;_<=20;_++)for(let M=0;M<=4;M++){let v=_/20,x=M/4,w=-g*v+Math.max(0,1-Math.abs(x-.5)*2)*.24*v**4;if(o.push(u.x+w,u.y+.107*f,u.z+b+(x-.5)*p-.473*v-.24*f*v),a.push(v,x),!_||!M)continue;let A=m+_*5+M;l.push(A-6,A-5,A,A-6,A,A-1)}}}s.mesh(i,e,"系红绸的路灯 · Post road",!1);let c=new dt;c.setAttribute("position",new at(o,3)),c.setAttribute("uv",new at(a,2)),c.setIndex(l);let h=i.shader(`
        varying vec2 vUv;
        varying vec3 vPos;
        void main(){
            vPos=position;vUv=uv;
            float t=uv.x;
            float curl=dot(position,vec3(.39,.21,.9))+t*6.8-uTime*4.186;
            vPos.y+=.286*t*sin(curl)+.147*t*wind(position.xy)+.32*t;
            vPos.z+=t*(.167*sin(curl*1.217)+.097*sin(curl*2.08)+.003*uv.y);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Wt+`
        varying vec2 vUv;
        varying vec3 vPos;
        void main(){
            vec3 n=faceNormal(vPos);
            if(distance(cameraPosition,vPos)<1.213+dither()*.65)discard;
            float light=shade(vPos,n,.694);
            float border=min(min(vUv.y,1.-vUv.y),1.-vUv.x);
            vec3 tint=mix(vec3(.683,.012,.003),vec3(.971,.591,.16),1.-smoothstep(.007,.036,abs(border-.064)));
            vec3 rgb=lightSurface(tint,n,vPos,0.,.97,light)+tint*(.193+.67*light*abs(dot(n,uSun)));
            gl_FragColor=paint(vPos,rgb);
        }`);i.add(new Le(c,h),!1)}function Po(i,e){if(e.riding)return"land";let t=e.nearest();if(t===0)return"embark";if(t===1)return"return";if(i.z>800)return"descend";if(i.y>=2382)return"ascend";let n=([s,r],o)=>Math.hypot(i.x-s,i.y-r)<o;return n(Rn[1],9.26)?"bell":n(Rn[0],8.71)?"sundial":""}var sb=[[26,274.3],[42,274.6],[61,285],[63,322],[31,374],[5,442],[8,548],[35,622],[73,733],[113,911],[139,1061],[177,1197],[213,1344],[203,1430],[185,1490],[154,1527],[103,1582],[73,1640],[64,1759],[26,1846],[12,1928],[18,2007],[54,2096],[82,2179],[101,2287],[106,2321],[91,2346],[73,2347.4]];function rb(){let i=new tr(sb.map(([e,t])=>new N(e,t,et)),!1,"centripetal");return i.arcLengthDivisions=1536,i}var ab=new N(6.177,-1.014,2.463),Ro=new N,qu=new N,Co=class{constructor(e,t,n,s){this.ship=t.ship,this.actor=n,this.chase=s,this.r=e,this.curve=rb(),this.riding=!1,this.elapsed=0,this.length=51,this.port=0,this.deck=()=>this.actor.position.z-.01}nearest(){let{x:e,y:t}=this.actor.position;return Math.abs(e-26)<=7&&t>=245&&t<273?0:Math.abs(e-73)<8&&t>2349&&t<2382?1:-1}prepare(e){this.riding=!1,this.port=e>=7?1:0,this.elapsed=0}start(e=this.nearest()){return e<0||this.riding?!1:(this.port=e,this.riding=!0,this.elapsed=0,this.actor.speed=0,this.actor.velocity.set(0,0),this.actor.lift=0,this.actor.turn=0,this.actor.jumping=!1,this.actor.air=0,this.actor.slope=0,this.chase.yaw=0,this.chase.pitch=0,this.chase.zoom=4.67,this.r.invalidate(),!0)}advance(e){return this.riding?(this.elapsed+=e,this.elapsed>=this.length):!1}get fraction(){let e=this.riding?ze(this.elapsed/this.length):0;return .5-.5*Math.cos(Math.PI*e)}pose(e){let{riding:t,actor:n,ship:s,port:r}=this,o=t?ze(this.elapsed/this.length):0,a=this.fraction,l=r?1-a:a,c=this.curve.getPointAt(l),h=this.curve.getTangentAt(l),u=Math.atan2(h.y,h.x)+(r&&t?Math.PI:0),d=t?Math.sin(o*Math.PI):0;if(s.rotation.set(.017*Math.sin(e*1.228),.009*Math.sin(e*1.367+.17),u,"ZYX"),s.position.copy(c),s.position.z+=.083*Math.sin(e*1.451)+.03,this.r.U.uWake.value.set(c.x,c.y,u,d),!t)return;n.position.copy(ab).applyQuaternion(s.quaternion).add(s.position),n.yaw=Math.PI*.5-u;let f=this.chase,m=this.r.camera,b=.53*Math.sin(Te*(1.672*a-.25))+.201+.497*Math.exp(-((a-.515)**2)*51),p=(r?Math.PI:0)+f.yaw+b,_=ze(.034+.067*Math.cos(a*Te*1.57)-f.pitch,-.125,.975),M=(39.57+Math.sin(a*Te*2.7)*5.24)*f.zoom/4.67;Ro.copy(c),Ro.z+=10.32+2.06*Math.sin(o*Te),qu.set(-M*Math.sin(p)*Math.cos(_),-M*Math.cos(p)*Math.cos(_),M*Math.sin(_)),m.position.copy(Ro).add(qu),m.position.z=Math.max(et+1.78,m.position.z),m.fov=50+19*be(1.43,.694,m.aspect),m.updateProjectionMatrix(),m.lookAt(Ro)}};function Xu(i,e,t){let s=[[-125,559,.41,.936],[-78,608,-1.23,.86],[-180,947,-.045,.824],[-80,1260,-.8,1.26],[442,1606,.659,.92],[191,1811,2.01,.807],[-231,2259,.477,1.023],[272,2370,2.891,1.16],[322,2358,2.559,.923],[-274,2373,.078,1.114]].map(([r,o,a,l],c)=>{let h=i.add(new Le(e["sloop"+c%2],t));return h.name="驳船 "+(c+1),h.scale.setScalar(l),{mesh:h,x:r,y:o,yaw:a}});return r=>{for(let{mesh:o,x:a,y:l,yaw:c}of s){let h=r*.049+a*.317;o.position.set(a+4*Math.cos(h),l+5.1*Math.sin(h),et+.037+.14*Math.sin(h*21.83)),o.rotation.set(.039*Math.sin(h*19.37),.026*Math.cos(h*22.67),c+.172*Math.sin(h),"ZYX")}}}var Io=[209+211*3.876/12,1618-665*3.876/12,-15.51];function ju(i){let e=St(842),t=132,n=[];for(let o=0;o<t;o++)n.push(e(-4.05,4.05),e(2.98,5.25),e(-.931,.667),e(.078,.39));let s=i.shader(`
        attribute vec4 spray;
        uniform vec3 uLedge;
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            float time=uv.y*3.829;
            float w=position.x*spray.w;
            float phase=spray.x*16.572+time*11.74-uTime*7.327;
            vec3 flow=vec3(-.30246,.953164,0.);
            vec3 across=vec3(flow.y,-flow.x,0.);
            vPos=uLedge+flow*(spray.y*time-1.+.118*sin(phase))
                 +across*(spray.x+spray.z*time+w*(1.+.39*time)+.112*cos(phase*1.391)*time);
            vPos.z-=4.905*time*time-.13*sin(phase*.62);
            vUv=vec2(spray.x+uv.x*.19,time-uTime);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,`
        varying vec3 vPos;
        varying vec2 vUv;
        void main(){
            if(vPos.z<SEA-.19)discard;
            vec3 flow=texture2D(uStone,vUv*vec2(.324,.132)).rgb;
            float density=flow.r+.48*flow.g;
            if(density<.286)discard;
            vec3 c=vec3(.692,.869,.959)*(.172+density*density);
            c*=mix(vec3(1.03,1.08,1.17),vec3(1.41,.647,.35),uLate);
            gl_FragColor=paint(vPos,c);
        }`,{uLedge:{value:new N(...Io)}}),r=It(new Ft(1,1,1,65),{spray:[4,n]});r.boundingSphere=new kn(new N(Io[0]-2,Io[1]+6,-53),57),i.add(new Le(r,s))}function Ku(i){let e=St(2889),t=[],n=[];function s(c,h,u,d,f,m,b=0){t.push(c,h,u,m),n.push(d,f,e(-100,100),b)}let[r,o]=Io;for(let c=0;c<21;c++)s(r-3+e(-6,4),o+14+e(-4,8),et+e(.37,9.42),e(13,42),e(8,21),e(.19,.62),1);for(let c=0;c<16;c++)s(r-1+e(-4,7),o+9+e(-3,4),et+e(13,56),e(7,22),e(19,38),e(.13,.25),1);for(let[c,h,u,d,f,m]of[[1687,4386,624,926,301,.36],[1953,4527,941,1196,237,.37],[1463,4491,343,996,121,.419],[804,3264,165,804,181,.28],[-829,2987,171,817,126,.25],[98,1851,-18,572,98,.38],[285,1563,-43,484,66,.39],[-119,1125,-64,408,52,.37],[134,884,-62,292,37,.321],[24,1751,162,1650,331,.068],[82,2569,615,1212,179,.11],[759,2682,277,1256,286,.25],[-540,1301,161,402,84,.18],[847,903,172,522,98,.239],[370,698,83,238,79,.16],[-375,815,91,178,42,.329],[362,987,-61,369,75,.291],[11,665,-69,238,43,.36],[-40,531,-68,219,38,.246],[-153,396,-61,279,39,.33],[-131,-45,10,89,13,.19],[-104,102,-13,62,12,.208],[135,-54,23,104,15,.173],[-52,195,-77,65,11,.24],[57,2234,924,838,214,.096],[-343,2347,1021,506,75,.18],[456,2151,916,569,168,.17]])s(c,h,u,d,f,m);for(let c=0;c<23;c++){let h=Te*c/23;s(117+e(310,671)*Math.cos(h),1548+e(667,889)*Math.sin(h),et+e(8,76),e(330,854),e(59,138),e(.12,.31))}let a=i.shader(`
        attribute vec4 place,scale;
        varying vec3 vPos;
        varying vec4 vCover;
        varying vec2 vCloud;
        void main(){
            vec3 p=place.xyz;
            float rapid=scale.w;
            float seed=scale.z;
            float age=fract(uTime*.235+seed);
            float strength=mix(1.,(1.-abs(age*2.-1.)),rapid);
            float move=sin(.047*uTime+seed)*scale.x*.091;
            p.x+=move*.424-rapid*age*4.4;
            p.z+=rapid*age*7.;
            vec2 side=vec2(viewMatrix[0].x,viewMatrix[1].x);
            vPos=p+vec3(side*position.x*scale.x,position.y*scale.y);
            vCover=vec4(position.xy*2.,place.w*strength,rapid);
            vCloud=uv*vec2(.39,.166)+vec2(seed+uTime*mix(.0031,.039,rapid),seed*.271-uTime*.00376);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,`
        varying vec3 vPos;
        varying vec4 vCover;
        varying vec2 vCloud;
        void main(){
            float radial=dot(vCover.xy,vCover.xy);
            if(radial>1. || vPos.z<SEA-.21)discard;
            vec3 weather=texture2D(uStone,vCloud).rgb;
            vec2 q=texture2D(uStone,vCloud*2.83-vec2(uTime*.003,0.)).rg;
            float d=distance(vPos,cameraPosition);
            float rho=weather.g*.62+weather.r*.35+q.y*.38+q.x*.16;
            float a=1.-smoothstep(.0,.994,radial);
            a*=sat(1.596*rho-.391)*vCover.z*smoothstep(3.,73.,d)*mix(.71,.96,vCover.w);
            vec3 fog=mix(vec3(.836,.891,.947),vec3(.971,.669,.471),uLate);
            float bright=pow(sat(dot(normalize(vPos-cameraPosition),uSun)),13.);
            fog+=vec3(.237,.154,.064)*(bright+vCover.w);
            gl_FragColor=vec4(fog,a);
        }`,{},{transparent:!0,depthWrite:!1,forceSinglePass:!0}),l=i.add(new Le(It(new Ft(1,1),{place:[4,t],scale:[4,n]}),a));l.frustumCulled=!1,l.renderOrder=121}function Yu(i){let e=St(1034),t=[];for(let r=0;r<1340;r++)t.push(e(),e(),e(),e());let n=i.shader(`
        attribute vec4 seed;
        varying float vBright;
        varying vec2 vUv;
        void main(){
            vec3 span=vec3(31.,31.,16.);
            vec3 t=vec3(-uTime*.876,uTime*.071+.289*sin(seed.y*52.+1.678*uTime),uTime*.052+.416*sin(seed.w*42.+uTime*1.29));
            vec3 pos=uPlayer+(fract(seed.xyz+(t-uPlayer)/span)-.5)*span;
            float d=length(pos-uPlayer);
            vBright=(1.-smoothstep(8.,14.,d))*smoothstep(.56,2.1,d)*(.526+.474*sin(uTime*3.36+seed.w*64.));
            vUv=uv;
            vec4 p=viewMatrix*vec4(pos,1.);
            p.xy+=position.xy*(.022+.077*seed.z*seed.z*seed.x);
            gl_Position=projectionMatrix*p;
        }`,`
        varying float vBright;
        varying vec2 vUv;
        void main(){
            float d=length(vUv-.5);
            float alpha=vBright*(1.-smoothstep(.0,.49,d));
            gl_FragColor=vec4(1.,.876,.534,alpha);
        }`,{},{transparent:!0,depthWrite:!1,forceSinglePass:!0}),s=i.add(new Le(It(new Ft(1,1),{seed:[4,t]}),n),!1);s.frustumCulled=!1,s.renderOrder=128}function ob(){let i=[],e=[],t=[];function n(o,a,l,c,h){return i.push(o,a,l),e.push(c,h),i.length/3-1}function s(o,a=1){let l;for(let[c,h,u,d,f]of o){let m=Array.from({length:8},(b,g)=>n(c+d*Math.cos(g*Te/8),h,u+f*Math.sin(g*Te/8),0,a));if(l)for(let b=0;b<8;b++){let g=(b+1)%8;t.push(l[b],l[g],m[g],m[g],m[b],l[b])}l=m}}s([[0,-.441,.007,.023,.024],[0,-.215,0,.076,.067],[0,0,0,.095,.089],[0,.171,.011,.078,.073],[0,.279,.043,.076,.072],[0,.33,.041,.046,.048]]),s([[0,.287,.032,.039,.037],[0,.48,.015,.001,.001]],.138);for(let o of[-1,1]){t.push(n(0,-.256,0,0,1),n(.081*o,-.183,0,0,1),n(.166*o,-.599,.054,0,.881)),t.push(n(0,-.256,0,0,1),n(0,-.382,0,0,.956),n(.166*o,-.599,.054,0,.884));let a;for(let[l,c,h,u]of[[.031,0,0,.114],[.232,.026,.015,.183],[.552,.112,0,.141],[.83,.081,-.008,.109],[1.079,-.04,-.043,.056],[1.208,-.121,-.073,.003]]){let d=l>.978?.283:1,f=[n(l*o,c-u,h-.043,1,d),n(l*o,c+.023,h+.026,1,d),n(l*o,c+u,h,1,d)];if(a)for(let m=0;m<2;m++)t.push(a[m],a[m+1],f[m+1],f[m+1],f[m],a[m]);a=f}for(let l=0;l<5;l++){let c=.709+.074*l;t.push(n(o*c,.026,0,1,1),n(o*(c+.088),.037,.018,1,.861),n(o*(c+.186),-.189,-.064,1,.561))}}let r=new dt;return r.setIndex(t),r.setAttribute("position",new at(i,3)),r.setAttribute("colour",new at(e,2)),r}function Ju(i){let e=St(92103),t=[],n=[],s=[];function r(u,d,f,m,b,g,p,_,M,v){t.push(u,d,f,_),n.push(m,b,g,p),s.push(M,e(0,Te),e(.32,.918),v)}function o(){return e()+e()+e()+e()-2}for(let u=0;u<327;u++){let d=u<227?e(412,914):u<299?e(227,538):e(127,266),f=o()*.117+(u>300?u%2?.169:-.169:.021),m=.186-.013*Math.sin(16*f)+.024*o()+1.374*f*f,b=e(18,76),g=e(19,46),p=e(-.66,.47)+(u%3===0?Math.PI:0),_=e(3.19,7.36)/b;r(f*d-b*Math.sin(p),d-g*Math.cos(p),d*m,b,g,e(1,5.8),_,e(.66,1.31),p,1)}for(let[u,d,f,m,b]of[[-25,193,2,16,.91],[13,386,-73,24,.657],[194,1250,-57,35,.793],[109,1509,-44,27,.919],[75,2217,-61,13,.86],[51,2388,-32,23,.947],[97,2251,1047,36,1.36],[-52,-23,34,11,.877],[105,56,22,10,1.07]])for(let g=0;g<m;g++){let p=e(18,79);r(u+o()*17,d+o()*16,f+e(-2.87,8.43),p,p*e(.61,1.11),e(.96,4),e(4.3,9.7)/p,e(.597,1.22)*b,e(0,Te),0)}let a={value:-60};for(let u=0;u<34;u++){let d=u%2?1:-1;r(87.5+d*e(4.1,14.7),e(41.8,53.8),e(7,10.1),d*e(5,11.37),e(2,9.2),e(3.1,7.53),e(.06,1.34),e(.51,.91),e(0,Te),2)}let l=`
        uniform float uStrike;
        attribute vec4 home,orbit,flight;
        attribute vec2 colour;
        varying vec3 vPos;
        varying vec2 vTone;
        void main(){
            float a=flight.x+orbit.w*uTime;
            vec3 bird=home.xyz+vec3(orbit.x*sin(a),orbit.y*cos(a),orbit.z*sin(2.2*a+flight.y));
            float heading=atan(-orbit.y*sin(a),orbit.x*cos(a))-PI*.5;
            float beat=flight.y+uTime*(10.3+flight.z*2.7);
            float flap=smoothstep(.15,.83,sin(1.63*uTime+flight.y));
            if(flight.w>1.5){
                float t=uTime-uStrike-orbit.w;
                if(t<0. || t>17.){gl_Position=vec4(3.,3.,3.,1.);return;}
                vec2 forward=vec2(orbit.x,orbit.y);
                forward.x+=3.14*cos(t*.81+flight.y);
                bird.xy=home.xy+forward*t;
                bird.z=home.z+orbit.z*sqrt(t)+1.78*t+sin(2.07*t+flight.x);
                heading=atan(forward.y,forward.x)-PI*.5;
                flap=max(flap,1.-smoothstep(.0,4.5,t));
            }
            float tilt=.26+.226*sin(1.14*uTime+flight.y);
            vec3 p=position*home.w;
            if(colour.x>.5){
                float alpha=tilt+flap*.81*sin(beat);
                float beta=tilt-.5+flap*.904*sin(beat-1.11);
                float x=min(abs(position.x),.55),y=max(.0,abs(position.x)-.55);
                p.x=sign(position.x)*home.w*(cos(alpha)*x+cos(beta)*y);
                p.z+=home.w*(sin(alpha)*x+sin(beta)*y);
            }
            p.xz=rotate2(.254+.36*cos(2.47*a+flight.y))*p.xz;
            p.xy=rotate2(heading)*p.xy;
            vPos=bird+p;
            vTone=vec2(colour.y,flight.w>1.5?.22:flight.w);
            if(flight.w>1.5){
                float t=uTime-uStrike-orbit.w;
                vPos=bird+p*smoothstep(0.,.44,t)*(1.-smoothstep(12.,17.,t));
            }
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,c=`
        varying vec3 vPos;
        varying vec2 vTone;
        void main(){
            vec3 n=faceNormal(vPos);
            float side=abs(dot(n,uSun));
            vec3 white=vec3(1.,.945,.851)*(skyLight(n)+sunshine()*(.19+.761*side));
            white+=vec3(1.267,1.526,1.791)*vTone.y;
            vec3 shade=mix(white,vec3(.086,.048,.057)*(.526+side),uLate*.921);
            gl_FragColor=paint(vPos,shade*mix(.17,1.,vTone.x));
        }`,h=i.add(new Le(It(ob(),{home:[4,t],orbit:[4,n],flight:[4,s]}),i.shader(l,c,{uStrike:a})));return h.frustumCulled=!1,h.renderOrder=8,u=>{u-a.value>13.7&&(a.value=u)}}function Zu(){let i=null,e,t,n,s,r,o=!1,a=0,l=St(5415);function c(p,_,M="bandpass"){let v=i.createBufferSource(),x=i.createBiquadFilter(),w=i.createGain();return v.buffer=t,v.loop=!0,x.type=M,x.frequency.value=p,x.Q.value=_,w.gain.value=0,v.connect(x).connect(w).connect(e),v.start(0,l(0,6)),{level:w.gain,cut:x.frequency}}function h(){let p=window.AudioContext||window.webkitAudioContext;if(!p)return!1;i=new p,e=i.createGain(),e.gain.value=0,e.connect(i.destination),t=i.createBuffer(2,Math.round(11*i.sampleRate),i.sampleRate);for(let _=0;_<2;_++){let M=t.getChannelData(_);for(let v=0;v<M.length;v++)M[v]=l(-1,1)}return r=c(440,.48),n=c(190,.51,"lowpass"),s=c(1942,.91),!0}async function u(){return!i&&!h()?!1:(await i.resume(),o=!o,e.gain.setTargetAtTime(o?.523:0,i.currentTime,.082),o)}function d(p,_,M,v=0,x="lowpass"){let w=i.currentTime+v,A=i.createBufferSource(),R=i.createBiquadFilter(),y=i.createGain();A.buffer=t,A.playbackRate.value=l(.88,1.14),R.type=x,R.frequency.value=p,R.Q.value=.843,y.gain.setValueAtTime(1e-4,w),y.gain.exponentialRampToValueAtTime(_,w+.011),y.gain.exponentialRampToValueAtTime(1e-4,w+M),A.connect(R).connect(y).connect(e),A.start(w,l(0,9),M+.066)}function f(p){let _=i.createOscillator(),M=i.createGain(),v=l(1890,2900);_.frequency.setValueAtTime(v,p),_.frequency.exponentialRampToValueAtTime(v*1.41,p+.062),_.frequency.exponentialRampToValueAtTime(v*.873,p+.199),M.gain.setValueAtTime(1e-5,p),M.gain.exponentialRampToValueAtTime(.0078,p+.036),M.gain.exponentialRampToValueAtTime(1e-5,p+.204),_.connect(M).connect(e),_.start(p),_.stop(p+.219)}function m(p,_,M,v){if(!o||!i)return;let{x,y:w,z:A}=_.position,R=i.currentTime,y=.64+.18*Math.sin(p*.67)+.14*Math.sin(p*.319),S=1-be(0,29,A-et),P=be(et,148,A);if(n.level.setTargetAtTime(.176+.283*y+.097*P,R,.174),n.cut.setTargetAtTime(120+124*y+5.4*_.speed,R,.27),r.level.setTargetAtTime(.094*y+.027*P+.016*_.speed,R,.37),r.cut.setTargetAtTime(432+139*P+131*y,R,.25),s.level.setTargetAtTime(S*(.086+.047*Math.sin(1.69*p)+.117*Number(v)),R,.34),M&&_.speed>.49&&!_.jumping&&!v){let D=.5+.091*_.speed,U=cl(x,w)>et;d(l(170,327),1.62*D,.24),d(U?1041:l(1922,3177),D*(U?.139:.211),U?.137:.275,.016,"bandpass")}p>a&&(!v&&P<.85&&f(R+.084),a=p+l(7,23))}function b(p){i&&(p?i.suspend().catch(()=>{}):o&&i.resume().catch(()=>{}))}function g(){if(!i||!o)return!1;let p=i.currentTime+.017;d(733,.138,.141,.02,"bandpass");for(let[_,M,v]of[[85.2,.09,7.3],[192.7,.148,7.8],[242.4,.046,5.1],[356.8,.079,4.8],[436.6,.062,5.8],[671.9,.033,2.7],[913.2,.023,1.75],[1472.8,.013,1.21]])for(let x=0;x<2;x++){let w=i.createOscillator(),A=i.createGain();w.frequency.value=_+x*(.8+_*.0013),A.gain.setValueAtTime(0,p),A.gain.linearRampToValueAtTime(M*(x?.327:.762),p+.008),A.gain.exponentialRampToValueAtTime(3e-5,p+v),w.connect(A).connect(e),w.start(p),w.stop(p+v+.01)}return!0}return{toggle:u,update:m,freeze:b,bell:g}}var _n=1152,xi=i=>558+i*1.943,_i=i=>765-i*1.943,vr=([i,e])=>e>2150?e>2330?[658,150]:[703,66]:[xi(i),_i(e)],br=[vr(tn[6].xy),[608,226],[682,220],vr(tn[7].xy)];function cb(i){let e=i.port?1-i.fraction:i.fraction,t=1-e,n=i.port?-1:1,s=[],r=[];for(let o=0;o<2;o++){let[a,l,c,h]=br.map(u=>u[o]);s.push(a*t*t*t+3*l*e*t*t+3*c*e*e*t+h*e*e*e),r.push(n*((l-a)*t*t+2*(c-l)*t*e+(h-c)*e*e))}return{point:s,yaw:Math.atan2(r[0],-r[1])}}var lb=["铜盘上最深的那道刻痕，曾经是镜湖的岸。沿系红绸的路灯下行，便是渡口。","日光穿过游针，指向三公里外那座悬在半空的潮仪。","断拱间仍留有悬挂浮标的小环。走到尽头，能看见对岸的雪线。","旧岸的水钟已经停摆。开启环境声，敲一下铜钟，林中的白鸟便会飞起来。","冷杉间的小路通向渡口。顺着下坡的方向走，留意林间的白帆。","石灯的火留给夜航的人。往西绕过山脊，就能走到镜湖。","从木栈桥登上归帆号，穿过断渡槽，去看塔下的白石潮坛。","踏上圆坛，借潮仪登上悬塔。沿南面的栈桥走，可以乘船回到旧岸。","这里比镜湖高出一千一百二十八米。从南侧回望，来时的船已经小得看不清了。"];function hb(i,e){let t=i.getContext("2d",{alpha:!1}),n=t.createImageData(_n,_n),s=n.data,r=St(7654),o=0;for(let a=0;a<_n;a++){let l=(765-a)/1.943;for(let c=0;c<_n;c++){let h=(c-558)/1.943,u=e.sample(h,l)-et,d=r(-4,4)+bt(h*.12,l*.12)*3,f,m,b;if(u>=0){let g=e.sample(h+.76,l)-e.sample(h-.76,l),p=e.sample(h,l+.76)-e.sample(h,l-.76),_=ze(.507+(g-p)*.33,.06,1),M=.14+.36*Math.hypot(g,p),v=Math.abs(u-Math.round(u/4)*4),x=Math.abs(u-Math.round(u/20)*20),w=_*59+26*ze(u/123)+d+9*bt(.061*h,.046*l),A=(1-be(.05,M,v))*27+(1-be(0,.743+M,x))*19,R=w-A,y=1-be(0,3.8,u);f=42+R*1.41+73*y,m=72+R+47*y,b=61+R*.51+22*y}else{let g=be(-36,-.5,u),p=be(2,89,a)*be(2,79,_n-c)*be(0,84,c)*be(1,72,_n-a);f=13+g*19+d*.47,m=40+p*11+g*40+d*.67,b=48+p*11+g*35+d*.61}s[o++]=f,s[o++]=m,s[o++]=b,s[o++]=255}}t.putImageData(n,0,0),t.strokeStyle="#e3d3a73b",t.lineWidth=.8;for(let a=48;a<_n;a+=96)t.beginPath(),t.moveTo(a,0),t.lineTo(a,_n),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(_n,a),t.stroke();t.strokeStyle="#dabf7a40";for(let a=0;a<1850;a++){let l=r(-270,284),c=r(-194,386);e.sample(l,c)>et-2||(t.beginPath(),t.moveTo(xi(l),_i(c)),t.lineTo(xi(l)+r(1,12),_i(c)),t.stroke())}t.lineJoin="round",t.lineCap="round";for(let[a,l]of Gn)t.beginPath(),l.forEach(([c,h],u)=>u?t.lineTo(xi(c),_i(h)):t.moveTo(xi(c),_i(h))),t.strokeStyle="#142f31b9",t.lineWidth=6.24*a,t.stroke(),t.strokeStyle="#ead295ee",t.lineWidth=2.95*a,t.stroke();t.beginPath(),As.forEach(([a,l],c)=>{c?t.lineTo(xi(a),_i(l)):t.moveTo(xi(a),_i(l))}),t.strokeStyle="#e7b27c",t.lineWidth=7.1,t.stroke(),t.strokeStyle="#ba4b30",t.lineWidth=3.8,t.stroke(),t.beginPath(),t.moveTo(...br[0]),t.bezierCurveTo(...br[1],...br[2],...br[3]),t.quadraticCurveTo(644,84,703,66),t.strokeStyle="#FAE3AE",t.lineWidth=2.86,t.setLineDash([6,10]),t.stroke(),t.setLineDash([]);for(let a=0;a<2;a++){t.strokeStyle="#eeca848a",t.lineWidth=a===0?1.2:.67;let l=a?18:14;t.strokeRect(l,l,_n-2*l,_n-2*l)}t.strokeStyle="#eed395bf",t.save(),t.translate(143,155);for(let a of[45,54,76])t.beginPath(),t.arc(0,0,a,0,Te),t.stroke();for(let a=0;a<32;a++){t.rotate(Te/32);let l=a%8?a%4?56:81:98;t.lineWidth=a%4?1.17:2.6,t.beginPath(),t.moveTo(0,17),t.lineTo(0,l),t.stroke(),a%4||(t.fillStyle=a%8?"#d8dfc89f":"#e6c891",t.beginPath(),t.moveTo(-8,23),t.lineTo(0,l),t.lineTo(0,23),t.fill())}t.restore(),t.font="27px Georgia, serif",t.textAlign="center",t.fillStyle="#ffe2a2",t.fillText("N",143,51),t.font='36px "Songti SC",serif',t.fillStyle="#f6d69ebf",t.fillText("镜　湖",415,214),t.font="20px Georgia,serif",t.fillStyle="#fff4c9a1",t.fillText("M I R R O R    L A K E",415,253),t.fillStyle="#ffebb9",t.fillText("100 m",971,1068),t.fillRect(874,1084,194,2);for(let a of[874,923,971,1019,1068])t.fillRect(a,1077,2,14);t.strokeStyle="#eccb8e9e",t.lineWidth=2,t.beginPath(),t.moveTo(557,184),t.lineTo(601,184),t.lineTo(594,195),t.lineTo(567,195),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(581,184),t.lineTo(581,141),t.lineTo(551,177),t.lineTo(581,177),t.lineTo(603,177),t.lineTo(586,150),t.stroke()}var $u=(i,e,t)=>{i.style.left=100*e/_n+"%",i.style.top=100*t/_n+"%"};function Qu(i,e){let t=document.getElementById("parchment"),n=document.getElementById("position"),s=document.getElementById("caption"),r=!1,o=tn.map((l,c)=>{let h=document.createElement("button"),u=document.createElement("button");h.type=u.type="button",u.className="pin"+([1,2,4].includes(c)?" reverse":""),$u(u,...vr(l.xy)),u.innerHTML="<span>"+l.name+"</span>",u.setAttribute("aria-label","前往"+l.name),h.innerHTML="<b>0"+(c+1)+"</b>"+l.name+"<span></span>";for(let d of[h,u])d.addEventListener("mouseenter",()=>a(c)),d.addEventListener("focus",()=>a(c)),d.addEventListener("click",()=>e(c));return document.getElementById("pins").append(u),document.getElementById("catalog").append(h),[h,u]});function a(l){s.textContent=lb[l],o.forEach(([c,h],u)=>{c.classList.toggle("chosen",l===u),h.classList.toggle("chosen",l===u)})}return function(c,h,u,d){r||(hb(t,i),r=!0);let{x:f,y:m,z:b}=c,g=d.riding?cb(d):null,p=b>800?vr(tn[8].xy):m>2320?vr(tn[7].xy):[xi(f),_i(m)];if($u(n,...g?.point??p),n.style.transform="translate(-50%,-50%) rotate("+(g?.yaw??h)+"rad)",o.forEach(([_],M)=>{let[v,x]=tn[M].xy,w=Math.hypot(f-v,m-x);_.lastElementChild.textContent=!g&&u===M&&w<21?"当前":M===8&&b<800?"浮塔":M===7&&m<2320?"湖心":w>999?(w/1e3).toFixed(1)+" km":Math.round(w)+" m"}),g){let _=d.port?6:7;a(_),s.textContent="归帆号正驶向"+tn[_].name+"，约 "+Math.max(1,Math.ceil(d.length-d.elapsed))+" 秒后靠岸。收起行旅图即可继续航行。"}else a(u)}}var vt=i=>document.getElementById(i),Ds=document.body,Do=i=>document.querySelector('[data-action="'+i+'"]'),ub={land:"直接靠岸",embark:"登船去白石潮坛",return:"乘船返回旧岸",ascend:"登上悬潮仪",descend:"返回白石潮坛",bell:"敲响铜钟",sundial:"拨动日晷"},pl;function Ls(i,e){vt("amount").style.width=8+92*i+"%",e&&(vt("progress").textContent=e)}function ml(){clearTimeout(pl),vt("retry").hidden=!0,Ls(1,"风从湖上来"),vt("loading").classList.add("done"),pl=setTimeout(()=>vt("loading").hidden=!0,760),vt("canvas").focus({preventScroll:!0})}function gl(i){clearTimeout(pl),vt("loading").classList.remove("done"),vt("loading").hidden=!1,vt("progress").textContent=i.message||"山谷载入中断，请刷新页面。",vt("retry").hidden=!1,vt("retry").onclick=()=>location.reload()}function ed(i,e,t){let n=vt("atlas"),s=vt("settings"),r=Qu(i,y=>{p(),t(y)}),o=vt("ticks"),a=vt("landmark"),l=vt("interact"),c,h="",u="",d="",f=0,m="";function b(y,S=1810){clearTimeout(c),vt("notify").textContent=y,vt("notify").classList.add("show"),c=setTimeout(()=>vt("notify").classList.remove("show"),S)}function g(y,S){Do(y).querySelector("use").setAttribute("href","#i-"+S)}function p(){n.open&&n.close(),s.open&&s.close(),vt("canvas").focus({preventScroll:!0})}function _(y,S,P,D,U){let V=y==="map"?n:s,z=V.open;if(p(),!z)if(Ds.classList.remove("quiet"),V.showModal(),V.scrollTop=0,V===n)r(S,P,M(S),U);else for(let H of s.querySelectorAll("[data-level]"))H.setAttribute("aria-pressed",String(D===H.dataset.level))}function M(y){if(y.z>800)return 8;if(y.y>2180)return 7;let S=0,P=1/0;for(let D=0;D<7;D++){let[U,V]=tn[D].xy,z=(y.x-U)**2+(y.y-V)**2;z<P&&(P=z,S=D)}return S}for(let y of[n,s])y.addEventListener("cancel",S=>{S.preventDefault(),e("close")}),y.addEventListener("click",S=>{if(S.target!==y)return;let P=y.getBoundingClientRect();(S.clientX<P.left||S.clientX>P.right||S.clientY<P.top||S.clientY>P.bottom)&&e("close")});for(let y of document.querySelectorAll("[data-action]"))y.dataset.action!=="run"&&y.addEventListener("click",()=>{y.blur(),e(y.dataset.action)});for(let y of s.querySelectorAll("[data-level]"))y.addEventListener("click",()=>{for(let S of s.querySelectorAll("[data-level]"))S.setAttribute("aria-pressed",String(S===y));e("quality",y.dataset.level)});document.fullscreenEnabled||(Do("full").hidden=!0);let v=[];for(let y=0;y<72;y++){let S=y%18===0,P=document.createElement(S?"strong":y%3===0?"b":"span");S&&(P.textContent=["N","E","S","W"][y/18]),o.append(P),v.push(P)}let x=document.createElement("span");x.className="goal",o.append(x);function w(y,S){for(let U=0;U<v.length;U++){let V=v[U],z=Vn(Te*U/72-y)*123;V.hidden=Math.abs(z)>178,V.hidden||(V.style.left=z.toFixed(2)+"px")}let P=S.y>2100?tn[0].xy:[73,3e3],D=Math.atan2(P[0]-S.x,P[1]-S.y);x.style.left=(Vn(D-y)*123).toFixed(2)+"px"}function A(y,S,P,D,U){if((P.engaged||D.riding)&&Ds.classList.remove("intro"),y<f&&y>f-.2)return;f=y+.087;let V=M(S),z=D.riding?"归帆号":tn[V].name;z!==h&&(a.textContent=z,h=z);let H=D.riding?"镜 湖  ·  航 行 中":"湖面以上 "+Math.max(0,Math.round(S.z-et)).toLocaleString("zh-CN")+" 米";H!==d&&(vt("height").textContent=H,d=H);let G=ub[Po(S,D)]||"";if(G!==u&&(u=G,l.hidden=!G,l.querySelector("span").textContent=G),D.riding){vt("distance").style.width=100*D.elapsed/D.length+"%";let J=D.port?"镜湖渡口":"白石潮坛";m!==J&&(vt("crossing").textContent="归帆号　·　驶向"+J),m=J}let F=!!D.riding;vt("journey").hidden===F&&(vt("journey").hidden=!F,Ds.classList.toggle("sailing",F)),F||w(P.yaw,S);let Y=vt("pilot");if(Y.hidden=!U.active,U.active){let J="渡口　"+Math.ceil(U.remaining)+" m",se=Y.querySelector("span");se.textContent!==J&&(se.textContent=J)}}function R(y){f=0,Ds.classList.toggle("intro",!y)}return{tick:A,restore:R,notify:b,panel:_,dismiss:p,icon:g,button:Do,isOpen:()=>n.open||s.open,photo:y=>Ds.classList.toggle("photo",y),quiet:()=>Ds.classList.toggle("quiet"),brighten:y=>g("light",y?"dusk":"sun"),audio:y=>{g("audio",y?"audio":"mute"),Do("audio").setAttribute("aria-pressed",String(y))}}}var Lo=()=>new Promise(i=>requestAnimationFrame(i)),Ki=i=>document.getElementById(i),xr=Ki("canvas");async function db(){Ls(.064,"展开行旅图"),await Lo();let i=lu(xr),e=await uu((C,Ce)=>Ls(C,Ce||"绘制山脊"));i.resources(e),fu(i),pu(i),bu(i,e);let t=xu(i,e);Ls(.61,"铺设旧岸山径"),await Lo();let n=yu(),s=Fu(i,n),r=Su(i,n),o=new vo(n),a=new xo(o),l=a.position,c=Ru(i,e),h=new _o(i.camera,a),u=new So(a,h),d=Lu(i,e),f=Nu(i,o,s),m=Hu(i,t.gate,o,s);Wu(i,t.gate,o,s);let b=zu(i,e,o,s),g=new Co(i,t,a,h),p=Xu(i,e,t.vessel);s.finish();let _=Ju(i);ju(i),Ku(i),Yu(i);let M=Zu(),v=0,x=0,w=!1,A=!1,R=!1,y=!0,S=!1,P=!1,D=matchMedia("(pointer:coarse)").matches,U=D?1:2,V="auto",z=0,H=0,G=!0,F=ed(n,Ee,C=>_e(C)),Y=Pu(xr,h,Ee);function J(C){u.stop(),a.warp(C),h.warp(C),g.prepare(C),A=!1,i.invalidate(),F.restore(C)}function se(C){P||(P=!0,Y.clear(),Ki("fade").classList.add("on"),setTimeout(()=>{C(),Y.clear(),Ki("fade").classList.remove("on"),P=!1},364))}function _e(C){F.dismiss(),R&&Ee("photo"),se(()=>J(C))}function Ne(){if(R||P)return;let C=Po(l,g);switch(C){case"land":_e(g.port?6:7);break;case"descend":_e(7);break;case"ascend":_e(8);break;case"embark":case"return":u.stop(),se(()=>g.start(C==="return"?1:0));break;case"sundial":Ee("light");break;case"bell":m.ring(v)&&(_(v),M.bell()||F.notify("开启环境声后可以听见钟声"));break}}async function Ee(C,Ce){switch(C==="escape"&&(F.isOpen()?C="close":document.body.classList.contains("quiet")?C="hide":R?C="photo":C="help"),C){case"close":Y.clear(),F.dismiss();break;case"map":case"help":Y.clear(),F.panel(C,l,h.yaw,V,g),Ki("trace").textContent=u.active?"结束循灯":u.near()?"循灯下山":"从山门循灯下山";break;case"guide":case"trace":if(P)return;if(F.dismiss(),u.active){u.stop();break}R&&Ee("photo"),u.begin()||(C==="trace"?se(()=>{J(0),u.begin()}):F.notify("靠近红绸路灯或打开行旅图，即可循灯下山",2970));break;case"centre":F.dismiss(),g.riding?(h.yaw=0,h.pitch=0,h.zoom=4.67):h.centre();break;case"light":w=!w,F.brighten(w);break;case"gate":_e(0);break;case"use":Ne();break;case"run":Ki("dash").setAttribute("aria-pressed",String(Ce)),F.notify(Ce?"奔跑":"漫步",960);break;case"audio":try{let ge=await M.toggle();F.audio(ge),F.notify(ge?"环境声已开启":"已静音")}catch{F.notify("浏览器暂未允许播放声音")}break;case"photo":R=!R,y=!0,document.body.classList.remove("quiet"),F.photo(R),F.button("figure").setAttribute("aria-pressed","true");break;case"figure":y=!y,F.button("figure").setAttribute("aria-pressed",String(y));break;case"shot":S=!0;break;case"hide":F.quiet();break;case"full":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{F.notify("此浏览器未允许全屏")}F.dismiss();break;case"quality":V=Ce,U=V==="auto"?D?1:2:Number(V),G=!0;break}}function je(){let C=Math.max(2,innerWidth),Ce=Math.max(2,innerHeight),ge=[85e4,159e4,V==="auto"?285e4:486e4][U],ue=Math.min(devicePixelRatio,U===0?.85:U===1?1.26:2.05,Math.sqrt(ge/(C*Ce)));document.body.classList.toggle("landscape",C>Ce),i.size(C,Ce,ue,U),z=H=0,G=!1}function j(C){V!=="auto"||v<1.6||R||P||C>.35||(z+=C,H++,z>=2.65&&(U>0&&H/z<(U===2?38:26)&&(U--,G=!0),z=H=0))}function Z(){let C=Ki("landmark").textContent;xr.toBlob(Ce=>{if(!Ce){F.notify("未能保存画面");return}let ge=document.createElement("a");ge.download="潮痕之上 · "+C+" "+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png";let ue=URL.createObjectURL(Ce);ge.href=ue,document.body.append(ge),ge.click(),ge.remove(),setTimeout(()=>URL.revokeObjectURL(ue),2e4),F.notify("已生成 PNG 画面")},"image/png")}addEventListener("resize",()=>{G=!0}),document.addEventListener("visibilitychange",()=>{M.freeze(document.hidden),fe=performance.now(),z=H=0});let ce=!1;xr.addEventListener("webglcontextlost",C=>{C.preventDefault(),ce=!0,gl(Error("图形设备暂时中断，正在等待浏览器恢复。"))}),xr.addEventListener("webglcontextrestored",()=>{i.invalidate(),G=!0,ce=!1,ml()});let fe=performance.now(),ye=0;function Ve(C){requestAnimationFrame(Ve);let Ce=Math.max(0,(C-fe)/1e3);if(fe=C,document.hidden||ce)return;let ge=F.isOpen();if(ge&&!G&&!S)return;G&&je();let ue=ge?0:Math.min(.098,Ce);v+=ue;let me=u.drive(ue,Y.poll(ue));if(g.advance(ue)&&!P&&_e(g.port?6:7),!A&&!g.riding&&!ge&&(a.move(P?{x:0,y:0}:me,h.yaw,ue),h.update(ue,me)),x=qt(x,Number(w),2.59,ue),g.pose(v),p(v),c.mesh.visible=y,i.U.uAbsent.value=y?0:1,!a.pause){let tt=c.update(v,ue,a,g.riding?g.deck:o.floor);M.update(v,a,tt,g.riding)}if(d(l,i.camera.position,U),f(l,U),b(l,U),m.rotate(v),r(l.x,l.y,l.z),F.tick(v,l,h,g,u),S){let tt=D?1920:3200;i.size(innerWidth,innerHeight,tt/Math.max(innerWidth,innerHeight),2)}i.draw(l,v,x),S&&(Z(),S=!1,G=!0),ye++,j(Ce)}Ls(.86,"点亮悬潮仪"),await Lo(),fe=performance.now(),Ve(fe),await Lo(),ml();async function ht(C){if(location.protocol==="file:")return;let Ce=Ki("stream");Ce.hidden=!1,Ce.disabled=!0,Ce.textContent="高清细节　0%";let ge=await du(ue=>i.upgrade(e,ue),ue=>{Ce.textContent="高清细节　"+Math.min(99,Math.floor(ue*100))+"%"},C);ge.length?(Ce.disabled=!1,Ce.textContent="重新载入高清细节 ↻",Ce.onclick=()=>ht(ge)):(Ce.hidden=!0,document.body.classList.add("polished"))}ht()}db().catch(i=>{console.error(i),gl(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
