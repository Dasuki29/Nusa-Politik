(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var xr=1,Mh=2,Is=3,Li=0,Re=1,Ke=2,Zi=0,Ls=1,Ki=2,Ol=3,Bl=4,Sh=5;var Ji=100,bh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,_s=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,ti=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,mi=301,Di=302,yr=303,vr=304,Sa=1e3,Kn=1001,ba=1002,He=1003,Qa=1004;var Jl=1005;var vn=1006,Vh=1007;var $i=1008;var Tn=1009,$l=1010,jl=1011,Ds=1012,to=1013,Hn=1014,un=1015,Wn=1016,eo=1017,no=1018,ji=1020,Ql=35902,tc=35899,ec=1021,nc=1022,Ln=1023,jn=1026,ei=1027,tn=1028,io=1029,Ni=1030,so=1031;var ro=1033,Mr=33776,Sr=33777,br=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,wr=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,So=37813,bo=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var Ks=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,gi="",Be="srgb",Js="srgb-linear",$s="linear",Ie="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,$h=35044;var ac="300 es",Nn=2e3,xs=2001;function ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=js("canvas");return i.style.display="block",i}var Lc={},ys=null;function oc(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function Qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,ce(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[ma]:ma,[_a]:va,[xa]:xa,[_s]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:_s},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ms=Math.PI/180,vs=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gf(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function _f(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function xf(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Tf(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(i){return i*ms}function Ef(i){return i*vs}function Af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bo={DEG2RAD:ms,RAD2DEG:vs,generateUUID:Qi,clamp:_e,euclideanModulo:lc,mapLinear:mf,inverseLerp:gf,lerp:qs,damp:_f,pingpong:xf,smoothstep:yf,smootherstep:vf,randInt:Mf,randFloat:Sf,randFloatSpread:bf,seededRandom:Tf,degToRad:wf,radToDeg:Ef,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Rf,normalize:iu,denormalize:nu},Lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],A=r[a+3];if(f!==A||l!==d||c!==p||h!==m){let g=l*d+c*p+h*m+f*A;g<0&&(d=-d,p=-p,m=-m,A=-A,g=-g);let _=1-o;if(g<.9995){let C=Math.acos(g),B=Math.sin(C);_=Math.sin(_*C)/B,o=Math.sin(o*C)/B,l=l*_+d*o,c=c*_+p*o,h=h*_+m*o,f=f*_+A*o}else{l=l*_+d*o,c=c*_+p*o,h=h*_+m*o,f=f*_+A*o;let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*d,t[e+1]=l*m+h*d+c*f-o*p,t[e+2]=c*m+h*p+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"YZX":this._x=d*h*f+c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f-d*p*m;break;case"XZY":this._x=d*h*f-c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f+d*p*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new J,Nc=new Ne,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],m=n[8],A=s[0],g=s[3],_=s[6],C=s[1],B=s[4],P=s[7],W=s[2],D=s[5],v=s[8];return r[0]=a*A+o*C+l*W,r[3]=a*g+o*B+l*D,r[6]=a*_+o*P+l*v,r[1]=c*A+h*C+f*W,r[4]=c*g+h*B+f*D,r[7]=c*_+h*P+f*v,r[2]=d*A+p*C+m*W,r[5]=d*g+p*B+m*D,r[8]=d*_+p*P+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=f*A,t[1]=(s*c-h*n)*A,t[2]=(o*n-s*a)*A,t[3]=d*A,t[4]=(h*e-s*l)*A,t[5]=(s*r-o*e)*A,t[6]=p*A,t[7]=(n*l-c*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new de,Uc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var Me=Pf();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=js("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Lf=0,tl=new J,Mn=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=vn,a=$i,o=Ln,l=Tn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qi(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Kl;Mn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],m=l[9],A=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+A)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(c+1)/2,P=(p+1)/2,W=(_+1)/2,D=(h+d)/4,v=(f+A)/4,I=(m+g)/4;return B>P&&B>W?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=D/n,r=v/n):P>W?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=D/s,r=I/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=v/r,s=I/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-m)*(g-m)+(f-A)*(f-A)+(d-h)*(d-h));return Math.abs(C)<.001&&(C=1),this.x=(g-m)/C,this.y=(f-A)/C,this.z=(d-h)/C,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,p,m,A,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,p,m,A,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,p,m,A,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=p,_[7]=m,_[11]=A,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,m=o*h,A=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=d-A*c,e[9]=-o*l,e[2]=A-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,m=c*h,A=c*f;e[0]=d+A*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=A+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,m=c*h,A=c*f;e[0]=d-A*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=A-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,m=o*h,A=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+A,e[1]=l*f,e[5]=A*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=A-d*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=d-A*f}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+A,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=A*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Nf)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),xi.crossVectors(n,En),xi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),xi.crossVectors(n,En)),xi.normalize(),Nr.crossVectors(En,xi),s[0]=xi.x,s[4]=Nr.x,s[8]=En.x,s[1]=xi.y,s[5]=Nr.y,s[9]=En.y,s[2]=xi.z,s[6]=Nr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],m=n[2],A=n[6],g=n[10],_=n[14],C=n[3],B=n[7],P=n[11],W=n[15],D=s[0],v=s[4],I=s[8],q=s[12],L=s[1],Y=s[5],nt=s[9],X=s[13],it=s[2],K=s[6],at=s[10],Q=s[14],ut=s[3],st=s[7],pt=s[11],It=s[15];return r[0]=a*D+o*L+l*it+c*ut,r[4]=a*v+o*Y+l*K+c*st,r[8]=a*I+o*nt+l*at+c*pt,r[12]=a*q+o*X+l*Q+c*It,r[1]=h*D+f*L+d*it+p*ut,r[5]=h*v+f*Y+d*K+p*st,r[9]=h*I+f*nt+d*at+p*pt,r[13]=h*q+f*X+d*Q+p*It,r[2]=m*D+A*L+g*it+_*ut,r[6]=m*v+A*Y+g*K+_*st,r[10]=m*I+A*nt+g*at+_*pt,r[14]=m*q+A*X+g*Q+_*It,r[3]=C*D+B*L+P*it+W*ut,r[7]=C*v+B*Y+P*K+W*st,r[11]=C*I+B*nt+P*at+W*pt,r[15]=C*q+B*X+P*Q+W*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],m=t[3],A=t[7],g=t[11],_=t[15],C=l*p-c*d,B=o*p-c*f,P=o*d-l*f,W=a*p-c*h,D=a*d-l*h,v=a*f-o*h;return e*(A*C-g*B+_*P)-n*(m*C-g*W+_*D)+s*(m*B-A*W+_*v)-r*(m*P-A*D+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],m=t[12],A=t[13],g=t[14],_=t[15],C=e*o-n*a,B=e*l-s*a,P=e*c-r*a,W=n*l-s*o,D=n*c-r*o,v=s*c-r*l,I=h*A-f*m,q=h*g-d*m,L=h*_-p*m,Y=f*g-d*A,nt=f*_-p*A,X=d*_-p*g,it=C*X-B*nt+P*Y+W*L-D*q+v*I;if(it===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/it;return t[0]=(o*X-l*nt+c*Y)*K,t[1]=(s*nt-n*X-r*Y)*K,t[2]=(A*v-g*D+_*W)*K,t[3]=(d*D-f*v-p*W)*K,t[4]=(l*L-a*X-c*q)*K,t[5]=(e*X-s*L+r*q)*K,t[6]=(g*P-m*v-_*B)*K,t[7]=(h*v-d*P+p*B)*K,t[8]=(a*nt-o*L+c*I)*K,t[9]=(n*L-e*nt-r*I)*K,t[10]=(m*D-A*P+_*C)*K,t[11]=(f*P-h*D-p*C)*K,t[12]=(o*q-a*Y-l*I)*K,t[13]=(e*Y-n*q+s*I)*K,t[14]=(A*B-m*W-g*C)*K,t[15]=(h*W-f*B+d*C)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,m=r*f,A=a*h,g=a*f,_=o*f,C=l*c,B=l*h,P=l*f,W=n.x,D=n.y,v=n.z;return s[0]=(1-(A+_))*W,s[1]=(p+P)*W,s[2]=(m-B)*W,s[3]=0,s[4]=(p-P)*D,s[5]=(1-(d+_))*D,s[6]=(g+C)*D,s[7]=0,s[8]=(m+B)*v,s[9]=(g-C)*v,s[10]=(1-(d+A))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,A;if(l)m=r/(a-r),A=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===xs)m=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,A;if(l)m=1/(a-r),A=a/(a-r);else if(o===Nn)m=-2/(a-r),A=-(a+r)/(a-r);else if(o===xs)m=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new J,On=new pe,Df=new J(0,0,0),Nf=new J(1,1,1),xi=new J,Nr=new J,En=new J,Oc=new pe,Bc=new Ne,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,kc=new J,is=new Ne,ri=new pe,Ur=new J,Bs=new J,Ff=new J,Of=new Ne,zc=new J(1,0,0),Gc=new J(0,1,0),Vc=new J(0,0,1),Hc={type:"added"},Bf={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,Sn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new je,n=new Ne,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new de}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Bs,Ur,this.up):ri.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ri),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};Sn.DEFAULT_UP=new J(0,1,0);var Se=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),_=this._getHandJoint(c,A);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=lc(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Me.workingToColorSpace(mn.copy(this),t),Math.round(_e(mn.r*255,0,255))*65536+Math.round(_e(mn.g*255,0,255))*256+Math.round(_e(mn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Be){Me.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(ki),Bn.s===0&&(Bn.h=ki.h),ki.s===0&&(ki.h=Bn.h);let n=qs(Bn.h,ki.h,e),s=qs(Bn.s,ki.s,e),r=qs(Bn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Kt;Kt.NAMES=su;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sn=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new J,ai=new J,rl=new J,oi=new J,rs=new J,as=new J,Wc=new J,al=new J,ol=new J,ll=new J,cl=new Ue,hl=new Ue,ul=new Ue,Ts=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ai.subVectors(n,e),rl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(ai),l=kn.dot(rl),c=ai.dot(ai),h=ai.dot(rl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ai.subVectors(t,e),kn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),al.subVectors(t,n);let l=rs.dot(al),c=as.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=rs.dot(ol),f=as.dot(ol);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);ll.subVectors(t,r);let p=rs.dot(ll),m=as.dot(ll);if(m>=0&&p<=m)return e.copy(r);let A=p*c-l*m;if(A<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(as,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Wc.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Wc,o);let _=1/(g+A+d);return a=A*_,o=d*_,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),os.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),!fl(zf,os,ls,cs,Or)))return!1;yi.subVectors(ls,os),vi.subVectors(cs,ls),zi.subVectors(os,cs);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-zi.y,zi.x,0];return fl(e,os,ls,cs,Or)?(Br.crossVectors(yi,vi),e=[Br.x,Br.y,Br.z],fl(e,os,ls,cs,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new J,new J,new J,new J,new J,new J,new J,new J],zn=new J,Fr=new Un,os=new J,ls=new J,cs=new J,yi=new J,vi=new J,zi=new J,ks=new J,Or=new J,Br=new J,Gi=new J,zf=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new J,kr=new Lt,Gf=0,Ge=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var ws=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vf=new Un,zs=new J,dl=new J,ui=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(dl)),this.expandByPoint(zs.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,Dn=new pe,pl=new Sn,hs=new J,An=new Un,Gs=new Un,Yn=new J,zr=new J,Gr=new J,Qe=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,An.min),Gr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(An.min,Gs.min),Gr.addVectors(An.max,Gs.max),An.expandByPoint(zr),An.expandByPoint(Gr)):(An.expandByPoint(Gs.min),An.expandByPoint(Gs.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Yn.add(hs)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new J,l[q]=new J;let h=new J,f=new J,d=new J,p=new Lt,m=new Lt,A=new Lt,g=new J,_=new J;function C(q,L,Y){c[q]=c[L]=c[Y]=1,h.fromBufferAttribute(n,q),f.fromBufferAttribute(n,L),d.fromBufferAttribute(n,Y),p.fromBufferAttribute(r,q),m.fromBufferAttribute(r,L),A.fromBufferAttribute(r,Y),f.sub(h),d.sub(h),m.sub(p),A.sub(p);let nt=1/(m.x*A.y-A.x*m.y);isFinite(nt)&&(g.copy(f).multiplyScalar(A.y).addScaledVector(d,-m.y).multiplyScalar(nt),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-A.x).multiplyScalar(nt),o[q].add(g),o[L].add(g),o[Y].add(g),l[q].add(_),l[L].add(_),l[Y].add(_))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let q=0,L=B.length;q<L;++q){let Y=B[q],nt=Y.start,X=Y.count;for(let it=nt,K=Math.min(t.count,nt+X);it<K;it+=3)C(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let P=new J,W=new J,D=new J,v=new J;function I(q){D.fromBufferAttribute(s,q),v.copy(D);let L=o[q];P.copy(L),P.sub(D.multiplyScalar(D.dot(L))).normalize(),P.lengthSq()===0&&(Math.abs(v.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(v,P).normalize()),W.crossVectors(v,L);let nt=W.dot(l[q])<0?-1:1;a.setXYZW(q,P.x,P.y,P.z,nt)}for(let q=0,L=n.count;q<L;++q)c[q]&&I(q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let A=0,g=l.length;A<g;A++){o.isInterleavedBufferAttribute?p=l[A]*o.data.stride+o.offset:p=l[A]*h;for(let _=0;_<h;_++)d[m++]=c[p++]}return new Ge(d,h,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new J,Wf=new J,Xf=new de,yn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qf=0,fi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Ls,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new J,gl=new J,Vr=new J,Hr=new J,Si=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),f,d,p,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let A=1/h;f*=A,d*=A,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gl).addScaledVector(Vr,d),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,A=e.y-a.y,g=e.z-a.z,_=n.x-a.x,C=n.y-a.y,B=n.z-a.z,P=Math.abs(l),W=Math.abs(c),D=Math.abs(h),v,I,q,L,Y,nt,X,it,K,at,Q,ut;if(P>=W&&P>=D?(q=l,nt=f,K=m,ut=_,l>=0?(v=c,I=h,L=d,Y=p,X=A,it=g,at=C,Q=B):(v=h,I=c,L=p,Y=d,X=g,it=A,at=B,Q=C)):W>=D?(q=c,nt=d,K=A,ut=C,c>=0?(v=h,I=l,L=p,Y=f,X=g,it=m,at=B,Q=_):(v=l,I=h,L=f,Y=p,X=m,it=g,at=_,Q=B)):(q=h,nt=p,K=g,ut=B,h>=0?(v=l,I=c,L=f,Y=d,X=m,it=A,at=_,Q=C):(v=c,I=l,L=d,Y=f,X=A,it=m,at=C,Q=_)),q===0)return null;let st=v/q,pt=I/q,It=1/q,Pt=L-st*nt,kt=Y-pt*nt,ft=X-st*K,vt=it-pt*K,At=at-st*ut,Ut=Q-pt*ut,wt=At*vt-Ut*ft,Nt=Pt*Ut-kt*At,Zt=ft*kt-vt*Pt;if(s){if(wt<0||Nt<0||Zt<0)return null}else if((wt<0||Nt<0||Zt<0)&&(wt>0||Nt>0||Zt>0))return null;let xt=wt+Nt+Zt;if(xt===0)return null;let Ft=It*(wt*nt+Nt*K+Zt*ut);return(xt>0?Ft<0:Ft>0)?null:this.at(Ft/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new pe,Vi=new Si,Wr=new ui,qc=new J,Xr=new J,qr=new J,Yr=new J,Yc=new J,Zc=new J,Kc=new J,Zr=new Lt,Kr=new Lt,Jr=new Lt,_l=new Ue,$r=new Ue,Jc=new J,jr=new J,he=class extends Sn{constructor(t=new Qe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(_l.fromBufferAttribute(a[c],e),o?$r.addScaledVector(_l,f):$r.addScaledVector(_l.sub(n),f))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Wr,qc)===null||Vi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],_=a[g.materialIndex],C=Math.max(g.start,p.start),B=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let P=C,W=B;P<W;P+=3){let D=o.getX(P),v=o.getX(P+1),I=o.getX(P+2);s=Qr(this,_,t,n,c,h,f,D,v,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let g=m,_=A;g<_;g+=3){let C=o.getX(g),B=o.getX(g+1),P=o.getX(g+2);s=Qr(this,a,t,n,c,h,f,C,B,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],_=a[g.materialIndex],C=Math.max(g.start,p.start),B=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let P=C,W=B;P<W;P+=3){let D=P,v=P+1,I=P+2;s=Qr(this,_,t,n,c,h,f,D,v,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let g=m,_=A;g<_;g+=3){let C=g,B=g+1,P=g+2;s=Qr(this,a,t,n,c,h,f,C,B,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yf(i,t,e,n,s,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Yf(i,t,e,n,Xr,qr,Yr,Jc);if(h){let f=new J;Ts.getBarycoord(Jc,Xr,qr,Yr,f),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Lt().addScaledVector(Zr,f.x).addScaledVector(Kr,f.y).addScaledVector(Jr,f.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Lt().addScaledVector(Zr,f.x).addScaledVector(Kr,f.y).addScaledVector(Jr,f.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new J().addScaledVector(Yc,f.x).addScaledVector(Zc,f.y).addScaledVector(Kc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new J,materialIndex:0};Ts.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=f}return h}var Ye=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new pe,$c=new pe,ta=[],jc=new Un,Zf=new pe,Vs=new he,Hs=new ui,bn=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),jc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Hs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),$c.multiplyMatrices(n,us),Vs.matrixWorld=$c,Vs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ye(new Float32Array(s*this.count),s,this.count,tn,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new ui,Kf=new Lt(.5,.5),ea=new J,bi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],m=r[8],A=r[9],g=r[10],_=r[11],C=r[12],B=r[13],P=r[14],W=r[15];if(s[0].setComponents(c-a,p-h,_-m,W-C).normalize(),s[1].setComponents(c+a,p+h,_+m,W+C).normalize(),s[2].setComponents(c+o,p+f,_+A,W+B).normalize(),s[3].setComponents(c-o,p-f,_-A,W-B).normalize(),n)s[4].setComponents(l,d,g,P).normalize(),s[5].setComponents(c-l,p-d,_-g,W-P).normalize();else if(s[4].setComponents(c-l,p-d,_-g,W-P).normalize(),e===Nn)s[5].setComponents(c+l,p+d,_+g,W+P).normalize();else if(e===xs)s[5].setComponents(l,d,g,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Kf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new pe,Ca=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ti=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new J,Pa=new J,th=new pe,Ws=new Si,na=new ui,xl=new J,eh=new J,Ia=class extends Sn{constructor(t=new Qe,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);t.setAttribute("lineDistance",new we(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;th.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let A=p,g=m-1;A<g;A+=c){let _=h.getX(A),C=h.getX(A+1),B=ia(this,t,Ws,l,_,C,A);B&&e.push(B)}if(this.isLineLoop){let A=h.getX(m-1),g=h.getX(p),_=ia(this,t,Ws,l,A,g,m-1);_&&e.push(_)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let A=p,g=m-1;A<g;A+=c){let _=ia(this,t,Ws,l,A,A+1,A);_&&e.push(_)}if(this.isLineLoop){let A=ia(this,t,Ws,l,m-1,p,m-1);A&&e.push(A)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Pa,xl,eh)>n)return;xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new J,ih=new J,Wi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new we(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends Mn{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Mn{constructor(t,e,n=Hn,s,r,a,o=He,l=He,c,h=jn,f=1){if(h!==jn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nr=class extends pi{constructor(t,e=Hn,n=mi,s,r,a=He,o=He,l,c=jn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function m(A,g,_,C,B,P,W,D,v,I,q){let L=P/v,Y=W/I,nt=P/2,X=W/2,it=D/2,K=v+1,at=I+1,Q=0,ut=0,st=new J;for(let pt=0;pt<at;pt++){let It=pt*Y-X;for(let Pt=0;Pt<K;Pt++){let kt=Pt*L-nt;st[A]=kt*C,st[g]=It*B,st[_]=it,c.push(st.x,st.y,st.z),st[A]=0,st[g]=0,st[_]=D>0?1:-1,h.push(st.x,st.y,st.z),f.push(Pt/v),f.push(1-pt/I),Q+=1}}for(let pt=0;pt<I;pt++)for(let It=0;It<v;It++){let Pt=d+It+K*pt,kt=d+It+K*(pt+1),ft=d+(It+1)+K*(pt+1),vt=d+(It+1)+K*pt;l.push(Pt,kt,vt),l.push(kt,ft,vt),ut+=6}o.addGroup(p,ut,q),p+=ut,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class i extends Qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,p=2*f+d,m=n*2+r,A=s+1,g=new J,_=new J;for(let C=0;C<=m;C++){let B=0,P=0,W=0,D=0;if(C<=n){let q=C/n,L=q*Math.PI/2;P=-h-t*Math.cos(L),W=t*Math.sin(L),D=-t*Math.cos(L),B=q*f}else if(C<=n+r){let q=(C-n)/r;P=-h+q*e,W=t,D=0,B=f+q*d}else{let q=(C-n-r)/n,L=q*Math.PI/2;P=h+t*Math.sin(L),W=t*Math.cos(L),D=t*Math.sin(L),B=f+d+q*f}let v=Math.max(0,Math.min(1,B/p)),I=0;C===0?I=-.5/s:C===m&&(I=.5/s);for(let q=0;q<=s;q++){let L=q/s,Y=L*Math.PI*2,nt=Math.sin(Y),X=Math.cos(Y);_.x=-W*X,_.y=P,_.z=W*nt,o.push(_.x,_.y,_.z),g.set(-W*X,D,W*nt),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+I,v)}if(C>0){let q=(C-1)*A;for(let L=0;L<s;L++){let Y=q+L,nt=q+L+1,X=C*A+L,it=C*A+L+1;a.push(Y,nt,X),a.push(nt,it,X)}}}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ce=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],m=0,A=[],g=n/2,_=0;C(),a===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function C(){let P=new J,W=new J,D=0,v=(e-t)/n;for(let I=0;I<=r;I++){let q=[],L=I/r,Y=L*(e-t)+t;for(let nt=0;nt<=s;nt++){let X=nt/s,it=X*l+o,K=Math.sin(it),at=Math.cos(it);W.x=Y*K,W.y=-L*n+g,W.z=Y*at,f.push(W.x,W.y,W.z),P.set(K,v,at).normalize(),d.push(P.x,P.y,P.z),p.push(X,1-L),q.push(m++)}A.push(q)}for(let I=0;I<s;I++)for(let q=0;q<r;q++){let L=A[q][I],Y=A[q+1][I],nt=A[q+1][I+1],X=A[q][I+1];(t>0||q!==0)&&(h.push(L,Y,X),D+=3),(e>0||q!==r-1)&&(h.push(Y,nt,X),D+=3)}c.addGroup(_,D,0),_+=D}function B(P){let W=m,D=new Lt,v=new J,I=0,q=P===!0?t:e,L=P===!0?1:-1;for(let nt=1;nt<=s;nt++)f.push(0,g*L,0),d.push(0,L,0),p.push(.5,.5),m++;let Y=m;for(let nt=0;nt<=s;nt++){let it=nt/s*l+o,K=Math.cos(it),at=Math.sin(it);v.x=q*at,v.y=g*L,v.z=q*K,f.push(v.x,v.y,v.z),d.push(0,L,0),D.x=K*.5+.5,D.y=at*.5*L+.5,p.push(D.x,D.y),m++}for(let nt=0;nt<s;nt++){let X=W+nt,it=Y+nt;P===!0?h.push(it,it+1,X):h.push(it+1,it,X),I+=3}c.addGroup(_,I,P===!0?1:2),_+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new J,ra=new J,yl=new J,aa=new Ts,sr=class extends Qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ms*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:A,b:g,c:_}=aa;if(A.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),aa.getNormal(yl),f[0]=`${Math.round(A.x*s)},${Math.round(A.y*s)},${Math.round(A.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let C=0;C<3;C++){let B=(C+1)%3,P=f[C],W=f[B],D=aa[h[C]],v=aa[h[B]],I=`${P}_${W}`,q=`${W}_${P}`,L=d.get(q);L?(yl.dot(L.normal)<=r&&(p.push(D.x,D.y,D.z),p.push(v.x,v.y,v.z)),d.set(q,null)):d.has(I)||d.set(I,{index0:c[C],index1:c[B],normal:yl.clone()})}}for(let m of d.values())if(m){let{index0:A,index1:g}=m;sa.fromBufferAttribute(o,A),ra.fromBufferAttribute(o,g),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new we(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,l=new pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new J,rh=new J,vl=new hc,Ml=new hc,Sl=new hc,Da=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),A=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),vl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,A,g),Ml.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,A,g),Sl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,A,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Sl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Jf(i,t){let e=1-i;return e*e*t}function $f(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function Ys(i,t,e,n){return Jf(i,t)+$f(i,e)+jf(i,n)}function Qf(i,t){let e=1-i;return e*e*e*t}function td(i,t){let e=1-i;return 3*e*e*i*t}function ed(i,t){return 3*(1-i)*i*i*t}function nd(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Qf(i,t)+td(i,e)+ed(i,n)+nd(i,s)}var rr=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Rn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends Rn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Rn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Rn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,f.x),ah(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:rr,CubicBezierCurve3:Na,EllipseCurve:As,LineCurve:ar,LineCurve3:Ua,QuadraticBezierCurve:or,QuadraticBezierCurve3:Fa,SplineCurve:lr}),Oa=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ar(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new or(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends cr{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function id(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ld(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return hr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(fr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rd(i,n,s,r):sd(i)){t.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ad(Yi(i),t),hr(i,t,e,n,s,r,2)):a===2&&od(i,t,e,n,s,r):hr(Yi(i),t,e,n,s,r,1);break}}}function sd(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=p&&Xs(s,o,r,l,a,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,f,d),A=Math.max(o,l,c),g=Math.max(h,f,d),_=Rl(p,m,t,e,n),C=Rl(A,g,t,e,n),B=i.prevZ,P=i.nextZ;for(;B&&B.z>=_&&P&&P.z<=C;){if(B.x>=p&&B.x<=A&&B.y>=m&&B.y<=g&&B!==s&&B!==a&&Xs(o,h,l,f,c,d,B.x,B.y)&&Ve(B.prev,B,B.next)>=0||(B=B.prevZ,P.x>=p&&P.x<=A&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&Xs(o,h,l,f,c,d,P.x,P.y)&&Ve(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;B&&B.z>=_;){if(B.x>=p&&B.x<=A&&B.y>=m&&B.y<=g&&B!==s&&B!==a&&Xs(o,h,l,f,c,d,B.x,B.y)&&Ve(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;P&&P.z<=C;){if(P.x>=p&&P.x<=A&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&Xs(o,h,l,f,c,d,P.x,P.y)&&Ve(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function ad(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&ou(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function od(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gd(a,o)){let l=lu(a,o);a=Yi(a,a.next),l=Yi(l,l.next),hr(a,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ld(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(md(c))}s.sort(cd);for(let r=0;r<s.length;r++)e=hd(s[r],e);return e}function cd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hd(i,t){let e=ud(i,t);if(!e)return t;let n=lu(e,i);return Yi(n,n.next),Yi(e,e.next)}function ud(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&fd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function fd(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function dd(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pd(s)}function pd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function md(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function gd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_d(i,t)&&(ur(i,t)&&ur(t,i)&&xd(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Cs(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=la(Ve(i,t,e)),r=la(Ve(i,t,n)),a=la(Ve(e,n,i)),o=la(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function _d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function xd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(t,e,n=2){return id(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends Qe{constructor(t=new wi([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:vd,B,P=!1,W,D,v,I;if(_){B=_.getSpacedPoints(h),P=!0,d=!1;let ht=_.isCatmullRomCurve3?_.closed:!1;W=_.computeFrenetFrames(h,ht),D=new J,v=new J,I=new J}d||(g=0,p=0,m=0,A=0);let q=o.extractPoints(c),L=q.shape,Y=q.holes;!$n.isClockWise(L)&&(L=L.reverse());for(let ht=0,Mt=Y.length;ht<Mt;ht++){let bt=Y[ht];$n.isClockWise(bt)&&(Y[ht]=bt.reverse())}function X(ht){let bt=10000000000000001e-36,Et=ht[0];for(let Tt=1;Tt<=ht.length;Tt++){let Ot=Tt%ht.length,Dt=ht[Ot],jt=Dt.x-Et.x,qt=Dt.y-Et.y,Gt=jt*jt+qt*qt,Z=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Et.x),Math.abs(Et.y)),re=bt*Z*Z;if(Gt<=re){ht.splice(Ot,1),Tt--;continue}Et=Dt}}X(L),Y.forEach(X);let it=Y.length,K=L;for(let ht=0;ht<it;ht++){let Mt=Y[ht];L=L.concat(Mt)}function at(ht,Mt,bt){return Mt||ue("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Mt,bt)}let Q=L.length;function ut(ht,Mt,bt){let Et,Tt,Ot,Dt=ht.x-Mt.x,jt=ht.y-Mt.y,qt=bt.x-ht.x,Gt=bt.y-ht.y,Z=Dt*Dt+jt*jt,re=Dt*Gt-jt*qt;if(Math.abs(re)>Number.EPSILON){let zt=Math.sqrt(Z),ne=Math.sqrt(qt*qt+Gt*Gt),Rt=Mt.x-jt/zt,ie=Mt.y+Dt/zt,Vt=bt.x-Gt/ne,Xt=bt.y+qt/ne,H=((Vt-Rt)*Gt-(Xt-ie)*qt)/(Dt*Gt-jt*qt);Et=Rt+Dt*H-ht.x,Tt=ie+jt*H-ht.y;let M=Et*Et+Tt*Tt;if(M<=2)return new Lt(Et,Tt);Ot=Math.sqrt(M/2)}else{let zt=!1;Dt>Number.EPSILON?qt>Number.EPSILON&&(zt=!0):Dt<-Number.EPSILON?qt<-Number.EPSILON&&(zt=!0):Math.sign(jt)===Math.sign(Gt)&&(zt=!0),zt?(Et=-jt,Tt=Dt,Ot=Math.sqrt(Z)):(Et=Dt,Tt=jt,Ot=Math.sqrt(Z/2))}return new Lt(Et/Ot,Tt/Ot)}let st=[];for(let ht=0,Mt=K.length,bt=Mt-1,Et=ht+1;ht<Mt;ht++,bt++,Et++)bt===Mt&&(bt=0),Et===Mt&&(Et=0),st[ht]=ut(K[ht],K[bt],K[Et]);let pt=[],It,Pt=st.concat();for(let ht=0,Mt=it;ht<Mt;ht++){let bt=Y[ht];It=[];for(let Et=0,Tt=bt.length,Ot=Tt-1,Dt=Et+1;Et<Tt;Et++,Ot++,Dt++)Ot===Tt&&(Ot=0),Dt===Tt&&(Dt=0),It[Et]=ut(bt[Et],bt[Ot],bt[Dt]);pt.push(It),Pt=Pt.concat(It)}let kt;if(g===0)kt=$n.triangulateShape(K,Y);else{let ht=[],Mt=[];for(let bt=0;bt<g;bt++){let Et=bt/g,Tt=p*Math.cos(Et*Math.PI/2),Ot=m*Math.sin(Et*Math.PI/2)+A;for(let Dt=0,jt=K.length;Dt<jt;Dt++){let qt=at(K[Dt],st[Dt],Ot);Nt(qt.x,qt.y,-Tt),Et===0&&ht.push(qt)}for(let Dt=0,jt=it;Dt<jt;Dt++){let qt=Y[Dt];It=pt[Dt];let Gt=[];for(let Z=0,re=qt.length;Z<re;Z++){let zt=at(qt[Z],It[Z],Ot);Nt(zt.x,zt.y,-Tt),Et===0&&Gt.push(zt)}Et===0&&Mt.push(Gt)}}kt=$n.triangulateShape(ht,Mt)}let ft=kt.length,vt=m+A;for(let ht=0;ht<Q;ht++){let Mt=d?at(L[ht],Pt[ht],vt):L[ht];P?(v.copy(W.normals[0]).multiplyScalar(Mt.x),D.copy(W.binormals[0]).multiplyScalar(Mt.y),I.copy(B[0]).add(v).add(D),Nt(I.x,I.y,I.z)):Nt(Mt.x,Mt.y,0)}for(let ht=1;ht<=h;ht++)for(let Mt=0;Mt<Q;Mt++){let bt=d?at(L[Mt],Pt[Mt],vt):L[Mt];P?(v.copy(W.normals[ht]).multiplyScalar(bt.x),D.copy(W.binormals[ht]).multiplyScalar(bt.y),I.copy(B[ht]).add(v).add(D),Nt(I.x,I.y,I.z)):Nt(bt.x,bt.y,f/h*ht)}for(let ht=g-1;ht>=0;ht--){let Mt=ht/g,bt=p*Math.cos(Mt*Math.PI/2),Et=m*Math.sin(Mt*Math.PI/2)+A;for(let Tt=0,Ot=K.length;Tt<Ot;Tt++){let Dt=at(K[Tt],st[Tt],Et);Nt(Dt.x,Dt.y,f+bt)}for(let Tt=0,Ot=Y.length;Tt<Ot;Tt++){let Dt=Y[Tt];It=pt[Tt];for(let jt=0,qt=Dt.length;jt<qt;jt++){let Gt=at(Dt[jt],It[jt],Et);P?Nt(Gt.x,Gt.y+B[h-1].y,B[h-1].x+bt):Nt(Gt.x,Gt.y,f+bt)}}}At(),Ut();function At(){let ht=s.length/3;if(d){let Mt=0,bt=Q*Mt;for(let Et=0;Et<ft;Et++){let Tt=kt[Et];Zt(Tt[2]+bt,Tt[1]+bt,Tt[0]+bt)}Mt=h+g*2,bt=Q*Mt;for(let Et=0;Et<ft;Et++){let Tt=kt[Et];Zt(Tt[0]+bt,Tt[1]+bt,Tt[2]+bt)}}else{for(let Mt=0;Mt<ft;Mt++){let bt=kt[Mt];Zt(bt[2],bt[1],bt[0])}for(let Mt=0;Mt<ft;Mt++){let bt=kt[Mt];Zt(bt[0]+Q*h,bt[1]+Q*h,bt[2]+Q*h)}}n.addGroup(ht,s.length/3-ht,0)}function Ut(){let ht=s.length/3,Mt=0;wt(K,Mt),Mt+=K.length;for(let bt=0,Et=Y.length;bt<Et;bt++){let Tt=Y[bt];wt(Tt,Mt),Mt+=Tt.length}n.addGroup(ht,s.length/3-ht,1)}function wt(ht,Mt){let bt=ht.length;for(;--bt>=0;){let Et=bt,Tt=bt-1;Tt<0&&(Tt=ht.length-1);for(let Ot=0,Dt=h+g*2;Ot<Dt;Ot++){let jt=Q*Ot,qt=Q*(Ot+1),Gt=Mt+Et+jt,Z=Mt+Tt+jt,re=Mt+Tt+qt,zt=Mt+Et+qt;xt(Gt,Z,re,zt)}}}function Nt(ht,Mt,bt){l.push(ht),l.push(Mt),l.push(bt)}function Zt(ht,Mt,bt){Ft(ht),Ft(Mt),Ft(bt);let Et=s.length/3,Tt=C.generateTopUV(n,s,Et-3,Et-2,Et-1);Qt(Tt[0]),Qt(Tt[1]),Qt(Tt[2])}function xt(ht,Mt,bt,Et){Ft(ht),Ft(Mt),Ft(Et),Ft(Mt),Ft(bt),Ft(Et);let Tt=s.length/3,Ot=C.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);Qt(Ot[0]),Qt(Ot[1]),Qt(Ot[3]),Qt(Ot[1]),Qt(Ot[2]),Qt(Ot[3])}function Ft(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function Qt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Md(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},vd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],A=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Lt(a,1-l),new Lt(c,1-f),new Lt(d,1-m),new Lt(A,1-_)]:[new Lt(o,1-l),new Lt(h,1-f),new Lt(p,1-m),new Lt(g,1-_)]}};function Md(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var We=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],m=[],A=[],g=[];for(let _=0;_<h;_++){let C=_*d-a;for(let B=0;B<c;B++){let P=B*f-r;m.push(P,-C,0),A.push(0,0,1),g.push(B/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let C=0;C<o;C++){let B=C+c*_,P=C+c*(_+1),W=C+1+c*(_+1),D=C+1+c*_;p.push(B,P,D),p.push(P,W,D)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(A,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Te=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new J,d=new J,p=[],m=[],A=[],g=[];for(let _=0;_<=n;_++){let C=[],B=_/n,P=a+B*o,W=t*Math.cos(P),D=Math.sqrt(t*t-W*W),v=0;_===0&&a===0?v=.5/e:_===n&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let q=I/e,L=s+q*r;f.x=-D*Math.cos(L),f.y=W,f.z=D*Math.sin(L),m.push(f.x,f.y,f.z),d.copy(f).normalize(),A.push(d.x,d.y,d.z),g.push(q+v,1-B),C.push(c++)}h.push(C)}for(let _=0;_<n;_++)for(let C=0;C<e;C++){let B=h[_][C+1],P=h[_][C],W=h[_+1][C],D=h[_+1][C+1];(_!==0||a>0)&&p.push(B,P,D),(_!==n-1||l<Math.PI)&&p.push(P,W,D)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(A,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new J,p=new J,m=new J;for(let A=0;A<=n;A++){let g=a+A/n*o;for(let _=0;_<=s;_++){let C=_/s*r;p.x=(t+e*Math.cos(g))*Math.cos(C),p.y=(t+e*Math.cos(g))*Math.sin(C),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(C),d.y=t*Math.sin(C),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),f.push(_/s),f.push(A/n)}}for(let A=1;A<=n;A++)for(let g=1;g<=s;g++){let _=(s+1)*A+g-1,C=(s+1)*(A-1)+g-1,B=(s+1)*(A-1)+g,P=(s+1)*A+g;l.push(_,C,P),l.push(C,B,P)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var cu={clone:ts,merge:_n},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Je=class extends fi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Kt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ka=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),A=m*m,g=A*m,_=-d*g+2*d*A-d*m,C=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*m+1,B=(-1-p)*g+(1.5+p)*A+.5*m,P=p*g-p*A;for(let W=0;W!==o;++W)r[W]=_*a[h+W]+C*a[c+W]+B*a[l+W]+P*a[f+W];return r}},Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Ha=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),A=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*A+a[l+g]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let A=a[c+m],g=a[l+m],_=p*d+m*2,C=f[_],B=f[_+1],P=t*d+m*2,W=h[P],D=h[P+1],v=Ed(n,e,C,W,s);r[m]=hu(v,A,B,D,g)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let A=e[f+m];if(A!==e[d+m]||A!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ta;var Ci=class extends In{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ks;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ne.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends In{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rn=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new pe,dh=new J,ph=new J,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new J,ua=new Ne,Zn=new J,mr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new J,mh=new Lt,gh=new Lt,Le=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends $a{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ze=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,ps=1,Rs=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Le(ds,ps,t,e);r.layers=this.layers,this.add(r);let a=new Le(ds,ps,t,e);a.layers=this.layers,this.add(a);let o=new Le(ds,ps,t,e);o.layers=this.layers,this.add(o);let l=new Le(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new Le(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ja=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Ad=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Cd="[^"+fc.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Pd=/(WCOD+)?/.source.replace("WCOD",Cd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Dd=new RegExp("^"+Rd+Pd+Id+Ld+"$"),Nd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Dl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var _h=new pe,Vn=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Ps=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _r=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Ud(n);switch(e){case ec:return i*t;case tn:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case wr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case Tn:case $l:return{byteLength:1,components:1};case Ds:case jl:case Wn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Hn:case to:case un:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let A=d[p],g=d[m];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,A=d.length;m<A;m++){let g=d[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ANISOTROPY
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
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
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Hd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:Kd,aomap_pars_fragment:Jd,batching_pars_vertex:$d,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:fp,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:yp,envmap_fragment:vp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:wp,fog_pars_vertex:Ep,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:Bp,lights_physical_fragment:kp,lights_physical_pars_fragment:zp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Hp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:Kp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:_m,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:vm,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:wm,shadowmap_vertex:Em,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:km,uv_vertex:zm,worldpos_vertex:Gm,background_vert:Vm,background_frag:Hm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:Km,distance_vert:Jm,distance_frag:$m,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:t0,linedashed_frag:e0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:x0,shadow_frag:y0,sprite_vert:v0,sprite_frag:M0},Pr=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:Zi});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=vn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new he(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Pr(i,{minFilter:$i,generateMipmaps:t,type:Wn,colorSpace:Js,depthBuffer:e})}function Us(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Re,blending:Zi,depthTest:!1,depthWrite:!1})}function fu(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var S0=256,pu=256,b0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),S0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=T0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(s),pu),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function T0(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ii={basic:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:_n([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:_n([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:_n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:_n([Yt.points,Yt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:_n([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:_n([Yt.common,Yt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:_n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:_n([Yt.sprite,Yt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:_n([Yt.common,Yt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:_n([Yt.lights,Yt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ii.physical={uniforms:_n([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ko={r:0,b:0,g:0},w0=new pe,Nu=new de;Nu.set(-1,0,0,0,1,0,0,0,1);function E0(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,m=null;function A(W){let D=W.isScene===!0?W.background:null;if(D&&D.isTexture){let v=D.mapping;(v===mi||v===Di||v===yr||v===vr)&&W.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=g(W):D=t.get(D)}return D}function g(W){let D=W.background,v=p.get(W);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(W,v));let I=W.backgroundBlurriness;if(v.texture!==D||v.version!==D.pmremVersion||v.blurriness!==I){let q=D.image;if(!(q&&(D.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;m===null&&(m=new _c(i)),v.renderTarget=m.fromTexture(D,I,v.renderTarget),v.texture!==D&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),D.addEventListener("dispose",v.onTextureDispose),v.texture=D),v.version=D.pmremVersion,v.blurriness=I}return v.renderTarget.texture}function _(W){let D=!1,v=A(W);v===null?B(a,o):v&&v.isColor&&(B(v,1),D=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(W,D){let v=A(D);v&&v.isCubeTexture?(c===void 0&&(c=new he(new oe(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ts(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,q,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(D.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ie,(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),W.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new he(new We(2,2),new Qn({name:"BackgroundMaterial",uniforms:ts(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),W.unshift(l,l.geometry,l.material,0,0,null))}function B(W,D){W.getRGB(ko,uc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,D,r)}function P(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(W,D=1){a.set(W),o=D,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(W){o=W,B(a,o)},render:_,addToRenderList:C,dispose:P}}function A0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(Y,nt,X,it,K){let at=!1,Q=f(Y,it,X,nt);r!==Q&&(r=Q,c(r.object)),at=p(Y,it,X,K),at&&m(Y,it,X,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,P(Y,nt,X,it),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(Y){return i.bindVertexArray(Y)}function h(Y){return i.deleteVertexArray(Y)}function f(Y,nt,X,it){let K=it.wireframe===!0,at=n[nt.id];at===void 0&&(at={},n[nt.id]=at);let Q=Y.isInstancedMesh===!0?Y.id:0,ut=at[Q];ut===void 0&&(ut={},at[Q]=ut);let st=ut[X.id];st===void 0&&(st={},ut[X.id]=st);let pt=st[K];return pt===void 0&&(pt=d(l()),st[K]=pt),pt}function d(Y){let nt=[],X=[],it=[];for(let K=0;K<e;K++)nt[K]=0,X[K]=0,it[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:X,attributeDivisors:it,object:Y,attributes:{},index:null}}function p(Y,nt,X,it){let K=r.attributes,at=nt.attributes,Q=0,ut=X.getAttributes();for(let st in ut)if(ut[st].location>=0){let It=K[st],Pt=at[st];if(Pt===void 0&&(st==="instanceMatrix"&&Y.instanceMatrix&&(Pt=Y.instanceMatrix),st==="instanceColor"&&Y.instanceColor&&(Pt=Y.instanceColor)),It===void 0||It.attribute!==Pt||Pt&&It.data!==Pt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==it}function m(Y,nt,X,it){let K={},at=nt.attributes,Q=0,ut=X.getAttributes();for(let st in ut)if(ut[st].location>=0){let It=at[st];It===void 0&&(st==="instanceMatrix"&&Y.instanceMatrix&&(It=Y.instanceMatrix),st==="instanceColor"&&Y.instanceColor&&(It=Y.instanceColor));let Pt={};Pt.attribute=It,It&&It.data&&(Pt.data=It.data),K[st]=Pt,Q++}r.attributes=K,r.attributesNum=Q,r.index=it}function A(){let Y=r.newAttributes;for(let nt=0,X=Y.length;nt<X;nt++)Y[nt]=0}function g(Y){_(Y,0)}function _(Y,nt){let X=r.newAttributes,it=r.enabledAttributes,K=r.attributeDivisors;X[Y]=1,it[Y]===0&&(i.enableVertexAttribArray(Y),it[Y]=1),K[Y]!==nt&&(i.vertexAttribDivisor(Y,nt),K[Y]=nt)}function C(){let Y=r.newAttributes,nt=r.enabledAttributes;for(let X=0,it=nt.length;X<it;X++)nt[X]!==Y[X]&&(i.disableVertexAttribArray(X),nt[X]=0)}function B(Y,nt,X,it,K,at,Q){Q===!0?i.vertexAttribIPointer(Y,nt,X,K,at):i.vertexAttribPointer(Y,nt,X,it,K,at)}function P(Y,nt,X,it){A();let K=it.attributes,at=X.getAttributes(),Q=nt.defaultAttributeValues;for(let ut in at){let st=at[ut];if(st.location>=0){let pt=K[ut];if(pt===void 0&&(ut==="instanceMatrix"&&Y.instanceMatrix&&(pt=Y.instanceMatrix),ut==="instanceColor"&&Y.instanceColor&&(pt=Y.instanceColor)),pt!==void 0){let It=pt.normalized,Pt=pt.itemSize,kt=t.get(pt);if(kt===void 0)continue;let ft=kt.buffer,vt=kt.type,At=kt.bytesPerElement,Ut=vt===i.INT||vt===i.UNSIGNED_INT||pt.gpuType===to;if(pt.isInterleavedBufferAttribute){let wt=pt.data,Nt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Zt=pt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let xt=0;xt<st.locationSize;xt++)_(st.location+xt,wt.meshPerAttribute);Y.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let xt=0;xt<st.locationSize;xt++)g(st.location+xt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let xt=0;xt<st.locationSize;xt++)B(st.location+xt,Pt/st.locationSize,vt,It,Nt*At,(Zt+Pt/st.locationSize*xt)*At,Ut)}else{if(pt.isInstancedBufferAttribute){for(let wt=0;wt<st.locationSize;wt++)_(st.location+wt,pt.meshPerAttribute);Y.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<st.locationSize;wt++)g(st.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let wt=0;wt<st.locationSize;wt++)B(st.location+wt,Pt/st.locationSize,vt,It,Pt*At,Pt/st.locationSize*wt*At,Ut)}}else if(Q!==void 0){let It=Q[ut];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(st.location,It);break;case 3:i.vertexAttrib3fv(st.location,It);break;case 4:i.vertexAttrib4fv(st.location,It);break;default:i.vertexAttrib1fv(st.location,It)}}}}C()}function W(){q();for(let Y in n){let nt=n[Y];for(let X in nt){let it=nt[X];for(let K in it){let at=it[K];for(let Q in at)h(at[Q].object),delete at[Q];delete it[K]}}delete n[Y]}}function D(Y){if(n[Y.id]===void 0)return;let nt=n[Y.id];for(let X in nt){let it=nt[X];for(let K in it){let at=it[K];for(let Q in at)h(at[Q].object),delete at[Q];delete it[K]}}delete n[Y.id]}function v(Y){for(let nt in n){let X=n[nt];for(let it in X){let K=X[it];if(K[Y.id]===void 0)continue;let at=K[Y.id];for(let Q in at)h(at[Q].object),delete at[Q];delete K[Y.id]}}}function I(Y){for(let nt in n){let X=n[nt],it=Y.isInstancedMesh===!0?Y.id:0,K=X[it];if(K!==void 0){for(let at in K){let Q=K[at];for(let ut in Q)h(Q[ut].object),delete Q[ut];delete K[at]}delete X[it],Object.keys(X).length===0&&delete n[nt]}}}function q(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:L,dispose:W,releaseStatesOfGeometry:D,releaseStatesOfObject:I,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:g,disableUnusedAttributes:C}}function C0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ln&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let I=v===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Tn&&v!==un&&!I&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:C,maxVaryings:B,maxFragmentUniforms:P,maxSamples:W,samples:D}}function P0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,A=f.clipIntersection,g=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let C=r?0:n,B=C*4,P=_.clippingState||null;l.value=P,P=h(m,d,B,p);for(let W=0;W!==B;++W)P[W]=e[W];_.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,m){let A=f!==null?f.length:0,g=null;if(A!==0){if(g=l.value,m!==!0||g===null){let _=p+A*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<_)&&(g=new Float32Array(_));for(let B=0,P=p;B!==A;++B,P+=4)a.copy(f[B]).applyMatrix4(C,o),a.normal.toArray(g,P),g[P+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}var mu=256,I0=3,L0=20,Uu=256,Fu=16,D0=3,N0=new J,U0=new Kt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=N0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(U0));let g=new Rs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=A,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,Ar(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-I0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=O0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-D0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function F0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function O0(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function B0(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L0}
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
	`)}function k0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===yr||p===vr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let A=new Pr(m.height);return A.fromEquirectangularTexture(i,d),t.set(d,A),d.addEventListener("dispose",c),o(A.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===yr||p===vr,A=p===mi||p===Di;if(m||A){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let C=d.image;return m&&C&&C.height>0||A&&C&&l(C)?(n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===yr?d.mapping=mi:p===vr&&(d.mapping=Di),d}function l(d){let p=0,m=6;for(let A=0;A<m;A++)d[A]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let A=r.get(m);A&&(t.remove(A),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function h(m){let A=m.attributes;for(let g in A)t.update(A[g],i.ARRAY_BUFFER)}function f(m){let A=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let C=A!==null?A.count:g.count-1,B=g.count>=65535?Es:ws,P=new B(Math.ceil(C/3)*6,1),W=P.array;if(A!==null){let v=A.array;_=A.version;for(let I=0,q=0;I<C;I+=3){let L=v[I+0],Y=v[I+1],nt=v[I+2];W[q++]=L,W[q++]=Y,W[q++]=Y,W[q++]=nt,W[q++]=nt,W[q++]=L}}else{_=g.version;for(let v=0,I=0;v<C;v+=3){let q=v+0,L=v+1,Y=v+2;W[I++]=q,W[I++]=L,W[I++]=L,W[I++]=Y,W[I++]=Y,W[I++]=q}}P.version=_;let D=r.get(m);D&&t.remove(D),r.set(m,P)}function d(m){let A=r.get(m);if(A){let g=m.index;g!==null&&A.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let A=s[m].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function V0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let A=0;for(let g=0;g<p;g++)A+=d[g];e.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function H0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W0(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let q=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],B=0;p===!0&&(B=1),m===!0&&(B=2),A===!0&&(B=3);let P=o.attributes.position.count*B,W=1;P>t.maxTextureSize&&(W=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let D=new Float32Array(P*W*4*f),v=new Qs(D,P,W,f);v.type=un,v.needsUpdate=!0;let I=B*4;for(let L=0;L<f;L++){let Y=g[L],nt=_[L],X=C[L],it=P*W*4*L;for(let K=0;K<Y.count;K++){let at=K*I;p===!0&&(s.fromBufferAttribute(Y,K),D[it+at+0]=s.x,D[it+at+1]=s.y,D[it+at+2]=s.z,D[it+at+3]=0),m===!0&&(s.fromBufferAttribute(nt,K),D[it+at+4]=s.x,D[it+at+5]=s.y,D[it+at+6]=s.z,D[it+at+7]=0),A===!0&&(s.fromBufferAttribute(X,K),D[it+at+8]=s.x,D[it+at+9]=s.y,D[it+at+10]=s.z,D[it+at+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new Lt(P,W)},n.set(o,d),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<c.length;A++)p+=c[A];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function X0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var q0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Y0(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new he(h,f),p=new gr(-1,1,1,-1,0,1),m=null,A=null,g=!1,_,C=null,B=[],P=!1,W=performance.now();this.setSize=function(D,v){a.setSize(D,v),o!==null&&o.setSize(D,v),l!==null&&l.setSize(D,v);for(let I=0;I<B.length;I++){let q=B[I];q.setSize&&q.setSize(D,v)}},this.setEffects=function(D){B=D,P=B.length>0&&B[0].isRenderPass===!0;let v=a.width,I=a.height;B.length>0&&o===null&&(o=new Cn(v,I,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(v,I,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&B.some(L=>L.needsDepthTexture===!0);q!==(a.depthTexture!==null)&&(q===!0&&c===null&&(c=new pi(v,I),r===!0&&(c.format=ei,c.type=ji)),a.dispose(),a.depthTexture=q?c:null,a.resolveDepthBuffer=q,a.storeMultisampledDepthBuffer=q);for(let L=0;L<B.length;L++){let Y=B[L];Y.setSize&&Y.setSize(v,I),q&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(c)}},this.begin=function(D,v){if(g||D.toneMapping===ti&&B.length===0)return!1;if(C=v,v!==null){let I=v.width,q=v.height;(a.width!==I||a.height!==q)&&this.setSize(I,q)}return P===!1&&D.setRenderTarget(a),_=D.toneMapping,D.toneMapping=ti,!0},this.hasRenderPass=function(){return P},this.end=function(D){D.toneMapping=_,g=!0;let v=performance.now(),I=(v-W)/1e3;W=v;let q=a,L=o;for(let Y=0;Y<B.length;Y++){let nt=B[Y];nt.enabled!==!1&&(nt.render(D,L,q,I),nt.needsSwap!==!1&&(q=L,L=L===o?l:o))}if(m!==D.outputColorSpace||A!==D.toneMapping){m=D.outputColorSpace,A=D.toneMapping,f.defines={},Me.getTransfer(m)===Ie&&(f.defines.SRGB_TRANSFER="");let Y=q0[A];Y&&(f.defines[Y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=q.texture,D.setRenderTarget(C),D.render(d,p),C=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ou=new Mn,Bu=new pi(1,1),ku=new nr(1),zu=new Qs,Gu=new Aa,Vu=new er,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),on(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),on(e,n)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),on(e,n)}}function eg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,e.setTexture2D(t||r,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,e.setTextureCube(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function dg(i){switch(i){case 5126:return Z0;case 35664:return K0;case 35665:return J0;case 35666:return $0;case 35674:return j0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function pg(i,t){i.uniform1fv(this.addr,t)}function mg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function gg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mg(i,t){i.uniform1iv(this.addr,t)}function Sg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Tg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function Ag(i,t){i.uniform3uiv(this.addr,t)}function Cg(i,t){i.uniform4uiv(this.addr,t)}function Rg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function Ng(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(e,c===void 0?new xc(o,i,t):new yc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new vc(o),Mu(e,f)),e=f}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ng(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ug=37297,Fg=0;function Og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new de;function Bg(i){Me._getMatrix(bu,Me.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Og(i.getShaderSource(t),o)}else return r}function kg(i,t){let e=Bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Gg(i,t){let e=zg[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new J;function Vg(){Me.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(qg,Yg)}function Yg(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Zg,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Jg={[xr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function $g(i){return Jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[Di]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function e_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function n_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(e),f=e_(e),d=Hg(e),p=Wg(r),m=s.createProgram(),A,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),A.length>0&&(A+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(A=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?xe.tonemapping_pars_fragment:"",e.toneMapping!==ti?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=wu(a,e),a=Eu(a,e),o=Mc(o),o=wu(o,e),o=Eu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,g=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let C=_+A+a,B=_+g+o,P=Su(s,s.VERTEX_SHADER,C),W=Su(s,s.FRAGMENT_SHADER,B);s.attachShader(m,P),s.attachShader(m,W),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(L){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(m)||"",nt=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(W)||"",it=Y.trim(),K=nt.trim(),at=X.trim(),Q=!0,ut=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,P,W);else{let st=Tu(s,P,"vertex"),pt=Tu(s,W,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+it+`
`+st+`
`+pt)}else it!==""?ce("WebGLProgram: Program Info Log:",it):(K===""||at==="")&&(ut=!1);ut&&(L.diagnostics={runnable:Q,programLog:it,vertexShader:{log:K,prefix:A},fragmentShader:{log:at,prefix:g}})}s.deleteShader(P),s.deleteShader(W),v=new Ns(s,m),I=Xg(s,m)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let I;this.getAttributes=function(){return I===void 0&&D(this),I};let q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(m,Ug)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=W,this}var i_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(i){return i===Ni||i===wr||i===Er}function r_(i,t,e,n,s,r){let a=new Ss,o=new Sc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,I,q,L,Y,nt){let X=L.fog,it=Y.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,at=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=t.get(v.envMap||K,at),ut=d[v.type],st=n.precision;v.precision!==null&&(st=n.getMaxPrecision(v.precision),st!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",st,"instead."));let pt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,It=pt!==void 0?pt.length:0,Pt=0;it.morphAttributes.position!==void 0&&(Pt=1),it.morphAttributes.normal!==void 0&&(Pt=2),it.morphAttributes.color!==void 0&&(Pt=3);let kt,ft,vt,At;if(ut){let z=ii[ut];kt=z.vertexShader,ft=z.fragmentShader}else{kt=v.vertexShader,ft=v.fragmentShader;let z=o.getVertexShaderStage(v),lt=o.getFragmentShaderStage(v);o.update(v,z,lt),vt=z.id,At=lt.id}let Ut=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Nt=Y.isInstancedMesh===!0,Zt=Y.isBatchedMesh===!0,xt=!!v.map,Ft=!!v.matcap,Qt=!!Q,ht=Qt&&Q.isPMREMTexture===!0,Mt=!!v.aoMap,bt=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,Ot=!!v.displacementMap,Dt=!!v.emissiveMap,jt=!!v.metalnessMap,qt=!!v.roughnessMap,Gt=v.anisotropy>0,Z=v.clearcoat>0,re=v.diffuseRoughness>0,zt=v.dispersion>0,ne=v.retroreflectivity>0,Rt=v.iridescence>0,ie=v.sheen>0,Vt=v.transmission>0,Xt=Gt&&!!v.anisotropyMap,H=Z&&!!v.clearcoatMap,M=Z&&!!v.clearcoatNormalMap,$=Z&&!!v.clearcoatRoughnessMap,ct=re&&!!v.diffuseRoughnessMap,x=Rt&&!!v.iridescenceMap,U=Rt&&!!v.iridescenceThicknessMap,V=ie&&!!v.sheenColorMap,S=ie&&!!v.sheenRoughnessMap,T=!!v.specularMap,F=!!v.specularColorMap,E=!!v.specularIntensityMap,u=Vt&&!!v.transmissionMap,y=Vt&&!!v.thicknessMap,w=!!v.gradientMap,b=!!v.alphaMap,k=v.alphaTest>0,et=!!v.alphaHash,mt=!!v.extensions,N=ti;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(N=i.toneMapping);let O=ht?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,j={shaderID:ut,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:ft,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:At,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:st,batching:Zt,batchingColor:Zt&&Y._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&Y.instanceColor!==null,instancingMorph:Nt&&Y.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:Ft,envMap:Qt,envMapMode:Qt&&Q.mapping,envMapPMREM:ht,envMapMaxLod:ht?O.length-1:null,envMapSize:ht?O[0].width:null,aoMap:Mt,lightMap:bt,bumpMap:Et,normalMap:Tt,displacementMap:Ot,emissiveMap:Dt,normalMapObjectSpace:Tt&&v.normalMapType===Wh,normalMapTangentSpace:Tt&&v.normalMapType===Oo,packedNormalMap:Tt&&v.normalMapType===Oo&&s_(v.normalMap.format),metalnessMap:jt,roughnessMap:qt,anisotropy:Gt,anisotropyMap:Xt,clearcoat:Z,clearcoatMap:H,clearcoatNormalMap:M,clearcoatRoughnessMap:$,diffuseRoughness:re,diffuseRoughnessMap:ct,dispersion:zt,retroreflection:ne,iridescence:Rt,iridescenceMap:x,iridescenceThicknessMap:U,sheen:ie,sheenColorMap:V,sheenRoughnessMap:S,specularMap:T,specularColorMap:F,specularIntensityMap:E,transmission:Vt,transmissionMap:u,thicknessMap:y,gradientMap:w,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:b,alphaTest:k,alphaHash:et,combine:v.combine,mapUv:xt&&p(v.map.channel),aoMapUv:Mt&&p(v.aoMap.channel),lightMapUv:bt&&p(v.lightMap.channel),bumpMapUv:Et&&p(v.bumpMap.channel),normalMapUv:Tt&&p(v.normalMap.channel),displacementMapUv:Ot&&p(v.displacementMap.channel),emissiveMapUv:Dt&&p(v.emissiveMap.channel),metalnessMapUv:jt&&p(v.metalnessMap.channel),roughnessMapUv:qt&&p(v.roughnessMap.channel),anisotropyMapUv:Xt&&p(v.anisotropyMap.channel),clearcoatMapUv:H&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:x&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:V&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:S&&p(v.sheenRoughnessMap.channel),specularMapUv:T&&p(v.specularMap.channel),specularColorMapUv:F&&p(v.specularColorMap.channel),specularIntensityMapUv:E&&p(v.specularIntensityMap.channel),transmissionMapUv:u&&p(v.transmissionMap.channel),thicknessMapUv:y&&p(v.thicknessMap.channel),alphaMapUv:b&&p(v.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Tt||Gt),vertexNormals:!!it.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!it.attributes.uv&&(xt||b),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||it.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:it.attributes.position!==void 0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Pt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:nt.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:N,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===Re,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:mt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&v.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return j.vertexUv1s=l.has(1),j.vertexUv2s=l.has(2),j.vertexUv3s=l.has(3),l.clear(),j}function A(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.customVertexShaderID),I.push(v.customFragmentShaderID)),v.defines!==void 0)for(let q in v.defines)I.push(q),I.push(v.defines[q]);return v.isRawShaderMaterial===!1&&(g(I,v),_(I,v)),I.push(v.customProgramCacheKey),I.join()}function g(v,I){v.push(I.precision),v.push(I.outputColorSpace),v.push(I.envMapMode),v.push(I.envMapPMREM),v.push(I.envMapMaxLod),v.push(I.envMapSize),v.push(I.mapUv),v.push(I.alphaMapUv),v.push(I.lightMapUv),v.push(I.aoMapUv),v.push(I.bumpMapUv),v.push(I.normalMapUv),v.push(I.displacementMapUv),v.push(I.emissiveMapUv),v.push(I.metalnessMapUv),v.push(I.roughnessMapUv),v.push(I.anisotropyMapUv),v.push(I.clearcoatMapUv),v.push(I.clearcoatNormalMapUv),v.push(I.clearcoatRoughnessMapUv),v.push(I.diffuseRoughnessMapUv),v.push(I.iridescenceMapUv),v.push(I.iridescenceThicknessMapUv),v.push(I.sheenColorMapUv),v.push(I.sheenRoughnessMapUv),v.push(I.specularMapUv),v.push(I.specularColorMapUv),v.push(I.specularIntensityMapUv),v.push(I.transmissionMapUv),v.push(I.thicknessMapUv),v.push(I.combine),v.push(I.fogExp2),v.push(I.sizeAttenuation),v.push(I.morphTargetsCount),v.push(I.numSunLights),v.push(I.numDirLights),v.push(I.numPointLights),v.push(I.numSpotLights),v.push(I.numSpotLightMaps),v.push(I.numHemiLights),v.push(I.numRectAreaLights),v.push(I.numSunLightShadows),v.push(I.numDirLightShadows),v.push(I.numPointLightShadows),v.push(I.numSpotLightShadows),v.push(I.numSpotLightShadowsWithMaps),v.push(I.numLightProbeGrids),v.push(I.shadowMapType),v.push(I.toneMapping),v.push(I.numClippingPlanes),v.push(I.numClipIntersection),v.push(I.depthPacking)}function _(v,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function C(v){let I=d[v.type],q;if(I){let L=ii[I];q=cu.clone(L.uniforms)}else q=v.uniforms;return q}function B(v,I){let q=h.get(I);return q!==void 0?++q.usedTimes:(q=new n_(i,I,v,s),c.push(q),h.set(I,q)),q}function P(v){if(--v.usedTimes===0){let I=c.indexOf(v);c[I]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function W(v){o.remove(v)}function D(){o.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:C,acquireProgram:B,releaseProgram:P,releaseShaderCache:W,programs:c,dispose:D}}function a_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,A,g,_){let C=i[t];return C===void 0?(C={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:A,renderOrder:d.renderOrder,z:g,group:_},i[t]=C):(C.id=d.id,C.object=d,C.geometry=p,C.material=m,C.materialVariant=a(d),C.groupOrder=A,C.renderOrder=d.renderOrder,C.z=g,C.group=_),t++,C}function l(d,p,m,A,g,_,C){C.reversedDepth===!0&&(g=-g);let B=o(d,p,m,A,g,_);m.transmission>0?n.push(B):m.transparent===!0?s.push(B):e.push(B)}function c(d,p,m,A,g,_){let C=o(d,p,m,A,g,_);m.transmission>0?n.unshift(C):m.transparent===!0?s.unshift(C):e.unshift(C)}function h(d,p){e.length>1&&e.sort(d||o_),n.length>1&&n.sort(p||Ru),s.length>1&&s.sort(p||Ru)}function f(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function l_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Kt};break;case"SpotLight":e={position:new J,direction:new J,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var u_=0;function f_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new c_,e=h_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new pe,a=new pe;function o(c){let h=0,f=0,d=0,p=0,m=0,A=0,g=0,_=0,C=0,B=0,P=0,W=0,D=0,v=0,I=0,q=0;c.sort(f_);for(let Y=0,nt=c.length;Y<nt;Y++){let X=c[Y],it=X.color,K=X.intensity,at=X.distance,Q=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===Ni?Q=X.shadow.map.texture:Q=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)h+=it.r*K,f+=it.g*K,d+=it.b*K;else if(X.isSunLight){let ut=t.get(X);if(ut.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let st=X.shadow,pt=e.get(X);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[m]=pt,n.sunShadowMap[m]=Q;let It=st.getViewportCount();for(let Pt=0;Pt<It;Pt++)n.sunShadowMatrix[A+Pt]=st.getMatrix(Pt),n.sunShadowCascade[A+Pt]=st._cascadeData[Pt];A+=It,m++}n.sun[p]=ut,p++}else if(X.isDirectionalLight){let ut=t.get(X);if(ut.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let st=X.shadow,pt=e.get(X);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.directionalShadow[g]=pt,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=X.shadow.matrix,W++}n.directional[g]=ut,g++}else if(X.isSpotLight){let ut=t.get(X);ut.position.setFromMatrixPosition(X.matrixWorld),ut.color.copy(it).multiplyScalar(K),ut.distance=at,ut.coneCos=Math.cos(X.angle),ut.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),ut.decay=X.decay,n.spot[C]=ut;let st=X.shadow;if(X.map&&(n.spotLightMap[I]=X.map,I++,st.updateMatrices(X),X.castShadow&&q++),n.spotLightMatrix[C]=st.matrix,X.castShadow){let pt=e.get(X);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.spotShadow[C]=pt,n.spotShadowMap[C]=Q,v++}C++}else if(X.isRectAreaLight){let ut=t.get(X);ut.color.copy(it).multiplyScalar(K),ut.halfWidth.set(X.width*.5,0,0),ut.halfHeight.set(0,X.height*.5,0),n.rectArea[B]=ut,B++}else if(X.isPointLight){let ut=t.get(X);if(ut.color.copy(X.color).multiplyScalar(X.intensity),ut.distance=X.distance,ut.decay=X.decay,X.castShadow){let st=X.shadow,pt=e.get(X);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,pt.shadowCameraNear=st.camera.near,pt.shadowCameraFar=st.camera.far,n.pointShadow[_]=pt,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=X.shadow.matrix,D++}n.point[_]=ut,_++}else if(X.isHemisphereLight){let ut=t.get(X);ut.skyColor.copy(X.color).multiplyScalar(K),ut.groundColor.copy(X.groundColor).multiplyScalar(K),n.hemi[P]=ut,P++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==_||L.spotLength!==C||L.rectAreaLength!==B||L.hemiLength!==P||L.numSunShadows!==m||L.numDirectionalShadows!==W||L.numPointShadows!==D||L.numSpotShadows!==v||L.numSpotMaps!==I)&&(n.sun.length=p,n.directional.length=g,n.spot.length=C,n.rectArea.length=B,n.point.length=_,n.hemi.length=P,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=W,n.directionalShadowMap.length=W,n.directionalShadowMatrix.length=W,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+I-q,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=q,L.sunLength=p,L.directionalLength=g,L.pointLength=_,L.spotLength=C,L.rectAreaLength=B,L.hemiLength=P,L.numSunShadows=m,L.numDirectionalShadows=W,L.numPointShadows=D,L.numSpotShadows=v,L.numSpotMaps=I,n.version=u_++)}function l(c,h){let f=0,d=0,p=0,m=0,A=0,g=0,_=h.matrixWorldInverse;for(let C=0,B=c.length;C<B;C++){let P=c[C];if(P.isSunLight){let W=n.sun[f];W.direction.setFromMatrixPosition(P.matrixWorld),W.direction.transformDirection(_),f++}else if(P.isDirectionalLight){let W=n.directional[d];W.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),W.direction.sub(s),W.direction.transformDirection(_),d++}else if(P.isSpotLight){let W=n.spot[m];W.position.setFromMatrixPosition(P.matrixWorld),W.position.applyMatrix4(_),W.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),W.direction.sub(s),W.direction.transformDirection(_),m++}else if(P.isRectAreaLight){let W=n.rectArea[A];W.position.setFromMatrixPosition(P.matrixWorld),W.position.applyMatrix4(_),a.identity(),r.copy(P.matrixWorld),r.premultiply(_),a.extractRotation(r),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),W.halfWidth.applyMatrix4(a),W.halfHeight.applyMatrix4(a),A++}else if(P.isPointLight){let W=n.point[p];W.position.setFromMatrixPosition(P.matrixWorld),W.position.applyMatrix4(_),p++}else if(P.isHemisphereLight){let W=n.hemi[g];W.direction.setFromMatrixPosition(P.matrixWorld),W.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new d_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`,__=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],x_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Lu=new pe,Cr=new J,gc=new J;function y_(i,t,e){let n=new bi,s=new Lt,r=new Lt,a=new Ue,o=new ka,l=new za,c={},h=e.maxTextureSize,f={[Li]:Re,[Re]:Li,[Ke]:Ke},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new he(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let _=this.type;this.render=function(D,v,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;this.type===Mh&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let q=i.getRenderTarget(),L=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(Zi),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let X=_!==this.type;X&&v.traverse(function(it){it.material&&(Array.isArray(it.material)?it.material.forEach(K=>K.needsUpdate=!0):it.material.needsUpdate=!0)});for(let it=0,K=D.length;it<K;it++){let at=D[it],Q=at.shadow;if(Q===void 0){ce("WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ut=Q.getFrameExtents();s.multiply(ut),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,Q.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=st,Q.map===null||X===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Is){if(at.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Cn(s.x,s.y,{format:Ni,type:Wn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),Q.map.texture.name=at.name+".shadowMap",Q.map.depthTexture=new pi(s.x,s.y,un),Q.map.depthTexture.name=at.name+".shadowMapDepth",Q.map.depthTexture.format=jn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=He,Q.map.depthTexture.magFilter=He}else at.isPointLight?(Q.map=new Pr(s.x),Q.map.depthTexture=new nr(s.x,Hn)):(Q.map=new Cn(s.x,s.y),Q.map.depthTexture=new pi(s.x,s.y,Hn)),Q.map.depthTexture.name=at.name+".shadowMap",Q.map.depthTexture.format=jn,this.type===xr?(Q.map.depthTexture.compareFunction=st?sc:ic,Q.map.depthTexture.minFilter=vn,Q.map.depthTexture.magFilter=vn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=He,Q.map.depthTexture.magFilter=He);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let pt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();at.isPointLight!==!0&&Q.updateMatrices(at,I);let It=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:I.layers;for(let Pt=0;Pt<pt;Pt++){let kt=Q.getCamera(Pt);if(at.isPointLight){let ft=Q.camera,vt=Q.matrix,At=at.distance||ft.far;At!==ft.far&&(ft.far=At,ft.updateProjectionMatrix()),Cr.setFromMatrixPosition(at.matrixWorld),ft.position.copy(Cr),gc.copy(ft.position),gc.add(__[Pt]),ft.up.copy(x_[Pt]),ft.lookAt(gc),ft.updateMatrixWorld(),vt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Lu.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Lu,ft.coordinateSystem,ft.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(Q.map),i.clear());let ft=Q.getViewport(Pt);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),nt.viewport(a)}n=Q.getFrustum(Pt),P(v,I,kt,at,It,this.type)}Q.isPointLightShadow!==!0&&this.type===Is&&C(Q,I),Q.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(q,L,Y)};function C(D,v){let I=t.update(A);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null?D.mapPass=new Cn(s.x,s.y,{format:Ni,type:Wn}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),d.uniforms.shadow_pass.value=D.map.depthTexture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(v,null,I,d,A,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value.set(D.map.width,D.map.height),p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(v,null,I,p,A,null)}function B(D,v,I,q){let L=null,Y=I.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Y!==void 0)L=Y;else if(L=I.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let nt=L.uuid,X=v.uuid,it=c[nt];it===void 0&&(it={},c[nt]=it);let K=it[X];K===void 0&&(K=L.clone(),it[X]=K,v.addEventListener("dispose",W)),L=K}if(L.visible=v.visible,L.wireframe=v.wireframe,q===Is?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:f[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,I.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let nt=i.properties.get(L);nt.light=I}return L}function P(D,v,I,q,L,Y){if(D.visible===!1)return;if(D.layers.test(L)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Y===Is)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,D.matrixWorld);let it=t.update(D),K=D.material;if(Array.isArray(K)){let at=it.groups;for(let Q=0,ut=at.length;Q<ut;Q++){let st=at[Q],pt=K[st.materialIndex];if(pt&&pt.visible){let It=B(D,pt,q,Y);D.onBeforeShadow(i,D,v,I,it,It,st),i.renderBufferDirect(I,null,it,It,D,st),D.onAfterShadow(i,D,v,I,it,It,st)}}}else if(K.visible){let at=B(D,K,q,Y);D.onBeforeShadow(i,D,v,I,it,at,null),i.renderBufferDirect(I,null,it,at,D,null),D.onAfterShadow(i,D,v,I,it,at,null)}}let X=D.children;for(let it=0,K=X.length;it<K;it++)P(X[it],v,I,q,L,Y)}function W(D){D.target.removeEventListener("dispose",W);for(let I in c){let q=c[I],L=D.target.uuid;L in q&&(q[L].dispose(),delete q[L])}}}function v_(i,t){function e(){let u=!1,y=new Ue,w=null,b=new Ue(0,0,0,0);return{setMask:function(k){w!==k&&!u&&(i.colorMask(k,k,k,k),w=k)},setLocked:function(k){u=k},setClear:function(k,et,mt,N,O){O===!0&&(k*=N,et*=N,mt*=N),y.set(k,et,mt,N),b.equals(y)===!1&&(i.clearColor(k,et,mt,N),b.copy(y))},reset:function(){u=!1,w=null,b.set(-1,0,0,0)}}}function n(){let u=!1,y=!1,w=null,b=null,k=null;return{setReversed:function(et){if(y!==et){let mt=t.get("EXT_clip_control");et?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),y=et;let N=k;k=null,this.setClear(N)}},getReversed:function(){return y},setTest:function(et){et?wt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(et){w!==et&&!u&&(i.depthMask(et),w=et)},setFunc:function(et){if(y&&(et=eu[et]),b!==et){switch(et){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=et}},setLocked:function(et){u=et},setClear:function(et){k!==et&&(k=et,y&&(et=1-et),i.clearDepth(et))},reset:function(){u=!1,w=null,b=null,k=null,y=!1}}}function s(){let u=!1,y=null,w=null,b=null,k=null,et=null,mt=null,N=null,O=null;return{setTest:function(j){u||(j?wt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(j){y!==j&&!u&&(i.stencilMask(j),y=j)},setFunc:function(j,z,lt){(w!==j||b!==z||k!==lt)&&(i.stencilFunc(j,z,lt),w=j,b=z,k=lt)},setOp:function(j,z,lt){(et!==j||mt!==z||N!==lt)&&(i.stencilOp(j,z,lt),et=j,mt=z,N=lt)},setLocked:function(j){u=j},setClear:function(j){O!==j&&(i.clearStencil(j),O=j)},reset:function(){u=!1,y=null,w=null,b=null,k=null,et=null,mt=null,N=null,O=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,m=[],A=null,g=!1,_=null,C=null,B=null,P=null,W=null,D=null,v=null,I=new Kt(0,0,0),q=0,L=!1,Y=null,nt=null,X=null,it=null,K=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ut=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=ut>=1):st.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=ut>=2);let pt=null,It={},Pt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),ft=new Ue().fromArray(Pt),vt=new Ue().fromArray(kt);function At(u,y,w,b){let k=new Uint8Array(4),et=i.createTexture();i.bindTexture(u,et),i.texParameteri(u,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(u,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<w;mt++)u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY?i.texImage3D(y,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,k):i.texImage2D(y+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,k);return et}let Ut={};Ut[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(_s),Tt(!1),Ot(Fl),wt(i.CULL_FACE),bt(Zi);function wt(u){h[u]!==!0&&(i.enable(u),h[u]=!0)}function Nt(u){h[u]!==!1&&(i.disable(u),h[u]=!1)}function Zt(u,y){return u===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===y&&d[i.READ_FRAMEBUFFER]===y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,y),d[i.DRAW_FRAMEBUFFER]=y,d[i.READ_FRAMEBUFFER]=y,!0):d[u]===y?!1:(i.bindFramebuffer(u,y),d[u]=y,!0)}function xt(u){return u===i.FRAMEBUFFER&&(u=i.DRAW_FRAMEBUFFER),d[u]||null}function Ft(u,y){let w=m,b=!1;if(u){w=p.get(y),w===void 0&&(w=[],p.set(y,w));let k=u.textures;if(w.length!==k.length||w[0]!==i.COLOR_ATTACHMENT0){for(let et=0,mt=k.length;et<mt;et++)w[et]=i.COLOR_ATTACHMENT0+et;w.length=k.length,b=!0}}else w[0]!==i.BACK&&(w[0]=i.BACK,b=!0);b&&i.drawBuffers(w)}function Qt(u){return A!==u?(i.useProgram(u),A=u,!0):!1}let ht={[Ji]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ht[wh]=i.MIN,ht[Eh]=i.MAX;let Mt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(u,y,w,b,k,et,mt,N,O,j){if(u===Zi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(wt(i.BLEND),g=!0),u!==Sh){if(u!==_||j!==L){if((C!==Ji||W!==Ji)&&(i.blendEquation(i.FUNC_ADD),C=Ji,W=Ji),j)switch(u){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",u);break}else switch(u){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",u);break}B=null,P=null,D=null,v=null,I.set(0,0,0),q=0,_=u,L=j}return}k=k||y,et=et||w,mt=mt||b,(y!==C||k!==W)&&(i.blendEquationSeparate(ht[y],ht[k]),C=y,W=k),(w!==B||b!==P||et!==D||mt!==v)&&(i.blendFuncSeparate(Mt[w],Mt[b],Mt[et],Mt[mt]),B=w,P=b,D=et,v=mt),(N.equals(I)===!1||O!==q)&&(i.blendColor(N.r,N.g,N.b,O),I.copy(N),q=O),_=u,L=!1}function Et(u,y){u.side===Ke?Nt(i.CULL_FACE):wt(i.CULL_FACE);let w=u.side===Re;y&&(w=!w),Tt(w),u.blending===Ls&&u.transparent===!1?bt(Zi):bt(u.blending,u.blendEquation,u.blendSrc,u.blendDst,u.blendEquationAlpha,u.blendSrcAlpha,u.blendDstAlpha,u.blendColor,u.blendAlpha,u.premultipliedAlpha),a.setFunc(u.depthFunc),a.setTest(u.depthTest),a.setMask(u.depthWrite),r.setMask(u.colorWrite);let b=u.stencilWrite;o.setTest(b),b&&(o.setMask(u.stencilWriteMask),o.setFunc(u.stencilFunc,u.stencilRef,u.stencilFuncMask),o.setOp(u.stencilFail,u.stencilZFail,u.stencilZPass)),jt(u.polygonOffset,u.polygonOffsetFactor,u.polygonOffsetUnits),u.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(u){Y!==u&&(u?i.frontFace(i.CW):i.frontFace(i.CCW),Y=u)}function Ot(u){u!==yh?(wt(i.CULL_FACE),u!==nt&&(u===Fl?i.cullFace(i.BACK):u===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),nt=u}function Dt(u){u!==X&&(Q&&i.lineWidth(u),X=u)}function jt(u,y,w){u?(wt(i.POLYGON_OFFSET_FILL),(it!==y||K!==w)&&(it=y,K=w,a.getReversed()&&(y=-y,w=-w),i.polygonOffset(y,w))):Nt(i.POLYGON_OFFSET_FILL)}function qt(u){u?wt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Gt(u){u===void 0&&(u=i.TEXTURE0+at-1),pt!==u&&(i.activeTexture(u),pt=u)}function Z(u,y,w){w===void 0&&(pt===null?w=i.TEXTURE0+at-1:w=pt);let b=It[w];b===void 0&&(b={type:void 0,texture:void 0},It[w]=b),(b.type!==u||b.texture!==y)&&(pt!==w&&(i.activeTexture(w),pt=w),i.bindTexture(u,y||Ut[u]),b.type=u,b.texture=y)}function re(){let u=It[pt];u!==void 0&&u.type!==void 0&&(i.bindTexture(u.type,null),u.type=void 0,u.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(u){ue("WebGLState:",u)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(u){ue("WebGLState:",u)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(u){ue("WebGLState:",u)}}function ie(){try{i.texSubImage3D(...arguments)}catch(u){ue("WebGLState:",u)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(u){ue("WebGLState:",u)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(u){ue("WebGLState:",u)}}function H(){try{i.texStorage2D(...arguments)}catch(u){ue("WebGLState:",u)}}function M(){try{i.texStorage3D(...arguments)}catch(u){ue("WebGLState:",u)}}function $(){try{i.texImage2D(...arguments)}catch(u){ue("WebGLState:",u)}}function ct(){try{i.texImage3D(...arguments)}catch(u){ue("WebGLState:",u)}}function x(u){return f[u]!==void 0?f[u]:i.getParameter(u)}function U(u,y){f[u]!==y&&(i.pixelStorei(u,y),f[u]=y)}function V(u){ft.equals(u)===!1&&(i.scissor(u.x,u.y,u.z,u.w),ft.copy(u))}function S(u){vt.equals(u)===!1&&(i.viewport(u.x,u.y,u.z,u.w),vt.copy(u))}function T(u,y){let w=c.get(y);w===void 0&&(w=new WeakMap,c.set(y,w));let b=w.get(u);b===void 0&&(b=i.getUniformBlockIndex(y,u.name),i.uniformBlockBinding(y,b,b),w.set(u,b))}function F(u,y,w){let k=c.get(y).get(u);l[k]!==w&&(i.bindBufferBase(i.UNIFORM_BUFFER,k,w),l[k]=w)}function E(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},pt=null,It={},d={},l={},p=new WeakMap,m=[],A=null,g=!1,_=null,C=null,B=null,P=null,W=null,D=null,v=null,I=new Kt(0,0,0),q=0,L=!1,Y=null,nt=null,X=null,it=null,K=null,ft.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Nt,bindFramebuffer:Zt,getBoundFramebuffer:xt,drawBuffers:Ft,useProgram:Qt,setBlending:bt,setMaterial:Et,setFlipSided:Tt,setCullFace:Ot,setLineWidth:Dt,setPolygonOffset:jt,setScissorTest:qt,activeTexture:Gt,bindTexture:Z,unbindTexture:re,compressedTexImage2D:zt,compressedTexImage3D:ne,texImage2D:$,texImage3D:ct,pixelStorei:U,getParameter:x,updateUBOMapping:T,uniformBlockBinding:F,texStorage2D:H,texStorage3D:M,texSubImage2D:Rt,texSubImage3D:ie,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Xt,scissor:V,viewport:S,reset:E}}function M_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,A=new FinalizationRegistry(H=>m.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(H,M){return g?new OffscreenCanvas(H,M):js("canvas")}function C(H,M,$){let ct=1,x=Xt(H);if((x.width>$||x.height>$)&&(ct=$/Math.max(x.width,x.height)),ct<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let U=Math.floor(ct*x.width),V=Math.floor(ct*x.height);d===void 0&&(d=_(U,V));let S=M?_(U,V):d;return S.width=U,S.height=V,S.getContext("2d").drawImage(H,0,0,U,V),ce("WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+U+"x"+V+")."),S}else return"data"in H&&ce("WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),H;return H}function B(H){return H.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function P(H){i.generateMipmap(H)}function W(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(H,M,$,ct,x,U=!1){if(H!==null){if(i[H]!==void 0)return i[H];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let V;ct&&(V=t.get("EXT_texture_norm16"),V||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let S=M;if(M===i.RED&&($===i.FLOAT&&(S=i.R32F),$===i.HALF_FLOAT&&(S=i.R16F),$===i.UNSIGNED_BYTE&&(S=i.R8),$===i.UNSIGNED_SHORT&&V&&(S=V.R16_EXT),$===i.SHORT&&V&&(S=V.R16_SNORM_EXT)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(S=i.R8UI),$===i.UNSIGNED_SHORT&&(S=i.R16UI),$===i.UNSIGNED_INT&&(S=i.R32UI),$===i.BYTE&&(S=i.R8I),$===i.SHORT&&(S=i.R16I),$===i.INT&&(S=i.R32I)),M===i.RG&&($===i.FLOAT&&(S=i.RG32F),$===i.HALF_FLOAT&&(S=i.RG16F),$===i.UNSIGNED_BYTE&&(S=i.RG8),$===i.UNSIGNED_SHORT&&V&&(S=V.RG16_EXT),$===i.SHORT&&V&&(S=V.RG16_SNORM_EXT)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(S=i.RG8UI),$===i.UNSIGNED_SHORT&&(S=i.RG16UI),$===i.UNSIGNED_INT&&(S=i.RG32UI),$===i.BYTE&&(S=i.RG8I),$===i.SHORT&&(S=i.RG16I),$===i.INT&&(S=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(S=i.RGB8UI),$===i.UNSIGNED_SHORT&&(S=i.RGB16UI),$===i.UNSIGNED_INT&&(S=i.RGB32UI),$===i.BYTE&&(S=i.RGB8I),$===i.SHORT&&(S=i.RGB16I),$===i.INT&&(S=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(S=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(S=i.RGBA16UI),$===i.UNSIGNED_INT&&(S=i.RGBA32UI),$===i.BYTE&&(S=i.RGBA8I),$===i.SHORT&&(S=i.RGBA16I),$===i.INT&&(S=i.RGBA32I)),M===i.RGB&&($===i.UNSIGNED_SHORT&&V&&(S=V.RGB16_EXT),$===i.SHORT&&V&&(S=V.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(S=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(S=i.R11F_G11F_B10F)),M===i.RGBA){let T=U?$s:Me.getTransfer(x);$===i.FLOAT&&(S=i.RGBA32F),$===i.HALF_FLOAT&&(S=i.RGBA16F),$===i.UNSIGNED_BYTE&&(S=T===Ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&V&&(S=V.RGBA16_EXT),$===i.SHORT&&V&&(S=V.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(S=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(S=i.RGB5_A1)}return(S===i.R16F||S===i.R32F||S===i.RG16F||S===i.RG32F||S===i.RGBA16F||S===i.RGBA32F)&&t.get("EXT_color_buffer_float"),S}function v(H,M){let $;return H?M===null||M===Hn||M===ji?$=i.DEPTH24_STENCIL8:M===un?$=i.DEPTH32F_STENCIL8:M===Ds&&($=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===ji?$=i.DEPTH_COMPONENT24:M===un?$=i.DEPTH_COMPONENT32F:M===Ds&&($=i.DEPTH_COMPONENT16),$}function I(H,M){return B(H)===!0||H.isFramebufferTexture&&H.minFilter!==He&&H.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?M.mipmaps.length:1}function q(H){let M=new WeakRef(H);n.get(H).__ref=M,m.add(M),A.register(H,M,M)}function L(H){let M=n.get(H).__ref;M!==void 0&&(m.delete(M),A.unregister(M))}function Y(H){X(H.target)}function nt(H){it(H.target)}function X(H){H.removeEventListener("dispose",Y),L(H),at(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&f.delete(H)}function it(H){H.removeEventListener("dispose",nt),L(H),ut(H)}function K(){for(let H of m){let M=H.deref();M!==void 0&&(M.isRenderTarget===!0?it(M):X(M))}m.clear(),f.clear()}function at(H){let M=n.get(H);if(M.__webglInit===void 0)return;let $=H.source,ct=p.get($);if(ct){let x=ct[M.__cacheKey];x.usedTimes--,x.usedTimes===0&&Q(H),Object.keys(ct).length===0&&p.delete($)}n.remove(H)}function Q(H){let M=n.get(H);i.deleteTexture(M.__webglTexture);let $=H.source,ct=p.get($);delete ct[M.__cacheKey],a.memory.textures--}function ut(H){let M=n.get(H);M.__depthDisposeCallback&&M.__depthDisposeCallback();let $=H.depthTexture;if($&&$.renderTarget===H&&X($),H.isWebGLCubeRenderTarget)for(let x=0;x<6;x++){if(Array.isArray(M.__webglFramebuffer[x]))for(let U=0;U<M.__webglFramebuffer[x].length;U++)i.deleteFramebuffer(M.__webglFramebuffer[x][U]);else i.deleteFramebuffer(M.__webglFramebuffer[x]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[x])}else{if(Array.isArray(M.__webglFramebuffer))for(let x=0;x<M.__webglFramebuffer.length;x++)i.deleteFramebuffer(M.__webglFramebuffer[x]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let x=0;x<M.__webglColorRenderbuffer.length;x++)M.__webglColorRenderbuffer[x]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[x]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ct=H.textures;for(let x=0,U=ct.length;x<U;x++){let V=n.get(ct[x]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(ct[x])}n.remove(H)}let st=0;function pt(){st=0}function It(){return st}function Pt(H){st=H}function kt(){let H=st;return H>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,H}function ft(H){let M=[];return M.push(H.wrapS),M.push(H.wrapT),M.push(H.wrapR||0),M.push(H.magFilter),M.push(H.minFilter),M.push(H.anisotropy),M.push(H.internalFormat),M.push(H.format),M.push(H.type),M.push(H.generateMipmaps),M.push(H.mipmapsAutoUpdate),M.push(H.premultiplyAlpha),M.push(H.flipY),M.push(H.unpackAlignment),M.push(H.colorSpace),M.join()}function vt(H,M){let $=n.get(H);if(H.isVideoTexture&&ie(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&$.__version!==H.version){let ct=H.image;if(ct===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{bt($,H,M);return}}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function At(H,M){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){bt($,H,M);return}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function Ut(H,M){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){bt($,H,M);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function wt(H,M){let $=n.get(H);if(H.version>0&&$.__version!==H.version){Et($,H,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}let Nt={[Sa]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},Zt={[He]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},xt={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function Ft(H,M){let $=M.magFilter,ct=M.minFilter;if(M.type===un&&M.format!==jn&&M.format!==ei&&t.has("OES_texture_float_linear")===!1&&(($!==He||ct!==He&&ct!==Qa)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=He,ct=ct!==He&&ct!==vn&&M.mipmaps.length>0?Qa:He),i.texParameteri(H,i.TEXTURE_WRAP_S,Nt[M.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,Nt[M.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,Nt[M.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,Zt[$]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,Zt[ct]),M.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===He||M.minFilter!==Jl&&M.minFilter!==$i||M.type===un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let x=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(H,M){let $=!1;H.__webglInit===void 0&&(H.__webglInit=!0,M.addEventListener("dispose",Y),q(M));let ct=M.source,x=p.get(ct);x===void 0&&(x={},p.set(ct,x));let U=ft(M);if(U!==H.__cacheKey){x[U]===void 0&&(x[U]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),x[U].usedTimes++;let V=x[H.__cacheKey];V!==void 0&&(x[H.__cacheKey].usedTimes--,V.usedTimes===0&&Q(M)),H.__cacheKey=U,H.__webglTexture=x[U].texture}return $}function ht(H,M,$){return Math.floor(Math.floor(H/$)/M)}function Mt(H,M,$,ct){let U=H.updateRanges;if(U.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,$,ct,M.data);else{U.sort((E,u)=>E.start-u.start);let V=0;for(let E=1;E<U.length;E++){let u=U[V],y=U[E],w=u.start+u.count,b=ht(y.start,M.width,4),k=ht(u.start,M.width,4);y.start<=w+1&&b===k&&ht(y.start+y.count-1,M.width,4)===b?u.count=Math.max(u.count,y.start+y.count-u.start):(++V,U[V]=y)}U.length=V+1;let S=e.getParameter(i.UNPACK_ROW_LENGTH),T=e.getParameter(i.UNPACK_SKIP_PIXELS),F=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let E=0,u=U.length;E<u;E++){let y=U[E],w=Math.floor(y.start/4),b=Math.ceil(y.count/4),k=w%M.width,et=Math.floor(w/M.width),mt=b,N=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,k,et,mt,N,$,ct,M.data)}H.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,S),e.pixelStorei(i.UNPACK_SKIP_PIXELS,T),e.pixelStorei(i.UNPACK_SKIP_ROWS,F)}}function bt(H,M,$){let ct=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=i.TEXTURE_3D);let x=Qt(H,M),U=M.source;e.bindTexture(ct,H.__webglTexture,i.TEXTURE0+$);let V=n.get(U);if(U.version!==V.__version||x===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let N=Me.getPrimaries(Me.workingColorSpace),O=M.colorSpace===gi?null:Me.getPrimaries(M.colorSpace),j=M.colorSpace===gi||N===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let T=C(M.image,!1,s.maxTextureSize);T=Vt(M,T);let F=r.convert(M.format,M.colorSpace),E=r.convert(M.type),u=D(M.internalFormat,F,E,M.normalized,M.colorSpace,M.isVideoTexture);Ft(ct,M);let y,w=M.mipmaps,b=M.isVideoTexture!==!0,k=V.__version===void 0||x===!0,et=U.dataReady,mt=I(M,T);if(M.isDepthTexture)u=v(M.format===ei,M.type),k&&(b?e.texStorage2D(i.TEXTURE_2D,1,u,T.width,T.height):e.texImage2D(i.TEXTURE_2D,0,u,T.width,T.height,0,F,E,null));else if(M.isDataTexture)if(w.length>0){b&&k&&e.texStorage2D(i.TEXTURE_2D,mt,u,w[0].width,w[0].height);for(let N=0,O=w.length;N<O;N++)y=w[N],b?et&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,y.width,y.height,F,E,y.data):e.texImage2D(i.TEXTURE_2D,N,u,y.width,y.height,0,F,E,y.data);M.generateMipmaps=!1}else b?(k&&e.texStorage2D(i.TEXTURE_2D,mt,u,T.width,T.height),et&&Mt(M,T,F,E)):e.texImage2D(i.TEXTURE_2D,0,u,T.width,T.height,0,F,E,T.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){b&&k&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,u,w[0].width,w[0].height,T.depth);for(let N=0,O=w.length;N<O;N++)if(y=w[N],M.format!==Ln)if(F!==null)if(b){if(et)if(M.layerUpdates.size>0){let j=pc(y.width,y.height,M.format,M.type);for(let z of M.layerUpdates){let lt=y.data.subarray(z*j/y.data.BYTES_PER_ELEMENT,(z+1)*j/y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,z,y.width,y.height,1,F,lt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,y.width,y.height,T.depth,F,y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,u,y.width,y.height,T.depth,0,y.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,y.width,y.height,T.depth,F,E,y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,N,u,y.width,y.height,T.depth,0,F,E,y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{b&&k&&e.texStorage2D(i.TEXTURE_2D,mt,u,w[0].width,w[0].height);for(let N=0,O=w.length;N<O;N++)y=w[N],M.format!==Ln?F!==null?b?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,y.width,y.height,F,y.data):e.compressedTexImage2D(i.TEXTURE_2D,N,u,y.width,y.height,0,y.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?et&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,y.width,y.height,F,E,y.data):e.texImage2D(i.TEXTURE_2D,N,u,y.width,y.height,0,F,E,y.data)}else if(M.isDataArrayTexture)if(b){if(k&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,u,T.width,T.height,T.depth),et)if(M.layerUpdates.size>0){let N=pc(T.width,T.height,M.format,M.type);for(let O of M.layerUpdates){let j=T.data.subarray(O*N/T.data.BYTES_PER_ELEMENT,(O+1)*N/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,T.width,T.height,1,F,E,j)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,F,E,T.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,u,T.width,T.height,T.depth,0,F,E,T.data);else if(M.isData3DTexture)b?(k&&e.texStorage3D(i.TEXTURE_3D,mt,u,T.width,T.height,T.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,F,E,T.data)):e.texImage3D(i.TEXTURE_3D,0,u,T.width,T.height,T.depth,0,F,E,T.data);else if(M.isFramebufferTexture){if(k)if(b)e.texStorage2D(i.TEXTURE_2D,mt,u,T.width,T.height);else{let N=T.width,O=T.height;for(let j=0;j<mt;j++)e.texImage2D(i.TEXTURE_2D,j,u,N,O,0,F,E,null),N>>=1,O>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let N=i.canvas;if(N.getAttribute("content")!=="drawable"&&N.setAttribute("content","drawable"),T.hasAttribute("drawable")||T.setAttribute("drawable",""),T.parentNode!==N){N.appendChild(T),f.add(M),N.onpaint=lt=>{let tt=lt.changedElements;for(let dt of f)tt.includes(dt.image)&&(dt.needsUpdate=!0)},N.requestPaint();return}let O;try{O=N.getElementImageDefaultSize(T)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;N.requestPaint();return}let j=Math.ceil(O.width),z=Math.ceil(O.height);if(j===0||z===0)return;(k||H.__width!==j||H.__height!==z)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,j,z,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=j,H.__height=z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,T,{width:j,height:z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(w.length>0){if(b&&k){let N=Xt(w[0]);e.texStorage2D(i.TEXTURE_2D,mt,u,N.width,N.height)}for(let N=0,O=w.length;N<O;N++)y=w[N],b?et&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,F,E,y):e.texImage2D(i.TEXTURE_2D,N,u,F,E,y);M.generateMipmaps=!1}else if(b){if(k){let N=Xt(T);e.texStorage2D(i.TEXTURE_2D,mt,u,N.width,N.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,F,E,T)}else e.texImage2D(i.TEXTURE_2D,0,u,F,E,T);B(M)&&M.mipmapsAutoUpdate===!0&&P(ct),V.__version=U.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function Et(H,M,$){if(M.image.length!==6)return;let ct=Qt(H,M),x=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+$);let U=n.get(x);if(x.version!==U.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let V=Me.getPrimaries(Me.workingColorSpace),S=M.colorSpace===gi?null:Me.getPrimaries(M.colorSpace),T=M.colorSpace===gi||V===S?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let F=M.isCompressedTexture||M.image[0].isCompressedTexture,E=M.image[0]&&M.image[0].isDataTexture,u=[];for(let z=0;z<6;z++)!F&&!E?u[z]=C(M.image[z],!0,s.maxCubemapSize):u[z]=E?M.image[z].image:M.image[z],u[z]=Vt(M,u[z]);let y=u[0],w=r.convert(M.format,M.colorSpace),b=r.convert(M.type),k=D(M.internalFormat,w,b,M.normalized,M.colorSpace),et=M.isVideoTexture!==!0,mt=U.__version===void 0||ct===!0,N=x.dataReady,O=I(M,y);Ft(i.TEXTURE_CUBE_MAP,M);let j;if(M.isDepthTexture){if(k=v(M.format===ei,M.type),mt)if(et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,k,y.width,y.height);else for(let z=0;z<6;z++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,k,y.width,y.height,0,w,b,null)}else if(F){et&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,k,y.width,y.height);for(let z=0;z<6;z++){j=u[z].mipmaps;for(let lt=0;lt<j.length;lt++){let tt=j[lt];M.format!==Ln?w!==null?et?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt,0,0,tt.width,tt.height,w,tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt,k,tt.width,tt.height,0,tt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt,0,0,tt.width,tt.height,w,b,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt,k,tt.width,tt.height,0,w,b,tt.data)}}}else{if(j=M.mipmaps,et&&mt){j.length>0&&O++;let z=Xt(u[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,k,z.width,z.height)}for(let z=0;z<6;z++)if(E){et?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,u[z].width,u[z].height,w,b,u[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,k,u[z].width,u[z].height,0,w,b,u[z].data);for(let lt=0;lt<j.length;lt++){let dt=j[lt].image[z].image;et?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt+1,0,0,dt.width,dt.height,w,b,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt+1,k,dt.width,dt.height,0,w,b,dt.data)}}else{et?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,w,b,u[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,k,w,b,u[z]);for(let lt=0;lt<j.length;lt++){let tt=j[lt];et?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt+1,0,0,w,b,tt.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt+1,k,w,b,tt.image[z])}}}B(M)&&M.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),U.__version=x.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function Tt(H,M,$,ct,x,U){let V=r.convert($.format,$.colorSpace),S=r.convert($.type),T=D($.internalFormat,V,S,$.normalized,$.colorSpace),F=n.get(M),E=n.get($);if(E.__renderTarget=M,!F.__hasExternalTextures){let u=Math.max(1,M.width>>U),y=Math.max(1,M.height>>U);x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?e.texImage3D(x,U,T,u,y,M.depth,0,V,S,null):e.texImage2D(x,U,T,u,y,0,V,S,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),Rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,x,E.__webglTexture,0,ne(M)):(x===i.TEXTURE_2D||x>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&x<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,x,E.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(H,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,H),M.depthBuffer){let ct=M.depthTexture,x=ct&&ct.isDepthTexture?ct.type:null,U=v(M.stencilBuffer,x),V=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(M),U,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(M),U,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,U,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,H)}else{let ct=M.textures;for(let x=0;x<ct.length;x++){let U=ct[x],V=r.convert(U.format,U.colorSpace),S=r.convert(U.type),T=D(U.internalFormat,V,S,U.normalized,U.colorSpace);Rt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(M),T,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(M),T,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,T,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(H,M,$){let ct=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let x=n.get(M.depthTexture);x.__renderTarget=M;let U=ct?M.depthTexture.image[0]:M.depthTexture.image;(!x.__webglTexture||U.width!==M.width||U.height!==M.height)&&(U.width=M.width,U.height=M.height,M.depthTexture.needsUpdate=!0),ct?wt(M.depthTexture,0):vt(M.depthTexture,0);let V=x.__webglTexture,S=ne(M),T=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,F=M.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===jn)Rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,T,V,0,S):i.framebufferTexture2D(i.FRAMEBUFFER,F,T,V,0);else if(M.depthTexture.format===ei)Rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,T,V,0,S):i.framebufferTexture2D(i.FRAMEBUFFER,F,T,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(H){let M=n.get(H),$=H.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==H.depthTexture){let ct=H.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ct){let x=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ct.removeEventListener("dispose",x)};ct.addEventListener("dispose",x),M.__depthDisposeCallback=x}M.__boundDepthTexture=ct}if(H.depthTexture&&!M.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)Dt(M.__webglFramebuffer[ct],H,ct);else H.texture.mipmaps.length>0?Dt(M.__webglFramebuffer[0],H,0):Dt(M.__webglFramebuffer,H,0);else if($){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]===void 0)M.__webglDepthbuffer[ct]=i.createRenderbuffer(),Ot(M.__webglDepthbuffer[ct],H,!1);else{let x=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,U)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ot(M.__webglDepthbuffer,H,!1);else{let x=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,U)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(H,M,$){let ct=n.get(H);M!==void 0&&Tt(ct.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&jt(H)}function Gt(H){let M=H.texture,$=n.get(H),ct=n.get(M);H.addEventListener("dispose",nt),q(H);let x=H.textures,U=H.isWebGLCubeRenderTarget===!0,V=x.length>1;if(V||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=M.version,a.memory.textures++),U){$.__webglFramebuffer=[];for(let S=0;S<6;S++)if(M.mipmaps.length>0){$.__webglFramebuffer[S]=[];for(let T=0;T<M.mipmaps.length;T++)$.__webglFramebuffer[S][T]=i.createFramebuffer()}else $.__webglFramebuffer[S]=i.createFramebuffer()}else{if(M.mipmaps.length>0){$.__webglFramebuffer=[];for(let S=0;S<M.mipmaps.length;S++)$.__webglFramebuffer[S]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(V)for(let S=0,T=x.length;S<T;S++){let F=n.get(x[S]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&Rt(H)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let S=0;S<x.length;S++){let T=x[S];$.__webglColorRenderbuffer[S]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[S]);let F=r.convert(T.format,T.colorSpace),E=r.convert(T.type),u=D(T.internalFormat,F,E,T.normalized,T.colorSpace,H.isXRRenderTarget===!0),y=ne(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,y,u,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+S,i.RENDERBUFFER,$.__webglColorRenderbuffer[S])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot($.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,M);for(let S=0;S<6;S++)if(M.mipmaps.length>0)for(let T=0;T<M.mipmaps.length;T++)Tt($.__webglFramebuffer[S][T],H,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+S,T);else Tt($.__webglFramebuffer[S],H,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0);B(M)?P(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(V){for(let S=0,T=x.length;S<T;S++){let F=x[S],E=n.get(F),u=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(u=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(u,E.__webglTexture),Ft(u,F),Tt($.__webglFramebuffer,H,F,i.COLOR_ATTACHMENT0+S,u,0),B(F)&&P(u)}e.unbindTexture()}else{let S=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(S=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(S,ct.__webglTexture),Ft(S,M),M.mipmaps.length>0)for(let T=0;T<M.mipmaps.length;T++)Tt($.__webglFramebuffer[T],H,M,i.COLOR_ATTACHMENT0,S,T);else Tt($.__webglFramebuffer,H,M,i.COLOR_ATTACHMENT0,S,0);B(M)?P(S):M.mipmaps.length>0&&i.texParameteri(S,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&jt(H)}function Z(H){let M=H.textures;for(let $=0,ct=M.length;$<ct;$++){let x=M[$];if(B(x)&&x.mipmapsAutoUpdate===!0){let U=W(H),V=n.get(x).__webglTexture;e.bindTexture(U,V),P(U),e.unbindTexture()}}}let re=[];function zt(H){if(H.samples>0){if(Rt(H)===!1){let M=H.textures,$=H.width,ct=H.height,x=i.COLOR_BUFFER_BIT,U=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(H),S=M.length>1;if(S)for(let F=0;F<M.length;F++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let F=0;F<M.length;F++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(x|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(x|=i.STENCIL_BUFFER_BIT)),S){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[F]);let E=n.get(M[F]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,x,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+F),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&re.push(U),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),S)for(let F=0;F<M.length;F++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,V.__webglColorRenderbuffer[F]);let E=n.get(M[F]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,E,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let M=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ne(H){return Math.min(s.maxSamples,H.samples)}function Rt(H){let M=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ie(H){let M=a.render.frame;h.get(H)!==M&&(h.set(H,M),H.update())}function Vt(H,M){let $=H.colorSpace,ct=H.format,x=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||$!==Js&&$!==gi&&(Me.getTransfer($)===Ie?(ct!==Ln||x!==Tn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",$)),M}function Xt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=pt,this.getTextureUnits=It,this.setTextureUnits=Pt,this.setTexture2D=vt,this.setTexture2DArray=At,this.setTexture3D=Ut,this.setTextureCube=wt,this.rebindTextures=qt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Rt,this.dispose=K}function S_(i,t){function e(n,s=gi){let r,a=Me.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===Ln)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===tn)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===Tr)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===wr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:b_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,m=null,A=typeof XRWebGLBinding<"u",g=new Tc,_={},C=e.getContextAttributes(),B=null,P=null,W=[],D=[],v=new Lt,I=null,q=null,L=new Le;L.viewport=new Ue;let Y=new Le;Y.viewport=new Ue;let nt=[L,Y],X=new ja,it=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let vt=W[ft];return vt===void 0&&(vt=new bs,W[ft]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(ft){let vt=W[ft];return vt===void 0&&(vt=new bs,W[ft]=vt),vt.getGripSpace()},this.getHand=function(ft){let vt=W[ft];return vt===void 0&&(vt=new bs,W[ft]=vt),vt.getHandSpace()};function at(ft){let vt=D.indexOf(ft.inputSource);if(vt===-1)return;let At=W[vt];At!==void 0&&(At.update(ft.inputSource,ft.frame,c||a),At.dispatchEvent({type:ft.type,data:ft.inputSource}))}function Q(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ut);for(let ft=0;ft<W.length;ft++){let vt=D[ft];vt!==null&&(D[ft]=null,W[ft].disconnect(vt))}it=null,K=null,g.reset();for(let ft in _)delete _[ft];if(t.setRenderTarget(B),p=null,d=null,f=null,s=null,P=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(v.width,v.height,!1),q!==null){let ft=q.camera;ft.fov=q.fov,ft.zoom=q.zoom,ft.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){o=ft,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ft){c=ft},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ut),C.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,wt=null;C.depth&&(wt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=C.stencil?ei:jn,Ut=C.stencil?ji:Hn);let Nt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),P=new Cn(d.textureWidth,d.textureHeight,{format:Ln,type:Tn,depthTexture:new pi(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),P=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(ft){for(let vt=0;vt<ft.removed.length;vt++){let At=ft.removed[vt],Ut=D.indexOf(At);Ut>=0&&(D[Ut]=null,W[Ut].disconnect(At))}for(let vt=0;vt<ft.added.length;vt++){let At=ft.added[vt],Ut=D.indexOf(At);if(Ut===-1){for(let Nt=0;Nt<W.length;Nt++)if(Nt>=D.length){D.push(At),Ut=Nt;break}else if(D[Nt]===null){D[Nt]=At,Ut=Nt;break}if(Ut===-1)break}let wt=W[Ut];wt&&wt.connect(At)}}function st(ft,vt){vt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(vt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let vt=ft.near,At=ft.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),X.near=Y.near=L.near=vt,X.far=Y.far=L.far=At,(it!==X.near||K!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),it=X.near,K=X.far),X.layers.mask=ft.layers.mask|6,L.layers.mask=X.layers.mask&-5,Y.layers.mask=X.layers.mask&-3;let Ut=ft.parent,wt=X.cameras;st(X,Ut);for(let Nt=0;Nt<wt.length;Nt++)st(wt[Nt],Ut);X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),q===null&&ft.isPerspectiveCamera&&(q={camera:ft,fov:ft.fov,zoom:ft.zoom}),pt(ft,X,Ut)};function pt(ft,vt,At){At===null?ft.matrix.copy(vt.matrixWorld):(ft.matrix.copy(At.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(vt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(vt.projectionMatrix),ft.projectionMatrixInverse.copy(vt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=vs*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ft){l=ft,d!==null&&(d.fixedFoveation=ft),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ft)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(ft){return _[ft]};let It=null;function Pt(ft,vt){if(h=vt.getViewerPose(c||a),m=vt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(P,p.framebuffer),t.setRenderTarget(P));let Ut=!1;At.length!==X.cameras.length&&(X.cameras.length=0,Ut=!0);for(let xt=0;xt<At.length;xt++){let Ft=At[xt],Qt=null;if(p!==null)Qt=p.getViewport(Ft);else{let Mt=f.getViewSubImage(d,Ft);Qt=Mt.viewport,xt===0&&(t.setRenderTargetTextures(P,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(P))}let ht=nt[xt];ht===void 0&&(ht=new Le,ht.layers.enable(xt),ht.viewport=new Ue,nt[xt]=ht),ht.matrix.fromArray(Ft.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ft.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),xt===0&&(X.matrix.copy(ht.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ut===!0&&X.cameras.push(ht)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let xt=f.getDepthInformation(At[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,s.renderState)}if(wt&&wt.includes("camera-access")&&A){t.state.unbindTexture(),f=n.getBinding();for(let xt=0;xt<At.length;xt++){let Ft=At[xt].camera;if(Ft){let Qt=_[Ft];Qt||(Qt=new ir,_[Ft]=Qt);let ht=f.getCameraImage(Ft);Qt.sourceTexture=ht}}}}for(let At=0;At<W.length;At++){let Ut=D[At],wt=W[At];Ut!==null&&wt!==void 0&&wt.update(Ut,vt,c||a)}It&&It(ft,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let kt=new Du;kt.setAnimationLoop(Pt),this.setAnimationLoop=function(ft){It=ft},this.dispose=function(){}}},w_=new pe,Hu=new de;Hu.set(-1,0,0,0,1,0,0,0,1);function E_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,uc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,C,B,P){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&p(g,_,P)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),A(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,C,B):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Re&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Re&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let C=t.get(_),B=C.envMap,P=C.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(P)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hu),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,C,B){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*C,g.scale.value=B*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,C){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Re&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function A(g,_){let C=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={};function a(C,B){let P=B.program;n.uniformBlockBinding(C,P,s[C.id])}function o(C,B){let P=s[C.id];P===void 0&&(m(C),P=l(C),s[C.id]=P,C.addEventListener("dispose",g));let W=B.program;n.updateUBOMapping(C,W);let D=t.render.frame;r[C.id]!==D&&(c(C),r[C.id]=D)}function l(C){let B=i.createBuffer(),P=C.__size,W=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,P,W),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function c(C){let B=s[C.id],P=C.uniforms,W=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let D=0,v=P.length;D<v;D++){let I=P[D];if(Array.isArray(I))for(let q=0,L=I.length;q<L;q++)h(I[q],D,q,W);else h(I,D,0,W)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,B,P,W){if(d(C,B,P,W)===!0){let D=C.__offset,v=C.value;if(Array.isArray(v)){let I=0;for(let q=0;q<v.length;q++){let L=v[q],Y=A(L,!0);f(L,C.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}function f(C,B,P){typeof C=="number"||typeof C=="boolean"?B[P]=C:C.isMatrix3?(B[P]=C.elements[0],B[P+1]=C.elements[1],B[P+2]=C.elements[2],B[P+3]=0,B[P+4]=C.elements[3],B[P+5]=C.elements[4],B[P+6]=C.elements[5],B[P+7]=0,B[P+8]=C.elements[6],B[P+9]=C.elements[7],B[P+10]=C.elements[8],B[P+11]=0):ArrayBuffer.isView(C)?B.set(C.subarray(0,B.length-P),P):C.toArray(B,P)}function d(C,B,P,W){let D=C.value,v=B+"_"+P;if(Array.isArray(D)){W[v]===void 0&&(W[v]=[]);let I=W[v],q=!1;for(let L=0;L<D.length;L++)p(D[L],I,L)===!0&&(q=!0);return q}return p(D,W,v)}function p(C,B,P){if(B[P]===void 0)return typeof C=="number"||typeof C=="boolean"?B[P]=C:ArrayBuffer.isView(C)?B[P]=C.slice():B[P]=C.clone(),!0;{let W=B[P];if(typeof C=="number"||typeof C=="boolean"){if(W!==C)return B[P]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(W.equals(C)===!1)return W.copy(C),!0}}return!1}function m(C){let B=C.uniforms,P=0,W=16;for(let v=0,I=B.length;v<I;v++){let q=Array.isArray(B[v])?B[v]:[B[v]];for(let L=0,Y=q.length;L<Y;L++){let nt=q[L],X=Array.isArray(nt.value)?nt.value:[nt.value],it=Array.isArray(B[v])||Array.isArray(nt.value),K=P;for(let Q=0,ut=X.length;Q<ut;Q++){let st=X[Q],pt=A(st,it),It=P%W,Pt=It%pt.boundary,kt=It+Pt;P+=Pt,kt!==0&&W-kt<pt.storage&&(P+=W-kt),Q===0&&(K=P),P+=pt.storage}let at=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new at((P-K)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=K}}let D=P%W;return D>0&&(P+=W-D),C.__size=P,C.__cache={},this}function A(C,B){let P={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(P.boundary=4,P.storage=4):C.isVector2?(P.boundary=8,P.storage=8):C.isVector3||C.isColor?(P.boundary=16,P.storage=12):C.isVector4?(P.boundary=16,P.storage=16):C.isMatrix3?(P.boundary=16,P.storage=48):C.isMatrix4?(P.boundary=16,P.storage=64):C.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(P.boundary=16,P.storage=C.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",C),B===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function g(C){let B=C.target;B.removeEventListener("dispose",g),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function _(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:_}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function R_(){return ni===null&&(ni=new Ye(C_,16,16,Ni,Wn),ni.name="DFG_LUT",ni.minFilter=vn,ni.magFilter=vn,ni.wrapS=Kn,ni.wrapT=Kn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var hn=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let A=p,g=new Set([ro,so,io]),_=new Set([Tn,Hn,Ds,ji,eo,no]),C=new Uint32Array(4),B=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},W=null,D=null,v=[],I=[],q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,Y=!1,nt=null,X=null,it=null,K=null;this._outputColorSpace=Be;let at=0,Q=0,ut=null,st=-1,pt=null,It=new Ue,Pt=new Ue,kt=null,ft=new Kt(0),vt=0,At=e.width,Ut=e.height,wt=1,Nt=null,Zt=null,xt=new Ue(0,0,At,Ut),Ft=new Ue(0,0,At,Ut),Qt=!1,ht=new bi,Mt=new Ca,bt=!1,Et=!1,Tt=new pe,Ot=new J,Dt=new Ue,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Gt(){return ut===null?wt:1}let Z=n;function re(R,rt){return e.getContext(R,rt)}let zt,ne,Rt,ie,Vt,Xt,H,M,$,ct,x,U,V,S,T,F,E,u,y,w,b,k,et;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",z,!1),Z===null){let rt="webgl2";if(Z=re(rt,R),Z===null)throw re(rt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(R){throw e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",z,!1),ue("WebGLRenderer: "+R.message),R}function mt(){zt=new z0(Z),zt.init(),b=new S_(Z,zt),ne=new R0(Z,zt,t,b),Rt=new v_(Z,zt),ne.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),X=Z.createFramebuffer(),it=Z.createFramebuffer(),K=Z.createFramebuffer(),ie=new H0(Z),Vt=new a_,Xt=new M_(Z,zt,Rt,Vt,ne,b,ie),H=new k0(L),M=new Vd(Z),k=new A0(Z,M),$=new G0(Z,M,ie,k),ct=new X0(Z,$,M,k,ie),u=new W0(Z,ne,Xt),T=new P0(Vt),x=new r_(L,H,zt,ne,k,T),U=new E_(L,Vt),V=new l_,S=new p_(zt),E=new E0(L,H,Rt,ct,m,l),F=new y_(L,ct,ne),et=new A_(Z,ie,ne,Rt),y=new C0(Z,zt,ie),w=new V0(Z,zt,ie),ie.programs=x.programs,L.capabilities=ne,L.extensions=zt,L.properties=Vt,L.renderLists=V,L.shadowMap=F,L.state=Rt,L.info=ie}A!==Tn&&(q=new Y0(A,e.width,e.height,o,s,r));let N=new wc(L,Z);this.xr=N,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(R){R===void 0||R===wt||(wt=R,this.setSize(At,Ut,!1))},this.getSize=function(R){return R.set(At,Ut)},this.setSize=function(R,rt,yt=!0){if(N.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Ut=rt,e.width=Math.floor(R*wt),e.height=Math.floor(rt*wt),yt===!0&&(e.style.width=R+"px",e.style.height=rt+"px"),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,R,rt)},this.getDrawingBufferSize=function(R){return R.set(At*wt,Ut*wt).floor()},this.setDrawingBufferSize=function(R,rt,yt){At=R,Ut=rt,wt=yt,e.width=Math.floor(R*yt),e.height=Math.floor(rt*yt),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,R,rt)},this.setEffects=function(R){if(A===Tn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let rt=0;rt<R.length;rt++)if(R[rt].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(It)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,rt,yt,gt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,rt,yt,gt),Rt.viewport(It.copy(xt).multiplyScalar(Gt()).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,rt,yt,gt){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,rt,yt,gt),Rt.scissor(Pt.copy(Ft).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){Rt.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){Nt=R},this.setTransparentSort=function(R){Zt=R},this.getClearColor=function(R){return R.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(R=!0,rt=!0,yt=!0){let gt=0;if(R){let _t=!1;if(ut!==null){let Ht=ut.texture.format;_t=g.has(Ht)}if(_t){let Ht=ut.texture.type,te=_.has(Ht),Wt=E.getClearColor(),Jt=E.getClearAlpha(),le=Wt.r,fe=Wt.g,ve=Wt.b;te?(C[0]=le,C[1]=fe,C[2]=ve,C[3]=Jt,Z.clearBufferuiv(Z.COLOR,0,C)):(B[0]=le,B[1]=fe,B[2]=ve,B[3]=Jt,Z.clearBufferiv(Z.COLOR,0,B))}else gt|=Z.COLOR_BUFFER_BIT}rt&&(gt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(gt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&Z.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),nt=R},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",z,!1),q!==null&&q.dispose(),E.dispose(),V.dispose(),S.dispose(),Xt.dispose(),Vt.dispose(),H.dispose(),ct.dispose(),$.dispose(),k.dispose(),et.dispose(),x.dispose(),N.dispose(),N.removeEventListener("sessionstart",Ct),N.removeEventListener("sessionend",Bt),$t.stop()};function O(R){R.preventDefault(),oc("WebGLRenderer: Context Lost."),Y=!0}function j(){oc("WebGLRenderer: Context Restored."),Y=!1;let R=ie.autoReset,rt=F.enabled,yt=F.autoUpdate,gt=F.needsUpdate,_t=F.type;mt(),ie.autoReset=R,F.enabled=rt,F.autoUpdate=yt,F.needsUpdate=gt,F.type=_t}function z(R){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let rt=R.target;rt.removeEventListener("dispose",lt),tt(rt)}function tt(R){dt(R),Vt.remove(R)}function dt(R){let rt=Vt.get(R).programs;rt!==void 0&&(rt.forEach(function(yt){x.releaseProgram(yt)}),(R.isShaderMaterial||R.isNodeMaterial)&&x.releaseShaderCache(R))}this.renderBufferDirect=function(R,rt,yt,gt,_t,Ht){rt===null&&(rt=jt);let te=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,Wt=cf(R,rt,yt,gt,_t);Rt.setMaterial(gt,te);let Jt=yt.index,le=1;if(gt.wireframe===!0){if(Jt=$.getWireframeAttribute(yt),Jt===void 0)return;le=2}let fe=yt.drawRange,ve=yt.attributes.position,se=fe.start*le,ye=(fe.start+fe.count)*le;Ht!==null&&(se=Math.max(se,Ht.start*le),ye=Math.min(ye,(Ht.start+Ht.count)*le)),Jt!==null?(se=Math.max(se,0),ye=Math.min(ye,Jt.count)):ve!=null&&(se=Math.max(se,0),ye=Math.min(ye,ve.count));let qe=ye-se;if(qe<0||qe===1/0)return;k.setup(_t,gt,Wt,yt,Jt);let Oe,De=y;if(Jt!==null&&(Oe=M.get(Jt),De=w,De.setIndex(Oe)),_t.isMesh)gt.wireframe===!0?(Rt.setLineWidth(gt.wireframeLinewidth*Gt()),De.setMode(Z.LINES)):De.setMode(Z.TRIANGLES);else if(_t.isLine){let fn=gt.linewidth;fn===void 0&&(fn=1),Rt.setLineWidth(fn*Gt()),_t.isLineSegments?De.setMode(Z.LINES):_t.isLineLoop?De.setMode(Z.LINE_LOOP):De.setMode(Z.LINE_STRIP)}else _t.isPoints?De.setMode(Z.POINTS):_t.isSprite&&De.setMode(Z.TRIANGLES);if(_t.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))De.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let fn=_t._multiDrawStarts,ee=_t._multiDrawCounts,xn=_t._multiDrawCount,Ae=Jt?M.get(Jt).bytesPerElement:1,Oi=Vt.get(gt).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)Oi.setValue(Z,"_gl_DrawID",dn),De.render(fn[dn]/Ae,ee[dn])}else if(_t.isInstancedMesh)De.renderInstances(se,qe,_t.count);else if(yt.isInstancedBufferGeometry){let fn=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,ee=Math.min(yt.instanceCount,fn);De.renderInstances(se,qe,ee)}else De.render(se,qe)};function G(R,rt,yt,gt){nt!==null&&R.isNodeMaterial&&nt.setObject(gt,R),bt===!0&&T.setState(R,yt,!1),R.transparent===!0&&R.side===Ke&&R.forceSinglePass===!1?(R.side=Re,R.needsUpdate=!0,Xn(R,rt,gt),R.side=Li,R.needsUpdate=!0,Xn(R,rt,gt),R.side=Ke):Xn(R,rt,gt)}this.compile=function(R,rt,yt=null){yt===null&&(yt=R),nt!==null&&nt.renderStart(R,rt,yt),D=S.get(yt),D.init(rt),I.push(D),yt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(rt.layers)&&(D.pushLight(_t),_t.castShadow&&D.pushShadow(_t))}),R!==yt&&R.traverseVisible(function(_t){_t.isLight&&_t.layers.test(rt.layers)&&(D.pushLight(_t),_t.castShadow&&D.pushShadow(_t))}),D.setupLights(),nt!==null&&nt.updateLights(D.state.lightsArray),Et=this.localClippingEnabled,bt=T.init(this.clippingPlanes,Et),bt===!0&&T.setGlobalState(this.clippingPlanes,rt),nt!==null&&F.render(D.state.shadowsArray,yt,rt);let gt=new Set;return R.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let Ht=_t.material;if(Ht)if(Array.isArray(Ht))for(let te=0;te<Ht.length;te++){let Wt=Ht[te];G(Wt,yt,rt,_t),gt.add(Wt)}else G(Ht,yt,rt,_t),gt.add(Ht)}),D=I.pop(),nt!==null&&nt.renderEnd(),gt},this.compileAsync=function(R,rt,yt=null){let gt=this.compile(R,rt,yt);return new Promise(_t=>{function Ht(){if(gt.forEach(function(te){let Jt=Vt.get(te).currentProgram;(Jt===void 0||Jt.isReady())&&gt.delete(te)}),gt.size===0){_t(R);return}setTimeout(Ht,10)}zt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let ot=null;function St(R){ot&&ot(R)}function Ct(){$t.stop()}function Bt(){$t.start()}let $t=new Du;$t.setAnimationLoop(St),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(R){ot=R,N.setAnimationLoop(R),R===null?$t.stop():$t.start()},N.addEventListener("sessionstart",Ct),N.addEventListener("sessionend",Bt),this.render=function(R,rt){if(rt!==void 0&&rt.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;nt!==null&&nt.renderStart(R,rt);let yt=N.enabled===!0&&N.isPresenting===!0,gt=q!==null&&(ut===null||yt)&&q.begin(L,ut);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(rt),rt=N.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,rt,ut),D=S.get(R,I.length),D.init(rt),D.state.textureUnits=Xt.getTextureUnits(),I.push(D),Tt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),rt.isArrayCamera?Mt.setFromArrayCamera(rt):ht.setFromProjectionMatrix(Tt,Nn,rt.reversedDepth),Et=this.localClippingEnabled,bt=T.init(this.clippingPlanes,Et),W=V.get(R,v.length),W.init(),v.push(W),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){let te=L.xr.getDepthSensingMesh();te!==null&&ae(te,rt,-1/0,L.sortObjects)}ae(R,rt,0,L.sortObjects),W.finish(),nt!==null&&nt.updateLights(D.state.lightsArray),L.sortObjects===!0&&W.sort(Nt,Zt),qt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,qt&&E.addToRenderList(W,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&T.beginShadows();let _t=D.state.shadowsArray;if(F.render(_t,R,rt),bt===!0&&T.endShadows(),(gt&&q.hasRenderPass())===!1){let te=W.opaque,Wt=W.transmissive;if(D.setupLights(),rt.isArrayCamera){let Jt=rt.cameras;if(Wt.length>0)for(let le=0,fe=Jt.length;le<fe;le++){let ve=Jt[le];ge(te,Wt,R,ve)}qt&&E.render(R);for(let le=0,fe=Jt.length;le<fe;le++){let ve=Jt[le];Ee(W,R,ve,ve.viewport)}}else Wt.length>0&&ge(te,Wt,R,rt),qt&&E.render(R),Ee(W,R,rt)}ut!==null&&Q===0&&(Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut)),gt&&q.end(L),R.isScene===!0&&R.onAfterRender(L,R,rt),k.resetDefaultState(),st=-1,pt=null,I.pop(),I.length>0?(D=I[I.length-1],Xt.setTextureUnits(D.state.textureUnits),bt===!0&&T.setGlobalState(L.clippingPlanes,D.state.camera)):D=null,v.pop(),v.length>0?W=v[v.length-1]:W=null,nt!==null&&nt.renderEnd()};function ae(R,rt,yt,gt){if(R.visible===!1)return;if(R.layers.test(rt.layers)){if(R.isGroup)yt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(rt);else if(R.isLight)D.pushLight(R),R.castShadow&&D.pushShadow(R);else if(R.isSprite){let te=rt.isArrayCamera?Mt:ht;if(!R.frustumCulled||R.intersectsFrustum(te)){gt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Wt=ct.update(R),Jt=R.material;Jt.visible&&W.push(R,Wt,Jt,yt,Dt.z,null,rt)}}else if(R.isMesh||R.isLine||R.isPoints){let te=rt.isArrayCamera?Mt:ht;if(!R.frustumCulled||R.intersectsFrustum(te)){let Wt=ct.update(R),Jt=R.material;if(gt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Dt.copy(Wt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Jt)){let le=Wt.groups;for(let fe=0,ve=le.length;fe<ve;fe++){let se=le[fe],ye=Jt[se.materialIndex];ye&&ye.visible&&W.push(R,Wt,ye,yt,Dt.z,se,rt)}}else Jt.visible&&W.push(R,Wt,Jt,yt,Dt.z,null,rt)}}}let Ht=R.children;for(let te=0,Wt=Ht.length;te<Wt;te++)ae(Ht[te],rt,yt,gt)}function Ee(R,rt,yt,gt){let{opaque:_t,transmissive:Ht,transparent:te}=R;D.setupLightsView(yt),bt===!0&&T.setGlobalState(L.clippingPlanes,yt),gt&&Rt.viewport(It.copy(gt)),_t.length>0&&Fe(_t,rt,yt),Ht.length>0&&Fe(Ht,rt,yt),te.length>0&&Fe(te,rt,yt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ge(R,rt,yt,gt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[gt.id]===void 0){let se=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[gt.id]=new Cn(1,1,{generateMipmaps:!0,type:se?Wn:Tn,minFilter:$i,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Ht=D.state.transmissionRenderTarget[gt.id],te=gt.viewport||It;Ht.setSize(te.z*L.transmissionResolutionScale,te.w*L.transmissionResolutionScale);let Wt=L.getRenderTarget(),Jt=L.getActiveCubeFace(),le=L.getActiveMipmapLevel();L.setRenderTarget(Ht),L.getClearColor(ft),vt=L.getClearAlpha(),vt<1&&L.setClearColor(16777215,.5),L.clear(),qt&&E.render(yt);let fe=L.toneMapping;L.toneMapping=ti;let ve=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),D.setupLightsView(gt),bt===!0&&T.setGlobalState(L.clippingPlanes,gt),Fe(R,yt,gt),Xt.updateMultisampleRenderTarget(Ht),Xt.updateRenderTargetMipmap(Ht),zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ye=0,qe=rt.length;ye<qe;ye++){let Oe=rt[ye],{object:De,geometry:fn,material:ee,group:xn}=Oe;if(ee.side===Ke&&De.layers.test(gt.layers)){let Ae=ee.side;ee.side=Re,ee.needsUpdate=!0,en(De,yt,gt,fn,ee,xn),ee.side=Ae,ee.needsUpdate=!0,se=!0}}se===!0&&(Xt.updateMultisampleRenderTarget(Ht),Xt.updateRenderTargetMipmap(Ht))}L.setRenderTarget(Wt,Jt,le),L.setClearColor(ft,vt),ve!==void 0&&(gt.viewport=ve),L.toneMapping=fe}function Fe(R,rt,yt){let gt=rt.isScene===!0?rt.overrideMaterial:null;for(let _t=0,Ht=R.length;_t<Ht;_t++){let te=R[_t],{object:Wt,geometry:Jt,group:le}=te,fe=te.material;fe.allowOverride===!0&&gt!==null&&(fe=gt),Wt.layers.test(yt.layers)&&en(Wt,rt,yt,Jt,fe,le)}}function en(R,rt,yt,gt,_t,Ht){nt!==null&&_t.isNodeMaterial&&nt.setObject(R,_t),R.onBeforeRender(L,rt,yt,gt,_t,Ht),R.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),_t.onBeforeRender(L,rt,yt,gt,R,Ht),_t.transparent===!0&&_t.side===Ke&&_t.forceSinglePass===!1?(_t.side=Re,_t.needsUpdate=!0,L.renderBufferDirect(yt,rt,gt,_t,R,Ht),_t.side=Li,_t.needsUpdate=!0,L.renderBufferDirect(yt,rt,gt,_t,R,Ht),_t.side=Ke):L.renderBufferDirect(yt,rt,gt,_t,R,Ht),R.onAfterRender(L,rt,yt,gt,_t,Ht)}function Fi(R){let rt=0;for(let yt of R)yt.texture!==null&&rt++;return rt}function Xn(R,rt,yt){rt.isScene!==!0&&(rt=jt);let gt=Vt.get(R),_t=D.state.lights,Ht=D.state.shadowsArray,te=_t.state.version,Wt=x.getParameters(R,_t.state,Ht,rt,yt,D.state.lightProbeGridArray),Jt=x.getProgramCacheKey(Wt),le=gt.programs;gt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?rt.environment:null,gt.fog=rt.fog;let fe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;gt.envMap=H.get(R.envMap||gt.environment,fe),gt.envMapRotation=gt.environment!==null&&R.envMap===null?rt.environmentRotation:R.envMapRotation,le===void 0&&(R.addEventListener("dispose",lt),le=new Map,gt.programs=le,gt.programVariants=new Map);let ve=le.get(Jt);if(ve!==void 0){if(gt.currentProgram===ve&&gt.lightsStateVersion===te)return Rc(R,Wt),ve}else Wt.uniforms=x.getUniforms(R),nt!==null&&R.isNodeMaterial&&nt.build(R,yt,Wt),R.onBeforeCompile(Wt,L),ve=x.acquireProgram(Wt,Jt),le.set(Jt,ve),gt.uniforms=Wt.uniforms;let se=gt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(se.clippingPlanes=T.uniform),Rc(R,Wt),gt.needsLights=uf(R),gt.lightsStateVersion=te,gt.needsLights&&(se.ambientLightColor.value=_t.state.ambient,se.sunLights.value=_t.state.sun,se.sunLightShadows.value=_t.state.sunShadow,se.directionalLights.value=_t.state.directional,se.directionalLightShadows.value=_t.state.directionalShadow,se.spotLights.value=_t.state.spot,se.spotLightShadows.value=_t.state.spotShadow,se.rectAreaLights.value=_t.state.rectArea,se.ltc_1.value=_t.state.rectAreaLTC1,se.ltc_2.value=_t.state.rectAreaLTC2,se.pointLights.value=_t.state.point,se.pointLightShadows.value=_t.state.pointShadow,se.hemisphereLights.value=_t.state.hemi,se.sunShadowMatrix.value=_t.state.sunShadowMatrix,se.sunShadowCascade.value=_t.state.sunShadowCascade,se.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,se.spotLightMatrix.value=_t.state.spotLightMatrix,se.spotLightMap.value=_t.state.spotLightMap,se.pointShadowMatrix.value=_t.state.pointShadowMatrix),gt.numLightProbeGrids=Fi(D.state.lightProbeGridArray),gt.currentProgram=ve,gt.uniformsList=null,ve}function Os(R,rt,yt,gt,_t){let Ht=Vt.get(R),te=Ht.currentProgram.id+","+gt+","+_t,Wt=Ht.programVariants.get(te);return Wt===void 0?(Wt=Xn(R,rt,yt),Ht.programVariants.set(te,Wt)):(Ht.currentProgram=Wt,Ht.uniformsList=null,Ht.outputColorSpace=gt,Ht.toneMapping=_t),Wt}function Lr(R){if(R.uniformsList===null){let rt=R.currentProgram.getUniforms();R.uniformsList=Ns.seqWithValue(rt.seq,R.uniforms)}return R.uniformsList}function Rc(R,rt){let yt=Vt.get(R);yt.outputColorSpace=rt.outputColorSpace,yt.batching=rt.batching,yt.batchingColor=rt.batchingColor,yt.instancing=rt.instancing,yt.instancingColor=rt.instancingColor,yt.instancingMorph=rt.instancingMorph,yt.skinning=rt.skinning,yt.morphTargets=rt.morphTargets,yt.morphNormals=rt.morphNormals,yt.morphColors=rt.morphColors,yt.morphTargetsCount=rt.morphTargetsCount,yt.numClippingPlanes=rt.numClippingPlanes,yt.numIntersection=rt.numClipIntersection,yt.vertexAlphas=rt.vertexAlphas,yt.vertexTangents=rt.vertexTangents,yt.toneMapping=rt.toneMapping}function cf(R,rt,yt,gt,_t){rt.isScene!==!0&&(rt=jt),Xt.resetTextureUnits();let Ht=rt.fog,te=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?rt.environment:null,Wt=ut===null?L.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Me.workingColorSpace,Jt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,le=H.get(gt.envMap||te,Jt),fe=gt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ve=!!yt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),se=!!yt.morphAttributes.position,ye=!!yt.morphAttributes.normal,qe=!!yt.morphAttributes.color,Oe=ti;gt.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Oe=L.toneMapping);let De=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,fn=De!==void 0?De.length:0,ee=Vt.get(gt),xn=D.state.lights;if(bt===!0&&(Et===!0||R!==pt)){let ke=R===pt&&gt.id===st;T.setState(gt,R,ke)}let Ae=!1,Oi=!1;gt.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==xn.state.version||_t.isBatchedMesh&&ee.batching===!1||!_t.isBatchedMesh&&ee.batching===!0||_t.isBatchedMesh&&ee.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&ee.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&ee.instancing===!1||!_t.isInstancedMesh&&ee.instancing===!0||_t.isSkinnedMesh&&ee.skinning===!1||!_t.isSkinnedMesh&&ee.skinning===!0||_t.isInstancedMesh&&ee.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&ee.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&ee.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&ee.instancingMorph===!1&&_t.morphTexture!==null||ee.envMap!==le||gt.fog===!0&&ee.fog!==Ht||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==T.numPlanes||ee.numIntersection!==T.numIntersection)||ee.vertexAlphas!==fe||ee.vertexTangents!==ve||ee.morphTargets!==se||ee.morphNormals!==ye||ee.morphColors!==qe||ee.morphTargetsCount!==fn||ee.numLightProbeGrids!==Fi(D.state.lightProbeGridArray)?Ae=!0:(ee.outputColorSpace!==Wt||ee.toneMapping!==Oe)&&(Oi=!0):(Ae=!0,ee.__version=gt.version);let dn=ee.currentProgram;(Ae===!0||Oi===!0)&&(dn=Oi===!0?Os(gt,rt,_t,Wt,Oe):Xn(gt,rt,_t),nt&&gt.isNodeMaterial&&nt.onUpdateProgram(gt,dn,ee));let Dr=!1,_i=!1,Bi=!1,be=dn.getUniforms(),cn=ee.uniforms;if(Rt.useProgram(dn.program)&&(Dr=!0,_i=!0,Bi=!0),gt.id!==st&&(st=gt.id,_i=!0),Dr||pt!==R){Rt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(Z,"projectionMatrix",R.projectionMatrix),be.setValue(Z,"viewMatrix",R.matrixWorldInverse);let nn=be.map.cameraPosition;nn!==void 0&&nn.setValue(Z,Ot.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&be.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&be.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),pt!==R&&(pt=R,_i=!0,Bi=!0)}if(ee.needsLights&&(xn.state.sunShadowMap.length>0&&be.setValue(Z,"sunShadowMap",xn.state.sunShadowMap,Xt),xn.state.directionalShadowMap.length>0&&be.setValue(Z,"directionalShadowMap",xn.state.directionalShadowMap,Xt),xn.state.spotShadowMap.length>0&&be.setValue(Z,"spotShadowMap",xn.state.spotShadowMap,Xt),xn.state.pointShadowMap.length>0&&be.setValue(Z,"pointShadowMap",xn.state.pointShadowMap,Xt)),_t.isSkinnedMesh){be.setOptional(Z,_t,"bindMatrix"),be.setOptional(Z,_t,"bindMatrixInverse");let ke=_t.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(Z,"boneTexture",ke.boneTexture,Xt))}_t.isBatchedMesh&&(be.setOptional(Z,_t,"batchingTexture"),be.setValue(Z,"batchingTexture",_t._matricesTexture,Xt),be.setOptional(Z,_t,"batchingIdTexture"),be.setValue(Z,"batchingIdTexture",_t._indirectTexture,Xt),be.setOptional(Z,_t,"batchingColorTexture"),_t._colorsTexture!==null&&be.setValue(Z,"batchingColorTexture",_t._colorsTexture,Xt));let Fn=yt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&u.update(_t,yt,dn),(_i||ee.receiveShadow!==_t.receiveShadow)&&(ee.receiveShadow=_t.receiveShadow,be.setValue(Z,"receiveShadow",_t.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&rt.environment!==null&&(cn.envMapIntensity.value=rt.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=R_()),_i){if(be.setValue(Z,"toneMappingExposure",L.toneMappingExposure),ee.needsLights&&hf(cn,Bi),Ht&&gt.fog===!0&&U.refreshFogUniforms(cn,Ht),U.refreshMaterialUniforms(cn,gt,wt,Ut,D.state.transmissionRenderTarget[R.id]),ee.needsLights&&ee.numLightProbeGrids>0){let ke=P,nn=0;for(let qn of D.state.lightProbeGridArray)qn.texture!==null&&(ke.textures[nn]=qn.texture,ke.min[nn]=qn.boundingBox.min,ke.max[nn]=qn.boundingBox.max,ke.resolution[nn]=qn.resolution,ke.intensity[nn]=qn.intensity,nn++);for(let qn in ke)ke[qn].length=nn;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution,cn.probesIntensity.value=ke.intensity}Ns.upload(Z,Lr(ee),cn,Xt)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Ns.upload(Z,Lr(ee),cn,Xt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&be.setValue(Z,"center",_t.center),be.setValue(Z,"modelViewMatrix",_t.modelViewMatrix),be.setValue(Z,"normalMatrix",_t.normalMatrix),be.setValue(Z,"modelMatrix",_t.matrixWorld),gt.uniformsGroups!==void 0){let ke=gt.uniformsGroups;for(let nn=0,qn=ke.length;nn<qn;nn++){let Ic=ke[nn];et.update(Ic,dn),et.bind(Ic,dn)}}return dn}function hf(R,rt){R.ambientLightColor.needsUpdate=rt,R.sunLights.needsUpdate=rt,R.sunLightShadows.needsUpdate=rt,R.directionalLights.needsUpdate=rt,R.directionalLightShadows.needsUpdate=rt,R.pointLights.needsUpdate=rt,R.pointLightShadows.needsUpdate=rt,R.spotLights.needsUpdate=rt,R.spotLightShadows.needsUpdate=rt,R.rectAreaLights.needsUpdate=rt,R.hemisphereLights.needsUpdate=rt}function uf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(R,rt,yt){let gt=Vt.get(R);gt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Vt.get(R.texture).__webglTexture=rt,Vt.get(R.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:yt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,rt){let yt=Vt.get(R);yt.__webglFramebuffer=rt,yt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(R,rt=0,yt=0){ut=R,at=rt,Q=yt;let gt=null,_t=!1,Ht=!1;if(R){let Wt=Vt.get(R);if(Wt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Z.FRAMEBUFFER,Wt.__webglFramebuffer),It.copy(R.viewport),Pt.copy(R.scissor),kt=R.scissorTest,Rt.viewport(It),Rt.scissor(Pt),Rt.setScissorTest(kt),st=-1;return}else if(Wt.__webglFramebuffer===void 0)Xt.setupRenderTarget(R);else if(Wt.__hasExternalTextures)Xt.rebindTextures(R,Vt.get(R.texture).__webglTexture,Vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let fe=R.depthTexture;if(Wt.__boundDepthTexture!==fe){if(fe!==null&&Vt.has(fe)&&(R.width!==fe.image.width||R.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(R)}}let Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ht=!0);let le=Vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(le[rt])?gt=le[rt][yt]:gt=le[rt],_t=!0):R.samples>0&&Xt.useMultisampledRTT(R)===!1?gt=Vt.get(R).__webglMultisampledFramebuffer:Array.isArray(le)?gt=le[yt]:gt=le,It.copy(R.viewport),Pt.copy(R.scissor),kt=R.scissorTest}else It.copy(xt).multiplyScalar(wt).round(),Pt.copy(Ft).multiplyScalar(wt).round(),kt=Qt;if(yt!==0&&(gt=X),Rt.bindFramebuffer(Z.FRAMEBUFFER,gt)&&Rt.drawBuffers(R,gt),Rt.viewport(It),Rt.scissor(Pt),Rt.setScissorTest(kt),_t){let Wt=Vt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Wt.__webglTexture,yt)}else if(Ht){let Wt=rt;for(let Jt=0;Jt<R.textures.length;Jt++){let le=Vt.get(R.textures[Jt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Jt,le.__webglTexture,yt,Wt)}}else if(R!==null&&yt!==0){let Wt=Vt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Wt.__webglTexture,yt)}st=-1};function Pc(R){let rt=Vt.get(R);return(rt.__readFormat!==R.format||rt.__readType!==R.type)&&(rt.__readFormat=R.format,rt.__readType=R.type,rt.__formatReadable=ne.textureFormatReadable(R.format),rt.__typeReadable=ne.textureTypeReadable(R.type)),rt}this.readRenderTargetPixels=function(R,rt,yt,gt,_t,Ht,te,Wt=0){if(!(R&&R.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&te!==void 0&&(Jt=Jt[te]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let le=Rt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,Jt);try{let fe=R.textures[Wt],ve=fe.format,se=fe.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Wt);let ye=Pc(fe);if(ye.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=R.width-gt&&yt>=0&&yt<=R.height-_t&&Z.readPixels(rt,yt,gt,_t,b.convert(ve),b.convert(se),Ht)}finally{Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(R,rt,yt,gt,_t,Ht,te,Wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&te!==void 0&&(Jt=Jt[te]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if(rt>=0&&rt<=R.width-gt&&yt>=0&&yt<=R.height-_t){let le=Rt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,Jt);let fe=R.textures[Wt],ve=fe.format,se=fe.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Wt);let ye=Pc(fe);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ht.byteLength,Z.STREAM_READ),Z.readPixels(rt,yt,gt,_t,b.convert(ve),b.convert(se),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,le);let Oe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await tu(Z,Oe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ht),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(qe),Z.deleteSync(Oe),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,rt=null,yt=0){let gt=Math.pow(2,-yt),_t=Math.floor(R.image.width*gt),Ht=Math.floor(R.image.height*gt),te=rt!==null?rt.x:0,Wt=rt!==null?rt.y:0;Xt.setTexture2D(R,0),Rt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,yt,0,0,te,Wt,_t,Ht),Rt.unbindTexture()},this.copyTextureToTexture=function(R,rt,yt=null,gt=null,_t=0,Ht=0){let te,Wt,Jt,le,fe,ve,se,ye,qe,Oe=R.isCompressedTexture?R.mipmaps[Ht]:R.image;if(yt!==null)te=yt.max.x-yt.min.x,Wt=yt.max.y-yt.min.y,Jt=yt.isBox3?yt.max.z-yt.min.z:1,le=yt.min.x,fe=yt.min.y,ve=yt.isBox3?yt.min.z:0;else{let be=Math.pow(2,-_t);te=Math.floor(R.width*be),Wt=Math.floor(R.height*be),R.isDataArrayTexture?Jt=Oe.depth:R.isData3DTexture?Jt=Math.floor(Oe.depth*be):Jt=1,le=0,fe=0,ve=0}gt!==null?(se=gt.x,ye=gt.y,qe=gt.z):(se=0,ye=0,qe=0);let De=b.convert(rt.format),fn=b.convert(rt.type),ee;rt.isData3DTexture?(Xt.setTexture3D(rt,0),ee=Z.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(Xt.setTexture2DArray(rt,0),ee=Z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(rt,0),ee=Z.TEXTURE_2D),Rt.activeTexture(Z.TEXTURE0),Rt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,rt.flipY),Rt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),Rt.pixelStorei(Z.UNPACK_ALIGNMENT,rt.unpackAlignment);let xn=Rt.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Rt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Oi=Rt.getParameter(Z.UNPACK_SKIP_PIXELS),dn=Rt.getParameter(Z.UNPACK_SKIP_ROWS),Dr=Rt.getParameter(Z.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,Oe.width),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Oe.height),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,le),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,fe),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ve);let _i=R.isDataArrayTexture||R.isData3DTexture,Bi=rt.isDataArrayTexture||rt.isData3DTexture;if(R.isDepthTexture){let be=Vt.get(R),cn=Vt.get(rt),Fn=Vt.get(be.__renderTarget),ke=Vt.get(cn.__renderTarget);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let nn=0;nn<Jt;nn++)_i&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Vt.get(R).__webglTexture,_t,ve+nn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Vt.get(rt).__webglTexture,Ht,qe+nn)),Z.blitFramebuffer(le,fe,le+te,fe+Wt,se,ye,se+te,ye+Wt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(_t!==0||R.isRenderTargetTexture||Vt.has(R)){let be=Vt.get(R),cn=Vt.get(rt);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,it),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let Fn=0;Fn<Jt;Fn++)_i?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,be.__webglTexture,_t,ve+Fn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,_t),Bi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,cn.__webglTexture,Ht,qe+Fn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,cn.__webglTexture,Ht),_t!==0?Z.blitFramebuffer(le,fe,le+te,fe+Wt,se,ye,se+te,ye+Wt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Bi?Z.copyTexSubImage3D(ee,Ht,se,ye,qe+Fn,le,fe,te,Wt):Z.copyTexSubImage2D(ee,Ht,se,ye,le,fe,te,Wt);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Bi?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(ee,Ht,se,ye,qe,te,Wt,Jt,De,fn,Oe.data):rt.isCompressedArrayTexture?Z.compressedTexSubImage3D(ee,Ht,se,ye,qe,Oe.width,Oe.height,Jt,De,Oe.data):Z.texSubImage3D(ee,Ht,se,ye,qe,te,Wt,Jt,De,fn,Oe):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ht,se,ye,te,Wt,De,fn,Oe.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ht,se,ye,Oe.width,Oe.height,De,Oe.data):Z.texSubImage2D(Z.TEXTURE_2D,Ht,se,ye,te,Wt,De,fn,Oe);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,xn),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Oi),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,dn),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Dr),Ht===0&&rt.generateMipmaps===!0&&rt.mipmapsAutoUpdate===!0&&Z.generateMipmap(ee),Rt.unbindTexture()},this.initRenderTarget=function(R){Vt.get(R).__webglFramebuffer===void 0&&Xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xt.setTextureCube(R,0):R.isData3DTexture?Xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xt.setTexture2DArray(R,0):Xt.setTexture2D(R,0),Rt.unbindTexture()},this.resetState=function(){at=0,Q=0,ut=null,Rt.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Si,Xu=new yn,P_=Math.cos(70*Bo.DEG2RAD),ln=new J,wn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,si=class extends _r{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ne,this._lastTargetPosition=new J,this._quat=new Ne().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new J,this._rotateStart=new Lt,this._rotateEnd=new Lt,this._rotateDelta=new Lt,this._panStart=new Lt,this._panEnd=new Lt,this._panDelta=new Lt,this._dollyStart=new Lt,this._dollyEnd=new Lt,this._dollyDelta=new Lt,this._dollyDirection=new J,this._mouse=new Lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=D_.bind(this),this._onContextMenu=z_.bind(this),this._onMouseWheel=F_.bind(this),this._onKeyDown=O_.bind(this),this._onTouchStart=B_.bind(this),this._onTouchMove=k_.bind(this),this._onMouseDown=N_.bind(this),this._onMouseMove=U_.bind(this),this._interceptControlDown=G_.bind(this),this._interceptControlUp=V_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new J(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<P_?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function L_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function N_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Ac)}function U_(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function F_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function O_(i){this.enabled!==!1&&this._handleKeyDown(i)}function B_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Ac)}function k_(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function z_(i){this.enabled!==!1&&i.preventDefault()}function G_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new Kt("#4a4a5c"),H_=new Kt("#FFE45C");function Ku(i){let t=i.kanvas,e=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,f=c;l.setPixelRatio(f);let d=new sn;d.background=new Kt(Yu);let p=new Le(32,1,.1,400),m=new si(p,t);m.maxPolarAngle=1.35,m.minDistance=3,m.maxDistance=120,m.zoomToCursor=!0,d.add(new rn(16777215,5921408,2));let A=new Ze(16777215,1.9);A.position.set(-6,14,9),d.add(A);let g=new J,_=1/1e3,C=n.map(z=>{let lt=[];return z.d.split("M").slice(1).forEach(tt=>{let dt=tt.match(/-?\d+(\.\d+)?/g).map(Number),G=dt[0],ot=dt[1],St=[[G*_,ot*_]];for(let Ct=2;Ct+1<dt.length;Ct+=2)G+=dt[Ct],ot+=dt[Ct+1],St.push([G*_,ot*_]);St.length>3&&lt.push(St)}),lt}),B=z=>{let lt=0;return z.forEach((tt,dt)=>{let G=z[(dt+1)%z.length];lt+=tt[0]*G[1]-G[0]*tt[1]}),lt/2},P=n.map(z=>z.negeri==="12"||z.negeri==="13"||z.negeri==="15"),W=z=>{let lt=1e9,tt=1e9,dt=-1e9,G=-1e9;return C.forEach((ot,St)=>{z(St)&&ot.forEach(Ct=>Ct.forEach(Bt=>{lt=Math.min(lt,Bt[0]),tt=Math.min(tt,Bt[1]),dt=Math.max(dt,Bt[0]),G=Math.max(G,Bt[1])}))}),[lt,tt,dt,G]},D=W(z=>!P[z]),v=D,I=W(z=>P[z]),q=[],L=[],Y=[],nt=[],X=[],it=[],K=[];C.forEach((z,lt)=>{let tt=P[lt]?1:0;z.forEach(dt=>{let G=B(dt)>0?dt.slice().reverse():dt,ot=G.map(Bt=>new Lt(Bt[0],Bt[1])),St=[];try{St=$n.triangulateShape(ot,[])}catch{return}let Ct=(Bt,$t,ae,Ee,ge,Fe)=>{q.push(Bt,$t,ae),L.push(Ee,ge,Fe),Y.push(lt),nt.push(tt)};St.forEach(Bt=>{let[$t,ae,Ee]=Bt.map(ge=>G[ge]);(ae[0]-$t[0])*(Ee[1]-$t[1])-(Ee[0]-$t[0])*(ae[1]-$t[1])>0&&([ae,Ee]=[Ee,ae]),[$t,ae,Ee].forEach(ge=>Ct(ge[0],1,ge[1],0,1,0))}),G.forEach((Bt,$t)=>{let ae=G[($t+1)%G.length],Ee=ae[0]-Bt[0],ge=ae[1]-Bt[1],Fe=Math.hypot(Ee,ge)||1,en=ge/Fe,Fi=-Ee/Fe;[[Bt,0],[Bt,1],[ae,1],[Bt,0],[ae,1],[ae,0]].forEach(([Xn,Os])=>Ct(Xn[0],Os,Xn[1],-en*-1,0,-Fi*-1)),X.push(Bt[0],1,Bt[1],ae[0],1,ae[1]),it.push(lt,lt),K.push(tt,tt)})})});let at=new Ye(new Float32Array(s*2*4),s,2,Ln,un),Q=at.image.data,ut={value:new Lt},st={value:1},pt={value:0},It={value:-1},Pt=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function kt(z,lt){return z.onBeforeCompile=tt=>{tt.uniforms.tD={value:at},tt.uniforms.uB=ut,tt.uniforms.uS=st,tt.uniforms.uR=pt,tt.uniforms.uA=It,tt.vertexShader=Pt+tt.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${lt?"+.006":""},position.z*sk+uB.y*bor);`),lt||(tt.fragmentShader=`varying vec3 vW;
`+tt.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},z}let ft=(z,lt)=>new we(z,lt),vt=new Ye(new Uint8Array([110,190,255]),3,1,tn);vt.needsUpdate=!0;let At=new Qe;At.setAttribute("position",ft(q,3)),At.setAttribute("normal",ft(L,3)),At.setAttribute("kw",ft(Y,1)),At.setAttribute("bor",ft(nt,1));let Ut=new Qe;Ut.setAttribute("position",ft(X,3)),Ut.setAttribute("kw",ft(it,1)),Ut.setAttribute("bor",ft(K,1));let wt=new he(At,kt(new Je({gradientMap:vt,side:Ke}))),Nt=new Wi(Ut,kt(new Ti({color:Yu}),1));wt.frustumCulled=Nt.frustumCulled=!1,d.add(wt,Nt);let Zt=C.map(z=>{let lt=0,tt=[0,0];return z.forEach(dt=>$n.triangulateShape(dt.map(G=>new Lt(G[0],G[1])),[]).forEach(G=>{let ot=G.map(Ct=>dt[Ct]),St=Math.abs(B(ot));St>lt&&(lt=St,tt=[(ot[0][0]+ot[1][0]+ot[2][0])/3,(ot[0][1]+ot[1][1]+ot[2][1])/3])})),tt}),xt=z=>P[z]?[Zt[z][0]+ut.value.x,Zt[z][1]+ut.value.y]:[Zt[z][0]*st.value,Zt[z][1]*st.value],Ft=new he(new Ce(.018,.018,.6,8),new me({color:"#FFE45C"}));Ft.visible=!1,d.add(Ft);let Qt=.09,ht=new Float32Array(s).fill(Qt),Mt=new Float32Array(s).fill(Qt),bt=new Float32Array(s),Et=n.map(()=>Zu.clone()),Tt=[],Ot=!1,Dt=0,jt=0,qt=[],Gt=null,Z=1,re="semua",zt=0,ne={fps:0},Rt=z=>Qt+.06+Math.max(0,Math.min(1,z))*.5,ie=matchMedia("(prefers-reduced-motion: reduce)").matches;function Vt(){for(let z=0;z<s;z++){let lt=z*4,tt=Et[z];Q[lt]=tt.r,Q[lt+1]=tt.g,Q[lt+2]=tt.b,Q[lt+3]=ht[z],Q[(s+z)*4]=bt[z]}if(at.needsUpdate=!0,r>=0){let z=xt(r);Ft.position.set(z[0],ht[r]+.3,z[1])}}function Xt(){!Ot&&!a&&(Ot=!0,requestAnimationFrame(H))}function H(z){if(Ot=!1,a)return;let lt=z-Dt,tt=Math.min(120,lt||16);if(Dt=z,lt>0&&lt<250){if(qt.push(lt),qt.length>=24){let Bt=1e3*qt.length/qt.reduce(($t,ae)=>$t+ae,0);if(qt=[],ne.fps=Math.round(Bt),Bt<45&&h>1)h=Math.max(1,h-.25);else if(Bt<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(Bt)),a))return}else o=0}}else qt=[];let dt=Tt;if(Tt=[],Tt=dt.filter(Bt=>Bt(z,tt)!==!0).concat(Tt),a)return;let ot=!1,St=1-Math.pow(.004,tt/600),Ct=Math.pow(.02,tt/600);for(let Bt=0;Bt<s;Bt++){let $t=Mt[Bt]-ht[Bt];Math.abs($t)>.001?(ht[Bt]+=$t*St,ot=!0):ht[Bt]=Mt[Bt],bt[Bt]>.01?(bt[Bt]*=Ct,ot=!0):bt[Bt]=0}Vt(),f!==h&&(f=h,l.setPixelRatio(f)),l.render(d,p),M(),clearTimeout(jt),Tt.length||ot?Xt():h<c&&(jt=setTimeout(()=>{!Ot&&!a&&(f=c,l.setPixelRatio(f),l.render(d,p))},300))}function M(){let z=i.label;if(r<0){z.hidden=!0;return}let lt=xt(r);g.set(lt[0],ht[r]+.62,lt[1]).project(p),z.hidden=g.z>1||Math.abs(g.x)>1||Math.abs(g.y)>1,z.style.transform=`translate(${(g.x+1)/2*e.clientWidth}px,${(1-g.y)/2*e.clientHeight}px) translate(-50%,-100%)`}m.addEventListener("change",Xt);let $=!0;function ct(){let z=e.getBoundingClientRect();$=z.width/z.height<1.15,st.value=$?1.35:1;let lt=st.value;ut.value.set($?D[0]*lt-.2-I[0]:D[2]+.5-I[0],$?D[3]*lt-.75-I[1]:(D[1]+D[3])/2-(I[1]+I[3])/2+.6)}function x(z){let lt=ut.value,tt=v.map(G=>G*st.value),dt=[I[0]+lt.x,I[1]+lt.y,I[2]+lt.x,I[3]+lt.y];if(z==="sem")return tt;if(z==="bor")return dt;if(z==="anda"){let G=xt(r),ot=.62*st.value;return[G[0]-ot,G[1]-ot,G[0]+ot,G[1]+ot]}return[Math.min(tt[0],dt[0]),Math.min(tt[1],dt[1]),Math.max(tt[2],dt[2]),Math.max(tt[3],dt[3])]}function U(z,lt){let[tt,dt,G,ot]=x(z),St=new J((tt+G)/2,0,(dt+ot)/2),Ct=z==="anda"?.95:$?.98:.86,Bt=new J(Math.sin(lt||0)*Math.cos(Ct),Math.sin(Ct),Math.cos(lt||0)*Math.cos(Ct)),$t=p.clone(),ae=1,Ee=150,ge=$?.97:.93;for(let Fe=0;Fe<26;Fe++){let en=(ae+Ee)/2;$t.position.copy(St).addScaledVector(Bt,en),$t.lookAt(St),$t.updateMatrixWorld();let Fi=!0;[[tt,dt],[G,dt],[tt,ot],[G,ot]].forEach(([Xn,Os])=>[0,.5].forEach(Lr=>{g.set(Xn,Lr,Os).project($t),(g.z>1||Math.abs(g.x)>ge||g.y>.8||g.y<-ge)&&(Fi=!1)})),Fi?Ee=en:ae=en}return[St.clone().addScaledVector(Bt,Ee),St]}let V=0;function S(z,lt,tt){z==="anda"&&r<0&&(z="semua"),z!=="anda"&&(re=z),i.pandang&&i.pandang(z);let dt=++V,G=pt.value,ot=z==="anda"?1:0,[St,Ct]=U(z),Bt=p.position.clone(),$t=m.target.clone();m.enabled=!1;let ae=Fe=>{pt.value=G+(ot-G)*Fe,p.position.lerpVectors(Bt,St,Fe),m.target.lerpVectors($t,Ct,Fe),p.lookAt(m.target)},Ee=()=>{m.enabled=!0,m.update(),Xt()};if(lt||ie){ae(1),Ee();return}let ge=0;Tt.push(Fe=>{if(dt!==V)return!0;ge=ge||Fe;let en=Math.min(1,(Fe-ge)/(tt||1100));if(ae(en<.5?4*en*en*en:1-Math.pow(-2*en+2,3)/2),en>=1)return Ee(),!0}),Xt()}function T(z,lt,tt){Et[lt].set(z.warna[lt]),Mt[lt]=Rt(z.tinggi[lt]),tt||(bt[lt]=1),zt++,z.isytihar(lt)}function F(z){Gt=null,Tt=[],V++,zt=0,r=z??-1,It.value=r,Ft.visible=r>=0;for(let lt=0;lt<s;lt++)Mt[lt]=Qt,ht[lt]=Qt,bt[lt]=0,Et[lt].copy(lt===r?H_:Zu);S("semua",!0)}function E(z){if(F(z.anda),Gt=z,ie){y();return}let lt=0,tt=!1;Tt.push((dt,G)=>{if(Gt!==z)return!0;if(tt)return!1;lt+=G*Z;let ot=Math.min(1,lt/26e3),St=Math.floor((ot<.12?ot*.45:.054+(ot-.12)*1.075)*(s+.5));for(;zt<Math.min(s,St);){let Ct=z.turut[zt];if(Ct===z.anda&&z.duel)return tt=!0,u(z,()=>{tt=!1}),!1;T(z,Ct)}if(zt>=s)return Gt=null,z.siap(),!0}),Xt()}function u(z,lt){let tt=0;S("anda",!1,1300),z.duelMula(),Tt.push((dt,G)=>{if(Gt!==z)return!0;tt+=G*Z/z.duel.ms;let ot=Math.min(1,Math.max(0,tt-.18)/.82);if(ot>.02&&Et[r].set(z.duel.warna(ot)),Mt[r]=.22+ot*.3,z.duelKira(ot),ot>=1){T(z,r),Mt[r]=.6,z.duelTamat();let St=0;return Tt.push((Ct,Bt)=>{if(Gt!==z)return!0;if(St+=Bt*Z,St>2800)return S("semua"),lt(),!0}),!0}})}function y(){let z=Gt;if(z){for(Gt=null;zt<s;)T(z,z.turut[zt],!0);S("semua"),z.siap(),Xt()}}let w=new Vn,b=new Lt,k=new yn(new J(0,1,0),0),et=null,mt=(z,lt,tt)=>{let dt=!1;for(let G=0,ot=z.length-1;G<z.length;ot=G++)z[G][1]>tt!=z[ot][1]>tt&&lt<(z[ot][0]-z[G][0])*(tt-z[G][1])/(z[ot][1]-z[G][1])+z[G][0]&&(dt=!dt);return dt};function N(z,lt){let tt=t.getBoundingClientRect();b.set((z-tt.left)/tt.width*2-1,1-(lt-tt.top)/tt.height*2),w.setFromCamera(b,p);for(let dt=.75;dt>=0;dt-=.02)if(k.constant=-dt,!!w.ray.intersectPlane(k,g))for(let G=0;G<s;G++){if((pt.value>.5&&G!==r?.1:ht[G])<dt-.02)continue;let ot=P[G]?g.x-ut.value.x:g.x/st.value,St=P[G]?g.z-ut.value.y:g.z/st.value;if(C[G].some(Ct=>mt(Ct,ot,St)))return G}return-1}t.addEventListener("pointerdown",z=>{et=[z.clientX,z.clientY]}),t.addEventListener("pointercancel",()=>{et=null}),t.addEventListener("pointerup",z=>{et&&Math.hypot(z.clientX-et[0],z.clientY-et[1])<=8&&i.ketik&&i.ketik(N(z.clientX,z.clientY))}),t.addEventListener("webglcontextlost",z=>{z.preventDefault(),!a&&i.hilang&&i.hilang()});function O(){let z=e.getBoundingClientRect();!z.width||!z.height||a||(l.setSize(z.width,z.height,!1),p.aspect=z.width/z.height,p.updateProjectionMatrix(),ct(),S(pt.value>.5?"anda":re,!0))}let j=new ResizeObserver(O);return j.observe(e),O(),Object.assign(ne,{sedia:F,mula:E,langkau:y,ke:z=>S(z),laju:z=>{Z=z},isytihar:()=>zt,skrin:z=>{let lt=xt(z),tt=t.getBoundingClientRect();return g.set(lt[0],ht[z],lt[1]).project(p),[tt.left+(g.x+1)/2*tt.width,tt.top+(1-g.y)/2*tt.height]},mati:()=>{a=!0,clearTimeout(jt),j.disconnect(),m.dispose(),At.dispose(),Ut.dispose(),at.dispose(),wt.material.dispose(),Nt.material.dispose(),l.dispose()}})}function Xe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ju(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let A=0;A<a[h].length;++A)p.push(a[h][A][d]);let m=Ju(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?un:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let A=h.getComponent(d,m);o.setComponent(d+f,m,A)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var W_=new Float64Array(1),tv=new Int32Array(W_.buffer);var Cc="#111111";function $u(i){let t=i.kanvas,e=i.bekas,n=!1,s=0,r=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new sn;c.background=new Kt("#FFE45C");let h=new Le(30,1,.1,300),f=new si(h,t);f.enablePan=!1,f.minPolarAngle=.55,f.maxPolarAngle=1.42,f.minAzimuthAngle=.04,f.maxAzimuthAngle=1.35,f.minDistance=6,f.maxDistance=90;let d=new rn(16777215,13482378,2);c.add(d);let p=new Ze(16777215,1.8);p.position.set(6,12,9),c.add(p);let m=new Ye(new Uint8Array([140,205,255]),3,1,tn);m.needsUpdate=!0;let A=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:Cc,side:Re}),_=null,C=.045,B=new pe,P=new Ne,W=new je,D=new J,v=new J(1,1,1);function I(S,T,F,E,u,y,w,b,k){B.compose(D.set(E,u,y),P.setFromEuler(W.set(b||0,w||0,k||0)),v),S.applyMatrix4(B);let et=new Kt(F),mt=S.attributes.position.count,N=new Float32Array(mt*3);for(let O=0;O<mt;O++)N[O*3]=et.r,N[O*3+1]=et.g,N[O*3+2]=et.b;S.setAttribute("color",new Ge(N,3)),_.g.push(S),T&&(T.applyMatrix4(B),_.h.push(T))}let q=(S,T,F,E,u,y,w,b,k,et)=>I(new oe(S,T,F),new oe(S+C*2,T+C*2,F+C*2),E,u,y+T/2,w,b,k,et),L=(S,T,F,E,u,y,w,b)=>I(new oe(S,T,F),null,E,u,y+T/2,w,b),Y=(S,T,F,E,u,y,w,b,k,et)=>I(new Ce(S,T,F,et||14),new Ce(S+C,T+C,F+C*2,et||14),E,u,y+F/2,w,0,b,k),nt=(S,T,F,E,u,y)=>{let w=new Te(S,14,10),b=new Te(S+C,14,10);y&&(w.scale(1,y,1),b.scale(1,y,1)),I(w,b,T,F,E,u)},X=null,it=[];function K(S,T,F,E,u,y){y=y||{},_={g:[],h:[],t:[]},E();let w=new Se;if(_.g.length){let b=new he(Xe(_.g),A);b.userData.b=w,w.add(b)}return _.h.length&&w.add(new he(Xe(_.h),g)),_.t.forEach(b=>{b.userData.b=w,w.add(b)}),w.position.set(T,y.y||0,F),w.rotation.y=y.ry||0,w.userData={nama:S,info:u,lantai:!!y.lantai},X.add(w),it.push(w),w}function at(S,T,F,E,u,y,w){let b=document.createElement("canvas"),k=180;b.width=Math.round(S*k),b.height=Math.round(T*k);let et=b.getContext("2d");y(et,b.width,b.height);let mt=new gn(b);mt.colorSpace=Be,mt.anisotropy=4;let N=new he(new We(S,T),new me({map:mt}));N.position.set(F,E,u),N.rotation.y=w||0,_.t.push(N)}let Q=(S,T,F,E,u,y,w)=>{S.fillStyle=y||Cc,S.font=`800 ${u}px "Plus Jakarta Sans", sans-serif`,S.textAlign=w||"center",S.textBaseline="middle",S.fillText(T,F,E)},ut="#a9683a",st="#7a4524",pt=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function It(S,T,F,E,u,y){let w=F?.55:.85;F||(Y(.13,.13,.85,"#2b2f3a",-.14,0,0),Y(.13,.13,.85,"#2b2f3a",.14,0,0)),Y(.3,.36,.75,S,0,w,0),Y(.09,.09,.55,S,-.4,w+.12,.12,-.5),Y(.09,.09,.55,S,.4,w+.12,.12,-.5),E?(nt(.33,E,0,w+1,-.03,1.15),nt(.24,pt[T],0,w+1.02,.13)):(nt(.27,pt[T],0,w+1,0,1.1),nt(.275,u||"#1b1713",0,w+1.12,-.06,.8),y&&nt(.29,u||"#1b1713",0,w+.92,-.12,1.2)),L(.05,.06,.03,"#111",-.09,w+1,E?.36:.27),L(.05,.06,.03,"#111",.09,w+1,E?.36:.27)}let Pt=S=>{q(.62,.07,.6,S,0,.48,0),q(.62,.6,.07,S,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([T,F])=>q(.07,.48,.07,S,T,0,F))},kt=(S,T)=>{Y(.34,.38,.08,"#30303a",0,0,0),Y(.06,.06,.4,"#30303a",0,.08,0),q(.75,.14,.7,S,0,.48,0),q(.75,T||.8,.13,S,0,.62,-.36)},ft=S=>{q(.8,.16,.75,S,0,.42,0),q(.8,.6,.14,S,0,.55,.36),q(.1,.5,.75,st,-.42,0,0),q(.1,.5,.75,st,.42,0,0)},vt=(S,T)=>{q(S,.4,.9,T,0,.12,0),q(S,.65,.25,T,0,.4,-.42),q(.25,.62,.95,T,-S/2,.12,0),q(.25,.62,.95,T,S/2,.12,0)},At=S=>{Y(.28*S,.2*S,.45*S,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([T,F,E,u])=>nt(u*S,"#2f8f4e",T*S,F*S,E*S,1.2))},Ut=S=>{q(.75,.5*S,.65,"#8f9bab",0,0,0);for(let T=0;T<S;T++)L(.62,.4,.03,"#b3becb",0,.05+.5*T,.33),L(.2,.06,.05,"#111",0,.24+.5*T,.36)},wt=(S,T,F)=>{q(S,T,.4,st,0,0,0);let E=Math.round(T/.7),u=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let y=0;y<E;y++){let w=.12+y*(T-.1)/E;if(L(S-.16,(T-.1)/E-.12,.02,"#4d2a14",0,w,.2),y<F)for(let b=-S/2+.2,k=y;b<S/2-.2;b+=.16,k++)L(.12,.34+k*7%3*.06,.2,u[(k*5+y)%6],b,w,.22)}},Nt=(S,T,F,E)=>{Y(.13*E,.16*E,.1*E,"#4d2a14",S,T,F),Y(.03*E,.03*E,.14*E,"#F2B705",S,T+.1*E,F),Y(.17*E,.07*E,.24*E,"#F2B705",S,T+.24*E,F)},Zt=S=>{if(Y(.26,.3,.1,"#7a4524",0,0,0),Y(.035,.035,2.5,"#d9b13b",0,.1,0),nt(.08,"#F2B705",0,2.66,0),S==="my"){for(let T=0;T<7;T++)L(.9,.11,.05,T%2?"#ffffff":"#C8102E",.5,1.72+T*.11,0);L(.46,.46,.07,"#1f3a93",.27,2.03,0),L(.16,.16,.09,"#F2B705",.24,2.18,0,0),q(.9,.77,.02,"#ffffff",.5,1.72,0)}else q(.9,.77,.05,Mt.bendera.u,.5,1.72,0),L(.9,.18,.07,Mt.bendera.c,.5,2.015,0)};function xt(S,T,F){q(S+.2,T+.2,.1,"#fffdf0",0,-.1,0),L(S,T,.04,"#8fd3f7",0,0,.05);let E=S/2,u=.08;if(F===0&&(L(S,T*.3,.03,"#4da35a",0,0,u),L(.7,.45,.04,"#c98a4b",-E*.35,T*.22,u+.02),L(.9,.16,.05,"#8c2f20",-E*.35,T*.22+.45,u+.02),[[.35,.95],[.7,.75]].forEach(([y,w])=>{L(.06,w,.04,"#7a4524",E*y,T*.2,u+.02),L(.5,.1,.04,"#2f8f4e",E*y,T*.2+w,u+.03,0),L(.1,.3,.04,"#2f8f4e",E*y,T*.2+w-.08,u+.04)})),F===1&&(L(S,T*.18,.03,"#8b8f99",0,0,u),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((y,w)=>{let b=-E+(w+.5)*S/5;L(S/5-.03,T*.5,.04,y,b,T*.16,u+.02),L(S/5-.12,.14,.05,"#3a4a63",b,T*.46,u+.03)})),F>=2){let y=Math.round(S*2.4),w=F===2?.55:F===3?.78:.6;F===4&&(L(S,T*.24,.03,"#4aa7d8",0,0,u),L(S,.06,.04,"#e8e3d0",0,T*.24,u+.01));for(let b=0;b<y;b++){let k=(b*73+17)%41/41,et=T*(.2+k*w),mt=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][b%4],N=-E+(b+.5)*S/y;L(S/y-.02,et,.03,mt,N,F===4?T*.24:0,u+.02);for(let O=.15;O<et-.12;O+=.2)L(S/y*.5,.06,.04,"#ffe9a0",N,(F===4?T*.24:0)+O,u+.03)}}L(.07,T,.1,"#fffdf0",0,0,.09),S>3&&(L(.07,T,.1,"#fffdf0",-S/4,0,.09),L(.07,T,.1,"#fffdf0",S/4,0,.09))}let Ft=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],Qt=Ft[0],ht=0,Mt=null;function bt(S){Mt=S,ht=S.stres;let T=Ft[S.tahap];Qt=T;let{W:F,D:E,H:u,id:y}=T,w=-F/2,b=-E/2;X=new Se,it=[],K("Bilik",0,0,()=>{q(F,.3,E,T.l,0,-.3,0);for(let tt=1;tt<F;tt++)L(.03,.012,E,Et(T.l,.86),w+tt,0,0);if(q(F+.25,u,.25,T.d1,-.125,0,b-.125),q(.25,u,E,T.d2,w-.125,0,0),L(F,.22,.05,y>2?st:"#fffdf0",0,0,b+.03),L(.05,.22,E,y>2?st:"#fffdf0",w+.03,0,0),y===4){for(let tt=0;tt<6;tt++){let dt=w+1+tt*(F-2)/5;Math.abs(dt)>3.3&&Y(.28,.32,u,"#fffaf0",dt,0,b+.3)}L(F,.3,.12,"#d9b13b",0,u-.4,b+.06),L(.12,.3,E,"#d9b13b",w+.06,u-.4,0)}},null,{lantai:1}),y>=2&&K("Permaidani",y===4?0:-.2,y===4?.8:.6,()=>{let tt=F*.62,dt=E*.55;q(tt,.05,dt,y===4?"#1f3a93":y===3?"#8f1d2c":"#2f6f62",0,0,0),L(tt-.5,.06,dt-.5,y===4?"#2a4fc0":y===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let k=[2.2,2.6,3.2,4.8,6][y],et=[1.3,1.5,1.8,2.5,3.6][y];K("Tingkap",y===4?0:F*.12,b+.06,()=>xt(k,et,y),1,{y:[1.15,1.25,1.35,1.35,1.3][y]});let mt=b+[1.9,2.1,2.5,2.9,3.6][y],N=y===4?0:F*.1,O=[1.8,2,2.4,2.9,3.8][y];K("Meja",N,mt,()=>{y===0?(q(O,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([G])=>{q(.05,.78,.05,"#7b818c",G,0,-.3),q(.05,.78,.05,"#7b818c",G,0,.3)})):(q(O,.12,1.05,y===4?st:ut,0,.78,0),q(O-.2,.74,.1,y===4?"#5f3319":st,0,.04,.38),q(.5,.78,.9,y===4?"#5f3319":st,-O/2+.32,0,0),q(.5,.78,.9,y===4?"#5f3319":st,O/2-.32,0,0),y===4&&L(O-.5,.1,.03,"#d9b13b",0,.6,.45));let tt=y?.9:.85;y>=1&&(q(.75,.48,.05,"#22252e",-O*.24,tt+.14,-.1,.25),L(.66,.38,.07,"#7cc7ee",-O*.24,tt+.19,-.1,.25),q(.1,.14,.1,"#22252e",-O*.24,tt,-.12));let dt=[1,3,5][ht];for(let G=0;G<dt;G++){let ot=ht?.12+G%3*.13:.06;q(.36,ot,.28,"#fffef4",O*(ht?-.02:.2)+G*.33-(ht?.1:0),tt,G%2?.22:-.18,G*.4)}ht>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([G,ot])=>{Y(.07,.06,.15,"#fff",G,tt,ot)}):Y(.07,.06,.15,"#C8102E",-O*.02,tt,.28),at(y?1:.8,.2,0,tt+.13,.46,(G,ot,St)=>{G.fillStyle=y===4?"#5f3319":"#111",G.fillRect(0,0,ot,St);let Ct=String(Mt.plat||"").toUpperCase();Q(G,Ct,ot/2,St/2+1,Math.min(St*.5,ot*1.45/Math.max(6,Ct.length)),"#FFE45C")})},1),K("Anda",N,mt-.95,()=>{kt(y===0?"#b8bec8":y===4?"#6b1f1f":"#2b2f3a",y===4?1.35:.75+y*.08),It(Mt.saya.baju,Mt.saya.kulit,1,Mt.saya.tudung,Mt.saya.rambut,Mt.saya.panjang),L(.12,.12,.04,Mt.saya.lencana,.16,1.08,.31)},1),K("Papan",w+.08,y===0?.4:-.2,()=>{let tt=[1.9,2.2,2.4,3,3.2][y],dt=[1.2,1.3,1.45,1.8,2][y];q(tt+.12,dt+.12,.08,y<2?"#c9ced6":"#22252e",0,-.06,0),at(tt,dt,0,dt/2,.06,(G,ot,St)=>{G.fillStyle=y<2?"#fff":"#15151B",G.fillRect(0,0,ot,St);let Ct=y<2?Cc:"#fff",Bt=String(Mt.papan.tajuk||"").toUpperCase();Q(G,Bt,ot/2,St*.15,Math.min(St*.115,ot*1.45/Math.max(8,Bt.length)),Ct),Mt.papan.nilai.forEach(($t,ae)=>{G.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][ae];let Ee=St*.6*Math.max(.02,Math.min(1,$t/100));G.fillRect(ot*(.12+ae*.165),St*.92-Ee,ot*.11,Ee)}),G.fillStyle=Ct,G.fillRect(ot*.07,St*.92,ot*.86,St*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][y],ry:Math.PI/2}),K("Keluarga",y===0?w+.1:N-k/2-.8,y===0?-1.75:b+.08,()=>{q(.75,.6,.07,"#d9b13b",0,0,0),L(.62,.47,.09,"#bfe3f7",0,.065,0),Mt.keluarga.slice(0,5).map((tt,dt,G)=>[(dt-(G.length-1)/2)*.13,tt.dewasa?.3:.2,tt.warna]).forEach(([tt,dt,G])=>{L(.11,dt*.6,.11,G,tt,.07,0),L(.1,.1,.115,pt[0],tt,.07+dt*.6,0)})},1,{y:y===0?1.4:[0,1.7,1.9,2.3,2.6][y],ry:y===0?Math.PI/2:0});let j=Math.max(0,Math.min([1,6,8,10,14][y],Mt.piala)),z=[.9,1.3,1.7,2.2,3][y];if(K("Piala",y===4?F/2-2.3:F/2-z/2-.25,b+.35,()=>{y===0?q(.8,.75,.5,"#c98a4b",0,0,0):wt(z,[0,1.6,2.3,2.6,3.2][y],[0,1,2,2,3][y]);for(let tt=0;tt<j;tt++){let dt=Math.max(1,Math.floor(z/.42)),G=Math.floor(tt/dt),ot=-z/2+.25+tt%dt*.42;y===0?Nt(0,.75,0,1):G===0?Nt(ot,[0,1.6,2.3,2.6,3.2][y],0,.95):Nt(ot,.12+(Math.round([0,1.6,2.3,2.6,3.2][y]/.7)-1)*([0,1.6,2.3,2.6,3.2][y]-.1)/Math.round([0,1.6,2.3,2.6,3.2][y]/.7),.26,.62)}},1),y===0&&(K("Kipas",F/2-.7,-.3,()=>{Y(.3,.34,.08,"#e8e8ec",0,0,0),Y(.035,.035,1.25,"#9aa0aa",0,.08,0),Y(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),Y(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),K("Risalah",w+.75,b+.75,()=>{q(.8,.55,.6,"#c98a4b",0,0,0),q(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),L(.36,.06,.28,"#fff",.1,1.07,.05)},1),K("Bunting",0,b+.12,()=>{for(let dt=0;dt<14;dt++){let G=w+.35+dt*(F-.7)/13,ot=2.62-Math.sin(dt/13*Math.PI)*.22;L(.26,.24,.04,[Mt.bunting[0],"#ffffff",Mt.bunting[1]][dt%3],G,ot,0)}L(F-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([tt,dt,G],ot)=>K("Kerusi plastik",tt,dt,()=>Pt("#d7262e"),1,{ry:Math.PI+G}))),y>=1&&K("Penghawa dingin",F*.33,b+.22,()=>{q(1.3,.4,.32,"#fff",0,0,0),L(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:u-.75}),y>=1&&y<4&&K("Kabinet fail",w+.55,b+.5,()=>Ut(3),1),y>=1&&[[-.55],[.55]].forEach(([tt],dt)=>{y===1&&dt||K("Kerusi tetamu",N+(y===1?0:tt*1.3),mt+1.75,()=>ft(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][y]),1)}),y>=1&&K("Bendera negara",N+O/2+.9,b+.75,()=>Zt("my"),1),y>=2&&Mt.bendera&&K("Bendera parti",N-O/2-1.7,b+.75,()=>Zt("parti"),1),y>=1&&K("Pokok",F/2-.6,E/2-.7,()=>At(y>2?1.35:1),1),y>=2&&(K("Sofa",w+.75,E/2-2.1,()=>vt([0,0,1.9,2.4,3][y],["","","#c98a4b","#3a4a63","#6b1f1f"][y]),1,{ry:Math.PI/2}),K("Meja kopi",w+2.1,E/2-2.1,()=>{q(.7,.1,1.2,st,0,.36,0),q(.5,.36,.9,ut,0,0,0),Y(.07,.06,.14,"#fff",.1,.46,.2),Y(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),y>=3){let tt=y===4?[F/2-3,E/2-2.9,3.4]:[F/2-2.6,E/2-2.4,2.6];K("Meja mesyuarat",tt[0],tt[1],()=>{q(1.3,.12,tt[2],ut,0,.74,0),q(.5,.74,tt[2]-.8,st,0,0,0);for(let dt=0;dt<3;dt++)L(.3,.02,.22,"#fff",-.35,.87,-tt[2]/2+.5+dt*(tt[2]-1)/2),L(.3,.02,.22,"#fff",.35,.87,-tt[2]/2+.5+dt*(tt[2]-1)/2)},1),[-1,0,1].forEach(dt=>[-1,1].forEach(G=>K("Kerusi mesyuarat",tt[0]+G*1.05,tt[1]+dt*(tt[2]-1)/2,()=>kt("#2b2f3a",.6),null,{ry:G>0?-Math.PI/2:Math.PI/2})))}if(y===4&&K("Lampu gantung",0,1,()=>{Y(.03,.03,1.1,"#d9b13b",0,0,0),Y(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let tt=0;tt<8;tt++){let dt=tt*Math.PI/4;nt(.13,"#fff6c9",Math.cos(dt)*.85,.12,Math.sin(dt)*.85)}},1,{y:u-1.1}),y>=1&&K("Kerusi plastik lama",w+(y===4?.8:1.55),b+(y===4?.9:.65),()=>Pt("#d7262e"),1,{ry:.6}),[[],[[F*.28,.8,"#2a4fc0",1,"#e8344f"]],[[F*.33,.3,"#137a55",2,null],[w+3.3,E/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[F*.36,-1.6,"#22252e",3,null],[-F*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[F*.22,-1.9,"#22252e",3,null],[-F*.3,-1.5,"#1f3a93",1,"#C8102E"],[w+3.6,1.2,"#22252e",2,null]]][y].forEach(([tt,dt,G,ot,St],Ct)=>K("Kakitangan",tt,dt,()=>{It(G,ot,0,St),q(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(N-tt,mt-dt)})),ht>1)for(let tt=0;tt<9+y*4;tt++)K("Kertas",N+(tt*37%23/23-.5)*F*.5,mt+.9+tt*53%19/19*E*.35,()=>L(.32+y*.05,.015,.24+y*.04,"#fffef4",0,.06,0,tt),null,{lantai:1});return X}function Et(S,T){return"#"+new Kt(S).multiplyScalar(T).getHexString()}let Tt=!1,Ot=[],Dt=[],jt=0,qt=0,Gt=null,Z={fps:0},re=matchMedia("(prefers-reduced-motion: reduce)").matches;function zt(){!Tt&&!n&&(Tt=!0,requestAnimationFrame(ne))}function ne(S){if(Tt=!1,n)return;let T=S-jt;if(jt=S,T>0&&T<250){if(Dt.push(T),Dt.length>=24){let E=1e3*Dt.length/Dt.reduce((u,y)=>u+y,0);if(Dt=[],Z.fps=Math.round(E),E<45&&o>1)o=Math.max(1,o-.25);else if(E<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(E)),n))return}else s=0}}else Dt=[];let F=Ot;Ot=[],Ot=F.filter(E=>E(S)!==!0).concat(Ot),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(qt),Ot.length?zt():o<a&&(qt=setTimeout(()=>{!Tt&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}f.addEventListener("change",zt);function Rt(){let{W:S,D:T,H:F}=Qt,E=new J(0,F*.36,0),u=(h.aspect<1?new J(.72,.86,.8):new J(.56,.58,.82)).normalize(),y=h.clone(),w=5,b=120;for(let k=0;k<24;k++){let et=(w+b)/2;y.position.copy(E).addScaledVector(u,et),y.lookAt(E),y.updateMatrixWorld();let mt=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([N,O])=>[-.3,F].forEach(j=>{j===F&&N>0&&O>0||(D.set(N*S/2,j,O*T/2).project(y),(Math.abs(D.x)>.94||Math.abs(D.y)>.93)&&(mt=!1))})),mt?b=et:w=et}return[E.clone().addScaledVector(u,b),E]}let ie=0;function Vt(S){let T=++ie,[F,E]=Rt(),u=h.position.clone(),y=f.target.clone(),w=k=>{h.position.lerpVectors(u,F,k),f.target.lerpVectors(y,E,k),h.lookAt(f.target)};if(S||re){w(1),f.enabled=!0,f.update(),zt();return}f.enabled=!1;let b=0;Ot.push(k=>{if(T!==ie)return!0;b=b||k;let et=Math.min(1,(k-b)/900);if(w(1-Math.pow(1-et,3)),et>=1)return f.enabled=!0,f.update(),!0}),zt()}function Xt(S){c.remove(S),S.traverse(T=>{T.geometry&&T.geometry.dispose(),T.material&&T.material!==A&&T.material!==g&&(T.material.map&&T.material.map.dispose(),T.material.dispose())})}function H(S,T){let F=Gt;Gt=bt(S),c.add(Gt),F&&Xt(F),d.intensity=[2,1.75,1.35][S.stres],p.intensity=[1.8,1.6,1.25][S.stres];let E=it.slice(),u=Gt;if(!T&&!re){E.forEach((w,b)=>{b&&w.scale.setScalar(.001)});let y=0;Ot.push(w=>{if(u!==Gt)return!0;y=y||w;let b=!0;return E.forEach((k,et)=>{if(!et)return;let mt=Math.max(0,Math.min(1,(w-y-250-et*38)/380)),N=mt<=0?.001:1+2.4*Math.pow(mt-1,3)+1.4*Math.pow(mt-1,2);k.scale.setScalar(Math.max(.001,N)),mt<1&&(b=!1)}),b})}Vt(T)}function M(){Ot=[],ie++,f.enabled=!0,it.forEach(S=>S.scale.setScalar(1)),Vt(!0)}let $=new Vn,ct=new Lt,x=null;t.addEventListener("pointerdown",S=>{x=[S.clientX,S.clientY]}),t.addEventListener("pointercancel",()=>{x=null}),t.addEventListener("pointerup",S=>{if(!Gt||!x||Math.hypot(S.clientX-x[0],S.clientY-x[1])>8)return;let T=t.getBoundingClientRect();ct.set((S.clientX-T.left)/T.width*2-1,1-(S.clientY-T.top)/T.height*2),$.setFromCamera(ct,h);let F=$.intersectObject(Gt,!0).map(u=>{let y=u.object;for(;y&&!(y.userData&&y.userData.nama);)y=y.parent;return y}).filter(Boolean)[0],E=F&&F.userData.info;if(i.ketik(E?F.userData.nama:null),E&&!re){let u=0;Ot.push(y=>{u=u||y;let w=Math.min(1,(y-u)/360);return F.scale.setScalar(1+Math.sin(w*Math.PI)*.12),w>=1}),zt()}}),t.addEventListener("webglcontextlost",S=>{S.preventDefault(),!n&&i.hilang&&i.hilang()});function U(){let S=e.getBoundingClientRect();n||!S.width||!S.height||(r.setSize(S.width,S.height,!1),h.aspect=S.width/S.height,h.updateProjectionMatrix(),Gt&&Vt(!0),zt())}let V=new ResizeObserver(U);return V.observe(e),U(),Object.assign(Z,{pasang:H,siap:M,barang:()=>it.map(S=>S.userData.nama),bil:S=>it.filter(T=>T.userData.nama===S).length,skrin:S=>{let T=it.find(u=>u.userData.nama===S);new Un().setFromObject(T).getCenter(D).project(h);let E=t.getBoundingClientRect();return[E.left+(D.x+1)/2*E.width,E.top+(1-D.y)/2*E.height]},mati:()=>{n=!0,clearTimeout(qt),V.disconnect(),f.dispose(),Gt&&Xt(Gt),A.dispose(),g.dispose(),m.dispose(),r.dispose()}})}var ju="#111111";function Qu(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let f=new sn,d=new Le(34,1,.1,300),p=new si(d,t);p.enablePan=!1,p.minPolarAngle=.4,p.maxPolarAngle=1.5,p.minDistance=4,p.maxDistance=75;let m=new rn(13227263,5525642,2.1);f.add(m);let A=new Ze(16773320,1.7);A.position.set(7,12,9),f.add(A);let g=new Ze(16769696,1.2);g.position.set(0,7,-14),f.add(g);let _=new Ye(new Uint8Array([120,195,255]),3,1,tn);_.needsUpdate=!0;let C=new Je({vertexColors:!0,gradientMap:_}),B=new me({color:ju,side:Re}),P=new me({vertexColors:!0}),W=null,D=.05,v=new pe,I=new Ne,q=new je,L=new J,Y=new J(1,1,1);function nt(N,O){let j=new Kt(O),z=N.attributes.position.count,lt=new Float32Array(z*3);for(let tt=0;tt<z;tt++)lt[tt*3]=j.r,lt[tt*3+1]=j.g,lt[tt*3+2]=j.b;return N.setAttribute("color",new Ge(lt,3)),N}function X(N,O,j,z,lt,tt,dt,G,ot,St){v.compose(L.set(z,lt,tt),I.setFromEuler(q.set(G||0,dt||0,ot||0)),Y),N.applyMatrix4(v),nt(N,j),(St?W.n:W.g).push(N),O&&(O.applyMatrix4(v),W.h.push(O))}let it=(N,O,j,z,lt,tt,dt,G,ot,St)=>X(new oe(N,O,j),new oe(N+D*2,O+D*2,j+D*2),z,lt,tt+O/2,dt,G,ot,St),K=(N,O,j,z,lt,tt,dt,G)=>X(new oe(N,O,j),null,z,lt,tt+O/2,dt,G),at=(N,O,j,z,lt,tt,dt,G)=>X(new oe(N,O,j),null,z,lt,tt+O/2,dt,G,0,0,1),Q=(N,O,j,z,lt)=>X(new Te(N,8,6),null,O,j,z,lt,0,0,0,1),ut=(N,O,j,z,lt,tt,dt,G,ot,St)=>X(new Ce(N,O,j,St||12),new Ce(N+D,O+D,j+D*2,St||12),z,lt,tt+j/2,dt,0,G,ot),st=(N,O,j,z,lt,tt)=>{let dt=new Te(N,14,10),G=new Te(N+D,14,10);tt&&(dt.scale(1,tt,1),G.scale(1,tt,1)),X(dt,G,O,j,z,lt)};function pt(N,O,j,z,lt,tt){let dt=W;W={g:[],h:[],n:[],t:[]},N();let G=new Se;return[["g",C],["h",B],["n",P]].forEach(([ot,St])=>{W[ot].length&&G.add(new he(Xe(W[ot]),St))}),W.t.forEach(ot=>G.add(ot)),G.position.set(O||0,j||0,z||0),G.rotation.y=lt||0,(tt||Et).add(G),W=dt,G}function It(N,O,j,z,lt,tt,dt){let G=document.createElement("canvas"),ot=110;G.width=Math.round(N*ot),G.height=Math.round(O*ot),tt(G.getContext("2d"),G.width,G.height);let St=new gn(G);St.colorSpace=Be,St.anisotropy=4;let Ct=new he(new We(N,O),new me({map:St}));Ct.position.set(j,z,lt),Ct.rotation.y=dt||0,W.t.push(Ct)}let Pt=(N,O,j,z,lt,tt)=>{N.fillStyle=tt,N.font=`800 ${lt}px "Plus Jakarta Sans", sans-serif`,N.textAlign="center",N.textBaseline="middle",N.fillText(O,j,z)},kt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ft=7,vt=()=>(ft=ft*16807%2147483647)/2147483647,At={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Ut(N,O){return N.onBeforeCompile=j=>{Object.assign(j.uniforms,At),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${O?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},N.customProgramCacheKey=()=>"orang"+(O?1:0),N}let wt=Ut(new Je({gradientMap:_})),Nt=Ut(new me({color:ju,side:Re})),Zt=Ut(new Je({gradientMap:_}),1),xt=Ut(new me({})),Ft=(N,O,j,z)=>(N.translate(O,j,z),N),Qt=N=>(N.deleteAttribute("uv"),N),ht=(N,O,j,z,lt)=>Ft(new Ce(N,O,j,lt||8),0,z,0),Mt=(N,O,j,z)=>{let lt=new Te(N,9,7);return lt.scale(1,z||1,1),Ft(lt,0,O,j||0)},bt={badan:ht(.2,.27,.8,.75),kaki:ht(.17,.15,.4,.2),kepala:Mt(.21,1.32,0,1.08),rambut:Mt(.225,1.4,-.05,.85),tudung:Mt(.265,1.29,-.045,1.2),muka:Mt(.18,1.32,.1,1),songkok:ht(.2,.22,.18,1.53),mata:Xe([Ft(new oe(.04,.05,.03),-.07,1.35,1*.2),Ft(new oe(.04,.05,.03),.07,1.35,.2)]),mataT:Xe([Ft(new oe(.04,.05,.03),-.07,1.35,.275),Ft(new oe(.04,.05,.03),.07,1.35,.275)]),luar:Xe([ht(.245,.315,.88,.75),Mt(.265,1.34,-.02,1.12)]),luarT:Xe([ht(.245,.315,.88,.75),Mt(.31,1.29,-.045,1.19)]),lengan:Xe([(()=>{let N=new oe(.1,.55,.1);return N.rotateZ(.3),Ft(N,-.33,1.35,0)})(),(()=>{let N=new oe(.1,.55,.1);return N.rotateZ(-.3),Ft(N,.33,1.35,0)})()]),bendera:Xe([Ft(new oe(.03,.9,.03),.42,1.75,0),Ft(new oe(.46,.3,.03),.66,2.04,0)]),telefon:Ft(new oe(.13,.2,.03),-.24,1.6,.28),kerusi:Xe([Ft(new oe(.5,.06,.36),0,.42,-.12),Ft(new oe(.5,.5,.06),0,.72,-.24),Ft(new oe(.4,.42,.24),0,.21,-.12)])},Et,Tt,Ot,Dt=[],jt=[],qt=null,Gt="#C8102E",Z="#ffffff",re=N=>{let O=new Kt(N);return .3*O.r+.6*O.g+.1*O.b>.45},zt=(N,O)=>"#"+new Kt(N).multiplyScalar(O).getHexString(),ne=N=>N.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&![C,B,P,wt,Nt,Zt,xt].includes(O.material)&&(O.material.map&&O.material.map.dispose(),O.material.dispose()),O.isInstancedMesh&&O.dispose()});function Rt(N){Tt&&(Tt.removeFromParent(),ne(Tt)),Tt=new Se,Et.add(Tt),ft=11;let O=[],j=N===2?25:22;for(let G=0;G<19;G++)for(let ot=0;ot<j;ot++){let St=(ot-(j-1)/2)*.98+(vt()-.5)*.34+G%2*.3,Ct=-4+G*.94+(vt()-.5)*.3;if(Math.abs(St)<.55&&G<7||Math.abs(St)>10.4)continue;let Bt=G<7;!Bt&&vt()<.1||O.push({x:St,z:Ct,duduk:Bt,o:Math.min(.93,.02+(Bt?G*.035:.24+(G-7)*.045)+vt()*.14)})}if(O.length>a){let G=O.length/a,ot=[];for(let St=0;St<a;St++)ot.push(O[Math.floor(St*G)]);O.length=0,O.push(...ot)}let z=[Gt,"#ffffff","#ffffff",Z,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],lt=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];O.forEach(G=>{G.j=vt()<o.tudung?"t":vt()<o.tudung*.5?"s":"r",G.b=z[Math.floor(vt()*z.length)],G.k=kt[Math.floor(vt()*4)],G.td=lt[Math.floor(vt()*lt.length)],G.sk=.92+vt()*.16,G.ph=vt()*6.28,G.gh=vt()*.95,G.ry=Math.PI-Math.atan2(G.x,14)*-1+(vt()-.5)*.2});let tt=(G,ot,St,Ct)=>{if(!St.length)return null;let Bt=bt[G].clone(),$t=new bn(Bt,ot,St.length),ae=new Float32Array(St.length*4),Ee=new Kt;return St.forEach((ge,Fe)=>{let en=ge.sk;v.compose(L.set(ge.x,ge.duduk&&G!=="kerusi"?-.12:0,ge.z),I.setFromEuler(q.set(0,Math.atan2(-ge.x,-7.5-ge.z)+(ge.ry-Math.PI)*.2,0)),new J(en,en,en)),$t.setMatrixAt(Fe,v),Ct&&$t.setColorAt(Fe,Ee.set(Ct(ge,Fe))),ae.set([ge.ph,G==="kerusi"?-9:ge.o,ge.duduk?1:0,G==="kerusi"?99:ge.gh],Fe*4)}),Bt.setAttribute("aP",new di(ae,4)),$t.frustumCulled=!1,Tt.add($t),$t},dt=G=>O.filter(ot=>G.includes(ot.j));tt("badan",wt,O,G=>G.b),tt("kaki",wt,O,()=>"#2b2f3a"),tt("kepala",wt,dt("rs"),G=>G.k),tt("rambut",wt,dt("r"),(G,ot)=>ot%9?"#1b1713":"#d5d7dd"),tt("songkok",wt,dt("s"),()=>"#15151b"),tt("tudung",wt,dt("t"),G=>G.td),tt("muka",wt,dt("t"),G=>G.k),tt("mata",xt,dt("rs"),()=>"#111"),tt("mataT",xt,dt("t"),()=>"#111"),tt("luar",Nt,dt("rs")),tt("luarT",Nt,dt("t")),tt("lengan",Zt,O,G=>G.k),tt("kerusi",wt,O.filter(G=>G.duduk),()=>"#d7262e"),tt("bendera",wt,O.filter((G,ot)=>!G.duduk&&ot%5===0),(G,ot)=>ot%3?Gt:Z),tt("telefon",xt,O.filter((G,ot)=>ot%9===4),()=>"#d8f2ff")}function ie(N,O,j){j=j||{};let z=j.duduk?.5:.85;j.duduk?it(.4,.16,.5,"#2b2f3a",0,.42,.22):(ut(.13,.13,.85,"#2b2f3a",-.14,0,0),ut(.13,.13,.85,"#2b2f3a",.14,0,0)),ut(.3,.36,.75,N,0,z,0),j.tanpaLengan||(ut(.09,.09,.55,N,-.4,z+.12,.12,-.5),ut(.09,.09,.55,N,.4,z+.12,.12,-.5)),j.td?(st(.33,j.td,0,z+1,-.03,1.15),st(.24,kt[O],0,z+1.02,.13)):(st(.27,kt[O],0,z+1,0,1.1),st(.275,j.rambut||"#1b1713",0,z+1.12,-.06,.8),j.panjang&&st(.29,j.rambut||"#1b1713",0,z+.92,-.12,1.2),j.songkok&&ut(.26,.28,.24,"#15151b",0,z+1.15,0)),K(.05,.06,.03,"#111",-.09,z+1,j.td?.36:.27),K(.05,.06,.03,"#111",.09,z+1,j.td?.36:.27)}function Vt(N){o=N,Gt=N.warna.u,Z=N.warna.c;let O=N.kaw,j=re(Gt)?"#111111":"#ffffff";Et&&(f.remove(Et),ne(Et),Tt=null),Et=new Se,f.add(Et),Dt=[],jt=[];let z=["#1b2050","#25205a","#1a1d3a"][O];f.background=new Kt(z),f.fog=new tr(f.background,46,95),pt(()=>{K(90,.3,74,O===0?"#3f7d46":O===1?"#5a5c6b":"#467a4c",0,-.3,-2),ft=5;for(let G=0;G<46;G++)K(1+vt()*1.6,.02,.5+vt(),O===1?"#6a6c7c":"#4b8f53",(vt()-.5)*46,0,(vt()-.5)*36);{Q(2,"#fff3c4",-24,27,-40);for(let G=0;G<50;G++)Q(.09+vt()*.08,"#ffffff",(vt()-.5)*90,14+vt()*26,-42)}}),pt(()=>{it(14,1.2,5,"#2b2f3a",0,0,-9.2),K(14,.5,.06,Gt,0,.35,-6.66);for(let G=0;G<14;G++)K(.5,.5,.08,G%2?Z:Gt,-6.5+G,.35,-6.65);K(13.8,.05,4.8,zt(Gt,.62),0,1.2,-9.2),[0,1,2].forEach(G=>it(1.5,.4*(3-G),.45,"#3a3f4d",7.9,0,-8+(G-1)*-0+G*.45)),it(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(G=>{it(.3,9,.3,"#9aa0aa",G,0,-11.2),it(.3,9,.3,"#9aa0aa",G,0,-6.9),it(.26,.26,4.4,"#9aa0aa",G,8.8,-9.05)}),it(13,.28,.28,"#9aa0aa",0,8.8,-11.2),it(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((G,ot)=>{it(.35,.4,.4,"#22252e",G,8.35,-6.85),Q(.17,["#ffe45c","#ff8a8a","#fff"][ot%3],G,8.35,-6.75)}),[-7.9,7.9].forEach(G=>{for(let ot=0;ot<3;ot++)it(1.35,1.25,1,"#1d2029",G,0+ot*1.3,-6.4-(G>0,0)),ut(.42,.42,.06,"#4a4f5e",G,.6+ot*1.3,-5.88,Math.PI/2),ut(.16,.16,.08,"#111",G,.6+ot*1.3,-5.85,Math.PI/2)}),It(11.2,4.7,0,3.75,-11.28,(G,ot,St)=>{let Ct=G.createLinearGradient(0,0,0,St);Ct.addColorStop(0,Gt),Ct.addColorStop(1,zt(Gt,.55)),G.fillStyle=Ct,G.fillRect(0,0,ot,St),G.save(),G.globalAlpha=.13,G.fillStyle="#fff";for(let ge=0;ge<24;ge+=2)G.beginPath(),G.moveTo(ot/2,St*1.05),G.arc(ot/2,St*1.05,ot,Math.PI+ge*Math.PI/24,Math.PI+(ge+1)*Math.PI/24),G.fill();G.restore(),G.fillStyle="#FFE45C",G.fillRect(0,St*.88,ot,St*.12);let Bt=(ge,Fe)=>Math.min(Fe,ot*1.4/Math.max(6,ge.length)),$t=N.tajuk.toUpperCase(),ae=N.sub.toUpperCase(),Ee=N.tempat.toUpperCase();Pt(G,$t,ot/2,St*.2,Bt($t,St*.17),j),Pt(G,ae,ot/2,St*.38,Bt(ae,St*.1),j==="#ffffff"?"#FFE45C":j),Pt(G,Ee,ot/2,St*.945,Bt(Ee,St*.062),"#111")})}),[[-4.4,"#ffffff",1,N.tudung>.2?{td:Gt}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:N.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:N.tudung>.2?"#f8fafc":null}]].forEach(([G,ot,St,Ct])=>pt(()=>{it(.75,.14,.7,"#3a3f4d",0,.3,0),it(.75,.9,.13,"#3a3f4d",0,.42,-.36),ie(ot,St,Object.assign({duduk:1},Ct))},G,1.25,-10,0)),pt(()=>{it(.95,1.02,.55,"#a9683a",0,0,0),it(1.1,.1,.7,"#7a4524",0,1.02,0),K(.55,.5,.04,"#FFE45C",0,.3,.29),ut(.02,.02,.4,"#22252e",0,1.1,.1),st(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ot=pt(()=>{ie(N.saya.baju,N.saya.kulit,{tanpaLengan:1,songkok:N.saya.songkok,td:N.saya.tudung,rambut:N.saya.rambut,panjang:N.saya.panjang}),K(.12,.12,.04,N.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ot.scale.setScalar(1.12),[-1,1].forEach(G=>{let ot=pt(()=>{ut(.09,.09,.5,N.saya.baju,0,-.5,0),st(.1,kt[0],0,-.55,0)},.33*G,1.52,0,0,Ot);ot.userData.s=G,Dt.push(ot)}),[-5,-1.7,1.7,5].forEach((G,ot)=>{let St=new qi(1.7,11,18,1,!0);St.translate(0,-5.5,0);let Ct=new he(St,new me({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][ot],transparent:!0,opacity:.1,depthWrite:!1,side:Ke,blending:Ki,fog:!1}));Ct.position.set(G,8.4,-6.8),Ct.userData.i=ot,Et.add(Ct),jt.push(Ct)}),pt(()=>{let G=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];G.forEach(([St,Ct])=>ut(.07,.07,5,"#d8dbe2",St,0,Ct));let ot=(St,Ct)=>{for(let Bt=0;Bt<=12;Bt++){let $t=Bt/12,ae=4.95-Math.sin($t*Math.PI)*1;Q(.11,["#ffe9a0","#ffd24d","#fff6d8"][Bt%3],St[0]+(Ct[0]-St[0])*$t,ae,St[1]+(Ct[1]-St[1])*$t)}};ot(G[0],G[1]),ot(G[1],G[2]),ot(G[3],G[4]),ot(G[4],G[5]),ot(G[2],G[5]),[-9.6,9.6].forEach((St,Ct)=>[-1.2,0,1.2].forEach((Bt,$t)=>{Math.abs(St+Bt)<8.6||(ut(.04,.04,4,"#d9b13b",St+Bt,0,-9.5),it(.85,1.7,.05,$t%2?Z:Gt,St+Bt+.45,2.2,-9.5))}))});let lt=(G,ot,St,Ct,Bt,$t)=>pt(()=>{it(2.9,.95,.95,"#c98a4b",0,0,.3),K(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(ae=>ut(.05,.05,2.5,"#d8dbe2",ae,0,-.6));for(let ae=0;ae<6;ae++)K(.5,.1,2.1,ae%2?"#ffffff":Bt,-1.25+ae*.5,2.45,.1);at(2.4,.07,.08,"#fff6d8",0,2.3,.4),$t(),ie(Bt,1,{td:Ct==="BURGER"?null:"#f1d9a8"}),It(2.6,.55,0,2.95,.75,(ae,Ee,ge)=>{ae.fillStyle="#111",ae.fillRect(0,0,Ee,ge),Pt(ae,Ct,Ee/2,ge/2+2,ge*.6,"#FFE45C")})},G,0,ot,St),tt=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((G,ot)=>{ut(.17,.15,.42,G,-.95+ot*.6,1.02,.4)}),dt=()=>{it(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(G=>{ut(.13,.15,.14,"#e0a458",G,1.1,.35)}),ut(.08,.08,.3,"#d7262e",.5,1,.35),ut(.08,.08,.3,"#F2B705",.75,1,.35)};lt(-14,1,1.25,"AIR BALANG","#137a55",tt),lt(14,0,-1.25,"BURGER","#d7262e",dt),lt(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{ut(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let G=0;G<5;G++)K(.4,.09,.1,"#a77a5a",.6,1+G*.05,.2+G*.08)}),O===1&&(lt(14.3,5,-1.35,"APAM BALIK","#F2B705",dt),lt(-14.6,11,1.45,"NASI LEMAK","#e07a5f",tt),lt(14.6,10,-1.45,"ABC","#7B4FD0",tt)),pt(()=>{if(ft=21,O===0){let G=(ot,St,Ct)=>{[-1.4,1.4].forEach(Bt=>[-1,1].forEach($t=>it(.2,.9,.2,"#5f3319",ot+Bt*Ct,0,St+$t*Ct))),it(3.8*Ct,1.9*Ct,2.8*Ct,"#9a6237",ot,.9,St),it(4.7*Ct,.25,2.2*Ct,"#6d2a20",ot,.9+2.2*Ct,St+.9*Ct,0,.55),it(4.7*Ct,.25,2.2*Ct,"#6d2a20",ot,.9+2.2*Ct,St-.9*Ct,0,-.55),at(.7,.8,.06,"#ffd977",ot-1*Ct,1.6,St+1.42*Ct),at(.7,.8,.06,"#ffd977",ot+1*Ct,1.6,St+1.42*Ct)};G(-17,-15,1.2),G(17,-16,1.3),G(-24,-8,1.1),G(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([ot,St,Ct])=>{ut(.14,.24,Ct,"#7a5634",ot,0,St,0,.05);for(let Bt=0;Bt<7;Bt++){let $t=Bt*.9;it(2,.09,.42,Bt%2?"#2f8f4e":"#267a42",ot-.15+Math.cos($t)*.9,Ct-.1,St+Math.sin($t)*.9,-$t,0,-.35)}})}if(O===1){let G=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let ot=0;ot<14;ot++){let St=-27.5+ot*4.2,Ct=-17;it(4,6.4,3,G[ot%6],St,0,Ct),K(3.4,2,.1,"#3a4a63",St,.2,Ct+1.52),at(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][ot%4],St,2.5,Ct+1.55),[-1.1,0,1.1].forEach(Bt=>(vt()<.6?at:K)(.7,1.2,.08,"#ffd977",St+Bt,4,Ct+1.53))}}O===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([G,ot,St],Ct)=>{it(7,St,4,["#5b6a94","#6f7fae","#4f5d86"][Ct%3],G,0,ot);for(let $t=1.4;$t<St-1;$t+=1.6){K(7,.12,.3,"#8f9cc4",G,$t-.35,ot+2.1);for(let ae=-2.8;ae<=2.8;ae+=1.12)vt()<.62&&at(.62,.75,.06,vt()<.3?"#cfe8ff":"#ffd977",G+ae,$t,ot+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([G,ot,St])=>{it(2.9,.7,1.5,St,G,.3,ot),it(1.6,.6,1.35,"#9fd4ee",G-.1,1,ot),[-.9,.9].forEach(Ct=>ut(.32,.32,1.6,"#15151b",G+Ct,.02,ot,Math.PI/2))})}),Rt(O);{let ot=new We(.2,.13),St=new me({side:Ke});qt=new bn(ot,St,420);let Ct=new Float32Array(420*4),Bt=new Kt;for(let $t=0;$t<420;$t++)v.compose(L.set((vt()-.5)*20,0,-7+vt()*13),I.setFromEuler(q.set(vt()*6,vt()*6,0)),Y),qt.setMatrixAt($t,v),qt.setColorAt($t,Bt.set(["#FFE45C",Gt,"#ffffff","#7ce0ff"][$t%4])),Ct.set([vt()*6.28,vt(),0,0],$t*4);ot.setAttribute("aP",new di(Ct,4)),St.onBeforeCompile=$t=>{$t.uniforms.uT=At.uT,$t.vertexShader=$t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},qt.frustumCulled=!1,qt.visible=!1,Et.add(qt)}}let Xt=0,H=0,M=[];function $(N){let O=d.aspect<1,j=O?.62:1;if(N===2)return{p:new J(O?1.7:2.6,O?5:4.1,O?-11.1:-10.9),q:new J(O?-.4:-1.2,.6,O?2:2.5),f:O?62:48};let z=N?new J(0,3.3,-9):new J(0,O?1.2:2.2,-2.5),lt=(N?new J(.2,.17,1):new J(O?.42:.5,O?.72:.5,1)).normalize(),tt=d.clone(),dt=N?[[-7*j,.6,-9],[7*j,.6,-9],[-6.6*j,6.8,-11],[6.6*j,6.8,-11]]:[[-13*j,0,-7],[13*j,0,-7],[-11*j,0,12],[11*j,0,12],[-7*j,8.9,-11],[7*j,8.9,-11]];tt.fov=34,tt.updateProjectionMatrix();let G=5,ot=74;for(let St=0;St<22;St++){let Ct=(G+ot)/2;tt.position.copy(z).addScaledVector(lt,Ct),tt.lookAt(z),tt.updateMatrixWorld(),dt.every(([Bt,$t,ae])=>(L.set(Bt,$t,ae).project(tt),Math.abs(L.x)<.97&&Math.abs(L.y)<(N?.8:.9)))?ot=Ct:G=Ct}return{p:z.clone().addScaledVector(lt,ot),q:z,f:34}}function ct(N,O){H=N;let j=++Xt,z=$(N),lt=d.position.clone(),tt=p.target.clone(),dt=d.fov,G=St=>{d.position.lerpVectors(lt,z.p,St),p.target.lerpVectors(tt,z.q,St),d.fov=dt+(z.f-dt)*St,d.updateProjectionMatrix(),d.lookAt(p.target)};if(i.pandang(N),O||n||N===2||dt>40){G(1),p.enabled=!0,p.update(),y();return}p.enabled=!1;let ot=0;M.push(St=>{if(j!==Xt)return!0;ot=ot||St;let Ct=Math.min(1,(St-ot)/1100);if(G(Ct<.5?4*Ct*Ct*Ct:1-Math.pow(-2*Ct+2,3)/2),Ct>=1)return p.enabled=!0,p.update(),!0}),y()}let x=!1,U=[],V=0,S=.08,T=0,F=0,E=-1,u={fps:0};function y(){!x&&!s&&(x=!0,requestAnimationFrame(w))}function w(N){if(x=!1,s)return;let O=N-V;if(V=N,O>0&&O<400){if(U.push(O),U.length>=30){let tt=1e3*U.length/U.reduce((dt,G)=>dt+G,0);if(U=[],u.fps=Math.round(tt),tt<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(tt<28&&h<=1&&a>240&&o)a=240,Rt(o.kaw);else if(tt<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(u.fps),s))return}else r=0}}else U=[];let j=Math.min(.05,O/1e3||0);At.uT.value+=n?0:j;let z=At.uT.value;At.uSorak.value+=(S-At.uSorak.value)*Math.min(1,j*5),At.uHadir.value+=Math.sign(T-At.uHadir.value)*Math.min(Math.abs(T-At.uHadir.value),j*.42),n&&(At.uSorak.value=S,At.uHadir.value=T),At.uHadir.value!==E&&(E=At.uHadir.value,i.hadir(E)),Ot&&(Ot.rotation.y=Math.sin(z*.9)*.28*F,Ot.position.y=1.25+Math.abs(Math.sin(z*4))*.04*F,Dt.forEach(tt=>{let dt=tt.userData.s;tt.rotation.z=dt*(.25+F*(dt>0?1.9+Math.sin(z*5)*.55:.55+Math.sin(z*3.1)*.4)),tt.rotation.x=-.5-F*.35})),jt.forEach(tt=>{tt.rotation.z=Math.sin(z*.7+tt.userData.i*1.7)*.4,tt.rotation.x=-.55+Math.sin(z*.5+tt.userData.i)*.25,tt.material.opacity=(.07+At.uSorak.value*.09)*(H===2?.35:1)});let lt=M;M=[],M=lt.filter(tt=>tt(N)!==!0).concat(M),l.render(f,d),(!document.hidden&&!n||M.length)&&y()}p.addEventListener("change",y),document.addEventListener("visibilitychange",y),t.addEventListener("webglcontextlost",N=>{N.preventDefault(),!s&&i.hilang&&i.hilang()});function b(){let N=e.getBoundingClientRect();s||!N.width||!N.height||(l.setSize(N.width,N.height,!1),d.aspect=N.width/N.height,d.updateProjectionMatrix(),ct(H,!0))}let k=0,et=new ResizeObserver(()=>{cancelAnimationFrame(k),k=requestAnimationFrame(b)});et.observe(e),b();function mt(N){N.hadir!==void 0&&(T=N.hadir),N.kini!==void 0&&(At.uHadir.value=N.kini),N.sorak!==void 0&&(S=N.sorak),N.cakap!==void 0&&(F=N.cakap),N.konfeti!==void 0&&qt&&(qt.visible=N.konfeti&&!n),y()}return Object.assign(u,{pasang:N=>{Vt(N),y()},kamera:ct,suasana:mt,keadaan:()=>({hadir:At.uHadir.value,sorak:At.uSorak.value,tuju:S,sudut:H,konfeti:!!(qt&&qt.visible),bil:Tt?Tt.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(k),et.disconnect(),p.dispose(),document.removeEventListener("visibilitychange",y),Et&&ne(Et),[C,B,P,wt,Nt,Zt,xt,_].forEach(N=>N.dispose()),Object.values(bt).forEach(N=>N.dispose()),l.dispose()}})}var tf="#111111";function ef(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new sn,h=new Le(34,1,.1,300),f=new rn(16777215,14203274,2);c.add(f);let d=new Ze(16773320,1.7);d.position.set(7,12,9),c.add(d);let p=new Ze(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Ye(new Uint8Array([120,195,255]),3,1,tn);m.needsUpdate=!0;let A=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:tf,side:Re}),_=new me({vertexColors:!0}),C=null,B=.05,P=new pe,W=new Ne,D=new je,v=new J,I=new J(1,1,1);function q(E,u){let y=new Kt(u),w=E.attributes.position.count,b=new Float32Array(w*3);for(let k=0;k<w;k++)b[k*3]=y.r,b[k*3+1]=y.g,b[k*3+2]=y.b;return E.setAttribute("color",new Ge(b,3)),E}function L(E,u,y,w,b,k,et,mt,N,O){P.compose(v.set(w,b,k),W.setFromEuler(D.set(mt||0,et||0,N||0)),I),E.applyMatrix4(P),q(E,y),(O?C.n:C.g).push(E),u&&(u.applyMatrix4(P),C.h.push(u))}let Y=(E,u,y,w,b,k,et,mt,N,O)=>L(new oe(E,u,y),new oe(E+B*2,u+B*2,y+B*2),w,b,k+u/2,et,mt,N,O),nt=(E,u,y,w,b,k,et,mt)=>L(new oe(E,u,y),null,w,b,k+u/2,et,mt),X=(E,u,y,w,b,k,et,mt)=>L(new oe(E,u,y),null,w,b,k+u/2,et,mt,0,0,1),it=(E,u,y,w,b)=>L(new Te(E,8,6),null,u,y,w,b,0,0,0,1),K=(E,u,y,w,b,k,et,mt,N,O)=>L(new Ce(E,u,y,O||12),new Ce(E+B,u+B,y+B*2,O||12),w,b,k+y/2,et,0,mt,N),at=(E,u,y,w,b,k)=>{let et=new Te(E,14,10),mt=new Te(E+B,14,10);k&&(et.scale(1,k,1),mt.scale(1,k,1)),L(et,mt,u,y,w,b)};function Q(E,u,y,w,b,k){let et=C;C={g:[],h:[],n:[],t:[]},E();let mt=new Se;return[["g",A],["h",g],["n",_]].forEach(([N,O])=>{C[N].length&&mt.add(new he(Xe(C[N]),O))}),C.t.forEach(N=>mt.add(N)),mt.position.set(u||0,y||0,w||0),mt.rotation.y=b||0,(k||kt).add(mt),C=et,mt}function ut(E,u,y,w,b,k,et){let mt=document.createElement("canvas"),N=110;mt.width=Math.round(E*N),mt.height=Math.round(u*N),k(mt.getContext("2d"),mt.width,mt.height);let O=new gn(mt);O.colorSpace=Be,O.anisotropy=4;let j=new he(new We(E,u),new me({map:O}));j.position.set(y,w,b),j.rotation.y=et||0,C.t.push(j)}let st=(E,u,y,w,b,k)=>{E.fillStyle=k,E.font=`800 ${b}px PJS, sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(u,y,w)},pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],It=7,Pt=()=>(It=It*16807%2147483647)/2147483647,kt;function ft(E,u,y){y=y||{};let w=y.duduk?.5:.85;y.duduk?Y(.4,.16,.5,"#2b2f3a",0,.42,.22):(K(.13,.13,.85,"#2b2f3a",-.14,0,0),K(.13,.13,.85,"#2b2f3a",.14,0,0)),K(.3,.36,.75,E,0,w,0),y.tanpaLengan||(K(.09,.09,.55,E,-.4,w+.12,.12,-.5),K(.09,.09,.55,E,.4,w+.12,.12,-.5)),y.td?(at(.33,y.td,0,w+1,-.03,1.15),at(.24,pt[u],0,w+1.02,.13)):(at(.27,pt[u],0,w+1,0,1.1),at(.275,"#1b1713",0,w+1.12,-.06,.8),y.songkok&&K(.26,.28,.24,"#15151b",0,w+1.15,0)),nt(.05,.06,.03,"#111",-.09,w+1,y.td?.36:.27),nt(.05,.06,.03,"#111",.09,w+1,y.td?.36:.27)}let vt=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function At(E,u,y){let w=new wi;for(let b=0;b<=E*2;b++){let k=b*Math.PI/E,et=b%2?y:u;w[b?"lineTo":"moveTo"](Math.sin(k)*et,Math.cos(k)*et)}return w}function Ut(E,u,y,w){let b={depth:u,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},k=new Ei(E,b);k.translate(0,0,w),k.deleteAttribute("uv");let et=k.index?k.toNonIndexed():k;q(et,y),C.g.push(et)}function wt(E){let u=vt[E],y=new Se,w=C;C={g:[],h:[],n:[],t:[]};let b=(j,z,lt,tt,dt)=>{let G=new Ei(At(j,z,lt),{depth:tt,bevelEnabled:!1});return G.translate(0,0,dt),G};if(Ut(At(u.n,u.r,u.r*.62),.1,u.w,-.05),E>=1&&Ut(At(u.n,u.r*.8,u.r*.5),.1,u.w2,.06),E>=3){let j=At(24,u.r*1.28,u.r*.9);Ut(j,.05,"#ffe9a0",-.12)}let k=new Ce(u.r*.42,u.r*.42,.34,28).toNonIndexed();k.rotateX(Math.PI/2),k.deleteAttribute("uv"),q(k,u.w),C.g.push(k);let et=new Ce(u.r*.33,u.r*.33,.4,28).toNonIndexed();et.rotateX(Math.PI/2),et.deleteAttribute("uv"),q(et,u.b),C.g.push(et),Ut(At(5,u.r*.22,u.r*.1),.05,"#fff",.2);let mt=new he(Xe(C.g),A),N=E>=3?u.r*1.36:u.r*1.09,O=new he(b(E>=3?24:u.n,N,N*(E>=3?.72:.65),.1,E>=3?-.16:-.09),Nt);return y.add(mt,O),C=w,y}let Nt=new me({color:tf,side:Re}),Zt,xt=[],Ft=[],Qt,ht,Mt=[],bt=null,Et=[],Tt=0;function Ot(E,u){let y=u.jan;Tt=E,kt&&(c.remove(kt),kt.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&![A,g,_,Nt].includes(O.material)&&O.material.dispose(),O.isInstancedMesh&&O.dispose()})),kt=new Se,c.add(kt),Mt=[],xt=[],Ft=[],Et=[],c.background=new Kt("#7a1326"),It=9,Q(()=>{nt(24,.3,30,"#e9dcc0",0,-.3,0);for(let O=0;O<12;O++)for(let j=0;j<15;j++)(O+j)%2&&nt(2,.01,2,"#dccba6",-11+O*2,0,-14+j*2);Y(3,.04,20,"#F2B705",0,0,5),nt(2.4,.05,20,"#C8102E",0,.001,5),Y(11,.35,5,"#8f1d2c",0,0,-8),Y(9.6,.35,4.2,"#a92338",0,.35,-8.4),nt(9.4,.04,.1,"#F2C230",0,.62,-6.28),nt(10.8,.04,.1,"#F2C230",0,.27,-5.48),Y(24,9,.4,"#f4ecda",0,0,-11.2);for(let O=0;O<15;O++)K(.42,.42,7.2,O%2?"#F2C230":"#f7d25a",-5.6+O*.8,.7,-10.8);for(let O=0;O<9;O++)at(.85,"#E0A90E",-5.6+O*1.4,7.9,-10.6,.55);Y(12.4,.5,.9,"#C8102E",0,8,-10.6),nt(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(O=>[-9,-3.5,2,7.5].forEach(j=>{K(.42,.5,8.4,"#fffaf0",O,0,j),Y(1.3,.4,1.3,"#F2C230",O,0,j),Y(1.3,.35,1.3,"#F2C230",O,8.2,j)})),[-1,1].forEach(O=>{K(.32,.22,.6,"#c8573a",O*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([j,z,lt])=>at(lt,j?"#ff9ab0":"#fff",O*4.3+j,z,-7.4))})}),[2.5,-4].forEach(O=>Q(()=>{K(.04,.04,1.4,"#d9b13b",0,.3,0),K(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let j=0;j<10;j++){let z=j*Math.PI/5;it(.16,"#fff6c9",Math.cos(z)*1.2,.5,Math.sin(z)*1.2)}},0,7,O));let w=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],b=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(O=>{for(let j=0;j<5;j++)for(let z=0;z<2;z++){let lt=O*(3.1+z*1.5),tt=-2.2+j*1.9,dt=Math.floor(Pt()*9),G=Q(()=>{Y(.75,.12,.7,"#8f1d2c",0,.3,0),Y(.75,.85,.12,"#8f1d2c",0,.42,-.36),ft(w[(dt+j)%6],dt%4,{duduk:1,tanpaLengan:1,td:(dt+z)%2?b[dt%4]:null,songkok:!((dt+z)%2)&&dt%3<2})},lt,0,tt,-O*.75+Math.PI),ot=[-1,1].map(St=>{let Ct=Q(()=>{K(.08,.08,.5,w[(dt+j)%6],0,-.25,.22,-1.1),at(.1,pt[dt%4],0,.12,.5)},.28*St,1.05,.12,0,G);return Ct.userData.q=St,Ct.userData.f=Pt()*6,Ct});Mt.push(...ot)}}),Q(()=>{K(.35,.5,1.1,"#7a4524",0,0,0),K(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),Y(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(O=>[-1,1].forEach(j=>at(.09,"#F2C230",O*.48,1.28,j*.48)))},0,.7,-8.2),Zt=new Se,kt.add(Zt);let k=y?"#1f3a93":"#22252e";Q(()=>{K(.3,.36,.75,k,0,.85,0),y?K(.36,.46,.85,k,0,.06,0):(K(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(j=>at(.035,"#F2C230",0,1.2+j*.15,.34))),u.tudung?(at(.33,"#F2C230",0,1.85,-.03,1.15),at(.24,pt[u.kulit||0],0,1.87,.13)):(at(.27,pt[u.kulit||0],0,1.85,0,1.1),at(.275,u.rambut||"#1b1713",0,1.97,-.06,.8),u.panjang&&at(.29,u.rambut||"#1b1713",0,1.77,-.12,1.2),u.songkok&&K(.26,.28,.24,"#15151b",0,2,0));let O=u.tudung?.36:.27;nt(.05,.06,.03,"#111",-.09,1.85,O),nt(.05,.06,.03,"#111",.09,1.85,O);{let j=new Pn(.065,.016,6,10,Math.PI);j.rotateZ(Math.PI),L(j,null,"#7a2a20",0,1.75,O-.005)}},0,0,0,0,Zt),y||[-1,1].forEach(O=>{let j=Q(()=>K(.13,.13,.8,"#22252e",0,-.8,0),.15*O,.82,0,0,Zt);j.userData.q=O,xt.push(j)}),[-1,1].forEach(O=>{let j=Q(()=>{K(.09,.1,.55,k,0,-.55,0),at(.1,pt[u.kulit||0],0,-.6,0)},.37*O,1.5,0,0,Zt);j.userData.q=O,Ft.push(j)});let et=Q(()=>{[[.4,.2,["#2a4fc0","#F2C230","#F2C230","#F2C230"][E]],[.405,.05,E?"#C8102E":"#ffffff"]].forEach(([j,z,lt])=>{let tt=new Ce(j,j,z,28,1,!1);tt.scale(1.5,1,1),L(tt,null,lt,0,1.24,0,0,0,.86)})},0,0,0,0,Zt);et.visible=!1,Zt.userData.sel=et,Qt=wt(E),kt.add(Qt),ht=new Se;for(let O=0;O<14;O++){let j=new We(.16,9);j.translate(0,4.9,0);let z=new he(j,new me({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Ke,blending:Ki}));z.rotation.z=O*Math.PI/7,ht.add(z)}ht.visible=!1,kt.add(ht);let mt=[90,160,260,420][E];bt=new bn(new We(.2,.13),new me({side:Ke}),mt),bt.userData.d=[...Array(mt)].map(()=>(()=>{let O=(Pt()-.5)*13;return[O,Pt()*9,Math.abs(O)<1.5?-10+Pt()*3:-10+Pt()*8,Pt()*6.28,.8+Pt()]})());let N=new Kt;for(let O=0;O<mt;O++)bt.setColorAt(O,N.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][O%4]));bt.visible=!1,bt.frustumCulled=!1,kt.add(bt)}let Dt=E=>(E=Math.max(0,Math.min(1,E)),E*E*(3-2*E)),jt=E=>E<=0?0:E>=1?1:1+2.4*Math.pow(E-1,3)+1.4*Math.pow(E-1,2),qt=2.4,Gt=4.8,Z=6.1,re=0,zt=!1,ne=new J,Rt=new J;function ie(E,u,y){h.position.copy(E),h.fov=y,h.updateProjectionMatrix(),h.lookAt(u)}function Vt(E,u){let y=h.aspect<1,w=Dt(E/qt),b=9-w*15.4,k=b>-5.6?0:b>-6.4?.35:.7,et=E<qt?1:0;Zt.position.set(0,k+et*Math.abs(Math.sin(E*9))*.05,b),Zt.rotation.y=Math.PI+Dt((E-Gt+.5)/.5)*Math.PI,xt.forEach(G=>{G.rotation.x=et*Math.sin(E*9)*.6*G.userData.q});let mt=Dt((E-3.6)/.5)*(1-Dt((E-4.4)/.4)),N=E>5?Math.sin(Math.min(1,(E-5)/.3)*Math.PI/2):0;Ft.forEach(G=>{G.rotation.x=-et*Math.sin(E*9)*.5*G.userData.q-mt*1.2,G.rotation.z=G.userData.q*(.15+(G.userData.q>0?N*(2.5+Math.sin(u*8)*.25):0))});let O=Dt((E-qt)/.7),j=Dt((E-3.75)/.55),z=ne.set(.2,1.25,.42).applyAxisAngle(v.set(0,1,0),Zt.rotation.y).add(Zt.position);Qt.position.set(0,2.2+O*1.35,-8.2).lerp(z,j);let lt=(.42+O*.5)*(1-j)+.24*j;Qt.scale.setScalar(lt),Qt.rotation.set((1-O)*-1.2,O*(1-j)*(u*3.4)+j*Zt.rotation.y,0),ht.visible=E>qt+.2&&E<4.1,ht.position.copy(Qt.position).z-=.3,ht.rotation.z=u*.5,ht.scale.setScalar(Dt((E-qt-.2)/.5)*(1-Dt((E-3.7)/.4))),Zt.userData.sel.visible=E>4.15,Zt.userData.sel.scale.setScalar(Math.max(.01,jt((E-4.15)/.4)));let tt=E>4.6?1:0;Mt.forEach(G=>{G.rotation.y=-G.userData.q*(tt?.32+.3*Math.abs(Math.sin(u*11+G.userData.f)):.1)}),bt.visible=E>4.9,bt.visible&&(bt.userData.d.forEach((G,ot)=>{let St=((G[1]-(E-Z)*G[4]*1.4)%9+9)%9;P.compose(v.set(G[0]+Math.sin(u*1.5+G[3])*.3,St,G[2]),W.setFromEuler(D.set(u*2+G[3],u*1.4+G[3],0)),I),bt.setMatrixAt(ot,P)}),bt.instanceMatrix.needsUpdate=!0);let dt=y?1.25:1;if(E<qt){let G=Dt(E/qt);ie(ne.set(2.4-G*1.2,3.1+G*.5,b+6.2*dt),Rt.set(0,1.7+G*.7,b-5),44)}else if(E<4.05){let G=Dt((E-qt)/1.4);ie(ne.set(-1.6+G*.9,3.4,-8.2+(4.4-G*.9)*dt),Rt.set(0,3.2,-8.2),40)}else if(E<4.95){let G=Dt((E-4.05)/.9);ie(ne.set((1-G)*1.7,2.75,-6.4+4.6*dt),Rt.set(0,2,-6.4),38)}else if(E<Z){let G=Dt((E-4.95)/1.2);ie(ne.set(-2.3+G*.5,3.7,-9.7),Rt.set(.5,1.3,-1.5),y?58:46)}else{let G=Dt((E-Z)/1.4);ie(ne.set((1-G)*-.9,2.5,-6.4+(5.6+G*.5)*dt),Rt.set(0,y?1.45:1.35,-6.4),38)}}let Xt=!1,H=0,M=[],$=!1,ct=!1,x={fps:0};function U(){!Xt&&!s&&$&&(Xt=!0,requestAnimationFrame(V))}function V(E){if(Xt=!1,s)return;let u=E-H;if(H=E,u>0&&u<400){if(M.push(u),M.length>=24){let y=1e3*M.length/M.reduce((w,b)=>w+b,0);if(M=[],x.fps=Math.round(y),y<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(y<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(x.fps),s))return}else r=0}}else M=[];re+=Math.min(.05,Math.max(0,u/1e3)),S(),!s&&!document.hidden&&!(n&&zt)&&U()}function S(){Vt(re,re),a.render(c,h),re>4.6&&!ct&&(ct=!0,i.tepuk&&i.tepuk()),re>=Z&&!zt&&(zt=!0,i.kad())}function T(){let E=e.getBoundingClientRect();s||!E.width||!E.height||(a.setSize(E.width,E.height,!1),h.aspect=E.width/E.height,h.updateProjectionMatrix(),$&&(Vt(re,re),a.render(c,h)))}let F=new ResizeObserver(T);return F.observe(e),T(),document.addEventListener("visibilitychange",U),t.addEventListener("webglcontextlost",E=>{E.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(x,{pasang:E=>{Ot(E.tahap,E.saya),re=n?Z:0,zt=ct=!1,$=!0,H=0,U()},langkau:()=>{re<Z&&(re=Z,U())},ke:E=>{re=E,U()},masa:()=>re,mati:()=>{s=!0,F.disconnect(),document.removeEventListener("visibilitychange",U),kt&&kt.traverse(E=>{E.geometry&&E.geometry.dispose(),E.material&&E.material.dispose(),E.isInstancedMesh&&E.dispose()}),[A,g,_,Nt,m].forEach(E=>E.dispose()),a.dispose()}})}var X_="#111111";function nf(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new sn,h=new Le(34,1,.1,300),f=new rn(16777215,14203274,2);c.add(f);let d=new Ze(16773320,1.7);d.position.set(7,12,9),c.add(d);let p=new Ze(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Ye(new Uint8Array([120,195,255]),3,1,tn);m.needsUpdate=!0;let A=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:X_,side:Re}),_=new me({vertexColors:!0}),C=null,B=.05,P=new pe,W=new Ne,D=new je,v=new J,I=new J(1,1,1);function q(x,U){let V=new Kt(U),S=x.attributes.position.count,T=new Float32Array(S*3);for(let F=0;F<S;F++)T[F*3]=V.r,T[F*3+1]=V.g,T[F*3+2]=V.b;return x.setAttribute("color",new Ge(T,3)),x}function L(x,U,V,S,T,F,E,u,y,w){P.compose(v.set(S,T,F),W.setFromEuler(D.set(u||0,E||0,y||0)),I),x.applyMatrix4(P),q(x,V),(w?C.n:C.g).push(x),U&&(U.applyMatrix4(P),C.h.push(U))}let Y=(x,U,V,S,T,F,E,u,y,w)=>L(new oe(x,U,V),new oe(x+B*2,U+B*2,V+B*2),S,T,F+U/2,E,u,y,w),nt=(x,U,V,S,T,F,E,u)=>L(new oe(x,U,V),null,S,T,F+U/2,E,u),X=(x,U,V,S,T,F,E,u)=>L(new oe(x,U,V),null,S,T,F+U/2,E,u,0,0,1),it=(x,U,V,S,T)=>L(new Te(x,8,6),null,U,V,S,T,0,0,0,1),K=(x,U,V,S,T,F,E,u,y,w)=>L(new Ce(x,U,V,w||12),new Ce(x+B,U+B,V+B*2,w||12),S,T,F+V/2,E,0,u,y),at=(x,U,V,S,T,F)=>{let E=new Te(x,14,10),u=new Te(x+B,14,10);F&&(E.scale(1,F,1),u.scale(1,F,1)),L(E,u,U,V,S,T)};function Q(x,U,V,S,T,F){let E=C;C={g:[],h:[],n:[],t:[]},x();let u=new Se;return[["g",A],["h",g],["n",_]].forEach(([y,w])=>{C[y].length&&u.add(new he(Xe(C[y]),w))}),C.t.forEach(y=>u.add(y)),u.position.set(U||0,V||0,S||0),u.rotation.y=T||0,(F||kt).add(u),C=E,u}function ut(x,U,V,S,T,F,E){let u=document.createElement("canvas"),y=110;u.width=Math.round(x*y),u.height=Math.round(U*y),F(u.getContext("2d"),u.width,u.height);let w=new gn(u);w.colorSpace=Be,w.anisotropy=4;let b=new he(new We(x,U),new me({map:w}));b.position.set(V,S,T),b.rotation.y=E||0,C.t.push(b)}let st=(x,U,V,S,T,F)=>{x.fillStyle=F,x.font=`800 ${T}px PJS, sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(U,V,S)},pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],It=7,Pt=()=>(It=It*16807%2147483647)/2147483647,kt;function ft(x,U,V){V=V||{};let S=V.duduk?.5:.85;V.duduk?Y(.4,.16,.5,"#2b2f3a",0,.42,.22):(K(.13,.13,.85,"#2b2f3a",-.14,0,0),K(.13,.13,.85,"#2b2f3a",.14,0,0)),K(.3,.36,.75,x,0,S,0),V.tanpaLengan||(K(.09,.09,.55,x,-.4,S+.12,.12,-.5),K(.09,.09,.55,x,.4,S+.12,.12,-.5)),V.td?(at(.33,V.td,0,S+1,-.03,1.15),at(.24,pt[U],0,S+1.02,.13)):(at(.27,pt[U],0,S+1,0,1.1),at(.275,"#1b1713",0,S+1.12,-.06,.8),V.songkok&&K(.26,.28,.24,"#15151b",0,S+1.15,0)),nt(.05,.06,.03,"#111",-.09,S+1,V.td?.36:.27),nt(.05,.06,.03,"#111",.09,S+1,V.td?.36:.27)}let vt=[],At,Ut=[],wt=null,Nt="ketua",Zt=-1;function xt(x,U){let V=new Se;kt.add(V);let S=x.jan,T=pt[x.kulit||0];Q(()=>{K(.3,.36,.75,U,0,.85,0),S?K(.36,.46,.85,U,0,.06,0):(K(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(y=>at(.035,"#F2C230",0,1.2+y*.15,.34))),x.tudung?(at(.33,x.tudung===!0?"#F2C230":x.tudung,0,1.85,-.03,1.15),at(.24,T,0,1.87,.13)):(at(.27,T,0,1.85,0,1.1),at(.275,x.rambut||"#1b1713",0,1.97,-.06,.8),x.panjang&&at(.29,x.rambut||"#1b1713",0,1.77,-.12,1.2),x.songkok&&K(.26,.28,.24,"#15151b",0,2,0));let u=x.tudung?.36:.27;nt(.05,.06,.03,"#111",-.09,1.85,u),nt(.05,.06,.03,"#111",.09,1.85,u);{let y=new Pn(.06,.015,6,10,Math.PI);y.rotateZ(Math.PI),L(y,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,V);let F=S?[]:[-1,1].map(u=>{let y=Q(()=>K(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,V);return y.userData.q=u,y}),E=[-1,1].map(u=>{let y=Q(()=>{K(.09,.1,.55,U,0,-.55,0),at(.1,T,0,-.6,0)},.37*u,1.5,0,0,V);return y.userData.q=u,y});return{G:V,kaki:F,tgn:E}}function Ft(x,U,V,S,T){let F=Q(()=>{Y(.75,.12,.7,"#8f1d2c",0,.3,0),Y(.75,.85,.12,"#8f1d2c",0,.42,-.36),ft(U,x.kulit||0,{duduk:1,tanpaLengan:1,td:x.tudung?x.tudung===!0?"#F2C230":x.tudung:null,songkok:x.songkok})},V,0,S,T);return[-1,1].forEach(E=>{let u=Q(()=>{K(.08,.08,.5,U,0,-.25,.22,-1.1),at(.1,pt[x.kulit||0],0,.12,.5)},.28*E,1.05,.12,0,F);u.userData.q=E,u.userData.f=Pt()*6,Ut.push(u)}),F}function Qt(x){Nt=x.cara,kt&&(c.remove(kt),kt.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&![A,g,_].includes(b.material)&&b.material.dispose(),b.isInstancedMesh&&b.dispose()})),kt=new Se,c.add(kt),Ut=[],vt=[],At=null,c.background=new Kt(x.w2).multiplyScalar(.55),It=11;let U=x.w1,V=x.w2;Q(()=>{nt(24,.3,30,"#e9dcc0",0,-.3,0);for(let b=0;b<12;b++)for(let k=0;k<15;k++)(b+k)%2&&nt(2,.01,2,"#dccba6",-11+b*2,0,-14+k*2);Y(3,.04,20,"#F2B705",0,0,5),nt(2.4,.05,20,V,0,.001,5),Y(12,.35,5,V,0,0,-8.6),Y(9.6,.35,4.2,V,0,.35,-9),nt(9.4,.04,.1,"#F2C230",0,.62,-6.88),nt(11.8,.04,.1,"#F2C230",0,.27,-6.08),Y(24,9,.4,"#f4ecda",0,0,-11.6);for(let b=0;b<15;b++)K(.42,.42,7.2,U,-5.6+b*.8,.7,-11.2);for(let b=0;b<9;b++)at(.85,"#E0A90E",-5.6+b*1.4,7.9,-11,.55);Y(12.4,.5,.9,V,0,8,-11),nt(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(b=>[-9,-3.5,2,7.5].forEach(k=>{K(.42,.5,8.4,"#fffaf0",b,0,k),Y(1.3,.4,1.3,"#F2C230",b,0,k),Y(1.3,.35,1.3,"#F2C230",b,8.2,k)})),[x.takhta?[-1.05,1.05]:[0]].flat().forEach(b=>{Y(1.3,.3,1.1,"#F2C230",b,.7,-9.4),Y(1.1,.25,.95,V,b,1,-9.35),Y(1.2,x.takhta?2.3:1.7,.2,"#F2C230",b,1,-9.9),Y(.9,x.takhta?1.7:1.2,.1,V,b,1.35,-9.78),[-1,1].forEach(k=>Y(.14,.55,.9,"#F2C230",b+k*.58,1.2,-9.4)),x.takhta&&(at(.2,"#F2C230",b,3.5,-9.9),[-1,1].forEach(k=>at(.13,"#F2C230",b+k*.5,3.4,-9.9)))}),Y(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),Y(2,.08,1,V,-2.3,.75,-4.7),nt(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),nt(.5,.012,.04,"#777",-2.3,.87,-4.68),nt(.5,.012,.04,"#777",-2.3,.87,-4.6),K(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),K(.2,.24,.06,"#333",.5,0,-4),K(.025,.025,1.2,"#555",.5,.05,-4),at(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(b=>{K(.32,.22,.6,"#c8573a",b*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([k,et,mt])=>at(mt,k?"#ff9ab0":"#fff",b*5+k,et,-7))})}),x.panji.forEach((b,k)=>{let et=k%2?1:-1,mt=et*(3.3+Math.floor(k/2)*.95);Q(()=>{K(.05,.05,4,"#d9b13b",0,0,0),at(.11,"#F2C230",0,4.1,0),b.forEach((N,O)=>{let j=1.9/b.length;Y(.62,j,.1,N,.1*et,1.75+(b.length-1-O)*j,.06)})},mt,.7,-8.2)}),[2.5,-4].forEach(b=>Q(()=>{K(.04,.04,1.4,"#d9b13b",0,.3,0),K(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let k=0;k<10;k++){let et=k*Math.PI/5;it(.16,"#fff6c9",Math.cos(et)*1.2,.5,Math.sin(et)*1.2)}},0,7,b));let S=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],T=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],F=x.rakan.length?x.rakan:S;[-1,1].forEach(b=>{for(let k=0;k<5;k++)for(let et=0;et<2;et++){let mt=b*(3.1+et*1.5),N=-1.6+k*1.9,O=Math.floor(Pt()*9),j=b*.75+Math.PI;if(Nt==="saksi"&&b===1&&k===0&&et===0){At=Ft(x.saya,x.saya.jan?"#1f3a93":"#22252e",mt,N,j);continue}Ft({kulit:O%4,tudung:(O+et)%2?T[O%4]:null,songkok:!((O+et)%2)&&O%3<2},k<2?F[(k*2+et+(b>0?1:0))%F.length]:S[(O+k)%6],mt,N,j)}});let E=xt({songkok:!0,kulit:1},"#f7f2e2");if(E.G.position.set(2.2,0,-4.6),E.G.rotation.y=-1.15,E.tgn.forEach(b=>{b.rotation.x=-.9}),Q(()=>{Y(.5,.05,.36,V,0,1.12,.62),nt(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,E.G),Nt==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((k,et)=>{let mt=et===2?x.saya:{jan:et%2===0,tudung:et===0?"#e8a0b4":null,panjang:et===4,songkok:et===1,kulit:et*3%4},N=xt(mt,mt.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][et]:"#22252e");N.x=k,vt.push(N)});let b=xt(x.ketua,"#22252e");b.G.position.set(-4.4,0,-5.2),b.G.rotation.y=1,At=vt[2].G}else{let b=xt(Nt==="ketua"?x.saya:x.ketua,(Nt==="ketua"?x.saya:x.ketua).jan?"#1f3a93":"#22252e");b.x=0,vt.push(b),Nt==="ketua"&&(At=b.G)}let u=Nt==="ketua"?300:200;wt=new bn(new We(.2,.13),new me({side:Ke}),u),wt.userData.d=[...Array(u)].map(()=>[(Pt()-.5)*13,Pt()*9,-9+Pt()*12,Pt()*6.28,.8+Pt()]);let y=new Kt,w=["#FFE45C","#ffffff",U,V];for(let b=0;b<u;b++)wt.setColorAt(b,y.set(w[b%4]));wt.visible=!1,wt.frustumCulled=!1,kt.add(wt)}let ht=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),Mt=2.4,bt=6,Et=8.4,Tt=10.2,Ot=0,Dt=!1,jt=new J,qt=new J;function Gt(x,U,V,S,T,F,E){h.position.set(x,U,V),h.fov=E,h.updateProjectionMatrix(),h.lookAt(S,T,F)}function Z(x,U){let V=h.aspect<1,S=V?1.25:1,T=Nt==="ramai",F=Nt==="saksi",E=x<Mt&&!T?1:0,u=ht(x/Mt),y=x<Mt?0:x<bt?1:x<Et&&!T?2:3;y!==Zt&&(Zt=y,i.babak&&i.babak(y)),vt.forEach((k,et)=>{let mt=ht((x-Et+.4)/.6),N=T?0:ht((x-bt)/.7)*(1-ht((x-Et+.4)/.6));k.G.position.set(k.x-2.3*N,E*Math.abs(Math.sin(x*9))*.05,T?-3.2:9-u*12.3),k.G.rotation.y=Math.PI*(1-mt)+0,k.kaki.forEach(lt=>{lt.rotation.x=E*Math.sin(x*9)*.6*lt.userData.q});let O=ht((x-Mt-.4-et*.06)/.5)*(1-ht((x-bt+.4)/.4)),j=!T&&x>bt+.7&&x<Et-.4?1:0,z=x>Et+.3?Math.sin(Math.min(1,(x-Et-.3)/.3)*Math.PI/2):0;k.tgn.forEach(lt=>{let tt=lt.userData.q<0;lt.rotation.x=-E*Math.sin(x*9)*.5*lt.userData.q-(tt?O*2.55+j*(1.15+Math.sin(U*14)*.06):0)-(T&&x>Et?1.1:0),lt.rotation.z=lt.userData.q*(.15+(tt&&!T?z*(2.4+Math.sin(U*8)*.25):0))+(tt?j*Math.sin(U*14)*.08:0)+(T&&x>Et?-lt.userData.q*(.3+.25*Math.abs(Math.sin(U*11))):0)})});let w=x>Et?1:0;Ut.forEach(k=>{k.rotation.y=-k.userData.q*(w?.32+.3*Math.abs(Math.sin(U*11+k.userData.f)):.1)}),wt.visible=x>Et+.3,wt.visible&&(wt.userData.d.forEach((k,et)=>{let mt=((k[1]-(x-Tt)*k[4]*1.4)%9+9)%9;P.compose(v.set(k[0]+Math.sin(U*1.5+k[3])*.3,mt,k[2]),W.setFromEuler(D.set(U*2+k[3],U*1.4+k[3],0)),I),wt.setMatrixAt(et,P)}),wt.instanceMatrix.needsUpdate=!0);let b=9-u*12.3;if(x<Mt)if(F)Gt(4.6,2.3,.6+1.2*S,0-u*.3,1.5,b-1,V?66:50);else if(T){let k=ht(x/Mt);Gt(4.5-k*4,3.2,3.5-k*.5+(S-1)*8,0,1.5,-5,V?58:44)}else Gt(2.4-u*1.2,3.1,b+6.2*S,0,1.9,b-5,44);else if(x<bt){let k=ht((x-Mt)/3.4);F&&x>Mt+1.7?Gt(5.1,2.15,.9+.6*S,.2,1.55,-4.4,V?58:46):Gt((T?1.6:1.1)-k*.7,2.15,(T?-8-(S-1)*7:-6.6-(S-1)*3)+k*.3,0,1.5,-3.2,T?V?62:46:V?54:38)}else if(x<Et&&!T){let k=ht((x-bt)/2.2);Gt(-.3-k*.5,2.7,-6.7-(S-1)*2,-2.3,1.1,-4.1,V?60:44)}else if(F){let k=ht((x-Et)/1.2);Gt(1.35-k*.2,1.75,-3.6-.5*S,3.1,1.1,-1.6,V?52:44)}else{let k=ht((x-Et)/1.6);Gt((1-k)*-1.6,2.3+k*.2,-3.2+((T?6.6:5.4)+k*.4)*S,0,V?1.35:1.5,-3.2,T&&V?52:38)}}let re=!1,zt=0,ne=[],Rt=!1,ie=!1,Vt={fps:0};function Xt(){!re&&!s&&Rt&&(re=!0,requestAnimationFrame(H))}function H(x){if(re=!1,s)return;let U=x-zt;if(zt=x,U>0&&U<400){if(ne.push(U),ne.length>=24){let V=1e3*ne.length/ne.reduce((S,T)=>S+T,0);if(ne=[],Vt.fps=Math.round(V),V<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(V<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(Vt.fps),s))return}else r=0}}else ne=[];Ot+=Math.min(.05,Math.max(0,U/1e3)),M(),!s&&!document.hidden&&!(n&&Dt)&&Xt()}function M(){Z(Ot,Ot),a.render(c,h),Ot>Et+.2&&!ie&&(ie=!0,i.tepuk&&i.tepuk()),Ot>=Tt&&!Dt&&(Dt=!0,i.kad())}function $(){let x=e.getBoundingClientRect();s||!x.width||!x.height||(a.setSize(x.width,x.height,!1),h.aspect=x.width/x.height,h.updateProjectionMatrix(),Rt&&(Z(Ot,Ot),a.render(c,h)))}let ct=new ResizeObserver($);return ct.observe(e),$(),document.addEventListener("visibilitychange",Xt),t.addEventListener("webglcontextlost",x=>{x.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(Vt,{pasang:x=>{Zt=-1,Qt(x),Ot=n?Tt:0,Dt=ie=!1,Rt=!0,zt=0,Xt()},langkau:()=>{Ot<Tt&&(Ot=Tt,Xt())},ke:x=>{Ot=x,Xt()},masa:()=>Ot,mati:()=>{s=!0,ct.disconnect(),document.removeEventListener("visibilitychange",Xt),kt&&kt.traverse(x=>{x.geometry&&x.geometry.dispose(),x.material&&x.material.dispose(),x.isInstancedMesh&&x.dispose()}),[A,g,_,m].forEach(x=>x.dispose()),a.dispose()}})}var q_="#111111";function sf(i){let t=i.kanvas,e=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),f=[],d=0;l.setPixelRatio(h);let p=new sn,m=new Le(40,1,.1,200);p.add(new rn(16777215,14203274,2));let A=new Ze(16773320,1.8);A.position.set(6,12,9),p.add(A);let g=new Ye(new Uint8Array([120,195,255]),3,1,tn);g.needsUpdate=!0;let _=new Je({vertexColors:!0,gradientMap:g}),C=new me({color:q_,side:Re}),B=new me({vertexColors:!0}),P=null,W=.05,D=new pe,v=new Ne,I=new je,q=new J,L=new J(1,1,1);function Y(x,U){let V=new Kt(U),S=x.attributes.position.count,T=new Float32Array(S*3);for(let F=0;F<S;F++)T[F*3]=V.r,T[F*3+1]=V.g,T[F*3+2]=V.b;return x.setAttribute("color",new Ge(T,3)),x}function nt(x,U,V,S,T,F,E,u,y,w){D.compose(q.set(S,T,F),v.setFromEuler(I.set(u||0,E||0,y||0)),L),x.applyMatrix4(D),Y(x,V),(w?P.n:P.g).push(x),U&&(U.applyMatrix4(D),P.h.push(U))}let X=(x,U,V,S,T,F,E,u,y,w)=>nt(new oe(x,U,V),new oe(x+W*2,U+W*2,V+W*2),S,T,F+U/2,E,u,y,w),it=(x,U,V,S,T,F,E,u)=>nt(new oe(x,U,V),null,S,T,F+U/2,E,u),K=(x,U,V,S,T,F,E,u)=>nt(new oe(x,U,V),null,S,T,F+U/2,E,u,0,0,1),at=(x,U,V,S,T)=>nt(new Te(x,8,6),null,U,V,S,T,0,0,0,1),Q=(x,U,V,S,T,F,E,u,y,w)=>nt(new Ce(x,U,V,w||12),new Ce(x+W,U+W,V+W*2,w||12),S,T,F+V/2,E,0,u,y),ut=(x,U,V,S,T,F)=>{let E=new Te(x,14,10),u=new Te(x+W,14,10);F&&(E.scale(1,F,1),u.scale(1,F,1)),nt(E,u,U,V,S,T)};function st(x,U,V,S,T,F){let E=P;P={g:[],h:[],n:[],t:[]},x();let u=new Se;return[["g",_],["h",C],["n",B]].forEach(([y,w])=>{P[y].length&&u.add(new he(Xe(P[y]),w))}),P.t.forEach(y=>u.add(y)),u.position.set(U||0,V||0,S||0),u.rotation.y=T||0,(F||vt).add(u),P=E,u}function pt(x,U,V,S,T,F,E){let u=document.createElement("canvas"),y=110;u.width=Math.round(x*y),u.height=Math.round(U*y),F(u.getContext("2d"),u.width,u.height);let w=new gn(u);w.colorSpace=Be,w.anisotropy=4;let b=new he(new We(x,U),new me({map:w}));b.position.set(V,S,T),b.rotation.y=E||0,P.t.push(b)}let It=(x,U,V,S,T,F)=>{x.fillStyle=F,x.font=`800 ${T}px PJS, sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(U,V,S)},Pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],kt=7,ft=()=>(kt=kt*16807%2147483647)/2147483647,vt;function At(x,U,V){V=V||{};let S=V.duduk?.5:.85;V.duduk?X(.4,.16,.5,"#2b2f3a",0,.42,.22):(Q(.13,.13,.85,"#2b2f3a",-.14,0,0),Q(.13,.13,.85,"#2b2f3a",.14,0,0)),Q(.3,.36,.75,x,0,S,0),V.tanpaLengan||(Q(.09,.09,.55,x,-.4,S+.12,.12,-.5),Q(.09,.09,.55,x,.4,S+.12,.12,-.5)),V.td?(ut(.33,V.td,0,S+1,-.03,1.15),ut(.24,Pt[U],0,S+1.02,.13)):(ut(.27,Pt[U],0,S+1,0,1.1),ut(.275,"#1b1713",0,S+1.12,-.06,.8),V.songkok&&Q(.26,.28,.24,"#15151b",0,S+1.15,0)),it(.05,.06,.03,"#111",-.09,S+1,V.td?.36:.27),it(.05,.06,.03,"#111",.09,S+1,V.td?.36:.27)}function Ut(x,U){let V=new Se;vt.add(V);let S=x.jan,T=Pt[x.kulit||0];st(()=>{Q(.3,.36,.75,U,0,.85,0),S?Q(.36,.46,.85,U,0,.06,0):(Q(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(y=>ut(.035,"#F2C230",0,1.2+y*.15,.34))),x.tudung?(ut(.33,x.tudung===!0?"#F2C230":x.tudung,0,1.85,-.03,1.15),ut(.24,T,0,1.87,.13)):(ut(.27,T,0,1.85,0,1.1),ut(.275,x.rambut||"#1b1713",0,1.97,-.06,.8),x.panjang&&ut(.29,x.rambut||"#1b1713",0,1.77,-.12,1.2),x.songkok&&Q(.26,.28,.24,"#15151b",0,2,0));let u=x.tudung?.36:.27;it(.05,.06,.03,"#111",-.09,1.85,u),it(.05,.06,.03,"#111",.09,1.85,u);{let y=new Pn(.06,.015,6,10,Math.PI);y.rotateZ(Math.PI),nt(y,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,V);let F=S?[]:[-1,1].map(u=>{let y=st(()=>Q(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,V);return y.userData.q=u,y}),E=[-1,1].map(u=>{let y=st(()=>{Q(.09,.1,.55,U,0,-.55,0),ut(.1,T,0,-.6,0)},.37*u,1.5,0,0,V);return y.userData.q=u,y});return{G:V,kaki:F,tgn:E}}let wt=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Nt=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],Zt=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),xt={},Ft="",Qt=0,ht=null;function Mt(x,U,V,S,T){T=T||{};let F=x%3===1?Nt[x%5]:null;return st(()=>{T.kerusi&&(X(.7,.1,.65,T.kerusi,0,.32,0),X(.7,.8,.1,T.kerusi,0,.42,-.34)),At(T.baju||wt[x%7],x%4,{duduk:!!T.kerusi,td:F,songkok:!F&&x%4===0,tanpaLengan:!!T.tanpa})},U,T.y||0,V,S)}function bt(x,U,V,S){return T=>st(()=>{Q(.09,.1,.5,V,0,0,0),ut(.11,Pt[U%4],0,.56,0)},.37*x,S,0,0,T)}function Et(x,U,V,S){st(()=>{X(1.1,1.05,.7,"#7a4524",0,0,0),X(1.25,.1,.85,S,0,1.05,0),K(.7,.45,.02,S,0,.35,.37),Q(.02,.02,.35,"#333",.2,1.15,.1),ut(.06,"#111",.2,1.52,.1)},x,0,U,V)}function Tt(x,U,V,S,T,F,E,u,y){st(()=>{X(x+.3,U+.3,.12,"#111",0,0,-.1),pt(x,U,0,U/2+.15,.02,(w,b,k)=>{w.fillStyle=u,w.fillRect(0,0,b,k),w.fillStyle="#F2C230",w.fillRect(0,k*.86,b,k*.05),It(w,i.logo||"",b/2,k*.45,Math.min(k*.5,b/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},V,S,T,y)}function Ot(x,U,V,S){ht=new bn(new We(.2,.13),new me({side:Ke}),x),ht.userData.d=[...Array(x)].map(()=>[(ft()-.5)*U,ft()*8,S+ft()*V,ft()*6.28,.8+ft()]);for(let T=0;T<x;T++)ht.setColorAt(T,new Kt(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][T%5]));ht.visible=!1,ht.frustumCulled=!1,vt.add(ht)}let Dt={pidato(){st(()=>{it(26,.3,30,"#e8d6b0",0,-.3,0),X(16,.6,6,"#8f1d2c",0,0,-9),it(15.8,.05,.12,"#F2C230",0,.5,-5.95),X(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(U=>Q(.45,.5,8.6,"#fffaf0",U,0,-11)),[-6.8,6.8].forEach(U=>{X(1.1,2.4,1,"#22252e",U,.6,-7.2),ut(.34,"#555",U,2.1,-6.75),ut(.34,"#555",U,1.3,-6.75)})},0,0,0),Tt(10,3.6,0,3,-11.7,"","",n),st(()=>{[-3.6,-2.4,2.4,3.6].forEach((U,V)=>qt(U,V))},0,.6,-9.6);let x=st(()=>{},0,.6,0);Gt(x,0,-7.6,"#F2C230"),xt.saya=Ut(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.6,-8.5),xt.baris=[];for(let U=0;U<6;U++)xt.baris.push(st(()=>{for(let V=0;V<9;V++){let S=-6.4+V*1.6+U%2*.5;jt(U*9+V,S,0,Math.PI,"#8f1d2c")}},0,0,-3.4+U*1.7));xt.bendera=[...Array(16)].map((U,V)=>st(()=>{Q(.03,.03,1.5,"#7a4524",0,0,0),X(.75,.45,.05,V%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+V%8*1.7,1,-3+Math.floor(V/8)*3.4+V%3*.5)),Ot(180,14,14,-8)},baris(){st(()=>{it(26,.3,24,"#dfe6ef",0,-.3,0);for(let x=0;x<13;x++)for(let U=0;U<12;U++)(x+U)%2&&it(2,.01,2,"#cfd8e4",-12+x*2,0,-11+U*2);X(26,7,.4,"#fffdf0",0,0,-5.2),X(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(x=>{X(2.6,3,.15,"#111",x,2,-4.95),K(2.3,2.7,.1,"#bfe3ff",x,2.15,-4.85)}),Q(.5,.4,.7,"#c8573a",-8,0,-3.6),ut(.8,"#137a55",-8,1.3,-3.6),Q(.5,.4,.7,"#c8573a",9,0,-3.6),ut(.8,"#137a55",9,1.3,-3.6)},0,0,0),xt.saya=Ut(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-2.4,0,0),xt.saya.G.rotation.y=Math.PI/2,xt.q=[...Array(7)].map((x,U)=>{let V=Ut({jan:U%3===1,tudung:U%3===1?Nt[U%5]:null,songkok:U%3===0,kulit:U%4,panjang:!1},U%3===1?["#6B3FA0","#137a55"][U%2]:wt[U]);return V.no=U,V.G.rotation.y=-Math.PI/2,V}),xt.idx=0,xt.geser=1,Ot(60,8,4,-2)},kira(){st(()=>{it(26,.3,26,"#3a3150",0,-.3,0),X(18,.5,9,"#4a3f66",0,0,-5),X(26,10,.4,"#241d38",0,0,-10);for(let x=0;x<9;x++)K(.12,9,.05,x%2?"#F2C230":"#C8102E",-12+x*3,.5,-9.7);[-9,9].forEach(x=>{Q(.1,.1,7,"#888",x,0,-2),X(1,.7,.7,"#22252e",x,6.8,-2)})},0,0,0),Tt(9,2.4,0,6,-9.4,"","",n),xt.tiang=[-4.6,0,4.6].map((x,U)=>st(()=>X(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][U],0,0,0),x,.5,-6.6)),xt.calon=[-4.6,0,4.6].map((x,U)=>{let V=Ut(U===1?r:U?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][U]);return V.G.position.set(x,1.5,-6.6),V}),xt.peti=[-4.6,0,4.6].map((x,U)=>st(()=>{X(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(V=>X(.12,.75,.9,"#777",V,0,0)),X(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][U],0,.85,0),X(1.1,.12,.9,"#111",0,1.75,0)},x,.5,-2.6)),xt.kertas=[...Array(18)].map((x,U)=>st(()=>it(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ot(260,16,12,-10)},cawangan(){st(()=>{it(15,.3,16,"#d9b98a",0,-.3,0);for(let x=0;x<15;x++)it(.03,.01,16,"#b8935f",-7+x,0,0);X(15,5.4,.3,"#bfe3d2",0,0,-6.2),X(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(x=>{X(2.2,1.9,.12,"#7a4524",x,2.1,-6),K(1.9,1.6,.1,"#cfeeff",x,2.25,-5.95),X(.08,1.6,.14,"#7a4524",x,2.25,-5.9)}),X(4.6,.9,1.3,"#C8102E",0,0,-4),X(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(x=>{Q(.09,.11,.3,"#cfeeff",x,1,-3.7)}),it(.6,.03,.45,"#fff",0,1.01,-3.8),X(1.2,.9,.7,"#7a4524",6,0,-5),Q(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),Tt(5.4,1.5,0,3.4,-5.9,"","",n),xt.kipas=st(()=>{Q(.06,.06,.9,"#555",0,0,0),Q(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(x=>X(1.7,.05,.34,"#f2f2f2",Math.cos(x*2.09)*.95,-.08,Math.sin(x*2.09)*.95,-x*2.09))},0,5,.2),xt.saya=Ut(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((x,U)=>Mt(U+1,x,-5,0,{})),xt.ahli=[];for(let x=0;x<3;x++)for(let U=0;U<5;U++){let V=x*5+U,S=wt[V*3%7],T=Mt(V,-3.6+U*1.8,-1+x*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][x],baju:S,tanpa:1}),F=st(()=>{Q(.09,.1,.5,S,0,0,0),ut(.11,Pt[V%4],0,.55,0)},-.36,1.1,0,0,T),E=st(()=>{Q(.09,.09,.5,S,0,0,0)},.36,.7,.1,0,T),u=st(()=>{X(.16,.3,.08,"#FFE45C",0,.22,0),X(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,T);xt.ahli.push({g:T,a:F,p:u})}xt.angkat=[2,6,13]},debat(){st(()=>{it(24,.3,26,"#d7dfe9",0,-.3,0),X(14,.4,6,"#1f2a44",0,0,-6),it(13.8,.05,.1,"#F2C230",0,.33,-2.95),X(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),st(()=>{X(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),X(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),st(()=>{pt(3.4,3.4,0,0,0,(x,U,V)=>{x.fillStyle="#111",x.beginPath(),x.arc(U/2,V/2,U*.49,0,7),x.fill(),x.fillStyle="#FFE45C",x.beginPath(),x.arc(U/2,V/2,U*.43,0,7),x.fill(),It(x,"VS",U/2,V/2+8,V*.42,"#111")}),P.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([x,U,V])=>{st(()=>{X(1.1,1.05,.7,"#7a4524",0,.4,0),X(1.25,.1,.85,V,0,1.45,0),K(.7,.45,.02,V,0,.75,.37)},x+U*.85,0,-4.8,U*.75)}),xt.saya=Ut(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-3.2,.4,-5.3),xt.saya.G.rotation.y=.75,xt.lawan=Ut({jan:!1,kulit:2},"#6b1420"),xt.lawan.G.position.set(3.2,.4,-5.3),xt.lawan.G.rotation.y=-.75,xt.ahli=[];for(let x=0;x<4;x++)for(let U=0;U<8;U++){let V=-5.6+U*1.6+x%2*.3;xt.ahli.push({g:Mt(x*8+U,V,-.4+x*1.6,Math.PI,{kerusi:"#39445e"}),x:V})}xt.kad=st(()=>{K(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ot(120,10,8,-7)},pau(){st(()=>{Q(19,19,.3,"#2a2440",0,-.3,0,0,0,40),X(13,.8,5,"#8f1d2c",0,0,-11),it(12.8,.06,.12,"#F2C230",0,.68,-8.45),X(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(x=>{X(3.4,5.4,.2,"#C8102E",x,2.2,-13.6),K(3,.25,.1,"#F2C230",x,3,-13.4)})},0,0,0),Tt(9.6,4,0,3,-13.5,"","",n),Et(0,-9.4,0,"#F2C230"),xt.saya=Ut(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.8,-10.3),st(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((x,U)=>jt(U+2,x,0,0,"#F2C230"))},0,.8,-11.6),xt.blok=[];for(let x=0;x<2;x++)for(let U=0;U<3;U++){let V=(U-1)*6.2,S=-4.4+x*6.2,T=new me({color:"#8a8f99"}),F=new he(new oe(5.6,.14,5.4),T);F.position.set(V,.02,S),vt.add(F);let E=st(()=>{for(let y=0;y<4;y++)for(let w=0;w<5;w++)jt(y*5+w+x*7+U*3,-2.1+w*1.05,-1.9+y*1.25,Math.PI,"#4a3f66")},V,.1,S),u=st(()=>{for(let y=0;y<4;y++)for(let w=0;w<5;w++)(y*3+w)%4&&(Q(.07,.08,.6,wt[(y+w)%7],-2.35+w*1.05,1.1,-1.9+y*1.25),ut(.1,Pt[w%4],-2.35+w*1.05,1.75,-1.9+y*1.25))},V,.1,S);u.visible=!1,xt.blok.push({g:E,lampu:T,tg:u,st:0})}Ot(260,20,18,-10)}};function jt(x,U,V,S,T){let F=P,E=x%3===1?Nt[x%5]:null;P={g:[],h:[],n:[],t:[]},X(.7,.1,.65,T,0,.32,0),X(.7,.8,.1,T,0,.42,-.34),At(wt[x*5%7],x%4,{duduk:!0,td:E,songkok:!E&&x%4===0});let u=new pe().makeRotationY(S).setPosition(U,0,V);[...P.g,...P.h].forEach(y=>y.applyMatrix4(u)),F.g.push(...P.g),F.h.push(...P.h),P=F}function qt(x,U){jt(U+5,x,0,0,"#F2C230")}function Gt(x,U,V,S){let T=vt;vt=x,Et(U,V,0,S),vt=T}let Z={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function re(x,U){Z.sorak=Math.max(0,Z.sorak-U*.35);let V=Z.sorak,S=m.aspect<1,T=(F,E,u)=>{F.tgn.forEach(y=>{y.rotation.x=y.userData.q===E||E===0?u:0})};if(Ft==="pidato")xt.baris.forEach((F,E)=>{F.position.y=Math.abs(Math.sin(x*9+E))*.28*V}),xt.bendera.forEach((F,E)=>{F.rotation.z=Math.sin(x*7+E)*.45*(.15+V),F.position.y=V>.05?1:-3}),T(xt.saya,0,-.9-Math.sin(x*3)*.3-V*1.4),zt(Math.sin(x*.18)*1.6,3.7,S?7.4:5.4,0,1.9,-9,S?54:44);else if(Ft==="baris")xt.geser=Math.min(1,xt.geser+U*1.6),xt.q.forEach((F,E)=>{let u=E-xt.idx+(1-Zt(xt.geser)),y=-.9+u*1.7,w=0;u<0&&(y=-.9+u*1.2,w=-u*2.6,F.G.rotation.y=-Math.PI/2-.8),F.G.position.set(y,Math.abs(Math.sin(x*9))*.06*(xt.geser<1?1:0),w),F.kaki.forEach(b=>{b.rotation.x=xt.geser<1?Math.sin(x*9)*.5*b.userData.q:0}),F.G.visible=u>-2,F.tgn.forEach(b=>{b.rotation.x=Math.abs(u)<.1&&b.userData.q>0?-1.35+Math.sin(x*9)*.1*(V>0?1:0):0})}),T(xt.saya,-1,-1.35+(V>0?Math.sin(x*9)*.12:0)),zt(-.7+Math.sin(x*.2)*.3,2.2,S?8.6:6.4,-.6,1.55,0,S?46:42);else if(Ft==="kira"){let F=Z.nilai;(Z.tinggi||[.62,1,.8]).forEach((y,w)=>{let b=.2+Zt(F)*y*3.4+(F>.1&&F<1?Math.sin(x*5+w*2)*.06:0);xt.tiang[w].scale.y=b,xt.calon[w].G.position.y=.5+b}),xt.kertas.forEach((y,w)=>{let b=(x*.7+w/18)%1,k=[-4.6,0,4.6][w%3];y.visible=F>0&&F<1,y.position.set(k+Math.sin(w*7)*.3*b,2.4+b*2.2,-2.6-b*3),y.rotation.set(b*5,w,b*3)});let E=F>=1,u=Z.juara==null?1:Z.juara;E&&!Z.sudah&&(Z.sudah=1,Z.sorak=1),xt.calon.forEach((y,w)=>T(y,0,E&&w===u?-2.8:0)),zt(Math.sin(x*.2)*1.2,3.6+F*.6,S?14.5:7.5,0,(S?1.6:2.7)+F*.5,-6,S?48:42),E&&u===1&&(Z.sorak=Math.max(Z.sorak,.5))}else if(Ft==="cawangan")xt.kipas.rotation.y=x*7,xt.ahli.forEach((F,E)=>{let u=xt.angkat.indexOf(E)>=0;F.a.position.y=1.1+(u?.28+Math.sin(x*6+E)*.05:-.42),F.p.visible=u,F.p.position.y=2+Math.sin(x*4+E)*.08,F.g.position.y=u?.06:Math.max(0,Z.panas||0)*Math.abs(Math.sin(x*8+E))*.12}),T(xt.saya,1,-1.1-Math.sin(x*2)*.15),zt(S?1.2+Math.sin(x*.2)*.4:2,S?4.5:4,S?9:7.2,0,S?-.3:1.2,-2.4,S?50:44);else if(Ft==="debat"){let F=Z.giliran||0;xt.ahli.forEach((E,u)=>{let y=u*7919%100/100<.5+(Z.nilai||0)/200;E.g.position.y=V*Math.abs(Math.sin(x*9+u))*.3*(Z.nilai>=0===y?1:.15)}),T(xt.saya,0,-.9-(F===1?.8+Math.sin(x*8)*.3:0)),T(xt.lawan,0,-.9-(F===2?.8+Math.sin(x*8)*.3:0)),xt.lawan.G.position.y=.4+(F===2?Math.abs(Math.sin(x*8))*.08:0),xt.saya.G.position.y=.4+(F===1?Math.abs(Math.sin(x*8))*.08:0),zt((Z.nilai||0)*-.012+Math.sin(x*.2)*.4,3.3,S?10:6.2,0,S?1.1:2.1,-6,S?50:44)}else Ft==="pau"&&(xt.blok.forEach((F,E)=>{F.lampu.color.set(["#8a8f99","#22b463","#e0364c"][F.st]),F.tg.visible=Z.undi&&F.st===1,F.tg.position.y=.1+Math.sin(x*6+E)*.06,F.g.position.y=.1+V*Math.abs(Math.sin(x*9+E))*.2*(F.st===1?1:0)}),T(xt.saya,0,-.9-Math.sin(x*2.4)*.5),zt(Math.sin(x*.16)*2,S?9:7.4,S?14.5:10.5,0,S?-1.8:1.2,-6.5,S?54:44));ht&&(ht.visible=V>.35,ht.visible&&(ht.userData.d.forEach((F,E)=>{let u=((F[1]-x*F[4]*1.5)%8+8)%8;D.compose(q.set(F[0],u,F[2]),v.setFromEuler(I.set(x*2+F[3],x+F[3],0)),L),ht.setMatrixAt(E,D)}),ht.instanceMatrix.needsUpdate=!0))}function zt(x,U,V,S,T,F,E){m.position.set(x,U,V),m.fov=E,m.updateProjectionMatrix(),m.lookAt(S,T,F)}function ne(x){vt&&(p.remove(vt),vt.traverse(U=>{U.geometry&&U.geometry.dispose()})),vt=new Se,p.add(vt),xt={},ht=null,kt=7,Ft=x,Object.assign(Z,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),p.background=new Kt({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[x]),Dt[x]()}let Rt=0,ie=0,Vt=!1,Xt={st:Z,pasang:x=>{ne(x),H()},get A(){return xt},sorak:x=>{Z.sorak=Math.max(Z.sorak,x),H()},minta:H,ke:x=>{ie=x,re(x,.001),l.render(p,m)},mati:()=>{o=!0,ct.disconnect(),document.removeEventListener("visibilitychange",H),vt&&vt.traverse(x=>{x.geometry&&x.geometry.dispose(),x.material&&x.material.dispose(),x.isInstancedMesh&&x.dispose()}),[_,C,B,g].forEach(x=>x.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function H(){!Vt&&!o&&Ft&&(Vt=!0,requestAnimationFrame($))}function M(){let x=e.getBoundingClientRect();o||!x.width||!x.height||(l.setSize(x.width,x.height,!1),m.aspect=x.width/x.height,Ft&&(re(ie,.001),l.render(p,m)))}function $(x){if(Vt=!1,o)return;let U=x-Rt,V=Math.min(.05,Math.max(0,U/1e3));if(Rt=x,ie+=V,U>0&&U<400&&(f.push(U),f.length>=24)){let S=1e3*f.length/f.reduce((T,F)=>T+F,0);f=[],S<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),M()):S<12&&++d>=3&&i.perlahan&&i.perlahan(S)}re(ie,V),l.render(p,m),!document.hidden&&(!a||Z.sorak>0||Ft==="kira"&&Z.nilai<1)&&H()}let ct=new ResizeObserver(M);return ct.observe(e),M(),document.addEventListener("visibilitychange",H),t.addEventListener("webglcontextlost",x=>{x.preventDefault(),!o&&i.hilang&&i.hilang()}),Xt}var Y_="#111111";function rf(i){let t=i.kanvas,e=i.bekas,n=!1,s=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=[],o=0;s.setPixelRatio(r);let l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=i.teks||{},h=i.warna||"#d7263d",f=new sn,d=new Le(34,1,.1,300),p=new rn(16777215,10131144,1.7);f.add(p);let m=new Ze(16774364,1.9);m.position.set(5,12,9),f.add(m);let A=new Ye(new Uint8Array([120,195,255]),3,1,tn);A.needsUpdate=!0;let g=new Je({vertexColors:!0,gradientMap:A}),_=new me({color:Y_,side:Re}),C=new me({vertexColors:!0}),B=null,P=.05,W=new pe,D=new Ne,v=new je,I=new J,q=new J(1,1,1);function L(u,y){let w=new Kt(y),b=u.attributes.position.count,k=new Float32Array(b*3);for(let et=0;et<b;et++)k[et*3]=w.r,k[et*3+1]=w.g,k[et*3+2]=w.b;return u.setAttribute("color",new Ge(k,3)),u}function Y(u,y,w,b,k,et,mt,N,O,j){W.compose(I.set(b,k,et),D.setFromEuler(v.set(N||0,mt||0,O||0)),q),u.applyMatrix4(W),L(u,w),(j?B.n:B.g).push(u),y&&(y.applyMatrix4(W),B.h.push(y))}let nt=(u,y,w,b,k,et,mt,N,O,j)=>Y(new oe(u,y,w),new oe(u+P*2,y+P*2,w+P*2),b,k,et+y/2,mt,N,O,j),X=(u,y,w,b,k,et,mt,N)=>Y(new oe(u,y,w),null,b,k,et+y/2,mt,N),it=(u,y,w,b,k,et,mt,N)=>Y(new oe(u,y,w),null,b,k,et+y/2,mt,N,0,0,1),K=(u,y,w,b,k)=>Y(new Te(u,8,6),null,y,w,b,k,0,0,0,1),at=(u,y,w,b,k,et,mt,N,O,j)=>Y(new Ce(u,y,w,j||12),new Ce(u+P,y+P,w+P*2,j||12),b,k,et+w/2,mt,0,N,O),Q=(u,y,w,b,k,et)=>{let mt=new Te(u,14,10),N=new Te(u+P,14,10);et&&(mt.scale(1,et,1),N.scale(1,et,1)),Y(mt,N,y,w,b,k)};function ut(u,y,w,b,k,et){let mt=B;B={g:[],h:[],n:[],t:[]},u();let N=new Se;return[["g",g],["h",_],["n",C]].forEach(([O,j])=>{B[O].length&&N.add(new he(Xe(B[O]),j))}),B.t.forEach(O=>N.add(O)),N.position.set(y||0,w||0,b||0),N.rotation.y=k||0,(et||ft).add(N),B=mt,N}function st(u,y,w,b,k,et,mt){let N=document.createElement("canvas"),O=110;N.width=Math.round(u*O),N.height=Math.round(y*O),et(N.getContext("2d"),N.width,N.height);let j=new gn(N);j.colorSpace=Be,j.anisotropy=4;let z=new he(new We(u,y),new me({map:j}));z.position.set(w,b,k),z.rotation.y=mt||0,B.t.push(z)}let pt=(u,y,w,b,k,et)=>{u.fillStyle=et,u.font=`800 ${k}px PJS, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(y,w,b)},It=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Pt=7,kt=()=>(Pt=Pt*16807%2147483647)/2147483647,ft;function vt(u,y,w){w=w||{};let b=w.duduk?.5:.85;w.duduk?nt(.4,.16,.5,"#2b2f3a",0,.42,.22):(at(.13,.13,.85,"#2b2f3a",-.14,0,0),at(.13,.13,.85,"#2b2f3a",.14,0,0)),at(.3,.36,.75,u,0,b,0),w.tanpaLengan||(at(.09,.09,.55,u,-.4,b+.12,.12,-.5),at(.09,.09,.55,u,.4,b+.12,.12,-.5)),w.td?(Q(.33,w.td,0,b+1,-.03,1.15),Q(.24,It[y],0,b+1.02,.13)):(Q(.27,It[y],0,b+1,0,1.1),Q(.275,"#1b1713",0,b+1.12,-.06,.8),w.songkok&&at(.26,.28,.24,"#15151b",0,b+1.15,0)),X(.05,.06,.03,"#111",-.09,b+1,w.td?.36:.27),X(.05,.06,.03,"#111",.09,b+1,w.td?.36:.27)}function At(u,y){let w=new Se;ft.add(w);let b=u.jan,k=It[u.kulit||0];ut(()=>{at(.3,.36,.75,y,0,.85,0),b?at(.36,.46,.85,y,0,.06,0):(at(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(O=>Q(.035,"#F2C230",0,1.2+O*.15,.34))),u.tudung?(Q(.33,u.tudung===!0?"#F2C230":u.tudung,0,1.85,-.03,1.15),Q(.24,k,0,1.87,.13)):(Q(.27,k,0,1.85,0,1.1),Q(.275,u.rambut||"#1b1713",0,1.97,-.06,.8),u.panjang&&Q(.29,u.rambut||"#1b1713",0,1.77,-.12,1.2),u.songkok&&at(.26,.28,.24,"#15151b",0,2,0));let N=u.tudung?.36:.27;X(.05,.06,.03,"#111",-.09,1.85,N),X(.05,.06,.03,"#111",.09,1.85,N);{let O=new Pn(.06,.015,6,10,Math.PI);O.rotateZ(Math.PI),Y(O,null,"#7a2a20",0,1.75,N-.005)}},0,0,0,0,w);let et=b?[]:[-1,1].map(N=>{let O=ut(()=>at(.13,.13,.8,"#22252e",0,-.8,0),.15*N,.82,0,0,w);return O.userData.q=N,O}),mt=[-1,1].map(N=>{let O=ut(()=>{at(.09,.1,.55,y,0,-.55,0),Q(.1,k,0,-.6,0)},.37*N,1.5,0,0,w);return O.userData.q=N,O});return{G:w,kaki:et,tgn:mt}}let Ut=new Kt(h),wt={};Ut.getHSL(wt);let Nt=wt.h>.28&&wt.h<.55&&wt.s>.2?"#d7263d":"#0b6a4f",Zt="",xt=[],Ft=[],Qt=null,ht=null,Mt=[50],bt=-1,Et=0,Tt=0;function Ot(u,y,w,b,k,et){return ut(()=>{nt(.85,.14,.75,et||"#2b2f3a",0,.3,0),nt(.85,1.05,.14,et||"#2b2f3a",0,.42,-.4),vt(u,y.kulit||0,{duduk:1,td:y.tudung,songkok:y.songkok})},w,0,b,k)}function Dt(u){ft&&(f.remove(ft),ft.traverse(y=>{y.geometry&&y.geometry.dispose()})),ft=new Se,f.add(ft),f.background=new Kt(u),Pt=9,xt=[],Ft=[],ht=null}function jt(u,y,w,b,k,et){at(u,u,y,w,k||0,b,et||0,0,0,48)}function qt(){if(!ht)return;let u=ht.g,y=ht.c.width,w=ht.c.height;u.fillStyle="#0d1b4c",u.fillRect(0,0,y,w);let b=u.createLinearGradient(0,0,y,0);b.addColorStop(0,h),b.addColorStop(.5,"#0d1b4c"),b.addColorStop(1,Nt),u.fillStyle=b,u.fillRect(0,0,y,w*.34),pt(u,c.debat||"DEBAT CALON",y/2,w*.18,w*.19,"#FFE45C"),u.strokeStyle="rgba(255,255,255,.25)",u.lineWidth=3,u.setLineDash([14,12]),u.beginPath(),u.moveTo(60,w*.66),u.lineTo(y-60,w*.66),u.stroke(),u.setLineDash([]),pt(u,c.anda||"ANDA",110,w*.45,34,"#ffb3bd"),pt(u,c.lawan||"LAWAN",120,w*.9,34,"#9ff0cb"),u.strokeStyle="#FFE45C",u.lineWidth=11,u.lineJoin="round",u.beginPath();let k=40;Mt.slice(-k).forEach((et,mt)=>{let N=220+mt*(y-300)/(k-1),O=w*.66-(et-50)/50*w*.27;mt?u.lineTo(N,O):u.moveTo(N,O)}),u.stroke(),ht.t.needsUpdate=!0}function Gt(){Zt="debat",Dt("#0b1030"),Mt=[50],ut(()=>{jt(16,.3,"#141b45",-.3),jt(6.4,.3,"#2a3aa0",0,0,-.4),jt(6,.02,"#3b4fd0",.3,0,-.4),X(.14,.02,5.4,"#FFE45C",0,.33,.4),nt(22,9,.4,"#19225c",0,0,-7.4);for(let O=0;O<11;O++)it(.16,8.4,.1,O%2?"#5b7cff":"#d7263d",-10+O*2,.2,-7.1);nt(9.8,5.4,.3,"#0b0f26",0,2.1,-6.6),[-1,1].forEach(O=>{let j=O*3.1;nt(1.35,1.1,.75,O<0?h:Nt,j,.3,.55,O*-.35),nt(1.5,.12,.9,"#f4ecda",j,1.4,.55,O*-.35),at(.02,.02,.3,"#444",j+O*-.42,1.5,.6),Q(.06,"#111",j+O*-.42,1.84,.6)}),nt(3.1,.85,.95,"#f4ecda",0,.3,-2.1),nt(3.3,.12,1.1,"#1f3a93",0,1.15,-2.1),X(.5,.02,.36,"#fff",-.3,1.28,-2),nt(16,.22,.22,"#50566b",0,8.3,1.4),nt(16,.22,.22,"#50566b",0,8.3,-3);for(let O=0;O<7;O++)at(.24,.34,.5,"#22252e",-6+O*2,7.6,1.4,.5),K(.24,"#fff6c9",-6+O*2,7.55,1.5);for(let O=0;O<3;O++)nt(15,.45+O*.45,1.5,"#10163a",0,-.3,7.4+O*1.7);[-1,1].forEach(O=>{let j=O*5.6,z=4;at(.05,.3,1.5,"#22252e",j,0,z),nt(.55,.55,1,"#3a4054",j,1.5,z,O*.75),at(.2,.2,.35,"#111",j-O*.45,1.65,z-.5,1.57),K(.07,"#ff2d2d",j,2.2,z)})},0,0,0);let u=document.createElement("canvas");u.width=1024,u.height=530;let y=new gn(u);y.colorSpace=Be;let w=new he(new We(9.3,4.85),new me({map:y}));w.position.set(0,4.8,-6.4),ft.add(w),ht={c:u,g:u.getContext("2d"),t:y},qt();let b=At(i.saya||{kulit:0,songkok:!0},h),k=At({kulit:1},Nt);[[b,-3.3,.35],[k,3.3,-.35]].forEach(([O,j,z])=>{O.G.position.set(j,.3,-.35),O.G.rotation.y=z,xt.push(O)});let et=Ot("#6B3FA0",{kulit:2,tudung:"#F2C230"},0,-3,0);et.position.y=.45;let mt=["#F2C230","#e8a0b4","#7fc6b0","#f8fafc"],N=["#1f3a93","#c9452f","#137a55","#8f1d2c","#e9e3cd","#6B3FA0"];for(let O=0;O<3;O++)for(let j=0;j<9;j++){let z=Ot(N[(j*2+O)%6],{kulit:(j+O)%4,tudung:(j+O)%3===0?mt[j%4]:null,songkok:(j+O)%5===1},-6+j*1.5+O%2*.5,7.4+O*1.7,Math.PI,"#39418a");z.position.y=.15+O*.45,z.userData.p=O*9+j,Ft.push(z)}}let Z={setuju:"#22b463",ragu:"#F2B705",bantah:"#e0364c",anda:"#5b7cff"};function re(u){Zt="sidang",Dt("#1b1440");let y=u.negara.length;ut(()=>{jt(17,.3,"#5a1626",-.3),jt(13,.02,"#7a1f33",0),jt(9.6,.02,"#F2C230",.01),jt(9.4,.02,"#8f2740",.02);for(let b=0;b<40;b++){let k=b*Math.PI/20;nt(1.02,.95,.95,"#7a4524",Math.sin(k)*5.6,0,Math.cos(k)*5.6,k)}for(let b=0;b<40;b++){let k=b*Math.PI/20;X(1.06,.1,1.15,"#c98a4b",Math.sin(k)*5.6,.96,Math.cos(k)*5.6,k)}jt(2.4,.3,"#137a55",.03);for(let b=0;b<26;b++){let k=b*2.4,et=Math.sqrt(b/26)*2.1;Q(.3,["#ff9ab0","#fff","#F2C230","#b28bff"][b%4],Math.sin(k)*et,.5,Math.cos(k)*et)}at(.5,.7,.5,"#F2C230",0,.3,0),Q(.62,"#3b7dd8",0,1.3,0),Q(.27,"#22b463",.36,1.5,.36),Q(.3,"#22b463",-.4,1.15,.36),Q(.27,"#22b463",.1,1.1,-.5);for(let b=0;b<16;b++){let k=Math.PI*(.52+b/15*.96);nt(3,8.5,.4,b%2?"#f4ecda":"#e6d9b8",Math.sin(k)*14,0,Math.cos(k)*14,k),b%2===0&&it(.3,6.6,.12,"#ffe9a8",Math.sin(k)*13.7,.8,Math.cos(k)*13.7,k)}for(let b=0;b<14;b++){let k=b*Math.PI/7;K(.24,"#fff6c9",Math.sin(k)*5,7.6,Math.cos(k)*5)}},0,0,0),ut(()=>st(9.4,2.1,0,6.2,-12,(b,k,et)=>{b.fillStyle="#12306E",b.fillRect(0,0,k,et),b.fillStyle="#F2C230",b.fillRect(0,et-22,k,22),pt(b,c.sidang||"SIDANG KEMUNCAK ASEAN",k/2,et*.45,et*.33,"#fff")}),0,0,0);let w=["#22252e","#1f3a93","#4a2a5e","#2d4a3a","#5e3a1c","#22252e","#33415e"];u.negara.forEach((b,k)=>{let et=k*2*Math.PI/y,mt=Math.sin(et),N=Math.cos(et),O=k===0,j=Ot(O?"#1f3a93":w[k%7],O&&i.saya?{kulit:i.saya.kulit,tudung:i.saya.tudung===!0?"#F2C230":i.saya.tudung,songkok:i.saya.songkok}:{kulit:k*3%4,tudung:k===1?"#F2C230":null,songkok:O||k===2||k===9},mt*7.25,N*7.25,et+Math.PI,O?"#8f1d2c":"#F2C230");j.userData.q=et,xt.push({G:j}),ut(()=>{st(1.75,.5,0,1.36,.02,(dt,G,ot)=>{dt.fillStyle="#fff",dt.fillRect(0,0,G,ot),dt.fillStyle=b.w,dt.fillRect(0,0,14,ot),pt(dt,b.n,G/2+6,ot*.54,Math.min(ot*.52,G/b.n.length*1.45),"#111")},Math.PI),st(1.75,.5,0,1.36,0,(dt,G,ot)=>{dt.fillStyle="#fff",dt.fillRect(0,0,G,ot),dt.fillStyle=b.w,dt.fillRect(0,0,14,ot),pt(dt,b.n,G/2+6,ot*.54,Math.min(ot*.52,G/b.n.length*1.45),"#111")})},mt*5.15,0,N*5.15,et+Math.PI);let z=new Te(.3,16,12),lt=new he(z,new me({color:Z[b.s]})),tt=new he(new Te(.37,16,12),_);lt.add(tt),lt.position.set(mt*7.25,2.75,N*7.25),lt.userData.i=k,ft.add(lt),Ft.push(lt)})}let zt="lebar",ne=new J,Rt=new J,ie=new J,Vt=new J,Xt=40;function H(){let u=d.aspect<1,y=Math.sin(Et*.25);if(Zt==="debat")return zt==="anda"?(ie.set(-1.1,2.5,4.3+(u?1.6:0)),Vt.set(-3.1,u?1.55:1.8,0),38):zt==="lawan"?(ie.set(1.1,2.5,4.3+(u?1.6:0)),Vt.set(3.1,u?1.55:1.8,0),38):zt==="penonton"?(ie.set(-4.2,3.2,-3.4),Vt.set(1.5,.8,8),u?62:46):(ie.set(y*1.4,u?4.6:4.2,u?17.5:11.6),Vt.set(0,u?2.1:2.6,-2),u?d.aspect<.5?58:51:44);if(zt==="negara"&&Qt!==null){let w=xt[Qt].G.userData.q;return ie.set(Math.sin(w)*1.9,2.7,Math.cos(w)*1.9),Vt.set(Math.sin(w)*7.2,u?.75:1.3,Math.cos(w)*7.2),u?50:40}return zt==="kerusi"?(ie.set(.9,4.2,10),Vt.set(0,u?.2:1,-3),u?66:50):(ie.set(Math.sin(y*.5)*14,u?14.5:9.5,u?18.5:14.5),Vt.set(0,u?-1.6:.6,u?1.6:-.6),u?d.aspect<.5?58:52:44)}function M(u){let y=H(),w=u?1:.08;ne.lerp(ie,w),Rt.lerp(Vt,w),Xt+=(y-Xt)*w,d.position.copy(ne),d.fov=Xt,d.updateProjectionMatrix(),d.lookAt(Rt),Zt==="debat"?(xt.forEach((b,k)=>{let et=bt===k;b.tgn.forEach(mt=>{let N=mt.userData.q>0;mt.rotation.x=et?-(N?1.25+Math.sin(Et*7)*.35:.75+Math.sin(Et*5)*.2):-.55,mt.rotation.z=mt.userData.q*.12}),b.G.position.y=.3+(et?Math.abs(Math.sin(Et*6))*.03:0)}),Ft.forEach(b=>{b.position.y=.15+Math.floor(b.userData.p/9)*.45+(Tt>0?Math.abs(Math.sin(Et*10+b.userData.p))*.14:0)})):Ft.forEach((b,k)=>{b.position.y=2.75+Math.sin(Et*2+k)*.06,b.visible=zt!=="negara"&&!(zt==="kerusi"&&k===0),b.scale.setScalar(Qt===k?1.35+Math.sin(Et*6)*.12:1)}),s.render(f,d)}let $=0,ct=!1,x=()=>!!Zt;function U(){!ct&&!n&&x()&&(ct=!0,requestAnimationFrame(V))}function V(u){if(ct=!1,n)return;let y=u-$,w=Math.min(.05,Math.max(0,y/1e3));if($=u,Et+=w,Tt>0&&(Tt-=w),y>0&&y<400&&(a.push(y),a.length>=24)){let b=1e3*a.length/a.reduce((k,et)=>k+et,0);if(a=[],b<40&&r>.8)r=Math.max(.75,r*.75),s.setPixelRatio(r),S();else if(b<12&&++o>=3&&i.perlahan&&(i.perlahan(b),n))return}M(l),!document.hidden&&!l&&U()}function S(){let u=e.getBoundingClientRect();n||!u.width||!u.height||(s.setSize(u.width,u.height,!1),d.aspect=u.width/u.height,x()&&M(!0))}let T=new ResizeObserver(S);T.observe(e),document.addEventListener("visibilitychange",U),t.addEventListener("webglcontextlost",u=>{u.preventDefault(),!n&&i.hilang&&i.hilang()});let F=new Vn;return t.addEventListener("click",u=>{if(Zt!=="sidang"||!i.ketik)return;let y=t.getBoundingClientRect();F.setFromCamera(new Lt((u.clientX-y.left)/y.width*2-1,1-(u.clientY-y.top)/y.height*2),d);let w=9e9,b=-1;xt.forEach((k,et)=>{let mt=new J().setFromMatrixPosition(k.G.matrixWorld);mt.y=1.4;let N=F.ray.distanceToPoint(mt);N<1.1&&N<w&&(w=N,b=et)}),b>0&&i.ketik(b)}),{st:{},minta:U,pasang:(u,y)=>{u==="sidang"?re(y):Gt(),Qt=null,zt="lebar",S(),U()},pandang:(u,y)=>{zt=u,Qt=y===void 0?null:y,U()},cakap:u=>{bt=u,U()},undi:u=>{Mt.push(u),qt(),U()},sorak:()=>{Tt=2.2,U()},status:(u,y)=>{Ft[u]&&Ft[u].material.color.set(Z[y]),U()},mati:()=>{n=!0,T.disconnect(),document.removeEventListener("visibilitychange",U),ft&&ft.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&(u.material.map&&u.material.map.dispose(),u.material.dispose())}),[g,_,C,A].forEach(u=>u.dispose()),s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}var Zo=.42,Ko=6.6,Jo=1.35,af=1.05,Ir=6,Yo=1118481,Z_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function lf(i){let t=Math.PI/Ir,e=c=>Math.max(1,Math.round(((Ko+c*Jo)*t-af)/.82))*Ir,n=1,s=e(0);for(;s<i&&n<12;)s+=e(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*e(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let f=Ko+h*Jo,d=af/f,p=Array(Ir).fill(Math.floor(c/Ir));for(let m=0;m<c%Ir;m++)p[l[m]]++;p.forEach((m,A)=>{for(let g=0;g<m;g++){let _=A*t+d/2+(t-d)*(g+.5)/m;o.push({t:_,r:f,x:-f*Math.cos(_),z:f*Math.sin(_),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var of=i=>(i*2654435761>>>0)/4294967296;function K_(i){let t=i.kanvas,e=i.bekas,n=i.label,s=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new sn,c=new Le(42,1,.1,250),h=new si(c,t);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,t.style.touchAction="pan-y",l.add(new rn(16777215,14272394,2.1));let f=new Ze(16777215,1.7);f.position.set(-8,20,12),l.add(f);let d=new Ye(new Uint8Array([150,215,255]),3,1,tn);d.needsUpdate=!0;let p=M=>new Je({color:M,gradientMap:d}),m=new me({color:Yo,side:Re}),A=new Ti({color:Yo}),g=null,_=null,C=[],B=null,P=15.6,W=!1,D="dewan",v=[],I=!1,q=0,L=[],Y=0,nt=0,X=null,it=0,K=0,at=0,Q=!1,ut=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,st=new pe,pt=new J,It=new J(1,1,1),Pt=new J(1e-4,1e-4,1e-4),kt=new J(0,1,0),ft=new Kt,vt=new Kt("#fffdf0");function At(M){M.traverse($=>{$.geometry&&$.geometry.dispose(),$.material&&$.material!==m&&$.material!==A&&$.material.dispose(),$.isInstancedMesh&&$.dispose()}),l.remove(M)}function Ut(M,$,ct,x,U,V,S){let T=new he(new oe(M,$,ct),p(x)),F=new he(new oe(M+.1,$+.1,ct+.1),m);T.position.set(U,V,S),F.position.copy(T.position),g.add(T,F)}function wt(M){let $=P+4.4,ct=new he(new Ce($,$,.3,64),p("#fffdf0"));ct.position.y=-.2,g.add(ct),ct=new he(new Ce($+.25,$+.25,.3,64),new me({color:Yo})),ct.position.y=-.32,g.add(ct);for(let V=1;V<M;V++){let S=new wi,T=.06;S.absarc(0,0,P,-T,Math.PI+T,!1),S.absarc(0,0,Ko+V*Jo-.72,Math.PI+T,-T,!0);let F=new Ei(S,{depth:Zo,bevelEnabled:!1,curveSegments:36});F.rotateX(Math.PI/2),ct=new he(F,p(V%2?"#fff2a8":"#fffdf0")),ct.position.y=V*Zo;let E=new Wi(new sr(F,40),A);E.position.y=V*Zo,g.add(ct,E)}Ut(9,.5,4,"#fff2a8",0,.2,-5.2),Ut(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Ut(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Ut(1.5,3,.35,"#C8102E",0,2.4,-6.7),Ut(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Ut(2.4,.16,.16,"#F2B705",0,1,.4),Ut(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let x=new he(new Xi(.36,.7,3,10),p("#222")),U=new he(new Te(.3,14,10),p("#c98f62"));x.position.set(0,1.7,-5.9),U.position.set(0,2.6,-5.9),g.add(x,U)}function Nt(M,$,ct){let x=new bn(M,$,ct);return x.frustumCulled=!1,g.add(x),x}function Zt(M,$,ct,x,U,V){pt.set(ct.x+Math.sin(ct.ry)*U,ct.y+x,ct.z+Math.cos(ct.ry)*U),st.compose(pt,ct.q,V),M.setMatrixAt($,st)}function xt(M,$){let ct=C[M],x=ct.naik*.55,U=W&&ct===B?Pt:It,V=_;Zt(V.badan,M,ct,.62+x,0,U),Zt(V.badanO,M,ct,.62+x,0,U),Zt(V.kep,M,ct,1.28+x,0,U),Zt(V.kepO,M,ct,1.28+x,0,U),$&&(Zt(V.ker,M,ct,.55,-.34,U),Zt(V.meja,M,ct,.28,.5,U),Zt(V.perabot,M,ct,0,0,U)),ft.set(ct.warna),ct.padam&&ft.lerp(vt,.72),V.badan.setColorAt(M,ft),V.ker.setColorAt(M,ft),ft.set(ct.kulit),ct.padam&&ft.lerp(vt,.6),V.kep.setColorAt(M,ft)}function Ft(M){Object.keys(_).forEach($=>{let ct=_[$];(M||!/^(ker|meja|perabot)$/.test($))&&(ct.instanceMatrix.needsUpdate=!0,ct.boundingSphere=null),ct.instanceColor&&(ct.instanceColor.needsUpdate=!0)}),bt()}let Qt="";function ht(M){let $=JSON.stringify(M);if($===Qt){bt();return}Qt=$,Gt(),g&&At(g),g=new Se,l.add(g),W=!1;let ct=M.jumlah,x=lf(ct);P=x.luar,wt(x.baris),C=[],B=null;let U=0;M.blok.forEach(S=>{for(let T=0;T<S.n&&U<ct;T++,U++){let F=x.pos[U],E=Math.atan2(-F.x,-F.z),u=!!M.anda&&M.anda.i===U,y={...F,i:U,ry:E,q:new Ne().setFromAxisAngle(kt,E),blok:S.nama,warna:u?"#FFC107":S.warna,warnaB:S.warna,kj:u?!!M.anda.kj:U<M.kj,me:u,nama:u?M.anda.nama:"",kulit:Z_[Math.floor(of(U+1)*5)],naik:0,padam:!1};u&&(B=y),C.push(y)}});let V=C.length;if(_={badan:Nt(new Xi(.25,.42,2,8),p("#fff"),V),badanO:Nt(new Xi(.3,.42,2,8),m,V),kep:Nt(new Te(.21,10,7),p("#fff"),V),kepO:Nt(new Te(.255,10,7),m,V),ker:Nt(new oe(.66,.85,.12),p("#fff"),V),meja:Nt(new oe(.78,.5,.3),p("#c98a4b"),V),perabot:Nt(Xe([new oe(.75,.94,.21).translate(0,.55,-.34),new oe(.86,.58,.38).translate(0,.28,.5)]),m,V)},C.forEach((S,T)=>xt(T,!0)),B){let S=new me({color:Yo}),T=new he(new Pn(.62,.1,8,28),S),F=new he(new qi(.3,.6,4),S);T.rotation.x=Math.PI/2,F.rotation.x=Math.PI,T.position.set(B.x,B.y+.06,B.z),F.position.set(B.x,B.y+2.5,B.z),B.tanda=[T,F],g.add(T,F)}Ft(!0),qt(D==="anda"&&!B?"dewan":D,!0)}function Mt(M){M!==o&&(o=M,s.setPixelRatio(M))}function bt(){!I&&!Q&&(I=!0,requestAnimationFrame(Et))}function Et(M){I=!1,!(Q||!t.isConnected||!e.clientWidth)&&(v=v.filter($=>$(M)!==!0),Mt(a),s.render(l,c),Ot(),Tt(M),clearTimeout(at),a<r&&!v.length&&(at=setTimeout(()=>{!Q&&!I&&e.clientWidth&&(Mt(r),s.render(l,c))},300)),v.length&&bt())}function Tt(M){let $=M-q;if(q=M,$>250||$<=0){L=[];return}if(L.push($),L.length<24)return;let ct=1e3*L.length/L.reduce((x,U)=>x+U,0);L=[],ct<45&&a>1?a=Math.max(1,a-.25):ct<15&&a<=1?++nt===2&&i.perlahan&&i.perlahan(Math.round(ct)):nt=0,H.fps=Math.round(ct)}function Ot(){if(n){if(!B||W){n.hidden=!0;return}pt.set(B.x,B.y+3,B.z).project(c),n.hidden=pt.z>1||Math.abs(pt.x)>1||Math.abs(pt.y)>1,n.style.transform=`translate(${(pt.x+1)/2*e.clientWidth}px,${(1-pt.y)/2*e.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",bt);function Dt(M){if(M==="anda"&&B){let U=new J(-B.x,0,-B.z).normalize();return[new J(B.x,B.y+2.45,B.z),new J(B.x,B.y+2.29,B.z).addScaledVector(U,.5),62]}if(M==="speaker")return[new J(0,6.2,-7.4),new J(0,1.6,6),68];let $=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),ct=Math.max(.75,P/15.6),x=Math.max((P+1)/Math.tan($),36*ct);return[new J(0,x*.74,3*ct+x*.67),new J(0,.5,3.4*ct),42]}function jt(M){!B||W===M||(W=M,B.tanda.forEach($=>{$.visible=!M}),xt(B.i,!0),Ft(!0))}function qt(M,$){D=M;let ct=++K,[x,U,V]=Dt(M),S=c.position.clone(),T=h.target.clone(),F=c.fov,E=0;h.enabled=!1,jt(!1);let u=w=>{c.position.lerpVectors(S,x,w),h.target.lerpVectors(T,U,w),c.fov=F+(V-F)*w,c.updateProjectionMatrix(),c.lookAt(h.target)},y=()=>{h.enabled=!0,h.update(),M==="anda"&&jt(!0),bt()};if($||ut){u(1),y();return}v.push(w=>{if(ct!==K)return!0;E=E||w;let b=Math.min(1,(w-E)/1e3);if(u(b<.5?4*b*b*b:1-Math.pow(-2*b+2,3)/2),b>=1)return y(),!0}),bt()}function Gt(){it++,X=null,_&&C.some(M=>M.naik||M.padam)&&(C.forEach((M,$)=>{M.naik=0,M.padam=!1,xt($)}),Ft())}function Z(M,$,ct){Gt();let x=it,U=C.length,V=ut?1:4200,S=0,T=C.map(u=>[u.i,(u.me?-9:0)+(u.kj?0:5)+of(u.i+7)]).sort((u,y)=>u[1]-y[1]),F=new Array(U).fill(!1);T.slice(0,M.sokong).forEach(u=>{F[u[0]]=!0});let E=u=>{let y=0,w=0,b=!1;C.forEach((k,et)=>{let mt=Math.max(0,Math.min(1,(u-et/U)*14));mt>0&&(F[et]?y++:w++);let N=F[et]?mt:0,O=!F[et]&&mt>.5;(N!==k.naik||O!==k.padam)&&(k.naik=N,k.padam=O,xt(et),b=!0)}),b&&Ft(),$(y,w)};X=()=>{X=null,it++,E(2),ct&&ct()},qt("dewan",!0),v.push(u=>{if(x!==it)return!0;S=S||u;let y=(u-S)/V;if(y>1.08)return X(),!0;E(y)}),bt()}let re=new Vn,zt=new Lt,ne=null;t.addEventListener("pointerdown",M=>{ne=[M.clientX,M.clientY]}),t.addEventListener("pointercancel",()=>{ne=null}),t.addEventListener("pointerup",M=>{if(!ne||!_||Math.hypot(M.clientX-ne[0],M.clientY-ne[1])>8)return;let $=t.getBoundingClientRect();zt.set((M.clientX-$.left)/$.width*2-1,1-(M.clientY-$.top)/$.height*2),re.setFromCamera(zt,c);let ct=re.intersectObjects([_.badanO,_.kepO,_.perabot],!1)[0];i.ketik&&i.ketik(ct?C[ct.instanceId]:null)}),e.addEventListener("wheel",M=>{M.ctrlKey||M.stopPropagation()},{capture:!0,passive:!0}),t.addEventListener("webglcontextlost",M=>{M.preventDefault(),!Q&&i.hilang&&i.hilang()});let Rt=0,ie=0;function Vt(){let M=e.clientWidth,$=e.clientHeight;!M||!$||((M!==Rt||$!==ie)&&(Rt=M,ie=$,s.setSize(M,$,!1),c.aspect=M/$,c.updateProjectionMatrix(),qt(D,!0)),bt())}let Xt=new ResizeObserver(Vt);Xt.observe(e);let H={data:ht,ke:qt,undi:Z,batalUndi:Gt,langkau:()=>{X&&X()},saiz:Vt,fps:0,latar:M=>{l.background=new Kt(M),bt()},ahli:()=>C,skrin:M=>{let $=C[M];return pt.set($.x,$.y+1.2,$.z).project(c),[(pt.x+1)/2*e.clientWidth,(1-pt.y)/2*e.clientHeight]},mati:()=>{Q=!0,Xt.disconnect(),h.dispose(),g&&At(g),s.dispose()}};return H}window.NusaDewan3DEnjin={buat:K_,susun:lf,buatUndi:Ku,buatPejabat:$u,buatCeramah:Qu,buatGelaran:ef,buatSumpah:nf,buatMini:sf,buatPentas:rf};})();
