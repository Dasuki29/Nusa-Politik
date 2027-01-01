(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Ul=1,vh=2;var yr=1,Mh=2,Ds=3,Bi=0,At=1,Kt=2,Ki=0,Ns=1,Ji=2,Bl=3,Ol=4,bh=5;var ji=100,Sh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Fh=210,Uh=211,Bh=212,Oh=213,kh=214,ma=0,ga=1,_a=2,ys=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,ai=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,vi=301,Oi=302,vr=303,Mr=304,ba=1e3,ei=1001,Sa=1002,sn=1003,Qa=1004;var Jl=1005;var wn=1006,Vh=1007;var $i=1008;var Rn=1009,jl=1010,$l=1011,Fs=1012,eo=1013,Zn=1014,gn=1015,Kn=1016,to=1017,no=1018,Qi=1020,Ql=35902,ec=35899,tc=1021,nc=1022,Bn=1023,ii=1026,oi=1027,Jt=1028,io=1029,ki=1030,so=1031;var ro=1033,br=33776,Sr=33777,Tr=33778,wr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Er=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,bo=37813,So=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Fo=36284,Ar=36285,Uo=36286;var Js=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Bo=0,Wh=1,Mi="",Dt="srgb",js="srgb-linear",$s="linear",Vt="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,jh=35044;var ac="300 es",kn=2e3,vs=2001;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gf.Float16Array=Float16Array);function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=Qs("canvas");return i.style.display="block",i}var Lc={},Ms=null;function oc(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Qh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=Qh(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Qh(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ti(...i){let e=i.join(" ");e in Lc||(Lc[e]=!0,gt(...i))}function eu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tu={[ma]:ma,[_a]:va,[xa]:xa,[ys]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:ys},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,_s=Math.PI/180,bs=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function lc(i,e){return(i%e+e)%e}function xf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yf(i,e,t){return i!==e?(t-i)/(e-i):0}function Ys(i,e,t){return(1-t)*i+t*e}function vf(i,e,t,n){return Ys(i,e,1-Math.exp(-t*n))}function Mf(i,e=1){return e-Math.abs(lc(i,e*2)-e)}function bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wf(i,e){return i+Math.random()*(e-i)}function Ef(i){return i*(.5-Math.random())}function Af(i){i!==void 0&&(Dc=i);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cf(i){return i*_s}function Rf(i){return i*bs}function Pf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function If(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),d=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Oo={DEG2RAD:_s,RAD2DEG:bs,generateUUID:es,clamp:St,euclideanModulo:lc,mapLinear:xf,inverseLerp:yf,lerp:Ys,damp:vf,pingpong:Mf,smoothstep:bf,smootherstep:Sf,randInt:Tf,randFloat:wf,randFloatSpread:Ef,seededRandom:Af,degToRad:Cf,radToDeg:Rf,isPowerOfTwo:Pf,ceilPowerOfTwo:If,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:Lf,normalize:iu,denormalize:nu},Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],U=r[a+3];if(p!==U||l!==d||c!==m||h!==_){let x=l*d+c*m+h*_+p*U;x<0&&(d=-d,m=-m,_=-_,U=-U,x=-x);let v=1-o;if(x<.9995){let D=Math.acos(x),W=Math.sin(D);v=Math.sin(v*D)/W,o=Math.sin(o*D)/W,l=l*v+d*o,c=c*v+m*o,h=h*v+_*o,p=p*v+U*o}else{l=l*v+d*o,c=c*v+m*o,h=h*v+_*o,p=p*v+U*o;let D=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=D,c*=D,h*=D,p*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*m-c*d,e[t+1]=l*_+h*d+c*p-o*m,e[t+2]=c*_+h*m+o*d-l*p,e[t+3]=h*_-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p-d*m*_;break;case"YXZ":this._x=d*h*p+c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p+d*m*_;break;case"ZXY":this._x=d*h*p-c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p-d*m*_;break;case"ZYX":this._x=d*h*p-c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p+d*m*_;break;case"YZX":this._x=d*h*p+c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p-d*m*_;break;case"XZY":this._x=d*h*p-c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p+d*m*_;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new le,Nc=new Nt,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],m=n[5],_=n[8],U=s[0],x=s[3],v=s[6],D=s[1],W=s[4],B=s[7],te=s[2],q=s[5],w=s[8];return r[0]=a*U+o*D+l*te,r[3]=a*x+o*W+l*q,r[6]=a*v+o*B+l*w,r[1]=c*U+h*D+p*te,r[4]=c*x+h*W+p*q,r[7]=c*v+h*B+p*w,r[2]=d*U+m*D+_*te,r[5]=d*x+m*W+_*q,r[8]=d*v+m*B+_*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,m=c*r-a*l,_=t*p+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let U=1/_;return e[0]=p*U,e[1]=(s*c-h*n)*U,e[2]=(o*n-s*a)*U,e[3]=d*U,e[4]=(h*t-s*l)*U,e[5]=(s*r-o*t)*U,e[6]=m*U,e[7]=(n*l-c*t)*U,e[8]=(a*t-n*r)*U,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new Mt,Fc=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Vt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:Fc,fromXYZ:Uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Fc,fromXYZ:Uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var Rt=Df();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=Qs("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nf=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Ff=0,el=new le,En=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=wn,a=$i,o=Bn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=es(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Kl;En.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],_=l[9],U=l[2],x=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-U)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+U)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let W=(c+1)/2,B=(m+1)/2,te=(v+1)/2,q=(h+d)/4,w=(p+U)/4,H=(_+x)/4;return W>B&&W>te?W<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(W),s=q/n,r=w/n):B>te?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=q/s,r=H/s):te<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(te),n=w/r,s=H/r),this.set(n,s,r,t),this}let D=Math.sqrt((x-_)*(x-_)+(p-U)*(p-U)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(x-_)/D,this.y=(p-U)/D,this.z=(d-h)/D,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,p,d,m,_,U,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,d,m,_,U,x)}set(e,t,n,s,r,a,o,l,c,h,p,d,m,_,U,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=p,v[14]=d,v[3]=m,v[7]=_,v[11]=U,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*p,_=o*h,U=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+_*c,t[5]=d-U*c,t[9]=-o*l,t[2]=U-d*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*p,_=c*h,U=c*p;t[0]=d+U*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=U+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*p,_=c*h,U=c*p;t[0]=d-U*o,t[4]=-a*p,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=U-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*p,_=o*h,U=o*p;t[0]=l*h,t[4]=_*c-m,t[8]=d*c+U,t[1]=l*p,t[5]=U*c+d,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,_=o*l,U=o*c;t[0]=l*h,t[4]=U-d*p,t[8]=_*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+_,t[10]=d-U*p}else if(e.order==="XZY"){let d=a*l,m=a*c,_=o*l,U=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+U,t[5]=a*h,t[9]=m*p-_,t[2]=_*p-m,t[6]=o*h,t[10]=U*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Bf)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Si.crossVectors(n,In),Si.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Si.crossVectors(n,In)),Si.normalize(),Nr.crossVectors(In,Si),s[0]=Si.x,s[4]=Nr.x,s[8]=In.x,s[1]=Si.y,s[5]=Nr.y,s[9]=In.y,s[2]=Si.z,s[6]=Nr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],m=n[13],_=n[2],U=n[6],x=n[10],v=n[14],D=n[3],W=n[7],B=n[11],te=n[15],q=s[0],w=s[4],H=s[8],ae=s[12],O=s[1],I=s[5],j=s[9],se=s[13],ue=s[2],N=s[6],oe=s[10],$=s[14],_e=s[3],de=s[7],ye=s[11],ke=s[15];return r[0]=a*q+o*O+l*ue+c*_e,r[4]=a*w+o*I+l*N+c*de,r[8]=a*H+o*j+l*oe+c*ye,r[12]=a*ae+o*se+l*$+c*ke,r[1]=h*q+p*O+d*ue+m*_e,r[5]=h*w+p*I+d*N+m*de,r[9]=h*H+p*j+d*oe+m*ye,r[13]=h*ae+p*se+d*$+m*ke,r[2]=_*q+U*O+x*ue+v*_e,r[6]=_*w+U*I+x*N+v*de,r[10]=_*H+U*j+x*oe+v*ye,r[14]=_*ae+U*se+x*$+v*ke,r[3]=D*q+W*O+B*ue+te*_e,r[7]=D*w+W*I+B*N+te*de,r[11]=D*H+W*j+B*oe+te*ye,r[15]=D*ae+W*se+B*$+te*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],m=e[14],_=e[3],U=e[7],x=e[11],v=e[15],D=l*m-c*d,W=o*m-c*p,B=o*d-l*p,te=a*m-c*h,q=a*d-l*h,w=a*p-o*h;return t*(U*D-x*W+v*B)-n*(_*D-x*te+v*q)+s*(_*W-U*te+v*w)-r*(_*B-U*q+x*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],m=e[11],_=e[12],U=e[13],x=e[14],v=e[15],D=t*o-n*a,W=t*l-s*a,B=t*c-r*a,te=n*l-s*o,q=n*c-r*o,w=s*c-r*l,H=h*U-p*_,ae=h*x-d*_,O=h*v-m*_,I=p*x-d*U,j=p*v-m*U,se=d*v-m*x,ue=D*se-W*j+B*I+te*O-q*ae+w*H;if(ue===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/ue;return e[0]=(o*se-l*j+c*I)*N,e[1]=(s*j-n*se-r*I)*N,e[2]=(U*w-x*q+v*te)*N,e[3]=(d*q-p*w-m*te)*N,e[4]=(l*O-a*se-c*ae)*N,e[5]=(t*se-s*O+r*ae)*N,e[6]=(x*B-_*w-v*W)*N,e[7]=(h*w-d*B+m*W)*N,e[8]=(a*j-o*O+c*H)*N,e[9]=(n*O-t*j-r*H)*N,e[10]=(_*q-U*B+v*D)*N,e[11]=(p*B-h*q-m*D)*N,e[12]=(o*ae-a*I-l*H)*N,e[13]=(t*I-n*ae+s*H)*N,e[14]=(U*W-_*te-x*D)*N,e[15]=(h*te-p*W+d*D)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,m=r*h,_=r*p,U=a*h,x=a*p,v=o*p,D=l*c,W=l*h,B=l*p,te=n.x,q=n.y,w=n.z;return s[0]=(1-(U+v))*te,s[1]=(m+B)*te,s[2]=(_-W)*te,s[3]=0,s[4]=(m-B)*q,s[5]=(1-(d+v))*q,s[6]=(x+D)*q,s[7]=0,s[8]=(_+W)*w,s[9]=(x-D)*w,s[10]=(1-(d+U))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,p=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=p,Vn.elements[9]*=p,Vn.elements[10]*=p,t.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),_,U;if(l)_=r/(a-r),U=a*r/(a-r);else if(o===kn)_=-(a+r)/(a-r),U=-2*a*r/(a-r);else if(o===vs)_=-a/(a-r),U=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=U,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),_,U;if(l)_=1/(a-r),U=a/(a-r);else if(o===kn)_=-2/(a-r),U=-(a+r)/(a-r);else if(o===vs)_=-1/(a-r),U=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=U,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new le,Vn=new xt,Uf=new le(0,0,0),Bf=new le(1,1,1),Si=new le,Nr=new le,In=new le,Bc=new xt,Oc=new Nt,Zt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,kc=new le,rs=new Nt,hi=new xt,Fr=new le,ks=new le,kf=new le,zf=new Nt,zc=new le(1,0,0),Gc=new le(0,1,0),Vc=new le(0,0,1),Hc={type:"added"},Gf={type:"removed"},as={type:"childadded",child:null},tl={type:"childremoved",child:null},nl=!0,il=!0,An=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new Zt,n=new Nt,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Mt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ks,Fr,this.up):hi.lookAt(Fr,ks,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(hi),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),as.child=e,this.dispatchEvent(as),as.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=e}};An.DEFAULT_UP=new le(0,1,0);var bt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let U of e.hand.values()){let x=t.getJointPose(U,n),v=this._getHandJoint(c,U);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=lc(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Rt.workingToColorSpace(vn.copy(this),e),Math.round(St(vn.r*255,0,255))*65536+Math.round(St(vn.g*255,0,255))*256+Math.round(St(vn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Dt){Rt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Vi),Hn.s===0&&(Hn.h=Vi.h),Vi.s===0&&(Vi.h=Hn.h);let n=Ys(Hn.h,Vi.h,t),s=Ys(Hn.s,Vi.s,t),r=Ys(Hn.l,Vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new je;je.NAMES=su;var tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qt=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new le,ui=new le,rl=new le,fi=new le,os=new le,ls=new le,Wc=new le,al=new le,ol=new le,ll=new le,cl=new Xt,hl=new Xt,ul=new Xt,Es=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),ui.subVectors(n,t),rl.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(ui),l=Wn.dot(rl),c=ui.dot(ui),h=ui.dot(rl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),ui.subVectors(e,t),Wn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Wn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),al.subVectors(e,n);let l=os.dot(al),c=ls.dot(al);if(l<=0&&c<=0)return t.copy(n);ol.subVectors(e,s);let h=os.dot(ol),p=ls.dot(ol);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(os,a);ll.subVectors(e,r);let m=os.dot(ll),_=ls.dot(ll);if(_>=0&&m<=_)return t.copy(r);let U=m*c-l*_;if(U<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(ls,o);let x=h*_-m*p;if(x<=0&&p-h>=0&&m-_>=0)return Wc.subVectors(r,s),o=(p-h)/(p-h+(m-_)),t.copy(s).addScaledVector(Wc,o);let v=1/(x+U+d);return a=U*v,o=d*v,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),Br.subVectors(this.max,zs),cs.subVectors(e.a,zs),hs.subVectors(e.b,zs),us.subVectors(e.c,zs),!fl(Hf,cs,hs,us,Br)))return!1;Ti.subVectors(hs,cs),wi.subVectors(us,hs),Hi.subVectors(cs,us);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return fl(t,cs,hs,us,Br)?(Or.crossVectors(Ti,wi),t=[Or.x,Or.y,Or.z],fl(t,cs,hs,us,Br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new le,new le,new le,new le,new le,new le,new le,new le],Xn=new le,Ur=new zn,cs=new le,hs=new le,us=new le,Ti=new le,wi=new le,Hi=new le,zs=new le,Br=new le,Or=new le,Wi=new le,Hf=[1,0,0,0,1,0,0,0,1];function fl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new le,kr=new Xe,Wf=0,Ot=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.array)}};var As=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xf=new zn,Gs=new le,dl=new le,gi=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(dl)),this.expandByPoint(Gs.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qf=0,On=new xt,pl=new An,fs=new le,Ln=new zn,Vs=new zn,$n=new le,zr=new le,Gr=new le,ln=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Cs:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Ln.min),Gr.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(Ln.min,Vs.min),Gr.addVectors(Ln.max,Vs.max),Ln.expandByPoint(zr),Ln.expandByPoint(Gr)):(Ln.expandByPoint(Vs.min),Ln.expandByPoint(Vs.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$n.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),$n.add(fs)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let ae=0;ae<n.count;ae++)o[ae]=new le,l[ae]=new le;let h=new le,p=new le,d=new le,m=new Xe,_=new Xe,U=new Xe,x=new le,v=new le;function D(ae,O,I){c[ae]=c[O]=c[I]=1,h.fromBufferAttribute(n,ae),p.fromBufferAttribute(n,O),d.fromBufferAttribute(n,I),m.fromBufferAttribute(r,ae),_.fromBufferAttribute(r,O),U.fromBufferAttribute(r,I),p.sub(h),d.sub(h),_.sub(m),U.sub(m);let j=1/(_.x*U.y-U.x*_.y);isFinite(j)&&(x.copy(p).multiplyScalar(U.y).addScaledVector(d,-_.y).multiplyScalar(j),v.copy(d).multiplyScalar(_.x).addScaledVector(p,-U.x).multiplyScalar(j),o[ae].add(x),o[O].add(x),o[I].add(x),l[ae].add(v),l[O].add(v),l[I].add(v))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let ae=0,O=W.length;ae<O;++ae){let I=W[ae],j=I.start,se=I.count;for(let ue=j,N=Math.min(e.count,j+se);ue<N;ue+=3)D(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}let B=new le,te=new le,q=new le,w=new le;function H(ae){q.fromBufferAttribute(s,ae),w.copy(q);let O=o[ae];B.copy(O),B.sub(q.multiplyScalar(q.dot(O))).normalize(),B.lengthSq()===0&&(Math.abs(w.x)<.9?B.set(1,0,0):B.set(0,1,0),B.crossVectors(w,B).normalize()),te.crossVectors(w,O);let j=te.dot(l[ae])<0?-1:1;a.setXYZW(ae,B.x,B.y,B.z,j)}for(let ae=0,O=n.count;ae<O;++ae)c[ae]&&H(ae);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new le,r=new le,a=new le,o=new le,l=new le,c=new le,h=new le,p=new le;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),U=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,U),a.fromBufferAttribute(t,x),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,U),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(U,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let U=0,x=l.length;U<x;U++){o.isInterleavedBufferAttribute?m=l[U]*o.data.stride+o.offset:m=l[U]*h;for(let v=0;v<h;v++)d[_++]=c[m++]}return new Ot(d,h,p)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new le,Yf=new le,Zf=new Mt,Tn=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(Yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zf.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kf=0,_i=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Ns,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new le,gl=new le,Vr=new le,Hr=new le,Ai=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),p,d,m,_;if(h>0)if(p=a*l-o,d=a*o-l,_=r*h,p>=0)if(d>=-_)if(d<=_){let U=1/h;p*=U,d*=U,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=_?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gl).addScaledVector(Vr,d),m}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,m=e.z-a.z,_=t.x-a.x,U=t.y-a.y,x=t.z-a.z,v=n.x-a.x,D=n.y-a.y,W=n.z-a.z,B=Math.abs(l),te=Math.abs(c),q=Math.abs(h),w,H,ae,O,I,j,se,ue,N,oe,$,_e;if(B>=te&&B>=q?(ae=l,j=p,N=_,_e=v,l>=0?(w=c,H=h,O=d,I=m,se=U,ue=x,oe=D,$=W):(w=h,H=c,O=m,I=d,se=x,ue=U,oe=W,$=D)):te>=q?(ae=c,j=d,N=U,_e=D,c>=0?(w=h,H=l,O=m,I=p,se=x,ue=_,oe=W,$=v):(w=l,H=h,O=p,I=m,se=_,ue=x,oe=v,$=W)):(ae=h,j=m,N=x,_e=W,h>=0?(w=l,H=c,O=p,I=d,se=_,ue=U,oe=v,$=D):(w=c,H=l,O=d,I=p,se=U,ue=_,oe=D,$=v)),ae===0)return null;let de=w/ae,ye=H/ae,ke=1/ae,Pe=O-de*j,ze=I-ye*j,xe=se-de*N,fe=ue-ye*N,Oe=oe-de*_e,Ve=$-ye*_e,De=Oe*fe-Ve*xe,Be=Pe*Ve-ze*Oe,Ye=xe*ze-fe*Pe;if(s){if(De<0||Be<0||Ye<0)return null}else if((De<0||Be<0||Ye<0)&&(De>0||Be>0||Ye>0))return null;let Se=De+Be+Ye;if(Se===0)return null;let Ne=ke*(De*j+Be*N+Ye*_e);return(Se>0?Ne<0:Ne>0)?null:this.at(Ne/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xc=new xt,Xi=new Ai,Wr=new gi,qc=new le,Xr=new le,qr=new le,Yr=new le,Yc=new le,Zc=new le,Kc=new le,Zr=new Xe,Kr=new Xe,Jr=new Xe,_l=new Xt,jr=new Xt,Jc=new le,$r=new le,lt=class extends An{constructor(e=new ln,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(_l.fromBufferAttribute(a[c],t),o?jr.addScaledVector(_l,p):jr.addScaledVector(_l.sub(n),p))}n.add(jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Wr,qc)===null||Xi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,U=d.length;_<U;_++){let x=d[_],v=a[x.materialIndex],D=Math.max(x.start,m.start),W=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let B=D,te=W;B<te;B+=3){let q=o.getX(B),w=o.getX(B+1),H=o.getX(B+2);s=Qr(this,v,e,n,c,h,p,q,w,H),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),U=Math.min(o.count,m.start+m.count);for(let x=_,v=U;x<v;x+=3){let D=o.getX(x),W=o.getX(x+1),B=o.getX(x+2);s=Qr(this,a,e,n,c,h,p,D,W,B),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,U=d.length;_<U;_++){let x=d[_],v=a[x.materialIndex],D=Math.max(x.start,m.start),W=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let B=D,te=W;B<te;B+=3){let q=B,w=B+1,H=B+2;s=Qr(this,v,e,n,c,h,p,q,w,H),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),U=Math.min(l.count,m.start+m.count);for(let x=_,v=U;x<v;x+=3){let D=x,W=x+1,B=x+2;s=Qr(this,a,e,n,c,h,p,D,W,B),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Jf(i,e,t,n,s,r,a,o){let l;if(e.side===At?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($r);return c<t.near||c>t.far?null:{distance:c,point:$r.clone(),object:i}}function Qr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Jf(i,e,t,n,Xr,qr,Yr,Jc);if(h){let p=new le;Es.getBarycoord(Jc,Xr,qr,Yr,p),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Xe().addScaledVector(Zr,p.x).addScaledVector(Kr,p.y).addScaledVector(Jr,p.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Xe().addScaledVector(Zr,p.x).addScaledVector(Kr,p.y).addScaledVector(Jr,p.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new le().addScaledVector(Yc,p.x).addScaledVector(Zc,p.y).addScaledVector(Kc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new le,materialIndex:0};Es.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=p}return h}var Ht=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new xt,jc=new xt,ea=[],$c=new zn,jf=new xt,Hs=new lt,Ws=new gi,mn=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),$c.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union($c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Ws.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),jc.multiplyMatrices(n,ds),Hs.matrixWorld=jc,Hs.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ht(new Float32Array(s*this.count),s,this.count,Jt,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new gi,$f=new Xe(.5,.5),ta=new le,Ci=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],m=r[7],_=r[8],U=r[9],x=r[10],v=r[11],D=r[12],W=r[13],B=r[14],te=r[15];if(s[0].setComponents(c-a,m-h,v-_,te-D).normalize(),s[1].setComponents(c+a,m+h,v+_,te+D).normalize(),s[2].setComponents(c+o,m+p,v+U,te+W).normalize(),s[3].setComponents(c-o,m-p,v-U,te-W).normalize(),n)s[4].setComponents(l,d,x,B).normalize(),s[5].setComponents(c-l,m-d,v-x,te-B).normalize();else if(s[4].setComponents(c-l,m-d,v-x,te-B).normalize(),t===kn)s[5].setComponents(c+l,m+d,v+x,te+B).normalize();else if(t===vs)s[5].setComponents(l,d,x,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=$f.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new xt,Ca=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ri=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ra=new le,Pa=new le,eh=new xt,Xs=new Ai,na=new gi,xl=new le,th=new le,Ia=class extends An{constructor(e=new ln,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ra.fromBufferAttribute(t,s-1),Pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);e.setAttribute("lineDistance",new Ft(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;eh.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let U=m,x=_-1;U<x;U+=c){let v=h.getX(U),D=h.getX(U+1),W=ia(this,e,Xs,l,v,D,U);W&&t.push(W)}if(this.isLineLoop){let U=h.getX(_-1),x=h.getX(m),v=ia(this,e,Xs,l,U,x,_-1);v&&t.push(v)}}else{let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let U=m,x=_-1;U<x;U+=c){let v=ia(this,e,Xs,l,U,U+1,U);v&&t.push(v)}if(this.isLineLoop){let U=ia(this,e,Xs,l,_-1,m,_-1);U&&t.push(U)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ra,Pa,xl,th)>n)return;xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);if(!(c<e.near||c>e.far))return{distance:c,point:th.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new le,ih=new le,Yi=class extends Ia{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nh.fromBufferAttribute(t,s),ih.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);e.setAttribute("lineDistance",new Ft(n,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nr=class extends En{constructor(e=[],t=vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends En{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends En{constructor(e,t,n=Zn,s,r,a,o=sn,l=sn,c,h=ii,p=1){if(h!==ii&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends yi{constructor(e,t=Zn,n=vi,s,r,a=sn,o=sn,l,c=ii){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sr=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},at=class i extends ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(p,2));function _(U,x,v,D,W,B,te,q,w,H,ae){let O=B/w,I=te/H,j=B/2,se=te/2,ue=q/2,N=w+1,oe=H+1,$=0,_e=0,de=new le;for(let ye=0;ye<oe;ye++){let ke=ye*I-se;for(let Pe=0;Pe<N;Pe++){let ze=Pe*O-j;de[U]=ze*D,de[x]=ke*W,de[v]=ue,c.push(de.x,de.y,de.z),de[U]=0,de[x]=0,de[v]=q>0?1:-1,h.push(de.x,de.y,de.z),p.push(Pe/w),p.push(1-ye/H),$+=1}}for(let ye=0;ye<H;ye++)for(let ke=0;ke<w;ke++){let Pe=d+ke+N*ye,ze=d+ke+N*(ye+1),xe=d+(ke+1)+N*(ye+1),fe=d+(ke+1)+N*ye;l.push(Pe,ze,fe),l.push(ze,xe,fe),_e+=6}o.addGroup(m,_e,ae),m+=_e,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Nn=class i extends ln{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,m=2*p+d,_=n*2+r,U=s+1,x=new le,v=new le;for(let D=0;D<=_;D++){let W=0,B=0,te=0,q=0;if(D<=n){let ae=D/n,O=ae*Math.PI/2;B=-h-e*Math.cos(O),te=e*Math.sin(O),q=-e*Math.cos(O),W=ae*p}else if(D<=n+r){let ae=(D-n)/r;B=-h+ae*t,te=e,q=0,W=p+ae*d}else{let ae=(D-n-r)/n,O=ae*Math.PI/2;B=h+e*Math.sin(O),te=e*Math.cos(O),q=e*Math.sin(O),W=p+d+ae*p}let w=Math.max(0,Math.min(1,W/m)),H=0;D===0?H=-.5/s:D===_&&(H=.5/s);for(let ae=0;ae<=s;ae++){let O=ae/s,I=O*Math.PI*2,j=Math.sin(I),se=Math.cos(I);v.x=-te*se,v.y=B,v.z=te*j,o.push(v.x,v.y,v.z),x.set(-te*se,q,te*j),x.normalize(),l.push(x.x,x.y,x.z),c.push(O+H,w)}if(D>0){let ae=(D-1)*U;for(let O=0;O<s;O++){let I=ae+O,j=ae+O+1,se=D*U+O,ue=D*U+O+1;a.push(I,j,se),a.push(j,ue,se)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Tt=class i extends ln{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],m=[],_=0,U=[],x=n/2,v=0;D(),a===!1&&(e>0&&W(!0),t>0&&W(!1)),this.setIndex(h),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(m,2));function D(){let B=new le,te=new le,q=0,w=(t-e)/n;for(let H=0;H<=r;H++){let ae=[],O=H/r,I=O*(t-e)+e;for(let j=0;j<=s;j++){let se=j/s,ue=se*l+o,N=Math.sin(ue),oe=Math.cos(ue);te.x=I*N,te.y=-O*n+x,te.z=I*oe,p.push(te.x,te.y,te.z),B.set(N,w,oe).normalize(),d.push(B.x,B.y,B.z),m.push(se,1-O),ae.push(_++)}U.push(ae)}for(let H=0;H<s;H++)for(let ae=0;ae<r;ae++){let O=U[ae][H],I=U[ae+1][H],j=U[ae+1][H+1],se=U[ae][H+1];(e>0||ae!==0)&&(h.push(O,I,se),q+=3),(t>0||ae!==r-1)&&(h.push(I,j,se),q+=3)}c.addGroup(v,q,0),v+=q}function W(B){let te=_,q=new Xe,w=new le,H=0,ae=B===!0?e:t,O=B===!0?1:-1;for(let j=1;j<=s;j++)p.push(0,x*O,0),d.push(0,O,0),m.push(.5,.5),_++;let I=_;for(let j=0;j<=s;j++){let ue=j/s*l+o,N=Math.cos(ue),oe=Math.sin(ue);w.x=ae*oe,w.y=x*O,w.z=ae*N,p.push(w.x,w.y,w.z),d.push(0,O,0),q.x=N*.5+.5,q.y=oe*.5*O+.5,m.push(q.x,q.y),_++}for(let j=0;j<s;j++){let se=te+j,ue=I+j;B===!0?h.push(ue,ue+1,se):h.push(ue+1,ue,se),H+=3}c.addGroup(v,H,B===!0?1:2),v+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},si=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=new le,ra=new le,yl=new le,aa=new Es,rr=class extends ln{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(_s*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:U,b:x,c:v}=aa;if(U.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),aa.getNormal(yl),p[0]=`${Math.round(U.x*s)},${Math.round(U.y*s)},${Math.round(U.z*s)}`,p[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let D=0;D<3;D++){let W=(D+1)%3,B=p[D],te=p[W],q=aa[h[D]],w=aa[h[W]],H=`${B}_${te}`,ae=`${te}_${B}`,O=d.get(ae);O?(yl.dot(O.normal)<=r&&(m.push(q.x,q.y,q.z),m.push(w.x,w.y,w.z)),d.set(ae,null)):d.has(H)||d.set(H,{index0:c[D],index1:c[W],normal:yl.clone()})}}for(let _ of d.values())if(_){let{index0:U,index1:x}=_;sa.fromBufferAttribute(o,U),ra.fromBufferAttribute(o,x),m.push(sa.x,sa.y,sa.z),m.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Ft(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Xe:new le);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new le,s=[],r=[],a=[],o=new le,l=new xt;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new le)}r[0]=new le,a[0]=new le;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(St(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(St(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*p+this.aX,c=d*p+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},La=class extends Rs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sh=new le,rh=new le,vl=new hc,Ml=new hc,bl=new hc,Da=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new le){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),m),U=Math.pow(p.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(h),m);U<1e-4&&(U=1),_<1e-4&&(_=U),x<1e-4&&(x=U),vl.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,_,U,x),Ml.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,_,U,x),bl.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,_,U,x)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),bl.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ah(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Qf(i,e){let t=1-i;return t*t*e}function ed(i,e){return 2*(1-i)*i*e}function td(i,e){return i*i*e}function Zs(i,e,t,n){return Qf(i,e)+ed(i,t)+td(i,n)}function nd(i,e){let t=1-i;return t*t*t*e}function id(i,e){let t=1-i;return 3*t*t*i*e}function sd(i,e){return 3*(1-i)*i*i*e}function rd(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return nd(i,e)+id(i,t)+sd(i,n)+rd(i,s)}var ar=class extends Fn{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Fn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},or=class extends Fn{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Fn{constructor(e=new le,t=new le){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends Fn{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Fn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y),Zs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,p.x),ah(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:ar,CubicBezierCurve3:Na,EllipseCurve:Rs,LineCurve:or,LineCurve3:Fa,QuadraticBezierCurve:lr,QuadraticBezierCurve3:Ua,SplineCurve:cr}),Ba=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hr=class extends Ba{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new or(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new lr(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ar(this.currentPoint.clone(),new Xe(e,t),new Xe(n,s),new Xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Rs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends hr{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}};function ad(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ru(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ud(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,p=l;for(let d=t;d<s;d+=t){let m=i[d],_=i[d+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>p&&(p=_)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return ur(r,a,t,o,l,c,0),a}function ru(i,e,t,n,s){let r;if(s===bd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(dr(r),r=r.next),r}function Zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||nn(t.prev,t,t.next)===0)){if(dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&gd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ld(i,n,s,r):od(i)){e.push(l.i,i.i,c.i),dr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cd(Zi(i),e),ur(i,e,t,n,s,r,2)):a===2&&hd(i,e,t,n,s,r):ur(Zi(i),e,t,n,s,r,1);break}}}function od(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=p&&_.y<=m&&qs(s,o,r,l,a,c,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ld(i,e,t,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,d=a.y,m=Math.min(o,l,c),_=Math.min(h,p,d),U=Math.max(o,l,c),x=Math.max(h,p,d),v=Rl(m,_,e,t,n),D=Rl(U,x,e,t,n),W=i.prevZ,B=i.nextZ;for(;W&&W.z>=v&&B&&B.z<=D;){if(W.x>=m&&W.x<=U&&W.y>=_&&W.y<=x&&W!==s&&W!==a&&qs(o,h,l,p,c,d,W.x,W.y)&&nn(W.prev,W,W.next)>=0||(W=W.prevZ,B.x>=m&&B.x<=U&&B.y>=_&&B.y<=x&&B!==s&&B!==a&&qs(o,h,l,p,c,d,B.x,B.y)&&nn(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;W&&W.z>=v;){if(W.x>=m&&W.x<=U&&W.y>=_&&W.y<=x&&W!==s&&W!==a&&qs(o,h,l,p,c,d,W.x,W.y)&&nn(W.prev,W,W.next)>=0)return!1;W=W.prevZ}for(;B&&B.z<=D;){if(B.x>=m&&B.x<=U&&B.y>=_&&B.y<=x&&B!==s&&B!==a&&qs(o,h,l,p,c,d,B.x,B.y)&&nn(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function cd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ps(n,s)&&ou(n,t,t.next,s)&&fr(n,s)&&fr(s,n)&&(e.push(n.i,t.i,s.i),dr(t),dr(t.next),t=i=s),t=t.next}while(t!==i);return Zi(t)}function hd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yd(a,o)){let l=lu(a,o);a=Zi(a,a.next),l=Zi(l,l.next),ur(a,e,t,n,s,r,0),ur(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ud(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xd(c))}s.sort(fd);for(let r=0;r<s.length;r++)t=dd(s[r],t);return t}function fd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dd(i,e){let t=pd(i,e);if(!t)return e;let n=lu(t,i);return Zi(n,n.next),Zi(t,t.next)}function pd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);fr(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&md(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function md(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function gd(i,e,t,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_d(s)}function _d(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function au(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&au(i,e,t,n,s,r,a,o)}function yd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vd(i,e)&&(fr(i,e)&&fr(e,i)&&Md(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||Ps(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function ou(i,e,t,n){let s=la(nn(i,e,t)),r=la(nn(i,e,n)),a=la(nn(t,n,i)),o=la(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||a===0&&oa(t,i,n)||o===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function vd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ou(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fr(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function Md(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lu(i,e){let t=Pl(i.i,i.x,i.y),n=Pl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function oh(i,e,t,n){let s=Pl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(e,t,n=2){return ad(e,t,n)}},ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lh(e),ch(n,e);let a=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ch(n,t[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ii=class i extends ln{constructor(e=new Pi([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,U=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:Sd,W,B=!1,te,q,w,H;if(v){W=v.getSpacedPoints(h),B=!0,d=!1;let ge=v.isCatmullRomCurve3?v.closed:!1;te=v.computeFrenetFrames(h,ge),q=new le,w=new le,H=new le}d||(x=0,m=0,_=0,U=0);let ae=o.extractPoints(c),O=ae.shape,I=ae.holes;!ni.isClockWise(O)&&(O=O.reverse());for(let ge=0,ve=I.length;ge<ve;ge++){let Ie=I[ge];ni.isClockWise(Ie)&&(I[ge]=Ie.reverse())}function se(ge){let Ie=10000000000000001e-36,Le=ge[0];for(let we=1;we<=ge.length;we++){let Ge=we%ge.length,Re=ge[Ge],Je=Re.x-Le.x,$e=Re.y-Le.y,Ze=Je*Je+$e*$e,ie=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(Le.x),Math.abs(Le.y)),dt=Ie*ie*ie;if(Ze<=dt){ge.splice(Ge,1),we--;continue}Le=Re}}se(O),I.forEach(se);let ue=I.length,N=O;for(let ge=0;ge<ue;ge++){let ve=I[ge];O=O.concat(ve)}function oe(ge,ve,Ie){return ve||_t("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(ve,Ie)}let $=O.length;function _e(ge,ve,Ie){let Le,we,Ge,Re=ge.x-ve.x,Je=ge.y-ve.y,$e=Ie.x-ge.x,Ze=Ie.y-ge.y,ie=Re*Re+Je*Je,dt=Re*Ze-Je*$e;if(Math.abs(dt)>Number.EPSILON){let We=Math.sqrt(ie),Qe=Math.sqrt($e*$e+Ze*Ze),Fe=ve.x-Je/We,st=ve.y+Re/We,qe=Ie.x-Ze/Qe,Ke=Ie.y+$e/Qe,Z=((qe-Fe)*Ze-(Ke-st)*$e)/(Re*Ze-Je*$e);Le=Fe+Re*Z-ge.x,we=st+Je*Z-ge.y;let E=Le*Le+we*we;if(E<=2)return new Xe(Le,we);Ge=Math.sqrt(E/2)}else{let We=!1;Re>Number.EPSILON?$e>Number.EPSILON&&(We=!0):Re<-Number.EPSILON?$e<-Number.EPSILON&&(We=!0):Math.sign(Je)===Math.sign(Ze)&&(We=!0),We?(Le=-Je,we=Re,Ge=Math.sqrt(ie)):(Le=Re,we=Je,Ge=Math.sqrt(ie/2))}return new Xe(Le/Ge,we/Ge)}let de=[];for(let ge=0,ve=N.length,Ie=ve-1,Le=ge+1;ge<ve;ge++,Ie++,Le++)Ie===ve&&(Ie=0),Le===ve&&(Le=0),de[ge]=_e(N[ge],N[Ie],N[Le]);let ye=[],ke,Pe=de.concat();for(let ge=0,ve=ue;ge<ve;ge++){let Ie=I[ge];ke=[];for(let Le=0,we=Ie.length,Ge=we-1,Re=Le+1;Le<we;Le++,Ge++,Re++)Ge===we&&(Ge=0),Re===we&&(Re=0),ke[Le]=_e(Ie[Le],Ie[Ge],Ie[Re]);ye.push(ke),Pe=Pe.concat(ke)}let ze;if(x===0)ze=ni.triangulateShape(N,I);else{let ge=[],ve=[];for(let Ie=0;Ie<x;Ie++){let Le=Ie/x,we=m*Math.cos(Le*Math.PI/2),Ge=_*Math.sin(Le*Math.PI/2)+U;for(let Re=0,Je=N.length;Re<Je;Re++){let $e=oe(N[Re],de[Re],Ge);Be($e.x,$e.y,-we),Le===0&&ge.push($e)}for(let Re=0,Je=ue;Re<Je;Re++){let $e=I[Re];ke=ye[Re];let Ze=[];for(let ie=0,dt=$e.length;ie<dt;ie++){let We=oe($e[ie],ke[ie],Ge);Be(We.x,We.y,-we),Le===0&&Ze.push(We)}Le===0&&ve.push(Ze)}}ze=ni.triangulateShape(ge,ve)}let xe=ze.length,fe=_+U;for(let ge=0;ge<$;ge++){let ve=d?oe(O[ge],Pe[ge],fe):O[ge];B?(w.copy(te.normals[0]).multiplyScalar(ve.x),q.copy(te.binormals[0]).multiplyScalar(ve.y),H.copy(W[0]).add(w).add(q),Be(H.x,H.y,H.z)):Be(ve.x,ve.y,0)}for(let ge=1;ge<=h;ge++)for(let ve=0;ve<$;ve++){let Ie=d?oe(O[ve],Pe[ve],fe):O[ve];B?(w.copy(te.normals[ge]).multiplyScalar(Ie.x),q.copy(te.binormals[ge]).multiplyScalar(Ie.y),H.copy(W[ge]).add(w).add(q),Be(H.x,H.y,H.z)):Be(Ie.x,Ie.y,p/h*ge)}for(let ge=x-1;ge>=0;ge--){let ve=ge/x,Ie=m*Math.cos(ve*Math.PI/2),Le=_*Math.sin(ve*Math.PI/2)+U;for(let we=0,Ge=N.length;we<Ge;we++){let Re=oe(N[we],de[we],Le);Be(Re.x,Re.y,p+Ie)}for(let we=0,Ge=I.length;we<Ge;we++){let Re=I[we];ke=ye[we];for(let Je=0,$e=Re.length;Je<$e;Je++){let Ze=oe(Re[Je],ke[Je],Le);B?Be(Ze.x,Ze.y+W[h-1].y,W[h-1].x+Ie):Be(Ze.x,Ze.y,p+Ie)}}}Oe(),Ve();function Oe(){let ge=s.length/3;if(d){let ve=0,Ie=$*ve;for(let Le=0;Le<xe;Le++){let we=ze[Le];Ye(we[2]+Ie,we[1]+Ie,we[0]+Ie)}ve=h+x*2,Ie=$*ve;for(let Le=0;Le<xe;Le++){let we=ze[Le];Ye(we[0]+Ie,we[1]+Ie,we[2]+Ie)}}else{for(let ve=0;ve<xe;ve++){let Ie=ze[ve];Ye(Ie[2],Ie[1],Ie[0])}for(let ve=0;ve<xe;ve++){let Ie=ze[ve];Ye(Ie[0]+$*h,Ie[1]+$*h,Ie[2]+$*h)}}n.addGroup(ge,s.length/3-ge,0)}function Ve(){let ge=s.length/3,ve=0;De(N,ve),ve+=N.length;for(let Ie=0,Le=I.length;Ie<Le;Ie++){let we=I[Ie];De(we,ve),ve+=we.length}n.addGroup(ge,s.length/3-ge,1)}function De(ge,ve){let Ie=ge.length;for(;--Ie>=0;){let Le=Ie,we=Ie-1;we<0&&(we=ge.length-1);for(let Ge=0,Re=h+x*2;Ge<Re;Ge++){let Je=$*Ge,$e=$*(Ge+1),Ze=ve+Le+Je,ie=ve+we+Je,dt=ve+we+$e,We=ve+Le+$e;Se(Ze,ie,dt,We)}}}function Be(ge,ve,Ie){l.push(ge),l.push(ve),l.push(Ie)}function Ye(ge,ve,Ie){Ne(ge),Ne(ve),Ne(Ie);let Le=s.length/3,we=D.generateTopUV(n,s,Le-3,Le-2,Le-1);nt(we[0]),nt(we[1]),nt(we[2])}function Se(ge,ve,Ie,Le){Ne(ge),Ne(ve),Ne(Le),Ne(ve),Ne(Ie),Ne(Le);let we=s.length/3,Ge=D.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);nt(Ge[0]),nt(Ge[1]),nt(Ge[3]),nt(Ge[1]),nt(Ge[2]),nt(Ge[3])}function Ne(ge){s.push(l[ge*3+0]),s.push(l[ge*3+1]),s.push(l[ge*3+2])}function nt(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Td(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},Sd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Xe(r,a),new Xe(o,l),new Xe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],m=e[s*3+1],_=e[s*3+2],U=e[r*3],x=e[r*3+1],v=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Xe(a,1-l),new Xe(c,1-p),new Xe(d,1-_),new Xe(U,1-v)]:[new Xe(o,1-l),new Xe(h,1-p),new Xe(m,1-_),new Xe(x,1-v)]}};function Td(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ut=class i extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,m=[],_=[],U=[],x=[];for(let v=0;v<h;v++){let D=v*d-a;for(let W=0;W<c;W++){let B=W*p-r;_.push(B,-D,0),U.push(0,0,1),x.push(W/o),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let D=0;D<o;D++){let W=D+c*v,B=D+c*(v+1),te=D+1+c*(v+1),q=D+1+c*v;m.push(W,B,q),m.push(B,te,q)}this.setIndex(m),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(U,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yt=class i extends ln{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new le,d=new le,m=[],_=[],U=[],x=[];for(let v=0;v<=n;v++){let D=[],W=v/n,B=a+W*o,te=e*Math.cos(B),q=Math.sqrt(e*e-te*te),w=0;v===0&&a===0?w=.5/t:v===n&&l===Math.PI&&(w=-.5/t);for(let H=0;H<=t;H++){let ae=H/t,O=s+ae*r;p.x=-q*Math.cos(O),p.y=te,p.z=q*Math.sin(O),_.push(p.x,p.y,p.z),d.copy(p).normalize(),U.push(d.x,d.y,d.z),x.push(ae+w,1-W),D.push(c++)}h.push(D)}for(let v=0;v<n;v++)for(let D=0;D<t;D++){let W=h[v][D+1],B=h[v][D],te=h[v+1][D],q=h[v+1][D+1];(v!==0||a>0)&&m.push(W,B,q),(v!==n-1||l<Math.PI)&&m.push(B,te,q)}this.setIndex(m),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(U,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends ln{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new le,m=new le,_=new le;for(let U=0;U<=n;U++){let x=a+U/n*o;for(let v=0;v<=s;v++){let D=v/s*r;m.x=(e+t*Math.cos(x))*Math.cos(D),m.y=(e+t*Math.cos(x))*Math.sin(D),m.z=t*Math.sin(x),c.push(m.x,m.y,m.z),d.x=e*Math.cos(D),d.y=e*Math.sin(D),_.subVectors(m,d).normalize(),h.push(_.x,_.y,_.z),p.push(v/s),p.push(U/n)}}for(let U=1;U<=n;U++)for(let x=1;x<=s;x++){let v=(s+1)*U+x-1,D=(s+1)*(U-1)+x-1,W=(s+1)*(U-1)+x,B=(s+1)*U+x;l.push(v,D,B),l.push(D,W,B)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hh(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var cu={clone:ts,merge:Mn},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oa=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qt=class extends _i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ka=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=e,o=2*t-n;break;case Al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=e,l=2*n-t;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),U=_*_,x=U*_,v=-d*x+2*d*U-d*_,D=(1+d)*x+(-1.5-2*d)*U+(-.5+d)*_+1,W=(-1-m)*x+(1.5+m)*U+.5*_,B=m*x-m*U;for(let te=0;te!==o;++te)r[te]=v*a[h+te]+D*a[c+te]+W*a[l+te]+B*a[p+te];return r}},Va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},Ha=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wa=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-t)/(s-t),U=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*U+a[l+x]*_;return r}let d=o*2,m=e-1;for(let _=0;_!==o;++_){let U=a[c+_],x=a[l+_],v=m*d+_*2,D=p[v],W=p[v+1],B=e*d+_*2,te=h[B],q=h[B+1],w=Rd(n,t,D,te,s);r[_]=hu(w,U,W,q,x)}return r}};function hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ca(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ca(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ca(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let _=0;_!==n;++_){let U=t[p+_];if(U!==t[d+_]||U!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ta;var Di=class extends Un{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Js;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Un{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Js;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],_=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},en=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sl=new xt,dh=new le,ph=new le,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new le,ua=new Nt,Qn=new le,gr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ha,ua,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new le,mh=new Xe,gh=new Xe,Pt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _r=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends ja{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kt=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=-90,gs=1,Is=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Pt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Pt(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Pt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Pt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let U=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=U,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$a=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Pd=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Id="[^"+fc.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",dc),Dd=/(WCOD+)?/.source.replace("WCOD",Id),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Ud=new RegExp("^"+Ld+Dd+Nd+Fd+"$"),Bd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(e){let t=Ud.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Dl;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var _h=new xt,Yn=class{constructor(e,t,n=0,s=1/0){this.ray=new Ai(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(xh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(xh),n}};function xh(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],e,t,!0)}}var Ls=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var xr=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function pc(i,e,t,n){let s=Od(n);switch(t){case tc:return i*e;case Jt:return i*e/s.components*s.byteLength;case io:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case nc:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case ro:return i*e*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case Er:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ar:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case Rn:case jl:return{byteLength:1,components:1};case Fs:case $l:case Kn:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case Zn:case eo:case gn:return{byteLength:4,components:1};case Ql:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xd(i){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let U=d[m],x=d[_];x.start<=U.start+U.count+1?U.count=Math.max(U.count,x.start+x.count-U.start):(++m,d[m]=x)}d.length=m+1;for(let _=0,U=d.length;_<U;_++){let x=d[_];i.bufferSubData(h,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Bp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Hp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Wp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,e0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,c0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,u0=`#define NORMAL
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
}`,f0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d0=`#define PHONG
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
}`,p0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,m0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,_0=`#define TOON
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
}`,x0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,y0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,b0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,S0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:Zd,alphamap_pars_fragment:Kd,alphatest_fragment:Jd,alphatest_pars_fragment:jd,aomap_fragment:$d,aomap_pars_fragment:Qd,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:fp,color_pars_vertex:dp,color_vertex:pp,common:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:_p,displacementmap_vertex:xp,emissivemap_fragment:yp,emissivemap_pars_fragment:vp,colorspace_fragment:Mp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:wp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Bp,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:kp,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,lightprobes_pars_fragment:Yp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:jp,map_fragment:$p,map_pars_fragment:Qp,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:om,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:fm,normal_vertex:dm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:xm,opaque_fragment:ym,packing:vm,premultiplied_alpha_fragment:Mm,project_vertex:bm,dithering_fragment:Sm,dithering_pars_fragment:Tm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Cm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Pm,skinbase_vertex:Im,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Um,tonemapping_fragment:Bm,tonemapping_pars_fragment:Om,transmission_fragment:km,transmission_pars_fragment:zm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:Zm,cube_vert:Km,cube_frag:Jm,depth_vert:jm,depth_frag:$m,distance_vert:Qm,distance_frag:e0,equirect_vert:t0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:a0,meshlambert_vert:o0,meshlambert_frag:l0,meshmatcap_vert:c0,meshmatcap_frag:h0,meshnormal_vert:u0,meshnormal_frag:f0,meshphong_vert:d0,meshphong_frag:p0,meshphysical_vert:m0,meshphysical_frag:g0,meshtoon_vert:_0,meshtoon_frag:x0,points_vert:y0,points_frag:v0,shadow_vert:M0,shadow_frag:b0,sprite_vert:S0,sprite_frag:T0},Ir=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Ki});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=wn),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new lt(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,e,t){return new Ir(i,{minFilter:$i,generateMipmaps:e,type:Kn,colorSpace:js,depthBuffer:t})}function Bs(i,e,t){return new ri({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:At,blending:Ki,depthTest:!1,depthWrite:!1})}function fu(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function du(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w0=256,pu=256,E0=512,_c=class{constructor(e){this._cubeMapGenerator=new Go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),w0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=wn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=A0());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cr(s),pu),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function A0(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var rt={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},ci={basic:{uniforms:Mn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Mn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Mn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Mn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Mn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new je(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Mn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Mn([rt.points,rt.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Mn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Mn([rt.common,rt.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Mn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Mn([rt.sprite,rt.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Mn([rt.common,rt.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Mn([rt.lights,rt.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ci.physical={uniforms:Mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var ko={r:0,b:0,g:0},C0=new xt,Nu=new Mt;Nu.set(-1,0,0,0,1,0,0,0,1);function R0(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,p=0,d=null,m=new WeakMap,_=null;function U(te){let q=te.isScene===!0?te.background:null;if(q&&q.isTexture){let w=q.mapping;(w===vi||w===Oi||w===vr||w===Mr)&&te.backgroundBlurriness>0&&q.isPMREMTexture===!1?q=x(te):q=e.get(q)}return q}function x(te){let q=te.background,w=m.get(te);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},m.set(te,w));let H=te.backgroundBlurriness;if(w.texture!==q||w.version!==q.pmremVersion||w.blurriness!==H){let ae=q.image;if(!(ae&&(q.isCubeTexture===!0?ae.length===6&&ae.includes(void 0)===!1:ae.height>0)))return null;_===null&&(_=new _c(i)),w.renderTarget=_.fromTexture(q,H,w.renderTarget),w.texture!==q&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),q.addEventListener("dispose",w.onTextureDispose),w.texture=q),w.version=q.pmremVersion,w.blurriness=H}return w.renderTarget.texture}function v(te){let q=!1,w=U(te);w===null?W(a,o):w&&w.isColor&&(W(w,1),q=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?t.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||q)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function D(te,q){let w=U(q);w&&w.isCubeTexture?(c===void 0&&(c=new lt(new at(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ts(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(H,ae,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=q.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(q.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Vt,(h!==w||p!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,p=w.version,d=i.toneMapping),c.layers.enableAll(),te.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new lt(new Ut(2,2),new ri({name:"BackgroundMaterial",uniforms:ts(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(w.colorSpace)!==Vt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||p!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,p=w.version,d=i.toneMapping),l.layers.enableAll(),te.unshift(l,l.geometry,l.material,0,0,null))}function W(te,q){te.getRGB(ko,uc(i)),t.buffers.color.setClear(ko.r,ko.g,ko.b,q,r)}function B(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(te,q=1){a.set(te),o=q,W(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(te){o=te,W(a,o)},render:v,addToRenderList:D,dispose:B}}function P0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,j,se,ue,N){let oe=!1,$=p(I,ue,se,j);r!==$&&(r=$,c(r.object)),oe=m(I,ue,se,N),oe&&_(I,ue,se,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,B(I,j,se,ue),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,j,se,ue){let N=ue.wireframe===!0,oe=n[j.id];oe===void 0&&(oe={},n[j.id]=oe);let $=I.isInstancedMesh===!0?I.id:0,_e=oe[$];_e===void 0&&(_e={},oe[$]=_e);let de=_e[se.id];de===void 0&&(de={},_e[se.id]=de);let ye=de[N];return ye===void 0&&(ye=d(l()),de[N]=ye),ye}function d(I){let j=[],se=[],ue=[];for(let N=0;N<t;N++)j[N]=0,se[N]=0,ue[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:se,attributeDivisors:ue,object:I,attributes:{},index:null}}function m(I,j,se,ue){let N=r.attributes,oe=j.attributes,$=0,_e=se.getAttributes();for(let de in _e)if(_e[de].location>=0){let ke=N[de],Pe=oe[de];if(Pe===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(Pe=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(Pe=I.instanceColor)),ke===void 0||ke.attribute!==Pe||Pe&&ke.data!==Pe.data)return!0;$++}return r.attributesNum!==$||r.index!==ue}function _(I,j,se,ue){let N={},oe=j.attributes,$=0,_e=se.getAttributes();for(let de in _e)if(_e[de].location>=0){let ke=oe[de];ke===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(ke=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(ke=I.instanceColor));let Pe={};Pe.attribute=ke,ke&&ke.data&&(Pe.data=ke.data),N[de]=Pe,$++}r.attributes=N,r.attributesNum=$,r.index=ue}function U(){let I=r.newAttributes;for(let j=0,se=I.length;j<se;j++)I[j]=0}function x(I){v(I,0)}function v(I,j){let se=r.newAttributes,ue=r.enabledAttributes,N=r.attributeDivisors;se[I]=1,ue[I]===0&&(i.enableVertexAttribArray(I),ue[I]=1),N[I]!==j&&(i.vertexAttribDivisor(I,j),N[I]=j)}function D(){let I=r.newAttributes,j=r.enabledAttributes;for(let se=0,ue=j.length;se<ue;se++)j[se]!==I[se]&&(i.disableVertexAttribArray(se),j[se]=0)}function W(I,j,se,ue,N,oe,$){$===!0?i.vertexAttribIPointer(I,j,se,N,oe):i.vertexAttribPointer(I,j,se,ue,N,oe)}function B(I,j,se,ue){U();let N=ue.attributes,oe=se.getAttributes(),$=j.defaultAttributeValues;for(let _e in oe){let de=oe[_e];if(de.location>=0){let ye=N[_e];if(ye===void 0&&(_e==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),_e==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),ye!==void 0){let ke=ye.normalized,Pe=ye.itemSize,ze=e.get(ye);if(ze===void 0)continue;let xe=ze.buffer,fe=ze.type,Oe=ze.bytesPerElement,Ve=fe===i.INT||fe===i.UNSIGNED_INT||ye.gpuType===eo;if(ye.isInterleavedBufferAttribute){let De=ye.data,Be=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ye=ye.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let Se=0;Se<de.locationSize;Se++)v(de.location+Se,De.meshPerAttribute);I.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let Se=0;Se<de.locationSize;Se++)x(de.location+Se);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Se=0;Se<de.locationSize;Se++)W(de.location+Se,Pe/de.locationSize,fe,ke,Be*Oe,(Ye+Pe/de.locationSize*Se)*Oe,Ve)}else{if(ye.isInstancedBufferAttribute){for(let De=0;De<de.locationSize;De++)v(de.location+De,ye.meshPerAttribute);I.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let De=0;De<de.locationSize;De++)x(de.location+De);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let De=0;De<de.locationSize;De++)W(de.location+De,Pe/de.locationSize,fe,ke,Pe*Oe,Pe/de.locationSize*De*Oe,Ve)}}else if($!==void 0){let ke=$[_e];if(ke!==void 0)switch(ke.length){case 2:i.vertexAttrib2fv(de.location,ke);break;case 3:i.vertexAttrib3fv(de.location,ke);break;case 4:i.vertexAttrib4fv(de.location,ke);break;default:i.vertexAttrib1fv(de.location,ke)}}}}D()}function te(){ae();for(let I in n){let j=n[I];for(let se in j){let ue=j[se];for(let N in ue){let oe=ue[N];for(let $ in oe)h(oe[$].object),delete oe[$];delete ue[N]}}delete n[I]}}function q(I){if(n[I.id]===void 0)return;let j=n[I.id];for(let se in j){let ue=j[se];for(let N in ue){let oe=ue[N];for(let $ in oe)h(oe[$].object),delete oe[$];delete ue[N]}}delete n[I.id]}function w(I){for(let j in n){let se=n[j];for(let ue in se){let N=se[ue];if(N[I.id]===void 0)continue;let oe=N[I.id];for(let $ in oe)h(oe[$].object),delete oe[$];delete N[I.id]}}}function H(I){for(let j in n){let se=n[j],ue=I.isInstancedMesh===!0?I.id:0,N=se[ue];if(N!==void 0){for(let oe in N){let $=N[oe];for(let _e in $)h($[_e].object),delete $[_e];delete N[oe]}delete se[ue],Object.keys(se).length===0&&delete n[j]}}}function ae(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ae,resetDefaultState:O,dispose:te,releaseStatesOfGeometry:q,releaseStatesOfObject:H,releaseStatesOfProgram:w,initAttributes:U,enableAttribute:x,disableUnusedAttributes:D}}function I0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let H=w===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Rn&&w!==gn&&!H&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),W=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),te=i.getParameter(i.MAX_SAMPLES),q=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:U,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:D,maxVaryings:W,maxFragmentUniforms:B,maxSamples:te,samples:q}}function D0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,m){let _=p.clippingPlanes,U=p.clipIntersection,x=p.clipShadows,v=i.get(p);if(!s||_===null||_.length===0||r&&!x)r?h(null):c();else{let D=r?0:n,W=D*4,B=v.clippingState||null;l.value=B,B=h(_,d,W,m);for(let te=0;te!==W;++te)B[te]=t[te];v.clippingState=B,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=D}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,m,_){let U=p!==null?p.length:0,x=null;if(U!==0){if(x=l.value,_!==!0||x===null){let v=m+U*4,D=d.matrixWorldInverse;o.getNormalMatrix(D),(x===null||x.length<v)&&(x=new Float32Array(v));for(let W=0,B=m;W!==U;++W,B+=4)a.copy(p[W]).applyMatrix4(D,o),a.normal.toArray(x,B),x[B+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,x}}var mu=256,N0=3,F0=20,Fu=256,Uu=16,U0=3,B0=new le,O0=new je,Ho=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=B0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,U=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,U===null&&(e.background=l.getClearColor(O0));let x=new Is(n,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,e.background=U,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mu,Cr(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Oi?this._setSize(e.image.length===0?mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vo(e,!1,!1),n=Math.log2(e)-N0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k0(),this._integrationMaterial=z0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function k0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function V0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===vr||m===Mr)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let U=new Ir(_.height);return U.fromEquirectangularTexture(i,d),e.set(d,U),d.addEventListener("dispose",c),o(U.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===vr||m===Mr,U=m===vi||m===Oi;if(_||U){let x=t.get(d),v=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Ho(i)),x=_?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let D=d.image;return _&&D&&D.height>0||U&&D&&l(D)?(n===null&&(n=new Ho(i)),x=_?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,m){return m===vr?d.mapping=vi:m===Mr&&(d.mapping=Oi),d}function l(d){let m=0,_=6;for(let U=0;U<_;U++)d[U]!==void 0&&m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function H0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let U=r.get(_);U&&(e.remove(U),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,U){return s[U.id]!==void 0||(U.addEventListener("dispose",o),s[U.id]=new WeakRef(U),a.register(U,U.id,U),t.memory.geometries++),U}function h(_){let U=_.attributes;for(let x in U)e.update(U[x],i.ARRAY_BUFFER)}function p(_){let U=_.index,x=_.attributes.position,v=0;if(x===void 0)return;let D=U!==null?U.count:x.count-1,W=x.count>=65535?Cs:As,B=new W(Math.ceil(D/3)*6,1),te=B.array;if(U!==null){let w=U.array;v=U.version;for(let H=0,ae=0;H<D;H+=3){let O=w[H+0],I=w[H+1],j=w[H+2];te[ae++]=O,te[ae++]=I,te[ae++]=I,te[ae++]=j,te[ae++]=j,te[ae++]=O}}else{v=x.version;for(let w=0,H=0;w<D;w+=3){let ae=w+0,O=w+1,I=w+2;te[H++]=ae,te[H++]=O,te[H++]=O,te[H++]=I,te[H++]=I,te[H++]=ae}}B.version=v;let q=r.get(_);q&&e.remove(q),r.set(_,B)}function d(_){let U=r.get(_);if(U){let x=_.index;x!==null&&U.version<x.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let U=s[_].deref();U!==void 0&&l(U)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function X0(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),t.update(d,n,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let U=0;for(let x=0;x<m;x++)U+=d[x];t.update(U,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,e,t){let n=new WeakMap,s=new Xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let ae=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",ae)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,U=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],W=0;m===!0&&(W=1),_===!0&&(W=2),U===!0&&(W=3);let B=o.attributes.position.count*W,te=1;B>e.maxTextureSize&&(te=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let q=new Float32Array(B*te*4*p),w=new er(q,B,te,p);w.type=gn,w.needsUpdate=!0;let H=W*4;for(let O=0;O<p;O++){let I=x[O],j=v[O],se=D[O],ue=B*te*4*O;for(let N=0;N<I.count;N++){let oe=N*H;m===!0&&(s.fromBufferAttribute(I,N),q[ue+oe+0]=s.x,q[ue+oe+1]=s.y,q[ue+oe+2]=s.z,q[ue+oe+3]=0),_===!0&&(s.fromBufferAttribute(j,N),q[ue+oe+4]=s.x,q[ue+oe+5]=s.y,q[ue+oe+6]=s.z,q[ue+oe+7]=0),U===!0&&(s.fromBufferAttribute(se,N),q[ue+oe+8]=s.x,q[ue+oe+9]=s.y,q[ue+oe+10]=s.z,q[ue+oe+11]=se.itemSize===4?s.w:1)}}d={count:p,texture:w,size:new Xe(B,te)},n.set(o,d),o.addEventListener("dispose",ae)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let U=0;U<c.length;U++)m+=c[U];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var K0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function J0(i,e,t,n,s,r){let a=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ln;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new lt(h,p),m=new _r(-1,1,1,-1,0,1),_=null,U=null,x=!1,v,D=null,W=[],B=!1,te=performance.now();this.setSize=function(q,w){a.setSize(q,w),o!==null&&o.setSize(q,w),l!==null&&l.setSize(q,w);for(let H=0;H<W.length;H++){let ae=W[H];ae.setSize&&ae.setSize(q,w)}},this.setEffects=function(q){W=q,B=W.length>0&&W[0].isRenderPass===!0;let w=a.width,H=a.height;W.length>0&&o===null&&(o=new Dn(w,H,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(w,H,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let ae=s===!0&&W.some(O=>O.needsDepthTexture===!0);ae!==(a.depthTexture!==null)&&(ae===!0&&c===null&&(c=new yi(w,H),r===!0&&(c.format=oi,c.type=Qi)),a.dispose(),a.depthTexture=ae?c:null,a.resolveDepthBuffer=ae,a.storeMultisampledDepthBuffer=ae);for(let O=0;O<W.length;O++){let I=W[O];I.setSize&&I.setSize(w,H),ae&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(q,w){if(x||q.toneMapping===ai&&W.length===0)return!1;if(D=w,w!==null){let H=w.width,ae=w.height;(a.width!==H||a.height!==ae)&&this.setSize(H,ae)}return B===!1&&q.setRenderTarget(a),v=q.toneMapping,q.toneMapping=ai,!0},this.hasRenderPass=function(){return B},this.end=function(q){q.toneMapping=v,x=!0;let w=performance.now(),H=(w-te)/1e3;te=w;let ae=a,O=o;for(let I=0;I<W.length;I++){let j=W[I];j.enabled!==!1&&(j.render(q,O,ae,H),j.needsSwap!==!1&&(ae=O,O=O===o?l:o))}if(_!==q.outputColorSpace||U!==q.toneMapping){_=q.outputColorSpace,U=q.toneMapping,p.defines={},Rt.getTransfer(_)===Vt&&(p.defines.SRGB_TRANSFER="");let I=K0[U];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=ae.texture,q.setRenderTarget(D),q.render(d,m),D=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Bu=new En,Ou=new yi(1,1),ku=new ir(1),zu=new er,Gu=new Aa,Vu=new nr,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),fn(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),fn(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),fn(t,n)}}function sg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Ou):r=Bu,t.setTexture2D(e||r,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,t.setTextureCube(e||r,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function gg(i){switch(i){case 5126:return j0;case 35664:return $0;case 35665:return Q0;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function _g(i,e){i.uniform1fv(this.addr,e)}function xg(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function yg(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function Mg(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bg(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tg(i,e){i.uniform1iv(this.addr,e)}function wg(i,e){i.uniform2iv(this.addr,e)}function Eg(i,e){i.uniform3iv(this.addr,e)}function Ag(i,e){i.uniform4iv(this.addr,e)}function Cg(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Pg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Ou):a=Bu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gu,r[a])}function Ng(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Fg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function Ug(i){switch(i){case 5126:return _g;case 35664:return xg;case 35665:return yg;case 35666:return vg;case 35674:return Mg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return Tg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,e){i.seq.push(e),i.map[e.id]=e}function Bg(i,e,t){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(t,c===void 0?new xc(o,i,e):new yc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new vc(o),Mu(t,p)),t=p}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Bg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Og=37297,kg=0;function zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Su=new Mt;function Gg(i){Rt._getMatrix(Su,Rt.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(e),o)}else return r}function Vg(i,e){let t=Gg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Wg(i,e){let t=Hg[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zo=new le;function Xg(){Rt.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Kg,Jg)}function Jg(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mc(t)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(jg,$g)}function $g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Qg={[yr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function e1(i){return Qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t1={[Oi]:"ENVMAP_MODE_REFRACTION"};function n1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function s1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i1[i.combine]||"ENVMAP_BLENDING_NONE"}function r1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=e1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=n1(t),p=s1(t),d=qg(t),m=Yg(r),_=s.createProgram(),U,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),U.length>0&&(U+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),x.length>0&&(x+=`
`)):(U=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),x=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?wt.tonemapping_pars_fragment:"",t.toneMapping!==ai?Wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Mc(a),a=wu(a,t),a=Eu(a,t),o=Mc(o),o=wu(o,t),o=Eu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,U=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,x=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let D=v+U+a,W=v+x+o,B=bu(s,s.VERTEX_SHADER,D),te=bu(s,s.FRAGMENT_SHADER,W);s.attachShader(_,B),s.attachShader(_,te),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function q(O){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",j=s.getShaderInfoLog(B)||"",se=s.getShaderInfoLog(te)||"",ue=I.trim(),N=j.trim(),oe=se.trim(),$=!0,_e=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,B,te);else{let de=Tu(s,B,"vertex"),ye=Tu(s,te,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ue+`
`+de+`
`+ye)}else ue!==""?gt("WebGLProgram: Program Info Log:",ue):(N===""||oe==="")&&(_e=!1);_e&&(O.diagnostics={runnable:$,programLog:ue,vertexShader:{log:N,prefix:U},fragmentShader:{log:oe,prefix:x}})}s.deleteShader(B),s.deleteShader(te),w=new Us(s,_),H=Zg(s,_)}let w;this.getUniforms=function(){return w===void 0&&q(this),w};let H;this.getAttributes=function(){return H===void 0&&q(this),H};let ae=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ae===!1&&(ae=s.getProgramParameter(_,Og)),ae},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=te,this}var a1=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=a1++,this.code=e,this.usedTimes=0}};function o1(i){return i===ki||i===Er||i===Ar}function l1(i,e,t,n,s,r){let a=new Ts,o=new bc,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function _(w,H,ae,O,I,j){let se=O.fog,ue=I.geometry,N=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,$=e.get(w.envMap||N,oe),_e=d[w.type],de=n.precision;w.precision!==null&&(de=n.getMaxPrecision(w.precision),de!==w.precision&&gt("WebGLProgram.getParameters:",w.precision,"not supported, using",de,"instead."));let ye=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,ke=ye!==void 0?ye.length:0,Pe=0;ue.morphAttributes.position!==void 0&&(Pe=1),ue.morphAttributes.normal!==void 0&&(Pe=2),ue.morphAttributes.color!==void 0&&(Pe=3);let ze,xe,fe,Oe;if(_e){let b=ci[_e];ze=b.vertexShader,xe=b.fragmentShader}else{ze=w.vertexShader,xe=w.fragmentShader;let b=o.getVertexShaderStage(w),K=o.getFragmentShaderStage(w);o.update(w,b,K),fe=b.id,Oe=K.id}let Ve=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,Ye=I.isBatchedMesh===!0,Se=!!w.map,Ne=!!w.matcap,nt=!!$,ge=nt&&$.isPMREMTexture===!0,ve=!!w.aoMap,Ie=!!w.lightMap,Le=!!w.bumpMap&&w.wireframe===!1,we=!!w.normalMap,Ge=!!w.displacementMap,Re=!!w.emissiveMap,Je=!!w.metalnessMap,$e=!!w.roughnessMap,Ze=w.anisotropy>0,ie=w.clearcoat>0,dt=w.diffuseRoughness>0,We=w.dispersion>0,Qe=w.retroreflectivity>0,Fe=w.iridescence>0,st=w.sheen>0,qe=w.transmission>0,Ke=Ze&&!!w.anisotropyMap,Z=ie&&!!w.clearcoatMap,E=ie&&!!w.clearcoatNormalMap,ce=ie&&!!w.clearcoatRoughnessMap,pe=dt&&!!w.diffuseRoughnessMap,M=Fe&&!!w.iridescenceMap,X=Fe&&!!w.iridescenceThicknessMap,Y=st&&!!w.sheenColorMap,C=st&&!!w.sheenRoughnessMap,T=!!w.specularMap,R=!!w.specularColorMap,V=!!w.specularIntensityMap,u=qe&&!!w.transmissionMap,S=qe&&!!w.thicknessMap,F=!!w.gradientMap,y=!!w.alphaMap,L=w.alphaTest>0,Q=!!w.alphaHash,ee=!!w.extensions,f=ai;w.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(f=i.toneMapping);let g=ge?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,P={shaderID:_e,shaderType:w.type,shaderName:w.name,vertexShader:ze,fragmentShader:xe,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:Oe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:de,batching:Ye,batchingColor:Ye&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:Ne,envMap:nt,envMapMode:nt&&$.mapping,envMapPMREM:ge,envMapMaxLod:ge?g.length-1:null,envMapSize:ge?g[0].width:null,aoMap:ve,lightMap:Ie,bumpMap:Le,normalMap:we,displacementMap:Ge,emissiveMap:Re,normalMapObjectSpace:we&&w.normalMapType===Wh,normalMapTangentSpace:we&&w.normalMapType===Bo,packedNormalMap:we&&w.normalMapType===Bo&&o1(w.normalMap.format),metalnessMap:Je,roughnessMap:$e,anisotropy:Ze,anisotropyMap:Ke,clearcoat:ie,clearcoatMap:Z,clearcoatNormalMap:E,clearcoatRoughnessMap:ce,diffuseRoughness:dt,diffuseRoughnessMap:pe,dispersion:We,retroreflection:Qe,iridescence:Fe,iridescenceMap:M,iridescenceThicknessMap:X,sheen:st,sheenColorMap:Y,sheenRoughnessMap:C,specularMap:T,specularColorMap:R,specularIntensityMap:V,transmission:qe,transmissionMap:u,thicknessMap:S,gradientMap:F,opaque:w.transparent===!1&&w.blending===Ns&&w.alphaToCoverage===!1,alphaMap:y,alphaTest:L,alphaHash:Q,combine:w.combine,mapUv:Se&&m(w.map.channel),aoMapUv:ve&&m(w.aoMap.channel),lightMapUv:Ie&&m(w.lightMap.channel),bumpMapUv:Le&&m(w.bumpMap.channel),normalMapUv:we&&m(w.normalMap.channel),displacementMapUv:Ge&&m(w.displacementMap.channel),emissiveMapUv:Re&&m(w.emissiveMap.channel),metalnessMapUv:Je&&m(w.metalnessMap.channel),roughnessMapUv:$e&&m(w.roughnessMap.channel),anisotropyMapUv:Ke&&m(w.anisotropyMap.channel),clearcoatMapUv:Z&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&m(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&m(w.diffuseRoughnessMap.channel),iridescenceMapUv:M&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:X&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:C&&m(w.sheenRoughnessMap.channel),specularMapUv:T&&m(w.specularMap.channel),specularColorMapUv:R&&m(w.specularColorMap.channel),specularIntensityMapUv:V&&m(w.specularIntensityMap.channel),transmissionMapUv:u&&m(w.transmissionMap.channel),thicknessMapUv:S&&m(w.thicknessMap.channel),alphaMapUv:y&&m(w.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(we||Ze),vertexNormals:!!ue.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!ue.attributes.uv&&(Se||y),fog:!!se,useFog:w.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||ue.attributes.normal===void 0&&we===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:De,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:ue.attributes.position!==void 0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:Pe,numSunLights:H.sun.length,numDirLights:H.directional.length,numPointLights:H.point.length,numSpotLights:H.spot.length,numSpotLightMaps:H.spotLightMap.length,numRectAreaLights:H.rectArea.length,numHemiLights:H.hemi.length,numSunLightShadows:H.sunShadowMap.length,numDirLightShadows:H.directionalShadowMap.length,numPointLightShadows:H.pointShadowMap.length,numSpotLightShadows:H.spotShadowMap.length,numSpotLightShadowsWithMaps:H.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(b=>b.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&ae.length>0,shadowMapType:i.shadowMap.type,toneMapping:f,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&Rt.getTransfer(w.map.colorSpace)===Vt,decodeVideoTextureEmissive:Re&&w.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(w.emissiveMap.colorSpace)===Vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Kt,flipSided:w.side===At,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ee&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&w.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return P.vertexUv1s=l.has(1),P.vertexUv2s=l.has(2),P.vertexUv3s=l.has(3),l.clear(),P}function U(w){let H=[];if(w.shaderID?H.push(w.shaderID):(H.push(w.customVertexShaderID),H.push(w.customFragmentShaderID)),w.defines!==void 0)for(let ae in w.defines)H.push(ae),H.push(w.defines[ae]);return w.isRawShaderMaterial===!1&&(x(H,w),v(H,w)),H.push(w.customProgramCacheKey),H.join()}function x(w,H){w.push(H.precision),w.push(H.outputColorSpace),w.push(H.envMapMode),w.push(H.envMapPMREM),w.push(H.envMapMaxLod),w.push(H.envMapSize),w.push(H.mapUv),w.push(H.alphaMapUv),w.push(H.lightMapUv),w.push(H.aoMapUv),w.push(H.bumpMapUv),w.push(H.normalMapUv),w.push(H.displacementMapUv),w.push(H.emissiveMapUv),w.push(H.metalnessMapUv),w.push(H.roughnessMapUv),w.push(H.anisotropyMapUv),w.push(H.clearcoatMapUv),w.push(H.clearcoatNormalMapUv),w.push(H.clearcoatRoughnessMapUv),w.push(H.diffuseRoughnessMapUv),w.push(H.iridescenceMapUv),w.push(H.iridescenceThicknessMapUv),w.push(H.sheenColorMapUv),w.push(H.sheenRoughnessMapUv),w.push(H.specularMapUv),w.push(H.specularColorMapUv),w.push(H.specularIntensityMapUv),w.push(H.transmissionMapUv),w.push(H.thicknessMapUv),w.push(H.combine),w.push(H.fogExp2),w.push(H.sizeAttenuation),w.push(H.morphTargetsCount),w.push(H.numSunLights),w.push(H.numDirLights),w.push(H.numPointLights),w.push(H.numSpotLights),w.push(H.numSpotLightMaps),w.push(H.numHemiLights),w.push(H.numRectAreaLights),w.push(H.numSunLightShadows),w.push(H.numDirLightShadows),w.push(H.numPointLightShadows),w.push(H.numSpotLightShadows),w.push(H.numSpotLightShadowsWithMaps),w.push(H.numLightProbeGrids),w.push(H.shadowMapType),w.push(H.toneMapping),w.push(H.numClippingPlanes),w.push(H.numClipIntersection),w.push(H.depthPacking)}function v(w,H){a.disableAll(),H.instancing&&a.enable(0),H.instancingColor&&a.enable(1),H.instancingMorph&&a.enable(2),H.matcap&&a.enable(3),H.envMap&&a.enable(4),H.normalMapObjectSpace&&a.enable(5),H.normalMapTangentSpace&&a.enable(6),H.clearcoat&&a.enable(7),H.iridescence&&a.enable(8),H.alphaTest&&a.enable(9),H.vertexColors&&a.enable(10),H.vertexAlphas&&a.enable(11),H.vertexUv1s&&a.enable(12),H.vertexUv2s&&a.enable(13),H.vertexUv3s&&a.enable(14),H.vertexTangents&&a.enable(15),H.anisotropy&&a.enable(16),H.alphaHash&&a.enable(17),H.batching&&a.enable(18),H.dispersion&&a.enable(19),H.retroreflection&&a.enable(24),H.diffuseRoughness&&a.enable(25),H.batchingColor&&a.enable(20),H.gradientMap&&a.enable(21),H.packedNormalMap&&a.enable(22),H.vertexNormals&&a.enable(23),w.push(a.mask),a.disableAll(),H.fog&&a.enable(0),H.useFog&&a.enable(1),H.flatShading&&a.enable(2),H.logarithmicDepthBuffer&&a.enable(3),H.reversedDepthBuffer&&a.enable(4),H.skinning&&a.enable(5),H.morphTargets&&a.enable(6),H.morphNormals&&a.enable(7),H.morphColors&&a.enable(8),H.premultipliedAlpha&&a.enable(9),H.shadowMapEnabled&&a.enable(10),H.doubleSided&&a.enable(11),H.flipSided&&a.enable(12),H.useDepthPacking&&a.enable(13),H.dithering&&a.enable(14),H.transmission&&a.enable(15),H.sheen&&a.enable(16),H.opaque&&a.enable(17),H.pointsUvs&&a.enable(18),H.decodeVideoTexture&&a.enable(19),H.decodeVideoTextureEmissive&&a.enable(20),H.alphaToCoverage&&a.enable(21),H.numLightProbeGrids>0&&a.enable(22),H.hasPositionAttribute&&a.enable(23),w.push(a.mask)}function D(w){let H=d[w.type],ae;if(H){let O=ci[H];ae=cu.clone(O.uniforms)}else ae=w.uniforms;return ae}function W(w,H){let ae=h.get(H);return ae!==void 0?++ae.usedTimes:(ae=new r1(i,H,w,s),c.push(ae),h.set(H,ae)),ae}function B(w){if(--w.usedTimes===0){let H=c.indexOf(w);c[H]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function te(w){o.remove(w)}function q(){o.dispose()}return{getParameters:_,getProgramCacheKey:U,getUniforms:D,acquireProgram:W,releaseProgram:B,releaseShaderCache:te,programs:c,dispose:q}}function c1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,U,x,v){let D=i[e];return D===void 0?(D={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:U,renderOrder:d.renderOrder,z:x,group:v},i[e]=D):(D.id=d.id,D.object=d,D.geometry=m,D.material=_,D.materialVariant=a(d),D.groupOrder=U,D.renderOrder=d.renderOrder,D.z=x,D.group=v),e++,D}function l(d,m,_,U,x,v,D){D.reversedDepth===!0&&(x=-x);let W=o(d,m,_,U,x,v);_.transmission>0?n.push(W):_.transparent===!0?s.push(W):t.push(W)}function c(d,m,_,U,x,v){let D=o(d,m,_,U,x,v);_.transmission>0?n.unshift(D):_.transparent===!0?s.unshift(D):t.unshift(D)}function h(d,m){t.length>1&&t.sort(d||h1),n.length>1&&n.sort(m||Ru),s.length>1&&s.sort(m||Ru)}function p(){for(let d=e,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function u1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new je};break;case"SpotLight":t={position:new le,direction:new le,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p1=0;function m1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g1(i){let e=new f1,t=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new xt,a=new xt;function o(c){let h=0,p=0,d=0,m=0,_=0,U=0,x=0,v=0,D=0,W=0,B=0,te=0,q=0,w=0,H=0,ae=0;c.sort(m1);for(let I=0,j=c.length;I<j;I++){let se=c[I],ue=se.color,N=se.intensity,oe=se.distance,$=null;if(se.shadow&&se.shadow.map&&(se.shadow.map.texture.format===ki?$=se.shadow.map.texture:$=se.shadow.map.depthTexture||se.shadow.map.texture),se.isAmbientLight)h+=ue.r*N,p+=ue.g*N,d+=ue.b*N;else if(se.isSunLight){let _e=e.get(se);if(_e.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let de=se.shadow,ye=t.get(se);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),n.sunShadow[_]=ye,n.sunShadowMap[_]=$;let ke=de.getViewportCount();for(let Pe=0;Pe<ke;Pe++)n.sunShadowMatrix[U+Pe]=de.getMatrix(Pe),n.sunShadowCascade[U+Pe]=de._cascadeData[Pe];U+=ke,_++}n.sun[m]=_e,m++}else if(se.isDirectionalLight){let _e=e.get(se);if(_e.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let de=se.shadow,ye=t.get(se);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,n.directionalShadow[x]=ye,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=se.shadow.matrix,te++}n.directional[x]=_e,x++}else if(se.isSpotLight){let _e=e.get(se);_e.position.setFromMatrixPosition(se.matrixWorld),_e.color.copy(ue).multiplyScalar(N),_e.distance=oe,_e.coneCos=Math.cos(se.angle),_e.penumbraCos=Math.cos(se.angle*(1-se.penumbra)),_e.decay=se.decay,n.spot[D]=_e;let de=se.shadow;if(se.map&&(n.spotLightMap[H]=se.map,H++,de.updateMatrices(se),se.castShadow&&ae++),n.spotLightMatrix[D]=de.matrix,se.castShadow){let ye=t.get(se);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,n.spotShadow[D]=ye,n.spotShadowMap[D]=$,w++}D++}else if(se.isRectAreaLight){let _e=e.get(se);_e.color.copy(ue).multiplyScalar(N),_e.halfWidth.set(se.width*.5,0,0),_e.halfHeight.set(0,se.height*.5,0),n.rectArea[W]=_e,W++}else if(se.isPointLight){let _e=e.get(se);if(_e.color.copy(se.color).multiplyScalar(se.intensity),_e.distance=se.distance,_e.decay=se.decay,se.castShadow){let de=se.shadow,ye=t.get(se);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,ye.shadowCameraNear=de.camera.near,ye.shadowCameraFar=de.camera.far,n.pointShadow[v]=ye,n.pointShadowMap[v]=$,n.pointShadowMatrix[v]=se.shadow.matrix,q++}n.point[v]=_e,v++}else if(se.isHemisphereLight){let _e=e.get(se);_e.skyColor.copy(se.color).multiplyScalar(N),_e.groundColor.copy(se.groundColor).multiplyScalar(N),n.hemi[B]=_e,B++}}W>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let O=n.hash;(O.sunLength!==m||O.directionalLength!==x||O.pointLength!==v||O.spotLength!==D||O.rectAreaLength!==W||O.hemiLength!==B||O.numSunShadows!==_||O.numDirectionalShadows!==te||O.numPointShadows!==q||O.numSpotShadows!==w||O.numSpotMaps!==H)&&(n.sun.length=m,n.directional.length=x,n.spot.length=D,n.rectArea.length=W,n.point.length=v,n.hemi.length=B,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=U,n.sunShadowCascade.length=U,n.directionalShadow.length=te,n.directionalShadowMap.length=te,n.directionalShadowMatrix.length=te,n.pointShadow.length=q,n.pointShadowMap.length=q,n.pointShadowMatrix.length=q,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+H-ae,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=ae,O.sunLength=m,O.directionalLength=x,O.pointLength=v,O.spotLength=D,O.rectAreaLength=W,O.hemiLength=B,O.numSunShadows=_,O.numDirectionalShadows=te,O.numPointShadows=q,O.numSpotShadows=w,O.numSpotMaps=H,n.version=p1++)}function l(c,h){let p=0,d=0,m=0,_=0,U=0,x=0,v=h.matrixWorldInverse;for(let D=0,W=c.length;D<W;D++){let B=c[D];if(B.isSunLight){let te=n.sun[p];te.direction.setFromMatrixPosition(B.matrixWorld),te.direction.transformDirection(v),p++}else if(B.isDirectionalLight){let te=n.directional[d];te.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),te.direction.sub(s),te.direction.transformDirection(v),d++}else if(B.isSpotLight){let te=n.spot[_];te.position.setFromMatrixPosition(B.matrixWorld),te.position.applyMatrix4(v),te.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),te.direction.sub(s),te.direction.transformDirection(v),_++}else if(B.isRectAreaLight){let te=n.rectArea[U];te.position.setFromMatrixPosition(B.matrixWorld),te.position.applyMatrix4(v),a.identity(),r.copy(B.matrixWorld),r.premultiply(v),a.extractRotation(r),te.halfWidth.set(B.width*.5,0,0),te.halfHeight.set(0,B.height*.5,0),te.halfWidth.applyMatrix4(a),te.halfHeight.applyMatrix4(a),U++}else if(B.isPointLight){let te=n.point[m];te.position.setFromMatrixPosition(B.matrixWorld),te.position.applyMatrix4(v),m++}else if(B.isHemisphereLight){let te=n.hemi[x];te.direction.setFromMatrixPosition(B.matrixWorld),te.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new g1(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],M1=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],Lu=new xt,Rr=new le,gc=new le;function b1(i,e,t){let n=new Ci,s=new Xe,r=new Xe,a=new Xt,o=new ka,l=new za,c={},h=t.maxTextureSize,p={[Bi]:At,[At]:Bi,[Kt]:Kt},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new ln;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let U=new lt(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let v=this.type;this.render=function(q,w,H){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||q.length===0)return;this.type===Mh&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let ae=i.getRenderTarget(),O=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ki),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let se=v!==this.type;se&&w.traverse(function(ue){ue.material&&(Array.isArray(ue.material)?ue.material.forEach(N=>N.needsUpdate=!0):ue.material.needsUpdate=!0)});for(let ue=0,N=q.length;ue<N;ue++){let oe=q[ue],$=oe.shadow;if($===void 0){gt("WebGLShadowMap:",oe,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let _e=$.getFrameExtents();s.multiply(_e),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_e.x),s.x=r.x*_e.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_e.y),s.y=r.y*_e.y,$.mapSize.y=r.y));let de=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=de,$.map===null||se===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ds){if(oe.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Dn(s.x,s.y,{format:ki,type:Kn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),$.map.texture.name=oe.name+".shadowMap",$.map.depthTexture=new yi(s.x,s.y,gn),$.map.depthTexture.name=oe.name+".shadowMapDepth",$.map.depthTexture.format=ii,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=sn,$.map.depthTexture.magFilter=sn}else oe.isPointLight?($.map=new Ir(s.x),$.map.depthTexture=new ir(s.x,Zn)):($.map=new Dn(s.x,s.y),$.map.depthTexture=new yi(s.x,s.y,Zn)),$.map.depthTexture.name=oe.name+".shadowMap",$.map.depthTexture.format=ii,this.type===yr?($.map.depthTexture.compareFunction=de?sc:ic,$.map.depthTexture.minFilter=wn,$.map.depthTexture.magFilter=wn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=sn,$.map.depthTexture.magFilter=sn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ye=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();oe.isPointLight!==!0&&$.updateMatrices(oe,H);let ke=($.camera.layers.mask&4294967294)!==0?$.camera.layers:H.layers;for(let Pe=0;Pe<ye;Pe++){let ze=$.getCamera(Pe);if(oe.isPointLight){let xe=$.camera,fe=$.matrix,Oe=oe.distance||xe.far;Oe!==xe.far&&(xe.far=Oe,xe.updateProjectionMatrix()),Rr.setFromMatrixPosition(oe.matrixWorld),xe.position.copy(Rr),gc.copy(xe.position),gc.add(v1[Pe]),xe.up.copy(M1[Pe]),xe.lookAt(gc),xe.updateMatrixWorld(),fe.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Lu.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Lu,xe.coordinateSystem,xe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget($.map),i.clear());let xe=$.getViewport(Pe);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),j.viewport(a)}n=$.getFrustum(Pe),B(w,H,ze,oe,ke,this.type)}$.isPointLightShadow!==!0&&this.type===Ds&&D($,H),$.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(ae,O,I)};function D(q,w){let H=e.update(U);d.defines.VSM_SAMPLES!==q.blurSamples&&(d.defines.VSM_SAMPLES=q.blurSamples,m.defines.VSM_SAMPLES=q.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),q.mapPass===null?q.mapPass=new Dn(s.x,s.y,{format:ki,type:Kn}):(q.mapPass.width!==q.map.width||q.mapPass.height!==q.map.height)&&q.mapPass.setSize(q.map.width,q.map.height),d.uniforms.shadow_pass.value=q.map.depthTexture,d.uniforms.resolution.value.set(q.map.width,q.map.height),d.uniforms.radius.value=q.radius,i.setRenderTarget(q.mapPass),i.clear(),i.renderBufferDirect(w,null,H,d,U,null),m.uniforms.shadow_pass.value=q.mapPass.texture,m.uniforms.resolution.value.set(q.map.width,q.map.height),m.uniforms.radius.value=q.radius,i.setRenderTarget(q.map),i.clear(),i.renderBufferDirect(w,null,H,m,U,null)}function W(q,w,H,ae){let O=null,I=H.isPointLight===!0?q.customDistanceMaterial:q.customDepthMaterial;if(I!==void 0)O=I;else if(O=H.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let j=O.uuid,se=w.uuid,ue=c[j];ue===void 0&&(ue={},c[j]=ue);let N=ue[se];N===void 0&&(N=O.clone(),ue[se]=N,w.addEventListener("dispose",te)),O=N}if(O.visible=w.visible,O.wireframe=w.wireframe,ae===Ds?O.side=w.shadowSide!==null?w.shadowSide:w.side:O.side=w.shadowSide!==null?w.shadowSide:p[w.side],O.alphaMap=w.alphaMap,O.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,O.map=w.map,O.clipShadows=w.clipShadows,O.clippingPlanes=w.clippingPlanes,O.clipIntersection=w.clipIntersection,O.displacementMap=w.displacementMap,O.displacementScale=w.displacementScale,O.displacementBias=w.displacementBias,O.wireframeLinewidth=w.wireframeLinewidth,O.linewidth=w.linewidth,H.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let j=i.properties.get(O);j.light=H}return O}function B(q,w,H,ae,O,I){if(q.visible===!1)return;if(q.layers.test(O)&&(q.isMesh||q.isLine||q.isPoints)&&(q.castShadow||q.receiveShadow&&I===Ds)&&(!q.frustumCulled||q.intersectsFrustum(n))){q.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,q.matrixWorld);let ue=e.update(q),N=q.material;if(Array.isArray(N)){let oe=ue.groups;for(let $=0,_e=oe.length;$<_e;$++){let de=oe[$],ye=N[de.materialIndex];if(ye&&ye.visible){let ke=W(q,ye,ae,I);q.onBeforeShadow(i,q,w,H,ue,ke,de),i.renderBufferDirect(H,null,ue,ke,q,de),q.onAfterShadow(i,q,w,H,ue,ke,de)}}}else if(N.visible){let oe=W(q,N,ae,I);q.onBeforeShadow(i,q,w,H,ue,oe,null),i.renderBufferDirect(H,null,ue,oe,q,null),q.onAfterShadow(i,q,w,H,ue,oe,null)}}let se=q.children;for(let ue=0,N=se.length;ue<N;ue++)B(se[ue],w,H,ae,O,I)}function te(q){q.target.removeEventListener("dispose",te);for(let H in c){let ae=c[H],O=q.target.uuid;O in ae&&(ae[O].dispose(),delete ae[O])}}}function S1(i,e){function t(){let u=!1,S=new Xt,F=null,y=new Xt(0,0,0,0);return{setMask:function(L){F!==L&&!u&&(i.colorMask(L,L,L,L),F=L)},setLocked:function(L){u=L},setClear:function(L,Q,ee,f,g){g===!0&&(L*=f,Q*=f,ee*=f),S.set(L,Q,ee,f),y.equals(S)===!1&&(i.clearColor(L,Q,ee,f),y.copy(S))},reset:function(){u=!1,F=null,y.set(-1,0,0,0)}}}function n(){let u=!1,S=!1,F=null,y=null,L=null;return{setReversed:function(Q){if(S!==Q){let ee=e.get("EXT_clip_control");Q?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),S=Q;let f=L;L=null,this.setClear(f)}},getReversed:function(){return S},setTest:function(Q){Q?De(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(Q){F!==Q&&!u&&(i.depthMask(Q),F=Q)},setFunc:function(Q){if(S&&(Q=tu[Q]),y!==Q){switch(Q){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}y=Q}},setLocked:function(Q){u=Q},setClear:function(Q){L!==Q&&(L=Q,S&&(Q=1-Q),i.clearDepth(Q))},reset:function(){u=!1,F=null,y=null,L=null,S=!1}}}function s(){let u=!1,S=null,F=null,y=null,L=null,Q=null,ee=null,f=null,g=null;return{setTest:function(P){u||(P?De(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(P){S!==P&&!u&&(i.stencilMask(P),S=P)},setFunc:function(P,b,K){(F!==P||y!==b||L!==K)&&(i.stencilFunc(P,b,K),F=P,y=b,L=K)},setOp:function(P,b,K){(Q!==P||ee!==b||f!==K)&&(i.stencilOp(P,b,K),Q=P,ee=b,f=K)},setLocked:function(P){u=P},setClear:function(P){g!==P&&(i.clearStencil(P),g=P)},reset:function(){u=!1,S=null,F=null,y=null,L=null,Q=null,ee=null,f=null,g=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},p={},d={},m=new WeakMap,_=[],U=null,x=!1,v=null,D=null,W=null,B=null,te=null,q=null,w=null,H=new je(0,0,0),ae=0,O=!1,I=null,j=null,se=null,ue=null,N=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,_e=0,de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(de)[1]),$=_e>=1):de.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),$=_e>=2);let ye=null,ke={},Pe=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),xe=new Xt().fromArray(Pe),fe=new Xt().fromArray(ze);function Oe(u,S,F,y){let L=new Uint8Array(4),Q=i.createTexture();i.bindTexture(u,Q),i.texParameteri(u,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(u,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<F;ee++)u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY?i.texImage3D(S,0,i.RGBA,1,1,y,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(S+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return Q}let Ve={};Ve[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(i.DEPTH_TEST),a.setFunc(ys),we(!1),Ge(Ul),De(i.CULL_FACE),Ie(Ki);function De(u){h[u]!==!0&&(i.enable(u),h[u]=!0)}function Be(u){h[u]!==!1&&(i.disable(u),h[u]=!1)}function Ye(u,S){return u===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===S&&d[i.READ_FRAMEBUFFER]===S?!1:(i.bindFramebuffer(i.FRAMEBUFFER,S),d[i.DRAW_FRAMEBUFFER]=S,d[i.READ_FRAMEBUFFER]=S,!0):d[u]===S?!1:(i.bindFramebuffer(u,S),d[u]=S,!0)}function Se(u){return u===i.FRAMEBUFFER&&(u=i.DRAW_FRAMEBUFFER),d[u]||null}function Ne(u,S){let F=_,y=!1;if(u){F=m.get(S),F===void 0&&(F=[],m.set(S,F));let L=u.textures;if(F.length!==L.length||F[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ee=L.length;Q<ee;Q++)F[Q]=i.COLOR_ATTACHMENT0+Q;F.length=L.length,y=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,y=!0);y&&i.drawBuffers(F)}function nt(u){return U!==u?(i.useProgram(u),U=u,!0):!1}let ge={[ji]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ge[wh]=i.MIN,ge[Eh]=i.MAX;let ve={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(u,S,F,y,L,Q,ee,f,g,P){if(u===Ki){x===!0&&(Be(i.BLEND),x=!1);return}if(x===!1&&(De(i.BLEND),x=!0),u!==bh){if(u!==v||P!==O){if((D!==ji||te!==ji)&&(i.blendEquation(i.FUNC_ADD),D=ji,te=ji),P)switch(u){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",u);break}else switch(u){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",u);break}W=null,B=null,q=null,w=null,H.set(0,0,0),ae=0,v=u,O=P}return}L=L||S,Q=Q||F,ee=ee||y,(S!==D||L!==te)&&(i.blendEquationSeparate(ge[S],ge[L]),D=S,te=L),(F!==W||y!==B||Q!==q||ee!==w)&&(i.blendFuncSeparate(ve[F],ve[y],ve[Q],ve[ee]),W=F,B=y,q=Q,w=ee),(f.equals(H)===!1||g!==ae)&&(i.blendColor(f.r,f.g,f.b,g),H.copy(f),ae=g),v=u,O=!1}function Le(u,S){u.side===Kt?Be(i.CULL_FACE):De(i.CULL_FACE);let F=u.side===At;S&&(F=!F),we(F),u.blending===Ns&&u.transparent===!1?Ie(Ki):Ie(u.blending,u.blendEquation,u.blendSrc,u.blendDst,u.blendEquationAlpha,u.blendSrcAlpha,u.blendDstAlpha,u.blendColor,u.blendAlpha,u.premultipliedAlpha),a.setFunc(u.depthFunc),a.setTest(u.depthTest),a.setMask(u.depthWrite),r.setMask(u.colorWrite);let y=u.stencilWrite;o.setTest(y),y&&(o.setMask(u.stencilWriteMask),o.setFunc(u.stencilFunc,u.stencilRef,u.stencilFuncMask),o.setOp(u.stencilFail,u.stencilZFail,u.stencilZPass)),Je(u.polygonOffset,u.polygonOffsetFactor,u.polygonOffsetUnits),u.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(u){I!==u&&(u?i.frontFace(i.CW):i.frontFace(i.CCW),I=u)}function Ge(u){u!==yh?(De(i.CULL_FACE),u!==j&&(u===Ul?i.cullFace(i.BACK):u===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),j=u}function Re(u){u!==se&&($&&i.lineWidth(u),se=u)}function Je(u,S,F){u?(De(i.POLYGON_OFFSET_FILL),(ue!==S||N!==F)&&(ue=S,N=F,a.getReversed()&&(S=-S,F=-F),i.polygonOffset(S,F))):Be(i.POLYGON_OFFSET_FILL)}function $e(u){u?De(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Ze(u){u===void 0&&(u=i.TEXTURE0+oe-1),ye!==u&&(i.activeTexture(u),ye=u)}function ie(u,S,F){F===void 0&&(ye===null?F=i.TEXTURE0+oe-1:F=ye);let y=ke[F];y===void 0&&(y={type:void 0,texture:void 0},ke[F]=y),(y.type!==u||y.texture!==S)&&(ye!==F&&(i.activeTexture(F),ye=F),i.bindTexture(u,S||Ve[u]),y.type=u,y.texture=S)}function dt(){let u=ke[ye];u!==void 0&&u.type!==void 0&&(i.bindTexture(u.type,null),u.type=void 0,u.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function st(){try{i.texSubImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function Z(){try{i.texStorage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function E(){try{i.texStorage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function ce(){try{i.texImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function pe(){try{i.texImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function M(u){return p[u]!==void 0?p[u]:i.getParameter(u)}function X(u,S){p[u]!==S&&(i.pixelStorei(u,S),p[u]=S)}function Y(u){xe.equals(u)===!1&&(i.scissor(u.x,u.y,u.z,u.w),xe.copy(u))}function C(u){fe.equals(u)===!1&&(i.viewport(u.x,u.y,u.z,u.w),fe.copy(u))}function T(u,S){let F=c.get(S);F===void 0&&(F=new WeakMap,c.set(S,F));let y=F.get(u);y===void 0&&(y=i.getUniformBlockIndex(S,u.name),i.uniformBlockBinding(S,y,y),F.set(u,y))}function R(u,S,F){let L=c.get(S).get(u);l[L]!==F&&(i.bindBufferBase(i.UNIFORM_BUFFER,L,F),l[L]=F)}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ye=null,ke={},d={},l={},m=new WeakMap,_=[],U=null,x=!1,v=null,D=null,W=null,B=null,te=null,q=null,w=null,H=new je(0,0,0),ae=0,O=!1,I=null,j=null,se=null,ue=null,N=null,xe.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:Be,bindFramebuffer:Ye,getBoundFramebuffer:Se,drawBuffers:Ne,useProgram:nt,setBlending:Ie,setMaterial:Le,setFlipSided:we,setCullFace:Ge,setLineWidth:Re,setPolygonOffset:Je,setScissorTest:$e,activeTexture:Ze,bindTexture:ie,unbindTexture:dt,compressedTexImage2D:We,compressedTexImage3D:Qe,texImage2D:ce,texImage3D:pe,pixelStorei:X,getParameter:M,updateUBOMapping:T,uniformBlockBinding:R,texStorage2D:Z,texStorage3D:E,texSubImage2D:Fe,texSubImage3D:st,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ke,scissor:Y,viewport:C,reset:V}}function T1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,h=new WeakMap,p=new Set,d,m=new WeakMap,_=new Set,U=new FinalizationRegistry(Z=>_.delete(Z)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(Z,E){return x?new OffscreenCanvas(Z,E):Qs("canvas")}function D(Z,E,ce){let pe=1,M=Ke(Z);if((M.width>ce||M.height>ce)&&(pe=ce/Math.max(M.width,M.height)),pe<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let X=Math.floor(pe*M.width),Y=Math.floor(pe*M.height);d===void 0&&(d=v(X,Y));let C=E?v(X,Y):d;return C.width=X,C.height=Y,C.getContext("2d").drawImage(Z,0,0,X,Y),gt("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+X+"x"+Y+")."),C}else return"data"in Z&&gt("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),Z;return Z}function W(Z){return Z.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function B(Z){i.generateMipmap(Z)}function te(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function q(Z,E,ce,pe,M,X=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Y;pe&&(Y=e.get("EXT_texture_norm16"),Y||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=E;if(E===i.RED&&(ce===i.FLOAT&&(C=i.R32F),ce===i.HALF_FLOAT&&(C=i.R16F),ce===i.UNSIGNED_BYTE&&(C=i.R8),ce===i.UNSIGNED_SHORT&&Y&&(C=Y.R16_EXT),ce===i.SHORT&&Y&&(C=Y.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ce===i.UNSIGNED_BYTE&&(C=i.R8UI),ce===i.UNSIGNED_SHORT&&(C=i.R16UI),ce===i.UNSIGNED_INT&&(C=i.R32UI),ce===i.BYTE&&(C=i.R8I),ce===i.SHORT&&(C=i.R16I),ce===i.INT&&(C=i.R32I)),E===i.RG&&(ce===i.FLOAT&&(C=i.RG32F),ce===i.HALF_FLOAT&&(C=i.RG16F),ce===i.UNSIGNED_BYTE&&(C=i.RG8),ce===i.UNSIGNED_SHORT&&Y&&(C=Y.RG16_EXT),ce===i.SHORT&&Y&&(C=Y.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ce===i.UNSIGNED_BYTE&&(C=i.RG8UI),ce===i.UNSIGNED_SHORT&&(C=i.RG16UI),ce===i.UNSIGNED_INT&&(C=i.RG32UI),ce===i.BYTE&&(C=i.RG8I),ce===i.SHORT&&(C=i.RG16I),ce===i.INT&&(C=i.RG32I)),E===i.RGB_INTEGER&&(ce===i.UNSIGNED_BYTE&&(C=i.RGB8UI),ce===i.UNSIGNED_SHORT&&(C=i.RGB16UI),ce===i.UNSIGNED_INT&&(C=i.RGB32UI),ce===i.BYTE&&(C=i.RGB8I),ce===i.SHORT&&(C=i.RGB16I),ce===i.INT&&(C=i.RGB32I)),E===i.RGBA_INTEGER&&(ce===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),ce===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),ce===i.UNSIGNED_INT&&(C=i.RGBA32UI),ce===i.BYTE&&(C=i.RGBA8I),ce===i.SHORT&&(C=i.RGBA16I),ce===i.INT&&(C=i.RGBA32I)),E===i.RGB&&(ce===i.UNSIGNED_SHORT&&Y&&(C=Y.RGB16_EXT),ce===i.SHORT&&Y&&(C=Y.RGB16_SNORM_EXT),ce===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),ce===i.UNSIGNED_INT_10F_11F_11F_REV&&(C=i.R11F_G11F_B10F)),E===i.RGBA){let T=X?$s:Rt.getTransfer(M);ce===i.FLOAT&&(C=i.RGBA32F),ce===i.HALF_FLOAT&&(C=i.RGBA16F),ce===i.UNSIGNED_BYTE&&(C=T===Vt?i.SRGB8_ALPHA8:i.RGBA8),ce===i.UNSIGNED_SHORT&&Y&&(C=Y.RGBA16_EXT),ce===i.SHORT&&Y&&(C=Y.RGBA16_SNORM_EXT),ce===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),ce===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&e.get("EXT_color_buffer_float"),C}function w(Z,E){let ce;return Z?E===null||E===Zn||E===Qi?ce=i.DEPTH24_STENCIL8:E===gn?ce=i.DEPTH32F_STENCIL8:E===Fs&&(ce=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===Qi?ce=i.DEPTH_COMPONENT24:E===gn?ce=i.DEPTH_COMPONENT32F:E===Fs&&(ce=i.DEPTH_COMPONENT16),ce}function H(Z,E){return W(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==sn&&Z.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?E.mipmaps.length:1}function ae(Z){let E=new WeakRef(Z);n.get(Z).__ref=E,_.add(E),U.register(Z,E,E)}function O(Z){let E=n.get(Z).__ref;E!==void 0&&(_.delete(E),U.unregister(E))}function I(Z){se(Z.target)}function j(Z){ue(Z.target)}function se(Z){Z.removeEventListener("dispose",I),O(Z),oe(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&p.delete(Z)}function ue(Z){Z.removeEventListener("dispose",j),O(Z),_e(Z)}function N(){for(let Z of _){let E=Z.deref();E!==void 0&&(E.isRenderTarget===!0?ue(E):se(E))}_.clear(),p.clear()}function oe(Z){let E=n.get(Z);if(E.__webglInit===void 0)return;let ce=Z.source,pe=m.get(ce);if(pe){let M=pe[E.__cacheKey];M.usedTimes--,M.usedTimes===0&&$(Z),Object.keys(pe).length===0&&m.delete(ce)}n.remove(Z)}function $(Z){let E=n.get(Z);i.deleteTexture(E.__webglTexture);let ce=Z.source,pe=m.get(ce);delete pe[E.__cacheKey],a.memory.textures--}function _e(Z){let E=n.get(Z);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ce=Z.depthTexture;if(ce&&ce.renderTarget===Z&&se(ce),Z.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(E.__webglFramebuffer[M]))for(let X=0;X<E.__webglFramebuffer[M].length;X++)i.deleteFramebuffer(E.__webglFramebuffer[M][X]);else i.deleteFramebuffer(E.__webglFramebuffer[M]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[M])}else{if(Array.isArray(E.__webglFramebuffer))for(let M=0;M<E.__webglFramebuffer.length;M++)i.deleteFramebuffer(E.__webglFramebuffer[M]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let M=0;M<E.__webglColorRenderbuffer.length;M++)E.__webglColorRenderbuffer[M]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[M]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pe=Z.textures;for(let M=0,X=pe.length;M<X;M++){let Y=n.get(pe[M]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(pe[M])}n.remove(Z)}let de=0;function ye(){de=0}function ke(){return de}function Pe(Z){de=Z}function ze(){let Z=de;return Z>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),de+=1,Z}function xe(Z){let E=[];return E.push(Z.wrapS),E.push(Z.wrapT),E.push(Z.wrapR||0),E.push(Z.magFilter),E.push(Z.minFilter),E.push(Z.anisotropy),E.push(Z.internalFormat),E.push(Z.format),E.push(Z.type),E.push(Z.generateMipmaps),E.push(Z.mipmapsAutoUpdate),E.push(Z.premultiplyAlpha),E.push(Z.flipY),E.push(Z.unpackAlignment),E.push(Z.colorSpace),E.join()}function fe(Z,E){let ce=n.get(Z);if(Z.isVideoTexture&&st(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&ce.__version!==Z.version){let pe=Z.image;if(pe===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(ce,Z,E);return}}else Z.isExternalTexture&&(ce.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture,i.TEXTURE0+E)}function Oe(Z,E){let ce=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ce.__version!==Z.version){Ie(ce,Z,E);return}else Z.isExternalTexture&&(ce.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ce.__webglTexture,i.TEXTURE0+E)}function Ve(Z,E){let ce=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ce.__version!==Z.version){Ie(ce,Z,E);return}t.bindTexture(i.TEXTURE_3D,ce.__webglTexture,i.TEXTURE0+E)}function De(Z,E){let ce=n.get(Z);if(Z.version>0&&ce.__version!==Z.version){Le(ce,Z,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture,i.TEXTURE0+E)}let Be={[ba]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Ye={[sn]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Se={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function Ne(Z,E){let ce=E.magFilter,pe=E.minFilter;if(E.type===gn&&E.format!==ii&&E.format!==oi&&e.has("OES_texture_float_linear")===!1&&((ce!==sn||pe!==sn&&pe!==Qa)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ce=sn,pe=pe!==sn&&pe!==wn&&E.mipmaps.length>0?Qa:sn),i.texParameteri(Z,i.TEXTURE_WRAP_S,Be[E.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,Be[E.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,Be[E.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,Ye[ce]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,Ye[pe]),E.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==Jl&&E.minFilter!==$i||E.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let M=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(Z,E){let ce=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,E.addEventListener("dispose",I),ae(E));let pe=E.source,M=m.get(pe);M===void 0&&(M={},m.set(pe,M));let X=xe(E);if(X!==Z.__cacheKey){M[X]===void 0&&(M[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ce=!0),M[X].usedTimes++;let Y=M[Z.__cacheKey];Y!==void 0&&(M[Z.__cacheKey].usedTimes--,Y.usedTimes===0&&$(E)),Z.__cacheKey=X,Z.__webglTexture=M[X].texture}return ce}function ge(Z,E,ce){return Math.floor(Math.floor(Z/ce)/E)}function ve(Z,E,ce,pe){let X=Z.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ce,pe,E.data);else{X.sort((V,u)=>V.start-u.start);let Y=0;for(let V=1;V<X.length;V++){let u=X[Y],S=X[V],F=u.start+u.count,y=ge(S.start,E.width,4),L=ge(u.start,E.width,4);S.start<=F+1&&y===L&&ge(S.start+S.count-1,E.width,4)===y?u.count=Math.max(u.count,S.start+S.count-u.start):(++Y,X[Y]=S)}X.length=Y+1;let C=t.getParameter(i.UNPACK_ROW_LENGTH),T=t.getParameter(i.UNPACK_SKIP_PIXELS),R=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let V=0,u=X.length;V<u;V++){let S=X[V],F=Math.floor(S.start/4),y=Math.ceil(S.count/4),L=F%E.width,Q=Math.floor(F/E.width),ee=y,f=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(i.TEXTURE_2D,0,L,Q,ee,f,ce,pe,E.data)}Z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,C),t.pixelStorei(i.UNPACK_SKIP_PIXELS,T),t.pixelStorei(i.UNPACK_SKIP_ROWS,R)}}function Ie(Z,E,ce){let pe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=i.TEXTURE_3D);let M=nt(Z,E),X=E.source;t.bindTexture(pe,Z.__webglTexture,i.TEXTURE0+ce);let Y=n.get(X);if(X.version!==Y.__version||M===!0){if(t.activeTexture(i.TEXTURE0+ce),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let f=Rt.getPrimaries(Rt.workingColorSpace),g=E.colorSpace===Mi?null:Rt.getPrimaries(E.colorSpace),P=E.colorSpace===Mi||f===g?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let T=D(E.image,!1,s.maxTextureSize);T=qe(E,T);let R=r.convert(E.format,E.colorSpace),V=r.convert(E.type),u=q(E.internalFormat,R,V,E.normalized,E.colorSpace,E.isVideoTexture);Ne(pe,E);let S,F=E.mipmaps,y=E.isVideoTexture!==!0,L=Y.__version===void 0||M===!0,Q=X.dataReady,ee=H(E,T);if(E.isDepthTexture)u=w(E.format===oi,E.type),L&&(y?t.texStorage2D(i.TEXTURE_2D,1,u,T.width,T.height):t.texImage2D(i.TEXTURE_2D,0,u,T.width,T.height,0,R,V,null));else if(E.isDataTexture)if(F.length>0){y&&L&&t.texStorage2D(i.TEXTURE_2D,ee,u,F[0].width,F[0].height);for(let f=0,g=F.length;f<g;f++)S=F[f],y?Q&&t.texSubImage2D(i.TEXTURE_2D,f,0,0,S.width,S.height,R,V,S.data):t.texImage2D(i.TEXTURE_2D,f,u,S.width,S.height,0,R,V,S.data);E.generateMipmaps=!1}else y?(L&&t.texStorage2D(i.TEXTURE_2D,ee,u,T.width,T.height),Q&&ve(E,T,R,V)):t.texImage2D(i.TEXTURE_2D,0,u,T.width,T.height,0,R,V,T.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){y&&L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,u,F[0].width,F[0].height,T.depth);for(let f=0,g=F.length;f<g;f++)if(S=F[f],E.format!==Bn)if(R!==null)if(y){if(Q)if(E.layerUpdates.size>0){let P=pc(S.width,S.height,E.format,E.type);for(let b of E.layerUpdates){let K=S.data.subarray(b*P/S.data.BYTES_PER_ELEMENT,(b+1)*P/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,f,0,0,b,S.width,S.height,1,R,K)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,f,0,0,0,S.width,S.height,T.depth,R,S.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,f,u,S.width,S.height,T.depth,0,S.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else y?Q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,f,0,0,0,S.width,S.height,T.depth,R,V,S.data):t.texImage3D(i.TEXTURE_2D_ARRAY,f,u,S.width,S.height,T.depth,0,R,V,S.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{y&&L&&t.texStorage2D(i.TEXTURE_2D,ee,u,F[0].width,F[0].height);for(let f=0,g=F.length;f<g;f++)S=F[f],E.format!==Bn?R!==null?y?Q&&t.compressedTexSubImage2D(i.TEXTURE_2D,f,0,0,S.width,S.height,R,S.data):t.compressedTexImage2D(i.TEXTURE_2D,f,u,S.width,S.height,0,S.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):y?Q&&t.texSubImage2D(i.TEXTURE_2D,f,0,0,S.width,S.height,R,V,S.data):t.texImage2D(i.TEXTURE_2D,f,u,S.width,S.height,0,R,V,S.data)}else if(E.isDataArrayTexture)if(y){if(L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,u,T.width,T.height,T.depth),Q)if(E.layerUpdates.size>0){let f=pc(T.width,T.height,E.format,E.type);for(let g of E.layerUpdates){let P=T.data.subarray(g*f/T.data.BYTES_PER_ELEMENT,(g+1)*f/T.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,g,T.width,T.height,1,R,V,P)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,R,V,T.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,u,T.width,T.height,T.depth,0,R,V,T.data);else if(E.isData3DTexture)y?(L&&t.texStorage3D(i.TEXTURE_3D,ee,u,T.width,T.height,T.depth),Q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,R,V,T.data)):t.texImage3D(i.TEXTURE_3D,0,u,T.width,T.height,T.depth,0,R,V,T.data);else if(E.isFramebufferTexture){if(L)if(y)t.texStorage2D(i.TEXTURE_2D,ee,u,T.width,T.height);else{let f=T.width,g=T.height;for(let P=0;P<ee;P++)t.texImage2D(i.TEXTURE_2D,P,u,f,g,0,R,V,null),f>>=1,g>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let f=i.canvas;if(f.getAttribute("content")!=="drawable"&&f.setAttribute("content","drawable"),T.hasAttribute("drawable")||T.setAttribute("drawable",""),T.parentNode!==f){f.appendChild(T),p.add(E),f.onpaint=K=>{let J=K.changedElements;for(let re of p)J.includes(re.image)&&(re.needsUpdate=!0)},f.requestPaint();return}let g;try{g=f.getElementImageDefaultSize(T)}catch(K){if(K.name!=="InvalidStateError")throw K;f.requestPaint();return}let P=Math.ceil(g.width),b=Math.ceil(g.height);if(P===0||b===0)return;(L||Z.__width!==P||Z.__height!==b)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,P,b,0,i.RGBA,i.UNSIGNED_BYTE,null),Z.__width=P,Z.__height=b),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,T,{width:P,height:b}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(F.length>0){if(y&&L){let f=Ke(F[0]);t.texStorage2D(i.TEXTURE_2D,ee,u,f.width,f.height)}for(let f=0,g=F.length;f<g;f++)S=F[f],y?Q&&t.texSubImage2D(i.TEXTURE_2D,f,0,0,R,V,S):t.texImage2D(i.TEXTURE_2D,f,u,R,V,S);E.generateMipmaps=!1}else if(y){if(L){let f=Ke(T);t.texStorage2D(i.TEXTURE_2D,ee,u,f.width,f.height)}Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,R,V,T)}else t.texImage2D(i.TEXTURE_2D,0,u,R,V,T);W(E)&&E.mipmapsAutoUpdate===!0&&B(pe),Y.__version=X.version,E.onUpdate&&E.onUpdate(E)}Z.__version=E.version}function Le(Z,E,ce){if(E.image.length!==6)return;let pe=nt(Z,E),M=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+ce);let X=n.get(M);if(M.version!==X.__version||pe===!0){t.activeTexture(i.TEXTURE0+ce);let Y=Rt.getPrimaries(Rt.workingColorSpace),C=E.colorSpace===Mi?null:Rt.getPrimaries(E.colorSpace),T=E.colorSpace===Mi||Y===C?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let R=E.isCompressedTexture||E.image[0].isCompressedTexture,V=E.image[0]&&E.image[0].isDataTexture,u=[];for(let b=0;b<6;b++)!R&&!V?u[b]=D(E.image[b],!0,s.maxCubemapSize):u[b]=V?E.image[b].image:E.image[b],u[b]=qe(E,u[b]);let S=u[0],F=r.convert(E.format,E.colorSpace),y=r.convert(E.type),L=q(E.internalFormat,F,y,E.normalized,E.colorSpace),Q=E.isVideoTexture!==!0,ee=X.__version===void 0||pe===!0,f=M.dataReady,g=H(E,S);Ne(i.TEXTURE_CUBE_MAP,E);let P;if(E.isDepthTexture){if(L=w(E.format===oi,E.type),ee)if(Q)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,L,S.width,S.height);else for(let b=0;b<6;b++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,L,S.width,S.height,0,F,y,null)}else if(R){Q&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,g,L,S.width,S.height);for(let b=0;b<6;b++){P=u[b].mipmaps;for(let K=0;K<P.length;K++){let J=P[K];E.format!==Bn?F!==null?Q?f&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K,0,0,J.width,J.height,F,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K,L,J.width,J.height,0,J.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?f&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K,0,0,J.width,J.height,F,y,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K,L,J.width,J.height,0,F,y,J.data)}}}else{if(P=E.mipmaps,Q&&ee){P.length>0&&g++;let b=Ke(u[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,g,L,b.width,b.height)}for(let b=0;b<6;b++)if(V){Q?f&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,u[b].width,u[b].height,F,y,u[b].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,L,u[b].width,u[b].height,0,F,y,u[b].data);for(let K=0;K<P.length;K++){let re=P[K].image[b].image;Q?f&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K+1,0,0,re.width,re.height,F,y,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K+1,L,re.width,re.height,0,F,y,re.data)}}else{Q?f&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,F,y,u[b]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,L,F,y,u[b]);for(let K=0;K<P.length;K++){let J=P[K];Q?f&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K+1,0,0,F,y,J.image[b]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,K+1,L,F,y,J.image[b])}}}W(E)&&E.mipmapsAutoUpdate===!0&&B(i.TEXTURE_CUBE_MAP),X.__version=M.version,E.onUpdate&&E.onUpdate(E)}Z.__version=E.version}function we(Z,E,ce,pe,M,X){let Y=r.convert(ce.format,ce.colorSpace),C=r.convert(ce.type),T=q(ce.internalFormat,Y,C,ce.normalized,ce.colorSpace),R=n.get(E),V=n.get(ce);if(V.__renderTarget=E,!R.__hasExternalTextures){let u=Math.max(1,E.width>>X),S=Math.max(1,E.height>>X);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?t.texImage3D(M,X,T,u,S,E.depth,0,Y,C,null):t.texImage2D(M,X,T,u,S,0,Y,C,null)}t.bindFramebuffer(i.FRAMEBUFFER,Z),Fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,M,V.__webglTexture,0,Qe(E)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,M,V.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(Z,E,ce){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),E.depthBuffer){let pe=E.depthTexture,M=pe&&pe.isDepthTexture?pe.type:null,X=w(E.stencilBuffer,M),Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(E),X,E.width,E.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(E),X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Z)}else{let pe=E.textures;for(let M=0;M<pe.length;M++){let X=pe[M],Y=r.convert(X.format,X.colorSpace),C=r.convert(X.type),T=q(X.internalFormat,Y,C,X.normalized,X.colorSpace);Fe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(E),T,E.width,E.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(E),T,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,T,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(Z,E,ce){let pe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,Z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let M=n.get(E.depthTexture);M.__renderTarget=E;let X=pe?E.depthTexture.image[0]:E.depthTexture.image;(!M.__webglTexture||X.width!==E.width||X.height!==E.height)&&(X.width=E.width,X.height=E.height,E.depthTexture.needsUpdate=!0),pe?De(E.depthTexture,0):fe(E.depthTexture,0);let Y=M.__webglTexture,C=Qe(E),T=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ce:i.TEXTURE_2D,R=E.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ii)Fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,T,Y,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,R,T,Y,0);else if(E.depthTexture.format===oi)Fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,T,Y,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,R,T,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(Z){let E=n.get(Z),ce=Z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==Z.depthTexture){let pe=Z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let M=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",M)};pe.addEventListener("dispose",M),E.__depthDisposeCallback=M}E.__boundDepthTexture=pe}if(Z.depthTexture&&!E.__autoAllocateDepthBuffer)if(ce)for(let pe=0;pe<6;pe++)Re(E.__webglFramebuffer[pe],Z,pe);else Z.texture.mipmaps.length>0?Re(E.__webglFramebuffer[0],Z,0):Re(E.__webglFramebuffer,Z,0);else if(ce){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ge(E.__webglDepthbuffer[pe],Z,!1);else{let M=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,X)}}else if(Z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ge(E.__webglDepthbuffer,Z,!1);else{let M=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(Z,E,ce){let pe=n.get(Z);E!==void 0&&we(pe.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ce!==void 0&&Je(Z)}function Ze(Z){let E=Z.texture,ce=n.get(Z),pe=n.get(E);Z.addEventListener("dispose",j),ae(Z);let M=Z.textures,X=Z.isWebGLCubeRenderTarget===!0,Y=M.length>1;if(Y||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=E.version,a.memory.textures++),X){ce.__webglFramebuffer=[];for(let C=0;C<6;C++)if(E.mipmaps.length>0){ce.__webglFramebuffer[C]=[];for(let T=0;T<E.mipmaps.length;T++)ce.__webglFramebuffer[C][T]=i.createFramebuffer()}else ce.__webglFramebuffer[C]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ce.__webglFramebuffer=[];for(let C=0;C<E.mipmaps.length;C++)ce.__webglFramebuffer[C]=i.createFramebuffer()}else ce.__webglFramebuffer=i.createFramebuffer();if(Y)for(let C=0,T=M.length;C<T;C++){let R=n.get(M[C]);R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture(),a.memory.textures++)}if(Z.samples>0&&Fe(Z)===!1){ce.__webglMultisampledFramebuffer=i.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let C=0;C<M.length;C++){let T=M[C];ce.__webglColorRenderbuffer[C]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ce.__webglColorRenderbuffer[C]);let R=r.convert(T.format,T.colorSpace),V=r.convert(T.type),u=q(T.internalFormat,R,V,T.normalized,T.colorSpace,Z.isXRRenderTarget===!0),S=Qe(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,S,u,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+C,i.RENDERBUFFER,ce.__webglColorRenderbuffer[C])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(ce.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(ce.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,E);for(let C=0;C<6;C++)if(E.mipmaps.length>0)for(let T=0;T<E.mipmaps.length;T++)we(ce.__webglFramebuffer[C][T],Z,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,T);else we(ce.__webglFramebuffer[C],Z,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);W(E)?B(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Y){for(let C=0,T=M.length;C<T;C++){let R=M[C],V=n.get(R),u=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(u=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(u,V.__webglTexture),Ne(u,R),we(ce.__webglFramebuffer,Z,R,i.COLOR_ATTACHMENT0+C,u,0),W(R)&&B(u)}t.unbindTexture()}else{let C=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(C=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,pe.__webglTexture),Ne(C,E),E.mipmaps.length>0)for(let T=0;T<E.mipmaps.length;T++)we(ce.__webglFramebuffer[T],Z,E,i.COLOR_ATTACHMENT0,C,T);else we(ce.__webglFramebuffer,Z,E,i.COLOR_ATTACHMENT0,C,0);W(E)?B(C):E.mipmaps.length>0&&i.texParameteri(C,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}Z.depthBuffer&&Je(Z)}function ie(Z){let E=Z.textures;for(let ce=0,pe=E.length;ce<pe;ce++){let M=E[ce];if(W(M)&&M.mipmapsAutoUpdate===!0){let X=te(Z),Y=n.get(M).__webglTexture;t.bindTexture(X,Y),B(X),t.unbindTexture()}}}let dt=[];function We(Z){if(Z.samples>0){if(Fe(Z)===!1){let E=Z.textures,ce=Z.width,pe=Z.height,M=i.COLOR_BUFFER_BIT,X=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(Z),C=E.length>1;if(C)for(let R=0;R<E.length;R++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let R=0;R<E.length;R++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),C){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[R]);let V=n.get(E[R]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,ce,pe,0,0,ce,pe,M,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+R),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&dt.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),C)for(let R=0;R<E.length;R++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,Y.__webglColorRenderbuffer[R]);let V=n.get(E[R]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let E=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Qe(Z){return Math.min(s.maxSamples,Z.samples)}function Fe(Z){let E=n.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function st(Z){let E=a.render.frame;h.get(Z)!==E&&(h.set(Z,E),Z.update())}function qe(Z,E){let ce=Z.colorSpace,pe=Z.format,M=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||ce!==js&&ce!==Mi&&(Rt.getTransfer(ce)===Vt?(pe!==Bn||M!==Rn)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",ce)),E}function Ke(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ye,this.getTextureUnits=ke,this.setTextureUnits=Pe,this.setTexture2D=fe,this.setTexture2DArray=Oe,this.setTexture3D=Ve,this.setTextureCube=De,this.rebindTextures=$e,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Fe,this.dispose=N}function w1(i,e){function t(n,s=Mi){let r,a=Rt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===Bn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Jt)return i.RED;if(n===io)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===br||n===Sr||n===Tr||n===wr)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===Er||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===bo||n===So||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Fo||n===Ar||n===Uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:E1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,_=null,U=typeof XRWebGLBinding<"u",x=new Tc,v={},D=t.getContextAttributes(),W=null,B=null,te=[],q=[],w=new Xe,H=null,ae=null,O=new Pt;O.viewport=new Xt;let I=new Pt;I.viewport=new Xt;let j=[O,I],se=new $a,ue=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xe){let fe=te[xe];return fe===void 0&&(fe=new ws,te[xe]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(xe){let fe=te[xe];return fe===void 0&&(fe=new ws,te[xe]=fe),fe.getGripSpace()},this.getHand=function(xe){let fe=te[xe];return fe===void 0&&(fe=new ws,te[xe]=fe),fe.getHandSpace()};function oe(xe){let fe=q.indexOf(xe.inputSource);if(fe===-1)return;let Oe=te[fe];Oe!==void 0&&(Oe.update(xe.inputSource,xe.frame,c||a),Oe.dispatchEvent({type:xe.type,data:xe.inputSource}))}function $(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",_e);for(let xe=0;xe<te.length;xe++){let fe=q[xe];fe!==null&&(q[xe]=null,te[xe].disconnect(fe))}ue=null,N=null,x.reset();for(let xe in v)delete v[xe];if(e.setRenderTarget(W),m=null,d=null,p=null,s=null,B=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(w.width,w.height,!1),ae!==null){let xe=ae.camera;xe.fov=ae.fov,xe.zoom=ae.zoom,xe.updateProjectionMatrix(),ae=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xe){r=xe,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xe){o=xe,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(xe){c=xe},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&U&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(xe){if(s=xe,s!==null){if(W=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",$),s.addEventListener("inputsourceschange",_e),D.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(w),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ve=null,De=null;D.depth&&(De=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=D.stencil?oi:ii,Ve=D.stencil?Qi:Zn);let Be={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),B=new Dn(d.textureWidth,d.textureHeight,{format:Bn,type:Rn,depthTexture:new yi(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Oe={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),B=new Dn(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function _e(xe){for(let fe=0;fe<xe.removed.length;fe++){let Oe=xe.removed[fe],Ve=q.indexOf(Oe);Ve>=0&&(q[Ve]=null,te[Ve].disconnect(Oe))}for(let fe=0;fe<xe.added.length;fe++){let Oe=xe.added[fe],Ve=q.indexOf(Oe);if(Ve===-1){for(let Be=0;Be<te.length;Be++)if(Be>=q.length){q.push(Oe),Ve=Be;break}else if(q[Be]===null){q[Be]=Oe,Ve=Be;break}if(Ve===-1)break}let De=te[Ve];De&&De.connect(Oe)}}function de(xe,fe){fe===null?xe.matrixWorld.copy(xe.matrix):xe.matrixWorld.multiplyMatrices(fe.matrixWorld,xe.matrix),xe.matrixWorldInverse.copy(xe.matrixWorld).invert()}this.updateCamera=function(xe){if(s===null)return;let fe=xe.near,Oe=xe.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Oe=x.depthFar)),se.near=I.near=O.near=fe,se.far=I.far=O.far=Oe,(ue!==se.near||N!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),ue=se.near,N=se.far),se.layers.mask=xe.layers.mask|6,O.layers.mask=se.layers.mask&-5,I.layers.mask=se.layers.mask&-3;let Ve=xe.parent,De=se.cameras;de(se,Ve);for(let Be=0;Be<De.length;Be++)de(De[Be],Ve);se.projectionMatrix.copy(O.projectionMatrix),se.projectionMatrixInverse.copy(O.projectionMatrixInverse),ae===null&&xe.isPerspectiveCamera&&(ae={camera:xe,fov:xe.fov,zoom:xe.zoom}),ye(xe,se,Ve)};function ye(xe,fe,Oe){Oe===null?xe.matrix.copy(fe.matrixWorld):(xe.matrix.copy(Oe.matrixWorld),xe.matrix.invert(),xe.matrix.multiply(fe.matrixWorld)),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.updateMatrixWorld(!0),xe.projectionMatrix.copy(fe.projectionMatrix),xe.projectionMatrixInverse.copy(fe.projectionMatrixInverse),xe.isPerspectiveCamera&&(xe.fov=bs*2*Math.atan(1/xe.projectionMatrix.elements[5]),xe.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(xe){l=xe,d!==null&&(d.fixedFoveation=xe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=xe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(se)},this.getCameraTexture=function(xe){return v[xe]};let ke=null;function Pe(xe,fe){if(h=fe.getViewerPose(c||a),_=fe,h!==null){let Oe=h.views;m!==null&&(e.setRenderTargetFramebuffer(B,m.framebuffer),e.setRenderTarget(B));let Ve=!1;Oe.length!==se.cameras.length&&(se.cameras.length=0,Ve=!0);for(let Se=0;Se<Oe.length;Se++){let Ne=Oe[Se],nt=null;if(m!==null)nt=m.getViewport(Ne);else{let ve=p.getViewSubImage(d,Ne);nt=ve.viewport,Se===0&&(e.setRenderTargetTextures(B,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(B))}let ge=j[Se];ge===void 0&&(ge=new Pt,ge.layers.enable(Se),ge.viewport=new Xt,j[Se]=ge),ge.matrix.fromArray(Ne.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ne.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(nt.x,nt.y,nt.width,nt.height),Se===0&&(se.matrix.copy(ge.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),Ve===!0&&se.cameras.push(ge)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&U){p=n.getBinding();let Se=p.getDepthInformation(Oe[0]);Se&&Se.isValid&&Se.texture&&x.init(Se,s.renderState)}if(De&&De.includes("camera-access")&&U){e.state.unbindTexture(),p=n.getBinding();for(let Se=0;Se<Oe.length;Se++){let Ne=Oe[Se].camera;if(Ne){let nt=v[Ne];nt||(nt=new sr,v[Ne]=nt);let ge=p.getCameraImage(Ne);nt.sourceTexture=ge}}}}for(let Oe=0;Oe<te.length;Oe++){let Ve=q[Oe],De=te[Oe];Ve!==null&&De!==void 0&&De.update(Ve,fe,c||a)}ke&&ke(xe,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}let ze=new Du;ze.setAnimationLoop(Pe),this.setAnimationLoop=function(xe){ke=xe},this.dispose=function(){}}},C1=new xt,Hu=new Mt;Hu.set(-1,0,0,0,1,0,0,0,1);function R1(i,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,uc(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,D,W,B){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),p(x,v)):v.isMeshPhongMaterial?(r(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),d(x,v),v.isMeshPhysicalMaterial&&m(x,v,B)):v.isMeshMatcapMaterial?(r(x,v),_(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),U(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&o(x,v)):v.isPointsMaterial?l(x,v,D,W):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===At&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===At&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let D=e.get(v),W=D.envMap,B=D.envMapRotation;W&&(x.envMap.value=W,x.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(B)).transpose(),W.isCubeTexture&&W.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hu),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function o(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,D,W){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*D,x.scale.value=W*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function p(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function d(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function m(x,v,D){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===At&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,v){v.matcap&&(x.matcap.value=v.matcap)}function U(x,v){let D=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,e,t,n){let s={},r={};function a(D,W){let B=W.program;n.uniformBlockBinding(D,B,s[D.id])}function o(D,W){let B=s[D.id];B===void 0&&(_(D),B=l(D),s[D.id]=B,D.addEventListener("dispose",x));let te=W.program;n.updateUBOMapping(D,te);let q=e.render.frame;r[D.id]!==q&&(c(D),r[D.id]=q)}function l(D){let W=i.createBuffer(),B=D.__size,te=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,W),i.bufferData(i.UNIFORM_BUFFER,B,te),i.bindBuffer(i.UNIFORM_BUFFER,null),W}function c(D){let W=s[D.id],B=D.uniforms,te=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,W);for(let q=0,w=B.length;q<w;q++){let H=B[q];if(Array.isArray(H))for(let ae=0,O=H.length;ae<O;ae++)h(H[ae],q,ae,te);else h(H,q,0,te)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(D,W,B,te){if(d(D,W,B,te)===!0){let q=D.__offset,w=D.value;if(Array.isArray(w)){let H=0;for(let ae=0;ae<w.length;ae++){let O=w[ae],I=U(O,!0);p(O,D.__data,H),H+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(w,D.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,q,D.__data)}}function p(D,W,B){typeof D=="number"||typeof D=="boolean"?W[B]=D:D.isMatrix3?(W[B]=D.elements[0],W[B+1]=D.elements[1],W[B+2]=D.elements[2],W[B+3]=0,W[B+4]=D.elements[3],W[B+5]=D.elements[4],W[B+6]=D.elements[5],W[B+7]=0,W[B+8]=D.elements[6],W[B+9]=D.elements[7],W[B+10]=D.elements[8],W[B+11]=0):ArrayBuffer.isView(D)?W.set(D.subarray(0,W.length-B),B):D.toArray(W,B)}function d(D,W,B,te){let q=D.value,w=W+"_"+B;if(Array.isArray(q)){te[w]===void 0&&(te[w]=[]);let H=te[w],ae=!1;for(let O=0;O<q.length;O++)m(q[O],H,O)===!0&&(ae=!0);return ae}return m(q,te,w)}function m(D,W,B){if(W[B]===void 0)return typeof D=="number"||typeof D=="boolean"?W[B]=D:ArrayBuffer.isView(D)?W[B]=D.slice():W[B]=D.clone(),!0;{let te=W[B];if(typeof D=="number"||typeof D=="boolean"){if(te!==D)return W[B]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(te.equals(D)===!1)return te.copy(D),!0}}return!1}function _(D){let W=D.uniforms,B=0,te=16;for(let w=0,H=W.length;w<H;w++){let ae=Array.isArray(W[w])?W[w]:[W[w]];for(let O=0,I=ae.length;O<I;O++){let j=ae[O],se=Array.isArray(j.value)?j.value:[j.value],ue=Array.isArray(W[w])||Array.isArray(j.value),N=B;for(let $=0,_e=se.length;$<_e;$++){let de=se[$],ye=U(de,ue),ke=B%te,Pe=ke%ye.boundary,ze=ke+Pe;B+=Pe,ze!==0&&te-ze<ye.storage&&(B+=te-ze),$===0&&(N=B),B+=ye.storage}let oe=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new oe((B-N)/Float32Array.BYTES_PER_ELEMENT),j.__offset=N}}let q=B%te;return q>0&&(B+=te-q),D.__size=B,D.__cache={},this}function U(D,W){let B={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(B.boundary=4,B.storage=4):D.isVector2?(B.boundary=8,B.storage=8):D.isVector3||D.isColor?(B.boundary=16,B.storage=12):D.isVector4?(B.boundary=16,B.storage=16):D.isMatrix3?(B.boundary=16,B.storage=48):D.isMatrix4?(B.boundary=16,B.storage=64):D.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(B.boundary=16,B.storage=D.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",D),W===!0&&(B.boundary=16,B.storage=Math.ceil(B.storage/16)*16),B}function x(D){let W=D.target;W.removeEventListener("dispose",x),i.deleteBuffer(s[W.id]),delete s[W.id],delete r[W.id]}function v(){for(let D in s)i.deleteBuffer(s[D]);s={},r={}}return{bind:a,update:o,dispose:v}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function L1(){return li===null&&(li=new Ht(I1,16,16,ki,Kn),li.name="DFG_LUT",li.minFilter=wn,li.magFilter=wn,li.wrapS=ei,li.wrapT=ei,li.generateMipmaps=!1,li.needsUpdate=!0),li}var tn=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Rn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let U=m,x=new Set([ro,so,io]),v=new Set([Rn,Zn,Fs,Qi,to,no]),D=new Uint32Array(4),W=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},te=null,q=null,w=[],H=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,I=!1,j=null,se=null,ue=null,N=null;this._outputColorSpace=Dt;let oe=0,$=0,_e=null,de=-1,ye=null,ke=new Xt,Pe=new Xt,ze=null,xe=new je(0),fe=0,Oe=t.width,Ve=t.height,De=1,Be=null,Ye=null,Se=new Xt(0,0,Oe,Ve),Ne=new Xt(0,0,Oe,Ve),nt=!1,ge=new Ci,ve=new Ca,Ie=!1,Le=!1,we=new xt,Ge=new le,Re=new Xt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Ze(){return _e===null?De:1}let ie=n;function dt(z,me){return t.getContext(z,me)}let We,Qe,Fe,st,qe,Ke,Z,E,ce,pe,M,X,Y,C,T,R,V,u,S,F,y,L,Q;try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",g,!1),t.addEventListener("webglcontextrestored",P,!1),t.addEventListener("webglcontextcreationerror",b,!1),ie===null){let me="webgl2";if(ie=dt(me,z),ie===null)throw dt(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(z){throw t.removeEventListener("webglcontextlost",g,!1),t.removeEventListener("webglcontextrestored",P,!1),t.removeEventListener("webglcontextcreationerror",b,!1),_t("WebGLRenderer: "+z.message),z}function ee(){We=new H0(ie),We.init(),y=new w1(ie,We),Qe=new L0(ie,We,e,y),Fe=new S1(ie,We),Qe.reversedDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),se=ie.createFramebuffer(),ue=ie.createFramebuffer(),N=ie.createFramebuffer(),st=new q0(ie),qe=new c1,Ke=new T1(ie,We,Fe,qe,Qe,y,st),Z=new V0(O),E=new Xd(ie),L=new P0(ie,E),ce=new W0(ie,E,st,L),pe=new Z0(ie,ce,E,L,st),u=new Y0(ie,Qe,Ke),T=new D0(qe),M=new l1(O,Z,We,Qe,L,T),X=new R1(O,qe),Y=new u1,C=new _1(We),V=new R0(O,Z,Fe,pe,_,l),R=new b1(O,pe,Qe),Q=new P1(ie,st,Qe,Fe),S=new I0(ie,We,st),F=new X0(ie,We,st),st.programs=M.programs,O.capabilities=Qe,O.extensions=We,O.properties=qe,O.renderLists=Y,O.shadowMap=R,O.state=Fe,O.info=st}U!==Rn&&(ae=new J0(U,t.width,t.height,o,s,r));let f=new wc(O,ie);this.xr=f,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){let z=We.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=We.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(z){z===void 0||z===De||(De=z,this.setSize(Oe,Ve,!1))},this.getSize=function(z){return z.set(Oe,Ve)},this.setSize=function(z,me,Ce=!0){if(f.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=z,Ve=me,t.width=Math.floor(z*De),t.height=Math.floor(me*De),Ce===!0&&(t.style.width=z+"px",t.style.height=me+"px"),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,z,me)},this.getDrawingBufferSize=function(z){return z.set(Oe*De,Ve*De).floor()},this.setDrawingBufferSize=function(z,me,Ce){Oe=z,Ve=me,De=Ce,t.width=Math.floor(z*Ce),t.height=Math.floor(me*Ce),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,z,me)},this.setEffects=function(z){if(U===Rn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let me=0;me<z.length;me++)if(z[me].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ae.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(ke)},this.getViewport=function(z){return z.copy(Se)},this.setViewport=function(z,me,Ce,Me){z.isVector4?Se.set(z.x,z.y,z.z,z.w):Se.set(z,me,Ce,Me),Fe.viewport(ke.copy(Se).multiplyScalar(Ze()).round())},this.getScissor=function(z){return z.copy(Ne)},this.setScissor=function(z,me,Ce,Me){z.isVector4?Ne.set(z.x,z.y,z.z,z.w):Ne.set(z,me,Ce,Me),Fe.scissor(Pe.copy(Ne).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(z){Fe.setScissorTest(nt=z)},this.setOpaqueSort=function(z){Be=z},this.setTransparentSort=function(z){Ye=z},this.getClearColor=function(z){return z.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(z=!0,me=!0,Ce=!0){let Me=0;if(z){let be=!1;if(_e!==null){let et=_e.texture.format;be=x.has(et)}if(be){let et=_e.texture.type,ct=v.has(et),tt=V.getClearColor(),ot=V.getClearAlpha(),mt=tt.r,vt=tt.g,Ct=tt.b;ct?(D[0]=mt,D[1]=vt,D[2]=Ct,D[3]=ot,ie.clearBufferuiv(ie.COLOR,0,D)):(W[0]=mt,W[1]=vt,W[2]=Ct,W[3]=ot,ie.clearBufferiv(ie.COLOR,0,W))}else Me|=ie.COLOR_BUFFER_BIT}me&&(Me|=ie.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ce&&(Me|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Me!==0&&ie.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),j=z},this.dispose=function(){t.removeEventListener("webglcontextlost",g,!1),t.removeEventListener("webglcontextrestored",P,!1),t.removeEventListener("webglcontextcreationerror",b,!1),ae!==null&&ae.dispose(),V.dispose(),Y.dispose(),C.dispose(),Ke.dispose(),qe.dispose(),Z.dispose(),pe.dispose(),ce.dispose(),L.dispose(),Q.dispose(),M.dispose(),f.dispose(),f.removeEventListener("sessionstart",ne),f.removeEventListener("sessionend",he),Te.stop()};function g(z){z.preventDefault(),oc("WebGLRenderer: Context Lost."),I=!0}function P(){oc("WebGLRenderer: Context Restored."),I=!1;let z=st.autoReset,me=R.enabled,Ce=R.autoUpdate,Me=R.needsUpdate,be=R.type;ee(),st.autoReset=z,R.enabled=me,R.autoUpdate=Ce,R.needsUpdate=Me,R.type=be}function b(z){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function K(z){let me=z.target;me.removeEventListener("dispose",K),J(me)}function J(z){re(z),qe.remove(z)}function re(z){let me=qe.get(z).programs;me!==void 0&&(me.forEach(function(Ce){M.releaseProgram(Ce)}),(z.isShaderMaterial||z.isNodeMaterial)&&M.releaseShaderCache(z))}this.renderBufferDirect=function(z,me,Ce,Me,be,et){me===null&&(me=Je);let ct=be.isMesh&&be.matrixWorld.determinantAffine()<0,tt=ff(z,me,Ce,Me,be);Fe.setMaterial(Me,ct);let ot=Ce.index,mt=1;if(Me.wireframe===!0){if(ot=ce.getWireframeAttribute(Ce),ot===void 0)return;mt=2}let vt=Ce.drawRange,Ct=Ce.attributes.position,ut=vt.start*mt,Et=(vt.start+vt.count)*mt;et!==null&&(ut=Math.max(ut,et.start*mt),Et=Math.min(Et,(et.start+et.count)*mt)),ot!==null?(ut=Math.max(ut,0),Et=Math.min(Et,ot.count)):Ct!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,Ct.count));let an=Et-ut;if(an<0||an===1/0)return;L.setup(be,Me,tt,Ce,ot);let Yt,Wt=S;if(ot!==null&&(Yt=E.get(ot),Wt=F,Wt.setIndex(Yt)),be.isMesh)Me.wireframe===!0?(Fe.setLineWidth(Me.wireframeLinewidth*Ze()),Wt.setMode(ie.LINES)):Wt.setMode(ie.TRIANGLES);else if(be.isLine){let _n=Me.linewidth;_n===void 0&&(_n=1),Fe.setLineWidth(_n*Ze()),be.isLineSegments?Wt.setMode(ie.LINES):be.isLineLoop?Wt.setMode(ie.LINE_LOOP):Wt.setMode(ie.LINE_STRIP)}else be.isPoints?Wt.setMode(ie.POINTS):be.isSprite&&Wt.setMode(ie.TRIANGLES);if(be.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Wt.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else{let _n=be._multiDrawStarts,ht=be._multiDrawCounts,Sn=be._multiDrawCount,Bt=ot?E.get(ot).bytesPerElement:1,zi=qe.get(Me).currentProgram.getUniforms();for(let xn=0;xn<Sn;xn++)zi.setValue(ie,"_gl_DrawID",xn),Wt.render(_n[xn]/Bt,ht[xn])}else if(be.isInstancedMesh)Wt.renderInstances(ut,an,be.count);else if(Ce.isInstancedBufferGeometry){let _n=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,ht=Math.min(Ce.instanceCount,_n);Wt.renderInstances(ut,an,ht)}else Wt.render(ut,an)};function G(z,me,Ce,Me){j!==null&&z.isNodeMaterial&&j.setObject(Me,z),Ie===!0&&T.setState(z,Ce,!1),z.transparent===!0&&z.side===Kt&&z.forceSinglePass===!1?(z.side=At,z.needsUpdate=!0,It(z,me,Me),z.side=Bi,z.needsUpdate=!0,It(z,me,Me),z.side=Kt):It(z,me,Me)}this.compile=function(z,me,Ce=null){Ce===null&&(Ce=z),j!==null&&j.renderStart(z,me,Ce),q=C.get(Ce),q.init(me),H.push(q),Ce.traverseVisible(function(be){be.isLight&&be.layers.test(me.layers)&&(q.pushLight(be),be.castShadow&&q.pushShadow(be))}),z!==Ce&&z.traverseVisible(function(be){be.isLight&&be.layers.test(me.layers)&&(q.pushLight(be),be.castShadow&&q.pushShadow(be))}),q.setupLights(),j!==null&&j.updateLights(q.state.lightsArray),Le=this.localClippingEnabled,Ie=T.init(this.clippingPlanes,Le),Ie===!0&&T.setGlobalState(this.clippingPlanes,me),j!==null&&R.render(q.state.shadowsArray,Ce,me);let Me=new Set;return z.traverse(function(be){if(!(be.isMesh||be.isPoints||be.isLine||be.isSprite))return;let et=be.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){let tt=et[ct];G(tt,Ce,me,be),Me.add(tt)}else G(et,Ce,me,be),Me.add(et)}),q=H.pop(),j!==null&&j.renderEnd(),Me},this.compileAsync=function(z,me,Ce=null){let Me=this.compile(z,me,Ce);return new Promise(be=>{function et(){if(Me.forEach(function(ct){let ot=qe.get(ct).currentProgram;(ot===void 0||ot.isReady())&&Me.delete(ct)}),Me.size===0){be(z);return}setTimeout(et,10)}We.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let A=null;function k(z){A&&A(z)}function ne(){Te.stop()}function he(){Te.start()}let Te=new Du;Te.setAnimationLoop(k),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(z){A=z,f.setAnimationLoop(z),z===null?Te.stop():Te.start()},f.addEventListener("sessionstart",ne),f.addEventListener("sessionend",he),this.render=function(z,me){if(me!==void 0&&me.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;j!==null&&j.renderStart(z,me);let Ce=f.enabled===!0&&f.isPresenting===!0,Me=ae!==null&&(_e===null||Ce)&&ae.begin(O,_e);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),f.enabled===!0&&f.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(f.cameraAutoUpdate===!0&&f.updateCamera(me),me=f.getCamera()),z.isScene===!0&&z.onBeforeRender(O,z,me,_e),q=C.get(z,H.length),q.init(me),q.state.textureUnits=Ke.getTextureUnits(),H.push(q),we.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?ve.setFromArrayCamera(me):ge.setFromProjectionMatrix(we,kn,me.reversedDepth),Le=this.localClippingEnabled,Ie=T.init(this.clippingPlanes,Le),te=Y.get(z,w.length),te.init(),w.push(te),this.info.render.frame++,f.enabled===!0&&f.isPresenting===!0){let ct=O.xr.getDepthSensingMesh();ct!==null&&Ue(ct,me,-1/0,O.sortObjects)}Ue(z,me,0,O.sortObjects),te.finish(),j!==null&&j.updateLights(q.state.lightsArray),O.sortObjects===!0&&te.sort(Be,Ye),$e=f.enabled===!1||f.isPresenting===!1||f.hasDepthSensing()===!1,$e&&V.addToRenderList(te,z),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&T.beginShadows();let be=q.state.shadowsArray;if(R.render(be,z,me),Ie===!0&&T.endShadows(),(Me&&ae.hasRenderPass())===!1){let ct=te.opaque,tt=te.transmissive;if(q.setupLights(),me.isArrayCamera){let ot=me.cameras;if(tt.length>0)for(let mt=0,vt=ot.length;mt<vt;mt++){let Ct=ot[mt];Ee(ct,tt,z,Ct)}$e&&V.render(z);for(let mt=0,vt=ot.length;mt<vt;mt++){let Ct=ot[mt];Ae(te,z,Ct,Ct.viewport)}}else tt.length>0&&Ee(ct,tt,z,me),$e&&V.render(z),Ae(te,z,me)}_e!==null&&$===0&&(Ke.updateMultisampleRenderTarget(_e),Ke.updateRenderTargetMipmap(_e)),Me&&ae.end(O),z.isScene===!0&&z.onAfterRender(O,z,me),L.resetDefaultState(),de=-1,ye=null,H.pop(),H.length>0?(q=H[H.length-1],Ke.setTextureUnits(q.state.textureUnits),Ie===!0&&T.setGlobalState(O.clippingPlanes,q.state.camera)):q=null,w.pop(),w.length>0?te=w[w.length-1]:te=null,j!==null&&j.renderEnd()};function Ue(z,me,Ce,Me){if(z.visible===!1)return;if(z.layers.test(me.layers)){if(z.isGroup)Ce=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(me);else if(z.isLight)q.pushLight(z),z.castShadow&&q.pushShadow(z);else if(z.isSprite){let ct=me.isArrayCamera?ve:ge;if(!z.frustumCulled||z.intersectsFrustum(ct)){Me&&Re.setFromMatrixPosition(z.matrixWorld).applyMatrix4(we);let tt=pe.update(z),ot=z.material;ot.visible&&te.push(z,tt,ot,Ce,Re.z,null,me)}}else if(z.isMesh||z.isLine||z.isPoints){let ct=me.isArrayCamera?ve:ge;if(!z.frustumCulled||z.intersectsFrustum(ct)){let tt=pe.update(z),ot=z.material;if(Me&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Re.copy(z.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),Re.copy(tt.boundingSphere.center)),Re.applyMatrix4(z.matrixWorld).applyMatrix4(we)),Array.isArray(ot)){let mt=tt.groups;for(let vt=0,Ct=mt.length;vt<Ct;vt++){let ut=mt[vt],Et=ot[ut.materialIndex];Et&&Et.visible&&te.push(z,tt,Et,Ce,Re.z,ut,me)}}else ot.visible&&te.push(z,tt,ot,Ce,Re.z,null,me)}}}let et=z.children;for(let ct=0,tt=et.length;ct<tt;ct++)Ue(et[ct],me,Ce,Me)}function Ae(z,me,Ce,Me){let{opaque:be,transmissive:et,transparent:ct}=z;q.setupLightsView(Ce),Ie===!0&&T.setGlobalState(O.clippingPlanes,Ce),Me&&Fe.viewport(ke.copy(Me)),be.length>0&&He(be,me,Ce),et.length>0&&He(et,me,Ce),ct.length>0&&He(ct,me,Ce),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Ee(z,me,Ce,Me){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;if(q.state.transmissionRenderTarget[Me.id]===void 0){let ut=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");q.state.transmissionRenderTarget[Me.id]=new Dn(1,1,{generateMipmaps:!0,type:ut?Kn:Rn,minFilter:$i,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let et=q.state.transmissionRenderTarget[Me.id],ct=Me.viewport||ke;et.setSize(ct.z*O.transmissionResolutionScale,ct.w*O.transmissionResolutionScale);let tt=O.getRenderTarget(),ot=O.getActiveCubeFace(),mt=O.getActiveMipmapLevel();O.setRenderTarget(et),O.getClearColor(xe),fe=O.getClearAlpha(),fe<1&&O.setClearColor(16777215,.5),O.clear(),$e&&V.render(Ce);let vt=O.toneMapping;O.toneMapping=ai;let Ct=Me.viewport;if(Me.viewport!==void 0&&(Me.viewport=void 0),q.setupLightsView(Me),Ie===!0&&T.setGlobalState(O.clippingPlanes,Me),He(z,Ce,Me),Ke.updateMultisampleRenderTarget(et),Ke.updateRenderTargetMipmap(et),We.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,an=me.length;Et<an;Et++){let Yt=me[Et],{object:Wt,geometry:_n,material:ht,group:Sn}=Yt;if(ht.side===Kt&&Wt.layers.test(Me.layers)){let Bt=ht.side;ht.side=At,ht.needsUpdate=!0,it(Wt,Ce,Me,_n,ht,Sn),ht.side=Bt,ht.needsUpdate=!0,ut=!0}}ut===!0&&(Ke.updateMultisampleRenderTarget(et),Ke.updateRenderTargetMipmap(et))}O.setRenderTarget(tt,ot,mt),O.setClearColor(xe,fe),Ct!==void 0&&(Me.viewport=Ct),O.toneMapping=vt}function He(z,me,Ce){let Me=me.isScene===!0?me.overrideMaterial:null;for(let be=0,et=z.length;be<et;be++){let ct=z[be],{object:tt,geometry:ot,group:mt}=ct,vt=ct.material;vt.allowOverride===!0&&Me!==null&&(vt=Me),tt.layers.test(Ce.layers)&&it(tt,me,Ce,ot,vt,mt)}}function it(z,me,Ce,Me,be,et){j!==null&&be.isNodeMaterial&&j.setObject(z,be),z.onBeforeRender(O,me,Ce,Me,be,et),z.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),be.onBeforeRender(O,me,Ce,Me,z,et),be.transparent===!0&&be.side===Kt&&be.forceSinglePass===!1?(be.side=At,be.needsUpdate=!0,O.renderBufferDirect(Ce,me,Me,be,z,et),be.side=Bi,be.needsUpdate=!0,O.renderBufferDirect(Ce,me,Me,be,z,et),be.side=Kt):O.renderBufferDirect(Ce,me,Me,be,z,et),z.onAfterRender(O,me,Ce,Me,be,et)}function pt(z){let me=0;for(let Ce of z)Ce.texture!==null&&me++;return me}function It(z,me,Ce){me.isScene!==!0&&(me=Je);let Me=qe.get(z),be=q.state.lights,et=q.state.shadowsArray,ct=be.state.version,tt=M.getParameters(z,be.state,et,me,Ce,q.state.lightProbeGridArray),ot=M.getProgramCacheKey(tt),mt=Me.programs;Me.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?me.environment:null,Me.fog=me.fog;let vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;Me.envMap=Z.get(z.envMap||Me.environment,vt),Me.envMapRotation=Me.environment!==null&&z.envMap===null?me.environmentRotation:z.envMapRotation,mt===void 0&&(z.addEventListener("dispose",K),mt=new Map,Me.programs=mt,Me.programVariants=new Map);let Ct=mt.get(ot);if(Ct!==void 0){if(Me.currentProgram===Ct&&Me.lightsStateVersion===ct)return Rc(z,tt),Ct}else tt.uniforms=M.getUniforms(z),j!==null&&z.isNodeMaterial&&j.build(z,Ce,tt),z.onBeforeCompile(tt,O),Ct=M.acquireProgram(tt,ot),mt.set(ot,Ct),Me.uniforms=tt.uniforms;let ut=Me.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(ut.clippingPlanes=T.uniform),Rc(z,tt),Me.needsLights=pf(z),Me.lightsStateVersion=ct,Me.needsLights&&(ut.ambientLightColor.value=be.state.ambient,ut.sunLights.value=be.state.sun,ut.sunLightShadows.value=be.state.sunShadow,ut.directionalLights.value=be.state.directional,ut.directionalLightShadows.value=be.state.directionalShadow,ut.spotLights.value=be.state.spot,ut.spotLightShadows.value=be.state.spotShadow,ut.rectAreaLights.value=be.state.rectArea,ut.ltc_1.value=be.state.rectAreaLTC1,ut.ltc_2.value=be.state.rectAreaLTC2,ut.pointLights.value=be.state.point,ut.pointLightShadows.value=be.state.pointShadow,ut.hemisphereLights.value=be.state.hemi,ut.sunShadowMatrix.value=be.state.sunShadowMatrix,ut.sunShadowCascade.value=be.state.sunShadowCascade,ut.directionalShadowMatrix.value=be.state.directionalShadowMatrix,ut.spotLightMatrix.value=be.state.spotLightMatrix,ut.spotLightMap.value=be.state.spotLightMap,ut.pointShadowMatrix.value=be.state.pointShadowMatrix),Me.numLightProbeGrids=pt(q.state.lightProbeGridArray),Me.currentProgram=Ct,Me.uniformsList=null,Ct}function cn(z,me,Ce,Me,be){let et=qe.get(z),ct=et.currentProgram.id+","+Me+","+be,tt=et.programVariants.get(ct);return tt===void 0?(tt=It(z,me,Ce),et.programVariants.set(ct,tt)):(et.currentProgram=tt,et.uniformsList=null,et.outputColorSpace=Me,et.toneMapping=be),tt}function ns(z){if(z.uniformsList===null){let me=z.currentProgram.getUniforms();z.uniformsList=Us.seqWithValue(me.seq,z.uniforms)}return z.uniformsList}function Rc(z,me){let Ce=qe.get(z);Ce.outputColorSpace=me.outputColorSpace,Ce.batching=me.batching,Ce.batchingColor=me.batchingColor,Ce.instancing=me.instancing,Ce.instancingColor=me.instancingColor,Ce.instancingMorph=me.instancingMorph,Ce.skinning=me.skinning,Ce.morphTargets=me.morphTargets,Ce.morphNormals=me.morphNormals,Ce.morphColors=me.morphColors,Ce.morphTargetsCount=me.morphTargetsCount,Ce.numClippingPlanes=me.numClippingPlanes,Ce.numIntersection=me.numClipIntersection,Ce.vertexAlphas=me.vertexAlphas,Ce.vertexTangents=me.vertexTangents,Ce.toneMapping=me.toneMapping}function ff(z,me,Ce,Me,be){me.isScene!==!0&&(me=Je),Ke.resetTextureUnits();let et=me.fog,ct=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial?me.environment:null,tt=_e===null?O.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Rt.workingColorSpace,ot=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial&&!Me.envMap||Me.isMeshPhongMaterial&&!Me.envMap,mt=Z.get(Me.envMap||ct,ot),vt=Me.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,Ct=!!Ce.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),ut=!!Ce.morphAttributes.position,Et=!!Ce.morphAttributes.normal,an=!!Ce.morphAttributes.color,Yt=ai;Me.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Yt=O.toneMapping);let Wt=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,_n=Wt!==void 0?Wt.length:0,ht=qe.get(Me),Sn=q.state.lights;if(Ie===!0&&(Le===!0||z!==ye)){let jt=z===ye&&Me.id===de;T.setState(Me,z,jt)}let Bt=!1,zi=!1;Me.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==Sn.state.version||be.isBatchedMesh&&ht.batching===!1||!be.isBatchedMesh&&ht.batching===!0||be.isBatchedMesh&&ht.batchingColor===!0&&be._colorsTexture===null||be.isBatchedMesh&&ht.batchingColor===!1&&be._colorsTexture!==null||be.isInstancedMesh&&ht.instancing===!1||!be.isInstancedMesh&&ht.instancing===!0||be.isSkinnedMesh&&ht.skinning===!1||!be.isSkinnedMesh&&ht.skinning===!0||be.isInstancedMesh&&ht.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&ht.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&ht.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&ht.instancingMorph===!1&&be.morphTexture!==null||ht.envMap!==mt||Me.fog===!0&&ht.fog!==et||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==T.numPlanes||ht.numIntersection!==T.numIntersection)||ht.vertexAlphas!==vt||ht.vertexTangents!==Ct||ht.morphTargets!==ut||ht.morphNormals!==Et||ht.morphColors!==an||ht.morphTargetsCount!==_n||ht.numLightProbeGrids!==pt(q.state.lightProbeGridArray)?Bt=!0:(ht.outputColorSpace!==tt||ht.toneMapping!==Yt)&&(zi=!0):(Bt=!0,ht.__version=Me.version);let xn=ht.currentProgram;(Bt===!0||zi===!0)&&(xn=zi===!0?cn(Me,me,be,tt,Yt):It(Me,me,be),j&&Me.isNodeMaterial&&j.onUpdateProgram(Me,xn,ht));let Dr=!1,bi=!1,Gi=!1,Lt=xn.getUniforms(),pn=ht.uniforms;if(Fe.useProgram(xn.program)&&(Dr=!0,bi=!0,Gi=!0),Me.id!==de&&(de=Me.id,bi=!0),Dr||ye!==z){Fe.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Lt.setValue(ie,"projectionMatrix",z.projectionMatrix),Lt.setValue(ie,"viewMatrix",z.matrixWorldInverse);let hn=Lt.map.cameraPosition;hn!==void 0&&hn.setValue(ie,Ge.setFromMatrixPosition(z.matrixWorld)),Qe.logarithmicDepthBuffer&&Lt.setValue(ie,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&Lt.setValue(ie,"isOrthographic",z.isOrthographicCamera===!0),ye!==z&&(ye=z,bi=!0,Gi=!0)}if(ht.needsLights&&(Sn.state.sunShadowMap.length>0&&Lt.setValue(ie,"sunShadowMap",Sn.state.sunShadowMap,Ke),Sn.state.directionalShadowMap.length>0&&Lt.setValue(ie,"directionalShadowMap",Sn.state.directionalShadowMap,Ke),Sn.state.spotShadowMap.length>0&&Lt.setValue(ie,"spotShadowMap",Sn.state.spotShadowMap,Ke),Sn.state.pointShadowMap.length>0&&Lt.setValue(ie,"pointShadowMap",Sn.state.pointShadowMap,Ke)),be.isSkinnedMesh){Lt.setOptional(ie,be,"bindMatrix"),Lt.setOptional(ie,be,"bindMatrixInverse");let jt=be.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Lt.setValue(ie,"boneTexture",jt.boneTexture,Ke))}be.isBatchedMesh&&(Lt.setOptional(ie,be,"batchingTexture"),Lt.setValue(ie,"batchingTexture",be._matricesTexture,Ke),Lt.setOptional(ie,be,"batchingIdTexture"),Lt.setValue(ie,"batchingIdTexture",be._indirectTexture,Ke),Lt.setOptional(ie,be,"batchingColorTexture"),be._colorsTexture!==null&&Lt.setValue(ie,"batchingColorTexture",be._colorsTexture,Ke));let Gn=Ce.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&u.update(be,Ce,xn),(bi||ht.receiveShadow!==be.receiveShadow)&&(ht.receiveShadow=be.receiveShadow,Lt.setValue(ie,"receiveShadow",be.receiveShadow)),(Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial)&&Me.envMap===null&&me.environment!==null&&(pn.envMapIntensity.value=me.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=L1()),bi){if(Lt.setValue(ie,"toneMappingExposure",O.toneMappingExposure),ht.needsLights&&df(pn,Gi),et&&Me.fog===!0&&X.refreshFogUniforms(pn,et),X.refreshMaterialUniforms(pn,Me,De,Ve,q.state.transmissionRenderTarget[z.id]),ht.needsLights&&ht.numLightProbeGrids>0){let jt=B,hn=0;for(let jn of q.state.lightProbeGridArray)jn.texture!==null&&(jt.textures[hn]=jn.texture,jt.min[hn]=jn.boundingBox.min,jt.max[hn]=jn.boundingBox.max,jt.resolution[hn]=jn.resolution,jt.intensity[hn]=jn.intensity,hn++);for(let jn in jt)jt[jn].length=hn;pn.probesSH.value=jt.textures,pn.probesMin.value=jt.min,pn.probesMax.value=jt.max,pn.probesResolution.value=jt.resolution,pn.probesIntensity.value=jt.intensity}Us.upload(ie,ns(ht),pn,Ke)}if(Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Us.upload(ie,ns(ht),pn,Ke),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&Lt.setValue(ie,"center",be.center),Lt.setValue(ie,"modelViewMatrix",be.modelViewMatrix),Lt.setValue(ie,"normalMatrix",be.normalMatrix),Lt.setValue(ie,"modelMatrix",be.matrixWorld),Me.uniformsGroups!==void 0){let jt=Me.uniformsGroups;for(let hn=0,jn=jt.length;hn<jn;hn++){let Ic=jt[hn];Q.update(Ic,xn),Q.bind(Ic,xn)}}return xn}function df(z,me){z.ambientLightColor.needsUpdate=me,z.sunLights.needsUpdate=me,z.sunLightShadows.needsUpdate=me,z.directionalLights.needsUpdate=me,z.directionalLightShadows.needsUpdate=me,z.pointLights.needsUpdate=me,z.pointLightShadows.needsUpdate=me,z.spotLights.needsUpdate=me,z.spotLightShadows.needsUpdate=me,z.rectAreaLights.needsUpdate=me,z.hemisphereLights.needsUpdate=me}function pf(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(z,me,Ce){let Me=qe.get(z);Me.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Me.__autoAllocateDepthBuffer===!1&&(Me.__useRenderToTexture=!1),qe.get(z.texture).__webglTexture=me,qe.get(z.depthTexture).__webglTexture=Me.__autoAllocateDepthBuffer?void 0:Ce,Me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,me){let Ce=qe.get(z);Ce.__webglFramebuffer=me,Ce.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(z,me=0,Ce=0){_e=z,oe=me,$=Ce;let Me=null,be=!1,et=!1;if(z){let tt=qe.get(z);if(tt.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(ie.FRAMEBUFFER,tt.__webglFramebuffer),ke.copy(z.viewport),Pe.copy(z.scissor),ze=z.scissorTest,Fe.viewport(ke),Fe.scissor(Pe),Fe.setScissorTest(ze),de=-1;return}else if(tt.__webglFramebuffer===void 0)Ke.setupRenderTarget(z);else if(tt.__hasExternalTextures)Ke.rebindTextures(z,qe.get(z.texture).__webglTexture,qe.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let vt=z.depthTexture;if(tt.__boundDepthTexture!==vt){if(vt!==null&&qe.has(vt)&&(z.width!==vt.image.width||z.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(z)}}let ot=z.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(et=!0);let mt=qe.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(mt[me])?Me=mt[me][Ce]:Me=mt[me],be=!0):z.samples>0&&Ke.useMultisampledRTT(z)===!1?Me=qe.get(z).__webglMultisampledFramebuffer:Array.isArray(mt)?Me=mt[Ce]:Me=mt,ke.copy(z.viewport),Pe.copy(z.scissor),ze=z.scissorTest}else ke.copy(Se).multiplyScalar(De).round(),Pe.copy(Ne).multiplyScalar(De).round(),ze=nt;if(Ce!==0&&(Me=se),Fe.bindFramebuffer(ie.FRAMEBUFFER,Me)&&Fe.drawBuffers(z,Me),Fe.viewport(ke),Fe.scissor(Pe),Fe.setScissorTest(ze),be){let tt=qe.get(z.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt.__webglTexture,Ce)}else if(et){let tt=me;for(let ot=0;ot<z.textures.length;ot++){let mt=qe.get(z.textures[ot]);ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0+ot,mt.__webglTexture,Ce,tt)}}else if(z!==null&&Ce!==0){let tt=qe.get(z.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,tt.__webglTexture,Ce)}de=-1};function Pc(z){let me=qe.get(z);return(me.__readFormat!==z.format||me.__readType!==z.type)&&(me.__readFormat=z.format,me.__readType=z.type,me.__formatReadable=Qe.textureFormatReadable(z.format),me.__typeReadable=Qe.textureTypeReadable(z.type)),me}this.readRenderTargetPixels=function(z,me,Ce,Me,be,et,ct,tt=0){if(!(z&&z.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=qe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ct!==void 0&&(ot=ot[ct]),Array.isArray(ot)&&(ot=ot[0]),ot){let mt=Fe.getBoundFramebuffer(ie.READ_FRAMEBUFFER);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,ot);try{let vt=z.textures[tt],Ct=vt.format,ut=vt.type;z.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+tt);let Et=Pc(vt);if(Et.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=z.width-Me&&Ce>=0&&Ce<=z.height-be&&ie.readPixels(me,Ce,Me,be,y.convert(Ct),y.convert(ut),et)}finally{Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(z,me,Ce,Me,be,et,ct,tt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=qe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ct!==void 0&&(ot=ot[ct]),Array.isArray(ot)&&(ot=ot[0]),ot)if(me>=0&&me<=z.width-Me&&Ce>=0&&Ce<=z.height-be){let mt=Fe.getBoundFramebuffer(ie.READ_FRAMEBUFFER);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,ot);let vt=z.textures[tt],Ct=vt.format,ut=vt.type;z.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+tt);let Et=Pc(vt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=ie.createBuffer();ie.bindBuffer(ie.PIXEL_PACK_BUFFER,an),ie.bufferData(ie.PIXEL_PACK_BUFFER,et.byteLength,ie.STREAM_READ),ie.readPixels(me,Ce,Me,be,y.convert(Ct),y.convert(ut),0),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null),Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,mt);let Yt=ie.fenceSync(ie.SYNC_GPU_COMMANDS_COMPLETE,0);return ie.flush(),await eu(ie,Yt,4),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,an),ie.getBufferSubData(ie.PIXEL_PACK_BUFFER,0,et),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null),ie.deleteBuffer(an),ie.deleteSync(Yt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,me=null,Ce=0){let Me=Math.pow(2,-Ce),be=Math.floor(z.image.width*Me),et=Math.floor(z.image.height*Me),ct=me!==null?me.x:0,tt=me!==null?me.y:0;Ke.setTexture2D(z,0),Fe.activeTexture(ie.TEXTURE0),ie.copyTexSubImage2D(ie.TEXTURE_2D,Ce,0,0,ct,tt,be,et),Fe.unbindTexture()},this.copyTextureToTexture=function(z,me,Ce=null,Me=null,be=0,et=0){let ct,tt,ot,mt,vt,Ct,ut,Et,an,Yt=z.isCompressedTexture?z.mipmaps[et]:z.image;if(Ce!==null)ct=Ce.max.x-Ce.min.x,tt=Ce.max.y-Ce.min.y,ot=Ce.isBox3?Ce.max.z-Ce.min.z:1,mt=Ce.min.x,vt=Ce.min.y,Ct=Ce.isBox3?Ce.min.z:0;else{let Lt=Math.pow(2,-be);ct=Math.floor(z.width*Lt),tt=Math.floor(z.height*Lt),z.isDataArrayTexture?ot=Yt.depth:z.isData3DTexture?ot=Math.floor(Yt.depth*Lt):ot=1,mt=0,vt=0,Ct=0}Me!==null?(ut=Me.x,Et=Me.y,an=Me.z):(ut=0,Et=0,an=0);let Wt=y.convert(me.format),_n=y.convert(me.type),ht;me.isData3DTexture?(Ke.setTexture3D(me,0),ht=ie.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ke.setTexture2DArray(me,0),ht=ie.TEXTURE_2D_ARRAY):(Ke.setTexture2D(me,0),ht=ie.TEXTURE_2D),Fe.activeTexture(ie.TEXTURE0),Fe.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,me.flipY),Fe.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),Fe.pixelStorei(ie.UNPACK_ALIGNMENT,me.unpackAlignment);let Sn=Fe.getParameter(ie.UNPACK_ROW_LENGTH),Bt=Fe.getParameter(ie.UNPACK_IMAGE_HEIGHT),zi=Fe.getParameter(ie.UNPACK_SKIP_PIXELS),xn=Fe.getParameter(ie.UNPACK_SKIP_ROWS),Dr=Fe.getParameter(ie.UNPACK_SKIP_IMAGES);Fe.pixelStorei(ie.UNPACK_ROW_LENGTH,Yt.width),Fe.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Yt.height),Fe.pixelStorei(ie.UNPACK_SKIP_PIXELS,mt),Fe.pixelStorei(ie.UNPACK_SKIP_ROWS,vt),Fe.pixelStorei(ie.UNPACK_SKIP_IMAGES,Ct);let bi=z.isDataArrayTexture||z.isData3DTexture,Gi=me.isDataArrayTexture||me.isData3DTexture;if(z.isDepthTexture){let Lt=qe.get(z),pn=qe.get(me),Gn=qe.get(Lt.__renderTarget),jt=qe.get(pn.__renderTarget);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Fe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let hn=0;hn<ot;hn++)bi&&(ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,qe.get(z).__webglTexture,be,Ct+hn),ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,qe.get(me).__webglTexture,et,an+hn)),ie.blitFramebuffer(mt,vt,mt+ct,vt+tt,ut,Et,ut+ct,Et+tt,ie.DEPTH_BUFFER_BIT,ie.NEAREST);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else if(be!==0||z.isRenderTargetTexture||qe.has(z)){let Lt=qe.get(z),pn=qe.get(me);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,ue),Fe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,N);for(let Gn=0;Gn<ot;Gn++)bi?ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Lt.__webglTexture,be,Ct+Gn):ie.framebufferTexture2D(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Lt.__webglTexture,be),Gi?ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,pn.__webglTexture,et,an+Gn):ie.framebufferTexture2D(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,pn.__webglTexture,et),be!==0?ie.blitFramebuffer(mt,vt,mt+ct,vt+tt,ut,Et,ut+ct,Et+tt,ie.COLOR_BUFFER_BIT,ie.NEAREST):Gi?ie.copyTexSubImage3D(ht,et,ut,Et,an+Gn,mt,vt,ct,tt):ie.copyTexSubImage2D(ht,et,ut,Et,mt,vt,ct,tt);Fe.bindFramebuffer(ie.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else Gi?z.isDataTexture||z.isData3DTexture?ie.texSubImage3D(ht,et,ut,Et,an,ct,tt,ot,Wt,_n,Yt.data):me.isCompressedArrayTexture?ie.compressedTexSubImage3D(ht,et,ut,Et,an,Yt.width,Yt.height,ot,Wt,Yt.data):ie.texSubImage3D(ht,et,ut,Et,an,ct,tt,ot,Wt,_n,Yt):z.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,et,ut,Et,ct,tt,Wt,_n,Yt.data):z.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,et,ut,Et,Yt.width,Yt.height,Wt,Yt.data):ie.texSubImage2D(ie.TEXTURE_2D,et,ut,Et,ct,tt,Wt,_n,Yt);Fe.pixelStorei(ie.UNPACK_ROW_LENGTH,Sn),Fe.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Bt),Fe.pixelStorei(ie.UNPACK_SKIP_PIXELS,zi),Fe.pixelStorei(ie.UNPACK_SKIP_ROWS,xn),Fe.pixelStorei(ie.UNPACK_SKIP_IMAGES,Dr),et===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&ie.generateMipmap(ht),Fe.unbindTexture()},this.initRenderTarget=function(z){qe.get(z).__webglFramebuffer===void 0&&Ke.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ke.setTextureCube(z,0):z.isData3DTexture?Ke.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ke.setTexture2DArray(z,0):Ke.setTexture2D(z,0),Fe.unbindTexture()},this.resetState=function(){oe=0,$=0,_e=null,Fe.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Ai,Xu=new Tn,D1=Math.cos(70*Oo.DEG2RAD),dn=new le,Pn=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,bn=class extends xr{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.target=new le,this.cursor=new le,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new le,this._lastQuaternion=new Nt,this._lastTargetPosition=new le,this._quat=new Nt().setFromUnitVectors(e.up,new le(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ls,this._sphericalDelta=new Ls,this._scale=1,this._panOffset=new le,this._rotateStart=new Xe,this._rotateEnd=new Xe,this._rotateDelta=new Xe,this._panStart=new Xe,this._panEnd=new Xe,this._panDelta=new Xe,this._dollyStart=new Xe,this._dollyEnd=new Xe,this._dollyDelta=new Xe,this._dollyDirection=new le,this._mouse=new Xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F1.bind(this),this._onPointerDown=N1.bind(this),this._onPointerUp=U1.bind(this),this._onContextMenu=H1.bind(this),this._onMouseWheel=k1.bind(this),this._onKeyDown=z1.bind(this),this._onTouchStart=G1.bind(this),this._onTouchMove=V1.bind(this),this._onMouseDown=B1.bind(this),this._onMouseMove=O1.bind(this),this._interceptControlDown=W1.bind(this),this._interceptControlUp=X1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=zt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=zt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new le(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new le(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<D1?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function N1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function F1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function U1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=zt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function B1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=zt.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zt.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(Ac)}function O1(i){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function k1(i){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function z1(i){this.enabled!==!1&&this._handleKeyDown(i)}function G1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1){this.state=zt.NONE;break}this._handleTouchStartRotate(i),this.state=zt.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1){this.state=zt.NONE;break}this._handleTouchStartPan(i),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=zt.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(Ac)}function V1(i){switch(this._trackPointer(i),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=zt.NONE}}function H1(i){this.enabled!==!1&&i.preventDefault()}function W1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function X1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new je("#4a4a5c"),q1=new je("#FFE45C");function Ku(i){let e=i.kanvas,t=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,p=c;l.setPixelRatio(p);let d=new Qt;d.background=new je(Yu);let m=new Pt(32,1,.1,400),_=new bn(m,e);_.maxPolarAngle=1.35,_.minDistance=3,_.maxDistance=120,_.zoomToCursor=!0,d.add(new en(16777215,5921408,2));let U=new kt(16777215,1.9);U.position.set(-6,14,9),d.add(U);let x=new le,v=1/1e3,D=n.map(b=>{let K=[];return b.d.split("M").slice(1).forEach(J=>{let re=J.match(/-?\d+(\.\d+)?/g).map(Number),G=re[0],A=re[1],k=[[G*v,A*v]];for(let ne=2;ne+1<re.length;ne+=2)G+=re[ne],A+=re[ne+1],k.push([G*v,A*v]);k.length>3&&K.push(k)}),K}),W=b=>{let K=0;return b.forEach((J,re)=>{let G=b[(re+1)%b.length];K+=J[0]*G[1]-G[0]*J[1]}),K/2},B=n.map(b=>b.negeri==="12"||b.negeri==="13"||b.negeri==="15"),te=b=>{let K=1e9,J=1e9,re=-1e9,G=-1e9;return D.forEach((A,k)=>{b(k)&&A.forEach(ne=>ne.forEach(he=>{K=Math.min(K,he[0]),J=Math.min(J,he[1]),re=Math.max(re,he[0]),G=Math.max(G,he[1])}))}),[K,J,re,G]},q=te(b=>!B[b]),w=q,H=te(b=>B[b]),ae=[],O=[],I=[],j=[],se=[],ue=[],N=[];D.forEach((b,K)=>{let J=B[K]?1:0;b.forEach(re=>{let G=W(re)>0?re.slice().reverse():re,A=G.map(he=>new Xe(he[0],he[1])),k=[];try{k=ni.triangulateShape(A,[])}catch{return}let ne=(he,Te,Ue,Ae,Ee,He)=>{ae.push(he,Te,Ue),O.push(Ae,Ee,He),I.push(K),j.push(J)};k.forEach(he=>{let[Te,Ue,Ae]=he.map(Ee=>G[Ee]);(Ue[0]-Te[0])*(Ae[1]-Te[1])-(Ae[0]-Te[0])*(Ue[1]-Te[1])>0&&([Ue,Ae]=[Ae,Ue]),[Te,Ue,Ae].forEach(Ee=>ne(Ee[0],1,Ee[1],0,1,0))}),G.forEach((he,Te)=>{let Ue=G[(Te+1)%G.length],Ae=Ue[0]-he[0],Ee=Ue[1]-he[1],He=Math.hypot(Ae,Ee)||1,it=Ee/He,pt=-Ae/He;[[he,0],[he,1],[Ue,1],[he,0],[Ue,1],[Ue,0]].forEach(([It,cn])=>ne(It[0],cn,It[1],-it*-1,0,-pt*-1)),se.push(he[0],1,he[1],Ue[0],1,Ue[1]),ue.push(K,K),N.push(J,J)})})});let oe=new Ht(new Float32Array(s*2*4),s,2,Bn,gn),$=oe.image.data,_e={value:new Xe},de={value:1},ye={value:0},ke={value:-1},Pe=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function ze(b,K){return b.onBeforeCompile=J=>{J.uniforms.tD={value:oe},J.uniforms.uB=_e,J.uniforms.uS=de,J.uniforms.uR=ye,J.uniforms.uA=ke,J.vertexShader=Pe+J.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${K?"+.006":""},position.z*sk+uB.y*bor);`),K||(J.fragmentShader=`varying vec3 vW;
`+J.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},b}let xe=(b,K)=>new Ft(b,K),fe=new Ht(new Uint8Array([110,190,255]),3,1,Jt);fe.needsUpdate=!0;let Oe=new ln;Oe.setAttribute("position",xe(ae,3)),Oe.setAttribute("normal",xe(O,3)),Oe.setAttribute("kw",xe(I,1)),Oe.setAttribute("bor",xe(j,1));let Ve=new ln;Ve.setAttribute("position",xe(se,3)),Ve.setAttribute("kw",xe(ue,1)),Ve.setAttribute("bor",xe(N,1));let De=new lt(Oe,ze(new qt({gradientMap:fe,side:Kt}))),Be=new Yi(Ve,ze(new Ri({color:Yu}),1));De.frustumCulled=Be.frustumCulled=!1,d.add(De,Be);let Ye=D.map(b=>{let K=0,J=[0,0];return b.forEach(re=>ni.triangulateShape(re.map(G=>new Xe(G[0],G[1])),[]).forEach(G=>{let A=G.map(ne=>re[ne]),k=Math.abs(W(A));k>K&&(K=k,J=[(A[0][0]+A[1][0]+A[2][0])/3,(A[0][1]+A[1][1]+A[2][1])/3])})),J}),Se=b=>B[b]?[Ye[b][0]+_e.value.x,Ye[b][1]+_e.value.y]:[Ye[b][0]*de.value,Ye[b][1]*de.value],Ne=new lt(new Tt(.018,.018,.6,8),new ft({color:"#FFE45C"}));Ne.visible=!1,d.add(Ne);let nt=.09,ge=new Float32Array(s).fill(nt),ve=new Float32Array(s).fill(nt),Ie=new Float32Array(s),Le=n.map(()=>Zu.clone()),we=[],Ge=!1,Re=0,Je=0,$e=[],Ze=null,ie=1,dt="semua",We=0,Qe={fps:0},Fe=b=>nt+.06+Math.max(0,Math.min(1,b))*.5,st=matchMedia("(prefers-reduced-motion: reduce)").matches;function qe(){for(let b=0;b<s;b++){let K=b*4,J=Le[b];$[K]=J.r,$[K+1]=J.g,$[K+2]=J.b,$[K+3]=ge[b],$[(s+b)*4]=Ie[b]}if(oe.needsUpdate=!0,r>=0){let b=Se(r);Ne.position.set(b[0],ge[r]+.3,b[1])}}function Ke(){!Ge&&!a&&(Ge=!0,requestAnimationFrame(Z))}function Z(b){if(Ge=!1,a)return;let K=b-Re,J=Math.min(120,K||16);if(Re=b,K>0&&K<250){if($e.push(K),$e.length>=24){let he=1e3*$e.length/$e.reduce((Te,Ue)=>Te+Ue,0);if($e=[],Qe.fps=Math.round(he),he<45&&h>1)h=Math.max(1,h-.25);else if(he<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(he)),a))return}else o=0}}else $e=[];let re=we;if(we=[],we=re.filter(he=>he(b,J)!==!0).concat(we),a)return;let A=!1,k=1-Math.pow(.004,J/600),ne=Math.pow(.02,J/600);for(let he=0;he<s;he++){let Te=ve[he]-ge[he];Math.abs(Te)>.001?(ge[he]+=Te*k,A=!0):ge[he]=ve[he],Ie[he]>.01?(Ie[he]*=ne,A=!0):Ie[he]=0}qe(),p!==h&&(p=h,l.setPixelRatio(p)),l.render(d,m),E(),clearTimeout(Je),we.length||A?Ke():h<c&&(Je=setTimeout(()=>{!Ge&&!a&&(p=c,l.setPixelRatio(p),l.render(d,m))},300))}function E(){let b=i.label;if(r<0){b.hidden=!0;return}let K=Se(r);x.set(K[0],ge[r]+.62,K[1]).project(m),b.hidden=x.z>1||Math.abs(x.x)>1||Math.abs(x.y)>1,b.style.transform=`translate(${(x.x+1)/2*t.clientWidth}px,${(1-x.y)/2*t.clientHeight}px) translate(-50%,-100%)`}_.addEventListener("change",Ke);let ce=!0;function pe(){let b=t.getBoundingClientRect();ce=b.width/b.height<1.15,de.value=ce?1.35:1;let K=de.value;_e.value.set(ce?q[0]*K-.2-H[0]:q[2]+.5-H[0],ce?q[3]*K-.75-H[1]:(q[1]+q[3])/2-(H[1]+H[3])/2+.6)}function M(b){let K=_e.value,J=w.map(G=>G*de.value),re=[H[0]+K.x,H[1]+K.y,H[2]+K.x,H[3]+K.y];if(b==="sem")return J;if(b==="bor")return re;if(b==="anda"){let G=Se(r),A=.62*de.value;return[G[0]-A,G[1]-A,G[0]+A,G[1]+A]}return[Math.min(J[0],re[0]),Math.min(J[1],re[1]),Math.max(J[2],re[2]),Math.max(J[3],re[3])]}function X(b,K){let[J,re,G,A]=M(b),k=new le((J+G)/2,0,(re+A)/2),ne=b==="anda"?.95:ce?.98:.86,he=new le(Math.sin(K||0)*Math.cos(ne),Math.sin(ne),Math.cos(K||0)*Math.cos(ne)),Te=m.clone(),Ue=1,Ae=150,Ee=ce?.97:.93;for(let He=0;He<26;He++){let it=(Ue+Ae)/2;Te.position.copy(k).addScaledVector(he,it),Te.lookAt(k),Te.updateMatrixWorld();let pt=!0;[[J,re],[G,re],[J,A],[G,A]].forEach(([It,cn])=>[0,.5].forEach(ns=>{x.set(It,ns,cn).project(Te),(x.z>1||Math.abs(x.x)>Ee||x.y>.8||x.y<-Ee)&&(pt=!1)})),pt?Ae=it:Ue=it}return[k.clone().addScaledVector(he,Ae),k]}let Y=0;function C(b,K,J){b==="anda"&&r<0&&(b="semua"),b!=="anda"&&(dt=b),i.pandang&&i.pandang(b);let re=++Y,G=ye.value,A=b==="anda"?1:0,[k,ne]=X(b),he=m.position.clone(),Te=_.target.clone();_.enabled=!1;let Ue=He=>{ye.value=G+(A-G)*He,m.position.lerpVectors(he,k,He),_.target.lerpVectors(Te,ne,He),m.lookAt(_.target)},Ae=()=>{_.enabled=!0,_.update(),Ke()};if(K||st){Ue(1),Ae();return}let Ee=0;we.push(He=>{if(re!==Y)return!0;Ee=Ee||He;let it=Math.min(1,(He-Ee)/(J||1100));if(Ue(it<.5?4*it*it*it:1-Math.pow(-2*it+2,3)/2),it>=1)return Ae(),!0}),Ke()}function T(b,K,J){Le[K].set(b.warna[K]),ve[K]=Fe(b.tinggi[K]),J||(Ie[K]=1),We++,b.isytihar(K)}function R(b){Ze=null,we=[],Y++,We=0,r=b??-1,ke.value=r,Ne.visible=r>=0;for(let K=0;K<s;K++)ve[K]=nt,ge[K]=nt,Ie[K]=0,Le[K].copy(K===r?q1:Zu);C("semua",!0)}function V(b){if(R(b.anda),Ze=b,st){S();return}let K=0,J=!1;we.push((re,G)=>{if(Ze!==b)return!0;if(J)return!1;K+=G*ie;let A=Math.min(1,K/26e3),k=Math.floor((A<.12?A*.45:.054+(A-.12)*1.075)*(s+.5));for(;We<Math.min(s,k);){let ne=b.turut[We];if(ne===b.anda&&b.duel)return J=!0,u(b,()=>{J=!1}),!1;T(b,ne)}if(We>=s)return Ze=null,b.siap(),!0}),Ke()}function u(b,K){let J=0;C("anda",!1,1300),b.duelMula(),we.push((re,G)=>{if(Ze!==b)return!0;J+=G*ie/b.duel.ms;let A=Math.min(1,Math.max(0,J-.18)/.82);if(A>.02&&Le[r].set(b.duel.warna(A)),ve[r]=.22+A*.3,b.duelKira(A),A>=1){T(b,r),ve[r]=.6,b.duelTamat();let k=0;return we.push((ne,he)=>{if(Ze!==b)return!0;if(k+=he*ie,k>2800)return C("semua"),K(),!0}),!0}})}function S(){let b=Ze;if(b){for(Ze=null;We<s;)T(b,b.turut[We],!0);C("semua"),b.siap(),Ke()}}let F=new Yn,y=new Xe,L=new Tn(new le(0,1,0),0),Q=null,ee=(b,K,J)=>{let re=!1;for(let G=0,A=b.length-1;G<b.length;A=G++)b[G][1]>J!=b[A][1]>J&&K<(b[A][0]-b[G][0])*(J-b[G][1])/(b[A][1]-b[G][1])+b[G][0]&&(re=!re);return re};function f(b,K){let J=e.getBoundingClientRect();y.set((b-J.left)/J.width*2-1,1-(K-J.top)/J.height*2),F.setFromCamera(y,m);for(let re=.75;re>=0;re-=.02)if(L.constant=-re,!!F.ray.intersectPlane(L,x))for(let G=0;G<s;G++){if((ye.value>.5&&G!==r?.1:ge[G])<re-.02)continue;let A=B[G]?x.x-_e.value.x:x.x/de.value,k=B[G]?x.z-_e.value.y:x.z/de.value;if(D[G].some(ne=>ee(ne,A,k)))return G}return-1}e.addEventListener("pointerdown",b=>{Q=[b.clientX,b.clientY]}),e.addEventListener("pointercancel",()=>{Q=null}),e.addEventListener("pointerup",b=>{Q&&Math.hypot(b.clientX-Q[0],b.clientY-Q[1])<=8&&i.ketik&&i.ketik(f(b.clientX,b.clientY))}),e.addEventListener("webglcontextlost",b=>{b.preventDefault(),!a&&i.hilang&&i.hilang()});function g(){let b=t.getBoundingClientRect();!b.width||!b.height||a||(l.setSize(b.width,b.height,!1),m.aspect=b.width/b.height,m.updateProjectionMatrix(),pe(),C(ye.value>.5?"anda":dt,!0))}let P=new ResizeObserver(g);return P.observe(t),g(),Object.assign(Qe,{sedia:R,mula:V,langkau:S,ke:b=>C(b),laju:b=>{ie=b},isytihar:()=>We,skrin:b=>{let K=Se(b),J=e.getBoundingClientRect();return x.set(K[0],ge[b],K[1]).project(m),[J.left+(x.x+1)/2*J.width,J.top+(1-x.y)/2*J.height]},mati:()=>{a=!0,clearTimeout(Je),P.disconnect(),_.dispose(),Oe.dispose(),Ve.dispose(),oe.dispose(),De.material.dispose(),Be.material.dispose(),l.dispose()}})}function Gt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ln;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],d=0,m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(p.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(t){let h=0,p=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Ju(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let m=[];for(let U=0;U<a[h].length;++U)m.push(a[h][U][d]);let _=Ju(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function Ju(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let d=0,m=h.count;d<m;d++)for(let _=0;_<t;_++){let U=h.getComponent(d,_);o.setComponent(d+p,_,U)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Y1=new Float64Array(1),av=new Int32Array(Y1.buffer);var Cc="#111111";function ju(i){let e=i.kanvas,t=i.bekas,n=!1,s=0,r=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new Qt;c.background=new je("#FFE45C");let h=new Pt(30,1,.1,300),p=new bn(h,e);p.enablePan=!1,p.minPolarAngle=.55,p.maxPolarAngle=1.42,p.minAzimuthAngle=.04,p.maxAzimuthAngle=1.35,p.minDistance=6,p.maxDistance=90;let d=new en(16777215,13482378,2);c.add(d);let m=new kt(16777215,1.8);m.position.set(6,12,9),c.add(m);let _=new Ht(new Uint8Array([140,205,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:Cc,side:At}),v=null,D=.045,W=new xt,B=new Nt,te=new Zt,q=new le,w=new le(1,1,1);function H(C,T,R,V,u,S,F,y,L){W.compose(q.set(V,u,S),B.setFromEuler(te.set(y||0,F||0,L||0)),w),C.applyMatrix4(W);let Q=new je(R),ee=C.attributes.position.count,f=new Float32Array(ee*3);for(let g=0;g<ee;g++)f[g*3]=Q.r,f[g*3+1]=Q.g,f[g*3+2]=Q.b;C.setAttribute("color",new Ot(f,3)),v.g.push(C),T&&(T.applyMatrix4(W),v.h.push(T))}let ae=(C,T,R,V,u,S,F,y,L,Q)=>H(new at(C,T,R),new at(C+D*2,T+D*2,R+D*2),V,u,S+T/2,F,y,L,Q),O=(C,T,R,V,u,S,F,y)=>H(new at(C,T,R),null,V,u,S+T/2,F,y),I=(C,T,R,V,u,S,F,y,L,Q)=>H(new Tt(C,T,R,Q||14),new Tt(C+D,T+D,R+D*2,Q||14),V,u,S+R/2,F,0,y,L),j=(C,T,R,V,u,S)=>{let F=new yt(C,14,10),y=new yt(C+D,14,10);S&&(F.scale(1,S,1),y.scale(1,S,1)),H(F,y,T,R,V,u)},se=null,ue=[];function N(C,T,R,V,u,S){S=S||{},v={g:[],h:[],t:[]},V();let F=new bt;if(v.g.length){let y=new lt(Gt(v.g),U);y.userData.b=F,F.add(y)}return v.h.length&&F.add(new lt(Gt(v.h),x)),v.t.forEach(y=>{y.userData.b=F,F.add(y)}),F.position.set(T,S.y||0,R),F.rotation.y=S.ry||0,F.userData={nama:C,info:u,lantai:!!S.lantai},se.add(F),ue.push(F),F}function oe(C,T,R,V,u,S,F){let y=document.createElement("canvas"),L=180;y.width=Math.round(C*L),y.height=Math.round(T*L);let Q=y.getContext("2d");S(Q,y.width,y.height);let ee=new rn(y);ee.colorSpace=Dt,ee.anisotropy=4;let f=new lt(new Ut(C,T),new ft({map:ee}));f.position.set(R,V,u),f.rotation.y=F||0,v.t.push(f)}let $=(C,T,R,V,u,S,F)=>{C.fillStyle=S||Cc,C.font=`800 ${u}px "Plus Jakarta Sans", sans-serif`,C.textAlign=F||"center",C.textBaseline="middle",C.fillText(T,R,V)},_e="#a9683a",de="#7a4524",ye=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function ke(C,T,R,V,u,S){let F=R?.55:.85;R||(I(.13,.13,.85,"#2b2f3a",-.14,0,0),I(.13,.13,.85,"#2b2f3a",.14,0,0)),I(.3,.36,.75,C,0,F,0),I(.09,.09,.55,C,-.4,F+.12,.12,-.5),I(.09,.09,.55,C,.4,F+.12,.12,-.5),V?(j(.33,V,0,F+1,-.03,1.15),j(.24,ye[T],0,F+1.02,.13)):(j(.27,ye[T],0,F+1,0,1.1),j(.275,u||"#1b1713",0,F+1.12,-.06,.8),S&&j(.29,u||"#1b1713",0,F+.92,-.12,1.2)),O(.05,.06,.03,"#111",-.09,F+1,V?.36:.27),O(.05,.06,.03,"#111",.09,F+1,V?.36:.27)}let Pe=C=>{ae(.62,.07,.6,C,0,.48,0),ae(.62,.6,.07,C,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([T,R])=>ae(.07,.48,.07,C,T,0,R))},ze=(C,T)=>{I(.34,.38,.08,"#30303a",0,0,0),I(.06,.06,.4,"#30303a",0,.08,0),ae(.75,.14,.7,C,0,.48,0),ae(.75,T||.8,.13,C,0,.62,-.36)},xe=C=>{ae(.8,.16,.75,C,0,.42,0),ae(.8,.6,.14,C,0,.55,.36),ae(.1,.5,.75,de,-.42,0,0),ae(.1,.5,.75,de,.42,0,0)},fe=(C,T)=>{ae(C,.4,.9,T,0,.12,0),ae(C,.65,.25,T,0,.4,-.42),ae(.25,.62,.95,T,-C/2,.12,0),ae(.25,.62,.95,T,C/2,.12,0)},Oe=C=>{I(.28*C,.2*C,.45*C,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([T,R,V,u])=>j(u*C,"#2f8f4e",T*C,R*C,V*C,1.2))},Ve=C=>{ae(.75,.5*C,.65,"#8f9bab",0,0,0);for(let T=0;T<C;T++)O(.62,.4,.03,"#b3becb",0,.05+.5*T,.33),O(.2,.06,.05,"#111",0,.24+.5*T,.36)},De=(C,T,R)=>{ae(C,T,.4,de,0,0,0);let V=Math.round(T/.7),u=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let S=0;S<V;S++){let F=.12+S*(T-.1)/V;if(O(C-.16,(T-.1)/V-.12,.02,"#4d2a14",0,F,.2),S<R)for(let y=-C/2+.2,L=S;y<C/2-.2;y+=.16,L++)O(.12,.34+L*7%3*.06,.2,u[(L*5+S)%6],y,F,.22)}},Be=(C,T,R,V)=>{I(.13*V,.16*V,.1*V,"#4d2a14",C,T,R),I(.03*V,.03*V,.14*V,"#F2B705",C,T+.1*V,R),I(.17*V,.07*V,.24*V,"#F2B705",C,T+.24*V,R)},Ye=C=>{if(I(.26,.3,.1,"#7a4524",0,0,0),I(.035,.035,2.5,"#d9b13b",0,.1,0),j(.08,"#F2B705",0,2.66,0),C==="my"){for(let T=0;T<7;T++)O(.9,.11,.05,T%2?"#ffffff":"#C8102E",.5,1.72+T*.11,0);O(.46,.46,.07,"#1f3a93",.27,2.03,0),O(.16,.16,.09,"#F2B705",.24,2.18,0,0),ae(.9,.77,.02,"#ffffff",.5,1.72,0)}else ve.bendera.img?(ae(.96,.64,.03,"#ffffff",.52,1.8,0),[1,-1].forEach(T=>oe(.96,.64,.52,2.12,.03*T,(R,V,u)=>R.drawImage(ve.bendera.img,0,0,V,u),T>0?0:Math.PI))):(ae(.9,.77,.05,ve.bendera.u,.5,1.72,0),O(.9,.18,.07,ve.bendera.c,.5,2.015,0))};function Se(C,T,R){ae(C+.2,T+.2,.1,"#fffdf0",0,-.1,0),O(C,T,.04,"#8fd3f7",0,0,.05);let V=C/2,u=.08;if(R===0&&(O(C,T*.3,.03,"#4da35a",0,0,u),O(.7,.45,.04,"#c98a4b",-V*.35,T*.22,u+.02),O(.9,.16,.05,"#8c2f20",-V*.35,T*.22+.45,u+.02),[[.35,.95],[.7,.75]].forEach(([S,F])=>{O(.06,F,.04,"#7a4524",V*S,T*.2,u+.02),O(.5,.1,.04,"#2f8f4e",V*S,T*.2+F,u+.03,0),O(.1,.3,.04,"#2f8f4e",V*S,T*.2+F-.08,u+.04)})),R===1&&(O(C,T*.18,.03,"#8b8f99",0,0,u),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((S,F)=>{let y=-V+(F+.5)*C/5;O(C/5-.03,T*.5,.04,S,y,T*.16,u+.02),O(C/5-.12,.14,.05,"#3a4a63",y,T*.46,u+.03)})),R>=2){let S=Math.round(C*2.4),F=R===2?.55:R===3?.78:.6;R===4&&(O(C,T*.24,.03,"#4aa7d8",0,0,u),O(C,.06,.04,"#e8e3d0",0,T*.24,u+.01));for(let y=0;y<S;y++){let L=(y*73+17)%41/41,Q=T*(.2+L*F),ee=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][y%4],f=-V+(y+.5)*C/S;O(C/S-.02,Q,.03,ee,f,R===4?T*.24:0,u+.02);for(let g=.15;g<Q-.12;g+=.2)O(C/S*.5,.06,.04,"#ffe9a0",f,(R===4?T*.24:0)+g,u+.03)}}O(.07,T,.1,"#fffdf0",0,0,.09),C>3&&(O(.07,T,.1,"#fffdf0",-C/4,0,.09),O(.07,T,.1,"#fffdf0",C/4,0,.09))}let Ne=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],nt=Ne[0],ge=0,ve=null;function Ie(C){ve=C,ge=C.stres;let T=Ne[C.tahap];nt=T;let{W:R,D:V,H:u,id:S}=T,F=-R/2,y=-V/2;se=new bt,ue=[],N("Bilik",0,0,()=>{ae(R,.3,V,T.l,0,-.3,0);for(let J=1;J<R;J++)O(.03,.012,V,Le(T.l,.86),F+J,0,0);if(ae(R+.25,u,.25,T.d1,-.125,0,y-.125),ae(.25,u,V,T.d2,F-.125,0,0),O(R,.22,.05,S>2?de:"#fffdf0",0,0,y+.03),O(.05,.22,V,S>2?de:"#fffdf0",F+.03,0,0),S===4){for(let J=0;J<6;J++){let re=F+1+J*(R-2)/5;Math.abs(re)>3.3&&I(.28,.32,u,"#fffaf0",re,0,y+.3)}O(R,.3,.12,"#d9b13b",0,u-.4,y+.06),O(.12,.3,V,"#d9b13b",F+.06,u-.4,0)}},null,{lantai:1}),S>=2&&N("Permaidani",S===4?0:-.2,S===4?.8:.6,()=>{let J=R*.62,re=V*.55;ae(J,.05,re,S===4?"#1f3a93":S===3?"#8f1d2c":"#2f6f62",0,0,0),O(J-.5,.06,re-.5,S===4?"#2a4fc0":S===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let L=[2.2,2.6,3.2,4.8,6][S],Q=[1.3,1.5,1.8,2.5,3.6][S];N("Tingkap",S===4?0:R*.12,y+.06,()=>Se(L,Q,S),1,{y:[1.15,1.25,1.35,1.35,1.3][S]});let ee=y+[1.9,2.1,2.5,2.9,3.6][S],f=S===4?0:R*.1,g=[1.8,2,2.4,2.9,3.8][S];N("Meja",f,ee,()=>{S===0?(ae(g,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([G])=>{ae(.05,.78,.05,"#7b818c",G,0,-.3),ae(.05,.78,.05,"#7b818c",G,0,.3)})):(ae(g,.12,1.05,S===4?de:_e,0,.78,0),ae(g-.2,.74,.1,S===4?"#5f3319":de,0,.04,.38),ae(.5,.78,.9,S===4?"#5f3319":de,-g/2+.32,0,0),ae(.5,.78,.9,S===4?"#5f3319":de,g/2-.32,0,0),S===4&&O(g-.5,.1,.03,"#d9b13b",0,.6,.45));let J=S?.9:.85;S>=1&&(ae(.75,.48,.05,"#22252e",-g*.24,J+.14,-.1,.25),O(.66,.38,.07,"#7cc7ee",-g*.24,J+.19,-.1,.25),ae(.1,.14,.1,"#22252e",-g*.24,J,-.12));let re=[1,3,5][ge];for(let G=0;G<re;G++){let A=ge?.12+G%3*.13:.06;ae(.36,A,.28,"#fffef4",g*(ge?-.02:.2)+G*.33-(ge?.1:0),J,G%2?.22:-.18,G*.4)}ge>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([G,A])=>{I(.07,.06,.15,"#fff",G,J,A)}):I(.07,.06,.15,"#C8102E",-g*.02,J,.28),oe(S?1:.8,.2,0,J+.13,.46,(G,A,k)=>{G.fillStyle=S===4?"#5f3319":"#111",G.fillRect(0,0,A,k);let ne=String(ve.plat||"").toUpperCase();$(G,ne,A/2,k/2+1,Math.min(k*.5,A*1.45/Math.max(6,ne.length)),"#FFE45C")})},1),N("Anda",f,ee-.95,()=>{ze(S===0?"#b8bec8":S===4?"#6b1f1f":"#2b2f3a",S===4?1.35:.75+S*.08),ke(ve.saya.baju,ve.saya.kulit,1,ve.saya.tudung,ve.saya.rambut,ve.saya.panjang),O(.12,.12,.04,ve.saya.lencana,.16,1.08,.31)},1),N("Papan",F+.08,S===0?.4:-.2,()=>{let J=[1.9,2.2,2.4,3,3.2][S],re=[1.2,1.3,1.45,1.8,2][S];ae(J+.12,re+.12,.08,S<2?"#c9ced6":"#22252e",0,-.06,0),oe(J,re,0,re/2,.06,(G,A,k)=>{G.fillStyle=S<2?"#fff":"#15151B",G.fillRect(0,0,A,k);let ne=S<2?Cc:"#fff",he=String(ve.papan.tajuk||"").toUpperCase();$(G,he,A/2,k*.15,Math.min(k*.115,A*1.45/Math.max(8,he.length)),ne),ve.papan.nilai.forEach((Te,Ue)=>{G.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][Ue];let Ae=k*.6*Math.max(.02,Math.min(1,Te/100));G.fillRect(A*(.12+Ue*.165),k*.92-Ae,A*.11,Ae)}),G.fillStyle=ne,G.fillRect(A*.07,k*.92,A*.86,k*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][S],ry:Math.PI/2}),N("Keluarga",S===0?F+.1:f-L/2-.8,S===0?-1.75:y+.08,()=>{ae(.75,.6,.07,"#d9b13b",0,0,0),O(.62,.47,.09,"#bfe3f7",0,.065,0),ve.keluarga.slice(0,5).map((J,re,G)=>[(re-(G.length-1)/2)*.13,J.dewasa?.3:.2,J.warna]).forEach(([J,re,G])=>{O(.11,re*.6,.11,G,J,.07,0),O(.1,.1,.115,ye[0],J,.07+re*.6,0)})},1,{y:S===0?1.4:[0,1.7,1.9,2.3,2.6][S],ry:S===0?Math.PI/2:0});let P=Math.max(0,Math.min([1,6,8,10,14][S],ve.piala)),b=[.9,1.3,1.7,2.2,3][S];if(N("Piala",S===4?R/2-2.3:R/2-b/2-.25,y+.35,()=>{S===0?ae(.8,.75,.5,"#c98a4b",0,0,0):De(b,[0,1.6,2.3,2.6,3.2][S],[0,1,2,2,3][S]);for(let J=0;J<P;J++){let re=Math.max(1,Math.floor(b/.42)),G=Math.floor(J/re),A=-b/2+.25+J%re*.42;S===0?Be(0,.75,0,1):G===0?Be(A,[0,1.6,2.3,2.6,3.2][S],0,.95):Be(A,.12+(Math.round([0,1.6,2.3,2.6,3.2][S]/.7)-1)*([0,1.6,2.3,2.6,3.2][S]-.1)/Math.round([0,1.6,2.3,2.6,3.2][S]/.7),.26,.62)}},1),S===0&&(N("Kipas",R/2-.7,-.3,()=>{I(.3,.34,.08,"#e8e8ec",0,0,0),I(.035,.035,1.25,"#9aa0aa",0,.08,0),I(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),I(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),N("Risalah",F+.75,y+.75,()=>{ae(.8,.55,.6,"#c98a4b",0,0,0),ae(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),O(.36,.06,.28,"#fff",.1,1.07,.05)},1),N("Bunting",0,y+.12,()=>{for(let re=0;re<14;re++){let G=F+.35+re*(R-.7)/13,A=2.62-Math.sin(re/13*Math.PI)*.22;O(.26,.24,.04,[ve.bunting[0],"#ffffff",ve.bunting[1]][re%3],G,A,0)}O(R-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([J,re,G],A)=>N("Kerusi plastik",J,re,()=>Pe("#d7262e"),1,{ry:Math.PI+G}))),S>=1&&N("Penghawa dingin",R*.33,y+.22,()=>{ae(1.3,.4,.32,"#fff",0,0,0),O(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:u-.75}),S>=1&&S<4&&N("Kabinet fail",F+.55,y+.5,()=>Ve(3),1),S>=1&&[[-.55],[.55]].forEach(([J],re)=>{S===1&&re||N("Kerusi tetamu",f+(S===1?0:J*1.3),ee+1.75,()=>xe(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][S]),1)}),S>=1&&N("Bendera negara",f+g/2+.9,y+.75,()=>Ye("my"),1),S>=2&&ve.bendera&&N("Bendera parti",f-g/2-1.7,y+.75,()=>Ye("parti"),1),S>=1&&N("Pokok",R/2-.6,V/2-.7,()=>Oe(S>2?1.35:1),1),S>=2&&(N("Sofa",F+.75,V/2-2.1,()=>fe([0,0,1.9,2.4,3][S],["","","#c98a4b","#3a4a63","#6b1f1f"][S]),1,{ry:Math.PI/2}),N("Meja kopi",F+2.1,V/2-2.1,()=>{ae(.7,.1,1.2,de,0,.36,0),ae(.5,.36,.9,_e,0,0,0),I(.07,.06,.14,"#fff",.1,.46,.2),I(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),S>=3){let J=S===4?[R/2-3,V/2-2.9,3.4]:[R/2-2.6,V/2-2.4,2.6];N("Meja mesyuarat",J[0],J[1],()=>{ae(1.3,.12,J[2],_e,0,.74,0),ae(.5,.74,J[2]-.8,de,0,0,0);for(let re=0;re<3;re++)O(.3,.02,.22,"#fff",-.35,.87,-J[2]/2+.5+re*(J[2]-1)/2),O(.3,.02,.22,"#fff",.35,.87,-J[2]/2+.5+re*(J[2]-1)/2)},1),[-1,0,1].forEach(re=>[-1,1].forEach(G=>N("Kerusi mesyuarat",J[0]+G*1.05,J[1]+re*(J[2]-1)/2,()=>ze("#2b2f3a",.6),null,{ry:G>0?-Math.PI/2:Math.PI/2})))}if(S===4&&N("Lampu gantung",0,1,()=>{I(.03,.03,1.1,"#d9b13b",0,0,0),I(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let J=0;J<8;J++){let re=J*Math.PI/4;j(.13,"#fff6c9",Math.cos(re)*.85,.12,Math.sin(re)*.85)}},1,{y:u-1.1}),S>=1&&N("Kerusi plastik lama",F+(S===4?.8:1.55),y+(S===4?.9:.65),()=>Pe("#d7262e"),1,{ry:.6}),[[],[[R*.28,.8,"#2a4fc0",1,"#e8344f"]],[[R*.33,.3,"#137a55",2,null],[F+3.3,V/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[R*.36,-1.6,"#22252e",3,null],[-R*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[R*.22,-1.9,"#22252e",3,null],[-R*.3,-1.5,"#1f3a93",1,"#C8102E"],[F+3.6,1.2,"#22252e",2,null]]][S].forEach(([J,re,G,A,k],ne)=>N("Kakitangan",J,re,()=>{ke(G,A,0,k),ae(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(f-J,ee-re)})),ge>1)for(let J=0;J<9+S*4;J++)N("Kertas",f+(J*37%23/23-.5)*R*.5,ee+.9+J*53%19/19*V*.35,()=>O(.32+S*.05,.015,.24+S*.04,"#fffef4",0,.06,0,J),null,{lantai:1});return se}function Le(C,T){return"#"+new je(C).multiplyScalar(T).getHexString()}let we=!1,Ge=[],Re=[],Je=0,$e=0,Ze=null,ie={fps:0},dt=matchMedia("(prefers-reduced-motion: reduce)").matches;function We(){!we&&!n&&(we=!0,requestAnimationFrame(Qe))}function Qe(C){if(we=!1,n)return;let T=C-Je;if(Je=C,T>0&&T<250){if(Re.push(T),Re.length>=24){let V=1e3*Re.length/Re.reduce((u,S)=>u+S,0);if(Re=[],ie.fps=Math.round(V),V<45&&o>1)o=Math.max(1,o-.25);else if(V<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(V)),n))return}else s=0}}else Re=[];let R=Ge;Ge=[],Ge=R.filter(V=>V(C)!==!0).concat(Ge),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout($e),Ge.length?We():o<a&&($e=setTimeout(()=>{!we&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}p.addEventListener("change",We);function Fe(){let{W:C,D:T,H:R}=nt,V=new le(0,R*.36,0),u=(h.aspect<1?new le(.72,.86,.8):new le(.56,.58,.82)).normalize(),S=h.clone(),F=5,y=120;for(let L=0;L<24;L++){let Q=(F+y)/2;S.position.copy(V).addScaledVector(u,Q),S.lookAt(V),S.updateMatrixWorld();let ee=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([f,g])=>[-.3,R].forEach(P=>{P===R&&f>0&&g>0||(q.set(f*C/2,P,g*T/2).project(S),(Math.abs(q.x)>.94||Math.abs(q.y)>.93)&&(ee=!1))})),ee?y=Q:F=Q}return[V.clone().addScaledVector(u,y),V]}let st=0;function qe(C){let T=++st,[R,V]=Fe(),u=h.position.clone(),S=p.target.clone(),F=L=>{h.position.lerpVectors(u,R,L),p.target.lerpVectors(S,V,L),h.lookAt(p.target)};if(C||dt){F(1),p.enabled=!0,p.update(),We();return}p.enabled=!1;let y=0;Ge.push(L=>{if(T!==st)return!0;y=y||L;let Q=Math.min(1,(L-y)/900);if(F(1-Math.pow(1-Q,3)),Q>=1)return p.enabled=!0,p.update(),!0}),We()}function Ke(C){c.remove(C),C.traverse(T=>{T.geometry&&T.geometry.dispose(),T.material&&T.material!==U&&T.material!==x&&(T.material.map&&T.material.map.dispose(),T.material.dispose())})}function Z(C,T){let R=Ze;Ze=Ie(C),c.add(Ze),R&&Ke(R),d.intensity=[2,1.75,1.35][C.stres],m.intensity=[1.8,1.6,1.25][C.stres];let V=ue.slice(),u=Ze;if(!T&&!dt){V.forEach((F,y)=>{y&&F.scale.setScalar(.001)});let S=0;Ge.push(F=>{if(u!==Ze)return!0;S=S||F;let y=!0;return V.forEach((L,Q)=>{if(!Q)return;let ee=Math.max(0,Math.min(1,(F-S-250-Q*38)/380)),f=ee<=0?.001:1+2.4*Math.pow(ee-1,3)+1.4*Math.pow(ee-1,2);L.scale.setScalar(Math.max(.001,f)),ee<1&&(y=!1)}),y})}qe(T)}function E(){Ge=[],st++,p.enabled=!0,ue.forEach(C=>C.scale.setScalar(1)),qe(!0)}let ce=new Yn,pe=new Xe,M=null;e.addEventListener("pointerdown",C=>{M=[C.clientX,C.clientY]}),e.addEventListener("pointercancel",()=>{M=null}),e.addEventListener("pointerup",C=>{if(!Ze||!M||Math.hypot(C.clientX-M[0],C.clientY-M[1])>8)return;let T=e.getBoundingClientRect();pe.set((C.clientX-T.left)/T.width*2-1,1-(C.clientY-T.top)/T.height*2),ce.setFromCamera(pe,h);let R=ce.intersectObject(Ze,!0).map(u=>{let S=u.object;for(;S&&!(S.userData&&S.userData.nama);)S=S.parent;return S}).filter(Boolean)[0],V=R&&R.userData.info;if(i.ketik(V?R.userData.nama:null),V&&!dt){let u=0;Ge.push(S=>{u=u||S;let F=Math.min(1,(S-u)/360);return R.scale.setScalar(1+Math.sin(F*Math.PI)*.12),F>=1}),We()}}),e.addEventListener("webglcontextlost",C=>{C.preventDefault(),!n&&i.hilang&&i.hilang()});function X(){let C=t.getBoundingClientRect();n||!C.width||!C.height||(r.setSize(C.width,C.height,!1),h.aspect=C.width/C.height,h.updateProjectionMatrix(),Ze&&qe(!0),We())}let Y=new ResizeObserver(X);return Y.observe(t),X(),Object.assign(ie,{pasang:Z,siap:E,barang:()=>ue.map(C=>C.userData.nama),bil:C=>ue.filter(T=>T.userData.nama===C).length,skrin:C=>{let T=ue.find(u=>u.userData.nama===C);new zn().setFromObject(T).getCenter(q).project(h);let V=e.getBoundingClientRect();return[V.left+(q.x+1)/2*V.width,V.top+(1-q.y)/2*V.height]},mati:()=>{n=!0,clearTimeout($e),Y.disconnect(),p.dispose(),Ze&&Ke(Ze),U.dispose(),x.dispose(),_.dispose(),r.dispose()}})}var $u="#111111";function Qu(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let p=new Qt,d=new Pt(34,1,.1,300),m=new bn(d,e);m.enablePan=!1,m.minPolarAngle=.4,m.maxPolarAngle=1.5,m.minDistance=4,m.maxDistance=75;let _=new en(13227263,5525642,2.1);p.add(_);let U=new kt(16773320,1.7);U.position.set(7,12,9),p.add(U);let x=new kt(16769696,1.2);x.position.set(0,7,-14),p.add(x);let v=new Ht(new Uint8Array([120,195,255]),3,1,Jt);v.needsUpdate=!0;let D=new qt({vertexColors:!0,gradientMap:v}),W=new ft({color:$u,side:At}),B=new ft({vertexColors:!0}),te=null,q=.05,w=new xt,H=new Nt,ae=new Zt,O=new le,I=new le(1,1,1);function j(f,g){let P=new je(g),b=f.attributes.position.count,K=new Float32Array(b*3);for(let J=0;J<b;J++)K[J*3]=P.r,K[J*3+1]=P.g,K[J*3+2]=P.b;return f.setAttribute("color",new Ot(K,3)),f}function se(f,g,P,b,K,J,re,G,A,k){w.compose(O.set(b,K,J),H.setFromEuler(ae.set(G||0,re||0,A||0)),I),f.applyMatrix4(w),j(f,P),(k?te.n:te.g).push(f),g&&(g.applyMatrix4(w),te.h.push(g))}let ue=(f,g,P,b,K,J,re,G,A,k)=>se(new at(f,g,P),new at(f+q*2,g+q*2,P+q*2),b,K,J+g/2,re,G,A,k),N=(f,g,P,b,K,J,re,G)=>se(new at(f,g,P),null,b,K,J+g/2,re,G),oe=(f,g,P,b,K,J,re,G)=>se(new at(f,g,P),null,b,K,J+g/2,re,G,0,0,1),$=(f,g,P,b,K)=>se(new yt(f,8,6),null,g,P,b,K,0,0,0,1),_e=(f,g,P,b,K,J,re,G,A,k)=>se(new Tt(f,g,P,k||12),new Tt(f+q,g+q,P+q*2,k||12),b,K,J+P/2,re,0,G,A),de=(f,g,P,b,K,J)=>{let re=new yt(f,14,10),G=new yt(f+q,14,10);J&&(re.scale(1,J,1),G.scale(1,J,1)),se(re,G,g,P,b,K)};function ye(f,g,P,b,K,J){let re=te;te={g:[],h:[],n:[],t:[]},f();let G=new bt;return[["g",D],["h",W],["n",B]].forEach(([A,k])=>{te[A].length&&G.add(new lt(Gt(te[A]),k))}),te.t.forEach(A=>G.add(A)),G.position.set(g||0,P||0,b||0),G.rotation.y=K||0,(J||Le).add(G),te=re,G}function ke(f,g,P,b,K,J,re){let G=document.createElement("canvas"),A=110;G.width=Math.round(f*A),G.height=Math.round(g*A),J(G.getContext("2d"),G.width,G.height);let k=new rn(G);k.colorSpace=Dt,k.anisotropy=4;let ne=new lt(new Ut(f,g),new ft({map:k}));ne.position.set(P,b,K),ne.rotation.y=re||0,te.t.push(ne)}let Pe=(f,g,P,b,K,J)=>{f.fillStyle=J,f.font=`800 ${K}px "Plus Jakarta Sans", sans-serif`,f.textAlign="center",f.textBaseline="middle",f.fillText(g,P,b)},ze=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],xe=7,fe=()=>(xe=xe*16807%2147483647)/2147483647,Oe={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Ve(f,g){return f.onBeforeCompile=P=>{Object.assign(P.uniforms,Oe),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${g?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},f.customProgramCacheKey=()=>"orang"+(g?1:0),f}let De=Ve(new qt({gradientMap:v})),Be=Ve(new ft({color:$u,side:At})),Ye=Ve(new qt({gradientMap:v}),1),Se=Ve(new ft({})),Ne=(f,g,P,b)=>(f.translate(g,P,b),f),nt=f=>(f.deleteAttribute("uv"),f),ge=(f,g,P,b,K)=>Ne(new Tt(f,g,P,K||8),0,b,0),ve=(f,g,P,b)=>{let K=new yt(f,9,7);return K.scale(1,b||1,1),Ne(K,0,g,P||0)},Ie={badan:ge(.2,.27,.8,.75),kaki:ge(.17,.15,.4,.2),kepala:ve(.21,1.32,0,1.08),rambut:ve(.225,1.4,-.05,.85),tudung:ve(.265,1.29,-.045,1.2),muka:ve(.18,1.32,.1,1),songkok:ge(.2,.22,.18,1.53),mata:Gt([Ne(new at(.04,.05,.03),-.07,1.35,1*.2),Ne(new at(.04,.05,.03),.07,1.35,.2)]),mataT:Gt([Ne(new at(.04,.05,.03),-.07,1.35,.275),Ne(new at(.04,.05,.03),.07,1.35,.275)]),luar:Gt([ge(.245,.315,.88,.75),ve(.265,1.34,-.02,1.12)]),luarT:Gt([ge(.245,.315,.88,.75),ve(.31,1.29,-.045,1.19)]),lengan:Gt([(()=>{let f=new at(.1,.55,.1);return f.rotateZ(.3),Ne(f,-.33,1.35,0)})(),(()=>{let f=new at(.1,.55,.1);return f.rotateZ(-.3),Ne(f,.33,1.35,0)})()]),bendera:Gt([Ne(new at(.03,.9,.03),.42,1.75,0),Ne(new at(.46,.3,.03),.66,2.04,0)]),telefon:Ne(new at(.13,.2,.03),-.24,1.6,.28),kerusi:Gt([Ne(new at(.5,.06,.36),0,.42,-.12),Ne(new at(.5,.5,.06),0,.72,-.24),Ne(new at(.4,.42,.24),0,.21,-.12)])},Le,we,Ge,Re=[],Je=[],$e=null,Ze="#C8102E",ie="#ffffff",dt=f=>{let g=new je(f);return .3*g.r+.6*g.g+.1*g.b>.45},We=(f,g)=>"#"+new je(f).multiplyScalar(g).getHexString(),Qe=f=>f.traverse(g=>{g.geometry&&g.geometry.dispose(),g.material&&![D,W,B,De,Be,Ye,Se].includes(g.material)&&(g.material.map&&g.material.map.dispose(),g.material.dispose()),g.isInstancedMesh&&g.dispose()});function Fe(f){we&&(we.removeFromParent(),Qe(we)),we=new bt,Le.add(we),xe=11;let g=[],P=f===2?25:22;for(let G=0;G<19;G++)for(let A=0;A<P;A++){let k=(A-(P-1)/2)*.98+(fe()-.5)*.34+G%2*.3,ne=-4+G*.94+(fe()-.5)*.3;if(Math.abs(k)<.55&&G<7||Math.abs(k)>10.4)continue;let he=G<7;!he&&fe()<.1||g.push({x:k,z:ne,duduk:he,o:Math.min(.93,.02+(he?G*.035:.24+(G-7)*.045)+fe()*.14)})}if(g.length>a){let G=g.length/a,A=[];for(let k=0;k<a;k++)A.push(g[Math.floor(k*G)]);g.length=0,g.push(...A)}let b=[Ze,"#ffffff","#ffffff",ie,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],K=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];g.forEach(G=>{G.j=fe()<o.tudung?"t":fe()<o.tudung*.5?"s":"r",G.b=b[Math.floor(fe()*b.length)],G.k=ze[Math.floor(fe()*4)],G.td=K[Math.floor(fe()*K.length)],G.sk=.92+fe()*.16,G.ph=fe()*6.28,G.gh=fe()*.95,G.ry=Math.PI-Math.atan2(G.x,14)*-1+(fe()-.5)*.2});let J=(G,A,k,ne)=>{if(!k.length)return null;let he=Ie[G].clone(),Te=new mn(he,A,k.length),Ue=new Float32Array(k.length*4),Ae=new je;return k.forEach((Ee,He)=>{let it=Ee.sk;w.compose(O.set(Ee.x,Ee.duduk&&G!=="kerusi"?-.12:0,Ee.z),H.setFromEuler(ae.set(0,Math.atan2(-Ee.x,-7.5-Ee.z)+(Ee.ry-Math.PI)*.2,0)),new le(it,it,it)),Te.setMatrixAt(He,w),ne&&Te.setColorAt(He,Ae.set(ne(Ee,He))),Ue.set([Ee.ph,G==="kerusi"?-9:Ee.o,Ee.duduk?1:0,G==="kerusi"?99:Ee.gh],He*4)}),he.setAttribute("aP",new xi(Ue,4)),Te.frustumCulled=!1,we.add(Te),Te},re=G=>g.filter(A=>G.includes(A.j));J("badan",De,g,G=>G.b),J("kaki",De,g,()=>"#2b2f3a"),J("kepala",De,re("rs"),G=>G.k),J("rambut",De,re("r"),(G,A)=>A%9?"#1b1713":"#d5d7dd"),J("songkok",De,re("s"),()=>"#15151b"),J("tudung",De,re("t"),G=>G.td),J("muka",De,re("t"),G=>G.k),J("mata",Se,re("rs"),()=>"#111"),J("mataT",Se,re("t"),()=>"#111"),J("luar",Be,re("rs")),J("luarT",Be,re("t")),J("lengan",Ye,g,G=>G.k),J("kerusi",De,g.filter(G=>G.duduk),()=>"#d7262e"),J("bendera",De,g.filter((G,A)=>!G.duduk&&A%5===0),(G,A)=>A%3?Ze:ie),J("telefon",Se,g.filter((G,A)=>A%9===4),()=>"#d8f2ff")}function st(f,g,P){P=P||{};let b=P.duduk?.5:.85;P.duduk?ue(.4,.16,.5,"#2b2f3a",0,.42,.22):(_e(.13,.13,.85,"#2b2f3a",-.14,0,0),_e(.13,.13,.85,"#2b2f3a",.14,0,0)),_e(.3,.36,.75,f,0,b,0),P.tanpaLengan||(_e(.09,.09,.55,f,-.4,b+.12,.12,-.5),_e(.09,.09,.55,f,.4,b+.12,.12,-.5)),P.td?(de(.33,P.td,0,b+1,-.03,1.15),de(.24,ze[g],0,b+1.02,.13)):(de(.27,ze[g],0,b+1,0,1.1),de(.275,P.rambut||"#1b1713",0,b+1.12,-.06,.8),P.panjang&&de(.29,P.rambut||"#1b1713",0,b+.92,-.12,1.2),P.songkok&&_e(.26,.28,.24,"#15151b",0,b+1.15,0)),N(.05,.06,.03,"#111",-.09,b+1,P.td?.36:.27),N(.05,.06,.03,"#111",.09,b+1,P.td?.36:.27)}function qe(f){o=f,Ze=f.warna.u,ie=f.warna.c;let g=f.kaw,P=dt(Ze)?"#111111":"#ffffff";Le&&(p.remove(Le),Qe(Le),we=null),Le=new bt,p.add(Le),Re=[],Je=[];let b=["#1b2050","#25205a","#1a1d3a"][g];p.background=new je(b),p.fog=new tr(p.background,46,95),ye(()=>{N(90,.3,74,g===0?"#3f7d46":g===1?"#5a5c6b":"#467a4c",0,-.3,-2),xe=5;for(let G=0;G<46;G++)N(1+fe()*1.6,.02,.5+fe(),g===1?"#6a6c7c":"#4b8f53",(fe()-.5)*46,0,(fe()-.5)*36);{$(2,"#fff3c4",-24,27,-40);for(let G=0;G<50;G++)$(.09+fe()*.08,"#ffffff",(fe()-.5)*90,14+fe()*26,-42)}}),ye(()=>{ue(14,1.2,5,"#2b2f3a",0,0,-9.2),N(14,.5,.06,Ze,0,.35,-6.66);for(let G=0;G<14;G++)N(.5,.5,.08,G%2?ie:Ze,-6.5+G,.35,-6.65);N(13.8,.05,4.8,We(Ze,.62),0,1.2,-9.2),[0,1,2].forEach(G=>ue(1.5,.4*(3-G),.45,"#3a3f4d",7.9,0,-8+(G-1)*-0+G*.45)),ue(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(G=>{ue(.3,9,.3,"#9aa0aa",G,0,-11.2),ue(.3,9,.3,"#9aa0aa",G,0,-6.9),ue(.26,.26,4.4,"#9aa0aa",G,8.8,-9.05)}),ue(13,.28,.28,"#9aa0aa",0,8.8,-11.2),ue(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((G,A)=>{ue(.35,.4,.4,"#22252e",G,8.35,-6.85),$(.17,["#ffe45c","#ff8a8a","#fff"][A%3],G,8.35,-6.75)}),[-7.9,7.9].forEach(G=>{for(let A=0;A<3;A++)ue(1.35,1.25,1,"#1d2029",G,0+A*1.3,-6.4-(G>0,0)),_e(.42,.42,.06,"#4a4f5e",G,.6+A*1.3,-5.88,Math.PI/2),_e(.16,.16,.08,"#111",G,.6+A*1.3,-5.85,Math.PI/2)}),ke(11.2,4.7,0,3.75,-11.28,(G,A,k)=>{let ne=G.createLinearGradient(0,0,0,k);ne.addColorStop(0,Ze),ne.addColorStop(1,We(Ze,.55)),G.fillStyle=ne,G.fillRect(0,0,A,k),G.save(),G.globalAlpha=.13,G.fillStyle="#fff";for(let Ee=0;Ee<24;Ee+=2)G.beginPath(),G.moveTo(A/2,k*1.05),G.arc(A/2,k*1.05,A,Math.PI+Ee*Math.PI/24,Math.PI+(Ee+1)*Math.PI/24),G.fill();G.restore(),G.fillStyle="#FFE45C",G.fillRect(0,k*.88,A,k*.12);let he=(Ee,He)=>Math.min(He,A*1.4/Math.max(6,Ee.length)),Te=f.tajuk.toUpperCase(),Ue=f.sub.toUpperCase(),Ae=f.tempat.toUpperCase();Pe(G,Te,A/2,k*.2,he(Te,k*.17),P),Pe(G,Ue,A/2,k*.38,he(Ue,k*.1),P==="#ffffff"?"#FFE45C":P),Pe(G,Ae,A/2,k*.945,he(Ae,k*.062),"#111")})}),f.bendera&&[-1,1].forEach(G=>ye(()=>{[-1.1,1.1].forEach(A=>_e(.03,.03,.5,"#9aa0aa",A,8.35,0)),ue(2.7,1.8,.06,"#ffffff",0,6.55,0),ke(2.7,1.8,0,7.45,.1,(A,k,ne)=>A.drawImage(f.bendera,0,0,k,ne))},2.7*G,0,-11.1)),[[-4.4,"#ffffff",1,f.tudung>.2?{td:Ze}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:f.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:f.tudung>.2?"#f8fafc":null}]].forEach(([G,A,k,ne])=>ye(()=>{ue(.75,.14,.7,"#3a3f4d",0,.3,0),ue(.75,.9,.13,"#3a3f4d",0,.42,-.36),st(A,k,Object.assign({duduk:1},ne))},G,1.25,-10,0)),ye(()=>{ue(.95,1.02,.55,"#a9683a",0,0,0),ue(1.1,.1,.7,"#7a4524",0,1.02,0),N(.55,.5,.04,"#FFE45C",0,.3,.29),_e(.02,.02,.4,"#22252e",0,1.1,.1),de(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ge=ye(()=>{st(f.saya.baju,f.saya.kulit,{tanpaLengan:1,songkok:f.saya.songkok,td:f.saya.tudung,rambut:f.saya.rambut,panjang:f.saya.panjang}),N(.12,.12,.04,f.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ge.scale.setScalar(1.12),[-1,1].forEach(G=>{let A=ye(()=>{_e(.09,.09,.5,f.saya.baju,0,-.5,0),de(.1,ze[0],0,-.55,0)},.33*G,1.52,0,0,Ge);A.userData.s=G,Re.push(A)}),[-5,-1.7,1.7,5].forEach((G,A)=>{let k=new si(1.7,11,18,1,!0);k.translate(0,-5.5,0);let ne=new lt(k,new ft({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][A],transparent:!0,opacity:.1,depthWrite:!1,side:Kt,blending:Ji,fog:!1}));ne.position.set(G,8.4,-6.8),ne.userData.i=A,Le.add(ne),Je.push(ne)}),ye(()=>{let G=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];G.forEach(([k,ne])=>_e(.07,.07,5,"#d8dbe2",k,0,ne));let A=(k,ne)=>{for(let he=0;he<=12;he++){let Te=he/12,Ue=4.95-Math.sin(Te*Math.PI)*1;$(.11,["#ffe9a0","#ffd24d","#fff6d8"][he%3],k[0]+(ne[0]-k[0])*Te,Ue,k[1]+(ne[1]-k[1])*Te)}};A(G[0],G[1]),A(G[1],G[2]),A(G[3],G[4]),A(G[4],G[5]),A(G[2],G[5]),[-9.6,9.6].forEach((k,ne)=>[-1.2,0,1.2].forEach((he,Te)=>{Math.abs(k+he)<8.6||(_e(.04,.04,4,"#d9b13b",k+he,0,-9.5),ue(.85,1.7,.05,Te%2?ie:Ze,k+he+.45,2.2,-9.5))}))});let K=(G,A,k,ne,he,Te)=>ye(()=>{ue(2.9,.95,.95,"#c98a4b",0,0,.3),N(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(Ue=>_e(.05,.05,2.5,"#d8dbe2",Ue,0,-.6));for(let Ue=0;Ue<6;Ue++)N(.5,.1,2.1,Ue%2?"#ffffff":he,-1.25+Ue*.5,2.45,.1);oe(2.4,.07,.08,"#fff6d8",0,2.3,.4),Te(),st(he,1,{td:ne==="BURGER"?null:"#f1d9a8"}),ke(2.6,.55,0,2.95,.75,(Ue,Ae,Ee)=>{Ue.fillStyle="#111",Ue.fillRect(0,0,Ae,Ee),Pe(Ue,ne,Ae/2,Ee/2+2,Ee*.6,"#FFE45C")})},G,0,A,k),J=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((G,A)=>{_e(.17,.15,.42,G,-.95+A*.6,1.02,.4)}),re=()=>{ue(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(G=>{_e(.13,.15,.14,"#e0a458",G,1.1,.35)}),_e(.08,.08,.3,"#d7262e",.5,1,.35),_e(.08,.08,.3,"#F2B705",.75,1,.35)};K(-14,1,1.25,"AIR BALANG","#137a55",J),K(14,0,-1.25,"BURGER","#d7262e",re),K(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{_e(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let G=0;G<5;G++)N(.4,.09,.1,"#a77a5a",.6,1+G*.05,.2+G*.08)}),g===1&&(K(14.3,5,-1.35,"APAM BALIK","#F2B705",re),K(-14.6,11,1.45,"NASI LEMAK","#e07a5f",J),K(14.6,10,-1.45,"ABC","#7B4FD0",J)),ye(()=>{if(xe=21,g===0){let G=(A,k,ne)=>{[-1.4,1.4].forEach(he=>[-1,1].forEach(Te=>ue(.2,.9,.2,"#5f3319",A+he*ne,0,k+Te*ne))),ue(3.8*ne,1.9*ne,2.8*ne,"#9a6237",A,.9,k),ue(4.7*ne,.25,2.2*ne,"#6d2a20",A,.9+2.2*ne,k+.9*ne,0,.55),ue(4.7*ne,.25,2.2*ne,"#6d2a20",A,.9+2.2*ne,k-.9*ne,0,-.55),oe(.7,.8,.06,"#ffd977",A-1*ne,1.6,k+1.42*ne),oe(.7,.8,.06,"#ffd977",A+1*ne,1.6,k+1.42*ne)};G(-17,-15,1.2),G(17,-16,1.3),G(-24,-8,1.1),G(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([A,k,ne])=>{_e(.14,.24,ne,"#7a5634",A,0,k,0,.05);for(let he=0;he<7;he++){let Te=he*.9;ue(2,.09,.42,he%2?"#2f8f4e":"#267a42",A-.15+Math.cos(Te)*.9,ne-.1,k+Math.sin(Te)*.9,-Te,0,-.35)}})}if(g===1){let G=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let A=0;A<14;A++){let k=-27.5+A*4.2,ne=-17;ue(4,6.4,3,G[A%6],k,0,ne),N(3.4,2,.1,"#3a4a63",k,.2,ne+1.52),oe(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][A%4],k,2.5,ne+1.55),[-1.1,0,1.1].forEach(he=>(fe()<.6?oe:N)(.7,1.2,.08,"#ffd977",k+he,4,ne+1.53))}}g===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([G,A,k],ne)=>{ue(7,k,4,["#5b6a94","#6f7fae","#4f5d86"][ne%3],G,0,A);for(let Te=1.4;Te<k-1;Te+=1.6){N(7,.12,.3,"#8f9cc4",G,Te-.35,A+2.1);for(let Ue=-2.8;Ue<=2.8;Ue+=1.12)fe()<.62&&oe(.62,.75,.06,fe()<.3?"#cfe8ff":"#ffd977",G+Ue,Te,A+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([G,A,k])=>{ue(2.9,.7,1.5,k,G,.3,A),ue(1.6,.6,1.35,"#9fd4ee",G-.1,1,A),[-.9,.9].forEach(ne=>_e(.32,.32,1.6,"#15151b",G+ne,.02,A,Math.PI/2))})}),Fe(g);{let A=new Ut(.2,.13),k=new ft({side:Kt});$e=new mn(A,k,420);let ne=new Float32Array(420*4),he=new je;for(let Te=0;Te<420;Te++)w.compose(O.set((fe()-.5)*20,0,-7+fe()*13),H.setFromEuler(ae.set(fe()*6,fe()*6,0)),I),$e.setMatrixAt(Te,w),$e.setColorAt(Te,he.set(["#FFE45C",Ze,"#ffffff","#7ce0ff"][Te%4])),ne.set([fe()*6.28,fe(),0,0],Te*4);A.setAttribute("aP",new xi(ne,4)),k.onBeforeCompile=Te=>{Te.uniforms.uT=Oe.uT,Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},$e.frustumCulled=!1,$e.visible=!1,Le.add($e)}}let Ke=0,Z=0,E=[];function ce(f){let g=d.aspect<1,P=g?.62:1;if(f===2)return{p:new le(g?1.7:2.6,g?5:4.1,g?-11.1:-10.9),q:new le(g?-.4:-1.2,.6,g?2:2.5),f:g?62:48};let b=f?new le(0,3.3,-9):new le(0,g?1.2:2.2,-2.5),K=(f?new le(.2,.17,1):new le(g?.42:.5,g?.72:.5,1)).normalize(),J=d.clone(),re=f?[[-7*P,.6,-9],[7*P,.6,-9],[-6.6*P,6.8,-11],[6.6*P,6.8,-11]]:[[-13*P,0,-7],[13*P,0,-7],[-11*P,0,12],[11*P,0,12],[-7*P,8.9,-11],[7*P,8.9,-11]];J.fov=34,J.updateProjectionMatrix();let G=5,A=74;for(let k=0;k<22;k++){let ne=(G+A)/2;J.position.copy(b).addScaledVector(K,ne),J.lookAt(b),J.updateMatrixWorld(),re.every(([he,Te,Ue])=>(O.set(he,Te,Ue).project(J),Math.abs(O.x)<.97&&Math.abs(O.y)<(f?.8:.9)))?A=ne:G=ne}return{p:b.clone().addScaledVector(K,A),q:b,f:34}}function pe(f,g){Z=f;let P=++Ke,b=ce(f),K=d.position.clone(),J=m.target.clone(),re=d.fov,G=k=>{d.position.lerpVectors(K,b.p,k),m.target.lerpVectors(J,b.q,k),d.fov=re+(b.f-re)*k,d.updateProjectionMatrix(),d.lookAt(m.target)};if(i.pandang(f),g||n||f===2||re>40){G(1),m.enabled=!0,m.update(),S();return}m.enabled=!1;let A=0;E.push(k=>{if(P!==Ke)return!0;A=A||k;let ne=Math.min(1,(k-A)/1100);if(G(ne<.5?4*ne*ne*ne:1-Math.pow(-2*ne+2,3)/2),ne>=1)return m.enabled=!0,m.update(),!0}),S()}let M=!1,X=[],Y=0,C=.08,T=0,R=0,V=-1,u={fps:0};function S(){!M&&!s&&(M=!0,requestAnimationFrame(F))}function F(f){if(M=!1,s)return;let g=f-Y;if(Y=f,g>0&&g<400){if(X.push(g),X.length>=30){let J=1e3*X.length/X.reduce((re,G)=>re+G,0);if(X=[],u.fps=Math.round(J),J<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(J<28&&h<=1&&a>240&&o)a=240,Fe(o.kaw);else if(J<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(u.fps),s))return}else r=0}}else X=[];let P=Math.min(.05,g/1e3||0);Oe.uT.value+=n?0:P;let b=Oe.uT.value;Oe.uSorak.value+=(C-Oe.uSorak.value)*Math.min(1,P*5),Oe.uHadir.value+=Math.sign(T-Oe.uHadir.value)*Math.min(Math.abs(T-Oe.uHadir.value),P*.42),n&&(Oe.uSorak.value=C,Oe.uHadir.value=T),Oe.uHadir.value!==V&&(V=Oe.uHadir.value,i.hadir(V)),Ge&&(Ge.rotation.y=Math.sin(b*.9)*.28*R,Ge.position.y=1.25+Math.abs(Math.sin(b*4))*.04*R,Re.forEach(J=>{let re=J.userData.s;J.rotation.z=re*(.25+R*(re>0?1.9+Math.sin(b*5)*.55:.55+Math.sin(b*3.1)*.4)),J.rotation.x=-.5-R*.35})),Je.forEach(J=>{J.rotation.z=Math.sin(b*.7+J.userData.i*1.7)*.4,J.rotation.x=-.55+Math.sin(b*.5+J.userData.i)*.25,J.material.opacity=(.07+Oe.uSorak.value*.09)*(Z===2?.35:1)});let K=E;E=[],E=K.filter(J=>J(f)!==!0).concat(E),l.render(p,d),(!document.hidden&&!n||E.length)&&S()}m.addEventListener("change",S),document.addEventListener("visibilitychange",S),e.addEventListener("webglcontextlost",f=>{f.preventDefault(),!s&&i.hilang&&i.hilang()});function y(){let f=t.getBoundingClientRect();s||!f.width||!f.height||(l.setSize(f.width,f.height,!1),d.aspect=f.width/f.height,d.updateProjectionMatrix(),pe(Z,!0))}let L=0,Q=new ResizeObserver(()=>{cancelAnimationFrame(L),L=requestAnimationFrame(y)});Q.observe(t),y();function ee(f){f.hadir!==void 0&&(T=f.hadir),f.kini!==void 0&&(Oe.uHadir.value=f.kini),f.sorak!==void 0&&(C=f.sorak),f.cakap!==void 0&&(R=f.cakap),f.konfeti!==void 0&&$e&&($e.visible=f.konfeti&&!n),S()}return Object.assign(u,{pasang:f=>{qe(f),S()},kamera:pe,suasana:ee,keadaan:()=>({hadir:Oe.uHadir.value,sorak:Oe.uSorak.value,tuju:C,sudut:Z,konfeti:!!($e&&$e.visible),bil:we?we.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(L),Q.disconnect(),m.dispose(),document.removeEventListener("visibilitychange",S),Le&&Qe(Le),[D,W,B,De,Be,Ye,Se,v].forEach(f=>f.dispose()),Object.values(Ie).forEach(f=>f.dispose()),l.dispose()}})}var ef="#111111";function tf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qt,h=new Pt(34,1,.1,300),p=new en(16777215,14203274,2);c.add(p);let d=new kt(16773320,1.7);d.position.set(7,12,9),c.add(d);let m=new kt(16769696,1.2);m.position.set(0,7,-14),c.add(m);let _=new Ht(new Uint8Array([120,195,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:ef,side:At}),v=new ft({vertexColors:!0}),D=null,W=.05,B=new xt,te=new Nt,q=new Zt,w=new le,H=new le(1,1,1);function ae(y,L){let Q=new je(L),ee=y.attributes.position.count,f=new Float32Array(ee*3);for(let g=0;g<ee;g++)f[g*3]=Q.r,f[g*3+1]=Q.g,f[g*3+2]=Q.b;return y.setAttribute("color",new Ot(f,3)),y}function O(y,L,Q,ee,f,g,P,b,K,J){B.compose(w.set(ee,f,g),te.setFromEuler(q.set(b||0,P||0,K||0)),H),y.applyMatrix4(B),ae(y,Q),(J?D.n:D.g).push(y),L&&(L.applyMatrix4(B),D.h.push(L))}let I=(y,L,Q,ee,f,g,P,b,K,J)=>O(new at(y,L,Q),new at(y+W*2,L+W*2,Q+W*2),ee,f,g+L/2,P,b,K,J),j=(y,L,Q,ee,f,g,P,b)=>O(new at(y,L,Q),null,ee,f,g+L/2,P,b),se=(y,L,Q,ee,f,g,P,b)=>O(new at(y,L,Q),null,ee,f,g+L/2,P,b,0,0,1),ue=(y,L,Q,ee,f)=>O(new yt(y,8,6),null,L,Q,ee,f,0,0,0,1),N=(y,L,Q,ee,f,g,P,b,K,J)=>O(new Tt(y,L,Q,J||12),new Tt(y+W,L+W,Q+W*2,J||12),ee,f,g+Q/2,P,0,b,K),oe=(y,L,Q,ee,f,g)=>{let P=new yt(y,14,10),b=new yt(y+W,14,10);g&&(P.scale(1,g,1),b.scale(1,g,1)),O(P,b,L,Q,ee,f)};function $(y,L,Q,ee,f,g){let P=D;D={g:[],h:[],n:[],t:[]},y();let b=new bt;return[["g",U],["h",x],["n",v]].forEach(([K,J])=>{D[K].length&&b.add(new lt(Gt(D[K]),J))}),D.t.forEach(K=>b.add(K)),b.position.set(L||0,Q||0,ee||0),b.rotation.y=f||0,(g||ze).add(b),D=P,b}function _e(y,L,Q,ee,f,g,P){let b=document.createElement("canvas"),K=110;b.width=Math.round(y*K),b.height=Math.round(L*K),g(b.getContext("2d"),b.width,b.height);let J=new rn(b);J.colorSpace=Dt,J.anisotropy=4;let re=new lt(new Ut(y,L),new ft({map:J}));re.position.set(Q,ee,f),re.rotation.y=P||0,D.t.push(re)}let de=(y,L,Q,ee,f,g)=>{y.fillStyle=g,y.font=`800 ${f}px PJS, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(L,Q,ee)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ke=7,Pe=()=>(ke=ke*16807%2147483647)/2147483647,ze;function xe(y,L,Q){Q=Q||{};let ee=Q.duduk?.5:.85;Q.duduk?I(.4,.16,.5,"#2b2f3a",0,.42,.22):(N(.13,.13,.85,"#2b2f3a",-.14,0,0),N(.13,.13,.85,"#2b2f3a",.14,0,0)),N(.3,.36,.75,y,0,ee,0),Q.tanpaLengan||(N(.09,.09,.55,y,-.4,ee+.12,.12,-.5),N(.09,.09,.55,y,.4,ee+.12,.12,-.5)),Q.td?(oe(.33,Q.td,0,ee+1,-.03,1.15),oe(.24,ye[L],0,ee+1.02,.13)):(oe(.27,ye[L],0,ee+1,0,1.1),oe(.275,"#1b1713",0,ee+1.12,-.06,.8),Q.songkok&&N(.26,.28,.24,"#15151b",0,ee+1.15,0)),j(.05,.06,.03,"#111",-.09,ee+1,Q.td?.36:.27),j(.05,.06,.03,"#111",.09,ee+1,Q.td?.36:.27)}let fe=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function Oe(y,L,Q){let ee=new Pi;for(let f=0;f<=y*2;f++){let g=f*Math.PI/y,P=f%2?Q:L;ee[f?"lineTo":"moveTo"](Math.sin(g)*P,Math.cos(g)*P)}return ee}function Ve(y,L,Q,ee){let f={depth:L,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},g=new Ii(y,f);g.translate(0,0,ee),g.deleteAttribute("uv");let P=g.index?g.toNonIndexed():g;ae(P,Q),D.g.push(P)}function De(y){let L=fe[y],Q=new bt,ee=D;D={g:[],h:[],n:[],t:[]};let f=(re,G,A,k,ne)=>{let he=new Ii(Oe(re,G,A),{depth:k,bevelEnabled:!1});return he.translate(0,0,ne),he};if(Ve(Oe(L.n,L.r,L.r*.62),.1,L.w,-.05),y>=1&&Ve(Oe(L.n,L.r*.8,L.r*.5),.1,L.w2,.06),y>=3){let re=Oe(24,L.r*1.28,L.r*.9);Ve(re,.05,"#ffe9a0",-.12)}let g=new Tt(L.r*.42,L.r*.42,.34,28).toNonIndexed();g.rotateX(Math.PI/2),g.deleteAttribute("uv"),ae(g,L.w),D.g.push(g);let P=new Tt(L.r*.33,L.r*.33,.4,28).toNonIndexed();P.rotateX(Math.PI/2),P.deleteAttribute("uv"),ae(P,L.b),D.g.push(P),Ve(Oe(5,L.r*.22,L.r*.1),.05,"#fff",.2);let b=new lt(Gt(D.g),U),K=y>=3?L.r*1.36:L.r*1.09,J=new lt(f(y>=3?24:L.n,K,K*(y>=3?.72:.65),.1,y>=3?-.16:-.09),Be);return Q.add(b,J),D=ee,Q}let Be=new ft({color:ef,side:At}),Ye=["#1f6f8b","#1f3a93","#6B3FA0","#a3182e"],Se=["#8fd3e8","#F2C230","#f0a63c","#F2C230"];function Ne(y){let L=D,Q;D={g:[],h:[],n:[],t:[]},N(.26,.26,1.9,"#fff8e3",0,-.95,0),N(.3,.3,.28,Ye[y],0,-.14,0),oe(.13,"#F2C230",0,0,.32),[-1,1].forEach(g=>N(.16,.16,.1,"#e3d3a6",0,g*.95-.05,0)),Q=new bt;let ee=new lt(Gt(D.g),U),f=new lt(Gt(D.h),Be);return ee.rotation.z=f.rotation.z=Math.PI/4,Q.add(ee,f),D=L,Q}function nt(y,L,Q,ee){N(.27,.27,.16,"#15151b",Q||0,y,ee||0),I(.78,.06,.78,"#15151b",Q||0,y+.16,ee||0),oe(.05,L,Q||0,y+.25,ee||0),j(.03,.32,.03,L,(Q||0)+.38,y-.1,(ee||0)+.3)}let ge,ve=[],Ie=[],Le,we,Ge=[],Re=null,Je=[],$e=0;function Ze(y,L){let Q=L.jan;$e=y,ze&&(c.remove(ze),ze.traverse(re=>{re.geometry&&re.geometry.dispose(),re.material&&![U,x,v,Be].includes(re.material)&&re.material.dispose(),re.isInstancedMesh&&re.dispose()})),ze=new bt,c.add(ze),Ge=[],ve=[],Ie=[],Je=[],c.background=new je("#7a1326"),ke=9,$(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let re=0;re<12;re++)for(let G=0;G<15;G++)(re+G)%2&&j(2,.01,2,"#dccba6",-11+re*2,0,-14+G*2);I(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,"#C8102E",0,.001,5),I(11,.35,5,"#8f1d2c",0,0,-8),I(9.6,.35,4.2,"#a92338",0,.35,-8.4),j(9.4,.04,.1,"#F2C230",0,.62,-6.28),j(10.8,.04,.1,"#F2C230",0,.27,-5.48),I(24,9,.4,"#f4ecda",0,0,-11.2);for(let re=0;re<15;re++)N(.42,.42,7.2,re%2?"#F2C230":"#f7d25a",-5.6+re*.8,.7,-10.8);for(let re=0;re<9;re++)oe(.85,"#E0A90E",-5.6+re*1.4,7.9,-10.6,.55);I(12.4,.5,.9,"#C8102E",0,8,-10.6),j(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(re=>[-9,-3.5,2,7.5].forEach(G=>{N(.42,.5,8.4,"#fffaf0",re,0,G),I(1.3,.4,1.3,"#F2C230",re,0,G),I(1.3,.35,1.3,"#F2C230",re,8.2,G)})),[-1,1].forEach(re=>{N(.32,.22,.6,"#c8573a",re*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([G,A,k])=>oe(k,G?"#ff9ab0":"#fff",re*4.3+G,A,-7.4))})}),[2.5,-4].forEach(re=>$(()=>{N(.04,.04,1.4,"#d9b13b",0,.3,0),N(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let G=0;G<10;G++){let A=G*Math.PI/5;ue(.16,"#fff6c9",Math.cos(A)*1.2,.5,Math.sin(A)*1.2)}},0,7,re));let ee=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],f=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(re=>{for(let G=0;G<5;G++)for(let A=0;A<2;A++){let k=re*(3.1+A*1.5),ne=-2.2+G*1.9,he=Math.floor(Pe()*9),Te=$(()=>{I(.75,.12,.7,"#8f1d2c",0,.3,0),I(.75,.85,.12,"#8f1d2c",0,.42,-.36),xe(ee[(he+G)%6],he%4,{duduk:1,tanpaLengan:1,td:(he+A)%2?f[he%4]:null,songkok:!((he+A)%2)&&he%3<2})},k,0,ne,-re*.75+Math.PI),Ue=[-1,1].map(Ae=>{let Ee=$(()=>{N(.08,.08,.5,ee[(he+G)%6],0,-.25,.22,-1.1),oe(.1,ye[he%4],0,.12,.5)},.28*Ae,1.05,.12,0,Te);return Ee.userData.q=Ae,Ee.userData.f=Pe()*6,Ee});Ge.push(...Ue)}}),$(()=>{N(.35,.5,1.1,"#7a4524",0,0,0),N(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),I(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(re=>[-1,1].forEach(G=>oe(.09,"#F2C230",re*.48,1.28,G*.48)))},0,.7,-8.2),ge=new bt,ze.add(ge);let g=!!L.graduan,P=g?Ye[y]:Q?"#1f3a93":"#22252e";$(()=>{N(.3,.36,.75,P,0,.85,0),g?(N(.36,.5,.8,P,0,.1,0),j(.09,.8,.04,"#ffffff",0,.75,.36),nt(2.06,Se[y])):Q?N(.36,.46,.85,P,0,.06,0):(N(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(G=>oe(.035,"#F2C230",0,1.2+G*.15,.34))),L.tudung?(oe(.33,"#F2C230",0,1.85,-.03,1.15),oe(.24,ye[L.kulit||0],0,1.87,.13)):(oe(.27,ye[L.kulit||0],0,1.85,0,1.1),oe(.275,L.rambut||"#1b1713",0,1.97,-.06,.8),L.panjang&&oe(.29,L.rambut||"#1b1713",0,1.77,-.12,1.2),L.songkok&&N(.26,.28,.24,"#15151b",0,2,0));let re=L.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,re),j(.05,.06,.03,"#111",.09,1.85,re);{let G=new Cn(.065,.016,6,10,Math.PI);G.rotateZ(Math.PI),O(G,null,"#7a2a20",0,1.75,re-.005)}},0,0,0,0,ge),!Q&&!g&&[-1,1].forEach(re=>{let G=$(()=>N(.13,.13,.8,"#22252e",0,-.8,0),.15*re,.82,0,0,ge);G.userData.q=re,ve.push(G)}),[-1,1].forEach(re=>{let G=$(()=>{N(.09,g?.17:.1,.55,P,0,-.55,0),oe(.1,ye[L.kulit||0],0,-.6,0)},.37*re,1.5,0,0,ge);G.userData.q=re,Ie.push(G)});let b=$(()=>{[[.4,.2,g?Se[y]:["#2a4fc0","#F2C230","#F2C230","#F2C230"][y]],[.405,.05,y?"#C8102E":"#ffffff"]].forEach(([G,A,k])=>{let ne=new Tt(G,G,A,28,1,!1);ne.scale(1.5,1,1),O(ne,null,k,0,1.24,0,0,0,.86)})},0,0,0,0,ge);b.visible=!1,ge.userData.sel=b,Le=g?Ne(y):De(y),ze.add(Le),we=new bt;for(let re=0;re<14;re++){let G=new Ut(.16,9);G.translate(0,4.9,0);let A=new lt(G,new ft({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Kt,blending:Ji}));A.rotation.z=re*Math.PI/7,we.add(A)}we.visible=!1,ze.add(we);let K=[90,160,260,420][y];Re=new mn(new Ut(.2,.13),new ft({side:Kt}),K),Re.userData.d=[...Array(K)].map(()=>(()=>{let re=(Pe()-.5)*13;return[re,Pe()*9,Math.abs(re)<1.5?-10+Pe()*3:-10+Pe()*8,Pe()*6.28,.8+Pe()]})());let J=new je;for(let re=0;re<K;re++)Re.setColorAt(re,J.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][re%4]));Re.visible=!1,Re.frustumCulled=!1,ze.add(Re)}let ie=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),dt=y=>y<=0?0:y>=1?1:1+2.4*Math.pow(y-1,3)+1.4*Math.pow(y-1,2),We=2.4,Qe=4.8,Fe=6.1,st=0,qe=!1,Ke=new le,Z=new le;function E(y,L,Q){h.position.copy(y),h.fov=Q,h.updateProjectionMatrix(),h.lookAt(L)}function ce(y,L){let Q=h.aspect<1,ee=ie(y/We),f=9-ee*15.4,g=f>-5.6?0:f>-6.4?.35:.7,P=y<We?1:0;ge.position.set(0,g+P*Math.abs(Math.sin(y*9))*.05,f),ge.rotation.y=Math.PI+ie((y-Qe+.5)/.5)*Math.PI,ve.forEach(he=>{he.rotation.x=P*Math.sin(y*9)*.6*he.userData.q});let b=ie((y-3.6)/.5)*(1-ie((y-4.4)/.4)),K=y>5?Math.sin(Math.min(1,(y-5)/.3)*Math.PI/2):0;Ie.forEach(he=>{he.rotation.x=-P*Math.sin(y*9)*.5*he.userData.q-b*1.2,he.rotation.z=he.userData.q*(.15+(he.userData.q>0?K*(2.5+Math.sin(L*8)*.25):0))});let J=ie((y-We)/.7),re=ie((y-3.75)/.55),G=Ke.set(.2,1.25,.42).applyAxisAngle(w.set(0,1,0),ge.rotation.y).add(ge.position);Le.position.set(0,2.2+J*1.35,-8.2).lerp(G,re);let A=(.42+J*.5)*(1-re)+.24*re;Le.scale.setScalar(A),Le.rotation.set((1-J)*-1.2,J*(1-re)*(L*3.4)+re*ge.rotation.y,0),we.visible=y>We+.2&&y<4.1,we.position.copy(Le.position).z-=.3,we.rotation.z=L*.5,we.scale.setScalar(ie((y-We-.2)/.5)*(1-ie((y-3.7)/.4))),ge.userData.sel.visible=y>4.15,ge.userData.sel.scale.setScalar(Math.max(.01,dt((y-4.15)/.4)));let k=y>4.6?1:0;Ge.forEach(he=>{he.rotation.y=-he.userData.q*(k?.32+.3*Math.abs(Math.sin(L*11+he.userData.f)):.1)}),Re.visible=y>4.9,Re.visible&&(Re.userData.d.forEach((he,Te)=>{let Ue=((he[1]-(y-Fe)*he[4]*1.4)%9+9)%9;B.compose(w.set(he[0]+Math.sin(L*1.5+he[3])*.3,Ue,he[2]),te.setFromEuler(q.set(L*2+he[3],L*1.4+he[3],0)),H),Re.setMatrixAt(Te,B)}),Re.instanceMatrix.needsUpdate=!0);let ne=Q?1.25:1;if(y<We){let he=ie(y/We);E(Ke.set(2.4-he*1.2,3.1+he*.5,f+6.2*ne),Z.set(0,1.7+he*.7,f-5),44)}else if(y<4.05){let he=ie((y-We)/1.4);E(Ke.set(-1.6+he*.9,3.4,-8.2+(4.4-he*.9)*ne),Z.set(0,3.2,-8.2),40)}else if(y<4.95){let he=ie((y-4.05)/.9);E(Ke.set((1-he)*1.7,2.75,-6.4+4.6*ne),Z.set(0,2,-6.4),38)}else if(y<Fe){let he=ie((y-4.95)/1.2);E(Ke.set(-2.3+he*.5,3.7,-9.7),Z.set(.5,1.3,-1.5),Q?58:46)}else{let he=ie((y-Fe)/1.4);E(Ke.set((1-he)*-.9,2.5,-6.4+(5.6+he*.5)*ne),Z.set(0,Q?1.45:1.35,-6.4),38)}}let pe=!1,M=0,X=[],Y=!1,C=!1,T={fps:0};function R(){!pe&&!s&&Y&&(pe=!0,requestAnimationFrame(V))}function V(y){if(pe=!1,s)return;let L=y-M;if(M=y,L>0&&L<400){if(X.push(L),X.length>=24){let Q=1e3*X.length/X.reduce((ee,f)=>ee+f,0);if(X=[],T.fps=Math.round(Q),Q<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(Q<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(T.fps),s))return}else r=0}}else X=[];st+=Math.min(.05,Math.max(0,L/1e3)),u(),!s&&!document.hidden&&!(n&&qe)&&R()}function u(){ce(st,st),a.render(c,h),st>4.6&&!C&&(C=!0,i.tepuk&&i.tepuk()),st>=Fe&&!qe&&(qe=!0,i.kad())}function S(){let y=t.getBoundingClientRect();s||!y.width||!y.height||(a.setSize(y.width,y.height,!1),h.aspect=y.width/y.height,h.updateProjectionMatrix(),Y&&(ce(st,st),a.render(c,h)))}let F=new ResizeObserver(S);return F.observe(t),S(),document.addEventListener("visibilitychange",R),e.addEventListener("webglcontextlost",y=>{y.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(T,{pasang:y=>{Ze(y.tahap,Object.assign({},y.saya,{graduan:!!y.graduan})),st=n?Fe:0,qe=C=!1,Y=!0,M=0,R()},langkau:()=>{st<Fe&&(st=Fe,R())},ke:y=>{st=y,R()},masa:()=>st,mati:()=>{s=!0,F.disconnect(),document.removeEventListener("visibilitychange",R),ze&&ze.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose(),y.isInstancedMesh&&y.dispose()}),[U,x,v,Be,_].forEach(y=>y.dispose()),a.dispose()}})}var Z1="#111111";function nf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qt,h=new Pt(34,1,.1,300),p=new en(16777215,14203274,2);c.add(p);let d=new kt(16773320,1.7);d.position.set(7,12,9),c.add(d);let m=new kt(16769696,1.2);m.position.set(0,7,-14),c.add(m);let _=new Ht(new Uint8Array([120,195,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:Z1,side:At}),v=new ft({vertexColors:!0}),D=null,W=.05,B=new xt,te=new Nt,q=new Zt,w=new le,H=new le(1,1,1);function ae(T,R){let V=new je(R),u=T.attributes.position.count,S=new Float32Array(u*3);for(let F=0;F<u;F++)S[F*3]=V.r,S[F*3+1]=V.g,S[F*3+2]=V.b;return T.setAttribute("color",new Ot(S,3)),T}function O(T,R,V,u,S,F,y,L,Q,ee){B.compose(w.set(u,S,F),te.setFromEuler(q.set(L||0,y||0,Q||0)),H),T.applyMatrix4(B),ae(T,V),(ee?D.n:D.g).push(T),R&&(R.applyMatrix4(B),D.h.push(R))}let I=(T,R,V,u,S,F,y,L,Q,ee)=>O(new at(T,R,V),new at(T+W*2,R+W*2,V+W*2),u,S,F+R/2,y,L,Q,ee),j=(T,R,V,u,S,F,y,L)=>O(new at(T,R,V),null,u,S,F+R/2,y,L),se=(T,R,V,u,S,F,y,L)=>O(new at(T,R,V),null,u,S,F+R/2,y,L,0,0,1),ue=(T,R,V,u,S)=>O(new yt(T,8,6),null,R,V,u,S,0,0,0,1),N=(T,R,V,u,S,F,y,L,Q,ee)=>O(new Tt(T,R,V,ee||12),new Tt(T+W,R+W,V+W*2,ee||12),u,S,F+V/2,y,0,L,Q),oe=(T,R,V,u,S,F)=>{let y=new yt(T,14,10),L=new yt(T+W,14,10);F&&(y.scale(1,F,1),L.scale(1,F,1)),O(y,L,R,V,u,S)};function $(T,R,V,u,S,F){let y=D;D={g:[],h:[],n:[],t:[]},T();let L=new bt;return[["g",U],["h",x],["n",v]].forEach(([Q,ee])=>{D[Q].length&&L.add(new lt(Gt(D[Q]),ee))}),D.t.forEach(Q=>L.add(Q)),L.position.set(R||0,V||0,u||0),L.rotation.y=S||0,(F||ze).add(L),D=y,L}function _e(T,R,V,u,S,F,y){let L=document.createElement("canvas"),Q=110;L.width=Math.round(T*Q),L.height=Math.round(R*Q),F(L.getContext("2d"),L.width,L.height);let ee=new rn(L);ee.colorSpace=Dt,ee.anisotropy=4;let f=new lt(new Ut(T,R),new ft({map:ee}));f.position.set(V,u,S),f.rotation.y=y||0,D.t.push(f)}let de=(T,R,V,u,S,F)=>{T.fillStyle=F,T.font=`800 ${S}px PJS, sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(R,V,u)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ke=7,Pe=()=>(ke=ke*16807%2147483647)/2147483647,ze;function xe(T,R,V){V=V||{};let u=V.duduk?.5:.85;V.duduk?I(.4,.16,.5,"#2b2f3a",0,.42,.22):(N(.13,.13,.85,"#2b2f3a",-.14,0,0),N(.13,.13,.85,"#2b2f3a",.14,0,0)),N(.3,.36,.75,T,0,u,0),V.tanpaLengan||(N(.09,.09,.55,T,-.4,u+.12,.12,-.5),N(.09,.09,.55,T,.4,u+.12,.12,-.5)),V.td?(oe(.33,V.td,0,u+1,-.03,1.15),oe(.24,ye[R],0,u+1.02,.13)):(oe(.27,ye[R],0,u+1,0,1.1),oe(.275,"#1b1713",0,u+1.12,-.06,.8),V.songkok&&N(.26,.28,.24,"#15151b",0,u+1.15,0)),j(.05,.06,.03,"#111",-.09,u+1,V.td?.36:.27),j(.05,.06,.03,"#111",.09,u+1,V.td?.36:.27)}let fe="#F2C230",Oe={melayu:{tirai:"#a3254a",pel:"#7a1631",lantai:"#e9dcc0",karpet:"#a3254a",bunga:["#f7a8b8","#ffffff","#e8718a"],sofa:"#ffd98a",bL:"#f3ead2",bP:"#f3ead2",alat:"kompang",tamu:["#137a55","#1f3a93","#6B3FA0","#c8573a","#0b6470","#8f1d2c"],td:.75,sk:.7},cina:{tirai:"#d7182f",pel:"#8f1020",lantai:"#f0dcc0",karpet:"#c8102e",bunga:["#ffd43b","#ff8a8a","#ffffff"],sofa:"#c8102e",bL:"#8f1020",bP:"#d7182f",alat:"gendang",tamu:["#22252e","#8f1d2c","#F2B705","#1f3a93","#e8a0b4","#137a55"],td:0,sk:0},india:{tirai:"#e07b00",pel:"#8a3b00",lantai:"#f3e0b8",karpet:"#b3123a",bunga:["#ff9d1f","#ffd43b","#ffffff"],sofa:"#b3123a",bL:"#fff6e0",bP:"#b3123a",alat:"gendang",tamu:["#6B3FA0","#137a55","#e07b00","#c8102e","#1f3a93","#F2B705"],td:0,sk:0},dayak:{tirai:"#6b3517",pel:"#3d1d0c",lantai:"#c9a26b",karpet:"#8f1d2c",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#a9683a",bL:"#1b1b22",bP:"#c8102e",alat:"gong",tamu:["#1b1b22","#c8102e","#8a5a2b","#137a55","#e9e3cd","#1f3a93"],td:0,sk:0},kdm:{tirai:"#1b1b22",pel:"#0d0d12",lantai:"#d9bd8a",karpet:"#c8102e",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#8f1d2c",bL:"#15151b",bP:"#15151b",alat:"gong",tamu:["#1b1b22","#c8102e","#F2B705","#1f3a93","#e9e3cd","#137a55"],td:0,sk:0},lain:{tirai:"#dfe8f5",pel:"#9fb4d6",lantai:"#ece6da",karpet:"#e8a0b4",bunga:["#f7a8b8","#ffffff","#bfe3c8"],sofa:"#9fb4d6",bL:"#22252e",bP:"#ffffff",alat:"",tamu:["#22252e","#1f3a93","#6B3FA0","#137a55","#c8573a","#e8a0b4"],td:0,sk:0}},Ve=[],De=[],Be=[],Ye=null,Se=0,Ne=(T,R,V,u,S)=>{S=S||1,[[0,0,0,.34],[.38,.12,.08,.28],[-.34,.16,.06,.28],[.05,-.3,.1,.26]].forEach(([F,y,L,Q],ee)=>oe(Q*S,u[ee%3],T+F*S,R+y*S,V+L))};function nt(T,R,V,u){let S=new bt,F=ye[u.kulit||0],y=T==="P",L=y?V.bP:V.bL,Q=[],ee=[],f=u.rambut||"#1b1713";ze.add(S),$(()=>{N(.3,.36,.75,L,0,.85,0),y?(N(.35,R==="lain"?.72:.5,.86,L,0,.05,0),R==="cina"&&(j(.1,.7,.04,fe,0,.85,.34),N(.505,.515,.08,fe,0,.12,0)),R==="india"&&(N(.51,.53,.12,fe,0,.08,0),I(.2,1,.05,fe,.12,.72,.33,0,0,.5)),R==="melayu"&&(N(.44,.47,.1,fe,0,.3,0),N(.37,.39,.09,fe,0,.82,0))):R==="melayu"?(N(.375,.41,.36,fe,0,.7,0),[0,1,2].forEach(P=>oe(.035,fe,0,1.2+P*.15,.34))):R==="cina"?(N(.37,.44,.6,L,0,.4,0),[0,1,2,3].forEach(P=>j(.22,.04,.04,fe,0,.95+P*.16,.34))):R==="india"?(N(.37,.42,.62,"#fff6e0",0,.3,0),j(.5,.06,.04,fe,0,.32,.4),I(.16,.95,.05,"#b3123a",-.12,.74,.33,0,0,-.45)):R==="lain"&&(j(.2,.4,.04,"#ffffff",0,1.18,.315),j(.07,.3,.05,"#8f1d2c",0,1.2,.33)),R==="dayak"&&(["#ffd43b","#e4002b","#ffffff","#1f6fd0","#ffd43b"].forEach((P,b)=>N(.325+b*.012,.332+b*.012,.055,P,0,1.42-b*.1,0)),N(.4,.42,.14,"#dfe5ee",0,.78,0),y&&[["#ffd43b",.5],["#1f6fd0",.36],["#ffffff",.22]].forEach(([P,b])=>N(.47-b*.12,.48-b*.12,.07,P,0,b,0))),R==="kdm"&&(j(.08,.72,.04,fe,0,.86,.34),N(.372,.382,.1,fe,0,.82,0),N(.385,.395,.05,"#c8102e",0,.72,0),N(.315,.325,.06,fe,0,1.48,0),y&&N(.49,.5,.1,fe,0,.12,0)),u.tudung?(oe(.34,"#ffffff",0,1.85,-.03,1.18),oe(.24,F,0,1.87,.14)):(oe(.27,F,0,1.85,0,1.1),oe(.275,f,0,1.97,-.06,.8),y&&oe(.29,f,0,1.77,-.12,1.15));let g=u.tudung?.37:.27;j(.05,.06,.03,"#111",-.09,1.84,g),j(.05,.06,.03,"#111",.09,1.84,g),j(.12,.03,.03,"#b03a4a",0,1.74,g),(R==="melayu"||R==="lain"&&y)&&(y?(N(.2,.23,.07,fe,0,2.18,.02),[-.16,-.08,0,.08,.16].forEach((P,b)=>N(.005,.04,b===2?.24:.15,fe,P,2.24,.1))):(N(.27,.29,.17,"#d6a324",0,2.02,0),I(.12,.42,.06,"#d6a324",.13,2.12,.06,0,0,-.45),I(.12,.28,.06,"#F2C230",-.02,2.14,.1,0,0,-.2))),R==="cina"&&(y?(oe(.15,f,0,2.2,-.06),[-1,1].forEach(P=>{N(.02,.02,.4,fe,P*.16,2.12,.02,0,P*-.9),oe(.06,"#ff8a8a",P*.2,2.14,.12)})):(N(.24,.27,.13,"#15151b",0,2.04,0),oe(.06,"#c8102e",0,2.2,0))),R==="india"&&(y?([-.2,-.1,0,.1,.2].forEach(P=>oe(.07,P?"#ffffff":"#ff9d1f",P,2.13-Math.abs(P)*.4,.06)),oe(.03,"#c8102e",0,1.97,.27)):(oe(.31,"#c8102e",0,2.06,-.02,.72),oe(.06,fe,0,2.12,.27),I(.05,.22,.04,"#ffffff",0,2.18,.22))),R==="dayak"&&(N(.27,.28,.13,y?"#dfe5ee":"#a9683a",0,2.03,0),y?[-.2,-.1,0,.1,.2].forEach(P=>N(.004,.035,.34-Math.abs(P)*.6,"#dfe5ee",P,2.14,.1)):[-.5,-.25,0,.25,.5].forEach((P,b)=>I(.07,.72,.03,b%2?"#ffffff":"#15151b",P*.32,2.12,-.16,0,.22,-P*.6))),R==="kdm"&&(y?(N(.24,.26,.08,fe,0,2.06,0),[-1,0,1].forEach(P=>oe(.07,"#e4002b",P*.15,2.18,.08))):(N(.26,.29,.18,"#c8102e",0,2.02,0),I(.34,.3,.05,"#c8102e",0,2.14,-.1,0,0,.5),j(.4,.04,.04,fe,0,2.06,.27)))},0,0,0,0,S),y&&(R==="melayu"||R==="lain")&&$(()=>I(.62,1.25,.05,"#ffffff",0,.85,-.36,0,.08),0,0,0,0,S),y||[-1,1].forEach(g=>{let P=$(()=>{N(.13,.13,.8,R==="india"?"#fff6e0":R==="melayu"?L:"#22252e",0,-.8,0),I(.2,.09,.32,"#15151b",0,-.84,.06)},.15*g,.82,0,0,S);P.userData.q=g,Q.push(P)}),[-1,1].forEach(g=>{let P=$(()=>{N(.09,.11,.55,L,0,-.55,0),oe(.1,F,0,-.6,0),y&&g>0&&Ne(0,-.62,.16,V.bunga,.42)},.37*g,1.5,0,0,S);P.userData.q=g,ee.push(P)}),S.userData={j:T,kaki:Q,tgn:ee},Ve.push(S)}function ge(T){T.traverse(R=>{R.geometry&&R.geometry.dispose(),R.material&&![U,x,v].includes(R.material)&&(R.material.map&&R.material.map.dispose(),R.material.dispose()),R.isInstancedMesh&&R.dispose()})}function ve(T){let R=Oe[T.tema]?T.tema:"lain",V=Oe[R],u=T.skala===1;Se=T.skala,ze&&(c.remove(ze),ge(ze)),ze=new bt,c.add(ze),Ve=[],De=[],Be=[],ke=9,c.background=new je(u?"#9fd8f0":T.skala?"#3a1b2c":"#f6ead2"),$(()=>{if(u){j(60,.3,60,"#5aa552",0,-.3,0);for(let ee=0;ee<40;ee++)j(.8+Pe(),.02,.4+Pe()*.6,"#6bb862",(Pe()-.5)*40,0,(Pe()-.5)*40);j(16,.05,26,V.lantai,0,0,0)}else{j(24,.3,32,V.lantai,0,-.3,0);for(let ee=0;ee<12;ee++)for(let f=0;f<16;f++)(ee+f)%2&&j(2,.01,2,T.skala?"#d8c39a":"#efe0c0",-11+ee*2,0,-15+f*2)}j(2.6,.07,20,V.karpet,0,.001,3.4),[-1.36,1.36].forEach(ee=>j(.1,.08,20,fe,ee,.001,3.4)),I(10,.35,4.6,V.pel,0,0,-8.1),I(8.4,.35,3.6,V.tirai,0,.35,-8.5),j(8.2,.05,.1,fe,0,.6,-6.68),j(9.8,.05,.1,fe,0,.25,-5.78)}),$(()=>{if(R==="india"){[[-3.2,-10],[3.2,-10],[-3.2,-7.2],[3.2,-7.2]].forEach(([ee,f])=>{N(.2,.22,4.4,fe,ee,.7,f);for(let g=0;g<8;g++)oe(.2,g%2?"#ff9d1f":"#ffd43b",ee,1+g*.55,f+.16)}),I(7.2,.4,3.6,V.tirai,0,5.1,-8.6),I(6,.5,2.8,"#b3123a",0,5.5,-8.6),I(3.4,.6,1.8,fe,0,6,-8.6),oe(.4,fe,0,6.95,-8.6);for(let ee=0;ee<13;ee++){let f=.35+Math.abs(Math.sin(ee*.9))*.55;for(let g=0;g<Math.ceil(f/.2);g++)oe(.12,g%2?"#ff9d1f":"#ffd43b",-3+ee*.5,5-g*.2,-6.75)}I(7,4.2,.2,"#c2410c",0,.7,-10.4)}else if(R==="dayak"||R==="kdm"){I(9,5.4,.3,R==="kdm"?"#c9a26b":"#8a5a2b",0,.6,-10.6);for(let ee=0;ee<18;ee++)j(.1,5.3,.1,R==="kdm"?"#a77f4b":"#6b3f1c",-4.25+ee*.5,.65,-10.4);for(let ee=0;ee<9;ee++)for(let f=0;f<2;f++)I(.52,.52,.06,(R==="kdm"?["#c8102e","#15151b",fe]:["#e4002b","#ffd43b","#15151b"])[(ee+f)%3],-3.6+ee*.9,1.5+f*2.9,-10.32,0,0,.785);[-1,1].forEach(ee=>{N(.24,.3,5.6,"#5b3010",ee*4.6,.3,-9.9)}),I(10.6,.3,3.6,"#4a2510",0,6.05,-9.6,0,.3),[-1,1].forEach(ee=>{N(.55,.55,.14,"#d9b13b",ee*3.1,3.6,-10.1,Math.PI/2),oe(.17,fe,ee*3.1,3.6,-9.95)})}else{I(8.4,5.2,.3,V.pel,0,.6,-10.6),N(4.2,4.2,.3,V.pel,0,5.65,-10.6,Math.PI/2,0,30),j(7.2,5,.2,V.tirai,0,.6,-10.35);{let f=new Tt(3.6,3.6,.2,40);O(f,null,V.tirai,0,5.6,-10.35,0,Math.PI/2,0)}for(let f=0;f<9;f++)j(.09,5.2,.06,f%2?fe:V.pel,-3.2+f*.8,.65,-10.22);let ee=15;for(let f=0;f<=ee;f++){let g=Math.PI*f/ee;Ne(Math.cos(g)*4.05,5.6+Math.sin(g)*4,-10.1,V.bunga,.85)}[1.2,2.6,4].forEach(f=>[-1,1].forEach(g=>Ne(g*4.05,f,-10.1,V.bunga,.8))),R==="cina"&&(N(1.15,1.15,.12,fe,0,5.2,-10.1,Math.PI/2,0,30),N(.95,.95,.16,"#c8102e",0,5.2,-10.08,Math.PI/2,0,30),[-1,1].forEach(f=>{j(.5,.09,.06,fe,f*.3,5.72,-9.96),j(.09,.42,.06,fe,f*.3,5.62,-9.96),j(.42,.34,.05,fe,f*.3,5.2,-9.97),j(.24,.16,.08,"#c8102e",f*.3,5.29,-9.97),j(.5,.08,.06,fe,f*.3,5.03,-9.96),j(.36,.28,.05,fe,f*.3,4.66,-9.97),j(.2,.13,.08,"#c8102e",f*.3,4.74,-9.97)}))}I(3.1,.55,1,V.sofa,0,.7,-8.9),I(3.3,1.5,.28,V.sofa,0,.7,-9.5),[-1.65,1.65].forEach(ee=>{I(.3,.95,1.1,V.sofa,ee,.7,-8.9),oe(.17,fe,ee,1.72,-8.5)}),I(3.3,.1,.32,fe,0,2.2,-9.5),[-1,1].forEach(ee=>{if(N(.36,.24,.7,fe,ee*2.9,.7,-7.6),Ne(ee*2.9,1.7,-7.6,V.bunga,1.1),R==="melayu"){N(.03,.03,1.1,fe,ee*2.25,.7,-7.3);for(let f=0;f<3;f++)N(.34-f*.09,.36-f*.09,.1,f%2?"#fff":fe,ee*2.25,1.3+f*.22,-7.3);oe(.1,"#e8718a",ee*2.25,2.02,-7.3)}})}),u?($(()=>{[-6.8,6.8].forEach(ee=>[-5,1,7,12].forEach(f=>N(.08,.08,5.2,"#ffffff",ee,0,f)));for(let ee=0;ee<10;ee++){let f=ee%2?"#ffffff":V.karpet==="#ffffff"?"#9fb4d6":V.karpet;[-1,1].forEach(g=>I(7.3,.07,1.72,f,g*3.5,5.75,-4.2+ee*1.72,0,0,g*-.2))}[[-11,-9],[11,-10],[-12,3],[12,2]].forEach(([ee,f])=>{N(.16,.26,5.4,"#8a5a2b",ee,0,f);for(let g=0;g<7;g++)I(2.4,.1,.5,g%2?"#2f8f4e":"#3aa65c",ee+Math.cos(g*.9)*1.05,5.3,f+Math.sin(g*.9)*1.05,-g*.9,0,-.32)})}),$(()=>{[-1.4,1.4].forEach(ee=>[-1,1].forEach(f=>N(.12,.12,1,"#5f3319",ee*1.3,0,f))),I(5,2.2,3,"#b0713f",0,1,0),I(5.8,.2,2.3,"#7a2f22",0,3.6,.95,0,.6),I(5.8,.2,2.3,"#7a2f22",0,3.6,-.95,0,-.6),j(.9,1.2,.06,"#ffe9a0",-1.2,1.4,1.52),j(.9,1.7,.06,"#5f3319",.9,1,1.52)},-12.5,0,-14,.5)):($(()=>{I(24,10,.4,T.skala?"#f4ecda":"#fffaf0",0,0,-12),[-11.8,11.8].forEach(ee=>I(.4,10,30,T.skala?"#efe3c8":"#fbf1dc",ee,0,2)),T.skala?[-8,8].forEach(ee=>[-9,-3.5,2,7.5].forEach(f=>{N(.4,.48,9,"#fffaf0",ee,0,f),I(1.2,.4,1.2,fe,ee,0,f),Ne(ee,5.4,f+.5,V.bunga,.9)})):[-8.5,8.5].forEach(ee=>{I(2.2,3,.1,"#bfe3f5",ee,2.2,-11.7),I(.1,3,.14,"#ffffff",ee,2.2,-11.65)})}),T.skala&&[2.8,-3.4].forEach(ee=>$(()=>{N(.04,.04,1.4,"#d9b13b",0,.3,0),N(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let f=0;f<10;f++){let g=f*Math.PI/5;ue(.16,"#fff6c9",Math.cos(g)*1.2,.5,Math.sin(g)*1.2)}},0,7.4,ee))),R==="cina"&&$(()=>[-5.2,5.2].forEach(ee=>[-6.4,-1,4.4].forEach(f=>{N(.02,.02,1,"#111",ee,5,f),oe(.5,"#d7182f",ee,4.6,f,.85),N(.26,.26,.1,fe,ee,4.98,f),N(.26,.26,.1,fe,ee,4.12,f),N(.05,.02,.4,fe,ee,3.72,f)})));let S=[fe,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],F=[3,5,6][T.skala],y=[1,2,2][T.skala];[-1,1].forEach(ee=>{for(let f=0;f<F;f++)for(let g=0;g<y;g++){let P=ee*(2.9+g*1.45),b=-3+f*1.8,K=Math.floor(Pe()*12),J=(K+g+f)%2,re=V.tamu[(K+f)%6],G=$(()=>{I(.75,.12,.7,u?"#e4002b":"#d9b13b",0,.3,0),I(.75,.85,.12,u?"#e4002b":"#d9b13b",0,.42,-.36),xe(re,K%4,{duduk:1,tanpaLengan:1,panjang:J,td:J&&Pe()<V.td?S[K%5]:null,songkok:!J&&Pe()<V.sk})},P,0,b,-ee*.75+Math.PI);[-1,1].forEach(A=>{let k=$(()=>{N(.08,.08,.5,re,0,-.25,.22,-1.1),oe(.1,ye[K%4],0,.12,.5)},.28*A,1.05,.12,0,G);k.userData.q=A,k.userData.f=Pe()*6,De.push(k)})}}),T.skala&&V.alat&&[-1,1].forEach(ee=>{for(let f=0;f<3;f++){let g=8.4+f*1.5,P=ee*2.5,b=$(()=>{xe(V.alat==="kompang"?"#ffffff":V.bL==="#fff6e0"?"#e07b00":"#c8102e",f,{tanpaLengan:1,songkok:V.sk>0}),V.alat==="kompang"?(N(.4,.36,.14,"#fff8e3",-.3,1.28,.42,Math.PI/2-.2),N(.42,.42,.06,"#8a5a2b",-.3,1.32,.36,Math.PI/2-.2)):V.alat==="gendang"?(N(.42,.34,.7,"#c8102e",0,.75,.7),N(.44,.44,.06,"#fff8e3",0,1.45,.7),N(.43,.43,.05,fe,0,1.38,.7)):([-.55,.55].forEach(K=>N(.05,.05,1.7,"#5b3010",K,0,.75)),N(.05,.05,1.2,"#5b3010",0,1.1,.75,0,Math.PI/2),N(.42,.42,.1,"#d9b13b",0,.95,.75,Math.PI/2),oe(.12,fe,0,1,.84))},P,0,g,-ee*1.15);[-1,1].forEach(K=>{let J=$(()=>{N(.08,.08,.5,"#ffffff",0,-.25,.22,-1.1),oe(.1,ye[f],0,.12,.5)},.3*K,1.25,.12,0,b);J.userData.q=K,J.userData.f=f*.15,Be.push(J)})}}),nt("L",R,V,T.L),nt("P",R,V,T.P);let L=[120,260,420][T.skala];Ye=new mn(new Ut(.18,.14),new ft({side:Kt}),L),Ye.userData.d=[...Array(L)].map(()=>[(Pe()-.5)*11,Pe()*9,-9.6+Pe()*9,Pe()*6.28,.6+Pe()*.8]);let Q=new je;for(let ee=0;ee<L;ee++)Ye.setColorAt(ee,Q.set([V.bunga[0],V.bunga[1],V.bunga[2],"#FFE45C"][ee%4]));Ye.visible=!1,Ye.frustumCulled=!1,ze.add(Ye)}let Ie=T=>(T=Math.max(0,Math.min(1,T)),T*T*(3-2*T)),Le=4.2,we=5.6,Ge=7.6,Re=0,Je=!1,$e=new le,Ze=new le;function ie(T,R,V){h.position.copy(T),h.fov=V,h.updateProjectionMatrix(),h.lookAt(R)}function dt(T,R){let V=Math.min(1,T/Le),u=9.5-V*16.7,S=u>-5.7?0:u>-6.6?.35:.7,F=T<Le?1:0,y=Ie((T-Le)/.6),L=Ie((T-Le-.5)/.7);if(Ve.forEach(f=>{let g=f.userData.j==="L"?1:-1;f.position.set(g*(.48+L*.14),S+F*Math.abs(Math.sin(T*6))*.035-L*.27,u-L*1.38),f.rotation.y=Math.PI*(1-y),f.userData.kaki.forEach(P=>{P.rotation.x=F*Math.sin(T*6)*.42*P.userData.q-L*1.45}),f.userData.tgn.forEach(P=>{let b=P.userData.q;P.rotation.x=-F*Math.sin(T*6)*.2*b-L*.75,P.rotation.z=b*.15,T>Ge&&g*b<0&&(P.rotation.x=-L*.75-(.5+.5*Math.sin(R*1.4))*.1)})}),De.forEach(f=>{f.rotation.y=-f.userData.q*(T>we?.32+.3*Math.abs(Math.sin(R*9+f.userData.f)):.1)}),Be.forEach(f=>{f.rotation.x=Math.abs(Math.sin(R*7+f.userData.f+f.userData.q))*-.5+.1}),Ye.visible=T>we&&!n,Ye.visible&&(Ye.userData.d.forEach((f,g)=>{let P=((f[1]-(T-Ge)*f[4]*1.1)%9+9)%9;B.compose(w.set(f[0]+Math.sin(R*1.2+f[3])*.3,P,f[2]),te.setFromEuler(q.set(R*1.6+f[3],R+f[3],0)),H),Ye.setMatrixAt(g,B)}),Ye.instanceMatrix.needsUpdate=!0),We)return;let Q=h.aspect<1,ee=Q?1.3:1;if(T<2.4){let f=T/2.4;ie($e.set(2.2-f,2.6+f*.5,u-5.2*ee+f),Ze.set(0,1.4,u),42)}else if(T<Le+.3){let f=Ie((T-2.4)/1.8);ie($e.set(-1.8+f*1.2,3.4,u+6.4*ee),Ze.set(0,1.9+f*.4,u-4),44)}else{let f=Ie((T-Le-.3)/2.6);ie($e.set((1-f)*2.4,3.1-f*.3,-8.4+(7.2+f*1.6)*ee),Ze.set(0,2.25+(Q?.5:.3)*f,-8.6),Q?48:40)}}let We=!1,Qe=null,Fe=!1,st=0,qe=[],Ke=!1,Z=!1,E={fps:0};function ce(){We||(We=!0,Qe=new bn(h,e),Qe.target.set(0,2.3,-8.6),Qe.enablePan=!1,Qe.minDistance=4,Qe.maxDistance=19,Qe.minPolarAngle=.5,Qe.maxPolarAngle=1.52,Qe.minAzimuthAngle=-1.25,Qe.maxAzimuthAngle=1.25,Qe.update(),Qe.addEventListener("change",pe))}function pe(){!Fe&&!s&&Ke&&(Fe=!0,requestAnimationFrame(M))}function M(T){if(Fe=!1,s)return;let R=T-st;if(st=T,R>0&&R<400){if(qe.push(R),qe.length>=24){let V=1e3*qe.length/qe.reduce((u,S)=>u+S,0);if(qe=[],E.fps=Math.round(V),V<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(V<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(E.fps),s))return}else r=0}}else qe=[];Re+=Math.min(.05,Math.max(0,R/1e3)),X(),!s&&!document.hidden&&!(n&&Je)&&pe()}function X(){dt(Re,Re),a.render(c,h),Re>we&&!Z&&(Z=!0,i.sorak&&i.sorak()),Re>=Ge&&!Je&&(Je=!0,ce(),i.kad())}function Y(){let T=t.getBoundingClientRect();s||!T.width||!T.height||(a.setSize(T.width,T.height,!1),h.aspect=T.width/T.height,h.updateProjectionMatrix(),Ke&&(dt(Re,Re),a.render(c,h)))}let C=new ResizeObserver(Y);return C.observe(t),Y(),document.addEventListener("visibilitychange",pe),e.addEventListener("webglcontextlost",T=>{T.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(E,{pasang:T=>{ve(T),Re=n?Ge:0,Je=Z=!1,Ke=!0,st=0,pe()},langkau:()=>{Re<Ge&&(Re=Ge,pe())},ke:T=>{Re=T,pe()},masa:()=>Re,gambar:()=>(dt(Re,Re),a.render(c,h),e.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,C.disconnect(),Qe&&Qe.dispose(),document.removeEventListener("visibilitychange",pe),ze&&ge(ze),[U,x,v,_].forEach(T=>T.dispose()),a.dispose()}})}var K1="#111111";function sf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qt,h=new Pt(34,1,.1,300),p=new en(16777215,14203274,2);c.add(p);let d=new kt(16773320,1.7);d.position.set(7,12,9),c.add(d);let m=new kt(16769696,1.2);m.position.set(0,7,-14),c.add(m);let _=new Ht(new Uint8Array([120,195,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:K1,side:At}),v=new ft({vertexColors:!0}),D=null,W=.05,B=new xt,te=new Nt,q=new Zt,w=new le,H=new le(1,1,1);function ae(A,k){let ne=new je(k),he=A.attributes.position.count,Te=new Float32Array(he*3);for(let Ue=0;Ue<he;Ue++)Te[Ue*3]=ne.r,Te[Ue*3+1]=ne.g,Te[Ue*3+2]=ne.b;return A.setAttribute("color",new Ot(Te,3)),A}function O(A,k,ne,he,Te,Ue,Ae,Ee,He,it){B.compose(w.set(he,Te,Ue),te.setFromEuler(q.set(Ee||0,Ae||0,He||0)),H),A.applyMatrix4(B),ae(A,ne),(it?D.n:D.g).push(A),k&&(k.applyMatrix4(B),D.h.push(k))}let I=(A,k,ne,he,Te,Ue,Ae,Ee,He,it)=>O(new at(A,k,ne),new at(A+W*2,k+W*2,ne+W*2),he,Te,Ue+k/2,Ae,Ee,He,it),j=(A,k,ne,he,Te,Ue,Ae,Ee)=>O(new at(A,k,ne),null,he,Te,Ue+k/2,Ae,Ee),se=(A,k,ne,he,Te,Ue,Ae,Ee)=>O(new at(A,k,ne),null,he,Te,Ue+k/2,Ae,Ee,0,0,1),ue=(A,k,ne,he,Te)=>O(new yt(A,8,6),null,k,ne,he,Te,0,0,0,1),N=(A,k,ne,he,Te,Ue,Ae,Ee,He,it)=>O(new Tt(A,k,ne,it||12),new Tt(A+W,k+W,ne+W*2,it||12),he,Te,Ue+ne/2,Ae,0,Ee,He),oe=(A,k,ne,he,Te,Ue)=>{let Ae=new yt(A,14,10),Ee=new yt(A+W,14,10);Ue&&(Ae.scale(1,Ue,1),Ee.scale(1,Ue,1)),O(Ae,Ee,k,ne,he,Te)};function $(A,k,ne,he,Te,Ue){let Ae=D;D={g:[],h:[],n:[],t:[]},A();let Ee=new bt;return[["g",U],["h",x],["n",v]].forEach(([He,it])=>{D[He].length&&Ee.add(new lt(Gt(D[He]),it))}),D.t.forEach(He=>Ee.add(He)),Ee.position.set(k||0,ne||0,he||0),Ee.rotation.y=Te||0,(Ue||ze).add(Ee),D=Ae,Ee}function _e(A,k,ne,he,Te,Ue,Ae){let Ee=document.createElement("canvas"),He=110;Ee.width=Math.round(A*He),Ee.height=Math.round(k*He),Ue(Ee.getContext("2d"),Ee.width,Ee.height);let it=new rn(Ee);it.colorSpace=Dt,it.anisotropy=4;let pt=new lt(new Ut(A,k),new ft({map:it}));pt.position.set(ne,he,Te),pt.rotation.y=Ae||0,D.t.push(pt)}let de=(A,k,ne,he,Te,Ue)=>{A.fillStyle=Ue,A.font=`800 ${Te}px PJS, sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(k,ne,he)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ke=7,Pe=()=>(ke=ke*16807%2147483647)/2147483647,ze;function xe(A,k,ne){ne=ne||{};let he=ne.duduk?.5:.85;ne.duduk?I(.4,.16,.5,"#2b2f3a",0,.42,.22):(N(.13,.13,.85,"#2b2f3a",-.14,0,0),N(.13,.13,.85,"#2b2f3a",.14,0,0)),N(.3,.36,.75,A,0,he,0),ne.tanpaLengan||(N(.09,.09,.55,A,-.4,he+.12,.12,-.5),N(.09,.09,.55,A,.4,he+.12,.12,-.5)),ne.td?(oe(.33,ne.td,0,he+1,-.03,1.15),oe(.24,ye[k],0,he+1.02,.13)):(oe(.27,ye[k],0,he+1,0,1.1),oe(.275,"#1b1713",0,he+1.12,-.06,.8),ne.songkok&&N(.26,.28,.24,"#15151b",0,he+1.15,0)),j(.05,.06,.03,"#111",-.09,he+1,ne.td?.36:.27),j(.05,.06,.03,"#111",.09,he+1,ne.td?.36:.27)}let fe="#F2C230",Oe=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#0b6470"],Ve=[fe,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"];function De(A){A.traverse(k=>{k.geometry&&k.geometry.dispose(),k.material&&![U,x,v].includes(k.material)&&(k.material.map&&k.material.map.dispose(),k.material.dispose()),k.isInstancedMesh&&k.dispose()})}let Be=null,Ye=[],Se=[],Ne={},nt=null,ge=null,ve="pecah";function Ie(A,k,ne,he,Te,Ue,Ae){Ae=Ae||{};let Ee=$(()=>{xe(Te,Ue,{tanpaLengan:1,td:Ae.td,songkok:Ae.songkok}),Ae.panjang&&N(.36,.48,.85,Te,0,.05,0),Ae.helmet&&(oe(.3,Ae.helmet,0,Ae.td?1.98:1.97,0,.72),N(.38,.38,.05,Ae.helmet,0,1.98,.04)),Ae.tali&&j(.07,.32,.04,Ae.tali,0,1.2,.35)},A,k,ne,he);return Ee.userData.tgn=[-1,1].map(He=>{let it=$(()=>{N(.09,.11,.55,Te,0,-.55,0),oe(.1,ye[Ue],0,-.6,0),Ae.cangkul&&He>0&&(N(.03,.03,1.15,"#7a4524",0,-1.35,.1),I(.26,.32,.05,"#d9b13b",0,-1.62,.1))},.37*He,1.5,0,0,Ee);return it.userData.q=He,it}),Ee}function Le(A,k,ne){N(.14*ne,.22*ne,1.6*ne,"#7a4b25",A,0,k),oe(1.05*ne,"#2f8f4e",A,2.2*ne,k,.9),oe(.75*ne,"#3aa65c",A+.6*ne,2.7*ne,k+.2,.9)}function we(A,k,ne,he){N(.05,.06,he||4.2,"#e9edf2",A,0,k),oe(.09,fe,A,(he||4.2)+.05,k),I(1.25,.75,.05,ne,A+.66,(he||4.2)-.85,k)}function Ge(A,k,ne,he,Te,Ue,Ae,Ee){I(A+.3,k+.3,.14,"#111",ne,he,Te-.1),_e(A,k,ne,he+k/2+.15,Te,(He,it,pt)=>{He.fillStyle=Ee,He.fillRect(0,0,it,pt),He.fillStyle=fe,He.fillRect(0,pt*.87,it,pt*.05);let It=pt*(Ae?.27:.4);for(He.font=`800 ${It}px PJS, sans-serif`;He.measureText(Ue).width>it*.92&&It>12;)It-=2,He.font=`800 ${It}px PJS, sans-serif`;if(de(He,Ue,it/2,pt*(Ae?.3:.45),It,"#fff"),Ae){let cn=pt*.24;for(He.font=`800 ${cn}px PJS, sans-serif`;He.measureText(Ae).width>it*.92&&cn>12;)cn-=2,He.font=`800 ${cn}px PJS, sans-serif`;de(He,Ae,it/2,pt*.63,cn,"#FFE45C")}})}function Re(A,k,ne,he,Te,Ue){for(let Ae=0;Ae<A;Ae++)for(let Ee=0;Ee<k;Ee++){let He=Ee-(k-1)/2,it=He*1.45+Math.sign(He)*1.1,pt=Math.floor(Pe()*40),It=(pt+Ee+Ae)%2,cn=Oe[(pt+Ae)%7],ns=$(()=>{Ue&&(I(.75,.12,.7,Ue,0,.3,0),I(.75,.85,.12,Ue,0,.42,-.36)),xe(cn,pt%4,{duduk:1,tanpaLengan:1,td:It&&Pe()<.6?Ve[pt%5]:null,songkok:!It&&Pe()<.35})},it,0,ne+Ae*he,Te);Je(ns,cn,pt%4)}}function Je(A,k,ne){[-1,1].forEach(he=>{let Te=$(()=>{N(.08,.08,.5,k,0,-.25,.22,-1.1),oe(.1,ye[ne],0,.12,.5)},.28*he,1.05,.12,0,A);Te.userData.q=he,Te.userData.f=Pe()*6,Se.push(Te)})}function $e(A,k,ne,he){return $(()=>{for(let Te=0;Te<ne;Te++)I(.7,.1,.7,"#e08a00",0,Te,0),[-.3,.3].forEach(Ue=>[-.3,.3].forEach(Ae=>j(.09,1,.09,"#e08a00",Ue,Te,Ae))),j(.06,1.2,.06,"#c87400",0,Te,.34);I(1.1,.9,1.1,fe,0,ne,0),I(7.5,.35,.4,"#e08a00",2.4,ne+.9,0),I(1.2,.8,.7,"#555c66",-1.8,ne+.4,0),N(.03,.03,2.6,"#111",5.2,ne-1.7,0),I(.9,.5,.7,"#9aa3ad",5.2,ne-2.2,0),N(.04,.04,1.4,"#111",0,ne+1.2,0)},A,0,k,he)}function Ze(){[[-14,13,-34,1.5],[6,15,-38,1.9],[17,12,-32,1.3]].forEach(([A,k,ne,he])=>{[[0,0,1.5],[1.6,.2,1.1],[-1.6,.1,1.1]].forEach(([Te,Ue,Ae])=>O(new yt(Ae*he,12,8),null,"#ffffff",A+Te*he,k+Ue*he,ne))})}let ie=(A,k,ne,he,Te,Ue,Ae,Ee,He)=>{I(A,k,ne,he,Te,Ue,Ae);for(let it=0;it<Ee;it++)for(let pt=0;pt<He;pt++)j(A/He*.62,k/Ee*.5,.05,"#bfe3f5",Te-A/2+A/He*(pt+.5),Ue+k/Ee*(it+.28),Ae+ne/2+.06)},dt={rel(){I(26,.5,3.4,"#9aa3ad",0,1.6,-12);for(let A=0;A<6;A++)N(.5,.6,1.6,"#c3cad2",-11+A*4.4,0,-12);[-.7,.7].forEach(A=>j(26,.12,.14,"#555c66",0,2.1,-12+A)),Ne.tren=$(()=>{[0,1,2].forEach(ne=>{I(5.2,1.9,2.1,"#ffffff",-ne*5.5,.15,0),j(5,.55,.06,"#0b3b8c",-ne*5.5,1.05,1.1),j(5.2,.18,.07,"#c8102e",-ne*5.5,.55,1.1)});let A=new yt(1,14,10),k=new yt(1.05,14,10);A.scale(2.6,.95,1.05),k.scale(2.6,.95,1.05),O(A,k,"#ffffff",2.6,1.1,0),I(.9,.4,1.5,"#0b3b8c",3.7,1.3,0)},3,2.15,-12)},lapangan(){ie(15,3,4.4,"#e9edf2",-3,0,-13.5,2,11),I(16,.35,5.4,"#0b6470",-3,3,-13.5),N(.8,1.1,6.6,"#f4f6f8",7.4,0,-14),N(1.8,1.3,1.3,"#0b6470",7.4,6.6,-14),N(2,2,.25,"#fff",7.4,7.9,-14),Ne.pesawat=$(()=>{let A=new Nn(.62,4.6,6,12),k=new Nn(.67,4.6,6,12);O(A,k,"#ffffff",0,0,0,0,0,Math.PI/2),I(1.2,.1,6.4,"#c3cad2",.1,-.15,0),I(.8,1.5,.1,"#c8102e",-2.5,.4,0),I(.6,.08,2.2,"#c8102e",-2.5,.3,0),[-1.6,1.6].forEach(ne=>N(.2,.2,.8,"#0b3b8c",.4,-.75,ne,0,Math.PI/2))},0,9,-15)},pelabuhan(){j(40,.12,14,"#3a8fc0",0,.01,-18),I(22,.5,4,"#b9c0c8",0,0,-10.8),[-6,3].forEach(A=>{[[-1.4,0],[1.4,0]].forEach(([k])=>{I(.3,6,.3,"#c8102e",A+k,.5,-10),I(.3,6,.3,"#c8102e",A+k,.5,-12)}),I(3.4,.5,2.6,"#c8102e",A,6.4,-11),I(.5,.4,9,"#c8102e",A,6.9,-13)}),I(13,1.7,3.4,"#15151b",1,.3,-17),I(13.2,.3,3.6,"#c8102e",1,0,-17),I(1.8,2.6,2.6,"#fff",-4.4,2,-17);for(let A=0;A<6;A++)for(let k=0;k<2;k++)I(1.5,.8,2.6,["#F2C230","#0b3b8c","#137a55","#c8573a"][(A+k)%4],-2+A*1.6,2+k*.85,-17)},ai(){ie(5,7,4,"#1f3a93",-4,0,-13,6,4),ie(6,4.4,4,"#e9edf2",2.4,0,-13,3,5);for(let A=0;A<6;A++)se(.12,6.4,.1,A%2?"#7cf0ff":"#c9b6f2",-6.2+A*.9,.3,-10.9);N(1.2,1.5,.5,"#c3cad2",2.4,4.4,-13),Ne.pinggan=$(()=>{let A=new yt(1.4,16,8,0,6.29,0,1.1),k=new yt(1.45,16,8,0,6.29,0,1.1);A.scale(1,-.7,1),k.scale(1,-.7,1),O(A,k,"#ffffff",0,1.4,0,0,.7),N(.05,.05,1,"#c8102e",0,.7,.4,.7)},2.4,4.8,-13)},hospital(){ie(12,6,4.4,"#ffffff",0,0,-13,4,9),I(4,7.4,4.8,"#e9f6f0",0,0,-12.9),I(.7,2.2,.1,"#137a55",0,4.8,-10.4),I(2.2,.7,.1,"#137a55",0,5.55,-10.4),I(4.6,.25,2,"#137a55",0,1.9,-9.8),[-2,2].forEach(A=>N(.1,.1,1.9,"#137a55",A,0,-9)),We(-5.6,-8.6,"#ffffff","#137a55")},sekolah(){ie(15,4,3.2,"#ffe9a0",0,0,-13,2,10),I(16,.3,4.2,"#c8573a",0,4,-12.8),I(16,.8,2.2,"#c8573a",0,4.2,-13),j(15,.14,.2,"#137a55",0,2,-11.2),we(-5.4,-9.2,"#c8102e",5),I(2.6,1.7,.1,"#15151b",0,1.1,-10.9),se(2.3,1.4,.06,"#7cf0ff",0,1.25,-10.82)},solar(){for(let A=0;A<4;A++)for(let k=0;k<6;k++){let ne=-8.4+k*3.35,he=-9.6-A*2.3;N(.08,.08,.9,"#777",ne,0,he),I(2.9,.1,1.7,"#12307a",ne,.95,he,0,.55);for(let Te=0;Te<3;Te++)O(new at(.04,.02,1.66),null,"#8fb7ff",ne-.9+Te*.9,1.07,he,0,.55)}Ne.kincir=[[-9,-20],[8.6,-21]].map(([A,k])=>(N(.16,.28,7.4,"#fff",A,0,k),[A,k]))},angkasa(){N(3,3.4,.5,"#9aa3ad",0,0,-13),Ne.roket=$(()=>{N(.85,.95,5.4,"#ffffff",0,0,0),O(new si(.88,1.9,14),new si(.95,2,14),"#c8102e",0,6.3,0),N(.96,.97,.5,"#0b3b8c",0,3.6,0),oe(.32,"#bfe3f5",0,4.5,.68),[0,1,2,3].forEach(A=>{let k=A*Math.PI/2+.78;I(.12,1.6,1,"#c8102e",Math.sin(k)*1.1,0,Math.cos(k)*1.1,k)}),N(.5,.75,.5,"#444",0,-.45,0)},0,.95,-13),[-2.6].forEach(A=>{for(let k=0;k<8;k++)I(.9,.1,.9,"#e08a00",A,.5+k,-13),[-.35,.35].forEach(ne=>[-.35,.35].forEach(he=>j(.1,1,.1,"#e08a00",A+ne,.5+k,-13+he)))}),ie(5,2.6,3,"#e9edf2",7,0,-14,2,4)},jalan(){I(26,.5,4.4,"#555c66",0,2.6,-12);for(let A=0;A<9;A++)j(1.4,.02,.14,"#fff",-11+A*2.8,3.11,-12);[-2.1,2.1].forEach(A=>I(26,.5,.15,"#c3cad2",0,3.1,-12+A));for(let A=0;A<5;A++)N(.55,.7,2.6,"#c3cad2",-10+A*5,0,-12);Ne.kereta=[$(()=>We(0,0,"#c8102e"),-4,3.1,-11),$(()=>We(0,0,"#1f3a93"),4,3.1,-13)]},rumah(){for(let A=0;A<2;A++)for(let k=0;k<5;k++){let ne=-8+k*4,he=-11-A*4.4,Te=["#ffe9a0","#bfe3f5","#f7c8b8","#cfe9c8","#e4d5f5"][(k+A)%5];I(3,2.2,2.8,Te,ne,0,he),[-1,1].forEach(Ue=>I(3.4,.16,1.9,"#a5402c",ne,2.35,he+Ue*.8,0,Ue*.55)),I(.6,1.3,.08,"#7a4524",ne-.6,0,he+1.42),I(.8,.6,.08,"#ffffff",ne+.6,.9,he+1.42)}},taman(){for(let A=0;A<14;A++)Le(-10+A*7.3%20,-10-A*3.1%8,.9+A%3*.3);j(9,.06,4,"#3a8fc0",0,.02,-10),I(3.4,.15,1.2,"#b0713f",0,.5,-10),[-1.6,1.6].forEach(A=>N(.08,.08,1.2,"#7a4524",A,0,-9.4))},kilang(){ie(8,4,4.6,"#e9edf2",-3,0,-13,2,6),[0,1,2,3].forEach(A=>I(1.9,.9,4.6,"#0b6470",-6+A*2,4,-13,0,0,.25)),ie(4,6.6,4,"#1f3a93",4.4,0,-13.4,5,3),[-1,1].forEach(A=>N(.4,.5,7.4,"#c3cad2",8+A*.8,0,-14))}};function We(A,k,ne,he){I(2.2,.6,1.1,ne,A,.25,k),I(1.3,.5,1,he?ne:"#bfe3f5",A-.1,.85,k),he&&j(2.2,.16,.05,he,A,.5,k+.6),[-.7,.7].forEach(Te=>[-.5,.5].forEach(Ue=>N(.24,.24,.16,"#15151b",A+Te,.1,k+Ue,Math.PI/2)))}let Qe={lebuh:"jalan",banjir:"pelabuhan",air:"kilang",rumah:"rumah",transit:"jalan",jagaan:"hospital",teknologi:"ai",logistik:"pelabuhan",agro:"solar",pelancongan:"taman",rimba:"taman",kemahiran:"sekolah"};function Fe(A){let k=document.createElement("canvas");k.width=1024,k.height=400;let ne=new rn(k);ne.colorSpace=Dt;let he=new lt(new Ut(9.6,3.75),new ft({map:ne}));he.position.set(0,6.1,-11.55),ze.add(he),ge={g:k.getContext("2d"),t:ne,m:A,n:-1},st(0)}function st(A){if(!ge||ge.n===A)return;ge.n=A;let k=ge.g,ne=ge.m.kira,he=ne.s+ne.b+ne.k;k.fillStyle="#0d1b26",k.fillRect(0,0,1024,400);for(let Ee=0;Ee<he;Ee++){let He=34+Ee%28*34.3,it=26+Math.floor(Ee/28)*36;k.fillStyle=Ee>=A?"#2b3c4b":Ee<ne.s?"#2fbf71":Ee<ne.s+ne.b?"#e5484d":"#f2c14e",k.fillRect(He,it,26,25)}let Te=Math.min(A,ne.s),Ue=Math.max(0,Math.min(A-ne.s,ne.b)),Ae=Math.max(0,A-ne.s-ne.b);[[Te,"#2fbf71",200],[Ue,"#ff6b6f",512],[Ae,"#f2c14e",824]].forEach(([Ee,He,it])=>{k.fillStyle=He,k.fillRect(it-74,317,34,34),de(k,String(Ee),it+26,338,66,"#ffffff")}),ge.t.needsUpdate=!0}function qe(A){c.background=new je("#24465e"),ke=5,$(()=>{j(30,.3,40,"#2b5a78",0,-.3,4),j(3,.03,26,"#1f7a55",0,0,6),I(30,13,.4,"#2f5d7c",0,0,-12.4),I(11.5,12.4,.3,"#d6a324",0,0,-12);for(let k=0;k<23;k++)j(.09,12.3,.06,"#b98612",-5.5+k*.5,0,-11.82);[-14.8,14.8].forEach(k=>I(.4,13,40,"#2f5d7c",k,0,4));for(let k=0;k<9;k++)[-1,1].forEach(ne=>j(.12,11,.5,"#3f7596",ne*14.5,.5,-9+k*3.4));I(11,.5,6,"#22543d",0,0,-9),I(8,.5,3,"#1b4532",0,.5,-10.2),I(7.4,1.25,1,"#1f7a55",0,1,-9.6),j(7.4,.1,.06,fe,0,2.05,-9.08)}),A.jenis!=="undi"?$(()=>{N(1.85,1.85,.16,"#dcecff",0,7.3-.08,-11.7,Math.PI/2,0,36);let k=(ne,he,Te,Ue,Ae)=>O(ne,null,"#3b6ea8",he,Te,-11.56,0,0,Ae||0);[1.8,1.25,.65].forEach(ne=>{let he=new Cn(1.8,.035,6,40);he.scale(ne/1.8,1,1),k(he,0,7.3)}),[-.95,0,.95].forEach(ne=>k(new at(2*Math.sqrt(3.24-ne*ne),.06,.04),0,7.3+ne)),k(new at(.06,3.6,.04),0,7.3)}):Fe(A),[-1.9,0,1.9].forEach((k,ne)=>{$(()=>{I(.9,1.6,.2,"#8f5a2b",0,.9,-.5),xe(["#22252e","#1f3a93","#6B3FA0"][ne],(ne+1)%4,{duduk:1,td:ne===2?"#c9b6f2":null})},k,1,-10.5)}),$(()=>{[-1,1].forEach(k=>{for(let ne=0;ne<9;ne++)we(k*(6.4+ne*.85),-11.2,[["#c8102e","#0b3b8c","#137a55",fe,"#e07b00","#6B3FA0","#7cc4e8","#ffffff","#15151b"][(ne+(k>0?4:0))%9]][0],4.6)})});for(let k=0;k<7;k++)[-1,1].forEach(ne=>{for(let he=0;he<4;he++){let Te=ne*(2.6+he*1.7),Ue=-2.2+k*2.3,Ae=Math.floor(Pe()*40),Ee=Oe[Ae%7],He=k===1&&ne>0&&he===0,it=$(()=>{I(1.55,.8,.5,"#8f5a2b",0,0,.85),I(.62,.22,.06,He?"#ffffff":"#dcecff",0,.8,1.02),He&&j(.62,.07,.07,"#c8102e",0,.82,1.02),I(.7,.9,.12,"#1f3f55",0,.4,-.34),xe(He?"#1f3a93":Ee,Ae%4,{duduk:1,tanpaLengan:1,td:!He&&Ae%5===0?Ve[Ae%5]:null,songkok:He})},Te,0,Ue,Math.PI-ne*-.12);if(Je(it,He?"#1f3a93":Ee,Ae%4),A.jenis==="undi"){let pt=$(()=>ue(.09,"#ffffff",.55,.9,1),0,0,0,0,it);pt.visible=!1,Ye.push(pt)}}});A.jenis==="ucap"&&($(()=>{I(1.5,1.15,.8,"#1f7a55",0,.5,-6.6),I(1.7,.1,1,"#15151b",0,1.65,-6.6),_e(1.2,.42,0,1.25,-6.17,(k,ne,he)=>{k.fillStyle="#fff",k.fillRect(0,0,ne,he),de(k,"MALAYSIA",ne/2,he/2,he*.5,"#111")}),[-.3,.3].forEach(k=>{N(.02,.02,.4,"#111",k,1.75,-6.4,.3),oe(.06,"#111",k,2.14,-6.28)}),I(2.6,.25,1.6,"#1b4532",0,.5,-7.5)}),Be=Ie(0,.75,-7.4,0,A.baju,A.saya.kulit||0,{td:A.saya.tudung,songkok:A.saya.songkok,panjang:A.saya.jan,tali:A.saya.jan?null:"#c8102e"}))}function Ke(A){ve=A.jenis,ze&&(c.remove(ze),De(ze)),ze=new bt,c.add(ze),Be=null,Ye=[],Se=[],Ne={},ge=null,nt=null,ke=11;let k=A.saya||{},ne={td:k.tudung,songkok:k.songkok,panjang:k.jan};if(A.baju=A.baju||(k.jan?"#6B3FA0":"#1f3a93"),ve==="ucap"||ve==="undi"){qe(A);return}let he=ve==="pecah";c.background=new je(he?"#a8dcf5":"#ffdcae"),$(()=>{j(90,.3,90,he?"#d9b98a":"#7fb56a",0,-.3,-10),j(17,.03,20,he?"#c9a472":"#d5dae0",0,0,2),Ze(),[-13,-10.6,10.8,13.4].forEach((Ae,Ee)=>Le(Ae,-4+Ee%2*5,1.1))}),he?($(()=>{for(let Ae=0;Ae<60;Ae++)oe(.12+Pe()*.22,"#b0834f",(Pe()-.5)*26,0,-5-Pe()*14,.5);I(24,.1,.1,"#e08a00",0,1.1,-5.6);for(let Ae=0;Ae<13;Ae++)I(.12,1.3,.12,"#fff",-12+Ae*2,0,-5.6),Ae<12&&I(1.9,.3,.06,Ae%2?"#e08a00":"#ffffff",-11+Ae*2,.55,-5.6)}),Ne.kren=[$e(-8.5,-14,9,.3),$e(8.5,-17,11,2.7)],$(()=>{I(2.6,1.2,1.7,fe,0,.75,0),I(1.1,1.1,1.3,"#bfe3f5",-.5,1.95,0),I(3,.7,.6,"#333",0,.1,-.85),I(3,.7,.6,"#333",0,.1,.85),I(2.6,.3,.4,fe,1.9,2.3,0,0,0,.5),I(1.7,.28,.36,fe,3.2,1.6,0,0,0,-1.1),I(.8,.7,.9,"#777",3.6,.5,0)},6.6,0,-8.4,-.5),$(()=>{[-6.2,6.2].forEach(Ae=>{N(.09,.09,4.9,"#fff",Ae,0,-3.4),N(.09,.09,4.9,"#fff",Ae,0,1.4)});for(let Ae=0;Ae<9;Ae++)I(1.46,.08,5.6,Ae%2?"#ffffff":"#c8102e",-5.84+Ae*1.46,5,-1,0,-.1);[-5.4,5.4].forEach(Ae=>we(Ae*1.5,1.8,Ae<0?"#0b3b8c":fe))}),$(()=>Ge(9.4,1.5,0,3,-3.35,A.tajuk,A.nama,"#0b3b8c")),$(()=>{oe(2.1,"#8a5a2b",0,-.25,0,.34),oe(1.3,"#9c6a37",.9,-.2,.3,.38)},0,0,.6),Be=Ie(0,0,-.95,0,A.baju,k.kulit||0,Object.assign({},ne,{helmet:"#ffffff",songkok:0,cangkul:1})),Ye=[-2.1,2.1].map((Ae,Ee)=>Ie(Ae,0,-.5,-Ae*.16,["#137a55","#8f1d2c"][Ee],(Ee+1)%4,{helmet:fe,cangkul:1,td:Ee?"#e8a0b4":null,panjang:Ee})),Ne.tanah=[...Array(16)].map((Ae,Ee)=>{let He=$(()=>oe(.07+Ee%3*.03,"#8a5a2b",0,0,0));return He.userData={a:Ee*.39,v:1.6+Ee%5*.35,f:Ee%3},He}),Re(3,6,5.2,1.7,Math.PI,"#c8102e")):($(()=>(dt[A.id]||dt[Qe[A.id]]||dt.kilang)()),Ne.kincir&&(Ne.kincir=Ne.kincir.map(([Ae,Ee])=>$(()=>{oe(.3,"#fff",0,0,0),[0,1,2].forEach(He=>{let it=He*2.094;O(new at(.3,2.9,.08),null,"#ffffff",Math.sin(it)*1.5,Math.cos(it)*1.5,.1,0,0,-it)})},Ae,7.4,Ee+.35))),$(()=>{[-4.2,4.2].forEach(Ae=>{I(.5,7.4,.5,"#c8102e",Ae,0,-3.2),oe(.36,fe,Ae,7.8,-3.2);for(let Ee=0;Ee<12;Ee++)oe(.27,[fe,"#ffffff","#e8718a"][Ee%3],Ae+(Ee%2?.3:-.3),.4+Ee*.6,-2.95)}),Ge(8,1.45,0,6.2,-3.1,A.tajuk,A.nama,"#8f1d2c"),j(2.6,.05,16,"#c8102e",0,.01,5),[-1.36,1.36].forEach(Ae=>j(.1,.06,16,fe,Ae,.01,5)),[-3.4,3.4].forEach(Ae=>{N(.09,.12,1.3,fe,Ae,0,-.6),oe(.15,fe,Ae,1.38,-.6)})}),Ne.reben=[-1,1].map(Ae=>$(()=>{I(3.4,.3,.05,"#d7182f",Ae*-1.7,-.15,0),[-1,1].forEach(Ee=>I(.55,.42,.1,"#d7182f",Ae*-3.3+Ee*.05,-.2,.05,0,0,Ee*.4))},Ae*3.4,1.15,-.6)),Be=Ie(0,0,-1.5,0,A.baju,k.kulit||0,ne),Ye=[-1.9,1.9].map((Ae,Ee)=>Ie(Ae,0,-1.6,0,["#137a55","#22252e"][Ee],(Ee+1)%4,{td:Ee?null:"#F2C230",panjang:!Ee,songkok:Ee,tali:Ee?"#c8102e":null})),Re(3,6,5.4,1.7,Math.PI,"#d9b13b"));let Te=he?110:300;nt=new mn(new Ut(.2,.14),new ft({side:Kt}),Te),nt.userData.d=[...Array(Te)].map(()=>[(Pe()-.5)*15,Pe()*9,-7+Pe()*12,Pe()*6.28,.6+Pe()*.8]);let Ue=new je;for(let Ae=0;Ae<Te;Ae++)nt.setColorAt(Ae,Ue.set(["#c8102e","#0b3b8c",fe,"#137a55","#ffffff"][Ae%5]));nt.visible=!1,nt.frustumCulled=!1,ze.add(nt)}let Z=A=>(A=Math.max(0,Math.min(1,A)),A*A*(3-2*A)),E={pecah:4.4,siap:4,ucap:5.2,undi:5.4},ce={pecah:6.2,siap:6.4,ucap:6.4,undi:6.6},pe=0,M=!1,X=-9,Y=new le,C=new le;function T(A,k,ne){h.position.copy(A),h.fov=ne,h.updateProjectionMatrix(),h.lookAt(k)}function R(A){let k=h.aspect<1?Z((A-ce[ve]+.8)/.8)*(ve==="ucap"?.13:.2):0;k>0?h.setViewOffset(1e3*h.aspect,1e3,0,1e3*k,1e3*h.aspect,1e3):h.view&&h.clearViewOffset()}function V(A,k,ne,he){A&&A.userData.tgn.forEach(Te=>{let Ue=Te.userData.q;Te.rotation.x=Ue<0?k:ne,Te.rotation.z=Ue*(he||.15)})}function u(A,k){let ne=E[ve],he=ce[ve],Te=A>ne&&ve!=="undi"&&ve!=="ucap"||k-X<2.6||ve==="ucap"&&A>ne&&A<he+1.4;if(Se.forEach(He=>{He.rotation.y=-He.userData.q*(Te?.32+.3*Math.abs(Math.sin(k*9+He.userData.f)):.1)}),ve==="pecah"){let He=A>1.8&&A<ne?Math.sin((A-1.8)*4.8):0,it=A<ne?-.95-He*.45:-.35;[Be].concat(Ye).forEach((pt,It)=>{V(pt,it,it+.1,-.12),pt&&(pt.rotation.x=A<ne?.1+He*.08:0),It===0&&A>ne&&V(pt,-2.7-Math.sin(k*5)*.12,-.4,.25)}),Ne.kren.forEach((pt,It)=>{pt.rotation.y=[.3,2.7][It]+Math.sin(k*.22+It)*.28}),Ne.tanah.forEach(pt=>{let It=(A-2.2-pt.userData.f*.4)%1.3/1.3,cn=A>2.2&&A<ne+.5&&It>0;pt.visible=cn,cn&&pt.position.set(Math.cos(pt.userData.a)*It*pt.userData.v,.7+Math.sin(It*Math.PI)*pt.userData.v*.8,.7+Math.sin(pt.userData.a)*It)})}if(ve==="siap"){let He=Z((A-ne+.2)/.7);Ne.reben.forEach((it,pt)=>{let It=pt?1:-1;it.rotation.z=It*He*1.3,it.position.y=1.15-He*.1}),V(Be,A<ne?-1.1:-2.6-Math.sin(k*5)*.14,A<ne?-1.1+Math.sin(k*8)*(A>ne-.8?.12:0):-.3,A<ne?-.25:.3),Ye.forEach((it,pt)=>V(it,A>ne?-1.2:-.1,A>ne?-1.2-Math.sin(k*8+pt)*.1:-.1,A>ne?-.3:.12)),Ne.tren&&(Ne.tren.position.x=-16+Z((A-1)/5)*15.6),Ne.pesawat&&Ne.pesawat.position.set(-13+A*2.6%34,8.6+Math.sin(k*.5)*.3,-16),Ne.pinggan&&(Ne.pinggan.rotation.y=k*.5),Array.isArray(Ne.kincir)&&Ne.kincir.forEach(it=>{it.rotation.z=k*1.1}),Ne.roket&&(Ne.roket.position.y=.95+Z((A-ne)/3.5)*1.6),Ne.kereta&&Ne.kereta.forEach((it,pt)=>{it.position.x=pt?12-k*2.4%24:-12+k*2.9%24})}if(ve==="ucap"&&Be){let He=Math.min(1,A/1.8);Be.position.set((1-He)*5.4,.75,-7.4-(1-He)*.3),Be.rotation.y=He<1?-Math.PI/2*(1-Z((A-1.3)/.5)):Math.sin(k*.5)*.14,He<1?V(Be,Math.sin(A*6)*.4,-Math.sin(A*6)*.4):V(Be,-1-Math.max(0,Math.sin(k*1.1))*.7,-.9-Math.max(0,Math.sin(k*1.1+2))*.7,.22)}if(ve==="undi"){let He=ge.m.kira,it=He.s+He.b+He.k,pt=Math.floor(Z((A-1.2)/3.9)*it);st(A>=ne?it:pt),Ye.forEach((It,cn)=>{It.visible=A>1+cn%9*.33})}if(nt&&(nt.visible=A>ne&&!n,nt.visible&&(nt.userData.d.forEach((He,it)=>{let pt=((He[1]-(A-ne)*He[4]*1.1)%9+9)%9;B.compose(w.set(He[0]+Math.sin(k*1.2+He[3])*.3,pt,He[2]),te.setFromEuler(q.set(k*1.6+He[3],k+He[3],0)),H),nt.setMatrixAt(it,B)}),nt.instanceMatrix.needsUpdate=!0)),R(A),S)return;let Ue=h.aspect<1,Ae=Ue?1.35:1,Ee=Z(A/(he-.6));ve==="pecah"?T(Y.set(6*(1-Ee)-.9*Ee,4.8+Ee*.5,(13-Ee*2.4)*Ae),C.set(0,2.1,-1.5),Ue?50:42):ve==="siap"?T(Y.set(-8*(1-Ee),6.5-Ee*1.6,(5+Ee*6.6)*Ae),C.set(0,3.2,-6),Ue?54:46):ve==="ucap"?T(Y.set(5*(1-Ee)+.9*Ee,4.6-Ee*1.5,9.5*(1-Ee)*Ae+Ee*(-.4+(Ue?1.2:0))),C.set(0,3.2-(Ue?1.15:.5)*Ee,-8),Ue?54:46):T(Y.set(3.6*(1-Ee),5.4-Ee*.4,(14-Ee*5.4)*Ae),C.set(0,4.3-(Ue?.8:0),-9),Ue?54:44)}let S=!1,F=null,y=!1,L=0,Q=[],ee=!1,f=!1,g={fps:0};function P(){S||(S=!0,F=new bn(h,e),F.target.set(...{pecah:[0,1.9,-1.5],siap:[0,2.6,-5],ucap:[0,2.1,-8],undi:[0,3.5,-9]}[ve]),F.enablePan=!1,F.minDistance=4,F.maxDistance=21,F.minPolarAngle=.5,F.maxPolarAngle=1.52,F.minAzimuthAngle=-1.25,F.maxAzimuthAngle=1.25,F.update(),F.addEventListener("change",b))}function b(){!y&&!s&&ee&&(y=!0,requestAnimationFrame(K))}function K(A){if(y=!1,s)return;let k=A-L;if(L=A,k>0&&k<400){if(Q.push(k),Q.length>=24){let ne=1e3*Q.length/Q.reduce((he,Te)=>he+Te,0);if(Q=[],g.fps=Math.round(ne),ne<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(ne<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(g.fps),s))return}else r=0}}else Q=[];pe+=Math.min(.05,Math.max(0,k/1e3)),J(),!s&&!document.hidden&&!(n&&M)&&b()}function J(){u(pe,pe),a.render(c,h),pe>E[ve]&&!f&&(f=!0,i.sorak&&i.sorak()),pe>=ce[ve]&&!M&&(M=!0,P(),i.kad())}function re(){let A=t.getBoundingClientRect();s||!A.width||!A.height||(a.setSize(A.width,A.height,!1),h.aspect=A.width/A.height,h.updateProjectionMatrix(),ee&&(u(pe,pe),a.render(c,h)))}let G=new ResizeObserver(re);return G.observe(t),re(),document.addEventListener("visibilitychange",b),e.addEventListener("webglcontextlost",A=>{A.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(g,{pasang:A=>{F&&(F.dispose(),F=null),S=!1,X=-9,Ke(A),pe=n?ce[A.jenis]:0,M=f=!1,ee=!0,L=0,b()},langkau:()=>{pe<ce[ve]&&(pe=ce[ve],b())},ke:A=>{pe=A,b()},masa:()=>pe,sorak:()=>{X=pe,b()},gambar:()=>(u(pe,pe),a.render(c,h),e.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,G.disconnect(),F&&F.dispose(),document.removeEventListener("visibilitychange",b),ze&&De(ze),[U,x,v,_].forEach(A=>A.dispose()),a.dispose()}})}var J1="#111111";function rf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qt,h=new Pt(34,1,.1,300),p=new en(16777215,14203274,2);c.add(p);let d=new kt(16773320,1.7);d.position.set(7,12,9),c.add(d);let m=new kt(16769696,1.2);m.position.set(0,7,-14),c.add(m);let _=new Ht(new Uint8Array([120,195,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:J1,side:At}),v=new ft({vertexColors:!0}),D=null,W=.05,B=new xt,te=new Nt,q=new Zt,w=new le,H=new le(1,1,1);function ae(f,g){let P=new je(g),b=f.attributes.position.count,K=new Float32Array(b*3);for(let J=0;J<b;J++)K[J*3]=P.r,K[J*3+1]=P.g,K[J*3+2]=P.b;return f.setAttribute("color",new Ot(K,3)),f}function O(f,g,P,b,K,J,re,G,A,k){B.compose(w.set(b,K,J),te.setFromEuler(q.set(G||0,re||0,A||0)),H),f.applyMatrix4(B),ae(f,P),(k?D.n:D.g).push(f),g&&(g.applyMatrix4(B),D.h.push(g))}let I=(f,g,P,b,K,J,re,G,A,k)=>O(new at(f,g,P),new at(f+W*2,g+W*2,P+W*2),b,K,J+g/2,re,G,A,k),j=(f,g,P,b,K,J,re,G)=>O(new at(f,g,P),null,b,K,J+g/2,re,G),se=(f,g,P,b,K,J,re,G)=>O(new at(f,g,P),null,b,K,J+g/2,re,G,0,0,1),ue=(f,g,P,b,K)=>O(new yt(f,8,6),null,g,P,b,K,0,0,0,1),N=(f,g,P,b,K,J,re,G,A,k)=>O(new Tt(f,g,P,k||12),new Tt(f+W,g+W,P+W*2,k||12),b,K,J+P/2,re,0,G,A),oe=(f,g,P,b,K,J)=>{let re=new yt(f,14,10),G=new yt(f+W,14,10);J&&(re.scale(1,J,1),G.scale(1,J,1)),O(re,G,g,P,b,K)};function $(f,g,P,b,K,J){let re=D;D={g:[],h:[],n:[],t:[]},f();let G=new bt;return[["g",U],["h",x],["n",v]].forEach(([A,k])=>{D[A].length&&G.add(new lt(Gt(D[A]),k))}),D.t.forEach(A=>G.add(A)),G.position.set(g||0,P||0,b||0),G.rotation.y=K||0,(J||ze).add(G),D=re,G}function _e(f,g,P,b,K,J,re){let G=document.createElement("canvas"),A=110;G.width=Math.round(f*A),G.height=Math.round(g*A),J(G.getContext("2d"),G.width,G.height);let k=new rn(G);k.colorSpace=Dt,k.anisotropy=4;let ne=new lt(new Ut(f,g),new ft({map:k}));ne.position.set(P,b,K),ne.rotation.y=re||0,D.t.push(ne)}let de=(f,g,P,b,K,J)=>{f.fillStyle=J,f.font=`800 ${K}px PJS, sans-serif`,f.textAlign="center",f.textBaseline="middle",f.fillText(g,P,b)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ke=7,Pe=()=>(ke=ke*16807%2147483647)/2147483647,ze;function xe(f,g,P){P=P||{};let b=P.duduk?.5:.85;P.duduk?I(.4,.16,.5,"#2b2f3a",0,.42,.22):(N(.13,.13,.85,"#2b2f3a",-.14,0,0),N(.13,.13,.85,"#2b2f3a",.14,0,0)),N(.3,.36,.75,f,0,b,0),P.tanpaLengan||(N(.09,.09,.55,f,-.4,b+.12,.12,-.5),N(.09,.09,.55,f,.4,b+.12,.12,-.5)),P.td?(oe(.33,P.td,0,b+1,-.03,1.15),oe(.24,ye[g],0,b+1.02,.13)):(oe(.27,ye[g],0,b+1,0,1.1),oe(.275,"#1b1713",0,b+1.12,-.06,.8),P.songkok&&N(.26,.28,.24,"#15151b",0,b+1.15,0)),j(.05,.06,.03,"#111",-.09,b+1,P.td?.36:.27),j(.05,.06,.03,"#111",.09,b+1,P.td?.36:.27)}let fe="#F2C230",Oe=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#0b6470"],Ve=[fe,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"];function De(f){f.traverse(g=>{g.geometry&&g.geometry.dispose(),g.material&&![U,x,v].includes(g.material)&&(g.material.map&&g.material.map.dispose(),g.material.dispose()),g.isInstancedMesh&&g.dispose()})}let Be={},Ye=[],Se=null,Ne=null;function nt(f,g,P,b,K,J,re){re=re||{};let G=$(()=>{xe(K,J,{tanpaLengan:1,td:re.td,songkok:re.songkok}),re.panjang&&N(.36,.48,.85,K,0,.05,0),re.helmet&&(oe(.3,re.helmet,0,re.td?1.98:1.97,0,.72),N(.38,.38,.05,re.helmet,0,1.98,.04)),re.tali&&j(.07,.32,.04,re.tali,0,1.2,.35)},f,g,P,b);return G.userData.tgn=[-1,1].map(A=>{let k=$(()=>{N(.09,.11,.55,K,0,-.55,0),oe(.1,ye[J],0,-.6,0),re.cangkul&&A>0&&(N(.03,.03,1.15,"#7a4524",0,-1.35,.1),I(.26,.32,.05,"#d9b13b",0,-1.62,.1))},.37*A,1.5,0,0,G);return k.userData.q=A,k}),G}function ge(f,g,P,b){N(.05,.06,b||4.2,"#e9edf2",f,0,g),oe(.09,fe,f,(b||4.2)+.05,g),I(1.25,.75,.05,P,f+.66,(b||4.2)-.85,g)}function ve(f,g,P,b,K,J,re,G){I(f+.3,g+.3,.14,"#111",P,b,K-.1),_e(f,g,P,b+g/2+.15,K,(A,k,ne)=>{A.fillStyle=G,A.fillRect(0,0,k,ne),A.fillStyle=fe,A.fillRect(0,ne*.87,k,ne*.05);let he=ne*(re?.27:.4);for(A.font=`800 ${he}px PJS, sans-serif`;A.measureText(J).width>k*.92&&he>12;)he-=2,A.font=`800 ${he}px PJS, sans-serif`;if(de(A,J,k/2,ne*(re?.3:.45),he,"#fff"),re){let Te=ne*.24;for(A.font=`800 ${Te}px PJS, sans-serif`;A.measureText(re).width>k*.92&&Te>12;)Te-=2,A.font=`800 ${Te}px PJS, sans-serif`;de(A,re,k/2,ne*.63,Te,"#FFE45C")}})}function Ie(){[[-14,13,-34,1.5],[6,15,-38,1.9],[17,12,-32,1.3]].forEach(([f,g,P,b])=>{[[0,0,1.5],[1.6,.2,1.1],[-1.6,.1,1.1]].forEach(([K,J,re])=>O(new yt(re*b,12,8),null,"#ffffff",f+K*b,g+J*b,P))})}let Le=(f,g,P,b,K,J,re)=>{for(f.font=`800 ${K}px PJS, sans-serif`;f.measureText(g).width>J&&K>10;)K-=2,f.font=`800 ${K}px PJS, sans-serif`;de(f,g,P,b,K,re)},we=(f,g,P,b,K,J)=>nt(f,J&&J.y||0,g,P,b,K,J),Ge=(f,g,P,b,K,J,re)=>$(()=>{xe(K,J,Object.assign({duduk:1},re))},f,g,P,b),Re=(f,g,P)=>{f.userData.tgn[0].rotation.set(g[0],0,g[1]||0),f.userData.tgn[1].rotation.set(P[0],0,P[1]||0)},Je=(f,g)=>{j(60,.1,60,f,0,-.1,0),g&&j(60,14,.2,g,0,0,-9)},$e=(f,g,P)=>{N(.02,.02,.35,"#111",f,g,P,.3),oe(.06,"#333",f,g+.36,P+.1)},Ze=(f,g,P)=>{I(1.1,1.15,.6,P||"#7a4524",f,0,g),I(1.3,.1,.8,"#5b3018",f,1.15,g,0,.15),$e(f-.15,1.25,g),$e(f+.15,1.25,g)},ie=(f,g,P,b,K)=>{N(.04,.05,K||2.9,"#e9edf2",f,0,g),oe(.07,fe,f,(K||2.9)+.02,g),j(.55,1.5,.08,P,f+.25,(K||2.9)-1.65,g),j(.18,1.5,.1,b,f+.25,(K||2.9)-1.65,g)},dt=(f,g,P,b,K)=>{I(f,.12,g,P,b,.85,K),[-1,1].forEach(J=>I(.14,.85,g*.8,P,b+J*(f/2-.25),0,K))},We=(f,g,P)=>j(.34,.02,.45,"#ffffff",f,g,P),Qe=(f,g,P,b,K,J)=>(J=Object.assign({},J,{songkok:Be.songkok,td:Be.tudung,panjang:Be.jan,tali:Be.jan?null:J&&J.tali}),we(f,g,P,Be.jan&&b==="#22252e"?"#6B3FA0":b,Be.kulit||0,J)),Fe=f=>(f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)),st={bentang(){$(()=>{Je("#8f1d2c","#7a4524");for(let g=0;g<3;g++)I(13,.5+g*.45,1.6,"#5b3018",0,0,-3-g*1.8),I(13,.7,.12,"#7a4524",0,.5+g*.45,-2.25-g*1.8);dt(2.6,1,"#7a4524",0,1.1),I(1,.6,.35,"#c8102e",.75,.97,1.1),N(.14,.14,.1,fe,.75,1.55,1.1),We(-.3,.97,1.1),$e(-.75,.97,1.15)});for(let g=0;g<3;g++)for(let P=0;P<8;P++){let b=P+g*3;Ge(-5.3+P*1.5+g%2*.2,.5+g*.45,-3.1-g*1.8,0,Oe[b%7],b%4,{songkok:b%3===0,td:b%5===2?Ve[b%5]:null})}let f=Qe(0,.05,0,"#1f3a93",0,{songkok:1,tali:"#c8102e"});return Re(f,[-1,0],[-1.9,.35]),$(()=>ve(5,.9,0,4.7,-8.6,Ye[0],Ye[1],"#0B3B8C")),[[2.6,3.1,9.2],[0,1.6,-1.2],g=>Re(f,[-1-Math.sin(g*2)*.15,0],[-1.7-Math.max(0,Math.sin(g*1.6))*.6,.35])]},oic(){$(()=>{Je("#0b6470","#e9e2cf"),N(4.4,4.4,.12,"#7a4524",0,.85,-1.5,0,0,40),N(3.3,3.3,.16,"#f4f0e4",0,.84,-1.5,0,0,40),N(1,1.2,.5,"#2f8f4e",0,.95,-1.5);for(let g=0;g<5;g++)oe(.35,"#f8fafc",Math.cos(g*1.3)*.6,1.6,-1.5+Math.sin(g*1.3)*.6);ve(8.6,1.5,0,4,-8.7,Ye[0],Ye[1],"#137a55");for(let g=0;g<9;g++){let P=-7+g*1.75;N(.04,.05,3,"#e9edf2",P,0,-8),j(.9,.6,.06,["#137a55","#c8102e","#1f3a93","#F2C230","#0b6470","#8f1d2c"][g%6],P+.47,2.3,-8)}});for(let g=0;g<12;g++){let P=-2.75+g*.5,b=Math.sin(P)*5,K=-1.5+-Math.cos(P)*5;K>2.2||Ge(b,.05,K,Math.atan2(-b,-1.5-K),["#f8fafc","#22252e","#1f3a93","#f4f0e4","#137a55"][g%5],g%4,{songkok:g%4===1,td:g%4===3?Ve[g%5]:null})}let f=Qe(0,3.5,Math.PI,"#22252e",0,{songkok:1});return Re(f,[-1.2,-.5],[-1.2,.5]),[[4.2,5.2,9.6],[0,1.4,-1.6],g=>Re(f,[-1.2-Math.max(0,Math.sin(g*1.3))*.5,-.4],[-1.2-Math.max(0,Math.sin(g*1.3+2))*.5,.4])]},lawatan(){$(()=>{j(60,.1,60,"#9aa3ad",0,-.1,0),j(2.6,.06,16,"#c8102e",0,0,0),j(60,20,.2,"#8fd0f0",0,0,-26);let P=new Nn(1.5,13,8,18),b=new Nn(1.55,13,8,18);O(P,b,"#ffffff",2,3,-11,0,0,Math.PI/2),j(13,.25,.1,"#0b3b8c",2,2.7,-9.45);for(let K=0;K<12;K++)j(.35,.4,.1,"#1f2a44",-3.4+K*1,3.3,-9.5);I(1.1,1.9,.12,"#e9edf2",0,2.3,-9.5),I(2,4,.2,"#c8102e",9.2,3.8,-11);for(let K=0;K<6;K++)I(1.7,.38,.5,"#c3cad2",0,.38*K,-6.2-K*.5);Ie(),[-1,1].forEach(K=>{ge(K*4.4-.6,-5,K>0?"#137a55":"#F2C230",4.6)})}),[-1,1].forEach(P=>{for(let b=0;b<5;b++){let K=we(P*2.3,1.6-b*1.5,-P*Math.PI/2,"#f8fafc",b%4,{});$(()=>{N(.3,.28,.16,"#f8fafc",0,2.1,0),N(.34,.34,.04,"#15151b",0,2.08,.05)},0,0,0,0,K),Re(K,[0,-.1],[-2.5,-.35])}});let f=Qe(-.5,1.7,Math.PI/2,"#22252e",0,{songkok:1,tali:"#c8102e"}),g=we(.5,1.7,-Math.PI/2,"#1f3a93",2,{tali:fe});return Re(f,[-1.3,0],[0,.1]),Re(g,[0,-.1],[-1.3,0]),[[4.6,3.4,9.6],[0,1.6,-1.6],P=>{let b=Math.min(1,P/3.4);if(f.position.set(-.5*Fe((P-2.6)/.8),0,-5.4+b*7.1),f.rotation.y=Fe((P-2.8)/.6)*Math.PI/2,b<1)Re(f,[Math.sin(P*7)*.5,0],[-Math.sin(P*7)*.5,0]);else{let K=Math.sin(P*7)*.08*(P<6?1:0);Re(f,[-1.3+K,0],[0,.1]),Re(g,[0,-.1],[-1.3+K,0])}}]},penjara(){$(()=>{Je("#8a8f98"),I(7,4.6,.2,"#b9bec6",0,0,-4),I(.2,4.6,5,"#a7adb6",-3.5,0,-1.6),I(.2,4.6,5,"#a7adb6",3.5,0,-1.6),se(1,.8,.1,"#bfe3f5",0,3,-3.85),[-.3,0,.3].forEach(b=>N(.035,.035,.85,"#333",b,2.98,-3.75)),I(3,.2,1.1,"#6b7280",-1.6,.5,-3),I(3,.18,1,"#7fa0c0",-1.6,.7,-3),I(.7,.2,.8,"#f4f6f8",-2.7,.88,-3),dt(1.2,.7,"#7a4524",2.3,-3.2),We(2.3,.97,-3.2),N(.1,.1,.25,"#c8102e",2.7,.97,-3.3);for(let b=0;b<12;b++)b>7&&b<11||N(.05,.05,4.4,"#3a3f4a",-3.3+b*.6,0,.9);I(7.2,.2,.2,"#3a3f4a",0,4.4,.9),I(7.2,.14,.16,"#3a3f4a",-1.3,1.5,.9)});let f=Qe(.9,-1.2,0,"#6B3FA0",0,{});Re(f,[.05,-.1],[.05,.1]);let g=$(()=>{for(let b=0;b<4;b++)N(.05,.05,4.3,"#55606e",1.5+b*.55,.05,1.1);I(1.9,.14,.14,"#55606e",2.3,1.5,1.1),I(1.9,.14,.14,"#55606e",2.3,3.6,1.1)}),P=we(3,2.3,-.9,"#1f3a5a",1,{});return $(()=>N(.3,.28,.16,"#1f2a44",0,2.1,0),0,0,0,0,P),Re(P,[-.5,0],[-.9,0]),[[3,3,9.4],[0,1.8,-1],b=>{g.position.x=2.4*(1-Fe((b-1.6)/2)),f.position.z=-1.2}]},parti(){$(()=>{Je("#e9d9b0","#8f1d2c"),ve(8,1.5,0,4,-8.7,Ye[0],Ye[1],"#C8102E"),[-3.6,-1.8].forEach(b=>{I(1.5,1.1,.9,"#f4f6f8",b,0,-4.5),I(1.5,1.3,.1,"#f4f6f8",b,1.1,-4.9),I(.1,1.3,.9,"#f4f6f8",b-.7,1.1,-4.5),I(.1,1.3,.9,"#f4f6f8",b+.7,1.1,-4.5)}),dt(2,1,"#7a4524",.7,.6),I(1,.9,.75,"#ffffff",.7,.97,.6),j(.5,.03,.1,"#111",.7,1.9,.6),_e(.8,.5,.7,1.45,1,(b,K,J)=>{b.fillStyle="#C8102E",b.fillRect(0,0,K,J),Le(b,Ye[2],K/2,J/2,J*.55,K*.9,"#fff")})});let f=Qe(-.2,-.35,.75,"#C8102E",0,{songkok:1});Re(f,[0,-.1],[-1.75,.1]);let g=$(()=>j(.24,.3,.02,"#ffffff",.7,1.75,.6));for(let b=0;b<6;b++){let K=we(-2.2-b*.85,-1-b*.35,1.2,["#C8102E","#f8fafc","#22252e"][b%3],b%4,{songkok:b%3===0,td:b%3===1?Ve[b%5]:null});Re(K,[0,-.1],[0,.1])}we(-3.6,-5.2,Math.PI,"#22252e",1);let P=we(3.1,-.2,-.5,"#137a55",2,{td:fe});return Re(P,[-.9,.3],[-.9,-.3]),[[3,3.4,9.2],[-.3,1.6,-1.6],b=>{let K=Fe((b-1.4)/1.4);g.position.y=.55*(1-K),g.visible=K<.98,Re(f,[0,-.1],[-1.75-.3*(1-K),.1])}]},berita(){$(()=>{Je("#1b2340","#111a33"),I(6.6,3.6,.2,"#22252e",.9,1.5,-5),_e(6.2,3.2,.9,3.3,-4.85,(P,b,K)=>{P.fillStyle="#16315e",P.fillRect(0,0,b,K),P.fillStyle="#2f6fae";for(let J=0;J<9;J++)P.fillRect(b*(.05+J*.1),K*(.72-J*37%40/100),b*.06,K*.9);P.fillStyle="#C8102E",P.fillRect(0,K*.7,b,K*.3),Le(P,Ye[0],b/2,K*.84,K*.17,b*.9,"#fff"),Le(P,Ye[1],b/2,K*.25,K*.16,b*.9,"#FFE45C")}),I(4.6,1.05,1.1,"#0b3b8c",-.6,0,.6),j(4.7,.12,1.15,"#F2C230",-.6,.8,.62),We(-.6,1.08,.6),[-4.6,5].forEach(P=>{N(.05,.05,4,"#333",P,0,1.5),se(.8,.6,.2,"#fff3c4",P,3.9,1.6)})});let f=Ge(-1.3,.35,-.4,.1,"#c8102e",2,{td:fe}),g=Ge(.3,.35,-.4,-.1,"#22252e",1,{});return $(()=>{I(.6,.5,.9,"#22252e",0,1.3,0),N(.18,.18,.5,"#111",0,1.3,-.7,Math.PI/2),N(.05,.05,1.4,"#444",0,0,0)},3.3,0,3.2,.7),[[1.2,2.6,9],[.2,2,-1.6],P=>{f.rotation.y=.1+Math.sin(P*.9)*.08,g.rotation.y=-.1+Math.sin(P*.8+1)*.08}]},ucapan(){$(()=>{Je("#8f1d2c","#1f3a93"),j(60,1.1,.3,"#7a4524",0,0,-8.8);for(let g=0;g<4;g++)ie(-4+g*.9,-4,["#C8102E","#F2C230","#1f3a93","#137a55"][g],"#fff",3.3),ie(1.4+g*.9,-4,["#137a55","#1f3a93","#F2C230","#C8102E"][g],"#fff",3.3);Ze(0,1,"#7a4524"),_e(.9,.5,0,.65,1.34,(g,P,b)=>{g.fillStyle="#0B3B8C",g.fillRect(0,0,P,b),de(g,"PM",P/2,b/2,b*.6,"#FFE45C")}),[-1.5,1.5].forEach(g=>{$(()=>{N(.03,.03,1.4,"#444",0,0,0),I(.5,.4,.7,"#22252e",0,1.4,0),N(.14,.14,.3,"#111",0,1.45,-.5,Math.PI/2)},g*1.7,0,4.4,g>0?.5:-.5)})});let f=Qe(0,.15,0,"#22252e",0,{songkok:1,tali:fe});return Re(f,[-1.15,-.25],[-1.9,.4]),[[1.6,2.5,9.2],[0,1.9,-1],g=>Re(f,[-1.15-Math.max(0,Math.sin(g*1.2))*.6,-.25],[-1.3-Math.max(0,Math.sin(g*1.2+2))*.8,.35])]},pelabur(){$(()=>{Je("#d9cfae","#0b6470"),ve(7.6,1.6,0,3.7,-5,Ye[0],Ye[1],"#0B3B8C"),dt(5,1.2,"#7a4524",0,-.6),[-1.3,1.3].forEach(P=>{I(.6,.04,.8,"#8f1d2c",P,.97,-.6),We(P-.15,1.02,-.6),N(.02,.02,.3,fe,P+.3,1,-.5,1.4)}),N(.14,.1,.3,"#fff",0,.97,-.7),[[0,0],[.14,.05],[-.14,.05]].forEach(([P,b])=>oe(.12,"#c8102e",P,1.38,-.7+b)),ie(-3.6,-3,"#C8102E","#fff"),ie(3.2,-3,"#F2C230","#1f3a93")});let f=Qe(-.55,1.2,Math.PI/2,"#22252e",0,{songkok:1,tali:"#c8102e"}),g=we(.55,1.2,-Math.PI/2,"#1f3a93",2,{tali:"#F2C230"});Re(f,[-1.35,0],[0,.1]),Re(g,[0,-.1],[-1.35,0]);for(let P=0;P<6;P++){let b=we(-3.4+P*1.35,-2.3,0,Oe[P%7],P%4,{td:P%3===1?Ve[P%5]:null,songkok:P%3===2});Re(b,[-1.4,.55],[-1.4,-.55])}return[[2,2.7,8.8],[0,1.8,-1],P=>{let b=Math.sin(P*7)*.09*(P>1&&P<5?1:0);Re(f,[-1.35+b,0],[0,.1]),Re(g,[0,-.1],[-1.35+b,0])}]},jemaah(){$(()=>{Je("#5b3018","#e9e2cf"),j(60,1.4,.3,"#7a4524",0,0,-8.8),I(3.2,.14,9,"#7a4524",0,.85,-2),I(2.4,.85,8,"#5b3018",0,0,-2);for(let g=0;g<5;g++)[-1,1].forEach(P=>{We(P*1.1,.99,1.2-g*1.55),$e(P*.7,.99,1.2-g*1.55)});I(4.6,2.7,.16,"#111",0,2.1,-8.5),_e(4.3,2.4,0,3.45,-8.38,(g,P,b)=>{g.fillStyle="#fff",g.fillRect(0,0,P,b),de(g,Ye[0],P/2,b*.16,b*.14,"#111"),[.8,.55,.9,.4,.7].forEach((K,J)=>{g.fillStyle=["#137a55","#F2C230","#137a55","#C8102E","#0B3B8C"][J],g.fillRect(P*(.1+J*.17),b*(.92-K*.6),P*.12,b*K*.6)})})});for(let g=0;g<5;g++)[-1,1].forEach(P=>{let b=g*2+(P>0?1:0);$(()=>I(.9,1.7,.14,"#8f1d2c",0,.2,-.4),P*2.3,0,1.2-g*1.55,-P*Math.PI/2),Ge(P*2.15,.1,1.2-g*1.55,-P*Math.PI/2,Oe[b%7],b%4,{td:b%3===1?Ve[b%5]:null,songkok:b%3===2})});let f=Qe(0,-7.1,0,"#22252e",0,{songkok:1,tali:fe});return Re(f,[-.9,-.3],[-1.9,.5]),[[3.2,5.2,8.6],[0,1.5,-3.4],g=>Re(f,[-.9,-.3],[-1.9+Math.sin(g*1.5)*.25,.5])]},speaker(){return $(()=>{Je("#137a55","#7a4524"),I(6,.5,3,"#5b3018",0,0,-5),I(4,.5,2.4,"#5b3018",0,.5,-5.2),I(2,3.8,.3,"#8f1d2c",0,1,-6.3),I(2.4,.3,.5,fe,0,4.8,-6.3),[-1.1,1.1].forEach(f=>I(.25,4,.4,fe,f,1,-6.25)),I(1.5,.25,1.2,"#8f1d2c",0,1.6,-5.6),I(3,1,.6,"#7a4524",0,1,-3.9),$e(0,2,-3.9),dt(3,1,"#7a4524",0,-1.4),N(.07,.07,2,fe,0,1.1,-1.4,0,Math.PI/2),oe(.2,fe,1.05,1.13,-1.4)}),$(()=>{xe("#15151b",Be.kulit||0,{tanpaLengan:1,songkok:Be.songkok,td:Be.tudung}),N(.38,.5,1.1,"#15151b",0,.1,0),[-1,1].forEach(f=>j(.09,1.2,.05,fe,f*.15,.5,.42)),N(.1,.11,.6,"#15151b",-.4,.95,.15,.4,-.2),N(.1,.11,.6,"#15151b",.42,1.35,.15,.2,2.5),oe(.1,ye[Be.kulit||0],.62,1.98,.2)},0,1,-4.8,0),[-1,1].forEach(f=>{for(let g=0;g<2;g++)for(let P=0;P<4;P++){let b=1.6-P*1.5;$(()=>I(.9,.4+g*.4,1.4,"#5b3018",0,0,0),f*(3.4+g*1.3),0,b);let K=P+g*2;Ge(f*(3.4+g*1.3),.4+g*.4,b,-f*Math.PI/2,Oe[K%7],K%4,{songkok:K%3===0,td:K%4===1?Ve[K%5]:null})}}),[[1.6,4,9.6],[0,2.2,-3.6],null]},istana(){$(()=>{Je("#f4e6b8","#fff8dc"),j(3,.06,16,"#c8102e",0,0,0),[-5,-3,3,5].forEach(b=>{N(.35,.4,6.4,"#ffffff",b,0,-6),I(1,.25,1,fe,b,0,-6),I(1,.25,1,fe,b,6.3,-6)}),I(3.2,4.8,.2,"#7a4524",0,0,-8.7),[-.78,.78].forEach(b=>{I(1.4,4.4,.12,"#8f5a2a",b,.1,-8.5),oe(.1,fe,b*.2,2.2,-8.35)}),oe(.6,fe,0,6.6,-3,.5),N(.03,.03,2.4,fe,0,6.9,-3);for(let b=0;b<8;b++)ue(.12,"#fff3c4",Math.cos(b*.785)*.9,6.4,-3+Math.sin(b*.785)*.9);[-2.4,2.4].forEach(b=>{N(.3,.22,.7,"#1f3a93",b,0,-3.4),oe(.55,"#2f8f4e",b,1.1,-3.4,1.2)})});let f=Qe(-.6,1.3,1.1,"#1f3a93",0,{songkok:1,tali:fe}),g=we(.7,.8,-1.1,"#22252e",1,{songkok:1});$(()=>N(.38,.42,.36,fe,0,.7,0),0,0,0,0,g),Re(f,[-1.15,.1],[-1.15,-.1]),Re(g,[-1.2,.1],[-1.2,-.1]);let P=$(()=>{I(.5,.05,.36,"#fffdf2",0,1.3,1.1),j(.1,.02,.1,"#c8102e",0,1.36,1.1)},.05,0,0);return[[2.4,2.9,9],[0,2,-1.5],b=>{let K=Fe(b/2.6);g.position.z=-3.6+4.4*K,P.position.set(0,0,-4.4*(1-K))}]}},qe=4.6,Ke=new le,Z=new le,E=0,ce=!1;function pe(f){ze&&(c.remove(ze),De(ze)),ze=new bt,c.add(ze),ke=7,Be=f.saya||{},Ye=(f.teks||[]).concat(["","",""]),c.background=new je(f.babak==="berita"?"#111a33":"#fff3d6");let g=st[f.babak]();Se=[g[0],g[1]],Ne=g[2]||null}function M(f){Ne&&Ne(f);let g=h.aspect<1,P=Fe(f/qe),b=(g?1.85:1.05)*(1.28-.28*P),K=g?Fe((f-qe+.8)/.8)*.13:0;if(K>0?h.setViewOffset(1e3*h.aspect,1e3,0,1e3*K,1e3*h.aspect,1e3):h.view&&h.clearViewOffset(),X)return;let[J,re]=Se;Ke.set(re[0]+(J[0]-re[0])*b*(1.5-.5*P),re[1]+(J[1]-re[1])*b,re[2]+(J[2]-re[2])*b),h.position.copy(Ke),h.fov=42,h.updateProjectionMatrix(),h.lookAt(Z.set(...re))}let X=!1,Y=null,C=!1,T=0,R=[],V=!1,u={fps:0};function S(){X||(X=!0,Y=new bn(h,e),Y.target.set(...Se[1]),Y.enablePan=!1,Y.minDistance=4,Y.maxDistance=21,Y.minPolarAngle=.5,Y.maxPolarAngle=1.52,Y.minAzimuthAngle=-1.25,Y.maxAzimuthAngle=1.25,Y.update(),Y.addEventListener("change",F))}function F(){!C&&!s&&V&&(C=!0,requestAnimationFrame(y))}function y(f){if(C=!1,s)return;let g=f-T;if(T=f,g>0&&g<400){if(R.push(g),R.length>=24){let P=1e3*R.length/R.reduce((b,K)=>b+K,0);if(R=[],u.fps=Math.round(P),P<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(P<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(u.fps),s))return}else r=0}}else R=[];E+=Math.min(.05,Math.max(0,g/1e3)),L(),!s&&!document.hidden&&!(n&&ce)&&F()}function L(){M(E),a.render(c,h),E>=qe&&!ce&&(ce=!0,S(),i.kad())}function Q(){let f=t.getBoundingClientRect();s||!f.width||!f.height||(a.setSize(f.width,f.height,!1),h.aspect=f.width/f.height,h.updateProjectionMatrix(),V&&(M(E),a.render(c,h)))}let ee=new ResizeObserver(Q);return ee.observe(t),Q(),document.addEventListener("visibilitychange",F),e.addEventListener("webglcontextlost",f=>{f.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(u,{pasang:f=>{Y&&(Y.dispose(),Y=null),X=!1,pe(f),E=n?qe:0,ce=!1,V=!0,T=0,F()},langkau:()=>{E<qe&&(E=qe,F())},ke:f=>{E=f,F()},masa:()=>E,sorak:()=>{},gambar:()=>(M(E),a.render(c,h),e.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,ee.disconnect(),Y&&Y.dispose(),document.removeEventListener("visibilitychange",F),ze&&De(ze),[U,x,v,_].forEach(f=>f.dispose()),a.dispose()}})}var j1="#111111";function af(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qt,h=new Pt(34,1,.1,300),p=new en(16777215,14203274,2);c.add(p);let d=new kt(16773320,1.7);d.position.set(7,12,9),c.add(d);let m=new kt(16769696,1.2);m.position.set(0,7,-14),c.add(m);let _=new Ht(new Uint8Array([120,195,255]),3,1,Jt);_.needsUpdate=!0;let U=new qt({vertexColors:!0,gradientMap:_}),x=new ft({color:j1,side:At}),v=new ft({vertexColors:!0}),D=null,W=.05,B=new xt,te=new Nt,q=new Zt,w=new le,H=new le(1,1,1);function ae(M,X){let Y=new je(X),C=M.attributes.position.count,T=new Float32Array(C*3);for(let R=0;R<C;R++)T[R*3]=Y.r,T[R*3+1]=Y.g,T[R*3+2]=Y.b;return M.setAttribute("color",new Ot(T,3)),M}function O(M,X,Y,C,T,R,V,u,S,F){B.compose(w.set(C,T,R),te.setFromEuler(q.set(u||0,V||0,S||0)),H),M.applyMatrix4(B),ae(M,Y),(F?D.n:D.g).push(M),X&&(X.applyMatrix4(B),D.h.push(X))}let I=(M,X,Y,C,T,R,V,u,S,F)=>O(new at(M,X,Y),new at(M+W*2,X+W*2,Y+W*2),C,T,R+X/2,V,u,S,F),j=(M,X,Y,C,T,R,V,u)=>O(new at(M,X,Y),null,C,T,R+X/2,V,u),se=(M,X,Y,C,T,R,V,u)=>O(new at(M,X,Y),null,C,T,R+X/2,V,u,0,0,1),ue=(M,X,Y,C,T)=>O(new yt(M,8,6),null,X,Y,C,T,0,0,0,1),N=(M,X,Y,C,T,R,V,u,S,F)=>O(new Tt(M,X,Y,F||12),new Tt(M+W,X+W,Y+W*2,F||12),C,T,R+Y/2,V,0,u,S),oe=(M,X,Y,C,T,R)=>{let V=new yt(M,14,10),u=new yt(M+W,14,10);R&&(V.scale(1,R,1),u.scale(1,R,1)),O(V,u,X,Y,C,T)};function $(M,X,Y,C,T,R){let V=D;D={g:[],h:[],n:[],t:[]},M();let u=new bt;return[["g",U],["h",x],["n",v]].forEach(([S,F])=>{D[S].length&&u.add(new lt(Gt(D[S]),F))}),D.t.forEach(S=>u.add(S)),u.position.set(X||0,Y||0,C||0),u.rotation.y=T||0,(R||ze).add(u),D=V,u}function _e(M,X,Y,C,T,R,V){let u=document.createElement("canvas"),S=110;u.width=Math.round(M*S),u.height=Math.round(X*S),R(u.getContext("2d"),u.width,u.height);let F=new rn(u);F.colorSpace=Dt,F.anisotropy=4;let y=new lt(new Ut(M,X),new ft({map:F}));y.position.set(Y,C,T),y.rotation.y=V||0,D.t.push(y)}let de=(M,X,Y,C,T,R)=>{M.fillStyle=R,M.font=`800 ${T}px PJS, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(X,Y,C)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ke=7,Pe=()=>(ke=ke*16807%2147483647)/2147483647,ze;function xe(M,X,Y){Y=Y||{};let C=Y.duduk?.5:.85;Y.duduk?I(.4,.16,.5,"#2b2f3a",0,.42,.22):(N(.13,.13,.85,"#2b2f3a",-.14,0,0),N(.13,.13,.85,"#2b2f3a",.14,0,0)),N(.3,.36,.75,M,0,C,0),Y.tanpaLengan||(N(.09,.09,.55,M,-.4,C+.12,.12,-.5),N(.09,.09,.55,M,.4,C+.12,.12,-.5)),Y.td?(oe(.33,Y.td,0,C+1,-.03,1.15),oe(.24,ye[X],0,C+1.02,.13)):(oe(.27,ye[X],0,C+1,0,1.1),oe(.275,"#1b1713",0,C+1.12,-.06,.8),Y.songkok&&N(.26,.28,.24,"#15151b",0,C+1.15,0)),j(.05,.06,.03,"#111",-.09,C+1,Y.td?.36:.27),j(.05,.06,.03,"#111",.09,C+1,Y.td?.36:.27)}let fe=[],Oe,Ve=[],De=null,Be="ketua",Ye=-1;function Se(M,X){let Y=new bt;ze.add(Y);let C=M.jan,T=ye[M.kulit||0];$(()=>{N(.3,.36,.75,X,0,.85,0),C?N(.36,.46,.85,X,0,.06,0):(N(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(S=>oe(.035,"#F2C230",0,1.2+S*.15,.34))),M.tudung?(oe(.33,M.tudung===!0?"#F2C230":M.tudung,0,1.85,-.03,1.15),oe(.24,T,0,1.87,.13)):(oe(.27,T,0,1.85,0,1.1),oe(.275,M.rambut||"#1b1713",0,1.97,-.06,.8),M.panjang&&oe(.29,M.rambut||"#1b1713",0,1.77,-.12,1.2),M.songkok&&N(.26,.28,.24,"#15151b",0,2,0));let u=M.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,u),j(.05,.06,.03,"#111",.09,1.85,u);{let S=new Cn(.06,.015,6,10,Math.PI);S.rotateZ(Math.PI),O(S,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,Y);let R=C?[]:[-1,1].map(u=>{let S=$(()=>N(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,Y);return S.userData.q=u,S}),V=[-1,1].map(u=>{let S=$(()=>{N(.09,.1,.55,X,0,-.55,0),oe(.1,T,0,-.6,0)},.37*u,1.5,0,0,Y);return S.userData.q=u,S});return{G:Y,kaki:R,tgn:V}}function Ne(M,X,Y,C,T){let R=$(()=>{I(.75,.12,.7,"#8f1d2c",0,.3,0),I(.75,.85,.12,"#8f1d2c",0,.42,-.36),xe(X,M.kulit||0,{duduk:1,tanpaLengan:1,td:M.tudung?M.tudung===!0?"#F2C230":M.tudung:null,songkok:M.songkok})},Y,0,C,T);return[-1,1].forEach(V=>{let u=$(()=>{N(.08,.08,.5,X,0,-.25,.22,-1.1),oe(.1,ye[M.kulit||0],0,.12,.5)},.28*V,1.05,.12,0,R);u.userData.q=V,u.userData.f=Pe()*6,Ve.push(u)}),R}function nt(M){Be=M.cara,ze&&(c.remove(ze),ze.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&![U,x,v].includes(y.material)&&y.material.dispose(),y.isInstancedMesh&&y.dispose()})),ze=new bt,c.add(ze),Ve=[],fe=[],Oe=null,c.background=new je(M.w2).multiplyScalar(.55),ke=11;let X=M.w1,Y=M.w2;$(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let y=0;y<12;y++)for(let L=0;L<15;L++)(y+L)%2&&j(2,.01,2,"#dccba6",-11+y*2,0,-14+L*2);I(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,Y,0,.001,5),I(12,.35,5,Y,0,0,-8.6),I(9.6,.35,4.2,Y,0,.35,-9),j(9.4,.04,.1,"#F2C230",0,.62,-6.88),j(11.8,.04,.1,"#F2C230",0,.27,-6.08),I(24,9,.4,"#f4ecda",0,0,-11.6);for(let y=0;y<15;y++)N(.42,.42,7.2,X,-5.6+y*.8,.7,-11.2);for(let y=0;y<9;y++)oe(.85,"#E0A90E",-5.6+y*1.4,7.9,-11,.55);I(12.4,.5,.9,Y,0,8,-11),j(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(y=>[-9,-3.5,2,7.5].forEach(L=>{N(.42,.5,8.4,"#fffaf0",y,0,L),I(1.3,.4,1.3,"#F2C230",y,0,L),I(1.3,.35,1.3,"#F2C230",y,8.2,L)})),[M.takhta?[-1.05,1.05]:[0]].flat().forEach(y=>{I(1.3,.3,1.1,"#F2C230",y,.7,-9.4),I(1.1,.25,.95,Y,y,1,-9.35),I(1.2,M.takhta?2.3:1.7,.2,"#F2C230",y,1,-9.9),I(.9,M.takhta?1.7:1.2,.1,Y,y,1.35,-9.78),[-1,1].forEach(L=>I(.14,.55,.9,"#F2C230",y+L*.58,1.2,-9.4)),M.takhta&&(oe(.2,"#F2C230",y,3.5,-9.9),[-1,1].forEach(L=>oe(.13,"#F2C230",y+L*.5,3.4,-9.9)))}),I(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),I(2,.08,1,Y,-2.3,.75,-4.7),j(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),j(.5,.012,.04,"#777",-2.3,.87,-4.68),j(.5,.012,.04,"#777",-2.3,.87,-4.6),N(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),N(.2,.24,.06,"#333",.5,0,-4),N(.025,.025,1.2,"#555",.5,.05,-4),oe(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(y=>{N(.32,.22,.6,"#c8573a",y*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([L,Q,ee])=>oe(ee,L?"#ff9ab0":"#fff",y*5+L,Q,-7))})}),M.panji.forEach((y,L)=>{let Q=L%2?1:-1,ee=Q*(3.3+Math.floor(L/2)*.95);$(()=>{N(.05,.05,4,"#d9b13b",0,0,0),oe(.11,"#F2C230",0,4.1,0),y.forEach((f,g)=>{let P=1.9/y.length;I(.62,P,.1,f,.1*Q,1.75+(y.length-1-g)*P,.06)})},ee,.7,-8.2)}),[2.5,-4].forEach(y=>$(()=>{N(.04,.04,1.4,"#d9b13b",0,.3,0),N(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let L=0;L<10;L++){let Q=L*Math.PI/5;ue(.16,"#fff6c9",Math.cos(Q)*1.2,.5,Math.sin(Q)*1.2)}},0,7,y));let C=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],T=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],R=M.rakan.length?M.rakan:C;[-1,1].forEach(y=>{for(let L=0;L<5;L++)for(let Q=0;Q<2;Q++){let ee=y*(3.1+Q*1.5),f=-1.6+L*1.9,g=Math.floor(Pe()*9),P=y*.75+Math.PI;if(Be==="saksi"&&y===1&&L===0&&Q===0){Oe=Ne(M.saya,M.saya.jan?"#1f3a93":"#22252e",ee,f,P);continue}Ne({kulit:g%4,tudung:(g+Q)%2?T[g%4]:null,songkok:!((g+Q)%2)&&g%3<2},L<2?R[(L*2+Q+(y>0?1:0))%R.length]:C[(g+L)%6],ee,f,P)}});let V=Se({songkok:!0,kulit:1},"#f7f2e2");if(V.G.position.set(2.2,0,-4.6),V.G.rotation.y=-1.15,V.tgn.forEach(y=>{y.rotation.x=-.9}),$(()=>{I(.5,.05,.36,Y,0,1.12,.62),j(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,V.G),Be==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((L,Q)=>{let ee=Q===2?M.saya:{jan:Q%2===0,tudung:Q===0?"#e8a0b4":null,panjang:Q===4,songkok:Q===1,kulit:Q*3%4},f=Se(ee,ee.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][Q]:"#22252e");f.x=L,fe.push(f)});let y=Se(M.ketua,"#22252e");y.G.position.set(-4.4,0,-5.2),y.G.rotation.y=1,Oe=fe[2].G}else{let y=Se(Be==="ketua"?M.saya:M.ketua,(Be==="ketua"?M.saya:M.ketua).jan?"#1f3a93":"#22252e");y.x=0,fe.push(y),Be==="ketua"&&(Oe=y.G)}let u=Be==="ketua"?300:200;De=new mn(new Ut(.2,.13),new ft({side:Kt}),u),De.userData.d=[...Array(u)].map(()=>[(Pe()-.5)*13,Pe()*9,-9+Pe()*12,Pe()*6.28,.8+Pe()]);let S=new je,F=["#FFE45C","#ffffff",X,Y];for(let y=0;y<u;y++)De.setColorAt(y,S.set(F[y%4]));De.visible=!1,De.frustumCulled=!1,ze.add(De)}let ge=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),ve=2.4,Ie=6,Le=8.4,we=10.2,Ge=0,Re=!1,Je=new le,$e=new le;function Ze(M,X,Y,C,T,R,V){h.position.set(M,X,Y),h.fov=V,h.updateProjectionMatrix(),h.lookAt(C,T,R)}function ie(M,X){let Y=h.aspect<1,C=Y?1.25:1,T=Be==="ramai",R=Be==="saksi",V=M<ve&&!T?1:0,u=ge(M/ve),S=M<ve?0:M<Ie?1:M<Le&&!T?2:3;S!==Ye&&(Ye=S,i.babak&&i.babak(S)),fe.forEach((L,Q)=>{let ee=ge((M-Le+.4)/.6),f=T?0:ge((M-Ie)/.7)*(1-ge((M-Le+.4)/.6));L.G.position.set(L.x-2.3*f,V*Math.abs(Math.sin(M*9))*.05,T?-3.2:9-u*12.3),L.G.rotation.y=Math.PI*(1-ee)+0,L.kaki.forEach(K=>{K.rotation.x=V*Math.sin(M*9)*.6*K.userData.q});let g=ge((M-ve-.4-Q*.06)/.5)*(1-ge((M-Ie+.4)/.4)),P=!T&&M>Ie+.7&&M<Le-.4?1:0,b=M>Le+.3?Math.sin(Math.min(1,(M-Le-.3)/.3)*Math.PI/2):0;L.tgn.forEach(K=>{let J=K.userData.q<0;K.rotation.x=-V*Math.sin(M*9)*.5*K.userData.q-(J?g*2.55+P*(1.15+Math.sin(X*14)*.06):0)-(T&&M>Le?1.1:0),K.rotation.z=K.userData.q*(.15+(J&&!T?b*(2.4+Math.sin(X*8)*.25):0))+(J?P*Math.sin(X*14)*.08:0)+(T&&M>Le?-K.userData.q*(.3+.25*Math.abs(Math.sin(X*11))):0)})});let F=M>Le?1:0;Ve.forEach(L=>{L.rotation.y=-L.userData.q*(F?.32+.3*Math.abs(Math.sin(X*11+L.userData.f)):.1)}),De.visible=M>Le+.3,De.visible&&(De.userData.d.forEach((L,Q)=>{let ee=((L[1]-(M-we)*L[4]*1.4)%9+9)%9;B.compose(w.set(L[0]+Math.sin(X*1.5+L[3])*.3,ee,L[2]),te.setFromEuler(q.set(X*2+L[3],X*1.4+L[3],0)),H),De.setMatrixAt(Q,B)}),De.instanceMatrix.needsUpdate=!0);let y=9-u*12.3;if(M<ve)if(R)Ze(4.6,2.3,.6+1.2*C,0-u*.3,1.5,y-1,Y?66:50);else if(T){let L=ge(M/ve);Ze(4.5-L*4,3.2,3.5-L*.5+(C-1)*8,0,1.5,-5,Y?58:44)}else Ze(2.4-u*1.2,3.1,y+6.2*C,0,1.9,y-5,44);else if(M<Ie){let L=ge((M-ve)/3.4);R&&M>ve+1.7?Ze(5.1,2.15,.9+.6*C,.2,1.55,-4.4,Y?58:46):Ze((T?1.6:1.1)-L*.7,2.15,(T?-8-(C-1)*7:-6.6-(C-1)*3)+L*.3,0,1.5,-3.2,T?Y?62:46:Y?54:38)}else if(M<Le&&!T){let L=ge((M-Ie)/2.2);Ze(-.3-L*.5,2.7,-6.7-(C-1)*2,-2.3,1.1,-4.1,Y?60:44)}else if(R){let L=ge((M-Le)/1.2);Ze(1.35-L*.2,1.75,-3.6-.5*C,3.1,1.1,-1.6,Y?52:44)}else{let L=ge((M-Le)/1.6);Ze((1-L)*-1.6,2.3+L*.2,-3.2+((T?6.6:5.4)+L*.4)*C,0,Y?1.35:1.5,-3.2,T&&Y?52:38)}}let dt=!1,We=0,Qe=[],Fe=!1,st=!1,qe={fps:0};function Ke(){!dt&&!s&&Fe&&(dt=!0,requestAnimationFrame(Z))}function Z(M){if(dt=!1,s)return;let X=M-We;if(We=M,X>0&&X<400){if(Qe.push(X),Qe.length>=24){let Y=1e3*Qe.length/Qe.reduce((C,T)=>C+T,0);if(Qe=[],qe.fps=Math.round(Y),Y<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(Y<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(qe.fps),s))return}else r=0}}else Qe=[];Ge+=Math.min(.05,Math.max(0,X/1e3)),E(),!s&&!document.hidden&&!(n&&Re)&&Ke()}function E(){ie(Ge,Ge),a.render(c,h),Ge>Le+.2&&!st&&(st=!0,i.tepuk&&i.tepuk()),Ge>=we&&!Re&&(Re=!0,i.kad())}function ce(){let M=t.getBoundingClientRect();s||!M.width||!M.height||(a.setSize(M.width,M.height,!1),h.aspect=M.width/M.height,h.updateProjectionMatrix(),Fe&&(ie(Ge,Ge),a.render(c,h)))}let pe=new ResizeObserver(ce);return pe.observe(t),ce(),document.addEventListener("visibilitychange",Ke),e.addEventListener("webglcontextlost",M=>{M.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(qe,{pasang:M=>{Ye=-1,nt(M),Ge=n?we:0,Re=st=!1,Fe=!0,We=0,Ke()},langkau:()=>{Ge<we&&(Ge=we,Ke())},ke:M=>{Ge=M,Ke()},masa:()=>Ge,mati:()=>{s=!0,pe.disconnect(),document.removeEventListener("visibilitychange",Ke),ze&&ze.traverse(M=>{M.geometry&&M.geometry.dispose(),M.material&&M.material.dispose(),M.isInstancedMesh&&M.dispose()}),[U,x,v,_].forEach(M=>M.dispose()),a.dispose()}})}var $1="#111111";function of(i){let e=i.kanvas,t=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),p=[],d=0;l.setPixelRatio(h);let m=new Qt,_=new Pt(40,1,.1,200);m.add(new en(16777215,14203274,2));let U=new kt(16773320,1.8);U.position.set(6,12,9),m.add(U);let x=new Ht(new Uint8Array([120,195,255]),3,1,Jt);x.needsUpdate=!0;let v=new qt({vertexColors:!0,gradientMap:x}),D=new ft({color:$1,side:At}),W=new ft({vertexColors:!0}),B=null,te=.05,q=new xt,w=new Nt,H=new Zt,ae=new le,O=new le(1,1,1);function I(M,X){let Y=new je(X),C=M.attributes.position.count,T=new Float32Array(C*3);for(let R=0;R<C;R++)T[R*3]=Y.r,T[R*3+1]=Y.g,T[R*3+2]=Y.b;return M.setAttribute("color",new Ot(T,3)),M}function j(M,X,Y,C,T,R,V,u,S,F){q.compose(ae.set(C,T,R),w.setFromEuler(H.set(u||0,V||0,S||0)),O),M.applyMatrix4(q),I(M,Y),(F?B.n:B.g).push(M),X&&(X.applyMatrix4(q),B.h.push(X))}let se=(M,X,Y,C,T,R,V,u,S,F)=>j(new at(M,X,Y),new at(M+te*2,X+te*2,Y+te*2),C,T,R+X/2,V,u,S,F),ue=(M,X,Y,C,T,R,V,u)=>j(new at(M,X,Y),null,C,T,R+X/2,V,u),N=(M,X,Y,C,T,R,V,u)=>j(new at(M,X,Y),null,C,T,R+X/2,V,u,0,0,1),oe=(M,X,Y,C,T)=>j(new yt(M,8,6),null,X,Y,C,T,0,0,0,1),$=(M,X,Y,C,T,R,V,u,S,F)=>j(new Tt(M,X,Y,F||12),new Tt(M+te,X+te,Y+te*2,F||12),C,T,R+Y/2,V,0,u,S),_e=(M,X,Y,C,T,R)=>{let V=new yt(M,14,10),u=new yt(M+te,14,10);R&&(V.scale(1,R,1),u.scale(1,R,1)),j(V,u,X,Y,C,T)};function de(M,X,Y,C,T,R){let V=B;B={g:[],h:[],n:[],t:[]},M();let u=new bt;return[["g",v],["h",D],["n",W]].forEach(([S,F])=>{B[S].length&&u.add(new lt(Gt(B[S]),F))}),B.t.forEach(S=>u.add(S)),u.position.set(X||0,Y||0,C||0),u.rotation.y=T||0,(R||fe).add(u),B=V,u}function ye(M,X,Y,C,T,R,V){let u=document.createElement("canvas"),S=110;u.width=Math.round(M*S),u.height=Math.round(X*S),R(u.getContext("2d"),u.width,u.height);let F=new rn(u);F.colorSpace=Dt,F.anisotropy=4;let y=new lt(new Ut(M,X),new ft({map:F}));y.position.set(Y,C,T),y.rotation.y=V||0,B.t.push(y)}let ke=(M,X,Y,C,T,R)=>{M.fillStyle=R,M.font=`800 ${T}px PJS, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(X,Y,C)},Pe=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ze=7,xe=()=>(ze=ze*16807%2147483647)/2147483647,fe;function Oe(M,X,Y){Y=Y||{};let C=Y.duduk?.5:.85;Y.duduk?se(.4,.16,.5,"#2b2f3a",0,.42,.22):($(.13,.13,.85,"#2b2f3a",-.14,0,0),$(.13,.13,.85,"#2b2f3a",.14,0,0)),$(.3,.36,.75,M,0,C,0),Y.tanpaLengan||($(.09,.09,.55,M,-.4,C+.12,.12,-.5),$(.09,.09,.55,M,.4,C+.12,.12,-.5)),Y.td?(_e(.33,Y.td,0,C+1,-.03,1.15),_e(.24,Pe[X],0,C+1.02,.13)):(_e(.27,Pe[X],0,C+1,0,1.1),_e(.275,"#1b1713",0,C+1.12,-.06,.8),Y.songkok&&$(.26,.28,.24,"#15151b",0,C+1.15,0)),ue(.05,.06,.03,"#111",-.09,C+1,Y.td?.36:.27),ue(.05,.06,.03,"#111",.09,C+1,Y.td?.36:.27)}function Ve(M,X){let Y=new bt;fe.add(Y);let C=M.jan,T=Pe[M.kulit||0];de(()=>{$(.3,.36,.75,X,0,.85,0),C?$(.36,.46,.85,X,0,.06,0):($(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(S=>_e(.035,"#F2C230",0,1.2+S*.15,.34))),M.tudung?(_e(.33,M.tudung===!0?"#F2C230":M.tudung,0,1.85,-.03,1.15),_e(.24,T,0,1.87,.13)):(_e(.27,T,0,1.85,0,1.1),_e(.275,M.rambut||"#1b1713",0,1.97,-.06,.8),M.panjang&&_e(.29,M.rambut||"#1b1713",0,1.77,-.12,1.2),M.songkok&&$(.26,.28,.24,"#15151b",0,2,0));let u=M.tudung?.36:.27;ue(.05,.06,.03,"#111",-.09,1.85,u),ue(.05,.06,.03,"#111",.09,1.85,u);{let S=new Cn(.06,.015,6,10,Math.PI);S.rotateZ(Math.PI),j(S,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,Y);let R=C?[]:[-1,1].map(u=>{let S=de(()=>$(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,Y);return S.userData.q=u,S}),V=[-1,1].map(u=>{let S=de(()=>{$(.09,.1,.55,X,0,-.55,0),_e(.1,T,0,-.6,0)},.37*u,1.5,0,0,Y);return S.userData.q=u,S});return{G:Y,kaki:R,tgn:V}}let De=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Be=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],Ye=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),Se={},Ne="",nt=0,ge=null;function ve(M,X,Y,C,T){T=T||{};let R=M%3===1?Be[M%5]:null;return de(()=>{T.kerusi&&(se(.7,.1,.65,T.kerusi,0,.32,0),se(.7,.8,.1,T.kerusi,0,.42,-.34)),Oe(T.baju||De[M%7],M%4,{duduk:!!T.kerusi,td:R,songkok:!R&&M%4===0,tanpaLengan:!!T.tanpa})},X,T.y||0,Y,C)}function Ie(M,X,Y,C){return T=>de(()=>{$(.09,.1,.5,Y,0,0,0),_e(.11,Pe[X%4],0,.56,0)},.37*M,C,0,0,T)}function Le(M,X,Y,C){de(()=>{se(1.1,1.05,.7,"#7a4524",0,0,0),se(1.25,.1,.85,C,0,1.05,0),N(.7,.45,.02,C,0,.35,.37),$(.02,.02,.35,"#333",.2,1.15,.1),_e(.06,"#111",.2,1.52,.1)},M,0,X,Y)}function we(M,X,Y,C,T,R,V,u,S){de(()=>{se(M+.3,X+.3,.12,"#111",0,0,-.1),ye(M,X,0,X/2+.15,.02,(F,y,L)=>{F.fillStyle=u,F.fillRect(0,0,y,L),F.fillStyle="#F2C230",F.fillRect(0,L*.86,y,L*.05),ke(F,i.logo||"",y/2,L*.45,Math.min(L*.5,y/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},Y,C,T,S)}function Ge(M,X,Y,C){ge=new mn(new Ut(.2,.13),new ft({side:Kt}),M),ge.userData.d=[...Array(M)].map(()=>[(xe()-.5)*X,xe()*8,C+xe()*Y,xe()*6.28,.8+xe()]);for(let T=0;T<M;T++)ge.setColorAt(T,new je(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][T%5]));ge.visible=!1,ge.frustumCulled=!1,fe.add(ge)}let Re={pidato(){de(()=>{ue(26,.3,30,"#e8d6b0",0,-.3,0),se(16,.6,6,"#8f1d2c",0,0,-9),ue(15.8,.05,.12,"#F2C230",0,.5,-5.95),se(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(X=>$(.45,.5,8.6,"#fffaf0",X,0,-11)),[-6.8,6.8].forEach(X=>{se(1.1,2.4,1,"#22252e",X,.6,-7.2),_e(.34,"#555",X,2.1,-6.75),_e(.34,"#555",X,1.3,-6.75)})},0,0,0),we(10,3.6,0,3,-11.7,"","",n),de(()=>{[-3.6,-2.4,2.4,3.6].forEach((X,Y)=>$e(X,Y))},0,.6,-9.6);let M=de(()=>{},0,.6,0);Ze(M,0,-7.6,"#F2C230"),Se.saya=Ve(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,.6,-8.5),Se.baris=[];for(let X=0;X<6;X++)Se.baris.push(de(()=>{for(let Y=0;Y<9;Y++){let C=-6.4+Y*1.6+X%2*.5;Je(X*9+Y,C,0,Math.PI,"#8f1d2c")}},0,0,-3.4+X*1.7));Se.bendera=[...Array(16)].map((X,Y)=>de(()=>{$(.03,.03,1.5,"#7a4524",0,0,0),se(.75,.45,.05,Y%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+Y%8*1.7,1,-3+Math.floor(Y/8)*3.4+Y%3*.5)),Ge(180,14,14,-8)},baris(){de(()=>{ue(26,.3,24,"#dfe6ef",0,-.3,0);for(let M=0;M<13;M++)for(let X=0;X<12;X++)(M+X)%2&&ue(2,.01,2,"#cfd8e4",-12+M*2,0,-11+X*2);se(26,7,.4,"#fffdf0",0,0,-5.2),se(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(M=>{se(2.6,3,.15,"#111",M,2,-4.95),N(2.3,2.7,.1,"#bfe3ff",M,2.15,-4.85)}),$(.5,.4,.7,"#c8573a",-8,0,-3.6),_e(.8,"#137a55",-8,1.3,-3.6),$(.5,.4,.7,"#c8573a",9,0,-3.6),_e(.8,"#137a55",9,1.3,-3.6)},0,0,0),Se.saya=Ve(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(-2.4,0,0),Se.saya.G.rotation.y=Math.PI/2,Se.q=[...Array(7)].map((M,X)=>{let Y=Ve({jan:X%3===1,tudung:X%3===1?Be[X%5]:null,songkok:X%3===0,kulit:X%4,panjang:!1},X%3===1?["#6B3FA0","#137a55"][X%2]:De[X]);return Y.no=X,Y.G.rotation.y=-Math.PI/2,Y}),Se.idx=0,Se.geser=1,Ge(60,8,4,-2)},kira(){de(()=>{ue(26,.3,26,"#3a3150",0,-.3,0),se(18,.5,9,"#4a3f66",0,0,-5),se(26,10,.4,"#241d38",0,0,-10);for(let M=0;M<9;M++)N(.12,9,.05,M%2?"#F2C230":"#C8102E",-12+M*3,.5,-9.7);[-9,9].forEach(M=>{$(.1,.1,7,"#888",M,0,-2),se(1,.7,.7,"#22252e",M,6.8,-2)})},0,0,0),we(9,2.4,0,6,-9.4,"","",n),Se.tiang=[-4.6,0,4.6].map((M,X)=>de(()=>se(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][X],0,0,0),M,.5,-6.6)),Se.calon=[-4.6,0,4.6].map((M,X)=>{let Y=Ve(X===1?r:X?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][X]);return Y.G.position.set(M,1.5,-6.6),Y}),Se.peti=[-4.6,0,4.6].map((M,X)=>de(()=>{se(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(Y=>se(.12,.75,.9,"#777",Y,0,0)),se(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][X],0,.85,0),se(1.1,.12,.9,"#111",0,1.75,0)},M,.5,-2.6)),Se.kertas=[...Array(18)].map((M,X)=>de(()=>ue(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ge(260,16,12,-10)},cawangan(){de(()=>{ue(15,.3,16,"#d9b98a",0,-.3,0);for(let M=0;M<15;M++)ue(.03,.01,16,"#b8935f",-7+M,0,0);se(15,5.4,.3,"#bfe3d2",0,0,-6.2),se(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(M=>{se(2.2,1.9,.12,"#7a4524",M,2.1,-6),N(1.9,1.6,.1,"#cfeeff",M,2.25,-5.95),se(.08,1.6,.14,"#7a4524",M,2.25,-5.9)}),se(4.6,.9,1.3,"#C8102E",0,0,-4),se(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(M=>{$(.09,.11,.3,"#cfeeff",M,1,-3.7)}),ue(.6,.03,.45,"#fff",0,1.01,-3.8),se(1.2,.9,.7,"#7a4524",6,0,-5),$(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),we(5.4,1.5,0,3.4,-5.9,"","",n),Se.kipas=de(()=>{$(.06,.06,.9,"#555",0,0,0),$(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(M=>se(1.7,.05,.34,"#f2f2f2",Math.cos(M*2.09)*.95,-.08,Math.sin(M*2.09)*.95,-M*2.09))},0,5,.2),Se.saya=Ve(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((M,X)=>ve(X+1,M,-5,0,{})),Se.ahli=[];for(let M=0;M<3;M++)for(let X=0;X<5;X++){let Y=M*5+X,C=De[Y*3%7],T=ve(Y,-3.6+X*1.8,-1+M*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][M],baju:C,tanpa:1}),R=de(()=>{$(.09,.1,.5,C,0,0,0),_e(.11,Pe[Y%4],0,.55,0)},-.36,1.1,0,0,T),V=de(()=>{$(.09,.09,.5,C,0,0,0)},.36,.7,.1,0,T),u=de(()=>{se(.16,.3,.08,"#FFE45C",0,.22,0),se(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,T);Se.ahli.push({g:T,a:R,p:u})}Se.angkat=[2,6,13]},debat(){de(()=>{ue(24,.3,26,"#d7dfe9",0,-.3,0),se(14,.4,6,"#1f2a44",0,0,-6),ue(13.8,.05,.1,"#F2C230",0,.33,-2.95),se(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),de(()=>{se(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),se(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),de(()=>{ye(3.4,3.4,0,0,0,(M,X,Y)=>{M.fillStyle="#111",M.beginPath(),M.arc(X/2,Y/2,X*.49,0,7),M.fill(),M.fillStyle="#FFE45C",M.beginPath(),M.arc(X/2,Y/2,X*.43,0,7),M.fill(),ke(M,"VS",X/2,Y/2+8,Y*.42,"#111")}),B.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([M,X,Y])=>{de(()=>{se(1.1,1.05,.7,"#7a4524",0,.4,0),se(1.25,.1,.85,Y,0,1.45,0),N(.7,.45,.02,Y,0,.75,.37)},M+X*.85,0,-4.8,X*.75)}),Se.saya=Ve(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(-3.2,.4,-5.3),Se.saya.G.rotation.y=.75,Se.lawan=Ve({jan:!1,kulit:2},"#6b1420"),Se.lawan.G.position.set(3.2,.4,-5.3),Se.lawan.G.rotation.y=-.75,Se.ahli=[];for(let M=0;M<4;M++)for(let X=0;X<8;X++){let Y=-5.6+X*1.6+M%2*.3;Se.ahli.push({g:ve(M*8+X,Y,-.4+M*1.6,Math.PI,{kerusi:"#39445e"}),x:Y})}Se.kad=de(()=>{N(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ge(120,10,8,-7)},pau(){de(()=>{$(19,19,.3,"#2a2440",0,-.3,0,0,0,40),se(13,.8,5,"#8f1d2c",0,0,-11),ue(12.8,.06,.12,"#F2C230",0,.68,-8.45),se(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(M=>{se(3.4,5.4,.2,"#C8102E",M,2.2,-13.6),N(3,.25,.1,"#F2C230",M,3,-13.4)})},0,0,0),we(9.6,4,0,3,-13.5,"","",n),Le(0,-9.4,0,"#F2C230"),Se.saya=Ve(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,.8,-10.3),de(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((M,X)=>Je(X+2,M,0,0,"#F2C230"))},0,.8,-11.6),Se.blok=[];for(let M=0;M<2;M++)for(let X=0;X<3;X++){let Y=(X-1)*6.2,C=-4.4+M*6.2,T=new ft({color:"#8a8f99"}),R=new lt(new at(5.6,.14,5.4),T);R.position.set(Y,.02,C),fe.add(R);let V=de(()=>{for(let S=0;S<4;S++)for(let F=0;F<5;F++)Je(S*5+F+M*7+X*3,-2.1+F*1.05,-1.9+S*1.25,Math.PI,"#4a3f66")},Y,.1,C),u=de(()=>{for(let S=0;S<4;S++)for(let F=0;F<5;F++)(S*3+F)%4&&($(.07,.08,.6,De[(S+F)%7],-2.35+F*1.05,1.1,-1.9+S*1.25),_e(.1,Pe[F%4],-2.35+F*1.05,1.75,-1.9+S*1.25))},Y,.1,C);u.visible=!1,Se.blok.push({g:V,lampu:T,tg:u,st:0})}Ge(260,20,18,-10)}};function Je(M,X,Y,C,T){let R=B,V=M%3===1?Be[M%5]:null;B={g:[],h:[],n:[],t:[]},se(.7,.1,.65,T,0,.32,0),se(.7,.8,.1,T,0,.42,-.34),Oe(De[M*5%7],M%4,{duduk:!0,td:V,songkok:!V&&M%4===0});let u=new xt().makeRotationY(C).setPosition(X,0,Y);[...B.g,...B.h].forEach(S=>S.applyMatrix4(u)),R.g.push(...B.g),R.h.push(...B.h),B=R}function $e(M,X){Je(X+5,M,0,0,"#F2C230")}function Ze(M,X,Y,C){let T=fe;fe=M,Le(X,Y,0,C),fe=T}let ie={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function dt(M,X){ie.sorak=Math.max(0,ie.sorak-X*.35);let Y=ie.sorak,C=_.aspect<1,T=(R,V,u)=>{R.tgn.forEach(S=>{S.rotation.x=S.userData.q===V||V===0?u:0})};if(Ne==="pidato")Se.baris.forEach((R,V)=>{R.position.y=Math.abs(Math.sin(M*9+V))*.28*Y}),Se.bendera.forEach((R,V)=>{R.rotation.z=Math.sin(M*7+V)*.45*(.15+Y),R.position.y=Y>.05?1:-3}),T(Se.saya,0,-.9-Math.sin(M*3)*.3-Y*1.4),We(Math.sin(M*.18)*1.6,3.7,C?7.4:5.4,0,1.9,-9,C?54:44);else if(Ne==="baris")Se.geser=Math.min(1,Se.geser+X*1.6),Se.q.forEach((R,V)=>{let u=V-Se.idx+(1-Ye(Se.geser)),S=-.9+u*1.7,F=0;u<0&&(S=-.9+u*1.2,F=-u*2.6,R.G.rotation.y=-Math.PI/2-.8),R.G.position.set(S,Math.abs(Math.sin(M*9))*.06*(Se.geser<1?1:0),F),R.kaki.forEach(y=>{y.rotation.x=Se.geser<1?Math.sin(M*9)*.5*y.userData.q:0}),R.G.visible=u>-2,R.tgn.forEach(y=>{y.rotation.x=Math.abs(u)<.1&&y.userData.q>0?-1.35+Math.sin(M*9)*.1*(Y>0?1:0):0})}),T(Se.saya,-1,-1.35+(Y>0?Math.sin(M*9)*.12:0)),We(-.7+Math.sin(M*.2)*.3,2.2,C?8.6:6.4,-.6,1.55,0,C?46:42);else if(Ne==="kira"){let R=ie.nilai;(ie.tinggi||[.62,1,.8]).forEach((S,F)=>{let y=.2+Ye(R)*S*3.4+(R>.1&&R<1?Math.sin(M*5+F*2)*.06:0);Se.tiang[F].scale.y=y,Se.calon[F].G.position.y=.5+y}),Se.kertas.forEach((S,F)=>{let y=(M*.7+F/18)%1,L=[-4.6,0,4.6][F%3];S.visible=R>0&&R<1,S.position.set(L+Math.sin(F*7)*.3*y,2.4+y*2.2,-2.6-y*3),S.rotation.set(y*5,F,y*3)});let V=R>=1,u=ie.juara==null?1:ie.juara;V&&!ie.sudah&&(ie.sudah=1,ie.sorak=1),Se.calon.forEach((S,F)=>T(S,0,V&&F===u?-2.8:0)),We(Math.sin(M*.2)*1.2,3.6+R*.6,C?14.5:7.5,0,(C?1.6:2.7)+R*.5,-6,C?48:42),V&&u===1&&(ie.sorak=Math.max(ie.sorak,.5))}else if(Ne==="cawangan")Se.kipas.rotation.y=M*7,Se.ahli.forEach((R,V)=>{let u=Se.angkat.indexOf(V)>=0;R.a.position.y=1.1+(u?.28+Math.sin(M*6+V)*.05:-.42),R.p.visible=u,R.p.position.y=2+Math.sin(M*4+V)*.08,R.g.position.y=u?.06:Math.max(0,ie.panas||0)*Math.abs(Math.sin(M*8+V))*.12}),T(Se.saya,1,-1.1-Math.sin(M*2)*.15),We(C?1.2+Math.sin(M*.2)*.4:2,C?4.5:4,C?9:7.2,0,C?-.3:1.2,-2.4,C?50:44);else if(Ne==="debat"){let R=ie.giliran||0;Se.ahli.forEach((V,u)=>{let S=u*7919%100/100<.5+(ie.nilai||0)/200;V.g.position.y=Y*Math.abs(Math.sin(M*9+u))*.3*(ie.nilai>=0===S?1:.15)}),T(Se.saya,0,-.9-(R===1?.8+Math.sin(M*8)*.3:0)),T(Se.lawan,0,-.9-(R===2?.8+Math.sin(M*8)*.3:0)),Se.lawan.G.position.y=.4+(R===2?Math.abs(Math.sin(M*8))*.08:0),Se.saya.G.position.y=.4+(R===1?Math.abs(Math.sin(M*8))*.08:0),We((ie.nilai||0)*-.012+Math.sin(M*.2)*.4,3.3,C?10:6.2,0,C?1.1:2.1,-6,C?50:44)}else Ne==="pau"&&(Se.blok.forEach((R,V)=>{R.lampu.color.set(["#8a8f99","#22b463","#e0364c"][R.st]),R.tg.visible=ie.undi&&R.st===1,R.tg.position.y=.1+Math.sin(M*6+V)*.06,R.g.position.y=.1+Y*Math.abs(Math.sin(M*9+V))*.2*(R.st===1?1:0)}),T(Se.saya,0,-.9-Math.sin(M*2.4)*.5),We(Math.sin(M*.16)*2,C?9:7.4,C?14.5:10.5,0,C?-1.8:1.2,-6.5,C?54:44));ge&&(ge.visible=Y>.35,ge.visible&&(ge.userData.d.forEach((R,V)=>{let u=((R[1]-M*R[4]*1.5)%8+8)%8;q.compose(ae.set(R[0],u,R[2]),w.setFromEuler(H.set(M*2+R[3],M+R[3],0)),O),ge.setMatrixAt(V,q)}),ge.instanceMatrix.needsUpdate=!0))}function We(M,X,Y,C,T,R,V){_.position.set(M,X,Y),_.fov=V,_.updateProjectionMatrix(),_.lookAt(C,T,R)}function Qe(M){fe&&(m.remove(fe),fe.traverse(X=>{X.geometry&&X.geometry.dispose()})),fe=new bt,m.add(fe),Se={},ge=null,ze=7,Ne=M,Object.assign(ie,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),m.background=new je({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[M]),Re[M]()}let Fe=0,st=0,qe=!1,Ke={st:ie,pasang:M=>{Qe(M),Z()},get A(){return Se},sorak:M=>{ie.sorak=Math.max(ie.sorak,M),Z()},minta:Z,ke:M=>{st=M,dt(M,.001),l.render(m,_)},mati:()=>{o=!0,pe.disconnect(),document.removeEventListener("visibilitychange",Z),fe&&fe.traverse(M=>{M.geometry&&M.geometry.dispose(),M.material&&M.material.dispose(),M.isInstancedMesh&&M.dispose()}),[v,D,W,x].forEach(M=>M.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function Z(){!qe&&!o&&Ne&&(qe=!0,requestAnimationFrame(ce))}function E(){let M=t.getBoundingClientRect();o||!M.width||!M.height||(l.setSize(M.width,M.height,!1),_.aspect=M.width/M.height,Ne&&(dt(st,.001),l.render(m,_)))}function ce(M){if(qe=!1,o)return;let X=M-Fe,Y=Math.min(.05,Math.max(0,X/1e3));if(Fe=M,st+=Y,X>0&&X<400&&(p.push(X),p.length>=24)){let C=1e3*p.length/p.reduce((T,R)=>T+R,0);p=[],C<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),E()):C<12&&++d>=3&&i.perlahan&&i.perlahan(C)}dt(st,Y),l.render(m,_),!document.hidden&&(!a||ie.sorak>0||Ne==="kira"&&ie.nilai<1)&&Z()}let pe=new ResizeObserver(E);return pe.observe(t),E(),document.addEventListener("visibilitychange",Z),e.addEventListener("webglcontextlost",M=>{M.preventDefault(),!o&&i.hilang&&i.hilang()}),Ke}var Q1="#111111";function lf(i){let e=i.kanvas,t=i.bekas,n=!1,s=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=[],o=0;s.setPixelRatio(r);let l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=i.teks||{},h=i.warna||"#d7263d",p=new Qt,d=new Pt(34,1,.1,300),m=new en(16777215,10131144,1.7);p.add(m);let _=new kt(16774364,1.9);_.position.set(5,12,9),p.add(_);let U=new Ht(new Uint8Array([120,195,255]),3,1,Jt);U.needsUpdate=!0;let x=new qt({vertexColors:!0,gradientMap:U}),v=new ft({color:Q1,side:At}),D=new ft({vertexColors:!0}),W=null,B=.05,te=new xt,q=new Nt,w=new Zt,H=new le,ae=new le(1,1,1);function O(u,S){let F=new je(S),y=u.attributes.position.count,L=new Float32Array(y*3);for(let Q=0;Q<y;Q++)L[Q*3]=F.r,L[Q*3+1]=F.g,L[Q*3+2]=F.b;return u.setAttribute("color",new Ot(L,3)),u}function I(u,S,F,y,L,Q,ee,f,g,P){te.compose(H.set(y,L,Q),q.setFromEuler(w.set(f||0,ee||0,g||0)),ae),u.applyMatrix4(te),O(u,F),(P?W.n:W.g).push(u),S&&(S.applyMatrix4(te),W.h.push(S))}let j=(u,S,F,y,L,Q,ee,f,g,P)=>I(new at(u,S,F),new at(u+B*2,S+B*2,F+B*2),y,L,Q+S/2,ee,f,g,P),se=(u,S,F,y,L,Q,ee,f)=>I(new at(u,S,F),null,y,L,Q+S/2,ee,f),ue=(u,S,F,y,L,Q,ee,f)=>I(new at(u,S,F),null,y,L,Q+S/2,ee,f,0,0,1),N=(u,S,F,y,L)=>I(new yt(u,8,6),null,S,F,y,L,0,0,0,1),oe=(u,S,F,y,L,Q,ee,f,g,P)=>I(new Tt(u,S,F,P||12),new Tt(u+B,S+B,F+B*2,P||12),y,L,Q+F/2,ee,0,f,g),$=(u,S,F,y,L,Q)=>{let ee=new yt(u,14,10),f=new yt(u+B,14,10);Q&&(ee.scale(1,Q,1),f.scale(1,Q,1)),I(ee,f,S,F,y,L)};function _e(u,S,F,y,L,Q){let ee=W;W={g:[],h:[],n:[],t:[]},u();let f=new bt;return[["g",x],["h",v],["n",D]].forEach(([g,P])=>{W[g].length&&f.add(new lt(Gt(W[g]),P))}),W.t.forEach(g=>f.add(g)),f.position.set(S||0,F||0,y||0),f.rotation.y=L||0,(Q||xe).add(f),W=ee,f}function de(u,S,F,y,L,Q,ee){let f=document.createElement("canvas"),g=110;f.width=Math.round(u*g),f.height=Math.round(S*g),Q(f.getContext("2d"),f.width,f.height);let P=new rn(f);P.colorSpace=Dt,P.anisotropy=4;let b=new lt(new Ut(u,S),new ft({map:P}));b.position.set(F,y,L),b.rotation.y=ee||0,W.t.push(b)}let ye=(u,S,F,y,L,Q)=>{u.fillStyle=Q,u.font=`800 ${L}px PJS, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(S,F,y)},ke=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Pe=7,ze=()=>(Pe=Pe*16807%2147483647)/2147483647,xe;function fe(u,S,F){F=F||{};let y=F.duduk?.5:.85;F.duduk?j(.4,.16,.5,"#2b2f3a",0,.42,.22):(oe(.13,.13,.85,"#2b2f3a",-.14,0,0),oe(.13,.13,.85,"#2b2f3a",.14,0,0)),oe(.3,.36,.75,u,0,y,0),F.tanpaLengan||(oe(.09,.09,.55,u,-.4,y+.12,.12,-.5),oe(.09,.09,.55,u,.4,y+.12,.12,-.5)),F.td?($(.33,F.td,0,y+1,-.03,1.15),$(.24,ke[S],0,y+1.02,.13)):($(.27,ke[S],0,y+1,0,1.1),$(.275,"#1b1713",0,y+1.12,-.06,.8),F.songkok&&oe(.26,.28,.24,"#15151b",0,y+1.15,0)),se(.05,.06,.03,"#111",-.09,y+1,F.td?.36:.27),se(.05,.06,.03,"#111",.09,y+1,F.td?.36:.27)}function Oe(u,S){let F=new bt;xe.add(F);let y=u.jan,L=ke[u.kulit||0];_e(()=>{oe(.3,.36,.75,S,0,.85,0),y?oe(.36,.46,.85,S,0,.06,0):(oe(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(g=>$(.035,"#F2C230",0,1.2+g*.15,.34))),u.tudung?($(.33,u.tudung===!0?"#F2C230":u.tudung,0,1.85,-.03,1.15),$(.24,L,0,1.87,.13)):($(.27,L,0,1.85,0,1.1),$(.275,u.rambut||"#1b1713",0,1.97,-.06,.8),u.panjang&&$(.29,u.rambut||"#1b1713",0,1.77,-.12,1.2),u.songkok&&oe(.26,.28,.24,"#15151b",0,2,0));let f=u.tudung?.36:.27;se(.05,.06,.03,"#111",-.09,1.85,f),se(.05,.06,.03,"#111",.09,1.85,f);{let g=new Cn(.06,.015,6,10,Math.PI);g.rotateZ(Math.PI),I(g,null,"#7a2a20",0,1.75,f-.005)}},0,0,0,0,F);let Q=y?[]:[-1,1].map(f=>{let g=_e(()=>oe(.13,.13,.8,"#22252e",0,-.8,0),.15*f,.82,0,0,F);return g.userData.q=f,g}),ee=[-1,1].map(f=>{let g=_e(()=>{oe(.09,.1,.55,S,0,-.55,0),$(.1,L,0,-.6,0)},.37*f,1.5,0,0,F);return g.userData.q=f,g});return{G:F,kaki:Q,tgn:ee}}let Ve=new je(h),De={};Ve.getHSL(De);let Be=De.h>.28&&De.h<.55&&De.s>.2?"#d7263d":"#0b6a4f",Ye="",Se=[],Ne=[],nt=null,ge=null,ve=[50],Ie=-1,Le=0,we=0;function Ge(u,S,F,y,L,Q){return _e(()=>{j(.85,.14,.75,Q||"#2b2f3a",0,.3,0),j(.85,1.05,.14,Q||"#2b2f3a",0,.42,-.4),fe(u,S.kulit||0,{duduk:1,td:S.tudung,songkok:S.songkok})},F,0,y,L)}function Re(u){xe&&(p.remove(xe),xe.traverse(S=>{S.geometry&&S.geometry.dispose()})),xe=new bt,p.add(xe),p.background=new je(u),Pe=9,Se=[],Ne=[],ge=null}function Je(u,S,F,y,L,Q){oe(u,u,S,F,L||0,y,Q||0,0,0,48)}function $e(){if(!ge)return;let u=ge.g,S=ge.c.width,F=ge.c.height;u.fillStyle="#0d1b4c",u.fillRect(0,0,S,F);let y=u.createLinearGradient(0,0,S,0);y.addColorStop(0,h),y.addColorStop(.5,"#0d1b4c"),y.addColorStop(1,Be),u.fillStyle=y,u.fillRect(0,0,S,F*.34),ye(u,c.debat||"DEBAT CALON",S/2,F*.18,F*.19,"#FFE45C"),u.strokeStyle="rgba(255,255,255,.25)",u.lineWidth=3,u.setLineDash([14,12]),u.beginPath(),u.moveTo(60,F*.66),u.lineTo(S-60,F*.66),u.stroke(),u.setLineDash([]),ye(u,c.anda||"ANDA",110,F*.45,34,"#ffb3bd"),ye(u,c.lawan||"LAWAN",120,F*.9,34,"#9ff0cb"),u.strokeStyle="#FFE45C",u.lineWidth=11,u.lineJoin="round",u.beginPath();let L=40;ve.slice(-L).forEach((Q,ee)=>{let f=220+ee*(S-300)/(L-1),g=F*.66-(Q-50)/50*F*.27;ee?u.lineTo(f,g):u.moveTo(f,g)}),u.stroke(),ge.t.needsUpdate=!0}function Ze(){Ye="debat",Re("#0b1030"),ve=[50],_e(()=>{Je(16,.3,"#141b45",-.3),Je(6.4,.3,"#2a3aa0",0,0,-.4),Je(6,.02,"#3b4fd0",.3,0,-.4),se(.14,.02,5.4,"#FFE45C",0,.33,.4),j(22,9,.4,"#19225c",0,0,-7.4);for(let g=0;g<11;g++)ue(.16,8.4,.1,g%2?"#5b7cff":"#d7263d",-10+g*2,.2,-7.1);j(9.8,5.4,.3,"#0b0f26",0,2.1,-6.6),[-1,1].forEach(g=>{let P=g*3.1;j(1.35,1.1,.75,g<0?h:Be,P,.3,.55,g*-.35),j(1.5,.12,.9,"#f4ecda",P,1.4,.55,g*-.35),oe(.02,.02,.3,"#444",P+g*-.42,1.5,.6),$(.06,"#111",P+g*-.42,1.84,.6)}),j(3.1,.85,.95,"#f4ecda",0,.3,-2.1),j(3.3,.12,1.1,"#1f3a93",0,1.15,-2.1),se(.5,.02,.36,"#fff",-.3,1.28,-2),j(16,.22,.22,"#50566b",0,8.3,1.4),j(16,.22,.22,"#50566b",0,8.3,-3);for(let g=0;g<7;g++)oe(.24,.34,.5,"#22252e",-6+g*2,7.6,1.4,.5),N(.24,"#fff6c9",-6+g*2,7.55,1.5);for(let g=0;g<3;g++)j(15,.45+g*.45,1.5,"#10163a",0,-.3,7.4+g*1.7);[-1,1].forEach(g=>{let P=g*5.6,b=4;oe(.05,.3,1.5,"#22252e",P,0,b),j(.55,.55,1,"#3a4054",P,1.5,b,g*.75),oe(.2,.2,.35,"#111",P-g*.45,1.65,b-.5,1.57),N(.07,"#ff2d2d",P,2.2,b)})},0,0,0);let u=document.createElement("canvas");u.width=1024,u.height=530;let S=new rn(u);S.colorSpace=Dt;let F=new lt(new Ut(9.3,4.85),new ft({map:S}));F.position.set(0,4.8,-6.4),xe.add(F),ge={c:u,g:u.getContext("2d"),t:S},$e();let y=Oe(i.saya||{kulit:0,songkok:!0},h),L=Oe({kulit:1},Be);[[y,-3.3,.35],[L,3.3,-.35]].forEach(([g,P,b])=>{g.G.position.set(P,.3,-.35),g.G.rotation.y=b,Se.push(g)});let Q=Ge("#6B3FA0",{kulit:2,tudung:"#F2C230"},0,-3,0);Q.position.y=.45;let ee=["#F2C230","#e8a0b4","#7fc6b0","#f8fafc"],f=["#1f3a93","#c9452f","#137a55","#8f1d2c","#e9e3cd","#6B3FA0"];for(let g=0;g<3;g++)for(let P=0;P<9;P++){let b=Ge(f[(P*2+g)%6],{kulit:(P+g)%4,tudung:(P+g)%3===0?ee[P%4]:null,songkok:(P+g)%5===1},-6+P*1.5+g%2*.5,7.4+g*1.7,Math.PI,"#39418a");b.position.y=.15+g*.45,b.userData.p=g*9+P,Ne.push(b)}}let ie={setuju:"#22b463",ragu:"#F2B705",bantah:"#e0364c",anda:"#5b7cff"};function dt(u){Ye="sidang",Re("#1b1440");let S=u.negara.length;_e(()=>{Je(17,.3,"#5a1626",-.3),Je(13,.02,"#7a1f33",0),Je(9.6,.02,"#F2C230",.01),Je(9.4,.02,"#8f2740",.02);for(let y=0;y<40;y++){let L=y*Math.PI/20;j(1.02,.95,.95,"#7a4524",Math.sin(L)*5.6,0,Math.cos(L)*5.6,L)}for(let y=0;y<40;y++){let L=y*Math.PI/20;se(1.06,.1,1.15,"#c98a4b",Math.sin(L)*5.6,.96,Math.cos(L)*5.6,L)}Je(2.4,.3,"#137a55",.03);for(let y=0;y<26;y++){let L=y*2.4,Q=Math.sqrt(y/26)*2.1;$(.3,["#ff9ab0","#fff","#F2C230","#b28bff"][y%4],Math.sin(L)*Q,.5,Math.cos(L)*Q)}oe(.5,.7,.5,"#F2C230",0,.3,0),$(.62,"#3b7dd8",0,1.3,0),$(.27,"#22b463",.36,1.5,.36),$(.3,"#22b463",-.4,1.15,.36),$(.27,"#22b463",.1,1.1,-.5);for(let y=0;y<16;y++){let L=Math.PI*(.52+y/15*.96);j(3,8.5,.4,y%2?"#f4ecda":"#e6d9b8",Math.sin(L)*14,0,Math.cos(L)*14,L),y%2===0&&ue(.3,6.6,.12,"#ffe9a8",Math.sin(L)*13.7,.8,Math.cos(L)*13.7,L)}for(let y=0;y<14;y++){let L=y*Math.PI/7;N(.24,"#fff6c9",Math.sin(L)*5,7.6,Math.cos(L)*5)}},0,0,0),_e(()=>de(9.4,2.1,0,6.2,-12,(y,L,Q)=>{y.fillStyle="#12306E",y.fillRect(0,0,L,Q),y.fillStyle="#F2C230",y.fillRect(0,Q-22,L,22),ye(y,c.sidang||"SIDANG KEMUNCAK ASEAN",L/2,Q*.45,Q*.33,"#fff")}),0,0,0);let F=["#22252e","#1f3a93","#4a2a5e","#2d4a3a","#5e3a1c","#22252e","#33415e"];u.negara.forEach((y,L)=>{let Q=L*2*Math.PI/S,ee=Math.sin(Q),f=Math.cos(Q),g=L===0,P=Ge(g?"#1f3a93":F[L%7],g&&i.saya?{kulit:i.saya.kulit,tudung:i.saya.tudung===!0?"#F2C230":i.saya.tudung,songkok:i.saya.songkok}:{kulit:L*3%4,tudung:L===1?"#F2C230":null,songkok:g||L===2||L===9},ee*7.25,f*7.25,Q+Math.PI,g?"#8f1d2c":"#F2C230");P.userData.q=Q,Se.push({G:P}),_e(()=>{de(1.75,.5,0,1.36,.02,(re,G,A)=>{re.fillStyle="#fff",re.fillRect(0,0,G,A),re.fillStyle=y.w,re.fillRect(0,0,14,A),ye(re,y.n,G/2+6,A*.54,Math.min(A*.52,G/y.n.length*1.45),"#111")},Math.PI),de(1.75,.5,0,1.36,0,(re,G,A)=>{re.fillStyle="#fff",re.fillRect(0,0,G,A),re.fillStyle=y.w,re.fillRect(0,0,14,A),ye(re,y.n,G/2+6,A*.54,Math.min(A*.52,G/y.n.length*1.45),"#111")})},ee*5.15,0,f*5.15,Q+Math.PI);let b=new yt(.3,16,12),K=new lt(b,new ft({color:ie[y.s]})),J=new lt(new yt(.37,16,12),v);K.add(J),K.position.set(ee*7.25,2.75,f*7.25),K.userData.i=L,xe.add(K),Ne.push(K)})}let We="lebar",Qe=new le,Fe=new le,st=new le,qe=new le,Ke=40;function Z(){let u=d.aspect<1,S=Math.sin(Le*.25);if(Ye==="debat")return We==="anda"?(st.set(-1.1,2.5,4.3+(u?1.6:0)),qe.set(-3.1,u?1.55:1.8,0),38):We==="lawan"?(st.set(1.1,2.5,4.3+(u?1.6:0)),qe.set(3.1,u?1.55:1.8,0),38):We==="penonton"?(st.set(-4.2,3.2,-3.4),qe.set(1.5,.8,8),u?62:46):(st.set(S*1.4,u?4.6:4.2,u?17.5:11.6),qe.set(0,u?2.1:2.6,-2),u?d.aspect<.5?58:51:44);if(We==="negara"&&nt!==null){let F=Se[nt].G.userData.q;return st.set(Math.sin(F)*1.9,2.7,Math.cos(F)*1.9),qe.set(Math.sin(F)*7.2,u?.75:1.3,Math.cos(F)*7.2),u?50:40}return We==="kerusi"?(st.set(.9,4.2,10),qe.set(0,u?.2:1,-3),u?66:50):(st.set(Math.sin(S*.5)*14,u?14.5:9.5,u?18.5:14.5),qe.set(0,u?-1.6:.6,u?1.6:-.6),u?d.aspect<.5?58:52:44)}function E(u){let S=Z(),F=u?1:.08;Qe.lerp(st,F),Fe.lerp(qe,F),Ke+=(S-Ke)*F,d.position.copy(Qe),d.fov=Ke,d.updateProjectionMatrix(),d.lookAt(Fe),Ye==="debat"?(Se.forEach((y,L)=>{let Q=Ie===L;y.tgn.forEach(ee=>{let f=ee.userData.q>0;ee.rotation.x=Q?-(f?1.25+Math.sin(Le*7)*.35:.75+Math.sin(Le*5)*.2):-.55,ee.rotation.z=ee.userData.q*.12}),y.G.position.y=.3+(Q?Math.abs(Math.sin(Le*6))*.03:0)}),Ne.forEach(y=>{y.position.y=.15+Math.floor(y.userData.p/9)*.45+(we>0?Math.abs(Math.sin(Le*10+y.userData.p))*.14:0)})):Ne.forEach((y,L)=>{y.position.y=2.75+Math.sin(Le*2+L)*.06,y.visible=We!=="negara"&&!(We==="kerusi"&&L===0),y.scale.setScalar(nt===L?1.35+Math.sin(Le*6)*.12:1)}),s.render(p,d)}let ce=0,pe=!1,M=()=>!!Ye;function X(){!pe&&!n&&M()&&(pe=!0,requestAnimationFrame(Y))}function Y(u){if(pe=!1,n)return;let S=u-ce,F=Math.min(.05,Math.max(0,S/1e3));if(ce=u,Le+=F,we>0&&(we-=F),S>0&&S<400&&(a.push(S),a.length>=24)){let y=1e3*a.length/a.reduce((L,Q)=>L+Q,0);if(a=[],y<40&&r>.8)r=Math.max(.75,r*.75),s.setPixelRatio(r),C();else if(y<12&&++o>=3&&i.perlahan&&(i.perlahan(y),n))return}E(l),!document.hidden&&!l&&X()}function C(){let u=t.getBoundingClientRect();n||!u.width||!u.height||(s.setSize(u.width,u.height,!1),d.aspect=u.width/u.height,M()&&E(!0))}let T=new ResizeObserver(C);T.observe(t),document.addEventListener("visibilitychange",X),e.addEventListener("webglcontextlost",u=>{u.preventDefault(),!n&&i.hilang&&i.hilang()});let R=new Yn;return e.addEventListener("click",u=>{if(Ye!=="sidang"||!i.ketik)return;let S=e.getBoundingClientRect();R.setFromCamera(new Xe((u.clientX-S.left)/S.width*2-1,1-(u.clientY-S.top)/S.height*2),d);let F=9e9,y=-1;Se.forEach((L,Q)=>{let ee=new le().setFromMatrixPosition(L.G.matrixWorld);ee.y=1.4;let f=R.ray.distanceToPoint(ee);f<1.1&&f<F&&(F=f,y=Q)}),y>0&&i.ketik(y)}),{st:{},minta:X,pasang:(u,S)=>{u==="sidang"?dt(S):Ze(),nt=null,We="lebar",C(),X()},pandang:(u,S)=>{We=u,nt=S===void 0?null:S,X()},cakap:u=>{Ie=u,X()},undi:u=>{ve.push(u),$e(),X()},sorak:()=>{we=2.2,X()},status:(u,S)=>{Ne[u]&&Ne[u].material.color.set(ie[S]),X()},mati:()=>{n=!0,T.disconnect(),document.removeEventListener("visibilitychange",X),xe&&xe.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&(u.material.map&&u.material.map.dispose(),u.material.dispose())}),[x,v,D,U].forEach(u=>u.dispose()),s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}var Zo=.42,Ko=6.6,Jo=1.35,cf=1.05,Lr=6,Yo=1118481,e_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function uf(i){let e=Math.PI/Lr,t=c=>Math.max(1,Math.round(((Ko+c*Jo)*e-cf)/.82))*Lr,n=1,s=t(0);for(;s<i&&n<12;)s+=t(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*t(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let p=Ko+h*Jo,d=cf/p,m=Array(Lr).fill(Math.floor(c/Lr));for(let _=0;_<c%Lr;_++)m[l[_]]++;m.forEach((_,U)=>{for(let x=0;x<_;x++){let v=U*e+d/2+(e-d)*(x+.5)/_;o.push({t:v,r:p,x:-p*Math.cos(v),z:p*Math.sin(v),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var hf=i=>(i*2654435761>>>0)/4294967296;function t_(i){let e=i.kanvas,t=i.bekas,n=i.label,s=new tn({canvas:e,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new Qt,c=new Pt(42,1,.1,250),h=new bn(c,e);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,e.style.touchAction="pan-y",l.add(new en(16777215,14272394,2.1));let p=new kt(16777215,1.7);p.position.set(-8,20,12),l.add(p);let d=new Ht(new Uint8Array([150,215,255]),3,1,Jt);d.needsUpdate=!0;let m=E=>new qt({color:E,gradientMap:d}),_=new ft({color:Yo,side:At}),U=new Ri({color:Yo}),x=null,v=null,D=[],W=null,B=15.6,te=!1,q="dewan",w=[],H=!1,ae=0,O=[],I=0,j=0,se=null,ue=0,N=0,oe=0,$=!1,_e=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,de=new xt,ye=new le,ke=new le(1,1,1),Pe=new le(1e-4,1e-4,1e-4),ze=new le(0,1,0),xe=new je,fe=new je("#fffdf0");function Oe(E){E.traverse(ce=>{ce.geometry&&ce.geometry.dispose(),ce.material&&ce.material!==_&&ce.material!==U&&ce.material.dispose(),ce.isInstancedMesh&&ce.dispose()}),l.remove(E)}function Ve(E,ce,pe,M,X,Y,C){let T=new lt(new at(E,ce,pe),m(M)),R=new lt(new at(E+.1,ce+.1,pe+.1),_);T.position.set(X,Y,C),R.position.copy(T.position),x.add(T,R)}function De(E){let ce=B+4.4,pe=new lt(new Tt(ce,ce,.3,64),m("#fffdf0"));pe.position.y=-.2,x.add(pe),pe=new lt(new Tt(ce+.25,ce+.25,.3,64),new ft({color:Yo})),pe.position.y=-.32,x.add(pe);for(let Y=1;Y<E;Y++){let C=new Pi,T=.06;C.absarc(0,0,B,-T,Math.PI+T,!1),C.absarc(0,0,Ko+Y*Jo-.72,Math.PI+T,-T,!0);let R=new Ii(C,{depth:Zo,bevelEnabled:!1,curveSegments:36});R.rotateX(Math.PI/2),pe=new lt(R,m(Y%2?"#fff2a8":"#fffdf0")),pe.position.y=Y*Zo;let V=new Yi(new rr(R,40),U);V.position.y=Y*Zo,x.add(pe,V)}Ve(9,.5,4,"#fff2a8",0,.2,-5.2),Ve(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Ve(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Ve(1.5,3,.35,"#C8102E",0,2.4,-6.7),Ve(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Ve(2.4,.16,.16,"#F2B705",0,1,.4),Ve(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let M=new lt(new Nn(.36,.7,3,10),m("#222")),X=new lt(new yt(.3,14,10),m("#c98f62"));M.position.set(0,1.7,-5.9),X.position.set(0,2.6,-5.9),x.add(M,X)}function Be(E,ce,pe){let M=new mn(E,ce,pe);return M.frustumCulled=!1,x.add(M),M}function Ye(E,ce,pe,M,X,Y){ye.set(pe.x+Math.sin(pe.ry)*X,pe.y+M,pe.z+Math.cos(pe.ry)*X),de.compose(ye,pe.q,Y),E.setMatrixAt(ce,de)}function Se(E,ce){let pe=D[E],M=pe.naik*.55,X=te&&pe===W?Pe:ke,Y=v;Ye(Y.badan,E,pe,.62+M,0,X),Ye(Y.badanO,E,pe,.62+M,0,X),Ye(Y.kep,E,pe,1.28+M,0,X),Ye(Y.kepO,E,pe,1.28+M,0,X),ce&&(Ye(Y.ker,E,pe,.55,-.34,X),Ye(Y.meja,E,pe,.28,.5,X),Ye(Y.perabot,E,pe,0,0,X)),xe.set(pe.warna),pe.padam&&xe.lerp(fe,.72),Y.badan.setColorAt(E,xe),Y.ker.setColorAt(E,xe),xe.set(pe.kulit),pe.padam&&xe.lerp(fe,.6),Y.kep.setColorAt(E,xe)}function Ne(E){Object.keys(v).forEach(ce=>{let pe=v[ce];(E||!/^(ker|meja|perabot)$/.test(ce))&&(pe.instanceMatrix.needsUpdate=!0,pe.boundingSphere=null),pe.instanceColor&&(pe.instanceColor.needsUpdate=!0)}),Ie()}let nt="";function ge(E){let ce=JSON.stringify(E);if(ce===nt){Ie();return}nt=ce,Ze(),x&&Oe(x),x=new bt,l.add(x),te=!1;let pe=E.jumlah,M=uf(pe);B=M.luar,De(M.baris),D=[],W=null;let X=0;E.blok.forEach(C=>{for(let T=0;T<C.n&&X<pe;T++,X++){let R=M.pos[X],V=Math.atan2(-R.x,-R.z),u=!!E.anda&&E.anda.i===X,S={...R,i:X,ry:V,q:new Nt().setFromAxisAngle(ze,V),blok:C.nama,warna:u?"#FFC107":C.warna,warnaB:C.warna,kj:u?!!E.anda.kj:X<E.kj,me:u,nama:u?E.anda.nama:"",kulit:e_[Math.floor(hf(X+1)*5)],naik:0,padam:!1};u&&(W=S),D.push(S)}});let Y=D.length;if(v={badan:Be(new Nn(.25,.42,2,8),m("#fff"),Y),badanO:Be(new Nn(.3,.42,2,8),_,Y),kep:Be(new yt(.21,10,7),m("#fff"),Y),kepO:Be(new yt(.255,10,7),_,Y),ker:Be(new at(.66,.85,.12),m("#fff"),Y),meja:Be(new at(.78,.5,.3),m("#c98a4b"),Y),perabot:Be(Gt([new at(.75,.94,.21).translate(0,.55,-.34),new at(.86,.58,.38).translate(0,.28,.5)]),_,Y)},D.forEach((C,T)=>Se(T,!0)),W){let C=new ft({color:Yo}),T=new lt(new Cn(.62,.1,8,28),C),R=new lt(new si(.3,.6,4),C);T.rotation.x=Math.PI/2,R.rotation.x=Math.PI,T.position.set(W.x,W.y+.06,W.z),R.position.set(W.x,W.y+2.5,W.z),W.tanda=[T,R],x.add(T,R)}Ne(!0),$e(q==="anda"&&!W?"dewan":q,!0)}function ve(E){E!==o&&(o=E,s.setPixelRatio(E))}function Ie(){!H&&!$&&(H=!0,requestAnimationFrame(Le))}function Le(E){H=!1,!($||!e.isConnected||!t.clientWidth)&&(w=w.filter(ce=>ce(E)!==!0),ve(a),s.render(l,c),Ge(),we(E),clearTimeout(oe),a<r&&!w.length&&(oe=setTimeout(()=>{!$&&!H&&t.clientWidth&&(ve(r),s.render(l,c))},300)),w.length&&Ie())}function we(E){let ce=E-ae;if(ae=E,ce>250||ce<=0){O=[];return}if(O.push(ce),O.length<24)return;let pe=1e3*O.length/O.reduce((M,X)=>M+X,0);O=[],pe<45&&a>1?a=Math.max(1,a-.25):pe<15&&a<=1?++j===2&&i.perlahan&&i.perlahan(Math.round(pe)):j=0,Z.fps=Math.round(pe)}function Ge(){if(n){if(!W||te){n.hidden=!0;return}ye.set(W.x,W.y+3,W.z).project(c),n.hidden=ye.z>1||Math.abs(ye.x)>1||Math.abs(ye.y)>1,n.style.transform=`translate(${(ye.x+1)/2*t.clientWidth}px,${(1-ye.y)/2*t.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",Ie);function Re(E){if(E==="anda"&&W){let X=new le(-W.x,0,-W.z).normalize();return[new le(W.x,W.y+2.45,W.z),new le(W.x,W.y+2.29,W.z).addScaledVector(X,.5),62]}if(E==="speaker")return[new le(0,6.2,-7.4),new le(0,1.6,6),68];let ce=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),pe=Math.max(.75,B/15.6),M=Math.max((B+1)/Math.tan(ce),36*pe);return[new le(0,M*.74,3*pe+M*.67),new le(0,.5,3.4*pe),42]}function Je(E){!W||te===E||(te=E,W.tanda.forEach(ce=>{ce.visible=!E}),Se(W.i,!0),Ne(!0))}function $e(E,ce){q=E;let pe=++N,[M,X,Y]=Re(E),C=c.position.clone(),T=h.target.clone(),R=c.fov,V=0;h.enabled=!1,Je(!1);let u=F=>{c.position.lerpVectors(C,M,F),h.target.lerpVectors(T,X,F),c.fov=R+(Y-R)*F,c.updateProjectionMatrix(),c.lookAt(h.target)},S=()=>{h.enabled=!0,h.update(),E==="anda"&&Je(!0),Ie()};if(ce||_e){u(1),S();return}w.push(F=>{if(pe!==N)return!0;V=V||F;let y=Math.min(1,(F-V)/1e3);if(u(y<.5?4*y*y*y:1-Math.pow(-2*y+2,3)/2),y>=1)return S(),!0}),Ie()}function Ze(){ue++,se=null,v&&D.some(E=>E.naik||E.padam)&&(D.forEach((E,ce)=>{E.naik=0,E.padam=!1,Se(ce)}),Ne())}function ie(E,ce,pe){Ze();let M=ue,X=D.length,Y=_e?1:4200,C=0,T=D.map(u=>[u.i,(u.me?-9:0)+(u.kj?0:5)+hf(u.i+7)]).sort((u,S)=>u[1]-S[1]),R=new Array(X).fill(!1);T.slice(0,E.sokong).forEach(u=>{R[u[0]]=!0});let V=u=>{let S=0,F=0,y=!1;D.forEach((L,Q)=>{let ee=Math.max(0,Math.min(1,(u-Q/X)*14));ee>0&&(R[Q]?S++:F++);let f=R[Q]?ee:0,g=!R[Q]&&ee>.5;(f!==L.naik||g!==L.padam)&&(L.naik=f,L.padam=g,Se(Q),y=!0)}),y&&Ne(),ce(S,F)};se=()=>{se=null,ue++,V(2),pe&&pe()},$e("dewan",!0),w.push(u=>{if(M!==ue)return!0;C=C||u;let S=(u-C)/Y;if(S>1.08)return se(),!0;V(S)}),Ie()}let dt=new Yn,We=new Xe,Qe=null;e.addEventListener("pointerdown",E=>{Qe=[E.clientX,E.clientY]}),e.addEventListener("pointercancel",()=>{Qe=null}),e.addEventListener("pointerup",E=>{if(!Qe||!v||Math.hypot(E.clientX-Qe[0],E.clientY-Qe[1])>8)return;let ce=e.getBoundingClientRect();We.set((E.clientX-ce.left)/ce.width*2-1,1-(E.clientY-ce.top)/ce.height*2),dt.setFromCamera(We,c);let pe=dt.intersectObjects([v.badanO,v.kepO,v.perabot],!1)[0];i.ketik&&i.ketik(pe?D[pe.instanceId]:null)}),t.addEventListener("wheel",E=>{E.ctrlKey||E.stopPropagation()},{capture:!0,passive:!0}),e.addEventListener("webglcontextlost",E=>{E.preventDefault(),!$&&i.hilang&&i.hilang()});let Fe=0,st=0;function qe(){let E=t.clientWidth,ce=t.clientHeight;!E||!ce||((E!==Fe||ce!==st)&&(Fe=E,st=ce,s.setSize(E,ce,!1),c.aspect=E/ce,c.updateProjectionMatrix(),$e(q,!0)),Ie())}let Ke=new ResizeObserver(qe);Ke.observe(t);let Z={data:ge,ke:$e,undi:ie,batalUndi:Ze,langkau:()=>{se&&se()},saiz:qe,fps:0,latar:E=>{l.background=new je(E),Ie()},ahli:()=>D,skrin:E=>{let ce=D[E];return ye.set(ce.x,ce.y+1.2,ce.z).project(c),[(ye.x+1)/2*t.clientWidth,(1-ye.y)/2*t.clientHeight]},mati:()=>{$=!0,Ke.disconnect(),h.dispose(),x&&Oe(x),s.dispose()}};return Z}window.NusaDewan3DEnjin={buat:t_,susun:uf,buatUndi:Ku,buatPejabat:ju,buatCeramah:Qu,buatGelaran:tf,buatSumpah:af,buatMini:of,buatPentas:lf,buatKahwin:nf,buatDunia:sf,buatBabak:rf};})();
