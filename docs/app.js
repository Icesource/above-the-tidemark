(()=>{var Il=0,sc=1,Dl=2;var rc=1,Ll=2,On=3,Yn=0,$t=1,gn=2,Zn=0,Ri=1,ac=2,oc=3,cc=4,Fl=5,pi=100,Ul=101,Nl=102,Ol=103,kl=104,zl=200,Bl=201,Vl=202,Gl=203,Or=204,kr=205,Hl=206,Wl=207,ql=208,Xl=209,jl=210,Kl=211,Yl=212,Jl=213,Zl=214,ca=0,la=1,ha=2,Ci=3,ua=4,da=5,fa=6,pa=7,lc=0,$l=1,Ql=2,$n=0,eh=1,th=2,nh=3,ih=4,sh=5,rh=6,ah=7;var hc=300,Ni=301,Oi=302,ma=303,ga=304,er=306,os=1e3,Un=1001,zr=1002,Dt=1003,oh=1004;var tr=1005;var dn=1006,ba=1007;var vi=1008;var En=1009,uc=1010,dc=1011,ms=1012,va=1013,kn=1014,An=1015,gs=1016,xa=1017,_a=1018,bs=1020,fc=35902,pc=35899,mc=1021,gc=1022,an=1023,cs=1026,vs=1027,bc=1028,ya=1029,nr=1030,Ma=1031;var Sa=1033,ir=33776,sr=33777,rr=33778,ar=33779,wa=35840,Ta=35841,Ea=35842,Aa=35843,Ra=36196,Ca=37492,Pa=37496,Ia=37808,Da=37809,La=37810,Fa=37811,Ua=37812,Na=37813,Oa=37814,ka=37815,za=37816,Ba=37817,Va=37818,Ga=37819,Ha=37820,Wa=37821,qa=36492,Xa=36494,ja=36495,Ka=36283,Ya=36284,Ja=36285,Za=36286;var Us=2300,Br=2301,Nr=2302,Qo=2400,ec=2401,tc=2402;var ch=3200,lh=3201;var hh=0,uh=1,Qn="",Zt="srgb",Pi="srgb-linear",Ns="linear",ct="srgb";var Ei=7680;var nc=519,dh=512,fh=513,ph=514,vc=515,mh=516,gh=517,bh=518,vh=519,Vr=35044;var xc="300 es",In=2e3,Os=2001;var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,Gr=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function Ro(i,e,t){return(1-t)*i+t*e}function Fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*b,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),S=Math.atan2(_,p*x);g=Math.sin(g*S)/_,o=Math.sin(o*S)/_}let v=o*x;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+b*v,g===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new U,pl=new wn,He=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],x=s[1],M=s[4],v=s[7],_=s[2],S=s[5],A=s[8];return r[0]=a*b+o*x+l*_,r[3]=a*g+o*M+l*S,r[6]=a*p+o*v+l*A,r[1]=c*b+h*x+u*_,r[4]=c*g+h*M+u*S,r[7]=c*p+h*v+u*A,r[2]=d*b+f*x+m*_,r[5]=d*g+f*M+m*S,r[8]=d*p+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new He;function _c(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xh(){let i=ks("canvas");return i.style.display="block",i}var ml={};function ls(i){i in ml||(ml[i]=!0,console.warn(i))}function _h(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yu(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:gl,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:gl,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var nt=Yu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,Hr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=ks("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ju=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zu=0,Do=new U,jt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=dn,a=vi,o=an,l=En,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=fi(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=hc;jt.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,_=(p+1)/2,S=(h+d)/4,A=(u+b)/4,C=(m+g)/4;return M>v&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):v>_?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=A/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Wr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),vr.subVectors(this.max,Is),Yi.subVectors(e.a,Is),Ji.subVectors(e.b,Is),Zi.subVectors(e.c,Is),ai.subVectors(Ji,Yi),oi.subVectors(Zi,Ji),Mi.subVectors(Yi,Zi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!Lo(t,Yi,Ji,Zi,vr)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Yi,Ji,Zi,vr))?!1:(xr.crossVectors(ai,oi),t=[xr.x,xr.y,xr.z],Lo(t,Yi,Ji,Zi,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,br=new mi,Yi=new U,Ji=new U,Zi=new U,ai=new U,oi=new U,Mi=new U,Is=new U,vr=new U,xr=new U,Si=new U;function Lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $u=new mi,Ds=new U,Fo=new U,Nn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Fo)),this.expandByPoint(Ds.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new U,Uo=new U,_r=new U,ci=new U,No=new U,yr=new U,Oo=new U,Xr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uo.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Uo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=ci.dot(this.direction),l=-ci.dot(_r),c=ci.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uo).addScaledVector(_r,d),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){No.subVectors(t,e),yr.subVectors(n,e),Oo.crossVectors(No,yr);let a=this.direction.dot(Oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,e);let l=o*this.direction.dot(yr.crossVectors(ci,yr));if(l<0)return null;let c=o*this.direction.dot(No.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(Oo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,m,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,b,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,ed)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),Mr.crossVectors(hn,li),s[0]=li.x,s[4]=Mr.x,s[8]=hn.x,s[1]=li.y,s[5]=Mr.y,s[9]=hn.y,s[2]=li.z,s[6]=Mr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],M=n[7],v=n[11],_=n[15],S=s[0],A=s[4],C=s[8],w=s[12],y=s[1],R=s[5],D=s[9],N=s[13],V=s[2],B=s[6],L=s[10],q=s[14],z=s[3],Z=s[7],ee=s[11],fe=s[15];return r[0]=a*S+o*y+l*V+c*z,r[4]=a*A+o*R+l*B+c*Z,r[8]=a*C+o*D+l*L+c*ee,r[12]=a*w+o*N+l*q+c*fe,r[1]=h*S+u*y+d*V+f*z,r[5]=h*A+u*R+d*B+f*Z,r[9]=h*C+u*D+d*L+f*ee,r[13]=h*w+u*N+d*q+f*fe,r[2]=m*S+b*y+g*V+p*z,r[6]=m*A+b*R+g*B+p*Z,r[10]=m*C+b*D+g*L+p*ee,r[14]=m*w+b*N+g*q+p*fe,r[3]=x*S+M*y+v*V+_*z,r[7]=x*A+M*R+v*B+_*Z,r[11]=x*C+M*D+v*L+_*ee,r[15]=x*w+M*N+v*q+_*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+b*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=u*g*c-b*d*c+b*l*f-o*g*f-u*l*p+o*d*p,M=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,v=h*b*c-m*u*c+m*o*f-a*b*f-h*o*p+a*u*p,_=m*u*l-h*b*l-m*o*d+a*b*d+h*o*g-a*u*g,S=t*x+n*M+s*v+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=x*A,e[1]=(b*d*r-u*g*r-b*s*f+n*g*f+u*s*p-n*d*p)*A,e[2]=(o*g*r-b*l*r+b*s*c-n*g*c-o*s*p+n*l*p)*A,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*A,e[4]=M*A,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*A,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*A,e[8]=v*A,e[9]=(m*u*r-h*b*r-m*n*f+t*b*f+h*n*p-t*u*p)*A,e[10]=(a*b*r-m*o*r+m*n*c-t*b*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*A,e[12]=_*A,e[13]=(h*b*s-m*u*s+m*n*d-t*b*d-h*n*g+t*u*g)*A,e[14]=(m*o*s-a*b*s-m*n*l+t*b*l+a*n*g-t*o*g)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,x=l*c,M=l*h,v=l*u,_=n.x,S=n.y,A=n.z;return s[0]=(1-(b+p))*_,s[1]=(f+v)*_,s[2]=(m-M)*_,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+M)*A,s[9]=(g-x)*A,s[10]=(1-(d+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/a,u=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===In)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new U,Cn=new _t,Qu=new U(0,0,0),ed=new U(1,1,1),li=new U,Mr=new U,hn=new U,vl=new _t,xl=new wn,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,_l=new U,Qi=new wn,qn=new _t,Sr=new U,Ls=new U,nd=new U,id=new wn,yl=new U(1,0,0),Ml=new U(0,1,0),Sl=new U(0,0,1),wl={type:"added"},sd={type:"removed"},es={type:"childadded",child:null},ko={type:"childremoved",child:null},rn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Tn,n=new wn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new He}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(Sl,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(Sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ls,Sr,this.up):qn.lookAt(Sr,Ls,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(qn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new U(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new U,Xn=new U,zo=new U,jn=new U,ts=new U,ns=new U,Tl=new U,Bo=new U,Vo=new U,Go=new U,Ho=new Mt,Wo=new Mt,qo=new Mt,di=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),Xn.subVectors(n,t),zo.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Xn),l=Pn.dot(zo),c=Xn.dot(Xn),h=Xn.dot(zo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ho.setScalar(0),Wo.setScalar(0),qo.setScalar(0),Ho.fromBufferAttribute(e,t),Wo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(qo,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),Xn.subVectors(e,t),Pn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Pn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ts.subVectors(s,n),ns.subVectors(r,n),Bo.subVectors(e,n);let l=ts.dot(Bo),c=ns.dot(Bo);if(l<=0&&c<=0)return t.copy(n);Vo.subVectors(e,s);let h=ts.dot(Vo),u=ns.dot(Vo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ts,a);Go.subVectors(e,r);let f=ts.dot(Go),m=ns.dot(Go);if(m>=0&&f<=m)return t.copy(r);let b=f*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ns,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Tl.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Tl,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Ku(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xo(a,r,e+1/3),this.g=Xo(a,r,e),this.b=Xo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return nt.workingToColorSpace(Xt.copy(this),e),Math.round(Ze(Xt.r*255,0,255))*65536+Math.round(Ze(Xt.g*255,0,255))*256+Math.round(Ze(Xt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Zt){nt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(wr);let n=Ro(hi.h,wr.h,t),s=Ro(hi.s,wr.s,t),r=Ro(hi.l,wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new st;st.NAMES=yh;var rd=0,Ii=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Ri,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=kr,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Or&&(n.blendSrc=this.blendSrc),this.blendDst!==kr&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new U,Tr=new et,ad=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vr,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vr&&(e.usage=this.usage),e}};var Vs=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Gs=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},od=0,Sn=new _t,jo=new rn,is=new U,un=new mi,Fs=new mi,Bt=new U,dt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_c(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(un.min,Fs.min),un.expandByPoint(Bt),Bt.addVectors(un.max,Fs.max),un.expandByPoint(Bt)):(un.expandByPoint(Fs.min),un.expandByPoint(Fs.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Bt.add(is)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let c=new U,h=new U,u=new U,d=new et,f=new et,m=new et,b=new U,g=new U;function p(C,w,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),o[C].add(b),o[w].add(b),o[y].add(b),l[C].add(g),l[w].add(g),l[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){let y=x[C],R=y.start,D=y.count;for(let N=R,V=R+D;N<V;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new U,v=new U,_=new U,S=new U;function A(C){_.fromBufferAttribute(s,C),S.copy(_);let w=o[C];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),v.crossVectors(S,w);let R=v.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,w=x.length;C<w;++C){let y=x[C],R=y.start,D=y.count;for(let N=R,V=R+D;N<V;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=new _t,wi=new Xr,Er=new Nn,Al=new U,Ar=new U,Rr=new U,Cr=new U,Ko=new U,Pr=new U,Rl=new U,Ir=new U,Ce=class extends rn{constructor(e=new dt,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ko.fromBufferAttribute(u,e),a?Pr.addScaledVector(Ko,h):Pr.addScaledVector(Ko.sub(t),h))}t.add(Pr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Er.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Er,Al)===null||wi.origin.distanceToSquared(Al)>(e.far-e.near)**2))&&(El.copy(r).invert(),wi.copy(e.ray).applyMatrix4(El),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,_=M;v<_;v+=3){let S=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);s=Dr(this,p,e,n,c,h,u,S,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Dr(this,a,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,_=M;v<_;v+=3){let S=v,A=v+1,C=v+2;s=Dr(this,p,e,n,c,h,u,S,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=g,M=g+1,v=g+2;s=Dr(this,a,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cd(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Yn,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ir);return c<t.near||c>t.far?null:{distance:c,point:Ir.clone(),object:i}}function Dr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ar),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);let h=cd(i,e,t,n,Ar,Rr,Cr,Rl);if(h){let u=new U;di.getBarycoord(Rl,Ar,Rr,Cr,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,l,c,u,new et)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};di.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=u}return h}var us=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(b,g,p,x,M,v,_,S,A,C,w){let y=v/A,R=_/C,D=v/2,N=_/2,V=S/2,B=A+1,L=C+1,q=0,z=0,Z=new U;for(let ee=0;ee<L;ee++){let fe=ee*R-N;for(let ze=0;ze<B;ze++){let Ue=ze*y-D;Z[b]=Ue*x,Z[g]=fe*M,Z[p]=V,c.push(Z.x,Z.y,Z.z),Z[b]=0,Z[g]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ze/A),u.push(1-ee/C),q+=1}}for(let ee=0;ee<C;ee++)for(let fe=0;fe<A;fe++){let ze=d+fe+B*ee,Ue=d+fe+B*(ee+1),Le=d+(fe+1)+B*(ee+1),je=d+(fe+1)+B*ee;l.push(ze,Ue,je),l.push(Ue,Le,je),z+=6}o.addGroup(f,z,w),f+=z,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Mh={clone:ki,merge:Kt},hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ws=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new U,Cl=new et,Pl=new et,Ht=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=-90,rs=1,jr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qs=class extends jt{constructor(e=[],t=Ni,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Zn});r.uniforms.tEquirect.value=t;let a=new Ce(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=dn),new jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ai=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Xs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vr,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new U,fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Li=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,h=Dt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Yo=new U,fd=new U,pd=new He,Ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yo.subVectors(n,t).cross(fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new Nn,md=new et(.5,.5),Lr=new U,Ys=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],x=r[12],M=r[13],v=r[14],_=r[15];if(s[0].setComponents(c-a,f-h,p-m,_-x).normalize(),s[1].setComponents(c+a,f+h,p+m,_+x).normalize(),s[2].setComponents(c+o,f+u,p+b,_+M).normalize(),s[3].setComponents(c-o,f-u,p-b,_-M).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,_-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,_-v).normalize(),t===In)s[5].setComponents(c+l,f+d,p+g,_+v).normalize();else if(t===Os)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=md.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fi=class extends jt{constructor(e,t,n=kn,s,r,a,o=Dt,l=Dt,c,h=cs,u=1){if(h!==cs&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Js=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new _t;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Mc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fr=new U,Jo=new Mc,Zo=new Mc,$o=new Mc,Zs=class extends Yr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fr.subVectors(s[0],s[1]).add(s[0]),c=Fr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Jo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,b,g),Zo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,b,g),$o.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$o.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jo.calc(l),Zo.calc(l),$o.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Lt=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let x=p*d-a;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-x,0),b.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let M=x+c*p,v=x+c*(p+1),_=x+1+c*(p+1),S=x+1+c*p;f.push(M,v,S),f.push(v,_,S)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jr=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zr=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ur(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$r=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ec:r=e,o=2*t-n;break;case tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:a=e,l=2*n-t;break;case tc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*b+.5*m,v=f*g-f*b;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+x*a[c+_]+M*a[l+_]+v*a[u+_];return r}},Qr=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ea=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $r(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Nr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Br;var gi=class extends mn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Us;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var na=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="number";var ia=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends mn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Us;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="vector";var ra=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sh=new ra,aa=class{constructor(e){this.manager=e!==void 0?e:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qs=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var oa=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sc="\\[\\]\\.:\\/",bd=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",vd="[^"+Sc.replace("\\.","")+"]",xd=/((?:WC+[\/:])*)/.source.replace("WC",wc),_d=/(WCOD+)?/.source.replace("WCOD",vd),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),Sd=new RegExp("^"+xd+_d+yd+Md+"$"),wd=["material","materials","bones","map"],ic=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ic;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z0=new Float32Array(1);function Tc(i,e,t,n){let s=Td(n);switch(t){case mc:return i*e;case bc:return i*e/s.components*s.byteLength;case ya:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case Ma:return i*e*2/s.components*s.byteLength;case gc:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case Sa:return i*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case Xa:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ka:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Td(i){switch(i){case En:case uc:return{byteLength:1,components:1};case ms:case dc:case gs:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case kn:case va:case An:return{byteLength:4,components:1};case fc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ad(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qd=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Rf=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:Pd,alphamap_pars_fragment:Id,alphatest_fragment:Dd,alphatest_pars_fragment:Ld,aomap_fragment:Fd,aomap_pars_fragment:Ud,batching_pars_vertex:Nd,batching_vertex:Od,begin_vertex:kd,beginnormal_vertex:zd,bsdfs:Bd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Xd,color_fragment:jd,color_pars_fragment:Kd,color_pars_vertex:Yd,color_vertex:Jd,common:Zd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:Qd,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:cf,envmap_pars_fragment:lf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:yf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:bf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:xf,lights_pars_begin:_f,lights_toon_fragment:Mf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:Tf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Af,lights_fragment_begin:Rf,lights_fragment_maps:Cf,lights_fragment_end:Pf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Ff,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:Of,map_particle_pars_fragment:kf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Bf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Wf,morphtarget_vertex:qf,normal_fragment_begin:Xf,normal_fragment_maps:jf,normal_pars_fragment:Kf,normal_pars_vertex:Yf,normal_vertex:Jf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:bp,specularmap_fragment:vp,specularmap_pars_fragment:xp,tonemapping_fragment:_p,tonemapping_pars_fragment:yp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Tp,uv_vertex:Ep,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Pp,backgroundCube_frag:Ip,cube_vert:Dp,cube_frag:Lp,depth_vert:Fp,depth_frag:Up,distanceRGBA_vert:Np,distanceRGBA_frag:Op,equirect_vert:kp,equirect_frag:zp,linedashed_vert:Bp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Wp,meshlambert_frag:qp,meshmatcap_vert:Xp,meshmatcap_frag:jp,meshnormal_vert:Kp,meshnormal_frag:Yp,meshphong_vert:Jp,meshphong_frag:Zp,meshphysical_vert:$p,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},oe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},zn={basic:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Kt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Kt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Kt([oe.points,oe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Kt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Kt([oe.common,oe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Kt([oe.sprite,oe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Kt([oe.common,oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Kt([oe.lights,oe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};zn.physical={uniforms:Kt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var $a={r:0,b:0,g:0},zi=new Tn,cm=new _t;function lm(i,e,t,n,s,r,a){let o=new st(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function b(M){let v=!1,_=m(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===er)?(h===void 0&&(h=new Ce(new us(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ki(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(v.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(zi)),h.material.toneMapped=nt.getTransfer(_.colorSpace)!==ct,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ce(new Lt(2,2),new pn({name:"BackgroundMaterial",uniforms:ki(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB($a,yc(i)),n.buffers.color.setClear($a.r,$a.g,$a.b,v,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:b,addToRenderList:g,dispose:x}}function hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,R,D,N,V){let B=!1,L=u(N,D,R);r!==L&&(r=L,c(r.object)),B=f(y,N,D,V),B&&m(y,N,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(y,R,D,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,D){let N=D.wireframe===!0,V=n[y.id];V===void 0&&(V={},n[y.id]=V);let B=V[R.id];B===void 0&&(B={},V[R.id]=B);let L=B[N];return L===void 0&&(L=d(l()),B[N]=L),L}function d(y){let R=[],D=[],N=[];for(let V=0;V<t;V++)R[V]=0,D[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,R,D,N){let V=r.attributes,B=R.attributes,L=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let ee=V[z],fe=B[z];if(fe===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function m(y,R,D,N){let V={},B=R.attributes,L=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let ee=B[z];ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),V[z]=fe,L++}r.attributes=V,r.attributesNum=L,r.index=N}function b(){let y=r.newAttributes;for(let R=0,D=y.length;R<D;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){let D=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;D[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),V[y]!==R&&(i.vertexAttribDivisor(y,R),V[y]=R)}function x(){let y=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==y[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(y,R,D,N,V,B,L){L===!0?i.vertexAttribIPointer(y,R,D,V,B):i.vertexAttribPointer(y,R,D,N,V,B)}function v(y,R,D,N){b();let V=N.attributes,B=D.getAttributes(),L=R.defaultAttributeValues;for(let q in B){let z=B[q];if(z.location>=0){let Z=V[q];if(Z===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){let ee=Z.normalized,fe=Z.itemSize,ze=e.get(Z);if(ze===void 0)continue;let Ue=ze.buffer,Le=ze.type,je=ze.bytesPerElement,j=Le===i.INT||Le===i.UNSIGNED_INT||Z.gpuType===va;if(Z.isInterleavedBufferAttribute){let Y=Z.data,le=Y.stride,pe=Z.offset;if(Y.isInstancedInterleavedBuffer){for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q,Y.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<z.locationSize;Q++)g(z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let Q=0;Q<z.locationSize;Q++)M(z.location+Q,fe/z.locationSize,Le,ee,le*je,(pe+fe/z.locationSize*Q)*je,j)}else{if(Z.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)p(z.location+Y,Z.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Y=0;Y<z.locationSize;Y++)g(z.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let Y=0;Y<z.locationSize;Y++)M(z.location+Y,fe/z.locationSize,Le,ee,fe*je,fe/z.locationSize*Y*je,j)}}else if(L!==void 0){let ee=L[q];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(z.location,ee);break;case 3:i.vertexAttrib3fv(z.location,ee);break;case 4:i.vertexAttrib4fv(z.location,ee);break;default:i.vertexAttrib1fv(z.location,ee)}}}}x()}function _(){C();for(let y in n){let R=n[y];for(let D in R){let N=R[D];for(let V in N)h(N[V].object),delete N[V];delete R[D]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let D in R){let N=R[D];for(let V in N)h(N[V].object),delete N[V];delete R[D]}delete n[y.id]}function A(y){for(let R in n){let D=n[R];if(D[y.id]===void 0)continue;let N=D[y.id];for(let V in N)h(N[V].object),delete N[V];delete D[y.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function um(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==an&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:_,maxSamples:S}}function fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,M=x*4,v=p.clippingState||null;l.value=v,v=h(m,d,M,f);for(let _=0;_!==M;++_)v[_]=t[_];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let p=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==b;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function pm(i){let e=new WeakMap;function t(a,o){return o===ma?a.mapping=Ni:o===ga&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ma||o===ga)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _s=4,wh=[.125,.215,.35,.446,.526,.582],Gi=20,Ec=new ps,Th=new st,Ac=null,Rc=0,Cc=0,Pc=!1,Vi=(1+Math.sqrt(5))/2,xs=1/Vi,Eh=[new U(-Vi,xs,0),new U(Vi,xs,0),new U(-xs,0,Vi),new U(xs,0,Vi),new U(0,Vi,-xs),new U(0,Vi,xs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],mm=new U,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=mm}=r;Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Pc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:gs,format:an,colorSpace:Pi,depthBuffer:!1},s=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=bm(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Ec)}_sceneToCubeUV(e,t,n,s,r){let l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Th),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let b=new Di({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new Ce(new us,b),p=!1,x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,p=!0):(b.color.copy(Th),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let _=this._cubeSize;Qa(s,v*_,M>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ni||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eh[(s-r-1)%Eh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):Gi;g>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);let p=[],x=0;for(let A=0;A<Gi;++A){let C=A/b,w=Math.exp(-C*C/2);p.push(w),A===0?x+=w:A<g&&(x+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],_=3*v*(s>M-_s?s-M+_s:0),S=4*(this._cubeSize-v);Qa(t,_,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Ec)}};function gm(i){let e=[],t=[],n=[],s=i,r=i-_s+1+wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-_s?l=wh[a-i+_s-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,x=new Float32Array(b*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,C=S>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(w,b*m*S),M.set(d,g*m*S);let y=[S,S,S,S,S,S];v.set(y,p*m*S)}let _=new dt;_.setAttribute("position",new At(x,b)),_.setAttribute("uv",new At(M,g)),_.setAttribute("faceIndex",new At(v,p)),e.push(_),s>_s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(i,e,t){let n=new fn(i,e,t);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bm(i,e,t){let n=new Float32Array(Gi),s=new U(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Rh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ch(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function vm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ma||l===ga,h=l===Ni||l===Oi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new to(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new to(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let x=f.array;b=f.version;for(let M=0,v=x.length;M<v;M+=3){let _=x[M+0],S=x[M+1],A=x[M+2];d.push(_,S,S,A,A,_)}}else if(m!==void 0){let x=m.array;b=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let _=M+0,S=M+1,A=M+2;d.push(_,S,S,A,A,_)}}else return;let g=new(_c(d)?Hs:Gs)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ym(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*b[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let v=o.attributes.position.count*M,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*_*4*u),A=new zs(S,v,_,u);A.type=An,A.needsUpdate=!0;let C=M*4;for(let y=0;y<u;y++){let R=g[y],D=p[y],N=x[y],V=v*_*4*y;for(let B=0;B<R.count;B++){let L=B*C;f===!0&&(s.fromBufferAttribute(R,B),S[V+L+0]=s.x,S[V+L+1]=s.y,S[V+L+2]=s.z,S[V+L+3]=0),m===!0&&(s.fromBufferAttribute(D,B),S[V+L+4]=s.x,S[V+L+5]=s.y,S[V+L+6]=s.z,S[V+L+7]=0),b===!0&&(s.fromBufferAttribute(N,B),S[V+L+8]=s.x,S[V+L+9]=s.y,S[V+L+10]=s.z,S[V+L+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new et(v,_)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Kh=new jt,Ph=new Fi(1,1),Yh=new zs,Jh=new qr,Zh=new qs,Ih=[],Dh=[],Lh=new Float32Array(16),Fh=new Float32Array(9),Uh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function io(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),Ut(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Ut(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Ut(t,n)}}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=vc,r=Ph):r=Kh,t.setTexture2D(e||r,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zh,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yh,s)}function Wm(i){switch(i){case 5126:return Tm;case 35664:return Em;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Fm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Om;case 36295:return km;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}function qm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function jm(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Km(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Ym(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zm(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $m(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zh,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yh,r[a])}function hg(i){switch(i){case 5126:return qm;case 35664:return Xm;case 35665:return jm;case 35666:return Km;case 35674:return Ym;case 35675:return Jm;case 35676:return Zm;case 5124:case 35670:return $m;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nh(t,c===void 0?new Dc(o,i,e):new Lc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Fc(o),Nh(t,u)),t=u}}}var ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ug(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Oh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kh=new He;function mg(i){nt._getMatrix(kh,nt.workingColorSpace,i);let e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),o)}else return r}function gg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bg(i,e){let t;switch(e){case eh:t="Linear";break;case th:t="Reinhard";break;case nh:t="Cineon";break;case ih:t="ACESFilmic";break;case rh:t="AgX";break;case ah:t="Neutral";break;case sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new U;function vg(){nt.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function _g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Bh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(Mg,wg)}var Sg=new Map;function wg(i,e){let t=Ke[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(Tg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ni:case Oi:e="ENVMAP_TYPE_CUBE";break;case er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Oi&&(e="ENVMAP_MODE_REFRACTION"),e}function Pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case $l:e="ENVMAP_BLENDING_MIX";break;case Ql:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ag(t),c=Rg(t),h=Cg(t),u=Pg(t),d=Ig(t),f=xg(t),m=_g(r),b=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`)):(g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ke.tonemapping_pars_fragment:"",t.toneMapping!==$n?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Uc(a),a=Bh(a,t),a=Vh(a,t),o=Uc(o),o=Bh(o,t),o=Vh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+g+a,v=x+p+o,_=Oh(s,s.VERTEX_SHADER,M),S=Oh(s,s.FRAGMENT_SHADER,v);s.attachShader(b,_),s.attachShader(b,S),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(b)||"",N=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(S)||"",B=D.trim(),L=N.trim(),q=V.trim(),z=!0,Z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,_,S);else{let ee=zh(s,_,"vertex"),fe=zh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ee+`
`+fe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||q==="")&&(Z=!1);Z&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(_),s.deleteShader(S),C=new ys(s,b),w=yg(s,b)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,dg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=_,this.fragmentShader=S,this}var Lg=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Fg(i,e,t,n,s,r,a){let o=new Bs,l=new Nc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,R,D,N){let V=D.fog,B=N.geometry,L=w.isMeshStandardMaterial?D.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||L),z=q&&q.mapping===er?q.image.height:null,Z=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ee!==void 0?ee.length:0,ze=0;B.morphAttributes.position!==void 0&&(ze=1),B.morphAttributes.normal!==void 0&&(ze=2),B.morphAttributes.color!==void 0&&(ze=3);let Ue,Le,je,j;if(Z){let rt=zn[Z];Ue=rt.vertexShader,Le=rt.fragmentShader}else Ue=w.vertexShader,Le=w.fragmentShader,l.update(w),je=l.getVertexShaderID(w),j=l.getFragmentShaderID(w);let Y=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),pe=N.isInstancedMesh===!0,Q=N.isBatchedMesh===!0,Se=!!w.map,We=!!w.matcap,I=!!q,$e=!!w.aoMap,Pe=!!w.lightMap,Ie=!!w.bumpMap,me=!!w.normalMap,ot=!!w.displacementMap,be=!!w.emissiveMap,Ge=!!w.metalnessMap,zt=!!w.roughnessMap,Rt=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,G=w.iridescence>0,K=w.sheen>0,$=w.transmission>0,X=Rt&&!!w.anisotropyMap,Re=P&&!!w.clearcoatMap,re=P&&!!w.clearcoatNormalMap,Te=P&&!!w.clearcoatRoughnessMap,Ee=G&&!!w.iridescenceMap,ie=G&&!!w.iridescenceThicknessMap,ue=K&&!!w.sheenColorMap,Oe=K&&!!w.sheenRoughnessMap,Ae=!!w.specularMap,ce=!!w.specularColorMap,qe=!!w.specularIntensityMap,F=$&&!!w.transmissionMap,se=$&&!!w.thicknessMap,ae=!!w.gradientMap,ve=!!w.alphaMap,te=w.alphaTest>0,J=!!w.alphaHash,ye=!!w.extensions,Be=$n;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Be=i.toneMapping);let mt={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ue,fragmentShader:Le,defines:w.defines,customVertexShaderID:je,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Q,batchingColor:Q&&N._colorsTexture!==null,instancing:pe,instancingColor:pe&&N.instanceColor!==null,instancingMorph:pe&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Pi,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:We,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:z,aoMap:$e,lightMap:Pe,bumpMap:Ie,normalMap:me,displacementMap:d&&ot,emissiveMap:be,normalMapObjectSpace:me&&w.normalMapType===uh,normalMapTangentSpace:me&&w.normalMapType===hh,metalnessMap:Ge,roughnessMap:zt,anisotropy:Rt,anisotropyMap:X,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:re,clearcoatRoughnessMap:Te,dispersion:T,iridescence:G,iridescenceMap:Ee,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:ue,sheenRoughnessMap:Oe,specularMap:Ae,specularColorMap:ce,specularIntensityMap:qe,transmission:$,transmissionMap:F,thicknessMap:se,gradientMap:ae,opaque:w.transparent===!1&&w.blending===Ri&&w.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:J,combine:w.combine,mapUv:Se&&b(w.map.channel),aoMapUv:$e&&b(w.aoMap.channel),lightMapUv:Pe&&b(w.lightMap.channel),bumpMapUv:Ie&&b(w.bumpMap.channel),normalMapUv:me&&b(w.normalMap.channel),displacementMapUv:ot&&b(w.displacementMap.channel),emissiveMapUv:be&&b(w.emissiveMap.channel),metalnessMapUv:Ge&&b(w.metalnessMap.channel),roughnessMapUv:zt&&b(w.roughnessMap.channel),anisotropyMapUv:X&&b(w.anisotropyMap.channel),clearcoatMapUv:Re&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:re&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&b(w.sheenRoughnessMap.channel),specularMapUv:Ae&&b(w.specularMap.channel),specularColorMapUv:ce&&b(w.specularColorMap.channel),specularIntensityMapUv:qe&&b(w.specularIntensityMap.channel),transmissionMapUv:F&&b(w.transmissionMap.channel),thicknessMapUv:se&&b(w.thicknessMap.channel),alphaMapUv:ve&&b(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(me||Rt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Se||ve),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===ct,decodeVideoTextureEmissive:be&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gn,flipSided:w.side===$t,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ye&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&w.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(x(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let y=m[w.type],R;if(y){let D=zn[y];R=Mh.clone(D.uniforms)}else R=w.uniforms;return R}function _(w,y){let R;for(let D=0,N=h.length;D<N;D++){let V=h[D];if(V.cacheKey===y){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Dg(i,y,w,r),h.push(R)),R}function S(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function Ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,b,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ng),n.length>1&&n.sort(d||Wh),s.length>1&&s.sort(d||Wh)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new st};break;case"SpotLight":t={position:new U,direction:new U,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bg=0;function Vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gg(i){let e=new kg,t=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,x=0,M=0,v=0,_=0,S=0,A=0;c.sort(Vg);for(let w=0,y=c.length;w<y;w++){let R=c[w],D=R.color,N=R.intensity,V=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,d+=D.b*N;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],N);A++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=L,f++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(D).multiplyScalar(N),L.distance=V,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[b]=L;let q=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,q.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[b]=q.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=B,v++}b++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(D).multiplyScalar(N),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=L,g++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let q=R.shadow,z=t.get(R);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=L,m++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(N),L.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==b||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==_||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=b,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=_,C.numLightProbes=A,n.version=Bg++)}function l(c,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function Xh(i){let e=new Gg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xh(i),e.set(s,[o])):r>=a.length?(o=new Xh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,e,t){let n=new Ys,s=new et,r=new et,a=new Mt,o=new Jr({depthPacking:lh}),l=new Zr,c={},h=t.maxTextureSize,u={[Yn]:$t,[$t]:Yn,[gn]:gn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Wg,fragmentShader:qg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(S,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==On&&this.type===On,V=p===On&&this.type!==On;for(let B=0,L=S.length;B<L;B++){let q=S[B],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y)),z.map===null||N===!0||V===!0){let fe=this.type!==On?{minFilter:Dt,magFilter:Dt}:{};z.map!==null&&z.map.dispose(),z.map=new fn(s.x,s.y,fe),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ee=z.getViewportCount();for(let fe=0;fe<ee;fe++){let ze=z.getViewport(fe);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),D.viewport(a),z.updateMatrices(q,fe),n=z.getFrustum(),v(A,C,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===On&&x(z,C),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,R)};function x(S,A){let C=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,f,b,null)}function M(S,A,C,w){let y=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=y.uuid,N=A.uuid,V=c[D];V===void 0&&(V={},c[D]=V);let B=V[N];B===void 0&&(B=y.clone(),V[N]=B,A.addEventListener("dispose",_)),y=B}if(y.visible=A.visible,y.wireframe=A.wireframe,w===On?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=C}return y}function v(S,A,C,w,y){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===On)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let N=e.update(S),V=S.material;if(Array.isArray(V)){let B=N.groups;for(let L=0,q=B.length;L<q;L++){let z=B[L],Z=V[z.materialIndex];if(Z&&Z.visible){let ee=M(S,Z,w,y);S.onBeforeShadow(i,S,A,C,N,ee,z),i.renderBufferDirect(C,null,N,ee,S,z),S.onAfterShadow(i,S,A,C,N,ee,z)}}}else if(V.visible){let B=M(S,V,w,y);S.onBeforeShadow(i,S,A,C,N,B,null),i.renderBufferDirect(C,null,N,B,S,null),S.onAfterShadow(i,S,A,C,N,B,null)}}let D=S.children;for(let N=0,V=D.length;N<V;N++)v(D[N],A,C,w,y)}function _(S){S.target.removeEventListener("dispose",_);for(let C in c){let w=c[C],y=S.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var jg={[ca]:la,[ha]:fa,[ua]:pa,[Ci]:da,[la]:ca,[fa]:ha,[pa]:ua,[da]:Ci};function Kg(i,e){function t(){let F=!1,se=new Mt,ae=null,ve=new Mt(0,0,0,0);return{setMask:function(te){ae!==te&&!F&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){F=te},setClear:function(te,J,ye,Be,mt){mt===!0&&(te*=Be,J*=Be,ye*=Be),se.set(te,J,ye,Be),ve.equals(se)===!1&&(i.clearColor(te,J,ye,Be),ve.copy(se))},reset:function(){F=!1,ae=null,ve.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,ae=null,ve=null,te=null;return{setReversed:function(J){if(se!==J){let ye=e.get("EXT_clip_control");J?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=J;let Be=te;te=null,this.setClear(Be)}},getReversed:function(){return se},setTest:function(J){J?Y(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(J){ae!==J&&!F&&(i.depthMask(J),ae=J)},setFunc:function(J){if(se&&(J=jg[J]),ve!==J){switch(J){case ca:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=J}},setLocked:function(J){F=J},setClear:function(J){te!==J&&(se&&(J=1-J),i.clearDepth(J),te=J)},reset:function(){F=!1,ae=null,ve=null,te=null,se=!1}}}function s(){let F=!1,se=null,ae=null,ve=null,te=null,J=null,ye=null,Be=null,mt=null;return{setTest:function(rt){F||(rt?Y(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(rt){se!==rt&&!F&&(i.stencilMask(rt),se=rt)},setFunc:function(rt,Gn,Dn){(ae!==rt||ve!==Gn||te!==Dn)&&(i.stencilFunc(rt,Gn,Dn),ae=rt,ve=Gn,te=Dn)},setOp:function(rt,Gn,Dn){(J!==rt||ye!==Gn||Be!==Dn)&&(i.stencilOp(rt,Gn,Dn),J=rt,ye=Gn,Be=Dn)},setLocked:function(rt){F=rt},setClear:function(rt){mt!==rt&&(i.clearStencil(rt),mt=rt)},reset:function(){F=!1,se=null,ae=null,ve=null,te=null,J=null,ye=null,Be=null,mt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,x=null,M=null,v=null,_=null,S=null,A=new st(0,0,0),C=0,w=!1,y=null,R=null,D=null,N=null,V=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=q>=2);let Z=null,ee={},fe=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Ue=new Mt().fromArray(fe),Le=new Mt().fromArray(ze);function je(F,se,ae,ve){let te=new Uint8Array(4),J=i.createTexture();i.bindTexture(F,J),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<ae;ye++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(se+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return J}let j={};j[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Ci),Ie(!1),me(sc),Y(i.CULL_FACE),$e(Zn);function Y(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function le(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function pe(F,se){return u[F]!==se?(i.bindFramebuffer(F,se),u[F]=se,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Q(F,se){let ae=f,ve=!1;if(F){ae=d.get(se),ae===void 0&&(ae=[],d.set(se,ae));let te=F.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ye=te.length;J<ye;J++)ae[J]=i.COLOR_ATTACHMENT0+J;ae.length=te.length,ve=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ae)}function Se(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let We={[pi]:i.FUNC_ADD,[Ul]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};We[Ol]=i.MIN,We[kl]=i.MAX;let I={[zl]:i.ZERO,[Bl]:i.ONE,[Vl]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[jl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Hl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[Xl]:i.ONE_MINUS_DST_COLOR,[Wl]:i.ONE_MINUS_DST_ALPHA,[Kl]:i.CONSTANT_COLOR,[Yl]:i.ONE_MINUS_CONSTANT_COLOR,[Jl]:i.CONSTANT_ALPHA,[Zl]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(F,se,ae,ve,te,J,ye,Be,mt,rt){if(F===Zn){b===!0&&(le(i.BLEND),b=!1);return}if(b===!1&&(Y(i.BLEND),b=!0),F!==Fl){if(F!==g||rt!==w){if((p!==pi||v!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,v=pi),rt)switch(F){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,_=null,S=null,A.set(0,0,0),C=0,g=F,w=rt}return}te=te||se,J=J||ae,ye=ye||ve,(se!==p||te!==v)&&(i.blendEquationSeparate(We[se],We[te]),p=se,v=te),(ae!==x||ve!==M||J!==_||ye!==S)&&(i.blendFuncSeparate(I[ae],I[ve],I[J],I[ye]),x=ae,M=ve,_=J,S=ye),(Be.equals(A)===!1||mt!==C)&&(i.blendColor(Be.r,Be.g,Be.b,mt),A.copy(Be),C=mt),g=F,w=!1}function Pe(F,se){F.side===gn?le(i.CULL_FACE):Y(i.CULL_FACE);let ae=F.side===$t;se&&(ae=!ae),Ie(ae),F.blending===Ri&&F.transparent===!1?$e(Zn):$e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function me(F){F!==Il?(Y(i.CULL_FACE),F!==R&&(F===sc?i.cullFace(i.BACK):F===Dl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),R=F}function ot(F){F!==D&&(L&&i.lineWidth(F),D=F)}function be(F,se,ae){F?(Y(i.POLYGON_OFFSET_FILL),(N!==se||V!==ae)&&(i.polygonOffset(se,ae),N=se,V=ae)):le(i.POLYGON_OFFSET_FILL)}function Ge(F){F?Y(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function zt(F){F===void 0&&(F=i.TEXTURE0+B-1),Z!==F&&(i.activeTexture(F),Z=F)}function Rt(F,se,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+B-1:ae=Z);let ve=ee[ae];ve===void 0&&(ve={type:void 0,texture:void 0},ee[ae]=ve),(ve.type!==F||ve.texture!==se)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture(F,se||j[F]),ve.type=F,ve.texture=se)}function P(){let F=ee[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(F){Ue.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ue.copy(F))}function Oe(F){Le.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Le.copy(F))}function Ae(F,se){let ae=c.get(se);ae===void 0&&(ae=new WeakMap,c.set(se,ae));let ve=ae.get(F);ve===void 0&&(ve=i.getUniformBlockIndex(se,F.name),ae.set(F,ve))}function ce(F,se){let ve=c.get(se).get(F);l.get(se)!==ve&&(i.uniformBlockBinding(se,ve,F.__bindingPointIndex),l.set(se,ve))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,ee={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,x=null,M=null,v=null,_=null,S=null,A=new st(0,0,0),C=0,w=!1,y=null,R=null,D=null,N=null,V=null,Ue.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:le,bindFramebuffer:pe,drawBuffers:Q,useProgram:Se,setBlending:$e,setMaterial:Pe,setFlipSided:Ie,setCullFace:me,setLineWidth:ot,setPolygonOffset:be,setScissorTest:Ge,activeTexture:zt,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ee,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:ce,texStorage2D:re,texStorage3D:Te,texSubImage2D:K,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Re,scissor:ue,viewport:Oe,reset:qe}}function Yg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):ks("canvas")}function b(P,T,G){let K=1,$=Rt(P);if(($.width>G||$.height>G)&&(K=G/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let X=Math.floor(K*$.width),Re=Math.floor(K*$.height);u===void 0&&(u=m(X,Re));let re=T?m(X,Re):u;return re.width=X,re.height=Re,re.getContext("2d").drawImage(P,0,0,X,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Re+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,G,K,$=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===i.RED&&(G===i.FLOAT&&(X=i.R32F),G===i.HALF_FLOAT&&(X=i.R16F),G===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.R8UI),G===i.UNSIGNED_SHORT&&(X=i.R16UI),G===i.UNSIGNED_INT&&(X=i.R32UI),G===i.BYTE&&(X=i.R8I),G===i.SHORT&&(X=i.R16I),G===i.INT&&(X=i.R32I)),T===i.RG&&(G===i.FLOAT&&(X=i.RG32F),G===i.HALF_FLOAT&&(X=i.RG16F),G===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RG8UI),G===i.UNSIGNED_SHORT&&(X=i.RG16UI),G===i.UNSIGNED_INT&&(X=i.RG32UI),G===i.BYTE&&(X=i.RG8I),G===i.SHORT&&(X=i.RG16I),G===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGB8UI),G===i.UNSIGNED_SHORT&&(X=i.RGB16UI),G===i.UNSIGNED_INT&&(X=i.RGB32UI),G===i.BYTE&&(X=i.RGB8I),G===i.SHORT&&(X=i.RGB16I),G===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),G===i.UNSIGNED_INT&&(X=i.RGBA32UI),G===i.BYTE&&(X=i.RGBA8I),G===i.SHORT&&(X=i.RGBA16I),G===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let Re=$?Ns:nt.getTransfer(K);G===i.FLOAT&&(X=i.RGBA32F),G===i.HALF_FLOAT&&(X=i.RGBA16F),G===i.UNSIGNED_BYTE&&(X=Re===ct?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(P,T){let G;return P?T===null||T===kn||T===bs?G=i.DEPTH24_STENCIL8:T===An?G=i.DEPTH32F_STENCIL8:T===ms&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kn||T===bs?G=i.DEPTH_COMPONENT24:T===An?G=i.DEPTH_COMPONENT32F:T===ms&&(G=i.DEPTH_COMPONENT16),G}function _(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dt&&P.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),y(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,K=d.get(G);if(K){let $=K[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(P),Object.keys(K).length===0&&d.delete(G)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let G=P.source,K=d.get(G);delete K[T.__cacheKey],a.memory.textures--}function y(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let $=0;$<T.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[K][$]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=P.textures;for(let K=0,$=G.length;K<$;K++){let X=n.get(G[K]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(P)}let R=0;function D(){R=0}function N(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function V(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){let G=n.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function L(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function q(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function z(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Z={[os]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},ee={[Dt]:i.NEAREST,[oh]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},fe={[dh]:i.NEVER,[vh]:i.ALWAYS,[fh]:i.LESS,[vc]:i.LEQUAL,[ph]:i.EQUAL,[bh]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function ze(P,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===dn||T.magFilter===ba||T.magFilter===tr||T.magFilter===vi||T.minFilter===dn||T.minFilter===ba||T.minFilter===tr||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ee[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==tr&&T.minFilter!==vi||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ue(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let K=T.source,$=d.get(K);$===void 0&&($={},d.set(K,$));let X=V(T);if(X!==P.__cacheKey){$[X]===void 0&&($[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),$[X].usedTimes++;let Re=$[P.__cacheKey];Re!==void 0&&($[P.__cacheKey].usedTimes--,Re.usedTimes===0&&w(T)),P.__cacheKey=X,P.__webglTexture=$[X].texture}return G}function Le(P,T,G){return Math.floor(Math.floor(P/G)/T)}function je(P,T,G,K){let X=P.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,K,T.data);else{X.sort((ie,ue)=>ie.start-ue.start);let Re=0;for(let ie=1;ie<X.length;ie++){let ue=X[Re],Oe=X[ie],Ae=ue.start+ue.count,ce=Le(Oe.start,T.width,4),qe=Le(ue.start,T.width,4);Oe.start<=Ae+1&&ce===qe&&Le(Oe.start+Oe.count-1,T.width,4)===ce?ue.count=Math.max(ue.count,Oe.start+Oe.count-ue.start):(++Re,X[Re]=Oe)}X.length=Re+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ie=0,ue=X.length;ie<ue;ie++){let Oe=X[ie],Ae=Math.floor(Oe.start/4),ce=Math.ceil(Oe.count/4),qe=Ae%T.width,F=Math.floor(Ae/T.width),se=ce,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,qe,F,se,ae,G,K,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function j(P,T,G){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let $=Ue(P,T),X=T.source;t.bindTexture(K,P.__webglTexture,i.TEXTURE0+G);let Re=n.get(X);if(X.version!==Re.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let re=nt.getPrimaries(nt.workingColorSpace),Te=T.colorSpace===Qn?null:nt.getPrimaries(T.colorSpace),Ee=T.colorSpace===Qn||re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=b(T.image,!1,s.maxTextureSize);ie=zt(T,ie);let ue=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Ae=M(T.internalFormat,ue,Oe,T.colorSpace,T.isVideoTexture);ze(K,T);let ce,qe=T.mipmaps,F=T.isVideoTexture!==!0,se=Re.__version===void 0||$===!0,ae=X.dataReady,ve=_(T,ie);if(T.isDepthTexture)Ae=v(T.format===vs,T.type),se&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,ue,Oe,null));else if(T.isDataTexture)if(qe.length>0){F&&se&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,qe[0].width,qe[0].height);for(let te=0,J=qe.length;te<J;te++)ce=qe[te],F?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Oe,ce.data):t.texImage2D(i.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ue,Oe,ce.data);T.generateMipmaps=!1}else F?(se&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,ie.width,ie.height),ae&&je(T,ie,ue,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,ue,Oe,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ae,qe[0].width,qe[0].height,ie.depth);for(let te=0,J=qe.length;te<J;te++)if(ce=qe[te],T.format!==an)if(ue!==null)if(F){if(ae)if(T.layerUpdates.size>0){let ye=Tc(ce.width,ce.height,T.format,T.type);for(let Be of T.layerUpdates){let mt=ce.data.subarray(Be*ye/ce.data.BYTES_PER_ELEMENT,(Be+1)*ye/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Be,ce.width,ce.height,1,ue,mt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,ue,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ae,ce.width,ce.height,ie.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,ue,Oe,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ae,ce.width,ce.height,ie.depth,0,ue,Oe,ce.data)}else{F&&se&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,qe[0].width,qe[0].height);for(let te=0,J=qe.length;te<J;te++)ce=qe[te],T.format!==an?ue!==null?F?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Oe,ce.data):t.texImage2D(i.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ue,Oe,ce.data)}else if(T.isDataArrayTexture)if(F){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ae,ie.width,ie.height,ie.depth),ae)if(T.layerUpdates.size>0){let te=Tc(ie.width,ie.height,T.format,T.type);for(let J of T.layerUpdates){let ye=ie.data.subarray(J*te/ie.data.BYTES_PER_ELEMENT,(J+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ue,Oe,ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,ue,Oe,ie.data);else if(T.isData3DTexture)F?(se&&t.texStorage3D(i.TEXTURE_3D,ve,Ae,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,ue,Oe,ie.data);else if(T.isFramebufferTexture){if(se)if(F)t.texStorage2D(i.TEXTURE_2D,ve,Ae,ie.width,ie.height);else{let te=ie.width,J=ie.height;for(let ye=0;ye<ve;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ae,te,J,0,ue,Oe,null),te>>=1,J>>=1}}else if(qe.length>0){if(F&&se){let te=Rt(qe[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ae,te.width,te.height)}for(let te=0,J=qe.length;te<J;te++)ce=qe[te],F?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue,Oe,ce):t.texImage2D(i.TEXTURE_2D,te,Ae,ue,Oe,ce);T.generateMipmaps=!1}else if(F){if(se){let te=Rt(ie);t.texStorage2D(i.TEXTURE_2D,ve,Ae,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ue,Oe,ie);g(T)&&p(K),Re.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Y(P,T,G){if(T.image.length!==6)return;let K=Ue(P,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let X=n.get($);if($.version!==X.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let Re=nt.getPrimaries(nt.workingColorSpace),re=T.colorSpace===Qn?null:nt.getPrimaries(T.colorSpace),Te=T.colorSpace===Qn||Re===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,ue=[];for(let J=0;J<6;J++)!Ee&&!ie?ue[J]=b(T.image[J],!0,s.maxCubemapSize):ue[J]=ie?T.image[J].image:T.image[J],ue[J]=zt(T,ue[J]);let Oe=ue[0],Ae=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),qe=M(T.internalFormat,Ae,ce,T.colorSpace),F=T.isVideoTexture!==!0,se=X.__version===void 0||K===!0,ae=$.dataReady,ve=_(T,Oe);ze(i.TEXTURE_CUBE_MAP,T);let te;if(Ee){F&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,qe,Oe.width,Oe.height);for(let J=0;J<6;J++){te=ue[J].mipmaps;for(let ye=0;ye<te.length;ye++){let Be=te[ye];T.format!==an?Ae!==null?F?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Be.width,Be.height,Ae,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Be.width,Be.height,Ae,ce,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,Be.width,Be.height,0,Ae,ce,Be.data)}}}else{if(te=T.mipmaps,F&&se){te.length>0&&ve++;let J=Rt(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,qe,J.width,J.height)}for(let J=0;J<6;J++)if(ie){F?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ue[J].width,ue[J].height,Ae,ce,ue[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,ue[J].width,ue[J].height,0,Ae,ce,ue[J].data);for(let ye=0;ye<te.length;ye++){let mt=te[ye].image[J].image;F?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,mt.width,mt.height,Ae,ce,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,mt.width,mt.height,0,Ae,ce,mt.data)}}else{F?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,ce,ue[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Ae,ce,ue[J]);for(let ye=0;ye<te.length;ye++){let Be=te[ye];F?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,Ae,ce,Be.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,Ae,ce,Be.image[J])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function le(P,T,G,K,$,X){let Re=r.convert(G.format,G.colorSpace),re=r.convert(G.type),Te=M(G.internalFormat,Re,re,G.colorSpace),Ee=n.get(T),ie=n.get(G);if(ie.__renderTarget=T,!Ee.__hasExternalTextures){let ue=Math.max(1,T.width>>X),Oe=Math.max(1,T.height>>X);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,X,Te,ue,Oe,T.depth,0,Re,re,null):t.texImage2D($,X,Te,ue,Oe,0,Re,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,ie.__webglTexture,0,ot(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,ie.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,$=K&&K.isDepthTexture?K.type:null,X=v(T.stencilBuffer,$),Re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=ot(T);be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,X,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{let K=T.textures;for(let $=0;$<K.length;$++){let X=K[$],Re=r.convert(X.format,X.colorSpace),re=r.convert(X.type),Te=M(X.internalFormat,Re,re,X.colorSpace),Ee=ot(T);G&&be(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Te,T.width,T.height):be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let $=K.__webglTexture,X=ot(T);if(T.depthTexture.format===cs)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(T.depthTexture.format===vs)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Se(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?Q(T.__webglFramebuffer[0],P):Q(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[K],P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,T,G){let K=n.get(P);T!==void 0&&le(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Se(P)}function I(P){let T=P.texture,G=n.get(P),K=n.get(T);P.addEventListener("dispose",A);let $=P.textures,X=P.isWebGLCubeRenderTarget===!0,Re=$.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,a.memory.textures++),X){G.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[re]=[];for(let Te=0;Te<T.mipmaps.length;Te++)G.__webglFramebuffer[re][Te]=i.createFramebuffer()}else G.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)G.__webglFramebuffer[re]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Re)for(let re=0,Te=$.length;re<Te;re++){let Ee=n.get($[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let re=0;re<$.length;re++){let Te=$[re];G.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[re]);let Ee=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),ue=M(Te.internalFormat,Ee,ie,Te.colorSpace,P.isXRRenderTarget===!0),Oe=ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,G.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ze(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)le(G.__webglFramebuffer[re][Te],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te);else le(G.__webglFramebuffer[re],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let re=0,Te=$.length;re<Te;re++){let Ee=$[re],ie=n.get(Ee),ue=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ie.__webglTexture),ze(ue,Ee),le(G.__webglFramebuffer,P,Ee,i.COLOR_ATTACHMENT0+re,ue,0),g(Ee)&&p(ue)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),ze(re,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)le(G.__webglFramebuffer[Te],P,T,i.COLOR_ATTACHMENT0,re,Te);else le(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,re,0);g(T)&&p(re),t.unbindTexture()}P.depthBuffer&&Se(P)}function $e(P){let T=P.textures;for(let G=0,K=T.length;G<K;G++){let $=T[G];if(g($)){let X=x(P),Re=n.get($).__webglTexture;t.bindTexture(X,Re),p(X),t.unbindTexture()}}}let Pe=[],Ie=[];function me(P){if(P.samples>0){if(be(P)===!1){let T=P.textures,G=P.width,K=P.height,$=i.COLOR_BUFFER_BIT,X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),re=T.length>1;if(re)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Te=P.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let ie=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,$,i.NEAREST),l===!0&&(Pe.length=0,Ie.length=0,Pe.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pe.push(X),Ie.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let ie=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ot(P){return Math.min(s.maxSamples,P.samples)}function be(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function zt(P,T){let G=P.colorSpace,K=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Pi&&G!==Qn&&(nt.getTransfer(G)===ct?(K!==an||$!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=We,this.setupRenderTarget=I,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=le,this.useMultisampledRTT=be}function Jg(i,e){function t(n,s=Qn){let r,a=nt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===dc)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===mc)return i.ALPHA;if(n===gc)return i.RGB;if(n===an)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ta||n===Ea||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Da||n===La||n===Fa||n===Ua||n===Na||n===Oa||n===ka||n===za||n===Ba||n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Xa||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Ya||n===Ja||n===Za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Zg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new kc,p={},x=t.getContextAttributes(),M=null,v=null,_=[],S=[],A=new et,C=null,w=new Ht;w.viewport=new Mt;let y=new Ht;y.viewport=new Mt;let R=[w,y],D=new oa,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=_[j];return Y===void 0&&(Y=new ds,_[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=_[j];return Y===void 0&&(Y=new ds,_[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=_[j];return Y===void 0&&(Y=new ds,_[j]=Y),Y.getHandSpace()};function B(j){let Y=S.indexOf(j.inputSource);if(Y===-1)return;let le=_[Y];le!==void 0&&(le.update(j.inputSource,j.frame,c||a),le.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let j=0;j<_.length;j++){let Y=S[j];Y!==null&&(S[j]=null,_[j].disconnect(Y))}N=null,V=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,pe=null,Q=null;x.depth&&(Q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?vs:cs,pe=x.stencil?bs:kn);let Se={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new fn(d.textureWidth,d.textureHeight,{format:an,type:En,depthTexture:new Fi(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new fn(f.framebufferWidth,f.framebufferHeight,{format:an,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(j){for(let Y=0;Y<j.removed.length;Y++){let le=j.removed[Y],pe=S.indexOf(le);pe>=0&&(S[pe]=null,_[pe].disconnect(le))}for(let Y=0;Y<j.added.length;Y++){let le=j.added[Y],pe=S.indexOf(le);if(pe===-1){for(let Se=0;Se<_.length;Se++)if(Se>=S.length){S.push(le),pe=Se;break}else if(S[Se]===null){S[Se]=le,pe=Se;break}if(pe===-1)break}let Q=_[pe];Q&&Q.connect(le)}}let z=new U,Z=new U;function ee(j,Y,le){z.setFromMatrixPosition(Y.matrixWorld),Z.setFromMatrixPosition(le.matrixWorld);let pe=z.distanceTo(Z),Q=Y.projectionMatrix.elements,Se=le.projectionMatrix.elements,We=Q[14]/(Q[10]-1),I=Q[14]/(Q[10]+1),$e=(Q[9]+1)/Q[5],Pe=(Q[9]-1)/Q[5],Ie=(Q[8]-1)/Q[0],me=(Se[8]+1)/Se[0],ot=We*Ie,be=We*me,Ge=pe/(-Ie+me),zt=Ge*-Ie;if(Y.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(zt),j.translateZ(Ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Q[10]===-1)j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Rt=We+Ge,P=I+Ge,T=ot-zt,G=be+(pe-zt),K=$e*I/P*Rt,$=Pe*I/P*Rt;j.projectionMatrix.makePerspective(T,G,K,$,Rt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function fe(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Y=j.near,le=j.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(le=g.depthFar)),D.near=y.near=w.near=Y,D.far=y.far=w.far=le,(N!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,V=D.far),D.layers.mask=j.layers.mask|6,w.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let pe=j.parent,Q=D.cameras;fe(D,pe);for(let Se=0;Se<Q.length;Se++)fe(Q[Se],pe);Q.length===2?ee(D,w,y):D.projectionMatrix.copy(w.projectionMatrix),ze(j,D,pe)};function ze(j,Y,le){le===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Ue=null;function Le(j,Y){if(h=Y.getViewerPose(c||a),m=Y,h!==null){let le=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let pe=!1;le.length!==D.cameras.length&&(D.cameras.length=0,pe=!0);for(let I=0;I<le.length;I++){let $e=le[I],Pe=null;if(f!==null)Pe=f.getViewport($e);else{let me=u.getViewSubImage(d,$e);Pe=me.viewport,I===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let Ie=R[I];Ie===void 0&&(Ie=new Ht,Ie.layers.enable(I),Ie.viewport=new Mt,R[I]=Ie),Ie.matrix.fromArray($e.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray($e.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),I===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),pe===!0&&D.cameras.push(Ie)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let I=u.getDepthInformation(le[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Q&&Q.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<le.length;I++){let $e=le[I].camera;if($e){let Pe=p[$e];Pe||(Pe=new Js,p[$e]=Pe);let Ie=u.getCameraImage($e);Pe.sourceTexture=Ie}}}}for(let le=0;le<_.length;le++){let pe=S[le],Q=_[le];pe!==null&&Q!==void 0&&Q.update(pe,Y,c||a)}Ue&&Ue(j,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let je=new jh;je.setAnimationLoop(Le),this.setAnimationLoop=function(j){Ue=j},this.dispose=function(){}}},Bi=new Tn,Qg=new _t;function e0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Bi.copy(v),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));let _=M.program;n.updateUBOMapping(x,_);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),_=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],v=x.uniforms,_=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=v.length;S<A;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,y=C.length;w<y;w++){let R=C[w];if(f(R,S,w,_)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],V=0;for(let B=0;B<N.length;B++){let L=N[B],q=b(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,D+V,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,_){let S=x.value,A=M+"_"+v;if(_[A]===void 0)return typeof S=="number"||typeof S=="boolean"?_[A]=S:_[A]=S.clone(),!0;{let C=_[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return _[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(x){let M=x.uniforms,v=0,_=16;for(let A=0,C=M.length;A<C;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,R=w.length;y<R;y++){let D=w[y],N=Array.isArray(D.value)?D.value:[D.value];for(let V=0,B=N.length;V<B;V++){let L=N[V],q=b(L),z=v%_,Z=z%q.boundary,ee=z+Z;v+=Z,ee!==0&&_-ee<q.storage&&(v+=_-ee),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=q.storage}}}let S=v%_;return S>0&&(v+=_-S),x.__size=v,x.__cache={},this}function b(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){let M=x.target;M.removeEventListener("dispose",g);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var no=class{constructor(e={}){let{canvas:t=xh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Zt;let S=0,A=0,C=null,w=-1,y=null,R=new Mt,D=new Mt,N=null,V=new st(0),B=0,L=t.width,q=t.height,z=1,Z=null,ee=null,fe=new Mt(0,0,L,q),ze=new Mt(0,0,L,q),Ue=!1,Le=new Ys,je=!1,j=!1,Y=new _t,le=new U,pe=new Mt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function We(){return C===null?z:1}let I=n;function $e(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let O="webgl2";if(I=$e(O,E),I===null)throw $e(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Pe,Ie,me,ot,be,Ge,zt,Rt,P,T,G,K,$,X,Re,re,Te,Ee,ie,ue,Oe,Ae,ce,qe;function F(){Pe=new xm(I),Pe.init(),Ae=new Jg(I,Pe),Ie=new dm(I,Pe,e,Ae),me=new Kg(I,Pe),Ie.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),ot=new Mm(I),be=new Ug,Ge=new Yg(I,Pe,me,be,Ie,Ae,ot),zt=new pm(v),Rt=new vm(v),P=new Ad(I),ce=new hm(I,P),T=new _m(I,P,ot,ce),G=new wm(I,T,P,ot),ie=new Sm(I,Ie,Ge),re=new fm(be),K=new Fg(v,zt,Rt,Pe,Ie,ce,re),$=new e0(v,be),X=new Og,Re=new Hg(Pe),Ee=new lm(v,zt,Rt,me,G,f,l),Te=new Xg(v,G,Ie),qe=new t0(I,ot,Ie,me),ue=new um(I,Pe,ot),Oe=new ym(I,Pe,ot),ot.programs=K.programs,v.capabilities=Ie,v.extensions=Pe,v.properties=be,v.renderLists=X,v.shadowMap=Te,v.state=me,v.info=ot}F();let se=new zc(v,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(L,q,!1))},this.getSize=function(E){return E.set(L,q)},this.setSize=function(E,O,H=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,q=O,t.width=Math.floor(E*z),t.height=Math.floor(O*z),H===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(L*z,q*z).floor()},this.setDrawingBufferSize=function(E,O,H){L=E,q=O,z=H,t.width=Math.floor(E*H),t.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(fe)},this.setViewport=function(E,O,H,W){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,O,H,W),me.viewport(R.copy(fe).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(ze)},this.setScissor=function(E,O,H,W){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,O,H,W),me.scissor(D.copy(ze).multiplyScalar(z).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){me.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,H=!0){let W=0;if(E){let k=!1;if(C!==null){let ne=C.texture.format;k=ne===Sa||ne===Ma||ne===ya}if(k){let ne=C.texture.type,he=ne===En||ne===kn||ne===ms||ne===bs||ne===xa||ne===_a,_e=Ee.getClearColor(),ge=Ee.getClearAlpha(),Ne=_e.r,ke=_e.g,De=_e.b;he?(m[0]=Ne,m[1]=ke,m[2]=De,m[3]=ge,I.clearBufferuiv(I.COLOR,0,m)):(b[0]=Ne,b[1]=ke,b[2]=De,b[3]=ge,I.clearBufferiv(I.COLOR,0,b))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT),H&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),X.dispose(),Re.dispose(),be.dispose(),zt.dispose(),Rt.dispose(),G.dispose(),ce.dispose(),qe.dispose(),K.dispose(),se.dispose(),se.removeEventListener("sessionstart",Dn),se.removeEventListener("sessionend",cl),_i.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=ot.autoReset,O=Te.enabled,H=Te.autoUpdate,W=Te.needsUpdate,k=Te.type;F(),ot.autoReset=E,Te.enabled=O,Te.autoUpdate=H,Te.needsUpdate=W,Te.type=k}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){let O=E.target;O.removeEventListener("dispose",J),ye(O)}function ye(E){Be(E),be.remove(E)}function Be(E){let O=be.get(E).programs;O!==void 0&&(O.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,W,k,ne){O===null&&(O=Q);let he=k.isMesh&&k.matrixWorld.determinant()<0,_e=Gu(E,O,H,W,k);me.setMaterial(W,he);let ge=H.index,Ne=1;if(W.wireframe===!0){if(ge=T.getWireframeAttribute(H),ge===void 0)return;Ne=2}let ke=H.drawRange,De=H.attributes.position,Qe=ke.start*Ne,lt=(ke.start+ke.count)*Ne;ne!==null&&(Qe=Math.max(Qe,ne.start*Ne),lt=Math.min(lt,(ne.start+ne.count)*Ne)),ge!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,ge.count)):De!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,De.count));let Et=lt-Qe;if(Et<0||Et===1/0)return;ce.setup(k,W,_e,H,ge);let vt,ut=ue;if(ge!==null&&(vt=P.get(ge),ut=Oe,ut.setIndex(vt)),k.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*We()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(k.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),me.setLineWidth(Fe*We()),k.isLineSegments?ut.setMode(I.LINES):k.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else k.isPoints?ut.setMode(I.POINTS):k.isSprite&&ut.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))ut.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Fe=k._multiDrawStarts,wt=k._multiDrawCounts,it=k._multiDrawCount,cn=ge?P.get(ge).bytesPerElement:1,ji=be.get(W).currentProgram.getUniforms();for(let ln=0;ln<it;ln++)ji.setValue(I,"_gl_DrawID",ln),ut.render(Fe[ln]/cn,wt[ln])}else if(k.isInstancedMesh)ut.renderInstances(Qe,Et,k.count);else if(H.isInstancedBufferGeometry){let Fe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,Fe);ut.renderInstances(Qe,Et,wt)}else ut.render(Qe,Et)};function mt(E,O,H){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,gr(E,O,H),E.side=Yn,E.needsUpdate=!0,gr(E,O,H),E.side=gn):gr(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),p=Re.get(H),p.init(O),M.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==H&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ne=k.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){let _e=ne[he];mt(_e,H,k),W.add(_e)}else mt(ne,H,k),W.add(ne)}),p=M.pop(),W},this.compileAsync=function(E,O,H=null){let W=this.compile(E,O,H);return new Promise(k=>{function ne(){if(W.forEach(function(he){be.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){k(E);return}setTimeout(ne,10)}Pe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let rt=null;function Gn(E){rt&&rt(E)}function Dn(){_i.stop()}function cl(){_i.start()}let _i=new jh;_i.setAnimationLoop(Gn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){rt=E,se.setAnimationLoop(E),E===null?_i.stop():_i.start()},se.addEventListener("sessionstart",Dn),se.addEventListener("sessionend",cl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,C),p=Re.get(E,M.length),p.init(O),M.push(p),Y.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Le.setFromProjectionMatrix(Y,In,O.reversedDepth),j=this.localClippingEnabled,je=re.init(this.clippingPlanes,j),g=X.get(E,x.length),g.init(),x.push(g),se.enabled===!0&&se.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&To(ne,O,-1/0,v.sortObjects)}To(E,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,ee),Se=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Se&&Ee.addToRenderList(g,E),this.info.render.frame++,je===!0&&re.beginShadows();let H=p.state.shadowsArray;Te.render(H,E,O),je===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ne=O.cameras;if(k.length>0)for(let he=0,_e=ne.length;he<_e;he++){let ge=ne[he];hl(W,k,E,ge)}Se&&Ee.render(E);for(let he=0,_e=ne.length;he<_e;he++){let ge=ne[he];ll(g,E,ge,ge.viewport)}}else k.length>0&&hl(W,k,E,O),Se&&Ee.render(E),ll(g,E,O);C!==null&&A===0&&(Ge.updateMultisampleRenderTarget(C),Ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,O),ce.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],je===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function To(E,O,H,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Le.intersectsSprite(E)){W&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let he=G.update(E),_e=E.material;_e.visible&&g.push(E,he,_e,H,pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Le.intersectsObject(E))){let he=G.update(E),_e=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),pe.copy(he.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(_e)){let ge=he.groups;for(let Ne=0,ke=ge.length;Ne<ke;Ne++){let De=ge[Ne],Qe=_e[De.materialIndex];Qe&&Qe.visible&&g.push(E,he,Qe,H,pe.z,De)}}else _e.visible&&g.push(E,he,_e,H,pe.z,null)}}let ne=E.children;for(let he=0,_e=ne.length;he<_e;he++)To(ne[he],O,H,W)}function ll(E,O,H,W){let k=E.opaque,ne=E.transmissive,he=E.transparent;p.setupLightsView(H),je===!0&&re.setGlobalState(v.clippingPlanes,H),W&&me.viewport(R.copy(W)),k.length>0&&mr(k,O,H),ne.length>0&&mr(ne,O,H),he.length>0&&mr(he,O,H),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function hl(E,O,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?gs:En,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ne=p.state.transmissionRenderTarget[W.id],he=W.viewport||R;ne.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);let _e=v.getRenderTarget(),ge=v.getActiveCubeFace(),Ne=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(V),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Se&&Ee.render(H);let ke=v.toneMapping;v.toneMapping=$n;let De=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),je===!0&&re.setGlobalState(v.clippingPlanes,W),mr(E,H,W),Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let lt=0,Et=O.length;lt<Et;lt++){let vt=O[lt],ut=vt.object,Fe=vt.geometry,wt=vt.material,it=vt.group;if(wt.side===gn&&ut.layers.test(W.layers)){let cn=wt.side;wt.side=$t,wt.needsUpdate=!0,ul(ut,H,W,Fe,wt,it),wt.side=cn,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne))}v.setRenderTarget(_e,ge,Ne),v.setClearColor(V,B),De!==void 0&&(W.viewport=De),v.toneMapping=ke}function mr(E,O,H){let W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ne=E.length;k<ne;k++){let he=E[k],_e=he.object,ge=he.geometry,Ne=he.group,ke=he.material;ke.allowOverride===!0&&W!==null&&(ke=W),_e.layers.test(H.layers)&&ul(_e,O,H,ge,ke,Ne)}}function ul(E,O,H,W,k,ne){E.onBeforeRender(v,O,H,W,k,ne),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,O,H,W,E,ne),k.transparent===!0&&k.side===gn&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,v.renderBufferDirect(H,O,W,k,E,ne),k.side=Yn,k.needsUpdate=!0,v.renderBufferDirect(H,O,W,k,E,ne),k.side=gn):v.renderBufferDirect(H,O,W,k,E,ne),E.onAfterRender(v,O,H,W,k,ne)}function gr(E,O,H){O.isScene!==!0&&(O=Q);let W=be.get(E),k=p.state.lights,ne=p.state.shadowsArray,he=k.state.version,_e=K.getParameters(E,k.state,ne,O,H),ge=K.getProgramCacheKey(_e),Ne=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?Rt:zt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",J),Ne=new Map,W.programs=Ne);let ke=Ne.get(ge);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===he)return fl(E,_e),ke}else _e.uniforms=K.getUniforms(E),E.onBeforeCompile(_e,v),ke=K.acquireProgram(_e,ge),Ne.set(ge,ke),W.uniforms=_e.uniforms;let De=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=re.uniform),fl(E,_e),W.needsLights=Wu(E),W.lightsStateVersion=he,W.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function dl(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ys.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function fl(E,O){let H=be.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Gu(E,O,H,W,k){O.isScene!==!0&&(O=Q),Ge.resetTextureUnits();let ne=O.fog,he=W.isMeshStandardMaterial?O.environment:null,_e=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pi,ge=(W.isMeshStandardMaterial?Rt:zt).get(W.envMap||he),Ne=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,lt=!!H.morphAttributes.color,Et=$n;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Et=v.toneMapping);let vt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ut=vt!==void 0?vt.length:0,Fe=be.get(W),wt=p.state.lights;if(je===!0&&(j===!0||E!==y)){let Yt=E===y&&W.id===w;re.setState(W,E,Yt)}let it=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==wt.state.version||Fe.outputColorSpace!==_e||k.isBatchedMesh&&Fe.batching===!1||!k.isBatchedMesh&&Fe.batching===!0||k.isBatchedMesh&&Fe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Fe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Fe.instancing===!1||!k.isInstancedMesh&&Fe.instancing===!0||k.isSkinnedMesh&&Fe.skinning===!1||!k.isSkinnedMesh&&Fe.skinning===!0||k.isInstancedMesh&&Fe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Fe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Fe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Fe.instancingMorph===!1&&k.morphTexture!==null||Fe.envMap!==ge||W.fog===!0&&Fe.fog!==ne||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==Ne||Fe.vertexTangents!==ke||Fe.morphTargets!==De||Fe.morphNormals!==Qe||Fe.morphColors!==lt||Fe.toneMapping!==Et||Fe.morphTargetsCount!==ut)&&(it=!0):(it=!0,Fe.__version=W.version);let cn=Fe.currentProgram;it===!0&&(cn=gr(W,O,k));let ji=!1,ln=!1,Ps=!1,Tt=cn.getUniforms(),yn=Fe.uniforms;if(me.useProgram(cn.program)&&(ji=!0,ln=!0,Ps=!0),W.id!==w&&(w=W.id,ln=!0),ji||y!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",E.projectionMatrix),Tt.setValue(I,"viewMatrix",E.matrixWorldInverse);let sn=Tt.map.cameraPosition;sn!==void 0&&sn.setValue(I,le.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ln=!0,Ps=!0)}if(k.isSkinnedMesh){Tt.setOptional(I,k,"bindMatrix"),Tt.setOptional(I,k,"bindMatrixInverse");let Yt=k.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(I,"boneTexture",Yt.boneTexture,Ge))}k.isBatchedMesh&&(Tt.setOptional(I,k,"batchingTexture"),Tt.setValue(I,"batchingTexture",k._matricesTexture,Ge),Tt.setOptional(I,k,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",k._indirectTexture,Ge),Tt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",k._colorsTexture,Ge));let Mn=H.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ie.update(k,H,cn),(ln||Fe.receiveShadow!==k.receiveShadow)&&(Fe.receiveShadow=k.receiveShadow,Tt.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yn.envMap.value=ge,yn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),ln&&(Tt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Hu(yn,Ps),ne&&W.fog===!0&&$.refreshFogUniforms(yn,ne),$.refreshMaterialUniforms(yn,W,z,q,p.state.transmissionRenderTarget[E.id]),ys.upload(I,dl(Fe),yn,Ge)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ys.upload(I,dl(Fe),yn,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(I,"center",k.center),Tt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Tt.setValue(I,"normalMatrix",k.normalMatrix),Tt.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Yt=W.uniformsGroups;for(let sn=0,Eo=Yt.length;sn<Eo;sn++){let yi=Yt[sn];qe.update(yi,cn),qe.bind(yi,cn)}}return cn}function Hu(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Wu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,H){let W=be.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),be.get(E.texture).__webglTexture=O,be.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let H=be.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let qu=I.createFramebuffer();this.setRenderTarget=function(E,O=0,H=0){C=E,S=O,A=H;let W=!0,k=null,ne=!1,he=!1;if(E){let ge=be.get(E);if(ge.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(ge.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(ge.__hasExternalTextures)Ge.rebindTextures(E,be.get(E.texture).__webglTexture,be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(ge.__boundDepthTexture!==De){if(De!==null&&be.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(he=!0);let ke=be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?k=ke[O][H]:k=ke[O],ne=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?k=be.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[H]:k=ke,R.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else R.copy(fe).multiplyScalar(z).floor(),D.copy(ze).multiplyScalar(z).floor(),N=Ue;if(H!==0&&(k=qu),me.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&me.drawBuffers(E,k),me.viewport(R),me.scissor(D),me.setScissorTest(N),ne){let ge=be.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,H)}else if(he){let ge=O;for(let Ne=0;Ne<E.textures.length;Ne++){let ke=be.get(E.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,H,ge)}}else if(E!==null&&H!==0){let ge=be.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(E,O,H,W,k,ne,he,_e=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){me.bindFramebuffer(I.FRAMEBUFFER,ge);try{let Ne=E.textures[_e],ke=Ne.format,De=Ne.type;if(!Ie.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&H>=0&&H<=E.height-k&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(O,H,W,k,Ae.convert(ke),Ae.convert(De),ne))}finally{let Ne=C!==null?be.get(C).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,W,k,ne,he,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge)if(O>=0&&O<=E.width-W&&H>=0&&H<=E.height-k){me.bindFramebuffer(I.FRAMEBUFFER,ge);let Ne=E.textures[_e],ke=Ne.format,De=Ne.type;if(!Ie.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(O,H,W,k,Ae.convert(ke),Ae.convert(De),0);let lt=C!==null?be.get(C).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,lt);let Et=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _h(I,Et,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Qe),I.deleteSync(Et),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,H=0){let W=Math.pow(2,-H),k=Math.floor(E.image.width*W),ne=Math.floor(E.image.height*W),he=O!==null?O.x:0,_e=O!==null?O.y:0;Ge.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,he,_e,k,ne),me.unbindTexture()};let Xu=I.createFramebuffer(),ju=I.createFramebuffer();this.copyTextureToTexture=function(E,O,H=null,W=null,k=0,ne=null){ne===null&&(k!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=k,k=0):ne=0);let he,_e,ge,Ne,ke,De,Qe,lt,Et,vt=E.isCompressedTexture?E.mipmaps[ne]:E.image;if(H!==null)he=H.max.x-H.min.x,_e=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,ke=H.min.y,De=H.isBox3?H.min.z:0;else{let Mn=Math.pow(2,-k);he=Math.floor(vt.width*Mn),_e=Math.floor(vt.height*Mn),E.isDataArrayTexture?ge=vt.depth:E.isData3DTexture?ge=Math.floor(vt.depth*Mn):ge=1,Ne=0,ke=0,De=0}W!==null?(Qe=W.x,lt=W.y,Et=W.z):(Qe=0,lt=0,Et=0);let ut=Ae.convert(O.format),Fe=Ae.convert(O.type),wt;O.isData3DTexture?(Ge.setTexture3D(O,0),wt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ge.setTexture2DArray(O,0),wt=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(O,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let it=I.getParameter(I.UNPACK_ROW_LENGTH),cn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ji=I.getParameter(I.UNPACK_SKIP_PIXELS),ln=I.getParameter(I.UNPACK_SKIP_ROWS),Ps=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);let Tt=E.isDataArrayTexture||E.isData3DTexture,yn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Mn=be.get(E),Yt=be.get(O),sn=be.get(Mn.__renderTarget),Eo=be.get(Yt.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,sn.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let yi=0;yi<ge;yi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,be.get(E).__webglTexture,k,De+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,be.get(O).__webglTexture,ne,Et+yi)),I.blitFramebuffer(Ne,ke,he,_e,Qe,lt,he,_e,I.DEPTH_BUFFER_BIT,I.NEAREST);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||be.has(E)){let Mn=be.get(E),Yt=be.get(O);me.bindFramebuffer(I.READ_FRAMEBUFFER,Xu),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,ju);for(let sn=0;sn<ge;sn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,k,De+sn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,k),yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,ne,Et+sn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,ne),k!==0?I.blitFramebuffer(Ne,ke,he,_e,Qe,lt,he,_e,I.COLOR_BUFFER_BIT,I.NEAREST):yn?I.copyTexSubImage3D(wt,ne,Qe,lt,Et+sn,Ne,ke,he,_e):I.copyTexSubImage2D(wt,ne,Qe,lt,Ne,ke,he,_e);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(wt,ne,Qe,lt,Et,he,_e,ge,ut,Fe,vt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,ne,Qe,lt,Et,he,_e,ge,ut,vt.data):I.texSubImage3D(wt,ne,Qe,lt,Et,he,_e,ge,ut,Fe,vt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,Qe,lt,he,_e,ut,Fe,vt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,Qe,lt,vt.width,vt.height,ut,vt.data):I.texSubImage2D(I.TEXTURE_2D,ne,Qe,lt,he,_e,ut,Fe,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,it),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,cn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,ln),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ps),ne===0&&O.generateMipmaps&&I.generateMipmap(wt),me.unbindTexture()},this.initRenderTarget=function(E){be.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Vc=`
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
`,$h=`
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
`;var Me=Math.PI*2,tt=-86,Ve=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),we=(i,e,t)=>i+(e-i)*t,Qt=(i,e,t,n)=>we(i,e,1-Math.exp(-t*n)),xe=(i,e,t)=>{let n=Ve((t-i)/(e-i));return n*n*(3-2*n)},Hi=i=>i-Me*Math.round(i/Me),yt=(i,e)=>i*i+e*e;function St(i){return function(e=0,t=1){i=i+1831565813|0;let n=Math.imul(i^i>>>15,1|i);return n^=n+Math.imul(n^n>>>7,61|n),we(e,t,((n^n>>>14)>>>0)/4294967296)}}var Ss=new Float32Array(512*512),n0=St(2918);for(let i=0;i<Ss.length;i++)Ss[i]=n0(-1,1);function gt(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;s*=s*(3-2*s),r*=r*(3-2*r);let a=t&511,o=t+1&511,l=(n&511)*512,c=(n+1&511)*512;return we(we(Ss[l+a],Ss[l+o],s),we(Ss[c+a],Ss[c+o],s),r)}function xi(i,e){return gt(i,e)*.72+.35*gt(i*1.71-e*1.14,e*1.71+i*1.14)+.18*gt(e*4.29+97,i*4.29)}rn.DEFAULT_UP.set(0,0,1);var Qh=new U(1,-.394,.371).normalize(),i0=new U(.34643,.9869,.2946).normalize(),P1=new U(0,0,1),s0=new U,en=i=>({value:i});function eu(i){let e=i.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw Error("当前浏览器没有启用 WebGL 2。请开启硬件加速，或在较新版的浏览器中打开。");let t=new no({canvas:i,context:e,alpha:!1,antialias:!0});t.outputColorSpace=Zt,t.info.autoReset=!1;let n=new Xs,s=new Ht(54,1,.14,22600),r=new Ht,a=new ps(-25,25,25,-25,.5,178),o=new fn(1024,576,{depthBuffer:!0}),l=new fn(2048,2048,{depthBuffer:!0});l.depthTexture=new Fi(2048,2048,kn),l.texture.generateMipmaps=!1,l.texture.minFilter=Dt,l.texture.magFilter=Dt,r.layers.set(1),a.layers.set(2);let c={uTime:en(0),uLate:en(0),uMirror:en(0),uAbsent:en(0),uSun:en(Qh.clone()),uPlayer:en(new U),uWake:en(new Mt(0,0,0,0)),uCloud:en(null),uStone:en(null),uPlants:en(null),uShadow:en(l.depthTexture),uShadowStep:en(1/2048),uShadeMatrix:en(new _t),uReflection:en(o.texture),uReflectMatrix:en(new _t)},h=[],u=[],d=2,f=new Set;function m(L,q,z={},Z={}){let ee=new pn({uniforms:{...c,...z},vertexShader:Vc+L,fragmentShader:Vc+$h+q,side:gn,...Z});return f.add(ee),ee}function b(L,q=!0,z=!1){let Z=L.geometry;return Z.userData.distant&&u.push({mesh:L,high:Z,low:Z.userData.distant}),q&&L.layers.enable(1),z&&(L.layers.enable(2),z!==!0?h.push([L,L.material,z]):h.push([L,L.material,g])),n.add(L),L}let g=new Di({side:gn,colorWrite:!1}),p=!0,x=3,M=0,v=-50,_=1,S=1,A=new U,C=new U(0,0,-1e3),w=new U;function y(L){for(let{mesh:q,low:z,high:Z}of u){let ee=Z.name,fe=L||d===0;fe||(ee==="gate"?fe=Math.hypot(s.position.x+7,s.position.y-14)>[0,65,161][d]:ee==="ship"?fe=q.position.distanceTo(s.position)>[0,164,407][d]:ee==="snow5"?fe=d===1||q.rotation.z!==0:d===1&&ee!=="keeper"&&(fe=ee==="arches"?Math.abs(s.position.y-1510)>675:ee==="isles"?s.position.z>240:s.position.y<1540)),q.geometry=fe?z:Z}}function R(){let L=c.uSun.value;a.matrixWorldAutoUpdate=!0,a.position.copy(c.uPlayer.value).addScaledVector(L,83),a.lookAt(c.uPlayer.value),a.updateMatrixWorld();let q=a.matrixWorldInverse.elements,z=50/l.width;q[12]=Math.round(q[12]/z)*z,q[13]=Math.round(q[13]/z)*z,a.matrixWorldAutoUpdate=!1,c.uShadeMatrix.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);for(let[Z,,ee]of h)Z.material=ee;t.setRenderTarget(l),t.render(n,a);for(let[Z,ee]of h)Z.material=ee;t.setRenderTarget(null)}function D(){s.getWorldDirection(w),!(M-v<x&&A.dot(w)>.997&&C.distanceToSquared(s.position)<6)&&(v=M,A.copy(w),C.copy(s.position),r.position.copy(s.position),r.position.z=2*tt-s.position.z,w.z=-w.z,r.up.copy(s.up),r.up.z*=-1,r.lookAt(s0.copy(r.position).add(w)),r.aspect=s.aspect,r.fov=Math.min(s.fov*1.14,136),r.far=s.far,r.near=Math.max(.38,(s.position.z-tt)*.17),r.updateProjectionMatrix(),r.updateMatrixWorld(),c.uReflectMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c.uMirror.value=1,y(!0),t.setRenderTarget(o),t.render(n,r),t.setRenderTarget(null),c.uMirror.value=0)}function N(L){c.uCloud.value=L.cloud,c.uStone.value=L.schist,c.uPlants.value=L.nursery;for(let q of[L.schist,L.cloud,L.snow,L.nursery])t.initTexture(q)}function V(L,q,z=1,Z=2){d=Z,s.aspect=L/q,s.updateProjectionMatrix(),_=Math.max(1,Math.round(L*z)),S=Math.max(1,Math.round(q*z)),t.setSize(_,S,!1);let ee=Math.min(Z===0?.37:Z===1?.49:.65,1280/Math.max(_,S)),fe=Math.max(160,Math.round(_*ee)),ze=Math.max(160,Math.round(S*ee));o.setSize(fe,ze);let Ue=Z===0?1024:Z===1?1536:3072;l.setSize(Ue,Ue),c.uShadowStep.value=1/Ue,v=-100,x=[6,4,2][Z]??2}function B(L,q,z){M++,t.info.reset(),c.uTime.value=q,c.uLate.value=z,c.uSun.value.copy(Qh).lerp(i0,z).normalize(),c.uPlayer.value.copy(L),y(d<2),h.length&&R(),p&&D(),y(!1),t.render(n,s)}return{scene:n,camera:s,renderer:t,gl:e,U:c,add:b,shader:m,resources:N,size:V,draw:B,invalidate(){v=-100},reflect(L){p=L}}}var cr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;lZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk::ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxabaiarcefciGfcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGfgkcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabaiarcufciGfcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkabakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpx:ji:1S:ji:1S:ji:1S:ji:1SaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83ibawarp5bampEd:T:j83ibaocwfaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83ibaoaxp5bampEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgmpklbaiampklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipx:ji:1S:ji:1S:ji:1S:ji:1SaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83iKaiarp5bampEd:T:j83izaiaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83iwaiaxp5bampEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);x[M]=v>96?v-97:v>64?v-39:v+4}for(var _=0,M=0;M<p.length;++M)x[_++]=x[M]<60?n[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,_)}function l(p,x,M,v,_,S,A){var C=p.exports.sbrk,w=v+3&-4,y=C(w*_),R=C(S.length),D=new Uint8Array(p.exports.memory.buffer);D.set(S,R);var N=x(y,v,_,R,S.length);if(N==0&&A&&A(y,w,_),M.set(D.subarray(y,y+v*_)),C(y-C(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(M){var v=M.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(M),_=u.length;_<p;++_)u[_]=f(v);for(var _=p;_<u.length;++_)u[_].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function b(p,x,M,v,_){for(var S=u[0],A=1;A<u.length;++A)u[A].pending<S.pending&&(S=u[A]);return new Promise(function(C,w){var y=new Uint8Array(M),R=++d;S.pending+=p,S.requests[R]={resolve:C,reject:w},S.object.postMessage({id:R,count:p,size:x,source:y,mode:v,filter:_},[y.buffer])})}function g(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(M){try{var v=new Uint8Array(x.count*x.size);l(M,M.exports[x.mode],v,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(_){self.postMessage({id:x.id,count:x.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,M,v,_){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,M,v,r.exports[c[_]])},decodeIndexBuffer:function(p,x,M,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,M,v)},decodeIndexSequence:function(p,x,M,v){l(r,r.exports.meshopt_decodeIndexSequence,p,x,M,v)},decodeGltfBuffer:function(p,x,M,v,_,S){l(r,r.exports[h[_]],p,x,M,v,r.exports[c[S]])},decodeGltfBufferAsync:function(p,x,M,v,_){return u.length>0?b(p,x,M,h[v],c[_]):a.then(function(){var S=new Uint8Array(p*x);return l(r,r.exports[h[v]],S,p,x,M,r.exports[c[_]]),S})}}})();function r0(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}async function a0(i){let e=new Blob([i],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let s=new Image,r=URL.createObjectURL(e);s.src=r;try{await s.decode(),t=s}finally{URL.revokeObjectURL(r)}}let n=new jt(t);return n.flipY=!1,n.wrapS=n.wrapT=os,n.needsUpdate=!0,n}function o0(i,e){let{lo:t,span:n,stride:s,indices:r,count:a,bytes:o,type:l}=i,c=new Uint8Array(a*s),h=new Uint32Array(r);cr.decodeVertexBuffer(c,a,s,e(i.vb)),cr.decodeIndexBuffer(new Uint8Array(h.buffer),r,4,e(i.ib));let u=new Uint16Array(c.buffer),d=new Float32Array(a*3),f=l==="glacier"?new Uint16Array(a*2):new Uint8Array(a*o);for(let b=0,g=0;b<a;b++,g+=s){for(let p=0;p<3;p++)d[b*3+p]=t[p]+n[p]*u[(g>>1)+p]/65535;if(l==="glacier")f[2*b]=u[(g>>1)+3],f[2*b+1]=u[(g>>1)+4];else for(let p=0;p<o;p++)f[o*b+p]=c[g+6+p]}let m=new dt;if(m.setIndex(new At(a<=65534?new Uint16Array(h):h,1)),m.setAttribute("position",new At(d,3)),l==="glacier")m.setAttribute("uv",new At(f,2,!0));else if(l==="keeper"){let b=new js(f,8);m.setAttribute("dye",new fs(b,4,0)),m.setAttribute("bind",new fs(b,4,4))}else m.setAttribute("patina",new At(f,4));if(m.computeBoundingSphere(),m.name=i.tag,i.lod){let b=new Uint32Array(i.lod.count),g=new dt;cr.decodeIndexBuffer(new Uint8Array(b.buffer),b.length,4,e(i.lod.data)),g.setIndex(new At(a<=65534?new Uint16Array(b):b,1));for(let[p,x]of Object.entries(m.attributes))g.setAttribute(p,x);g.boundingSphere=m.boundingSphere,g.name=i.tag+" · distant",m.userData.distant=g}return m}async function c0(i){let e="./assets/valley.js";if(location.protocol==="file:"){let r=document.createElement("script");r.src=e,await new Promise((o,l)=>{r.onload=o,r.onerror=()=>l(Error("找不到山谷资源。请将离线包完整解压后再打开。")),document.head.append(r)}),r.remove();let a=globalThis.TIDEMARK_DATA;return delete globalThis.TIDEMARK_DATA,a}let t=await fetch(e);if(!t.ok)throw Error("暂时无法下载山谷资源，请稍后重试。");let n="";if(t.body){let r=t.body.getReader(),a=new TextDecoder;for(;;){let{done:o,value:l}=await r.read();if(o)break;n+=a.decode(l,{stream:!0});let c=n.length/1e6;i(.074+.29*Math.min(1,c/16),"正在载入群山　"+c.toFixed(1)+" MB")}n+=a.decode()}else n=await t.text();let s='globalThis.TIDEMARK_DATA="';if(!n.startsWith(s))throw Error("未能读取山谷资源，请刷新页面。");return n.slice(s.length,n.lastIndexOf('"'))}async function tu(i){if(!("DecompressionStream"in globalThis))throw Error("浏览器太旧，请使用较新版的 Chrome、Safari、Firefox 或 Edge。");let e=await c0(i);if(!e)throw Error("山谷资源不完整，请检查网络或重新解压离线包。");let t=r0(e),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Uint8Array(await new Response(n).arrayBuffer()),r=new DataView(s.buffer).getUint32(0,!0)+4,a=JSON.parse(new TextDecoder().decode(s.subarray(4,r))),o=([h,u])=>s.subarray(r+h,r+h+u),l={},c=[];for(let h of a)h.type==="image"?c.push(a0(o(h.data)).then(u=>{u.name=h.tag,h.tag==="cloud"&&(u.wrapT=Un),h.tag==="schist"&&(u.anisotropy=4),l[h.tag]=u})):h.type==="bytes"&&(l[h.tag]=o(h.data).slice());await cr.ready,i(.39);for(let h=0;h<a.length;h++){let u=a[h];u.vb&&(l[u.tag]=o0(u,o),h%5===0&&i(.39+.143*h/a.length))}return await Promise.all(c),i(.55),l}function nu(i){let e=i.shader(`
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
        `,{},{depthWrite:!1}),t=i.add(new Ce(new Lt(2,2),e));t.frustumCulled=!1,t.renderOrder=500}function iu(i){let e=i.shader(`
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
        }`),t=i.add(new Ce(new Lt(38500,38500),e),!1);t.frustumCulled=!1,t.renderOrder=70}function l0(i,e){let t=i.shader(`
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
        }`,{uSnow:{value:e.snow}});for(let n=0;n<9;n++){let s=i.add(new Ce(e["snow"+n],t));if(n===5||n===6||n===1||n===4)for(let r of[-1.132,-2.31,1.3,2.682]){let a=i.add(new Ce(s.geometry,t));a.rotation.z=r,a.position.y=1327,a.scale.setScalar(n===5?.77:.95),a.scale.z*=1+.18*Math.sin(r)}}}function Pt(i,e){let t=new Qs;t.index=i.index;for(let[s,r]of Object.entries(i.attributes))t.setAttribute(s,r);let n=0;for(let[s,[r,a]]of Object.entries(e))t.setAttribute(s,new Ks(a instanceof Float32Array?a:new Float32Array(a),r)),n=a.length/r;return t.instanceCount=n,t}function su(i,e){let t=new Uint16Array(i.buffer),n=[],s=[];for(let r=0;r<i.length;r+=12){let a=r>>1,o=t[a]/11-3e3,l=t[a+1]/15,c=t[a+2]/104-100,h=i[r+6]*(e?.25:.14),u=i[r+7]*(e?.25:.14),d=i[r+8]*(e?1.125:.14),f=i[r+9]*Me/255,m=(i[r+11]/255-.5)*.5;n.push(o,l,c,e?f:i[r+10]%16),s.push(h,e?u:f,d,m)}return{origin:[4,n],growth:[4,s]}}var Gc=`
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
    }`;function h0(i,e){let t=i.shader(`
        varying vec3 vPos;
        varying vec3 vLight;
        attribute vec4 patina;
        void main(){
            vPos=(modelMatrix*vec4(position,1.)).xyz;
            vLight=patina.rgb/255.;
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Gc);i.add(new Ce(e.isles,t));let n=i.shader(`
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
        }`,Gc),s=St(234),r=[],a=[],o=7;for(let h=0;h<3;h++)for(let u=0;u<o;u++){let d=u*Me/o+.117,f=(h===2?.385:.502)*s(.857,1.209),m=h===0?-1:h===1?s(-.081,-.024):s(-.028,.018);if(r.push(Math.cos(d)*f,Math.sin(d)*f,m),h===0)continue;let b=h*o+u,g=h*o+(u+1)%o;a.push(b-o,g-o,g,g,b,b-o),h===2&&u>0&&u<o-1&&a.push(h*o,b,g)}let l=new dt;l.setAttribute("position",new at(r,3)),l.setIndex(a);let c=i.add(new Ce(Pt(l,su(e.columns,!0)),n));c.frustumCulled=!1}var so=`
    vec4 leafSample(vec2 coord) {
        vec4 sampleColor=texture2D(uPlants,coord);
        if(sampleColor.a<.32)discard;
        sampleColor.rgb=sampleColor.rgb*sampleColor.rgb;
        return sampleColor;
    }`;function ru(i,e){let t=i.shader(`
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
        }`,so+`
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
        }`),n=Pt(new Lt(1,1),e),s=i.add(new Ce(n,t));return s.frustumCulled=!1,s.renderOrder=5,s}function au(i,e){u0(i),l0(i,e),h0(i,e),ru(i,su(e.forest,!1))}function u0(i){let e=i.shader(`
        varying vec3 vPos;
        varying vec3 vLight;
        varying vec3 vNormal;
        void main(){
            vPos=position;
            vNormal=normal;
            vLight=vec3(.78,.89,.86);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,Gc,{},{defines:{SMOOTHED:1}}),t=i.shader(`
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
        }`),n=[[-832,-1427,2069,1048,734,.217],[1468,-1036,1719,1091,673,-.193],[1564,523,861,1784,516,.489],[-1493,644,941,1796,507,-.278],[3161,2150,1621,2595,961,.18],[-3260,1706,1613,2508,1066,-.256],[461,-2456,2542,1359,1437,-.015],[-2265,-1679,1993,1853,1569,.37],[-298,-336,521,258,263,.219],[173,-355,471,244,197,-.337],[363,64,174,382,218,.019],[-438,71,237,461,304,-.279],[-327,338,96,189,136,.367],[674,75,268,599,307,-.46],[1134,1365,463,749,456,.064],[-1208,1538,564,887,393,-.24]],s=[],r=[],a=St(7660);for(let[o,[l,c,h,u,d,f]]of n.entries()){let m=Math.cos(f),b=Math.sin(f),g=o<8?137:78,p=new Lt(2,2,g-1,g-1),x=p.attributes.position;for(let _=0;_<x.count;_++){let S=x.getX(_),A=x.getY(_),C=1-Math.sqrt(S*S+A*A),w=S*2.19+o*12.49+gt(S*3.18,A*3.89)*.317,y=A*2.51+17.81+gt(S*1.98+41,A*3.59)*.236,R=0,D=.56,N=1;for(let z=0;z<6;z++){let Z=gt(w*N+64.1*z,y*N);R+=D*(.59-Math.abs(Z)),N*=2.147,D*=.576}let V=d*(C*(.743+R*.776)+.124*xi(w*1.69,y*1.69)+.023*gt(w*12.261,y*7.962)-.118),B=l+S*h*m-A*u*b,L=c+S*h*b+A*u*m,q=V-Math.max(0,.075-C)*d*2.6-22;x.setXYZ(_,B,L,q)}let M=p.index.array,v=[];for(let _=0;_<M.length;_+=3){let S=Math.max(x.getZ(M[_]),x.getZ(M[_+1]),x.getZ(M[_+2]));if(S<-87||(v.push(M[_],M[_+1],M[_+2]),o<8||S>d*.87||a()>.269))continue;let A=M[_],C=M[_+1],w=M[_+2];if(x.getZ(A)<-74||Math.abs(x.getZ(C)-x.getZ(A))>Math.max(3,h*.043))continue;let y=a()<.73,R=y?a(8.7,22):a(6,13);s.push(x.getX(A),x.getY(A),x.getZ(A)-.36,Math.floor(a(y?0:8,y?8:16))),r.push(R*a(.83,1.14),a(0,Me),R,0)}p.setIndex(v),p.computeVertexNormals(),p.computeBoundingSphere(),i.add(new Ce(p,o<8?t:e))}ru(i,{origin:[4,s],growth:[4,r]})}var ro=[.063,.168,.146,.49],ao=[.027,.058,.068,.51],oo=[.724,.398,.109,.78],ou=[.704,.64,.501,.073],Hc=[.505,.421,.317,.085],Wc=[.061,.061,.057,.12],qc=[.007,.52,.436,.33],d0=[.062,.116,.017,0],Xc=[1,.452,.129,.143],f0={meridian:[ro,ao,oo,[.337,.428,.357,.33],qc,Xc,Hc,ou,[.224,.199,.158,.09]],arches:[[.345,.361,.31,.076],[.151,.147,.122,.08],ro,oo,Hc,[.614,.014,.006,0],ao,Wc],gate:[[.13,.124,.103,.02],[.224,.181,.116,.022],[.298,.26,.206,.042],Wc,[.14,.089,.061,.02],ro,oo,d0,qc,Hc,ou,ao,Xc,[.563,.016,.005,0],[.143,.064,.022,.03],[.059,.024,.009,.01]],ship:[[.041,.019,.008,.063],[.006,.032,.054,.123],[.278,.089,.024,.138],oo,[.035,.024,.017,0],[.217,.134,.078,0],[.115,.245,.212,.08],ro,[.88,.692,.408,0],[.636,.017,.007,0],[.801,.629,.391,0],Xc,qc,Wc,ao,[.548,.017,.007,0]]},p0=`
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
    }`;function co(i,e="gate",t=p0){let n=f0[e],s={[e.toUpperCase()]:1},r=new Float32Array(64);return n.forEach((o,l)=>r.set(o,4*l)),i.shader(t,Wt+`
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
        }`,{uPalette:{value:r}},{defines:s})}function cu(i,e){let t=co(i,"meridian"),n=co(i),s=co(i,"arches"),r=co(i,"ship");for(let o of["foot","crown","spire"])i.add(new Ce(e[o],t));i.add(new Ce(e.arches,s)),i.add(new Ce(e.gate,n),!1,!0);let a=i.add(new Ce(e.ship,r),!0,!0);return a.position.set(60,428,-85.91),a.rotation.z=.47,{gate:n,ship:a,vessel:r}}var m0=[-2.065,11.86];var g0=[73,2385],hr=1042,ei=98,qi=-6,Xi=202,ws=i=>3e3-Math.sqrt(Math.max(0,716**2-(i-73)**2)),Xe=2,Nt=-239,Ot=-212,Ye=1025,It=1089,lr=i=>-2.31+1.18*Math.cos(.365*(i-5.7))+.1*Math.sin(.95*i),ti=[[-48,-59,10.3,12.58],[87.5,37.5,6.52,4.34],[102.1,182,6.52,-55.72]],bn=[{name:"旧岸山门",sub:"STRAND GATE",xy:m0,yaw:.016,pitch:.16},{name:"日晷台",sub:"THE SUN COURT",xy:[-46,-67],yaw:-.24,pitch:.261},{name:"西风回廊",sub:"WEST GALLERY",xy:[-72,49],yaw:-.38,pitch:.083},{name:"鸣钟草甸",sub:"THE BELFRY",xy:[88.16,29.75],yaw:-.062,pitch:.347},{name:"冷杉径",sub:"FIR PASS",xy:[-16,111],yaw:.35,pitch:-.072},{name:"旧灯岬",sub:"LANTERN CAPE",xy:[95.3,175.45],yaw:.911,pitch:.11},{name:"镜湖渡口",sub:"MIRROR QUAY",xy:[26,259],yaw:.04,pitch:.187},{name:"白石潮坛",sub:"THE OLD DATUM",xy:g0,yaw:.018,pitch:.234},{name:"悬潮仪",sub:"THE CROWN",xy:[ei+1.79,ws(ei)-20.9],yaw:-3.088,pitch:-.331}],b0=[[1.32,[[-44,-61],[-30,-50],[-24,-38],[-9,-33],[-6,-26],[-8,-18],[-3,-11],[lr(-7),-7],[lr(-5),-5]]],[.91,Array.from({length:28},(i,e)=>[lr(e-6),e-6])],[1.38,[[lr(20),20],[2,26],[4,32],[-3,42],[-14,46],[-20,51],[-22,59],[-14,69],[-3,73],[4,81],[8,87],[6,95],[-9,101],[-16,111],[-12,120],[1,127],[18,129],[25,137],[28,149],[23,154],[7,158],[-2,165],[-8,176],[-6,187],[1,193],[20,192],[31,204],[34,215],[24,223],[22,232],[26,244],[26,259]]],[1.04,[[-14,46],[-28,42],[-44,36],[-57,35],[-72,49],[-76,60],[-81,71],[-72,87],[-53,91],[-42,98],[-31,110],[-16,111]]],[1.12,[[-46,-67],[-53.44,-69.84],[-67,-64],[-81,-51],[-91,-34],[-102,-27],[-98,-6],[-85,15],[-76,24],[-72,49]]],[1.08,[[-81,71],[-82.51,77.64],[-93,85],[-89,102],[-85,123],[-68,131],[-55,131],[-33,139],[-9,123],[-12,120]]],[1.11,[[-46,-67],[-41,-76],[-16,-87],[11,-77],[25,-73],[43,-60],[51,-43],[65,-27],[72,-19],[83,-4],[86,18],[78,29]]],[1.02,[[lr(-5),-5],[15,-14],[29,-15],[46,-6],[53,12],[66,23],[78,29],[81.3,36.4],[80.99,44],[81,52],[70,60],[55,64],[37,79],[25,83],[8,87]]],[.83,[[4,32],[17,33],[34,26],[53,12]]],[1.15,[[70,60],[72,79],[82,98],[77,114],[84,131],[96,154],[95,175],[94.8,183],[96.2,189],[91,202],[77,208],[58,206],[44,216],[34,215]]],[1,[[28,149],[44,155],[57,167],[73,169],[82,162],[96,154]]],[.88,[[-8,176],[-24,177],[-39,172],[-47,179],[-53,193],[-45,206],[-33,216],[-18,231],[3,236],[22,232]]]];function v0(i,e=9){let t=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],a=i[n+1],o=i[Math.min(n+2,i.length-1)];for(let l=0;l<e;l++){let c=l/e;t.push(r.map((h,u)=>h+.5*c*(a[u]-s[u]+c*(2*s[u]-5*h+4*a[u]-o[u]+c*(-s[u]+3*h-3*a[u]+o[u])))))}}return t.push(i.at(-1)),t}var Bn=b0.map(([i,e])=>[i,v0(e)]);function x0(i){i.fill(10);for(let[e,t]of Bn)for(let n=1;n<t.length;n++){let[s,r]=t[n-1],[a,o]=t[n],l=a-s,c=o-r,h=yt(l,c);if(h<1e-6)continue;let u=e*7,d=Math.floor((Math.min(s,a)-Nt-u)*Xe),f=Math.ceil((Math.max(s,a)-Nt+u)*Xe),m=Math.floor((Math.min(r,o)-Ot-u)*Xe),b=Math.ceil((Math.max(r,o)-Ot+u)*Xe);for(let g=m;g<=b;g++){let p=g/Xe+Ot-r;for(let x=d;x<=f;x++){let M=x/Xe+Nt-s,v=Ve((l*M+c*p)/h),_=Math.sqrt(yt(M-v*l,p-v*c))/e,S=(g*Ye+x)*4;_<i[S+1]&&(i[S+1]=_)}}}}var Wi=[[-212,47],[-147,33],[-113,22],[-79,15.2],[-61,13.4],[-20,1.7],[-6,-1.03],[1,-1.53],[13.2,-1.55],[18,-2.61],[33,-10.05],[56,-18.95],[74,-25],[106,-32.84],[126,-37.4],[151,-49.3],[184,-65.91],[205,-75.1],[224,-81.22],[241,-84.4],[252,-85.17],[269,-88.71],[288,-92],[332,-98]];function _0(i){let e=0;for(;e+2<Wi.length&&i>Wi[e+1][0];)e++;let[t,n]=Wi[Math.max(0,e-1)],[s,r]=Wi[e],[a,o]=Wi[e+1],[l,c]=Wi[Math.min(e+2,Wi.length-1)],h=Ve((i-s)/(a-s));return we(r,o,xe(0,1,h))+h*(1-h)*(a-s)*((1-h)*(o-n)/(a-t)-h*(c-r)/(l-s))}function Gt(i,e,t,n){let s=Ve(1-yt(i/t,e/n));return s*s*(3-2*s)}function y0(i,e,t,n){let s=xi(.031*i+22,.039*e-72),r=xi(.215*i,.215*e-52),a=Gt(i+1.1,e-9.2,21,28),o=xe(207,268,e),l=xe(.41,2.25,n),c=t;c+=(1-o)*(4.68*s+1.9*gt(.089*i,.089*e)+.55*r+12.43*Gt(i+94,e-44,71,117)+17.5*Gt(i-99,e-44,71,95)-8.7*Gt(i+42,e-23,42,79)-9.75*Gt(i-33,e-50,36,98)+8.21*Gt(i-88,e-92,53,79)+9.4*Gt(i+50,e-132,41,53)+4.38*Gt(i-60,e-151,55,50)-8.1*Gt(i+47,e-198,39,68)+6.7*Gt(i-99,e-184,28,55)+29.82*Gt(i+137,e-4,38,122)+30*Gt(i-142,e+28,44,147)+24*Gt(i-19,e+128,142,40)+38*Gt(i+128,e+114,76,45)+32*Gt(i-126,e+110,79,75)-7.35*Gt(i+54,e+57,54,30)),c+=o*(.672*s+.29*r+Math.sin(.071*i-.16*e)*.803),c+=l*(.35*r+.192*gt(.498*i,.498*e))*(1-.84*o),c+=.051*gt(1.02*i,1.02*e),c=we(c,12.58+.053*r,Gt(i+46,e+67,33,32)),c=we(c,-3.95+.042*r,xe(32,12,Math.sqrt(yt(i+76,e-64)))),c=we(c,4.27+.063*r,xe(29,9,Math.sqrt(yt(i-85,e-37)))),c=we(c,-55.91+.056*r,xe(24,8,Math.sqrt(yt(i-98,e-182)))),c=we(c,-84.97-.158*(e-248)+.022*r,xe(13,2,Math.abs(i-26))*xe(230,245,e));let h=t+.075*Math.sin(e*.91+.5)+.086*Math.sin(i*.96+e*.3)+.239*xe(.65,2.3,n*.91)+.093*r+.032*gt(i*1.65,e*1.65)+.189*Math.sin(e*.49+i*.46)*xe(.64,2.64,n*.91)-.058*Math.pow(Math.max(i+.48,0),1.69)-.276*xe(-.86,.29,i)-.128*xe(12.31,15,e)+.27*xe(-3.1,-5,i);c=we(c,h,Math.min(1,a*1.32)),c-=.069*(1-l);let u=i+7.86*s,d=yt((u-.12*e)/198,(e-25+9.75*s)/244),f=xe(.575,1.08,d),m=1-xe(172,243,e)*xe(113,28,Math.abs(i-26));c=we(c,-113+5*r,f*m);let b=Math.min(i-Nt,e-Ot,Nt+(Ye-1)/Xe-i,Ot+(It-1)/Xe-e);return we(-128,c,xe(3,28,b))}function M0(i){let e=new Float32Array(Ye*It),t=new Float32Array(Ye*It);for(let[n,s]of Bn){let r=0,a=s.map(([o,l],c)=>{let[h,u]=s[Math.max(0,c-1)];r+=Math.sqrt(yt(o-h,l-u));let d=Math.round((o-Nt)*Xe)+Math.round((l-Ot)*Xe)*Ye;return{x:o,y:l,s:r,h:i[d*4]}});for(let o=0;o<a.length;o++){let l=0,c=0,h=a[o];for(let u of a){if(Math.abs(u.s-h.s)>14)continue;let d=Math.exp(-.022*(u.s-h.s)**2);l+=d,c+=d*u.h}h.z=Math.max(tt+1.6,c/l),h.x>19&&h.y>240&&(h.z=h.h)}for(let o=0;o<10;o++)for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],u=h.z-c.z,d=(h.s-c.s)*.513;if(Math.abs(u)<d)continue;let f=.5*(u-Math.sign(u)*d);c.z+=f,h.z-=f}for(let o=1;o<a.length;o++){let l=a[o-1],c=a[o],h=c.s-l.s,u=Math.max(1,Math.ceil(h/.89));for(let d=0;d<u;d++){let f=(d+.5)/u,m=we(l.x,c.x,f),b=we(l.y,c.y,f),g=we(l.z,c.z,f),p=Math.round((m-Nt)*Xe),x=Math.round((b-Ot)*Xe),M=Math.ceil(n*8);for(let v=x-M;v<=x+M;v++)for(let _=p-M;_<=p+M;_++){let S=yt(_/Xe+Nt-m,v/Xe+Ot-b)/(n*n);if(S>=16)continue;let A=h/u*Math.exp(-S*.51),C=_+Ye*v;t[C]+=A*g,e[C]+=A}}}}for(let n=0;n<e.length;n++){if(!e[n])continue;let s=n*4,r=Math.floor(n/Ye)/Xe+Ot,a=n%Ye/Xe+Nt,o=Gt(a,r-8,20,24),l=t[n]/e[n]+.067*gt(.51*a,.51*r);i[s]=we(i[s],l,.901*xe(4,.59,i[s+1])*(1-o))}}function lu(){let i=new Float32Array(Ye*It*4);x0(i);for(let s=0;s<It;s++){let r=s/Xe+Ot,a=_0(r);for(let o=0;o<Ye;o++){let l=(o+s*Ye)*4,c=o/Xe+Nt;i[l]=y0(c,r,a,i[l+1]),i[l+2]=.5+.392*xi(.101*c+71,.137*r),i[l+3]=1}}M0(i);let e=new Float32Array(i);for(let s=0;s<14;s++){let r=s&1?e:i,a=s&1?i:e;for(let o=1;o<It-1;o++)for(let l=1;l<Ye-1;l++){let c=4*(l+o*Ye);if(r[c+1]>=6.1)continue;let h=xe(6.1,.81,r[c+1])*(o>425&&o<462?.115:.866);a[c]=we(r[c],.25*(r[c-4]+r[c+4]+r[c-Ye*4]+r[c+Ye*4]),h)}}function t(s,r,a=0){let o=Ve((s-Nt)*Xe,0,Ye-1.0001),l=Ve((r-Ot)*Xe,0,It-1.0001),c=Math.floor(o),h=Math.floor(l),u=4*(c+h*Ye)+a,d=o-c,f=l-h;return we(we(i[u],i[u+4],d),we(i[u+Ye*4],i[u+Ye*4+4],d),f)}function n(s,r,a=.5){return[(t(s+a,r)-t(s-a,r))/(2*a),(t(s,r+a)-t(s,r-a))/(2*a)]}for(let[s,r,a,o]of ti){let l=Math.ceil((a+7)*Xe);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.round((s-Nt)*Xe)+c,d=Math.round((r-Ot)*Xe)+h,f=Math.hypot(u/Xe+Nt-s,d/Xe+Ot-r),m=(u+d*Ye)*4;i[m]=we(i[m],o-.067,xe(a+6,a+.46,f)),i[m+1]=Math.min(i[m+1],Math.max(0,f-a+.832))}}return{data:i,sample:t,gradient:n,road:(s,r)=>t(s,r,1),damp:(s,r)=>t(s,r,2)}}function S0(){let i=[],e=[];for(let s=0;s<6;s++){let o=function(l,c){Math.abs(l)===64&&(c&=-2),Math.abs(c)===64&&(l&=-2);let h=(c+64)*129+l+64;if(a.has(h))return a.get(h);let u=i.length/3;return a.set(h,u),i.push(l*r,c*r,r),u},r=2**s/Xe,a=new Map;for(let l=-64;l<64;l++)for(let c=-64;c<64;c++){if(s>0&&Math.max(Math.abs(c+.5),Math.abs(l+.5))<64*.5)continue;let h=o(c,l),u=o(c+1,l),d=o(c+1,l+1),f=o(c,l+1);h!==u&&u!==d&&e.push(h,u,d),h!==f&&f!==d&&e.push(h,d,f)}}let n=new dt;return n.setIndex(e),n.setAttribute("position",new at(i,3)),n}var jc=`
uniform highp sampler2D uLand;
const ivec2 bounds=ivec2(${Ye-1},${It-1});
const vec2 corner=vec2(${Nt}.,${Ot}.);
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
`,hu=jc+`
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
    }`;function uu(i,e){let t=new Li(e.data,Ye,It,an,An);t.magFilter=t.minFilter=Dt,t.needsUpdate=!0;let n=new et;i.U.uLand={value:t},i.U.uCentre={value:n};let s=i.shader(hu,Wt+`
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
        }`),r=i.shader(hu,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),a=i.add(new Ce(S0(),s),!0,r);return a.frustumCulled=!1,a.renderOrder=-50,function(o,l,c){n.set(Math.round(Ve(o,-180,192)*Xe)/Xe,Math.round(Ve(l,-165,269)*Xe)/Xe),a.visible=l<1160||c>800}}var vn=(i=0,e=0,t=0)=>new U(i,e,t),ni=(i,e,t)=>new wn().setFromEuler(new Tn(i,e,t,"ZYX")),ur=(i,e,t,n)=>i.makeRotationFromQuaternion(n).setPosition(t.clone().sub(e.clone().applyQuaternion(n)));function lo(i,e,t,n,s){let r=t.clone().sub(e),a=s.clone().sub(n),o=a.length()/r.length(),l=new wn().setFromUnitVectors(r.normalize(),a.normalize());i.makeRotationFromQuaternion(l);let c=r.clone().applyQuaternion(l).multiplyScalar(o-1),h=i.elements;for(let u=0;u<3;u++){let d=r.getComponent(u);h[u*4]+=c.x*d,h[u*4+1]+=c.y*d,h[u*4+2]+=c.z*d}i.setPosition(n.clone().sub(e.clone().applyMatrix4(i)))}var Kc=vn(-.027,.004,.909),du=vn(-.008,.018,1.48),fu=vn(.448,.236,1.313),pu=[-1,1].map(i=>({s:i,hip:vn(.08*i-.027,.004,.909),knee:vn(.118*i,i>0?.167:-.012,.527),ankle:vn(i>0?.141:-.117,i>0?.137:-.086,i>0?.097:.096),shoulder:vn(.183*i-.011,.004,1.376),elbow:i>0?vn(.285,.036,1.106):vn(-.258,-.052,1.075),wrist:i>0?vn(.397,.182,1.29):vn(-.232,.016,.851)}));function w0(i,e,t){let n=we(.59,.329,e),s=t*n*we(.48,.39,e),r=s-n*t,a,o,l;if(i<n){let c=i/n;a=s-i*t;let h=xe(.52,1,c);o=.023*(1-xe(0,.27,c))+h*we(.122,.182,e),l=we(.197,.068,e)*(1-xe(0,.27,c))-h*we(.681,.996,e)}else{let c=(i-n)/(1-n),h=xe(.05,.926,c);a=we(r,s,h)-.074*Math.sin(c*Me)*(1+e);let u=Math.sin(Math.PI*c);o=we(we(.122,.182,e),.023,h)+Math.pow(u,1.51)*(.067+e*.284)*(.97+.384*Math.sin(Me*c)),l=we(-we(.681,.996,e),we(.197,.068,e),xe(.19,.769,c))-(.276+.34*e)*Math.sin(Math.PI*xe(0,.68,c))}return{y:a,lift:o,roll:l}}var ho=class{constructor(){this.bones=Array.from({length:14},()=>new _t),this.phase=.08,this.amount=0,this.run=0,this.step=0}pose(e,t,n,s){let{yaw:r,speed:a,position:o}=n,l=this.bones,c=xe(.03,.93,a),h=this.amount=Qt(this.amount,c,17,t),u=this.run=Qt(this.run,xe(2.2,5.51,a),13,t),d=we(1.452,3.338,u),f=a*t/d;this.phase=(this.phase+f)%1;let m=this.phase,b=Me*m,g=Math.cos(b-.176)*h,p=Math.cos(2*b)*h,x=.5*Math.sin(2.119*e)+.18*Math.sin(e*3.612),M=Ve(n.turn||0,-3.3,3.3)*h,v=n.lift||0,_=Ve((n.slope||0)*h,-.48,.57),S=-g*we(.112,.209,u),A=Math.sin(b-.13)*.045*h,C=ni(-.026*h,A,S),w=vn(.019*h-.041*Math.sin(b)*h,.013*h,.009*x);w.z-=h*we(.062,.073,u)+.018*Math.abs(_),w.z+=we(-.033,.056,u)*p+.017*u*Math.cos(2*b+1.31);let y=Kc.clone().add(w);ur(l[0],Kc,y,C);let R=-.031*h-.192*u-.276*_-.049*v,D=g*(.122+.101*u)+.026*Math.sin(.94*e)*(1-h),N=-.045*Math.sin(b+.27)*h+.042*M,V=ni(R-.012*x,N,D);ur(l[1],Kc,y,V);let B=.105*Math.sin(.731*e+.87)*Math.cos(.219*e),L=ni(-.143*h+.104*_+.019*Math.sin(1.15*e)-.027*(1-h),.34*N+.022*Math.sin(1.09*e),h*.247+B*(1-.79*h)-.063*M);ur(l[2],du,du.clone().applyMatrix4(l[1]),L);let q=Math.cos(r),z=Math.sin(r),Z=(Ue,Le)=>Ve(s(o.x+Ue*q+Le*z,o.y-Ue*z+Le*q)-o.z,-.31,.31),ee=0;for(let Ue=0;Ue<2;Ue++){let Le=pu[Ue],je=Le.s,j=(m+.5*Ue)%1;j<f&&(ee=je);let Y=w0(j,u,d),le=Le.hip.clone().applyMatrix4(l[0]),pe=Le.ankle.clone();pe.x=we(pe.x,(.099-.039*u)*je,h),pe.y=we(pe.y,Y.y,h)-v*(Ue?.039:.23);let Q=Z(pe.x,pe.y),Se=Ve((Z(pe.x,pe.y+.145)-Z(pe.x,pe.y-.092))/.237,-.66,.66);pe.z+=we(Q,Y.lift+.791*Q,h)+v*(Ue?.193:.105);let We=pe.clone().sub(le),I=We.length(),$e=Le.knee.distanceTo(Le.hip),Pe=Le.knee.distanceTo(Le.ankle);I>$e+Pe+.054&&(pe.z+=.628*(I-$e-Pe-.054),We=pe.clone().sub(le),I=We.length()),We.normalize();let Ie=vn(.128*je,1,0);Ie.addScaledVector(We,-Ie.dot(We)).normalize();let me=(I*I+$e*$e-Pe*Pe)/(2*I),ot=le.clone().addScaledVector(We,me).addScaledVector(Ie,Math.sqrt(Math.max(52e-5,$e*$e-me*me))),be=Ue*3+3;lo(l[be],Le.hip,Le.knee,le,ot),lo(l[be+1],Le.knee,Le.ankle,ot,pe);let Ge=Y.roll*h+Se*(1-.72*Math.min(1,Y.lift*4))-.37*v;ur(l[be+2],Le.ankle,pe,ni(Ge,0,-.071*je))}for(let Ue=0;Ue<2;Ue++){let Le=pu[Ue],je=Le.shoulder.clone().applyMatrix4(l[1]),j,Y;if(Ue===0){let Se=-Math.cos(b-.417)*h*(.403+u*.348);j=ni(Se-.181*u+R*.46,-.085*v-.026*h,.13*h),Y=ni(Se+.238*h+.693*u+R,.042*h,.084*h)}else{let Se=Math.cos(b-.47)*h;j=ni(.293*Se-.192*u+.03*x,.064*u,.014*h),Y=ni(.025*h+.126*Se+.104*u,.018*x,-.21*u)}let le=Le.elbow.clone().sub(Le.shoulder).applyQuaternion(j).add(je),pe=Le.wrist.clone().sub(Le.elbow).applyQuaternion(Y).add(le),Q=9+Ue*2;lo(l[Q],Le.shoulder,Le.elbow,je,le),lo(l[Q+1],Le.elbow,Le.wrist,le,pe)}let fe=fu.clone().applyMatrix4(l[12]),ze=-.413*h-.489*u+.142*g-.175*_-.15*v;ur(l[13],fu,fe,ni(ze-.013*Math.sin(1.71*e),-.011-.082*h-.026*Math.sin(2.64*e),-.11*g)),this.step=ee}};var mu=`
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
    }`,T0=[[.059,.019,.008,.066],[.176,.068,.018,.193],[.013,.044,.069,.061],[.134,.089,.059,.013],[.559,.376,.192,.025],[.026,.006,.003,.091],[.341,.124,.058,.013],[.49,.011,.003,.041],[.124,.003,.002,.031],[.813,.371,.073,.773],[.003,.336,.274,.388],[.916,.51,.144,.681],[.079,.099,.108,.63],[.021,.096,.083,.46],[.008,.016,.019,.34]].flat();function gu(i,e){let t=new ho,n=new U,s={uBones:{value:t.bones},uStride:{value:n},uDye:{value:new Float32Array(T0)}},r=i.shader(mu,Wt+`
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
        }`,s),a=i.shader(mu,"void main(){gl_FragColor=vec4(0.);}",s,{colorWrite:!1}),o=i.add(new Ce(e.keeper,r),!0,a);o.name="守潮人",o.geometry.boundingSphere.radius=1.89;function l(c,h,u,d){return o.position.copy(u.position),o.rotation.z=-u.yaw,t.pose(c,h,u,d),n.set(t.amount,t.run,Math.min(3,Math.max(-3,u.turn||0))),t.step}return{mesh:o,update:l,rig:t}}var tn=-84.64,mo=-82.45,Yc=73,Jc=2424,Zc=55,E0=270,$c=2352,Ts=6,bu=(i,e)=>i+1024+8192*e;function Qc(i,e){if(e<1e3){for(let[t,n,s,r]of ti)if((i-t)**2+(e-n)**2<s*s)return r;if(e>=244&&e<=E0&&Math.abs(i-26)<=(e>=261?5.8:2.33))return tn}else if(e>2330){if(Math.hypot(i-Yc,e-Jc)<Zc||Math.abs(i-73)<3.6&&e>=$c&&e<=2383)return mo}else if(e>2247){for(let t of[ei,qi,Xi])if(Math.hypot(i-t,e-ws(t))<(t===ei?23:13.5))return hr;if(i>=qi&&i<=Xi&&Math.abs(e-ws(i))<3.86)return hr}return tt-72}var A0=(i,e,t)=>Math.max(i.sample(e,t),Qc(e,t)),uo=class{constructor(e){this.land=e,this.cells=new Map,this.floor=(t,n)=>A0(e,t,n),this.box(-7.327,15.46,2.739,16.98,.001,5.51),this.disk(-5.96,12.41,.532,2.08),this.disk(-5.58,15.91,.533,1.26)}add(e,t){let{x:n,y:s}=e;for(let r=Math.floor((n-t-.85)/Ts);r<=Math.floor((n+t+.85)/Ts);r++)for(let a=Math.floor((s-t-.85)/Ts);a<=Math.floor((s+t+.85)/Ts);a++){let o=bu(r,a);this.cells.has(o)||this.cells.set(o,[]),this.cells.get(o).push(e)}}disk(e,t,n,s=this.floor(e,t)+2.5){this.add({x:e,y:t,r:n,z:s},n)}box(e,t,n,s,r=0,a=this.floor(e,t)+5){this.add({x:e,y:t,w:n*.5,h:s*.5,c:Math.cos(r),s:Math.sin(r),z:a},Math.hypot(n,s)*.5)}resolve(e,t,n,s,r=!1){for(let a=0;a<(r?1:3);a++){let o=this.cells.get(bu(Math.floor(e/Ts),Math.floor(t/Ts)));if(!o)break;let l=!1;for(let c of o){if(n>c.z+(r?.11:0))continue;let h=e-c.x,u=t-c.y;if(c.r){let d=h*h+u*u,f=c.r+s;if(d>=f*f)continue;if(r)return!0;if(d<1e-10)e=c.x+f;else{let m=f/Math.sqrt(d);e=c.x+h*m,t=c.y+u*m}}else{let d=c.c*h+c.s*u,f=c.c*u-c.s*h,m=c.w+s-Math.abs(d),b=c.h+s-Math.abs(f);if(m<=0||b<=0)continue;if(r)return!0;let g=m<b?m*Math.sign(d||1):b*Math.sign(f||1);e+=m<b?c.c*g:-c.s*g,t+=m<b?c.s*g:c.c*g}l=!0}if(!l)break}return r?!1:[e,t]}ray(e,t){let n=e.distanceTo(t),s=Math.ceil(n/.128);for(let r=1;r<=s;r++){let a=r/s,o=we(e.x,t.x,a),l=we(e.y,t.y,a),c=we(e.z,t.z,a);if(c<Math.max(tt,this.floor(o,l))+.23||this.resolve(o,l,c,.228,!0))return Math.max(.22,(r-1)/s*n)}return n}allowed(e,t,n){let s=this.floor(e,t);return s>=tt+.012&&Math.abs(n-s)<.331}slide(e,t,n){let{x:s,y:r}=e,a=this.floor(s,r),[o,l]=this.resolve(s+t,r+n,a+.246,.267);if(!this.allowed(o,l,a))if(this.allowed(o,r,a))l=r;else if(this.allowed(s,l,a))o=s;else return;let c=Math.hypot(o-s,l-r);if(c<1e-7)return;if(Math.abs(this.floor(o,l)-a)/c>1.45&&this.land.road(o,l)>1.24&&this.floor(o,l)>a){let[u,d]=this.land.gradient(o,l),f=u*u+d*d;if(f>1.53){let m=((o-s)*u+(l-r)*d)/f;if(m>0&&(o-=u*m,l-=d*m,!this.allowed(o,l,a)))return}}e.x=o,e.y=l}},fo=class{constructor(e){this.world=e,this.position=new U,this.velocity=new et,this.travel=0,this.warp(0)}warp(e){let{xy:t,yaw:n}=bn[e],[s,r]=t;this.position.set(s,r,this.world.floor(s,r)+.014),this.yaw=e?n:.225,this.speed=this.slope=this.turn=this.lift=0,this.air=0,this.jumping=!1,this.velocity.set(0,0)}move(e,t,n){let{x:s,y:r,fast:a}=e,o=Ve(Math.hypot(s,r)),l=o>.047,c=o*(a?5.96:2.046);e.jump&&!this.jumping&&(this.jumping=!0,this.air=5.39);let h=l?t+Math.atan2(s,r):this.yaw,u=Hi(h-this.yaw),d=this.jumping?7:13.6,f=Ve(u*d,-10.93,10.93);this.turn=Qt(this.turn,f,8.52,n),this.yaw=Hi(this.yaw+f*n);let m=this.jumping?3.5:l?11.2:17.27,g=c*(1-.38*Ve(Math.abs(u)/Math.PI))/Math.sqrt(1+.82*this.slope**2);this.velocity.x=Qt(this.velocity.x,Math.sin(h)*g,m,n),this.velocity.y=Qt(this.velocity.y,Math.cos(h)*g,m,n);let p=this.position,x=p.x,M=p.y,v=this.world.floor(x,M),_=Math.max(1,Math.ceil(n*120));if(this.velocity.lengthSq()>4e-6)for(let C=0;C<_;C++)this.world.slide(p,this.velocity.x*n/_,this.velocity.y*n/_);let S=Math.hypot(p.x-x,p.y-M),A=this.world.floor(p.x,p.y);this.travel+=S,this.slope=Qt(this.slope,S>25e-5?Ve((A-v)/S,-1,1):0,11,n),this.speed=Qt(this.speed,n>0?Math.min(6.65,S/n):0,28,n),this.jumping&&(this.air-=15.75*n,this.lift+=this.air*n+v-A,this.lift<0&&(this.lift=0,this.jumping=!1)),p.z=A+.014+this.lift}},po=class{constructor(e,t){this.camera=e,this.player=t,this.world=t.world,this.target=new U,this.eye=new U,this.focus=new U,this.warp(0)}warp(e){let t=bn[e];this.yaw=t.yaw,this.pitch=e?t.pitch:-.109,this.zoom=4.67,this.opening=e===0?0:1,this.engaged=!!e,this.arm=20,this.rise=0,this.dip=0,this.smoothZ=this.player.position.z,this.update(0,{},!0)}orbit(e,t){this.engaged=!0,this.yaw=Hi(this.yaw+e),this.pitch=Ve(this.pitch+t,-1.048,1.236)}dolly(e){this.engaged=!0,this.zoom=Ve(this.zoom*Math.exp(e),1.655,11.38)}centre(){this.engaged=!0,this.yaw=this.player.yaw,this.pitch=-.142,this.zoom=4.67}update(e,t={},n=!1){(t.x||t.y||t.jump)&&(this.engaged=!0),this.engaged&&(this.opening=Math.min(1,this.opening+e*.918));let s=this.camera,r=this.player.position,a=xe(0,1,this.opening),o=xe(2,5.7,this.player.speed),l=Ve(Math.atan(.69364/s.aspect)*360/Math.PI,35,73),c=xe(1.59,.66,s.aspect);s.fov=we(l,53.42+c*9.24+o*3.1,a),s.updateProjectionMatrix();let h=this.yaw,u=this.world.floor(r.x,r.y),d=this.world.floor(r.x+Math.sin(h)*3,r.y+Math.cos(h)*3),f=Ve((u-d-.22)/3)*xe(.39,-.08,this.pitch),m=Math.abs(d-u)<5&&u<500?Math.min(.307,f*.497):0;this.dip=n?m:Qt(this.dip,m,5.46,e);let b=this.pitch-this.dip,g=Ve(.39+o*.16,.28,.654)*this.zoom/4.67*(1-c*.82);this.smoothZ=n?r.z:Qt(this.smoothZ,r.z,16,e),this.target.set(r.x+g*Math.cos(h),r.y-g*Math.sin(h),Math.max(r.z+.951,this.smoothZ+1.566+.18*o));let p=this.zoom*(1+.112*c);this.eye.set(Math.sin(h)*Math.cos(b),Math.cos(h)*Math.cos(b),Math.sin(b)),this.eye.multiplyScalar(-p).add(this.target);let x=0;for(let A=1;A<=9;A++){let C=A/9,w=we(r.x,this.eye.x,C),y=we(r.y,this.eye.y,C),R=Math.max(this.world.floor(w,y),tt);x=Math.max(x,(R+.58-we(r.z+1.344,this.eye.z,C))/C)}x=Math.min(x,p*.79),this.rise=n?x:Math.max(x,Qt(this.rise,x,7.86,e)),this.eye.z+=this.rise;let M=.159+c*.196;a<1&&(this.eye.lerp(new U(-.171,.11,-.052),1-a),this.target.lerp(new U(-.171+12*Math.sin(.01588),.11+12*Math.cos(.01588),-.052+12*Math.tan(M)),1-a)),this.focus.copy(r),this.focus.z+=1.344;let v=this.world.ray(this.focus,this.eye);this.engaged||(v=20),this.arm=n?v:Math.min(v,Qt(this.arm,v,9.76,e));let _=this.eye.distanceTo(this.focus),S=Ve(this.arm/Math.max(1e-4,_));if(s.position.lerpVectors(this.focus,this.eye,S),s.position.z=Math.max(s.position.z,this.world.floor(s.position.x,s.position.y)+.18,tt+.28),S>=.999)s.lookAt(this.target);else{let A=this.target.sub(this.eye).normalize(),C=s.position.clone().add(A);s.lookAt(C)}}};var el={KeyM:"map",KeyP:"photo",KeyT:"light",KeyH:"hide",KeyR:"centre",KeyF:"use",Escape:"escape",Digit1:"gate",KeyV:"audio",KeyC:"run",KeyK:"help",KeyJ:"shot"},R0=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyQ","KeyE","ShiftLeft","ShiftRight","Space"]);function vu(i,e,t){let n=new Set,s=new Set,r=null,a=null,o=0,l=0,c=!1,h=!1,u=document.getElementById("touch"),d=document.getElementById("stick"),f=document.getElementById("thumb"),m=new Map,b=_=>{_==="run"&&(h=!h,document.body.classList.toggle("running",h)),t(_,h)},g=()=>{a=null,o=l=0,f&&(f.style.transform=""),d?.classList.remove("moving")};function p(){n.clear(),g(),m.clear(),s.clear(),r=null,c=!1}window.addEventListener("blur",p),document.addEventListener("visibilitychange",p),window.addEventListener("keydown",_=>{_.metaKey||_.altKey||_.ctrlKey||document.querySelector("dialog[open]")&&!["Escape","KeyM","KeyK"].includes(_.code)||_.code==="Space"&&_.target.tagName==="BUTTON"&&_.target.matches(":focus-visible")||!R0.has(_.code)&&!el[_.code]||(_.preventDefault(),!_.repeat&&(el[_.code]?b(el[_.code]):_.code==="Space"?c=!0:n.add(_.code)))}),window.addEventListener("keyup",_=>n.delete(_.code)),i.addEventListener("contextmenu",_=>_.preventDefault()),i.addEventListener("pointerdown",_=>{_.pointerType==="touch"&&document.body.classList.add("touch"),i.focus({preventScroll:!0}),i.setPointerCapture(_.pointerId),m.set(_.pointerId,[_.clientX,_.clientY]),r=_.pointerId,i.classList.add("turn")}),i.addEventListener("pointermove",_=>{let S=m.get(_.pointerId);if(!S)return;let A=_.clientX,C=_.clientY;if(m.size===2){let w=[...m.values()].find(D=>D!==S),y=Math.hypot(S[0]-w[0],S[1]-w[1]),R=Math.hypot(A-w[0],C-w[1]);y>12&&R>12&&e.dolly(Math.log(y/R))}else if(r===_.pointerId){let w=(_.pointerType==="mouse"?3.76:4.54)/Math.max(470,Math.min(innerWidth,innerHeight*1.52));e.orbit((A-S[0])*w,(S[1]-C)*w*.765)}S[0]=A,S[1]=C});function x(_){m.delete(_.pointerId),_.pointerId===r&&(r=m.keys().next().value),m.size||i.classList.remove("turn")}for(let _ of["pointerup","lostpointercapture","pointercancel"])i.addEventListener(_,x);i.addEventListener("wheel",_=>{_.preventDefault(),e.dolly(Ve(_.deltaY*.00139,-.29,.29))},{passive:!1});function M(_){if(a!==_.pointerId)return;let S=d.getBoundingClientRect(),A=S.width*.36,C=(_.clientX-S.x-S.width*.5)/A,w=(_.clientY-S.y-S.height*.5)/A,y=Math.max(1,Math.hypot(C,w));o=C/y,l=-w/y,f.style.transform="translate("+o*A+"px,"+-l*A+"px)"}if(u&&d){document.querySelector('[data-action="run"]').addEventListener("click",()=>b("run")),(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0)&&document.body.classList.add("touch"),d.addEventListener("pointerdown",_=>{_.preventDefault(),d.setPointerCapture(_.pointerId),d.classList.add("moving"),a=_.pointerId,M(_)}),d.addEventListener("pointermove",M);for(let _ of["pointerup","lostpointercapture","pointercancel"])d.addEventListener(_,S=>{a===S.pointerId&&g()});for(let _ of document.querySelectorAll("[data-hold]")){let S=_.dataset.hold;_.addEventListener("pointerdown",A=>{A.preventDefault(),_.setPointerCapture(A.pointerId),S==="jump"?c=!0:s.add(S)});for(let A of["pointerup","lostpointercapture","pointercancel"])_.addEventListener(A,()=>s.delete(S))}}function v(_){let S=(D,N)=>n.has(D)||n.has(N)?1:0,A=S("KeyD","ArrowRight")-S("KeyA","ArrowLeft")+o,C=S("KeyW","ArrowUp")-S("KeyS","ArrowDown")+l,w=S("KeyE")-S("KeyQ");w&&e.orbit(w*_*1.953,0);let y=h||n.has("ShiftLeft")||n.has("ShiftRight")||s.has("dash"),R={x:Math.abs(A)<.06?0:A,y:Math.abs(C)<.06?0:C,fast:y,jump:c};return c=!1,R}return{clear:p,poll:v,handleAction:b}}function nl(i,e){let t=St(e),n=new Float32Array(4*i);for(let s=0;s<n.length;s++)n[s]=t();return{seed:[4,n]}}var il=jc+`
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
`;function C0(i){let e=i.shader(il+`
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
        }`),t=new dt;t.setAttribute("position",new at([-.92,0,0,.92,0,0,-.685,.54,0,.685,.54,0,0,1,0],3)),t.setIndex([0,1,3,3,2,0,2,3,4]);let n=Pt(t,nl(172e3,1687)),s=i.add(new Ce(n,e),!1);return s.frustumCulled=!1,s.renderOrder=10,s}var go=il+`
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
    }`,tl=Wt+`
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
    }`;function xu(i,e,t=!1){let s={uPetal:{value:new Float32Array([.088,.121,.016,.067,.183,.022,.47,.339,.071,.044,.126,.011,.197,.311,.041,.046,.16,.017,.716,.51,.106,.918,.846,.653,.955,.558,.013,.342,.053,.651,.092,.218,.861,.943,.831,.988,.129,.006,.226,.007,.036,.172])}},r=i.shader(go,tl,s,{defines:{LUPIN:1}}),a=i.shader(go,tl,s,{defines:{IVY:1}}),o=i.shader(go,"void main(){gl_FragColor=vec4(0.);}",{},{defines:{IVY:1},colorWrite:!1}),l=[];if(t){let c=new Float32Array(e.ivy.buffer);for(let h=0;h<3;h++){let u=[],d=[];for(let b=0;b<c.length;b+=10)c[b+9]%3===h&&(u.push(c[b],c[b+1],c[b+2],c[b+5]),d.push(c[b+8],0,0,0));let f=Pt(e["vine"+h],{wall:[4,u],seed:[4,d]});f.boundingSphere=new Nn(new U(-6,15,0),11);let m=i.add(new Ce(f,a),!1,o);l.push(m)}}else{let c=i.shader(go,tl,s);for(let[h,u]of[[0,229],[4,194],[6,88],[9,73]]){let d=Pt(e["sprig"+h],nl(u,406+h)),f=i.add(new Ce(d,h<5?c:r),!1);f.frustumCulled=!1,f.renderOrder=14,l.push(f)}}return l}function P0(i){let e=i.shader(il+`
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
        }`),t=i.add(new Ce(Pt(new Lt(1,1),nl(39100,344)),e),!1);return t.frustumCulled=!1,t.renderOrder=8,t}function _u(i,e){let t=new et;i.U.uGarden={value:t};let n=C0(i),s=P0(i),r=xu(i,e);xu(i,e,!0);let a=[n,s,...r];for(let o of a)o.userData.n=o.geometry.instanceCount;return function(o,l,c=2){t.set(.58*o.x+.42*l.x,.58*o.y+.42*l.y);for(let h of a)h.visible=o.y<330,h.geometry.instanceCount=Math.floor(h.userData.n*[.31,.68,1][c])}}function yu(i,e){let t=e.data,n=new Float32Array(Ye*It);for(let a=0;a<n.length;a++)n[a]=t[4*a];function s(a,o,l,c,h=.51,u=.8){let d=Ve(Math.floor((a-l-Nt)*Xe),0,Ye-1),f=Ve(Math.ceil((a+l-Nt)*Xe),0,Ye-1),m=Ve(Math.floor((o-l-Ot)*Xe),0,It-1),b=Ve(Math.ceil((o+l-Ot)*Xe),0,It-1);for(let g=m;g<=b;g++){let p=g/Xe+Ot-o;for(let x=d;x<=f;x++){let M=x/Xe+Nt-a,v=(M*M+p*p)/(l*l);if(v>1)continue;let _=g*Ye+x,S=xe(1,.017,v);t[_*4+3]=Math.max(.16,t[_*4+3]*(1-h*S)),n[_]=Math.max(n[_],we(t[_*4],c,xe(u,u-.51,v)))}}}function r(){let a=new Uint8Array(Ye*It*2),o=new Float32Array(n.length);for(let c=Ye-1;c>=0;c--)for(let h=0;h<It;h++){let u=h*Ye+c,d=h-.394*(Ye-c),f=Math.round(d)-Math.round(d+.394),m=c===Ye-1||h===0?-1e4:o[u+1+f*Ye]-.371/Xe;o[u]=Math.max(m,n[u]),a[u*2]=255*(1-.91*xe(-.11,.47,m-t[u*4]))}for(let c=It-1;c>=0;c--)for(let h=0;h<Ye;h++){let u=c*Ye+h,d=h+.351*(It-c),f=Math.round(d)-Math.round(d-.351),m=c===It-1||h===Ye-1?-1e4:o[u+Ye+f]-.299/Xe;o[u]=Math.max(m,n[u]),a[u*2+1]=255*(1-.91*xe(-.11,.47,m-t[u*4]))}let l=new Li(a,Ye,It,nr,En);l.minFilter=l.magFilter=dn,l.needsUpdate=!0,i.U.uCover.value=l}return i.U.uCover={value:null},{stamp:s,finish:r}}var Es=(i=0,e=0,t=0)=>new U(i,e,t),Mu=Es(0,0,1),Vn=(i,e=0)=>Es(Math.cos(i),Math.sin(i),e);function I0(i){let e=St(i*74+186),t=[],n=[],s=[],r=[],a=[],o=[],l=[],c=i<2,h=c?.012:.028;function u(M,v,_,S,A){let C=v.clone().sub(M).normalize(),w=(Math.abs(C.z)>.8?Es(1,0,0):Mu.clone()).cross(C).normalize(),y=C.clone().cross(w),R=t.length/3;for(let D=0;D<A;D++){let N=Me*D/A,V=w.clone().multiplyScalar(Math.cos(N)).addScaledVector(y,Math.sin(N));t.push(...M.clone().addScaledVector(V,_).toArray(),...v.clone().addScaledVector(V,S).toArray()),n.push(.5+.5*V.z,.5+.5*V.z);let B=R+2*D,L=R+2*((D+1)%A);o.push(B,L,B+1,B+1,L,L+1)}}function d(M,v,_,S,A=1){let C=s.length/3;for(let w=0;w<4;w++){let y=w===1||w===2?1:0,R=w>1?1:0,D=M.clone().addScaledVector(v,y-.5).addScaledVector(_,R-.5);s.push(D.x,D.y,D.z),r.push((S%6+.01+.98*y)/6,(Math.floor(S/6)+.99-.98*R)/6);let N=Vn(Math.atan2(D.y,D.x),D.z-.484).normalize();a.push(A*e(.681,1.21)*(.761+.3*R),N.x,N.y)}l.push(C,C+1,C+2,C+2,C+3,C)}let f=Es(0,0,-.074),m=[f],b=e(-.12,.135),g=c?.994:.593;for(let M=0;M<7;M++){let v=(M+1)/7,_=Es((v*v*b+Math.sin(v*7)*.013)*(c?.21:1),Math.sin(v*5)*.021*(c?.41:1),v*g);u(f,_,h*(1-(v-1/7)*.864)*(M===0?1.463:1),h*(1-v*.864),M<3?10:7),m.push(_),f=_}for(let M=0;M<8;M++){let v=M*2.39;u(m[1].clone(),Vn(v,-.42).multiplyScalar(h*3.4),h*.71,h*.18,5)}if(c){let M=e(.13,.21),v=e(.189,.241),_=82;for(let S=0;S<_;S++){let A=S/_,C=M+A*(1-M),w=Math.floor(C*7),y=S*2.4+e(-.27,.28),R=m[w].clone().lerp(m[w+1],C*7-w),D=v*(.122+.921*(1-A)**.76)*e(.68,1.37)*Math.min(1,.52+A*7),N=Vn(y,e(-.51,.02)+A*.659).multiplyScalar(D),V=Vn(y+1.57).multiplyScalar(D*e(.911,1.462)),B=R.clone().add(N);S%2===0&&u(R,B,.0039,64e-5,4);let L=R.clone().lerp(B,.487),q=16+Math.floor(e(0,3));if(d(L,V,N,q,.78+A*.22),d(L,V.clone().applyAxisAngle(N.clone().normalize(),1.18),N,q,.67+A*.367),S<58){let z=N.clone().applyAxisAngle(Mu,e(-.641,.641));z.z-=D*.32,d(R.clone().lerp(B,.64),V,z,q,.79)}}for(let S=0;S<4;S++)d(m[7],Vn(S*Me/4).multiplyScalar(.097),Es(0,0,.169),16,.95)}else{let M=i===2?11:9;for(let v=0;v<M;v++){let _=v*2.399+e(-.41,.35),S=m[v===0?6:2+Math.floor(e(0,4))],A=Vn(_).multiplyScalar(v===0?.046:e(.115,.345));A.z=(v===0?.874:e(.51,.81))-S.z;let C=S.clone().addScaledVector(A,.51).addScaledVector(Vn(_),.048),w=S.clone().add(A);u(S,C,.0156,.0081,7),u(C,w,.0081,.004,6);for(let y=0;y<5;y++){let R=2.41*y+_,D=w.clone().addScaledVector(Vn(R,e(-.476,.937)),e(.035,.141));u(w,D,.0047,.001,4);let N=e(.177,.37);for(let V=0;V<3;V++){let B=R+V*1.04,L=Vn(B).multiplyScalar(N),q=Vn(B+Math.PI*.5).multiplyScalar(e(-.71,.622)*N);q.z=N*e(.681,1.22),V===1&&q.applyAxisAngle(L.clone().normalize(),1.171);let z=i===2?19:i===3||y%2?20:21;d(D,L,q,z,e(.749,1.241))}}}}let p=new dt,x=new dt;return p.setAttribute("position",new at(t,3)),p.setAttribute("tone",new at(n,1)),p.setIndex(o),x.setAttribute("position",new at(s,3)),x.setAttribute("uv",new at(r,2)),x.setAttribute("crown",new at(a,3)),x.setIndex(l),{bark:p,leaves:x}}function D0(i,e){let t=i.land,n=St(34963),s=[];function r(a,o,l,c,h=1){let u=t.sample(a,o)-.065,d=l<2,f=n(0,Me),m=h*n(.78,1.17),b=(d?.014:.032)*c*m;s.push({x:a,y:o,z:u,id:l,h:c,w:m,angle:f,tone:n(.731,1.29),tint:n(),species:Math.floor(d?n(0,8):n(8,16))}),i.disk(a,o,Math.max(.061,b),u+c*(d?.87:.5)),e.stamp(a,o,(d?.254:.563)*c*m,u+c*(d?.937:.832),.776,d?.623:.856)}for(let a=-174;a<269;a+=3.14)for(let o=-199;o<222;o+=3.14){let l=o+n(-1.32,1.32),c=a+n(-1.32,1.32),h=t.sample(l,c);if(h<tt+1.97||t.road(l,c)<2.32||Math.hypot(...t.gradient(l,c))>1.41||yt(l,c-6)<339||l>-12&&c>-14&&l<11&&c<30||yt(l+48,c+59)<269||yt(l+76,c-64)<319||yt(l-85,c-37)<196||yt(l-102,c-182)<165||yt(l-26,c-251)<263)continue;let u=xi(l*.023,c*.029)+.31*gt(.13*l,.137*c)+.64*xe(96,164,Math.abs(l))+.384*xe(59,76,c)*xe(153,113,c);if(n()>.665*xe(-.436,.811,u))continue;let d=gt(l*.043,c*.039)+n(-.38,.49)+u*.27>.176,f=Math.floor(d?n(0,2):n(2,5)),m=(d?n(6.6,18.3):n(4.5,10.5))*(.716+.428*xe(0,.827,u));c>0&&c<114&&Math.abs(l)<.67*c+5.73&&h+m>-.124*c-1.6&&(m=-.121*c-1.68-h,m<3.12)||c>0&&c<40&&Math.abs(l)<7.2+c*.346||r(l,c,f,m)}for(let a of[[8.39,-1.32,3,10.31],[9.31,-.14,2,8.35],[5.3,-4.76,3,7.63],[-9.72,6.17,2,6.8],[-12.6,13.55,0,12.82],[-12.6,17.1,3,5.51],[-16.1,18,2,7.61],[-11.9,-5.24,2,8.7],[-14,-9.76,1,13.81],[9.45,-14.24,1,12.51],[13.2,15.4,1,5.6],[18.4,15.91,2,9.6],[-20,126,4,8.43],[-17,124,0,12.29]])r(...a);return s}var bo=`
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
    }`;function Su(i,e,t){let n=D0(e,t),s=i.shader(bo,Wt+`
        varying vec3 vPos;
        void main(){
            vec3 p=vPos;
            vec3 n=faceNormal(p);
            vec3 bark=mineral(p*vec3(3.017,3.282,.476),n);
            n=relief(p,n,.018*bark.r+.011*bark.b);
            vec3 timber=mix(vec3(.029,.011,.005),vec3(.164,.093,.041),sat(bark.g+bark.r-.492))*(.351+bark.r);
            float s=shade(p,n,.354);
            gl_FragColor=paint(p,lightSurface(timber,n,p,.0,.68,s));
        }`),r=i.shader(bo,Wt+so+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vColor;
        void main(){
            vec3 green=leafSample(vUv).rgb;
            float ao=(.42+.604*vColor.z)*vColor.x;
            float sun=shade(vPos,vec3(0.,0.,1.),.215+.77*vColor.y);
            vec3 lit=skyLight(vec3(0.,0.,.71))*.918+sunshine()*(.049+.691*sun)*(.23+.78*vColor.y);
            gl_FragColor=paint(vPos,green*ao*lit);
        }`,{},{defines:{CROWN:1}}),a=i.shader(bo,`
        varying vec2 vUv;
        void main(){if(texture2D(uPlants,vUv).a<.532)discard;gl_FragColor=vec4(0.);}
        `,{},{defines:{CROWN:1},colorWrite:!1}),o=i.shader(bo,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),l=[];for(let g=0;g<5;g++){let p=I0(g),x={trunk:[4,new Float32Array(512*4)],twig:[4,new Float32Array(512*4)]},M=i.add(new Ce(Pt(p.bark,x),s),!1,o),v=i.add(new Ce(Pt(p.leaves,x),r),!1,a);v.renderOrder=7;let _=[M,v];for(let S of _)S.frustumCulled=!1;l.push({attrs:x,models:_,count:0})}let c=[],h=[];for(let g of n)c.push(g.x,g.y,g.z,g.species),h.push(g.w*g.h,g.angle,g.h,0);let u=i.shader(`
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
        }`,so+`
        varying vec3 vPos;
        varying vec2 vUv;
        varying vec3 vShade;
        void main(){
            vec3 leaf=leafSample(vUv).rgb;
            float value=sat(vShade.x+.24)*vShade.z;
            vec3 light=skyLight(vec3(.0,.0,.82))+sunshine()*vShade.y*.472;
            gl_FragColor=paint(vPos,leaf*value*light);
        }`,{uLod:{value:55}}),d=i.add(new Ce(Pt(new Lt(1,1),{origin:[4,c],growth:[4,h]}),u));d.frustumCulled=!1,d.renderOrder=4;let f=-1e4,m=-1e4,b=-1;return function(p,x=2){if(yt(f-p.x,m-p.y)<2.4&&b===x)return;b=x,f=p.x,m=p.y;let M=[28,43,57][x];u.uniforms.uLod.value=M;for(let v of l)v.count=0;for(let v of n){if(yt(v.x-p.x,v.y-p.y)>M*M)continue;let _=l[v.id];if(_.count>=512)continue;let S=_.count++*4;_.attrs.trunk[1].set([v.x,v.y,v.z,v.h],S),_.attrs.twig[1].set([v.w,v.angle,v.tone,v.tint],S)}for(let v of l)for(let _ of v.models){_.visible=v.count>0,_.geometry.instanceCount=v.count;for(let S of["trunk","twig"])_.geometry.attributes[S].needsUpdate=!0}}}var L0=(i,e)=>Math.abs(i)<10&&e>-4&&e<23,wu=(i,e)=>L0(i,e)||Math.abs(i-26)<8.6&&e>233||yt(i+76,e-64)<273?!0:ti.some(([t,n,s])=>yt(i-t,e-n)<(s+4.4)**2);function F0(i,e){let t=i.land,n=[],s=St(2871);function r(o,l,c,h,u,d=0){let f=c*s(.576,1),m=t.sample(o,l)-h*s(.076,.48);if(m+h<tt-.1||t.road(o,l)<1.76+c*1.27||wu(o,l)||i.resolve(o,l,m+h*.38,.41,!0))return;let b=s(.69,1.31),g=Math.floor(s(0,6));n.push({id:g,x:o,y:l,z:m,yaw:u,s:c,w:f,h,tone:b,slant:d}),m+h>t.sample(o,l)+.247&&i.disk(o,l,.887*Math.sqrt(c*f),m+h*.941),c>.246&&e.stamp(o,l,c*1.367,m+h,.67,.67)}function a(o,l,c,h=!1){let u=.329+.86*gt(o*.027,l*.024)+s(-.26,.26),d=s(3,8),f=s(-.187,.27);for(let m=0;m<d;m++){let b=m?c*s(.22,.91):c,g=(m%2?-1:1)*m*.651*c,p=o+Math.cos(u)*g+s(-.49,.49)*c,x=l+Math.sin(u)*g+s(-.49,.49)*c,M=b*s(.58,1.49)*(h?.821:1);r(p,x,b,M,u+s(-.31,.31),f)}}for(let o=0;o<1480;o++){let l=s(-183,197),c=s(-153,233),h=t.sample(l,c);if(h<tt-4.9||wu(l,c))continue;let u=Math.hypot(...t.gradient(l,c,1.3)),d=xe(.19,1.26,u);if(s()>.122+.589*d+.19*gt(l*.071,c*.085))continue;let f=(1+1.89*d)*s(.282,1.37);c>0&&c<114&&Math.abs(l)<.68*c+4&&h+f*1.86>-.142*c-1.6||a(l,c,f)}for(let o=0;o<2800;o++){let l=s(-128,168),c=s(174,280),h=t.sample(l,c);if(h<tt-1.54||h>tt+1.47)continue;let u=gt(l*.117,c*.132);if(u<.017)continue;let d=s(.112,.693)*(.74+u);o%5===0?a(l,c,d,!0):r(l,c,d,d*s(.46,.79),s(0,Me))}for(let[o,l,c]of[[-5.8,24.7,.76],[7.34,25,1.074],[11.3,18.42,.84],[13,233,.729],[42,244,1.276],[-7,221,1.72],[-8.23,109.8,1.8],[-32,57,1.8],[-53.8,49,1.5]])a(o,l,c);return n}function U0(i){let e=St(86137),t=new Map,n=10;function s(r,a,o,l,c,h,u){let d=i.sample(r,a);if(d<tt-.01||a>=244&&Math.abs(r-26)<3.12)return;for(let[g,p,x]of ti)if(yt(r-g,a-p)<(x+.51)**2)return;let[f,m]=i.gradient(r,a,.31),b=Math.floor(r/n)+1024*Math.floor(a/n);t.has(b)||t.set(b,[]),t.get(b).push([r,a,d-c*e(.22,.66),h,o,l,c,u,f,m,0,e()])}for(let[r,a]of Bn)for(let o=1;o<a.length;o++){let[l,c]=a[o-1],[h,u]=a[o],d=h-l,f=u-c,m=Math.hypot(d,f);if(m<.003)continue;let b=Math.atan2(f,d),g=Ve(.596+.656*gt(l*.29,c*.29),.088,1),p=Math.floor(m*7.3*g+e());for(let x=0;x<p;x++){let M=e(),v=(e()<.5?-1:1)*(e()<.23?e(0,.63):e(.56,1.18))*r,_=we(l,h,M)-v*f/m,S=we(c,u,M)+v*d/m,A=(.32+.68*xe(0,.96,Math.abs(v)/r))*e(.026,.132);for(let C=0;C<3;C++){let w=C?A*e(.146,.54):A;s(_+e(-.138,.138),S+e(-.132,.132),w,w*e(.396,1),w*e(.261,.731),e(0,Me),e(.439,1.6))}}if(!(r<1.09||gt(l*.125+61,c*.123)<.437||Math.abs(c)<19))for(let x=0;x<m;x+=e(.44,.61))for(let M=-1;M<2;M++){if(e()<.46)continue;let v=M*.57+e(-.11,.11);s(l+(x*d-v*f)/m,c+(x*f+v*d)/m,e(.182,.297),e(.191,.36),e(.047,.104),b+e(-.24,.24),e(.757,1.223))}}return{cell:n,cells:t}}var vo=`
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
    }`,Tu=Wt+`
    varying vec3 vPos,vWeather;
    void main(){
        vec3 p=vPos,n=faceNormal(p);
        vec3 crust=mineral(p*vec3(.692,.729,1.417),n);
        vec3 grit=mineral(p*vec3(3.2,3.8,4.6),n);
        vec3 schist=mix(vec3(.045,.044,.036),vec3(.326,.292,.219),sat(.628*crust.r+.891*crust.g+.64*grit.b-.584));
        float ao=.384+.48*sat(vWeather.y);
        #ifdef SHINGLE
            schist=mix(schist,vec3(.176,.112,.063),.473);
            ao+=.13;
        #else
            float patina=smoothstep(.639,.895,.71*crust.g+grit.r*.41+n.z*.21)*smoothstep(SEA+.71,SEA+2.,p.z);
            schist=mix(schist,vec3(.089,.112,.021),patina*.911);
            float vein=abs(sin((p.z+.27*p.x+.19*p.y+crust.r*.198+.039*grit.r)*7.19));
            schist+=vec3(.139,.123,.116)*(1.-smoothstep(.0,.139,vein))*smoothstep(.49,.733,crust.b);
            schist*=.61+.39*smoothstep(SEA,SEA+.48,p.z);
        #endif
        schist*=vWeather.x*max(.281,.461*crust.r+.717*grit.r+.407*grit.g+.124);
        float sun=shade(p,n,(.53+.47*n.z)*(.29+.71*hillside(p.xy)));
        n=relief(p,n,(crust.r*.047+grit.r*.008)*sat(vWeather.z*1.97));
        gl_FragColor=paint(p,lightSurface(schist,n,p,0.,ao,sun));
    }`;function Eu(i,e,t,n){let s=i.shader(vo,Tu),r=i.shader(vo,"void main(){gl_FragColor=vec4(0.);}",{},{colorWrite:!1}),{cells:a,cell:o}=U0(t.land),l=F0(t,n),c=[];for(let x=0;x<6;x++){let M=[],v=[],_=[];for(let C of l)C.id===x&&(M.push(C.x,C.y,C.z,C.yaw),v.push(C.s,C.w,C.h,C.tone),_.push(0,0,C.slant,0));let S=Pt(e["block"+x],{origin:[4,M],sizes:[4,v],bed:[4,_]}),A=i.add(new Ce(S,s),!0,r);A.frustumCulled=!1,A.name="沿岸岩层 "+x,c.push(A)}let h=i.shader(vo,Tu,{},{defines:{SHINGLE:1}}),u=i.shader(vo,"void main(){gl_FragColor=vec4(0.);}",{},{defines:{SHINGLE:1},colorWrite:!1}),d=2350,f=Pt(e.block3,{origin:[4,new Float32Array(4*d)],sizes:[4,new Float32Array(4*d)],bed:[4,new Float32Array(4*d)]}),m=i.add(new Ce(f,h),!1,u);m.name="山径碎石",m.frustumCulled=!1;let b=1e5,g=1e5,p=-1;return(x,M)=>{if(yt(x.x-b,x.y-g)<3.24&&M===p)return;b=x.x,g=x.y,p=M;for(let D of c)D.visible=x.y<1350||x.z>800;let v=[12,19,27][M],_=Math.floor(b/o),S=Math.floor(g/o),A=Math.ceil(v/o),C=0,{origin:w,sizes:y,bed:R}=f.attributes;for(let D=_-A;D<=_+A;D++)for(let N=S-A;N<=S+A;N++){let V=a.get(D+N*1024);if(V)for(let B of V)yt(b-B[0],g-B[1])>v*v||C>=d||M===0&&B[11]<.48||(w.setXYZW(C,B[0],B[1],B[2],B[3]),y.setXYZW(C,B[4],B[5],B[6],B[7]),R.setXYZW(C,B[8],B[9],B[10],B[11]),C++)}for(let D of[w,y,R])D.needsUpdate=!0;m.visible=C>0,f.instanceCount=C}}var pt=(i=0,e=0,t=0)=>new U(i,e,t),nn=pt(0,1,0),on=pt(1,0,0),ft=pt(0,0,1),Je=(i,e=1,t=0)=>pt(Math.cos(i)*e,Math.sin(i)*e,t),dr=(i=0)=>[Je(i),Je(i+Math.PI*.5)],kt=(i,e,t,n,s)=>i.clone().addScaledVector(e,t).addScaledVector(n,s),de=(i,e)=>i.clone().addScaledVector(ft,e),xn=class{constructor(e=274){this.position=[],this.index=[],this.tints=[],this.R=St(e)}vert(e,t,n,s=255){let r=this.position.length/3;return this.position.push(e.x,e.y,e.z),this.tints.push(t,Ve(Math.round(n),0,255),s,s),r}face(e,t,n=211){let s=e.map(r=>this.vert(r,t,n));for(let r=1;r<s.length-1;r++)this.index.push(s[0],s[r],s[r+1])}loft(e,t,n=!0,s=!0,r=211){let a=typeof t=="number"?()=>t:(c=>t[Math.min(t.length-1,c)]),o=null,l=-1;for(let c=1;c<e.length;c++){let h=a(c-1),u=c===1?r*.701:r;l!==h&&(o=e[c-1].map(f=>this.vert(f,h,u)));let d=e[c].map(f=>this.vert(f,h,r));for(let f=0;f<o.length-(n?0:1);f++){let m=(f+1)%o.length;this.index.push(o[f],o[m],d[m],o[f],d[m],d[f])}l=h,o=d}s&&(this.face(e[0],a(0),r*.693),this.face(e.at(-1),a(e.length-2),r))}block(e,t,n,s,r=1,a=0,o=.043){let[l,c]=dr(a),h=Math.min(t*.21,n*.21,s*.316,o),u=(d,f)=>{let m=.5*t-f,b=.5*n-f,g=Math.max(0,h-f*.73),p=de(e,d);return[[m-g,-b],[m,-b+g],[m,b-g],[m-g,b],[-m+g,b],[-m,b-g],[-m,-b+g],[-m+g,-b]].map(([x,M])=>kt(p,l,x,c,M))};this.loft(h?[u(-s*.5,h),u(-s*.5+h,0),u(s*.5-h,0),u(s*.5,h)]:[u(-s*.5,0),u(s*.5,0)],r,!0,!0,this.R(175,249))}lathe(e,t,n,s=12,r=0,a=!0){let o=t.map(([l,c])=>Array.from({length:s},(h,u)=>Je(Me*u/s+r,c,l).add(e)));this.loft(o,n,!0,a)}tube(e,t,n,s=7,r=!0){let a=[],o;for(let l=0;l<e.length;l++){let c=e[Math.min(e.length-1,l+1)].clone().sub(e[Math.max(0,l-1)]).normalize(),h=o?o.clone().addScaledVector(c,-o.dot(c)).normalize():(Math.abs(c.z)>.74?nn:on).clone().cross(c).normalize();h.lengthSq()<.001&&h.copy(ft).cross(c).normalize(),o=h;let u=c.clone().cross(h),d=typeof t=="number"?t:t[l];a.push(Array.from({length:s},(f,m)=>kt(e[l],h,d*Math.cos(m*Me/s),u,d*Math.sin(m*Me/s))))}this.loft(a,n,!0,r)}rod(e,t,n,s=6,r=7,a=n){this.tube([e,t],[n,a],s,r)}ring(e,t,n,s,r,a=6,o=36,l=6){let c=Array.from({length:o+1},(h,u)=>{let d=Me*u/o,f=t.clone().multiplyScalar(Math.cos(d)).addScaledVector(n,Math.sin(d)),m=t.clone().cross(n);return Array.from({length:l},(b,g)=>kt(e,f,s+r*Math.cos(Me*g/l),m,r*Math.sin(Me*g/l)))});this.loft(c,a,!0,!1)}orb(e,t,n=8,s=10){let r=Array.from({length:7},(a,o)=>{let l=(o/6-.5)*Math.PI*.978;return[t*Math.sin(l),t*Math.cos(l)]});this.lathe(e,r,n,s)}pier(e,t,n,s=1,r=!1){let a=s,l=t*(r?.68:1);this.lathe(e,[[-t*1.22,t*1.242],[.028*t,t*1.247],[.19*t,1.203*t],[.25*t,t*1.168],[.29*t,1.028*t],[.38*t,t*1.024],[.483*t,t*.927],[.56*t,.812*t],[.72*t,.792*t],[.814*t,t*.684],[n-1.11*t,.641*l],[n-.9*t,.71*l],[n-.84*t,.78*l],[n-.746*t,.79*l],[n-.666*t,.73*l],[n-.49*t,.747*l],[n-.28*t,.95*l],[n-.202*t,.99*l],[n-.177*t,1.148*l],[n-.051*t,1.15*l],[n,1.083*l]],[3,0,a,2,5,6,0,a,5,a,a,2,5,6,5,a,2,5,2,1],12,Math.PI/12);for(let c=0;c<8;c++){let h=c*Me/8,u=Je(h),d=kt(e,ft,t*.687,u,t*.651),f=kt(e,ft,n-.792*t,u,l*.618);if(this.rod(d,f,.103*t,c%2?a:2,7,.087*l),c%2===0){let m=kt(e,ft,t*.898,u,t*.751),b=kt(e,ft,n-.874*t,u,l*.72);this.rod(m,b,.017*t,5,5)}}for(let c of[.762*t,n-.789*t])this.ring(de(e,c),on,nn,c<t?.797*t:.791*l,.024*t,6,20,5)}arch(e,t,n,s,r,a=1,o=11){let l=e.clone().lerp(t,.5),c=e.distanceTo(t)*.5,h=t.clone().sub(e).normalize(),u=ft.clone().cross(h),d=Math.acos(.33),f=(m,b,g,p)=>{let x=Math.cos(b*d),M=Math.sin(b*d);return kt(l,h,m*((x-.33)*c/.67+x*g),ft,n*M/Math.sin(d)+M*g).addScaledVector(u,p)};for(let m of[-1,1]){for(let b=0;b<o;b++){let g=b/o+.0017,p=(b+1)/o-.0017,x=this.R(-.019,.001)*s,M=s*(b===o-1?1.27:this.R(.973,1.042)),v=-r*.5,_=r*.5,S=(A,C)=>[[x+C,v+C],[M-C,v+C],[M-C,_-C],[x+C,_-C]].map(([w,y])=>f(m,A,w,y));this.loft([S(g,s*.033),S(g+.002,0),S(p-.002,0),S(p,s*.033)],b===o-1?2:this.R()<.24?0:a,!0,!0,this.R(171,247))}for(let b of[-.5,.5])for(let[g,p,x]of[[.078,2,.099],[.203,5,.029],[.815,0,.089],[.958,2,.067]]){let M=Array.from({length:o+3},(v,_)=>f(m,_/(o+2),g*s,.93*r*b));this.tube(M,x*s,p,7)}}this.block(de(l,n+s*.393),s*.872,r*1.09,s*1.232,2,Math.atan2(h.y,h.x),.097*s);for(let m of[-1,1])this.orb(kt(l,ft,n+s*.362,u,m*r*.549),.189*s,6,9)}wheel(e,t,n,s,r=32,a=5){this.ring(e,t,n,s,.046*s,a,48,8),this.ring(e,t,n,s*.896,.018*s,6,48),this.ring(e,t,n,s*.651,.029*s,a,48,6);for(let o=0;o<r;o++){let l=Me*o/r,c=t.clone().multiplyScalar(Math.cos(l)).addScaledVector(n,Math.sin(l)),h=t.clone().multiplyScalar(-Math.sin(l)).addScaledVector(n,Math.cos(l)),u=o%4===0,d=kt(e,c,s*.868,n,0);if(this.rod(d,e.clone().addScaledVector(c,s*(u?.406:.761)),s*(u?.022:.012),6,5,s*.007),u){let f=e.clone().addScaledVector(c,s*.726),m=e.clone().addScaledVector(c,s*(o%8?.973:1.168));this.face([m,f.clone().addScaledVector(h,s*.056),f.clone().addScaledVector(h,-s*.056)],6),this.orb(f,s*.031,8,7)}}this.orb(e,s*.067,8)}mesh(e,t,n,s=!0,r=!0){let a=new dt;a.setIndex(this.index),a.setAttribute("position",new at(this.position,3)),a.setAttribute("patina",new Vs(this.tints,4)),a.computeBoundingSphere();let o=new Ce(a,t);return o.name=n,e.add(o,s,r)}};function xo(i,e,t,n=!1){let s=t>20?11:5,r=t/s,a=n?9:1;i.lathe(e,[[-6,t-.38],[-.317,t-.22],[-.232,t-.09],[-.128,t],[-.041,t]],[0,5,0,3],64),i.lathe(e,[[-.13,r],[0,r]],a,32);for(let c=1;c<s;c++){let h=c*t/s,u=(c+1)*t/s,d=c<3?24:c<6?40:64;for(let f=0;f<d;f++){let m=(f+(c%2?.5:0))*Me/d,b=Me/d,g=[Je(m+.008/h,h+.009),Je(m+.008/u,u-.009),Je(m+b-.008/u,u-.009),Je(m+b-.008/h,h+.009)],p=i.R(-.018,.001);i.loft([g.map(x=>x.clone().add(de(e,-.081))),g.map(x=>x.clone().add(de(e,p)))],i.R()<.281?n?10:2:a,!0,!0,i.R(181,242))}}let o=t>20?64:32,l=t>20?.34:.088;for(let c of[.317,.361,.712,.845,.933,.949,.995])i.ring(de(e,.001),on,nn,c*t,l*(c===.933?.6:.337),c>.94?5:6,o*2,5);for(let c=0;c<o;c++){let h=Me*c/o,u=Je(h,.919*t,.021).add(e);if(i.rod(u,Je(h,t*(c%4?.868:.726),.017).add(e),.531*l,6,6,.178*l),c%4===0){let d=t*.501,f=Je(h,d,.013).add(e);for(let m of[-1,1]){let b=Je(h+m*.09,d,.013).add(e);i.face([b,Je(h,t*.702,.013).add(e),f],5),i.face([b,Je(h,t*.374,.013).add(e),f],c%8===0?6:5)}i.orb(f,l*.69,8,7)}}}function As(i,e,t,n){i.lathe(e,[[0,t],[.068*n,t],[.154*n,.922*t],[.18*n,.905*t],[.197*n,.835*t],[.26*n,.835*t],[.346*n,.636*t],[.68*n,.521*t],[.716*n,.562*t],[.74*n,.573*t],[.781*n,.733*t],[.873*n,.736*t],[.914*n,.79*t],[.99*n,.792*t],[n,.736*t]],[0,2,6,3,5,1,2,5,6,0,11,6,5,2],16);for(let s=0;s<16;s++){let r=Me*s/16;i.rod(Je(r,.636*t,.348*n).add(e),Je(r,.554*t,.719*n).add(e),t*.018,6,5)}}function Ru(i,e,t,n,s){let r=de(n,4.59*s);As(i,n,1.39*s,1.83*s),i.lathe(de(n,1.716*s),[[0,.31*s],[.276*s,.276*s],[3.52*s,.087*s],[5.78*s,.014*s]],[6,5,6],12);let a=Je(.328);i.wheel(r,a,ft,2.69*s,32,5),i.ring(r,a,ft,2.694*s,.065*s,6,64,7),i.ring(r,on,nn,2.14*s,.074*s,5,64),i.ring(r,on,nn,2.22*s,.027*s,6,64);for(let o=0;o<4;o++){let l=.328+o*Me/4,c=Je(l,2.797*s).add(n);i.pier(c,s*.292,4.55*s,2),i.orb(de(c,4.614*s),.138*s,6),i.rod(de(c,4.6*s),Je(l,1.965*s).add(r),.069*s,5),e.disk(c.x,c.y,.331*s,c.z+4.57*s)}return i.orb(r,.47*s,8,24),i.ring(r,a,ft,.526*s,.037*s,6,33),e.disk(n.x,n.y,1.38*s,r.z+2.9*s),t.stamp(n.x,n.y,2.2*s,r.z,.56),r}function Cu(i,e,t,n){let s=new xn;s.wheel(pt(),on,ft,1.518*n,24,6),s.ring(pt(),nn,ft,1.298*n,.068*n,5,48);for(let a=0;a<6;a++)s.orb(Je(a*Me/6,n*1.299),.082*n,6,10);let r=s.mesh(i,e,"游针 · The inner orrery");return r.position.copy(t),a=>{r.rotation.set(.277+.372*Math.sin(a*.288),.497,a*.164)}}function N0(i,e,t,n){let[s,r,a,o]=ti[0],l=pt(s,r,o),c=new xn(227);xo(c,l,a);let h=Ru(c,t,n,l,1);for(let u=0;u<16;u++){if([0,2,9,12,13,14,15].includes(u))continue;let d=Me*u/16,f=Je(d,a*.916).add(l),m=c.R(1.6,4.6);c.pier(f,.485,m,1,!0),t.disk(f.x,f.y,.617,f.z+m),n.stamp(f.x,f.y,1,f.z+m),u%2===0&&c.orb(de(f,m+.238),.226,5)}return c.mesh(i,e,"风向与潮汐 · Sun court"),Cu(i,e,h,1)}function O0(i,e,t,n){let s=new xn(4208),r=pt(-76,64,-4.01),a=.371,[o,l]=dr(a),c=(h,u,d=0)=>de(kt(r,o,h,l,u),d);for(let h=0;h<6;h++){let u=(h-2.5)*5.28,d=h===4||h===2;for(let f of[-1,1]){let m=c(f*4.667,u),b=h===4&&f===1||h===2&&f===-1?s.R(2.1,3.8):7.52;if(s.pier(m,.886,b,1,b<7),t.disk(m.x,m.y,.974,m.z+b),n.stamp(m.x,m.y,1.73,m.z+b,.523),s.block(de(m,-1.23),2.02,2.02,2.49,3,a),!(b<7)){if(s.block(de(m,b-.11),2.19,2.271,.404,2,a),h%2===0){let g=de(m,b);s.lathe(g,[[0,.763],[.29,.812],[.521,.59],[1.3,.52],[1.47,.56],[1.58,.65],[1.743,.632],[3.3,.031]],[0,2,1,5,6,5,5],8,a),s.orb(de(g,3.274),.084,6)}if(h<5&&!(h===3&&f===1||h===1&&f===-1)){let g=c(f*4.667,u,7.53),p=c(f*4.667,u+5.28,7.53);s.arch(g,p,3.065,.436,1.114,1,8),s.rod(de(g,.114),de(p,.114),.072,5,8);let x=g.clone().lerp(p,.5);s.wheel(de(x,1.678),l,ft,.732,16,5),s.rod(de(x,2.38),de(x,3.1),.061,5)}}}if(!d&&(s.arch(c(-4.667,u,7.61),c(4.667,u,7.61),5.41,.671,1.58,2,13),h===0||h===5)){let f=c(0,u,11.31);s.wheel(f,o,ft,1.084,24,5),s.rod(de(f,1.12),de(f,1.88),.083,5)}}for(let h=0;h<76;h++){let u=s.R(-3.64,3.64),d=s.R(-12.2,12.2),f=c(u,d),m=t.land.sample(f.x,f.y);f.z=m-.065,s.block(f,s.R(.5,1.64),s.R(.6,1.4),.178,4,a+s.R(-.09,.09),.041)}s.mesh(i,e,"西风回廊 · Broken arches")}function ii(i,e,t=1){i.lathe(e,[[-.18,.285],[0,.285],[.076,.234],[.141,.272],[.23,.261],[.789,.209],[.816,.287],[.899,.272],[.946,.349],[1.19,.093],[1.253,.043]].map(n=>n.map(s=>s*t)),[5,6,11,6,12,6,11,6,5,6],8);for(let n=0;n<6;n++)i.rod(Je(n*Me/6,.27*t,.226*t).add(e),Je(n*Me/6,.225*t,.83*t).add(e),.023*t,5,5);i.orb(de(e,1.267*t),.076*t,6)}function Au(i,e,t,n,s=!1){let[r,a,o,l]=ti[s?2:1],c=pt(r,a,l),h=new xn(s?41:268);xo(h,c,o);let u=s?6:4,d=s?.69:Math.PI*.25,f=s?3.056:4.15,m=[],b=s?4.94:8.23;for(let S=0;S<u;S++){let A=S*Me/u+d,C=Je(A,f).add(c);h.pier(C,s?.583:.843,b,s?0:2),t.disk(C.x,C.y,s?.676:1.034,l+b),n.stamp(C.x,C.y,1.28,l+b),m.push(de(C,b));let w=Je(A,5.78).add(c);As(h,w,.46,1.321),ii(h,de(w,1.31),.83),t.disk(w.x,w.y,.45,w.z+2.71)}let g=s?1.98:3.72;for(let S=0;S<u;S++)h.arch(m[S],m[(S+1)%u],g,s?.493:.751,s?.972:1.57,2,10);let p=de(c,b+g+.24),x=s?.681:1,M=s?2:1,v=m[0].clone().sub(c);v.z=0;for(let S=0;S<u;S++){let A=m[S];h.lathe(A,[[0,.52],[g+.71,.41],[g+.85,.39],[g+2.04,.04]],[1,6,5],8)}h.lathe(p,[[-.28,4.21],[-.11,4.54],[.081,4.63],[.18,4.42],[.4,4.37],[.61,4.53],[.74,4.55],[1.316,4.13],[1.62,3.62],[1.7,3.46],[2.65,3.119],[2.84,3.32],[3.04,3.27],[3.21,3.11],[4.12,2.38],[5.801,1.51],[7.612,.751],[9.037,.19],[9.515,.037]].map(([S,A])=>[S*x,A*x]),[0,2,9,5,1,6,2,2,6,5,0,6,11,5,5,5,6,6],16,d);for(let S=0;S<16;S++){let A=S*Me/16+d;h.tube([[3.211,3.092],[4.151,2.378],[5.84,1.515],[7.64,.749],[9.12,.148]].map(([C,w])=>Je(A,w*x,C*x).add(p)),.052*x,S%2?11:6)}let _=de(p,9.512*x);if(h.orb(_,.319*x,8),h.rod(_,de(_,1.627*x),.103*x,6,7,.01),s)As(h,c,1.91,2.28),ii(h,de(c,2.221),2.654),t.disk(r,a,1.922,l+5.8),h.ring(de(c,3.551),on,nn,2.53,.129,5,48);else{let S=de(c,4.602);h.rod(de(S,4.33),p,.309,11),h.lathe(S,[[0,2.154],[.12,2.281],[.38,2.229],[.452,2.139],[.533,2.098],[.776,1.933],[2.4,1.62],[2.55,1.71],[2.669,1.61],[3.5,1.54],[3.763,1.481],[4.03,1.29],[4.37,.742],[4.49,.47]],[6,5,6,5,11,5,6,6,5,11,5,5,6],32,0,!1),h.lathe(S,[[0,2.154],[0,2.017],[.344,1.891],[2,1.61],[3.49,1.04]],[6,11,11,3],32,0,!1),h.lathe(S,[[3.41,1.109],[3.49,1.113]],11,32),h.rod(de(S,-.385),de(S,2.1),.128,11),h.orb(de(S,-.487),.373,6,14);for(let A=0;A<12;A++){let C=A*Me/12,w=Je(C,1.786,1.52).add(S),y=Je(C+Math.PI*.5),R=ft.clone().addScaledVector(Je(C),-.19).normalize();h.ring(w,y,R,.458,.046,6,24),h.orb(w,.109,8)}As(h,c,.879,.923),h.orb(de(c,1.03),.191,8),t.disk(r,a,.87,l+1.34)}h.mesh(i,e,s?"灯岬 · Beacon":"悬钟 · Belfry")}function k0(i,e,t,n){let s=new xn(874);for(let r=0;r<5;r++){let a=16.95+1.671*r,o=-1.613-r*.29,l=t.floor(-7,a);for(let c=0;c<5;c++){let h=o-.49*c;if(h<l-.92)break;s.block(pt(-7.12,a,h),2.561,1.733,.53,c%3===0?3:0,.009,.071)}}for(let[r,a,o]of[[6.92,-.13,5.737],[7.16,2.066,3.93],[7.21,4.061,2.62]]){let l=t.floor(r,a);for(let c=l-2;c<o;c+=.657)s.block(pt(r,a,c),1.987,2.061,.675,s.R()<.38?1:0,s.R(-.041,.041),.108);s.pier(pt(r-.933,a,l),.38,o-l+.511,1),t.box(r-.126,a,2.26,2.037,0,o),n.stamp(r,a,1.89,o)}s.mesh(i,e,"东岸墙 · Eastern buttress",!1)}function Pu(i,e,t,n){k0(i,e,t,n);let s=N0(i,e,t,n);O0(i,e,t,n),Au(i,e,t,n),Au(i,e,t,n,!0),z0(i,e,t,n);let r=B0(i,e,t,n);return V0(i,e,t),{rotate:a=>{s(a),r(a)}}}function z0(i,e,t,n){let s=new xn(7203),r=s.R;for(let a=0;a<65;a++){let o=244.2+a*.4,l=a>=42?11.684:4.683,c=26+r(-.024,.024);if(s.block(pt(c,o,tn-.074+r(-.014,.009)),l+r(-.046,.048),.393,.152,r()>.34?14:15,0,.017),a%2===0)for(let h of[-1,1])for(let u of[-.088,.088])s.rod(pt(c+h*l*.419,o+u,tn-.012),pt(c+h*l*.419,o+u,tn+.011),.018,5,6)}for(let a of[-1,1])for(let o=0;o<2;o++){let l=o?261.11:244,c=o?269.9:261.45,h=26+a*(o?5.493:2.1),u=o?3:6;s.block(pt(h,(l+c)*.5,tn-.34),.367,c-l+.45,.448,15);for(let d=0;d<=u;d++){let f=we(l,c,d/u),m=pt(h,f,tn);s.lathe(m,[[-6,.224],[-.29,.214],[-.241,.258],[-.093,.261],[-.042,.206],[.746,.191],[.811,.235],[.884,.235],[.899,.197],[.933,.188]],[15,11,5,11,14,15,5,6,14],10);for(let b=0;b<4;b++)s.ring(de(m,.461+b*.043),on,nn,.202,.024,4,12,5);if((d===0||d===u||d%3===0)&&ii(s,de(m,.94),.84),d){let b=(c-l)/u;s.tube(Array.from({length:11},(g,p)=>pt(h,f-b*p/10,tn+.593-.33*Math.sin(p*Math.PI/10))),.029,4,6)}t.disk(h,f,.213,tn+1.6)}o||t.box(h,(l+c)*.5,.18,c-l,0,tn+.572)}for(let a=0;a<7;a++){let o=21.687+a%3*1.162,l=262.42+Math.floor(a/3)*1.181,c=r(.69,1.22),h=r(-.12,.167),[u,d]=dr(h),f=pt(o,l,tn+c*.5);s.block(f,1.13,.961,c,14,h);for(let m of[-1,1]){for(let b of[-1,1]){let g=kt(f,u,.445*m,d,b*.383);s.block(g,.084,.227,c+.038,15,h)}for(let b of[-.4,.4])s.block(kt(f,ft,b*c,d,m*.476),1.144,.049,.091,5,h,.012);s.block(kt(f,u,.394*m,ft,c*.502),.091,1.001,.063,5,h,.01)}t.box(o,l,1.138,.979,h,tn+c)}for(let a=0;a<3;a++){let o=29.674+a%2*.885,l=262.08+.647*a,c=pt(o,l,tn);s.lathe(c,[[0,.38],[.079,.404],[.141,.406],[.241,.421],[.341,.434],[.773,.43],[.823,.429],[.927,.41],[1.09,.398],[1.148,.402],[1.156,.376]],[15,5,14,5,14,5,14,14,5,15],16),t.disk(c.x,c.y,.449,tn+1.15)}for(let a=0;a<13;a++){let o=pt(29.934,266.456,tn+a*.041);s.ring(o,on,nn,r(.425,.636),.034,4,24,6)}s.mesh(i,e,"镜湖渡口 · The pier")}function B0(i,e,t,n){let s=pt(Yc,Jc,mo),r=new xn(4274);xo(r,s,Zc,!0);let a=24,o=48;function l(h){let u=-Math.PI*.5+h*Me/a;return Je(u,o).add(s)}for(let h=1;h<a;h++){let u=l(h),d=[3,9,16,22].includes(h)?r.R(3.41,12.4):19.25;if(h===12||h===13||(r.pier(u,2.117,d,9,d<15),t.disk(u.x,u.y,2.32,u.z+d),d<15))continue;let f=de(u,d);r.lathe(f,[[0,1.491],[.749,1.348],[2.461,1.21],[3.83,.879],[4.32,.831],[4.59,1.017],[4.75,.829],[8.143,.047]],[10,9,2,5,6,5,5],12),r.orb(de(f,8.34),.23,6),[2,8,11,15,21,23].includes(h)||r.arch(f,de(l(h+1),d),6.951,1.51,2.43,9,10)}for(let h=0;h<8;h++){let u=Me*(h+.5)/8,d=Je(u,31.42).add(s);As(r,d,1.182,2.432),ii(r,de(d,2.41),1.56),t.disk(d.x,d.y,1.211,d.z+4.713)}let c=Ru(r,t,n,s,1.719);for(let h=0;h<17;h++){let u=pt(73,$c+.691+h*1.364,mo-.563);if(r.block(u,7.23,1.356,1.121,h%5===1?10:9,0,.043),h%3===0||h===16)for(let d of[-1,1]){let f=de(u,.546);f.x+=d*3.38,r.pier(f,.291,1.139,9),r.rod(de(f,-8.6),f,.546,0,10),ii(r,de(f,1.136),.912),t.disk(f.x,f.y,.301,f.z+2.6)}}return r.mesh(i,e,"白石潮坛 · Old datum"),Cu(i,e,c,1.719)}function V0(i,e,t){let n=new xn(3937);function s(r){return pt(r,ws(r),hr)}for(let r=0;r<80;r++){let a=we(qi,Xi,(r+.5)/80);if(Math.abs(a-ei)<=21||Math.min(a-qi,Xi-a)<12)continue;let o=s(a),l=Math.asin((a-73)/716),[c,h]=dr(l),u=2.61/Math.cos(l);n.block(de(o,-1.06),u,7.86,2.1,2,l,.081),n.block(de(o,-2.16),u,8.35,.61,5,l,.036);for(let d of[-1,1]){let f=kt(o,h,3.535*d,c,0);n.block(de(f,-.031),u,.669,.117,5,l);for(let m of[.31,1.023]){let b=de(f,m);n.rod(b.clone().addScaledVector(c,-u*.54),b.clone().addScaledVector(c,u*.54),.059,6,7)}if(n.lathe(f,[[0,.229],[.28,.197],[.33,.171],[.793,.129],[1.055,.199],[1.166,.216],[1.276,.116]],[5,6,11,5,5,6],8,l),r%4===0&&ii(n,de(f,1.29),.72),r%6===0){let m=de(f,-2.53);n.lathe(m,[[-11.75,.039],[-4.7,.458],[-2.71,.51],[-2.13,.77],[-.16,1.061],[0,1.072]],[6,5,6,5,1],9),n.rod(m,kt(m,h,54,ft,-37),.846,5,11,3.9)}}n.block(de(o,-.012),u,.054,.039,6,l,.002)}for(let r of[ei,qi,Xi]){let a=r===ei,o=a?23:13.5,l=s(r);xo(n,l,o),n.lathe(l,[[-31,.12],[-19.6,o*.24],[-17,o*.38],[-14,.43*o],[-13,.58*o],[-11,.65*o],[-7,.84*o],[-6,.861*o],[-5.7,.975*o],[-4.66,o],[-4.27,o*1.05],[-3.4,o*1.02],[-2.91,o],[-2.19,1.043*o],[-1.85,1.04*o],[-1.2,o]],[6,5,3,5,6,5,0,6,11,5,6,5,0,6,5],48);let c=a?36:24;for(let h=0;h<c;h++){let u=Me*h/c,d=Math.sin(u)*o;if(Math.abs(d)<5.27)continue;let f=Je(u,o-1).add(l),m=Je(u+Me/c,o-1).add(l);if(n.pier(f,.356,1.47,2),t.disk(f.x,f.y,.37,f.z+1.52),n.orb(de(f,1.598),.163,h%3===0?8:6),Math.abs(m.y-l.y)>4.47)for(let b of[.41,1.05])n.rod(de(f,b),de(m,b),.068,5);if(h%3===0){let b=de(f,-1.26),g=de(l,-28.3);n.tube([b,b.clone().lerp(g,.48).addScaledVector(Je(u),1.85),g],[.437,.649,.231],6)}}if(a){let u=[];for(let d=0;d<=6;d++){let f=.369+d*(Math.PI-.738)/6,m=Je(f,18.41).add(l);n.pier(m,1.08,11.31,9),t.disk(m.x,m.y,1.27,m.z+11.31),n.rod(de(m,5),kt(m,nn,40,ft,18),.729,5,9,1.31),u.push(de(m,11.28)),d&&n.arch(u[d-1],u[d],4.63,.98,1.842,2,9)}n.wheel(de(l,.038),on,nn,5.51,32,5)}else As(n,l,1.713,2.47),t.disk(l.x,l.y,1.77,l.z+5.9),ii(n,de(l,2.43),2.647),n.wheel(de(l,4.12),on,ft,2.87,32,5),n.rod(de(l,1.21),kt(l,nn,69,ft,-34),2,11,13,5.43)}n.mesh(i,e,"云上长廊 · The rim")}var G0=[10,22,42,58,77,97,111,131,150,170,187,203,222,236,250,265];function H0(i,e){let t=Bn[2][1],n=[];for(let s of G0){let r=!1;for(let a of[0,1,-1,2,-2]){let o=s+a,[l,c]=t[o],[h,u]=t[o+1],d=Math.atan2(u-c,h-l);for(let f of[-1,1]){let m=l-f*Math.sin(d)*2.12,b=c+f*Math.cos(d)*2.12,g=i.land.sample(m,b);if(!(i.land.road(m,b)<1.186||i.resolve(m,b,g+.23,.566,!0))){n.push(pt(m,b,g)),i.disk(m,b,.278,g+2.644),e.stamp(m,b,.714,g+1.93,.473),r=!0;break}}if(r)break}}return n}function Iu(i,e,t,n){let s=new xn(87216),r=H0(t,n),a=[],o=[],l=[];for(let u of r){s.lathe(u,[[-.55,.283],[0,.279],[.16,.306],[.227,.281],[.3,.207],[.389,.199],[.437,.211],[.484,.162],[.536,.113],[1.327,.079],[1.376,.116],[1.461,.091],[1.49,.21]],[0,2,1,6,0,6,5,11,14,5,6,5],8);for(let f=0;f<4;f++){let m=f*Math.PI*.5+.317;s.rod(Je(m,.124,.516).add(u),Je(m,.084,1.31).add(u),.014,6,5)}ii(s,de(u,1.504),.922);let d=de(u,2.973);s.rod(de(u,2.582),de(u,3.376),.039,6,7,.011),s.ring(d,on,ft,.214,.029,5,20,5),s.ring(d,nn,ft,.193,.015,6,20,5),s.orb(d,.081,8,7);for(let f=0;f<2;f++){let m=a.length/3,b=f?2.798:2.949,g=f?.886:1.393,p=f?.14:.268;for(let x=0;x<=20;x++)for(let M=0;M<=4;M++){let v=x/20,_=M/4,S=-g*v+Math.max(0,1-Math.abs(_-.5)*2)*.24*v**4;if(a.push(u.x+S,u.y+.107*f,u.z+b+(_-.5)*p-.473*v-.24*f*v),o.push(v,_),!x||!M)continue;let A=m+x*5+M;l.push(A-6,A-5,A,A-6,A,A-1)}}}s.mesh(i,e,"系红绸的路灯 · Post road",!1);let c=new dt;c.setAttribute("position",new at(a,3)),c.setAttribute("uv",new at(o,2)),c.setIndex(l);let h=i.shader(`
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
            float light=shade(vPos,n,.694);
            float border=min(min(vUv.y,1.-vUv.y),1.-vUv.x);
            vec3 tint=mix(vec3(.683,.012,.003),vec3(.971,.591,.16),1.-smoothstep(.007,.036,abs(border-.064)));
            vec3 rgb=lightSurface(tint,n,vPos,0.,.97,light)+tint*(.193+.67*light*abs(dot(n,uSun)));
            gl_FragColor=paint(vPos,rgb);
        }`);i.add(new Ce(c,h),!1)}var W0=[[26,274.3],[42,274.6],[61,285],[63,322],[31,374],[5,442],[8,548],[35,622],[73,733],[113,911],[139,1061],[177,1197],[213,1344],[203,1430],[185,1490],[154,1527],[103,1582],[73,1640],[64,1759],[26,1846],[12,1928],[18,2007],[54,2096],[82,2179],[101,2287],[106,2321],[91,2346],[73,2347.4]];function q0(){let i=new Zs(W0.map(([e,t])=>new U(e,t,tt)),!1,"centripetal");return i.arcLengthDivisions=1536,i}var X0=new U(6.177,-1.014,2.463),_o=new U,Du=new U,yo=class{constructor(e,t,n,s){this.ship=t.ship,this.actor=n,this.chase=s,this.r=e,this.curve=q0(),this.riding=!1,this.elapsed=0,this.length=51,this.port=0,this.deck=()=>this.actor.position.z-.01}nearest(){let{x:e,y:t}=this.actor.position;return Math.abs(e-26)<=7&&t>=245&&t<273?0:Math.abs(e-73)<8&&t>2349&&t<2382?1:-1}prepare(e){this.riding=!1,this.port=e>=7?1:0,this.elapsed=0}start(){let e=this.nearest();return e<0?!1:(this.port=e,this.riding=!0,this.elapsed=0,this.actor.speed=0,this.actor.velocity.set(0,0),this.actor.lift=0,this.actor.turn=0,this.chase.yaw=0,this.chase.pitch=0,this.chase.zoom=4.67,this.r.invalidate(),!0)}advance(e){return this.riding?(this.elapsed+=e,this.elapsed>=this.length):!1}pose(e){let{riding:t,actor:n,ship:s,port:r}=this,a=t?Ve(this.elapsed/this.length):0,o=.5-.5*Math.cos(Math.PI*a),l=r?1-o:o,c=this.curve.getPointAt(l),h=this.curve.getTangentAt(l),u=Math.atan2(h.y,h.x)+(r&&t?Math.PI:0),d=t?Math.sin(a*Math.PI):0;if(s.rotation.set(.017*Math.sin(e*1.228),.009*Math.sin(e*1.367+.17),u,"ZYX"),s.position.copy(c),s.position.z+=.083*Math.sin(e*1.451)+.03,this.r.U.uWake.value.set(c.x,c.y,u,d),!t)return;n.position.copy(X0).applyQuaternion(s.quaternion).add(s.position),n.yaw=Math.PI*.5-u;let f=this.chase,m=this.r.camera,b=.53*Math.sin(Me*(1.672*o-.25))+.201+.497*Math.exp(-((o-.515)**2)*51),p=(r?Math.PI:0)+f.yaw+b,x=Ve(.034+.067*Math.cos(o*Me*1.57)-f.pitch,-.125,.975),M=(39.57+Math.sin(o*Me*2.7)*5.24)*f.zoom/4.67;_o.copy(c),_o.z+=10.32+2.06*Math.sin(a*Me),Du.set(-M*Math.sin(p)*Math.cos(x),-M*Math.cos(p)*Math.cos(x),M*Math.sin(x)),m.position.copy(_o).add(Du),m.position.z=Math.max(tt+1.78,m.position.z),m.fov=50+19*xe(1.43,.694,m.aspect),m.updateProjectionMatrix(),m.lookAt(_o)}};function Lu(i,e,t){let s=[[-125,559,.41,.936],[-78,608,-1.23,.86],[-180,947,-.045,.824],[-80,1260,-.8,1.26],[442,1606,.659,.92],[191,1811,2.01,.807],[-231,2259,.477,1.023],[272,2370,2.891,1.16],[322,2358,2.559,.923],[-274,2373,.078,1.114]].map(([r,a,o,l],c)=>{let h=i.add(new Ce(e["sloop"+c%2],t));return h.name="驳船 "+(c+1),h.scale.setScalar(l),{mesh:h,x:r,y:a,yaw:o}});return r=>{for(let{mesh:a,x:o,y:l,yaw:c}of s){let h=r*.049+o*.317;a.position.set(o+4*Math.cos(h),l+5.1*Math.sin(h),tt+.037+.14*Math.sin(h*21.83)),a.rotation.set(.039*Math.sin(h*19.37),.026*Math.cos(h*22.67),c+.172*Math.sin(h),"ZYX")}}}var Mo=[209+211*3.876/12,1618-665*3.876/12,-15.51];function Fu(i){let e=St(842),t=132,n=[];for(let a=0;a<t;a++)n.push(e(-4.05,4.05),e(2.98,5.25),e(-.931,.667),e(.078,.39));let s=i.shader(`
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
        }`,{uLedge:{value:new U(...Mo)}}),r=Pt(new Lt(1,1,1,65),{spray:[4,n]});r.boundingSphere=new Nn(new U(Mo[0]-2,Mo[1]+6,-53),57),i.add(new Ce(r,s))}function Uu(i){let e=St(2889),t=[],n=[];function s(c,h,u,d,f,m,b=0){t.push(c,h,u,m),n.push(d,f,e(-100,100),b)}let[r,a]=Mo;for(let c=0;c<21;c++)s(r-3+e(-6,4),a+14+e(-4,8),tt+e(.37,9.42),e(13,42),e(8,21),e(.19,.62),1);for(let c=0;c<16;c++)s(r-1+e(-4,7),a+9+e(-3,4),tt+e(13,56),e(7,22),e(19,38),e(.13,.25),1);for(let[c,h,u,d,f,m]of[[1687,4386,624,926,301,.36],[1953,4527,941,1196,237,.37],[1463,4491,343,996,121,.419],[804,3264,165,804,181,.28],[-829,2987,171,817,126,.25],[98,1851,-18,572,98,.38],[285,1563,-43,484,66,.39],[-119,1125,-64,408,52,.37],[134,884,-62,292,37,.321],[24,1751,162,1650,331,.068],[82,2569,615,1212,179,.11],[759,2682,277,1256,286,.25],[-540,1301,161,402,84,.18],[847,903,172,522,98,.239],[370,698,83,238,79,.16],[-375,815,91,178,42,.329],[362,987,-61,369,75,.291],[11,665,-69,238,43,.36],[-40,531,-68,219,38,.246],[-153,396,-61,279,39,.33],[-131,-45,10,89,13,.19],[-104,102,-13,62,12,.208],[135,-54,23,104,15,.173],[-52,195,-77,65,11,.24],[57,2234,924,838,214,.096],[-343,2347,1021,506,75,.18],[456,2151,916,569,168,.17]])s(c,h,u,d,f,m);for(let c=0;c<23;c++){let h=Me*c/23;s(117+e(310,671)*Math.cos(h),1548+e(667,889)*Math.sin(h),tt+e(8,76),e(330,854),e(59,138),e(.12,.31))}let o=i.shader(`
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
        }`,{},{transparent:!0,depthWrite:!1,forceSinglePass:!0}),l=i.add(new Ce(Pt(new Lt(1,1),{place:[4,t],scale:[4,n]}),o));l.frustumCulled=!1,l.renderOrder=121}function Nu(i){let e=St(1034),t=[];for(let r=0;r<1340;r++)t.push(e(),e(),e(),e());let n=i.shader(`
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
        }`,{},{transparent:!0,depthWrite:!1,forceSinglePass:!0}),s=i.add(new Ce(Pt(new Lt(1,1),{seed:[4,t]}),n),!1);s.frustumCulled=!1,s.renderOrder=128}function j0(){let i=[],e=[],t=[];function n(a,o,l,c,h){return i.push(a,o,l),e.push(c,h),i.length/3-1}function s(a,o=1){let l;for(let[c,h,u,d,f]of a){let m=Array.from({length:8},(b,g)=>n(c+d*Math.cos(g*Me/8),h,u+f*Math.sin(g*Me/8),0,o));if(l)for(let b=0;b<8;b++){let g=(b+1)%8;t.push(l[b],l[g],m[g],m[g],m[b],l[b])}l=m}}s([[0,-.441,.007,.023,.024],[0,-.215,0,.076,.067],[0,0,0,.095,.089],[0,.171,.011,.078,.073],[0,.279,.043,.076,.072],[0,.33,.041,.046,.048]]),s([[0,.287,.032,.039,.037],[0,.48,.015,.001,.001]],.138);for(let a of[-1,1]){t.push(n(0,-.256,0,0,1),n(.081*a,-.183,0,0,1),n(.166*a,-.599,.054,0,.881)),t.push(n(0,-.256,0,0,1),n(0,-.382,0,0,.956),n(.166*a,-.599,.054,0,.884));let o;for(let[l,c,h,u]of[[.031,0,0,.114],[.232,.026,.015,.183],[.552,.112,0,.141],[.83,.081,-.008,.109],[1.079,-.04,-.043,.056],[1.208,-.121,-.073,.003]]){let d=l>.978?.283:1,f=[n(l*a,c-u,h-.043,1,d),n(l*a,c+.023,h+.026,1,d),n(l*a,c+u,h,1,d)];if(o)for(let m=0;m<2;m++)t.push(o[m],o[m+1],f[m+1],f[m+1],f[m],o[m]);o=f}for(let l=0;l<5;l++){let c=.709+.074*l;t.push(n(a*c,.026,0,1,1),n(a*(c+.088),.037,.018,1,.861),n(a*(c+.186),-.189,-.064,1,.561))}}let r=new dt;return r.setIndex(t),r.setAttribute("position",new at(i,3)),r.setAttribute("colour",new at(e,2)),r}function Ou(i){let e=St(92103),t=[],n=[],s=[];function r(h,u,d,f,m,b,g,p,x,M){t.push(h,u,d,p),n.push(f,m,b,g),s.push(x,e(0,Me),e(.32,.918),M)}function a(){return e()+e()+e()+e()-2}for(let h=0;h<327;h++){let u=h<227?e(412,914):h<299?e(227,538):e(127,266),d=a()*.117+(h>300?h%2?.169:-.169:.021),f=.186-.013*Math.sin(16*d)+.024*a()+1.374*d*d,m=e(18,76),b=e(19,46),g=e(-.66,.47)+(h%3===0?Math.PI:0),p=e(3.19,7.36)/m;r(d*u-m*Math.sin(g),u-b*Math.cos(g),u*f,m,b,e(1,5.8),p,e(.66,1.31),g,1)}for(let[h,u,d,f,m]of[[-25,193,2,16,.91],[13,386,-73,24,.657],[194,1250,-57,35,.793],[109,1509,-44,27,.919],[75,2217,-61,13,.86],[51,2388,-32,23,.947],[97,2251,1047,36,1.36],[-52,-23,34,11,.877],[105,56,22,10,1.07]])for(let b=0;b<f;b++){let g=e(18,79);r(h+a()*17,u+a()*16,d+e(-2.87,8.43),g,g*e(.61,1.11),e(.96,4),e(4.3,9.7)/g,e(.597,1.22)*m,e(0,Me),0)}let o=`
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
            vTone=vec2(colour.y,flight.w);
            gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,l=`
        varying vec3 vPos;
        varying vec2 vTone;
        void main(){
            vec3 n=faceNormal(vPos);
            float side=abs(dot(n,uSun));
            vec3 white=vec3(1.,.945,.851)*(skyLight(n)+sunshine()*(.19+.761*side));
            white+=vec3(1.267,1.526,1.791)*vTone.y;
            vec3 shade=mix(white,vec3(.086,.048,.057)*(.526+side),uLate*.921);
            gl_FragColor=paint(vPos,shade*mix(.17,1.,vTone.x));
        }`,c=i.add(new Ce(Pt(j0(),{home:[4,t],orbit:[4,n],flight:[4,s]}),i.shader(o,l)));c.frustumCulled=!1,c.renderOrder=8}function ku(){let i=null,e,t,n,s,r,a=!1,o=0,l=St(5415);function c(g,p,x="bandpass"){let M=i.createBufferSource(),v=i.createBiquadFilter(),_=i.createGain();return M.buffer=t,M.loop=!0,v.type=x,v.frequency.value=g,v.Q.value=p,_.gain.value=0,M.connect(v).connect(_).connect(e),M.start(0,l(0,6)),{level:_.gain,cut:v.frequency}}function h(){let g=window.AudioContext||window.webkitAudioContext;if(!g)return!1;i=new g,e=i.createGain(),e.gain.value=0,e.connect(i.destination),t=i.createBuffer(2,Math.round(11*i.sampleRate),i.sampleRate);for(let p=0;p<2;p++){let x=t.getChannelData(p);for(let M=0;M<x.length;M++)x[M]=l(-1,1)}return r=c(440,.48),n=c(190,.51,"lowpass"),s=c(1942,.91),!0}async function u(){return!i&&!h()?!1:(await i.resume(),a=!a,e.gain.setTargetAtTime(a?.523:0,i.currentTime,.082),a)}function d(g,p,x,M=0,v="lowpass"){let _=i.currentTime+M,S=i.createBufferSource(),A=i.createBiquadFilter(),C=i.createGain();S.buffer=t,S.playbackRate.value=l(.88,1.14),A.type=v,A.frequency.value=g,A.Q.value=.843,C.gain.setValueAtTime(1e-4,_),C.gain.exponentialRampToValueAtTime(p,_+.011),C.gain.exponentialRampToValueAtTime(1e-4,_+x),S.connect(A).connect(C).connect(e),S.start(_,l(0,9),x+.066)}function f(g){let p=i.createOscillator(),x=i.createGain(),M=l(1890,2900);p.frequency.setValueAtTime(M,g),p.frequency.exponentialRampToValueAtTime(M*1.41,g+.062),p.frequency.exponentialRampToValueAtTime(M*.873,g+.199),x.gain.setValueAtTime(1e-5,g),x.gain.exponentialRampToValueAtTime(.0078,g+.036),x.gain.exponentialRampToValueAtTime(1e-5,g+.204),p.connect(x).connect(e),p.start(g),p.stop(g+.219)}function m(g,p,x,M){if(!a||!i)return;let{x:v,y:_,z:S}=p.position,A=i.currentTime,C=.64+.18*Math.sin(g*.67)+.14*Math.sin(g*.319),w=1-xe(0,29,S-tt),y=xe(tt,148,S);if(n.level.setTargetAtTime(.176+.283*C+.097*y,A,.174),n.cut.setTargetAtTime(120+124*C+5.4*p.speed,A,.27),r.level.setTargetAtTime(.094*C+.027*y+.016*p.speed,A,.37),r.cut.setTargetAtTime(432+139*y+131*C,A,.25),s.level.setTargetAtTime(w*(.086+.047*Math.sin(1.69*g)+.117*Number(M)),A,.34),x&&p.speed>.49&&!p.jumping&&!M){let R=.5+.091*p.speed,D=Qc(v,_)>tt;d(l(170,327),1.62*R,.24),d(D?1041:l(1922,3177),R*(D?.139:.211),D?.137:.275,.016,"bandpass")}g>o&&(!M&&y<.85&&f(A+.084),o=g+l(7,23))}function b(g){i&&(g?i.suspend().catch(()=>{}):a&&i.resume().catch(()=>{}))}return{toggle:u,update:m,freeze:b}}var _n=1152,si=i=>558+i*1.943,ri=i=>765-i*1.943,sl=([i,e])=>e>2150?e>2330?[658,150]:[703,66]:[si(i),ri(e)],K0=["铜盘上最深的那道刻痕，曾经是镜湖的岸。沿系红绸的路灯下行，便是渡口。","日光穿过游针，指向三公里外那座悬在半空的潮仪。","断拱间仍留有悬挂浮标的小环。走到尽头，能看见对岸的雪线。","旧岸的水钟已经停摆。草甸上，晚风穿过钟腹。","冷杉间的小路通向渡口。顺着下坡的方向走，留意林间的白帆。","石灯的火留给夜航的人。往西绕过山脊，就能走到镜湖。","从木栈桥登上归帆号，穿过断渡槽，去看塔下的白石潮坛。","踏上圆坛，借潮仪登上悬塔。沿南面的栈桥走，可以乘船回到旧岸。","这里比镜湖高出一千一百二十八米。从南侧回望，来时的船已经小得看不清了。"];function Y0(i,e){let t=i.getContext("2d",{alpha:!1}),n=t.createImageData(_n,_n),s=n.data,r=St(7654),a=0;for(let o=0;o<_n;o++){let l=(765-o)/1.943;for(let c=0;c<_n;c++){let h=(c-558)/1.943,u=e.sample(h,l)-tt,d=r(-4,4)+gt(h*.12,l*.12)*3,f,m,b;if(u>=0){let g=e.sample(h+.76,l)-e.sample(h-.76,l),p=e.sample(h,l+.76)-e.sample(h,l-.76),x=Ve(.507+(g-p)*.33,.06,1),M=.14+.36*Math.hypot(g,p),v=Math.abs(u-Math.round(u/4)*4),_=Math.abs(u-Math.round(u/20)*20),S=x*59+26*Ve(u/123)+d+9*gt(.061*h,.046*l),A=(1-xe(.05,M,v))*27+(1-xe(0,.743+M,_))*19,C=S-A,w=1-xe(0,3.8,u);f=42+C*1.41+73*w,m=72+C+47*w,b=61+C*.51+22*w}else{let g=xe(-36,-.5,u),p=xe(2,89,o)*xe(2,79,_n-c)*xe(0,84,c)*xe(1,72,_n-o);f=13+g*19+d*.47,m=40+p*11+g*40+d*.67,b=48+p*11+g*35+d*.61}s[a++]=f,s[a++]=m,s[a++]=b,s[a++]=255}}t.putImageData(n,0,0),t.strokeStyle="#e3d3a73b",t.lineWidth=.8;for(let o=48;o<_n;o+=96)t.beginPath(),t.moveTo(o,0),t.lineTo(o,_n),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(_n,o),t.stroke();t.strokeStyle="#dabf7a40";for(let o=0;o<1850;o++){let l=r(-270,284),c=r(-194,386);e.sample(l,c)>tt-2||(t.beginPath(),t.moveTo(si(l),ri(c)),t.lineTo(si(l)+r(1,12),ri(c)),t.stroke())}t.lineJoin="round",t.lineCap="round";for(let[o,l]of Bn)t.beginPath(),l.forEach(([c,h],u)=>u?t.lineTo(si(c),ri(h)):t.moveTo(si(c),ri(h))),t.strokeStyle="#142f31b9",t.lineWidth=6.24*o,t.stroke(),t.strokeStyle="#ead295ee",t.lineWidth=2.95*o,t.stroke();t.beginPath(),[bn[0].xy,...Bn[1][1].filter(([,o])=>o>12&&o<20),...Bn[2][1]].forEach(([o,l],c)=>{c?t.lineTo(si(o),ri(l)):t.moveTo(si(o),ri(l))}),t.strokeStyle="#e7b27c",t.lineWidth=7.1,t.stroke(),t.strokeStyle="#ba4b30",t.lineWidth=3.8,t.stroke(),t.beginPath(),t.moveTo(si(26),ri(259)),t.bezierCurveTo(608,226,682,220,658,150),t.quadraticCurveTo(644,84,703,66),t.strokeStyle="#FAE3AE",t.lineWidth=2.86,t.setLineDash([6,10]),t.stroke(),t.setLineDash([]);for(let o=0;o<2;o++){t.strokeStyle="#eeca848a",t.lineWidth=o===0?1.2:.67;let l=o?18:14;t.strokeRect(l,l,_n-2*l,_n-2*l)}t.strokeStyle="#eed395bf",t.save(),t.translate(143,155);for(let o of[45,54,76])t.beginPath(),t.arc(0,0,o,0,Me),t.stroke();for(let o=0;o<32;o++){t.rotate(Me/32);let l=o%8?o%4?56:81:98;t.lineWidth=o%4?1.17:2.6,t.beginPath(),t.moveTo(0,17),t.lineTo(0,l),t.stroke(),o%4||(t.fillStyle=o%8?"#d8dfc89f":"#e6c891",t.beginPath(),t.moveTo(-8,23),t.lineTo(0,l),t.lineTo(0,23),t.fill())}t.restore(),t.font="27px Georgia, serif",t.textAlign="center",t.fillStyle="#ffe2a2",t.fillText("N",143,51),t.font='36px "Songti SC",serif',t.fillStyle="#f6d69ebf",t.fillText("镜　湖",415,214),t.font="20px Georgia,serif",t.fillStyle="#fff4c9a1",t.fillText("M I R R O R    L A K E",415,253),t.fillStyle="#ffebb9",t.fillText("100 m",971,1068),t.fillRect(874,1084,194,2);for(let o of[874,923,971,1019,1068])t.fillRect(o,1077,2,14);t.strokeStyle="#eccb8e9e",t.lineWidth=2,t.beginPath(),t.moveTo(557,184),t.lineTo(601,184),t.lineTo(594,195),t.lineTo(567,195),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(581,184),t.lineTo(581,141),t.lineTo(551,177),t.lineTo(581,177),t.lineTo(603,177),t.lineTo(586,150),t.stroke()}var zu=(i,e,t)=>{i.style.left=100*e/_n+"%",i.style.top=100*t/_n+"%"};function Bu(i,e){let t=document.getElementById("parchment"),n=document.getElementById("position"),s=document.getElementById("caption"),r=!1,a=bn.map((l,c)=>{let h=document.createElement("button"),u=document.createElement("button");h.type=u.type="button",u.className="pin"+([1,2,4].includes(c)?" reverse":""),zu(u,...sl(l.xy)),u.innerHTML="<span>"+l.name+"</span>",u.setAttribute("aria-label","前往"+l.name),h.innerHTML="<b>0"+(c+1)+"</b>"+l.name+"<span></span>";for(let d of[h,u])d.addEventListener("mouseenter",()=>o(c)),d.addEventListener("focus",()=>o(c)),d.addEventListener("click",()=>e(c));return document.getElementById("pins").append(u),document.getElementById("catalog").append(h),[h,u]});function o(l){s.textContent=K0[l],a.forEach(([c,h],u)=>{c.classList.toggle("chosen",l===u),h.classList.toggle("chosen",l===u)})}return function(c,h,u){r||(Y0(t,i),r=!0);let{x:d,y:f,z:m}=c,b=f>2320?sl(bn[7].xy):m>800?sl(bn[8].xy):f>275?[638,196]:[si(d),ri(f)];zu(n,...b),n.style.transform="translate(-50%,-50%) rotate("+h+"rad)",a.forEach(([g],p)=>{let[x,M]=bn[p].xy,v=Math.hypot(d-x,f-M);g.lastElementChild.textContent=u===p&&v<21?"当前":p===8&&m<800?"浮塔":p===7&&f<2320?"湖心":v>999?(v/1e3).toFixed(1)+" km":Math.round(v)+" m"}),o(u)}}var bt=i=>document.getElementById(i),Rs=document.body,So=i=>document.querySelector('[data-action="'+i+'"]'),rl;function Cs(i,e){bt("amount").style.width=8+92*i+"%",e&&(bt("progress").textContent=e)}function al(){clearTimeout(rl),bt("retry").hidden=!0,Cs(1,"风从湖上来"),bt("loading").classList.add("done"),rl=setTimeout(()=>bt("loading").hidden=!0,760),bt("canvas").focus({preventScroll:!0})}function ol(i){clearTimeout(rl),bt("loading").classList.remove("done"),bt("loading").hidden=!1,bt("progress").textContent=i.message||"山谷载入中断，请刷新页面。",bt("retry").hidden=!1,bt("retry").onclick=()=>location.reload()}function Vu(i,e,t){let n=bt("atlas"),s=bt("settings"),r=Bu(i,y=>{x(),t(y)}),a=bt("position"),o=bt("ticks"),l=bt("landmark"),c=bt("interact"),h,u="",d="",f="",m=0,b="";function g(y,R=1810){clearTimeout(h),bt("notify").textContent=y,bt("notify").classList.add("show"),h=setTimeout(()=>bt("notify").classList.remove("show"),R)}function p(y,R){So(y).querySelector("use").setAttribute("href","#i-"+R)}function x(){n.open&&n.close(),s.open&&s.close(),bt("canvas").focus({preventScroll:!0})}function M(y,R,D,N){let V=y==="map"?n:s,B=V.open;if(x(),!B)if(Rs.classList.remove("quiet"),V.showModal(),V.scrollTop=0,V===n)r(R,D,v(R));else for(let L of s.querySelectorAll("[data-level]"))L.setAttribute("aria-pressed",String(N===L.dataset.level))}function v(y){if(y.z>800)return 8;if(y.y>2180)return 7;let R=0,D=1/0;for(let N=0;N<7;N++){let[V,B]=bn[N].xy,L=(y.x-V)**2+(y.y-B)**2;L<D&&(D=L,R=N)}return R}for(let y of[n,s])y.addEventListener("cancel",R=>{R.preventDefault(),e("close")}),y.addEventListener("click",R=>{if(R.target!==y)return;let D=y.getBoundingClientRect();(R.clientX<D.left||R.clientX>D.right||R.clientY<D.top||R.clientY>D.bottom)&&e("close")});for(let y of document.querySelectorAll("[data-action]"))y.dataset.action!=="run"&&y.addEventListener("click",()=>{y.blur(),e(y.dataset.action)});for(let y of s.querySelectorAll("[data-level]"))y.addEventListener("click",()=>{for(let R of s.querySelectorAll("[data-level]"))R.setAttribute("aria-pressed",String(R===y));e("quality",y.dataset.level)});document.fullscreenEnabled||(So("full").hidden=!0);let _=[];for(let y=0;y<72;y++){let R=y%18===0,D=document.createElement(R?"strong":y%3===0?"b":"span");R&&(D.textContent=["N","E","S","W"][y/18]),o.append(D),_.push(D)}let S=document.createElement("span");S.className="goal",o.append(S);function A(y,R){for(let V=0;V<_.length;V++){let B=_[V],L=Hi(Me*V/72-y)*123;B.hidden=Math.abs(L)>178,B.hidden||(B.style.left=L.toFixed(2)+"px")}let D=R.y>2100?bn[0].xy:[73,3e3],N=Math.atan2(D[0]-R.x,D[1]-R.y);S.style.left=(Hi(N-y)*123).toFixed(2)+"px"}function C(y,R,D,N){if((D.engaged||N.riding)&&Rs.classList.remove("intro"),y<m&&y>m-.2)return;m=y+.087;let V=v(R),B=N.riding?"归帆号":bn[V].name;B!==u&&(l.textContent=B,u=B);let L=N.riding?"镜 湖  ·  航 行 中":"湖面以上 "+Math.max(0,Math.round(R.z-tt)).toLocaleString("zh-CN")+" 米";L!==f&&(bt("height").textContent=L,f=L);let q=N.riding?"直接靠岸":N.nearest()===0?"登船去白石潮坛":N.nearest()===1?"乘船返回旧岸":V===8?"返回白石潮坛":V===7&&R.y>2382?"登上悬潮仪":V===1&&Math.hypot(R.x+48,R.y+59)<7.3?"拨动日晷":"";if(q!==d&&(d=q,c.hidden=!q,c.querySelector("span").textContent=q),N.riding){bt("distance").style.width=100*N.elapsed/N.length+"%";let Z=N.port?"镜湖渡口":"白石潮坛";b!==Z&&(bt("crossing").textContent="归帆号　·　驶向"+Z),b=Z}let z=!!N.riding;bt("journey").hidden===z&&(bt("journey").hidden=!z,Rs.classList.toggle("sailing",z)),z||A(D.yaw,R)}function w(y){m=0,Rs.classList.toggle("intro",!y)}return{tick:C,restore:w,notify:g,panel:M,dismiss:x,icon:p,button:So,isOpen:()=>n.open||s.open,action:()=>d,photo:y=>Rs.classList.toggle("photo",y),quiet:()=>Rs.classList.toggle("quiet"),brighten:y=>p("light",y?"dusk":"sun"),audio:y=>{p("audio",y?"audio":"mute"),So("audio").setAttribute("aria-pressed",String(y))}}}var wo=()=>new Promise(i=>requestAnimationFrame(i)),pr=i=>document.getElementById(i),fr=pr("canvas");async function J0(){Cs(.064,"展开行旅图"),await wo();let i=eu(fr),e=await tu((Q,Se)=>Cs(Q,Se||"绘制山脊"));i.resources(e),nu(i),iu(i),au(i,e);let t=cu(i,e);Cs(.61,"铺设旧岸山径"),await wo();let n=lu(),s=yu(i,n),r=uu(i,n),a=new uo(n),o=new fo(a),l=o.position,c=gu(i,e),h=new po(i.camera,o),u=_u(i,e),d=Su(i,a,s),f=Pu(i,t.gate,a,s);Iu(i,t.gate,a,s);let m=Eu(i,e,a,s),b=new yo(i,t,o,h),g=Lu(i,e,t.vessel);s.finish(),Ou(i),Fu(i),Uu(i),Nu(i);let p=ku(),x=0,M=0,v=!1,_=!1,S=!1,A=!0,C=!1,w=!1,y=matchMedia("(pointer:coarse)").matches,R=y?1:2,D="auto",N=0,V=0,B=!0,L=Vu(n,ze,Q=>ee(Q)),q=vu(fr,h,ze);function z(Q){o.warp(Q),h.warp(Q),b.prepare(Q),_=!1,i.invalidate(),L.restore(Q)}function Z(Q){w||(w=!0,q.clear(),pr("fade").classList.add("on"),setTimeout(()=>{Q(),q.clear(),pr("fade").classList.remove("on"),w=!1},364))}function ee(Q){L.dismiss(),S&&ze("photo"),Z(()=>z(Q))}function fe(){S||w||(b.riding?ee(b.port?6:7):l.z>800?ee(7):l.y>2382?ee(8):b.nearest()>=0?Z(()=>b.start()):L.action()==="拨动日晷"&&ze("light"))}async function ze(Q,Se){switch(Q==="escape"&&(L.isOpen()?Q="close":document.body.classList.contains("quiet")?Q="hide":S?Q="photo":Q="help"),Q){case"close":q.clear(),L.dismiss();break;case"map":case"help":q.clear(),L.panel(Q,l,h.yaw,D);break;case"centre":L.dismiss(),b.riding?(h.yaw=0,h.pitch=0,h.zoom=4.67):h.centre();break;case"light":v=!v,L.brighten(v);break;case"gate":ee(0);break;case"use":fe();break;case"run":pr("dash").setAttribute("aria-pressed",String(Se)),L.notify(Se?"奔跑":"漫步",960);break;case"audio":try{let We=await p.toggle();L.audio(We),L.notify(We?"环境声已开启":"已静音")}catch{L.notify("浏览器暂未允许播放声音")}break;case"photo":S=!S,A=!0,document.body.classList.remove("quiet"),L.photo(S),L.button("figure").setAttribute("aria-pressed","true");break;case"figure":A=!A,L.button("figure").setAttribute("aria-pressed",String(A));break;case"shot":C=!0;break;case"hide":L.quiet();break;case"full":try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{L.notify("此浏览器未允许全屏")}L.dismiss();break;case"quality":D=Se,R=D==="auto"?y?1:2:Number(D),B=!0;break}}function Ue(){let Q=Math.max(2,innerWidth),Se=Math.max(2,innerHeight),We=[85e4,159e4,D==="auto"?285e4:486e4][R],I=Math.min(devicePixelRatio,R===0?.85:R===1?1.26:2.05,Math.sqrt(We/(Q*Se)));document.body.classList.toggle("landscape",Q>Se),i.size(Q,Se,I,R),N=V=0,B=!1}function Le(Q){D!=="auto"||x<1.6||S||w||Q>.35||(N+=Q,V++,N>=2.65&&(R>0&&V/N<(R===2?38:26)&&(R--,B=!0),N=V=0))}function je(){let Q=pr("landmark").textContent;fr.toBlob(Se=>{if(!Se){L.notify("未能保存画面");return}let We=document.createElement("a");We.download="潮痕之上 · "+Q+" "+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png";let I=URL.createObjectURL(Se);We.href=I,document.body.append(We),We.click(),We.remove(),setTimeout(()=>URL.revokeObjectURL(I),2e4),L.notify("已生成 PNG 画面")},"image/png")}addEventListener("resize",()=>{B=!0}),document.addEventListener("visibilitychange",()=>{p.freeze(document.hidden),Y=performance.now(),N=V=0});let j=!1;fr.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),j=!0,ol(Error("图形设备暂时中断，正在等待浏览器恢复。"))}),fr.addEventListener("webglcontextrestored",()=>{i.invalidate(),B=!0,j=!1,al()});let Y=performance.now(),le=0;function pe(Q){requestAnimationFrame(pe);let Se=Math.max(0,(Q-Y)/1e3);if(Y=Q,document.hidden||j)return;let We=L.isOpen();if(We&&!B&&!C)return;B&&Ue();let I=We?0:Math.min(.098,Se);x+=I;let $e=q.poll(I);if(b.advance(I)&&!w&&ee(b.port?6:7),!_&&!b.riding&&!We&&(o.move(w?{x:0,y:0}:$e,h.yaw,I),h.update(I,$e)),M=Qt(M,Number(v),2.59,I),b.pose(x),g(x),c.mesh.visible=A,i.U.uAbsent.value=A?0:1,!o.pause){let Pe=c.update(x,I,o,b.riding?b.deck:a.floor);p.update(x,o,Pe,b.riding)}if(u(l,i.camera.position,R),d(l,R),m(l,R),f.rotate(x),r(l.x,l.y,l.z),L.tick(x,l,h,b),C){let Pe=y?1920:3200;i.size(innerWidth,innerHeight,Pe/Math.max(innerWidth,innerHeight),2)}i.draw(l,x,M),C&&(je(),C=!1,B=!0),le++,Le(Se)}Cs(.86,"点亮悬潮仪"),await wo(),Y=performance.now(),pe(Y),await wo(),al()}J0().catch(i=>{console.error(i),ol(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
