(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var xr=1,Mh=2,Is=3,Di=0,Ae=1,qe=2,Zi=0,Ls=1,Ki=2,Ol=3,Bl=4,bh=5;var Ji=100,Sh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,_s=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,ei=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,mi=301,Ni=302,yr=303,vr=304,ba=1e3,Jn=1001,Sa=1002,Ze=1003,Qa=1004;var Jl=1005;var Mn=1006,Vh=1007;var $i=1008;var Tn=1009,$l=1010,jl=1011,Ds=1012,to=1013,Wn=1014,fn=1015,Xn=1016,eo=1017,no=1018,ji=1020,Ql=35902,tc=35899,ec=1021,nc=1022,Ln=1023,Qn=1026,ni=1027,je=1028,io=1029,Ui=1030,so=1031;var ro=1033,Mr=33776,br=33777,Sr=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,wr=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,bo=37813,So=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var Ks=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,gi="",Ne="srgb",Js="srgb-linear",$s="linear",Le="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,$h=35044;var ac="300 es",Nn=2e3,xs=2001;function df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var pf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pf.Float16Array=Float16Array);function mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=js("canvas");return i.style.display="block",i}var Lc={},ys=null;function oc(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function Qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,ce(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[ma]:ma,[_a]:va,[xa]:xa,[_s]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:_s},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ms=Math.PI/180,vs=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _f(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function xf(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function yf(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sf(i,t){return i+Math.random()*(t-i)}function Tf(i){return i*(.5-Math.random())}function wf(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(i){return i*ms}function Af(i){return i*vs}function Cf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bo={DEG2RAD:ms,RAD2DEG:vs,generateUUID:Qi,clamp:_e,euclideanModulo:lc,mapLinear:gf,inverseLerp:_f,lerp:qs,damp:xf,pingpong:yf,smoothstep:vf,smootherstep:Mf,randInt:bf,randFloat:Sf,randFloatSpread:Tf,seededRandom:wf,degToRad:Ef,radToDeg:Af,isPowerOfTwo:Cf,ceilPowerOfTwo:Rf,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Pf,normalize:iu,denormalize:nu},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],R=r[a+3];if(d!==R||l!==f||c!==p||h!==m){let g=l*f+c*p+h*m+d*R;g<0&&(f=-f,p=-p,m=-m,R=-R,g=-g);let x=1-o;if(g<.9995){let C=Math.acos(g),z=Math.sin(C);x=Math.sin(x*C)/z,o=Math.sin(o*C)/z,l=l*x+f*o,c=c*x+p*o,h=h*x+m*o,d=d*x+R*o}else{l=l*x+f*o,c=c*x+p*o,h=h*x+m*o,d=d*x+R*o;let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*p-c*f,t[e+1]=l*m+h*f+c*d-o*p,t[e+2]=c*m+h*p+o*f-l*d,t[e+3]=h*m-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d-f*p*m;break;case"YXZ":this._x=f*h*d+c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d+f*p*m;break;case"ZXY":this._x=f*h*d-c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d-f*p*m;break;case"ZYX":this._x=f*h*d-c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d+f*p*m;break;case"YZX":this._x=f*h*d+c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d-f*p*m;break;case"XZY":this._x=f*h*d-c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d+f*p*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new tt,Nc=new De,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],m=n[8],R=s[0],g=s[3],x=s[6],C=s[1],z=s[4],I=s[7],Y=s[2],B=s[5],b=s[8];return r[0]=a*R+o*C+l*Y,r[3]=a*g+o*z+l*B,r[6]=a*x+o*I+l*b,r[1]=c*R+h*C+d*Y,r[4]=c*g+h*z+d*B,r[7]=c*x+h*I+d*b,r[2]=f*R+p*C+m*Y,r[5]=f*g+p*z+m*B,r[8]=f*x+p*I+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*d+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/m;return t[0]=d*R,t[1]=(s*c-h*n)*R,t[2]=(o*n-s*a)*R,t[3]=f*R,t[4]=(h*e-s*l)*R,t[5]=(s*r-o*e)*R,t[6]=p*R,t[7]=(n*l-c*e)*R,t[8]=(a*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new ge,Uc=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var Se=If();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=js("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Df=0,tl=new tt,bn=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Mn,a=$i,o=Ln,l=Tn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Qi(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Kl;bn.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],m=l[9],R=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-R)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+R)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(c+1)/2,I=(p+1)/2,Y=(x+1)/2,B=(h+f)/4,b=(d+R)/4,F=(m+g)/4;return z>I&&z>Y?z<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(z),s=B/n,r=b/n):I>Y?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=B/s,r=F/s):Y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Y),n=b/r,s=F/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-m)*(g-m)+(d-R)*(d-R)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(g-m)/C,this.y=(d-R)/C,this.z=(f-h)/C,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,f,p,m,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,p,m,R,g)}set(t,e,n,s,r,a,o,l,c,h,d,f,p,m,R,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=p,x[7]=m,x[11]=R,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,m=o*h,R=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=f-R*c,e[9]=-o*l,e[2]=R-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,m=c*h,R=c*d;e[0]=f+R*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=R+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,m=c*h,R=c*d;e[0]=f-R*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=R-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*d,m=o*h,R=o*d;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+R,e[1]=l*d,e[5]=R*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,R=o*c;e[0]=l*h,e[4]=R-f*d,e[8]=m*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+m,e[10]=f-R*d}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,R=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+R,e[5]=a*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*h,e[10]=R*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),yi.crossVectors(n,En),yi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),yi.crossVectors(n,En)),yi.normalize(),Nr.crossVectors(En,yi),s[0]=yi.x,s[4]=Nr.x,s[8]=En.x,s[1]=yi.y,s[5]=Nr.y,s[9]=En.y,s[2]=yi.z,s[6]=Nr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],m=n[2],R=n[6],g=n[10],x=n[14],C=n[3],z=n[7],I=n[11],Y=n[15],B=s[0],b=s[4],F=s[8],K=s[12],U=s[1],X=s[5],Q=s[9],J=s[13],st=s[2],V=s[6],rt=s[10],nt=s[14],pt=s[3],ct=s[7],gt=s[11],Lt=s[15];return r[0]=a*B+o*U+l*st+c*pt,r[4]=a*b+o*X+l*V+c*ct,r[8]=a*F+o*Q+l*rt+c*gt,r[12]=a*K+o*J+l*nt+c*Lt,r[1]=h*B+d*U+f*st+p*pt,r[5]=h*b+d*X+f*V+p*ct,r[9]=h*F+d*Q+f*rt+p*gt,r[13]=h*K+d*J+f*nt+p*Lt,r[2]=m*B+R*U+g*st+x*pt,r[6]=m*b+R*X+g*V+x*ct,r[10]=m*F+R*Q+g*rt+x*gt,r[14]=m*K+R*J+g*nt+x*Lt,r[3]=C*B+z*U+I*st+Y*pt,r[7]=C*b+z*X+I*V+Y*ct,r[11]=C*F+z*Q+I*rt+Y*gt,r[15]=C*K+z*J+I*nt+Y*Lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],m=t[3],R=t[7],g=t[11],x=t[15],C=l*p-c*f,z=o*p-c*d,I=o*f-l*d,Y=a*p-c*h,B=a*f-l*h,b=a*d-o*h;return e*(R*C-g*z+x*I)-n*(m*C-g*Y+x*B)+s*(m*z-R*Y+x*b)-r*(m*I-R*B+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],m=t[12],R=t[13],g=t[14],x=t[15],C=e*o-n*a,z=e*l-s*a,I=e*c-r*a,Y=n*l-s*o,B=n*c-r*o,b=s*c-r*l,F=h*R-d*m,K=h*g-f*m,U=h*x-p*m,X=d*g-f*R,Q=d*x-p*R,J=f*x-p*g,st=C*J-z*Q+I*X+Y*U-B*K+b*F;if(st===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/st;return t[0]=(o*J-l*Q+c*X)*V,t[1]=(s*Q-n*J-r*X)*V,t[2]=(R*b-g*B+x*Y)*V,t[3]=(f*B-d*b-p*Y)*V,t[4]=(l*U-a*J-c*K)*V,t[5]=(e*J-s*U+r*K)*V,t[6]=(g*I-m*b-x*z)*V,t[7]=(h*b-f*I+p*z)*V,t[8]=(a*Q-o*U+c*F)*V,t[9]=(n*U-e*Q-r*F)*V,t[10]=(m*B-R*I+x*C)*V,t[11]=(d*I-h*B-p*C)*V,t[12]=(o*K-a*X-l*F)*V,t[13]=(e*X-n*K+s*F)*V,t[14]=(R*z-m*Y-g*C)*V,t[15]=(h*Y-d*z+f*C)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,m=r*d,R=a*h,g=a*d,x=o*d,C=l*c,z=l*h,I=l*d,Y=n.x,B=n.y,b=n.z;return s[0]=(1-(R+x))*Y,s[1]=(p+I)*Y,s[2]=(m-z)*Y,s[3]=0,s[4]=(p-I)*B,s[5]=(1-(f+x))*B,s[6]=(g+C)*B,s[7]=0,s[8]=(m+z)*b,s[9]=(g-C)*b,s[10]=(1-(f+R))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,R;if(l)m=r/(a-r),R=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===xs)m=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,R;if(l)m=1/(a-r),R=a/(a-r);else if(o===Nn)m=-2/(a-r),R=-(a+r)/(a-r);else if(o===xs)m=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new tt,Bn=new me,Nf=new tt(0,0,0),Uf=new tt(1,1,1),yi=new tt,Nr=new tt,En=new tt,Oc=new me,Bc=new De,$e=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,kc=new tt,is=new De,ri=new me,Ur=new tt,Bs=new tt,Of=new tt,Bf=new De,zc=new tt(1,0,0),Gc=new tt(0,1,0),Vc=new tt(0,0,1),Hc={type:"added"},kf={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,Sn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new $e,n=new De,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ge}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Bs,Ur,this.up):ri.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ri),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};Sn.DEFAULT_UP=new tt(0,1,0);var ye=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let R of t.hand.values()){let g=e.getJointPose(R,n),x=this._getHandJoint(c,R);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=lc(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Se.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ne){Se.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(ki),kn.s===0&&(kn.h=ki.h),ki.s===0&&(ki.h=kn.h);let n=qs(kn.h,ki.h,e),s=qs(kn.s,ki.s,e),r=qs(kn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qt;qt.NAMES=su;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qe=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new tt,ai=new tt,rl=new tt,oi=new tt,rs=new tt,as=new tt,Wc=new tt,al=new tt,ol=new tt,ll=new tt,cl=new Oe,hl=new Oe,ul=new Oe,Ts=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ai.subVectors(n,e),rl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(ai),l=zn.dot(rl),c=ai.dot(ai),h=ai.dot(rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ai.subVectors(t,e),zn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),zn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),al.subVectors(t,n);let l=rs.dot(al),c=as.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=rs.dot(ol),d=as.dot(ol);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);ll.subVectors(t,r);let p=rs.dot(ll),m=as.dot(ll);if(m>=0&&p<=m)return e.copy(r);let R=p*c-l*m;if(R<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(as,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Wc.subVectors(r,s),o=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Wc,o);let x=1/(g+R+f);return a=R*x,o=f*x,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),os.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),!fl(Gf,os,ls,cs,Or)))return!1;vi.subVectors(ls,os),Mi.subVectors(cs,ls),zi.subVectors(os,cs);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-zi.z,zi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,zi.z,0,-zi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-zi.y,zi.x,0];return fl(e,os,ls,cs,Or)?(Br.crossVectors(vi,Mi),e=[Br.x,Br.y,Br.z],fl(e,os,ls,cs,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Gn=new tt,Fr=new Un,os=new tt,ls=new tt,cs=new tt,vi=new tt,Mi=new tt,zi=new tt,ks=new tt,Or=new tt,Br=new tt,Gi=new tt,Gf=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new tt,kr=new Nt,Vf=0,Fe=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var ws=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=new Un,zs=new tt,dl=new tt,ui=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(dl)),this.expandByPoint(zs.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wf=0,Dn=new me,pl=new Sn,hs=new tt,An=new Un,Gs=new Un,Zn=new tt,zr=new tt,Gr=new tt,nn=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,An.min),Gr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(An.min,Gs.min),Gr.addVectors(An.max,Gs.max),An.expandByPoint(zr),An.expandByPoint(Gr)):(An.expandByPoint(Gs.min),An.expandByPoint(Gs.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Zn.add(hs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let K=0;K<n.count;K++)o[K]=new tt,l[K]=new tt;let h=new tt,d=new tt,f=new tt,p=new Nt,m=new Nt,R=new Nt,g=new tt,x=new tt;function C(K,U,X){c[K]=c[U]=c[X]=1,h.fromBufferAttribute(n,K),d.fromBufferAttribute(n,U),f.fromBufferAttribute(n,X),p.fromBufferAttribute(r,K),m.fromBufferAttribute(r,U),R.fromBufferAttribute(r,X),d.sub(h),f.sub(h),m.sub(p),R.sub(p);let Q=1/(m.x*R.y-R.x*m.y);isFinite(Q)&&(g.copy(d).multiplyScalar(R.y).addScaledVector(f,-m.y).multiplyScalar(Q),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-R.x).multiplyScalar(Q),o[K].add(g),o[U].add(g),o[X].add(g),l[K].add(x),l[U].add(x),l[X].add(x))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let K=0,U=z.length;K<U;++K){let X=z[K],Q=X.start,J=X.count;for(let st=Q,V=Math.min(t.count,Q+J);st<V;st+=3)C(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let I=new tt,Y=new tt,B=new tt,b=new tt;function F(K){B.fromBufferAttribute(s,K),b.copy(B);let U=o[K];I.copy(U),I.sub(B.multiplyScalar(B.dot(U))).normalize(),I.lengthSq()===0&&(Math.abs(b.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(b,I).normalize()),Y.crossVectors(b,U);let Q=Y.dot(l[K])<0?-1:1;a.setXYZW(K,I.x,I.y,I.z,Q)}for(let K=0,U=n.count;K<U;++K)c[K]&&F(K);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,l=new tt,c=new tt,h=new tt,d=new tt;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),R=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let R=0,g=l.length;R<g;R++){o.isInterleavedBufferAttribute?p=l[R]*o.data.stride+o.offset:p=l[R]*h;for(let x=0;x<h;x++)f[m++]=c[p++]}return new Fe(f,h,d)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new tt,Xf=new tt,qf=new ge,vn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yf=0,fi=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Ls,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new tt,gl=new tt,Vr=new tt,Hr=new tt,Si=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),d,f,p,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let R=1/h;d*=R,f*=R,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gl).addScaledVector(Vr,f),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,R=e.y-a.y,g=e.z-a.z,x=n.x-a.x,C=n.y-a.y,z=n.z-a.z,I=Math.abs(l),Y=Math.abs(c),B=Math.abs(h),b,F,K,U,X,Q,J,st,V,rt,nt,pt;if(I>=Y&&I>=B?(K=l,Q=d,V=m,pt=x,l>=0?(b=c,F=h,U=f,X=p,J=R,st=g,rt=C,nt=z):(b=h,F=c,U=p,X=f,J=g,st=R,rt=z,nt=C)):Y>=B?(K=c,Q=f,V=R,pt=C,c>=0?(b=h,F=l,U=p,X=d,J=g,st=m,rt=z,nt=x):(b=l,F=h,U=d,X=p,J=m,st=g,rt=x,nt=z)):(K=h,Q=p,V=g,pt=z,h>=0?(b=l,F=c,U=d,X=f,J=m,st=R,rt=x,nt=C):(b=c,F=l,U=f,X=d,J=R,st=m,rt=C,nt=x)),K===0)return null;let ct=b/K,gt=F/K,Lt=1/K,Ct=U-ct*Q,Ot=X-gt*Q,mt=J-ct*V,dt=st-gt*V,It=rt-ct*pt,Bt=nt-gt*pt,At=It*dt-Bt*mt,Ft=Ct*Bt-Ot*It,Jt=mt*Ot-dt*Ct;if(s){if(At<0||Ft<0||Jt<0)return null}else if((At<0||Ft<0||Jt<0)&&(At>0||Ft>0||Jt>0))return null;let yt=At+Ft+Jt;if(yt===0)return null;let kt=Lt*(At*Q+Ft*V+Jt*pt);return(yt>0?kt<0:kt>0)?null:this.at(kt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new me,Vi=new Si,Wr=new ui,qc=new tt,Xr=new tt,qr=new tt,Yr=new tt,Yc=new tt,Zc=new tt,Kc=new tt,Zr=new Nt,Kr=new Nt,Jr=new Nt,_l=new Oe,$r=new Oe,Jc=new tt,jr=new tt,oe=class extends Sn{constructor(t=new nn,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(_l.fromBufferAttribute(a[c],e),o?$r.addScaledVector(_l,d):$r.addScaledVector(_l.sub(n),d))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Wr,qc)===null||Vi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,R=f.length;m<R;m++){let g=f[m],x=a[g.materialIndex],C=Math.max(g.start,p.start),z=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let I=C,Y=z;I<Y;I+=3){let B=o.getX(I),b=o.getX(I+1),F=o.getX(I+2);s=Qr(this,x,t,n,c,h,d,B,b,F),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),R=Math.min(o.count,p.start+p.count);for(let g=m,x=R;g<x;g+=3){let C=o.getX(g),z=o.getX(g+1),I=o.getX(g+2);s=Qr(this,a,t,n,c,h,d,C,z,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,R=f.length;m<R;m++){let g=f[m],x=a[g.materialIndex],C=Math.max(g.start,p.start),z=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let I=C,Y=z;I<Y;I+=3){let B=I,b=I+1,F=I+2;s=Qr(this,x,t,n,c,h,d,B,b,F),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),R=Math.min(l.count,p.start+p.count);for(let g=m,x=R;g<x;g+=3){let C=g,z=g+1,I=g+2;s=Qr(this,a,t,n,c,h,d,C,z,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zf(i,t,e,n,s,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Zf(i,t,e,n,Xr,qr,Yr,Jc);if(h){let d=new tt;Ts.getBarycoord(Jc,Xr,qr,Yr,d),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Nt().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(Jr,d.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Nt().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(Jr,d.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new tt().addScaledVector(Yc,d.x).addScaledVector(Zc,d.y).addScaledVector(Kc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new tt,materialIndex:0};Ts.getNormal(Xr,qr,Yr,f.normal),h.face=f,h.barycoord=d}return h}var Xe=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new me,$c=new me,ta=[],jc=new Un,Kf=new me,Vs=new oe,Hs=new ui,_n=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),jc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Hs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),$c.multiplyMatrices(n,us),Vs.matrixWorld=$c,Vs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xe(new Float32Array(s*this.count),s,this.count,je,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new ui,Jf=new Nt(.5,.5),ea=new tt,Ti=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],m=r[8],R=r[9],g=r[10],x=r[11],C=r[12],z=r[13],I=r[14],Y=r[15];if(s[0].setComponents(c-a,p-h,x-m,Y-C).normalize(),s[1].setComponents(c+a,p+h,x+m,Y+C).normalize(),s[2].setComponents(c+o,p+d,x+R,Y+z).normalize(),s[3].setComponents(c-o,p-d,x-R,Y-z).normalize(),n)s[4].setComponents(l,f,g,I).normalize(),s[5].setComponents(c-l,p-f,x-g,Y-I).normalize();else if(s[4].setComponents(c-l,p-f,x-g,Y-I).normalize(),e===Nn)s[5].setComponents(c+l,p+f,x+g,Y+I).normalize();else if(e===xs)s[5].setComponents(l,f,g,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Jf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new me,Ca=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wi=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new tt,Pa=new tt,th=new me,Ws=new Si,na=new ui,xl=new tt,eh=new tt,Ia=class extends Sn{constructor(t=new nn,e=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);t.setAttribute("lineDistance",new Ce(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;th.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let R=p,g=m-1;R<g;R+=c){let x=h.getX(R),C=h.getX(R+1),z=ia(this,t,Ws,l,x,C,R);z&&e.push(z)}if(this.isLineLoop){let R=h.getX(m-1),g=h.getX(p),x=ia(this,t,Ws,l,R,g,m-1);x&&e.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let R=p,g=m-1;R<g;R+=c){let x=ia(this,t,Ws,l,R,R+1,R);x&&e.push(x)}if(this.isLineLoop){let R=ia(this,t,Ws,l,m-1,p,m-1);R&&e.push(R)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Pa,xl,eh)>n)return;xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new tt,ih=new tt,Wi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new Ce(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends bn{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends bn{constructor(t,e,n=Wn,s,r,a,o=Ze,l=Ze,c,h=Qn,d=1){if(h!==Qn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nr=class extends pi{constructor(t,e=Wn,n=mi,s,r,a=Ze,o=Ze,l,c=Qn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},re=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function m(R,g,x,C,z,I,Y,B,b,F,K){let U=I/b,X=Y/F,Q=I/2,J=Y/2,st=B/2,V=b+1,rt=F+1,nt=0,pt=0,ct=new tt;for(let gt=0;gt<rt;gt++){let Lt=gt*X-J;for(let Ct=0;Ct<V;Ct++){let Ot=Ct*U-Q;ct[R]=Ot*C,ct[g]=Lt*z,ct[x]=st,c.push(ct.x,ct.y,ct.z),ct[R]=0,ct[g]=0,ct[x]=B>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(Ct/b),d.push(1-gt/F),nt+=1}}for(let gt=0;gt<F;gt++)for(let Lt=0;Lt<b;Lt++){let Ct=f+Lt+V*gt,Ot=f+Lt+V*(gt+1),mt=f+(Lt+1)+V*(gt+1),dt=f+(Lt+1)+V*gt;l.push(Ct,Ot,dt),l.push(Ot,mt,dt),pt+=6}o.addGroup(p,pt,K),p+=pt,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class i extends nn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,p=2*d+f,m=n*2+r,R=s+1,g=new tt,x=new tt;for(let C=0;C<=m;C++){let z=0,I=0,Y=0,B=0;if(C<=n){let K=C/n,U=K*Math.PI/2;I=-h-t*Math.cos(U),Y=t*Math.sin(U),B=-t*Math.cos(U),z=K*d}else if(C<=n+r){let K=(C-n)/r;I=-h+K*e,Y=t,B=0,z=d+K*f}else{let K=(C-n-r)/n,U=K*Math.PI/2;I=h+t*Math.sin(U),Y=t*Math.cos(U),B=t*Math.sin(U),z=d+f+K*d}let b=Math.max(0,Math.min(1,z/p)),F=0;C===0?F=-.5/s:C===m&&(F=.5/s);for(let K=0;K<=s;K++){let U=K/s,X=U*Math.PI*2,Q=Math.sin(X),J=Math.cos(X);x.x=-Y*J,x.y=I,x.z=Y*Q,o.push(x.x,x.y,x.z),g.set(-Y*J,B,Y*Q),g.normalize(),l.push(g.x,g.y,g.z),c.push(U+F,b)}if(C>0){let K=(C-1)*R;for(let U=0;U<s;U++){let X=K+U,Q=K+U+1,J=C*R+U,st=C*R+U+1;a.push(X,Q,J),a.push(Q,st,J)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Te=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],m=0,R=[],g=n/2,x=0;C(),a===!1&&(t>0&&z(!0),e>0&&z(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2));function C(){let I=new tt,Y=new tt,B=0,b=(e-t)/n;for(let F=0;F<=r;F++){let K=[],U=F/r,X=U*(e-t)+t;for(let Q=0;Q<=s;Q++){let J=Q/s,st=J*l+o,V=Math.sin(st),rt=Math.cos(st);Y.x=X*V,Y.y=-U*n+g,Y.z=X*rt,d.push(Y.x,Y.y,Y.z),I.set(V,b,rt).normalize(),f.push(I.x,I.y,I.z),p.push(J,1-U),K.push(m++)}R.push(K)}for(let F=0;F<s;F++)for(let K=0;K<r;K++){let U=R[K][F],X=R[K+1][F],Q=R[K+1][F+1],J=R[K][F+1];(t>0||K!==0)&&(h.push(U,X,J),B+=3),(e>0||K!==r-1)&&(h.push(X,Q,J),B+=3)}c.addGroup(x,B,0),x+=B}function z(I){let Y=m,B=new Nt,b=new tt,F=0,K=I===!0?t:e,U=I===!0?1:-1;for(let Q=1;Q<=s;Q++)d.push(0,g*U,0),f.push(0,U,0),p.push(.5,.5),m++;let X=m;for(let Q=0;Q<=s;Q++){let st=Q/s*l+o,V=Math.cos(st),rt=Math.sin(st);b.x=K*rt,b.y=g*U,b.z=K*V,d.push(b.x,b.y,b.z),f.push(0,U,0),B.x=V*.5+.5,B.y=rt*.5*U+.5,p.push(B.x,B.y),m++}for(let Q=0;Q<s;Q++){let J=Y+Q,st=X+Q;I===!0?h.push(st,st+1,J):h.push(st+1,st,J),F+=3}c.addGroup(x,F,I===!0?1:2),x+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new tt,ra=new tt,yl=new tt,aa=new Ts,sr=class extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ms*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:R,b:g,c:x}=aa;if(R.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),aa.getNormal(yl),d[0]=`${Math.round(R.x*s)},${Math.round(R.y*s)},${Math.round(R.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let C=0;C<3;C++){let z=(C+1)%3,I=d[C],Y=d[z],B=aa[h[C]],b=aa[h[z]],F=`${I}_${Y}`,K=`${Y}_${I}`,U=f.get(K);U?(yl.dot(U.normal)<=r&&(p.push(B.x,B.y,B.z),p.push(b.x,b.y,b.z)),f.set(K,null)):f.has(F)||f.set(F,{index0:c[C],index1:c[z],normal:yl.clone()})}}for(let m of f.values())if(m){let{index0:R,index1:g}=m;sa.fromBufferAttribute(o,R),ra.fromBufferAttribute(o,g),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Ce(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new tt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,s=[],r=[],a=[],o=new tt,l=new me;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new tt)}r[0]=new tt,a[0]=new tt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new tt,rh=new tt,vl=new hc,Ml=new hc,bl=new hc,Da=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),R=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);R<1e-4&&(R=1),m<1e-4&&(m=R),g<1e-4&&(g=R),vl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,R,g),Ml.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,R,g),bl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,R,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),bl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $f(i,t){let e=1-i;return e*e*t}function jf(i,t){return 2*(1-i)*i*t}function Qf(i,t){return i*i*t}function Ys(i,t,e,n){return $f(i,t)+jf(i,e)+Qf(i,n)}function td(i,t){let e=1-i;return e*e*e*t}function ed(i,t){let e=1-i;return 3*e*e*i*t}function nd(i,t){return 3*(1-i)*i*i*t}function id(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return td(i,t)+ed(i,e)+nd(i,n)+id(i,s)}var rr=class extends Rn{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Rn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends Rn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Rn{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Rn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Rn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,d.x),ah(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:rr,CubicBezierCurve3:Na,EllipseCurve:As,LineCurve:ar,LineCurve3:Ua,QuadraticBezierCurve:or,QuadraticBezierCurve3:Fa,SplineCurve:lr}),Oa=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ar(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new or(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ei=class extends cr{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function sd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return hr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===vd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(fr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Ye(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&pd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ad(i,n,s,r):rd(i)){t.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=od(Yi(i),t),hr(i,t,e,n,s,r,2)):a===2&&ld(i,t,e,n,s,r):hr(Yi(i),t,e,n,s,r,1);break}}}function rd(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=p&&Xs(s,o,r,l,a,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ad(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(h,d,f),R=Math.max(o,l,c),g=Math.max(h,d,f),x=Rl(p,m,t,e,n),C=Rl(R,g,t,e,n),z=i.prevZ,I=i.nextZ;for(;z&&z.z>=x&&I&&I.z<=C;){if(z.x>=p&&z.x<=R&&z.y>=m&&z.y<=g&&z!==s&&z!==a&&Xs(o,h,l,d,c,f,z.x,z.y)&&Ye(z.prev,z,z.next)>=0||(z=z.prevZ,I.x>=p&&I.x<=R&&I.y>=m&&I.y<=g&&I!==s&&I!==a&&Xs(o,h,l,d,c,f,I.x,I.y)&&Ye(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;z&&z.z>=x;){if(z.x>=p&&z.x<=R&&z.y>=m&&z.y<=g&&z!==s&&z!==a&&Xs(o,h,l,d,c,f,z.x,z.y)&&Ye(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;I&&I.z<=C;){if(I.x>=p&&I.x<=R&&I.y>=m&&I.y<=g&&I!==s&&I!==a&&Xs(o,h,l,d,c,f,I.x,I.y)&&Ye(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function od(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&ou(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function ld(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let l=lu(a,o);a=Yi(a,a.next),l=Yi(l,l.next),hr(a,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gd(c))}s.sort(hd);for(let r=0;r<s.length;r++)e=ud(s[r],e);return e}function hd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ud(i,t){let e=fd(i,t);if(!e)return t;let n=lu(e,i);return Yi(n,n.next),Yi(e,e.next)}function fd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&dd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function dd(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function pd(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,md(s)}function md(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function _d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xd(i,t)&&(ur(i,t)&&ur(t,i)&&yd(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Cs(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=la(Ye(i,t,e)),r=la(Ye(i,t,n)),a=la(Ye(e,n,i)),o=la(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function xd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function yd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(t,e,n=2){return sd(t,e,n)}},jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ai=class i extends nn{constructor(t=new Ei([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Md,z,I=!1,Y,B,b,F;if(x){z=x.getSpacedPoints(h),I=!0,f=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;Y=x.computeFrenetFrames(h,ut),B=new tt,b=new tt,F=new tt}f||(g=0,p=0,m=0,R=0);let K=o.extractPoints(c),U=K.shape,X=K.holes;!jn.isClockWise(U)&&(U=U.reverse());for(let ut=0,bt=X.length;ut<bt;ut++){let wt=X[ut];jn.isClockWise(wt)&&(X[ut]=wt.reverse())}function J(ut){let wt=10000000000000001e-36,Et=ut[0];for(let St=1;St<=ut.length;St++){let Ut=St%ut.length,Dt=ut[Ut],$t=Dt.x-Et.x,Zt=Dt.y-Et.y,Vt=$t*$t+Zt*Zt,j=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Et.x),Math.abs(Et.y)),fe=wt*j*j;if(Vt<=fe){ut.splice(Ut,1),St--;continue}Et=Dt}}J(U),X.forEach(J);let st=X.length,V=U;for(let ut=0;ut<st;ut++){let bt=X[ut];U=U.concat(bt)}function rt(ut,bt,wt){return bt||he("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(bt,wt)}let nt=U.length;function pt(ut,bt,wt){let Et,St,Ut,Dt=ut.x-bt.x,$t=ut.y-bt.y,Zt=wt.x-ut.x,Vt=wt.y-ut.y,j=Dt*Dt+$t*$t,fe=Dt*Vt-$t*Zt;if(Math.abs(fe)>Number.EPSILON){let zt=Math.sqrt(j),te=Math.sqrt(Zt*Zt+Vt*Vt),Pt=bt.x-$t/zt,Qt=bt.y+Dt/zt,Gt=wt.x-Vt/te,Ht=wt.y+Zt/te,W=((Gt-Pt)*Vt-(Ht-Qt)*Zt)/(Dt*Vt-$t*Zt);Et=Pt+Dt*W-ut.x,St=Qt+$t*W-ut.y;let S=Et*Et+St*St;if(S<=2)return new Nt(Et,St);Ut=Math.sqrt(S/2)}else{let zt=!1;Dt>Number.EPSILON?Zt>Number.EPSILON&&(zt=!0):Dt<-Number.EPSILON?Zt<-Number.EPSILON&&(zt=!0):Math.sign($t)===Math.sign(Vt)&&(zt=!0),zt?(Et=-$t,St=Dt,Ut=Math.sqrt(j)):(Et=Dt,St=$t,Ut=Math.sqrt(j/2))}return new Nt(Et/Ut,St/Ut)}let ct=[];for(let ut=0,bt=V.length,wt=bt-1,Et=ut+1;ut<bt;ut++,wt++,Et++)wt===bt&&(wt=0),Et===bt&&(Et=0),ct[ut]=pt(V[ut],V[wt],V[Et]);let gt=[],Lt,Ct=ct.concat();for(let ut=0,bt=st;ut<bt;ut++){let wt=X[ut];Lt=[];for(let Et=0,St=wt.length,Ut=St-1,Dt=Et+1;Et<St;Et++,Ut++,Dt++)Ut===St&&(Ut=0),Dt===St&&(Dt=0),Lt[Et]=pt(wt[Et],wt[Ut],wt[Dt]);gt.push(Lt),Ct=Ct.concat(Lt)}let Ot;if(g===0)Ot=jn.triangulateShape(V,X);else{let ut=[],bt=[];for(let wt=0;wt<g;wt++){let Et=wt/g,St=p*Math.cos(Et*Math.PI/2),Ut=m*Math.sin(Et*Math.PI/2)+R;for(let Dt=0,$t=V.length;Dt<$t;Dt++){let Zt=rt(V[Dt],ct[Dt],Ut);Ft(Zt.x,Zt.y,-St),Et===0&&ut.push(Zt)}for(let Dt=0,$t=st;Dt<$t;Dt++){let Zt=X[Dt];Lt=gt[Dt];let Vt=[];for(let j=0,fe=Zt.length;j<fe;j++){let zt=rt(Zt[j],Lt[j],Ut);Ft(zt.x,zt.y,-St),Et===0&&Vt.push(zt)}Et===0&&bt.push(Vt)}}Ot=jn.triangulateShape(ut,bt)}let mt=Ot.length,dt=m+R;for(let ut=0;ut<nt;ut++){let bt=f?rt(U[ut],Ct[ut],dt):U[ut];I?(b.copy(Y.normals[0]).multiplyScalar(bt.x),B.copy(Y.binormals[0]).multiplyScalar(bt.y),F.copy(z[0]).add(b).add(B),Ft(F.x,F.y,F.z)):Ft(bt.x,bt.y,0)}for(let ut=1;ut<=h;ut++)for(let bt=0;bt<nt;bt++){let wt=f?rt(U[bt],Ct[bt],dt):U[bt];I?(b.copy(Y.normals[ut]).multiplyScalar(wt.x),B.copy(Y.binormals[ut]).multiplyScalar(wt.y),F.copy(z[ut]).add(b).add(B),Ft(F.x,F.y,F.z)):Ft(wt.x,wt.y,d/h*ut)}for(let ut=g-1;ut>=0;ut--){let bt=ut/g,wt=p*Math.cos(bt*Math.PI/2),Et=m*Math.sin(bt*Math.PI/2)+R;for(let St=0,Ut=V.length;St<Ut;St++){let Dt=rt(V[St],ct[St],Et);Ft(Dt.x,Dt.y,d+wt)}for(let St=0,Ut=X.length;St<Ut;St++){let Dt=X[St];Lt=gt[St];for(let $t=0,Zt=Dt.length;$t<Zt;$t++){let Vt=rt(Dt[$t],Lt[$t],Et);I?Ft(Vt.x,Vt.y+z[h-1].y,z[h-1].x+wt):Ft(Vt.x,Vt.y,d+wt)}}}It(),Bt();function It(){let ut=s.length/3;if(f){let bt=0,wt=nt*bt;for(let Et=0;Et<mt;Et++){let St=Ot[Et];Jt(St[2]+wt,St[1]+wt,St[0]+wt)}bt=h+g*2,wt=nt*bt;for(let Et=0;Et<mt;Et++){let St=Ot[Et];Jt(St[0]+wt,St[1]+wt,St[2]+wt)}}else{for(let bt=0;bt<mt;bt++){let wt=Ot[bt];Jt(wt[2],wt[1],wt[0])}for(let bt=0;bt<mt;bt++){let wt=Ot[bt];Jt(wt[0]+nt*h,wt[1]+nt*h,wt[2]+nt*h)}}n.addGroup(ut,s.length/3-ut,0)}function Bt(){let ut=s.length/3,bt=0;At(V,bt),bt+=V.length;for(let wt=0,Et=X.length;wt<Et;wt++){let St=X[wt];At(St,bt),bt+=St.length}n.addGroup(ut,s.length/3-ut,1)}function At(ut,bt){let wt=ut.length;for(;--wt>=0;){let Et=wt,St=wt-1;St<0&&(St=ut.length-1);for(let Ut=0,Dt=h+g*2;Ut<Dt;Ut++){let $t=nt*Ut,Zt=nt*(Ut+1),Vt=bt+Et+$t,j=bt+St+$t,fe=bt+St+Zt,zt=bt+Et+Zt;yt(Vt,j,fe,zt)}}}function Ft(ut,bt,wt){l.push(ut),l.push(bt),l.push(wt)}function Jt(ut,bt,wt){kt(ut),kt(bt),kt(wt);let Et=s.length/3,St=C.generateTopUV(n,s,Et-3,Et-2,Et-1);ie(St[0]),ie(St[1]),ie(St[2])}function yt(ut,bt,wt,Et){kt(ut),kt(bt),kt(Et),kt(bt),kt(wt),kt(Et);let St=s.length/3,Ut=C.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);ie(Ut[0]),ie(Ut[1]),ie(Ut[3]),ie(Ut[1]),ie(Ut[2]),ie(Ut[3])}function kt(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function ie(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},Md={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Nt(r,a),new Nt(o,l),new Nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],R=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Nt(a,1-l),new Nt(c,1-d),new Nt(f,1-m),new Nt(R,1-x)]:[new Nt(o,1-l),new Nt(h,1-d),new Nt(p,1-m),new Nt(g,1-x)]}};function bd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ge=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],m=[],R=[],g=[];for(let x=0;x<h;x++){let C=x*f-a;for(let z=0;z<c;z++){let I=z*d-r;m.push(I,-C,0),R.push(0,0,1),g.push(z/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let C=0;C<o;C++){let z=C+c*x,I=C+c*(x+1),Y=C+1+c*(x+1),B=C+1+c*x;p.push(z,I,B),p.push(I,Y,B)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(R,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Me=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new tt,f=new tt,p=[],m=[],R=[],g=[];for(let x=0;x<=n;x++){let C=[],z=x/n,I=a+z*o,Y=t*Math.cos(I),B=Math.sqrt(t*t-Y*Y),b=0;x===0&&a===0?b=.5/e:x===n&&l===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){let K=F/e,U=s+K*r;d.x=-B*Math.cos(U),d.y=Y,d.z=B*Math.sin(U),m.push(d.x,d.y,d.z),f.copy(d).normalize(),R.push(f.x,f.y,f.z),g.push(K+b,1-z),C.push(c++)}h.push(C)}for(let x=0;x<n;x++)for(let C=0;C<e;C++){let z=h[x][C+1],I=h[x][C],Y=h[x+1][C],B=h[x+1][C+1];(x!==0||a>0)&&p.push(z,I,B),(x!==n-1||l<Math.PI)&&p.push(I,Y,B)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(R,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new tt,p=new tt,m=new tt;for(let R=0;R<=n;R++){let g=a+R/n*o;for(let x=0;x<=s;x++){let C=x/s*r;p.x=(t+e*Math.cos(g))*Math.cos(C),p.y=(t+e*Math.cos(g))*Math.sin(C),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(C),f.y=t*Math.sin(C),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(R/n)}}for(let R=1;R<=n;R++)for(let g=1;g<=s;g++){let x=(s+1)*R+g-1,C=(s+1)*(R-1)+g-1,z=(s+1)*(R-1)+g,I=(s+1)*R+g;l.push(x,C,I),l.push(C,z,I)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var cu={clone:ts,merge:xn},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ke=class extends fi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ka=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),R=m*m,g=R*m,x=-f*g+2*f*R-f*m,C=(1+f)*g+(-1.5-2*f)*R+(-.5+f)*m+1,z=(-1-p)*g+(1.5+p)*R+.5*m,I=p*g-p*R;for(let Y=0;Y!==o;++Y)r[Y]=x*a[h+Y]+C*a[c+Y]+z*a[l+Y]+I*a[d+Y];return r}},Va=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ha=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),R=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*R+a[l+g]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let R=a[c+m],g=a[l+m],x=p*f+m*2,C=d[x],z=d[x+1],I=t*f+m*2,Y=h[I],B=h[I+1],b=Ad(n,e,C,Y,s);r[m]=hu(b,R,z,B,g)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ed(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ad(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ed(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let m=0;m!==n;++m){let R=e[d+m];if(R!==e[f+m]||R!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ta;var Ri=class extends In{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)De.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends In{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ks;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tn=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sl=new me,dh=new tt,ph=new tt,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new tt,ua=new De,Kn=new tt,mr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new tt,mh=new Nt,gh=new Nt,Pe=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends $a{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},We=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,ps=1,Rs=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Pe(ds,ps,t,e);r.layers=this.layers,this.add(r);let a=new Pe(ds,ps,t,e);a.layers=this.layers,this.add(a);let o=new Pe(ds,ps,t,e);o.layers=this.layers,this.add(o);let l=new Pe(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new Pe(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ja=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Cd=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Rd="[^"+fc.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Nd=new RegExp("^"+Pd+Id+Ld+Dd+"$"),Ud=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let e=Nd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Dl;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var _h=new me,Hn=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Ps=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _r=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Fd(n);switch(e){case ec:return i*t;case je:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Mr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case wr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case Tn:case $l:return{byteLength:1,components:1};case Ds:case jl:case Xn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Wn:case to:case fn:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hd(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let R=f[p],g=f[m];g.start<=R.start+R.count+1?R.count=Math.max(R.count,g.start+g.count-R.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,R=f.length;m<R;m++){let g=f[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Gp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:Zd,alphatest_pars_fragment:Kd,aomap_fragment:Jd,aomap_pars_fragment:$d,batching_pars_vertex:jd,batching_vertex:Qd,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:_p,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:vp,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Sp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Ep,fog_pars_vertex:Ap,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:kp,lights_physical_fragment:zp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Vp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:$p,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:ym,project_vertex:vm,dithering_fragment:Mm,dithering_pars_fragment:bm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Em,shadowmap_vertex:Am,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:zm,uv_vertex:Gm,worldpos_vertex:Vm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:Km,depth_frag:Jm,distance_vert:$m,distance_frag:jm,equirect_vert:Qm,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:x0,shadow_vert:y0,shadow_frag:v0,sprite_vert:M0,sprite_frag:b0},Pr=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Zi});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=Mn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new oe(new re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Pr(i,{minFilter:$i,generateMipmaps:t,type:Xn,colorSpace:Js,depthBuffer:e})}function Us(i,t,e){return new ti({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Ae,blending:Zi,depthTest:!1,depthWrite:!1})}function fu(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S0=256,pu=256,T0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),S0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=Mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(s),pu),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w0(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Kt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},si={basic:{uniforms:xn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:xn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:xn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:xn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:xn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new qt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:xn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:xn([Kt.points,Kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:xn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:xn([Kt.common,Kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:xn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:xn([Kt.sprite,Kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:xn([Kt.common,Kt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:xn([Kt.lights,Kt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};si.physical={uniforms:xn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ko={r:0,b:0,g:0},E0=new me,Nu=new ge;Nu.set(-1,0,0,0,1,0,0,0,1);function A0(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,p=new WeakMap,m=null;function R(Y){let B=Y.isScene===!0?Y.background:null;if(B&&B.isTexture){let b=B.mapping;(b===mi||b===Ni||b===yr||b===vr)&&Y.backgroundBlurriness>0&&B.isPMREMTexture===!1?B=g(Y):B=t.get(B)}return B}function g(Y){let B=Y.background,b=p.get(Y);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(Y,b));let F=Y.backgroundBlurriness;if(b.texture!==B||b.version!==B.pmremVersion||b.blurriness!==F){let K=B.image;if(!(K&&(B.isCubeTexture===!0?K.length===6&&K.includes(void 0)===!1:K.height>0)))return null;m===null&&(m=new _c(i)),b.renderTarget=m.fromTexture(B,F,b.renderTarget),b.texture!==B&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),B.addEventListener("dispose",b.onTextureDispose),b.texture=B),b.version=B.pmremVersion,b.blurriness=F}return b.renderTarget.texture}function x(Y){let B=!1,b=R(Y);b===null?z(a,o):b&&b.isColor&&(z(b,1),B=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?e.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(Y,B){let b=R(B);b&&b.isCubeTexture?(c===void 0&&(c=new oe(new re(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ts(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,K,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(B.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Se.getTransfer(b.colorSpace)!==Le,(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),Y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new Ge(2,2),new ti({name:"BackgroundMaterial",uniforms:ts(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.toneMapped=Se.getTransfer(b.colorSpace)!==Le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),Y.unshift(l,l.geometry,l.material,0,0,null))}function z(Y,B){Y.getRGB(ko,uc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,B,r)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(Y,B=1){a.set(Y),o=B,z(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(Y){o=Y,z(a,o)},render:x,addToRenderList:C,dispose:I}}function C0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(X,Q,J,st,V){let rt=!1,nt=d(X,st,J,Q);r!==nt&&(r=nt,c(r.object)),rt=p(X,st,J,V),rt&&m(X,st,J,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,I(X,Q,J,st),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function d(X,Q,J,st){let V=st.wireframe===!0,rt=n[Q.id];rt===void 0&&(rt={},n[Q.id]=rt);let nt=X.isInstancedMesh===!0?X.id:0,pt=rt[nt];pt===void 0&&(pt={},rt[nt]=pt);let ct=pt[J.id];ct===void 0&&(ct={},pt[J.id]=ct);let gt=ct[V];return gt===void 0&&(gt=f(l()),ct[V]=gt),gt}function f(X){let Q=[],J=[],st=[];for(let V=0;V<e;V++)Q[V]=0,J[V]=0,st[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:J,attributeDivisors:st,object:X,attributes:{},index:null}}function p(X,Q,J,st){let V=r.attributes,rt=Q.attributes,nt=0,pt=J.getAttributes();for(let ct in pt)if(pt[ct].location>=0){let Lt=V[ct],Ct=rt[ct];if(Ct===void 0&&(ct==="instanceMatrix"&&X.instanceMatrix&&(Ct=X.instanceMatrix),ct==="instanceColor"&&X.instanceColor&&(Ct=X.instanceColor)),Lt===void 0||Lt.attribute!==Ct||Ct&&Lt.data!==Ct.data)return!0;nt++}return r.attributesNum!==nt||r.index!==st}function m(X,Q,J,st){let V={},rt=Q.attributes,nt=0,pt=J.getAttributes();for(let ct in pt)if(pt[ct].location>=0){let Lt=rt[ct];Lt===void 0&&(ct==="instanceMatrix"&&X.instanceMatrix&&(Lt=X.instanceMatrix),ct==="instanceColor"&&X.instanceColor&&(Lt=X.instanceColor));let Ct={};Ct.attribute=Lt,Lt&&Lt.data&&(Ct.data=Lt.data),V[ct]=Ct,nt++}r.attributes=V,r.attributesNum=nt,r.index=st}function R(){let X=r.newAttributes;for(let Q=0,J=X.length;Q<J;Q++)X[Q]=0}function g(X){x(X,0)}function x(X,Q){let J=r.newAttributes,st=r.enabledAttributes,V=r.attributeDivisors;J[X]=1,st[X]===0&&(i.enableVertexAttribArray(X),st[X]=1),V[X]!==Q&&(i.vertexAttribDivisor(X,Q),V[X]=Q)}function C(){let X=r.newAttributes,Q=r.enabledAttributes;for(let J=0,st=Q.length;J<st;J++)Q[J]!==X[J]&&(i.disableVertexAttribArray(J),Q[J]=0)}function z(X,Q,J,st,V,rt,nt){nt===!0?i.vertexAttribIPointer(X,Q,J,V,rt):i.vertexAttribPointer(X,Q,J,st,V,rt)}function I(X,Q,J,st){R();let V=st.attributes,rt=J.getAttributes(),nt=Q.defaultAttributeValues;for(let pt in rt){let ct=rt[pt];if(ct.location>=0){let gt=V[pt];if(gt===void 0&&(pt==="instanceMatrix"&&X.instanceMatrix&&(gt=X.instanceMatrix),pt==="instanceColor"&&X.instanceColor&&(gt=X.instanceColor)),gt!==void 0){let Lt=gt.normalized,Ct=gt.itemSize,Ot=t.get(gt);if(Ot===void 0)continue;let mt=Ot.buffer,dt=Ot.type,It=Ot.bytesPerElement,Bt=dt===i.INT||dt===i.UNSIGNED_INT||gt.gpuType===to;if(gt.isInterleavedBufferAttribute){let At=gt.data,Ft=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Jt=gt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let yt=0;yt<ct.locationSize;yt++)x(ct.location+yt,At.meshPerAttribute);X.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let yt=0;yt<ct.locationSize;yt++)g(ct.location+yt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let yt=0;yt<ct.locationSize;yt++)z(ct.location+yt,Ct/ct.locationSize,dt,Lt,Ft*It,(Jt+Ct/ct.locationSize*yt)*It,Bt)}else{if(gt.isInstancedBufferAttribute){for(let At=0;At<ct.locationSize;At++)x(ct.location+At,gt.meshPerAttribute);X.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let At=0;At<ct.locationSize;At++)g(ct.location+At);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let At=0;At<ct.locationSize;At++)z(ct.location+At,Ct/ct.locationSize,dt,Lt,Ct*It,Ct/ct.locationSize*At*It,Bt)}}else if(nt!==void 0){let Lt=nt[pt];if(Lt!==void 0)switch(Lt.length){case 2:i.vertexAttrib2fv(ct.location,Lt);break;case 3:i.vertexAttrib3fv(ct.location,Lt);break;case 4:i.vertexAttrib4fv(ct.location,Lt);break;default:i.vertexAttrib1fv(ct.location,Lt)}}}}C()}function Y(){K();for(let X in n){let Q=n[X];for(let J in Q){let st=Q[J];for(let V in st){let rt=st[V];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete st[V]}}delete n[X]}}function B(X){if(n[X.id]===void 0)return;let Q=n[X.id];for(let J in Q){let st=Q[J];for(let V in st){let rt=st[V];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete st[V]}}delete n[X.id]}function b(X){for(let Q in n){let J=n[Q];for(let st in J){let V=J[st];if(V[X.id]===void 0)continue;let rt=V[X.id];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete V[X.id]}}}function F(X){for(let Q in n){let J=n[Q],st=X.isInstancedMesh===!0?X.id:0,V=J[st];if(V!==void 0){for(let rt in V){let nt=V[rt];for(let pt in nt)h(nt[pt].object),delete nt[pt];delete V[rt]}delete J[st],Object.keys(J).length===0&&delete n[Q]}}}function K(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:K,resetDefaultState:U,dispose:Y,releaseStatesOfGeometry:B,releaseStatesOfObject:F,releaseStatesOfProgram:b,initAttributes:R,enableAttribute:g,disableUnusedAttributes:C}}function R0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let F=b===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Tn&&b!==fn&&!F&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Y=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:R,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:C,maxVaryings:z,maxFragmentUniforms:I,maxSamples:Y,samples:B}}function I0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,R=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let C=r?0:n,z=C*4,I=x.clippingState||null;l.value=I,I=h(m,f,z,p);for(let Y=0;Y!==z;++Y)I[Y]=e[Y];x.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,m){let R=d!==null?d.length:0,g=null;if(R!==0){if(g=l.value,m!==!0||g===null){let x=p+R*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<x)&&(g=new Float32Array(x));for(let z=0,I=p;z!==R;++z,I+=4)a.copy(d[z]).applyMatrix4(C,o),a.normal.toArray(g,I),g[I+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,g}}var mu=256,L0=3,D0=20,Uu=256,Fu=16,N0=3,U0=new tt,F0=new qt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=U0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,R=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(t.background=l.getClearColor(F0));let g=new Rs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=R,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,Ar(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Ni?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-L0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=B0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-N0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function O0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function B0(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function k0(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function z0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===yr||p===vr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let R=new Pr(m.height);return R.fromEquirectangularTexture(i,f),t.set(f,R),f.addEventListener("dispose",c),o(R.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===yr||p===vr,R=p===mi||p===Ni;if(m||R){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let C=f.image;return m&&C&&C.height>0||R&&C&&l(C)?(n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===yr?f.mapping=mi:p===vr&&(f.mapping=Ni),f}function l(f){let p=0,m=6;for(let R=0;R<m;R++)f[R]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function G0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function V0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let R=r.get(m);R&&(t.remove(R),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),e.memory.geometries++),R}function h(m){let R=m.attributes;for(let g in R)t.update(R[g],i.ARRAY_BUFFER)}function d(m){let R=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let C=R!==null?R.count:g.count-1,z=g.count>=65535?Es:ws,I=new z(Math.ceil(C/3)*6,1),Y=I.array;if(R!==null){let b=R.array;x=R.version;for(let F=0,K=0;F<C;F+=3){let U=b[F+0],X=b[F+1],Q=b[F+2];Y[K++]=U,Y[K++]=X,Y[K++]=X,Y[K++]=Q,Y[K++]=Q,Y[K++]=U}}else{x=g.version;for(let b=0,F=0;b<C;b+=3){let K=b+0,U=b+1,X=b+2;Y[F++]=K,Y[F++]=U,Y[F++]=U,Y[F++]=X,Y[F++]=X,Y[F++]=K}}I.version=x;let B=r.get(m);B&&t.remove(B),r.set(m,I)}function f(m){let R=r.get(m);if(R){let g=m.index;g!==null&&R.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let R=s[m].deref();R!==void 0&&l(R)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function H0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let R=0;for(let g=0;g<p;g++)R+=f[g];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function W0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X0(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let K=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",K)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],z=0;p===!0&&(z=1),m===!0&&(z=2),R===!0&&(z=3);let I=o.attributes.position.count*z,Y=1;I>t.maxTextureSize&&(Y=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let B=new Float32Array(I*Y*4*d),b=new Qs(B,I,Y,d);b.type=fn,b.needsUpdate=!0;let F=z*4;for(let U=0;U<d;U++){let X=g[U],Q=x[U],J=C[U],st=I*Y*4*U;for(let V=0;V<X.count;V++){let rt=V*F;p===!0&&(s.fromBufferAttribute(X,V),B[st+rt+0]=s.x,B[st+rt+1]=s.y,B[st+rt+2]=s.z,B[st+rt+3]=0),m===!0&&(s.fromBufferAttribute(Q,V),B[st+rt+4]=s.x,B[st+rt+5]=s.y,B[st+rt+6]=s.z,B[st+rt+7]=0),R===!0&&(s.fromBufferAttribute(J,V),B[st+rt+8]=s.x,B[st+rt+9]=s.y,B[st+rt+10]=s.z,B[st+rt+11]=J.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new Nt(I,Y)},n.set(o,f),o.addEventListener("dispose",K)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let R=0;R<c.length;R++)p+=c[R];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function q0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Y0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Z0(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,d),p=new gr(-1,1,1,-1,0,1),m=null,R=null,g=!1,x,C=null,z=[],I=!1,Y=performance.now();this.setSize=function(B,b){a.setSize(B,b),o!==null&&o.setSize(B,b),l!==null&&l.setSize(B,b);for(let F=0;F<z.length;F++){let K=z[F];K.setSize&&K.setSize(B,b)}},this.setEffects=function(B){z=B,I=z.length>0&&z[0].isRenderPass===!0;let b=a.width,F=a.height;z.length>0&&o===null&&(o=new Cn(b,F,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(b,F,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let K=s===!0&&z.some(U=>U.needsDepthTexture===!0);K!==(a.depthTexture!==null)&&(K===!0&&c===null&&(c=new pi(b,F),r===!0&&(c.format=ni,c.type=ji)),a.dispose(),a.depthTexture=K?c:null,a.resolveDepthBuffer=K,a.storeMultisampledDepthBuffer=K);for(let U=0;U<z.length;U++){let X=z[U];X.setSize&&X.setSize(b,F),K&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(B,b){if(g||B.toneMapping===ei&&z.length===0)return!1;if(C=b,b!==null){let F=b.width,K=b.height;(a.width!==F||a.height!==K)&&this.setSize(F,K)}return I===!1&&B.setRenderTarget(a),x=B.toneMapping,B.toneMapping=ei,!0},this.hasRenderPass=function(){return I},this.end=function(B){B.toneMapping=x,g=!0;let b=performance.now(),F=(b-Y)/1e3;Y=b;let K=a,U=o;for(let X=0;X<z.length;X++){let Q=z[X];Q.enabled!==!1&&(Q.render(B,U,K,F),Q.needsSwap!==!1&&(K=U,U=U===o?l:o))}if(m!==B.outputColorSpace||R!==B.toneMapping){m=B.outputColorSpace,R=B.toneMapping,d.defines={},Se.getTransfer(m)===Le&&(d.defines.SRGB_TRANSFER="");let X=Y0[R];X&&(d.defines[X]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=K.texture,B.setRenderTarget(C),B.render(f,p),C=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ou=new bn,Bu=new pi(1,1),ku=new nr(1),zu=new Qs,Gu=new Aa,Vu=new er,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),ln(e,n)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),ln(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),ln(e,n)}}function ng(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,e.setTexture2D(t||r,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,e.setTextureCube(t||r,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function pg(i){switch(i){case 5126:return K0;case 35664:return J0;case 35665:return $0;case 35666:return j0;case 35674:return Q0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(i,t){i.uniform1fv(this.addr,t)}function gg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function xg(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Sg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function wg(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function Ag(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Rg(i,t){i.uniform4uiv(this.addr,t)}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function Lg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function Ng(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return yg;case 35675:return vg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function Ug(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(e,c===void 0?new xc(o,i,t):new yc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new vc(o),Mu(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fg=37297,Og=0;function Bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Su=new ge;function kg(i){Se._getMatrix(Su,Se.workingColorSpace,i);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bg(i.getShaderSource(t),o)}else return r}function zg(i,t){let e=kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Vg(i,t){let e=Gg[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new tt;function Hg(){Se.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Xg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Yg,Zg)}function Zg(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Kg,Jg)}function Jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $g={[xr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function jg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qg={[Ni]:"ENVMAP_MODE_REFRACTION"};function t_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function n_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e_[i.combine]||"ENVMAP_BLENDING_NONE"}function i_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t_(e),d=n_(e),f=Wg(e),p=Xg(r),m=s.createProgram(),R,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),R.length>0&&(R+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(R=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?xe.tonemapping_pars_fragment:"",e.toneMapping!==ei?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,zg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=wu(a,e),a=Eu(a,e),o=Mc(o),o=wu(o,e),o=Eu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,R=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let C=x+R+a,z=x+g+o,I=bu(s,s.VERTEX_SHADER,C),Y=bu(s,s.FRAGMENT_SHADER,z);s.attachShader(m,I),s.attachShader(m,Y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(U){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(m)||"",Q=s.getShaderInfoLog(I)||"",J=s.getShaderInfoLog(Y)||"",st=X.trim(),V=Q.trim(),rt=J.trim(),nt=!0,pt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,I,Y);else{let ct=Tu(s,I,"vertex"),gt=Tu(s,Y,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+st+`
`+ct+`
`+gt)}else st!==""?ce("WebGLProgram: Program Info Log:",st):(V===""||rt==="")&&(pt=!1);pt&&(U.diagnostics={runnable:nt,programLog:st,vertexShader:{log:V,prefix:R},fragmentShader:{log:rt,prefix:g}})}s.deleteShader(I),s.deleteShader(Y),b=new Ns(s,m),F=qg(s,m)}let b;this.getUniforms=function(){return b===void 0&&B(this),b};let F;this.getAttributes=function(){return F===void 0&&B(this),F};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(m,Fg)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=Y,this}var s_=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function r_(i){return i===Ui||i===wr||i===Er}function a_(i,t,e,n,s,r){let a=new bs,o=new bc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,F,K,U,X,Q){let J=U.fog,st=X.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,nt=t.get(b.envMap||V,rt),pt=f[b.type],ct=n.precision;b.precision!==null&&(ct=n.getMaxPrecision(b.precision),ct!==b.precision&&ce("WebGLProgram.getParameters:",b.precision,"not supported, using",ct,"instead."));let gt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Lt=gt!==void 0?gt.length:0,Ct=0;st.morphAttributes.position!==void 0&&(Ct=1),st.morphAttributes.normal!==void 0&&(Ct=2),st.morphAttributes.color!==void 0&&(Ct=3);let Ot,mt,dt,It;if(pt){let N=si[pt];Ot=N.vertexShader,mt=N.fragmentShader}else{Ot=b.vertexShader,mt=b.fragmentShader;let N=o.getVertexShaderStage(b),lt=o.getFragmentShaderStage(b);o.update(b,N,lt),dt=N.id,It=lt.id}let Bt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Ft=X.isInstancedMesh===!0,Jt=X.isBatchedMesh===!0,yt=!!b.map,kt=!!b.matcap,ie=!!nt,ut=ie&&nt.isPMREMTexture===!0,bt=!!b.aoMap,wt=!!b.lightMap,Et=!!b.bumpMap&&b.wireframe===!1,St=!!b.normalMap,Ut=!!b.displacementMap,Dt=!!b.emissiveMap,$t=!!b.metalnessMap,Zt=!!b.roughnessMap,Vt=b.anisotropy>0,j=b.clearcoat>0,fe=b.diffuseRoughness>0,zt=b.dispersion>0,te=b.retroreflectivity>0,Pt=b.iridescence>0,Qt=b.sheen>0,Gt=b.transmission>0,Ht=Vt&&!!b.anisotropyMap,W=j&&!!b.clearcoatMap,S=j&&!!b.clearcoatNormalMap,it=j&&!!b.clearcoatRoughnessMap,ft=fe&&!!b.diffuseRoughnessMap,y=Pt&&!!b.iridescenceMap,k=Pt&&!!b.iridescenceThicknessMap,H=Qt&&!!b.sheenColorMap,w=Qt&&!!b.sheenRoughnessMap,M=!!b.specularMap,E=!!b.specularColorMap,O=!!b.specularIntensityMap,u=Gt&&!!b.transmissionMap,v=Gt&&!!b.thicknessMap,P=!!b.gradientMap,_=!!b.alphaMap,A=b.alphaTest>0,q=!!b.alphaHash,Z=!!b.extensions,T=ei;b.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(T=i.toneMapping);let L=ut?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,$={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:Ot,fragmentShader:mt,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:It,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:ct,batching:Jt,batchingColor:Jt&&X._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&X.instanceColor!==null,instancingMorph:Ft&&X.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:kt,envMap:ie,envMapMode:ie&&nt.mapping,envMapPMREM:ut,envMapMaxLod:ut?L.length-1:null,envMapSize:ut?L[0].width:null,aoMap:bt,lightMap:wt,bumpMap:Et,normalMap:St,displacementMap:Ut,emissiveMap:Dt,normalMapObjectSpace:St&&b.normalMapType===Wh,normalMapTangentSpace:St&&b.normalMapType===Oo,packedNormalMap:St&&b.normalMapType===Oo&&r_(b.normalMap.format),metalnessMap:$t,roughnessMap:Zt,anisotropy:Vt,anisotropyMap:Ht,clearcoat:j,clearcoatMap:W,clearcoatNormalMap:S,clearcoatRoughnessMap:it,diffuseRoughness:fe,diffuseRoughnessMap:ft,dispersion:zt,retroreflection:te,iridescence:Pt,iridescenceMap:y,iridescenceThicknessMap:k,sheen:Qt,sheenColorMap:H,sheenRoughnessMap:w,specularMap:M,specularColorMap:E,specularIntensityMap:O,transmission:Gt,transmissionMap:u,thicknessMap:v,gradientMap:P,opaque:b.transparent===!1&&b.blending===Ls&&b.alphaToCoverage===!1,alphaMap:_,alphaTest:A,alphaHash:q,combine:b.combine,mapUv:yt&&p(b.map.channel),aoMapUv:bt&&p(b.aoMap.channel),lightMapUv:wt&&p(b.lightMap.channel),bumpMapUv:Et&&p(b.bumpMap.channel),normalMapUv:St&&p(b.normalMap.channel),displacementMapUv:Ut&&p(b.displacementMap.channel),emissiveMapUv:Dt&&p(b.emissiveMap.channel),metalnessMapUv:$t&&p(b.metalnessMap.channel),roughnessMapUv:Zt&&p(b.roughnessMap.channel),anisotropyMapUv:Ht&&p(b.anisotropyMap.channel),clearcoatMapUv:W&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:y&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:k&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:H&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:w&&p(b.sheenRoughnessMap.channel),specularMapUv:M&&p(b.specularMap.channel),specularColorMapUv:E&&p(b.specularColorMap.channel),specularIntensityMapUv:O&&p(b.specularIntensityMap.channel),transmissionMapUv:u&&p(b.transmissionMap.channel),thicknessMapUv:v&&p(b.thicknessMap.channel),alphaMapUv:_&&p(b.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(St||Vt),vertexNormals:!!st.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!st.attributes.uv&&(yt||_),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||st.attributes.normal===void 0&&St===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:st.attributes.position!==void 0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Ct,numSunLights:F.sun.length,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numSunLightShadows:F.sunShadowMap.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(N=>N.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:T,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Le,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&Se.getTransfer(b.emissiveMap.colorSpace)===Le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qe,flipSided:b.side===Ae,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Z&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&b.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function R(b){let F=[];if(b.shaderID?F.push(b.shaderID):(F.push(b.customVertexShaderID),F.push(b.customFragmentShaderID)),b.defines!==void 0)for(let K in b.defines)F.push(K),F.push(b.defines[K]);return b.isRawShaderMaterial===!1&&(g(F,b),x(F,b)),F.push(b.customProgramCacheKey),F.join()}function g(b,F){b.push(F.precision),b.push(F.outputColorSpace),b.push(F.envMapMode),b.push(F.envMapPMREM),b.push(F.envMapMaxLod),b.push(F.envMapSize),b.push(F.mapUv),b.push(F.alphaMapUv),b.push(F.lightMapUv),b.push(F.aoMapUv),b.push(F.bumpMapUv),b.push(F.normalMapUv),b.push(F.displacementMapUv),b.push(F.emissiveMapUv),b.push(F.metalnessMapUv),b.push(F.roughnessMapUv),b.push(F.anisotropyMapUv),b.push(F.clearcoatMapUv),b.push(F.clearcoatNormalMapUv),b.push(F.clearcoatRoughnessMapUv),b.push(F.diffuseRoughnessMapUv),b.push(F.iridescenceMapUv),b.push(F.iridescenceThicknessMapUv),b.push(F.sheenColorMapUv),b.push(F.sheenRoughnessMapUv),b.push(F.specularMapUv),b.push(F.specularColorMapUv),b.push(F.specularIntensityMapUv),b.push(F.transmissionMapUv),b.push(F.thicknessMapUv),b.push(F.combine),b.push(F.fogExp2),b.push(F.sizeAttenuation),b.push(F.morphTargetsCount),b.push(F.numSunLights),b.push(F.numDirLights),b.push(F.numPointLights),b.push(F.numSpotLights),b.push(F.numSpotLightMaps),b.push(F.numHemiLights),b.push(F.numRectAreaLights),b.push(F.numSunLightShadows),b.push(F.numDirLightShadows),b.push(F.numPointLightShadows),b.push(F.numSpotLightShadows),b.push(F.numSpotLightShadowsWithMaps),b.push(F.numLightProbeGrids),b.push(F.shadowMapType),b.push(F.toneMapping),b.push(F.numClippingPlanes),b.push(F.numClipIntersection),b.push(F.depthPacking)}function x(b,F){a.disableAll(),F.instancing&&a.enable(0),F.instancingColor&&a.enable(1),F.instancingMorph&&a.enable(2),F.matcap&&a.enable(3),F.envMap&&a.enable(4),F.normalMapObjectSpace&&a.enable(5),F.normalMapTangentSpace&&a.enable(6),F.clearcoat&&a.enable(7),F.iridescence&&a.enable(8),F.alphaTest&&a.enable(9),F.vertexColors&&a.enable(10),F.vertexAlphas&&a.enable(11),F.vertexUv1s&&a.enable(12),F.vertexUv2s&&a.enable(13),F.vertexUv3s&&a.enable(14),F.vertexTangents&&a.enable(15),F.anisotropy&&a.enable(16),F.alphaHash&&a.enable(17),F.batching&&a.enable(18),F.dispersion&&a.enable(19),F.retroreflection&&a.enable(24),F.diffuseRoughness&&a.enable(25),F.batchingColor&&a.enable(20),F.gradientMap&&a.enable(21),F.packedNormalMap&&a.enable(22),F.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),F.fog&&a.enable(0),F.useFog&&a.enable(1),F.flatShading&&a.enable(2),F.logarithmicDepthBuffer&&a.enable(3),F.reversedDepthBuffer&&a.enable(4),F.skinning&&a.enable(5),F.morphTargets&&a.enable(6),F.morphNormals&&a.enable(7),F.morphColors&&a.enable(8),F.premultipliedAlpha&&a.enable(9),F.shadowMapEnabled&&a.enable(10),F.doubleSided&&a.enable(11),F.flipSided&&a.enable(12),F.useDepthPacking&&a.enable(13),F.dithering&&a.enable(14),F.transmission&&a.enable(15),F.sheen&&a.enable(16),F.opaque&&a.enable(17),F.pointsUvs&&a.enable(18),F.decodeVideoTexture&&a.enable(19),F.decodeVideoTextureEmissive&&a.enable(20),F.alphaToCoverage&&a.enable(21),F.numLightProbeGrids>0&&a.enable(22),F.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function C(b){let F=f[b.type],K;if(F){let U=si[F];K=cu.clone(U.uniforms)}else K=b.uniforms;return K}function z(b,F){let K=h.get(F);return K!==void 0?++K.usedTimes:(K=new i_(i,F,b,s),c.push(K),h.set(F,K)),K}function I(b){if(--b.usedTimes===0){let F=c.indexOf(b);c[F]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function Y(b){o.remove(b)}function B(){o.dispose()}return{getParameters:m,getProgramCacheKey:R,getUniforms:C,acquireProgram:z,releaseProgram:I,releaseShaderCache:Y,programs:c,dispose:B}}function o_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,R,g,x){let C=i[t];return C===void 0?(C={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:R,renderOrder:f.renderOrder,z:g,group:x},i[t]=C):(C.id=f.id,C.object=f,C.geometry=p,C.material=m,C.materialVariant=a(f),C.groupOrder=R,C.renderOrder=f.renderOrder,C.z=g,C.group=x),t++,C}function l(f,p,m,R,g,x,C){C.reversedDepth===!0&&(g=-g);let z=o(f,p,m,R,g,x);m.transmission>0?n.push(z):m.transparent===!0?s.push(z):e.push(z)}function c(f,p,m,R,g,x){let C=o(f,p,m,R,g,x);m.transmission>0?n.unshift(C):m.transparent===!0?s.unshift(C):e.unshift(C)}function h(f,p){e.length>1&&e.sort(f||l_),n.length>1&&n.sort(p||Ru),s.length>1&&s.sort(p||Ru)}function d(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function c_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new qt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function u_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f_=0;function d_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p_(i){let t=new h_,e=u_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new me,a=new me;function o(c){let h=0,d=0,f=0,p=0,m=0,R=0,g=0,x=0,C=0,z=0,I=0,Y=0,B=0,b=0,F=0,K=0;c.sort(d_);for(let X=0,Q=c.length;X<Q;X++){let J=c[X],st=J.color,V=J.intensity,rt=J.distance,nt=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===Ui?nt=J.shadow.map.texture:nt=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)h+=st.r*V,d+=st.g*V,f+=st.b*V;else if(J.isSunLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let ct=J.shadow,gt=e.get(J);gt.shadowIntensity=ct.intensity,gt.shadowBias=ct.bias,gt.shadowNormalBias=ct.normalBias,gt.shadowRadius=ct.radius,gt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[m]=gt,n.sunShadowMap[m]=nt;let Lt=ct.getViewportCount();for(let Ct=0;Ct<Lt;Ct++)n.sunShadowMatrix[R+Ct]=ct.getMatrix(Ct),n.sunShadowCascade[R+Ct]=ct._cascadeData[Ct];R+=Lt,m++}n.sun[p]=pt,p++}else if(J.isDirectionalLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let ct=J.shadow,gt=e.get(J);gt.shadowIntensity=ct.intensity,gt.shadowBias=ct.bias,gt.shadowNormalBias=ct.normalBias,gt.shadowRadius=ct.radius,gt.shadowMapSize=ct.mapSize,n.directionalShadow[g]=gt,n.directionalShadowMap[g]=nt,n.directionalShadowMatrix[g]=J.shadow.matrix,Y++}n.directional[g]=pt,g++}else if(J.isSpotLight){let pt=t.get(J);pt.position.setFromMatrixPosition(J.matrixWorld),pt.color.copy(st).multiplyScalar(V),pt.distance=rt,pt.coneCos=Math.cos(J.angle),pt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),pt.decay=J.decay,n.spot[C]=pt;let ct=J.shadow;if(J.map&&(n.spotLightMap[F]=J.map,F++,ct.updateMatrices(J),J.castShadow&&K++),n.spotLightMatrix[C]=ct.matrix,J.castShadow){let gt=e.get(J);gt.shadowIntensity=ct.intensity,gt.shadowBias=ct.bias,gt.shadowNormalBias=ct.normalBias,gt.shadowRadius=ct.radius,gt.shadowMapSize=ct.mapSize,n.spotShadow[C]=gt,n.spotShadowMap[C]=nt,b++}C++}else if(J.isRectAreaLight){let pt=t.get(J);pt.color.copy(st).multiplyScalar(V),pt.halfWidth.set(J.width*.5,0,0),pt.halfHeight.set(0,J.height*.5,0),n.rectArea[z]=pt,z++}else if(J.isPointLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),pt.distance=J.distance,pt.decay=J.decay,J.castShadow){let ct=J.shadow,gt=e.get(J);gt.shadowIntensity=ct.intensity,gt.shadowBias=ct.bias,gt.shadowNormalBias=ct.normalBias,gt.shadowRadius=ct.radius,gt.shadowMapSize=ct.mapSize,gt.shadowCameraNear=ct.camera.near,gt.shadowCameraFar=ct.camera.far,n.pointShadow[x]=gt,n.pointShadowMap[x]=nt,n.pointShadowMatrix[x]=J.shadow.matrix,B++}n.point[x]=pt,x++}else if(J.isHemisphereLight){let pt=t.get(J);pt.skyColor.copy(J.color).multiplyScalar(V),pt.groundColor.copy(J.groundColor).multiplyScalar(V),n.hemi[I]=pt,I++}}z>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==x||U.spotLength!==C||U.rectAreaLength!==z||U.hemiLength!==I||U.numSunShadows!==m||U.numDirectionalShadows!==Y||U.numPointShadows!==B||U.numSpotShadows!==b||U.numSpotMaps!==F)&&(n.sun.length=p,n.directional.length=g,n.spot.length=C,n.rectArea.length=z,n.point.length=x,n.hemi.length=I,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=Y,n.directionalShadowMap.length=Y,n.directionalShadowMatrix.length=Y,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+F-K,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=K,U.sunLength=p,U.directionalLength=g,U.pointLength=x,U.spotLength=C,U.rectAreaLength=z,U.hemiLength=I,U.numSunShadows=m,U.numDirectionalShadows=Y,U.numPointShadows=B,U.numSpotShadows=b,U.numSpotMaps=F,n.version=f_++)}function l(c,h){let d=0,f=0,p=0,m=0,R=0,g=0,x=h.matrixWorldInverse;for(let C=0,z=c.length;C<z;C++){let I=c[C];if(I.isSunLight){let Y=n.sun[d];Y.direction.setFromMatrixPosition(I.matrixWorld),Y.direction.transformDirection(x),d++}else if(I.isDirectionalLight){let Y=n.directional[f];Y.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),Y.direction.sub(s),Y.direction.transformDirection(x),f++}else if(I.isSpotLight){let Y=n.spot[m];Y.position.setFromMatrixPosition(I.matrixWorld),Y.position.applyMatrix4(x),Y.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),Y.direction.sub(s),Y.direction.transformDirection(x),m++}else if(I.isRectAreaLight){let Y=n.rectArea[R];Y.position.setFromMatrixPosition(I.matrixWorld),Y.position.applyMatrix4(x),a.identity(),r.copy(I.matrixWorld),r.premultiply(x),a.extractRotation(r),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),Y.halfWidth.applyMatrix4(a),Y.halfHeight.applyMatrix4(a),R++}else if(I.isPointLight){let Y=n.point[p];Y.position.setFromMatrixPosition(I.matrixWorld),Y.position.applyMatrix4(x),p++}else if(I.isHemisphereLight){let Y=n.hemi[g];Y.direction.setFromMatrixPosition(I.matrixWorld),Y.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new p_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,x_=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],y_=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Lu=new me,Cr=new tt,gc=new tt;function v_(i,t,e){let n=new Ti,s=new Nt,r=new Nt,a=new Oe,o=new ka,l=new za,c={},h=e.maxTextureSize,d={[Di]:Ae,[Ae]:Di,[qe]:qe},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:g_,fragmentShader:__}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nn;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let x=this.type;this.render=function(B,b,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||B.length===0)return;this.type===Mh&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let K=i.getRenderTarget(),U=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Zi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let J=x!==this.type;J&&b.traverse(function(st){st.material&&(Array.isArray(st.material)?st.material.forEach(V=>V.needsUpdate=!0):st.material.needsUpdate=!0)});for(let st=0,V=B.length;st<V;st++){let rt=B[st],nt=rt.shadow;if(nt===void 0){ce("WebGLShadowMap:",rt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let pt=nt.getFrameExtents();s.multiply(pt),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,nt.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=ct,nt.map===null||J===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===Is){if(rt.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new Cn(s.x,s.y,{format:Ui,type:Xn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),nt.map.texture.name=rt.name+".shadowMap",nt.map.depthTexture=new pi(s.x,s.y,fn),nt.map.depthTexture.name=rt.name+".shadowMapDepth",nt.map.depthTexture.format=Qn,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ze,nt.map.depthTexture.magFilter=Ze}else rt.isPointLight?(nt.map=new Pr(s.x),nt.map.depthTexture=new nr(s.x,Wn)):(nt.map=new Cn(s.x,s.y),nt.map.depthTexture=new pi(s.x,s.y,Wn)),nt.map.depthTexture.name=rt.name+".shadowMap",nt.map.depthTexture.format=Qn,this.type===xr?(nt.map.depthTexture.compareFunction=ct?sc:ic,nt.map.depthTexture.minFilter=Mn,nt.map.depthTexture.magFilter=Mn):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ze,nt.map.depthTexture.magFilter=Ze);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==s.x||nt.map.height!==s.y)&&nt.map.setSize(s.x,s.y);let gt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();rt.isPointLight!==!0&&nt.updateMatrices(rt,F);let Lt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:F.layers;for(let Ct=0;Ct<gt;Ct++){let Ot=nt.getCamera(Ct);if(rt.isPointLight){let mt=nt.camera,dt=nt.matrix,It=rt.distance||mt.far;It!==mt.far&&(mt.far=It,mt.updateProjectionMatrix()),Cr.setFromMatrixPosition(rt.matrixWorld),mt.position.copy(Cr),gc.copy(mt.position),gc.add(x_[Ct]),mt.up.copy(y_[Ct]),mt.lookAt(gc),mt.updateMatrixWorld(),dt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Lu.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(Lu,mt.coordinateSystem,mt.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(nt.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(nt.map),i.clear());let mt=nt.getViewport(Ct);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),Q.viewport(a)}n=nt.getFrustum(Ct),I(b,F,Ot,rt,Lt,this.type)}nt.isPointLightShadow!==!0&&this.type===Is&&C(nt,F),nt.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(K,U,X)};function C(B,b){let F=t.update(R);f.defines.VSM_SAMPLES!==B.blurSamples&&(f.defines.VSM_SAMPLES=B.blurSamples,p.defines.VSM_SAMPLES=B.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),B.mapPass===null?B.mapPass=new Cn(s.x,s.y,{format:Ui,type:Xn}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),f.uniforms.shadow_pass.value=B.map.depthTexture,f.uniforms.resolution.value.set(B.map.width,B.map.height),f.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(b,null,F,f,R,null),p.uniforms.shadow_pass.value=B.mapPass.texture,p.uniforms.resolution.value.set(B.map.width,B.map.height),p.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(b,null,F,p,R,null)}function z(B,b,F,K){let U=null,X=F.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)U=X;else if(U=F.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let Q=U.uuid,J=b.uuid,st=c[Q];st===void 0&&(st={},c[Q]=st);let V=st[J];V===void 0&&(V=U.clone(),st[J]=V,b.addEventListener("dispose",Y)),U=V}if(U.visible=b.visible,U.wireframe=b.wireframe,K===Is?U.side=b.shadowSide!==null?b.shadowSide:b.side:U.side=b.shadowSide!==null?b.shadowSide:d[b.side],U.alphaMap=b.alphaMap,U.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,U.map=b.map,U.clipShadows=b.clipShadows,U.clippingPlanes=b.clippingPlanes,U.clipIntersection=b.clipIntersection,U.displacementMap=b.displacementMap,U.displacementScale=b.displacementScale,U.displacementBias=b.displacementBias,U.wireframeLinewidth=b.wireframeLinewidth,U.linewidth=b.linewidth,F.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Q=i.properties.get(U);Q.light=F}return U}function I(B,b,F,K,U,X){if(B.visible===!1)return;if(B.layers.test(U)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&X===Is)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,B.matrixWorld);let st=t.update(B),V=B.material;if(Array.isArray(V)){let rt=st.groups;for(let nt=0,pt=rt.length;nt<pt;nt++){let ct=rt[nt],gt=V[ct.materialIndex];if(gt&&gt.visible){let Lt=z(B,gt,K,X);B.onBeforeShadow(i,B,b,F,st,Lt,ct),i.renderBufferDirect(F,null,st,Lt,B,ct),B.onAfterShadow(i,B,b,F,st,Lt,ct)}}}else if(V.visible){let rt=z(B,V,K,X);B.onBeforeShadow(i,B,b,F,st,rt,null),i.renderBufferDirect(F,null,st,rt,B,null),B.onAfterShadow(i,B,b,F,st,rt,null)}}let J=B.children;for(let st=0,V=J.length;st<V;st++)I(J[st],b,F,K,U,X)}function Y(B){B.target.removeEventListener("dispose",Y);for(let F in c){let K=c[F],U=B.target.uuid;U in K&&(K[U].dispose(),delete K[U])}}}function M_(i,t){function e(){let u=!1,v=new Oe,P=null,_=new Oe(0,0,0,0);return{setMask:function(A){P!==A&&!u&&(i.colorMask(A,A,A,A),P=A)},setLocked:function(A){u=A},setClear:function(A,q,Z,T,L){L===!0&&(A*=T,q*=T,Z*=T),v.set(A,q,Z,T),_.equals(v)===!1&&(i.clearColor(A,q,Z,T),_.copy(v))},reset:function(){u=!1,P=null,_.set(-1,0,0,0)}}}function n(){let u=!1,v=!1,P=null,_=null,A=null;return{setReversed:function(q){if(v!==q){let Z=t.get("EXT_clip_control");q?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),v=q;let T=A;A=null,this.setClear(T)}},getReversed:function(){return v},setTest:function(q){q?At(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(q){P!==q&&!u&&(i.depthMask(q),P=q)},setFunc:function(q){if(v&&(q=eu[q]),_!==q){switch(q){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_=q}},setLocked:function(q){u=q},setClear:function(q){A!==q&&(A=q,v&&(q=1-q),i.clearDepth(q))},reset:function(){u=!1,P=null,_=null,A=null,v=!1}}}function s(){let u=!1,v=null,P=null,_=null,A=null,q=null,Z=null,T=null,L=null;return{setTest:function($){u||($?At(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function($){v!==$&&!u&&(i.stencilMask($),v=$)},setFunc:function($,N,lt){(P!==$||_!==N||A!==lt)&&(i.stencilFunc($,N,lt),P=$,_=N,A=lt)},setOp:function($,N,lt){(q!==$||Z!==N||T!==lt)&&(i.stencilOp($,N,lt),q=$,Z=N,T=lt)},setLocked:function($){u=$},setClear:function($){L!==$&&(i.clearStencil($),L=$)},reset:function(){u=!1,v=null,P=null,_=null,A=null,q=null,Z=null,T=null,L=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,m=[],R=null,g=!1,x=null,C=null,z=null,I=null,Y=null,B=null,b=null,F=new qt(0,0,0),K=0,U=!1,X=null,Q=null,J=null,st=null,V=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,pt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),nt=pt>=1):ct.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),nt=pt>=2);let gt=null,Lt={},Ct=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),mt=new Oe().fromArray(Ct),dt=new Oe().fromArray(Ot);function It(u,v,P,_){let A=new Uint8Array(4),q=i.createTexture();i.bindTexture(u,q),i.texParameteri(u,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(u,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<P;Z++)u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY?i.texImage3D(v,0,i.RGBA,1,1,_,0,i.RGBA,i.UNSIGNED_BYTE,A):i.texImage2D(v+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,A);return q}let Bt={};Bt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(i.DEPTH_TEST),a.setFunc(_s),St(!1),Ut(Fl),At(i.CULL_FACE),wt(Zi);function At(u){h[u]!==!0&&(i.enable(u),h[u]=!0)}function Ft(u){h[u]!==!1&&(i.disable(u),h[u]=!1)}function Jt(u,v){return u===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===v&&f[i.READ_FRAMEBUFFER]===v?!1:(i.bindFramebuffer(i.FRAMEBUFFER,v),f[i.DRAW_FRAMEBUFFER]=v,f[i.READ_FRAMEBUFFER]=v,!0):f[u]===v?!1:(i.bindFramebuffer(u,v),f[u]=v,!0)}function yt(u){return u===i.FRAMEBUFFER&&(u=i.DRAW_FRAMEBUFFER),f[u]||null}function kt(u,v){let P=m,_=!1;if(u){P=p.get(v),P===void 0&&(P=[],p.set(v,P));let A=u.textures;if(P.length!==A.length||P[0]!==i.COLOR_ATTACHMENT0){for(let q=0,Z=A.length;q<Z;q++)P[q]=i.COLOR_ATTACHMENT0+q;P.length=A.length,_=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,_=!0);_&&i.drawBuffers(P)}function ie(u){return R!==u?(i.useProgram(u),R=u,!0):!1}let ut={[Ji]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ut[wh]=i.MIN,ut[Eh]=i.MAX;let bt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(u,v,P,_,A,q,Z,T,L,$){if(u===Zi){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(At(i.BLEND),g=!0),u!==bh){if(u!==x||$!==U){if((C!==Ji||Y!==Ji)&&(i.blendEquation(i.FUNC_ADD),C=Ji,Y=Ji),$)switch(u){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",u);break}else switch(u){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",u);break}z=null,I=null,B=null,b=null,F.set(0,0,0),K=0,x=u,U=$}return}A=A||v,q=q||P,Z=Z||_,(v!==C||A!==Y)&&(i.blendEquationSeparate(ut[v],ut[A]),C=v,Y=A),(P!==z||_!==I||q!==B||Z!==b)&&(i.blendFuncSeparate(bt[P],bt[_],bt[q],bt[Z]),z=P,I=_,B=q,b=Z),(T.equals(F)===!1||L!==K)&&(i.blendColor(T.r,T.g,T.b,L),F.copy(T),K=L),x=u,U=!1}function Et(u,v){u.side===qe?Ft(i.CULL_FACE):At(i.CULL_FACE);let P=u.side===Ae;v&&(P=!P),St(P),u.blending===Ls&&u.transparent===!1?wt(Zi):wt(u.blending,u.blendEquation,u.blendSrc,u.blendDst,u.blendEquationAlpha,u.blendSrcAlpha,u.blendDstAlpha,u.blendColor,u.blendAlpha,u.premultipliedAlpha),a.setFunc(u.depthFunc),a.setTest(u.depthTest),a.setMask(u.depthWrite),r.setMask(u.colorWrite);let _=u.stencilWrite;o.setTest(_),_&&(o.setMask(u.stencilWriteMask),o.setFunc(u.stencilFunc,u.stencilRef,u.stencilFuncMask),o.setOp(u.stencilFail,u.stencilZFail,u.stencilZPass)),$t(u.polygonOffset,u.polygonOffsetFactor,u.polygonOffsetUnits),u.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(u){X!==u&&(u?i.frontFace(i.CW):i.frontFace(i.CCW),X=u)}function Ut(u){u!==yh?(At(i.CULL_FACE),u!==Q&&(u===Fl?i.cullFace(i.BACK):u===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),Q=u}function Dt(u){u!==J&&(nt&&i.lineWidth(u),J=u)}function $t(u,v,P){u?(At(i.POLYGON_OFFSET_FILL),(st!==v||V!==P)&&(st=v,V=P,a.getReversed()&&(v=-v,P=-P),i.polygonOffset(v,P))):Ft(i.POLYGON_OFFSET_FILL)}function Zt(u){u?At(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Vt(u){u===void 0&&(u=i.TEXTURE0+rt-1),gt!==u&&(i.activeTexture(u),gt=u)}function j(u,v,P){P===void 0&&(gt===null?P=i.TEXTURE0+rt-1:P=gt);let _=Lt[P];_===void 0&&(_={type:void 0,texture:void 0},Lt[P]=_),(_.type!==u||_.texture!==v)&&(gt!==P&&(i.activeTexture(P),gt=P),i.bindTexture(u,v||Bt[u]),_.type=u,_.texture=v)}function fe(){let u=Lt[gt];u!==void 0&&u.type!==void 0&&(i.bindTexture(u.type,null),u.type=void 0,u.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(u){he("WebGLState:",u)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(u){he("WebGLState:",u)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(u){he("WebGLState:",u)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(u){he("WebGLState:",u)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(u){he("WebGLState:",u)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(u){he("WebGLState:",u)}}function W(){try{i.texStorage2D(...arguments)}catch(u){he("WebGLState:",u)}}function S(){try{i.texStorage3D(...arguments)}catch(u){he("WebGLState:",u)}}function it(){try{i.texImage2D(...arguments)}catch(u){he("WebGLState:",u)}}function ft(){try{i.texImage3D(...arguments)}catch(u){he("WebGLState:",u)}}function y(u){return d[u]!==void 0?d[u]:i.getParameter(u)}function k(u,v){d[u]!==v&&(i.pixelStorei(u,v),d[u]=v)}function H(u){mt.equals(u)===!1&&(i.scissor(u.x,u.y,u.z,u.w),mt.copy(u))}function w(u){dt.equals(u)===!1&&(i.viewport(u.x,u.y,u.z,u.w),dt.copy(u))}function M(u,v){let P=c.get(v);P===void 0&&(P=new WeakMap,c.set(v,P));let _=P.get(u);_===void 0&&(_=i.getUniformBlockIndex(v,u.name),i.uniformBlockBinding(v,_,_),P.set(u,_))}function E(u,v,P){let A=c.get(v).get(u);l[A]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,A,P),l[A]=P)}function O(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},gt=null,Lt={},f={},l={},p=new WeakMap,m=[],R=null,g=!1,x=null,C=null,z=null,I=null,Y=null,B=null,b=null,F=new qt(0,0,0),K=0,U=!1,X=null,Q=null,J=null,st=null,V=null,mt.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Ft,bindFramebuffer:Jt,getBoundFramebuffer:yt,drawBuffers:kt,useProgram:ie,setBlending:wt,setMaterial:Et,setFlipSided:St,setCullFace:Ut,setLineWidth:Dt,setPolygonOffset:$t,setScissorTest:Zt,activeTexture:Vt,bindTexture:j,unbindTexture:fe,compressedTexImage2D:zt,compressedTexImage3D:te,texImage2D:it,texImage3D:ft,pixelStorei:k,getParameter:y,updateUBOMapping:M,uniformBlockBinding:E,texStorage2D:W,texStorage3D:S,texSubImage2D:Pt,texSubImage3D:Qt,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Ht,scissor:H,viewport:w,reset:O}}function b_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,R=new FinalizationRegistry(W=>m.delete(W)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(W,S){return g?new OffscreenCanvas(W,S):js("canvas")}function C(W,S,it){let ft=1,y=Ht(W);if((y.width>it||y.height>it)&&(ft=it/Math.max(y.width,y.height)),ft<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let k=Math.floor(ft*y.width),H=Math.floor(ft*y.height);f===void 0&&(f=x(k,H));let w=S?x(k,H):f;return w.width=k,w.height=H,w.getContext("2d").drawImage(W,0,0,k,H),ce("WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+k+"x"+H+")."),w}else return"data"in W&&ce("WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),W;return W}function z(W){return W.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function I(W){i.generateMipmap(W)}function Y(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(W,S,it,ft,y,k=!1){if(W!==null){if(i[W]!==void 0)return i[W];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let H;ft&&(H=t.get("EXT_texture_norm16"),H||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let w=S;if(S===i.RED&&(it===i.FLOAT&&(w=i.R32F),it===i.HALF_FLOAT&&(w=i.R16F),it===i.UNSIGNED_BYTE&&(w=i.R8),it===i.UNSIGNED_SHORT&&H&&(w=H.R16_EXT),it===i.SHORT&&H&&(w=H.R16_SNORM_EXT)),S===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(w=i.R8UI),it===i.UNSIGNED_SHORT&&(w=i.R16UI),it===i.UNSIGNED_INT&&(w=i.R32UI),it===i.BYTE&&(w=i.R8I),it===i.SHORT&&(w=i.R16I),it===i.INT&&(w=i.R32I)),S===i.RG&&(it===i.FLOAT&&(w=i.RG32F),it===i.HALF_FLOAT&&(w=i.RG16F),it===i.UNSIGNED_BYTE&&(w=i.RG8),it===i.UNSIGNED_SHORT&&H&&(w=H.RG16_EXT),it===i.SHORT&&H&&(w=H.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(w=i.RG8UI),it===i.UNSIGNED_SHORT&&(w=i.RG16UI),it===i.UNSIGNED_INT&&(w=i.RG32UI),it===i.BYTE&&(w=i.RG8I),it===i.SHORT&&(w=i.RG16I),it===i.INT&&(w=i.RG32I)),S===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(w=i.RGB8UI),it===i.UNSIGNED_SHORT&&(w=i.RGB16UI),it===i.UNSIGNED_INT&&(w=i.RGB32UI),it===i.BYTE&&(w=i.RGB8I),it===i.SHORT&&(w=i.RGB16I),it===i.INT&&(w=i.RGB32I)),S===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),it===i.UNSIGNED_INT&&(w=i.RGBA32UI),it===i.BYTE&&(w=i.RGBA8I),it===i.SHORT&&(w=i.RGBA16I),it===i.INT&&(w=i.RGBA32I)),S===i.RGB&&(it===i.UNSIGNED_SHORT&&H&&(w=H.RGB16_EXT),it===i.SHORT&&H&&(w=H.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),S===i.RGBA){let M=k?$s:Se.getTransfer(y);it===i.FLOAT&&(w=i.RGBA32F),it===i.HALF_FLOAT&&(w=i.RGBA16F),it===i.UNSIGNED_BYTE&&(w=M===Le?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&H&&(w=H.RGBA16_EXT),it===i.SHORT&&H&&(w=H.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function b(W,S){let it;return W?S===null||S===Wn||S===ji?it=i.DEPTH24_STENCIL8:S===fn?it=i.DEPTH32F_STENCIL8:S===Ds&&(it=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===ji?it=i.DEPTH_COMPONENT24:S===fn?it=i.DEPTH_COMPONENT32F:S===Ds&&(it=i.DEPTH_COMPONENT16),it}function F(W,S){return z(W)===!0||W.isFramebufferTexture&&W.minFilter!==Ze&&W.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?S.mipmaps.length:1}function K(W){let S=new WeakRef(W);n.get(W).__ref=S,m.add(S),R.register(W,S,S)}function U(W){let S=n.get(W).__ref;S!==void 0&&(m.delete(S),R.unregister(S))}function X(W){J(W.target)}function Q(W){st(W.target)}function J(W){W.removeEventListener("dispose",X),U(W),rt(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&d.delete(W)}function st(W){W.removeEventListener("dispose",Q),U(W),pt(W)}function V(){for(let W of m){let S=W.deref();S!==void 0&&(S.isRenderTarget===!0?st(S):J(S))}m.clear(),d.clear()}function rt(W){let S=n.get(W);if(S.__webglInit===void 0)return;let it=W.source,ft=p.get(it);if(ft){let y=ft[S.__cacheKey];y.usedTimes--,y.usedTimes===0&&nt(W),Object.keys(ft).length===0&&p.delete(it)}n.remove(W)}function nt(W){let S=n.get(W);i.deleteTexture(S.__webglTexture);let it=W.source,ft=p.get(it);delete ft[S.__cacheKey],a.memory.textures--}function pt(W){let S=n.get(W);S.__depthDisposeCallback&&S.__depthDisposeCallback();let it=W.depthTexture;if(it&&it.renderTarget===W&&J(it),W.isWebGLCubeRenderTarget)for(let y=0;y<6;y++){if(Array.isArray(S.__webglFramebuffer[y]))for(let k=0;k<S.__webglFramebuffer[y].length;k++)i.deleteFramebuffer(S.__webglFramebuffer[y][k]);else i.deleteFramebuffer(S.__webglFramebuffer[y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[y])}else{if(Array.isArray(S.__webglFramebuffer))for(let y=0;y<S.__webglFramebuffer.length;y++)i.deleteFramebuffer(S.__webglFramebuffer[y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let y=0;y<S.__webglColorRenderbuffer.length;y++)S.__webglColorRenderbuffer[y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ft=W.textures;for(let y=0,k=ft.length;y<k;y++){let H=n.get(ft[y]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(ft[y])}n.remove(W)}let ct=0;function gt(){ct=0}function Lt(){return ct}function Ct(W){ct=W}function Ot(){let W=ct;return W>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,W}function mt(W){let S=[];return S.push(W.wrapS),S.push(W.wrapT),S.push(W.wrapR||0),S.push(W.magFilter),S.push(W.minFilter),S.push(W.anisotropy),S.push(W.internalFormat),S.push(W.format),S.push(W.type),S.push(W.generateMipmaps),S.push(W.mipmapsAutoUpdate),S.push(W.premultiplyAlpha),S.push(W.flipY),S.push(W.unpackAlignment),S.push(W.colorSpace),S.join()}function dt(W,S){let it=n.get(W);if(W.isVideoTexture&&Qt(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&it.__version!==W.version){let ft=W.image;if(ft===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(it,W,S);return}}else W.isExternalTexture&&(it.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+S)}function It(W,S){let it=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&it.__version!==W.version){wt(it,W,S);return}else W.isExternalTexture&&(it.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+S)}function Bt(W,S){let it=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&it.__version!==W.version){wt(it,W,S);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+S)}function At(W,S){let it=n.get(W);if(W.version>0&&it.__version!==W.version){Et(it,W,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+S)}let Ft={[ba]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Jt={[Ze]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},yt={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function kt(W,S){let it=S.magFilter,ft=S.minFilter;if(S.type===fn&&S.format!==Qn&&S.format!==ni&&t.has("OES_texture_float_linear")===!1&&((it!==Ze||ft!==Ze&&ft!==Qa)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=Ze,ft=ft!==Ze&&ft!==Mn&&S.mipmaps.length>0?Qa:Ze),i.texParameteri(W,i.TEXTURE_WRAP_S,Ft[S.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,Ft[S.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,Ft[S.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,Jt[it]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,Jt[ft]),S.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Jl&&S.minFilter!==$i||S.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(W,S){let it=!1;W.__webglInit===void 0&&(W.__webglInit=!0,S.addEventListener("dispose",X),K(S));let ft=S.source,y=p.get(ft);y===void 0&&(y={},p.set(ft,y));let k=mt(S);if(k!==W.__cacheKey){y[k]===void 0&&(y[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),y[k].usedTimes++;let H=y[W.__cacheKey];H!==void 0&&(y[W.__cacheKey].usedTimes--,H.usedTimes===0&&nt(S)),W.__cacheKey=k,W.__webglTexture=y[k].texture}return it}function ut(W,S,it){return Math.floor(Math.floor(W/it)/S)}function bt(W,S,it,ft){let k=W.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,it,ft,S.data);else{k.sort((O,u)=>O.start-u.start);let H=0;for(let O=1;O<k.length;O++){let u=k[H],v=k[O],P=u.start+u.count,_=ut(v.start,S.width,4),A=ut(u.start,S.width,4);v.start<=P+1&&_===A&&ut(v.start+v.count-1,S.width,4)===_?u.count=Math.max(u.count,v.start+v.count-u.start):(++H,k[H]=v)}k.length=H+1;let w=e.getParameter(i.UNPACK_ROW_LENGTH),M=e.getParameter(i.UNPACK_SKIP_PIXELS),E=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,u=k.length;O<u;O++){let v=k[O],P=Math.floor(v.start/4),_=Math.ceil(v.count/4),A=P%S.width,q=Math.floor(P/S.width),Z=_,T=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,A),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,A,q,Z,T,it,ft,S.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,w),e.pixelStorei(i.UNPACK_SKIP_PIXELS,M),e.pixelStorei(i.UNPACK_SKIP_ROWS,E)}}function wt(W,S,it){let ft=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ft=i.TEXTURE_3D);let y=ie(W,S),k=S.source;e.bindTexture(ft,W.__webglTexture,i.TEXTURE0+it);let H=n.get(k);if(k.version!==H.__version||y===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let T=Se.getPrimaries(Se.workingColorSpace),L=S.colorSpace===gi?null:Se.getPrimaries(S.colorSpace),$=S.colorSpace===gi||T===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let M=C(S.image,!1,s.maxTextureSize);M=Gt(S,M);let E=r.convert(S.format,S.colorSpace),O=r.convert(S.type),u=B(S.internalFormat,E,O,S.normalized,S.colorSpace,S.isVideoTexture);kt(ft,S);let v,P=S.mipmaps,_=S.isVideoTexture!==!0,A=H.__version===void 0||y===!0,q=k.dataReady,Z=F(S,M);if(S.isDepthTexture)u=b(S.format===ni,S.type),A&&(_?e.texStorage2D(i.TEXTURE_2D,1,u,M.width,M.height):e.texImage2D(i.TEXTURE_2D,0,u,M.width,M.height,0,E,O,null));else if(S.isDataTexture)if(P.length>0){_&&A&&e.texStorage2D(i.TEXTURE_2D,Z,u,P[0].width,P[0].height);for(let T=0,L=P.length;T<L;T++)v=P[T],_?q&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,E,O,v.data):e.texImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,E,O,v.data);S.generateMipmaps=!1}else _?(A&&e.texStorage2D(i.TEXTURE_2D,Z,u,M.width,M.height),q&&bt(S,M,E,O)):e.texImage2D(i.TEXTURE_2D,0,u,M.width,M.height,0,E,O,M.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_&&A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,u,P[0].width,P[0].height,M.depth);for(let T=0,L=P.length;T<L;T++)if(v=P[T],S.format!==Ln)if(E!==null)if(_){if(q)if(S.layerUpdates.size>0){let $=pc(v.width,v.height,S.format,S.type);for(let N of S.layerUpdates){let lt=v.data.subarray(N*$/v.data.BYTES_PER_ELEMENT,(N+1)*$/v.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,N,v.width,v.height,1,E,lt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,v.width,v.height,M.depth,E,v.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,T,u,v.width,v.height,M.depth,0,v.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,v.width,v.height,M.depth,E,O,v.data):e.texImage3D(i.TEXTURE_2D_ARRAY,T,u,v.width,v.height,M.depth,0,E,O,v.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_&&A&&e.texStorage2D(i.TEXTURE_2D,Z,u,P[0].width,P[0].height);for(let T=0,L=P.length;T<L;T++)v=P[T],S.format!==Ln?E!==null?_?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,E,v.data):e.compressedTexImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,v.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?q&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,E,O,v.data):e.texImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,E,O,v.data)}else if(S.isDataArrayTexture)if(_){if(A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,u,M.width,M.height,M.depth),q)if(S.layerUpdates.size>0){let T=pc(M.width,M.height,S.format,S.type);for(let L of S.layerUpdates){let $=M.data.subarray(L*T/M.data.BYTES_PER_ELEMENT,(L+1)*T/M.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,L,M.width,M.height,1,E,O,$)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,E,O,M.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,u,M.width,M.height,M.depth,0,E,O,M.data);else if(S.isData3DTexture)_?(A&&e.texStorage3D(i.TEXTURE_3D,Z,u,M.width,M.height,M.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,E,O,M.data)):e.texImage3D(i.TEXTURE_3D,0,u,M.width,M.height,M.depth,0,E,O,M.data);else if(S.isFramebufferTexture){if(A)if(_)e.texStorage2D(i.TEXTURE_2D,Z,u,M.width,M.height);else{let T=M.width,L=M.height;for(let $=0;$<Z;$++)e.texImage2D(i.TEXTURE_2D,$,u,T,L,0,E,O,null),T>>=1,L>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let T=i.canvas;if(T.getAttribute("content")!=="drawable"&&T.setAttribute("content","drawable"),M.hasAttribute("drawable")||M.setAttribute("drawable",""),M.parentNode!==T){T.appendChild(M),d.add(S),T.onpaint=lt=>{let et=lt.changedElements;for(let at of d)et.includes(at.image)&&(at.needsUpdate=!0)},T.requestPaint();return}let L;try{L=T.getElementImageDefaultSize(M)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;T.requestPaint();return}let $=Math.ceil(L.width),N=Math.ceil(L.height);if($===0||N===0)return;(A||W.__width!==$||W.__height!==N)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$,N,0,i.RGBA,i.UNSIGNED_BYTE,null),W.__width=$,W.__height=N),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,M,{width:$,height:N}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(_&&A){let T=Ht(P[0]);e.texStorage2D(i.TEXTURE_2D,Z,u,T.width,T.height)}for(let T=0,L=P.length;T<L;T++)v=P[T],_?q&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,E,O,v):e.texImage2D(i.TEXTURE_2D,T,u,E,O,v);S.generateMipmaps=!1}else if(_){if(A){let T=Ht(M);e.texStorage2D(i.TEXTURE_2D,Z,u,T.width,T.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,E,O,M)}else e.texImage2D(i.TEXTURE_2D,0,u,E,O,M);z(S)&&S.mipmapsAutoUpdate===!0&&I(ft),H.__version=k.version,S.onUpdate&&S.onUpdate(S)}W.__version=S.version}function Et(W,S,it){if(S.image.length!==6)return;let ft=ie(W,S),y=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+it);let k=n.get(y);if(y.version!==k.__version||ft===!0){e.activeTexture(i.TEXTURE0+it);let H=Se.getPrimaries(Se.workingColorSpace),w=S.colorSpace===gi?null:Se.getPrimaries(S.colorSpace),M=S.colorSpace===gi||H===w?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let E=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,u=[];for(let N=0;N<6;N++)!E&&!O?u[N]=C(S.image[N],!0,s.maxCubemapSize):u[N]=O?S.image[N].image:S.image[N],u[N]=Gt(S,u[N]);let v=u[0],P=r.convert(S.format,S.colorSpace),_=r.convert(S.type),A=B(S.internalFormat,P,_,S.normalized,S.colorSpace),q=S.isVideoTexture!==!0,Z=k.__version===void 0||ft===!0,T=y.dataReady,L=F(S,v);kt(i.TEXTURE_CUBE_MAP,S);let $;if(S.isDepthTexture){if(A=b(S.format===ni,S.type),Z)if(q)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,A,v.width,v.height);else for(let N=0;N<6;N++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,A,v.width,v.height,0,P,_,null)}else if(E){q&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,L,A,v.width,v.height);for(let N=0;N<6;N++){$=u[N].mipmaps;for(let lt=0;lt<$.length;lt++){let et=$[lt];S.format!==Ln?P!==null?q?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt,0,0,et.width,et.height,P,et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt,A,et.width,et.height,0,et.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt,0,0,et.width,et.height,P,_,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt,A,et.width,et.height,0,P,_,et.data)}}}else{if($=S.mipmaps,q&&Z){$.length>0&&L++;let N=Ht(u[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,L,A,N.width,N.height)}for(let N=0;N<6;N++)if(O){q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,u[N].width,u[N].height,P,_,u[N].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,A,u[N].width,u[N].height,0,P,_,u[N].data);for(let lt=0;lt<$.length;lt++){let at=$[lt].image[N].image;q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt+1,0,0,at.width,at.height,P,_,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt+1,A,at.width,at.height,0,P,_,at.data)}}else{q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,P,_,u[N]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,A,P,_,u[N]);for(let lt=0;lt<$.length;lt++){let et=$[lt];q?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt+1,0,0,P,_,et.image[N]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt+1,A,P,_,et.image[N])}}}z(S)&&S.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),k.__version=y.version,S.onUpdate&&S.onUpdate(S)}W.__version=S.version}function St(W,S,it,ft,y,k){let H=r.convert(it.format,it.colorSpace),w=r.convert(it.type),M=B(it.internalFormat,H,w,it.normalized,it.colorSpace),E=n.get(S),O=n.get(it);if(O.__renderTarget=S,!E.__hasExternalTextures){let u=Math.max(1,S.width>>k),v=Math.max(1,S.height>>k);y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?e.texImage3D(y,k,M,u,v,S.depth,0,H,w,null):e.texImage2D(y,k,M,u,v,0,H,w,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,y,O.__webglTexture,0,te(S)):(y===i.TEXTURE_2D||y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,y,O.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(W,S,it){if(i.bindRenderbuffer(i.RENDERBUFFER,W),S.depthBuffer){let ft=S.depthTexture,y=ft&&ft.isDepthTexture?ft.type:null,k=b(S.stencilBuffer,y),H=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(S),k,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(S),k,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,k,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,W)}else{let ft=S.textures;for(let y=0;y<ft.length;y++){let k=ft[y],H=r.convert(k.format,k.colorSpace),w=r.convert(k.type),M=B(k.internalFormat,H,w,k.normalized,k.colorSpace);Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(S),M,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(S),M,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,M,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(W,S,it){let ft=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let y=n.get(S.depthTexture);y.__renderTarget=S;let k=ft?S.depthTexture.image[0]:S.depthTexture.image;(!y.__webglTexture||k.width!==S.width||k.height!==S.height)&&(k.width=S.width,k.height=S.height,S.depthTexture.needsUpdate=!0),ft?At(S.depthTexture,0):dt(S.depthTexture,0);let H=y.__webglTexture,w=te(S),M=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,E=S.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Qn)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,M,H,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,E,M,H,0);else if(S.depthTexture.format===ni)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,M,H,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,E,M,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(W){let S=n.get(W),it=W.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==W.depthTexture){let ft=W.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ft){let y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ft.removeEventListener("dispose",y)};ft.addEventListener("dispose",y),S.__depthDisposeCallback=y}S.__boundDepthTexture=ft}if(W.depthTexture&&!S.__autoAllocateDepthBuffer)if(it)for(let ft=0;ft<6;ft++)Dt(S.__webglFramebuffer[ft],W,ft);else W.texture.mipmaps.length>0?Dt(S.__webglFramebuffer[0],W,0):Dt(S.__webglFramebuffer,W,0);else if(it){S.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ft]),S.__webglDepthbuffer[ft]===void 0)S.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ut(S.__webglDepthbuffer[ft],W,!1);else{let y=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,y,i.RENDERBUFFER,k)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ut(S.__webglDepthbuffer,W,!1);else{let y=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,y,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(W,S,it){let ft=n.get(W);S!==void 0&&St(ft.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&$t(W)}function Vt(W){let S=W.texture,it=n.get(W),ft=n.get(S);W.addEventListener("dispose",Q),K(W);let y=W.textures,k=W.isWebGLCubeRenderTarget===!0,H=y.length>1;if(H||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=S.version,a.memory.textures++),k){it.__webglFramebuffer=[];for(let w=0;w<6;w++)if(S.mipmaps.length>0){it.__webglFramebuffer[w]=[];for(let M=0;M<S.mipmaps.length;M++)it.__webglFramebuffer[w][M]=i.createFramebuffer()}else it.__webglFramebuffer[w]=i.createFramebuffer()}else{if(S.mipmaps.length>0){it.__webglFramebuffer=[];for(let w=0;w<S.mipmaps.length;w++)it.__webglFramebuffer[w]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(H)for(let w=0,M=y.length;w<M;w++){let E=n.get(y[w]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),a.memory.textures++)}if(W.samples>0&&Pt(W)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let w=0;w<y.length;w++){let M=y[w];it.__webglColorRenderbuffer[w]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[w]);let E=r.convert(M.format,M.colorSpace),O=r.convert(M.type),u=B(M.internalFormat,E,O,M.normalized,M.colorSpace,W.isXRRenderTarget===!0),v=te(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,v,u,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+w,i.RENDERBUFFER,it.__webglColorRenderbuffer[w])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(it.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),kt(i.TEXTURE_CUBE_MAP,S);for(let w=0;w<6;w++)if(S.mipmaps.length>0)for(let M=0;M<S.mipmaps.length;M++)St(it.__webglFramebuffer[w][M],W,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,M);else St(it.__webglFramebuffer[w],W,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);z(S)?I(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(H){for(let w=0,M=y.length;w<M;w++){let E=y[w],O=n.get(E),u=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(u=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(u,O.__webglTexture),kt(u,E),St(it.__webglFramebuffer,W,E,i.COLOR_ATTACHMENT0+w,u,0),z(E)&&I(u)}e.unbindTexture()}else{let w=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(w=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,ft.__webglTexture),kt(w,S),S.mipmaps.length>0)for(let M=0;M<S.mipmaps.length;M++)St(it.__webglFramebuffer[M],W,S,i.COLOR_ATTACHMENT0,w,M);else St(it.__webglFramebuffer,W,S,i.COLOR_ATTACHMENT0,w,0);z(S)?I(w):S.mipmaps.length>0&&i.texParameteri(w,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&$t(W)}function j(W){let S=W.textures;for(let it=0,ft=S.length;it<ft;it++){let y=S[it];if(z(y)&&y.mipmapsAutoUpdate===!0){let k=Y(W),H=n.get(y).__webglTexture;e.bindTexture(k,H),I(k),e.unbindTexture()}}}let fe=[];function zt(W){if(W.samples>0){if(Pt(W)===!1){let S=W.textures,it=W.width,ft=W.height,y=i.COLOR_BUFFER_BIT,k=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(W),w=S.length>1;if(w)for(let E=0;E<S.length;E++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let E=0;E<S.length;E++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(y|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(y|=i.STENCIL_BUFFER_BIT)),w){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[E]);let O=n.get(S[E]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,it,ft,0,0,it,ft,y,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+E),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&fe.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w)for(let E=0;E<S.length;E++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,H.__webglColorRenderbuffer[E]);let O=n.get(S[E]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let S=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function te(W){return Math.min(s.maxSamples,W.samples)}function Pt(W){let S=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qt(W){let S=a.render.frame;h.get(W)!==S&&(h.set(W,S),W.update())}function Gt(W,S){let it=W.colorSpace,ft=W.format,y=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||it!==Js&&it!==gi&&(Se.getTransfer(it)===Le?(ft!==Ln||y!==Tn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",it)),S}function Ht(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=gt,this.getTextureUnits=Lt,this.setTextureUnits=Ct,this.setTexture2D=dt,this.setTexture2DArray=It,this.setTexture3D=Bt,this.setTextureCube=At,this.rebindTextures=Zt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Pt,this.dispose=V}function S_(i,t){function e(n,s=gi){let r,a=Se.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===Ln)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===je)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Mr||n===br||n===Sr||n===Tr)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===wr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===bo||n===So||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:T_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,m=null,R=typeof XRWebGLBinding<"u",g=new Tc,x={},C=e.getContextAttributes(),z=null,I=null,Y=[],B=[],b=new Nt,F=null,K=null,U=new Pe;U.viewport=new Oe;let X=new Pe;X.viewport=new Oe;let Q=[U,X],J=new ja,st=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let dt=Y[mt];return dt===void 0&&(dt=new Ss,Y[mt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(mt){let dt=Y[mt];return dt===void 0&&(dt=new Ss,Y[mt]=dt),dt.getGripSpace()},this.getHand=function(mt){let dt=Y[mt];return dt===void 0&&(dt=new Ss,Y[mt]=dt),dt.getHandSpace()};function rt(mt){let dt=B.indexOf(mt.inputSource);if(dt===-1)return;let It=Y[dt];It!==void 0&&(It.update(mt.inputSource,mt.frame,c||a),It.dispatchEvent({type:mt.type,data:mt.inputSource}))}function nt(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",pt);for(let mt=0;mt<Y.length;mt++){let dt=B[mt];dt!==null&&(B[mt]=null,Y[mt].disconnect(dt))}st=null,V=null,g.reset();for(let mt in x)delete x[mt];if(t.setRenderTarget(z),p=null,f=null,d=null,s=null,I=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(b.width,b.height,!1),K!==null){let mt=K.camera;mt.fov=K.fov,mt.zoom=K.zoom,mt.updateProjectionMatrix(),K=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){o=mt,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(mt){c=mt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&R&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(z=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",pt),C.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(b),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Bt=null,At=null;C.depth&&(At=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=C.stencil?ni:Qn,Bt=C.stencil?ji:Wn);let Ft={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new Cn(f.textureWidth,f.textureHeight,{format:Ln,type:Tn,depthTexture:new pi(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(mt){for(let dt=0;dt<mt.removed.length;dt++){let It=mt.removed[dt],Bt=B.indexOf(It);Bt>=0&&(B[Bt]=null,Y[Bt].disconnect(It))}for(let dt=0;dt<mt.added.length;dt++){let It=mt.added[dt],Bt=B.indexOf(It);if(Bt===-1){for(let Ft=0;Ft<Y.length;Ft++)if(Ft>=B.length){B.push(It),Bt=Ft;break}else if(B[Ft]===null){B[Ft]=It,Bt=Ft;break}if(Bt===-1)break}let At=Y[Bt];At&&At.connect(It)}}function ct(mt,dt){dt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(dt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let dt=mt.near,It=mt.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(It=g.depthFar)),J.near=X.near=U.near=dt,J.far=X.far=U.far=It,(st!==J.near||V!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),st=J.near,V=J.far),J.layers.mask=mt.layers.mask|6,U.layers.mask=J.layers.mask&-5,X.layers.mask=J.layers.mask&-3;let Bt=mt.parent,At=J.cameras;ct(J,Bt);for(let Ft=0;Ft<At.length;Ft++)ct(At[Ft],Bt);J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse),K===null&&mt.isPerspectiveCamera&&(K={camera:mt,fov:mt.fov,zoom:mt.zoom}),gt(mt,J,Bt)};function gt(mt,dt,It){It===null?mt.matrix.copy(dt.matrixWorld):(mt.matrix.copy(It.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(dt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(dt.projectionMatrix),mt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=vs*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(mt){l=mt,f!==null&&(f.fixedFoveation=mt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=mt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(J)},this.getCameraTexture=function(mt){return x[mt]};let Lt=null;function Ct(mt,dt){if(h=dt.getViewerPose(c||a),m=dt,h!==null){let It=h.views;p!==null&&(t.setRenderTargetFramebuffer(I,p.framebuffer),t.setRenderTarget(I));let Bt=!1;It.length!==J.cameras.length&&(J.cameras.length=0,Bt=!0);for(let yt=0;yt<It.length;yt++){let kt=It[yt],ie=null;if(p!==null)ie=p.getViewport(kt);else{let bt=d.getViewSubImage(f,kt);ie=bt.viewport,yt===0&&(t.setRenderTargetTextures(I,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(I))}let ut=Q[yt];ut===void 0&&(ut=new Pe,ut.layers.enable(yt),ut.viewport=new Oe,Q[yt]=ut),ut.matrix.fromArray(kt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(kt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ie.x,ie.y,ie.width,ie.height),yt===0&&(J.matrix.copy(ut.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Bt===!0&&J.cameras.push(ut)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){d=n.getBinding();let yt=d.getDepthInformation(It[0]);yt&&yt.isValid&&yt.texture&&g.init(yt,s.renderState)}if(At&&At.includes("camera-access")&&R){t.state.unbindTexture(),d=n.getBinding();for(let yt=0;yt<It.length;yt++){let kt=It[yt].camera;if(kt){let ie=x[kt];ie||(ie=new ir,x[kt]=ie);let ut=d.getCameraImage(kt);ie.sourceTexture=ut}}}}for(let It=0;It<Y.length;It++){let Bt=B[It],At=Y[It];Bt!==null&&At!==void 0&&At.update(Bt,dt,c||a)}Lt&&Lt(mt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Ot=new Du;Ot.setAnimationLoop(Ct),this.setAnimationLoop=function(mt){Lt=mt},this.dispose=function(){}}},E_=new me,Hu=new ge;Hu.set(-1,0,0,0,1,0,0,0,1);function A_(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,uc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,C,z,I){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,I)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),R(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,C,z):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Ae&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Ae&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let C=t.get(x),z=C.envMap,I=C.envMapRotation;z&&(g.envMap.value=z,g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(I)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hu),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,C,z){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*C,g.scale.value=z*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,C){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ae&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function R(g,x){let C=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={};function a(C,z){let I=z.program;n.uniformBlockBinding(C,I,s[C.id])}function o(C,z){let I=s[C.id];I===void 0&&(m(C),I=l(C),s[C.id]=I,C.addEventListener("dispose",g));let Y=z.program;n.updateUBOMapping(C,Y);let B=t.render.frame;r[C.id]!==B&&(c(C),r[C.id]=B)}function l(C){let z=i.createBuffer(),I=C.__size,Y=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,z),i.bufferData(i.UNIFORM_BUFFER,I,Y),i.bindBuffer(i.UNIFORM_BUFFER,null),z}function c(C){let z=s[C.id],I=C.uniforms,Y=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let B=0,b=I.length;B<b;B++){let F=I[B];if(Array.isArray(F))for(let K=0,U=F.length;K<U;K++)h(F[K],B,K,Y);else h(F,B,0,Y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,z,I,Y){if(f(C,z,I,Y)===!0){let B=C.__offset,b=C.value;if(Array.isArray(b)){let F=0;for(let K=0;K<b.length;K++){let U=b[K],X=R(U,!0);d(U,C.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}function d(C,z,I){typeof C=="number"||typeof C=="boolean"?z[I]=C:C.isMatrix3?(z[I]=C.elements[0],z[I+1]=C.elements[1],z[I+2]=C.elements[2],z[I+3]=0,z[I+4]=C.elements[3],z[I+5]=C.elements[4],z[I+6]=C.elements[5],z[I+7]=0,z[I+8]=C.elements[6],z[I+9]=C.elements[7],z[I+10]=C.elements[8],z[I+11]=0):ArrayBuffer.isView(C)?z.set(C.subarray(0,z.length-I),I):C.toArray(z,I)}function f(C,z,I,Y){let B=C.value,b=z+"_"+I;if(Array.isArray(B)){Y[b]===void 0&&(Y[b]=[]);let F=Y[b],K=!1;for(let U=0;U<B.length;U++)p(B[U],F,U)===!0&&(K=!0);return K}return p(B,Y,b)}function p(C,z,I){if(z[I]===void 0)return typeof C=="number"||typeof C=="boolean"?z[I]=C:ArrayBuffer.isView(C)?z[I]=C.slice():z[I]=C.clone(),!0;{let Y=z[I];if(typeof C=="number"||typeof C=="boolean"){if(Y!==C)return z[I]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(Y.equals(C)===!1)return Y.copy(C),!0}}return!1}function m(C){let z=C.uniforms,I=0,Y=16;for(let b=0,F=z.length;b<F;b++){let K=Array.isArray(z[b])?z[b]:[z[b]];for(let U=0,X=K.length;U<X;U++){let Q=K[U],J=Array.isArray(Q.value)?Q.value:[Q.value],st=Array.isArray(z[b])||Array.isArray(Q.value),V=I;for(let nt=0,pt=J.length;nt<pt;nt++){let ct=J[nt],gt=R(ct,st),Lt=I%Y,Ct=Lt%gt.boundary,Ot=Lt+Ct;I+=Ct,Ot!==0&&Y-Ot<gt.storage&&(I+=Y-Ot),nt===0&&(V=I),I+=gt.storage}let rt=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new rt((I-V)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=V}}let B=I%Y;return B>0&&(I+=Y-B),C.__size=I,C.__cache={},this}function R(C,z){let I={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(I.boundary=4,I.storage=4):C.isVector2?(I.boundary=8,I.storage=8):C.isVector3||C.isColor?(I.boundary=16,I.storage=12):C.isVector4?(I.boundary=16,I.storage=16):C.isMatrix3?(I.boundary=16,I.storage=48):C.isMatrix4?(I.boundary=16,I.storage=64):C.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(I.boundary=16,I.storage=C.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",C),z===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function g(C){let z=C.target;z.removeEventListener("dispose",g),i.deleteBuffer(s[z.id]),delete s[z.id],delete r[z.id]}function x(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:x}}var R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function P_(){return ii===null&&(ii=new Xe(R_,16,16,Ui,Xn),ii.name="DFG_LUT",ii.minFilter=Mn,ii.magFilter=Mn,ii.wrapS=Jn,ii.wrapT=Jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var sn=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let R=p,g=new Set([ro,so,io]),x=new Set([Tn,Wn,Ds,ji,eo,no]),C=new Uint32Array(4),z=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},Y=null,B=null,b=[],F=[],K=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,Q=null,J=null,st=null,V=null;this._outputColorSpace=Ne;let rt=0,nt=0,pt=null,ct=-1,gt=null,Lt=new Oe,Ct=new Oe,Ot=null,mt=new qt(0),dt=0,It=e.width,Bt=e.height,At=1,Ft=null,Jt=null,yt=new Oe(0,0,It,Bt),kt=new Oe(0,0,It,Bt),ie=!1,ut=new Ti,bt=new Ca,wt=!1,Et=!1,St=new me,Ut=new tt,Dt=new Oe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Vt(){return pt===null?At:1}let j=n;function fe(D,ht){return e.getContext(D,ht)}let zt,te,Pt,Qt,Gt,Ht,W,S,it,ft,y,k,H,w,M,E,O,u,v,P,_,A,q;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",L,!1),e.addEventListener("webglcontextrestored",$,!1),e.addEventListener("webglcontextcreationerror",N,!1),j===null){let ht="webgl2";if(j=fe(ht,D),j===null)throw fe(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Z()}catch(D){throw e.removeEventListener("webglcontextlost",L,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",N,!1),he("WebGLRenderer: "+D.message),D}function Z(){zt=new G0(j),zt.init(),_=new S_(j,zt),te=new P0(j,zt,t,_),Pt=new M_(j,zt),te.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),J=j.createFramebuffer(),st=j.createFramebuffer(),V=j.createFramebuffer(),Qt=new W0(j),Gt=new o_,Ht=new b_(j,zt,Pt,Gt,te,_,Qt),W=new z0(U),S=new Hd(j),A=new C0(j,S),it=new V0(j,S,Qt,A),ft=new q0(j,it,S,A,Qt),u=new X0(j,te,Ht),M=new I0(Gt),y=new a_(U,W,zt,te,A,M),k=new A_(U,Gt),H=new c_,w=new m_(zt),O=new A0(U,W,Pt,ft,m,l),E=new v_(U,ft,te),q=new C_(j,Qt,te,Pt),v=new R0(j,zt,Qt),P=new H0(j,zt,Qt),Qt.programs=y.programs,U.capabilities=te,U.extensions=zt,U.properties=Gt,U.renderLists=H,U.shadowMap=E,U.state=Pt,U.info=Qt}R!==Tn&&(K=new Z0(R,e.width,e.height,o,s,r));let T=new wc(U,j);this.xr=T,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let D=zt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=zt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(D){D===void 0||D===At||(At=D,this.setSize(It,Bt,!1))},this.getSize=function(D){return D.set(It,Bt)},this.setSize=function(D,ht,Mt=!0){if(T.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}It=D,Bt=ht,e.width=Math.floor(D*At),e.height=Math.floor(ht*At),Mt===!0&&(e.style.width=D+"px",e.style.height=ht+"px"),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,D,ht)},this.getDrawingBufferSize=function(D){return D.set(It*At,Bt*At).floor()},this.setDrawingBufferSize=function(D,ht,Mt){It=D,Bt=ht,At=Mt,e.width=Math.floor(D*Mt),e.height=Math.floor(ht*Mt),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,D,ht)},this.setEffects=function(D){if(R===Tn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let ht=0;ht<D.length;ht++)if(D[ht].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Lt)},this.getViewport=function(D){return D.copy(yt)},this.setViewport=function(D,ht,Mt,_t){D.isVector4?yt.set(D.x,D.y,D.z,D.w):yt.set(D,ht,Mt,_t),Pt.viewport(Lt.copy(yt).multiplyScalar(Vt()).round())},this.getScissor=function(D){return D.copy(kt)},this.setScissor=function(D,ht,Mt,_t){D.isVector4?kt.set(D.x,D.y,D.z,D.w):kt.set(D,ht,Mt,_t),Pt.scissor(Ct.copy(kt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(D){Pt.setScissorTest(ie=D)},this.setOpaqueSort=function(D){Ft=D},this.setTransparentSort=function(D){Jt=D},this.getClearColor=function(D){return D.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(D=!0,ht=!0,Mt=!0){let _t=0;if(D){let xt=!1;if(pt!==null){let Wt=pt.texture.format;xt=g.has(Wt)}if(xt){let Wt=pt.texture.type,ee=x.has(Wt),Xt=O.getClearColor(),jt=O.getClearAlpha(),le=Xt.r,de=Xt.g,be=Xt.b;ee?(C[0]=le,C[1]=de,C[2]=be,C[3]=jt,j.clearBufferuiv(j.COLOR,0,C)):(z[0]=le,z[1]=de,z[2]=be,z[3]=jt,j.clearBufferiv(j.COLOR,0,z))}else _t|=j.COLOR_BUFFER_BIT}ht&&(_t|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Mt&&(_t|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&j.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Q=D},this.dispose=function(){e.removeEventListener("webglcontextlost",L,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",N,!1),K!==null&&K.dispose(),O.dispose(),H.dispose(),w.dispose(),Ht.dispose(),Gt.dispose(),W.dispose(),ft.dispose(),it.dispose(),A.dispose(),q.dispose(),y.dispose(),T.dispose(),T.removeEventListener("sessionstart",Rt),T.removeEventListener("sessionend",Tt),Yt.stop()};function L(D){D.preventDefault(),oc("WebGLRenderer: Context Lost."),X=!0}function $(){oc("WebGLRenderer: Context Restored."),X=!1;let D=Qt.autoReset,ht=E.enabled,Mt=E.autoUpdate,_t=E.needsUpdate,xt=E.type;Z(),Qt.autoReset=D,E.enabled=ht,E.autoUpdate=Mt,E.needsUpdate=_t,E.type=xt}function N(D){he("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function lt(D){let ht=D.target;ht.removeEventListener("dispose",lt),et(ht)}function et(D){at(D),Gt.remove(D)}function at(D){let ht=Gt.get(D).programs;ht!==void 0&&(ht.forEach(function(Mt){y.releaseProgram(Mt)}),(D.isShaderMaterial||D.isNodeMaterial)&&y.releaseShaderCache(D))}this.renderBufferDirect=function(D,ht,Mt,_t,xt,Wt){ht===null&&(ht=$t);let ee=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,Xt=hf(D,ht,Mt,_t,xt);Pt.setMaterial(_t,ee);let jt=Mt.index,le=1;if(_t.wireframe===!0){if(jt=it.getWireframeAttribute(Mt),jt===void 0)return;le=2}let de=Mt.drawRange,be=Mt.attributes.position,se=de.start*le,ve=(de.start+de.count)*le;Wt!==null&&(se=Math.max(se,Wt.start*le),ve=Math.min(ve,(Wt.start+Wt.count)*le)),jt!==null?(se=Math.max(se,0),ve=Math.min(ve,jt.count)):be!=null&&(se=Math.max(se,0),ve=Math.min(ve,be.count));let Je=ve-se;if(Je<0||Je===1/0)return;A.setup(xt,_t,Xt,Mt,jt);let ze,Ue=v;if(jt!==null&&(ze=S.get(jt),Ue=P,Ue.setIndex(ze)),xt.isMesh)_t.wireframe===!0?(Pt.setLineWidth(_t.wireframeLinewidth*Vt()),Ue.setMode(j.LINES)):Ue.setMode(j.TRIANGLES);else if(xt.isLine){let dn=_t.linewidth;dn===void 0&&(dn=1),Pt.setLineWidth(dn*Vt()),xt.isLineSegments?Ue.setMode(j.LINES):xt.isLineLoop?Ue.setMode(j.LINE_LOOP):Ue.setMode(j.LINE_STRIP)}else xt.isPoints?Ue.setMode(j.POINTS):xt.isSprite&&Ue.setMode(j.TRIANGLES);if(xt.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let dn=xt._multiDrawStarts,ne=xt._multiDrawCounts,yn=xt._multiDrawCount,Re=jt?S.get(jt).bytesPerElement:1,Oi=Gt.get(_t).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)Oi.setValue(j,"_gl_DrawID",pn),Ue.render(dn[pn]/Re,ne[pn])}else if(xt.isInstancedMesh)Ue.renderInstances(se,Je,xt.count);else if(Mt.isInstancedBufferGeometry){let dn=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,ne=Math.min(Mt.instanceCount,dn);Ue.renderInstances(se,Je,ne)}else Ue.render(se,Je)};function G(D,ht,Mt,_t){Q!==null&&D.isNodeMaterial&&Q.setObject(_t,D),wt===!0&&M.setState(D,Mt,!1),D.transparent===!0&&D.side===qe&&D.forceSinglePass===!1?(D.side=Ae,D.needsUpdate=!0,qn(D,ht,_t),D.side=Di,D.needsUpdate=!0,qn(D,ht,_t),D.side=qe):qn(D,ht,_t)}this.compile=function(D,ht,Mt=null){Mt===null&&(Mt=D),Q!==null&&Q.renderStart(D,ht,Mt),B=w.get(Mt),B.init(ht),F.push(B),Mt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ht.layers)&&(B.pushLight(xt),xt.castShadow&&B.pushShadow(xt))}),D!==Mt&&D.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ht.layers)&&(B.pushLight(xt),xt.castShadow&&B.pushShadow(xt))}),B.setupLights(),Q!==null&&Q.updateLights(B.state.lightsArray),Et=this.localClippingEnabled,wt=M.init(this.clippingPlanes,Et),wt===!0&&M.setGlobalState(this.clippingPlanes,ht),Q!==null&&E.render(B.state.shadowsArray,Mt,ht);let _t=new Set;return D.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Wt=xt.material;if(Wt)if(Array.isArray(Wt))for(let ee=0;ee<Wt.length;ee++){let Xt=Wt[ee];G(Xt,Mt,ht,xt),_t.add(Xt)}else G(Wt,Mt,ht,xt),_t.add(Wt)}),B=F.pop(),Q!==null&&Q.renderEnd(),_t},this.compileAsync=function(D,ht,Mt=null){let _t=this.compile(D,ht,Mt);return new Promise(xt=>{function Wt(){if(_t.forEach(function(ee){let jt=Gt.get(ee).currentProgram;(jt===void 0||jt.isReady())&&_t.delete(ee)}),_t.size===0){xt(D);return}setTimeout(Wt,10)}zt.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let ot=null;function vt(D){ot&&ot(D)}function Rt(){Yt.stop()}function Tt(){Yt.start()}let Yt=new Du;Yt.setAnimationLoop(vt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(D){ot=D,T.setAnimationLoop(D),D===null?Yt.stop():Yt.start()},T.addEventListener("sessionstart",Rt),T.addEventListener("sessionend",Tt),this.render=function(D,ht){if(ht!==void 0&&ht.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Q!==null&&Q.renderStart(D,ht);let Mt=T.enabled===!0&&T.isPresenting===!0,_t=K!==null&&(pt===null||Mt)&&K.begin(U,pt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(T.cameraAutoUpdate===!0&&T.updateCamera(ht),ht=T.getCamera()),D.isScene===!0&&D.onBeforeRender(U,D,ht,pt),B=w.get(D,F.length),B.init(ht),B.state.textureUnits=Ht.getTextureUnits(),F.push(B),St.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?bt.setFromArrayCamera(ht):ut.setFromProjectionMatrix(St,Nn,ht.reversedDepth),Et=this.localClippingEnabled,wt=M.init(this.clippingPlanes,Et),Y=H.get(D,b.length),Y.init(),b.push(Y),this.info.render.frame++,T.enabled===!0&&T.isPresenting===!0){let ee=U.xr.getDepthSensingMesh();ee!==null&&ae(ee,ht,-1/0,U.sortObjects)}ae(D,ht,0,U.sortObjects),Y.finish(),Q!==null&&Q.updateLights(B.state.lightsArray),U.sortObjects===!0&&Y.sort(Ft,Jt),Zt=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,Zt&&O.addToRenderList(Y,D),this.info.autoReset===!0&&this.info.reset(),wt===!0&&M.beginShadows();let xt=B.state.shadowsArray;if(E.render(xt,D,ht),wt===!0&&M.endShadows(),(_t&&K.hasRenderPass())===!1){let ee=Y.opaque,Xt=Y.transmissive;if(B.setupLights(),ht.isArrayCamera){let jt=ht.cameras;if(Xt.length>0)for(let le=0,de=jt.length;le<de;le++){let be=jt[le];pe(ee,Xt,D,be)}Zt&&O.render(D);for(let le=0,de=jt.length;le<de;le++){let be=jt[le];we(Y,D,be,be.viewport)}}else Xt.length>0&&pe(ee,Xt,D,ht),Zt&&O.render(D),we(Y,D,ht)}pt!==null&&nt===0&&(Ht.updateMultisampleRenderTarget(pt),Ht.updateRenderTargetMipmap(pt)),_t&&K.end(U),D.isScene===!0&&D.onAfterRender(U,D,ht),A.resetDefaultState(),ct=-1,gt=null,F.pop(),F.length>0?(B=F[F.length-1],Ht.setTextureUnits(B.state.textureUnits),wt===!0&&M.setGlobalState(U.clippingPlanes,B.state.camera)):B=null,b.pop(),b.length>0?Y=b[b.length-1]:Y=null,Q!==null&&Q.renderEnd()};function ae(D,ht,Mt,_t){if(D.visible===!1)return;if(D.layers.test(ht.layers)){if(D.isGroup)Mt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ht);else if(D.isLight)B.pushLight(D),D.castShadow&&B.pushShadow(D);else if(D.isSprite){let ee=ht.isArrayCamera?bt:ut;if(!D.frustumCulled||D.intersectsFrustum(ee)){_t&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(St);let Xt=ft.update(D),jt=D.material;jt.visible&&Y.push(D,Xt,jt,Mt,Dt.z,null,ht)}}else if(D.isMesh||D.isLine||D.isPoints){let ee=ht.isArrayCamera?bt:ut;if(!D.frustumCulled||D.intersectsFrustum(ee)){let Xt=ft.update(D),jt=D.material;if(_t&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Dt.copy(Xt.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(St)),Array.isArray(jt)){let le=Xt.groups;for(let de=0,be=le.length;de<be;de++){let se=le[de],ve=jt[se.materialIndex];ve&&ve.visible&&Y.push(D,Xt,ve,Mt,Dt.z,se,ht)}}else jt.visible&&Y.push(D,Xt,jt,Mt,Dt.z,null,ht)}}}let Wt=D.children;for(let ee=0,Xt=Wt.length;ee<Xt;ee++)ae(Wt[ee],ht,Mt,_t)}function we(D,ht,Mt,_t){let{opaque:xt,transmissive:Wt,transparent:ee}=D;B.setupLightsView(Mt),wt===!0&&M.setGlobalState(U.clippingPlanes,Mt),_t&&Pt.viewport(Lt.copy(_t)),xt.length>0&&ke(xt,ht,Mt),Wt.length>0&&ke(Wt,ht,Mt),ee.length>0&&ke(ee,ht,Mt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function pe(D,ht,Mt,_t){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[_t.id]===void 0){let se=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[_t.id]=new Cn(1,1,{generateMipmaps:!0,type:se?Xn:Tn,minFilter:$i,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Wt=B.state.transmissionRenderTarget[_t.id],ee=_t.viewport||Lt;Wt.setSize(ee.z*U.transmissionResolutionScale,ee.w*U.transmissionResolutionScale);let Xt=U.getRenderTarget(),jt=U.getActiveCubeFace(),le=U.getActiveMipmapLevel();U.setRenderTarget(Wt),U.getClearColor(mt),dt=U.getClearAlpha(),dt<1&&U.setClearColor(16777215,.5),U.clear(),Zt&&O.render(Mt);let de=U.toneMapping;U.toneMapping=ei;let be=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),B.setupLightsView(_t),wt===!0&&M.setGlobalState(U.clippingPlanes,_t),ke(D,Mt,_t),Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ve=0,Je=ht.length;ve<Je;ve++){let ze=ht[ve],{object:Ue,geometry:dn,material:ne,group:yn}=ze;if(ne.side===qe&&Ue.layers.test(_t.layers)){let Re=ne.side;ne.side=Ae,ne.needsUpdate=!0,rn(Ue,Mt,_t,dn,ne,yn),ne.side=Re,ne.needsUpdate=!0,se=!0}}se===!0&&(Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt))}U.setRenderTarget(Xt,jt,le),U.setClearColor(mt,dt),be!==void 0&&(_t.viewport=be),U.toneMapping=de}function ke(D,ht,Mt){let _t=ht.isScene===!0?ht.overrideMaterial:null;for(let xt=0,Wt=D.length;xt<Wt;xt++){let ee=D[xt],{object:Xt,geometry:jt,group:le}=ee,de=ee.material;de.allowOverride===!0&&_t!==null&&(de=_t),Xt.layers.test(Mt.layers)&&rn(Xt,ht,Mt,jt,de,le)}}function rn(D,ht,Mt,_t,xt,Wt){Q!==null&&xt.isNodeMaterial&&Q.setObject(D,xt),D.onBeforeRender(U,ht,Mt,_t,xt,Wt),D.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),xt.onBeforeRender(U,ht,Mt,_t,D,Wt),xt.transparent===!0&&xt.side===qe&&xt.forceSinglePass===!1?(xt.side=Ae,xt.needsUpdate=!0,U.renderBufferDirect(Mt,ht,_t,xt,D,Wt),xt.side=Di,xt.needsUpdate=!0,U.renderBufferDirect(Mt,ht,_t,xt,D,Wt),xt.side=qe):U.renderBufferDirect(Mt,ht,_t,xt,D,Wt),D.onAfterRender(U,ht,Mt,_t,xt,Wt)}function Fi(D){let ht=0;for(let Mt of D)Mt.texture!==null&&ht++;return ht}function qn(D,ht,Mt){ht.isScene!==!0&&(ht=$t);let _t=Gt.get(D),xt=B.state.lights,Wt=B.state.shadowsArray,ee=xt.state.version,Xt=y.getParameters(D,xt.state,Wt,ht,Mt,B.state.lightProbeGridArray),jt=y.getProgramCacheKey(Xt),le=_t.programs;_t.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?ht.environment:null,_t.fog=ht.fog;let de=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;_t.envMap=W.get(D.envMap||_t.environment,de),_t.envMapRotation=_t.environment!==null&&D.envMap===null?ht.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",lt),le=new Map,_t.programs=le,_t.programVariants=new Map);let be=le.get(jt);if(be!==void 0){if(_t.currentProgram===be&&_t.lightsStateVersion===ee)return Rc(D,Xt),be}else Xt.uniforms=y.getUniforms(D),Q!==null&&D.isNodeMaterial&&Q.build(D,Mt,Xt),D.onBeforeCompile(Xt,U),be=y.acquireProgram(Xt,jt),le.set(jt,be),_t.uniforms=Xt.uniforms;let se=_t.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(se.clippingPlanes=M.uniform),Rc(D,Xt),_t.needsLights=ff(D),_t.lightsStateVersion=ee,_t.needsLights&&(se.ambientLightColor.value=xt.state.ambient,se.sunLights.value=xt.state.sun,se.sunLightShadows.value=xt.state.sunShadow,se.directionalLights.value=xt.state.directional,se.directionalLightShadows.value=xt.state.directionalShadow,se.spotLights.value=xt.state.spot,se.spotLightShadows.value=xt.state.spotShadow,se.rectAreaLights.value=xt.state.rectArea,se.ltc_1.value=xt.state.rectAreaLTC1,se.ltc_2.value=xt.state.rectAreaLTC2,se.pointLights.value=xt.state.point,se.pointLightShadows.value=xt.state.pointShadow,se.hemisphereLights.value=xt.state.hemi,se.sunShadowMatrix.value=xt.state.sunShadowMatrix,se.sunShadowCascade.value=xt.state.sunShadowCascade,se.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,se.spotLightMatrix.value=xt.state.spotLightMatrix,se.spotLightMap.value=xt.state.spotLightMap,se.pointShadowMatrix.value=xt.state.pointShadowMatrix),_t.numLightProbeGrids=Fi(B.state.lightProbeGridArray),_t.currentProgram=be,_t.uniformsList=null,be}function Os(D,ht,Mt,_t,xt){let Wt=Gt.get(D),ee=Wt.currentProgram.id+","+_t+","+xt,Xt=Wt.programVariants.get(ee);return Xt===void 0?(Xt=qn(D,ht,Mt),Wt.programVariants.set(ee,Xt)):(Wt.currentProgram=Xt,Wt.uniformsList=null,Wt.outputColorSpace=_t,Wt.toneMapping=xt),Xt}function Lr(D){if(D.uniformsList===null){let ht=D.currentProgram.getUniforms();D.uniformsList=Ns.seqWithValue(ht.seq,D.uniforms)}return D.uniformsList}function Rc(D,ht){let Mt=Gt.get(D);Mt.outputColorSpace=ht.outputColorSpace,Mt.batching=ht.batching,Mt.batchingColor=ht.batchingColor,Mt.instancing=ht.instancing,Mt.instancingColor=ht.instancingColor,Mt.instancingMorph=ht.instancingMorph,Mt.skinning=ht.skinning,Mt.morphTargets=ht.morphTargets,Mt.morphNormals=ht.morphNormals,Mt.morphColors=ht.morphColors,Mt.morphTargetsCount=ht.morphTargetsCount,Mt.numClippingPlanes=ht.numClippingPlanes,Mt.numIntersection=ht.numClipIntersection,Mt.vertexAlphas=ht.vertexAlphas,Mt.vertexTangents=ht.vertexTangents,Mt.toneMapping=ht.toneMapping}function hf(D,ht,Mt,_t,xt){ht.isScene!==!0&&(ht=$t),Ht.resetTextureUnits();let Wt=ht.fog,ee=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?ht.environment:null,Xt=pt===null?U.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Se.workingColorSpace,jt=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,le=W.get(_t.envMap||ee,jt),de=_t.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,be=!!Mt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),se=!!Mt.morphAttributes.position,ve=!!Mt.morphAttributes.normal,Je=!!Mt.morphAttributes.color,ze=ei;_t.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ze=U.toneMapping);let Ue=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,dn=Ue!==void 0?Ue.length:0,ne=Gt.get(_t),yn=B.state.lights;if(wt===!0&&(Et===!0||D!==gt)){let Ve=D===gt&&_t.id===ct;M.setState(_t,D,Ve)}let Re=!1,Oi=!1;_t.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==yn.state.version||xt.isBatchedMesh&&ne.batching===!1||!xt.isBatchedMesh&&ne.batching===!0||xt.isBatchedMesh&&ne.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&ne.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&ne.instancing===!1||!xt.isInstancedMesh&&ne.instancing===!0||xt.isSkinnedMesh&&ne.skinning===!1||!xt.isSkinnedMesh&&ne.skinning===!0||xt.isInstancedMesh&&ne.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&ne.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&ne.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&ne.instancingMorph===!1&&xt.morphTexture!==null||ne.envMap!==le||_t.fog===!0&&ne.fog!==Wt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==M.numPlanes||ne.numIntersection!==M.numIntersection)||ne.vertexAlphas!==de||ne.vertexTangents!==be||ne.morphTargets!==se||ne.morphNormals!==ve||ne.morphColors!==Je||ne.morphTargetsCount!==dn||ne.numLightProbeGrids!==Fi(B.state.lightProbeGridArray)?Re=!0:(ne.outputColorSpace!==Xt||ne.toneMapping!==ze)&&(Oi=!0):(Re=!0,ne.__version=_t.version);let pn=ne.currentProgram;(Re===!0||Oi===!0)&&(pn=Oi===!0?Os(_t,ht,xt,Xt,ze):qn(_t,ht,xt),Q&&_t.isNodeMaterial&&Q.onUpdateProgram(_t,pn,ne));let Dr=!1,xi=!1,Bi=!1,Ee=pn.getUniforms(),hn=ne.uniforms;if(Pt.useProgram(pn.program)&&(Dr=!0,xi=!0,Bi=!0),_t.id!==ct&&(ct=_t.id,xi=!0),Dr||gt!==D){Pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ee.setValue(j,"projectionMatrix",D.projectionMatrix),Ee.setValue(j,"viewMatrix",D.matrixWorldInverse);let an=Ee.map.cameraPosition;an!==void 0&&an.setValue(j,Ut.setFromMatrixPosition(D.matrixWorld)),te.logarithmicDepthBuffer&&Ee.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Ee.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),gt!==D&&(gt=D,xi=!0,Bi=!0)}if(ne.needsLights&&(yn.state.sunShadowMap.length>0&&Ee.setValue(j,"sunShadowMap",yn.state.sunShadowMap,Ht),yn.state.directionalShadowMap.length>0&&Ee.setValue(j,"directionalShadowMap",yn.state.directionalShadowMap,Ht),yn.state.spotShadowMap.length>0&&Ee.setValue(j,"spotShadowMap",yn.state.spotShadowMap,Ht),yn.state.pointShadowMap.length>0&&Ee.setValue(j,"pointShadowMap",yn.state.pointShadowMap,Ht)),xt.isSkinnedMesh){Ee.setOptional(j,xt,"bindMatrix"),Ee.setOptional(j,xt,"bindMatrixInverse");let Ve=xt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ee.setValue(j,"boneTexture",Ve.boneTexture,Ht))}xt.isBatchedMesh&&(Ee.setOptional(j,xt,"batchingTexture"),Ee.setValue(j,"batchingTexture",xt._matricesTexture,Ht),Ee.setOptional(j,xt,"batchingIdTexture"),Ee.setValue(j,"batchingIdTexture",xt._indirectTexture,Ht),Ee.setOptional(j,xt,"batchingColorTexture"),xt._colorsTexture!==null&&Ee.setValue(j,"batchingColorTexture",xt._colorsTexture,Ht));let On=Mt.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&u.update(xt,Mt,pn),(xi||ne.receiveShadow!==xt.receiveShadow)&&(ne.receiveShadow=xt.receiveShadow,Ee.setValue(j,"receiveShadow",xt.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&ht.environment!==null&&(hn.envMapIntensity.value=ht.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=P_()),xi){if(Ee.setValue(j,"toneMappingExposure",U.toneMappingExposure),ne.needsLights&&uf(hn,Bi),Wt&&_t.fog===!0&&k.refreshFogUniforms(hn,Wt),k.refreshMaterialUniforms(hn,_t,At,Bt,B.state.transmissionRenderTarget[D.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Ve=I,an=0;for(let Yn of B.state.lightProbeGridArray)Yn.texture!==null&&(Ve.textures[an]=Yn.texture,Ve.min[an]=Yn.boundingBox.min,Ve.max[an]=Yn.boundingBox.max,Ve.resolution[an]=Yn.resolution,Ve.intensity[an]=Yn.intensity,an++);for(let Yn in Ve)Ve[Yn].length=an;hn.probesSH.value=Ve.textures,hn.probesMin.value=Ve.min,hn.probesMax.value=Ve.max,hn.probesResolution.value=Ve.resolution,hn.probesIntensity.value=Ve.intensity}Ns.upload(j,Lr(ne),hn,Ht)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Ns.upload(j,Lr(ne),hn,Ht),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Ee.setValue(j,"center",xt.center),Ee.setValue(j,"modelViewMatrix",xt.modelViewMatrix),Ee.setValue(j,"normalMatrix",xt.normalMatrix),Ee.setValue(j,"modelMatrix",xt.matrixWorld),_t.uniformsGroups!==void 0){let Ve=_t.uniformsGroups;for(let an=0,Yn=Ve.length;an<Yn;an++){let Ic=Ve[an];q.update(Ic,pn),q.bind(Ic,pn)}}return pn}function uf(D,ht){D.ambientLightColor.needsUpdate=ht,D.sunLights.needsUpdate=ht,D.sunLightShadows.needsUpdate=ht,D.directionalLights.needsUpdate=ht,D.directionalLightShadows.needsUpdate=ht,D.pointLights.needsUpdate=ht,D.pointLightShadows.needsUpdate=ht,D.spotLights.needsUpdate=ht,D.spotLightShadows.needsUpdate=ht,D.rectAreaLights.needsUpdate=ht,D.hemisphereLights.needsUpdate=ht}function ff(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(D,ht,Mt){let _t=Gt.get(D);_t.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),Gt.get(D.texture).__webglTexture=ht,Gt.get(D.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:Mt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ht){let Mt=Gt.get(D);Mt.__webglFramebuffer=ht,Mt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(D,ht=0,Mt=0){pt=D,rt=ht,nt=Mt;let _t=null,xt=!1,Wt=!1;if(D){let Xt=Gt.get(D);if(Xt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(j.FRAMEBUFFER,Xt.__webglFramebuffer),Lt.copy(D.viewport),Ct.copy(D.scissor),Ot=D.scissorTest,Pt.viewport(Lt),Pt.scissor(Ct),Pt.setScissorTest(Ot),ct=-1;return}else if(Xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(D);else if(Xt.__hasExternalTextures)Ht.rebindTextures(D,Gt.get(D.texture).__webglTexture,Gt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let de=D.depthTexture;if(Xt.__boundDepthTexture!==de){if(de!==null&&Gt.has(de)&&(D.width!==de.image.width||D.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(D)}}let jt=D.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Wt=!0);let le=Gt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(le[ht])?_t=le[ht][Mt]:_t=le[ht],xt=!0):D.samples>0&&Ht.useMultisampledRTT(D)===!1?_t=Gt.get(D).__webglMultisampledFramebuffer:Array.isArray(le)?_t=le[Mt]:_t=le,Lt.copy(D.viewport),Ct.copy(D.scissor),Ot=D.scissorTest}else Lt.copy(yt).multiplyScalar(At).round(),Ct.copy(kt).multiplyScalar(At).round(),Ot=ie;if(Mt!==0&&(_t=J),Pt.bindFramebuffer(j.FRAMEBUFFER,_t)&&Pt.drawBuffers(D,_t),Pt.viewport(Lt),Pt.scissor(Ct),Pt.setScissorTest(Ot),xt){let Xt=Gt.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt.__webglTexture,Mt)}else if(Wt){let Xt=ht;for(let jt=0;jt<D.textures.length;jt++){let le=Gt.get(D.textures[jt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+jt,le.__webglTexture,Mt,Xt)}}else if(D!==null&&Mt!==0){let Xt=Gt.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Xt.__webglTexture,Mt)}ct=-1};function Pc(D){let ht=Gt.get(D);return(ht.__readFormat!==D.format||ht.__readType!==D.type)&&(ht.__readFormat=D.format,ht.__readType=D.type,ht.__formatReadable=te.textureFormatReadable(D.format),ht.__typeReadable=te.textureTypeReadable(D.type)),ht}this.readRenderTargetPixels=function(D,ht,Mt,_t,xt,Wt,ee,Xt=0){if(!(D&&D.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt){let le=Pt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,jt);try{let de=D.textures[Xt],be=de.format,se=de.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Xt);let ve=Pc(de);if(ve.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=D.width-_t&&Mt>=0&&Mt<=D.height-xt&&j.readPixels(ht,Mt,_t,xt,_.convert(be),_.convert(se),Wt)}finally{Pt.bindFramebuffer(j.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(D,ht,Mt,_t,xt,Wt,ee,Xt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt)if(ht>=0&&ht<=D.width-_t&&Mt>=0&&Mt<=D.height-xt){let le=Pt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,jt);let de=D.textures[Xt],be=de.format,se=de.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Xt);let ve=Pc(de);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Je),j.bufferData(j.PIXEL_PACK_BUFFER,Wt.byteLength,j.STREAM_READ),j.readPixels(ht,Mt,_t,xt,_.convert(be),_.convert(se),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(j.READ_FRAMEBUFFER,le);let ze=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await tu(j,ze,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Je),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Wt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Je),j.deleteSync(ze),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ht=null,Mt=0){let _t=Math.pow(2,-Mt),xt=Math.floor(D.image.width*_t),Wt=Math.floor(D.image.height*_t),ee=ht!==null?ht.x:0,Xt=ht!==null?ht.y:0;Ht.setTexture2D(D,0),Pt.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,Mt,0,0,ee,Xt,xt,Wt),Pt.unbindTexture()},this.copyTextureToTexture=function(D,ht,Mt=null,_t=null,xt=0,Wt=0){let ee,Xt,jt,le,de,be,se,ve,Je,ze=D.isCompressedTexture?D.mipmaps[Wt]:D.image;if(Mt!==null)ee=Mt.max.x-Mt.min.x,Xt=Mt.max.y-Mt.min.y,jt=Mt.isBox3?Mt.max.z-Mt.min.z:1,le=Mt.min.x,de=Mt.min.y,be=Mt.isBox3?Mt.min.z:0;else{let Ee=Math.pow(2,-xt);ee=Math.floor(D.width*Ee),Xt=Math.floor(D.height*Ee),D.isDataArrayTexture?jt=ze.depth:D.isData3DTexture?jt=Math.floor(ze.depth*Ee):jt=1,le=0,de=0,be=0}_t!==null?(se=_t.x,ve=_t.y,Je=_t.z):(se=0,ve=0,Je=0);let Ue=_.convert(ht.format),dn=_.convert(ht.type),ne;ht.isData3DTexture?(Ht.setTexture3D(ht,0),ne=j.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(Ht.setTexture2DArray(ht,0),ne=j.TEXTURE_2D_ARRAY):(Ht.setTexture2D(ht,0),ne=j.TEXTURE_2D),Pt.activeTexture(j.TEXTURE0),Pt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,ht.flipY),Pt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),Pt.pixelStorei(j.UNPACK_ALIGNMENT,ht.unpackAlignment);let yn=Pt.getParameter(j.UNPACK_ROW_LENGTH),Re=Pt.getParameter(j.UNPACK_IMAGE_HEIGHT),Oi=Pt.getParameter(j.UNPACK_SKIP_PIXELS),pn=Pt.getParameter(j.UNPACK_SKIP_ROWS),Dr=Pt.getParameter(j.UNPACK_SKIP_IMAGES);Pt.pixelStorei(j.UNPACK_ROW_LENGTH,ze.width),Pt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ze.height),Pt.pixelStorei(j.UNPACK_SKIP_PIXELS,le),Pt.pixelStorei(j.UNPACK_SKIP_ROWS,de),Pt.pixelStorei(j.UNPACK_SKIP_IMAGES,be);let xi=D.isDataArrayTexture||D.isData3DTexture,Bi=ht.isDataArrayTexture||ht.isData3DTexture;if(D.isDepthTexture){let Ee=Gt.get(D),hn=Gt.get(ht),On=Gt.get(Ee.__renderTarget),Ve=Gt.get(hn.__renderTarget);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,On.__webglFramebuffer),Pt.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let an=0;an<jt;an++)xi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,xt,be+an),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Gt.get(ht).__webglTexture,Wt,Je+an)),j.blitFramebuffer(le,de,le+ee,de+Xt,se,ve,se+ee,ve+Xt,j.DEPTH_BUFFER_BIT,j.NEAREST);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(xt!==0||D.isRenderTargetTexture||Gt.has(D)){let Ee=Gt.get(D),hn=Gt.get(ht);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,st),Pt.bindFramebuffer(j.DRAW_FRAMEBUFFER,V);for(let On=0;On<jt;On++)xi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ee.__webglTexture,xt,be+On):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ee.__webglTexture,xt),Bi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,hn.__webglTexture,Wt,Je+On):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,hn.__webglTexture,Wt),xt!==0?j.blitFramebuffer(le,de,le+ee,de+Xt,se,ve,se+ee,ve+Xt,j.COLOR_BUFFER_BIT,j.NEAREST):Bi?j.copyTexSubImage3D(ne,Wt,se,ve,Je+On,le,de,ee,Xt):j.copyTexSubImage2D(ne,Wt,se,ve,le,de,ee,Xt);Pt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Bi?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(ne,Wt,se,ve,Je,ee,Xt,jt,Ue,dn,ze.data):ht.isCompressedArrayTexture?j.compressedTexSubImage3D(ne,Wt,se,ve,Je,ze.width,ze.height,jt,Ue,ze.data):j.texSubImage3D(ne,Wt,se,ve,Je,ee,Xt,jt,Ue,dn,ze):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Wt,se,ve,ee,Xt,Ue,dn,ze.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Wt,se,ve,ze.width,ze.height,Ue,ze.data):j.texSubImage2D(j.TEXTURE_2D,Wt,se,ve,ee,Xt,Ue,dn,ze);Pt.pixelStorei(j.UNPACK_ROW_LENGTH,yn),Pt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Re),Pt.pixelStorei(j.UNPACK_SKIP_PIXELS,Oi),Pt.pixelStorei(j.UNPACK_SKIP_ROWS,pn),Pt.pixelStorei(j.UNPACK_SKIP_IMAGES,Dr),Wt===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&j.generateMipmap(ne),Pt.unbindTexture()},this.initRenderTarget=function(D){Gt.get(D).__webglFramebuffer===void 0&&Ht.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ht.setTextureCube(D,0):D.isData3DTexture?Ht.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ht.setTexture2DArray(D,0):Ht.setTexture2D(D,0),Pt.unbindTexture()},this.resetState=function(){rt=0,nt=0,pt=null,Pt.reset(),A.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Si,Xu=new vn,I_=Math.cos(70*Bo.DEG2RAD),cn=new tt,wn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,Fn=class extends _r{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new De,this._lastTargetPosition=new tt,this._quat=new De().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new tt,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new tt,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D_.bind(this),this._onPointerDown=L_.bind(this),this._onPointerUp=N_.bind(this),this._onContextMenu=G_.bind(this),this._onMouseWheel=O_.bind(this),this._onKeyDown=B_.bind(this),this._onTouchStart=k_.bind(this),this._onTouchMove=z_.bind(this),this._onMouseDown=U_.bind(this),this._onMouseMove=F_.bind(this),this._interceptControlDown=V_.bind(this),this._interceptControlUp=H_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=cn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new tt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new tt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<I_?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function L_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function D_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function N_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function U_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ie.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Ac)}function F_(i){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function O_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function B_(i){this.enabled!==!1&&this._handleKeyDown(i)}function k_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(i),this.state=Ie.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(i),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ie.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Ac)}function z_(i){switch(this._trackPointer(i),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ie.NONE}}function G_(i){this.enabled!==!1&&i.preventDefault()}function V_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new qt("#4a4a5c"),W_=new qt("#FFE45C");function Ku(i){let t=i.kanvas,e=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,d=c;l.setPixelRatio(d);let f=new Qe;f.background=new qt(Yu);let p=new Pe(32,1,.1,400),m=new Fn(p,t);m.maxPolarAngle=1.35,m.minDistance=3,m.maxDistance=120,m.zoomToCursor=!0,f.add(new tn(16777215,5921408,2));let R=new We(16777215,1.9);R.position.set(-6,14,9),f.add(R);let g=new tt,x=1/1e3,C=n.map(N=>{let lt=[];return N.d.split("M").slice(1).forEach(et=>{let at=et.match(/-?\d+(\.\d+)?/g).map(Number),G=at[0],ot=at[1],vt=[[G*x,ot*x]];for(let Rt=2;Rt+1<at.length;Rt+=2)G+=at[Rt],ot+=at[Rt+1],vt.push([G*x,ot*x]);vt.length>3&&lt.push(vt)}),lt}),z=N=>{let lt=0;return N.forEach((et,at)=>{let G=N[(at+1)%N.length];lt+=et[0]*G[1]-G[0]*et[1]}),lt/2},I=n.map(N=>N.negeri==="12"||N.negeri==="13"||N.negeri==="15"),Y=N=>{let lt=1e9,et=1e9,at=-1e9,G=-1e9;return C.forEach((ot,vt)=>{N(vt)&&ot.forEach(Rt=>Rt.forEach(Tt=>{lt=Math.min(lt,Tt[0]),et=Math.min(et,Tt[1]),at=Math.max(at,Tt[0]),G=Math.max(G,Tt[1])}))}),[lt,et,at,G]},B=Y(N=>!I[N]),b=B,F=Y(N=>I[N]),K=[],U=[],X=[],Q=[],J=[],st=[],V=[];C.forEach((N,lt)=>{let et=I[lt]?1:0;N.forEach(at=>{let G=z(at)>0?at.slice().reverse():at,ot=G.map(Tt=>new Nt(Tt[0],Tt[1])),vt=[];try{vt=jn.triangulateShape(ot,[])}catch{return}let Rt=(Tt,Yt,ae,we,pe,ke)=>{K.push(Tt,Yt,ae),U.push(we,pe,ke),X.push(lt),Q.push(et)};vt.forEach(Tt=>{let[Yt,ae,we]=Tt.map(pe=>G[pe]);(ae[0]-Yt[0])*(we[1]-Yt[1])-(we[0]-Yt[0])*(ae[1]-Yt[1])>0&&([ae,we]=[we,ae]),[Yt,ae,we].forEach(pe=>Rt(pe[0],1,pe[1],0,1,0))}),G.forEach((Tt,Yt)=>{let ae=G[(Yt+1)%G.length],we=ae[0]-Tt[0],pe=ae[1]-Tt[1],ke=Math.hypot(we,pe)||1,rn=pe/ke,Fi=-we/ke;[[Tt,0],[Tt,1],[ae,1],[Tt,0],[ae,1],[ae,0]].forEach(([qn,Os])=>Rt(qn[0],Os,qn[1],-rn*-1,0,-Fi*-1)),J.push(Tt[0],1,Tt[1],ae[0],1,ae[1]),st.push(lt,lt),V.push(et,et)})})});let rt=new Xe(new Float32Array(s*2*4),s,2,Ln,fn),nt=rt.image.data,pt={value:new Nt},ct={value:1},gt={value:0},Lt={value:-1},Ct=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function Ot(N,lt){return N.onBeforeCompile=et=>{et.uniforms.tD={value:rt},et.uniforms.uB=pt,et.uniforms.uS=ct,et.uniforms.uR=gt,et.uniforms.uA=Lt,et.vertexShader=Ct+et.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${lt?"+.006":""},position.z*sk+uB.y*bor);`),lt||(et.fragmentShader=`varying vec3 vW;
`+et.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},N}let mt=(N,lt)=>new Ce(N,lt),dt=new Xe(new Uint8Array([110,190,255]),3,1,je);dt.needsUpdate=!0;let It=new nn;It.setAttribute("position",mt(K,3)),It.setAttribute("normal",mt(U,3)),It.setAttribute("kw",mt(X,1)),It.setAttribute("bor",mt(Q,1));let Bt=new nn;Bt.setAttribute("position",mt(J,3)),Bt.setAttribute("kw",mt(st,1)),Bt.setAttribute("bor",mt(V,1));let At=new oe(It,Ot(new Ke({gradientMap:dt,side:qe}))),Ft=new Wi(Bt,Ot(new wi({color:Yu}),1));At.frustumCulled=Ft.frustumCulled=!1,f.add(At,Ft);let Jt=C.map(N=>{let lt=0,et=[0,0];return N.forEach(at=>jn.triangulateShape(at.map(G=>new Nt(G[0],G[1])),[]).forEach(G=>{let ot=G.map(Rt=>at[Rt]),vt=Math.abs(z(ot));vt>lt&&(lt=vt,et=[(ot[0][0]+ot[1][0]+ot[2][0])/3,(ot[0][1]+ot[1][1]+ot[2][1])/3])})),et}),yt=N=>I[N]?[Jt[N][0]+pt.value.x,Jt[N][1]+pt.value.y]:[Jt[N][0]*ct.value,Jt[N][1]*ct.value],kt=new oe(new Te(.018,.018,.6,8),new ue({color:"#FFE45C"}));kt.visible=!1,f.add(kt);let ie=.09,ut=new Float32Array(s).fill(ie),bt=new Float32Array(s).fill(ie),wt=new Float32Array(s),Et=n.map(()=>Zu.clone()),St=[],Ut=!1,Dt=0,$t=0,Zt=[],Vt=null,j=1,fe="semua",zt=0,te={fps:0},Pt=N=>ie+.06+Math.max(0,Math.min(1,N))*.5,Qt=matchMedia("(prefers-reduced-motion: reduce)").matches;function Gt(){for(let N=0;N<s;N++){let lt=N*4,et=Et[N];nt[lt]=et.r,nt[lt+1]=et.g,nt[lt+2]=et.b,nt[lt+3]=ut[N],nt[(s+N)*4]=wt[N]}if(rt.needsUpdate=!0,r>=0){let N=yt(r);kt.position.set(N[0],ut[r]+.3,N[1])}}function Ht(){!Ut&&!a&&(Ut=!0,requestAnimationFrame(W))}function W(N){if(Ut=!1,a)return;let lt=N-Dt,et=Math.min(120,lt||16);if(Dt=N,lt>0&&lt<250){if(Zt.push(lt),Zt.length>=24){let Tt=1e3*Zt.length/Zt.reduce((Yt,ae)=>Yt+ae,0);if(Zt=[],te.fps=Math.round(Tt),Tt<45&&h>1)h=Math.max(1,h-.25);else if(Tt<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(Tt)),a))return}else o=0}}else Zt=[];let at=St;if(St=[],St=at.filter(Tt=>Tt(N,et)!==!0).concat(St),a)return;let ot=!1,vt=1-Math.pow(.004,et/600),Rt=Math.pow(.02,et/600);for(let Tt=0;Tt<s;Tt++){let Yt=bt[Tt]-ut[Tt];Math.abs(Yt)>.001?(ut[Tt]+=Yt*vt,ot=!0):ut[Tt]=bt[Tt],wt[Tt]>.01?(wt[Tt]*=Rt,ot=!0):wt[Tt]=0}Gt(),d!==h&&(d=h,l.setPixelRatio(d)),l.render(f,p),S(),clearTimeout($t),St.length||ot?Ht():h<c&&($t=setTimeout(()=>{!Ut&&!a&&(d=c,l.setPixelRatio(d),l.render(f,p))},300))}function S(){let N=i.label;if(r<0){N.hidden=!0;return}let lt=yt(r);g.set(lt[0],ut[r]+.62,lt[1]).project(p),N.hidden=g.z>1||Math.abs(g.x)>1||Math.abs(g.y)>1,N.style.transform=`translate(${(g.x+1)/2*e.clientWidth}px,${(1-g.y)/2*e.clientHeight}px) translate(-50%,-100%)`}m.addEventListener("change",Ht);let it=!0;function ft(){let N=e.getBoundingClientRect();it=N.width/N.height<1.15,ct.value=it?1.35:1;let lt=ct.value;pt.value.set(it?B[0]*lt-.2-F[0]:B[2]+.5-F[0],it?B[3]*lt-.75-F[1]:(B[1]+B[3])/2-(F[1]+F[3])/2+.6)}function y(N){let lt=pt.value,et=b.map(G=>G*ct.value),at=[F[0]+lt.x,F[1]+lt.y,F[2]+lt.x,F[3]+lt.y];if(N==="sem")return et;if(N==="bor")return at;if(N==="anda"){let G=yt(r),ot=.62*ct.value;return[G[0]-ot,G[1]-ot,G[0]+ot,G[1]+ot]}return[Math.min(et[0],at[0]),Math.min(et[1],at[1]),Math.max(et[2],at[2]),Math.max(et[3],at[3])]}function k(N,lt){let[et,at,G,ot]=y(N),vt=new tt((et+G)/2,0,(at+ot)/2),Rt=N==="anda"?.95:it?.98:.86,Tt=new tt(Math.sin(lt||0)*Math.cos(Rt),Math.sin(Rt),Math.cos(lt||0)*Math.cos(Rt)),Yt=p.clone(),ae=1,we=150,pe=it?.97:.93;for(let ke=0;ke<26;ke++){let rn=(ae+we)/2;Yt.position.copy(vt).addScaledVector(Tt,rn),Yt.lookAt(vt),Yt.updateMatrixWorld();let Fi=!0;[[et,at],[G,at],[et,ot],[G,ot]].forEach(([qn,Os])=>[0,.5].forEach(Lr=>{g.set(qn,Lr,Os).project(Yt),(g.z>1||Math.abs(g.x)>pe||g.y>.8||g.y<-pe)&&(Fi=!1)})),Fi?we=rn:ae=rn}return[vt.clone().addScaledVector(Tt,we),vt]}let H=0;function w(N,lt,et){N==="anda"&&r<0&&(N="semua"),N!=="anda"&&(fe=N),i.pandang&&i.pandang(N);let at=++H,G=gt.value,ot=N==="anda"?1:0,[vt,Rt]=k(N),Tt=p.position.clone(),Yt=m.target.clone();m.enabled=!1;let ae=ke=>{gt.value=G+(ot-G)*ke,p.position.lerpVectors(Tt,vt,ke),m.target.lerpVectors(Yt,Rt,ke),p.lookAt(m.target)},we=()=>{m.enabled=!0,m.update(),Ht()};if(lt||Qt){ae(1),we();return}let pe=0;St.push(ke=>{if(at!==H)return!0;pe=pe||ke;let rn=Math.min(1,(ke-pe)/(et||1100));if(ae(rn<.5?4*rn*rn*rn:1-Math.pow(-2*rn+2,3)/2),rn>=1)return we(),!0}),Ht()}function M(N,lt,et){Et[lt].set(N.warna[lt]),bt[lt]=Pt(N.tinggi[lt]),et||(wt[lt]=1),zt++,N.isytihar(lt)}function E(N){Vt=null,St=[],H++,zt=0,r=N??-1,Lt.value=r,kt.visible=r>=0;for(let lt=0;lt<s;lt++)bt[lt]=ie,ut[lt]=ie,wt[lt]=0,Et[lt].copy(lt===r?W_:Zu);w("semua",!0)}function O(N){if(E(N.anda),Vt=N,Qt){v();return}let lt=0,et=!1;St.push((at,G)=>{if(Vt!==N)return!0;if(et)return!1;lt+=G*j;let ot=Math.min(1,lt/26e3),vt=Math.floor((ot<.12?ot*.45:.054+(ot-.12)*1.075)*(s+.5));for(;zt<Math.min(s,vt);){let Rt=N.turut[zt];if(Rt===N.anda&&N.duel)return et=!0,u(N,()=>{et=!1}),!1;M(N,Rt)}if(zt>=s)return Vt=null,N.siap(),!0}),Ht()}function u(N,lt){let et=0;w("anda",!1,1300),N.duelMula(),St.push((at,G)=>{if(Vt!==N)return!0;et+=G*j/N.duel.ms;let ot=Math.min(1,Math.max(0,et-.18)/.82);if(ot>.02&&Et[r].set(N.duel.warna(ot)),bt[r]=.22+ot*.3,N.duelKira(ot),ot>=1){M(N,r),bt[r]=.6,N.duelTamat();let vt=0;return St.push((Rt,Tt)=>{if(Vt!==N)return!0;if(vt+=Tt*j,vt>2800)return w("semua"),lt(),!0}),!0}})}function v(){let N=Vt;if(N){for(Vt=null;zt<s;)M(N,N.turut[zt],!0);w("semua"),N.siap(),Ht()}}let P=new Hn,_=new Nt,A=new vn(new tt(0,1,0),0),q=null,Z=(N,lt,et)=>{let at=!1;for(let G=0,ot=N.length-1;G<N.length;ot=G++)N[G][1]>et!=N[ot][1]>et&&lt<(N[ot][0]-N[G][0])*(et-N[G][1])/(N[ot][1]-N[G][1])+N[G][0]&&(at=!at);return at};function T(N,lt){let et=t.getBoundingClientRect();_.set((N-et.left)/et.width*2-1,1-(lt-et.top)/et.height*2),P.setFromCamera(_,p);for(let at=.75;at>=0;at-=.02)if(A.constant=-at,!!P.ray.intersectPlane(A,g))for(let G=0;G<s;G++){if((gt.value>.5&&G!==r?.1:ut[G])<at-.02)continue;let ot=I[G]?g.x-pt.value.x:g.x/ct.value,vt=I[G]?g.z-pt.value.y:g.z/ct.value;if(C[G].some(Rt=>Z(Rt,ot,vt)))return G}return-1}t.addEventListener("pointerdown",N=>{q=[N.clientX,N.clientY]}),t.addEventListener("pointercancel",()=>{q=null}),t.addEventListener("pointerup",N=>{q&&Math.hypot(N.clientX-q[0],N.clientY-q[1])<=8&&i.ketik&&i.ketik(T(N.clientX,N.clientY))}),t.addEventListener("webglcontextlost",N=>{N.preventDefault(),!a&&i.hilang&&i.hilang()});function L(){let N=e.getBoundingClientRect();!N.width||!N.height||a||(l.setSize(N.width,N.height,!1),p.aspect=N.width/N.height,p.updateProjectionMatrix(),ft(),w(gt.value>.5?"anda":fe,!0))}let $=new ResizeObserver(L);return $.observe(e),L(),Object.assign(te,{sedia:E,mula:O,langkau:v,ke:N=>w(N),laju:N=>{j=N},isytihar:()=>zt,skrin:N=>{let lt=yt(N),et=t.getBoundingClientRect();return g.set(lt[0],ut[N],lt[1]).project(p),[et.left+(g.x+1)/2*et.width,et.top+(1-g.y)/2*et.height]},mati:()=>{a=!0,clearTimeout($t),$.disconnect(),m.dispose(),It.dispose(),Bt.dispose(),rt.dispose(),At.material.dispose(),Ft.material.dispose(),l.dispose()}})}function Be(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ju(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let R=0;R<a[h].length;++R)p.push(a[h][R][f]);let m=Ju(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?fn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Fe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let R=h.getComponent(f,m);o.setComponent(f+d,m,R)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var X_=new Float64Array(1),nv=new Int32Array(X_.buffer);var Cc="#111111";function $u(i){let t=i.kanvas,e=i.bekas,n=!1,s=0,r=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new Qe;c.background=new qt("#FFE45C");let h=new Pe(30,1,.1,300),d=new Fn(h,t);d.enablePan=!1,d.minPolarAngle=.55,d.maxPolarAngle=1.42,d.minAzimuthAngle=.04,d.maxAzimuthAngle=1.35,d.minDistance=6,d.maxDistance=90;let f=new tn(16777215,13482378,2);c.add(f);let p=new We(16777215,1.8);p.position.set(6,12,9),c.add(p);let m=new Xe(new Uint8Array([140,205,255]),3,1,je);m.needsUpdate=!0;let R=new Ke({vertexColors:!0,gradientMap:m}),g=new ue({color:Cc,side:Ae}),x=null,C=.045,z=new me,I=new De,Y=new $e,B=new tt,b=new tt(1,1,1);function F(w,M,E,O,u,v,P,_,A){z.compose(B.set(O,u,v),I.setFromEuler(Y.set(_||0,P||0,A||0)),b),w.applyMatrix4(z);let q=new qt(E),Z=w.attributes.position.count,T=new Float32Array(Z*3);for(let L=0;L<Z;L++)T[L*3]=q.r,T[L*3+1]=q.g,T[L*3+2]=q.b;w.setAttribute("color",new Fe(T,3)),x.g.push(w),M&&(M.applyMatrix4(z),x.h.push(M))}let K=(w,M,E,O,u,v,P,_,A,q)=>F(new re(w,M,E),new re(w+C*2,M+C*2,E+C*2),O,u,v+M/2,P,_,A,q),U=(w,M,E,O,u,v,P,_)=>F(new re(w,M,E),null,O,u,v+M/2,P,_),X=(w,M,E,O,u,v,P,_,A,q)=>F(new Te(w,M,E,q||14),new Te(w+C,M+C,E+C*2,q||14),O,u,v+E/2,P,0,_,A),Q=(w,M,E,O,u,v)=>{let P=new Me(w,14,10),_=new Me(w+C,14,10);v&&(P.scale(1,v,1),_.scale(1,v,1)),F(P,_,M,E,O,u)},J=null,st=[];function V(w,M,E,O,u,v){v=v||{},x={g:[],h:[],t:[]},O();let P=new ye;if(x.g.length){let _=new oe(Be(x.g),R);_.userData.b=P,P.add(_)}return x.h.length&&P.add(new oe(Be(x.h),g)),x.t.forEach(_=>{_.userData.b=P,P.add(_)}),P.position.set(M,v.y||0,E),P.rotation.y=v.ry||0,P.userData={nama:w,info:u,lantai:!!v.lantai},J.add(P),st.push(P),P}function rt(w,M,E,O,u,v,P){let _=document.createElement("canvas"),A=180;_.width=Math.round(w*A),_.height=Math.round(M*A);let q=_.getContext("2d");v(q,_.width,_.height);let Z=new un(_);Z.colorSpace=Ne,Z.anisotropy=4;let T=new oe(new Ge(w,M),new ue({map:Z}));T.position.set(E,O,u),T.rotation.y=P||0,x.t.push(T)}let nt=(w,M,E,O,u,v,P)=>{w.fillStyle=v||Cc,w.font=`800 ${u}px "Plus Jakarta Sans", sans-serif`,w.textAlign=P||"center",w.textBaseline="middle",w.fillText(M,E,O)},pt="#a9683a",ct="#7a4524",gt=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function Lt(w,M,E,O,u,v){let P=E?.55:.85;E||(X(.13,.13,.85,"#2b2f3a",-.14,0,0),X(.13,.13,.85,"#2b2f3a",.14,0,0)),X(.3,.36,.75,w,0,P,0),X(.09,.09,.55,w,-.4,P+.12,.12,-.5),X(.09,.09,.55,w,.4,P+.12,.12,-.5),O?(Q(.33,O,0,P+1,-.03,1.15),Q(.24,gt[M],0,P+1.02,.13)):(Q(.27,gt[M],0,P+1,0,1.1),Q(.275,u||"#1b1713",0,P+1.12,-.06,.8),v&&Q(.29,u||"#1b1713",0,P+.92,-.12,1.2)),U(.05,.06,.03,"#111",-.09,P+1,O?.36:.27),U(.05,.06,.03,"#111",.09,P+1,O?.36:.27)}let Ct=w=>{K(.62,.07,.6,w,0,.48,0),K(.62,.6,.07,w,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([M,E])=>K(.07,.48,.07,w,M,0,E))},Ot=(w,M)=>{X(.34,.38,.08,"#30303a",0,0,0),X(.06,.06,.4,"#30303a",0,.08,0),K(.75,.14,.7,w,0,.48,0),K(.75,M||.8,.13,w,0,.62,-.36)},mt=w=>{K(.8,.16,.75,w,0,.42,0),K(.8,.6,.14,w,0,.55,.36),K(.1,.5,.75,ct,-.42,0,0),K(.1,.5,.75,ct,.42,0,0)},dt=(w,M)=>{K(w,.4,.9,M,0,.12,0),K(w,.65,.25,M,0,.4,-.42),K(.25,.62,.95,M,-w/2,.12,0),K(.25,.62,.95,M,w/2,.12,0)},It=w=>{X(.28*w,.2*w,.45*w,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([M,E,O,u])=>Q(u*w,"#2f8f4e",M*w,E*w,O*w,1.2))},Bt=w=>{K(.75,.5*w,.65,"#8f9bab",0,0,0);for(let M=0;M<w;M++)U(.62,.4,.03,"#b3becb",0,.05+.5*M,.33),U(.2,.06,.05,"#111",0,.24+.5*M,.36)},At=(w,M,E)=>{K(w,M,.4,ct,0,0,0);let O=Math.round(M/.7),u=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let v=0;v<O;v++){let P=.12+v*(M-.1)/O;if(U(w-.16,(M-.1)/O-.12,.02,"#4d2a14",0,P,.2),v<E)for(let _=-w/2+.2,A=v;_<w/2-.2;_+=.16,A++)U(.12,.34+A*7%3*.06,.2,u[(A*5+v)%6],_,P,.22)}},Ft=(w,M,E,O)=>{X(.13*O,.16*O,.1*O,"#4d2a14",w,M,E),X(.03*O,.03*O,.14*O,"#F2B705",w,M+.1*O,E),X(.17*O,.07*O,.24*O,"#F2B705",w,M+.24*O,E)},Jt=w=>{if(X(.26,.3,.1,"#7a4524",0,0,0),X(.035,.035,2.5,"#d9b13b",0,.1,0),Q(.08,"#F2B705",0,2.66,0),w==="my"){for(let M=0;M<7;M++)U(.9,.11,.05,M%2?"#ffffff":"#C8102E",.5,1.72+M*.11,0);U(.46,.46,.07,"#1f3a93",.27,2.03,0),U(.16,.16,.09,"#F2B705",.24,2.18,0,0),K(.9,.77,.02,"#ffffff",.5,1.72,0)}else bt.bendera.img?(K(.96,.64,.03,"#ffffff",.52,1.8,0),[1,-1].forEach(M=>rt(.96,.64,.52,2.12,.03*M,(E,O,u)=>E.drawImage(bt.bendera.img,0,0,O,u),M>0?0:Math.PI))):(K(.9,.77,.05,bt.bendera.u,.5,1.72,0),U(.9,.18,.07,bt.bendera.c,.5,2.015,0))};function yt(w,M,E){K(w+.2,M+.2,.1,"#fffdf0",0,-.1,0),U(w,M,.04,"#8fd3f7",0,0,.05);let O=w/2,u=.08;if(E===0&&(U(w,M*.3,.03,"#4da35a",0,0,u),U(.7,.45,.04,"#c98a4b",-O*.35,M*.22,u+.02),U(.9,.16,.05,"#8c2f20",-O*.35,M*.22+.45,u+.02),[[.35,.95],[.7,.75]].forEach(([v,P])=>{U(.06,P,.04,"#7a4524",O*v,M*.2,u+.02),U(.5,.1,.04,"#2f8f4e",O*v,M*.2+P,u+.03,0),U(.1,.3,.04,"#2f8f4e",O*v,M*.2+P-.08,u+.04)})),E===1&&(U(w,M*.18,.03,"#8b8f99",0,0,u),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((v,P)=>{let _=-O+(P+.5)*w/5;U(w/5-.03,M*.5,.04,v,_,M*.16,u+.02),U(w/5-.12,.14,.05,"#3a4a63",_,M*.46,u+.03)})),E>=2){let v=Math.round(w*2.4),P=E===2?.55:E===3?.78:.6;E===4&&(U(w,M*.24,.03,"#4aa7d8",0,0,u),U(w,.06,.04,"#e8e3d0",0,M*.24,u+.01));for(let _=0;_<v;_++){let A=(_*73+17)%41/41,q=M*(.2+A*P),Z=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][_%4],T=-O+(_+.5)*w/v;U(w/v-.02,q,.03,Z,T,E===4?M*.24:0,u+.02);for(let L=.15;L<q-.12;L+=.2)U(w/v*.5,.06,.04,"#ffe9a0",T,(E===4?M*.24:0)+L,u+.03)}}U(.07,M,.1,"#fffdf0",0,0,.09),w>3&&(U(.07,M,.1,"#fffdf0",-w/4,0,.09),U(.07,M,.1,"#fffdf0",w/4,0,.09))}let kt=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],ie=kt[0],ut=0,bt=null;function wt(w){bt=w,ut=w.stres;let M=kt[w.tahap];ie=M;let{W:E,D:O,H:u,id:v}=M,P=-E/2,_=-O/2;J=new ye,st=[],V("Bilik",0,0,()=>{K(E,.3,O,M.l,0,-.3,0);for(let et=1;et<E;et++)U(.03,.012,O,Et(M.l,.86),P+et,0,0);if(K(E+.25,u,.25,M.d1,-.125,0,_-.125),K(.25,u,O,M.d2,P-.125,0,0),U(E,.22,.05,v>2?ct:"#fffdf0",0,0,_+.03),U(.05,.22,O,v>2?ct:"#fffdf0",P+.03,0,0),v===4){for(let et=0;et<6;et++){let at=P+1+et*(E-2)/5;Math.abs(at)>3.3&&X(.28,.32,u,"#fffaf0",at,0,_+.3)}U(E,.3,.12,"#d9b13b",0,u-.4,_+.06),U(.12,.3,O,"#d9b13b",P+.06,u-.4,0)}},null,{lantai:1}),v>=2&&V("Permaidani",v===4?0:-.2,v===4?.8:.6,()=>{let et=E*.62,at=O*.55;K(et,.05,at,v===4?"#1f3a93":v===3?"#8f1d2c":"#2f6f62",0,0,0),U(et-.5,.06,at-.5,v===4?"#2a4fc0":v===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let A=[2.2,2.6,3.2,4.8,6][v],q=[1.3,1.5,1.8,2.5,3.6][v];V("Tingkap",v===4?0:E*.12,_+.06,()=>yt(A,q,v),1,{y:[1.15,1.25,1.35,1.35,1.3][v]});let Z=_+[1.9,2.1,2.5,2.9,3.6][v],T=v===4?0:E*.1,L=[1.8,2,2.4,2.9,3.8][v];V("Meja",T,Z,()=>{v===0?(K(L,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([G])=>{K(.05,.78,.05,"#7b818c",G,0,-.3),K(.05,.78,.05,"#7b818c",G,0,.3)})):(K(L,.12,1.05,v===4?ct:pt,0,.78,0),K(L-.2,.74,.1,v===4?"#5f3319":ct,0,.04,.38),K(.5,.78,.9,v===4?"#5f3319":ct,-L/2+.32,0,0),K(.5,.78,.9,v===4?"#5f3319":ct,L/2-.32,0,0),v===4&&U(L-.5,.1,.03,"#d9b13b",0,.6,.45));let et=v?.9:.85;v>=1&&(K(.75,.48,.05,"#22252e",-L*.24,et+.14,-.1,.25),U(.66,.38,.07,"#7cc7ee",-L*.24,et+.19,-.1,.25),K(.1,.14,.1,"#22252e",-L*.24,et,-.12));let at=[1,3,5][ut];for(let G=0;G<at;G++){let ot=ut?.12+G%3*.13:.06;K(.36,ot,.28,"#fffef4",L*(ut?-.02:.2)+G*.33-(ut?.1:0),et,G%2?.22:-.18,G*.4)}ut>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([G,ot])=>{X(.07,.06,.15,"#fff",G,et,ot)}):X(.07,.06,.15,"#C8102E",-L*.02,et,.28),rt(v?1:.8,.2,0,et+.13,.46,(G,ot,vt)=>{G.fillStyle=v===4?"#5f3319":"#111",G.fillRect(0,0,ot,vt);let Rt=String(bt.plat||"").toUpperCase();nt(G,Rt,ot/2,vt/2+1,Math.min(vt*.5,ot*1.45/Math.max(6,Rt.length)),"#FFE45C")})},1),V("Anda",T,Z-.95,()=>{Ot(v===0?"#b8bec8":v===4?"#6b1f1f":"#2b2f3a",v===4?1.35:.75+v*.08),Lt(bt.saya.baju,bt.saya.kulit,1,bt.saya.tudung,bt.saya.rambut,bt.saya.panjang),U(.12,.12,.04,bt.saya.lencana,.16,1.08,.31)},1),V("Papan",P+.08,v===0?.4:-.2,()=>{let et=[1.9,2.2,2.4,3,3.2][v],at=[1.2,1.3,1.45,1.8,2][v];K(et+.12,at+.12,.08,v<2?"#c9ced6":"#22252e",0,-.06,0),rt(et,at,0,at/2,.06,(G,ot,vt)=>{G.fillStyle=v<2?"#fff":"#15151B",G.fillRect(0,0,ot,vt);let Rt=v<2?Cc:"#fff",Tt=String(bt.papan.tajuk||"").toUpperCase();nt(G,Tt,ot/2,vt*.15,Math.min(vt*.115,ot*1.45/Math.max(8,Tt.length)),Rt),bt.papan.nilai.forEach((Yt,ae)=>{G.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][ae];let we=vt*.6*Math.max(.02,Math.min(1,Yt/100));G.fillRect(ot*(.12+ae*.165),vt*.92-we,ot*.11,we)}),G.fillStyle=Rt,G.fillRect(ot*.07,vt*.92,ot*.86,vt*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][v],ry:Math.PI/2}),V("Keluarga",v===0?P+.1:T-A/2-.8,v===0?-1.75:_+.08,()=>{K(.75,.6,.07,"#d9b13b",0,0,0),U(.62,.47,.09,"#bfe3f7",0,.065,0),bt.keluarga.slice(0,5).map((et,at,G)=>[(at-(G.length-1)/2)*.13,et.dewasa?.3:.2,et.warna]).forEach(([et,at,G])=>{U(.11,at*.6,.11,G,et,.07,0),U(.1,.1,.115,gt[0],et,.07+at*.6,0)})},1,{y:v===0?1.4:[0,1.7,1.9,2.3,2.6][v],ry:v===0?Math.PI/2:0});let $=Math.max(0,Math.min([1,6,8,10,14][v],bt.piala)),N=[.9,1.3,1.7,2.2,3][v];if(V("Piala",v===4?E/2-2.3:E/2-N/2-.25,_+.35,()=>{v===0?K(.8,.75,.5,"#c98a4b",0,0,0):At(N,[0,1.6,2.3,2.6,3.2][v],[0,1,2,2,3][v]);for(let et=0;et<$;et++){let at=Math.max(1,Math.floor(N/.42)),G=Math.floor(et/at),ot=-N/2+.25+et%at*.42;v===0?Ft(0,.75,0,1):G===0?Ft(ot,[0,1.6,2.3,2.6,3.2][v],0,.95):Ft(ot,.12+(Math.round([0,1.6,2.3,2.6,3.2][v]/.7)-1)*([0,1.6,2.3,2.6,3.2][v]-.1)/Math.round([0,1.6,2.3,2.6,3.2][v]/.7),.26,.62)}},1),v===0&&(V("Kipas",E/2-.7,-.3,()=>{X(.3,.34,.08,"#e8e8ec",0,0,0),X(.035,.035,1.25,"#9aa0aa",0,.08,0),X(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),X(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),V("Risalah",P+.75,_+.75,()=>{K(.8,.55,.6,"#c98a4b",0,0,0),K(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),U(.36,.06,.28,"#fff",.1,1.07,.05)},1),V("Bunting",0,_+.12,()=>{for(let at=0;at<14;at++){let G=P+.35+at*(E-.7)/13,ot=2.62-Math.sin(at/13*Math.PI)*.22;U(.26,.24,.04,[bt.bunting[0],"#ffffff",bt.bunting[1]][at%3],G,ot,0)}U(E-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([et,at,G],ot)=>V("Kerusi plastik",et,at,()=>Ct("#d7262e"),1,{ry:Math.PI+G}))),v>=1&&V("Penghawa dingin",E*.33,_+.22,()=>{K(1.3,.4,.32,"#fff",0,0,0),U(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:u-.75}),v>=1&&v<4&&V("Kabinet fail",P+.55,_+.5,()=>Bt(3),1),v>=1&&[[-.55],[.55]].forEach(([et],at)=>{v===1&&at||V("Kerusi tetamu",T+(v===1?0:et*1.3),Z+1.75,()=>mt(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][v]),1)}),v>=1&&V("Bendera negara",T+L/2+.9,_+.75,()=>Jt("my"),1),v>=2&&bt.bendera&&V("Bendera parti",T-L/2-1.7,_+.75,()=>Jt("parti"),1),v>=1&&V("Pokok",E/2-.6,O/2-.7,()=>It(v>2?1.35:1),1),v>=2&&(V("Sofa",P+.75,O/2-2.1,()=>dt([0,0,1.9,2.4,3][v],["","","#c98a4b","#3a4a63","#6b1f1f"][v]),1,{ry:Math.PI/2}),V("Meja kopi",P+2.1,O/2-2.1,()=>{K(.7,.1,1.2,ct,0,.36,0),K(.5,.36,.9,pt,0,0,0),X(.07,.06,.14,"#fff",.1,.46,.2),X(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),v>=3){let et=v===4?[E/2-3,O/2-2.9,3.4]:[E/2-2.6,O/2-2.4,2.6];V("Meja mesyuarat",et[0],et[1],()=>{K(1.3,.12,et[2],pt,0,.74,0),K(.5,.74,et[2]-.8,ct,0,0,0);for(let at=0;at<3;at++)U(.3,.02,.22,"#fff",-.35,.87,-et[2]/2+.5+at*(et[2]-1)/2),U(.3,.02,.22,"#fff",.35,.87,-et[2]/2+.5+at*(et[2]-1)/2)},1),[-1,0,1].forEach(at=>[-1,1].forEach(G=>V("Kerusi mesyuarat",et[0]+G*1.05,et[1]+at*(et[2]-1)/2,()=>Ot("#2b2f3a",.6),null,{ry:G>0?-Math.PI/2:Math.PI/2})))}if(v===4&&V("Lampu gantung",0,1,()=>{X(.03,.03,1.1,"#d9b13b",0,0,0),X(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let et=0;et<8;et++){let at=et*Math.PI/4;Q(.13,"#fff6c9",Math.cos(at)*.85,.12,Math.sin(at)*.85)}},1,{y:u-1.1}),v>=1&&V("Kerusi plastik lama",P+(v===4?.8:1.55),_+(v===4?.9:.65),()=>Ct("#d7262e"),1,{ry:.6}),[[],[[E*.28,.8,"#2a4fc0",1,"#e8344f"]],[[E*.33,.3,"#137a55",2,null],[P+3.3,O/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[E*.36,-1.6,"#22252e",3,null],[-E*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[E*.22,-1.9,"#22252e",3,null],[-E*.3,-1.5,"#1f3a93",1,"#C8102E"],[P+3.6,1.2,"#22252e",2,null]]][v].forEach(([et,at,G,ot,vt],Rt)=>V("Kakitangan",et,at,()=>{Lt(G,ot,0,vt),K(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(T-et,Z-at)})),ut>1)for(let et=0;et<9+v*4;et++)V("Kertas",T+(et*37%23/23-.5)*E*.5,Z+.9+et*53%19/19*O*.35,()=>U(.32+v*.05,.015,.24+v*.04,"#fffef4",0,.06,0,et),null,{lantai:1});return J}function Et(w,M){return"#"+new qt(w).multiplyScalar(M).getHexString()}let St=!1,Ut=[],Dt=[],$t=0,Zt=0,Vt=null,j={fps:0},fe=matchMedia("(prefers-reduced-motion: reduce)").matches;function zt(){!St&&!n&&(St=!0,requestAnimationFrame(te))}function te(w){if(St=!1,n)return;let M=w-$t;if($t=w,M>0&&M<250){if(Dt.push(M),Dt.length>=24){let O=1e3*Dt.length/Dt.reduce((u,v)=>u+v,0);if(Dt=[],j.fps=Math.round(O),O<45&&o>1)o=Math.max(1,o-.25);else if(O<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(O)),n))return}else s=0}}else Dt=[];let E=Ut;Ut=[],Ut=E.filter(O=>O(w)!==!0).concat(Ut),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(Zt),Ut.length?zt():o<a&&(Zt=setTimeout(()=>{!St&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}d.addEventListener("change",zt);function Pt(){let{W:w,D:M,H:E}=ie,O=new tt(0,E*.36,0),u=(h.aspect<1?new tt(.72,.86,.8):new tt(.56,.58,.82)).normalize(),v=h.clone(),P=5,_=120;for(let A=0;A<24;A++){let q=(P+_)/2;v.position.copy(O).addScaledVector(u,q),v.lookAt(O),v.updateMatrixWorld();let Z=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,L])=>[-.3,E].forEach($=>{$===E&&T>0&&L>0||(B.set(T*w/2,$,L*M/2).project(v),(Math.abs(B.x)>.94||Math.abs(B.y)>.93)&&(Z=!1))})),Z?_=q:P=q}return[O.clone().addScaledVector(u,_),O]}let Qt=0;function Gt(w){let M=++Qt,[E,O]=Pt(),u=h.position.clone(),v=d.target.clone(),P=A=>{h.position.lerpVectors(u,E,A),d.target.lerpVectors(v,O,A),h.lookAt(d.target)};if(w||fe){P(1),d.enabled=!0,d.update(),zt();return}d.enabled=!1;let _=0;Ut.push(A=>{if(M!==Qt)return!0;_=_||A;let q=Math.min(1,(A-_)/900);if(P(1-Math.pow(1-q,3)),q>=1)return d.enabled=!0,d.update(),!0}),zt()}function Ht(w){c.remove(w),w.traverse(M=>{M.geometry&&M.geometry.dispose(),M.material&&M.material!==R&&M.material!==g&&(M.material.map&&M.material.map.dispose(),M.material.dispose())})}function W(w,M){let E=Vt;Vt=wt(w),c.add(Vt),E&&Ht(E),f.intensity=[2,1.75,1.35][w.stres],p.intensity=[1.8,1.6,1.25][w.stres];let O=st.slice(),u=Vt;if(!M&&!fe){O.forEach((P,_)=>{_&&P.scale.setScalar(.001)});let v=0;Ut.push(P=>{if(u!==Vt)return!0;v=v||P;let _=!0;return O.forEach((A,q)=>{if(!q)return;let Z=Math.max(0,Math.min(1,(P-v-250-q*38)/380)),T=Z<=0?.001:1+2.4*Math.pow(Z-1,3)+1.4*Math.pow(Z-1,2);A.scale.setScalar(Math.max(.001,T)),Z<1&&(_=!1)}),_})}Gt(M)}function S(){Ut=[],Qt++,d.enabled=!0,st.forEach(w=>w.scale.setScalar(1)),Gt(!0)}let it=new Hn,ft=new Nt,y=null;t.addEventListener("pointerdown",w=>{y=[w.clientX,w.clientY]}),t.addEventListener("pointercancel",()=>{y=null}),t.addEventListener("pointerup",w=>{if(!Vt||!y||Math.hypot(w.clientX-y[0],w.clientY-y[1])>8)return;let M=t.getBoundingClientRect();ft.set((w.clientX-M.left)/M.width*2-1,1-(w.clientY-M.top)/M.height*2),it.setFromCamera(ft,h);let E=it.intersectObject(Vt,!0).map(u=>{let v=u.object;for(;v&&!(v.userData&&v.userData.nama);)v=v.parent;return v}).filter(Boolean)[0],O=E&&E.userData.info;if(i.ketik(O?E.userData.nama:null),O&&!fe){let u=0;Ut.push(v=>{u=u||v;let P=Math.min(1,(v-u)/360);return E.scale.setScalar(1+Math.sin(P*Math.PI)*.12),P>=1}),zt()}}),t.addEventListener("webglcontextlost",w=>{w.preventDefault(),!n&&i.hilang&&i.hilang()});function k(){let w=e.getBoundingClientRect();n||!w.width||!w.height||(r.setSize(w.width,w.height,!1),h.aspect=w.width/w.height,h.updateProjectionMatrix(),Vt&&Gt(!0),zt())}let H=new ResizeObserver(k);return H.observe(e),k(),Object.assign(j,{pasang:W,siap:S,barang:()=>st.map(w=>w.userData.nama),bil:w=>st.filter(M=>M.userData.nama===w).length,skrin:w=>{let M=st.find(u=>u.userData.nama===w);new Un().setFromObject(M).getCenter(B).project(h);let O=t.getBoundingClientRect();return[O.left+(B.x+1)/2*O.width,O.top+(1-B.y)/2*O.height]},mati:()=>{n=!0,clearTimeout(Zt),H.disconnect(),d.dispose(),Vt&&Ht(Vt),R.dispose(),g.dispose(),m.dispose(),r.dispose()}})}var ju="#111111";function Qu(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let d=new Qe,f=new Pe(34,1,.1,300),p=new Fn(f,t);p.enablePan=!1,p.minPolarAngle=.4,p.maxPolarAngle=1.5,p.minDistance=4,p.maxDistance=75;let m=new tn(13227263,5525642,2.1);d.add(m);let R=new We(16773320,1.7);R.position.set(7,12,9),d.add(R);let g=new We(16769696,1.2);g.position.set(0,7,-14),d.add(g);let x=new Xe(new Uint8Array([120,195,255]),3,1,je);x.needsUpdate=!0;let C=new Ke({vertexColors:!0,gradientMap:x}),z=new ue({color:ju,side:Ae}),I=new ue({vertexColors:!0}),Y=null,B=.05,b=new me,F=new De,K=new $e,U=new tt,X=new tt(1,1,1);function Q(T,L){let $=new qt(L),N=T.attributes.position.count,lt=new Float32Array(N*3);for(let et=0;et<N;et++)lt[et*3]=$.r,lt[et*3+1]=$.g,lt[et*3+2]=$.b;return T.setAttribute("color",new Fe(lt,3)),T}function J(T,L,$,N,lt,et,at,G,ot,vt){b.compose(U.set(N,lt,et),F.setFromEuler(K.set(G||0,at||0,ot||0)),X),T.applyMatrix4(b),Q(T,$),(vt?Y.n:Y.g).push(T),L&&(L.applyMatrix4(b),Y.h.push(L))}let st=(T,L,$,N,lt,et,at,G,ot,vt)=>J(new re(T,L,$),new re(T+B*2,L+B*2,$+B*2),N,lt,et+L/2,at,G,ot,vt),V=(T,L,$,N,lt,et,at,G)=>J(new re(T,L,$),null,N,lt,et+L/2,at,G),rt=(T,L,$,N,lt,et,at,G)=>J(new re(T,L,$),null,N,lt,et+L/2,at,G,0,0,1),nt=(T,L,$,N,lt)=>J(new Me(T,8,6),null,L,$,N,lt,0,0,0,1),pt=(T,L,$,N,lt,et,at,G,ot,vt)=>J(new Te(T,L,$,vt||12),new Te(T+B,L+B,$+B*2,vt||12),N,lt,et+$/2,at,0,G,ot),ct=(T,L,$,N,lt,et)=>{let at=new Me(T,14,10),G=new Me(T+B,14,10);et&&(at.scale(1,et,1),G.scale(1,et,1)),J(at,G,L,$,N,lt)};function gt(T,L,$,N,lt,et){let at=Y;Y={g:[],h:[],n:[],t:[]},T();let G=new ye;return[["g",C],["h",z],["n",I]].forEach(([ot,vt])=>{Y[ot].length&&G.add(new oe(Be(Y[ot]),vt))}),Y.t.forEach(ot=>G.add(ot)),G.position.set(L||0,$||0,N||0),G.rotation.y=lt||0,(et||Et).add(G),Y=at,G}function Lt(T,L,$,N,lt,et,at){let G=document.createElement("canvas"),ot=110;G.width=Math.round(T*ot),G.height=Math.round(L*ot),et(G.getContext("2d"),G.width,G.height);let vt=new un(G);vt.colorSpace=Ne,vt.anisotropy=4;let Rt=new oe(new Ge(T,L),new ue({map:vt}));Rt.position.set($,N,lt),Rt.rotation.y=at||0,Y.t.push(Rt)}let Ct=(T,L,$,N,lt,et)=>{T.fillStyle=et,T.font=`800 ${lt}px "Plus Jakarta Sans", sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(L,$,N)},Ot=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],mt=7,dt=()=>(mt=mt*16807%2147483647)/2147483647,It={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Bt(T,L){return T.onBeforeCompile=$=>{Object.assign($.uniforms,It),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${L?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},T.customProgramCacheKey=()=>"orang"+(L?1:0),T}let At=Bt(new Ke({gradientMap:x})),Ft=Bt(new ue({color:ju,side:Ae})),Jt=Bt(new Ke({gradientMap:x}),1),yt=Bt(new ue({})),kt=(T,L,$,N)=>(T.translate(L,$,N),T),ie=T=>(T.deleteAttribute("uv"),T),ut=(T,L,$,N,lt)=>kt(new Te(T,L,$,lt||8),0,N,0),bt=(T,L,$,N)=>{let lt=new Me(T,9,7);return lt.scale(1,N||1,1),kt(lt,0,L,$||0)},wt={badan:ut(.2,.27,.8,.75),kaki:ut(.17,.15,.4,.2),kepala:bt(.21,1.32,0,1.08),rambut:bt(.225,1.4,-.05,.85),tudung:bt(.265,1.29,-.045,1.2),muka:bt(.18,1.32,.1,1),songkok:ut(.2,.22,.18,1.53),mata:Be([kt(new re(.04,.05,.03),-.07,1.35,1*.2),kt(new re(.04,.05,.03),.07,1.35,.2)]),mataT:Be([kt(new re(.04,.05,.03),-.07,1.35,.275),kt(new re(.04,.05,.03),.07,1.35,.275)]),luar:Be([ut(.245,.315,.88,.75),bt(.265,1.34,-.02,1.12)]),luarT:Be([ut(.245,.315,.88,.75),bt(.31,1.29,-.045,1.19)]),lengan:Be([(()=>{let T=new re(.1,.55,.1);return T.rotateZ(.3),kt(T,-.33,1.35,0)})(),(()=>{let T=new re(.1,.55,.1);return T.rotateZ(-.3),kt(T,.33,1.35,0)})()]),bendera:Be([kt(new re(.03,.9,.03),.42,1.75,0),kt(new re(.46,.3,.03),.66,2.04,0)]),telefon:kt(new re(.13,.2,.03),-.24,1.6,.28),kerusi:Be([kt(new re(.5,.06,.36),0,.42,-.12),kt(new re(.5,.5,.06),0,.72,-.24),kt(new re(.4,.42,.24),0,.21,-.12)])},Et,St,Ut,Dt=[],$t=[],Zt=null,Vt="#C8102E",j="#ffffff",fe=T=>{let L=new qt(T);return .3*L.r+.6*L.g+.1*L.b>.45},zt=(T,L)=>"#"+new qt(T).multiplyScalar(L).getHexString(),te=T=>T.traverse(L=>{L.geometry&&L.geometry.dispose(),L.material&&![C,z,I,At,Ft,Jt,yt].includes(L.material)&&(L.material.map&&L.material.map.dispose(),L.material.dispose()),L.isInstancedMesh&&L.dispose()});function Pt(T){St&&(St.removeFromParent(),te(St)),St=new ye,Et.add(St),mt=11;let L=[],$=T===2?25:22;for(let G=0;G<19;G++)for(let ot=0;ot<$;ot++){let vt=(ot-($-1)/2)*.98+(dt()-.5)*.34+G%2*.3,Rt=-4+G*.94+(dt()-.5)*.3;if(Math.abs(vt)<.55&&G<7||Math.abs(vt)>10.4)continue;let Tt=G<7;!Tt&&dt()<.1||L.push({x:vt,z:Rt,duduk:Tt,o:Math.min(.93,.02+(Tt?G*.035:.24+(G-7)*.045)+dt()*.14)})}if(L.length>a){let G=L.length/a,ot=[];for(let vt=0;vt<a;vt++)ot.push(L[Math.floor(vt*G)]);L.length=0,L.push(...ot)}let N=[Vt,"#ffffff","#ffffff",j,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],lt=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];L.forEach(G=>{G.j=dt()<o.tudung?"t":dt()<o.tudung*.5?"s":"r",G.b=N[Math.floor(dt()*N.length)],G.k=Ot[Math.floor(dt()*4)],G.td=lt[Math.floor(dt()*lt.length)],G.sk=.92+dt()*.16,G.ph=dt()*6.28,G.gh=dt()*.95,G.ry=Math.PI-Math.atan2(G.x,14)*-1+(dt()-.5)*.2});let et=(G,ot,vt,Rt)=>{if(!vt.length)return null;let Tt=wt[G].clone(),Yt=new _n(Tt,ot,vt.length),ae=new Float32Array(vt.length*4),we=new qt;return vt.forEach((pe,ke)=>{let rn=pe.sk;b.compose(U.set(pe.x,pe.duduk&&G!=="kerusi"?-.12:0,pe.z),F.setFromEuler(K.set(0,Math.atan2(-pe.x,-7.5-pe.z)+(pe.ry-Math.PI)*.2,0)),new tt(rn,rn,rn)),Yt.setMatrixAt(ke,b),Rt&&Yt.setColorAt(ke,we.set(Rt(pe,ke))),ae.set([pe.ph,G==="kerusi"?-9:pe.o,pe.duduk?1:0,G==="kerusi"?99:pe.gh],ke*4)}),Tt.setAttribute("aP",new di(ae,4)),Yt.frustumCulled=!1,St.add(Yt),Yt},at=G=>L.filter(ot=>G.includes(ot.j));et("badan",At,L,G=>G.b),et("kaki",At,L,()=>"#2b2f3a"),et("kepala",At,at("rs"),G=>G.k),et("rambut",At,at("r"),(G,ot)=>ot%9?"#1b1713":"#d5d7dd"),et("songkok",At,at("s"),()=>"#15151b"),et("tudung",At,at("t"),G=>G.td),et("muka",At,at("t"),G=>G.k),et("mata",yt,at("rs"),()=>"#111"),et("mataT",yt,at("t"),()=>"#111"),et("luar",Ft,at("rs")),et("luarT",Ft,at("t")),et("lengan",Jt,L,G=>G.k),et("kerusi",At,L.filter(G=>G.duduk),()=>"#d7262e"),et("bendera",At,L.filter((G,ot)=>!G.duduk&&ot%5===0),(G,ot)=>ot%3?Vt:j),et("telefon",yt,L.filter((G,ot)=>ot%9===4),()=>"#d8f2ff")}function Qt(T,L,$){$=$||{};let N=$.duduk?.5:.85;$.duduk?st(.4,.16,.5,"#2b2f3a",0,.42,.22):(pt(.13,.13,.85,"#2b2f3a",-.14,0,0),pt(.13,.13,.85,"#2b2f3a",.14,0,0)),pt(.3,.36,.75,T,0,N,0),$.tanpaLengan||(pt(.09,.09,.55,T,-.4,N+.12,.12,-.5),pt(.09,.09,.55,T,.4,N+.12,.12,-.5)),$.td?(ct(.33,$.td,0,N+1,-.03,1.15),ct(.24,Ot[L],0,N+1.02,.13)):(ct(.27,Ot[L],0,N+1,0,1.1),ct(.275,$.rambut||"#1b1713",0,N+1.12,-.06,.8),$.panjang&&ct(.29,$.rambut||"#1b1713",0,N+.92,-.12,1.2),$.songkok&&pt(.26,.28,.24,"#15151b",0,N+1.15,0)),V(.05,.06,.03,"#111",-.09,N+1,$.td?.36:.27),V(.05,.06,.03,"#111",.09,N+1,$.td?.36:.27)}function Gt(T){o=T,Vt=T.warna.u,j=T.warna.c;let L=T.kaw,$=fe(Vt)?"#111111":"#ffffff";Et&&(d.remove(Et),te(Et),St=null),Et=new ye,d.add(Et),Dt=[],$t=[];let N=["#1b2050","#25205a","#1a1d3a"][L];d.background=new qt(N),d.fog=new tr(d.background,46,95),gt(()=>{V(90,.3,74,L===0?"#3f7d46":L===1?"#5a5c6b":"#467a4c",0,-.3,-2),mt=5;for(let G=0;G<46;G++)V(1+dt()*1.6,.02,.5+dt(),L===1?"#6a6c7c":"#4b8f53",(dt()-.5)*46,0,(dt()-.5)*36);{nt(2,"#fff3c4",-24,27,-40);for(let G=0;G<50;G++)nt(.09+dt()*.08,"#ffffff",(dt()-.5)*90,14+dt()*26,-42)}}),gt(()=>{st(14,1.2,5,"#2b2f3a",0,0,-9.2),V(14,.5,.06,Vt,0,.35,-6.66);for(let G=0;G<14;G++)V(.5,.5,.08,G%2?j:Vt,-6.5+G,.35,-6.65);V(13.8,.05,4.8,zt(Vt,.62),0,1.2,-9.2),[0,1,2].forEach(G=>st(1.5,.4*(3-G),.45,"#3a3f4d",7.9,0,-8+(G-1)*-0+G*.45)),st(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(G=>{st(.3,9,.3,"#9aa0aa",G,0,-11.2),st(.3,9,.3,"#9aa0aa",G,0,-6.9),st(.26,.26,4.4,"#9aa0aa",G,8.8,-9.05)}),st(13,.28,.28,"#9aa0aa",0,8.8,-11.2),st(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((G,ot)=>{st(.35,.4,.4,"#22252e",G,8.35,-6.85),nt(.17,["#ffe45c","#ff8a8a","#fff"][ot%3],G,8.35,-6.75)}),[-7.9,7.9].forEach(G=>{for(let ot=0;ot<3;ot++)st(1.35,1.25,1,"#1d2029",G,0+ot*1.3,-6.4-(G>0,0)),pt(.42,.42,.06,"#4a4f5e",G,.6+ot*1.3,-5.88,Math.PI/2),pt(.16,.16,.08,"#111",G,.6+ot*1.3,-5.85,Math.PI/2)}),Lt(11.2,4.7,0,3.75,-11.28,(G,ot,vt)=>{let Rt=G.createLinearGradient(0,0,0,vt);Rt.addColorStop(0,Vt),Rt.addColorStop(1,zt(Vt,.55)),G.fillStyle=Rt,G.fillRect(0,0,ot,vt),G.save(),G.globalAlpha=.13,G.fillStyle="#fff";for(let pe=0;pe<24;pe+=2)G.beginPath(),G.moveTo(ot/2,vt*1.05),G.arc(ot/2,vt*1.05,ot,Math.PI+pe*Math.PI/24,Math.PI+(pe+1)*Math.PI/24),G.fill();G.restore(),G.fillStyle="#FFE45C",G.fillRect(0,vt*.88,ot,vt*.12);let Tt=(pe,ke)=>Math.min(ke,ot*1.4/Math.max(6,pe.length)),Yt=T.tajuk.toUpperCase(),ae=T.sub.toUpperCase(),we=T.tempat.toUpperCase();Ct(G,Yt,ot/2,vt*.2,Tt(Yt,vt*.17),$),Ct(G,ae,ot/2,vt*.38,Tt(ae,vt*.1),$==="#ffffff"?"#FFE45C":$),Ct(G,we,ot/2,vt*.945,Tt(we,vt*.062),"#111")})}),T.bendera&&[-1,1].forEach(G=>gt(()=>{[-1.1,1.1].forEach(ot=>pt(.03,.03,.5,"#9aa0aa",ot,8.35,0)),st(2.7,1.8,.06,"#ffffff",0,6.55,0),Lt(2.7,1.8,0,7.45,.1,(ot,vt,Rt)=>ot.drawImage(T.bendera,0,0,vt,Rt))},2.7*G,0,-11.1)),[[-4.4,"#ffffff",1,T.tudung>.2?{td:Vt}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:T.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:T.tudung>.2?"#f8fafc":null}]].forEach(([G,ot,vt,Rt])=>gt(()=>{st(.75,.14,.7,"#3a3f4d",0,.3,0),st(.75,.9,.13,"#3a3f4d",0,.42,-.36),Qt(ot,vt,Object.assign({duduk:1},Rt))},G,1.25,-10,0)),gt(()=>{st(.95,1.02,.55,"#a9683a",0,0,0),st(1.1,.1,.7,"#7a4524",0,1.02,0),V(.55,.5,.04,"#FFE45C",0,.3,.29),pt(.02,.02,.4,"#22252e",0,1.1,.1),ct(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ut=gt(()=>{Qt(T.saya.baju,T.saya.kulit,{tanpaLengan:1,songkok:T.saya.songkok,td:T.saya.tudung,rambut:T.saya.rambut,panjang:T.saya.panjang}),V(.12,.12,.04,T.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ut.scale.setScalar(1.12),[-1,1].forEach(G=>{let ot=gt(()=>{pt(.09,.09,.5,T.saya.baju,0,-.5,0),ct(.1,Ot[0],0,-.55,0)},.33*G,1.52,0,0,Ut);ot.userData.s=G,Dt.push(ot)}),[-5,-1.7,1.7,5].forEach((G,ot)=>{let vt=new qi(1.7,11,18,1,!0);vt.translate(0,-5.5,0);let Rt=new oe(vt,new ue({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][ot],transparent:!0,opacity:.1,depthWrite:!1,side:qe,blending:Ki,fog:!1}));Rt.position.set(G,8.4,-6.8),Rt.userData.i=ot,Et.add(Rt),$t.push(Rt)}),gt(()=>{let G=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];G.forEach(([vt,Rt])=>pt(.07,.07,5,"#d8dbe2",vt,0,Rt));let ot=(vt,Rt)=>{for(let Tt=0;Tt<=12;Tt++){let Yt=Tt/12,ae=4.95-Math.sin(Yt*Math.PI)*1;nt(.11,["#ffe9a0","#ffd24d","#fff6d8"][Tt%3],vt[0]+(Rt[0]-vt[0])*Yt,ae,vt[1]+(Rt[1]-vt[1])*Yt)}};ot(G[0],G[1]),ot(G[1],G[2]),ot(G[3],G[4]),ot(G[4],G[5]),ot(G[2],G[5]),[-9.6,9.6].forEach((vt,Rt)=>[-1.2,0,1.2].forEach((Tt,Yt)=>{Math.abs(vt+Tt)<8.6||(pt(.04,.04,4,"#d9b13b",vt+Tt,0,-9.5),st(.85,1.7,.05,Yt%2?j:Vt,vt+Tt+.45,2.2,-9.5))}))});let lt=(G,ot,vt,Rt,Tt,Yt)=>gt(()=>{st(2.9,.95,.95,"#c98a4b",0,0,.3),V(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(ae=>pt(.05,.05,2.5,"#d8dbe2",ae,0,-.6));for(let ae=0;ae<6;ae++)V(.5,.1,2.1,ae%2?"#ffffff":Tt,-1.25+ae*.5,2.45,.1);rt(2.4,.07,.08,"#fff6d8",0,2.3,.4),Yt(),Qt(Tt,1,{td:Rt==="BURGER"?null:"#f1d9a8"}),Lt(2.6,.55,0,2.95,.75,(ae,we,pe)=>{ae.fillStyle="#111",ae.fillRect(0,0,we,pe),Ct(ae,Rt,we/2,pe/2+2,pe*.6,"#FFE45C")})},G,0,ot,vt),et=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((G,ot)=>{pt(.17,.15,.42,G,-.95+ot*.6,1.02,.4)}),at=()=>{st(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(G=>{pt(.13,.15,.14,"#e0a458",G,1.1,.35)}),pt(.08,.08,.3,"#d7262e",.5,1,.35),pt(.08,.08,.3,"#F2B705",.75,1,.35)};lt(-14,1,1.25,"AIR BALANG","#137a55",et),lt(14,0,-1.25,"BURGER","#d7262e",at),lt(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{pt(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let G=0;G<5;G++)V(.4,.09,.1,"#a77a5a",.6,1+G*.05,.2+G*.08)}),L===1&&(lt(14.3,5,-1.35,"APAM BALIK","#F2B705",at),lt(-14.6,11,1.45,"NASI LEMAK","#e07a5f",et),lt(14.6,10,-1.45,"ABC","#7B4FD0",et)),gt(()=>{if(mt=21,L===0){let G=(ot,vt,Rt)=>{[-1.4,1.4].forEach(Tt=>[-1,1].forEach(Yt=>st(.2,.9,.2,"#5f3319",ot+Tt*Rt,0,vt+Yt*Rt))),st(3.8*Rt,1.9*Rt,2.8*Rt,"#9a6237",ot,.9,vt),st(4.7*Rt,.25,2.2*Rt,"#6d2a20",ot,.9+2.2*Rt,vt+.9*Rt,0,.55),st(4.7*Rt,.25,2.2*Rt,"#6d2a20",ot,.9+2.2*Rt,vt-.9*Rt,0,-.55),rt(.7,.8,.06,"#ffd977",ot-1*Rt,1.6,vt+1.42*Rt),rt(.7,.8,.06,"#ffd977",ot+1*Rt,1.6,vt+1.42*Rt)};G(-17,-15,1.2),G(17,-16,1.3),G(-24,-8,1.1),G(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([ot,vt,Rt])=>{pt(.14,.24,Rt,"#7a5634",ot,0,vt,0,.05);for(let Tt=0;Tt<7;Tt++){let Yt=Tt*.9;st(2,.09,.42,Tt%2?"#2f8f4e":"#267a42",ot-.15+Math.cos(Yt)*.9,Rt-.1,vt+Math.sin(Yt)*.9,-Yt,0,-.35)}})}if(L===1){let G=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let ot=0;ot<14;ot++){let vt=-27.5+ot*4.2,Rt=-17;st(4,6.4,3,G[ot%6],vt,0,Rt),V(3.4,2,.1,"#3a4a63",vt,.2,Rt+1.52),rt(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][ot%4],vt,2.5,Rt+1.55),[-1.1,0,1.1].forEach(Tt=>(dt()<.6?rt:V)(.7,1.2,.08,"#ffd977",vt+Tt,4,Rt+1.53))}}L===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([G,ot,vt],Rt)=>{st(7,vt,4,["#5b6a94","#6f7fae","#4f5d86"][Rt%3],G,0,ot);for(let Yt=1.4;Yt<vt-1;Yt+=1.6){V(7,.12,.3,"#8f9cc4",G,Yt-.35,ot+2.1);for(let ae=-2.8;ae<=2.8;ae+=1.12)dt()<.62&&rt(.62,.75,.06,dt()<.3?"#cfe8ff":"#ffd977",G+ae,Yt,ot+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([G,ot,vt])=>{st(2.9,.7,1.5,vt,G,.3,ot),st(1.6,.6,1.35,"#9fd4ee",G-.1,1,ot),[-.9,.9].forEach(Rt=>pt(.32,.32,1.6,"#15151b",G+Rt,.02,ot,Math.PI/2))})}),Pt(L);{let ot=new Ge(.2,.13),vt=new ue({side:qe});Zt=new _n(ot,vt,420);let Rt=new Float32Array(420*4),Tt=new qt;for(let Yt=0;Yt<420;Yt++)b.compose(U.set((dt()-.5)*20,0,-7+dt()*13),F.setFromEuler(K.set(dt()*6,dt()*6,0)),X),Zt.setMatrixAt(Yt,b),Zt.setColorAt(Yt,Tt.set(["#FFE45C",Vt,"#ffffff","#7ce0ff"][Yt%4])),Rt.set([dt()*6.28,dt(),0,0],Yt*4);ot.setAttribute("aP",new di(Rt,4)),vt.onBeforeCompile=Yt=>{Yt.uniforms.uT=It.uT,Yt.vertexShader=Yt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},Zt.frustumCulled=!1,Zt.visible=!1,Et.add(Zt)}}let Ht=0,W=0,S=[];function it(T){let L=f.aspect<1,$=L?.62:1;if(T===2)return{p:new tt(L?1.7:2.6,L?5:4.1,L?-11.1:-10.9),q:new tt(L?-.4:-1.2,.6,L?2:2.5),f:L?62:48};let N=T?new tt(0,3.3,-9):new tt(0,L?1.2:2.2,-2.5),lt=(T?new tt(.2,.17,1):new tt(L?.42:.5,L?.72:.5,1)).normalize(),et=f.clone(),at=T?[[-7*$,.6,-9],[7*$,.6,-9],[-6.6*$,6.8,-11],[6.6*$,6.8,-11]]:[[-13*$,0,-7],[13*$,0,-7],[-11*$,0,12],[11*$,0,12],[-7*$,8.9,-11],[7*$,8.9,-11]];et.fov=34,et.updateProjectionMatrix();let G=5,ot=74;for(let vt=0;vt<22;vt++){let Rt=(G+ot)/2;et.position.copy(N).addScaledVector(lt,Rt),et.lookAt(N),et.updateMatrixWorld(),at.every(([Tt,Yt,ae])=>(U.set(Tt,Yt,ae).project(et),Math.abs(U.x)<.97&&Math.abs(U.y)<(T?.8:.9)))?ot=Rt:G=Rt}return{p:N.clone().addScaledVector(lt,ot),q:N,f:34}}function ft(T,L){W=T;let $=++Ht,N=it(T),lt=f.position.clone(),et=p.target.clone(),at=f.fov,G=vt=>{f.position.lerpVectors(lt,N.p,vt),p.target.lerpVectors(et,N.q,vt),f.fov=at+(N.f-at)*vt,f.updateProjectionMatrix(),f.lookAt(p.target)};if(i.pandang(T),L||n||T===2||at>40){G(1),p.enabled=!0,p.update(),v();return}p.enabled=!1;let ot=0;S.push(vt=>{if($!==Ht)return!0;ot=ot||vt;let Rt=Math.min(1,(vt-ot)/1100);if(G(Rt<.5?4*Rt*Rt*Rt:1-Math.pow(-2*Rt+2,3)/2),Rt>=1)return p.enabled=!0,p.update(),!0}),v()}let y=!1,k=[],H=0,w=.08,M=0,E=0,O=-1,u={fps:0};function v(){!y&&!s&&(y=!0,requestAnimationFrame(P))}function P(T){if(y=!1,s)return;let L=T-H;if(H=T,L>0&&L<400){if(k.push(L),k.length>=30){let et=1e3*k.length/k.reduce((at,G)=>at+G,0);if(k=[],u.fps=Math.round(et),et<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(et<28&&h<=1&&a>240&&o)a=240,Pt(o.kaw);else if(et<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(u.fps),s))return}else r=0}}else k=[];let $=Math.min(.05,L/1e3||0);It.uT.value+=n?0:$;let N=It.uT.value;It.uSorak.value+=(w-It.uSorak.value)*Math.min(1,$*5),It.uHadir.value+=Math.sign(M-It.uHadir.value)*Math.min(Math.abs(M-It.uHadir.value),$*.42),n&&(It.uSorak.value=w,It.uHadir.value=M),It.uHadir.value!==O&&(O=It.uHadir.value,i.hadir(O)),Ut&&(Ut.rotation.y=Math.sin(N*.9)*.28*E,Ut.position.y=1.25+Math.abs(Math.sin(N*4))*.04*E,Dt.forEach(et=>{let at=et.userData.s;et.rotation.z=at*(.25+E*(at>0?1.9+Math.sin(N*5)*.55:.55+Math.sin(N*3.1)*.4)),et.rotation.x=-.5-E*.35})),$t.forEach(et=>{et.rotation.z=Math.sin(N*.7+et.userData.i*1.7)*.4,et.rotation.x=-.55+Math.sin(N*.5+et.userData.i)*.25,et.material.opacity=(.07+It.uSorak.value*.09)*(W===2?.35:1)});let lt=S;S=[],S=lt.filter(et=>et(T)!==!0).concat(S),l.render(d,f),(!document.hidden&&!n||S.length)&&v()}p.addEventListener("change",v),document.addEventListener("visibilitychange",v),t.addEventListener("webglcontextlost",T=>{T.preventDefault(),!s&&i.hilang&&i.hilang()});function _(){let T=e.getBoundingClientRect();s||!T.width||!T.height||(l.setSize(T.width,T.height,!1),f.aspect=T.width/T.height,f.updateProjectionMatrix(),ft(W,!0))}let A=0,q=new ResizeObserver(()=>{cancelAnimationFrame(A),A=requestAnimationFrame(_)});q.observe(e),_();function Z(T){T.hadir!==void 0&&(M=T.hadir),T.kini!==void 0&&(It.uHadir.value=T.kini),T.sorak!==void 0&&(w=T.sorak),T.cakap!==void 0&&(E=T.cakap),T.konfeti!==void 0&&Zt&&(Zt.visible=T.konfeti&&!n),v()}return Object.assign(u,{pasang:T=>{Gt(T),v()},kamera:ft,suasana:Z,keadaan:()=>({hadir:It.uHadir.value,sorak:It.uSorak.value,tuju:w,sudut:W,konfeti:!!(Zt&&Zt.visible),bil:St?St.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(A),q.disconnect(),p.dispose(),document.removeEventListener("visibilitychange",v),Et&&te(Et),[C,z,I,At,Ft,Jt,yt,x].forEach(T=>T.dispose()),Object.values(wt).forEach(T=>T.dispose()),l.dispose()}})}var tf="#111111";function ef(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qe,h=new Pe(34,1,.1,300),d=new tn(16777215,14203274,2);c.add(d);let f=new We(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new We(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Xe(new Uint8Array([120,195,255]),3,1,je);m.needsUpdate=!0;let R=new Ke({vertexColors:!0,gradientMap:m}),g=new ue({color:tf,side:Ae}),x=new ue({vertexColors:!0}),C=null,z=.05,I=new me,Y=new De,B=new $e,b=new tt,F=new tt(1,1,1);function K(_,A){let q=new qt(A),Z=_.attributes.position.count,T=new Float32Array(Z*3);for(let L=0;L<Z;L++)T[L*3]=q.r,T[L*3+1]=q.g,T[L*3+2]=q.b;return _.setAttribute("color",new Fe(T,3)),_}function U(_,A,q,Z,T,L,$,N,lt,et){I.compose(b.set(Z,T,L),Y.setFromEuler(B.set(N||0,$||0,lt||0)),F),_.applyMatrix4(I),K(_,q),(et?C.n:C.g).push(_),A&&(A.applyMatrix4(I),C.h.push(A))}let X=(_,A,q,Z,T,L,$,N,lt,et)=>U(new re(_,A,q),new re(_+z*2,A+z*2,q+z*2),Z,T,L+A/2,$,N,lt,et),Q=(_,A,q,Z,T,L,$,N)=>U(new re(_,A,q),null,Z,T,L+A/2,$,N),J=(_,A,q,Z,T,L,$,N)=>U(new re(_,A,q),null,Z,T,L+A/2,$,N,0,0,1),st=(_,A,q,Z,T)=>U(new Me(_,8,6),null,A,q,Z,T,0,0,0,1),V=(_,A,q,Z,T,L,$,N,lt,et)=>U(new Te(_,A,q,et||12),new Te(_+z,A+z,q+z*2,et||12),Z,T,L+q/2,$,0,N,lt),rt=(_,A,q,Z,T,L)=>{let $=new Me(_,14,10),N=new Me(_+z,14,10);L&&($.scale(1,L,1),N.scale(1,L,1)),U($,N,A,q,Z,T)};function nt(_,A,q,Z,T,L){let $=C;C={g:[],h:[],n:[],t:[]},_();let N=new ye;return[["g",R],["h",g],["n",x]].forEach(([lt,et])=>{C[lt].length&&N.add(new oe(Be(C[lt]),et))}),C.t.forEach(lt=>N.add(lt)),N.position.set(A||0,q||0,Z||0),N.rotation.y=T||0,(L||Ot).add(N),C=$,N}function pt(_,A,q,Z,T,L,$){let N=document.createElement("canvas"),lt=110;N.width=Math.round(_*lt),N.height=Math.round(A*lt),L(N.getContext("2d"),N.width,N.height);let et=new un(N);et.colorSpace=Ne,et.anisotropy=4;let at=new oe(new Ge(_,A),new ue({map:et}));at.position.set(q,Z,T),at.rotation.y=$||0,C.t.push(at)}let ct=(_,A,q,Z,T,L)=>{_.fillStyle=L,_.font=`800 ${T}px PJS, sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(A,q,Z)},gt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Lt=7,Ct=()=>(Lt=Lt*16807%2147483647)/2147483647,Ot;function mt(_,A,q){q=q||{};let Z=q.duduk?.5:.85;q.duduk?X(.4,.16,.5,"#2b2f3a",0,.42,.22):(V(.13,.13,.85,"#2b2f3a",-.14,0,0),V(.13,.13,.85,"#2b2f3a",.14,0,0)),V(.3,.36,.75,_,0,Z,0),q.tanpaLengan||(V(.09,.09,.55,_,-.4,Z+.12,.12,-.5),V(.09,.09,.55,_,.4,Z+.12,.12,-.5)),q.td?(rt(.33,q.td,0,Z+1,-.03,1.15),rt(.24,gt[A],0,Z+1.02,.13)):(rt(.27,gt[A],0,Z+1,0,1.1),rt(.275,"#1b1713",0,Z+1.12,-.06,.8),q.songkok&&V(.26,.28,.24,"#15151b",0,Z+1.15,0)),Q(.05,.06,.03,"#111",-.09,Z+1,q.td?.36:.27),Q(.05,.06,.03,"#111",.09,Z+1,q.td?.36:.27)}let dt=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function It(_,A,q){let Z=new Ei;for(let T=0;T<=_*2;T++){let L=T*Math.PI/_,$=T%2?q:A;Z[T?"lineTo":"moveTo"](Math.sin(L)*$,Math.cos(L)*$)}return Z}function Bt(_,A,q,Z){let T={depth:A,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},L=new Ai(_,T);L.translate(0,0,Z),L.deleteAttribute("uv");let $=L.index?L.toNonIndexed():L;K($,q),C.g.push($)}function At(_){let A=dt[_],q=new ye,Z=C;C={g:[],h:[],n:[],t:[]};let T=(at,G,ot,vt,Rt)=>{let Tt=new Ai(It(at,G,ot),{depth:vt,bevelEnabled:!1});return Tt.translate(0,0,Rt),Tt};if(Bt(It(A.n,A.r,A.r*.62),.1,A.w,-.05),_>=1&&Bt(It(A.n,A.r*.8,A.r*.5),.1,A.w2,.06),_>=3){let at=It(24,A.r*1.28,A.r*.9);Bt(at,.05,"#ffe9a0",-.12)}let L=new Te(A.r*.42,A.r*.42,.34,28).toNonIndexed();L.rotateX(Math.PI/2),L.deleteAttribute("uv"),K(L,A.w),C.g.push(L);let $=new Te(A.r*.33,A.r*.33,.4,28).toNonIndexed();$.rotateX(Math.PI/2),$.deleteAttribute("uv"),K($,A.b),C.g.push($),Bt(It(5,A.r*.22,A.r*.1),.05,"#fff",.2);let N=new oe(Be(C.g),R),lt=_>=3?A.r*1.36:A.r*1.09,et=new oe(T(_>=3?24:A.n,lt,lt*(_>=3?.72:.65),.1,_>=3?-.16:-.09),Ft);return q.add(N,et),C=Z,q}let Ft=new ue({color:tf,side:Ae}),Jt=["#1f6f8b","#1f3a93","#6B3FA0","#a3182e"],yt=["#8fd3e8","#F2C230","#f0a63c","#F2C230"];function kt(_){let A=C,q;C={g:[],h:[],n:[],t:[]},V(.26,.26,1.9,"#fff8e3",0,-.95,0),V(.3,.3,.28,Jt[_],0,-.14,0),rt(.13,"#F2C230",0,0,.32),[-1,1].forEach(L=>V(.16,.16,.1,"#e3d3a6",0,L*.95-.05,0)),q=new ye;let Z=new oe(Be(C.g),R),T=new oe(Be(C.h),Ft);return Z.rotation.z=T.rotation.z=Math.PI/4,q.add(Z,T),C=A,q}function ie(_,A,q,Z){V(.27,.27,.16,"#15151b",q||0,_,Z||0),X(.78,.06,.78,"#15151b",q||0,_+.16,Z||0),rt(.05,A,q||0,_+.25,Z||0),Q(.03,.32,.03,A,(q||0)+.38,_-.1,(Z||0)+.3)}let ut,bt=[],wt=[],Et,St,Ut=[],Dt=null,$t=[],Zt=0;function Vt(_,A){let q=A.jan;Zt=_,Ot&&(c.remove(Ot),Ot.traverse(at=>{at.geometry&&at.geometry.dispose(),at.material&&![R,g,x,Ft].includes(at.material)&&at.material.dispose(),at.isInstancedMesh&&at.dispose()})),Ot=new ye,c.add(Ot),Ut=[],bt=[],wt=[],$t=[],c.background=new qt("#7a1326"),Lt=9,nt(()=>{Q(24,.3,30,"#e9dcc0",0,-.3,0);for(let at=0;at<12;at++)for(let G=0;G<15;G++)(at+G)%2&&Q(2,.01,2,"#dccba6",-11+at*2,0,-14+G*2);X(3,.04,20,"#F2B705",0,0,5),Q(2.4,.05,20,"#C8102E",0,.001,5),X(11,.35,5,"#8f1d2c",0,0,-8),X(9.6,.35,4.2,"#a92338",0,.35,-8.4),Q(9.4,.04,.1,"#F2C230",0,.62,-6.28),Q(10.8,.04,.1,"#F2C230",0,.27,-5.48),X(24,9,.4,"#f4ecda",0,0,-11.2);for(let at=0;at<15;at++)V(.42,.42,7.2,at%2?"#F2C230":"#f7d25a",-5.6+at*.8,.7,-10.8);for(let at=0;at<9;at++)rt(.85,"#E0A90E",-5.6+at*1.4,7.9,-10.6,.55);X(12.4,.5,.9,"#C8102E",0,8,-10.6),Q(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(at=>[-9,-3.5,2,7.5].forEach(G=>{V(.42,.5,8.4,"#fffaf0",at,0,G),X(1.3,.4,1.3,"#F2C230",at,0,G),X(1.3,.35,1.3,"#F2C230",at,8.2,G)})),[-1,1].forEach(at=>{V(.32,.22,.6,"#c8573a",at*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([G,ot,vt])=>rt(vt,G?"#ff9ab0":"#fff",at*4.3+G,ot,-7.4))})}),[2.5,-4].forEach(at=>nt(()=>{V(.04,.04,1.4,"#d9b13b",0,.3,0),V(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let G=0;G<10;G++){let ot=G*Math.PI/5;st(.16,"#fff6c9",Math.cos(ot)*1.2,.5,Math.sin(ot)*1.2)}},0,7,at));let Z=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],T=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(at=>{for(let G=0;G<5;G++)for(let ot=0;ot<2;ot++){let vt=at*(3.1+ot*1.5),Rt=-2.2+G*1.9,Tt=Math.floor(Ct()*9),Yt=nt(()=>{X(.75,.12,.7,"#8f1d2c",0,.3,0),X(.75,.85,.12,"#8f1d2c",0,.42,-.36),mt(Z[(Tt+G)%6],Tt%4,{duduk:1,tanpaLengan:1,td:(Tt+ot)%2?T[Tt%4]:null,songkok:!((Tt+ot)%2)&&Tt%3<2})},vt,0,Rt,-at*.75+Math.PI),ae=[-1,1].map(we=>{let pe=nt(()=>{V(.08,.08,.5,Z[(Tt+G)%6],0,-.25,.22,-1.1),rt(.1,gt[Tt%4],0,.12,.5)},.28*we,1.05,.12,0,Yt);return pe.userData.q=we,pe.userData.f=Ct()*6,pe});Ut.push(...ae)}}),nt(()=>{V(.35,.5,1.1,"#7a4524",0,0,0),V(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),X(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(at=>[-1,1].forEach(G=>rt(.09,"#F2C230",at*.48,1.28,G*.48)))},0,.7,-8.2),ut=new ye,Ot.add(ut);let L=!!A.graduan,$=L?Jt[_]:q?"#1f3a93":"#22252e";nt(()=>{V(.3,.36,.75,$,0,.85,0),L?(V(.36,.5,.8,$,0,.1,0),Q(.09,.8,.04,"#ffffff",0,.75,.36),ie(2.06,yt[_])):q?V(.36,.46,.85,$,0,.06,0):(V(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(G=>rt(.035,"#F2C230",0,1.2+G*.15,.34))),A.tudung?(rt(.33,"#F2C230",0,1.85,-.03,1.15),rt(.24,gt[A.kulit||0],0,1.87,.13)):(rt(.27,gt[A.kulit||0],0,1.85,0,1.1),rt(.275,A.rambut||"#1b1713",0,1.97,-.06,.8),A.panjang&&rt(.29,A.rambut||"#1b1713",0,1.77,-.12,1.2),A.songkok&&V(.26,.28,.24,"#15151b",0,2,0));let at=A.tudung?.36:.27;Q(.05,.06,.03,"#111",-.09,1.85,at),Q(.05,.06,.03,"#111",.09,1.85,at);{let G=new Pn(.065,.016,6,10,Math.PI);G.rotateZ(Math.PI),U(G,null,"#7a2a20",0,1.75,at-.005)}},0,0,0,0,ut),!q&&!L&&[-1,1].forEach(at=>{let G=nt(()=>V(.13,.13,.8,"#22252e",0,-.8,0),.15*at,.82,0,0,ut);G.userData.q=at,bt.push(G)}),[-1,1].forEach(at=>{let G=nt(()=>{V(.09,L?.17:.1,.55,$,0,-.55,0),rt(.1,gt[A.kulit||0],0,-.6,0)},.37*at,1.5,0,0,ut);G.userData.q=at,wt.push(G)});let N=nt(()=>{[[.4,.2,L?yt[_]:["#2a4fc0","#F2C230","#F2C230","#F2C230"][_]],[.405,.05,_?"#C8102E":"#ffffff"]].forEach(([G,ot,vt])=>{let Rt=new Te(G,G,ot,28,1,!1);Rt.scale(1.5,1,1),U(Rt,null,vt,0,1.24,0,0,0,.86)})},0,0,0,0,ut);N.visible=!1,ut.userData.sel=N,Et=L?kt(_):At(_),Ot.add(Et),St=new ye;for(let at=0;at<14;at++){let G=new Ge(.16,9);G.translate(0,4.9,0);let ot=new oe(G,new ue({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:qe,blending:Ki}));ot.rotation.z=at*Math.PI/7,St.add(ot)}St.visible=!1,Ot.add(St);let lt=[90,160,260,420][_];Dt=new _n(new Ge(.2,.13),new ue({side:qe}),lt),Dt.userData.d=[...Array(lt)].map(()=>(()=>{let at=(Ct()-.5)*13;return[at,Ct()*9,Math.abs(at)<1.5?-10+Ct()*3:-10+Ct()*8,Ct()*6.28,.8+Ct()]})());let et=new qt;for(let at=0;at<lt;at++)Dt.setColorAt(at,et.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][at%4]));Dt.visible=!1,Dt.frustumCulled=!1,Ot.add(Dt)}let j=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),fe=_=>_<=0?0:_>=1?1:1+2.4*Math.pow(_-1,3)+1.4*Math.pow(_-1,2),zt=2.4,te=4.8,Pt=6.1,Qt=0,Gt=!1,Ht=new tt,W=new tt;function S(_,A,q){h.position.copy(_),h.fov=q,h.updateProjectionMatrix(),h.lookAt(A)}function it(_,A){let q=h.aspect<1,Z=j(_/zt),T=9-Z*15.4,L=T>-5.6?0:T>-6.4?.35:.7,$=_<zt?1:0;ut.position.set(0,L+$*Math.abs(Math.sin(_*9))*.05,T),ut.rotation.y=Math.PI+j((_-te+.5)/.5)*Math.PI,bt.forEach(Tt=>{Tt.rotation.x=$*Math.sin(_*9)*.6*Tt.userData.q});let N=j((_-3.6)/.5)*(1-j((_-4.4)/.4)),lt=_>5?Math.sin(Math.min(1,(_-5)/.3)*Math.PI/2):0;wt.forEach(Tt=>{Tt.rotation.x=-$*Math.sin(_*9)*.5*Tt.userData.q-N*1.2,Tt.rotation.z=Tt.userData.q*(.15+(Tt.userData.q>0?lt*(2.5+Math.sin(A*8)*.25):0))});let et=j((_-zt)/.7),at=j((_-3.75)/.55),G=Ht.set(.2,1.25,.42).applyAxisAngle(b.set(0,1,0),ut.rotation.y).add(ut.position);Et.position.set(0,2.2+et*1.35,-8.2).lerp(G,at);let ot=(.42+et*.5)*(1-at)+.24*at;Et.scale.setScalar(ot),Et.rotation.set((1-et)*-1.2,et*(1-at)*(A*3.4)+at*ut.rotation.y,0),St.visible=_>zt+.2&&_<4.1,St.position.copy(Et.position).z-=.3,St.rotation.z=A*.5,St.scale.setScalar(j((_-zt-.2)/.5)*(1-j((_-3.7)/.4))),ut.userData.sel.visible=_>4.15,ut.userData.sel.scale.setScalar(Math.max(.01,fe((_-4.15)/.4)));let vt=_>4.6?1:0;Ut.forEach(Tt=>{Tt.rotation.y=-Tt.userData.q*(vt?.32+.3*Math.abs(Math.sin(A*11+Tt.userData.f)):.1)}),Dt.visible=_>4.9,Dt.visible&&(Dt.userData.d.forEach((Tt,Yt)=>{let ae=((Tt[1]-(_-Pt)*Tt[4]*1.4)%9+9)%9;I.compose(b.set(Tt[0]+Math.sin(A*1.5+Tt[3])*.3,ae,Tt[2]),Y.setFromEuler(B.set(A*2+Tt[3],A*1.4+Tt[3],0)),F),Dt.setMatrixAt(Yt,I)}),Dt.instanceMatrix.needsUpdate=!0);let Rt=q?1.25:1;if(_<zt){let Tt=j(_/zt);S(Ht.set(2.4-Tt*1.2,3.1+Tt*.5,T+6.2*Rt),W.set(0,1.7+Tt*.7,T-5),44)}else if(_<4.05){let Tt=j((_-zt)/1.4);S(Ht.set(-1.6+Tt*.9,3.4,-8.2+(4.4-Tt*.9)*Rt),W.set(0,3.2,-8.2),40)}else if(_<4.95){let Tt=j((_-4.05)/.9);S(Ht.set((1-Tt)*1.7,2.75,-6.4+4.6*Rt),W.set(0,2,-6.4),38)}else if(_<Pt){let Tt=j((_-4.95)/1.2);S(Ht.set(-2.3+Tt*.5,3.7,-9.7),W.set(.5,1.3,-1.5),q?58:46)}else{let Tt=j((_-Pt)/1.4);S(Ht.set((1-Tt)*-.9,2.5,-6.4+(5.6+Tt*.5)*Rt),W.set(0,q?1.45:1.35,-6.4),38)}}let ft=!1,y=0,k=[],H=!1,w=!1,M={fps:0};function E(){!ft&&!s&&H&&(ft=!0,requestAnimationFrame(O))}function O(_){if(ft=!1,s)return;let A=_-y;if(y=_,A>0&&A<400){if(k.push(A),k.length>=24){let q=1e3*k.length/k.reduce((Z,T)=>Z+T,0);if(k=[],M.fps=Math.round(q),q<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(q<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(M.fps),s))return}else r=0}}else k=[];Qt+=Math.min(.05,Math.max(0,A/1e3)),u(),!s&&!document.hidden&&!(n&&Gt)&&E()}function u(){it(Qt,Qt),a.render(c,h),Qt>4.6&&!w&&(w=!0,i.tepuk&&i.tepuk()),Qt>=Pt&&!Gt&&(Gt=!0,i.kad())}function v(){let _=e.getBoundingClientRect();s||!_.width||!_.height||(a.setSize(_.width,_.height,!1),h.aspect=_.width/_.height,h.updateProjectionMatrix(),H&&(it(Qt,Qt),a.render(c,h)))}let P=new ResizeObserver(v);return P.observe(e),v(),document.addEventListener("visibilitychange",E),t.addEventListener("webglcontextlost",_=>{_.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(M,{pasang:_=>{Vt(_.tahap,Object.assign({},_.saya,{graduan:!!_.graduan})),Qt=n?Pt:0,Gt=w=!1,H=!0,y=0,E()},langkau:()=>{Qt<Pt&&(Qt=Pt,E())},ke:_=>{Qt=_,E()},masa:()=>Qt,mati:()=>{s=!0,P.disconnect(),document.removeEventListener("visibilitychange",E),Ot&&Ot.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&_.material.dispose(),_.isInstancedMesh&&_.dispose()}),[R,g,x,Ft,m].forEach(_=>_.dispose()),a.dispose()}})}var q_="#111111";function nf(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qe,h=new Pe(34,1,.1,300),d=new tn(16777215,14203274,2);c.add(d);let f=new We(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new We(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Xe(new Uint8Array([120,195,255]),3,1,je);m.needsUpdate=!0;let R=new Ke({vertexColors:!0,gradientMap:m}),g=new ue({color:q_,side:Ae}),x=new ue({vertexColors:!0}),C=null,z=.05,I=new me,Y=new De,B=new $e,b=new tt,F=new tt(1,1,1);function K(M,E){let O=new qt(E),u=M.attributes.position.count,v=new Float32Array(u*3);for(let P=0;P<u;P++)v[P*3]=O.r,v[P*3+1]=O.g,v[P*3+2]=O.b;return M.setAttribute("color",new Fe(v,3)),M}function U(M,E,O,u,v,P,_,A,q,Z){I.compose(b.set(u,v,P),Y.setFromEuler(B.set(A||0,_||0,q||0)),F),M.applyMatrix4(I),K(M,O),(Z?C.n:C.g).push(M),E&&(E.applyMatrix4(I),C.h.push(E))}let X=(M,E,O,u,v,P,_,A,q,Z)=>U(new re(M,E,O),new re(M+z*2,E+z*2,O+z*2),u,v,P+E/2,_,A,q,Z),Q=(M,E,O,u,v,P,_,A)=>U(new re(M,E,O),null,u,v,P+E/2,_,A),J=(M,E,O,u,v,P,_,A)=>U(new re(M,E,O),null,u,v,P+E/2,_,A,0,0,1),st=(M,E,O,u,v)=>U(new Me(M,8,6),null,E,O,u,v,0,0,0,1),V=(M,E,O,u,v,P,_,A,q,Z)=>U(new Te(M,E,O,Z||12),new Te(M+z,E+z,O+z*2,Z||12),u,v,P+O/2,_,0,A,q),rt=(M,E,O,u,v,P)=>{let _=new Me(M,14,10),A=new Me(M+z,14,10);P&&(_.scale(1,P,1),A.scale(1,P,1)),U(_,A,E,O,u,v)};function nt(M,E,O,u,v,P){let _=C;C={g:[],h:[],n:[],t:[]},M();let A=new ye;return[["g",R],["h",g],["n",x]].forEach(([q,Z])=>{C[q].length&&A.add(new oe(Be(C[q]),Z))}),C.t.forEach(q=>A.add(q)),A.position.set(E||0,O||0,u||0),A.rotation.y=v||0,(P||Ot).add(A),C=_,A}function pt(M,E,O,u,v,P,_){let A=document.createElement("canvas"),q=110;A.width=Math.round(M*q),A.height=Math.round(E*q),P(A.getContext("2d"),A.width,A.height);let Z=new un(A);Z.colorSpace=Ne,Z.anisotropy=4;let T=new oe(new Ge(M,E),new ue({map:Z}));T.position.set(O,u,v),T.rotation.y=_||0,C.t.push(T)}let ct=(M,E,O,u,v,P)=>{M.fillStyle=P,M.font=`800 ${v}px PJS, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(E,O,u)},gt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Lt=7,Ct=()=>(Lt=Lt*16807%2147483647)/2147483647,Ot;function mt(M,E,O){O=O||{};let u=O.duduk?.5:.85;O.duduk?X(.4,.16,.5,"#2b2f3a",0,.42,.22):(V(.13,.13,.85,"#2b2f3a",-.14,0,0),V(.13,.13,.85,"#2b2f3a",.14,0,0)),V(.3,.36,.75,M,0,u,0),O.tanpaLengan||(V(.09,.09,.55,M,-.4,u+.12,.12,-.5),V(.09,.09,.55,M,.4,u+.12,.12,-.5)),O.td?(rt(.33,O.td,0,u+1,-.03,1.15),rt(.24,gt[E],0,u+1.02,.13)):(rt(.27,gt[E],0,u+1,0,1.1),rt(.275,"#1b1713",0,u+1.12,-.06,.8),O.songkok&&V(.26,.28,.24,"#15151b",0,u+1.15,0)),Q(.05,.06,.03,"#111",-.09,u+1,O.td?.36:.27),Q(.05,.06,.03,"#111",.09,u+1,O.td?.36:.27)}let dt="#F2C230",It={melayu:{tirai:"#a3254a",pel:"#7a1631",lantai:"#e9dcc0",karpet:"#a3254a",bunga:["#f7a8b8","#ffffff","#e8718a"],sofa:"#ffd98a",bL:"#f3ead2",bP:"#f3ead2",alat:"kompang",tamu:["#137a55","#1f3a93","#6B3FA0","#c8573a","#0b6470","#8f1d2c"],td:.75,sk:.7},cina:{tirai:"#d7182f",pel:"#8f1020",lantai:"#f0dcc0",karpet:"#c8102e",bunga:["#ffd43b","#ff8a8a","#ffffff"],sofa:"#c8102e",bL:"#8f1020",bP:"#d7182f",alat:"gendang",tamu:["#22252e","#8f1d2c","#F2B705","#1f3a93","#e8a0b4","#137a55"],td:0,sk:0},india:{tirai:"#e07b00",pel:"#8a3b00",lantai:"#f3e0b8",karpet:"#b3123a",bunga:["#ff9d1f","#ffd43b","#ffffff"],sofa:"#b3123a",bL:"#fff6e0",bP:"#b3123a",alat:"gendang",tamu:["#6B3FA0","#137a55","#e07b00","#c8102e","#1f3a93","#F2B705"],td:0,sk:0},dayak:{tirai:"#6b3517",pel:"#3d1d0c",lantai:"#c9a26b",karpet:"#8f1d2c",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#a9683a",bL:"#1b1b22",bP:"#c8102e",alat:"gong",tamu:["#1b1b22","#c8102e","#8a5a2b","#137a55","#e9e3cd","#1f3a93"],td:0,sk:0},kdm:{tirai:"#1b1b22",pel:"#0d0d12",lantai:"#d9bd8a",karpet:"#c8102e",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#8f1d2c",bL:"#15151b",bP:"#15151b",alat:"gong",tamu:["#1b1b22","#c8102e","#F2B705","#1f3a93","#e9e3cd","#137a55"],td:0,sk:0},lain:{tirai:"#dfe8f5",pel:"#9fb4d6",lantai:"#ece6da",karpet:"#e8a0b4",bunga:["#f7a8b8","#ffffff","#bfe3c8"],sofa:"#9fb4d6",bL:"#22252e",bP:"#ffffff",alat:"",tamu:["#22252e","#1f3a93","#6B3FA0","#137a55","#c8573a","#e8a0b4"],td:0,sk:0}},Bt=[],At=[],Ft=[],Jt=null,yt=0,kt=(M,E,O,u,v)=>{v=v||1,[[0,0,0,.34],[.38,.12,.08,.28],[-.34,.16,.06,.28],[.05,-.3,.1,.26]].forEach(([P,_,A,q],Z)=>rt(q*v,u[Z%3],M+P*v,E+_*v,O+A))};function ie(M,E,O,u){let v=new ye,P=gt[u.kulit||0],_=M==="P",A=_?O.bP:O.bL,q=[],Z=[],T=u.rambut||"#1b1713";Ot.add(v),nt(()=>{V(.3,.36,.75,A,0,.85,0),_?(V(.35,E==="lain"?.72:.5,.86,A,0,.05,0),E==="cina"&&(Q(.1,.7,.04,dt,0,.85,.34),V(.505,.515,.08,dt,0,.12,0)),E==="india"&&(V(.51,.53,.12,dt,0,.08,0),X(.2,1,.05,dt,.12,.72,.33,0,0,.5)),E==="melayu"&&(V(.44,.47,.1,dt,0,.3,0),V(.37,.39,.09,dt,0,.82,0))):E==="melayu"?(V(.375,.41,.36,dt,0,.7,0),[0,1,2].forEach($=>rt(.035,dt,0,1.2+$*.15,.34))):E==="cina"?(V(.37,.44,.6,A,0,.4,0),[0,1,2,3].forEach($=>Q(.22,.04,.04,dt,0,.95+$*.16,.34))):E==="india"?(V(.37,.42,.62,"#fff6e0",0,.3,0),Q(.5,.06,.04,dt,0,.32,.4),X(.16,.95,.05,"#b3123a",-.12,.74,.33,0,0,-.45)):E==="lain"&&(Q(.2,.4,.04,"#ffffff",0,1.18,.315),Q(.07,.3,.05,"#8f1d2c",0,1.2,.33)),E==="dayak"&&(["#ffd43b","#e4002b","#ffffff","#1f6fd0","#ffd43b"].forEach(($,N)=>V(.325+N*.012,.332+N*.012,.055,$,0,1.42-N*.1,0)),V(.4,.42,.14,"#dfe5ee",0,.78,0),_&&[["#ffd43b",.5],["#1f6fd0",.36],["#ffffff",.22]].forEach(([$,N])=>V(.47-N*.12,.48-N*.12,.07,$,0,N,0))),E==="kdm"&&(Q(.08,.72,.04,dt,0,.86,.34),V(.372,.382,.1,dt,0,.82,0),V(.385,.395,.05,"#c8102e",0,.72,0),V(.315,.325,.06,dt,0,1.48,0),_&&V(.49,.5,.1,dt,0,.12,0)),u.tudung?(rt(.34,"#ffffff",0,1.85,-.03,1.18),rt(.24,P,0,1.87,.14)):(rt(.27,P,0,1.85,0,1.1),rt(.275,T,0,1.97,-.06,.8),_&&rt(.29,T,0,1.77,-.12,1.15));let L=u.tudung?.37:.27;Q(.05,.06,.03,"#111",-.09,1.84,L),Q(.05,.06,.03,"#111",.09,1.84,L),Q(.12,.03,.03,"#b03a4a",0,1.74,L),(E==="melayu"||E==="lain"&&_)&&(_?(V(.2,.23,.07,dt,0,2.18,.02),[-.16,-.08,0,.08,.16].forEach(($,N)=>V(.005,.04,N===2?.24:.15,dt,$,2.24,.1))):(V(.27,.29,.17,"#d6a324",0,2.02,0),X(.12,.42,.06,"#d6a324",.13,2.12,.06,0,0,-.45),X(.12,.28,.06,"#F2C230",-.02,2.14,.1,0,0,-.2))),E==="cina"&&(_?(rt(.15,T,0,2.2,-.06),[-1,1].forEach($=>{V(.02,.02,.4,dt,$*.16,2.12,.02,0,$*-.9),rt(.06,"#ff8a8a",$*.2,2.14,.12)})):(V(.24,.27,.13,"#15151b",0,2.04,0),rt(.06,"#c8102e",0,2.2,0))),E==="india"&&(_?([-.2,-.1,0,.1,.2].forEach($=>rt(.07,$?"#ffffff":"#ff9d1f",$,2.13-Math.abs($)*.4,.06)),rt(.03,"#c8102e",0,1.97,.27)):(rt(.31,"#c8102e",0,2.06,-.02,.72),rt(.06,dt,0,2.12,.27),X(.05,.22,.04,"#ffffff",0,2.18,.22))),E==="dayak"&&(V(.27,.28,.13,_?"#dfe5ee":"#a9683a",0,2.03,0),_?[-.2,-.1,0,.1,.2].forEach($=>V(.004,.035,.34-Math.abs($)*.6,"#dfe5ee",$,2.14,.1)):[-.5,-.25,0,.25,.5].forEach(($,N)=>X(.07,.72,.03,N%2?"#ffffff":"#15151b",$*.32,2.12,-.16,0,.22,-$*.6))),E==="kdm"&&(_?(V(.24,.26,.08,dt,0,2.06,0),[-1,0,1].forEach($=>rt(.07,"#e4002b",$*.15,2.18,.08))):(V(.26,.29,.18,"#c8102e",0,2.02,0),X(.34,.3,.05,"#c8102e",0,2.14,-.1,0,0,.5),Q(.4,.04,.04,dt,0,2.06,.27)))},0,0,0,0,v),_&&(E==="melayu"||E==="lain")&&nt(()=>X(.62,1.25,.05,"#ffffff",0,.85,-.36,0,.08),0,0,0,0,v),_||[-1,1].forEach(L=>{let $=nt(()=>{V(.13,.13,.8,E==="india"?"#fff6e0":E==="melayu"?A:"#22252e",0,-.8,0),X(.2,.09,.32,"#15151b",0,-.84,.06)},.15*L,.82,0,0,v);$.userData.q=L,q.push($)}),[-1,1].forEach(L=>{let $=nt(()=>{V(.09,.11,.55,A,0,-.55,0),rt(.1,P,0,-.6,0),_&&L>0&&kt(0,-.62,.16,O.bunga,.42)},.37*L,1.5,0,0,v);$.userData.q=L,Z.push($)}),v.userData={j:M,kaki:q,tgn:Z},Bt.push(v)}function ut(M){M.traverse(E=>{E.geometry&&E.geometry.dispose(),E.material&&![R,g,x].includes(E.material)&&(E.material.map&&E.material.map.dispose(),E.material.dispose()),E.isInstancedMesh&&E.dispose()})}function bt(M){let E=It[M.tema]?M.tema:"lain",O=It[E],u=M.skala===1;yt=M.skala,Ot&&(c.remove(Ot),ut(Ot)),Ot=new ye,c.add(Ot),Bt=[],At=[],Ft=[],Lt=9,c.background=new qt(u?"#9fd8f0":M.skala?"#3a1b2c":"#f6ead2"),nt(()=>{if(u){Q(60,.3,60,"#5aa552",0,-.3,0);for(let Z=0;Z<40;Z++)Q(.8+Ct(),.02,.4+Ct()*.6,"#6bb862",(Ct()-.5)*40,0,(Ct()-.5)*40);Q(16,.05,26,O.lantai,0,0,0)}else{Q(24,.3,32,O.lantai,0,-.3,0);for(let Z=0;Z<12;Z++)for(let T=0;T<16;T++)(Z+T)%2&&Q(2,.01,2,M.skala?"#d8c39a":"#efe0c0",-11+Z*2,0,-15+T*2)}Q(2.6,.07,20,O.karpet,0,.001,3.4),[-1.36,1.36].forEach(Z=>Q(.1,.08,20,dt,Z,.001,3.4)),X(10,.35,4.6,O.pel,0,0,-8.1),X(8.4,.35,3.6,O.tirai,0,.35,-8.5),Q(8.2,.05,.1,dt,0,.6,-6.68),Q(9.8,.05,.1,dt,0,.25,-5.78)}),nt(()=>{if(E==="india"){[[-3.2,-10],[3.2,-10],[-3.2,-7.2],[3.2,-7.2]].forEach(([Z,T])=>{V(.2,.22,4.4,dt,Z,.7,T);for(let L=0;L<8;L++)rt(.2,L%2?"#ff9d1f":"#ffd43b",Z,1+L*.55,T+.16)}),X(7.2,.4,3.6,O.tirai,0,5.1,-8.6),X(6,.5,2.8,"#b3123a",0,5.5,-8.6),X(3.4,.6,1.8,dt,0,6,-8.6),rt(.4,dt,0,6.95,-8.6);for(let Z=0;Z<13;Z++){let T=.35+Math.abs(Math.sin(Z*.9))*.55;for(let L=0;L<Math.ceil(T/.2);L++)rt(.12,L%2?"#ff9d1f":"#ffd43b",-3+Z*.5,5-L*.2,-6.75)}X(7,4.2,.2,"#c2410c",0,.7,-10.4)}else if(E==="dayak"||E==="kdm"){X(9,5.4,.3,E==="kdm"?"#c9a26b":"#8a5a2b",0,.6,-10.6);for(let Z=0;Z<18;Z++)Q(.1,5.3,.1,E==="kdm"?"#a77f4b":"#6b3f1c",-4.25+Z*.5,.65,-10.4);for(let Z=0;Z<9;Z++)for(let T=0;T<2;T++)X(.52,.52,.06,(E==="kdm"?["#c8102e","#15151b",dt]:["#e4002b","#ffd43b","#15151b"])[(Z+T)%3],-3.6+Z*.9,1.5+T*2.9,-10.32,0,0,.785);[-1,1].forEach(Z=>{V(.24,.3,5.6,"#5b3010",Z*4.6,.3,-9.9)}),X(10.6,.3,3.6,"#4a2510",0,6.05,-9.6,0,.3),[-1,1].forEach(Z=>{V(.55,.55,.14,"#d9b13b",Z*3.1,3.6,-10.1,Math.PI/2),rt(.17,dt,Z*3.1,3.6,-9.95)})}else{X(8.4,5.2,.3,O.pel,0,.6,-10.6),V(4.2,4.2,.3,O.pel,0,5.65,-10.6,Math.PI/2,0,30),Q(7.2,5,.2,O.tirai,0,.6,-10.35);{let T=new Te(3.6,3.6,.2,40);U(T,null,O.tirai,0,5.6,-10.35,0,Math.PI/2,0)}for(let T=0;T<9;T++)Q(.09,5.2,.06,T%2?dt:O.pel,-3.2+T*.8,.65,-10.22);let Z=15;for(let T=0;T<=Z;T++){let L=Math.PI*T/Z;kt(Math.cos(L)*4.05,5.6+Math.sin(L)*4,-10.1,O.bunga,.85)}[1.2,2.6,4].forEach(T=>[-1,1].forEach(L=>kt(L*4.05,T,-10.1,O.bunga,.8))),E==="cina"&&(V(1.15,1.15,.12,dt,0,5.2,-10.1,Math.PI/2,0,30),V(.95,.95,.16,"#c8102e",0,5.2,-10.08,Math.PI/2,0,30),[-1,1].forEach(T=>{Q(.5,.09,.06,dt,T*.3,5.72,-9.96),Q(.09,.42,.06,dt,T*.3,5.62,-9.96),Q(.42,.34,.05,dt,T*.3,5.2,-9.97),Q(.24,.16,.08,"#c8102e",T*.3,5.29,-9.97),Q(.5,.08,.06,dt,T*.3,5.03,-9.96),Q(.36,.28,.05,dt,T*.3,4.66,-9.97),Q(.2,.13,.08,"#c8102e",T*.3,4.74,-9.97)}))}X(3.1,.55,1,O.sofa,0,.7,-8.9),X(3.3,1.5,.28,O.sofa,0,.7,-9.5),[-1.65,1.65].forEach(Z=>{X(.3,.95,1.1,O.sofa,Z,.7,-8.9),rt(.17,dt,Z,1.72,-8.5)}),X(3.3,.1,.32,dt,0,2.2,-9.5),[-1,1].forEach(Z=>{if(V(.36,.24,.7,dt,Z*2.9,.7,-7.6),kt(Z*2.9,1.7,-7.6,O.bunga,1.1),E==="melayu"){V(.03,.03,1.1,dt,Z*2.25,.7,-7.3);for(let T=0;T<3;T++)V(.34-T*.09,.36-T*.09,.1,T%2?"#fff":dt,Z*2.25,1.3+T*.22,-7.3);rt(.1,"#e8718a",Z*2.25,2.02,-7.3)}})}),u?(nt(()=>{[-6.8,6.8].forEach(Z=>[-5,1,7,12].forEach(T=>V(.08,.08,5.2,"#ffffff",Z,0,T)));for(let Z=0;Z<10;Z++){let T=Z%2?"#ffffff":O.karpet==="#ffffff"?"#9fb4d6":O.karpet;[-1,1].forEach(L=>X(7.3,.07,1.72,T,L*3.5,5.75,-4.2+Z*1.72,0,0,L*-.2))}[[-11,-9],[11,-10],[-12,3],[12,2]].forEach(([Z,T])=>{V(.16,.26,5.4,"#8a5a2b",Z,0,T);for(let L=0;L<7;L++)X(2.4,.1,.5,L%2?"#2f8f4e":"#3aa65c",Z+Math.cos(L*.9)*1.05,5.3,T+Math.sin(L*.9)*1.05,-L*.9,0,-.32)})}),nt(()=>{[-1.4,1.4].forEach(Z=>[-1,1].forEach(T=>V(.12,.12,1,"#5f3319",Z*1.3,0,T))),X(5,2.2,3,"#b0713f",0,1,0),X(5.8,.2,2.3,"#7a2f22",0,3.6,.95,0,.6),X(5.8,.2,2.3,"#7a2f22",0,3.6,-.95,0,-.6),Q(.9,1.2,.06,"#ffe9a0",-1.2,1.4,1.52),Q(.9,1.7,.06,"#5f3319",.9,1,1.52)},-12.5,0,-14,.5)):(nt(()=>{X(24,10,.4,M.skala?"#f4ecda":"#fffaf0",0,0,-12),[-11.8,11.8].forEach(Z=>X(.4,10,30,M.skala?"#efe3c8":"#fbf1dc",Z,0,2)),M.skala?[-8,8].forEach(Z=>[-9,-3.5,2,7.5].forEach(T=>{V(.4,.48,9,"#fffaf0",Z,0,T),X(1.2,.4,1.2,dt,Z,0,T),kt(Z,5.4,T+.5,O.bunga,.9)})):[-8.5,8.5].forEach(Z=>{X(2.2,3,.1,"#bfe3f5",Z,2.2,-11.7),X(.1,3,.14,"#ffffff",Z,2.2,-11.65)})}),M.skala&&[2.8,-3.4].forEach(Z=>nt(()=>{V(.04,.04,1.4,"#d9b13b",0,.3,0),V(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let T=0;T<10;T++){let L=T*Math.PI/5;st(.16,"#fff6c9",Math.cos(L)*1.2,.5,Math.sin(L)*1.2)}},0,7.4,Z))),E==="cina"&&nt(()=>[-5.2,5.2].forEach(Z=>[-6.4,-1,4.4].forEach(T=>{V(.02,.02,1,"#111",Z,5,T),rt(.5,"#d7182f",Z,4.6,T,.85),V(.26,.26,.1,dt,Z,4.98,T),V(.26,.26,.1,dt,Z,4.12,T),V(.05,.02,.4,dt,Z,3.72,T)})));let v=[dt,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],P=[3,5,6][M.skala],_=[1,2,2][M.skala];[-1,1].forEach(Z=>{for(let T=0;T<P;T++)for(let L=0;L<_;L++){let $=Z*(2.9+L*1.45),N=-3+T*1.8,lt=Math.floor(Ct()*12),et=(lt+L+T)%2,at=O.tamu[(lt+T)%6],G=nt(()=>{X(.75,.12,.7,u?"#e4002b":"#d9b13b",0,.3,0),X(.75,.85,.12,u?"#e4002b":"#d9b13b",0,.42,-.36),mt(at,lt%4,{duduk:1,tanpaLengan:1,panjang:et,td:et&&Ct()<O.td?v[lt%5]:null,songkok:!et&&Ct()<O.sk})},$,0,N,-Z*.75+Math.PI);[-1,1].forEach(ot=>{let vt=nt(()=>{V(.08,.08,.5,at,0,-.25,.22,-1.1),rt(.1,gt[lt%4],0,.12,.5)},.28*ot,1.05,.12,0,G);vt.userData.q=ot,vt.userData.f=Ct()*6,At.push(vt)})}}),M.skala&&O.alat&&[-1,1].forEach(Z=>{for(let T=0;T<3;T++){let L=8.4+T*1.5,$=Z*2.5,N=nt(()=>{mt(O.alat==="kompang"?"#ffffff":O.bL==="#fff6e0"?"#e07b00":"#c8102e",T,{tanpaLengan:1,songkok:O.sk>0}),O.alat==="kompang"?(V(.4,.36,.14,"#fff8e3",-.3,1.28,.42,Math.PI/2-.2),V(.42,.42,.06,"#8a5a2b",-.3,1.32,.36,Math.PI/2-.2)):O.alat==="gendang"?(V(.42,.34,.7,"#c8102e",0,.75,.7),V(.44,.44,.06,"#fff8e3",0,1.45,.7),V(.43,.43,.05,dt,0,1.38,.7)):([-.55,.55].forEach(lt=>V(.05,.05,1.7,"#5b3010",lt,0,.75)),V(.05,.05,1.2,"#5b3010",0,1.1,.75,0,Math.PI/2),V(.42,.42,.1,"#d9b13b",0,.95,.75,Math.PI/2),rt(.12,dt,0,1,.84))},$,0,L,-Z*1.15);[-1,1].forEach(lt=>{let et=nt(()=>{V(.08,.08,.5,"#ffffff",0,-.25,.22,-1.1),rt(.1,gt[T],0,.12,.5)},.3*lt,1.25,.12,0,N);et.userData.q=lt,et.userData.f=T*.15,Ft.push(et)})}}),ie("L",E,O,M.L),ie("P",E,O,M.P);let A=[120,260,420][M.skala];Jt=new _n(new Ge(.18,.14),new ue({side:qe}),A),Jt.userData.d=[...Array(A)].map(()=>[(Ct()-.5)*11,Ct()*9,-9.6+Ct()*9,Ct()*6.28,.6+Ct()*.8]);let q=new qt;for(let Z=0;Z<A;Z++)Jt.setColorAt(Z,q.set([O.bunga[0],O.bunga[1],O.bunga[2],"#FFE45C"][Z%4]));Jt.visible=!1,Jt.frustumCulled=!1,Ot.add(Jt)}let wt=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),Et=4.2,St=5.6,Ut=7.6,Dt=0,$t=!1,Zt=new tt,Vt=new tt;function j(M,E,O){h.position.copy(M),h.fov=O,h.updateProjectionMatrix(),h.lookAt(E)}function fe(M,E){let O=Math.min(1,M/Et),u=9.5-O*16.7,v=u>-5.7?0:u>-6.6?.35:.7,P=M<Et?1:0,_=wt((M-Et)/.6),A=wt((M-Et-.5)/.7);if(Bt.forEach(T=>{let L=T.userData.j==="L"?1:-1;T.position.set(L*(.48+A*.14),v+P*Math.abs(Math.sin(M*6))*.035-A*.27,u-A*1.38),T.rotation.y=Math.PI*(1-_),T.userData.kaki.forEach($=>{$.rotation.x=P*Math.sin(M*6)*.42*$.userData.q-A*1.45}),T.userData.tgn.forEach($=>{let N=$.userData.q;$.rotation.x=-P*Math.sin(M*6)*.2*N-A*.75,$.rotation.z=N*.15,M>Ut&&L*N<0&&($.rotation.x=-A*.75-(.5+.5*Math.sin(E*1.4))*.1)})}),At.forEach(T=>{T.rotation.y=-T.userData.q*(M>St?.32+.3*Math.abs(Math.sin(E*9+T.userData.f)):.1)}),Ft.forEach(T=>{T.rotation.x=Math.abs(Math.sin(E*7+T.userData.f+T.userData.q))*-.5+.1}),Jt.visible=M>St&&!n,Jt.visible&&(Jt.userData.d.forEach((T,L)=>{let $=((T[1]-(M-Ut)*T[4]*1.1)%9+9)%9;I.compose(b.set(T[0]+Math.sin(E*1.2+T[3])*.3,$,T[2]),Y.setFromEuler(B.set(E*1.6+T[3],E+T[3],0)),F),Jt.setMatrixAt(L,I)}),Jt.instanceMatrix.needsUpdate=!0),zt)return;let q=h.aspect<1,Z=q?1.3:1;if(M<2.4){let T=M/2.4;j(Zt.set(2.2-T,2.6+T*.5,u-5.2*Z+T),Vt.set(0,1.4,u),42)}else if(M<Et+.3){let T=wt((M-2.4)/1.8);j(Zt.set(-1.8+T*1.2,3.4,u+6.4*Z),Vt.set(0,1.9+T*.4,u-4),44)}else{let T=wt((M-Et-.3)/2.6);j(Zt.set((1-T)*2.4,3.1-T*.3,-8.4+(7.2+T*1.6)*Z),Vt.set(0,2.25+(q?.5:.3)*T,-8.6),q?48:40)}}let zt=!1,te=null,Pt=!1,Qt=0,Gt=[],Ht=!1,W=!1,S={fps:0};function it(){zt||(zt=!0,te=new Fn(h,t),te.target.set(0,2.3,-8.6),te.enablePan=!1,te.minDistance=4,te.maxDistance=19,te.minPolarAngle=.5,te.maxPolarAngle=1.52,te.minAzimuthAngle=-1.25,te.maxAzimuthAngle=1.25,te.update(),te.addEventListener("change",ft))}function ft(){!Pt&&!s&&Ht&&(Pt=!0,requestAnimationFrame(y))}function y(M){if(Pt=!1,s)return;let E=M-Qt;if(Qt=M,E>0&&E<400){if(Gt.push(E),Gt.length>=24){let O=1e3*Gt.length/Gt.reduce((u,v)=>u+v,0);if(Gt=[],S.fps=Math.round(O),O<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(O<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(S.fps),s))return}else r=0}}else Gt=[];Dt+=Math.min(.05,Math.max(0,E/1e3)),k(),!s&&!document.hidden&&!(n&&$t)&&ft()}function k(){fe(Dt,Dt),a.render(c,h),Dt>St&&!W&&(W=!0,i.sorak&&i.sorak()),Dt>=Ut&&!$t&&($t=!0,it(),i.kad())}function H(){let M=e.getBoundingClientRect();s||!M.width||!M.height||(a.setSize(M.width,M.height,!1),h.aspect=M.width/M.height,h.updateProjectionMatrix(),Ht&&(fe(Dt,Dt),a.render(c,h)))}let w=new ResizeObserver(H);return w.observe(e),H(),document.addEventListener("visibilitychange",ft),t.addEventListener("webglcontextlost",M=>{M.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(S,{pasang:M=>{bt(M),Dt=n?Ut:0,$t=W=!1,Ht=!0,Qt=0,ft()},langkau:()=>{Dt<Ut&&(Dt=Ut,ft())},ke:M=>{Dt=M,ft()},masa:()=>Dt,gambar:()=>(fe(Dt,Dt),a.render(c,h),t.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,w.disconnect(),te&&te.dispose(),document.removeEventListener("visibilitychange",ft),Ot&&ut(Ot),[R,g,x,m].forEach(M=>M.dispose()),a.dispose()}})}var Y_="#111111";function sf(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new Qe,h=new Pe(34,1,.1,300),d=new tn(16777215,14203274,2);c.add(d);let f=new We(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new We(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Xe(new Uint8Array([120,195,255]),3,1,je);m.needsUpdate=!0;let R=new Ke({vertexColors:!0,gradientMap:m}),g=new ue({color:Y_,side:Ae}),x=new ue({vertexColors:!0}),C=null,z=.05,I=new me,Y=new De,B=new $e,b=new tt,F=new tt(1,1,1);function K(y,k){let H=new qt(k),w=y.attributes.position.count,M=new Float32Array(w*3);for(let E=0;E<w;E++)M[E*3]=H.r,M[E*3+1]=H.g,M[E*3+2]=H.b;return y.setAttribute("color",new Fe(M,3)),y}function U(y,k,H,w,M,E,O,u,v,P){I.compose(b.set(w,M,E),Y.setFromEuler(B.set(u||0,O||0,v||0)),F),y.applyMatrix4(I),K(y,H),(P?C.n:C.g).push(y),k&&(k.applyMatrix4(I),C.h.push(k))}let X=(y,k,H,w,M,E,O,u,v,P)=>U(new re(y,k,H),new re(y+z*2,k+z*2,H+z*2),w,M,E+k/2,O,u,v,P),Q=(y,k,H,w,M,E,O,u)=>U(new re(y,k,H),null,w,M,E+k/2,O,u),J=(y,k,H,w,M,E,O,u)=>U(new re(y,k,H),null,w,M,E+k/2,O,u,0,0,1),st=(y,k,H,w,M)=>U(new Me(y,8,6),null,k,H,w,M,0,0,0,1),V=(y,k,H,w,M,E,O,u,v,P)=>U(new Te(y,k,H,P||12),new Te(y+z,k+z,H+z*2,P||12),w,M,E+H/2,O,0,u,v),rt=(y,k,H,w,M,E)=>{let O=new Me(y,14,10),u=new Me(y+z,14,10);E&&(O.scale(1,E,1),u.scale(1,E,1)),U(O,u,k,H,w,M)};function nt(y,k,H,w,M,E){let O=C;C={g:[],h:[],n:[],t:[]},y();let u=new ye;return[["g",R],["h",g],["n",x]].forEach(([v,P])=>{C[v].length&&u.add(new oe(Be(C[v]),P))}),C.t.forEach(v=>u.add(v)),u.position.set(k||0,H||0,w||0),u.rotation.y=M||0,(E||Ot).add(u),C=O,u}function pt(y,k,H,w,M,E,O){let u=document.createElement("canvas"),v=110;u.width=Math.round(y*v),u.height=Math.round(k*v),E(u.getContext("2d"),u.width,u.height);let P=new un(u);P.colorSpace=Ne,P.anisotropy=4;let _=new oe(new Ge(y,k),new ue({map:P}));_.position.set(H,w,M),_.rotation.y=O||0,C.t.push(_)}let ct=(y,k,H,w,M,E)=>{y.fillStyle=E,y.font=`800 ${M}px PJS, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(k,H,w)},gt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Lt=7,Ct=()=>(Lt=Lt*16807%2147483647)/2147483647,Ot;function mt(y,k,H){H=H||{};let w=H.duduk?.5:.85;H.duduk?X(.4,.16,.5,"#2b2f3a",0,.42,.22):(V(.13,.13,.85,"#2b2f3a",-.14,0,0),V(.13,.13,.85,"#2b2f3a",.14,0,0)),V(.3,.36,.75,y,0,w,0),H.tanpaLengan||(V(.09,.09,.55,y,-.4,w+.12,.12,-.5),V(.09,.09,.55,y,.4,w+.12,.12,-.5)),H.td?(rt(.33,H.td,0,w+1,-.03,1.15),rt(.24,gt[k],0,w+1.02,.13)):(rt(.27,gt[k],0,w+1,0,1.1),rt(.275,"#1b1713",0,w+1.12,-.06,.8),H.songkok&&V(.26,.28,.24,"#15151b",0,w+1.15,0)),Q(.05,.06,.03,"#111",-.09,w+1,H.td?.36:.27),Q(.05,.06,.03,"#111",.09,w+1,H.td?.36:.27)}let dt=[],It,Bt=[],At=null,Ft="ketua",Jt=-1;function yt(y,k){let H=new ye;Ot.add(H);let w=y.jan,M=gt[y.kulit||0];nt(()=>{V(.3,.36,.75,k,0,.85,0),w?V(.36,.46,.85,k,0,.06,0):(V(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(v=>rt(.035,"#F2C230",0,1.2+v*.15,.34))),y.tudung?(rt(.33,y.tudung===!0?"#F2C230":y.tudung,0,1.85,-.03,1.15),rt(.24,M,0,1.87,.13)):(rt(.27,M,0,1.85,0,1.1),rt(.275,y.rambut||"#1b1713",0,1.97,-.06,.8),y.panjang&&rt(.29,y.rambut||"#1b1713",0,1.77,-.12,1.2),y.songkok&&V(.26,.28,.24,"#15151b",0,2,0));let u=y.tudung?.36:.27;Q(.05,.06,.03,"#111",-.09,1.85,u),Q(.05,.06,.03,"#111",.09,1.85,u);{let v=new Pn(.06,.015,6,10,Math.PI);v.rotateZ(Math.PI),U(v,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,H);let E=w?[]:[-1,1].map(u=>{let v=nt(()=>V(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,H);return v.userData.q=u,v}),O=[-1,1].map(u=>{let v=nt(()=>{V(.09,.1,.55,k,0,-.55,0),rt(.1,M,0,-.6,0)},.37*u,1.5,0,0,H);return v.userData.q=u,v});return{G:H,kaki:E,tgn:O}}function kt(y,k,H,w,M){let E=nt(()=>{X(.75,.12,.7,"#8f1d2c",0,.3,0),X(.75,.85,.12,"#8f1d2c",0,.42,-.36),mt(k,y.kulit||0,{duduk:1,tanpaLengan:1,td:y.tudung?y.tudung===!0?"#F2C230":y.tudung:null,songkok:y.songkok})},H,0,w,M);return[-1,1].forEach(O=>{let u=nt(()=>{V(.08,.08,.5,k,0,-.25,.22,-1.1),rt(.1,gt[y.kulit||0],0,.12,.5)},.28*O,1.05,.12,0,E);u.userData.q=O,u.userData.f=Ct()*6,Bt.push(u)}),E}function ie(y){Ft=y.cara,Ot&&(c.remove(Ot),Ot.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&![R,g,x].includes(_.material)&&_.material.dispose(),_.isInstancedMesh&&_.dispose()})),Ot=new ye,c.add(Ot),Bt=[],dt=[],It=null,c.background=new qt(y.w2).multiplyScalar(.55),Lt=11;let k=y.w1,H=y.w2;nt(()=>{Q(24,.3,30,"#e9dcc0",0,-.3,0);for(let _=0;_<12;_++)for(let A=0;A<15;A++)(_+A)%2&&Q(2,.01,2,"#dccba6",-11+_*2,0,-14+A*2);X(3,.04,20,"#F2B705",0,0,5),Q(2.4,.05,20,H,0,.001,5),X(12,.35,5,H,0,0,-8.6),X(9.6,.35,4.2,H,0,.35,-9),Q(9.4,.04,.1,"#F2C230",0,.62,-6.88),Q(11.8,.04,.1,"#F2C230",0,.27,-6.08),X(24,9,.4,"#f4ecda",0,0,-11.6);for(let _=0;_<15;_++)V(.42,.42,7.2,k,-5.6+_*.8,.7,-11.2);for(let _=0;_<9;_++)rt(.85,"#E0A90E",-5.6+_*1.4,7.9,-11,.55);X(12.4,.5,.9,H,0,8,-11),Q(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(_=>[-9,-3.5,2,7.5].forEach(A=>{V(.42,.5,8.4,"#fffaf0",_,0,A),X(1.3,.4,1.3,"#F2C230",_,0,A),X(1.3,.35,1.3,"#F2C230",_,8.2,A)})),[y.takhta?[-1.05,1.05]:[0]].flat().forEach(_=>{X(1.3,.3,1.1,"#F2C230",_,.7,-9.4),X(1.1,.25,.95,H,_,1,-9.35),X(1.2,y.takhta?2.3:1.7,.2,"#F2C230",_,1,-9.9),X(.9,y.takhta?1.7:1.2,.1,H,_,1.35,-9.78),[-1,1].forEach(A=>X(.14,.55,.9,"#F2C230",_+A*.58,1.2,-9.4)),y.takhta&&(rt(.2,"#F2C230",_,3.5,-9.9),[-1,1].forEach(A=>rt(.13,"#F2C230",_+A*.5,3.4,-9.9)))}),X(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),X(2,.08,1,H,-2.3,.75,-4.7),Q(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),Q(.5,.012,.04,"#777",-2.3,.87,-4.68),Q(.5,.012,.04,"#777",-2.3,.87,-4.6),V(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),V(.2,.24,.06,"#333",.5,0,-4),V(.025,.025,1.2,"#555",.5,.05,-4),rt(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(_=>{V(.32,.22,.6,"#c8573a",_*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([A,q,Z])=>rt(Z,A?"#ff9ab0":"#fff",_*5+A,q,-7))})}),y.panji.forEach((_,A)=>{let q=A%2?1:-1,Z=q*(3.3+Math.floor(A/2)*.95);nt(()=>{V(.05,.05,4,"#d9b13b",0,0,0),rt(.11,"#F2C230",0,4.1,0),_.forEach((T,L)=>{let $=1.9/_.length;X(.62,$,.1,T,.1*q,1.75+(_.length-1-L)*$,.06)})},Z,.7,-8.2)}),[2.5,-4].forEach(_=>nt(()=>{V(.04,.04,1.4,"#d9b13b",0,.3,0),V(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let A=0;A<10;A++){let q=A*Math.PI/5;st(.16,"#fff6c9",Math.cos(q)*1.2,.5,Math.sin(q)*1.2)}},0,7,_));let w=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],M=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],E=y.rakan.length?y.rakan:w;[-1,1].forEach(_=>{for(let A=0;A<5;A++)for(let q=0;q<2;q++){let Z=_*(3.1+q*1.5),T=-1.6+A*1.9,L=Math.floor(Ct()*9),$=_*.75+Math.PI;if(Ft==="saksi"&&_===1&&A===0&&q===0){It=kt(y.saya,y.saya.jan?"#1f3a93":"#22252e",Z,T,$);continue}kt({kulit:L%4,tudung:(L+q)%2?M[L%4]:null,songkok:!((L+q)%2)&&L%3<2},A<2?E[(A*2+q+(_>0?1:0))%E.length]:w[(L+A)%6],Z,T,$)}});let O=yt({songkok:!0,kulit:1},"#f7f2e2");if(O.G.position.set(2.2,0,-4.6),O.G.rotation.y=-1.15,O.tgn.forEach(_=>{_.rotation.x=-.9}),nt(()=>{X(.5,.05,.36,H,0,1.12,.62),Q(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,O.G),Ft==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((A,q)=>{let Z=q===2?y.saya:{jan:q%2===0,tudung:q===0?"#e8a0b4":null,panjang:q===4,songkok:q===1,kulit:q*3%4},T=yt(Z,Z.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][q]:"#22252e");T.x=A,dt.push(T)});let _=yt(y.ketua,"#22252e");_.G.position.set(-4.4,0,-5.2),_.G.rotation.y=1,It=dt[2].G}else{let _=yt(Ft==="ketua"?y.saya:y.ketua,(Ft==="ketua"?y.saya:y.ketua).jan?"#1f3a93":"#22252e");_.x=0,dt.push(_),Ft==="ketua"&&(It=_.G)}let u=Ft==="ketua"?300:200;At=new _n(new Ge(.2,.13),new ue({side:qe}),u),At.userData.d=[...Array(u)].map(()=>[(Ct()-.5)*13,Ct()*9,-9+Ct()*12,Ct()*6.28,.8+Ct()]);let v=new qt,P=["#FFE45C","#ffffff",k,H];for(let _=0;_<u;_++)At.setColorAt(_,v.set(P[_%4]));At.visible=!1,At.frustumCulled=!1,Ot.add(At)}let ut=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),bt=2.4,wt=6,Et=8.4,St=10.2,Ut=0,Dt=!1,$t=new tt,Zt=new tt;function Vt(y,k,H,w,M,E,O){h.position.set(y,k,H),h.fov=O,h.updateProjectionMatrix(),h.lookAt(w,M,E)}function j(y,k){let H=h.aspect<1,w=H?1.25:1,M=Ft==="ramai",E=Ft==="saksi",O=y<bt&&!M?1:0,u=ut(y/bt),v=y<bt?0:y<wt?1:y<Et&&!M?2:3;v!==Jt&&(Jt=v,i.babak&&i.babak(v)),dt.forEach((A,q)=>{let Z=ut((y-Et+.4)/.6),T=M?0:ut((y-wt)/.7)*(1-ut((y-Et+.4)/.6));A.G.position.set(A.x-2.3*T,O*Math.abs(Math.sin(y*9))*.05,M?-3.2:9-u*12.3),A.G.rotation.y=Math.PI*(1-Z)+0,A.kaki.forEach(lt=>{lt.rotation.x=O*Math.sin(y*9)*.6*lt.userData.q});let L=ut((y-bt-.4-q*.06)/.5)*(1-ut((y-wt+.4)/.4)),$=!M&&y>wt+.7&&y<Et-.4?1:0,N=y>Et+.3?Math.sin(Math.min(1,(y-Et-.3)/.3)*Math.PI/2):0;A.tgn.forEach(lt=>{let et=lt.userData.q<0;lt.rotation.x=-O*Math.sin(y*9)*.5*lt.userData.q-(et?L*2.55+$*(1.15+Math.sin(k*14)*.06):0)-(M&&y>Et?1.1:0),lt.rotation.z=lt.userData.q*(.15+(et&&!M?N*(2.4+Math.sin(k*8)*.25):0))+(et?$*Math.sin(k*14)*.08:0)+(M&&y>Et?-lt.userData.q*(.3+.25*Math.abs(Math.sin(k*11))):0)})});let P=y>Et?1:0;Bt.forEach(A=>{A.rotation.y=-A.userData.q*(P?.32+.3*Math.abs(Math.sin(k*11+A.userData.f)):.1)}),At.visible=y>Et+.3,At.visible&&(At.userData.d.forEach((A,q)=>{let Z=((A[1]-(y-St)*A[4]*1.4)%9+9)%9;I.compose(b.set(A[0]+Math.sin(k*1.5+A[3])*.3,Z,A[2]),Y.setFromEuler(B.set(k*2+A[3],k*1.4+A[3],0)),F),At.setMatrixAt(q,I)}),At.instanceMatrix.needsUpdate=!0);let _=9-u*12.3;if(y<bt)if(E)Vt(4.6,2.3,.6+1.2*w,0-u*.3,1.5,_-1,H?66:50);else if(M){let A=ut(y/bt);Vt(4.5-A*4,3.2,3.5-A*.5+(w-1)*8,0,1.5,-5,H?58:44)}else Vt(2.4-u*1.2,3.1,_+6.2*w,0,1.9,_-5,44);else if(y<wt){let A=ut((y-bt)/3.4);E&&y>bt+1.7?Vt(5.1,2.15,.9+.6*w,.2,1.55,-4.4,H?58:46):Vt((M?1.6:1.1)-A*.7,2.15,(M?-8-(w-1)*7:-6.6-(w-1)*3)+A*.3,0,1.5,-3.2,M?H?62:46:H?54:38)}else if(y<Et&&!M){let A=ut((y-wt)/2.2);Vt(-.3-A*.5,2.7,-6.7-(w-1)*2,-2.3,1.1,-4.1,H?60:44)}else if(E){let A=ut((y-Et)/1.2);Vt(1.35-A*.2,1.75,-3.6-.5*w,3.1,1.1,-1.6,H?52:44)}else{let A=ut((y-Et)/1.6);Vt((1-A)*-1.6,2.3+A*.2,-3.2+((M?6.6:5.4)+A*.4)*w,0,H?1.35:1.5,-3.2,M&&H?52:38)}}let fe=!1,zt=0,te=[],Pt=!1,Qt=!1,Gt={fps:0};function Ht(){!fe&&!s&&Pt&&(fe=!0,requestAnimationFrame(W))}function W(y){if(fe=!1,s)return;let k=y-zt;if(zt=y,k>0&&k<400){if(te.push(k),te.length>=24){let H=1e3*te.length/te.reduce((w,M)=>w+M,0);if(te=[],Gt.fps=Math.round(H),H<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(H<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(Gt.fps),s))return}else r=0}}else te=[];Ut+=Math.min(.05,Math.max(0,k/1e3)),S(),!s&&!document.hidden&&!(n&&Dt)&&Ht()}function S(){j(Ut,Ut),a.render(c,h),Ut>Et+.2&&!Qt&&(Qt=!0,i.tepuk&&i.tepuk()),Ut>=St&&!Dt&&(Dt=!0,i.kad())}function it(){let y=e.getBoundingClientRect();s||!y.width||!y.height||(a.setSize(y.width,y.height,!1),h.aspect=y.width/y.height,h.updateProjectionMatrix(),Pt&&(j(Ut,Ut),a.render(c,h)))}let ft=new ResizeObserver(it);return ft.observe(e),it(),document.addEventListener("visibilitychange",Ht),t.addEventListener("webglcontextlost",y=>{y.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(Gt,{pasang:y=>{Jt=-1,ie(y),Ut=n?St:0,Dt=Qt=!1,Pt=!0,zt=0,Ht()},langkau:()=>{Ut<St&&(Ut=St,Ht())},ke:y=>{Ut=y,Ht()},masa:()=>Ut,mati:()=>{s=!0,ft.disconnect(),document.removeEventListener("visibilitychange",Ht),Ot&&Ot.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose(),y.isInstancedMesh&&y.dispose()}),[R,g,x,m].forEach(y=>y.dispose()),a.dispose()}})}var Z_="#111111";function rf(i){let t=i.kanvas,e=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),d=[],f=0;l.setPixelRatio(h);let p=new Qe,m=new Pe(40,1,.1,200);p.add(new tn(16777215,14203274,2));let R=new We(16773320,1.8);R.position.set(6,12,9),p.add(R);let g=new Xe(new Uint8Array([120,195,255]),3,1,je);g.needsUpdate=!0;let x=new Ke({vertexColors:!0,gradientMap:g}),C=new ue({color:Z_,side:Ae}),z=new ue({vertexColors:!0}),I=null,Y=.05,B=new me,b=new De,F=new $e,K=new tt,U=new tt(1,1,1);function X(y,k){let H=new qt(k),w=y.attributes.position.count,M=new Float32Array(w*3);for(let E=0;E<w;E++)M[E*3]=H.r,M[E*3+1]=H.g,M[E*3+2]=H.b;return y.setAttribute("color",new Fe(M,3)),y}function Q(y,k,H,w,M,E,O,u,v,P){B.compose(K.set(w,M,E),b.setFromEuler(F.set(u||0,O||0,v||0)),U),y.applyMatrix4(B),X(y,H),(P?I.n:I.g).push(y),k&&(k.applyMatrix4(B),I.h.push(k))}let J=(y,k,H,w,M,E,O,u,v,P)=>Q(new re(y,k,H),new re(y+Y*2,k+Y*2,H+Y*2),w,M,E+k/2,O,u,v,P),st=(y,k,H,w,M,E,O,u)=>Q(new re(y,k,H),null,w,M,E+k/2,O,u),V=(y,k,H,w,M,E,O,u)=>Q(new re(y,k,H),null,w,M,E+k/2,O,u,0,0,1),rt=(y,k,H,w,M)=>Q(new Me(y,8,6),null,k,H,w,M,0,0,0,1),nt=(y,k,H,w,M,E,O,u,v,P)=>Q(new Te(y,k,H,P||12),new Te(y+Y,k+Y,H+Y*2,P||12),w,M,E+H/2,O,0,u,v),pt=(y,k,H,w,M,E)=>{let O=new Me(y,14,10),u=new Me(y+Y,14,10);E&&(O.scale(1,E,1),u.scale(1,E,1)),Q(O,u,k,H,w,M)};function ct(y,k,H,w,M,E){let O=I;I={g:[],h:[],n:[],t:[]},y();let u=new ye;return[["g",x],["h",C],["n",z]].forEach(([v,P])=>{I[v].length&&u.add(new oe(Be(I[v]),P))}),I.t.forEach(v=>u.add(v)),u.position.set(k||0,H||0,w||0),u.rotation.y=M||0,(E||dt).add(u),I=O,u}function gt(y,k,H,w,M,E,O){let u=document.createElement("canvas"),v=110;u.width=Math.round(y*v),u.height=Math.round(k*v),E(u.getContext("2d"),u.width,u.height);let P=new un(u);P.colorSpace=Ne,P.anisotropy=4;let _=new oe(new Ge(y,k),new ue({map:P}));_.position.set(H,w,M),_.rotation.y=O||0,I.t.push(_)}let Lt=(y,k,H,w,M,E)=>{y.fillStyle=E,y.font=`800 ${M}px PJS, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(k,H,w)},Ct=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Ot=7,mt=()=>(Ot=Ot*16807%2147483647)/2147483647,dt;function It(y,k,H){H=H||{};let w=H.duduk?.5:.85;H.duduk?J(.4,.16,.5,"#2b2f3a",0,.42,.22):(nt(.13,.13,.85,"#2b2f3a",-.14,0,0),nt(.13,.13,.85,"#2b2f3a",.14,0,0)),nt(.3,.36,.75,y,0,w,0),H.tanpaLengan||(nt(.09,.09,.55,y,-.4,w+.12,.12,-.5),nt(.09,.09,.55,y,.4,w+.12,.12,-.5)),H.td?(pt(.33,H.td,0,w+1,-.03,1.15),pt(.24,Ct[k],0,w+1.02,.13)):(pt(.27,Ct[k],0,w+1,0,1.1),pt(.275,"#1b1713",0,w+1.12,-.06,.8),H.songkok&&nt(.26,.28,.24,"#15151b",0,w+1.15,0)),st(.05,.06,.03,"#111",-.09,w+1,H.td?.36:.27),st(.05,.06,.03,"#111",.09,w+1,H.td?.36:.27)}function Bt(y,k){let H=new ye;dt.add(H);let w=y.jan,M=Ct[y.kulit||0];ct(()=>{nt(.3,.36,.75,k,0,.85,0),w?nt(.36,.46,.85,k,0,.06,0):(nt(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(v=>pt(.035,"#F2C230",0,1.2+v*.15,.34))),y.tudung?(pt(.33,y.tudung===!0?"#F2C230":y.tudung,0,1.85,-.03,1.15),pt(.24,M,0,1.87,.13)):(pt(.27,M,0,1.85,0,1.1),pt(.275,y.rambut||"#1b1713",0,1.97,-.06,.8),y.panjang&&pt(.29,y.rambut||"#1b1713",0,1.77,-.12,1.2),y.songkok&&nt(.26,.28,.24,"#15151b",0,2,0));let u=y.tudung?.36:.27;st(.05,.06,.03,"#111",-.09,1.85,u),st(.05,.06,.03,"#111",.09,1.85,u);{let v=new Pn(.06,.015,6,10,Math.PI);v.rotateZ(Math.PI),Q(v,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,H);let E=w?[]:[-1,1].map(u=>{let v=ct(()=>nt(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,H);return v.userData.q=u,v}),O=[-1,1].map(u=>{let v=ct(()=>{nt(.09,.1,.55,k,0,-.55,0),pt(.1,M,0,-.6,0)},.37*u,1.5,0,0,H);return v.userData.q=u,v});return{G:H,kaki:E,tgn:O}}let At=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Ft=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],Jt=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),yt={},kt="",ie=0,ut=null;function bt(y,k,H,w,M){M=M||{};let E=y%3===1?Ft[y%5]:null;return ct(()=>{M.kerusi&&(J(.7,.1,.65,M.kerusi,0,.32,0),J(.7,.8,.1,M.kerusi,0,.42,-.34)),It(M.baju||At[y%7],y%4,{duduk:!!M.kerusi,td:E,songkok:!E&&y%4===0,tanpaLengan:!!M.tanpa})},k,M.y||0,H,w)}function wt(y,k,H,w){return M=>ct(()=>{nt(.09,.1,.5,H,0,0,0),pt(.11,Ct[k%4],0,.56,0)},.37*y,w,0,0,M)}function Et(y,k,H,w){ct(()=>{J(1.1,1.05,.7,"#7a4524",0,0,0),J(1.25,.1,.85,w,0,1.05,0),V(.7,.45,.02,w,0,.35,.37),nt(.02,.02,.35,"#333",.2,1.15,.1),pt(.06,"#111",.2,1.52,.1)},y,0,k,H)}function St(y,k,H,w,M,E,O,u,v){ct(()=>{J(y+.3,k+.3,.12,"#111",0,0,-.1),gt(y,k,0,k/2+.15,.02,(P,_,A)=>{P.fillStyle=u,P.fillRect(0,0,_,A),P.fillStyle="#F2C230",P.fillRect(0,A*.86,_,A*.05),Lt(P,i.logo||"",_/2,A*.45,Math.min(A*.5,_/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},H,w,M,v)}function Ut(y,k,H,w){ut=new _n(new Ge(.2,.13),new ue({side:qe}),y),ut.userData.d=[...Array(y)].map(()=>[(mt()-.5)*k,mt()*8,w+mt()*H,mt()*6.28,.8+mt()]);for(let M=0;M<y;M++)ut.setColorAt(M,new qt(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][M%5]));ut.visible=!1,ut.frustumCulled=!1,dt.add(ut)}let Dt={pidato(){ct(()=>{st(26,.3,30,"#e8d6b0",0,-.3,0),J(16,.6,6,"#8f1d2c",0,0,-9),st(15.8,.05,.12,"#F2C230",0,.5,-5.95),J(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(k=>nt(.45,.5,8.6,"#fffaf0",k,0,-11)),[-6.8,6.8].forEach(k=>{J(1.1,2.4,1,"#22252e",k,.6,-7.2),pt(.34,"#555",k,2.1,-6.75),pt(.34,"#555",k,1.3,-6.75)})},0,0,0),St(10,3.6,0,3,-11.7,"","",n),ct(()=>{[-3.6,-2.4,2.4,3.6].forEach((k,H)=>Zt(k,H))},0,.6,-9.6);let y=ct(()=>{},0,.6,0);Vt(y,0,-7.6,"#F2C230"),yt.saya=Bt(r,r.jan?"#6B3FA0":"#1f3a93"),yt.saya.G.position.set(0,.6,-8.5),yt.baris=[];for(let k=0;k<6;k++)yt.baris.push(ct(()=>{for(let H=0;H<9;H++){let w=-6.4+H*1.6+k%2*.5;$t(k*9+H,w,0,Math.PI,"#8f1d2c")}},0,0,-3.4+k*1.7));yt.bendera=[...Array(16)].map((k,H)=>ct(()=>{nt(.03,.03,1.5,"#7a4524",0,0,0),J(.75,.45,.05,H%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+H%8*1.7,1,-3+Math.floor(H/8)*3.4+H%3*.5)),Ut(180,14,14,-8)},baris(){ct(()=>{st(26,.3,24,"#dfe6ef",0,-.3,0);for(let y=0;y<13;y++)for(let k=0;k<12;k++)(y+k)%2&&st(2,.01,2,"#cfd8e4",-12+y*2,0,-11+k*2);J(26,7,.4,"#fffdf0",0,0,-5.2),J(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(y=>{J(2.6,3,.15,"#111",y,2,-4.95),V(2.3,2.7,.1,"#bfe3ff",y,2.15,-4.85)}),nt(.5,.4,.7,"#c8573a",-8,0,-3.6),pt(.8,"#137a55",-8,1.3,-3.6),nt(.5,.4,.7,"#c8573a",9,0,-3.6),pt(.8,"#137a55",9,1.3,-3.6)},0,0,0),yt.saya=Bt(r,r.jan?"#6B3FA0":"#1f3a93"),yt.saya.G.position.set(-2.4,0,0),yt.saya.G.rotation.y=Math.PI/2,yt.q=[...Array(7)].map((y,k)=>{let H=Bt({jan:k%3===1,tudung:k%3===1?Ft[k%5]:null,songkok:k%3===0,kulit:k%4,panjang:!1},k%3===1?["#6B3FA0","#137a55"][k%2]:At[k]);return H.no=k,H.G.rotation.y=-Math.PI/2,H}),yt.idx=0,yt.geser=1,Ut(60,8,4,-2)},kira(){ct(()=>{st(26,.3,26,"#3a3150",0,-.3,0),J(18,.5,9,"#4a3f66",0,0,-5),J(26,10,.4,"#241d38",0,0,-10);for(let y=0;y<9;y++)V(.12,9,.05,y%2?"#F2C230":"#C8102E",-12+y*3,.5,-9.7);[-9,9].forEach(y=>{nt(.1,.1,7,"#888",y,0,-2),J(1,.7,.7,"#22252e",y,6.8,-2)})},0,0,0),St(9,2.4,0,6,-9.4,"","",n),yt.tiang=[-4.6,0,4.6].map((y,k)=>ct(()=>J(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][k],0,0,0),y,.5,-6.6)),yt.calon=[-4.6,0,4.6].map((y,k)=>{let H=Bt(k===1?r:k?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][k]);return H.G.position.set(y,1.5,-6.6),H}),yt.peti=[-4.6,0,4.6].map((y,k)=>ct(()=>{J(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(H=>J(.12,.75,.9,"#777",H,0,0)),J(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][k],0,.85,0),J(1.1,.12,.9,"#111",0,1.75,0)},y,.5,-2.6)),yt.kertas=[...Array(18)].map((y,k)=>ct(()=>st(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ut(260,16,12,-10)},cawangan(){ct(()=>{st(15,.3,16,"#d9b98a",0,-.3,0);for(let y=0;y<15;y++)st(.03,.01,16,"#b8935f",-7+y,0,0);J(15,5.4,.3,"#bfe3d2",0,0,-6.2),J(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(y=>{J(2.2,1.9,.12,"#7a4524",y,2.1,-6),V(1.9,1.6,.1,"#cfeeff",y,2.25,-5.95),J(.08,1.6,.14,"#7a4524",y,2.25,-5.9)}),J(4.6,.9,1.3,"#C8102E",0,0,-4),J(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(y=>{nt(.09,.11,.3,"#cfeeff",y,1,-3.7)}),st(.6,.03,.45,"#fff",0,1.01,-3.8),J(1.2,.9,.7,"#7a4524",6,0,-5),nt(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),St(5.4,1.5,0,3.4,-5.9,"","",n),yt.kipas=ct(()=>{nt(.06,.06,.9,"#555",0,0,0),nt(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(y=>J(1.7,.05,.34,"#f2f2f2",Math.cos(y*2.09)*.95,-.08,Math.sin(y*2.09)*.95,-y*2.09))},0,5,.2),yt.saya=Bt(r,r.jan?"#6B3FA0":"#1f3a93"),yt.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((y,k)=>bt(k+1,y,-5,0,{})),yt.ahli=[];for(let y=0;y<3;y++)for(let k=0;k<5;k++){let H=y*5+k,w=At[H*3%7],M=bt(H,-3.6+k*1.8,-1+y*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][y],baju:w,tanpa:1}),E=ct(()=>{nt(.09,.1,.5,w,0,0,0),pt(.11,Ct[H%4],0,.55,0)},-.36,1.1,0,0,M),O=ct(()=>{nt(.09,.09,.5,w,0,0,0)},.36,.7,.1,0,M),u=ct(()=>{J(.16,.3,.08,"#FFE45C",0,.22,0),J(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,M);yt.ahli.push({g:M,a:E,p:u})}yt.angkat=[2,6,13]},debat(){ct(()=>{st(24,.3,26,"#d7dfe9",0,-.3,0),J(14,.4,6,"#1f2a44",0,0,-6),st(13.8,.05,.1,"#F2C230",0,.33,-2.95),J(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),ct(()=>{J(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),J(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),ct(()=>{gt(3.4,3.4,0,0,0,(y,k,H)=>{y.fillStyle="#111",y.beginPath(),y.arc(k/2,H/2,k*.49,0,7),y.fill(),y.fillStyle="#FFE45C",y.beginPath(),y.arc(k/2,H/2,k*.43,0,7),y.fill(),Lt(y,"VS",k/2,H/2+8,H*.42,"#111")}),I.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([y,k,H])=>{ct(()=>{J(1.1,1.05,.7,"#7a4524",0,.4,0),J(1.25,.1,.85,H,0,1.45,0),V(.7,.45,.02,H,0,.75,.37)},y+k*.85,0,-4.8,k*.75)}),yt.saya=Bt(r,r.jan?"#6B3FA0":"#1f3a93"),yt.saya.G.position.set(-3.2,.4,-5.3),yt.saya.G.rotation.y=.75,yt.lawan=Bt({jan:!1,kulit:2},"#6b1420"),yt.lawan.G.position.set(3.2,.4,-5.3),yt.lawan.G.rotation.y=-.75,yt.ahli=[];for(let y=0;y<4;y++)for(let k=0;k<8;k++){let H=-5.6+k*1.6+y%2*.3;yt.ahli.push({g:bt(y*8+k,H,-.4+y*1.6,Math.PI,{kerusi:"#39445e"}),x:H})}yt.kad=ct(()=>{V(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ut(120,10,8,-7)},pau(){ct(()=>{nt(19,19,.3,"#2a2440",0,-.3,0,0,0,40),J(13,.8,5,"#8f1d2c",0,0,-11),st(12.8,.06,.12,"#F2C230",0,.68,-8.45),J(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(y=>{J(3.4,5.4,.2,"#C8102E",y,2.2,-13.6),V(3,.25,.1,"#F2C230",y,3,-13.4)})},0,0,0),St(9.6,4,0,3,-13.5,"","",n),Et(0,-9.4,0,"#F2C230"),yt.saya=Bt(r,r.jan?"#6B3FA0":"#1f3a93"),yt.saya.G.position.set(0,.8,-10.3),ct(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((y,k)=>$t(k+2,y,0,0,"#F2C230"))},0,.8,-11.6),yt.blok=[];for(let y=0;y<2;y++)for(let k=0;k<3;k++){let H=(k-1)*6.2,w=-4.4+y*6.2,M=new ue({color:"#8a8f99"}),E=new oe(new re(5.6,.14,5.4),M);E.position.set(H,.02,w),dt.add(E);let O=ct(()=>{for(let v=0;v<4;v++)for(let P=0;P<5;P++)$t(v*5+P+y*7+k*3,-2.1+P*1.05,-1.9+v*1.25,Math.PI,"#4a3f66")},H,.1,w),u=ct(()=>{for(let v=0;v<4;v++)for(let P=0;P<5;P++)(v*3+P)%4&&(nt(.07,.08,.6,At[(v+P)%7],-2.35+P*1.05,1.1,-1.9+v*1.25),pt(.1,Ct[P%4],-2.35+P*1.05,1.75,-1.9+v*1.25))},H,.1,w);u.visible=!1,yt.blok.push({g:O,lampu:M,tg:u,st:0})}Ut(260,20,18,-10)}};function $t(y,k,H,w,M){let E=I,O=y%3===1?Ft[y%5]:null;I={g:[],h:[],n:[],t:[]},J(.7,.1,.65,M,0,.32,0),J(.7,.8,.1,M,0,.42,-.34),It(At[y*5%7],y%4,{duduk:!0,td:O,songkok:!O&&y%4===0});let u=new me().makeRotationY(w).setPosition(k,0,H);[...I.g,...I.h].forEach(v=>v.applyMatrix4(u)),E.g.push(...I.g),E.h.push(...I.h),I=E}function Zt(y,k){$t(k+5,y,0,0,"#F2C230")}function Vt(y,k,H,w){let M=dt;dt=y,Et(k,H,0,w),dt=M}let j={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function fe(y,k){j.sorak=Math.max(0,j.sorak-k*.35);let H=j.sorak,w=m.aspect<1,M=(E,O,u)=>{E.tgn.forEach(v=>{v.rotation.x=v.userData.q===O||O===0?u:0})};if(kt==="pidato")yt.baris.forEach((E,O)=>{E.position.y=Math.abs(Math.sin(y*9+O))*.28*H}),yt.bendera.forEach((E,O)=>{E.rotation.z=Math.sin(y*7+O)*.45*(.15+H),E.position.y=H>.05?1:-3}),M(yt.saya,0,-.9-Math.sin(y*3)*.3-H*1.4),zt(Math.sin(y*.18)*1.6,3.7,w?7.4:5.4,0,1.9,-9,w?54:44);else if(kt==="baris")yt.geser=Math.min(1,yt.geser+k*1.6),yt.q.forEach((E,O)=>{let u=O-yt.idx+(1-Jt(yt.geser)),v=-.9+u*1.7,P=0;u<0&&(v=-.9+u*1.2,P=-u*2.6,E.G.rotation.y=-Math.PI/2-.8),E.G.position.set(v,Math.abs(Math.sin(y*9))*.06*(yt.geser<1?1:0),P),E.kaki.forEach(_=>{_.rotation.x=yt.geser<1?Math.sin(y*9)*.5*_.userData.q:0}),E.G.visible=u>-2,E.tgn.forEach(_=>{_.rotation.x=Math.abs(u)<.1&&_.userData.q>0?-1.35+Math.sin(y*9)*.1*(H>0?1:0):0})}),M(yt.saya,-1,-1.35+(H>0?Math.sin(y*9)*.12:0)),zt(-.7+Math.sin(y*.2)*.3,2.2,w?8.6:6.4,-.6,1.55,0,w?46:42);else if(kt==="kira"){let E=j.nilai;(j.tinggi||[.62,1,.8]).forEach((v,P)=>{let _=.2+Jt(E)*v*3.4+(E>.1&&E<1?Math.sin(y*5+P*2)*.06:0);yt.tiang[P].scale.y=_,yt.calon[P].G.position.y=.5+_}),yt.kertas.forEach((v,P)=>{let _=(y*.7+P/18)%1,A=[-4.6,0,4.6][P%3];v.visible=E>0&&E<1,v.position.set(A+Math.sin(P*7)*.3*_,2.4+_*2.2,-2.6-_*3),v.rotation.set(_*5,P,_*3)});let O=E>=1,u=j.juara==null?1:j.juara;O&&!j.sudah&&(j.sudah=1,j.sorak=1),yt.calon.forEach((v,P)=>M(v,0,O&&P===u?-2.8:0)),zt(Math.sin(y*.2)*1.2,3.6+E*.6,w?14.5:7.5,0,(w?1.6:2.7)+E*.5,-6,w?48:42),O&&u===1&&(j.sorak=Math.max(j.sorak,.5))}else if(kt==="cawangan")yt.kipas.rotation.y=y*7,yt.ahli.forEach((E,O)=>{let u=yt.angkat.indexOf(O)>=0;E.a.position.y=1.1+(u?.28+Math.sin(y*6+O)*.05:-.42),E.p.visible=u,E.p.position.y=2+Math.sin(y*4+O)*.08,E.g.position.y=u?.06:Math.max(0,j.panas||0)*Math.abs(Math.sin(y*8+O))*.12}),M(yt.saya,1,-1.1-Math.sin(y*2)*.15),zt(w?1.2+Math.sin(y*.2)*.4:2,w?4.5:4,w?9:7.2,0,w?-.3:1.2,-2.4,w?50:44);else if(kt==="debat"){let E=j.giliran||0;yt.ahli.forEach((O,u)=>{let v=u*7919%100/100<.5+(j.nilai||0)/200;O.g.position.y=H*Math.abs(Math.sin(y*9+u))*.3*(j.nilai>=0===v?1:.15)}),M(yt.saya,0,-.9-(E===1?.8+Math.sin(y*8)*.3:0)),M(yt.lawan,0,-.9-(E===2?.8+Math.sin(y*8)*.3:0)),yt.lawan.G.position.y=.4+(E===2?Math.abs(Math.sin(y*8))*.08:0),yt.saya.G.position.y=.4+(E===1?Math.abs(Math.sin(y*8))*.08:0),zt((j.nilai||0)*-.012+Math.sin(y*.2)*.4,3.3,w?10:6.2,0,w?1.1:2.1,-6,w?50:44)}else kt==="pau"&&(yt.blok.forEach((E,O)=>{E.lampu.color.set(["#8a8f99","#22b463","#e0364c"][E.st]),E.tg.visible=j.undi&&E.st===1,E.tg.position.y=.1+Math.sin(y*6+O)*.06,E.g.position.y=.1+H*Math.abs(Math.sin(y*9+O))*.2*(E.st===1?1:0)}),M(yt.saya,0,-.9-Math.sin(y*2.4)*.5),zt(Math.sin(y*.16)*2,w?9:7.4,w?14.5:10.5,0,w?-1.8:1.2,-6.5,w?54:44));ut&&(ut.visible=H>.35,ut.visible&&(ut.userData.d.forEach((E,O)=>{let u=((E[1]-y*E[4]*1.5)%8+8)%8;B.compose(K.set(E[0],u,E[2]),b.setFromEuler(F.set(y*2+E[3],y+E[3],0)),U),ut.setMatrixAt(O,B)}),ut.instanceMatrix.needsUpdate=!0))}function zt(y,k,H,w,M,E,O){m.position.set(y,k,H),m.fov=O,m.updateProjectionMatrix(),m.lookAt(w,M,E)}function te(y){dt&&(p.remove(dt),dt.traverse(k=>{k.geometry&&k.geometry.dispose()})),dt=new ye,p.add(dt),yt={},ut=null,Ot=7,kt=y,Object.assign(j,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),p.background=new qt({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[y]),Dt[y]()}let Pt=0,Qt=0,Gt=!1,Ht={st:j,pasang:y=>{te(y),W()},get A(){return yt},sorak:y=>{j.sorak=Math.max(j.sorak,y),W()},minta:W,ke:y=>{Qt=y,fe(y,.001),l.render(p,m)},mati:()=>{o=!0,ft.disconnect(),document.removeEventListener("visibilitychange",W),dt&&dt.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose(),y.isInstancedMesh&&y.dispose()}),[x,C,z,g].forEach(y=>y.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function W(){!Gt&&!o&&kt&&(Gt=!0,requestAnimationFrame(it))}function S(){let y=e.getBoundingClientRect();o||!y.width||!y.height||(l.setSize(y.width,y.height,!1),m.aspect=y.width/y.height,kt&&(fe(Qt,.001),l.render(p,m)))}function it(y){if(Gt=!1,o)return;let k=y-Pt,H=Math.min(.05,Math.max(0,k/1e3));if(Pt=y,Qt+=H,k>0&&k<400&&(d.push(k),d.length>=24)){let w=1e3*d.length/d.reduce((M,E)=>M+E,0);d=[],w<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),S()):w<12&&++f>=3&&i.perlahan&&i.perlahan(w)}fe(Qt,H),l.render(p,m),!document.hidden&&(!a||j.sorak>0||kt==="kira"&&j.nilai<1)&&W()}let ft=new ResizeObserver(S);return ft.observe(e),S(),document.addEventListener("visibilitychange",W),t.addEventListener("webglcontextlost",y=>{y.preventDefault(),!o&&i.hilang&&i.hilang()}),Ht}var K_="#111111";function af(i){let t=i.kanvas,e=i.bekas,n=!1,s=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=[],o=0;s.setPixelRatio(r);let l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=i.teks||{},h=i.warna||"#d7263d",d=new Qe,f=new Pe(34,1,.1,300),p=new tn(16777215,10131144,1.7);d.add(p);let m=new We(16774364,1.9);m.position.set(5,12,9),d.add(m);let R=new Xe(new Uint8Array([120,195,255]),3,1,je);R.needsUpdate=!0;let g=new Ke({vertexColors:!0,gradientMap:R}),x=new ue({color:K_,side:Ae}),C=new ue({vertexColors:!0}),z=null,I=.05,Y=new me,B=new De,b=new $e,F=new tt,K=new tt(1,1,1);function U(u,v){let P=new qt(v),_=u.attributes.position.count,A=new Float32Array(_*3);for(let q=0;q<_;q++)A[q*3]=P.r,A[q*3+1]=P.g,A[q*3+2]=P.b;return u.setAttribute("color",new Fe(A,3)),u}function X(u,v,P,_,A,q,Z,T,L,$){Y.compose(F.set(_,A,q),B.setFromEuler(b.set(T||0,Z||0,L||0)),K),u.applyMatrix4(Y),U(u,P),($?z.n:z.g).push(u),v&&(v.applyMatrix4(Y),z.h.push(v))}let Q=(u,v,P,_,A,q,Z,T,L,$)=>X(new re(u,v,P),new re(u+I*2,v+I*2,P+I*2),_,A,q+v/2,Z,T,L,$),J=(u,v,P,_,A,q,Z,T)=>X(new re(u,v,P),null,_,A,q+v/2,Z,T),st=(u,v,P,_,A,q,Z,T)=>X(new re(u,v,P),null,_,A,q+v/2,Z,T,0,0,1),V=(u,v,P,_,A)=>X(new Me(u,8,6),null,v,P,_,A,0,0,0,1),rt=(u,v,P,_,A,q,Z,T,L,$)=>X(new Te(u,v,P,$||12),new Te(u+I,v+I,P+I*2,$||12),_,A,q+P/2,Z,0,T,L),nt=(u,v,P,_,A,q)=>{let Z=new Me(u,14,10),T=new Me(u+I,14,10);q&&(Z.scale(1,q,1),T.scale(1,q,1)),X(Z,T,v,P,_,A)};function pt(u,v,P,_,A,q){let Z=z;z={g:[],h:[],n:[],t:[]},u();let T=new ye;return[["g",g],["h",x],["n",C]].forEach(([L,$])=>{z[L].length&&T.add(new oe(Be(z[L]),$))}),z.t.forEach(L=>T.add(L)),T.position.set(v||0,P||0,_||0),T.rotation.y=A||0,(q||mt).add(T),z=Z,T}function ct(u,v,P,_,A,q,Z){let T=document.createElement("canvas"),L=110;T.width=Math.round(u*L),T.height=Math.round(v*L),q(T.getContext("2d"),T.width,T.height);let $=new un(T);$.colorSpace=Ne,$.anisotropy=4;let N=new oe(new Ge(u,v),new ue({map:$}));N.position.set(P,_,A),N.rotation.y=Z||0,z.t.push(N)}let gt=(u,v,P,_,A,q)=>{u.fillStyle=q,u.font=`800 ${A}px PJS, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(v,P,_)},Lt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Ct=7,Ot=()=>(Ct=Ct*16807%2147483647)/2147483647,mt;function dt(u,v,P){P=P||{};let _=P.duduk?.5:.85;P.duduk?Q(.4,.16,.5,"#2b2f3a",0,.42,.22):(rt(.13,.13,.85,"#2b2f3a",-.14,0,0),rt(.13,.13,.85,"#2b2f3a",.14,0,0)),rt(.3,.36,.75,u,0,_,0),P.tanpaLengan||(rt(.09,.09,.55,u,-.4,_+.12,.12,-.5),rt(.09,.09,.55,u,.4,_+.12,.12,-.5)),P.td?(nt(.33,P.td,0,_+1,-.03,1.15),nt(.24,Lt[v],0,_+1.02,.13)):(nt(.27,Lt[v],0,_+1,0,1.1),nt(.275,"#1b1713",0,_+1.12,-.06,.8),P.songkok&&rt(.26,.28,.24,"#15151b",0,_+1.15,0)),J(.05,.06,.03,"#111",-.09,_+1,P.td?.36:.27),J(.05,.06,.03,"#111",.09,_+1,P.td?.36:.27)}function It(u,v){let P=new ye;mt.add(P);let _=u.jan,A=Lt[u.kulit||0];pt(()=>{rt(.3,.36,.75,v,0,.85,0),_?rt(.36,.46,.85,v,0,.06,0):(rt(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(L=>nt(.035,"#F2C230",0,1.2+L*.15,.34))),u.tudung?(nt(.33,u.tudung===!0?"#F2C230":u.tudung,0,1.85,-.03,1.15),nt(.24,A,0,1.87,.13)):(nt(.27,A,0,1.85,0,1.1),nt(.275,u.rambut||"#1b1713",0,1.97,-.06,.8),u.panjang&&nt(.29,u.rambut||"#1b1713",0,1.77,-.12,1.2),u.songkok&&rt(.26,.28,.24,"#15151b",0,2,0));let T=u.tudung?.36:.27;J(.05,.06,.03,"#111",-.09,1.85,T),J(.05,.06,.03,"#111",.09,1.85,T);{let L=new Pn(.06,.015,6,10,Math.PI);L.rotateZ(Math.PI),X(L,null,"#7a2a20",0,1.75,T-.005)}},0,0,0,0,P);let q=_?[]:[-1,1].map(T=>{let L=pt(()=>rt(.13,.13,.8,"#22252e",0,-.8,0),.15*T,.82,0,0,P);return L.userData.q=T,L}),Z=[-1,1].map(T=>{let L=pt(()=>{rt(.09,.1,.55,v,0,-.55,0),nt(.1,A,0,-.6,0)},.37*T,1.5,0,0,P);return L.userData.q=T,L});return{G:P,kaki:q,tgn:Z}}let Bt=new qt(h),At={};Bt.getHSL(At);let Ft=At.h>.28&&At.h<.55&&At.s>.2?"#d7263d":"#0b6a4f",Jt="",yt=[],kt=[],ie=null,ut=null,bt=[50],wt=-1,Et=0,St=0;function Ut(u,v,P,_,A,q){return pt(()=>{Q(.85,.14,.75,q||"#2b2f3a",0,.3,0),Q(.85,1.05,.14,q||"#2b2f3a",0,.42,-.4),dt(u,v.kulit||0,{duduk:1,td:v.tudung,songkok:v.songkok})},P,0,_,A)}function Dt(u){mt&&(d.remove(mt),mt.traverse(v=>{v.geometry&&v.geometry.dispose()})),mt=new ye,d.add(mt),d.background=new qt(u),Ct=9,yt=[],kt=[],ut=null}function $t(u,v,P,_,A,q){rt(u,u,v,P,A||0,_,q||0,0,0,48)}function Zt(){if(!ut)return;let u=ut.g,v=ut.c.width,P=ut.c.height;u.fillStyle="#0d1b4c",u.fillRect(0,0,v,P);let _=u.createLinearGradient(0,0,v,0);_.addColorStop(0,h),_.addColorStop(.5,"#0d1b4c"),_.addColorStop(1,Ft),u.fillStyle=_,u.fillRect(0,0,v,P*.34),gt(u,c.debat||"DEBAT CALON",v/2,P*.18,P*.19,"#FFE45C"),u.strokeStyle="rgba(255,255,255,.25)",u.lineWidth=3,u.setLineDash([14,12]),u.beginPath(),u.moveTo(60,P*.66),u.lineTo(v-60,P*.66),u.stroke(),u.setLineDash([]),gt(u,c.anda||"ANDA",110,P*.45,34,"#ffb3bd"),gt(u,c.lawan||"LAWAN",120,P*.9,34,"#9ff0cb"),u.strokeStyle="#FFE45C",u.lineWidth=11,u.lineJoin="round",u.beginPath();let A=40;bt.slice(-A).forEach((q,Z)=>{let T=220+Z*(v-300)/(A-1),L=P*.66-(q-50)/50*P*.27;Z?u.lineTo(T,L):u.moveTo(T,L)}),u.stroke(),ut.t.needsUpdate=!0}function Vt(){Jt="debat",Dt("#0b1030"),bt=[50],pt(()=>{$t(16,.3,"#141b45",-.3),$t(6.4,.3,"#2a3aa0",0,0,-.4),$t(6,.02,"#3b4fd0",.3,0,-.4),J(.14,.02,5.4,"#FFE45C",0,.33,.4),Q(22,9,.4,"#19225c",0,0,-7.4);for(let L=0;L<11;L++)st(.16,8.4,.1,L%2?"#5b7cff":"#d7263d",-10+L*2,.2,-7.1);Q(9.8,5.4,.3,"#0b0f26",0,2.1,-6.6),[-1,1].forEach(L=>{let $=L*3.1;Q(1.35,1.1,.75,L<0?h:Ft,$,.3,.55,L*-.35),Q(1.5,.12,.9,"#f4ecda",$,1.4,.55,L*-.35),rt(.02,.02,.3,"#444",$+L*-.42,1.5,.6),nt(.06,"#111",$+L*-.42,1.84,.6)}),Q(3.1,.85,.95,"#f4ecda",0,.3,-2.1),Q(3.3,.12,1.1,"#1f3a93",0,1.15,-2.1),J(.5,.02,.36,"#fff",-.3,1.28,-2),Q(16,.22,.22,"#50566b",0,8.3,1.4),Q(16,.22,.22,"#50566b",0,8.3,-3);for(let L=0;L<7;L++)rt(.24,.34,.5,"#22252e",-6+L*2,7.6,1.4,.5),V(.24,"#fff6c9",-6+L*2,7.55,1.5);for(let L=0;L<3;L++)Q(15,.45+L*.45,1.5,"#10163a",0,-.3,7.4+L*1.7);[-1,1].forEach(L=>{let $=L*5.6,N=4;rt(.05,.3,1.5,"#22252e",$,0,N),Q(.55,.55,1,"#3a4054",$,1.5,N,L*.75),rt(.2,.2,.35,"#111",$-L*.45,1.65,N-.5,1.57),V(.07,"#ff2d2d",$,2.2,N)})},0,0,0);let u=document.createElement("canvas");u.width=1024,u.height=530;let v=new un(u);v.colorSpace=Ne;let P=new oe(new Ge(9.3,4.85),new ue({map:v}));P.position.set(0,4.8,-6.4),mt.add(P),ut={c:u,g:u.getContext("2d"),t:v},Zt();let _=It(i.saya||{kulit:0,songkok:!0},h),A=It({kulit:1},Ft);[[_,-3.3,.35],[A,3.3,-.35]].forEach(([L,$,N])=>{L.G.position.set($,.3,-.35),L.G.rotation.y=N,yt.push(L)});let q=Ut("#6B3FA0",{kulit:2,tudung:"#F2C230"},0,-3,0);q.position.y=.45;let Z=["#F2C230","#e8a0b4","#7fc6b0","#f8fafc"],T=["#1f3a93","#c9452f","#137a55","#8f1d2c","#e9e3cd","#6B3FA0"];for(let L=0;L<3;L++)for(let $=0;$<9;$++){let N=Ut(T[($*2+L)%6],{kulit:($+L)%4,tudung:($+L)%3===0?Z[$%4]:null,songkok:($+L)%5===1},-6+$*1.5+L%2*.5,7.4+L*1.7,Math.PI,"#39418a");N.position.y=.15+L*.45,N.userData.p=L*9+$,kt.push(N)}}let j={setuju:"#22b463",ragu:"#F2B705",bantah:"#e0364c",anda:"#5b7cff"};function fe(u){Jt="sidang",Dt("#1b1440");let v=u.negara.length;pt(()=>{$t(17,.3,"#5a1626",-.3),$t(13,.02,"#7a1f33",0),$t(9.6,.02,"#F2C230",.01),$t(9.4,.02,"#8f2740",.02);for(let _=0;_<40;_++){let A=_*Math.PI/20;Q(1.02,.95,.95,"#7a4524",Math.sin(A)*5.6,0,Math.cos(A)*5.6,A)}for(let _=0;_<40;_++){let A=_*Math.PI/20;J(1.06,.1,1.15,"#c98a4b",Math.sin(A)*5.6,.96,Math.cos(A)*5.6,A)}$t(2.4,.3,"#137a55",.03);for(let _=0;_<26;_++){let A=_*2.4,q=Math.sqrt(_/26)*2.1;nt(.3,["#ff9ab0","#fff","#F2C230","#b28bff"][_%4],Math.sin(A)*q,.5,Math.cos(A)*q)}rt(.5,.7,.5,"#F2C230",0,.3,0),nt(.62,"#3b7dd8",0,1.3,0),nt(.27,"#22b463",.36,1.5,.36),nt(.3,"#22b463",-.4,1.15,.36),nt(.27,"#22b463",.1,1.1,-.5);for(let _=0;_<16;_++){let A=Math.PI*(.52+_/15*.96);Q(3,8.5,.4,_%2?"#f4ecda":"#e6d9b8",Math.sin(A)*14,0,Math.cos(A)*14,A),_%2===0&&st(.3,6.6,.12,"#ffe9a8",Math.sin(A)*13.7,.8,Math.cos(A)*13.7,A)}for(let _=0;_<14;_++){let A=_*Math.PI/7;V(.24,"#fff6c9",Math.sin(A)*5,7.6,Math.cos(A)*5)}},0,0,0),pt(()=>ct(9.4,2.1,0,6.2,-12,(_,A,q)=>{_.fillStyle="#12306E",_.fillRect(0,0,A,q),_.fillStyle="#F2C230",_.fillRect(0,q-22,A,22),gt(_,c.sidang||"SIDANG KEMUNCAK ASEAN",A/2,q*.45,q*.33,"#fff")}),0,0,0);let P=["#22252e","#1f3a93","#4a2a5e","#2d4a3a","#5e3a1c","#22252e","#33415e"];u.negara.forEach((_,A)=>{let q=A*2*Math.PI/v,Z=Math.sin(q),T=Math.cos(q),L=A===0,$=Ut(L?"#1f3a93":P[A%7],L&&i.saya?{kulit:i.saya.kulit,tudung:i.saya.tudung===!0?"#F2C230":i.saya.tudung,songkok:i.saya.songkok}:{kulit:A*3%4,tudung:A===1?"#F2C230":null,songkok:L||A===2||A===9},Z*7.25,T*7.25,q+Math.PI,L?"#8f1d2c":"#F2C230");$.userData.q=q,yt.push({G:$}),pt(()=>{ct(1.75,.5,0,1.36,.02,(at,G,ot)=>{at.fillStyle="#fff",at.fillRect(0,0,G,ot),at.fillStyle=_.w,at.fillRect(0,0,14,ot),gt(at,_.n,G/2+6,ot*.54,Math.min(ot*.52,G/_.n.length*1.45),"#111")},Math.PI),ct(1.75,.5,0,1.36,0,(at,G,ot)=>{at.fillStyle="#fff",at.fillRect(0,0,G,ot),at.fillStyle=_.w,at.fillRect(0,0,14,ot),gt(at,_.n,G/2+6,ot*.54,Math.min(ot*.52,G/_.n.length*1.45),"#111")})},Z*5.15,0,T*5.15,q+Math.PI);let N=new Me(.3,16,12),lt=new oe(N,new ue({color:j[_.s]})),et=new oe(new Me(.37,16,12),x);lt.add(et),lt.position.set(Z*7.25,2.75,T*7.25),lt.userData.i=A,mt.add(lt),kt.push(lt)})}let zt="lebar",te=new tt,Pt=new tt,Qt=new tt,Gt=new tt,Ht=40;function W(){let u=f.aspect<1,v=Math.sin(Et*.25);if(Jt==="debat")return zt==="anda"?(Qt.set(-1.1,2.5,4.3+(u?1.6:0)),Gt.set(-3.1,u?1.55:1.8,0),38):zt==="lawan"?(Qt.set(1.1,2.5,4.3+(u?1.6:0)),Gt.set(3.1,u?1.55:1.8,0),38):zt==="penonton"?(Qt.set(-4.2,3.2,-3.4),Gt.set(1.5,.8,8),u?62:46):(Qt.set(v*1.4,u?4.6:4.2,u?17.5:11.6),Gt.set(0,u?2.1:2.6,-2),u?f.aspect<.5?58:51:44);if(zt==="negara"&&ie!==null){let P=yt[ie].G.userData.q;return Qt.set(Math.sin(P)*1.9,2.7,Math.cos(P)*1.9),Gt.set(Math.sin(P)*7.2,u?.75:1.3,Math.cos(P)*7.2),u?50:40}return zt==="kerusi"?(Qt.set(.9,4.2,10),Gt.set(0,u?.2:1,-3),u?66:50):(Qt.set(Math.sin(v*.5)*14,u?14.5:9.5,u?18.5:14.5),Gt.set(0,u?-1.6:.6,u?1.6:-.6),u?f.aspect<.5?58:52:44)}function S(u){let v=W(),P=u?1:.08;te.lerp(Qt,P),Pt.lerp(Gt,P),Ht+=(v-Ht)*P,f.position.copy(te),f.fov=Ht,f.updateProjectionMatrix(),f.lookAt(Pt),Jt==="debat"?(yt.forEach((_,A)=>{let q=wt===A;_.tgn.forEach(Z=>{let T=Z.userData.q>0;Z.rotation.x=q?-(T?1.25+Math.sin(Et*7)*.35:.75+Math.sin(Et*5)*.2):-.55,Z.rotation.z=Z.userData.q*.12}),_.G.position.y=.3+(q?Math.abs(Math.sin(Et*6))*.03:0)}),kt.forEach(_=>{_.position.y=.15+Math.floor(_.userData.p/9)*.45+(St>0?Math.abs(Math.sin(Et*10+_.userData.p))*.14:0)})):kt.forEach((_,A)=>{_.position.y=2.75+Math.sin(Et*2+A)*.06,_.visible=zt!=="negara"&&!(zt==="kerusi"&&A===0),_.scale.setScalar(ie===A?1.35+Math.sin(Et*6)*.12:1)}),s.render(d,f)}let it=0,ft=!1,y=()=>!!Jt;function k(){!ft&&!n&&y()&&(ft=!0,requestAnimationFrame(H))}function H(u){if(ft=!1,n)return;let v=u-it,P=Math.min(.05,Math.max(0,v/1e3));if(it=u,Et+=P,St>0&&(St-=P),v>0&&v<400&&(a.push(v),a.length>=24)){let _=1e3*a.length/a.reduce((A,q)=>A+q,0);if(a=[],_<40&&r>.8)r=Math.max(.75,r*.75),s.setPixelRatio(r),w();else if(_<12&&++o>=3&&i.perlahan&&(i.perlahan(_),n))return}S(l),!document.hidden&&!l&&k()}function w(){let u=e.getBoundingClientRect();n||!u.width||!u.height||(s.setSize(u.width,u.height,!1),f.aspect=u.width/u.height,y()&&S(!0))}let M=new ResizeObserver(w);M.observe(e),document.addEventListener("visibilitychange",k),t.addEventListener("webglcontextlost",u=>{u.preventDefault(),!n&&i.hilang&&i.hilang()});let E=new Hn;return t.addEventListener("click",u=>{if(Jt!=="sidang"||!i.ketik)return;let v=t.getBoundingClientRect();E.setFromCamera(new Nt((u.clientX-v.left)/v.width*2-1,1-(u.clientY-v.top)/v.height*2),f);let P=9e9,_=-1;yt.forEach((A,q)=>{let Z=new tt().setFromMatrixPosition(A.G.matrixWorld);Z.y=1.4;let T=E.ray.distanceToPoint(Z);T<1.1&&T<P&&(P=T,_=q)}),_>0&&i.ketik(_)}),{st:{},minta:k,pasang:(u,v)=>{u==="sidang"?fe(v):Vt(),ie=null,zt="lebar",w(),k()},pandang:(u,v)=>{zt=u,ie=v===void 0?null:v,k()},cakap:u=>{wt=u,k()},undi:u=>{bt.push(u),Zt(),k()},sorak:()=>{St=2.2,k()},status:(u,v)=>{kt[u]&&kt[u].material.color.set(j[v]),k()},mati:()=>{n=!0,M.disconnect(),document.removeEventListener("visibilitychange",k),mt&&mt.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&(u.material.map&&u.material.map.dispose(),u.material.dispose())}),[g,x,C,R].forEach(u=>u.dispose()),s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}var Zo=.42,Ko=6.6,Jo=1.35,of=1.05,Ir=6,Yo=1118481,J_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function cf(i){let t=Math.PI/Ir,e=c=>Math.max(1,Math.round(((Ko+c*Jo)*t-of)/.82))*Ir,n=1,s=e(0);for(;s<i&&n<12;)s+=e(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*e(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let d=Ko+h*Jo,f=of/d,p=Array(Ir).fill(Math.floor(c/Ir));for(let m=0;m<c%Ir;m++)p[l[m]]++;p.forEach((m,R)=>{for(let g=0;g<m;g++){let x=R*t+f/2+(t-f)*(g+.5)/m;o.push({t:x,r:d,x:-d*Math.cos(x),z:d*Math.sin(x),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var lf=i=>(i*2654435761>>>0)/4294967296;function $_(i){let t=i.kanvas,e=i.bekas,n=i.label,s=new sn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new Qe,c=new Pe(42,1,.1,250),h=new Fn(c,t);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,t.style.touchAction="pan-y",l.add(new tn(16777215,14272394,2.1));let d=new We(16777215,1.7);d.position.set(-8,20,12),l.add(d);let f=new Xe(new Uint8Array([150,215,255]),3,1,je);f.needsUpdate=!0;let p=S=>new Ke({color:S,gradientMap:f}),m=new ue({color:Yo,side:Ae}),R=new wi({color:Yo}),g=null,x=null,C=[],z=null,I=15.6,Y=!1,B="dewan",b=[],F=!1,K=0,U=[],X=0,Q=0,J=null,st=0,V=0,rt=0,nt=!1,pt=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ct=new me,gt=new tt,Lt=new tt(1,1,1),Ct=new tt(1e-4,1e-4,1e-4),Ot=new tt(0,1,0),mt=new qt,dt=new qt("#fffdf0");function It(S){S.traverse(it=>{it.geometry&&it.geometry.dispose(),it.material&&it.material!==m&&it.material!==R&&it.material.dispose(),it.isInstancedMesh&&it.dispose()}),l.remove(S)}function Bt(S,it,ft,y,k,H,w){let M=new oe(new re(S,it,ft),p(y)),E=new oe(new re(S+.1,it+.1,ft+.1),m);M.position.set(k,H,w),E.position.copy(M.position),g.add(M,E)}function At(S){let it=I+4.4,ft=new oe(new Te(it,it,.3,64),p("#fffdf0"));ft.position.y=-.2,g.add(ft),ft=new oe(new Te(it+.25,it+.25,.3,64),new ue({color:Yo})),ft.position.y=-.32,g.add(ft);for(let H=1;H<S;H++){let w=new Ei,M=.06;w.absarc(0,0,I,-M,Math.PI+M,!1),w.absarc(0,0,Ko+H*Jo-.72,Math.PI+M,-M,!0);let E=new Ai(w,{depth:Zo,bevelEnabled:!1,curveSegments:36});E.rotateX(Math.PI/2),ft=new oe(E,p(H%2?"#fff2a8":"#fffdf0")),ft.position.y=H*Zo;let O=new Wi(new sr(E,40),R);O.position.y=H*Zo,g.add(ft,O)}Bt(9,.5,4,"#fff2a8",0,.2,-5.2),Bt(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Bt(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Bt(1.5,3,.35,"#C8102E",0,2.4,-6.7),Bt(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Bt(2.4,.16,.16,"#F2B705",0,1,.4),Bt(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let y=new oe(new Xi(.36,.7,3,10),p("#222")),k=new oe(new Me(.3,14,10),p("#c98f62"));y.position.set(0,1.7,-5.9),k.position.set(0,2.6,-5.9),g.add(y,k)}function Ft(S,it,ft){let y=new _n(S,it,ft);return y.frustumCulled=!1,g.add(y),y}function Jt(S,it,ft,y,k,H){gt.set(ft.x+Math.sin(ft.ry)*k,ft.y+y,ft.z+Math.cos(ft.ry)*k),ct.compose(gt,ft.q,H),S.setMatrixAt(it,ct)}function yt(S,it){let ft=C[S],y=ft.naik*.55,k=Y&&ft===z?Ct:Lt,H=x;Jt(H.badan,S,ft,.62+y,0,k),Jt(H.badanO,S,ft,.62+y,0,k),Jt(H.kep,S,ft,1.28+y,0,k),Jt(H.kepO,S,ft,1.28+y,0,k),it&&(Jt(H.ker,S,ft,.55,-.34,k),Jt(H.meja,S,ft,.28,.5,k),Jt(H.perabot,S,ft,0,0,k)),mt.set(ft.warna),ft.padam&&mt.lerp(dt,.72),H.badan.setColorAt(S,mt),H.ker.setColorAt(S,mt),mt.set(ft.kulit),ft.padam&&mt.lerp(dt,.6),H.kep.setColorAt(S,mt)}function kt(S){Object.keys(x).forEach(it=>{let ft=x[it];(S||!/^(ker|meja|perabot)$/.test(it))&&(ft.instanceMatrix.needsUpdate=!0,ft.boundingSphere=null),ft.instanceColor&&(ft.instanceColor.needsUpdate=!0)}),wt()}let ie="";function ut(S){let it=JSON.stringify(S);if(it===ie){wt();return}ie=it,Vt(),g&&It(g),g=new ye,l.add(g),Y=!1;let ft=S.jumlah,y=cf(ft);I=y.luar,At(y.baris),C=[],z=null;let k=0;S.blok.forEach(w=>{for(let M=0;M<w.n&&k<ft;M++,k++){let E=y.pos[k],O=Math.atan2(-E.x,-E.z),u=!!S.anda&&S.anda.i===k,v={...E,i:k,ry:O,q:new De().setFromAxisAngle(Ot,O),blok:w.nama,warna:u?"#FFC107":w.warna,warnaB:w.warna,kj:u?!!S.anda.kj:k<S.kj,me:u,nama:u?S.anda.nama:"",kulit:J_[Math.floor(lf(k+1)*5)],naik:0,padam:!1};u&&(z=v),C.push(v)}});let H=C.length;if(x={badan:Ft(new Xi(.25,.42,2,8),p("#fff"),H),badanO:Ft(new Xi(.3,.42,2,8),m,H),kep:Ft(new Me(.21,10,7),p("#fff"),H),kepO:Ft(new Me(.255,10,7),m,H),ker:Ft(new re(.66,.85,.12),p("#fff"),H),meja:Ft(new re(.78,.5,.3),p("#c98a4b"),H),perabot:Ft(Be([new re(.75,.94,.21).translate(0,.55,-.34),new re(.86,.58,.38).translate(0,.28,.5)]),m,H)},C.forEach((w,M)=>yt(M,!0)),z){let w=new ue({color:Yo}),M=new oe(new Pn(.62,.1,8,28),w),E=new oe(new qi(.3,.6,4),w);M.rotation.x=Math.PI/2,E.rotation.x=Math.PI,M.position.set(z.x,z.y+.06,z.z),E.position.set(z.x,z.y+2.5,z.z),z.tanda=[M,E],g.add(M,E)}kt(!0),Zt(B==="anda"&&!z?"dewan":B,!0)}function bt(S){S!==o&&(o=S,s.setPixelRatio(S))}function wt(){!F&&!nt&&(F=!0,requestAnimationFrame(Et))}function Et(S){F=!1,!(nt||!t.isConnected||!e.clientWidth)&&(b=b.filter(it=>it(S)!==!0),bt(a),s.render(l,c),Ut(),St(S),clearTimeout(rt),a<r&&!b.length&&(rt=setTimeout(()=>{!nt&&!F&&e.clientWidth&&(bt(r),s.render(l,c))},300)),b.length&&wt())}function St(S){let it=S-K;if(K=S,it>250||it<=0){U=[];return}if(U.push(it),U.length<24)return;let ft=1e3*U.length/U.reduce((y,k)=>y+k,0);U=[],ft<45&&a>1?a=Math.max(1,a-.25):ft<15&&a<=1?++Q===2&&i.perlahan&&i.perlahan(Math.round(ft)):Q=0,W.fps=Math.round(ft)}function Ut(){if(n){if(!z||Y){n.hidden=!0;return}gt.set(z.x,z.y+3,z.z).project(c),n.hidden=gt.z>1||Math.abs(gt.x)>1||Math.abs(gt.y)>1,n.style.transform=`translate(${(gt.x+1)/2*e.clientWidth}px,${(1-gt.y)/2*e.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",wt);function Dt(S){if(S==="anda"&&z){let k=new tt(-z.x,0,-z.z).normalize();return[new tt(z.x,z.y+2.45,z.z),new tt(z.x,z.y+2.29,z.z).addScaledVector(k,.5),62]}if(S==="speaker")return[new tt(0,6.2,-7.4),new tt(0,1.6,6),68];let it=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),ft=Math.max(.75,I/15.6),y=Math.max((I+1)/Math.tan(it),36*ft);return[new tt(0,y*.74,3*ft+y*.67),new tt(0,.5,3.4*ft),42]}function $t(S){!z||Y===S||(Y=S,z.tanda.forEach(it=>{it.visible=!S}),yt(z.i,!0),kt(!0))}function Zt(S,it){B=S;let ft=++V,[y,k,H]=Dt(S),w=c.position.clone(),M=h.target.clone(),E=c.fov,O=0;h.enabled=!1,$t(!1);let u=P=>{c.position.lerpVectors(w,y,P),h.target.lerpVectors(M,k,P),c.fov=E+(H-E)*P,c.updateProjectionMatrix(),c.lookAt(h.target)},v=()=>{h.enabled=!0,h.update(),S==="anda"&&$t(!0),wt()};if(it||pt){u(1),v();return}b.push(P=>{if(ft!==V)return!0;O=O||P;let _=Math.min(1,(P-O)/1e3);if(u(_<.5?4*_*_*_:1-Math.pow(-2*_+2,3)/2),_>=1)return v(),!0}),wt()}function Vt(){st++,J=null,x&&C.some(S=>S.naik||S.padam)&&(C.forEach((S,it)=>{S.naik=0,S.padam=!1,yt(it)}),kt())}function j(S,it,ft){Vt();let y=st,k=C.length,H=pt?1:4200,w=0,M=C.map(u=>[u.i,(u.me?-9:0)+(u.kj?0:5)+lf(u.i+7)]).sort((u,v)=>u[1]-v[1]),E=new Array(k).fill(!1);M.slice(0,S.sokong).forEach(u=>{E[u[0]]=!0});let O=u=>{let v=0,P=0,_=!1;C.forEach((A,q)=>{let Z=Math.max(0,Math.min(1,(u-q/k)*14));Z>0&&(E[q]?v++:P++);let T=E[q]?Z:0,L=!E[q]&&Z>.5;(T!==A.naik||L!==A.padam)&&(A.naik=T,A.padam=L,yt(q),_=!0)}),_&&kt(),it(v,P)};J=()=>{J=null,st++,O(2),ft&&ft()},Zt("dewan",!0),b.push(u=>{if(y!==st)return!0;w=w||u;let v=(u-w)/H;if(v>1.08)return J(),!0;O(v)}),wt()}let fe=new Hn,zt=new Nt,te=null;t.addEventListener("pointerdown",S=>{te=[S.clientX,S.clientY]}),t.addEventListener("pointercancel",()=>{te=null}),t.addEventListener("pointerup",S=>{if(!te||!x||Math.hypot(S.clientX-te[0],S.clientY-te[1])>8)return;let it=t.getBoundingClientRect();zt.set((S.clientX-it.left)/it.width*2-1,1-(S.clientY-it.top)/it.height*2),fe.setFromCamera(zt,c);let ft=fe.intersectObjects([x.badanO,x.kepO,x.perabot],!1)[0];i.ketik&&i.ketik(ft?C[ft.instanceId]:null)}),e.addEventListener("wheel",S=>{S.ctrlKey||S.stopPropagation()},{capture:!0,passive:!0}),t.addEventListener("webglcontextlost",S=>{S.preventDefault(),!nt&&i.hilang&&i.hilang()});let Pt=0,Qt=0;function Gt(){let S=e.clientWidth,it=e.clientHeight;!S||!it||((S!==Pt||it!==Qt)&&(Pt=S,Qt=it,s.setSize(S,it,!1),c.aspect=S/it,c.updateProjectionMatrix(),Zt(B,!0)),wt())}let Ht=new ResizeObserver(Gt);Ht.observe(e);let W={data:ut,ke:Zt,undi:j,batalUndi:Vt,langkau:()=>{J&&J()},saiz:Gt,fps:0,latar:S=>{l.background=new qt(S),wt()},ahli:()=>C,skrin:S=>{let it=C[S];return gt.set(it.x,it.y+1.2,it.z).project(c),[(gt.x+1)/2*e.clientWidth,(1-gt.y)/2*e.clientHeight]},mati:()=>{nt=!0,Ht.disconnect(),h.dispose(),g&&It(g),s.dispose()}};return W}window.NusaDewan3DEnjin={buat:$_,susun:cf,buatUndi:Ku,buatPejabat:$u,buatCeramah:Qu,buatGelaran:ef,buatSumpah:sf,buatMini:rf,buatPentas:af,buatKahwin:nf};})();
