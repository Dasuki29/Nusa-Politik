(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var xr=1,Mh=2,Is=3,Li=0,Re=1,Ke=2,Zi=0,Ls=1,Ki=2,Ol=3,Bl=4,Sh=5;var Ji=100,bh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,_s=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,ti=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,mi=301,Di=302,yr=303,vr=304,Sa=1e3,Kn=1001,ba=1002,We=1003,Qa=1004;var Jl=1005;var vn=1006,Vh=1007;var $i=1008;var Tn=1009,$l=1010,jl=1011,Ds=1012,to=1013,Hn=1014,un=1015,Wn=1016,eo=1017,no=1018,ji=1020,Ql=35902,tc=35899,ec=1021,nc=1022,Ln=1023,jn=1026,ei=1027,tn=1028,io=1029,Ni=1030,so=1031;var ro=1033,Mr=33776,Sr=33777,br=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,wr=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,So=37813,bo=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var Ks=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,gi="",Be="srgb",Js="srgb-linear",$s="linear",Ie="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,$h=35044;var ac="300 es",Nn=2e3,xs=2001;function ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=js("canvas");return i.style.display="block",i}var Lc={},ys=null;function oc(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function Qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,ce(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[ma]:ma,[_a]:va,[xa]:xa,[_s]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:_s},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ms=Math.PI/180,vs=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gf(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function _f(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function xf(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Tf(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(i){return i*ms}function Ef(i){return i*vs}function Af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bo={DEG2RAD:ms,RAD2DEG:vs,generateUUID:Qi,clamp:_e,euclideanModulo:lc,mapLinear:mf,inverseLerp:gf,lerp:qs,damp:_f,pingpong:xf,smoothstep:yf,smootherstep:vf,randInt:Mf,randFloat:Sf,randFloatSpread:bf,seededRandom:Tf,degToRad:wf,radToDeg:Ef,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Rf,normalize:iu,denormalize:nu},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],w=r[a+3];if(u!==w||l!==f||c!==p||h!==m){let g=l*f+c*p+h*m+u*w;g<0&&(f=-f,p=-p,m=-m,w=-w,g=-g);let _=1-o;if(g<.9995){let E=Math.acos(g),B=Math.sin(E);_=Math.sin(_*E)/B,o=Math.sin(o*E)/B,l=l*_+f*o,c=c*_+p*o,h=h*_+m*o,u=u*_+w*o}else{l=l*_+f*o,c=c*_+p*o,h=h*_+m*o,u=u*_+w*o;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new $,Nc=new Ne,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],w=s[0],g=s[3],_=s[6],E=s[1],B=s[4],P=s[7],H=s[2],N=s[5],y=s[8];return r[0]=a*w+o*E+l*H,r[3]=a*g+o*B+l*N,r[6]=a*_+o*P+l*y,r[1]=c*w+h*E+u*H,r[4]=c*g+h*B+u*N,r[7]=c*_+h*P+u*y,r[2]=f*w+p*E+m*H,r[5]=f*g+p*B+m*N,r[8]=f*_+p*P+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(o*n-s*a)*w,t[3]=f*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=p*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new de,Uc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var Me=Pf();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=js("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Lf=0,tl=new $,Mn=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=vn,a=$i,o=Ln,l=Tn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qi(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Kl;Mn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],w=l[2],g=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-w)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+w)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(c+1)/2,P=(p+1)/2,H=(_+1)/2,N=(h+f)/4,y=(u+w)/4,I=(m+g)/4;return B>P&&B>H?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=N/n,r=y/n):P>H?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=N/s,r=I/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=y/r,s=I/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-w)*(u-w)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-w)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,m,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,w,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,w,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=p,_[7]=m,_[11]=w,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,w=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-w*c,e[9]=-o*l,e[2]=w-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,w=c*u;e[0]=f+w*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=w+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,w=c*u;e[0]=f-w*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=w-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,w=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+w,e[1]=l*u,e[5]=w*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,w=o*c;e[0]=l*h,e[4]=w-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-w*u}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,w=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+w,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=w*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Nf)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),xi.crossVectors(n,En),xi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),xi.crossVectors(n,En)),xi.normalize(),Nr.crossVectors(En,xi),s[0]=xi.x,s[4]=Nr.x,s[8]=En.x,s[1]=xi.y,s[5]=Nr.y,s[9]=En.y,s[2]=xi.z,s[6]=Nr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],w=n[6],g=n[10],_=n[14],E=n[3],B=n[7],P=n[11],H=n[15],N=s[0],y=s[4],I=s[8],X=s[12],D=s[1],Z=s[5],et=s[9],W=s[13],nt=s[2],J=s[6],lt=s[10],tt=s[14],dt=s[3],at=s[7],mt=s[11],Lt=s[15];return r[0]=a*N+o*D+l*nt+c*dt,r[4]=a*y+o*Z+l*J+c*at,r[8]=a*I+o*et+l*lt+c*mt,r[12]=a*X+o*W+l*tt+c*Lt,r[1]=h*N+u*D+f*nt+p*dt,r[5]=h*y+u*Z+f*J+p*at,r[9]=h*I+u*et+f*lt+p*mt,r[13]=h*X+u*W+f*tt+p*Lt,r[2]=m*N+w*D+g*nt+_*dt,r[6]=m*y+w*Z+g*J+_*at,r[10]=m*I+w*et+g*lt+_*mt,r[14]=m*X+w*W+g*tt+_*Lt,r[3]=E*N+B*D+P*nt+H*dt,r[7]=E*y+B*Z+P*J+H*at,r[11]=E*I+B*et+P*lt+H*mt,r[15]=E*X+B*W+P*tt+H*Lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],w=t[7],g=t[11],_=t[15],E=l*p-c*f,B=o*p-c*u,P=o*f-l*u,H=a*p-c*h,N=a*f-l*h,y=a*u-o*h;return e*(w*E-g*B+_*P)-n*(m*E-g*H+_*N)+s*(m*B-w*H+_*y)-r*(m*P-w*N+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],w=t[13],g=t[14],_=t[15],E=e*o-n*a,B=e*l-s*a,P=e*c-r*a,H=n*l-s*o,N=n*c-r*o,y=s*c-r*l,I=h*w-u*m,X=h*g-f*m,D=h*_-p*m,Z=u*g-f*w,et=u*_-p*w,W=f*_-p*g,nt=E*W-B*et+P*Z+H*D-N*X+y*I;if(nt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/nt;return t[0]=(o*W-l*et+c*Z)*J,t[1]=(s*et-n*W-r*Z)*J,t[2]=(w*y-g*N+_*H)*J,t[3]=(f*N-u*y-p*H)*J,t[4]=(l*D-a*W-c*X)*J,t[5]=(e*W-s*D+r*X)*J,t[6]=(g*P-m*y-_*B)*J,t[7]=(h*y-f*P+p*B)*J,t[8]=(a*et-o*D+c*I)*J,t[9]=(n*D-e*et-r*I)*J,t[10]=(m*N-w*P+_*E)*J,t[11]=(u*P-h*N-p*E)*J,t[12]=(o*X-a*Z-l*I)*J,t[13]=(e*Z-n*X+s*I)*J,t[14]=(w*B-m*H-g*E)*J,t[15]=(h*H-u*B+f*E)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,w=a*h,g=a*u,_=o*u,E=l*c,B=l*h,P=l*u,H=n.x,N=n.y,y=n.z;return s[0]=(1-(w+_))*H,s[1]=(p+P)*H,s[2]=(m-B)*H,s[3]=0,s[4]=(p-P)*N,s[5]=(1-(f+_))*N,s[6]=(g+E)*N,s[7]=0,s[8]=(m+B)*y,s[9]=(g-E)*y,s[10]=(1-(f+w))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,w;if(l)m=r/(a-r),w=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===xs)m=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,w;if(l)m=1/(a-r),w=a/(a-r);else if(o===Nn)m=-2/(a-r),w=-(a+r)/(a-r);else if(o===xs)m=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new $,On=new pe,Df=new $(0,0,0),Nf=new $(1,1,1),xi=new $,Nr=new $,En=new $,Oc=new pe,Bc=new Ne,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,kc=new $,is=new Ne,ri=new pe,Ur=new $,Bs=new $,Ff=new $,Of=new Ne,zc=new $(1,0,0),Gc=new $(0,1,0),Vc=new $(0,0,1),Hc={type:"added"},Bf={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,Sn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new je,n=new Ne,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new de}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Bs,Ur,this.up):ri.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ri),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};Sn.DEFAULT_UP=new $(0,1,0);var Se=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),_=this._getHandJoint(c,w);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=lc(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Me.workingToColorSpace(mn.copy(this),t),Math.round(_e(mn.r*255,0,255))*65536+Math.round(_e(mn.g*255,0,255))*256+Math.round(_e(mn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Be){Me.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(ki),Bn.s===0&&(Bn.h=ki.h),ki.s===0&&(ki.h=Bn.h);let n=qs(Bn.h,ki.h,e),s=qs(Bn.s,ki.s,e),r=qs(Bn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Zt;Zt.NAMES=su;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sn=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new $,ai=new $,rl=new $,oi=new $,rs=new $,as=new $,Wc=new $,al=new $,ol=new $,ll=new $,cl=new Ue,hl=new Ue,ul=new Ue,Ts=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ai.subVectors(n,e),rl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(ai),l=kn.dot(rl),c=ai.dot(ai),h=ai.dot(rl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ai.subVectors(t,e),kn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),al.subVectors(t,n);let l=rs.dot(al),c=as.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=rs.dot(ol),u=as.dot(ol);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);ll.subVectors(t,r);let p=rs.dot(ll),m=as.dot(ll);if(m>=0&&p<=m)return e.copy(r);let w=p*c-l*m;if(w<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(as,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Wc,o);let _=1/(g+w+f);return a=w*_,o=f*_,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),os.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),!fl(zf,os,ls,cs,Or)))return!1;yi.subVectors(ls,os),vi.subVectors(cs,ls),zi.subVectors(os,cs);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-zi.y,zi.x,0];return fl(e,os,ls,cs,Or)?(Br.crossVectors(yi,vi),e=[Br.x,Br.y,Br.z],fl(e,os,ls,cs,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new $,new $,new $,new $,new $,new $,new $,new $],zn=new $,Fr=new Un,os=new $,ls=new $,cs=new $,yi=new $,vi=new $,zi=new $,ks=new $,Or=new $,Br=new $,Gi=new $,zf=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new $,kr=new Dt,Gf=0,Ge=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var ws=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vf=new Un,zs=new $,dl=new $,ui=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(dl)),this.expandByPoint(zs.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,Dn=new pe,pl=new Sn,hs=new $,An=new Un,Gs=new Un,Yn=new $,zr=new $,Gr=new $,Qe=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,An.min),Gr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(An.min,Gs.min),Gr.addVectors(An.max,Gs.max),An.expandByPoint(zr),An.expandByPoint(Gr)):(An.expandByPoint(Gs.min),An.expandByPoint(Gs.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Yn.add(hs)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new $,l[X]=new $;let h=new $,u=new $,f=new $,p=new Dt,m=new Dt,w=new Dt,g=new $,_=new $;function E(X,D,Z){c[X]=c[D]=c[Z]=1,h.fromBufferAttribute(n,X),u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,Z),p.fromBufferAttribute(r,X),m.fromBufferAttribute(r,D),w.fromBufferAttribute(r,Z),u.sub(h),f.sub(h),m.sub(p),w.sub(p);let et=1/(m.x*w.y-w.x*m.y);isFinite(et)&&(g.copy(u).multiplyScalar(w.y).addScaledVector(f,-m.y).multiplyScalar(et),_.copy(f).multiplyScalar(m.x).addScaledVector(u,-w.x).multiplyScalar(et),o[X].add(g),o[D].add(g),o[Z].add(g),l[X].add(_),l[D].add(_),l[Z].add(_))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let X=0,D=B.length;X<D;++X){let Z=B[X],et=Z.start,W=Z.count;for(let nt=et,J=Math.min(t.count,et+W);nt<J;nt+=3)E(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}let P=new $,H=new $,N=new $,y=new $;function I(X){N.fromBufferAttribute(s,X),y.copy(N);let D=o[X];P.copy(D),P.sub(N.multiplyScalar(N.dot(D))).normalize(),P.lengthSq()===0&&(Math.abs(y.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(y,P).normalize()),H.crossVectors(y,D);let et=H.dot(l[X])<0?-1:1;a.setXYZW(X,P.x,P.y,P.z,et)}for(let X=0,D=n.count;X<D;++X)c[X]&&I(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),w=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*h;for(let _=0;_<h;_++)f[m++]=c[p++]}return new Ge(f,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new $,Wf=new $,Xf=new de,yn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qf=0,fi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Ls,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new $,gl=new $,Vr=new $,Hr=new $,Si=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let w=1/h;u*=w,f*=w,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gl).addScaledVector(Vr,f),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,w=e.y-a.y,g=e.z-a.z,_=n.x-a.x,E=n.y-a.y,B=n.z-a.z,P=Math.abs(l),H=Math.abs(c),N=Math.abs(h),y,I,X,D,Z,et,W,nt,J,lt,tt,dt;if(P>=H&&P>=N?(X=l,et=u,J=m,dt=_,l>=0?(y=c,I=h,D=f,Z=p,W=w,nt=g,lt=E,tt=B):(y=h,I=c,D=p,Z=f,W=g,nt=w,lt=B,tt=E)):H>=N?(X=c,et=f,J=w,dt=E,c>=0?(y=h,I=l,D=p,Z=u,W=g,nt=m,lt=B,tt=_):(y=l,I=h,D=u,Z=p,W=m,nt=g,lt=_,tt=B)):(X=h,et=p,J=g,dt=B,h>=0?(y=l,I=c,D=u,Z=f,W=m,nt=w,lt=_,tt=E):(y=c,I=l,D=f,Z=u,W=w,nt=m,lt=E,tt=_)),X===0)return null;let at=y/X,mt=I/X,Lt=1/X,It=D-at*et,zt=Z-mt*et,pt=W-at*J,St=nt-mt*J,Rt=lt-at*dt,Ot=tt-mt*dt,Et=Rt*St-Ot*pt,Nt=It*Ot-zt*Rt,ee=pt*zt-St*It;if(s){if(Et<0||Nt<0||ee<0)return null}else if((Et<0||Nt<0||ee<0)&&(Et>0||Nt>0||ee>0))return null;let xt=Et+Nt+ee;if(xt===0)return null;let Bt=Lt*(Et*et+Nt*J+ee*dt);return(xt>0?Bt<0:Bt>0)?null:this.at(Bt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new pe,Vi=new Si,Wr=new ui,qc=new $,Xr=new $,qr=new $,Yr=new $,Yc=new $,Zc=new $,Kc=new $,Zr=new Dt,Kr=new Dt,Jr=new Dt,_l=new Ue,$r=new Ue,Jc=new $,jr=new $,le=class extends Sn{constructor(t=new Qe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_l.fromBufferAttribute(a[c],e),o?$r.addScaledVector(_l,u):$r.addScaledVector(_l.sub(n),u))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Wr,qc)===null||Vi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,w=f.length;m<w;m++){let g=f[m],_=a[g.materialIndex],E=Math.max(g.start,p.start),B=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let P=E,H=B;P<H;P+=3){let N=o.getX(P),y=o.getX(P+1),I=o.getX(P+2);s=Qr(this,_,t,n,c,h,u,N,y,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let g=m,_=w;g<_;g+=3){let E=o.getX(g),B=o.getX(g+1),P=o.getX(g+2);s=Qr(this,a,t,n,c,h,u,E,B,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,w=f.length;m<w;m++){let g=f[m],_=a[g.materialIndex],E=Math.max(g.start,p.start),B=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let P=E,H=B;P<H;P+=3){let N=P,y=P+1,I=P+2;s=Qr(this,_,t,n,c,h,u,N,y,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=m,_=w;g<_;g+=3){let E=g,B=g+1,P=g+2;s=Qr(this,a,t,n,c,h,u,E,B,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yf(i,t,e,n,s,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Yf(i,t,e,n,Xr,qr,Yr,Jc);if(h){let u=new $;Ts.getBarycoord(Jc,Xr,qr,Yr,u),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Dt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Dt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new $().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Kc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new $,materialIndex:0};Ts.getNormal(Xr,qr,Yr,f.normal),h.face=f,h.barycoord=u}return h}var Ye=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new pe,$c=new pe,ta=[],jc=new Un,Zf=new pe,Vs=new le,Hs=new ui,bn=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),jc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Hs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),$c.multiplyMatrices(n,us),Vs.matrixWorld=$c,Vs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ye(new Float32Array(s*this.count),s,this.count,tn,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new ui,Kf=new Dt(.5,.5),ea=new $,bi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],w=r[9],g=r[10],_=r[11],E=r[12],B=r[13],P=r[14],H=r[15];if(s[0].setComponents(c-a,p-h,_-m,H-E).normalize(),s[1].setComponents(c+a,p+h,_+m,H+E).normalize(),s[2].setComponents(c+o,p+u,_+w,H+B).normalize(),s[3].setComponents(c-o,p-u,_-w,H-B).normalize(),n)s[4].setComponents(l,f,g,P).normalize(),s[5].setComponents(c-l,p-f,_-g,H-P).normalize();else if(s[4].setComponents(c-l,p-f,_-g,H-P).normalize(),e===Nn)s[5].setComponents(c+l,p+f,_+g,H+P).normalize();else if(e===xs)s[5].setComponents(l,f,g,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Kf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new pe,Ca=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ti=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new $,Pa=new $,th=new pe,Ws=new Si,na=new ui,xl=new $,eh=new $,Ia=class extends Sn{constructor(t=new Qe,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);t.setAttribute("lineDistance",new Ee(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;th.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let w=p,g=m-1;w<g;w+=c){let _=h.getX(w),E=h.getX(w+1),B=ia(this,t,Ws,l,_,E,w);B&&e.push(B)}if(this.isLineLoop){let w=h.getX(m-1),g=h.getX(p),_=ia(this,t,Ws,l,w,g,m-1);_&&e.push(_)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let w=p,g=m-1;w<g;w+=c){let _=ia(this,t,Ws,l,w,w+1,w);_&&e.push(_)}if(this.isLineLoop){let w=ia(this,t,Ws,l,m-1,p,m-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Pa,xl,eh)>n)return;xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new $,ih=new $,Wi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new Ee(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends Mn{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Mn{constructor(t,e,n=Hn,s,r,a,o=We,l=We,c,h=jn,u=1){if(h!==jn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nr=class extends pi{constructor(t,e=Hn,n=mi,s,r,a=We,o=We,l,c=jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ae=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function m(w,g,_,E,B,P,H,N,y,I,X){let D=P/y,Z=H/I,et=P/2,W=H/2,nt=N/2,J=y+1,lt=I+1,tt=0,dt=0,at=new $;for(let mt=0;mt<lt;mt++){let Lt=mt*Z-W;for(let It=0;It<J;It++){let zt=It*D-et;at[w]=zt*E,at[g]=Lt*B,at[_]=nt,c.push(at.x,at.y,at.z),at[w]=0,at[g]=0,at[_]=N>0?1:-1,h.push(at.x,at.y,at.z),u.push(It/y),u.push(1-mt/I),tt+=1}}for(let mt=0;mt<I;mt++)for(let Lt=0;Lt<y;Lt++){let It=f+Lt+J*mt,zt=f+Lt+J*(mt+1),pt=f+(Lt+1)+J*(mt+1),St=f+(Lt+1)+J*mt;l.push(It,zt,St),l.push(zt,pt,St),dt+=6}o.addGroup(p,dt,X),p+=dt,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class i extends Qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,m=n*2+r,w=s+1,g=new $,_=new $;for(let E=0;E<=m;E++){let B=0,P=0,H=0,N=0;if(E<=n){let X=E/n,D=X*Math.PI/2;P=-h-t*Math.cos(D),H=t*Math.sin(D),N=-t*Math.cos(D),B=X*u}else if(E<=n+r){let X=(E-n)/r;P=-h+X*e,H=t,N=0,B=u+X*f}else{let X=(E-n-r)/n,D=X*Math.PI/2;P=h+t*Math.sin(D),H=t*Math.cos(D),N=t*Math.sin(D),B=u+f+X*u}let y=Math.max(0,Math.min(1,B/p)),I=0;E===0?I=-.5/s:E===m&&(I=.5/s);for(let X=0;X<=s;X++){let D=X/s,Z=D*Math.PI*2,et=Math.sin(Z),W=Math.cos(Z);_.x=-H*W,_.y=P,_.z=H*et,o.push(_.x,_.y,_.z),g.set(-H*W,N,H*et),g.normalize(),l.push(g.x,g.y,g.z),c.push(D+I,y)}if(E>0){let X=(E-1)*w;for(let D=0;D<s;D++){let Z=X+D,et=X+D+1,W=E*w+D,nt=E*w+D+1;a.push(Z,et,W),a.push(et,nt,W)}}}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ce=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,w=[],g=n/2,_=0;E(),a===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(p,2));function E(){let P=new $,H=new $,N=0,y=(e-t)/n;for(let I=0;I<=r;I++){let X=[],D=I/r,Z=D*(e-t)+t;for(let et=0;et<=s;et++){let W=et/s,nt=W*l+o,J=Math.sin(nt),lt=Math.cos(nt);H.x=Z*J,H.y=-D*n+g,H.z=Z*lt,u.push(H.x,H.y,H.z),P.set(J,y,lt).normalize(),f.push(P.x,P.y,P.z),p.push(W,1-D),X.push(m++)}w.push(X)}for(let I=0;I<s;I++)for(let X=0;X<r;X++){let D=w[X][I],Z=w[X+1][I],et=w[X+1][I+1],W=w[X][I+1];(t>0||X!==0)&&(h.push(D,Z,W),N+=3),(e>0||X!==r-1)&&(h.push(Z,et,W),N+=3)}c.addGroup(_,N,0),_+=N}function B(P){let H=m,N=new Dt,y=new $,I=0,X=P===!0?t:e,D=P===!0?1:-1;for(let et=1;et<=s;et++)u.push(0,g*D,0),f.push(0,D,0),p.push(.5,.5),m++;let Z=m;for(let et=0;et<=s;et++){let nt=et/s*l+o,J=Math.cos(nt),lt=Math.sin(nt);y.x=X*lt,y.y=g*D,y.z=X*J,u.push(y.x,y.y,y.z),f.push(0,D,0),N.x=J*.5+.5,N.y=lt*.5*D+.5,p.push(N.x,N.y),m++}for(let et=0;et<s;et++){let W=H+et,nt=Z+et;P===!0?h.push(nt,nt+1,W):h.push(nt+1,nt,W),I+=3}c.addGroup(_,I,P===!0?1:2),_+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new $,ra=new $,yl=new $,aa=new Ts,sr=class extends Qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ms*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:w,b:g,c:_}=aa;if(w.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),aa.getNormal(yl),u[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let B=(E+1)%3,P=u[E],H=u[B],N=aa[h[E]],y=aa[h[B]],I=`${P}_${H}`,X=`${H}_${P}`,D=f.get(X);D?(yl.dot(D.normal)<=r&&(p.push(N.x,N.y,N.z),p.push(y.x,y.y,y.z)),f.set(X,null)):f.has(I)||f.set(I,{index0:c[E],index1:c[B],normal:yl.clone()})}}for(let m of f.values())if(m){let{index0:w,index1:g}=m;sa.fromBufferAttribute(o,w),ra.fromBufferAttribute(o,g),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Ee(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],a=[],o=new $,l=new pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new $,rh=new $,vl=new hc,Ml=new hc,Sl=new hc,Da=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),w=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);w<1e-4&&(w=1),m<1e-4&&(m=w),g<1e-4&&(g=w),vl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,w,g),Ml.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,w,g),Sl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,w,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Jf(i,t){let e=1-i;return e*e*t}function $f(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function Ys(i,t,e,n){return Jf(i,t)+$f(i,e)+jf(i,n)}function Qf(i,t){let e=1-i;return e*e*e*t}function td(i,t){let e=1-i;return 3*e*e*i*t}function ed(i,t){return 3*(1-i)*i*i*t}function nd(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Qf(i,t)+td(i,e)+ed(i,n)+nd(i,s)}var rr=class extends Rn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Rn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends Rn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Rn{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Rn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Rn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,u.x),ah(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:rr,CubicBezierCurve3:Na,EllipseCurve:As,LineCurve:ar,LineCurve3:Ua,QuadraticBezierCurve:or,QuadraticBezierCurve3:Fa,SplineCurve:lr}),Oa=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ar(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new or(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends cr{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function id(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ld(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return hr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(fr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||He(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rd(i,n,s,r):sd(i)){t.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ad(Yi(i),t),hr(i,t,e,n,s,r,2)):a===2&&od(i,t,e,n,s,r):hr(Yi(i),t,e,n,s,r,1);break}}}function sd(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Xs(s,o,r,l,a,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(h,u,f),w=Math.max(o,l,c),g=Math.max(h,u,f),_=Rl(p,m,t,e,n),E=Rl(w,g,t,e,n),B=i.prevZ,P=i.nextZ;for(;B&&B.z>=_&&P&&P.z<=E;){if(B.x>=p&&B.x<=w&&B.y>=m&&B.y<=g&&B!==s&&B!==a&&Xs(o,h,l,u,c,f,B.x,B.y)&&He(B.prev,B,B.next)>=0||(B=B.prevZ,P.x>=p&&P.x<=w&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&Xs(o,h,l,u,c,f,P.x,P.y)&&He(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;B&&B.z>=_;){if(B.x>=p&&B.x<=w&&B.y>=m&&B.y<=g&&B!==s&&B!==a&&Xs(o,h,l,u,c,f,B.x,B.y)&&He(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;P&&P.z<=E;){if(P.x>=p&&P.x<=w&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&Xs(o,h,l,u,c,f,P.x,P.y)&&He(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function ad(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&ou(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function od(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gd(a,o)){let l=lu(a,o);a=Yi(a,a.next),l=Yi(l,l.next),hr(a,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ld(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(md(c))}s.sort(cd);for(let r=0;r<s.length;r++)e=hd(s[r],e);return e}function cd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hd(i,t){let e=ud(i,t);if(!e)return t;let n=lu(e,i);return Yi(n,n.next),Yi(e,e.next)}function ud(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&fd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function fd(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function dd(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pd(s)}function pd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function md(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function gd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_d(i,t)&&(ur(i,t)&&ur(t,i)&&xd(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Cs(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=la(He(i,t,e)),r=la(He(i,t,n)),a=la(He(e,n,i)),o=la(He(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function _d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function xd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(t,e,n=2){return id(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends Qe{constructor(t=new wi([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:vd,B,P=!1,H,N,y,I;if(_){B=_.getSpacedPoints(h),P=!0,f=!1;let ht=_.isCatmullRomCurve3?_.closed:!1;H=_.computeFrenetFrames(h,ht),N=new $,y=new $,I=new $}f||(g=0,p=0,m=0,w=0);let X=o.extractPoints(c),D=X.shape,Z=X.holes;!$n.isClockWise(D)&&(D=D.reverse());for(let ht=0,Mt=Z.length;ht<Mt;ht++){let wt=Z[ht];$n.isClockWise(wt)&&(Z[ht]=wt.reverse())}function W(ht){let wt=10000000000000001e-36,Ct=ht[0];for(let Tt=1;Tt<=ht.length;Tt++){let Ut=Tt%ht.length,Ft=ht[Ut],$t=Ft.x-Ct.x,Jt=Ft.y-Ct.y,Gt=$t*$t+Jt*Jt,Y=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Ct.x),Math.abs(Ct.y)),ge=wt*Y*Y;if(Gt<=ge){ht.splice(Ut,1),Tt--;continue}Ct=Ft}}W(D),Z.forEach(W);let nt=Z.length,J=D;for(let ht=0;ht<nt;ht++){let Mt=Z[ht];D=D.concat(Mt)}function lt(ht,Mt,wt){return Mt||he("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Mt,wt)}let tt=D.length;function dt(ht,Mt,wt){let Ct,Tt,Ut,Ft=ht.x-Mt.x,$t=ht.y-Mt.y,Jt=wt.x-ht.x,Gt=wt.y-ht.y,Y=Ft*Ft+$t*$t,ge=Ft*Gt-$t*Jt;if(Math.abs(ge)>Number.EPSILON){let kt=Math.sqrt(Y),re=Math.sqrt(Jt*Jt+Gt*Gt),Pt=Mt.x-$t/kt,jt=Mt.y+Ft/kt,Vt=wt.x-Gt/re,Ht=wt.y+Jt/re,G=((Vt-Pt)*Gt-(Ht-jt)*Jt)/(Ft*Gt-$t*Jt);Ct=Pt+Ft*G-ht.x,Tt=jt+$t*G-ht.y;let M=Ct*Ct+Tt*Tt;if(M<=2)return new Dt(Ct,Tt);Ut=Math.sqrt(M/2)}else{let kt=!1;Ft>Number.EPSILON?Jt>Number.EPSILON&&(kt=!0):Ft<-Number.EPSILON?Jt<-Number.EPSILON&&(kt=!0):Math.sign($t)===Math.sign(Gt)&&(kt=!0),kt?(Ct=-$t,Tt=Ft,Ut=Math.sqrt(Y)):(Ct=Ft,Tt=$t,Ut=Math.sqrt(Y/2))}return new Dt(Ct/Ut,Tt/Ut)}let at=[];for(let ht=0,Mt=J.length,wt=Mt-1,Ct=ht+1;ht<Mt;ht++,wt++,Ct++)wt===Mt&&(wt=0),Ct===Mt&&(Ct=0),at[ht]=dt(J[ht],J[wt],J[Ct]);let mt=[],Lt,It=at.concat();for(let ht=0,Mt=nt;ht<Mt;ht++){let wt=Z[ht];Lt=[];for(let Ct=0,Tt=wt.length,Ut=Tt-1,Ft=Ct+1;Ct<Tt;Ct++,Ut++,Ft++)Ut===Tt&&(Ut=0),Ft===Tt&&(Ft=0),Lt[Ct]=dt(wt[Ct],wt[Ut],wt[Ft]);mt.push(Lt),It=It.concat(Lt)}let zt;if(g===0)zt=$n.triangulateShape(J,Z);else{let ht=[],Mt=[];for(let wt=0;wt<g;wt++){let Ct=wt/g,Tt=p*Math.cos(Ct*Math.PI/2),Ut=m*Math.sin(Ct*Math.PI/2)+w;for(let Ft=0,$t=J.length;Ft<$t;Ft++){let Jt=lt(J[Ft],at[Ft],Ut);Nt(Jt.x,Jt.y,-Tt),Ct===0&&ht.push(Jt)}for(let Ft=0,$t=nt;Ft<$t;Ft++){let Jt=Z[Ft];Lt=mt[Ft];let Gt=[];for(let Y=0,ge=Jt.length;Y<ge;Y++){let kt=lt(Jt[Y],Lt[Y],Ut);Nt(kt.x,kt.y,-Tt),Ct===0&&Gt.push(kt)}Ct===0&&Mt.push(Gt)}}zt=$n.triangulateShape(ht,Mt)}let pt=zt.length,St=m+w;for(let ht=0;ht<tt;ht++){let Mt=f?lt(D[ht],It[ht],St):D[ht];P?(y.copy(H.normals[0]).multiplyScalar(Mt.x),N.copy(H.binormals[0]).multiplyScalar(Mt.y),I.copy(B[0]).add(y).add(N),Nt(I.x,I.y,I.z)):Nt(Mt.x,Mt.y,0)}for(let ht=1;ht<=h;ht++)for(let Mt=0;Mt<tt;Mt++){let wt=f?lt(D[Mt],It[Mt],St):D[Mt];P?(y.copy(H.normals[ht]).multiplyScalar(wt.x),N.copy(H.binormals[ht]).multiplyScalar(wt.y),I.copy(B[ht]).add(y).add(N),Nt(I.x,I.y,I.z)):Nt(wt.x,wt.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let Mt=ht/g,wt=p*Math.cos(Mt*Math.PI/2),Ct=m*Math.sin(Mt*Math.PI/2)+w;for(let Tt=0,Ut=J.length;Tt<Ut;Tt++){let Ft=lt(J[Tt],at[Tt],Ct);Nt(Ft.x,Ft.y,u+wt)}for(let Tt=0,Ut=Z.length;Tt<Ut;Tt++){let Ft=Z[Tt];Lt=mt[Tt];for(let $t=0,Jt=Ft.length;$t<Jt;$t++){let Gt=lt(Ft[$t],Lt[$t],Ct);P?Nt(Gt.x,Gt.y+B[h-1].y,B[h-1].x+wt):Nt(Gt.x,Gt.y,u+wt)}}}Rt(),Ot();function Rt(){let ht=s.length/3;if(f){let Mt=0,wt=tt*Mt;for(let Ct=0;Ct<pt;Ct++){let Tt=zt[Ct];ee(Tt[2]+wt,Tt[1]+wt,Tt[0]+wt)}Mt=h+g*2,wt=tt*Mt;for(let Ct=0;Ct<pt;Ct++){let Tt=zt[Ct];ee(Tt[0]+wt,Tt[1]+wt,Tt[2]+wt)}}else{for(let Mt=0;Mt<pt;Mt++){let wt=zt[Mt];ee(wt[2],wt[1],wt[0])}for(let Mt=0;Mt<pt;Mt++){let wt=zt[Mt];ee(wt[0]+tt*h,wt[1]+tt*h,wt[2]+tt*h)}}n.addGroup(ht,s.length/3-ht,0)}function Ot(){let ht=s.length/3,Mt=0;Et(J,Mt),Mt+=J.length;for(let wt=0,Ct=Z.length;wt<Ct;wt++){let Tt=Z[wt];Et(Tt,Mt),Mt+=Tt.length}n.addGroup(ht,s.length/3-ht,1)}function Et(ht,Mt){let wt=ht.length;for(;--wt>=0;){let Ct=wt,Tt=wt-1;Tt<0&&(Tt=ht.length-1);for(let Ut=0,Ft=h+g*2;Ut<Ft;Ut++){let $t=tt*Ut,Jt=tt*(Ut+1),Gt=Mt+Ct+$t,Y=Mt+Tt+$t,ge=Mt+Tt+Jt,kt=Mt+Ct+Jt;xt(Gt,Y,ge,kt)}}}function Nt(ht,Mt,wt){l.push(ht),l.push(Mt),l.push(wt)}function ee(ht,Mt,wt){Bt(ht),Bt(Mt),Bt(wt);let Ct=s.length/3,Tt=E.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);se(Tt[0]),se(Tt[1]),se(Tt[2])}function xt(ht,Mt,wt,Ct){Bt(ht),Bt(Mt),Bt(Ct),Bt(Mt),Bt(wt),Bt(Ct);let Tt=s.length/3,Ut=E.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);se(Ut[0]),se(Ut[1]),se(Ut[3]),se(Ut[1]),se(Ut[2]),se(Ut[3])}function Bt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function se(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Md(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},vd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],w=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-u),new Dt(f,1-m),new Dt(w,1-_)]:[new Dt(o,1-l),new Dt(h,1-u),new Dt(p,1-m),new Dt(g,1-_)]}};function Md(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xe=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],m=[],w=[],g=[];for(let _=0;_<h;_++){let E=_*f-a;for(let B=0;B<c;B++){let P=B*u-r;m.push(P,-E,0),w.push(0,0,1),g.push(B/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<o;E++){let B=E+c*_,P=E+c*(_+1),H=E+1+c*(_+1),N=E+1+c*_;p.push(B,P,N),p.push(P,H,N)}this.setIndex(p),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(w,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var we=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new $,f=new $,p=[],m=[],w=[],g=[];for(let _=0;_<=n;_++){let E=[],B=_/n,P=a+B*o,H=t*Math.cos(P),N=Math.sqrt(t*t-H*H),y=0;_===0&&a===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let X=I/e,D=s+X*r;u.x=-N*Math.cos(D),u.y=H,u.z=N*Math.sin(D),m.push(u.x,u.y,u.z),f.copy(u).normalize(),w.push(f.x,f.y,f.z),g.push(X+y,1-B),E.push(c++)}h.push(E)}for(let _=0;_<n;_++)for(let E=0;E<e;E++){let B=h[_][E+1],P=h[_][E],H=h[_+1][E],N=h[_+1][E+1];(_!==0||a>0)&&p.push(B,P,N),(_!==n-1||l<Math.PI)&&p.push(P,H,N)}this.setIndex(p),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(w,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new $,p=new $,m=new $;for(let w=0;w<=n;w++){let g=a+w/n*o;for(let _=0;_<=s;_++){let E=_/s*r;p.x=(t+e*Math.cos(g))*Math.cos(E),p.y=(t+e*Math.cos(g))*Math.sin(E),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(E),f.y=t*Math.sin(E),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){let _=(s+1)*w+g-1,E=(s+1)*(w-1)+g-1,B=(s+1)*(w-1)+g,P=(s+1)*w+g;l.push(_,E,P),l.push(E,B,P)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var cu={clone:ts,merge:_n},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Je=class extends fi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ka=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),w=m*m,g=w*m,_=-f*g+2*f*w-f*m,E=(1+f)*g+(-1.5-2*f)*w+(-.5+f)*m+1,B=(-1-p)*g+(1.5+p)*w+.5*m,P=p*g-p*w;for(let H=0;H!==o;++H)r[H]=_*a[h+H]+E*a[c+H]+B*a[l+H]+P*a[u+H];return r}},Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ha=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),w=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*w+a[l+g]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let w=a[c+m],g=a[l+m],_=p*f+m*2,E=u[_],B=u[_+1],P=t*f+m*2,H=h[P],N=h[P+1],y=Ed(n,e,E,H,s);r[m]=hu(y,w,B,N,g)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let w=e[u+m];if(w!==e[f+m]||w!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ta;var Ci=class extends In{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ks;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ne.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends In{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rn=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new pe,dh=new $,ph=new $,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new $,ua=new Ne,Zn=new $,mr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new $,mh=new Dt,gh=new Dt,Le=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends $a{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ze=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,ps=1,Rs=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Le(ds,ps,t,e);r.layers=this.layers,this.add(r);let a=new Le(ds,ps,t,e);a.layers=this.layers,this.add(a);let o=new Le(ds,ps,t,e);o.layers=this.layers,this.add(o);let l=new Le(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new Le(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ja=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Ad=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Cd="[^"+fc.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Pd=/(WCOD+)?/.source.replace("WCOD",Cd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Dd=new RegExp("^"+Rd+Pd+Id+Ld+"$"),Nd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Dl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var _h=new pe,Vn=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Ps=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _r=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Ud(n);switch(e){case ec:return i*t;case tn:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case wr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case Tn:case $l:return{byteLength:1,components:1};case Ds:case jl:case Wn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Hn:case to:case un:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vd(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let w=f[p],g=f[m];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,w=f.length;m<w;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Hd=`#ifdef USE_ALPHAHASH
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
			`},s=new ae(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:Zi});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=vn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new le(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Pr(i,{minFilter:$i,generateMipmaps:t,type:Wn,colorSpace:Js,depthBuffer:e})}function Us(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Re,blending:Zi,depthTest:!1,depthWrite:!1})}function fu(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var S0=256,pu=256,b0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),S0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=T0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(s),pu),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function T0(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ii={basic:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:_n([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:_n([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:_n([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:_n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:_n([Yt.points,Yt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:_n([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:_n([Yt.common,Yt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:_n([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:_n([Yt.sprite,Yt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:_n([Yt.common,Yt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:_n([Yt.lights,Yt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ii.physical={uniforms:_n([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ko={r:0,b:0,g:0},w0=new pe,Nu=new de;Nu.set(-1,0,0,0,1,0,0,0,1);function E0(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,m=null;function w(H){let N=H.isScene===!0?H.background:null;if(N&&N.isTexture){let y=N.mapping;(y===mi||y===Di||y===yr||y===vr)&&H.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=g(H):N=t.get(N)}return N}function g(H){let N=H.background,y=p.get(H);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(H,y));let I=H.backgroundBlurriness;if(y.texture!==N||y.version!==N.pmremVersion||y.blurriness!==I){let X=N.image;if(!(X&&(N.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;m===null&&(m=new _c(i)),y.renderTarget=m.fromTexture(N,I,y.renderTarget),y.texture!==N&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),N.addEventListener("dispose",y.onTextureDispose),y.texture=N),y.version=N.pmremVersion,y.blurriness=I}return y.renderTarget.texture}function _(H){let N=!1,y=w(H);y===null?B(a,o):y&&y.isColor&&(B(y,1),N=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(H,N){let y=w(N);y&&y.isCubeTexture?(c===void 0&&(c=new le(new ae(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ts(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,X,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(N.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),H.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new Xe(2,2),new Qn({name:"BackgroundMaterial",uniforms:ts(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,l.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),H.unshift(l,l.geometry,l.material,0,0,null))}function B(H,N){H.getRGB(ko,uc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,N,r)}function P(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(H,N=1){a.set(H),o=N,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(H){o=H,B(a,o)},render:_,addToRenderList:E,dispose:P}}function A0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(Z,et,W,nt,J){let lt=!1,tt=u(Z,nt,W,et);r!==tt&&(r=tt,c(r.object)),lt=p(Z,nt,W,J),lt&&m(Z,nt,W,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,P(Z,et,W,nt),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(Z){return i.bindVertexArray(Z)}function h(Z){return i.deleteVertexArray(Z)}function u(Z,et,W,nt){let J=nt.wireframe===!0,lt=n[et.id];lt===void 0&&(lt={},n[et.id]=lt);let tt=Z.isInstancedMesh===!0?Z.id:0,dt=lt[tt];dt===void 0&&(dt={},lt[tt]=dt);let at=dt[W.id];at===void 0&&(at={},dt[W.id]=at);let mt=at[J];return mt===void 0&&(mt=f(l()),at[J]=mt),mt}function f(Z){let et=[],W=[],nt=[];for(let J=0;J<e;J++)et[J]=0,W[J]=0,nt[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:W,attributeDivisors:nt,object:Z,attributes:{},index:null}}function p(Z,et,W,nt){let J=r.attributes,lt=et.attributes,tt=0,dt=W.getAttributes();for(let at in dt)if(dt[at].location>=0){let Lt=J[at],It=lt[at];if(It===void 0&&(at==="instanceMatrix"&&Z.instanceMatrix&&(It=Z.instanceMatrix),at==="instanceColor"&&Z.instanceColor&&(It=Z.instanceColor)),Lt===void 0||Lt.attribute!==It||It&&Lt.data!==It.data)return!0;tt++}return r.attributesNum!==tt||r.index!==nt}function m(Z,et,W,nt){let J={},lt=et.attributes,tt=0,dt=W.getAttributes();for(let at in dt)if(dt[at].location>=0){let Lt=lt[at];Lt===void 0&&(at==="instanceMatrix"&&Z.instanceMatrix&&(Lt=Z.instanceMatrix),at==="instanceColor"&&Z.instanceColor&&(Lt=Z.instanceColor));let It={};It.attribute=Lt,Lt&&Lt.data&&(It.data=Lt.data),J[at]=It,tt++}r.attributes=J,r.attributesNum=tt,r.index=nt}function w(){let Z=r.newAttributes;for(let et=0,W=Z.length;et<W;et++)Z[et]=0}function g(Z){_(Z,0)}function _(Z,et){let W=r.newAttributes,nt=r.enabledAttributes,J=r.attributeDivisors;W[Z]=1,nt[Z]===0&&(i.enableVertexAttribArray(Z),nt[Z]=1),J[Z]!==et&&(i.vertexAttribDivisor(Z,et),J[Z]=et)}function E(){let Z=r.newAttributes,et=r.enabledAttributes;for(let W=0,nt=et.length;W<nt;W++)et[W]!==Z[W]&&(i.disableVertexAttribArray(W),et[W]=0)}function B(Z,et,W,nt,J,lt,tt){tt===!0?i.vertexAttribIPointer(Z,et,W,J,lt):i.vertexAttribPointer(Z,et,W,nt,J,lt)}function P(Z,et,W,nt){w();let J=nt.attributes,lt=W.getAttributes(),tt=et.defaultAttributeValues;for(let dt in lt){let at=lt[dt];if(at.location>=0){let mt=J[dt];if(mt===void 0&&(dt==="instanceMatrix"&&Z.instanceMatrix&&(mt=Z.instanceMatrix),dt==="instanceColor"&&Z.instanceColor&&(mt=Z.instanceColor)),mt!==void 0){let Lt=mt.normalized,It=mt.itemSize,zt=t.get(mt);if(zt===void 0)continue;let pt=zt.buffer,St=zt.type,Rt=zt.bytesPerElement,Ot=St===i.INT||St===i.UNSIGNED_INT||mt.gpuType===to;if(mt.isInterleavedBufferAttribute){let Et=mt.data,Nt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,ee=mt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let xt=0;xt<at.locationSize;xt++)_(at.location+xt,Et.meshPerAttribute);Z.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let xt=0;xt<at.locationSize;xt++)g(at.location+xt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let xt=0;xt<at.locationSize;xt++)B(at.location+xt,It/at.locationSize,St,Lt,Nt*Rt,(ee+It/at.locationSize*xt)*Rt,Ot)}else{if(mt.isInstancedBufferAttribute){for(let Et=0;Et<at.locationSize;Et++)_(at.location+Et,mt.meshPerAttribute);Z.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Et=0;Et<at.locationSize;Et++)g(at.location+Et);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Et=0;Et<at.locationSize;Et++)B(at.location+Et,It/at.locationSize,St,Lt,It*Rt,It/at.locationSize*Et*Rt,Ot)}}else if(tt!==void 0){let Lt=tt[dt];if(Lt!==void 0)switch(Lt.length){case 2:i.vertexAttrib2fv(at.location,Lt);break;case 3:i.vertexAttrib3fv(at.location,Lt);break;case 4:i.vertexAttrib4fv(at.location,Lt);break;default:i.vertexAttrib1fv(at.location,Lt)}}}}E()}function H(){X();for(let Z in n){let et=n[Z];for(let W in et){let nt=et[W];for(let J in nt){let lt=nt[J];for(let tt in lt)h(lt[tt].object),delete lt[tt];delete nt[J]}}delete n[Z]}}function N(Z){if(n[Z.id]===void 0)return;let et=n[Z.id];for(let W in et){let nt=et[W];for(let J in nt){let lt=nt[J];for(let tt in lt)h(lt[tt].object),delete lt[tt];delete nt[J]}}delete n[Z.id]}function y(Z){for(let et in n){let W=n[et];for(let nt in W){let J=W[nt];if(J[Z.id]===void 0)continue;let lt=J[Z.id];for(let tt in lt)h(lt[tt].object),delete lt[tt];delete J[Z.id]}}}function I(Z){for(let et in n){let W=n[et],nt=Z.isInstancedMesh===!0?Z.id:0,J=W[nt];if(J!==void 0){for(let lt in J){let tt=J[lt];for(let dt in tt)h(tt[dt].object),delete tt[dt];delete J[lt]}delete W[nt],Object.keys(W).length===0&&delete n[et]}}}function X(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:D,dispose:H,releaseStatesOfGeometry:N,releaseStatesOfObject:I,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:g,disableUnusedAttributes:E}}function C0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ln&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let I=y===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Tn&&y!==un&&!I&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:E,maxVaryings:B,maxFragmentUniforms:P,maxSamples:H,samples:N}}function P0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,w=u.clipIntersection,g=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,B=E*4,P=_.clippingState||null;l.value=P,P=h(m,f,B,p);for(let H=0;H!==B;++H)P[H]=e[H];_.clippingState=P,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){let w=u!==null?u.length:0,g=null;if(w!==0){if(g=l.value,m!==!0||g===null){let _=p+w*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<_)&&(g=new Float32Array(_));for(let B=0,P=p;B!==w;++B,P+=4)a.copy(u[B]).applyMatrix4(E,o),a.normal.toArray(g,P),g[P+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var mu=256,I0=3,L0=20,Uu=256,Fu=16,D0=3,N0=new $,U0=new Zt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=N0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(U0));let g=new Rs(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,Ar(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-I0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=O0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-D0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function F0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function k0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===yr||p===vr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let w=new Pr(m.height);return w.fromEquirectangularTexture(i,f),t.set(f,w),f.addEventListener("dispose",c),o(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===yr||p===vr,w=p===mi||p===Di;if(m||w){let g=e.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let E=f.image;return m&&E&&E.height>0||w&&E&&l(E)?(n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===yr?f.mapping=mi:p===vr&&(f.mapping=Di),f}function l(f){let p=0,m=6;for(let w=0;w<m;w++)f[w]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let w=r.get(m);w&&(t.remove(w),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(m){let w=m.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function u(m){let w=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let E=w!==null?w.count:g.count-1,B=g.count>=65535?Es:ws,P=new B(Math.ceil(E/3)*6,1),H=P.array;if(w!==null){let y=w.array;_=w.version;for(let I=0,X=0;I<E;I+=3){let D=y[I+0],Z=y[I+1],et=y[I+2];H[X++]=D,H[X++]=Z,H[X++]=Z,H[X++]=et,H[X++]=et,H[X++]=D}}else{_=g.version;for(let y=0,I=0;y<E;y+=3){let X=y+0,D=y+1,Z=y+2;H[I++]=X,H[I++]=D,H[I++]=D,H[I++]=Z,H[I++]=Z,H[I++]=X}}P.version=_;let N=r.get(m);N&&t.remove(N),r.set(m,P)}function f(m){let w=r.get(m);if(w){let g=m.index;g!==null&&w.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let w=s[m].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function V0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let w=0;for(let g=0;g<p;g++)w+=f[g];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function H0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W0(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let X=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],B=0;p===!0&&(B=1),m===!0&&(B=2),w===!0&&(B=3);let P=o.attributes.position.count*B,H=1;P>t.maxTextureSize&&(H=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let N=new Float32Array(P*H*4*u),y=new Qs(N,P,H,u);y.type=un,y.needsUpdate=!0;let I=B*4;for(let D=0;D<u;D++){let Z=g[D],et=_[D],W=E[D],nt=P*H*4*D;for(let J=0;J<Z.count;J++){let lt=J*I;p===!0&&(s.fromBufferAttribute(Z,J),N[nt+lt+0]=s.x,N[nt+lt+1]=s.y,N[nt+lt+2]=s.z,N[nt+lt+3]=0),m===!0&&(s.fromBufferAttribute(et,J),N[nt+lt+4]=s.x,N[nt+lt+5]=s.y,N[nt+lt+6]=s.z,N[nt+lt+7]=0),w===!0&&(s.fromBufferAttribute(W,J),N[nt+lt+8]=s.x,N[nt+lt+9]=s.y,N[nt+lt+10]=s.z,N[nt+lt+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Dt(P,H)},n.set(o,f),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function X0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var q0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Y0(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(h,u),p=new gr(-1,1,1,-1,0,1),m=null,w=null,g=!1,_,E=null,B=[],P=!1,H=performance.now();this.setSize=function(N,y){a.setSize(N,y),o!==null&&o.setSize(N,y),l!==null&&l.setSize(N,y);for(let I=0;I<B.length;I++){let X=B[I];X.setSize&&X.setSize(N,y)}},this.setEffects=function(N){B=N,P=B.length>0&&B[0].isRenderPass===!0;let y=a.width,I=a.height;B.length>0&&o===null&&(o=new Cn(y,I,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(y,I,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&B.some(D=>D.needsDepthTexture===!0);X!==(a.depthTexture!==null)&&(X===!0&&c===null&&(c=new pi(y,I),r===!0&&(c.format=ei,c.type=ji)),a.dispose(),a.depthTexture=X?c:null,a.resolveDepthBuffer=X,a.storeMultisampledDepthBuffer=X);for(let D=0;D<B.length;D++){let Z=B[D];Z.setSize&&Z.setSize(y,I),X&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(c)}},this.begin=function(N,y){if(g||N.toneMapping===ti&&B.length===0)return!1;if(E=y,y!==null){let I=y.width,X=y.height;(a.width!==I||a.height!==X)&&this.setSize(I,X)}return P===!1&&N.setRenderTarget(a),_=N.toneMapping,N.toneMapping=ti,!0},this.hasRenderPass=function(){return P},this.end=function(N){N.toneMapping=_,g=!0;let y=performance.now(),I=(y-H)/1e3;H=y;let X=a,D=o;for(let Z=0;Z<B.length;Z++){let et=B[Z];et.enabled!==!1&&(et.render(N,D,X,I),et.needsSwap!==!1&&(X=D,D=D===o?l:o))}if(m!==N.outputColorSpace||w!==N.toneMapping){m=N.outputColorSpace,w=N.toneMapping,u.defines={},Me.getTransfer(m)===Ie&&(u.defines.SRGB_TRANSFER="");let Z=q0[w];Z&&(u.defines[Z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=X.texture,N.setRenderTarget(E),N.render(f,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ou=new Mn,Bu=new pi(1,1),ku=new nr(1),zu=new Qs,Gu=new Aa,Vu=new er,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),on(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),on(e,n)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),on(e,n)}}function eg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,e.setTexture2D(t||r,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,e.setTextureCube(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function dg(i){switch(i){case 5126:return Z0;case 35664:return K0;case 35665:return J0;case 35666:return $0;case 35674:return j0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function pg(i,t){i.uniform1fv(this.addr,t)}function mg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function gg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mg(i,t){i.uniform1iv(this.addr,t)}function Sg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Tg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function Ag(i,t){i.uniform3uiv(this.addr,t)}function Cg(i,t){i.uniform4uiv(this.addr,t)}function Rg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function Ng(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(e,c===void 0?new xc(o,i,t):new yc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Mu(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ng(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ug=37297,Fg=0;function Og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new de;function Bg(i){Me._getMatrix(bu,Me.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Og(i.getShaderSource(t),o)}else return r}function kg(i,t){let e=Bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Gg(i,t){let e=zg[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new $;function Vg(){Me.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}var Jg={[xr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function $g(i){return Jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[Di]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function e_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function n_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(e),u=e_(e),f=Hg(e),p=Wg(r),m=s.createProgram(),w,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(w=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?xe.tonemapping_pars_fragment:"",e.toneMapping!==ti?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=wu(a,e),a=Eu(a,e),o=Mc(o),o=wu(o,e),o=Eu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=_+w+a,B=_+g+o,P=Su(s,s.VERTEX_SHADER,E),H=Su(s,s.FRAGMENT_SHADER,B);s.attachShader(m,P),s.attachShader(m,H),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function N(D){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(m)||"",et=s.getShaderInfoLog(P)||"",W=s.getShaderInfoLog(H)||"",nt=Z.trim(),J=et.trim(),lt=W.trim(),tt=!0,dt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,P,H);else{let at=Tu(s,P,"vertex"),mt=Tu(s,H,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+nt+`
`+at+`
`+mt)}else nt!==""?ce("WebGLProgram: Program Info Log:",nt):(J===""||lt==="")&&(dt=!1);dt&&(D.diagnostics={runnable:tt,programLog:nt,vertexShader:{log:J,prefix:w},fragmentShader:{log:lt,prefix:g}})}s.deleteShader(P),s.deleteShader(H),y=new Ns(s,m),I=Xg(s,m)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let I;this.getAttributes=function(){return I===void 0&&N(this),I};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(m,Ug)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=H,this}var i_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(i){return i===Ni||i===wr||i===Er}function r_(i,t,e,n,s,r){let a=new Ss,o=new Sc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,I,X,D,Z,et){let W=D.fog,nt=Z.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,tt=t.get(y.envMap||J,lt),dt=f[y.type],at=n.precision;y.precision!==null&&(at=n.getMaxPrecision(y.precision),at!==y.precision&&ce("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));let mt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Lt=mt!==void 0?mt.length:0,It=0;nt.morphAttributes.position!==void 0&&(It=1),nt.morphAttributes.normal!==void 0&&(It=2),nt.morphAttributes.color!==void 0&&(It=3);let zt,pt,St,Rt;if(dt){let O=ii[dt];zt=O.vertexShader,pt=O.fragmentShader}else{zt=y.vertexShader,pt=y.fragmentShader;let O=o.getVertexShaderStage(y),ct=o.getFragmentShaderStage(y);o.update(y,O,ct),St=O.id,Rt=ct.id}let Ot=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Nt=Z.isInstancedMesh===!0,ee=Z.isBatchedMesh===!0,xt=!!y.map,Bt=!!y.matcap,se=!!tt,ht=se&&tt.isPMREMTexture===!0,Mt=!!y.aoMap,wt=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,Tt=!!y.normalMap,Ut=!!y.displacementMap,Ft=!!y.emissiveMap,$t=!!y.metalnessMap,Jt=!!y.roughnessMap,Gt=y.anisotropy>0,Y=y.clearcoat>0,ge=y.diffuseRoughness>0,kt=y.dispersion>0,re=y.retroreflectivity>0,Pt=y.iridescence>0,jt=y.sheen>0,Vt=y.transmission>0,Ht=Gt&&!!y.anisotropyMap,G=Y&&!!y.clearcoatMap,M=Y&&!!y.clearcoatNormalMap,Q=Y&&!!y.clearcoatRoughnessMap,ft=ge&&!!y.diffuseRoughnessMap,x=Pt&&!!y.iridescenceMap,U=Pt&&!!y.iridescenceThicknessMap,z=jt&&!!y.sheenColorMap,b=jt&&!!y.sheenRoughnessMap,T=!!y.specularMap,L=!!y.specularColorMap,K=!!y.specularIntensityMap,d=Vt&&!!y.transmissionMap,S=Vt&&!!y.thicknessMap,F=!!y.gradientMap,v=!!y.alphaMap,C=y.alphaTest>0,q=!!y.alphaHash,ut=!!y.extensions,A=ti;y.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(A=i.toneMapping);let V=ht?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,it={shaderID:dt,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:pt,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:ee,batchingColor:ee&&Z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&Z.instanceColor!==null,instancingMorph:Nt&&Z.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:Bt,envMap:se,envMapMode:se&&tt.mapping,envMapPMREM:ht,envMapMaxLod:ht?V.length-1:null,envMapSize:ht?V[0].width:null,aoMap:Mt,lightMap:wt,bumpMap:Ct,normalMap:Tt,displacementMap:Ut,emissiveMap:Ft,normalMapObjectSpace:Tt&&y.normalMapType===Wh,normalMapTangentSpace:Tt&&y.normalMapType===Oo,packedNormalMap:Tt&&y.normalMapType===Oo&&s_(y.normalMap.format),metalnessMap:$t,roughnessMap:Jt,anisotropy:Gt,anisotropyMap:Ht,clearcoat:Y,clearcoatMap:G,clearcoatNormalMap:M,clearcoatRoughnessMap:Q,diffuseRoughness:ge,diffuseRoughnessMap:ft,dispersion:kt,retroreflection:re,iridescence:Pt,iridescenceMap:x,iridescenceThicknessMap:U,sheen:jt,sheenColorMap:z,sheenRoughnessMap:b,specularMap:T,specularColorMap:L,specularIntensityMap:K,transmission:Vt,transmissionMap:d,thicknessMap:S,gradientMap:F,opaque:y.transparent===!1&&y.blending===Ls&&y.alphaToCoverage===!1,alphaMap:v,alphaTest:C,alphaHash:q,combine:y.combine,mapUv:xt&&p(y.map.channel),aoMapUv:Mt&&p(y.aoMap.channel),lightMapUv:wt&&p(y.lightMap.channel),bumpMapUv:Ct&&p(y.bumpMap.channel),normalMapUv:Tt&&p(y.normalMap.channel),displacementMapUv:Ut&&p(y.displacementMap.channel),emissiveMapUv:Ft&&p(y.emissiveMap.channel),metalnessMapUv:$t&&p(y.metalnessMap.channel),roughnessMapUv:Jt&&p(y.roughnessMap.channel),anisotropyMapUv:Ht&&p(y.anisotropyMap.channel),clearcoatMapUv:G&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:x&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:z&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:b&&p(y.sheenRoughnessMap.channel),specularMapUv:T&&p(y.specularMap.channel),specularColorMapUv:L&&p(y.specularColorMap.channel),specularIntensityMapUv:K&&p(y.specularIntensityMap.channel),transmissionMapUv:d&&p(y.transmissionMap.channel),thicknessMapUv:S&&p(y.thicknessMap.channel),alphaMapUv:v&&p(y.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Tt||Gt),vertexNormals:!!nt.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!nt.attributes.uv&&(xt||v),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||nt.attributes.normal===void 0&&Tt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:nt.attributes.position!==void 0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:It,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:et.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:A,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ut&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&y.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function w(y){let I=[];if(y.shaderID?I.push(y.shaderID):(I.push(y.customVertexShaderID),I.push(y.customFragmentShaderID)),y.defines!==void 0)for(let X in y.defines)I.push(X),I.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(g(I,y),_(I,y)),I.push(y.customProgramCacheKey),I.join()}function g(y,I){y.push(I.precision),y.push(I.outputColorSpace),y.push(I.envMapMode),y.push(I.envMapPMREM),y.push(I.envMapMaxLod),y.push(I.envMapSize),y.push(I.mapUv),y.push(I.alphaMapUv),y.push(I.lightMapUv),y.push(I.aoMapUv),y.push(I.bumpMapUv),y.push(I.normalMapUv),y.push(I.displacementMapUv),y.push(I.emissiveMapUv),y.push(I.metalnessMapUv),y.push(I.roughnessMapUv),y.push(I.anisotropyMapUv),y.push(I.clearcoatMapUv),y.push(I.clearcoatNormalMapUv),y.push(I.clearcoatRoughnessMapUv),y.push(I.diffuseRoughnessMapUv),y.push(I.iridescenceMapUv),y.push(I.iridescenceThicknessMapUv),y.push(I.sheenColorMapUv),y.push(I.sheenRoughnessMapUv),y.push(I.specularMapUv),y.push(I.specularColorMapUv),y.push(I.specularIntensityMapUv),y.push(I.transmissionMapUv),y.push(I.thicknessMapUv),y.push(I.combine),y.push(I.fogExp2),y.push(I.sizeAttenuation),y.push(I.morphTargetsCount),y.push(I.numSunLights),y.push(I.numDirLights),y.push(I.numPointLights),y.push(I.numSpotLights),y.push(I.numSpotLightMaps),y.push(I.numHemiLights),y.push(I.numRectAreaLights),y.push(I.numSunLightShadows),y.push(I.numDirLightShadows),y.push(I.numPointLightShadows),y.push(I.numSpotLightShadows),y.push(I.numSpotLightShadowsWithMaps),y.push(I.numLightProbeGrids),y.push(I.shadowMapType),y.push(I.toneMapping),y.push(I.numClippingPlanes),y.push(I.numClipIntersection),y.push(I.depthPacking)}function _(y,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let I=f[y.type],X;if(I){let D=ii[I];X=cu.clone(D.uniforms)}else X=y.uniforms;return X}function B(y,I){let X=h.get(I);return X!==void 0?++X.usedTimes:(X=new n_(i,I,y,s),c.push(X),h.set(I,X)),X}function P(y){if(--y.usedTimes===0){let I=c.indexOf(y);c[I]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function H(y){o.remove(y)}function N(){o.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:E,acquireProgram:B,releaseProgram:P,releaseShaderCache:H,programs:c,dispose:N}}function a_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,w,g,_){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:g,group:_},i[t]=E):(E.id=f.id,E.object=f,E.geometry=p,E.material=m,E.materialVariant=a(f),E.groupOrder=w,E.renderOrder=f.renderOrder,E.z=g,E.group=_),t++,E}function l(f,p,m,w,g,_,E){E.reversedDepth===!0&&(g=-g);let B=o(f,p,m,w,g,_);m.transmission>0?n.push(B):m.transparent===!0?s.push(B):e.push(B)}function c(f,p,m,w,g,_){let E=o(f,p,m,w,g,_);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):e.unshift(E)}function h(f,p){e.length>1&&e.sort(f||o_),n.length>1&&n.sort(p||Ru),s.length>1&&s.sort(p||Ru)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function l_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Zt};break;case"SpotLight":e={position:new $,direction:new $,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var u_=0;function f_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new c_,e=h_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new pe,a=new pe;function o(c){let h=0,u=0,f=0,p=0,m=0,w=0,g=0,_=0,E=0,B=0,P=0,H=0,N=0,y=0,I=0,X=0;c.sort(f_);for(let Z=0,et=c.length;Z<et;Z++){let W=c[Z],nt=W.color,J=W.intensity,lt=W.distance,tt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Ni?tt=W.shadow.map.texture:tt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=nt.r*J,u+=nt.g*J,f+=nt.b*J;else if(W.isSunLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let at=W.shadow,mt=e.get(W);mt.shadowIntensity=at.intensity,mt.shadowBias=at.bias,mt.shadowNormalBias=at.normalBias,mt.shadowRadius=at.radius,mt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[m]=mt,n.sunShadowMap[m]=tt;let Lt=at.getViewportCount();for(let It=0;It<Lt;It++)n.sunShadowMatrix[w+It]=at.getMatrix(It),n.sunShadowCascade[w+It]=at._cascadeData[It];w+=Lt,m++}n.sun[p]=dt,p++}else if(W.isDirectionalLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let at=W.shadow,mt=e.get(W);mt.shadowIntensity=at.intensity,mt.shadowBias=at.bias,mt.shadowNormalBias=at.normalBias,mt.shadowRadius=at.radius,mt.shadowMapSize=at.mapSize,n.directionalShadow[g]=mt,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=W.shadow.matrix,H++}n.directional[g]=dt,g++}else if(W.isSpotLight){let dt=t.get(W);dt.position.setFromMatrixPosition(W.matrixWorld),dt.color.copy(nt).multiplyScalar(J),dt.distance=lt,dt.coneCos=Math.cos(W.angle),dt.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),dt.decay=W.decay,n.spot[E]=dt;let at=W.shadow;if(W.map&&(n.spotLightMap[I]=W.map,I++,at.updateMatrices(W),W.castShadow&&X++),n.spotLightMatrix[E]=at.matrix,W.castShadow){let mt=e.get(W);mt.shadowIntensity=at.intensity,mt.shadowBias=at.bias,mt.shadowNormalBias=at.normalBias,mt.shadowRadius=at.radius,mt.shadowMapSize=at.mapSize,n.spotShadow[E]=mt,n.spotShadowMap[E]=tt,y++}E++}else if(W.isRectAreaLight){let dt=t.get(W);dt.color.copy(nt).multiplyScalar(J),dt.halfWidth.set(W.width*.5,0,0),dt.halfHeight.set(0,W.height*.5,0),n.rectArea[B]=dt,B++}else if(W.isPointLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),dt.distance=W.distance,dt.decay=W.decay,W.castShadow){let at=W.shadow,mt=e.get(W);mt.shadowIntensity=at.intensity,mt.shadowBias=at.bias,mt.shadowNormalBias=at.normalBias,mt.shadowRadius=at.radius,mt.shadowMapSize=at.mapSize,mt.shadowCameraNear=at.camera.near,mt.shadowCameraFar=at.camera.far,n.pointShadow[_]=mt,n.pointShadowMap[_]=tt,n.pointShadowMatrix[_]=W.shadow.matrix,N++}n.point[_]=dt,_++}else if(W.isHemisphereLight){let dt=t.get(W);dt.skyColor.copy(W.color).multiplyScalar(J),dt.groundColor.copy(W.groundColor).multiplyScalar(J),n.hemi[P]=dt,P++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==_||D.spotLength!==E||D.rectAreaLength!==B||D.hemiLength!==P||D.numSunShadows!==m||D.numDirectionalShadows!==H||D.numPointShadows!==N||D.numSpotShadows!==y||D.numSpotMaps!==I)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=B,n.point.length=_,n.hemi.length=P,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.directionalShadowMatrix.length=H,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+I-X,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=X,D.sunLength=p,D.directionalLength=g,D.pointLength=_,D.spotLength=E,D.rectAreaLength=B,D.hemiLength=P,D.numSunShadows=m,D.numDirectionalShadows=H,D.numPointShadows=N,D.numSpotShadows=y,D.numSpotMaps=I,n.version=u_++)}function l(c,h){let u=0,f=0,p=0,m=0,w=0,g=0,_=h.matrixWorldInverse;for(let E=0,B=c.length;E<B;E++){let P=c[E];if(P.isSunLight){let H=n.sun[u];H.direction.setFromMatrixPosition(P.matrixWorld),H.direction.transformDirection(_),u++}else if(P.isDirectionalLight){let H=n.directional[f];H.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(_),f++}else if(P.isSpotLight){let H=n.spot[m];H.position.setFromMatrixPosition(P.matrixWorld),H.position.applyMatrix4(_),H.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(_),m++}else if(P.isRectAreaLight){let H=n.rectArea[w];H.position.setFromMatrixPosition(P.matrixWorld),H.position.applyMatrix4(_),a.identity(),r.copy(P.matrixWorld),r.premultiply(_),a.extractRotation(r),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),H.halfWidth.applyMatrix4(a),H.halfHeight.applyMatrix4(a),w++}else if(P.isPointLight){let H=n.point[p];H.position.setFromMatrixPosition(P.matrixWorld),H.position.applyMatrix4(_),p++}else if(P.isHemisphereLight){let H=n.hemi[g];H.direction.setFromMatrixPosition(P.matrixWorld),H.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new d_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var m_=`void main() {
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
}`,__=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],x_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Lu=new pe,Cr=new $,gc=new $;function y_(i,t,e){let n=new bi,s=new Dt,r=new Dt,a=new Ue,o=new ka,l=new za,c={},h=e.maxTextureSize,u={[Li]:Re,[Re]:Li,[Ke]:Ke},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new le(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let _=this.type;this.render=function(N,y,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;this.type===Mh&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let X=i.getRenderTarget(),D=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),et=i.state;et.setBlending(Zi),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let W=_!==this.type;W&&y.traverse(function(nt){nt.material&&(Array.isArray(nt.material)?nt.material.forEach(J=>J.needsUpdate=!0):nt.material.needsUpdate=!0)});for(let nt=0,J=N.length;nt<J;nt++){let lt=N[nt],tt=lt.shadow;if(tt===void 0){ce("WebGLShadowMap:",lt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let dt=tt.getFrameExtents();s.multiply(dt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,tt.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=at,tt.map===null||W===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===Is){if(lt.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new Cn(s.x,s.y,{format:Ni,type:Wn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),tt.map.texture.name=lt.name+".shadowMap",tt.map.depthTexture=new pi(s.x,s.y,un),tt.map.depthTexture.name=lt.name+".shadowMapDepth",tt.map.depthTexture.format=jn,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=We,tt.map.depthTexture.magFilter=We}else lt.isPointLight?(tt.map=new Pr(s.x),tt.map.depthTexture=new nr(s.x,Hn)):(tt.map=new Cn(s.x,s.y),tt.map.depthTexture=new pi(s.x,s.y,Hn)),tt.map.depthTexture.name=lt.name+".shadowMap",tt.map.depthTexture.format=jn,this.type===xr?(tt.map.depthTexture.compareFunction=at?sc:ic,tt.map.depthTexture.minFilter=vn,tt.map.depthTexture.magFilter=vn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=We,tt.map.depthTexture.magFilter=We);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let mt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();lt.isPointLight!==!0&&tt.updateMatrices(lt,I);let Lt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:I.layers;for(let It=0;It<mt;It++){let zt=tt.getCamera(It);if(lt.isPointLight){let pt=tt.camera,St=tt.matrix,Rt=lt.distance||pt.far;Rt!==pt.far&&(pt.far=Rt,pt.updateProjectionMatrix()),Cr.setFromMatrixPosition(lt.matrixWorld),pt.position.copy(Cr),gc.copy(pt.position),gc.add(__[It]),pt.up.copy(x_[It]),pt.lookAt(gc),pt.updateMatrixWorld(),St.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Lu.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Lu,pt.coordinateSystem,pt.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,It),i.clear();else{It===0&&(i.setRenderTarget(tt.map),i.clear());let pt=tt.getViewport(It);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),et.viewport(a)}n=tt.getFrustum(It),P(y,I,zt,lt,Lt,this.type)}tt.isPointLightShadow!==!0&&this.type===Is&&E(tt,I),tt.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(X,D,Z)};function E(N,y){let I=t.update(w);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null?N.mapPass=new Cn(s.x,s.y,{format:Ni,type:Wn}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),f.uniforms.shadow_pass.value=N.map.depthTexture,f.uniforms.resolution.value.set(N.map.width,N.map.height),f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(y,null,I,f,w,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value.set(N.map.width,N.map.height),p.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(y,null,I,p,w,null)}function B(N,y,I,X){let D=null,Z=I.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(Z!==void 0)D=Z;else if(D=I.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let et=D.uuid,W=y.uuid,nt=c[et];nt===void 0&&(nt={},c[et]=nt);let J=nt[W];J===void 0&&(J=D.clone(),nt[W]=J,y.addEventListener("dispose",H)),D=J}if(D.visible=y.visible,D.wireframe=y.wireframe,X===Is?D.side=y.shadowSide!==null?y.shadowSide:y.side:D.side=y.shadowSide!==null?y.shadowSide:u[y.side],D.alphaMap=y.alphaMap,D.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,D.map=y.map,D.clipShadows=y.clipShadows,D.clippingPlanes=y.clippingPlanes,D.clipIntersection=y.clipIntersection,D.displacementMap=y.displacementMap,D.displacementScale=y.displacementScale,D.displacementBias=y.displacementBias,D.wireframeLinewidth=y.wireframeLinewidth,D.linewidth=y.linewidth,I.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let et=i.properties.get(D);et.light=I}return D}function P(N,y,I,X,D,Z){if(N.visible===!1)return;if(N.layers.test(D)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&Z===Is)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld);let nt=t.update(N),J=N.material;if(Array.isArray(J)){let lt=nt.groups;for(let tt=0,dt=lt.length;tt<dt;tt++){let at=lt[tt],mt=J[at.materialIndex];if(mt&&mt.visible){let Lt=B(N,mt,X,Z);N.onBeforeShadow(i,N,y,I,nt,Lt,at),i.renderBufferDirect(I,null,nt,Lt,N,at),N.onAfterShadow(i,N,y,I,nt,Lt,at)}}}else if(J.visible){let lt=B(N,J,X,Z);N.onBeforeShadow(i,N,y,I,nt,lt,null),i.renderBufferDirect(I,null,nt,lt,N,null),N.onAfterShadow(i,N,y,I,nt,lt,null)}}let W=N.children;for(let nt=0,J=W.length;nt<J;nt++)P(W[nt],y,I,X,D,Z)}function H(N){N.target.removeEventListener("dispose",H);for(let I in c){let X=c[I],D=N.target.uuid;D in X&&(X[D].dispose(),delete X[D])}}}function v_(i,t){function e(){let d=!1,S=new Ue,F=null,v=new Ue(0,0,0,0);return{setMask:function(C){F!==C&&!d&&(i.colorMask(C,C,C,C),F=C)},setLocked:function(C){d=C},setClear:function(C,q,ut,A,V){V===!0&&(C*=A,q*=A,ut*=A),S.set(C,q,ut,A),v.equals(S)===!1&&(i.clearColor(C,q,ut,A),v.copy(S))},reset:function(){d=!1,F=null,v.set(-1,0,0,0)}}}function n(){let d=!1,S=!1,F=null,v=null,C=null;return{setReversed:function(q){if(S!==q){let ut=t.get("EXT_clip_control");q?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),S=q;let A=C;C=null,this.setClear(A)}},getReversed:function(){return S},setTest:function(q){q?Et(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(q){F!==q&&!d&&(i.depthMask(q),F=q)},setFunc:function(q){if(S&&(q=eu[q]),v!==q){switch(q){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}v=q}},setLocked:function(q){d=q},setClear:function(q){C!==q&&(C=q,S&&(q=1-q),i.clearDepth(q))},reset:function(){d=!1,F=null,v=null,C=null,S=!1}}}function s(){let d=!1,S=null,F=null,v=null,C=null,q=null,ut=null,A=null,V=null;return{setTest:function(it){d||(it?Et(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(it){S!==it&&!d&&(i.stencilMask(it),S=it)},setFunc:function(it,O,ct){(F!==it||v!==O||C!==ct)&&(i.stencilFunc(it,O,ct),F=it,v=O,C=ct)},setOp:function(it,O,ct){(q!==it||ut!==O||A!==ct)&&(i.stencilOp(it,O,ct),q=it,ut=O,A=ct)},setLocked:function(it){d=it},setClear:function(it){V!==it&&(i.clearStencil(it),V=it)},reset:function(){d=!1,S=null,F=null,v=null,C=null,q=null,ut=null,A=null,V=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],w=null,g=!1,_=null,E=null,B=null,P=null,H=null,N=null,y=null,I=new Zt(0,0,0),X=0,D=!1,Z=null,et=null,W=null,nt=null,J=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,dt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(at)[1]),tt=dt>=1):at.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),tt=dt>=2);let mt=null,Lt={},It=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),pt=new Ue().fromArray(It),St=new Ue().fromArray(zt);function Rt(d,S,F,v){let C=new Uint8Array(4),q=i.createTexture();i.bindTexture(d,q),i.texParameteri(d,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(d,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<F;ut++)d===i.TEXTURE_3D||d===i.TEXTURE_2D_ARRAY?i.texImage3D(S,0,i.RGBA,1,1,v,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(S+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return q}let Ot={};Ot[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(_s),Tt(!1),Ut(Fl),Et(i.CULL_FACE),wt(Zi);function Et(d){h[d]!==!0&&(i.enable(d),h[d]=!0)}function Nt(d){h[d]!==!1&&(i.disable(d),h[d]=!1)}function ee(d,S){return d===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===S&&f[i.READ_FRAMEBUFFER]===S?!1:(i.bindFramebuffer(i.FRAMEBUFFER,S),f[i.DRAW_FRAMEBUFFER]=S,f[i.READ_FRAMEBUFFER]=S,!0):f[d]===S?!1:(i.bindFramebuffer(d,S),f[d]=S,!0)}function xt(d){return d===i.FRAMEBUFFER&&(d=i.DRAW_FRAMEBUFFER),f[d]||null}function Bt(d,S){let F=m,v=!1;if(d){F=p.get(S),F===void 0&&(F=[],p.set(S,F));let C=d.textures;if(F.length!==C.length||F[0]!==i.COLOR_ATTACHMENT0){for(let q=0,ut=C.length;q<ut;q++)F[q]=i.COLOR_ATTACHMENT0+q;F.length=C.length,v=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,v=!0);v&&i.drawBuffers(F)}function se(d){return w!==d?(i.useProgram(d),w=d,!0):!1}let ht={[Ji]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ht[wh]=i.MIN,ht[Eh]=i.MAX;let Mt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(d,S,F,v,C,q,ut,A,V,it){if(d===Zi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(Et(i.BLEND),g=!0),d!==Sh){if(d!==_||it!==D){if((E!==Ji||H!==Ji)&&(i.blendEquation(i.FUNC_ADD),E=Ji,H=Ji),it)switch(d){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",d);break}else switch(d){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",d);break}B=null,P=null,N=null,y=null,I.set(0,0,0),X=0,_=d,D=it}return}C=C||S,q=q||F,ut=ut||v,(S!==E||C!==H)&&(i.blendEquationSeparate(ht[S],ht[C]),E=S,H=C),(F!==B||v!==P||q!==N||ut!==y)&&(i.blendFuncSeparate(Mt[F],Mt[v],Mt[q],Mt[ut]),B=F,P=v,N=q,y=ut),(A.equals(I)===!1||V!==X)&&(i.blendColor(A.r,A.g,A.b,V),I.copy(A),X=V),_=d,D=!1}function Ct(d,S){d.side===Ke?Nt(i.CULL_FACE):Et(i.CULL_FACE);let F=d.side===Re;S&&(F=!F),Tt(F),d.blending===Ls&&d.transparent===!1?wt(Zi):wt(d.blending,d.blendEquation,d.blendSrc,d.blendDst,d.blendEquationAlpha,d.blendSrcAlpha,d.blendDstAlpha,d.blendColor,d.blendAlpha,d.premultipliedAlpha),a.setFunc(d.depthFunc),a.setTest(d.depthTest),a.setMask(d.depthWrite),r.setMask(d.colorWrite);let v=d.stencilWrite;o.setTest(v),v&&(o.setMask(d.stencilWriteMask),o.setFunc(d.stencilFunc,d.stencilRef,d.stencilFuncMask),o.setOp(d.stencilFail,d.stencilZFail,d.stencilZPass)),$t(d.polygonOffset,d.polygonOffsetFactor,d.polygonOffsetUnits),d.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(d){Z!==d&&(d?i.frontFace(i.CW):i.frontFace(i.CCW),Z=d)}function Ut(d){d!==yh?(Et(i.CULL_FACE),d!==et&&(d===Fl?i.cullFace(i.BACK):d===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),et=d}function Ft(d){d!==W&&(tt&&i.lineWidth(d),W=d)}function $t(d,S,F){d?(Et(i.POLYGON_OFFSET_FILL),(nt!==S||J!==F)&&(nt=S,J=F,a.getReversed()&&(S=-S,F=-F),i.polygonOffset(S,F))):Nt(i.POLYGON_OFFSET_FILL)}function Jt(d){d?Et(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Gt(d){d===void 0&&(d=i.TEXTURE0+lt-1),mt!==d&&(i.activeTexture(d),mt=d)}function Y(d,S,F){F===void 0&&(mt===null?F=i.TEXTURE0+lt-1:F=mt);let v=Lt[F];v===void 0&&(v={type:void 0,texture:void 0},Lt[F]=v),(v.type!==d||v.texture!==S)&&(mt!==F&&(i.activeTexture(F),mt=F),i.bindTexture(d,S||Ot[d]),v.type=d,v.texture=S)}function ge(){let d=Lt[mt];d!==void 0&&d.type!==void 0&&(i.bindTexture(d.type,null),d.type=void 0,d.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(d){he("WebGLState:",d)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(d){he("WebGLState:",d)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(d){he("WebGLState:",d)}}function jt(){try{i.texSubImage3D(...arguments)}catch(d){he("WebGLState:",d)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(d){he("WebGLState:",d)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(d){he("WebGLState:",d)}}function G(){try{i.texStorage2D(...arguments)}catch(d){he("WebGLState:",d)}}function M(){try{i.texStorage3D(...arguments)}catch(d){he("WebGLState:",d)}}function Q(){try{i.texImage2D(...arguments)}catch(d){he("WebGLState:",d)}}function ft(){try{i.texImage3D(...arguments)}catch(d){he("WebGLState:",d)}}function x(d){return u[d]!==void 0?u[d]:i.getParameter(d)}function U(d,S){u[d]!==S&&(i.pixelStorei(d,S),u[d]=S)}function z(d){pt.equals(d)===!1&&(i.scissor(d.x,d.y,d.z,d.w),pt.copy(d))}function b(d){St.equals(d)===!1&&(i.viewport(d.x,d.y,d.z,d.w),St.copy(d))}function T(d,S){let F=c.get(S);F===void 0&&(F=new WeakMap,c.set(S,F));let v=F.get(d);v===void 0&&(v=i.getUniformBlockIndex(S,d.name),i.uniformBlockBinding(S,v,v),F.set(d,v))}function L(d,S,F){let C=c.get(S).get(d);l[C]!==F&&(i.bindBufferBase(i.UNIFORM_BUFFER,C,F),l[C]=F)}function K(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},mt=null,Lt={},f={},l={},p=new WeakMap,m=[],w=null,g=!1,_=null,E=null,B=null,P=null,H=null,N=null,y=null,I=new Zt(0,0,0),X=0,D=!1,Z=null,et=null,W=null,nt=null,J=null,pt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Nt,bindFramebuffer:ee,getBoundFramebuffer:xt,drawBuffers:Bt,useProgram:se,setBlending:wt,setMaterial:Ct,setFlipSided:Tt,setCullFace:Ut,setLineWidth:Ft,setPolygonOffset:$t,setScissorTest:Jt,activeTexture:Gt,bindTexture:Y,unbindTexture:ge,compressedTexImage2D:kt,compressedTexImage3D:re,texImage2D:Q,texImage3D:ft,pixelStorei:U,getParameter:x,updateUBOMapping:T,uniformBlockBinding:L,texStorage2D:G,texStorage3D:M,texSubImage2D:Pt,texSubImage3D:jt,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ht,scissor:z,viewport:b,reset:K}}function M_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,w=new FinalizationRegistry(G=>m.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,M){return g?new OffscreenCanvas(G,M):js("canvas")}function E(G,M,Q){let ft=1,x=Ht(G);if((x.width>Q||x.height>Q)&&(ft=Q/Math.max(x.width,x.height)),ft<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let U=Math.floor(ft*x.width),z=Math.floor(ft*x.height);f===void 0&&(f=_(U,z));let b=M?_(U,z):f;return b.width=U,b.height=z,b.getContext("2d").drawImage(G,0,0,U,z),ce("WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+U+"x"+z+")."),b}else return"data"in G&&ce("WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),G;return G}function B(G){return G.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function P(G){i.generateMipmap(G)}function H(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(G,M,Q,ft,x,U=!1){if(G!==null){if(i[G]!==void 0)return i[G];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let z;ft&&(z=t.get("EXT_texture_norm16"),z||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let b=M;if(M===i.RED&&(Q===i.FLOAT&&(b=i.R32F),Q===i.HALF_FLOAT&&(b=i.R16F),Q===i.UNSIGNED_BYTE&&(b=i.R8),Q===i.UNSIGNED_SHORT&&z&&(b=z.R16_EXT),Q===i.SHORT&&z&&(b=z.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(b=i.R8UI),Q===i.UNSIGNED_SHORT&&(b=i.R16UI),Q===i.UNSIGNED_INT&&(b=i.R32UI),Q===i.BYTE&&(b=i.R8I),Q===i.SHORT&&(b=i.R16I),Q===i.INT&&(b=i.R32I)),M===i.RG&&(Q===i.FLOAT&&(b=i.RG32F),Q===i.HALF_FLOAT&&(b=i.RG16F),Q===i.UNSIGNED_BYTE&&(b=i.RG8),Q===i.UNSIGNED_SHORT&&z&&(b=z.RG16_EXT),Q===i.SHORT&&z&&(b=z.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(b=i.RG8UI),Q===i.UNSIGNED_SHORT&&(b=i.RG16UI),Q===i.UNSIGNED_INT&&(b=i.RG32UI),Q===i.BYTE&&(b=i.RG8I),Q===i.SHORT&&(b=i.RG16I),Q===i.INT&&(b=i.RG32I)),M===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(b=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(b=i.RGB16UI),Q===i.UNSIGNED_INT&&(b=i.RGB32UI),Q===i.BYTE&&(b=i.RGB8I),Q===i.SHORT&&(b=i.RGB16I),Q===i.INT&&(b=i.RGB32I)),M===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(b=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(b=i.RGBA16UI),Q===i.UNSIGNED_INT&&(b=i.RGBA32UI),Q===i.BYTE&&(b=i.RGBA8I),Q===i.SHORT&&(b=i.RGBA16I),Q===i.INT&&(b=i.RGBA32I)),M===i.RGB&&(Q===i.UNSIGNED_SHORT&&z&&(b=z.RGB16_EXT),Q===i.SHORT&&z&&(b=z.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(b=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(b=i.R11F_G11F_B10F)),M===i.RGBA){let T=U?$s:Me.getTransfer(x);Q===i.FLOAT&&(b=i.RGBA32F),Q===i.HALF_FLOAT&&(b=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(b=T===Ie?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&z&&(b=z.RGBA16_EXT),Q===i.SHORT&&z&&(b=z.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(b=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(b=i.RGB5_A1)}return(b===i.R16F||b===i.R32F||b===i.RG16F||b===i.RG32F||b===i.RGBA16F||b===i.RGBA32F)&&t.get("EXT_color_buffer_float"),b}function y(G,M){let Q;return G?M===null||M===Hn||M===ji?Q=i.DEPTH24_STENCIL8:M===un?Q=i.DEPTH32F_STENCIL8:M===Ds&&(Q=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===ji?Q=i.DEPTH_COMPONENT24:M===un?Q=i.DEPTH_COMPONENT32F:M===Ds&&(Q=i.DEPTH_COMPONENT16),Q}function I(G,M){return B(G)===!0||G.isFramebufferTexture&&G.minFilter!==We&&G.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?M.mipmaps.length:1}function X(G){let M=new WeakRef(G);n.get(G).__ref=M,m.add(M),w.register(G,M,M)}function D(G){let M=n.get(G).__ref;M!==void 0&&(m.delete(M),w.unregister(M))}function Z(G){W(G.target)}function et(G){nt(G.target)}function W(G){G.removeEventListener("dispose",Z),D(G),lt(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function nt(G){G.removeEventListener("dispose",et),D(G),dt(G)}function J(){for(let G of m){let M=G.deref();M!==void 0&&(M.isRenderTarget===!0?nt(M):W(M))}m.clear(),u.clear()}function lt(G){let M=n.get(G);if(M.__webglInit===void 0)return;let Q=G.source,ft=p.get(Q);if(ft){let x=ft[M.__cacheKey];x.usedTimes--,x.usedTimes===0&&tt(G),Object.keys(ft).length===0&&p.delete(Q)}n.remove(G)}function tt(G){let M=n.get(G);i.deleteTexture(M.__webglTexture);let Q=G.source,ft=p.get(Q);delete ft[M.__cacheKey],a.memory.textures--}function dt(G){let M=n.get(G);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Q=G.depthTexture;if(Q&&Q.renderTarget===G&&W(Q),G.isWebGLCubeRenderTarget)for(let x=0;x<6;x++){if(Array.isArray(M.__webglFramebuffer[x]))for(let U=0;U<M.__webglFramebuffer[x].length;U++)i.deleteFramebuffer(M.__webglFramebuffer[x][U]);else i.deleteFramebuffer(M.__webglFramebuffer[x]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[x])}else{if(Array.isArray(M.__webglFramebuffer))for(let x=0;x<M.__webglFramebuffer.length;x++)i.deleteFramebuffer(M.__webglFramebuffer[x]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let x=0;x<M.__webglColorRenderbuffer.length;x++)M.__webglColorRenderbuffer[x]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[x]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ft=G.textures;for(let x=0,U=ft.length;x<U;x++){let z=n.get(ft[x]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(ft[x])}n.remove(G)}let at=0;function mt(){at=0}function Lt(){return at}function It(G){at=G}function zt(){let G=at;return G>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,G}function pt(G){let M=[];return M.push(G.wrapS),M.push(G.wrapT),M.push(G.wrapR||0),M.push(G.magFilter),M.push(G.minFilter),M.push(G.anisotropy),M.push(G.internalFormat),M.push(G.format),M.push(G.type),M.push(G.generateMipmaps),M.push(G.mipmapsAutoUpdate),M.push(G.premultiplyAlpha),M.push(G.flipY),M.push(G.unpackAlignment),M.push(G.colorSpace),M.join()}function St(G,M){let Q=n.get(G);if(G.isVideoTexture&&jt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Q.__version!==G.version){let ft=G.image;if(ft===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(Q,G,M);return}}else G.isExternalTexture&&(Q.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+M)}function Rt(G,M){let Q=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Q.__version!==G.version){wt(Q,G,M);return}else G.isExternalTexture&&(Q.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+M)}function Ot(G,M){let Q=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Q.__version!==G.version){wt(Q,G,M);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+M)}function Et(G,M){let Q=n.get(G);if(G.version>0&&Q.__version!==G.version){Ct(Q,G,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+M)}let Nt={[Sa]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},ee={[We]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},xt={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function Bt(G,M){let Q=M.magFilter,ft=M.minFilter;if(M.type===un&&M.format!==jn&&M.format!==ei&&t.has("OES_texture_float_linear")===!1&&((Q!==We||ft!==We&&ft!==Qa)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=We,ft=ft!==We&&ft!==vn&&M.mipmaps.length>0?Qa:We),i.texParameteri(G,i.TEXTURE_WRAP_S,Nt[M.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,Nt[M.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,Nt[M.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,ee[Q]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,ee[ft]),M.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===We||M.minFilter!==Jl&&M.minFilter!==$i||M.type===un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let x=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(G,M){let Q=!1;G.__webglInit===void 0&&(G.__webglInit=!0,M.addEventListener("dispose",Z),X(M));let ft=M.source,x=p.get(ft);x===void 0&&(x={},p.set(ft,x));let U=pt(M);if(U!==G.__cacheKey){x[U]===void 0&&(x[U]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),x[U].usedTimes++;let z=x[G.__cacheKey];z!==void 0&&(x[G.__cacheKey].usedTimes--,z.usedTimes===0&&tt(M)),G.__cacheKey=U,G.__webglTexture=x[U].texture}return Q}function ht(G,M,Q){return Math.floor(Math.floor(G/Q)/M)}function Mt(G,M,Q,ft){let U=G.updateRanges;if(U.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Q,ft,M.data);else{U.sort((K,d)=>K.start-d.start);let z=0;for(let K=1;K<U.length;K++){let d=U[z],S=U[K],F=d.start+d.count,v=ht(S.start,M.width,4),C=ht(d.start,M.width,4);S.start<=F+1&&v===C&&ht(S.start+S.count-1,M.width,4)===v?d.count=Math.max(d.count,S.start+S.count-d.start):(++z,U[z]=S)}U.length=z+1;let b=e.getParameter(i.UNPACK_ROW_LENGTH),T=e.getParameter(i.UNPACK_SKIP_PIXELS),L=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let K=0,d=U.length;K<d;K++){let S=U[K],F=Math.floor(S.start/4),v=Math.ceil(S.count/4),C=F%M.width,q=Math.floor(F/M.width),ut=v,A=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,C),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,C,q,ut,A,Q,ft,M.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,b),e.pixelStorei(i.UNPACK_SKIP_PIXELS,T),e.pixelStorei(i.UNPACK_SKIP_ROWS,L)}}function wt(G,M,Q){let ft=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ft=i.TEXTURE_3D);let x=se(G,M),U=M.source;e.bindTexture(ft,G.__webglTexture,i.TEXTURE0+Q);let z=n.get(U);if(U.version!==z.__version||x===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let A=Me.getPrimaries(Me.workingColorSpace),V=M.colorSpace===gi?null:Me.getPrimaries(M.colorSpace),it=M.colorSpace===gi||A===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let T=E(M.image,!1,s.maxTextureSize);T=Vt(M,T);let L=r.convert(M.format,M.colorSpace),K=r.convert(M.type),d=N(M.internalFormat,L,K,M.normalized,M.colorSpace,M.isVideoTexture);Bt(ft,M);let S,F=M.mipmaps,v=M.isVideoTexture!==!0,C=z.__version===void 0||x===!0,q=U.dataReady,ut=I(M,T);if(M.isDepthTexture)d=y(M.format===ei,M.type),C&&(v?e.texStorage2D(i.TEXTURE_2D,1,d,T.width,T.height):e.texImage2D(i.TEXTURE_2D,0,d,T.width,T.height,0,L,K,null));else if(M.isDataTexture)if(F.length>0){v&&C&&e.texStorage2D(i.TEXTURE_2D,ut,d,F[0].width,F[0].height);for(let A=0,V=F.length;A<V;A++)S=F[A],v?q&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,S.width,S.height,L,K,S.data):e.texImage2D(i.TEXTURE_2D,A,d,S.width,S.height,0,L,K,S.data);M.generateMipmaps=!1}else v?(C&&e.texStorage2D(i.TEXTURE_2D,ut,d,T.width,T.height),q&&Mt(M,T,L,K)):e.texImage2D(i.TEXTURE_2D,0,d,T.width,T.height,0,L,K,T.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){v&&C&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,d,F[0].width,F[0].height,T.depth);for(let A=0,V=F.length;A<V;A++)if(S=F[A],M.format!==Ln)if(L!==null)if(v){if(q)if(M.layerUpdates.size>0){let it=pc(S.width,S.height,M.format,M.type);for(let O of M.layerUpdates){let ct=S.data.subarray(O*it/S.data.BYTES_PER_ELEMENT,(O+1)*it/S.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,O,S.width,S.height,1,L,ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,S.width,S.height,T.depth,L,S.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,A,d,S.width,S.height,T.depth,0,S.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,S.width,S.height,T.depth,L,K,S.data):e.texImage3D(i.TEXTURE_2D_ARRAY,A,d,S.width,S.height,T.depth,0,L,K,S.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{v&&C&&e.texStorage2D(i.TEXTURE_2D,ut,d,F[0].width,F[0].height);for(let A=0,V=F.length;A<V;A++)S=F[A],M.format!==Ln?L!==null?v?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,A,0,0,S.width,S.height,L,S.data):e.compressedTexImage2D(i.TEXTURE_2D,A,d,S.width,S.height,0,S.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?q&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,S.width,S.height,L,K,S.data):e.texImage2D(i.TEXTURE_2D,A,d,S.width,S.height,0,L,K,S.data)}else if(M.isDataArrayTexture)if(v){if(C&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,d,T.width,T.height,T.depth),q)if(M.layerUpdates.size>0){let A=pc(T.width,T.height,M.format,M.type);for(let V of M.layerUpdates){let it=T.data.subarray(V*A/T.data.BYTES_PER_ELEMENT,(V+1)*A/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,T.width,T.height,1,L,K,it)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,L,K,T.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,d,T.width,T.height,T.depth,0,L,K,T.data);else if(M.isData3DTexture)v?(C&&e.texStorage3D(i.TEXTURE_3D,ut,d,T.width,T.height,T.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,L,K,T.data)):e.texImage3D(i.TEXTURE_3D,0,d,T.width,T.height,T.depth,0,L,K,T.data);else if(M.isFramebufferTexture){if(C)if(v)e.texStorage2D(i.TEXTURE_2D,ut,d,T.width,T.height);else{let A=T.width,V=T.height;for(let it=0;it<ut;it++)e.texImage2D(i.TEXTURE_2D,it,d,A,V,0,L,K,null),A>>=1,V>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let A=i.canvas;if(A.getAttribute("content")!=="drawable"&&A.setAttribute("content","drawable"),T.hasAttribute("drawable")||T.setAttribute("drawable",""),T.parentNode!==A){A.appendChild(T),u.add(M),A.onpaint=ct=>{let j=ct.changedElements;for(let st of u)j.includes(st.image)&&(st.needsUpdate=!0)},A.requestPaint();return}let V;try{V=A.getElementImageDefaultSize(T)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;A.requestPaint();return}let it=Math.ceil(V.width),O=Math.ceil(V.height);if(it===0||O===0)return;(C||G.__width!==it||G.__height!==O)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,it,O,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=it,G.__height=O),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,T,{width:it,height:O}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(F.length>0){if(v&&C){let A=Ht(F[0]);e.texStorage2D(i.TEXTURE_2D,ut,d,A.width,A.height)}for(let A=0,V=F.length;A<V;A++)S=F[A],v?q&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,L,K,S):e.texImage2D(i.TEXTURE_2D,A,d,L,K,S);M.generateMipmaps=!1}else if(v){if(C){let A=Ht(T);e.texStorage2D(i.TEXTURE_2D,ut,d,A.width,A.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,L,K,T)}else e.texImage2D(i.TEXTURE_2D,0,d,L,K,T);B(M)&&M.mipmapsAutoUpdate===!0&&P(ft),z.__version=U.version,M.onUpdate&&M.onUpdate(M)}G.__version=M.version}function Ct(G,M,Q){if(M.image.length!==6)return;let ft=se(G,M),x=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+Q);let U=n.get(x);if(x.version!==U.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let z=Me.getPrimaries(Me.workingColorSpace),b=M.colorSpace===gi?null:Me.getPrimaries(M.colorSpace),T=M.colorSpace===gi||z===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let L=M.isCompressedTexture||M.image[0].isCompressedTexture,K=M.image[0]&&M.image[0].isDataTexture,d=[];for(let O=0;O<6;O++)!L&&!K?d[O]=E(M.image[O],!0,s.maxCubemapSize):d[O]=K?M.image[O].image:M.image[O],d[O]=Vt(M,d[O]);let S=d[0],F=r.convert(M.format,M.colorSpace),v=r.convert(M.type),C=N(M.internalFormat,F,v,M.normalized,M.colorSpace),q=M.isVideoTexture!==!0,ut=U.__version===void 0||ft===!0,A=x.dataReady,V=I(M,S);Bt(i.TEXTURE_CUBE_MAP,M);let it;if(M.isDepthTexture){if(C=y(M.format===ei,M.type),ut)if(q)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,C,S.width,S.height);else for(let O=0;O<6;O++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,S.width,S.height,0,F,v,null)}else if(L){q&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,V,C,S.width,S.height);for(let O=0;O<6;O++){it=d[O].mipmaps;for(let ct=0;ct<it.length;ct++){let j=it[ct];M.format!==Ln?F!==null?q?A&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct,0,0,j.width,j.height,F,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct,C,j.width,j.height,0,j.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct,0,0,j.width,j.height,F,v,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct,C,j.width,j.height,0,F,v,j.data)}}}else{if(it=M.mipmaps,q&&ut){it.length>0&&V++;let O=Ht(d[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,V,C,O.width,O.height)}for(let O=0;O<6;O++)if(K){q?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,d[O].width,d[O].height,F,v,d[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,d[O].width,d[O].height,0,F,v,d[O].data);for(let ct=0;ct<it.length;ct++){let st=it[ct].image[O].image;q?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct+1,0,0,st.width,st.height,F,v,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct+1,C,st.width,st.height,0,F,v,st.data)}}else{q?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,F,v,d[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,F,v,d[O]);for(let ct=0;ct<it.length;ct++){let j=it[ct];q?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct+1,0,0,F,v,j.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct+1,C,F,v,j.image[O])}}}B(M)&&M.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),U.__version=x.version,M.onUpdate&&M.onUpdate(M)}G.__version=M.version}function Tt(G,M,Q,ft,x,U){let z=r.convert(Q.format,Q.colorSpace),b=r.convert(Q.type),T=N(Q.internalFormat,z,b,Q.normalized,Q.colorSpace),L=n.get(M),K=n.get(Q);if(K.__renderTarget=M,!L.__hasExternalTextures){let d=Math.max(1,M.width>>U),S=Math.max(1,M.height>>U);x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?e.texImage3D(x,U,T,d,S,M.depth,0,z,b,null):e.texImage2D(x,U,T,d,S,0,z,b,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,x,K.__webglTexture,0,re(M)):(x===i.TEXTURE_2D||x>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&x<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,x,K.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(G,M,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,G),M.depthBuffer){let ft=M.depthTexture,x=ft&&ft.isDepthTexture?ft.type:null,U=y(M.stencilBuffer,x),z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(M),U,M.width,M.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(M),U,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,U,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,G)}else{let ft=M.textures;for(let x=0;x<ft.length;x++){let U=ft[x],z=r.convert(U.format,U.colorSpace),b=r.convert(U.type),T=N(U.internalFormat,z,b,U.normalized,U.colorSpace);Pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(M),T,M.width,M.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(M),T,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,T,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(G,M,Q){let ft=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let x=n.get(M.depthTexture);x.__renderTarget=M;let U=ft?M.depthTexture.image[0]:M.depthTexture.image;(!x.__webglTexture||U.width!==M.width||U.height!==M.height)&&(U.width=M.width,U.height=M.height,M.depthTexture.needsUpdate=!0),ft?Et(M.depthTexture,0):St(M.depthTexture,0);let z=x.__webglTexture,b=re(M),T=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,L=M.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===jn)Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,T,z,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,L,T,z,0);else if(M.depthTexture.format===ei)Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,T,z,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,L,T,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(G){let M=n.get(G),Q=G.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==G.depthTexture){let ft=G.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ft){let x=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ft.removeEventListener("dispose",x)};ft.addEventListener("dispose",x),M.__depthDisposeCallback=x}M.__boundDepthTexture=ft}if(G.depthTexture&&!M.__autoAllocateDepthBuffer)if(Q)for(let ft=0;ft<6;ft++)Ft(M.__webglFramebuffer[ft],G,ft);else G.texture.mipmaps.length>0?Ft(M.__webglFramebuffer[0],G,0):Ft(M.__webglFramebuffer,G,0);else if(Q){M.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ft]),M.__webglDepthbuffer[ft]===void 0)M.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ut(M.__webglDepthbuffer[ft],G,!1);else{let x=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,U)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ut(M.__webglDepthbuffer,G,!1);else{let x=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,U)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(G,M,Q){let ft=n.get(G);M!==void 0&&Tt(ft.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$t(G)}function Gt(G){let M=G.texture,Q=n.get(G),ft=n.get(M);G.addEventListener("dispose",et),X(G);let x=G.textures,U=G.isWebGLCubeRenderTarget===!0,z=x.length>1;if(z||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=M.version,a.memory.textures++),U){Q.__webglFramebuffer=[];for(let b=0;b<6;b++)if(M.mipmaps.length>0){Q.__webglFramebuffer[b]=[];for(let T=0;T<M.mipmaps.length;T++)Q.__webglFramebuffer[b][T]=i.createFramebuffer()}else Q.__webglFramebuffer[b]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let b=0;b<M.mipmaps.length;b++)Q.__webglFramebuffer[b]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(z)for(let b=0,T=x.length;b<T;b++){let L=n.get(x[b]);L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&Pt(G)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let b=0;b<x.length;b++){let T=x[b];Q.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[b]);let L=r.convert(T.format,T.colorSpace),K=r.convert(T.type),d=N(T.internalFormat,L,K,T.normalized,T.colorSpace,G.isXRRenderTarget===!0),S=re(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,S,d,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,Q.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(Q.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,M);for(let b=0;b<6;b++)if(M.mipmaps.length>0)for(let T=0;T<M.mipmaps.length;T++)Tt(Q.__webglFramebuffer[b][T],G,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,T);else Tt(Q.__webglFramebuffer[b],G,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);B(M)?P(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(z){for(let b=0,T=x.length;b<T;b++){let L=x[b],K=n.get(L),d=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(d=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(d,K.__webglTexture),Bt(d,L),Tt(Q.__webglFramebuffer,G,L,i.COLOR_ATTACHMENT0+b,d,0),B(L)&&P(d)}e.unbindTexture()}else{let b=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(b=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(b,ft.__webglTexture),Bt(b,M),M.mipmaps.length>0)for(let T=0;T<M.mipmaps.length;T++)Tt(Q.__webglFramebuffer[T],G,M,i.COLOR_ATTACHMENT0,b,T);else Tt(Q.__webglFramebuffer,G,M,i.COLOR_ATTACHMENT0,b,0);B(M)?P(b):M.mipmaps.length>0&&i.texParameteri(b,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&$t(G)}function Y(G){let M=G.textures;for(let Q=0,ft=M.length;Q<ft;Q++){let x=M[Q];if(B(x)&&x.mipmapsAutoUpdate===!0){let U=H(G),z=n.get(x).__webglTexture;e.bindTexture(U,z),P(U),e.unbindTexture()}}}let ge=[];function kt(G){if(G.samples>0){if(Pt(G)===!1){let M=G.textures,Q=G.width,ft=G.height,x=i.COLOR_BUFFER_BIT,U=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(G),b=M.length>1;if(b)for(let L=0;L<M.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let L=0;L<M.length;L++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(x|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(x|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[L]);let K=n.get(M[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,Q,ft,0,0,Q,ft,x,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+L),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&ge.push(U),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let L=0;L<M.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,z.__webglColorRenderbuffer[L]);let K=n.get(M[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let M=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function re(G){return Math.min(s.maxSamples,G.samples)}function Pt(G){let M=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function jt(G){let M=a.render.frame;h.get(G)!==M&&(h.set(G,M),G.update())}function Vt(G,M){let Q=G.colorSpace,ft=G.format,x=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||Q!==Js&&Q!==gi&&(Me.getTransfer(Q)===Ie?(ft!==Ln||x!==Tn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",Q)),M}function Ht(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=mt,this.getTextureUnits=Lt,this.setTextureUnits=It,this.setTexture2D=St,this.setTexture2DArray=Rt,this.setTexture3D=Ot,this.setTextureCube=Et,this.rebindTextures=Jt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Pt,this.dispose=J}function S_(i,t){function e(n,s=gi){let r,a=Me.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===Ln)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===tn)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===Tr)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===wr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var b_=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:b_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,w=typeof XRWebGLBinding<"u",g=new Tc,_={},E=e.getContextAttributes(),B=null,P=null,H=[],N=[],y=new Dt,I=null,X=null,D=new Le;D.viewport=new Ue;let Z=new Le;Z.viewport=new Ue;let et=[D,Z],W=new ja,nt=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let St=H[pt];return St===void 0&&(St=new bs,H[pt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(pt){let St=H[pt];return St===void 0&&(St=new bs,H[pt]=St),St.getGripSpace()},this.getHand=function(pt){let St=H[pt];return St===void 0&&(St=new bs,H[pt]=St),St.getHandSpace()};function lt(pt){let St=N.indexOf(pt.inputSource);if(St===-1)return;let Rt=H[St];Rt!==void 0&&(Rt.update(pt.inputSource,pt.frame,c||a),Rt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function tt(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",dt);for(let pt=0;pt<H.length;pt++){let St=N[pt];St!==null&&(N[pt]=null,H[pt].disconnect(St))}nt=null,J=null,g.reset();for(let pt in _)delete _[pt];if(t.setRenderTarget(B),p=null,f=null,u=null,s=null,P=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(y.width,y.height,!1),X!==null){let pt=X.camera;pt.fov=X.fov,pt.zoom=X.zoom,pt.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){o=pt,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",dt),E.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,Et=null;E.depth&&(Et=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=E.stencil?ei:jn,Ot=E.stencil?ji:Hn);let Nt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),P=new Cn(f.textureWidth,f.textureHeight,{format:Ln,type:Tn,depthTexture:new pi(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),P=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function dt(pt){for(let St=0;St<pt.removed.length;St++){let Rt=pt.removed[St],Ot=N.indexOf(Rt);Ot>=0&&(N[Ot]=null,H[Ot].disconnect(Rt))}for(let St=0;St<pt.added.length;St++){let Rt=pt.added[St],Ot=N.indexOf(Rt);if(Ot===-1){for(let Nt=0;Nt<H.length;Nt++)if(Nt>=N.length){N.push(Rt),Ot=Nt;break}else if(N[Nt]===null){N[Nt]=Rt,Ot=Nt;break}if(Ot===-1)break}let Et=H[Ot];Et&&Et.connect(Rt)}}function at(pt,St){St===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(St.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let St=pt.near,Rt=pt.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),W.near=Z.near=D.near=St,W.far=Z.far=D.far=Rt,(nt!==W.near||J!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),nt=W.near,J=W.far),W.layers.mask=pt.layers.mask|6,D.layers.mask=W.layers.mask&-5,Z.layers.mask=W.layers.mask&-3;let Ot=pt.parent,Et=W.cameras;at(W,Ot);for(let Nt=0;Nt<Et.length;Nt++)at(Et[Nt],Ot);W.projectionMatrix.copy(D.projectionMatrix),W.projectionMatrixInverse.copy(D.projectionMatrixInverse),X===null&&pt.isPerspectiveCamera&&(X={camera:pt,fov:pt.fov,zoom:pt.zoom}),mt(pt,W,Ot)};function mt(pt,St,Rt){Rt===null?pt.matrix.copy(St.matrixWorld):(pt.matrix.copy(Rt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(St.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(St.projectionMatrix),pt.projectionMatrixInverse.copy(St.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=vs*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(pt){l=pt,f!==null&&(f.fixedFoveation=pt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=pt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(pt){return _[pt]};let Lt=null;function It(pt,St){if(h=St.getViewerPose(c||a),m=St,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(P,p.framebuffer),t.setRenderTarget(P));let Ot=!1;Rt.length!==W.cameras.length&&(W.cameras.length=0,Ot=!0);for(let xt=0;xt<Rt.length;xt++){let Bt=Rt[xt],se=null;if(p!==null)se=p.getViewport(Bt);else{let Mt=u.getViewSubImage(f,Bt);se=Mt.viewport,xt===0&&(t.setRenderTargetTextures(P,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(P))}let ht=et[xt];ht===void 0&&(ht=new Le,ht.layers.enable(xt),ht.viewport=new Ue,et[xt]=ht),ht.matrix.fromArray(Bt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Bt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(se.x,se.y,se.width,se.height),xt===0&&(W.matrix.copy(ht.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ot===!0&&W.cameras.push(ht)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let xt=u.getDepthInformation(Rt[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,s.renderState)}if(Et&&Et.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<Rt.length;xt++){let Bt=Rt[xt].camera;if(Bt){let se=_[Bt];se||(se=new ir,_[Bt]=se);let ht=u.getCameraImage(Bt);se.sourceTexture=ht}}}}for(let Rt=0;Rt<H.length;Rt++){let Ot=N[Rt],Et=H[Rt];Ot!==null&&Et!==void 0&&Et.update(Ot,St,c||a)}Lt&&Lt(pt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let zt=new Du;zt.setAnimationLoop(It),this.setAnimationLoop=function(pt){Lt=pt},this.dispose=function(){}}},w_=new pe,Hu=new de;Hu.set(-1,0,0,0,1,0,0,0,1);function E_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,uc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,E,B,P){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),f(g,_),_.isMeshPhysicalMaterial&&p(g,_,P)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),w(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,E,B):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Re&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Re&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let E=t.get(_),B=E.envMap,P=E.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(P)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hu),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,E,B){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*E,g.scale.value=B*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,E){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Re&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function w(g,_){let E=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={};function a(E,B){let P=B.program;n.uniformBlockBinding(E,P,s[E.id])}function o(E,B){let P=s[E.id];P===void 0&&(m(E),P=l(E),s[E.id]=P,E.addEventListener("dispose",g));let H=B.program;n.updateUBOMapping(E,H);let N=t.render.frame;r[E.id]!==N&&(c(E),r[E.id]=N)}function l(E){let B=i.createBuffer(),P=E.__size,H=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,P,H),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function c(E){let B=s[E.id],P=E.uniforms,H=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let N=0,y=P.length;N<y;N++){let I=P[N];if(Array.isArray(I))for(let X=0,D=I.length;X<D;X++)h(I[X],N,X,H);else h(I,N,0,H)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,B,P,H){if(f(E,B,P,H)===!0){let N=E.__offset,y=E.value;if(Array.isArray(y)){let I=0;for(let X=0;X<y.length;X++){let D=y[X],Z=w(D,!0);u(D,E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}function u(E,B,P){typeof E=="number"||typeof E=="boolean"?B[P]=E:E.isMatrix3?(B[P]=E.elements[0],B[P+1]=E.elements[1],B[P+2]=E.elements[2],B[P+3]=0,B[P+4]=E.elements[3],B[P+5]=E.elements[4],B[P+6]=E.elements[5],B[P+7]=0,B[P+8]=E.elements[6],B[P+9]=E.elements[7],B[P+10]=E.elements[8],B[P+11]=0):ArrayBuffer.isView(E)?B.set(E.subarray(0,B.length-P),P):E.toArray(B,P)}function f(E,B,P,H){let N=E.value,y=B+"_"+P;if(Array.isArray(N)){H[y]===void 0&&(H[y]=[]);let I=H[y],X=!1;for(let D=0;D<N.length;D++)p(N[D],I,D)===!0&&(X=!0);return X}return p(N,H,y)}function p(E,B,P){if(B[P]===void 0)return typeof E=="number"||typeof E=="boolean"?B[P]=E:ArrayBuffer.isView(E)?B[P]=E.slice():B[P]=E.clone(),!0;{let H=B[P];if(typeof E=="number"||typeof E=="boolean"){if(H!==E)return B[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(H.equals(E)===!1)return H.copy(E),!0}}return!1}function m(E){let B=E.uniforms,P=0,H=16;for(let y=0,I=B.length;y<I;y++){let X=Array.isArray(B[y])?B[y]:[B[y]];for(let D=0,Z=X.length;D<Z;D++){let et=X[D],W=Array.isArray(et.value)?et.value:[et.value],nt=Array.isArray(B[y])||Array.isArray(et.value),J=P;for(let tt=0,dt=W.length;tt<dt;tt++){let at=W[tt],mt=w(at,nt),Lt=P%H,It=Lt%mt.boundary,zt=Lt+It;P+=It,zt!==0&&H-zt<mt.storage&&(P+=H-zt),tt===0&&(J=P),P+=mt.storage}let lt=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new lt((P-J)/Float32Array.BYTES_PER_ELEMENT),et.__offset=J}}let N=P%H;return N>0&&(P+=H-N),E.__size=P,E.__cache={},this}function w(E,B){let P={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(P.boundary=4,P.storage=4):E.isVector2?(P.boundary=8,P.storage=8):E.isVector3||E.isColor?(P.boundary=16,P.storage=12):E.isVector4?(P.boundary=16,P.storage=16):E.isMatrix3?(P.boundary=16,P.storage=48):E.isMatrix4?(P.boundary=16,P.storage=64):E.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(P.boundary=16,P.storage=E.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",E),B===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function g(E){let B=E.target;B.removeEventListener("dispose",g),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:_}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function R_(){return ni===null&&(ni=new Ye(C_,16,16,Ni,Wn),ni.name="DFG_LUT",ni.minFilter=vn,ni.magFilter=vn,ni.wrapS=Kn,ni.wrapT=Kn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var hn=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let w=p,g=new Set([ro,so,io]),_=new Set([Tn,Hn,Ds,ji,eo,no]),E=new Uint32Array(4),B=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},H=null,N=null,y=[],I=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,Z=!1,et=null,W=null,nt=null,J=null;this._outputColorSpace=Be;let lt=0,tt=0,dt=null,at=-1,mt=null,Lt=new Ue,It=new Ue,zt=null,pt=new Zt(0),St=0,Rt=e.width,Ot=e.height,Et=1,Nt=null,ee=null,xt=new Ue(0,0,Rt,Ot),Bt=new Ue(0,0,Rt,Ot),se=!1,ht=new bi,Mt=new Ca,wt=!1,Ct=!1,Tt=new pe,Ut=new $,Ft=new Ue,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Gt(){return dt===null?Et:1}let Y=n;function ge(R,ot){return e.getContext(R,ot)}let kt,re,Pt,jt,Vt,Ht,G,M,Q,ft,x,U,z,b,T,L,K,d,S,F,v,C,q;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",O,!1),Y===null){let ot="webgl2";if(Y=ge(ot,R),Y===null)throw ge(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(R){throw e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",O,!1),he("WebGLRenderer: "+R.message),R}function ut(){kt=new z0(Y),kt.init(),v=new S_(Y,kt),re=new R0(Y,kt,t,v),Pt=new v_(Y,kt),re.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),W=Y.createFramebuffer(),nt=Y.createFramebuffer(),J=Y.createFramebuffer(),jt=new H0(Y),Vt=new a_,Ht=new M_(Y,kt,Pt,Vt,re,v,jt),G=new k0(D),M=new Vd(Y),C=new A0(Y,M),Q=new G0(Y,M,jt,C),ft=new X0(Y,Q,M,C,jt),d=new W0(Y,re,Ht),T=new P0(Vt),x=new r_(D,G,kt,re,C,T),U=new E_(D,Vt),z=new l_,b=new p_(kt),K=new E0(D,G,Pt,ft,m,l),L=new y_(D,ft,re),q=new A_(Y,jt,re,Pt),S=new C0(Y,kt,jt),F=new V0(Y,kt,jt),jt.programs=x.programs,D.capabilities=re,D.extensions=kt,D.properties=Vt,D.renderLists=z,D.shadowMap=L,D.state=Pt,D.info=jt}w!==Tn&&(X=new Y0(w,e.width,e.height,o,s,r));let A=new wc(D,Y);this.xr=A,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R===void 0||R===Et||(Et=R,this.setSize(Rt,Ot,!1))},this.getSize=function(R){return R.set(Rt,Ot)},this.setSize=function(R,ot,vt=!0){if(A.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Ot=ot,e.width=Math.floor(R*Et),e.height=Math.floor(ot*Et),vt===!0&&(e.style.width=R+"px",e.style.height=ot+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,R,ot)},this.getDrawingBufferSize=function(R){return R.set(Rt*Et,Ot*Et).floor()},this.setDrawingBufferSize=function(R,ot,vt){Rt=R,Ot=ot,Et=vt,e.width=Math.floor(R*vt),e.height=Math.floor(ot*vt),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,R,ot)},this.setEffects=function(R){if(w===Tn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let ot=0;ot<R.length;ot++)if(R[ot].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Lt)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,ot,vt,gt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,ot,vt,gt),Pt.viewport(Lt.copy(xt).multiplyScalar(Gt()).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,ot,vt,gt){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,ot,vt,gt),Pt.scissor(It.copy(Bt).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){Pt.setScissorTest(se=R)},this.setOpaqueSort=function(R){Nt=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(R=!0,ot=!0,vt=!0){let gt=0;if(R){let _t=!1;if(dt!==null){let Wt=dt.texture.format;_t=g.has(Wt)}if(_t){let Wt=dt.texture.type,Qt=_.has(Wt),Xt=K.getClearColor(),Kt=K.getClearAlpha(),oe=Xt.r,ue=Xt.g,ve=Xt.b;Qt?(E[0]=oe,E[1]=ue,E[2]=ve,E[3]=Kt,Y.clearBufferuiv(Y.COLOR,0,E)):(B[0]=oe,B[1]=ue,B[2]=ve,B[3]=Kt,Y.clearBufferiv(Y.COLOR,0,B))}else gt|=Y.COLOR_BUFFER_BIT}ot&&(gt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(gt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&Y.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),et=R},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",O,!1),X!==null&&X.dispose(),K.dispose(),z.dispose(),b.dispose(),Ht.dispose(),Vt.dispose(),G.dispose(),ft.dispose(),Q.dispose(),C.dispose(),q.dispose(),x.dispose(),A.dispose(),A.removeEventListener("sessionstart",At),A.removeEventListener("sessionend",bt),qt.stop()};function V(R){R.preventDefault(),oc("WebGLRenderer: Context Lost."),Z=!0}function it(){oc("WebGLRenderer: Context Restored."),Z=!1;let R=jt.autoReset,ot=L.enabled,vt=L.autoUpdate,gt=L.needsUpdate,_t=L.type;ut(),jt.autoReset=R,L.enabled=ot,L.autoUpdate=vt,L.needsUpdate=gt,L.type=_t}function O(R){he("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){let ot=R.target;ot.removeEventListener("dispose",ct),j(ot)}function j(R){st(R),Vt.remove(R)}function st(R){let ot=Vt.get(R).programs;ot!==void 0&&(ot.forEach(function(vt){x.releaseProgram(vt)}),(R.isShaderMaterial||R.isNodeMaterial)&&x.releaseShaderCache(R))}this.renderBufferDirect=function(R,ot,vt,gt,_t,Wt){ot===null&&(ot=$t);let Qt=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,Xt=cf(R,ot,vt,gt,_t);Pt.setMaterial(gt,Qt);let Kt=vt.index,oe=1;if(gt.wireframe===!0){if(Kt=Q.getWireframeAttribute(vt),Kt===void 0)return;oe=2}let ue=vt.drawRange,ve=vt.attributes.position,ne=ue.start*oe,ye=(ue.start+ue.count)*oe;Wt!==null&&(ne=Math.max(ne,Wt.start*oe),ye=Math.min(ye,(Wt.start+Wt.count)*oe)),Kt!==null?(ne=Math.max(ne,0),ye=Math.min(ye,Kt.count)):ve!=null&&(ne=Math.max(ne,0),ye=Math.min(ye,ve.count));let qe=ye-ne;if(qe<0||qe===1/0)return;C.setup(_t,gt,Xt,vt,Kt);let Oe,De=S;if(Kt!==null&&(Oe=M.get(Kt),De=F,De.setIndex(Oe)),_t.isMesh)gt.wireframe===!0?(Pt.setLineWidth(gt.wireframeLinewidth*Gt()),De.setMode(Y.LINES)):De.setMode(Y.TRIANGLES);else if(_t.isLine){let fn=gt.linewidth;fn===void 0&&(fn=1),Pt.setLineWidth(fn*Gt()),_t.isLineSegments?De.setMode(Y.LINES):_t.isLineLoop?De.setMode(Y.LINE_LOOP):De.setMode(Y.LINE_STRIP)}else _t.isPoints?De.setMode(Y.POINTS):_t.isSprite&&De.setMode(Y.TRIANGLES);if(_t.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))De.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let fn=_t._multiDrawStarts,te=_t._multiDrawCounts,xn=_t._multiDrawCount,Ae=Kt?M.get(Kt).bytesPerElement:1,Oi=Vt.get(gt).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)Oi.setValue(Y,"_gl_DrawID",dn),De.render(fn[dn]/Ae,te[dn])}else if(_t.isInstancedMesh)De.renderInstances(ne,qe,_t.count);else if(vt.isInstancedBufferGeometry){let fn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,te=Math.min(vt.instanceCount,fn);De.renderInstances(ne,qe,te)}else De.render(ne,qe)};function k(R,ot,vt,gt){et!==null&&R.isNodeMaterial&&et.setObject(gt,R),wt===!0&&T.setState(R,vt,!1),R.transparent===!0&&R.side===Ke&&R.forceSinglePass===!1?(R.side=Re,R.needsUpdate=!0,Xn(R,ot,gt),R.side=Li,R.needsUpdate=!0,Xn(R,ot,gt),R.side=Ke):Xn(R,ot,gt)}this.compile=function(R,ot,vt=null){vt===null&&(vt=R),et!==null&&et.renderStart(R,ot,vt),N=b.get(vt),N.init(ot),I.push(N),vt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ot.layers)&&(N.pushLight(_t),_t.castShadow&&N.pushShadow(_t))}),R!==vt&&R.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ot.layers)&&(N.pushLight(_t),_t.castShadow&&N.pushShadow(_t))}),N.setupLights(),et!==null&&et.updateLights(N.state.lightsArray),Ct=this.localClippingEnabled,wt=T.init(this.clippingPlanes,Ct),wt===!0&&T.setGlobalState(this.clippingPlanes,ot),et!==null&&L.render(N.state.shadowsArray,vt,ot);let gt=new Set;return R.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let Wt=_t.material;if(Wt)if(Array.isArray(Wt))for(let Qt=0;Qt<Wt.length;Qt++){let Xt=Wt[Qt];k(Xt,vt,ot,_t),gt.add(Xt)}else k(Wt,vt,ot,_t),gt.add(Wt)}),N=I.pop(),et!==null&&et.renderEnd(),gt},this.compileAsync=function(R,ot,vt=null){let gt=this.compile(R,ot,vt);return new Promise(_t=>{function Wt(){if(gt.forEach(function(Qt){let Kt=Vt.get(Qt).currentProgram;(Kt===void 0||Kt.isReady())&&gt.delete(Qt)}),gt.size===0){_t(R);return}setTimeout(Wt,10)}kt.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let rt=null;function yt(R){rt&&rt(R)}function At(){qt.stop()}function bt(){qt.start()}let qt=new Du;qt.setAnimationLoop(yt),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(R){rt=R,A.setAnimationLoop(R),R===null?qt.stop():qt.start()},A.addEventListener("sessionstart",At),A.addEventListener("sessionend",bt),this.render=function(R,ot){if(ot!==void 0&&ot.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;et!==null&&et.renderStart(R,ot);let vt=A.enabled===!0&&A.isPresenting===!0,gt=X!==null&&(dt===null||vt)&&X.begin(D,dt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(A.cameraAutoUpdate===!0&&A.updateCamera(ot),ot=A.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,ot,dt),N=b.get(R,I.length),N.init(ot),N.state.textureUnits=Ht.getTextureUnits(),I.push(N),Tt.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?Mt.setFromArrayCamera(ot):ht.setFromProjectionMatrix(Tt,Nn,ot.reversedDepth),Ct=this.localClippingEnabled,wt=T.init(this.clippingPlanes,Ct),H=z.get(R,y.length),H.init(),y.push(H),this.info.render.frame++,A.enabled===!0&&A.isPresenting===!0){let Qt=D.xr.getDepthSensingMesh();Qt!==null&&ie(Qt,ot,-1/0,D.sortObjects)}ie(R,ot,0,D.sortObjects),H.finish(),et!==null&&et.updateLights(N.state.lightsArray),D.sortObjects===!0&&H.sort(Nt,ee),Jt=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,Jt&&K.addToRenderList(H,R),this.info.autoReset===!0&&this.info.reset(),wt===!0&&T.beginShadows();let _t=N.state.shadowsArray;if(L.render(_t,R,ot),wt===!0&&T.endShadows(),(gt&&X.hasRenderPass())===!1){let Qt=H.opaque,Xt=H.transmissive;if(N.setupLights(),ot.isArrayCamera){let Kt=ot.cameras;if(Xt.length>0)for(let oe=0,ue=Kt.length;oe<ue;oe++){let ve=Kt[oe];fe(Qt,Xt,R,ve)}Jt&&K.render(R);for(let oe=0,ue=Kt.length;oe<ue;oe++){let ve=Kt[oe];be(H,R,ve,ve.viewport)}}else Xt.length>0&&fe(Qt,Xt,R,ot),Jt&&K.render(R),be(H,R,ot)}dt!==null&&tt===0&&(Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt)),gt&&X.end(D),R.isScene===!0&&R.onAfterRender(D,R,ot),C.resetDefaultState(),at=-1,mt=null,I.pop(),I.length>0?(N=I[I.length-1],Ht.setTextureUnits(N.state.textureUnits),wt===!0&&T.setGlobalState(D.clippingPlanes,N.state.camera)):N=null,y.pop(),y.length>0?H=y[y.length-1]:H=null,et!==null&&et.renderEnd()};function ie(R,ot,vt,gt){if(R.visible===!1)return;if(R.layers.test(ot.layers)){if(R.isGroup)vt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ot);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){let Qt=ot.isArrayCamera?Mt:ht;if(!R.frustumCulled||R.intersectsFrustum(Qt)){gt&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Xt=ft.update(R),Kt=R.material;Kt.visible&&H.push(R,Xt,Kt,vt,Ft.z,null,ot)}}else if(R.isMesh||R.isLine||R.isPoints){let Qt=ot.isArrayCamera?Mt:ht;if(!R.frustumCulled||R.intersectsFrustum(Qt)){let Xt=ft.update(R),Kt=R.material;if(gt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Ft.copy(Xt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Kt)){let oe=Xt.groups;for(let ue=0,ve=oe.length;ue<ve;ue++){let ne=oe[ue],ye=Kt[ne.materialIndex];ye&&ye.visible&&H.push(R,Xt,ye,vt,Ft.z,ne,ot)}}else Kt.visible&&H.push(R,Xt,Kt,vt,Ft.z,null,ot)}}}let Wt=R.children;for(let Qt=0,Xt=Wt.length;Qt<Xt;Qt++)ie(Wt[Qt],ot,vt,gt)}function be(R,ot,vt,gt){let{opaque:_t,transmissive:Wt,transparent:Qt}=R;N.setupLightsView(vt),wt===!0&&T.setGlobalState(D.clippingPlanes,vt),gt&&Pt.viewport(Lt.copy(gt)),_t.length>0&&Fe(_t,ot,vt),Wt.length>0&&Fe(Wt,ot,vt),Qt.length>0&&Fe(Qt,ot,vt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function fe(R,ot,vt,gt){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[gt.id]===void 0){let ne=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[gt.id]=new Cn(1,1,{generateMipmaps:!0,type:ne?Wn:Tn,minFilter:$i,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Wt=N.state.transmissionRenderTarget[gt.id],Qt=gt.viewport||Lt;Wt.setSize(Qt.z*D.transmissionResolutionScale,Qt.w*D.transmissionResolutionScale);let Xt=D.getRenderTarget(),Kt=D.getActiveCubeFace(),oe=D.getActiveMipmapLevel();D.setRenderTarget(Wt),D.getClearColor(pt),St=D.getClearAlpha(),St<1&&D.setClearColor(16777215,.5),D.clear(),Jt&&K.render(vt);let ue=D.toneMapping;D.toneMapping=ti;let ve=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),N.setupLightsView(gt),wt===!0&&T.setGlobalState(D.clippingPlanes,gt),Fe(R,vt,gt),Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ye=0,qe=ot.length;ye<qe;ye++){let Oe=ot[ye],{object:De,geometry:fn,material:te,group:xn}=Oe;if(te.side===Ke&&De.layers.test(gt.layers)){let Ae=te.side;te.side=Re,te.needsUpdate=!0,en(De,vt,gt,fn,te,xn),te.side=Ae,te.needsUpdate=!0,ne=!0}}ne===!0&&(Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt))}D.setRenderTarget(Xt,Kt,oe),D.setClearColor(pt,St),ve!==void 0&&(gt.viewport=ve),D.toneMapping=ue}function Fe(R,ot,vt){let gt=ot.isScene===!0?ot.overrideMaterial:null;for(let _t=0,Wt=R.length;_t<Wt;_t++){let Qt=R[_t],{object:Xt,geometry:Kt,group:oe}=Qt,ue=Qt.material;ue.allowOverride===!0&&gt!==null&&(ue=gt),Xt.layers.test(vt.layers)&&en(Xt,ot,vt,Kt,ue,oe)}}function en(R,ot,vt,gt,_t,Wt){et!==null&&_t.isNodeMaterial&&et.setObject(R,_t),R.onBeforeRender(D,ot,vt,gt,_t,Wt),R.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),_t.onBeforeRender(D,ot,vt,gt,R,Wt),_t.transparent===!0&&_t.side===Ke&&_t.forceSinglePass===!1?(_t.side=Re,_t.needsUpdate=!0,D.renderBufferDirect(vt,ot,gt,_t,R,Wt),_t.side=Li,_t.needsUpdate=!0,D.renderBufferDirect(vt,ot,gt,_t,R,Wt),_t.side=Ke):D.renderBufferDirect(vt,ot,gt,_t,R,Wt),R.onAfterRender(D,ot,vt,gt,_t,Wt)}function Fi(R){let ot=0;for(let vt of R)vt.texture!==null&&ot++;return ot}function Xn(R,ot,vt){ot.isScene!==!0&&(ot=$t);let gt=Vt.get(R),_t=N.state.lights,Wt=N.state.shadowsArray,Qt=_t.state.version,Xt=x.getParameters(R,_t.state,Wt,ot,vt,N.state.lightProbeGridArray),Kt=x.getProgramCacheKey(Xt),oe=gt.programs;gt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?ot.environment:null,gt.fog=ot.fog;let ue=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;gt.envMap=G.get(R.envMap||gt.environment,ue),gt.envMapRotation=gt.environment!==null&&R.envMap===null?ot.environmentRotation:R.envMapRotation,oe===void 0&&(R.addEventListener("dispose",ct),oe=new Map,gt.programs=oe,gt.programVariants=new Map);let ve=oe.get(Kt);if(ve!==void 0){if(gt.currentProgram===ve&&gt.lightsStateVersion===Qt)return Rc(R,Xt),ve}else Xt.uniforms=x.getUniforms(R),et!==null&&R.isNodeMaterial&&et.build(R,vt,Xt),R.onBeforeCompile(Xt,D),ve=x.acquireProgram(Xt,Kt),oe.set(Kt,ve),gt.uniforms=Xt.uniforms;let ne=gt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=T.uniform),Rc(R,Xt),gt.needsLights=uf(R),gt.lightsStateVersion=Qt,gt.needsLights&&(ne.ambientLightColor.value=_t.state.ambient,ne.sunLights.value=_t.state.sun,ne.sunLightShadows.value=_t.state.sunShadow,ne.directionalLights.value=_t.state.directional,ne.directionalLightShadows.value=_t.state.directionalShadow,ne.spotLights.value=_t.state.spot,ne.spotLightShadows.value=_t.state.spotShadow,ne.rectAreaLights.value=_t.state.rectArea,ne.ltc_1.value=_t.state.rectAreaLTC1,ne.ltc_2.value=_t.state.rectAreaLTC2,ne.pointLights.value=_t.state.point,ne.pointLightShadows.value=_t.state.pointShadow,ne.hemisphereLights.value=_t.state.hemi,ne.sunShadowMatrix.value=_t.state.sunShadowMatrix,ne.sunShadowCascade.value=_t.state.sunShadowCascade,ne.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,ne.spotLightMatrix.value=_t.state.spotLightMatrix,ne.spotLightMap.value=_t.state.spotLightMap,ne.pointShadowMatrix.value=_t.state.pointShadowMatrix),gt.numLightProbeGrids=Fi(N.state.lightProbeGridArray),gt.currentProgram=ve,gt.uniformsList=null,ve}function Os(R,ot,vt,gt,_t){let Wt=Vt.get(R),Qt=Wt.currentProgram.id+","+gt+","+_t,Xt=Wt.programVariants.get(Qt);return Xt===void 0?(Xt=Xn(R,ot,vt),Wt.programVariants.set(Qt,Xt)):(Wt.currentProgram=Xt,Wt.uniformsList=null,Wt.outputColorSpace=gt,Wt.toneMapping=_t),Xt}function Lr(R){if(R.uniformsList===null){let ot=R.currentProgram.getUniforms();R.uniformsList=Ns.seqWithValue(ot.seq,R.uniforms)}return R.uniformsList}function Rc(R,ot){let vt=Vt.get(R);vt.outputColorSpace=ot.outputColorSpace,vt.batching=ot.batching,vt.batchingColor=ot.batchingColor,vt.instancing=ot.instancing,vt.instancingColor=ot.instancingColor,vt.instancingMorph=ot.instancingMorph,vt.skinning=ot.skinning,vt.morphTargets=ot.morphTargets,vt.morphNormals=ot.morphNormals,vt.morphColors=ot.morphColors,vt.morphTargetsCount=ot.morphTargetsCount,vt.numClippingPlanes=ot.numClippingPlanes,vt.numIntersection=ot.numClipIntersection,vt.vertexAlphas=ot.vertexAlphas,vt.vertexTangents=ot.vertexTangents,vt.toneMapping=ot.toneMapping}function cf(R,ot,vt,gt,_t){ot.isScene!==!0&&(ot=$t),Ht.resetTextureUnits();let Wt=ot.fog,Qt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?ot.environment:null,Xt=dt===null?D.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Me.workingColorSpace,Kt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,oe=G.get(gt.envMap||Qt,Kt),ue=gt.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,ve=!!vt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),ne=!!vt.morphAttributes.position,ye=!!vt.morphAttributes.normal,qe=!!vt.morphAttributes.color,Oe=ti;gt.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Oe=D.toneMapping);let De=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,fn=De!==void 0?De.length:0,te=Vt.get(gt),xn=N.state.lights;if(wt===!0&&(Ct===!0||R!==mt)){let ke=R===mt&&gt.id===at;T.setState(gt,R,ke)}let Ae=!1,Oi=!1;gt.version===te.__version?te.needsLights&&te.lightsStateVersion!==xn.state.version||_t.isBatchedMesh&&te.batching===!1||!_t.isBatchedMesh&&te.batching===!0||_t.isBatchedMesh&&te.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&te.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&te.instancing===!1||!_t.isInstancedMesh&&te.instancing===!0||_t.isSkinnedMesh&&te.skinning===!1||!_t.isSkinnedMesh&&te.skinning===!0||_t.isInstancedMesh&&te.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&te.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&te.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&te.instancingMorph===!1&&_t.morphTexture!==null||te.envMap!==oe||gt.fog===!0&&te.fog!==Wt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==T.numPlanes||te.numIntersection!==T.numIntersection)||te.vertexAlphas!==ue||te.vertexTangents!==ve||te.morphTargets!==ne||te.morphNormals!==ye||te.morphColors!==qe||te.morphTargetsCount!==fn||te.numLightProbeGrids!==Fi(N.state.lightProbeGridArray)?Ae=!0:(te.outputColorSpace!==Xt||te.toneMapping!==Oe)&&(Oi=!0):(Ae=!0,te.__version=gt.version);let dn=te.currentProgram;(Ae===!0||Oi===!0)&&(dn=Oi===!0?Os(gt,ot,_t,Xt,Oe):Xn(gt,ot,_t),et&&gt.isNodeMaterial&&et.onUpdateProgram(gt,dn,te));let Dr=!1,_i=!1,Bi=!1,Te=dn.getUniforms(),cn=te.uniforms;if(Pt.useProgram(dn.program)&&(Dr=!0,_i=!0,Bi=!0),gt.id!==at&&(at=gt.id,_i=!0),Dr||mt!==R){Pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(Y,"projectionMatrix",R.projectionMatrix),Te.setValue(Y,"viewMatrix",R.matrixWorldInverse);let nn=Te.map.cameraPosition;nn!==void 0&&nn.setValue(Y,Ut.setFromMatrixPosition(R.matrixWorld)),re.logarithmicDepthBuffer&&Te.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Te.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),mt!==R&&(mt=R,_i=!0,Bi=!0)}if(te.needsLights&&(xn.state.sunShadowMap.length>0&&Te.setValue(Y,"sunShadowMap",xn.state.sunShadowMap,Ht),xn.state.directionalShadowMap.length>0&&Te.setValue(Y,"directionalShadowMap",xn.state.directionalShadowMap,Ht),xn.state.spotShadowMap.length>0&&Te.setValue(Y,"spotShadowMap",xn.state.spotShadowMap,Ht),xn.state.pointShadowMap.length>0&&Te.setValue(Y,"pointShadowMap",xn.state.pointShadowMap,Ht)),_t.isSkinnedMesh){Te.setOptional(Y,_t,"bindMatrix"),Te.setOptional(Y,_t,"bindMatrixInverse");let ke=_t.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Te.setValue(Y,"boneTexture",ke.boneTexture,Ht))}_t.isBatchedMesh&&(Te.setOptional(Y,_t,"batchingTexture"),Te.setValue(Y,"batchingTexture",_t._matricesTexture,Ht),Te.setOptional(Y,_t,"batchingIdTexture"),Te.setValue(Y,"batchingIdTexture",_t._indirectTexture,Ht),Te.setOptional(Y,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Te.setValue(Y,"batchingColorTexture",_t._colorsTexture,Ht));let Fn=vt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&d.update(_t,vt,dn),(_i||te.receiveShadow!==_t.receiveShadow)&&(te.receiveShadow=_t.receiveShadow,Te.setValue(Y,"receiveShadow",_t.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&ot.environment!==null&&(cn.envMapIntensity.value=ot.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=R_()),_i){if(Te.setValue(Y,"toneMappingExposure",D.toneMappingExposure),te.needsLights&&hf(cn,Bi),Wt&&gt.fog===!0&&U.refreshFogUniforms(cn,Wt),U.refreshMaterialUniforms(cn,gt,Et,Ot,N.state.transmissionRenderTarget[R.id]),te.needsLights&&te.numLightProbeGrids>0){let ke=P,nn=0;for(let qn of N.state.lightProbeGridArray)qn.texture!==null&&(ke.textures[nn]=qn.texture,ke.min[nn]=qn.boundingBox.min,ke.max[nn]=qn.boundingBox.max,ke.resolution[nn]=qn.resolution,ke.intensity[nn]=qn.intensity,nn++);for(let qn in ke)ke[qn].length=nn;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution,cn.probesIntensity.value=ke.intensity}Ns.upload(Y,Lr(te),cn,Ht)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Ns.upload(Y,Lr(te),cn,Ht),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Te.setValue(Y,"center",_t.center),Te.setValue(Y,"modelViewMatrix",_t.modelViewMatrix),Te.setValue(Y,"normalMatrix",_t.normalMatrix),Te.setValue(Y,"modelMatrix",_t.matrixWorld),gt.uniformsGroups!==void 0){let ke=gt.uniformsGroups;for(let nn=0,qn=ke.length;nn<qn;nn++){let Ic=ke[nn];q.update(Ic,dn),q.bind(Ic,dn)}}return dn}function hf(R,ot){R.ambientLightColor.needsUpdate=ot,R.sunLights.needsUpdate=ot,R.sunLightShadows.needsUpdate=ot,R.directionalLights.needsUpdate=ot,R.directionalLightShadows.needsUpdate=ot,R.pointLights.needsUpdate=ot,R.pointLightShadows.needsUpdate=ot,R.spotLights.needsUpdate=ot,R.spotLightShadows.needsUpdate=ot,R.rectAreaLights.needsUpdate=ot,R.hemisphereLights.needsUpdate=ot}function uf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(R,ot,vt){let gt=Vt.get(R);gt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Vt.get(R.texture).__webglTexture=ot,Vt.get(R.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:vt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,ot){let vt=Vt.get(R);vt.__webglFramebuffer=ot,vt.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(R,ot=0,vt=0){dt=R,lt=ot,tt=vt;let gt=null,_t=!1,Wt=!1;if(R){let Xt=Vt.get(R);if(Xt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Y.FRAMEBUFFER,Xt.__webglFramebuffer),Lt.copy(R.viewport),It.copy(R.scissor),zt=R.scissorTest,Pt.viewport(Lt),Pt.scissor(It),Pt.setScissorTest(zt),at=-1;return}else if(Xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(Xt.__hasExternalTextures)Ht.rebindTextures(R,Vt.get(R.texture).__webglTexture,Vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ue=R.depthTexture;if(Xt.__boundDepthTexture!==ue){if(ue!==null&&Vt.has(ue)&&(R.width!==ue.image.width||R.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Wt=!0);let oe=Vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[ot])?gt=oe[ot][vt]:gt=oe[ot],_t=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?gt=Vt.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?gt=oe[vt]:gt=oe,Lt.copy(R.viewport),It.copy(R.scissor),zt=R.scissorTest}else Lt.copy(xt).multiplyScalar(Et).round(),It.copy(Bt).multiplyScalar(Et).round(),zt=se;if(vt!==0&&(gt=W),Pt.bindFramebuffer(Y.FRAMEBUFFER,gt)&&Pt.drawBuffers(R,gt),Pt.viewport(Lt),Pt.scissor(It),Pt.setScissorTest(zt),_t){let Xt=Vt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt.__webglTexture,vt)}else if(Wt){let Xt=ot;for(let Kt=0;Kt<R.textures.length;Kt++){let oe=Vt.get(R.textures[Kt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Kt,oe.__webglTexture,vt,Xt)}}else if(R!==null&&vt!==0){let Xt=Vt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Xt.__webglTexture,vt)}at=-1};function Pc(R){let ot=Vt.get(R);return(ot.__readFormat!==R.format||ot.__readType!==R.type)&&(ot.__readFormat=R.format,ot.__readType=R.type,ot.__formatReadable=re.textureFormatReadable(R.format),ot.__typeReadable=re.textureTypeReadable(R.type)),ot}this.readRenderTargetPixels=function(R,ot,vt,gt,_t,Wt,Qt,Xt=0){if(!(R&&R.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&(Kt=Kt[Qt]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let oe=Pt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);try{let ue=R.textures[Xt],ve=ue.format,ne=ue.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Xt);let ye=Pc(ue);if(ye.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=R.width-gt&&vt>=0&&vt<=R.height-_t&&Y.readPixels(ot,vt,gt,_t,v.convert(ve),v.convert(ne),Wt)}finally{Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(R,ot,vt,gt,_t,Wt,Qt,Xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&(Kt=Kt[Qt]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(ot>=0&&ot<=R.width-gt&&vt>=0&&vt<=R.height-_t){let oe=Pt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);let ue=R.textures[Xt],ve=ue.format,ne=ue.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Xt);let ye=Pc(ue);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,qe),Y.bufferData(Y.PIXEL_PACK_BUFFER,Wt.byteLength,Y.STREAM_READ),Y.readPixels(ot,vt,gt,_t,v.convert(ve),v.convert(ne),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,oe);let Oe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await tu(Y,Oe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,qe),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Wt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(qe),Y.deleteSync(Oe),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,ot=null,vt=0){let gt=Math.pow(2,-vt),_t=Math.floor(R.image.width*gt),Wt=Math.floor(R.image.height*gt),Qt=ot!==null?ot.x:0,Xt=ot!==null?ot.y:0;Ht.setTexture2D(R,0),Pt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,vt,0,0,Qt,Xt,_t,Wt),Pt.unbindTexture()},this.copyTextureToTexture=function(R,ot,vt=null,gt=null,_t=0,Wt=0){let Qt,Xt,Kt,oe,ue,ve,ne,ye,qe,Oe=R.isCompressedTexture?R.mipmaps[Wt]:R.image;if(vt!==null)Qt=vt.max.x-vt.min.x,Xt=vt.max.y-vt.min.y,Kt=vt.isBox3?vt.max.z-vt.min.z:1,oe=vt.min.x,ue=vt.min.y,ve=vt.isBox3?vt.min.z:0;else{let Te=Math.pow(2,-_t);Qt=Math.floor(R.width*Te),Xt=Math.floor(R.height*Te),R.isDataArrayTexture?Kt=Oe.depth:R.isData3DTexture?Kt=Math.floor(Oe.depth*Te):Kt=1,oe=0,ue=0,ve=0}gt!==null?(ne=gt.x,ye=gt.y,qe=gt.z):(ne=0,ye=0,qe=0);let De=v.convert(ot.format),fn=v.convert(ot.type),te;ot.isData3DTexture?(Ht.setTexture3D(ot,0),te=Y.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(Ht.setTexture2DArray(ot,0),te=Y.TEXTURE_2D_ARRAY):(Ht.setTexture2D(ot,0),te=Y.TEXTURE_2D),Pt.activeTexture(Y.TEXTURE0),Pt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ot.flipY),Pt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Pt.pixelStorei(Y.UNPACK_ALIGNMENT,ot.unpackAlignment);let xn=Pt.getParameter(Y.UNPACK_ROW_LENGTH),Ae=Pt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Oi=Pt.getParameter(Y.UNPACK_SKIP_PIXELS),dn=Pt.getParameter(Y.UNPACK_SKIP_ROWS),Dr=Pt.getParameter(Y.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,Oe.width),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Oe.height),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,oe),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,ue),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ve);let _i=R.isDataArrayTexture||R.isData3DTexture,Bi=ot.isDataArrayTexture||ot.isData3DTexture;if(R.isDepthTexture){let Te=Vt.get(R),cn=Vt.get(ot),Fn=Vt.get(Te.__renderTarget),ke=Vt.get(cn.__renderTarget);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let nn=0;nn<Kt;nn++)_i&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Vt.get(R).__webglTexture,_t,ve+nn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Vt.get(ot).__webglTexture,Wt,qe+nn)),Y.blitFramebuffer(oe,ue,oe+Qt,ue+Xt,ne,ye,ne+Qt,ye+Xt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(_t!==0||R.isRenderTargetTexture||Vt.has(R)){let Te=Vt.get(R),cn=Vt.get(ot);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,nt),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,J);for(let Fn=0;Fn<Kt;Fn++)_i?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Te.__webglTexture,_t,ve+Fn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Te.__webglTexture,_t),Bi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,cn.__webglTexture,Wt,qe+Fn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,cn.__webglTexture,Wt),_t!==0?Y.blitFramebuffer(oe,ue,oe+Qt,ue+Xt,ne,ye,ne+Qt,ye+Xt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Bi?Y.copyTexSubImage3D(te,Wt,ne,ye,qe+Fn,oe,ue,Qt,Xt):Y.copyTexSubImage2D(te,Wt,ne,ye,oe,ue,Qt,Xt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Bi?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(te,Wt,ne,ye,qe,Qt,Xt,Kt,De,fn,Oe.data):ot.isCompressedArrayTexture?Y.compressedTexSubImage3D(te,Wt,ne,ye,qe,Oe.width,Oe.height,Kt,De,Oe.data):Y.texSubImage3D(te,Wt,ne,ye,qe,Qt,Xt,Kt,De,fn,Oe):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Wt,ne,ye,Qt,Xt,De,fn,Oe.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Wt,ne,ye,Oe.width,Oe.height,De,Oe.data):Y.texSubImage2D(Y.TEXTURE_2D,Wt,ne,ye,Qt,Xt,De,fn,Oe);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,xn),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ae),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Oi),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,dn),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Dr),Wt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&Y.generateMipmap(te),Pt.unbindTexture()},this.initRenderTarget=function(R){Vt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){lt=0,tt=0,dt=null,Pt.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Si,Xu=new yn,P_=Math.cos(70*Bo.DEG2RAD),ln=new $,wn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,si=class extends _r{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new Ne,this._lastTargetPosition=new $,this._quat=new Ne().setFromUnitVectors(t.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new $,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new $,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=D_.bind(this),this._onContextMenu=z_.bind(this),this._onMouseWheel=F_.bind(this),this._onKeyDown=O_.bind(this),this._onTouchStart=B_.bind(this),this._onTouchMove=k_.bind(this),this._onMouseDown=N_.bind(this),this._onMouseMove=U_.bind(this),this._interceptControlDown=G_.bind(this),this._interceptControlUp=V_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new $(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new $(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<P_?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function L_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function N_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Ac)}function U_(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function F_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function O_(i){this.enabled!==!1&&this._handleKeyDown(i)}function B_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Ac)}function k_(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function z_(i){this.enabled!==!1&&i.preventDefault()}function G_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new Zt("#4a4a5c"),H_=new Zt("#FFE45C");function Ku(i){let t=i.kanvas,e=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,u=c;l.setPixelRatio(u);let f=new sn;f.background=new Zt(Yu);let p=new Le(32,1,.1,400),m=new si(p,t);m.maxPolarAngle=1.35,m.minDistance=3,m.maxDistance=120,m.zoomToCursor=!0,f.add(new rn(16777215,5921408,2));let w=new Ze(16777215,1.9);w.position.set(-6,14,9),f.add(w);let g=new $,_=1/1e3,E=n.map(O=>{let ct=[];return O.d.split("M").slice(1).forEach(j=>{let st=j.match(/-?\d+(\.\d+)?/g).map(Number),k=st[0],rt=st[1],yt=[[k*_,rt*_]];for(let At=2;At+1<st.length;At+=2)k+=st[At],rt+=st[At+1],yt.push([k*_,rt*_]);yt.length>3&&ct.push(yt)}),ct}),B=O=>{let ct=0;return O.forEach((j,st)=>{let k=O[(st+1)%O.length];ct+=j[0]*k[1]-k[0]*j[1]}),ct/2},P=n.map(O=>O.negeri==="12"||O.negeri==="13"||O.negeri==="15"),H=O=>{let ct=1e9,j=1e9,st=-1e9,k=-1e9;return E.forEach((rt,yt)=>{O(yt)&&rt.forEach(At=>At.forEach(bt=>{ct=Math.min(ct,bt[0]),j=Math.min(j,bt[1]),st=Math.max(st,bt[0]),k=Math.max(k,bt[1])}))}),[ct,j,st,k]},N=H(O=>!P[O]),y=N,I=H(O=>P[O]),X=[],D=[],Z=[],et=[],W=[],nt=[],J=[];E.forEach((O,ct)=>{let j=P[ct]?1:0;O.forEach(st=>{let k=B(st)>0?st.slice().reverse():st,rt=k.map(bt=>new Dt(bt[0],bt[1])),yt=[];try{yt=$n.triangulateShape(rt,[])}catch{return}let At=(bt,qt,ie,be,fe,Fe)=>{X.push(bt,qt,ie),D.push(be,fe,Fe),Z.push(ct),et.push(j)};yt.forEach(bt=>{let[qt,ie,be]=bt.map(fe=>k[fe]);(ie[0]-qt[0])*(be[1]-qt[1])-(be[0]-qt[0])*(ie[1]-qt[1])>0&&([ie,be]=[be,ie]),[qt,ie,be].forEach(fe=>At(fe[0],1,fe[1],0,1,0))}),k.forEach((bt,qt)=>{let ie=k[(qt+1)%k.length],be=ie[0]-bt[0],fe=ie[1]-bt[1],Fe=Math.hypot(be,fe)||1,en=fe/Fe,Fi=-be/Fe;[[bt,0],[bt,1],[ie,1],[bt,0],[ie,1],[ie,0]].forEach(([Xn,Os])=>At(Xn[0],Os,Xn[1],-en*-1,0,-Fi*-1)),W.push(bt[0],1,bt[1],ie[0],1,ie[1]),nt.push(ct,ct),J.push(j,j)})})});let lt=new Ye(new Float32Array(s*2*4),s,2,Ln,un),tt=lt.image.data,dt={value:new Dt},at={value:1},mt={value:0},Lt={value:-1},It=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function zt(O,ct){return O.onBeforeCompile=j=>{j.uniforms.tD={value:lt},j.uniforms.uB=dt,j.uniforms.uS=at,j.uniforms.uR=mt,j.uniforms.uA=Lt,j.vertexShader=It+j.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${ct?"+.006":""},position.z*sk+uB.y*bor);`),ct||(j.fragmentShader=`varying vec3 vW;
`+j.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},O}let pt=(O,ct)=>new Ee(O,ct),St=new Ye(new Uint8Array([110,190,255]),3,1,tn);St.needsUpdate=!0;let Rt=new Qe;Rt.setAttribute("position",pt(X,3)),Rt.setAttribute("normal",pt(D,3)),Rt.setAttribute("kw",pt(Z,1)),Rt.setAttribute("bor",pt(et,1));let Ot=new Qe;Ot.setAttribute("position",pt(W,3)),Ot.setAttribute("kw",pt(nt,1)),Ot.setAttribute("bor",pt(J,1));let Et=new le(Rt,zt(new Je({gradientMap:St,side:Ke}))),Nt=new Wi(Ot,zt(new Ti({color:Yu}),1));Et.frustumCulled=Nt.frustumCulled=!1,f.add(Et,Nt);let ee=E.map(O=>{let ct=0,j=[0,0];return O.forEach(st=>$n.triangulateShape(st.map(k=>new Dt(k[0],k[1])),[]).forEach(k=>{let rt=k.map(At=>st[At]),yt=Math.abs(B(rt));yt>ct&&(ct=yt,j=[(rt[0][0]+rt[1][0]+rt[2][0])/3,(rt[0][1]+rt[1][1]+rt[2][1])/3])})),j}),xt=O=>P[O]?[ee[O][0]+dt.value.x,ee[O][1]+dt.value.y]:[ee[O][0]*at.value,ee[O][1]*at.value],Bt=new le(new Ce(.018,.018,.6,8),new me({color:"#FFE45C"}));Bt.visible=!1,f.add(Bt);let se=.09,ht=new Float32Array(s).fill(se),Mt=new Float32Array(s).fill(se),wt=new Float32Array(s),Ct=n.map(()=>Zu.clone()),Tt=[],Ut=!1,Ft=0,$t=0,Jt=[],Gt=null,Y=1,ge="semua",kt=0,re={fps:0},Pt=O=>se+.06+Math.max(0,Math.min(1,O))*.5,jt=matchMedia("(prefers-reduced-motion: reduce)").matches;function Vt(){for(let O=0;O<s;O++){let ct=O*4,j=Ct[O];tt[ct]=j.r,tt[ct+1]=j.g,tt[ct+2]=j.b,tt[ct+3]=ht[O],tt[(s+O)*4]=wt[O]}if(lt.needsUpdate=!0,r>=0){let O=xt(r);Bt.position.set(O[0],ht[r]+.3,O[1])}}function Ht(){!Ut&&!a&&(Ut=!0,requestAnimationFrame(G))}function G(O){if(Ut=!1,a)return;let ct=O-Ft,j=Math.min(120,ct||16);if(Ft=O,ct>0&&ct<250){if(Jt.push(ct),Jt.length>=24){let bt=1e3*Jt.length/Jt.reduce((qt,ie)=>qt+ie,0);if(Jt=[],re.fps=Math.round(bt),bt<45&&h>1)h=Math.max(1,h-.25);else if(bt<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(bt)),a))return}else o=0}}else Jt=[];let st=Tt;if(Tt=[],Tt=st.filter(bt=>bt(O,j)!==!0).concat(Tt),a)return;let rt=!1,yt=1-Math.pow(.004,j/600),At=Math.pow(.02,j/600);for(let bt=0;bt<s;bt++){let qt=Mt[bt]-ht[bt];Math.abs(qt)>.001?(ht[bt]+=qt*yt,rt=!0):ht[bt]=Mt[bt],wt[bt]>.01?(wt[bt]*=At,rt=!0):wt[bt]=0}Vt(),u!==h&&(u=h,l.setPixelRatio(u)),l.render(f,p),M(),clearTimeout($t),Tt.length||rt?Ht():h<c&&($t=setTimeout(()=>{!Ut&&!a&&(u=c,l.setPixelRatio(u),l.render(f,p))},300))}function M(){let O=i.label;if(r<0){O.hidden=!0;return}let ct=xt(r);g.set(ct[0],ht[r]+.62,ct[1]).project(p),O.hidden=g.z>1||Math.abs(g.x)>1||Math.abs(g.y)>1,O.style.transform=`translate(${(g.x+1)/2*e.clientWidth}px,${(1-g.y)/2*e.clientHeight}px) translate(-50%,-100%)`}m.addEventListener("change",Ht);let Q=!0;function ft(){let O=e.getBoundingClientRect();Q=O.width/O.height<1.15,at.value=Q?1.35:1;let ct=at.value;dt.value.set(Q?N[0]*ct-.2-I[0]:N[2]+.5-I[0],Q?N[3]*ct-.75-I[1]:(N[1]+N[3])/2-(I[1]+I[3])/2+.6)}function x(O){let ct=dt.value,j=y.map(k=>k*at.value),st=[I[0]+ct.x,I[1]+ct.y,I[2]+ct.x,I[3]+ct.y];if(O==="sem")return j;if(O==="bor")return st;if(O==="anda"){let k=xt(r),rt=.62*at.value;return[k[0]-rt,k[1]-rt,k[0]+rt,k[1]+rt]}return[Math.min(j[0],st[0]),Math.min(j[1],st[1]),Math.max(j[2],st[2]),Math.max(j[3],st[3])]}function U(O,ct){let[j,st,k,rt]=x(O),yt=new $((j+k)/2,0,(st+rt)/2),At=O==="anda"?.95:Q?.98:.86,bt=new $(Math.sin(ct||0)*Math.cos(At),Math.sin(At),Math.cos(ct||0)*Math.cos(At)),qt=p.clone(),ie=1,be=150,fe=Q?.97:.93;for(let Fe=0;Fe<26;Fe++){let en=(ie+be)/2;qt.position.copy(yt).addScaledVector(bt,en),qt.lookAt(yt),qt.updateMatrixWorld();let Fi=!0;[[j,st],[k,st],[j,rt],[k,rt]].forEach(([Xn,Os])=>[0,.5].forEach(Lr=>{g.set(Xn,Lr,Os).project(qt),(g.z>1||Math.abs(g.x)>fe||g.y>.8||g.y<-fe)&&(Fi=!1)})),Fi?be=en:ie=en}return[yt.clone().addScaledVector(bt,be),yt]}let z=0;function b(O,ct,j){O==="anda"&&r<0&&(O="semua"),O!=="anda"&&(ge=O),i.pandang&&i.pandang(O);let st=++z,k=mt.value,rt=O==="anda"?1:0,[yt,At]=U(O),bt=p.position.clone(),qt=m.target.clone();m.enabled=!1;let ie=Fe=>{mt.value=k+(rt-k)*Fe,p.position.lerpVectors(bt,yt,Fe),m.target.lerpVectors(qt,At,Fe),p.lookAt(m.target)},be=()=>{m.enabled=!0,m.update(),Ht()};if(ct||jt){ie(1),be();return}let fe=0;Tt.push(Fe=>{if(st!==z)return!0;fe=fe||Fe;let en=Math.min(1,(Fe-fe)/(j||1100));if(ie(en<.5?4*en*en*en:1-Math.pow(-2*en+2,3)/2),en>=1)return be(),!0}),Ht()}function T(O,ct,j){Ct[ct].set(O.warna[ct]),Mt[ct]=Pt(O.tinggi[ct]),j||(wt[ct]=1),kt++,O.isytihar(ct)}function L(O){Gt=null,Tt=[],z++,kt=0,r=O??-1,Lt.value=r,Bt.visible=r>=0;for(let ct=0;ct<s;ct++)Mt[ct]=se,ht[ct]=se,wt[ct]=0,Ct[ct].copy(ct===r?H_:Zu);b("semua",!0)}function K(O){if(L(O.anda),Gt=O,jt){S();return}let ct=0,j=!1;Tt.push((st,k)=>{if(Gt!==O)return!0;if(j)return!1;ct+=k*Y;let rt=Math.min(1,ct/26e3),yt=Math.floor((rt<.12?rt*.45:.054+(rt-.12)*1.075)*(s+.5));for(;kt<Math.min(s,yt);){let At=O.turut[kt];if(At===O.anda&&O.duel)return j=!0,d(O,()=>{j=!1}),!1;T(O,At)}if(kt>=s)return Gt=null,O.siap(),!0}),Ht()}function d(O,ct){let j=0;b("anda",!1,1300),O.duelMula(),Tt.push((st,k)=>{if(Gt!==O)return!0;j+=k*Y/O.duel.ms;let rt=Math.min(1,Math.max(0,j-.18)/.82);if(rt>.02&&Ct[r].set(O.duel.warna(rt)),Mt[r]=.22+rt*.3,O.duelKira(rt),rt>=1){T(O,r),Mt[r]=.6,O.duelTamat();let yt=0;return Tt.push((At,bt)=>{if(Gt!==O)return!0;if(yt+=bt*Y,yt>2800)return b("semua"),ct(),!0}),!0}})}function S(){let O=Gt;if(O){for(Gt=null;kt<s;)T(O,O.turut[kt],!0);b("semua"),O.siap(),Ht()}}let F=new Vn,v=new Dt,C=new yn(new $(0,1,0),0),q=null,ut=(O,ct,j)=>{let st=!1;for(let k=0,rt=O.length-1;k<O.length;rt=k++)O[k][1]>j!=O[rt][1]>j&&ct<(O[rt][0]-O[k][0])*(j-O[k][1])/(O[rt][1]-O[k][1])+O[k][0]&&(st=!st);return st};function A(O,ct){let j=t.getBoundingClientRect();v.set((O-j.left)/j.width*2-1,1-(ct-j.top)/j.height*2),F.setFromCamera(v,p);for(let st=.75;st>=0;st-=.02)if(C.constant=-st,!!F.ray.intersectPlane(C,g))for(let k=0;k<s;k++){if((mt.value>.5&&k!==r?.1:ht[k])<st-.02)continue;let rt=P[k]?g.x-dt.value.x:g.x/at.value,yt=P[k]?g.z-dt.value.y:g.z/at.value;if(E[k].some(At=>ut(At,rt,yt)))return k}return-1}t.addEventListener("pointerdown",O=>{q=[O.clientX,O.clientY]}),t.addEventListener("pointercancel",()=>{q=null}),t.addEventListener("pointerup",O=>{q&&Math.hypot(O.clientX-q[0],O.clientY-q[1])<=8&&i.ketik&&i.ketik(A(O.clientX,O.clientY))}),t.addEventListener("webglcontextlost",O=>{O.preventDefault(),!a&&i.hilang&&i.hilang()});function V(){let O=e.getBoundingClientRect();!O.width||!O.height||a||(l.setSize(O.width,O.height,!1),p.aspect=O.width/O.height,p.updateProjectionMatrix(),ft(),b(mt.value>.5?"anda":ge,!0))}let it=new ResizeObserver(V);return it.observe(e),V(),Object.assign(re,{sedia:L,mula:K,langkau:S,ke:O=>b(O),laju:O=>{Y=O},isytihar:()=>kt,skrin:O=>{let ct=xt(O),j=t.getBoundingClientRect();return g.set(ct[0],ht[O],ct[1]).project(p),[j.left+(g.x+1)/2*j.width,j.top+(1-g.y)/2*j.height]},mati:()=>{a=!0,clearTimeout($t),it.disconnect(),m.dispose(),Rt.dispose(),Ot.dispose(),lt.dispose(),Et.material.dispose(),Nt.material.dispose(),l.dispose()}})}function Ve(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let w=0;w<a[h].length;++w)p.push(a[h][w][f]);let m=Ju(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let w=h.getComponent(f,m);o.setComponent(f+u,m,w)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var W_=new Float64Array(1),tv=new Int32Array(W_.buffer);var Cc="#111111";function $u(i){let t=i.kanvas,e=i.bekas,n=!1,s=0,r=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new sn;c.background=new Zt("#FFE45C");let h=new Le(30,1,.1,300),u=new si(h,t);u.enablePan=!1,u.minPolarAngle=.55,u.maxPolarAngle=1.42,u.minAzimuthAngle=.04,u.maxAzimuthAngle=1.35,u.minDistance=6,u.maxDistance=90;let f=new rn(16777215,13482378,2);c.add(f);let p=new Ze(16777215,1.8);p.position.set(6,12,9),c.add(p);let m=new Ye(new Uint8Array([140,205,255]),3,1,tn);m.needsUpdate=!0;let w=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:Cc,side:Re}),_=null,E=.045,B=new pe,P=new Ne,H=new je,N=new $,y=new $(1,1,1);function I(b,T,L,K,d,S,F,v,C){B.compose(N.set(K,d,S),P.setFromEuler(H.set(v||0,F||0,C||0)),y),b.applyMatrix4(B);let q=new Zt(L),ut=b.attributes.position.count,A=new Float32Array(ut*3);for(let V=0;V<ut;V++)A[V*3]=q.r,A[V*3+1]=q.g,A[V*3+2]=q.b;b.setAttribute("color",new Ge(A,3)),_.g.push(b),T&&(T.applyMatrix4(B),_.h.push(T))}let X=(b,T,L,K,d,S,F,v,C,q)=>I(new ae(b,T,L),new ae(b+E*2,T+E*2,L+E*2),K,d,S+T/2,F,v,C,q),D=(b,T,L,K,d,S,F,v)=>I(new ae(b,T,L),null,K,d,S+T/2,F,v),Z=(b,T,L,K,d,S,F,v,C,q)=>I(new Ce(b,T,L,q||14),new Ce(b+E,T+E,L+E*2,q||14),K,d,S+L/2,F,0,v,C),et=(b,T,L,K,d,S)=>{let F=new we(b,14,10),v=new we(b+E,14,10);S&&(F.scale(1,S,1),v.scale(1,S,1)),I(F,v,T,L,K,d)},W=null,nt=[];function J(b,T,L,K,d,S){S=S||{},_={g:[],h:[],t:[]},K();let F=new Se;if(_.g.length){let v=new le(Ve(_.g),w);v.userData.b=F,F.add(v)}return _.h.length&&F.add(new le(Ve(_.h),g)),_.t.forEach(v=>{v.userData.b=F,F.add(v)}),F.position.set(T,S.y||0,L),F.rotation.y=S.ry||0,F.userData={nama:b,info:d,lantai:!!S.lantai},W.add(F),nt.push(F),F}function lt(b,T,L,K,d,S,F){let v=document.createElement("canvas"),C=180;v.width=Math.round(b*C),v.height=Math.round(T*C);let q=v.getContext("2d");S(q,v.width,v.height);let ut=new gn(v);ut.colorSpace=Be,ut.anisotropy=4;let A=new le(new Xe(b,T),new me({map:ut}));A.position.set(L,K,d),A.rotation.y=F||0,_.t.push(A)}let tt=(b,T,L,K,d,S,F)=>{b.fillStyle=S||Cc,b.font=`800 ${d}px "Plus Jakarta Sans", sans-serif`,b.textAlign=F||"center",b.textBaseline="middle",b.fillText(T,L,K)},dt="#a9683a",at="#7a4524",mt=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function Lt(b,T,L,K,d,S){let F=L?.55:.85;L||(Z(.13,.13,.85,"#2b2f3a",-.14,0,0),Z(.13,.13,.85,"#2b2f3a",.14,0,0)),Z(.3,.36,.75,b,0,F,0),Z(.09,.09,.55,b,-.4,F+.12,.12,-.5),Z(.09,.09,.55,b,.4,F+.12,.12,-.5),K?(et(.33,K,0,F+1,-.03,1.15),et(.24,mt[T],0,F+1.02,.13)):(et(.27,mt[T],0,F+1,0,1.1),et(.275,d||"#1b1713",0,F+1.12,-.06,.8),S&&et(.29,d||"#1b1713",0,F+.92,-.12,1.2)),D(.05,.06,.03,"#111",-.09,F+1,K?.36:.27),D(.05,.06,.03,"#111",.09,F+1,K?.36:.27)}let It=b=>{X(.62,.07,.6,b,0,.48,0),X(.62,.6,.07,b,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([T,L])=>X(.07,.48,.07,b,T,0,L))},zt=(b,T)=>{Z(.34,.38,.08,"#30303a",0,0,0),Z(.06,.06,.4,"#30303a",0,.08,0),X(.75,.14,.7,b,0,.48,0),X(.75,T||.8,.13,b,0,.62,-.36)},pt=b=>{X(.8,.16,.75,b,0,.42,0),X(.8,.6,.14,b,0,.55,.36),X(.1,.5,.75,at,-.42,0,0),X(.1,.5,.75,at,.42,0,0)},St=(b,T)=>{X(b,.4,.9,T,0,.12,0),X(b,.65,.25,T,0,.4,-.42),X(.25,.62,.95,T,-b/2,.12,0),X(.25,.62,.95,T,b/2,.12,0)},Rt=b=>{Z(.28*b,.2*b,.45*b,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([T,L,K,d])=>et(d*b,"#2f8f4e",T*b,L*b,K*b,1.2))},Ot=b=>{X(.75,.5*b,.65,"#8f9bab",0,0,0);for(let T=0;T<b;T++)D(.62,.4,.03,"#b3becb",0,.05+.5*T,.33),D(.2,.06,.05,"#111",0,.24+.5*T,.36)},Et=(b,T,L)=>{X(b,T,.4,at,0,0,0);let K=Math.round(T/.7),d=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let S=0;S<K;S++){let F=.12+S*(T-.1)/K;if(D(b-.16,(T-.1)/K-.12,.02,"#4d2a14",0,F,.2),S<L)for(let v=-b/2+.2,C=S;v<b/2-.2;v+=.16,C++)D(.12,.34+C*7%3*.06,.2,d[(C*5+S)%6],v,F,.22)}},Nt=(b,T,L,K)=>{Z(.13*K,.16*K,.1*K,"#4d2a14",b,T,L),Z(.03*K,.03*K,.14*K,"#F2B705",b,T+.1*K,L),Z(.17*K,.07*K,.24*K,"#F2B705",b,T+.24*K,L)},ee=b=>{if(Z(.26,.3,.1,"#7a4524",0,0,0),Z(.035,.035,2.5,"#d9b13b",0,.1,0),et(.08,"#F2B705",0,2.66,0),b==="my"){for(let T=0;T<7;T++)D(.9,.11,.05,T%2?"#ffffff":"#C8102E",.5,1.72+T*.11,0);D(.46,.46,.07,"#1f3a93",.27,2.03,0),D(.16,.16,.09,"#F2B705",.24,2.18,0,0),X(.9,.77,.02,"#ffffff",.5,1.72,0)}else Mt.bendera.img?(X(.96,.64,.03,"#ffffff",.52,1.8,0),[1,-1].forEach(T=>lt(.96,.64,.52,2.12,.03*T,(L,K,d)=>L.drawImage(Mt.bendera.img,0,0,K,d),T>0?0:Math.PI))):(X(.9,.77,.05,Mt.bendera.u,.5,1.72,0),D(.9,.18,.07,Mt.bendera.c,.5,2.015,0))};function xt(b,T,L){X(b+.2,T+.2,.1,"#fffdf0",0,-.1,0),D(b,T,.04,"#8fd3f7",0,0,.05);let K=b/2,d=.08;if(L===0&&(D(b,T*.3,.03,"#4da35a",0,0,d),D(.7,.45,.04,"#c98a4b",-K*.35,T*.22,d+.02),D(.9,.16,.05,"#8c2f20",-K*.35,T*.22+.45,d+.02),[[.35,.95],[.7,.75]].forEach(([S,F])=>{D(.06,F,.04,"#7a4524",K*S,T*.2,d+.02),D(.5,.1,.04,"#2f8f4e",K*S,T*.2+F,d+.03,0),D(.1,.3,.04,"#2f8f4e",K*S,T*.2+F-.08,d+.04)})),L===1&&(D(b,T*.18,.03,"#8b8f99",0,0,d),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((S,F)=>{let v=-K+(F+.5)*b/5;D(b/5-.03,T*.5,.04,S,v,T*.16,d+.02),D(b/5-.12,.14,.05,"#3a4a63",v,T*.46,d+.03)})),L>=2){let S=Math.round(b*2.4),F=L===2?.55:L===3?.78:.6;L===4&&(D(b,T*.24,.03,"#4aa7d8",0,0,d),D(b,.06,.04,"#e8e3d0",0,T*.24,d+.01));for(let v=0;v<S;v++){let C=(v*73+17)%41/41,q=T*(.2+C*F),ut=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][v%4],A=-K+(v+.5)*b/S;D(b/S-.02,q,.03,ut,A,L===4?T*.24:0,d+.02);for(let V=.15;V<q-.12;V+=.2)D(b/S*.5,.06,.04,"#ffe9a0",A,(L===4?T*.24:0)+V,d+.03)}}D(.07,T,.1,"#fffdf0",0,0,.09),b>3&&(D(.07,T,.1,"#fffdf0",-b/4,0,.09),D(.07,T,.1,"#fffdf0",b/4,0,.09))}let Bt=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],se=Bt[0],ht=0,Mt=null;function wt(b){Mt=b,ht=b.stres;let T=Bt[b.tahap];se=T;let{W:L,D:K,H:d,id:S}=T,F=-L/2,v=-K/2;W=new Se,nt=[],J("Bilik",0,0,()=>{X(L,.3,K,T.l,0,-.3,0);for(let j=1;j<L;j++)D(.03,.012,K,Ct(T.l,.86),F+j,0,0);if(X(L+.25,d,.25,T.d1,-.125,0,v-.125),X(.25,d,K,T.d2,F-.125,0,0),D(L,.22,.05,S>2?at:"#fffdf0",0,0,v+.03),D(.05,.22,K,S>2?at:"#fffdf0",F+.03,0,0),S===4){for(let j=0;j<6;j++){let st=F+1+j*(L-2)/5;Math.abs(st)>3.3&&Z(.28,.32,d,"#fffaf0",st,0,v+.3)}D(L,.3,.12,"#d9b13b",0,d-.4,v+.06),D(.12,.3,K,"#d9b13b",F+.06,d-.4,0)}},null,{lantai:1}),S>=2&&J("Permaidani",S===4?0:-.2,S===4?.8:.6,()=>{let j=L*.62,st=K*.55;X(j,.05,st,S===4?"#1f3a93":S===3?"#8f1d2c":"#2f6f62",0,0,0),D(j-.5,.06,st-.5,S===4?"#2a4fc0":S===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let C=[2.2,2.6,3.2,4.8,6][S],q=[1.3,1.5,1.8,2.5,3.6][S];J("Tingkap",S===4?0:L*.12,v+.06,()=>xt(C,q,S),1,{y:[1.15,1.25,1.35,1.35,1.3][S]});let ut=v+[1.9,2.1,2.5,2.9,3.6][S],A=S===4?0:L*.1,V=[1.8,2,2.4,2.9,3.8][S];J("Meja",A,ut,()=>{S===0?(X(V,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([k])=>{X(.05,.78,.05,"#7b818c",k,0,-.3),X(.05,.78,.05,"#7b818c",k,0,.3)})):(X(V,.12,1.05,S===4?at:dt,0,.78,0),X(V-.2,.74,.1,S===4?"#5f3319":at,0,.04,.38),X(.5,.78,.9,S===4?"#5f3319":at,-V/2+.32,0,0),X(.5,.78,.9,S===4?"#5f3319":at,V/2-.32,0,0),S===4&&D(V-.5,.1,.03,"#d9b13b",0,.6,.45));let j=S?.9:.85;S>=1&&(X(.75,.48,.05,"#22252e",-V*.24,j+.14,-.1,.25),D(.66,.38,.07,"#7cc7ee",-V*.24,j+.19,-.1,.25),X(.1,.14,.1,"#22252e",-V*.24,j,-.12));let st=[1,3,5][ht];for(let k=0;k<st;k++){let rt=ht?.12+k%3*.13:.06;X(.36,rt,.28,"#fffef4",V*(ht?-.02:.2)+k*.33-(ht?.1:0),j,k%2?.22:-.18,k*.4)}ht>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([k,rt])=>{Z(.07,.06,.15,"#fff",k,j,rt)}):Z(.07,.06,.15,"#C8102E",-V*.02,j,.28),lt(S?1:.8,.2,0,j+.13,.46,(k,rt,yt)=>{k.fillStyle=S===4?"#5f3319":"#111",k.fillRect(0,0,rt,yt);let At=String(Mt.plat||"").toUpperCase();tt(k,At,rt/2,yt/2+1,Math.min(yt*.5,rt*1.45/Math.max(6,At.length)),"#FFE45C")})},1),J("Anda",A,ut-.95,()=>{zt(S===0?"#b8bec8":S===4?"#6b1f1f":"#2b2f3a",S===4?1.35:.75+S*.08),Lt(Mt.saya.baju,Mt.saya.kulit,1,Mt.saya.tudung,Mt.saya.rambut,Mt.saya.panjang),D(.12,.12,.04,Mt.saya.lencana,.16,1.08,.31)},1),J("Papan",F+.08,S===0?.4:-.2,()=>{let j=[1.9,2.2,2.4,3,3.2][S],st=[1.2,1.3,1.45,1.8,2][S];X(j+.12,st+.12,.08,S<2?"#c9ced6":"#22252e",0,-.06,0),lt(j,st,0,st/2,.06,(k,rt,yt)=>{k.fillStyle=S<2?"#fff":"#15151B",k.fillRect(0,0,rt,yt);let At=S<2?Cc:"#fff",bt=String(Mt.papan.tajuk||"").toUpperCase();tt(k,bt,rt/2,yt*.15,Math.min(yt*.115,rt*1.45/Math.max(8,bt.length)),At),Mt.papan.nilai.forEach((qt,ie)=>{k.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][ie];let be=yt*.6*Math.max(.02,Math.min(1,qt/100));k.fillRect(rt*(.12+ie*.165),yt*.92-be,rt*.11,be)}),k.fillStyle=At,k.fillRect(rt*.07,yt*.92,rt*.86,yt*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][S],ry:Math.PI/2}),J("Keluarga",S===0?F+.1:A-C/2-.8,S===0?-1.75:v+.08,()=>{X(.75,.6,.07,"#d9b13b",0,0,0),D(.62,.47,.09,"#bfe3f7",0,.065,0),Mt.keluarga.slice(0,5).map((j,st,k)=>[(st-(k.length-1)/2)*.13,j.dewasa?.3:.2,j.warna]).forEach(([j,st,k])=>{D(.11,st*.6,.11,k,j,.07,0),D(.1,.1,.115,mt[0],j,.07+st*.6,0)})},1,{y:S===0?1.4:[0,1.7,1.9,2.3,2.6][S],ry:S===0?Math.PI/2:0});let it=Math.max(0,Math.min([1,6,8,10,14][S],Mt.piala)),O=[.9,1.3,1.7,2.2,3][S];if(J("Piala",S===4?L/2-2.3:L/2-O/2-.25,v+.35,()=>{S===0?X(.8,.75,.5,"#c98a4b",0,0,0):Et(O,[0,1.6,2.3,2.6,3.2][S],[0,1,2,2,3][S]);for(let j=0;j<it;j++){let st=Math.max(1,Math.floor(O/.42)),k=Math.floor(j/st),rt=-O/2+.25+j%st*.42;S===0?Nt(0,.75,0,1):k===0?Nt(rt,[0,1.6,2.3,2.6,3.2][S],0,.95):Nt(rt,.12+(Math.round([0,1.6,2.3,2.6,3.2][S]/.7)-1)*([0,1.6,2.3,2.6,3.2][S]-.1)/Math.round([0,1.6,2.3,2.6,3.2][S]/.7),.26,.62)}},1),S===0&&(J("Kipas",L/2-.7,-.3,()=>{Z(.3,.34,.08,"#e8e8ec",0,0,0),Z(.035,.035,1.25,"#9aa0aa",0,.08,0),Z(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),Z(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),J("Risalah",F+.75,v+.75,()=>{X(.8,.55,.6,"#c98a4b",0,0,0),X(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),D(.36,.06,.28,"#fff",.1,1.07,.05)},1),J("Bunting",0,v+.12,()=>{for(let st=0;st<14;st++){let k=F+.35+st*(L-.7)/13,rt=2.62-Math.sin(st/13*Math.PI)*.22;D(.26,.24,.04,[Mt.bunting[0],"#ffffff",Mt.bunting[1]][st%3],k,rt,0)}D(L-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([j,st,k],rt)=>J("Kerusi plastik",j,st,()=>It("#d7262e"),1,{ry:Math.PI+k}))),S>=1&&J("Penghawa dingin",L*.33,v+.22,()=>{X(1.3,.4,.32,"#fff",0,0,0),D(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:d-.75}),S>=1&&S<4&&J("Kabinet fail",F+.55,v+.5,()=>Ot(3),1),S>=1&&[[-.55],[.55]].forEach(([j],st)=>{S===1&&st||J("Kerusi tetamu",A+(S===1?0:j*1.3),ut+1.75,()=>pt(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][S]),1)}),S>=1&&J("Bendera negara",A+V/2+.9,v+.75,()=>ee("my"),1),S>=2&&Mt.bendera&&J("Bendera parti",A-V/2-1.7,v+.75,()=>ee("parti"),1),S>=1&&J("Pokok",L/2-.6,K/2-.7,()=>Rt(S>2?1.35:1),1),S>=2&&(J("Sofa",F+.75,K/2-2.1,()=>St([0,0,1.9,2.4,3][S],["","","#c98a4b","#3a4a63","#6b1f1f"][S]),1,{ry:Math.PI/2}),J("Meja kopi",F+2.1,K/2-2.1,()=>{X(.7,.1,1.2,at,0,.36,0),X(.5,.36,.9,dt,0,0,0),Z(.07,.06,.14,"#fff",.1,.46,.2),Z(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),S>=3){let j=S===4?[L/2-3,K/2-2.9,3.4]:[L/2-2.6,K/2-2.4,2.6];J("Meja mesyuarat",j[0],j[1],()=>{X(1.3,.12,j[2],dt,0,.74,0),X(.5,.74,j[2]-.8,at,0,0,0);for(let st=0;st<3;st++)D(.3,.02,.22,"#fff",-.35,.87,-j[2]/2+.5+st*(j[2]-1)/2),D(.3,.02,.22,"#fff",.35,.87,-j[2]/2+.5+st*(j[2]-1)/2)},1),[-1,0,1].forEach(st=>[-1,1].forEach(k=>J("Kerusi mesyuarat",j[0]+k*1.05,j[1]+st*(j[2]-1)/2,()=>zt("#2b2f3a",.6),null,{ry:k>0?-Math.PI/2:Math.PI/2})))}if(S===4&&J("Lampu gantung",0,1,()=>{Z(.03,.03,1.1,"#d9b13b",0,0,0),Z(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let j=0;j<8;j++){let st=j*Math.PI/4;et(.13,"#fff6c9",Math.cos(st)*.85,.12,Math.sin(st)*.85)}},1,{y:d-1.1}),S>=1&&J("Kerusi plastik lama",F+(S===4?.8:1.55),v+(S===4?.9:.65),()=>It("#d7262e"),1,{ry:.6}),[[],[[L*.28,.8,"#2a4fc0",1,"#e8344f"]],[[L*.33,.3,"#137a55",2,null],[F+3.3,K/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[L*.36,-1.6,"#22252e",3,null],[-L*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[L*.22,-1.9,"#22252e",3,null],[-L*.3,-1.5,"#1f3a93",1,"#C8102E"],[F+3.6,1.2,"#22252e",2,null]]][S].forEach(([j,st,k,rt,yt],At)=>J("Kakitangan",j,st,()=>{Lt(k,rt,0,yt),X(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(A-j,ut-st)})),ht>1)for(let j=0;j<9+S*4;j++)J("Kertas",A+(j*37%23/23-.5)*L*.5,ut+.9+j*53%19/19*K*.35,()=>D(.32+S*.05,.015,.24+S*.04,"#fffef4",0,.06,0,j),null,{lantai:1});return W}function Ct(b,T){return"#"+new Zt(b).multiplyScalar(T).getHexString()}let Tt=!1,Ut=[],Ft=[],$t=0,Jt=0,Gt=null,Y={fps:0},ge=matchMedia("(prefers-reduced-motion: reduce)").matches;function kt(){!Tt&&!n&&(Tt=!0,requestAnimationFrame(re))}function re(b){if(Tt=!1,n)return;let T=b-$t;if($t=b,T>0&&T<250){if(Ft.push(T),Ft.length>=24){let K=1e3*Ft.length/Ft.reduce((d,S)=>d+S,0);if(Ft=[],Y.fps=Math.round(K),K<45&&o>1)o=Math.max(1,o-.25);else if(K<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(K)),n))return}else s=0}}else Ft=[];let L=Ut;Ut=[],Ut=L.filter(K=>K(b)!==!0).concat(Ut),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(Jt),Ut.length?kt():o<a&&(Jt=setTimeout(()=>{!Tt&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}u.addEventListener("change",kt);function Pt(){let{W:b,D:T,H:L}=se,K=new $(0,L*.36,0),d=(h.aspect<1?new $(.72,.86,.8):new $(.56,.58,.82)).normalize(),S=h.clone(),F=5,v=120;for(let C=0;C<24;C++){let q=(F+v)/2;S.position.copy(K).addScaledVector(d,q),S.lookAt(K),S.updateMatrixWorld();let ut=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([A,V])=>[-.3,L].forEach(it=>{it===L&&A>0&&V>0||(N.set(A*b/2,it,V*T/2).project(S),(Math.abs(N.x)>.94||Math.abs(N.y)>.93)&&(ut=!1))})),ut?v=q:F=q}return[K.clone().addScaledVector(d,v),K]}let jt=0;function Vt(b){let T=++jt,[L,K]=Pt(),d=h.position.clone(),S=u.target.clone(),F=C=>{h.position.lerpVectors(d,L,C),u.target.lerpVectors(S,K,C),h.lookAt(u.target)};if(b||ge){F(1),u.enabled=!0,u.update(),kt();return}u.enabled=!1;let v=0;Ut.push(C=>{if(T!==jt)return!0;v=v||C;let q=Math.min(1,(C-v)/900);if(F(1-Math.pow(1-q,3)),q>=1)return u.enabled=!0,u.update(),!0}),kt()}function Ht(b){c.remove(b),b.traverse(T=>{T.geometry&&T.geometry.dispose(),T.material&&T.material!==w&&T.material!==g&&(T.material.map&&T.material.map.dispose(),T.material.dispose())})}function G(b,T){let L=Gt;Gt=wt(b),c.add(Gt),L&&Ht(L),f.intensity=[2,1.75,1.35][b.stres],p.intensity=[1.8,1.6,1.25][b.stres];let K=nt.slice(),d=Gt;if(!T&&!ge){K.forEach((F,v)=>{v&&F.scale.setScalar(.001)});let S=0;Ut.push(F=>{if(d!==Gt)return!0;S=S||F;let v=!0;return K.forEach((C,q)=>{if(!q)return;let ut=Math.max(0,Math.min(1,(F-S-250-q*38)/380)),A=ut<=0?.001:1+2.4*Math.pow(ut-1,3)+1.4*Math.pow(ut-1,2);C.scale.setScalar(Math.max(.001,A)),ut<1&&(v=!1)}),v})}Vt(T)}function M(){Ut=[],jt++,u.enabled=!0,nt.forEach(b=>b.scale.setScalar(1)),Vt(!0)}let Q=new Vn,ft=new Dt,x=null;t.addEventListener("pointerdown",b=>{x=[b.clientX,b.clientY]}),t.addEventListener("pointercancel",()=>{x=null}),t.addEventListener("pointerup",b=>{if(!Gt||!x||Math.hypot(b.clientX-x[0],b.clientY-x[1])>8)return;let T=t.getBoundingClientRect();ft.set((b.clientX-T.left)/T.width*2-1,1-(b.clientY-T.top)/T.height*2),Q.setFromCamera(ft,h);let L=Q.intersectObject(Gt,!0).map(d=>{let S=d.object;for(;S&&!(S.userData&&S.userData.nama);)S=S.parent;return S}).filter(Boolean)[0],K=L&&L.userData.info;if(i.ketik(K?L.userData.nama:null),K&&!ge){let d=0;Ut.push(S=>{d=d||S;let F=Math.min(1,(S-d)/360);return L.scale.setScalar(1+Math.sin(F*Math.PI)*.12),F>=1}),kt()}}),t.addEventListener("webglcontextlost",b=>{b.preventDefault(),!n&&i.hilang&&i.hilang()});function U(){let b=e.getBoundingClientRect();n||!b.width||!b.height||(r.setSize(b.width,b.height,!1),h.aspect=b.width/b.height,h.updateProjectionMatrix(),Gt&&Vt(!0),kt())}let z=new ResizeObserver(U);return z.observe(e),U(),Object.assign(Y,{pasang:G,siap:M,barang:()=>nt.map(b=>b.userData.nama),bil:b=>nt.filter(T=>T.userData.nama===b).length,skrin:b=>{let T=nt.find(d=>d.userData.nama===b);new Un().setFromObject(T).getCenter(N).project(h);let K=t.getBoundingClientRect();return[K.left+(N.x+1)/2*K.width,K.top+(1-N.y)/2*K.height]},mati:()=>{n=!0,clearTimeout(Jt),z.disconnect(),u.dispose(),Gt&&Ht(Gt),w.dispose(),g.dispose(),m.dispose(),r.dispose()}})}var ju="#111111";function Qu(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let u=new sn,f=new Le(34,1,.1,300),p=new si(f,t);p.enablePan=!1,p.minPolarAngle=.4,p.maxPolarAngle=1.5,p.minDistance=4,p.maxDistance=75;let m=new rn(13227263,5525642,2.1);u.add(m);let w=new Ze(16773320,1.7);w.position.set(7,12,9),u.add(w);let g=new Ze(16769696,1.2);g.position.set(0,7,-14),u.add(g);let _=new Ye(new Uint8Array([120,195,255]),3,1,tn);_.needsUpdate=!0;let E=new Je({vertexColors:!0,gradientMap:_}),B=new me({color:ju,side:Re}),P=new me({vertexColors:!0}),H=null,N=.05,y=new pe,I=new Ne,X=new je,D=new $,Z=new $(1,1,1);function et(A,V){let it=new Zt(V),O=A.attributes.position.count,ct=new Float32Array(O*3);for(let j=0;j<O;j++)ct[j*3]=it.r,ct[j*3+1]=it.g,ct[j*3+2]=it.b;return A.setAttribute("color",new Ge(ct,3)),A}function W(A,V,it,O,ct,j,st,k,rt,yt){y.compose(D.set(O,ct,j),I.setFromEuler(X.set(k||0,st||0,rt||0)),Z),A.applyMatrix4(y),et(A,it),(yt?H.n:H.g).push(A),V&&(V.applyMatrix4(y),H.h.push(V))}let nt=(A,V,it,O,ct,j,st,k,rt,yt)=>W(new ae(A,V,it),new ae(A+N*2,V+N*2,it+N*2),O,ct,j+V/2,st,k,rt,yt),J=(A,V,it,O,ct,j,st,k)=>W(new ae(A,V,it),null,O,ct,j+V/2,st,k),lt=(A,V,it,O,ct,j,st,k)=>W(new ae(A,V,it),null,O,ct,j+V/2,st,k,0,0,1),tt=(A,V,it,O,ct)=>W(new we(A,8,6),null,V,it,O,ct,0,0,0,1),dt=(A,V,it,O,ct,j,st,k,rt,yt)=>W(new Ce(A,V,it,yt||12),new Ce(A+N,V+N,it+N*2,yt||12),O,ct,j+it/2,st,0,k,rt),at=(A,V,it,O,ct,j)=>{let st=new we(A,14,10),k=new we(A+N,14,10);j&&(st.scale(1,j,1),k.scale(1,j,1)),W(st,k,V,it,O,ct)};function mt(A,V,it,O,ct,j){let st=H;H={g:[],h:[],n:[],t:[]},A();let k=new Se;return[["g",E],["h",B],["n",P]].forEach(([rt,yt])=>{H[rt].length&&k.add(new le(Ve(H[rt]),yt))}),H.t.forEach(rt=>k.add(rt)),k.position.set(V||0,it||0,O||0),k.rotation.y=ct||0,(j||Ct).add(k),H=st,k}function Lt(A,V,it,O,ct,j,st){let k=document.createElement("canvas"),rt=110;k.width=Math.round(A*rt),k.height=Math.round(V*rt),j(k.getContext("2d"),k.width,k.height);let yt=new gn(k);yt.colorSpace=Be,yt.anisotropy=4;let At=new le(new Xe(A,V),new me({map:yt}));At.position.set(it,O,ct),At.rotation.y=st||0,H.t.push(At)}let It=(A,V,it,O,ct,j)=>{A.fillStyle=j,A.font=`800 ${ct}px "Plus Jakarta Sans", sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(V,it,O)},zt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],pt=7,St=()=>(pt=pt*16807%2147483647)/2147483647,Rt={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Ot(A,V){return A.onBeforeCompile=it=>{Object.assign(it.uniforms,Rt),it.vertexShader=it.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${V?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},A.customProgramCacheKey=()=>"orang"+(V?1:0),A}let Et=Ot(new Je({gradientMap:_})),Nt=Ot(new me({color:ju,side:Re})),ee=Ot(new Je({gradientMap:_}),1),xt=Ot(new me({})),Bt=(A,V,it,O)=>(A.translate(V,it,O),A),se=A=>(A.deleteAttribute("uv"),A),ht=(A,V,it,O,ct)=>Bt(new Ce(A,V,it,ct||8),0,O,0),Mt=(A,V,it,O)=>{let ct=new we(A,9,7);return ct.scale(1,O||1,1),Bt(ct,0,V,it||0)},wt={badan:ht(.2,.27,.8,.75),kaki:ht(.17,.15,.4,.2),kepala:Mt(.21,1.32,0,1.08),rambut:Mt(.225,1.4,-.05,.85),tudung:Mt(.265,1.29,-.045,1.2),muka:Mt(.18,1.32,.1,1),songkok:ht(.2,.22,.18,1.53),mata:Ve([Bt(new ae(.04,.05,.03),-.07,1.35,1*.2),Bt(new ae(.04,.05,.03),.07,1.35,.2)]),mataT:Ve([Bt(new ae(.04,.05,.03),-.07,1.35,.275),Bt(new ae(.04,.05,.03),.07,1.35,.275)]),luar:Ve([ht(.245,.315,.88,.75),Mt(.265,1.34,-.02,1.12)]),luarT:Ve([ht(.245,.315,.88,.75),Mt(.31,1.29,-.045,1.19)]),lengan:Ve([(()=>{let A=new ae(.1,.55,.1);return A.rotateZ(.3),Bt(A,-.33,1.35,0)})(),(()=>{let A=new ae(.1,.55,.1);return A.rotateZ(-.3),Bt(A,.33,1.35,0)})()]),bendera:Ve([Bt(new ae(.03,.9,.03),.42,1.75,0),Bt(new ae(.46,.3,.03),.66,2.04,0)]),telefon:Bt(new ae(.13,.2,.03),-.24,1.6,.28),kerusi:Ve([Bt(new ae(.5,.06,.36),0,.42,-.12),Bt(new ae(.5,.5,.06),0,.72,-.24),Bt(new ae(.4,.42,.24),0,.21,-.12)])},Ct,Tt,Ut,Ft=[],$t=[],Jt=null,Gt="#C8102E",Y="#ffffff",ge=A=>{let V=new Zt(A);return .3*V.r+.6*V.g+.1*V.b>.45},kt=(A,V)=>"#"+new Zt(A).multiplyScalar(V).getHexString(),re=A=>A.traverse(V=>{V.geometry&&V.geometry.dispose(),V.material&&![E,B,P,Et,Nt,ee,xt].includes(V.material)&&(V.material.map&&V.material.map.dispose(),V.material.dispose()),V.isInstancedMesh&&V.dispose()});function Pt(A){Tt&&(Tt.removeFromParent(),re(Tt)),Tt=new Se,Ct.add(Tt),pt=11;let V=[],it=A===2?25:22;for(let k=0;k<19;k++)for(let rt=0;rt<it;rt++){let yt=(rt-(it-1)/2)*.98+(St()-.5)*.34+k%2*.3,At=-4+k*.94+(St()-.5)*.3;if(Math.abs(yt)<.55&&k<7||Math.abs(yt)>10.4)continue;let bt=k<7;!bt&&St()<.1||V.push({x:yt,z:At,duduk:bt,o:Math.min(.93,.02+(bt?k*.035:.24+(k-7)*.045)+St()*.14)})}if(V.length>a){let k=V.length/a,rt=[];for(let yt=0;yt<a;yt++)rt.push(V[Math.floor(yt*k)]);V.length=0,V.push(...rt)}let O=[Gt,"#ffffff","#ffffff",Y,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],ct=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];V.forEach(k=>{k.j=St()<o.tudung?"t":St()<o.tudung*.5?"s":"r",k.b=O[Math.floor(St()*O.length)],k.k=zt[Math.floor(St()*4)],k.td=ct[Math.floor(St()*ct.length)],k.sk=.92+St()*.16,k.ph=St()*6.28,k.gh=St()*.95,k.ry=Math.PI-Math.atan2(k.x,14)*-1+(St()-.5)*.2});let j=(k,rt,yt,At)=>{if(!yt.length)return null;let bt=wt[k].clone(),qt=new bn(bt,rt,yt.length),ie=new Float32Array(yt.length*4),be=new Zt;return yt.forEach((fe,Fe)=>{let en=fe.sk;y.compose(D.set(fe.x,fe.duduk&&k!=="kerusi"?-.12:0,fe.z),I.setFromEuler(X.set(0,Math.atan2(-fe.x,-7.5-fe.z)+(fe.ry-Math.PI)*.2,0)),new $(en,en,en)),qt.setMatrixAt(Fe,y),At&&qt.setColorAt(Fe,be.set(At(fe,Fe))),ie.set([fe.ph,k==="kerusi"?-9:fe.o,fe.duduk?1:0,k==="kerusi"?99:fe.gh],Fe*4)}),bt.setAttribute("aP",new di(ie,4)),qt.frustumCulled=!1,Tt.add(qt),qt},st=k=>V.filter(rt=>k.includes(rt.j));j("badan",Et,V,k=>k.b),j("kaki",Et,V,()=>"#2b2f3a"),j("kepala",Et,st("rs"),k=>k.k),j("rambut",Et,st("r"),(k,rt)=>rt%9?"#1b1713":"#d5d7dd"),j("songkok",Et,st("s"),()=>"#15151b"),j("tudung",Et,st("t"),k=>k.td),j("muka",Et,st("t"),k=>k.k),j("mata",xt,st("rs"),()=>"#111"),j("mataT",xt,st("t"),()=>"#111"),j("luar",Nt,st("rs")),j("luarT",Nt,st("t")),j("lengan",ee,V,k=>k.k),j("kerusi",Et,V.filter(k=>k.duduk),()=>"#d7262e"),j("bendera",Et,V.filter((k,rt)=>!k.duduk&&rt%5===0),(k,rt)=>rt%3?Gt:Y),j("telefon",xt,V.filter((k,rt)=>rt%9===4),()=>"#d8f2ff")}function jt(A,V,it){it=it||{};let O=it.duduk?.5:.85;it.duduk?nt(.4,.16,.5,"#2b2f3a",0,.42,.22):(dt(.13,.13,.85,"#2b2f3a",-.14,0,0),dt(.13,.13,.85,"#2b2f3a",.14,0,0)),dt(.3,.36,.75,A,0,O,0),it.tanpaLengan||(dt(.09,.09,.55,A,-.4,O+.12,.12,-.5),dt(.09,.09,.55,A,.4,O+.12,.12,-.5)),it.td?(at(.33,it.td,0,O+1,-.03,1.15),at(.24,zt[V],0,O+1.02,.13)):(at(.27,zt[V],0,O+1,0,1.1),at(.275,it.rambut||"#1b1713",0,O+1.12,-.06,.8),it.panjang&&at(.29,it.rambut||"#1b1713",0,O+.92,-.12,1.2),it.songkok&&dt(.26,.28,.24,"#15151b",0,O+1.15,0)),J(.05,.06,.03,"#111",-.09,O+1,it.td?.36:.27),J(.05,.06,.03,"#111",.09,O+1,it.td?.36:.27)}function Vt(A){o=A,Gt=A.warna.u,Y=A.warna.c;let V=A.kaw,it=ge(Gt)?"#111111":"#ffffff";Ct&&(u.remove(Ct),re(Ct),Tt=null),Ct=new Se,u.add(Ct),Ft=[],$t=[];let O=["#1b2050","#25205a","#1a1d3a"][V];u.background=new Zt(O),u.fog=new tr(u.background,46,95),mt(()=>{J(90,.3,74,V===0?"#3f7d46":V===1?"#5a5c6b":"#467a4c",0,-.3,-2),pt=5;for(let k=0;k<46;k++)J(1+St()*1.6,.02,.5+St(),V===1?"#6a6c7c":"#4b8f53",(St()-.5)*46,0,(St()-.5)*36);{tt(2,"#fff3c4",-24,27,-40);for(let k=0;k<50;k++)tt(.09+St()*.08,"#ffffff",(St()-.5)*90,14+St()*26,-42)}}),mt(()=>{nt(14,1.2,5,"#2b2f3a",0,0,-9.2),J(14,.5,.06,Gt,0,.35,-6.66);for(let k=0;k<14;k++)J(.5,.5,.08,k%2?Y:Gt,-6.5+k,.35,-6.65);J(13.8,.05,4.8,kt(Gt,.62),0,1.2,-9.2),[0,1,2].forEach(k=>nt(1.5,.4*(3-k),.45,"#3a3f4d",7.9,0,-8+(k-1)*-0+k*.45)),nt(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(k=>{nt(.3,9,.3,"#9aa0aa",k,0,-11.2),nt(.3,9,.3,"#9aa0aa",k,0,-6.9),nt(.26,.26,4.4,"#9aa0aa",k,8.8,-9.05)}),nt(13,.28,.28,"#9aa0aa",0,8.8,-11.2),nt(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((k,rt)=>{nt(.35,.4,.4,"#22252e",k,8.35,-6.85),tt(.17,["#ffe45c","#ff8a8a","#fff"][rt%3],k,8.35,-6.75)}),[-7.9,7.9].forEach(k=>{for(let rt=0;rt<3;rt++)nt(1.35,1.25,1,"#1d2029",k,0+rt*1.3,-6.4-(k>0,0)),dt(.42,.42,.06,"#4a4f5e",k,.6+rt*1.3,-5.88,Math.PI/2),dt(.16,.16,.08,"#111",k,.6+rt*1.3,-5.85,Math.PI/2)}),Lt(11.2,4.7,0,3.75,-11.28,(k,rt,yt)=>{let At=k.createLinearGradient(0,0,0,yt);At.addColorStop(0,Gt),At.addColorStop(1,kt(Gt,.55)),k.fillStyle=At,k.fillRect(0,0,rt,yt),k.save(),k.globalAlpha=.13,k.fillStyle="#fff";for(let fe=0;fe<24;fe+=2)k.beginPath(),k.moveTo(rt/2,yt*1.05),k.arc(rt/2,yt*1.05,rt,Math.PI+fe*Math.PI/24,Math.PI+(fe+1)*Math.PI/24),k.fill();k.restore(),k.fillStyle="#FFE45C",k.fillRect(0,yt*.88,rt,yt*.12);let bt=(fe,Fe)=>Math.min(Fe,rt*1.4/Math.max(6,fe.length)),qt=A.tajuk.toUpperCase(),ie=A.sub.toUpperCase(),be=A.tempat.toUpperCase();It(k,qt,rt/2,yt*.2,bt(qt,yt*.17),it),It(k,ie,rt/2,yt*.38,bt(ie,yt*.1),it==="#ffffff"?"#FFE45C":it),It(k,be,rt/2,yt*.945,bt(be,yt*.062),"#111")})}),A.bendera&&[-1,1].forEach(k=>mt(()=>{[-1.1,1.1].forEach(rt=>dt(.03,.03,.5,"#9aa0aa",rt,8.35,0)),nt(2.7,1.8,.06,"#ffffff",0,6.55,0),Lt(2.7,1.8,0,7.45,.1,(rt,yt,At)=>rt.drawImage(A.bendera,0,0,yt,At))},2.7*k,0,-11.1)),[[-4.4,"#ffffff",1,A.tudung>.2?{td:Gt}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:A.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:A.tudung>.2?"#f8fafc":null}]].forEach(([k,rt,yt,At])=>mt(()=>{nt(.75,.14,.7,"#3a3f4d",0,.3,0),nt(.75,.9,.13,"#3a3f4d",0,.42,-.36),jt(rt,yt,Object.assign({duduk:1},At))},k,1.25,-10,0)),mt(()=>{nt(.95,1.02,.55,"#a9683a",0,0,0),nt(1.1,.1,.7,"#7a4524",0,1.02,0),J(.55,.5,.04,"#FFE45C",0,.3,.29),dt(.02,.02,.4,"#22252e",0,1.1,.1),at(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ut=mt(()=>{jt(A.saya.baju,A.saya.kulit,{tanpaLengan:1,songkok:A.saya.songkok,td:A.saya.tudung,rambut:A.saya.rambut,panjang:A.saya.panjang}),J(.12,.12,.04,A.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ut.scale.setScalar(1.12),[-1,1].forEach(k=>{let rt=mt(()=>{dt(.09,.09,.5,A.saya.baju,0,-.5,0),at(.1,zt[0],0,-.55,0)},.33*k,1.52,0,0,Ut);rt.userData.s=k,Ft.push(rt)}),[-5,-1.7,1.7,5].forEach((k,rt)=>{let yt=new qi(1.7,11,18,1,!0);yt.translate(0,-5.5,0);let At=new le(yt,new me({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][rt],transparent:!0,opacity:.1,depthWrite:!1,side:Ke,blending:Ki,fog:!1}));At.position.set(k,8.4,-6.8),At.userData.i=rt,Ct.add(At),$t.push(At)}),mt(()=>{let k=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];k.forEach(([yt,At])=>dt(.07,.07,5,"#d8dbe2",yt,0,At));let rt=(yt,At)=>{for(let bt=0;bt<=12;bt++){let qt=bt/12,ie=4.95-Math.sin(qt*Math.PI)*1;tt(.11,["#ffe9a0","#ffd24d","#fff6d8"][bt%3],yt[0]+(At[0]-yt[0])*qt,ie,yt[1]+(At[1]-yt[1])*qt)}};rt(k[0],k[1]),rt(k[1],k[2]),rt(k[3],k[4]),rt(k[4],k[5]),rt(k[2],k[5]),[-9.6,9.6].forEach((yt,At)=>[-1.2,0,1.2].forEach((bt,qt)=>{Math.abs(yt+bt)<8.6||(dt(.04,.04,4,"#d9b13b",yt+bt,0,-9.5),nt(.85,1.7,.05,qt%2?Y:Gt,yt+bt+.45,2.2,-9.5))}))});let ct=(k,rt,yt,At,bt,qt)=>mt(()=>{nt(2.9,.95,.95,"#c98a4b",0,0,.3),J(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(ie=>dt(.05,.05,2.5,"#d8dbe2",ie,0,-.6));for(let ie=0;ie<6;ie++)J(.5,.1,2.1,ie%2?"#ffffff":bt,-1.25+ie*.5,2.45,.1);lt(2.4,.07,.08,"#fff6d8",0,2.3,.4),qt(),jt(bt,1,{td:At==="BURGER"?null:"#f1d9a8"}),Lt(2.6,.55,0,2.95,.75,(ie,be,fe)=>{ie.fillStyle="#111",ie.fillRect(0,0,be,fe),It(ie,At,be/2,fe/2+2,fe*.6,"#FFE45C")})},k,0,rt,yt),j=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((k,rt)=>{dt(.17,.15,.42,k,-.95+rt*.6,1.02,.4)}),st=()=>{nt(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(k=>{dt(.13,.15,.14,"#e0a458",k,1.1,.35)}),dt(.08,.08,.3,"#d7262e",.5,1,.35),dt(.08,.08,.3,"#F2B705",.75,1,.35)};ct(-14,1,1.25,"AIR BALANG","#137a55",j),ct(14,0,-1.25,"BURGER","#d7262e",st),ct(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{dt(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let k=0;k<5;k++)J(.4,.09,.1,"#a77a5a",.6,1+k*.05,.2+k*.08)}),V===1&&(ct(14.3,5,-1.35,"APAM BALIK","#F2B705",st),ct(-14.6,11,1.45,"NASI LEMAK","#e07a5f",j),ct(14.6,10,-1.45,"ABC","#7B4FD0",j)),mt(()=>{if(pt=21,V===0){let k=(rt,yt,At)=>{[-1.4,1.4].forEach(bt=>[-1,1].forEach(qt=>nt(.2,.9,.2,"#5f3319",rt+bt*At,0,yt+qt*At))),nt(3.8*At,1.9*At,2.8*At,"#9a6237",rt,.9,yt),nt(4.7*At,.25,2.2*At,"#6d2a20",rt,.9+2.2*At,yt+.9*At,0,.55),nt(4.7*At,.25,2.2*At,"#6d2a20",rt,.9+2.2*At,yt-.9*At,0,-.55),lt(.7,.8,.06,"#ffd977",rt-1*At,1.6,yt+1.42*At),lt(.7,.8,.06,"#ffd977",rt+1*At,1.6,yt+1.42*At)};k(-17,-15,1.2),k(17,-16,1.3),k(-24,-8,1.1),k(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([rt,yt,At])=>{dt(.14,.24,At,"#7a5634",rt,0,yt,0,.05);for(let bt=0;bt<7;bt++){let qt=bt*.9;nt(2,.09,.42,bt%2?"#2f8f4e":"#267a42",rt-.15+Math.cos(qt)*.9,At-.1,yt+Math.sin(qt)*.9,-qt,0,-.35)}})}if(V===1){let k=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let rt=0;rt<14;rt++){let yt=-27.5+rt*4.2,At=-17;nt(4,6.4,3,k[rt%6],yt,0,At),J(3.4,2,.1,"#3a4a63",yt,.2,At+1.52),lt(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][rt%4],yt,2.5,At+1.55),[-1.1,0,1.1].forEach(bt=>(St()<.6?lt:J)(.7,1.2,.08,"#ffd977",yt+bt,4,At+1.53))}}V===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([k,rt,yt],At)=>{nt(7,yt,4,["#5b6a94","#6f7fae","#4f5d86"][At%3],k,0,rt);for(let qt=1.4;qt<yt-1;qt+=1.6){J(7,.12,.3,"#8f9cc4",k,qt-.35,rt+2.1);for(let ie=-2.8;ie<=2.8;ie+=1.12)St()<.62&&lt(.62,.75,.06,St()<.3?"#cfe8ff":"#ffd977",k+ie,qt,rt+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([k,rt,yt])=>{nt(2.9,.7,1.5,yt,k,.3,rt),nt(1.6,.6,1.35,"#9fd4ee",k-.1,1,rt),[-.9,.9].forEach(At=>dt(.32,.32,1.6,"#15151b",k+At,.02,rt,Math.PI/2))})}),Pt(V);{let rt=new Xe(.2,.13),yt=new me({side:Ke});Jt=new bn(rt,yt,420);let At=new Float32Array(420*4),bt=new Zt;for(let qt=0;qt<420;qt++)y.compose(D.set((St()-.5)*20,0,-7+St()*13),I.setFromEuler(X.set(St()*6,St()*6,0)),Z),Jt.setMatrixAt(qt,y),Jt.setColorAt(qt,bt.set(["#FFE45C",Gt,"#ffffff","#7ce0ff"][qt%4])),At.set([St()*6.28,St(),0,0],qt*4);rt.setAttribute("aP",new di(At,4)),yt.onBeforeCompile=qt=>{qt.uniforms.uT=Rt.uT,qt.vertexShader=qt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},Jt.frustumCulled=!1,Jt.visible=!1,Ct.add(Jt)}}let Ht=0,G=0,M=[];function Q(A){let V=f.aspect<1,it=V?.62:1;if(A===2)return{p:new $(V?1.7:2.6,V?5:4.1,V?-11.1:-10.9),q:new $(V?-.4:-1.2,.6,V?2:2.5),f:V?62:48};let O=A?new $(0,3.3,-9):new $(0,V?1.2:2.2,-2.5),ct=(A?new $(.2,.17,1):new $(V?.42:.5,V?.72:.5,1)).normalize(),j=f.clone(),st=A?[[-7*it,.6,-9],[7*it,.6,-9],[-6.6*it,6.8,-11],[6.6*it,6.8,-11]]:[[-13*it,0,-7],[13*it,0,-7],[-11*it,0,12],[11*it,0,12],[-7*it,8.9,-11],[7*it,8.9,-11]];j.fov=34,j.updateProjectionMatrix();let k=5,rt=74;for(let yt=0;yt<22;yt++){let At=(k+rt)/2;j.position.copy(O).addScaledVector(ct,At),j.lookAt(O),j.updateMatrixWorld(),st.every(([bt,qt,ie])=>(D.set(bt,qt,ie).project(j),Math.abs(D.x)<.97&&Math.abs(D.y)<(A?.8:.9)))?rt=At:k=At}return{p:O.clone().addScaledVector(ct,rt),q:O,f:34}}function ft(A,V){G=A;let it=++Ht,O=Q(A),ct=f.position.clone(),j=p.target.clone(),st=f.fov,k=yt=>{f.position.lerpVectors(ct,O.p,yt),p.target.lerpVectors(j,O.q,yt),f.fov=st+(O.f-st)*yt,f.updateProjectionMatrix(),f.lookAt(p.target)};if(i.pandang(A),V||n||A===2||st>40){k(1),p.enabled=!0,p.update(),S();return}p.enabled=!1;let rt=0;M.push(yt=>{if(it!==Ht)return!0;rt=rt||yt;let At=Math.min(1,(yt-rt)/1100);if(k(At<.5?4*At*At*At:1-Math.pow(-2*At+2,3)/2),At>=1)return p.enabled=!0,p.update(),!0}),S()}let x=!1,U=[],z=0,b=.08,T=0,L=0,K=-1,d={fps:0};function S(){!x&&!s&&(x=!0,requestAnimationFrame(F))}function F(A){if(x=!1,s)return;let V=A-z;if(z=A,V>0&&V<400){if(U.push(V),U.length>=30){let j=1e3*U.length/U.reduce((st,k)=>st+k,0);if(U=[],d.fps=Math.round(j),j<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(j<28&&h<=1&&a>240&&o)a=240,Pt(o.kaw);else if(j<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(d.fps),s))return}else r=0}}else U=[];let it=Math.min(.05,V/1e3||0);Rt.uT.value+=n?0:it;let O=Rt.uT.value;Rt.uSorak.value+=(b-Rt.uSorak.value)*Math.min(1,it*5),Rt.uHadir.value+=Math.sign(T-Rt.uHadir.value)*Math.min(Math.abs(T-Rt.uHadir.value),it*.42),n&&(Rt.uSorak.value=b,Rt.uHadir.value=T),Rt.uHadir.value!==K&&(K=Rt.uHadir.value,i.hadir(K)),Ut&&(Ut.rotation.y=Math.sin(O*.9)*.28*L,Ut.position.y=1.25+Math.abs(Math.sin(O*4))*.04*L,Ft.forEach(j=>{let st=j.userData.s;j.rotation.z=st*(.25+L*(st>0?1.9+Math.sin(O*5)*.55:.55+Math.sin(O*3.1)*.4)),j.rotation.x=-.5-L*.35})),$t.forEach(j=>{j.rotation.z=Math.sin(O*.7+j.userData.i*1.7)*.4,j.rotation.x=-.55+Math.sin(O*.5+j.userData.i)*.25,j.material.opacity=(.07+Rt.uSorak.value*.09)*(G===2?.35:1)});let ct=M;M=[],M=ct.filter(j=>j(A)!==!0).concat(M),l.render(u,f),(!document.hidden&&!n||M.length)&&S()}p.addEventListener("change",S),document.addEventListener("visibilitychange",S),t.addEventListener("webglcontextlost",A=>{A.preventDefault(),!s&&i.hilang&&i.hilang()});function v(){let A=e.getBoundingClientRect();s||!A.width||!A.height||(l.setSize(A.width,A.height,!1),f.aspect=A.width/A.height,f.updateProjectionMatrix(),ft(G,!0))}let C=0,q=new ResizeObserver(()=>{cancelAnimationFrame(C),C=requestAnimationFrame(v)});q.observe(e),v();function ut(A){A.hadir!==void 0&&(T=A.hadir),A.kini!==void 0&&(Rt.uHadir.value=A.kini),A.sorak!==void 0&&(b=A.sorak),A.cakap!==void 0&&(L=A.cakap),A.konfeti!==void 0&&Jt&&(Jt.visible=A.konfeti&&!n),S()}return Object.assign(d,{pasang:A=>{Vt(A),S()},kamera:ft,suasana:ut,keadaan:()=>({hadir:Rt.uHadir.value,sorak:Rt.uSorak.value,tuju:b,sudut:G,konfeti:!!(Jt&&Jt.visible),bil:Tt?Tt.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(C),q.disconnect(),p.dispose(),document.removeEventListener("visibilitychange",S),Ct&&re(Ct),[E,B,P,Et,Nt,ee,xt,_].forEach(A=>A.dispose()),Object.values(wt).forEach(A=>A.dispose()),l.dispose()}})}var tf="#111111";function ef(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new sn,h=new Le(34,1,.1,300),u=new rn(16777215,14203274,2);c.add(u);let f=new Ze(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Ze(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Ye(new Uint8Array([120,195,255]),3,1,tn);m.needsUpdate=!0;let w=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:tf,side:Re}),_=new me({vertexColors:!0}),E=null,B=.05,P=new pe,H=new Ne,N=new je,y=new $,I=new $(1,1,1);function X(v,C){let q=new Zt(C),ut=v.attributes.position.count,A=new Float32Array(ut*3);for(let V=0;V<ut;V++)A[V*3]=q.r,A[V*3+1]=q.g,A[V*3+2]=q.b;return v.setAttribute("color",new Ge(A,3)),v}function D(v,C,q,ut,A,V,it,O,ct,j){P.compose(y.set(ut,A,V),H.setFromEuler(N.set(O||0,it||0,ct||0)),I),v.applyMatrix4(P),X(v,q),(j?E.n:E.g).push(v),C&&(C.applyMatrix4(P),E.h.push(C))}let Z=(v,C,q,ut,A,V,it,O,ct,j)=>D(new ae(v,C,q),new ae(v+B*2,C+B*2,q+B*2),ut,A,V+C/2,it,O,ct,j),et=(v,C,q,ut,A,V,it,O)=>D(new ae(v,C,q),null,ut,A,V+C/2,it,O),W=(v,C,q,ut,A,V,it,O)=>D(new ae(v,C,q),null,ut,A,V+C/2,it,O,0,0,1),nt=(v,C,q,ut,A)=>D(new we(v,8,6),null,C,q,ut,A,0,0,0,1),J=(v,C,q,ut,A,V,it,O,ct,j)=>D(new Ce(v,C,q,j||12),new Ce(v+B,C+B,q+B*2,j||12),ut,A,V+q/2,it,0,O,ct),lt=(v,C,q,ut,A,V)=>{let it=new we(v,14,10),O=new we(v+B,14,10);V&&(it.scale(1,V,1),O.scale(1,V,1)),D(it,O,C,q,ut,A)};function tt(v,C,q,ut,A,V){let it=E;E={g:[],h:[],n:[],t:[]},v();let O=new Se;return[["g",w],["h",g],["n",_]].forEach(([ct,j])=>{E[ct].length&&O.add(new le(Ve(E[ct]),j))}),E.t.forEach(ct=>O.add(ct)),O.position.set(C||0,q||0,ut||0),O.rotation.y=A||0,(V||zt).add(O),E=it,O}function dt(v,C,q,ut,A,V,it){let O=document.createElement("canvas"),ct=110;O.width=Math.round(v*ct),O.height=Math.round(C*ct),V(O.getContext("2d"),O.width,O.height);let j=new gn(O);j.colorSpace=Be,j.anisotropy=4;let st=new le(new Xe(v,C),new me({map:j}));st.position.set(q,ut,A),st.rotation.y=it||0,E.t.push(st)}let at=(v,C,q,ut,A,V)=>{v.fillStyle=V,v.font=`800 ${A}px PJS, sans-serif`,v.textAlign="center",v.textBaseline="middle",v.fillText(C,q,ut)},mt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Lt=7,It=()=>(Lt=Lt*16807%2147483647)/2147483647,zt;function pt(v,C,q){q=q||{};let ut=q.duduk?.5:.85;q.duduk?Z(.4,.16,.5,"#2b2f3a",0,.42,.22):(J(.13,.13,.85,"#2b2f3a",-.14,0,0),J(.13,.13,.85,"#2b2f3a",.14,0,0)),J(.3,.36,.75,v,0,ut,0),q.tanpaLengan||(J(.09,.09,.55,v,-.4,ut+.12,.12,-.5),J(.09,.09,.55,v,.4,ut+.12,.12,-.5)),q.td?(lt(.33,q.td,0,ut+1,-.03,1.15),lt(.24,mt[C],0,ut+1.02,.13)):(lt(.27,mt[C],0,ut+1,0,1.1),lt(.275,"#1b1713",0,ut+1.12,-.06,.8),q.songkok&&J(.26,.28,.24,"#15151b",0,ut+1.15,0)),et(.05,.06,.03,"#111",-.09,ut+1,q.td?.36:.27),et(.05,.06,.03,"#111",.09,ut+1,q.td?.36:.27)}let St=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function Rt(v,C,q){let ut=new wi;for(let A=0;A<=v*2;A++){let V=A*Math.PI/v,it=A%2?q:C;ut[A?"lineTo":"moveTo"](Math.sin(V)*it,Math.cos(V)*it)}return ut}function Ot(v,C,q,ut){let A={depth:C,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},V=new Ei(v,A);V.translate(0,0,ut),V.deleteAttribute("uv");let it=V.index?V.toNonIndexed():V;X(it,q),E.g.push(it)}function Et(v){let C=St[v],q=new Se,ut=E;E={g:[],h:[],n:[],t:[]};let A=(st,k,rt,yt,At)=>{let bt=new Ei(Rt(st,k,rt),{depth:yt,bevelEnabled:!1});return bt.translate(0,0,At),bt};if(Ot(Rt(C.n,C.r,C.r*.62),.1,C.w,-.05),v>=1&&Ot(Rt(C.n,C.r*.8,C.r*.5),.1,C.w2,.06),v>=3){let st=Rt(24,C.r*1.28,C.r*.9);Ot(st,.05,"#ffe9a0",-.12)}let V=new Ce(C.r*.42,C.r*.42,.34,28).toNonIndexed();V.rotateX(Math.PI/2),V.deleteAttribute("uv"),X(V,C.w),E.g.push(V);let it=new Ce(C.r*.33,C.r*.33,.4,28).toNonIndexed();it.rotateX(Math.PI/2),it.deleteAttribute("uv"),X(it,C.b),E.g.push(it),Ot(Rt(5,C.r*.22,C.r*.1),.05,"#fff",.2);let O=new le(Ve(E.g),w),ct=v>=3?C.r*1.36:C.r*1.09,j=new le(A(v>=3?24:C.n,ct,ct*(v>=3?.72:.65),.1,v>=3?-.16:-.09),Nt);return q.add(O,j),E=ut,q}let Nt=new me({color:tf,side:Re}),ee=["#1f6f8b","#1f3a93","#6B3FA0","#a3182e"],xt=["#8fd3e8","#F2C230","#f0a63c","#F2C230"];function Bt(v){let C=E,q;E={g:[],h:[],n:[],t:[]},J(.26,.26,1.9,"#fff8e3",0,-.95,0),J(.3,.3,.28,ee[v],0,-.14,0),lt(.13,"#F2C230",0,0,.32),[-1,1].forEach(V=>J(.16,.16,.1,"#e3d3a6",0,V*.95-.05,0)),q=new Se;let ut=new le(Ve(E.g),w),A=new le(Ve(E.h),Nt);return ut.rotation.z=A.rotation.z=Math.PI/4,q.add(ut,A),E=C,q}function se(v,C,q,ut){J(.27,.27,.16,"#15151b",q||0,v,ut||0),Z(.78,.06,.78,"#15151b",q||0,v+.16,ut||0),lt(.05,C,q||0,v+.25,ut||0),et(.03,.32,.03,C,(q||0)+.38,v-.1,(ut||0)+.3)}let ht,Mt=[],wt=[],Ct,Tt,Ut=[],Ft=null,$t=[],Jt=0;function Gt(v,C){let q=C.jan;Jt=v,zt&&(c.remove(zt),zt.traverse(st=>{st.geometry&&st.geometry.dispose(),st.material&&![w,g,_,Nt].includes(st.material)&&st.material.dispose(),st.isInstancedMesh&&st.dispose()})),zt=new Se,c.add(zt),Ut=[],Mt=[],wt=[],$t=[],c.background=new Zt("#7a1326"),Lt=9,tt(()=>{et(24,.3,30,"#e9dcc0",0,-.3,0);for(let st=0;st<12;st++)for(let k=0;k<15;k++)(st+k)%2&&et(2,.01,2,"#dccba6",-11+st*2,0,-14+k*2);Z(3,.04,20,"#F2B705",0,0,5),et(2.4,.05,20,"#C8102E",0,.001,5),Z(11,.35,5,"#8f1d2c",0,0,-8),Z(9.6,.35,4.2,"#a92338",0,.35,-8.4),et(9.4,.04,.1,"#F2C230",0,.62,-6.28),et(10.8,.04,.1,"#F2C230",0,.27,-5.48),Z(24,9,.4,"#f4ecda",0,0,-11.2);for(let st=0;st<15;st++)J(.42,.42,7.2,st%2?"#F2C230":"#f7d25a",-5.6+st*.8,.7,-10.8);for(let st=0;st<9;st++)lt(.85,"#E0A90E",-5.6+st*1.4,7.9,-10.6,.55);Z(12.4,.5,.9,"#C8102E",0,8,-10.6),et(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(st=>[-9,-3.5,2,7.5].forEach(k=>{J(.42,.5,8.4,"#fffaf0",st,0,k),Z(1.3,.4,1.3,"#F2C230",st,0,k),Z(1.3,.35,1.3,"#F2C230",st,8.2,k)})),[-1,1].forEach(st=>{J(.32,.22,.6,"#c8573a",st*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([k,rt,yt])=>lt(yt,k?"#ff9ab0":"#fff",st*4.3+k,rt,-7.4))})}),[2.5,-4].forEach(st=>tt(()=>{J(.04,.04,1.4,"#d9b13b",0,.3,0),J(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let k=0;k<10;k++){let rt=k*Math.PI/5;nt(.16,"#fff6c9",Math.cos(rt)*1.2,.5,Math.sin(rt)*1.2)}},0,7,st));let ut=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],A=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(st=>{for(let k=0;k<5;k++)for(let rt=0;rt<2;rt++){let yt=st*(3.1+rt*1.5),At=-2.2+k*1.9,bt=Math.floor(It()*9),qt=tt(()=>{Z(.75,.12,.7,"#8f1d2c",0,.3,0),Z(.75,.85,.12,"#8f1d2c",0,.42,-.36),pt(ut[(bt+k)%6],bt%4,{duduk:1,tanpaLengan:1,td:(bt+rt)%2?A[bt%4]:null,songkok:!((bt+rt)%2)&&bt%3<2})},yt,0,At,-st*.75+Math.PI),ie=[-1,1].map(be=>{let fe=tt(()=>{J(.08,.08,.5,ut[(bt+k)%6],0,-.25,.22,-1.1),lt(.1,mt[bt%4],0,.12,.5)},.28*be,1.05,.12,0,qt);return fe.userData.q=be,fe.userData.f=It()*6,fe});Ut.push(...ie)}}),tt(()=>{J(.35,.5,1.1,"#7a4524",0,0,0),J(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),Z(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(st=>[-1,1].forEach(k=>lt(.09,"#F2C230",st*.48,1.28,k*.48)))},0,.7,-8.2),ht=new Se,zt.add(ht);let V=!!C.graduan,it=V?ee[v]:q?"#1f3a93":"#22252e";tt(()=>{J(.3,.36,.75,it,0,.85,0),V?(J(.36,.5,.8,it,0,.1,0),et(.09,.8,.04,"#ffffff",0,.75,.36),se(2.06,xt[v])):q?J(.36,.46,.85,it,0,.06,0):(J(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(k=>lt(.035,"#F2C230",0,1.2+k*.15,.34))),C.tudung?(lt(.33,"#F2C230",0,1.85,-.03,1.15),lt(.24,mt[C.kulit||0],0,1.87,.13)):(lt(.27,mt[C.kulit||0],0,1.85,0,1.1),lt(.275,C.rambut||"#1b1713",0,1.97,-.06,.8),C.panjang&&lt(.29,C.rambut||"#1b1713",0,1.77,-.12,1.2),C.songkok&&J(.26,.28,.24,"#15151b",0,2,0));let st=C.tudung?.36:.27;et(.05,.06,.03,"#111",-.09,1.85,st),et(.05,.06,.03,"#111",.09,1.85,st);{let k=new Pn(.065,.016,6,10,Math.PI);k.rotateZ(Math.PI),D(k,null,"#7a2a20",0,1.75,st-.005)}},0,0,0,0,ht),!q&&!V&&[-1,1].forEach(st=>{let k=tt(()=>J(.13,.13,.8,"#22252e",0,-.8,0),.15*st,.82,0,0,ht);k.userData.q=st,Mt.push(k)}),[-1,1].forEach(st=>{let k=tt(()=>{J(.09,V?.17:.1,.55,it,0,-.55,0),lt(.1,mt[C.kulit||0],0,-.6,0)},.37*st,1.5,0,0,ht);k.userData.q=st,wt.push(k)});let O=tt(()=>{[[.4,.2,V?xt[v]:["#2a4fc0","#F2C230","#F2C230","#F2C230"][v]],[.405,.05,v?"#C8102E":"#ffffff"]].forEach(([k,rt,yt])=>{let At=new Ce(k,k,rt,28,1,!1);At.scale(1.5,1,1),D(At,null,yt,0,1.24,0,0,0,.86)})},0,0,0,0,ht);O.visible=!1,ht.userData.sel=O,Ct=V?Bt(v):Et(v),zt.add(Ct),Tt=new Se;for(let st=0;st<14;st++){let k=new Xe(.16,9);k.translate(0,4.9,0);let rt=new le(k,new me({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Ke,blending:Ki}));rt.rotation.z=st*Math.PI/7,Tt.add(rt)}Tt.visible=!1,zt.add(Tt);let ct=[90,160,260,420][v];Ft=new bn(new Xe(.2,.13),new me({side:Ke}),ct),Ft.userData.d=[...Array(ct)].map(()=>(()=>{let st=(It()-.5)*13;return[st,It()*9,Math.abs(st)<1.5?-10+It()*3:-10+It()*8,It()*6.28,.8+It()]})());let j=new Zt;for(let st=0;st<ct;st++)Ft.setColorAt(st,j.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][st%4]));Ft.visible=!1,Ft.frustumCulled=!1,zt.add(Ft)}let Y=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),ge=v=>v<=0?0:v>=1?1:1+2.4*Math.pow(v-1,3)+1.4*Math.pow(v-1,2),kt=2.4,re=4.8,Pt=6.1,jt=0,Vt=!1,Ht=new $,G=new $;function M(v,C,q){h.position.copy(v),h.fov=q,h.updateProjectionMatrix(),h.lookAt(C)}function Q(v,C){let q=h.aspect<1,ut=Y(v/kt),A=9-ut*15.4,V=A>-5.6?0:A>-6.4?.35:.7,it=v<kt?1:0;ht.position.set(0,V+it*Math.abs(Math.sin(v*9))*.05,A),ht.rotation.y=Math.PI+Y((v-re+.5)/.5)*Math.PI,Mt.forEach(bt=>{bt.rotation.x=it*Math.sin(v*9)*.6*bt.userData.q});let O=Y((v-3.6)/.5)*(1-Y((v-4.4)/.4)),ct=v>5?Math.sin(Math.min(1,(v-5)/.3)*Math.PI/2):0;wt.forEach(bt=>{bt.rotation.x=-it*Math.sin(v*9)*.5*bt.userData.q-O*1.2,bt.rotation.z=bt.userData.q*(.15+(bt.userData.q>0?ct*(2.5+Math.sin(C*8)*.25):0))});let j=Y((v-kt)/.7),st=Y((v-3.75)/.55),k=Ht.set(.2,1.25,.42).applyAxisAngle(y.set(0,1,0),ht.rotation.y).add(ht.position);Ct.position.set(0,2.2+j*1.35,-8.2).lerp(k,st);let rt=(.42+j*.5)*(1-st)+.24*st;Ct.scale.setScalar(rt),Ct.rotation.set((1-j)*-1.2,j*(1-st)*(C*3.4)+st*ht.rotation.y,0),Tt.visible=v>kt+.2&&v<4.1,Tt.position.copy(Ct.position).z-=.3,Tt.rotation.z=C*.5,Tt.scale.setScalar(Y((v-kt-.2)/.5)*(1-Y((v-3.7)/.4))),ht.userData.sel.visible=v>4.15,ht.userData.sel.scale.setScalar(Math.max(.01,ge((v-4.15)/.4)));let yt=v>4.6?1:0;Ut.forEach(bt=>{bt.rotation.y=-bt.userData.q*(yt?.32+.3*Math.abs(Math.sin(C*11+bt.userData.f)):.1)}),Ft.visible=v>4.9,Ft.visible&&(Ft.userData.d.forEach((bt,qt)=>{let ie=((bt[1]-(v-Pt)*bt[4]*1.4)%9+9)%9;P.compose(y.set(bt[0]+Math.sin(C*1.5+bt[3])*.3,ie,bt[2]),H.setFromEuler(N.set(C*2+bt[3],C*1.4+bt[3],0)),I),Ft.setMatrixAt(qt,P)}),Ft.instanceMatrix.needsUpdate=!0);let At=q?1.25:1;if(v<kt){let bt=Y(v/kt);M(Ht.set(2.4-bt*1.2,3.1+bt*.5,A+6.2*At),G.set(0,1.7+bt*.7,A-5),44)}else if(v<4.05){let bt=Y((v-kt)/1.4);M(Ht.set(-1.6+bt*.9,3.4,-8.2+(4.4-bt*.9)*At),G.set(0,3.2,-8.2),40)}else if(v<4.95){let bt=Y((v-4.05)/.9);M(Ht.set((1-bt)*1.7,2.75,-6.4+4.6*At),G.set(0,2,-6.4),38)}else if(v<Pt){let bt=Y((v-4.95)/1.2);M(Ht.set(-2.3+bt*.5,3.7,-9.7),G.set(.5,1.3,-1.5),q?58:46)}else{let bt=Y((v-Pt)/1.4);M(Ht.set((1-bt)*-.9,2.5,-6.4+(5.6+bt*.5)*At),G.set(0,q?1.45:1.35,-6.4),38)}}let ft=!1,x=0,U=[],z=!1,b=!1,T={fps:0};function L(){!ft&&!s&&z&&(ft=!0,requestAnimationFrame(K))}function K(v){if(ft=!1,s)return;let C=v-x;if(x=v,C>0&&C<400){if(U.push(C),U.length>=24){let q=1e3*U.length/U.reduce((ut,A)=>ut+A,0);if(U=[],T.fps=Math.round(q),q<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(q<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(T.fps),s))return}else r=0}}else U=[];jt+=Math.min(.05,Math.max(0,C/1e3)),d(),!s&&!document.hidden&&!(n&&Vt)&&L()}function d(){Q(jt,jt),a.render(c,h),jt>4.6&&!b&&(b=!0,i.tepuk&&i.tepuk()),jt>=Pt&&!Vt&&(Vt=!0,i.kad())}function S(){let v=e.getBoundingClientRect();s||!v.width||!v.height||(a.setSize(v.width,v.height,!1),h.aspect=v.width/v.height,h.updateProjectionMatrix(),z&&(Q(jt,jt),a.render(c,h)))}let F=new ResizeObserver(S);return F.observe(e),S(),document.addEventListener("visibilitychange",L),t.addEventListener("webglcontextlost",v=>{v.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(T,{pasang:v=>{Gt(v.tahap,Object.assign({},v.saya,{graduan:!!v.graduan})),jt=n?Pt:0,Vt=b=!1,z=!0,x=0,L()},langkau:()=>{jt<Pt&&(jt=Pt,L())},ke:v=>{jt=v,L()},masa:()=>jt,mati:()=>{s=!0,F.disconnect(),document.removeEventListener("visibilitychange",L),zt&&zt.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material&&v.material.dispose(),v.isInstancedMesh&&v.dispose()}),[w,g,_,Nt,m].forEach(v=>v.dispose()),a.dispose()}})}var X_="#111111";function nf(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new sn,h=new Le(34,1,.1,300),u=new rn(16777215,14203274,2);c.add(u);let f=new Ze(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Ze(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new Ye(new Uint8Array([120,195,255]),3,1,tn);m.needsUpdate=!0;let w=new Je({vertexColors:!0,gradientMap:m}),g=new me({color:X_,side:Re}),_=new me({vertexColors:!0}),E=null,B=.05,P=new pe,H=new Ne,N=new je,y=new $,I=new $(1,1,1);function X(x,U){let z=new Zt(U),b=x.attributes.position.count,T=new Float32Array(b*3);for(let L=0;L<b;L++)T[L*3]=z.r,T[L*3+1]=z.g,T[L*3+2]=z.b;return x.setAttribute("color",new Ge(T,3)),x}function D(x,U,z,b,T,L,K,d,S,F){P.compose(y.set(b,T,L),H.setFromEuler(N.set(d||0,K||0,S||0)),I),x.applyMatrix4(P),X(x,z),(F?E.n:E.g).push(x),U&&(U.applyMatrix4(P),E.h.push(U))}let Z=(x,U,z,b,T,L,K,d,S,F)=>D(new ae(x,U,z),new ae(x+B*2,U+B*2,z+B*2),b,T,L+U/2,K,d,S,F),et=(x,U,z,b,T,L,K,d)=>D(new ae(x,U,z),null,b,T,L+U/2,K,d),W=(x,U,z,b,T,L,K,d)=>D(new ae(x,U,z),null,b,T,L+U/2,K,d,0,0,1),nt=(x,U,z,b,T)=>D(new we(x,8,6),null,U,z,b,T,0,0,0,1),J=(x,U,z,b,T,L,K,d,S,F)=>D(new Ce(x,U,z,F||12),new Ce(x+B,U+B,z+B*2,F||12),b,T,L+z/2,K,0,d,S),lt=(x,U,z,b,T,L)=>{let K=new we(x,14,10),d=new we(x+B,14,10);L&&(K.scale(1,L,1),d.scale(1,L,1)),D(K,d,U,z,b,T)};function tt(x,U,z,b,T,L){let K=E;E={g:[],h:[],n:[],t:[]},x();let d=new Se;return[["g",w],["h",g],["n",_]].forEach(([S,F])=>{E[S].length&&d.add(new le(Ve(E[S]),F))}),E.t.forEach(S=>d.add(S)),d.position.set(U||0,z||0,b||0),d.rotation.y=T||0,(L||zt).add(d),E=K,d}function dt(x,U,z,b,T,L,K){let d=document.createElement("canvas"),S=110;d.width=Math.round(x*S),d.height=Math.round(U*S),L(d.getContext("2d"),d.width,d.height);let F=new gn(d);F.colorSpace=Be,F.anisotropy=4;let v=new le(new Xe(x,U),new me({map:F}));v.position.set(z,b,T),v.rotation.y=K||0,E.t.push(v)}let at=(x,U,z,b,T,L)=>{x.fillStyle=L,x.font=`800 ${T}px PJS, sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(U,z,b)},mt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Lt=7,It=()=>(Lt=Lt*16807%2147483647)/2147483647,zt;function pt(x,U,z){z=z||{};let b=z.duduk?.5:.85;z.duduk?Z(.4,.16,.5,"#2b2f3a",0,.42,.22):(J(.13,.13,.85,"#2b2f3a",-.14,0,0),J(.13,.13,.85,"#2b2f3a",.14,0,0)),J(.3,.36,.75,x,0,b,0),z.tanpaLengan||(J(.09,.09,.55,x,-.4,b+.12,.12,-.5),J(.09,.09,.55,x,.4,b+.12,.12,-.5)),z.td?(lt(.33,z.td,0,b+1,-.03,1.15),lt(.24,mt[U],0,b+1.02,.13)):(lt(.27,mt[U],0,b+1,0,1.1),lt(.275,"#1b1713",0,b+1.12,-.06,.8),z.songkok&&J(.26,.28,.24,"#15151b",0,b+1.15,0)),et(.05,.06,.03,"#111",-.09,b+1,z.td?.36:.27),et(.05,.06,.03,"#111",.09,b+1,z.td?.36:.27)}let St=[],Rt,Ot=[],Et=null,Nt="ketua",ee=-1;function xt(x,U){let z=new Se;zt.add(z);let b=x.jan,T=mt[x.kulit||0];tt(()=>{J(.3,.36,.75,U,0,.85,0),b?J(.36,.46,.85,U,0,.06,0):(J(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(S=>lt(.035,"#F2C230",0,1.2+S*.15,.34))),x.tudung?(lt(.33,x.tudung===!0?"#F2C230":x.tudung,0,1.85,-.03,1.15),lt(.24,T,0,1.87,.13)):(lt(.27,T,0,1.85,0,1.1),lt(.275,x.rambut||"#1b1713",0,1.97,-.06,.8),x.panjang&&lt(.29,x.rambut||"#1b1713",0,1.77,-.12,1.2),x.songkok&&J(.26,.28,.24,"#15151b",0,2,0));let d=x.tudung?.36:.27;et(.05,.06,.03,"#111",-.09,1.85,d),et(.05,.06,.03,"#111",.09,1.85,d);{let S=new Pn(.06,.015,6,10,Math.PI);S.rotateZ(Math.PI),D(S,null,"#7a2a20",0,1.75,d-.005)}},0,0,0,0,z);let L=b?[]:[-1,1].map(d=>{let S=tt(()=>J(.13,.13,.8,"#22252e",0,-.8,0),.15*d,.82,0,0,z);return S.userData.q=d,S}),K=[-1,1].map(d=>{let S=tt(()=>{J(.09,.1,.55,U,0,-.55,0),lt(.1,T,0,-.6,0)},.37*d,1.5,0,0,z);return S.userData.q=d,S});return{G:z,kaki:L,tgn:K}}function Bt(x,U,z,b,T){let L=tt(()=>{Z(.75,.12,.7,"#8f1d2c",0,.3,0),Z(.75,.85,.12,"#8f1d2c",0,.42,-.36),pt(U,x.kulit||0,{duduk:1,tanpaLengan:1,td:x.tudung?x.tudung===!0?"#F2C230":x.tudung:null,songkok:x.songkok})},z,0,b,T);return[-1,1].forEach(K=>{let d=tt(()=>{J(.08,.08,.5,U,0,-.25,.22,-1.1),lt(.1,mt[x.kulit||0],0,.12,.5)},.28*K,1.05,.12,0,L);d.userData.q=K,d.userData.f=It()*6,Ot.push(d)}),L}function se(x){Nt=x.cara,zt&&(c.remove(zt),zt.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material&&![w,g,_].includes(v.material)&&v.material.dispose(),v.isInstancedMesh&&v.dispose()})),zt=new Se,c.add(zt),Ot=[],St=[],Rt=null,c.background=new Zt(x.w2).multiplyScalar(.55),Lt=11;let U=x.w1,z=x.w2;tt(()=>{et(24,.3,30,"#e9dcc0",0,-.3,0);for(let v=0;v<12;v++)for(let C=0;C<15;C++)(v+C)%2&&et(2,.01,2,"#dccba6",-11+v*2,0,-14+C*2);Z(3,.04,20,"#F2B705",0,0,5),et(2.4,.05,20,z,0,.001,5),Z(12,.35,5,z,0,0,-8.6),Z(9.6,.35,4.2,z,0,.35,-9),et(9.4,.04,.1,"#F2C230",0,.62,-6.88),et(11.8,.04,.1,"#F2C230",0,.27,-6.08),Z(24,9,.4,"#f4ecda",0,0,-11.6);for(let v=0;v<15;v++)J(.42,.42,7.2,U,-5.6+v*.8,.7,-11.2);for(let v=0;v<9;v++)lt(.85,"#E0A90E",-5.6+v*1.4,7.9,-11,.55);Z(12.4,.5,.9,z,0,8,-11),et(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(v=>[-9,-3.5,2,7.5].forEach(C=>{J(.42,.5,8.4,"#fffaf0",v,0,C),Z(1.3,.4,1.3,"#F2C230",v,0,C),Z(1.3,.35,1.3,"#F2C230",v,8.2,C)})),[x.takhta?[-1.05,1.05]:[0]].flat().forEach(v=>{Z(1.3,.3,1.1,"#F2C230",v,.7,-9.4),Z(1.1,.25,.95,z,v,1,-9.35),Z(1.2,x.takhta?2.3:1.7,.2,"#F2C230",v,1,-9.9),Z(.9,x.takhta?1.7:1.2,.1,z,v,1.35,-9.78),[-1,1].forEach(C=>Z(.14,.55,.9,"#F2C230",v+C*.58,1.2,-9.4)),x.takhta&&(lt(.2,"#F2C230",v,3.5,-9.9),[-1,1].forEach(C=>lt(.13,"#F2C230",v+C*.5,3.4,-9.9)))}),Z(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),Z(2,.08,1,z,-2.3,.75,-4.7),et(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),et(.5,.012,.04,"#777",-2.3,.87,-4.68),et(.5,.012,.04,"#777",-2.3,.87,-4.6),J(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),J(.2,.24,.06,"#333",.5,0,-4),J(.025,.025,1.2,"#555",.5,.05,-4),lt(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(v=>{J(.32,.22,.6,"#c8573a",v*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([C,q,ut])=>lt(ut,C?"#ff9ab0":"#fff",v*5+C,q,-7))})}),x.panji.forEach((v,C)=>{let q=C%2?1:-1,ut=q*(3.3+Math.floor(C/2)*.95);tt(()=>{J(.05,.05,4,"#d9b13b",0,0,0),lt(.11,"#F2C230",0,4.1,0),v.forEach((A,V)=>{let it=1.9/v.length;Z(.62,it,.1,A,.1*q,1.75+(v.length-1-V)*it,.06)})},ut,.7,-8.2)}),[2.5,-4].forEach(v=>tt(()=>{J(.04,.04,1.4,"#d9b13b",0,.3,0),J(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let C=0;C<10;C++){let q=C*Math.PI/5;nt(.16,"#fff6c9",Math.cos(q)*1.2,.5,Math.sin(q)*1.2)}},0,7,v));let b=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],T=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],L=x.rakan.length?x.rakan:b;[-1,1].forEach(v=>{for(let C=0;C<5;C++)for(let q=0;q<2;q++){let ut=v*(3.1+q*1.5),A=-1.6+C*1.9,V=Math.floor(It()*9),it=v*.75+Math.PI;if(Nt==="saksi"&&v===1&&C===0&&q===0){Rt=Bt(x.saya,x.saya.jan?"#1f3a93":"#22252e",ut,A,it);continue}Bt({kulit:V%4,tudung:(V+q)%2?T[V%4]:null,songkok:!((V+q)%2)&&V%3<2},C<2?L[(C*2+q+(v>0?1:0))%L.length]:b[(V+C)%6],ut,A,it)}});let K=xt({songkok:!0,kulit:1},"#f7f2e2");if(K.G.position.set(2.2,0,-4.6),K.G.rotation.y=-1.15,K.tgn.forEach(v=>{v.rotation.x=-.9}),tt(()=>{Z(.5,.05,.36,z,0,1.12,.62),et(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,K.G),Nt==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((C,q)=>{let ut=q===2?x.saya:{jan:q%2===0,tudung:q===0?"#e8a0b4":null,panjang:q===4,songkok:q===1,kulit:q*3%4},A=xt(ut,ut.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][q]:"#22252e");A.x=C,St.push(A)});let v=xt(x.ketua,"#22252e");v.G.position.set(-4.4,0,-5.2),v.G.rotation.y=1,Rt=St[2].G}else{let v=xt(Nt==="ketua"?x.saya:x.ketua,(Nt==="ketua"?x.saya:x.ketua).jan?"#1f3a93":"#22252e");v.x=0,St.push(v),Nt==="ketua"&&(Rt=v.G)}let d=Nt==="ketua"?300:200;Et=new bn(new Xe(.2,.13),new me({side:Ke}),d),Et.userData.d=[...Array(d)].map(()=>[(It()-.5)*13,It()*9,-9+It()*12,It()*6.28,.8+It()]);let S=new Zt,F=["#FFE45C","#ffffff",U,z];for(let v=0;v<d;v++)Et.setColorAt(v,S.set(F[v%4]));Et.visible=!1,Et.frustumCulled=!1,zt.add(Et)}let ht=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),Mt=2.4,wt=6,Ct=8.4,Tt=10.2,Ut=0,Ft=!1,$t=new $,Jt=new $;function Gt(x,U,z,b,T,L,K){h.position.set(x,U,z),h.fov=K,h.updateProjectionMatrix(),h.lookAt(b,T,L)}function Y(x,U){let z=h.aspect<1,b=z?1.25:1,T=Nt==="ramai",L=Nt==="saksi",K=x<Mt&&!T?1:0,d=ht(x/Mt),S=x<Mt?0:x<wt?1:x<Ct&&!T?2:3;S!==ee&&(ee=S,i.babak&&i.babak(S)),St.forEach((C,q)=>{let ut=ht((x-Ct+.4)/.6),A=T?0:ht((x-wt)/.7)*(1-ht((x-Ct+.4)/.6));C.G.position.set(C.x-2.3*A,K*Math.abs(Math.sin(x*9))*.05,T?-3.2:9-d*12.3),C.G.rotation.y=Math.PI*(1-ut)+0,C.kaki.forEach(ct=>{ct.rotation.x=K*Math.sin(x*9)*.6*ct.userData.q});let V=ht((x-Mt-.4-q*.06)/.5)*(1-ht((x-wt+.4)/.4)),it=!T&&x>wt+.7&&x<Ct-.4?1:0,O=x>Ct+.3?Math.sin(Math.min(1,(x-Ct-.3)/.3)*Math.PI/2):0;C.tgn.forEach(ct=>{let j=ct.userData.q<0;ct.rotation.x=-K*Math.sin(x*9)*.5*ct.userData.q-(j?V*2.55+it*(1.15+Math.sin(U*14)*.06):0)-(T&&x>Ct?1.1:0),ct.rotation.z=ct.userData.q*(.15+(j&&!T?O*(2.4+Math.sin(U*8)*.25):0))+(j?it*Math.sin(U*14)*.08:0)+(T&&x>Ct?-ct.userData.q*(.3+.25*Math.abs(Math.sin(U*11))):0)})});let F=x>Ct?1:0;Ot.forEach(C=>{C.rotation.y=-C.userData.q*(F?.32+.3*Math.abs(Math.sin(U*11+C.userData.f)):.1)}),Et.visible=x>Ct+.3,Et.visible&&(Et.userData.d.forEach((C,q)=>{let ut=((C[1]-(x-Tt)*C[4]*1.4)%9+9)%9;P.compose(y.set(C[0]+Math.sin(U*1.5+C[3])*.3,ut,C[2]),H.setFromEuler(N.set(U*2+C[3],U*1.4+C[3],0)),I),Et.setMatrixAt(q,P)}),Et.instanceMatrix.needsUpdate=!0);let v=9-d*12.3;if(x<Mt)if(L)Gt(4.6,2.3,.6+1.2*b,0-d*.3,1.5,v-1,z?66:50);else if(T){let C=ht(x/Mt);Gt(4.5-C*4,3.2,3.5-C*.5+(b-1)*8,0,1.5,-5,z?58:44)}else Gt(2.4-d*1.2,3.1,v+6.2*b,0,1.9,v-5,44);else if(x<wt){let C=ht((x-Mt)/3.4);L&&x>Mt+1.7?Gt(5.1,2.15,.9+.6*b,.2,1.55,-4.4,z?58:46):Gt((T?1.6:1.1)-C*.7,2.15,(T?-8-(b-1)*7:-6.6-(b-1)*3)+C*.3,0,1.5,-3.2,T?z?62:46:z?54:38)}else if(x<Ct&&!T){let C=ht((x-wt)/2.2);Gt(-.3-C*.5,2.7,-6.7-(b-1)*2,-2.3,1.1,-4.1,z?60:44)}else if(L){let C=ht((x-Ct)/1.2);Gt(1.35-C*.2,1.75,-3.6-.5*b,3.1,1.1,-1.6,z?52:44)}else{let C=ht((x-Ct)/1.6);Gt((1-C)*-1.6,2.3+C*.2,-3.2+((T?6.6:5.4)+C*.4)*b,0,z?1.35:1.5,-3.2,T&&z?52:38)}}let ge=!1,kt=0,re=[],Pt=!1,jt=!1,Vt={fps:0};function Ht(){!ge&&!s&&Pt&&(ge=!0,requestAnimationFrame(G))}function G(x){if(ge=!1,s)return;let U=x-kt;if(kt=x,U>0&&U<400){if(re.push(U),re.length>=24){let z=1e3*re.length/re.reduce((b,T)=>b+T,0);if(re=[],Vt.fps=Math.round(z),z<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(z<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(Vt.fps),s))return}else r=0}}else re=[];Ut+=Math.min(.05,Math.max(0,U/1e3)),M(),!s&&!document.hidden&&!(n&&Ft)&&Ht()}function M(){Y(Ut,Ut),a.render(c,h),Ut>Ct+.2&&!jt&&(jt=!0,i.tepuk&&i.tepuk()),Ut>=Tt&&!Ft&&(Ft=!0,i.kad())}function Q(){let x=e.getBoundingClientRect();s||!x.width||!x.height||(a.setSize(x.width,x.height,!1),h.aspect=x.width/x.height,h.updateProjectionMatrix(),Pt&&(Y(Ut,Ut),a.render(c,h)))}let ft=new ResizeObserver(Q);return ft.observe(e),Q(),document.addEventListener("visibilitychange",Ht),t.addEventListener("webglcontextlost",x=>{x.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(Vt,{pasang:x=>{ee=-1,se(x),Ut=n?Tt:0,Ft=jt=!1,Pt=!0,kt=0,Ht()},langkau:()=>{Ut<Tt&&(Ut=Tt,Ht())},ke:x=>{Ut=x,Ht()},masa:()=>Ut,mati:()=>{s=!0,ft.disconnect(),document.removeEventListener("visibilitychange",Ht),zt&&zt.traverse(x=>{x.geometry&&x.geometry.dispose(),x.material&&x.material.dispose(),x.isInstancedMesh&&x.dispose()}),[w,g,_,m].forEach(x=>x.dispose()),a.dispose()}})}var q_="#111111";function sf(i){let t=i.kanvas,e=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),u=[],f=0;l.setPixelRatio(h);let p=new sn,m=new Le(40,1,.1,200);p.add(new rn(16777215,14203274,2));let w=new Ze(16773320,1.8);w.position.set(6,12,9),p.add(w);let g=new Ye(new Uint8Array([120,195,255]),3,1,tn);g.needsUpdate=!0;let _=new Je({vertexColors:!0,gradientMap:g}),E=new me({color:q_,side:Re}),B=new me({vertexColors:!0}),P=null,H=.05,N=new pe,y=new Ne,I=new je,X=new $,D=new $(1,1,1);function Z(x,U){let z=new Zt(U),b=x.attributes.position.count,T=new Float32Array(b*3);for(let L=0;L<b;L++)T[L*3]=z.r,T[L*3+1]=z.g,T[L*3+2]=z.b;return x.setAttribute("color",new Ge(T,3)),x}function et(x,U,z,b,T,L,K,d,S,F){N.compose(X.set(b,T,L),y.setFromEuler(I.set(d||0,K||0,S||0)),D),x.applyMatrix4(N),Z(x,z),(F?P.n:P.g).push(x),U&&(U.applyMatrix4(N),P.h.push(U))}let W=(x,U,z,b,T,L,K,d,S,F)=>et(new ae(x,U,z),new ae(x+H*2,U+H*2,z+H*2),b,T,L+U/2,K,d,S,F),nt=(x,U,z,b,T,L,K,d)=>et(new ae(x,U,z),null,b,T,L+U/2,K,d),J=(x,U,z,b,T,L,K,d)=>et(new ae(x,U,z),null,b,T,L+U/2,K,d,0,0,1),lt=(x,U,z,b,T)=>et(new we(x,8,6),null,U,z,b,T,0,0,0,1),tt=(x,U,z,b,T,L,K,d,S,F)=>et(new Ce(x,U,z,F||12),new Ce(x+H,U+H,z+H*2,F||12),b,T,L+z/2,K,0,d,S),dt=(x,U,z,b,T,L)=>{let K=new we(x,14,10),d=new we(x+H,14,10);L&&(K.scale(1,L,1),d.scale(1,L,1)),et(K,d,U,z,b,T)};function at(x,U,z,b,T,L){let K=P;P={g:[],h:[],n:[],t:[]},x();let d=new Se;return[["g",_],["h",E],["n",B]].forEach(([S,F])=>{P[S].length&&d.add(new le(Ve(P[S]),F))}),P.t.forEach(S=>d.add(S)),d.position.set(U||0,z||0,b||0),d.rotation.y=T||0,(L||St).add(d),P=K,d}function mt(x,U,z,b,T,L,K){let d=document.createElement("canvas"),S=110;d.width=Math.round(x*S),d.height=Math.round(U*S),L(d.getContext("2d"),d.width,d.height);let F=new gn(d);F.colorSpace=Be,F.anisotropy=4;let v=new le(new Xe(x,U),new me({map:F}));v.position.set(z,b,T),v.rotation.y=K||0,P.t.push(v)}let Lt=(x,U,z,b,T,L)=>{x.fillStyle=L,x.font=`800 ${T}px PJS, sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(U,z,b)},It=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],zt=7,pt=()=>(zt=zt*16807%2147483647)/2147483647,St;function Rt(x,U,z){z=z||{};let b=z.duduk?.5:.85;z.duduk?W(.4,.16,.5,"#2b2f3a",0,.42,.22):(tt(.13,.13,.85,"#2b2f3a",-.14,0,0),tt(.13,.13,.85,"#2b2f3a",.14,0,0)),tt(.3,.36,.75,x,0,b,0),z.tanpaLengan||(tt(.09,.09,.55,x,-.4,b+.12,.12,-.5),tt(.09,.09,.55,x,.4,b+.12,.12,-.5)),z.td?(dt(.33,z.td,0,b+1,-.03,1.15),dt(.24,It[U],0,b+1.02,.13)):(dt(.27,It[U],0,b+1,0,1.1),dt(.275,"#1b1713",0,b+1.12,-.06,.8),z.songkok&&tt(.26,.28,.24,"#15151b",0,b+1.15,0)),nt(.05,.06,.03,"#111",-.09,b+1,z.td?.36:.27),nt(.05,.06,.03,"#111",.09,b+1,z.td?.36:.27)}function Ot(x,U){let z=new Se;St.add(z);let b=x.jan,T=It[x.kulit||0];at(()=>{tt(.3,.36,.75,U,0,.85,0),b?tt(.36,.46,.85,U,0,.06,0):(tt(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(S=>dt(.035,"#F2C230",0,1.2+S*.15,.34))),x.tudung?(dt(.33,x.tudung===!0?"#F2C230":x.tudung,0,1.85,-.03,1.15),dt(.24,T,0,1.87,.13)):(dt(.27,T,0,1.85,0,1.1),dt(.275,x.rambut||"#1b1713",0,1.97,-.06,.8),x.panjang&&dt(.29,x.rambut||"#1b1713",0,1.77,-.12,1.2),x.songkok&&tt(.26,.28,.24,"#15151b",0,2,0));let d=x.tudung?.36:.27;nt(.05,.06,.03,"#111",-.09,1.85,d),nt(.05,.06,.03,"#111",.09,1.85,d);{let S=new Pn(.06,.015,6,10,Math.PI);S.rotateZ(Math.PI),et(S,null,"#7a2a20",0,1.75,d-.005)}},0,0,0,0,z);let L=b?[]:[-1,1].map(d=>{let S=at(()=>tt(.13,.13,.8,"#22252e",0,-.8,0),.15*d,.82,0,0,z);return S.userData.q=d,S}),K=[-1,1].map(d=>{let S=at(()=>{tt(.09,.1,.55,U,0,-.55,0),dt(.1,T,0,-.6,0)},.37*d,1.5,0,0,z);return S.userData.q=d,S});return{G:z,kaki:L,tgn:K}}let Et=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Nt=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],ee=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),xt={},Bt="",se=0,ht=null;function Mt(x,U,z,b,T){T=T||{};let L=x%3===1?Nt[x%5]:null;return at(()=>{T.kerusi&&(W(.7,.1,.65,T.kerusi,0,.32,0),W(.7,.8,.1,T.kerusi,0,.42,-.34)),Rt(T.baju||Et[x%7],x%4,{duduk:!!T.kerusi,td:L,songkok:!L&&x%4===0,tanpaLengan:!!T.tanpa})},U,T.y||0,z,b)}function wt(x,U,z,b){return T=>at(()=>{tt(.09,.1,.5,z,0,0,0),dt(.11,It[U%4],0,.56,0)},.37*x,b,0,0,T)}function Ct(x,U,z,b){at(()=>{W(1.1,1.05,.7,"#7a4524",0,0,0),W(1.25,.1,.85,b,0,1.05,0),J(.7,.45,.02,b,0,.35,.37),tt(.02,.02,.35,"#333",.2,1.15,.1),dt(.06,"#111",.2,1.52,.1)},x,0,U,z)}function Tt(x,U,z,b,T,L,K,d,S){at(()=>{W(x+.3,U+.3,.12,"#111",0,0,-.1),mt(x,U,0,U/2+.15,.02,(F,v,C)=>{F.fillStyle=d,F.fillRect(0,0,v,C),F.fillStyle="#F2C230",F.fillRect(0,C*.86,v,C*.05),Lt(F,i.logo||"",v/2,C*.45,Math.min(C*.5,v/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},z,b,T,S)}function Ut(x,U,z,b){ht=new bn(new Xe(.2,.13),new me({side:Ke}),x),ht.userData.d=[...Array(x)].map(()=>[(pt()-.5)*U,pt()*8,b+pt()*z,pt()*6.28,.8+pt()]);for(let T=0;T<x;T++)ht.setColorAt(T,new Zt(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][T%5]));ht.visible=!1,ht.frustumCulled=!1,St.add(ht)}let Ft={pidato(){at(()=>{nt(26,.3,30,"#e8d6b0",0,-.3,0),W(16,.6,6,"#8f1d2c",0,0,-9),nt(15.8,.05,.12,"#F2C230",0,.5,-5.95),W(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(U=>tt(.45,.5,8.6,"#fffaf0",U,0,-11)),[-6.8,6.8].forEach(U=>{W(1.1,2.4,1,"#22252e",U,.6,-7.2),dt(.34,"#555",U,2.1,-6.75),dt(.34,"#555",U,1.3,-6.75)})},0,0,0),Tt(10,3.6,0,3,-11.7,"","",n),at(()=>{[-3.6,-2.4,2.4,3.6].forEach((U,z)=>Jt(U,z))},0,.6,-9.6);let x=at(()=>{},0,.6,0);Gt(x,0,-7.6,"#F2C230"),xt.saya=Ot(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.6,-8.5),xt.baris=[];for(let U=0;U<6;U++)xt.baris.push(at(()=>{for(let z=0;z<9;z++){let b=-6.4+z*1.6+U%2*.5;$t(U*9+z,b,0,Math.PI,"#8f1d2c")}},0,0,-3.4+U*1.7));xt.bendera=[...Array(16)].map((U,z)=>at(()=>{tt(.03,.03,1.5,"#7a4524",0,0,0),W(.75,.45,.05,z%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+z%8*1.7,1,-3+Math.floor(z/8)*3.4+z%3*.5)),Ut(180,14,14,-8)},baris(){at(()=>{nt(26,.3,24,"#dfe6ef",0,-.3,0);for(let x=0;x<13;x++)for(let U=0;U<12;U++)(x+U)%2&&nt(2,.01,2,"#cfd8e4",-12+x*2,0,-11+U*2);W(26,7,.4,"#fffdf0",0,0,-5.2),W(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(x=>{W(2.6,3,.15,"#111",x,2,-4.95),J(2.3,2.7,.1,"#bfe3ff",x,2.15,-4.85)}),tt(.5,.4,.7,"#c8573a",-8,0,-3.6),dt(.8,"#137a55",-8,1.3,-3.6),tt(.5,.4,.7,"#c8573a",9,0,-3.6),dt(.8,"#137a55",9,1.3,-3.6)},0,0,0),xt.saya=Ot(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-2.4,0,0),xt.saya.G.rotation.y=Math.PI/2,xt.q=[...Array(7)].map((x,U)=>{let z=Ot({jan:U%3===1,tudung:U%3===1?Nt[U%5]:null,songkok:U%3===0,kulit:U%4,panjang:!1},U%3===1?["#6B3FA0","#137a55"][U%2]:Et[U]);return z.no=U,z.G.rotation.y=-Math.PI/2,z}),xt.idx=0,xt.geser=1,Ut(60,8,4,-2)},kira(){at(()=>{nt(26,.3,26,"#3a3150",0,-.3,0),W(18,.5,9,"#4a3f66",0,0,-5),W(26,10,.4,"#241d38",0,0,-10);for(let x=0;x<9;x++)J(.12,9,.05,x%2?"#F2C230":"#C8102E",-12+x*3,.5,-9.7);[-9,9].forEach(x=>{tt(.1,.1,7,"#888",x,0,-2),W(1,.7,.7,"#22252e",x,6.8,-2)})},0,0,0),Tt(9,2.4,0,6,-9.4,"","",n),xt.tiang=[-4.6,0,4.6].map((x,U)=>at(()=>W(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][U],0,0,0),x,.5,-6.6)),xt.calon=[-4.6,0,4.6].map((x,U)=>{let z=Ot(U===1?r:U?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][U]);return z.G.position.set(x,1.5,-6.6),z}),xt.peti=[-4.6,0,4.6].map((x,U)=>at(()=>{W(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(z=>W(.12,.75,.9,"#777",z,0,0)),W(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][U],0,.85,0),W(1.1,.12,.9,"#111",0,1.75,0)},x,.5,-2.6)),xt.kertas=[...Array(18)].map((x,U)=>at(()=>nt(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ut(260,16,12,-10)},cawangan(){at(()=>{nt(15,.3,16,"#d9b98a",0,-.3,0);for(let x=0;x<15;x++)nt(.03,.01,16,"#b8935f",-7+x,0,0);W(15,5.4,.3,"#bfe3d2",0,0,-6.2),W(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(x=>{W(2.2,1.9,.12,"#7a4524",x,2.1,-6),J(1.9,1.6,.1,"#cfeeff",x,2.25,-5.95),W(.08,1.6,.14,"#7a4524",x,2.25,-5.9)}),W(4.6,.9,1.3,"#C8102E",0,0,-4),W(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(x=>{tt(.09,.11,.3,"#cfeeff",x,1,-3.7)}),nt(.6,.03,.45,"#fff",0,1.01,-3.8),W(1.2,.9,.7,"#7a4524",6,0,-5),tt(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),Tt(5.4,1.5,0,3.4,-5.9,"","",n),xt.kipas=at(()=>{tt(.06,.06,.9,"#555",0,0,0),tt(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(x=>W(1.7,.05,.34,"#f2f2f2",Math.cos(x*2.09)*.95,-.08,Math.sin(x*2.09)*.95,-x*2.09))},0,5,.2),xt.saya=Ot(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((x,U)=>Mt(U+1,x,-5,0,{})),xt.ahli=[];for(let x=0;x<3;x++)for(let U=0;U<5;U++){let z=x*5+U,b=Et[z*3%7],T=Mt(z,-3.6+U*1.8,-1+x*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][x],baju:b,tanpa:1}),L=at(()=>{tt(.09,.1,.5,b,0,0,0),dt(.11,It[z%4],0,.55,0)},-.36,1.1,0,0,T),K=at(()=>{tt(.09,.09,.5,b,0,0,0)},.36,.7,.1,0,T),d=at(()=>{W(.16,.3,.08,"#FFE45C",0,.22,0),W(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,T);xt.ahli.push({g:T,a:L,p:d})}xt.angkat=[2,6,13]},debat(){at(()=>{nt(24,.3,26,"#d7dfe9",0,-.3,0),W(14,.4,6,"#1f2a44",0,0,-6),nt(13.8,.05,.1,"#F2C230",0,.33,-2.95),W(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),at(()=>{W(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),W(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),at(()=>{mt(3.4,3.4,0,0,0,(x,U,z)=>{x.fillStyle="#111",x.beginPath(),x.arc(U/2,z/2,U*.49,0,7),x.fill(),x.fillStyle="#FFE45C",x.beginPath(),x.arc(U/2,z/2,U*.43,0,7),x.fill(),Lt(x,"VS",U/2,z/2+8,z*.42,"#111")}),P.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([x,U,z])=>{at(()=>{W(1.1,1.05,.7,"#7a4524",0,.4,0),W(1.25,.1,.85,z,0,1.45,0),J(.7,.45,.02,z,0,.75,.37)},x+U*.85,0,-4.8,U*.75)}),xt.saya=Ot(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-3.2,.4,-5.3),xt.saya.G.rotation.y=.75,xt.lawan=Ot({jan:!1,kulit:2},"#6b1420"),xt.lawan.G.position.set(3.2,.4,-5.3),xt.lawan.G.rotation.y=-.75,xt.ahli=[];for(let x=0;x<4;x++)for(let U=0;U<8;U++){let z=-5.6+U*1.6+x%2*.3;xt.ahli.push({g:Mt(x*8+U,z,-.4+x*1.6,Math.PI,{kerusi:"#39445e"}),x:z})}xt.kad=at(()=>{J(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ut(120,10,8,-7)},pau(){at(()=>{tt(19,19,.3,"#2a2440",0,-.3,0,0,0,40),W(13,.8,5,"#8f1d2c",0,0,-11),nt(12.8,.06,.12,"#F2C230",0,.68,-8.45),W(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(x=>{W(3.4,5.4,.2,"#C8102E",x,2.2,-13.6),J(3,.25,.1,"#F2C230",x,3,-13.4)})},0,0,0),Tt(9.6,4,0,3,-13.5,"","",n),Ct(0,-9.4,0,"#F2C230"),xt.saya=Ot(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.8,-10.3),at(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((x,U)=>$t(U+2,x,0,0,"#F2C230"))},0,.8,-11.6),xt.blok=[];for(let x=0;x<2;x++)for(let U=0;U<3;U++){let z=(U-1)*6.2,b=-4.4+x*6.2,T=new me({color:"#8a8f99"}),L=new le(new ae(5.6,.14,5.4),T);L.position.set(z,.02,b),St.add(L);let K=at(()=>{for(let S=0;S<4;S++)for(let F=0;F<5;F++)$t(S*5+F+x*7+U*3,-2.1+F*1.05,-1.9+S*1.25,Math.PI,"#4a3f66")},z,.1,b),d=at(()=>{for(let S=0;S<4;S++)for(let F=0;F<5;F++)(S*3+F)%4&&(tt(.07,.08,.6,Et[(S+F)%7],-2.35+F*1.05,1.1,-1.9+S*1.25),dt(.1,It[F%4],-2.35+F*1.05,1.75,-1.9+S*1.25))},z,.1,b);d.visible=!1,xt.blok.push({g:K,lampu:T,tg:d,st:0})}Ut(260,20,18,-10)}};function $t(x,U,z,b,T){let L=P,K=x%3===1?Nt[x%5]:null;P={g:[],h:[],n:[],t:[]},W(.7,.1,.65,T,0,.32,0),W(.7,.8,.1,T,0,.42,-.34),Rt(Et[x*5%7],x%4,{duduk:!0,td:K,songkok:!K&&x%4===0});let d=new pe().makeRotationY(b).setPosition(U,0,z);[...P.g,...P.h].forEach(S=>S.applyMatrix4(d)),L.g.push(...P.g),L.h.push(...P.h),P=L}function Jt(x,U){$t(U+5,x,0,0,"#F2C230")}function Gt(x,U,z,b){let T=St;St=x,Ct(U,z,0,b),St=T}let Y={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function ge(x,U){Y.sorak=Math.max(0,Y.sorak-U*.35);let z=Y.sorak,b=m.aspect<1,T=(L,K,d)=>{L.tgn.forEach(S=>{S.rotation.x=S.userData.q===K||K===0?d:0})};if(Bt==="pidato")xt.baris.forEach((L,K)=>{L.position.y=Math.abs(Math.sin(x*9+K))*.28*z}),xt.bendera.forEach((L,K)=>{L.rotation.z=Math.sin(x*7+K)*.45*(.15+z),L.position.y=z>.05?1:-3}),T(xt.saya,0,-.9-Math.sin(x*3)*.3-z*1.4),kt(Math.sin(x*.18)*1.6,3.7,b?7.4:5.4,0,1.9,-9,b?54:44);else if(Bt==="baris")xt.geser=Math.min(1,xt.geser+U*1.6),xt.q.forEach((L,K)=>{let d=K-xt.idx+(1-ee(xt.geser)),S=-.9+d*1.7,F=0;d<0&&(S=-.9+d*1.2,F=-d*2.6,L.G.rotation.y=-Math.PI/2-.8),L.G.position.set(S,Math.abs(Math.sin(x*9))*.06*(xt.geser<1?1:0),F),L.kaki.forEach(v=>{v.rotation.x=xt.geser<1?Math.sin(x*9)*.5*v.userData.q:0}),L.G.visible=d>-2,L.tgn.forEach(v=>{v.rotation.x=Math.abs(d)<.1&&v.userData.q>0?-1.35+Math.sin(x*9)*.1*(z>0?1:0):0})}),T(xt.saya,-1,-1.35+(z>0?Math.sin(x*9)*.12:0)),kt(-.7+Math.sin(x*.2)*.3,2.2,b?8.6:6.4,-.6,1.55,0,b?46:42);else if(Bt==="kira"){let L=Y.nilai;(Y.tinggi||[.62,1,.8]).forEach((S,F)=>{let v=.2+ee(L)*S*3.4+(L>.1&&L<1?Math.sin(x*5+F*2)*.06:0);xt.tiang[F].scale.y=v,xt.calon[F].G.position.y=.5+v}),xt.kertas.forEach((S,F)=>{let v=(x*.7+F/18)%1,C=[-4.6,0,4.6][F%3];S.visible=L>0&&L<1,S.position.set(C+Math.sin(F*7)*.3*v,2.4+v*2.2,-2.6-v*3),S.rotation.set(v*5,F,v*3)});let K=L>=1,d=Y.juara==null?1:Y.juara;K&&!Y.sudah&&(Y.sudah=1,Y.sorak=1),xt.calon.forEach((S,F)=>T(S,0,K&&F===d?-2.8:0)),kt(Math.sin(x*.2)*1.2,3.6+L*.6,b?14.5:7.5,0,(b?1.6:2.7)+L*.5,-6,b?48:42),K&&d===1&&(Y.sorak=Math.max(Y.sorak,.5))}else if(Bt==="cawangan")xt.kipas.rotation.y=x*7,xt.ahli.forEach((L,K)=>{let d=xt.angkat.indexOf(K)>=0;L.a.position.y=1.1+(d?.28+Math.sin(x*6+K)*.05:-.42),L.p.visible=d,L.p.position.y=2+Math.sin(x*4+K)*.08,L.g.position.y=d?.06:Math.max(0,Y.panas||0)*Math.abs(Math.sin(x*8+K))*.12}),T(xt.saya,1,-1.1-Math.sin(x*2)*.15),kt(b?1.2+Math.sin(x*.2)*.4:2,b?4.5:4,b?9:7.2,0,b?-.3:1.2,-2.4,b?50:44);else if(Bt==="debat"){let L=Y.giliran||0;xt.ahli.forEach((K,d)=>{let S=d*7919%100/100<.5+(Y.nilai||0)/200;K.g.position.y=z*Math.abs(Math.sin(x*9+d))*.3*(Y.nilai>=0===S?1:.15)}),T(xt.saya,0,-.9-(L===1?.8+Math.sin(x*8)*.3:0)),T(xt.lawan,0,-.9-(L===2?.8+Math.sin(x*8)*.3:0)),xt.lawan.G.position.y=.4+(L===2?Math.abs(Math.sin(x*8))*.08:0),xt.saya.G.position.y=.4+(L===1?Math.abs(Math.sin(x*8))*.08:0),kt((Y.nilai||0)*-.012+Math.sin(x*.2)*.4,3.3,b?10:6.2,0,b?1.1:2.1,-6,b?50:44)}else Bt==="pau"&&(xt.blok.forEach((L,K)=>{L.lampu.color.set(["#8a8f99","#22b463","#e0364c"][L.st]),L.tg.visible=Y.undi&&L.st===1,L.tg.position.y=.1+Math.sin(x*6+K)*.06,L.g.position.y=.1+z*Math.abs(Math.sin(x*9+K))*.2*(L.st===1?1:0)}),T(xt.saya,0,-.9-Math.sin(x*2.4)*.5),kt(Math.sin(x*.16)*2,b?9:7.4,b?14.5:10.5,0,b?-1.8:1.2,-6.5,b?54:44));ht&&(ht.visible=z>.35,ht.visible&&(ht.userData.d.forEach((L,K)=>{let d=((L[1]-x*L[4]*1.5)%8+8)%8;N.compose(X.set(L[0],d,L[2]),y.setFromEuler(I.set(x*2+L[3],x+L[3],0)),D),ht.setMatrixAt(K,N)}),ht.instanceMatrix.needsUpdate=!0))}function kt(x,U,z,b,T,L,K){m.position.set(x,U,z),m.fov=K,m.updateProjectionMatrix(),m.lookAt(b,T,L)}function re(x){St&&(p.remove(St),St.traverse(U=>{U.geometry&&U.geometry.dispose()})),St=new Se,p.add(St),xt={},ht=null,zt=7,Bt=x,Object.assign(Y,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),p.background=new Zt({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[x]),Ft[x]()}let Pt=0,jt=0,Vt=!1,Ht={st:Y,pasang:x=>{re(x),G()},get A(){return xt},sorak:x=>{Y.sorak=Math.max(Y.sorak,x),G()},minta:G,ke:x=>{jt=x,ge(x,.001),l.render(p,m)},mati:()=>{o=!0,ft.disconnect(),document.removeEventListener("visibilitychange",G),St&&St.traverse(x=>{x.geometry&&x.geometry.dispose(),x.material&&x.material.dispose(),x.isInstancedMesh&&x.dispose()}),[_,E,B,g].forEach(x=>x.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function G(){!Vt&&!o&&Bt&&(Vt=!0,requestAnimationFrame(Q))}function M(){let x=e.getBoundingClientRect();o||!x.width||!x.height||(l.setSize(x.width,x.height,!1),m.aspect=x.width/x.height,Bt&&(ge(jt,.001),l.render(p,m)))}function Q(x){if(Vt=!1,o)return;let U=x-Pt,z=Math.min(.05,Math.max(0,U/1e3));if(Pt=x,jt+=z,U>0&&U<400&&(u.push(U),u.length>=24)){let b=1e3*u.length/u.reduce((T,L)=>T+L,0);u=[],b<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),M()):b<12&&++f>=3&&i.perlahan&&i.perlahan(b)}ge(jt,z),l.render(p,m),!document.hidden&&(!a||Y.sorak>0||Bt==="kira"&&Y.nilai<1)&&G()}let ft=new ResizeObserver(M);return ft.observe(e),M(),document.addEventListener("visibilitychange",G),t.addEventListener("webglcontextlost",x=>{x.preventDefault(),!o&&i.hilang&&i.hilang()}),Ht}var Y_="#111111";function rf(i){let t=i.kanvas,e=i.bekas,n=!1,s=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=[],o=0;s.setPixelRatio(r);let l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=i.teks||{},h=i.warna||"#d7263d",u=new sn,f=new Le(34,1,.1,300),p=new rn(16777215,10131144,1.7);u.add(p);let m=new Ze(16774364,1.9);m.position.set(5,12,9),u.add(m);let w=new Ye(new Uint8Array([120,195,255]),3,1,tn);w.needsUpdate=!0;let g=new Je({vertexColors:!0,gradientMap:w}),_=new me({color:Y_,side:Re}),E=new me({vertexColors:!0}),B=null,P=.05,H=new pe,N=new Ne,y=new je,I=new $,X=new $(1,1,1);function D(d,S){let F=new Zt(S),v=d.attributes.position.count,C=new Float32Array(v*3);for(let q=0;q<v;q++)C[q*3]=F.r,C[q*3+1]=F.g,C[q*3+2]=F.b;return d.setAttribute("color",new Ge(C,3)),d}function Z(d,S,F,v,C,q,ut,A,V,it){H.compose(I.set(v,C,q),N.setFromEuler(y.set(A||0,ut||0,V||0)),X),d.applyMatrix4(H),D(d,F),(it?B.n:B.g).push(d),S&&(S.applyMatrix4(H),B.h.push(S))}let et=(d,S,F,v,C,q,ut,A,V,it)=>Z(new ae(d,S,F),new ae(d+P*2,S+P*2,F+P*2),v,C,q+S/2,ut,A,V,it),W=(d,S,F,v,C,q,ut,A)=>Z(new ae(d,S,F),null,v,C,q+S/2,ut,A),nt=(d,S,F,v,C,q,ut,A)=>Z(new ae(d,S,F),null,v,C,q+S/2,ut,A,0,0,1),J=(d,S,F,v,C)=>Z(new we(d,8,6),null,S,F,v,C,0,0,0,1),lt=(d,S,F,v,C,q,ut,A,V,it)=>Z(new Ce(d,S,F,it||12),new Ce(d+P,S+P,F+P*2,it||12),v,C,q+F/2,ut,0,A,V),tt=(d,S,F,v,C,q)=>{let ut=new we(d,14,10),A=new we(d+P,14,10);q&&(ut.scale(1,q,1),A.scale(1,q,1)),Z(ut,A,S,F,v,C)};function dt(d,S,F,v,C,q){let ut=B;B={g:[],h:[],n:[],t:[]},d();let A=new Se;return[["g",g],["h",_],["n",E]].forEach(([V,it])=>{B[V].length&&A.add(new le(Ve(B[V]),it))}),B.t.forEach(V=>A.add(V)),A.position.set(S||0,F||0,v||0),A.rotation.y=C||0,(q||pt).add(A),B=ut,A}function at(d,S,F,v,C,q,ut){let A=document.createElement("canvas"),V=110;A.width=Math.round(d*V),A.height=Math.round(S*V),q(A.getContext("2d"),A.width,A.height);let it=new gn(A);it.colorSpace=Be,it.anisotropy=4;let O=new le(new Xe(d,S),new me({map:it}));O.position.set(F,v,C),O.rotation.y=ut||0,B.t.push(O)}let mt=(d,S,F,v,C,q)=>{d.fillStyle=q,d.font=`800 ${C}px PJS, sans-serif`,d.textAlign="center",d.textBaseline="middle",d.fillText(S,F,v)},Lt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],It=7,zt=()=>(It=It*16807%2147483647)/2147483647,pt;function St(d,S,F){F=F||{};let v=F.duduk?.5:.85;F.duduk?et(.4,.16,.5,"#2b2f3a",0,.42,.22):(lt(.13,.13,.85,"#2b2f3a",-.14,0,0),lt(.13,.13,.85,"#2b2f3a",.14,0,0)),lt(.3,.36,.75,d,0,v,0),F.tanpaLengan||(lt(.09,.09,.55,d,-.4,v+.12,.12,-.5),lt(.09,.09,.55,d,.4,v+.12,.12,-.5)),F.td?(tt(.33,F.td,0,v+1,-.03,1.15),tt(.24,Lt[S],0,v+1.02,.13)):(tt(.27,Lt[S],0,v+1,0,1.1),tt(.275,"#1b1713",0,v+1.12,-.06,.8),F.songkok&&lt(.26,.28,.24,"#15151b",0,v+1.15,0)),W(.05,.06,.03,"#111",-.09,v+1,F.td?.36:.27),W(.05,.06,.03,"#111",.09,v+1,F.td?.36:.27)}function Rt(d,S){let F=new Se;pt.add(F);let v=d.jan,C=Lt[d.kulit||0];dt(()=>{lt(.3,.36,.75,S,0,.85,0),v?lt(.36,.46,.85,S,0,.06,0):(lt(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(V=>tt(.035,"#F2C230",0,1.2+V*.15,.34))),d.tudung?(tt(.33,d.tudung===!0?"#F2C230":d.tudung,0,1.85,-.03,1.15),tt(.24,C,0,1.87,.13)):(tt(.27,C,0,1.85,0,1.1),tt(.275,d.rambut||"#1b1713",0,1.97,-.06,.8),d.panjang&&tt(.29,d.rambut||"#1b1713",0,1.77,-.12,1.2),d.songkok&&lt(.26,.28,.24,"#15151b",0,2,0));let A=d.tudung?.36:.27;W(.05,.06,.03,"#111",-.09,1.85,A),W(.05,.06,.03,"#111",.09,1.85,A);{let V=new Pn(.06,.015,6,10,Math.PI);V.rotateZ(Math.PI),Z(V,null,"#7a2a20",0,1.75,A-.005)}},0,0,0,0,F);let q=v?[]:[-1,1].map(A=>{let V=dt(()=>lt(.13,.13,.8,"#22252e",0,-.8,0),.15*A,.82,0,0,F);return V.userData.q=A,V}),ut=[-1,1].map(A=>{let V=dt(()=>{lt(.09,.1,.55,S,0,-.55,0),tt(.1,C,0,-.6,0)},.37*A,1.5,0,0,F);return V.userData.q=A,V});return{G:F,kaki:q,tgn:ut}}let Ot=new Zt(h),Et={};Ot.getHSL(Et);let Nt=Et.h>.28&&Et.h<.55&&Et.s>.2?"#d7263d":"#0b6a4f",ee="",xt=[],Bt=[],se=null,ht=null,Mt=[50],wt=-1,Ct=0,Tt=0;function Ut(d,S,F,v,C,q){return dt(()=>{et(.85,.14,.75,q||"#2b2f3a",0,.3,0),et(.85,1.05,.14,q||"#2b2f3a",0,.42,-.4),St(d,S.kulit||0,{duduk:1,td:S.tudung,songkok:S.songkok})},F,0,v,C)}function Ft(d){pt&&(u.remove(pt),pt.traverse(S=>{S.geometry&&S.geometry.dispose()})),pt=new Se,u.add(pt),u.background=new Zt(d),It=9,xt=[],Bt=[],ht=null}function $t(d,S,F,v,C,q){lt(d,d,S,F,C||0,v,q||0,0,0,48)}function Jt(){if(!ht)return;let d=ht.g,S=ht.c.width,F=ht.c.height;d.fillStyle="#0d1b4c",d.fillRect(0,0,S,F);let v=d.createLinearGradient(0,0,S,0);v.addColorStop(0,h),v.addColorStop(.5,"#0d1b4c"),v.addColorStop(1,Nt),d.fillStyle=v,d.fillRect(0,0,S,F*.34),mt(d,c.debat||"DEBAT CALON",S/2,F*.18,F*.19,"#FFE45C"),d.strokeStyle="rgba(255,255,255,.25)",d.lineWidth=3,d.setLineDash([14,12]),d.beginPath(),d.moveTo(60,F*.66),d.lineTo(S-60,F*.66),d.stroke(),d.setLineDash([]),mt(d,c.anda||"ANDA",110,F*.45,34,"#ffb3bd"),mt(d,c.lawan||"LAWAN",120,F*.9,34,"#9ff0cb"),d.strokeStyle="#FFE45C",d.lineWidth=11,d.lineJoin="round",d.beginPath();let C=40;Mt.slice(-C).forEach((q,ut)=>{let A=220+ut*(S-300)/(C-1),V=F*.66-(q-50)/50*F*.27;ut?d.lineTo(A,V):d.moveTo(A,V)}),d.stroke(),ht.t.needsUpdate=!0}function Gt(){ee="debat",Ft("#0b1030"),Mt=[50],dt(()=>{$t(16,.3,"#141b45",-.3),$t(6.4,.3,"#2a3aa0",0,0,-.4),$t(6,.02,"#3b4fd0",.3,0,-.4),W(.14,.02,5.4,"#FFE45C",0,.33,.4),et(22,9,.4,"#19225c",0,0,-7.4);for(let V=0;V<11;V++)nt(.16,8.4,.1,V%2?"#5b7cff":"#d7263d",-10+V*2,.2,-7.1);et(9.8,5.4,.3,"#0b0f26",0,2.1,-6.6),[-1,1].forEach(V=>{let it=V*3.1;et(1.35,1.1,.75,V<0?h:Nt,it,.3,.55,V*-.35),et(1.5,.12,.9,"#f4ecda",it,1.4,.55,V*-.35),lt(.02,.02,.3,"#444",it+V*-.42,1.5,.6),tt(.06,"#111",it+V*-.42,1.84,.6)}),et(3.1,.85,.95,"#f4ecda",0,.3,-2.1),et(3.3,.12,1.1,"#1f3a93",0,1.15,-2.1),W(.5,.02,.36,"#fff",-.3,1.28,-2),et(16,.22,.22,"#50566b",0,8.3,1.4),et(16,.22,.22,"#50566b",0,8.3,-3);for(let V=0;V<7;V++)lt(.24,.34,.5,"#22252e",-6+V*2,7.6,1.4,.5),J(.24,"#fff6c9",-6+V*2,7.55,1.5);for(let V=0;V<3;V++)et(15,.45+V*.45,1.5,"#10163a",0,-.3,7.4+V*1.7);[-1,1].forEach(V=>{let it=V*5.6,O=4;lt(.05,.3,1.5,"#22252e",it,0,O),et(.55,.55,1,"#3a4054",it,1.5,O,V*.75),lt(.2,.2,.35,"#111",it-V*.45,1.65,O-.5,1.57),J(.07,"#ff2d2d",it,2.2,O)})},0,0,0);let d=document.createElement("canvas");d.width=1024,d.height=530;let S=new gn(d);S.colorSpace=Be;let F=new le(new Xe(9.3,4.85),new me({map:S}));F.position.set(0,4.8,-6.4),pt.add(F),ht={c:d,g:d.getContext("2d"),t:S},Jt();let v=Rt(i.saya||{kulit:0,songkok:!0},h),C=Rt({kulit:1},Nt);[[v,-3.3,.35],[C,3.3,-.35]].forEach(([V,it,O])=>{V.G.position.set(it,.3,-.35),V.G.rotation.y=O,xt.push(V)});let q=Ut("#6B3FA0",{kulit:2,tudung:"#F2C230"},0,-3,0);q.position.y=.45;let ut=["#F2C230","#e8a0b4","#7fc6b0","#f8fafc"],A=["#1f3a93","#c9452f","#137a55","#8f1d2c","#e9e3cd","#6B3FA0"];for(let V=0;V<3;V++)for(let it=0;it<9;it++){let O=Ut(A[(it*2+V)%6],{kulit:(it+V)%4,tudung:(it+V)%3===0?ut[it%4]:null,songkok:(it+V)%5===1},-6+it*1.5+V%2*.5,7.4+V*1.7,Math.PI,"#39418a");O.position.y=.15+V*.45,O.userData.p=V*9+it,Bt.push(O)}}let Y={setuju:"#22b463",ragu:"#F2B705",bantah:"#e0364c",anda:"#5b7cff"};function ge(d){ee="sidang",Ft("#1b1440");let S=d.negara.length;dt(()=>{$t(17,.3,"#5a1626",-.3),$t(13,.02,"#7a1f33",0),$t(9.6,.02,"#F2C230",.01),$t(9.4,.02,"#8f2740",.02);for(let v=0;v<40;v++){let C=v*Math.PI/20;et(1.02,.95,.95,"#7a4524",Math.sin(C)*5.6,0,Math.cos(C)*5.6,C)}for(let v=0;v<40;v++){let C=v*Math.PI/20;W(1.06,.1,1.15,"#c98a4b",Math.sin(C)*5.6,.96,Math.cos(C)*5.6,C)}$t(2.4,.3,"#137a55",.03);for(let v=0;v<26;v++){let C=v*2.4,q=Math.sqrt(v/26)*2.1;tt(.3,["#ff9ab0","#fff","#F2C230","#b28bff"][v%4],Math.sin(C)*q,.5,Math.cos(C)*q)}lt(.5,.7,.5,"#F2C230",0,.3,0),tt(.62,"#3b7dd8",0,1.3,0),tt(.27,"#22b463",.36,1.5,.36),tt(.3,"#22b463",-.4,1.15,.36),tt(.27,"#22b463",.1,1.1,-.5);for(let v=0;v<16;v++){let C=Math.PI*(.52+v/15*.96);et(3,8.5,.4,v%2?"#f4ecda":"#e6d9b8",Math.sin(C)*14,0,Math.cos(C)*14,C),v%2===0&&nt(.3,6.6,.12,"#ffe9a8",Math.sin(C)*13.7,.8,Math.cos(C)*13.7,C)}for(let v=0;v<14;v++){let C=v*Math.PI/7;J(.24,"#fff6c9",Math.sin(C)*5,7.6,Math.cos(C)*5)}},0,0,0),dt(()=>at(9.4,2.1,0,6.2,-12,(v,C,q)=>{v.fillStyle="#12306E",v.fillRect(0,0,C,q),v.fillStyle="#F2C230",v.fillRect(0,q-22,C,22),mt(v,c.sidang||"SIDANG KEMUNCAK ASEAN",C/2,q*.45,q*.33,"#fff")}),0,0,0);let F=["#22252e","#1f3a93","#4a2a5e","#2d4a3a","#5e3a1c","#22252e","#33415e"];d.negara.forEach((v,C)=>{let q=C*2*Math.PI/S,ut=Math.sin(q),A=Math.cos(q),V=C===0,it=Ut(V?"#1f3a93":F[C%7],V&&i.saya?{kulit:i.saya.kulit,tudung:i.saya.tudung===!0?"#F2C230":i.saya.tudung,songkok:i.saya.songkok}:{kulit:C*3%4,tudung:C===1?"#F2C230":null,songkok:V||C===2||C===9},ut*7.25,A*7.25,q+Math.PI,V?"#8f1d2c":"#F2C230");it.userData.q=q,xt.push({G:it}),dt(()=>{at(1.75,.5,0,1.36,.02,(st,k,rt)=>{st.fillStyle="#fff",st.fillRect(0,0,k,rt),st.fillStyle=v.w,st.fillRect(0,0,14,rt),mt(st,v.n,k/2+6,rt*.54,Math.min(rt*.52,k/v.n.length*1.45),"#111")},Math.PI),at(1.75,.5,0,1.36,0,(st,k,rt)=>{st.fillStyle="#fff",st.fillRect(0,0,k,rt),st.fillStyle=v.w,st.fillRect(0,0,14,rt),mt(st,v.n,k/2+6,rt*.54,Math.min(rt*.52,k/v.n.length*1.45),"#111")})},ut*5.15,0,A*5.15,q+Math.PI);let O=new we(.3,16,12),ct=new le(O,new me({color:Y[v.s]})),j=new le(new we(.37,16,12),_);ct.add(j),ct.position.set(ut*7.25,2.75,A*7.25),ct.userData.i=C,pt.add(ct),Bt.push(ct)})}let kt="lebar",re=new $,Pt=new $,jt=new $,Vt=new $,Ht=40;function G(){let d=f.aspect<1,S=Math.sin(Ct*.25);if(ee==="debat")return kt==="anda"?(jt.set(-1.1,2.5,4.3+(d?1.6:0)),Vt.set(-3.1,d?1.55:1.8,0),38):kt==="lawan"?(jt.set(1.1,2.5,4.3+(d?1.6:0)),Vt.set(3.1,d?1.55:1.8,0),38):kt==="penonton"?(jt.set(-4.2,3.2,-3.4),Vt.set(1.5,.8,8),d?62:46):(jt.set(S*1.4,d?4.6:4.2,d?17.5:11.6),Vt.set(0,d?2.1:2.6,-2),d?f.aspect<.5?58:51:44);if(kt==="negara"&&se!==null){let F=xt[se].G.userData.q;return jt.set(Math.sin(F)*1.9,2.7,Math.cos(F)*1.9),Vt.set(Math.sin(F)*7.2,d?.75:1.3,Math.cos(F)*7.2),d?50:40}return kt==="kerusi"?(jt.set(.9,4.2,10),Vt.set(0,d?.2:1,-3),d?66:50):(jt.set(Math.sin(S*.5)*14,d?14.5:9.5,d?18.5:14.5),Vt.set(0,d?-1.6:.6,d?1.6:-.6),d?f.aspect<.5?58:52:44)}function M(d){let S=G(),F=d?1:.08;re.lerp(jt,F),Pt.lerp(Vt,F),Ht+=(S-Ht)*F,f.position.copy(re),f.fov=Ht,f.updateProjectionMatrix(),f.lookAt(Pt),ee==="debat"?(xt.forEach((v,C)=>{let q=wt===C;v.tgn.forEach(ut=>{let A=ut.userData.q>0;ut.rotation.x=q?-(A?1.25+Math.sin(Ct*7)*.35:.75+Math.sin(Ct*5)*.2):-.55,ut.rotation.z=ut.userData.q*.12}),v.G.position.y=.3+(q?Math.abs(Math.sin(Ct*6))*.03:0)}),Bt.forEach(v=>{v.position.y=.15+Math.floor(v.userData.p/9)*.45+(Tt>0?Math.abs(Math.sin(Ct*10+v.userData.p))*.14:0)})):Bt.forEach((v,C)=>{v.position.y=2.75+Math.sin(Ct*2+C)*.06,v.visible=kt!=="negara"&&!(kt==="kerusi"&&C===0),v.scale.setScalar(se===C?1.35+Math.sin(Ct*6)*.12:1)}),s.render(u,f)}let Q=0,ft=!1,x=()=>!!ee;function U(){!ft&&!n&&x()&&(ft=!0,requestAnimationFrame(z))}function z(d){if(ft=!1,n)return;let S=d-Q,F=Math.min(.05,Math.max(0,S/1e3));if(Q=d,Ct+=F,Tt>0&&(Tt-=F),S>0&&S<400&&(a.push(S),a.length>=24)){let v=1e3*a.length/a.reduce((C,q)=>C+q,0);if(a=[],v<40&&r>.8)r=Math.max(.75,r*.75),s.setPixelRatio(r),b();else if(v<12&&++o>=3&&i.perlahan&&(i.perlahan(v),n))return}M(l),!document.hidden&&!l&&U()}function b(){let d=e.getBoundingClientRect();n||!d.width||!d.height||(s.setSize(d.width,d.height,!1),f.aspect=d.width/d.height,x()&&M(!0))}let T=new ResizeObserver(b);T.observe(e),document.addEventListener("visibilitychange",U),t.addEventListener("webglcontextlost",d=>{d.preventDefault(),!n&&i.hilang&&i.hilang()});let L=new Vn;return t.addEventListener("click",d=>{if(ee!=="sidang"||!i.ketik)return;let S=t.getBoundingClientRect();L.setFromCamera(new Dt((d.clientX-S.left)/S.width*2-1,1-(d.clientY-S.top)/S.height*2),f);let F=9e9,v=-1;xt.forEach((C,q)=>{let ut=new $().setFromMatrixPosition(C.G.matrixWorld);ut.y=1.4;let A=L.ray.distanceToPoint(ut);A<1.1&&A<F&&(F=A,v=q)}),v>0&&i.ketik(v)}),{st:{},minta:U,pasang:(d,S)=>{d==="sidang"?ge(S):Gt(),se=null,kt="lebar",b(),U()},pandang:(d,S)=>{kt=d,se=S===void 0?null:S,U()},cakap:d=>{wt=d,U()},undi:d=>{Mt.push(d),Jt(),U()},sorak:()=>{Tt=2.2,U()},status:(d,S)=>{Bt[d]&&Bt[d].material.color.set(Y[S]),U()},mati:()=>{n=!0,T.disconnect(),document.removeEventListener("visibilitychange",U),pt&&pt.traverse(d=>{d.geometry&&d.geometry.dispose(),d.material&&(d.material.map&&d.material.map.dispose(),d.material.dispose())}),[g,_,E,w].forEach(d=>d.dispose()),s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}var Zo=.42,Ko=6.6,Jo=1.35,af=1.05,Ir=6,Yo=1118481,Z_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function lf(i){let t=Math.PI/Ir,e=c=>Math.max(1,Math.round(((Ko+c*Jo)*t-af)/.82))*Ir,n=1,s=e(0);for(;s<i&&n<12;)s+=e(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*e(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let u=Ko+h*Jo,f=af/u,p=Array(Ir).fill(Math.floor(c/Ir));for(let m=0;m<c%Ir;m++)p[l[m]]++;p.forEach((m,w)=>{for(let g=0;g<m;g++){let _=w*t+f/2+(t-f)*(g+.5)/m;o.push({t:_,r:u,x:-u*Math.cos(_),z:u*Math.sin(_),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var of=i=>(i*2654435761>>>0)/4294967296;function K_(i){let t=i.kanvas,e=i.bekas,n=i.label,s=new hn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new sn,c=new Le(42,1,.1,250),h=new si(c,t);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,t.style.touchAction="pan-y",l.add(new rn(16777215,14272394,2.1));let u=new Ze(16777215,1.7);u.position.set(-8,20,12),l.add(u);let f=new Ye(new Uint8Array([150,215,255]),3,1,tn);f.needsUpdate=!0;let p=M=>new Je({color:M,gradientMap:f}),m=new me({color:Yo,side:Re}),w=new Ti({color:Yo}),g=null,_=null,E=[],B=null,P=15.6,H=!1,N="dewan",y=[],I=!1,X=0,D=[],Z=0,et=0,W=null,nt=0,J=0,lt=0,tt=!1,dt=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,at=new pe,mt=new $,Lt=new $(1,1,1),It=new $(1e-4,1e-4,1e-4),zt=new $(0,1,0),pt=new Zt,St=new Zt("#fffdf0");function Rt(M){M.traverse(Q=>{Q.geometry&&Q.geometry.dispose(),Q.material&&Q.material!==m&&Q.material!==w&&Q.material.dispose(),Q.isInstancedMesh&&Q.dispose()}),l.remove(M)}function Ot(M,Q,ft,x,U,z,b){let T=new le(new ae(M,Q,ft),p(x)),L=new le(new ae(M+.1,Q+.1,ft+.1),m);T.position.set(U,z,b),L.position.copy(T.position),g.add(T,L)}function Et(M){let Q=P+4.4,ft=new le(new Ce(Q,Q,.3,64),p("#fffdf0"));ft.position.y=-.2,g.add(ft),ft=new le(new Ce(Q+.25,Q+.25,.3,64),new me({color:Yo})),ft.position.y=-.32,g.add(ft);for(let z=1;z<M;z++){let b=new wi,T=.06;b.absarc(0,0,P,-T,Math.PI+T,!1),b.absarc(0,0,Ko+z*Jo-.72,Math.PI+T,-T,!0);let L=new Ei(b,{depth:Zo,bevelEnabled:!1,curveSegments:36});L.rotateX(Math.PI/2),ft=new le(L,p(z%2?"#fff2a8":"#fffdf0")),ft.position.y=z*Zo;let K=new Wi(new sr(L,40),w);K.position.y=z*Zo,g.add(ft,K)}Ot(9,.5,4,"#fff2a8",0,.2,-5.2),Ot(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Ot(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Ot(1.5,3,.35,"#C8102E",0,2.4,-6.7),Ot(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Ot(2.4,.16,.16,"#F2B705",0,1,.4),Ot(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let x=new le(new Xi(.36,.7,3,10),p("#222")),U=new le(new we(.3,14,10),p("#c98f62"));x.position.set(0,1.7,-5.9),U.position.set(0,2.6,-5.9),g.add(x,U)}function Nt(M,Q,ft){let x=new bn(M,Q,ft);return x.frustumCulled=!1,g.add(x),x}function ee(M,Q,ft,x,U,z){mt.set(ft.x+Math.sin(ft.ry)*U,ft.y+x,ft.z+Math.cos(ft.ry)*U),at.compose(mt,ft.q,z),M.setMatrixAt(Q,at)}function xt(M,Q){let ft=E[M],x=ft.naik*.55,U=H&&ft===B?It:Lt,z=_;ee(z.badan,M,ft,.62+x,0,U),ee(z.badanO,M,ft,.62+x,0,U),ee(z.kep,M,ft,1.28+x,0,U),ee(z.kepO,M,ft,1.28+x,0,U),Q&&(ee(z.ker,M,ft,.55,-.34,U),ee(z.meja,M,ft,.28,.5,U),ee(z.perabot,M,ft,0,0,U)),pt.set(ft.warna),ft.padam&&pt.lerp(St,.72),z.badan.setColorAt(M,pt),z.ker.setColorAt(M,pt),pt.set(ft.kulit),ft.padam&&pt.lerp(St,.6),z.kep.setColorAt(M,pt)}function Bt(M){Object.keys(_).forEach(Q=>{let ft=_[Q];(M||!/^(ker|meja|perabot)$/.test(Q))&&(ft.instanceMatrix.needsUpdate=!0,ft.boundingSphere=null),ft.instanceColor&&(ft.instanceColor.needsUpdate=!0)}),wt()}let se="";function ht(M){let Q=JSON.stringify(M);if(Q===se){wt();return}se=Q,Gt(),g&&Rt(g),g=new Se,l.add(g),H=!1;let ft=M.jumlah,x=lf(ft);P=x.luar,Et(x.baris),E=[],B=null;let U=0;M.blok.forEach(b=>{for(let T=0;T<b.n&&U<ft;T++,U++){let L=x.pos[U],K=Math.atan2(-L.x,-L.z),d=!!M.anda&&M.anda.i===U,S={...L,i:U,ry:K,q:new Ne().setFromAxisAngle(zt,K),blok:b.nama,warna:d?"#FFC107":b.warna,warnaB:b.warna,kj:d?!!M.anda.kj:U<M.kj,me:d,nama:d?M.anda.nama:"",kulit:Z_[Math.floor(of(U+1)*5)],naik:0,padam:!1};d&&(B=S),E.push(S)}});let z=E.length;if(_={badan:Nt(new Xi(.25,.42,2,8),p("#fff"),z),badanO:Nt(new Xi(.3,.42,2,8),m,z),kep:Nt(new we(.21,10,7),p("#fff"),z),kepO:Nt(new we(.255,10,7),m,z),ker:Nt(new ae(.66,.85,.12),p("#fff"),z),meja:Nt(new ae(.78,.5,.3),p("#c98a4b"),z),perabot:Nt(Ve([new ae(.75,.94,.21).translate(0,.55,-.34),new ae(.86,.58,.38).translate(0,.28,.5)]),m,z)},E.forEach((b,T)=>xt(T,!0)),B){let b=new me({color:Yo}),T=new le(new Pn(.62,.1,8,28),b),L=new le(new qi(.3,.6,4),b);T.rotation.x=Math.PI/2,L.rotation.x=Math.PI,T.position.set(B.x,B.y+.06,B.z),L.position.set(B.x,B.y+2.5,B.z),B.tanda=[T,L],g.add(T,L)}Bt(!0),Jt(N==="anda"&&!B?"dewan":N,!0)}function Mt(M){M!==o&&(o=M,s.setPixelRatio(M))}function wt(){!I&&!tt&&(I=!0,requestAnimationFrame(Ct))}function Ct(M){I=!1,!(tt||!t.isConnected||!e.clientWidth)&&(y=y.filter(Q=>Q(M)!==!0),Mt(a),s.render(l,c),Ut(),Tt(M),clearTimeout(lt),a<r&&!y.length&&(lt=setTimeout(()=>{!tt&&!I&&e.clientWidth&&(Mt(r),s.render(l,c))},300)),y.length&&wt())}function Tt(M){let Q=M-X;if(X=M,Q>250||Q<=0){D=[];return}if(D.push(Q),D.length<24)return;let ft=1e3*D.length/D.reduce((x,U)=>x+U,0);D=[],ft<45&&a>1?a=Math.max(1,a-.25):ft<15&&a<=1?++et===2&&i.perlahan&&i.perlahan(Math.round(ft)):et=0,G.fps=Math.round(ft)}function Ut(){if(n){if(!B||H){n.hidden=!0;return}mt.set(B.x,B.y+3,B.z).project(c),n.hidden=mt.z>1||Math.abs(mt.x)>1||Math.abs(mt.y)>1,n.style.transform=`translate(${(mt.x+1)/2*e.clientWidth}px,${(1-mt.y)/2*e.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",wt);function Ft(M){if(M==="anda"&&B){let U=new $(-B.x,0,-B.z).normalize();return[new $(B.x,B.y+2.45,B.z),new $(B.x,B.y+2.29,B.z).addScaledVector(U,.5),62]}if(M==="speaker")return[new $(0,6.2,-7.4),new $(0,1.6,6),68];let Q=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),ft=Math.max(.75,P/15.6),x=Math.max((P+1)/Math.tan(Q),36*ft);return[new $(0,x*.74,3*ft+x*.67),new $(0,.5,3.4*ft),42]}function $t(M){!B||H===M||(H=M,B.tanda.forEach(Q=>{Q.visible=!M}),xt(B.i,!0),Bt(!0))}function Jt(M,Q){N=M;let ft=++J,[x,U,z]=Ft(M),b=c.position.clone(),T=h.target.clone(),L=c.fov,K=0;h.enabled=!1,$t(!1);let d=F=>{c.position.lerpVectors(b,x,F),h.target.lerpVectors(T,U,F),c.fov=L+(z-L)*F,c.updateProjectionMatrix(),c.lookAt(h.target)},S=()=>{h.enabled=!0,h.update(),M==="anda"&&$t(!0),wt()};if(Q||dt){d(1),S();return}y.push(F=>{if(ft!==J)return!0;K=K||F;let v=Math.min(1,(F-K)/1e3);if(d(v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2),v>=1)return S(),!0}),wt()}function Gt(){nt++,W=null,_&&E.some(M=>M.naik||M.padam)&&(E.forEach((M,Q)=>{M.naik=0,M.padam=!1,xt(Q)}),Bt())}function Y(M,Q,ft){Gt();let x=nt,U=E.length,z=dt?1:4200,b=0,T=E.map(d=>[d.i,(d.me?-9:0)+(d.kj?0:5)+of(d.i+7)]).sort((d,S)=>d[1]-S[1]),L=new Array(U).fill(!1);T.slice(0,M.sokong).forEach(d=>{L[d[0]]=!0});let K=d=>{let S=0,F=0,v=!1;E.forEach((C,q)=>{let ut=Math.max(0,Math.min(1,(d-q/U)*14));ut>0&&(L[q]?S++:F++);let A=L[q]?ut:0,V=!L[q]&&ut>.5;(A!==C.naik||V!==C.padam)&&(C.naik=A,C.padam=V,xt(q),v=!0)}),v&&Bt(),Q(S,F)};W=()=>{W=null,nt++,K(2),ft&&ft()},Jt("dewan",!0),y.push(d=>{if(x!==nt)return!0;b=b||d;let S=(d-b)/z;if(S>1.08)return W(),!0;K(S)}),wt()}let ge=new Vn,kt=new Dt,re=null;t.addEventListener("pointerdown",M=>{re=[M.clientX,M.clientY]}),t.addEventListener("pointercancel",()=>{re=null}),t.addEventListener("pointerup",M=>{if(!re||!_||Math.hypot(M.clientX-re[0],M.clientY-re[1])>8)return;let Q=t.getBoundingClientRect();kt.set((M.clientX-Q.left)/Q.width*2-1,1-(M.clientY-Q.top)/Q.height*2),ge.setFromCamera(kt,c);let ft=ge.intersectObjects([_.badanO,_.kepO,_.perabot],!1)[0];i.ketik&&i.ketik(ft?E[ft.instanceId]:null)}),e.addEventListener("wheel",M=>{M.ctrlKey||M.stopPropagation()},{capture:!0,passive:!0}),t.addEventListener("webglcontextlost",M=>{M.preventDefault(),!tt&&i.hilang&&i.hilang()});let Pt=0,jt=0;function Vt(){let M=e.clientWidth,Q=e.clientHeight;!M||!Q||((M!==Pt||Q!==jt)&&(Pt=M,jt=Q,s.setSize(M,Q,!1),c.aspect=M/Q,c.updateProjectionMatrix(),Jt(N,!0)),wt())}let Ht=new ResizeObserver(Vt);Ht.observe(e);let G={data:ht,ke:Jt,undi:Y,batalUndi:Gt,langkau:()=>{W&&W()},saiz:Vt,fps:0,latar:M=>{l.background=new Zt(M),wt()},ahli:()=>E,skrin:M=>{let Q=E[M];return mt.set(Q.x,Q.y+1.2,Q.z).project(c),[(mt.x+1)/2*e.clientWidth,(1-mt.y)/2*e.clientHeight]},mati:()=>{tt=!0,Ht.disconnect(),h.dispose(),g&&Rt(g),s.dispose()}};return G}window.NusaDewan3DEnjin={buat:K_,susun:lf,buatUndi:Ku,buatPejabat:$u,buatCeramah:Qu,buatGelaran:ef,buatSumpah:nf,buatMini:sf,buatPentas:rf};})();
