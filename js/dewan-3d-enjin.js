(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var xr=1,Mh=2,Ps=3,Li=0,Pe=1,Ye=2,Yi=0,Is=1,Zi=2,Ol=3,Bl=4,Sh=5;var Ki=100,bh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,gs=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,jn=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,mi=301,Di=302,yr=303,vr=304,Sa=1e3,Yn=1001,ba=1002,ke=1003,Qa=1004;var Jl=1005;var gn=1006,Vh=1007;var Ji=1008;var Mn=1009,$l=1010,jl=1011,Ls=1012,to=1013,Gn=1014,an=1015,Vn=1016,eo=1017,no=1018,$i=1020,Ql=35902,tc=35899,ec=1021,nc=1022,Rn=1023,Jn=1026,Qn=1027,dn=1028,io=1029,Ni=1030,so=1031;var ro=1033,Mr=33776,Sr=33777,br=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,wr=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,So=37813,bo=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var Ks=2300,Ta=2301,fa=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,gi="",He="srgb",Js="srgb-linear",$s="linear",Ae="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,$h=35044;var ac="300 es",In=2e3,_s=2001;function cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hd.Float16Array=Float16Array);function ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=js("canvas");return i.style.display="block",i}var Lc={},xs=null;function oc(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function Qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Qh(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Qh(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,ae(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[ma]:ma,[_a]:va,[xa]:xa,[gs]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:gs},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ps=Math.PI/180,ys=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function dd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fd(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function vd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(i){return i*ps}function bd(i){return i*ys}function Td(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ed(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bo={DEG2RAD:ps,RAD2DEG:ys,generateUUID:ji,clamp:me,euclideanModulo:lc,mapLinear:dd,inverseLerp:fd,lerp:qs,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:xd,randFloat:yd,randFloatSpread:vd,seededRandom:Md,degToRad:Sd,radToDeg:bd,isPowerOfTwo:Td,ceilPowerOfTwo:wd,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Ed,normalize:iu,denormalize:nu},Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*M;p<0&&(d=-d,f=-f,m=-m,M=-M,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),I=Math.sin(S);g=Math.sin(g*S)/I,o=Math.sin(o*S)/I,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+M*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new W,Nc=new ze,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],M=s[0],p=s[3],g=s[6],S=s[1],I=s[4],C=s[7],B=s[2],A=s[5],_=s[8];return r[0]=a*M+o*S+l*B,r[3]=a*p+o*I+l*A,r[6]=a*g+o*C+l*_,r[1]=c*M+h*S+u*B,r[4]=c*p+h*I+u*A,r[7]=c*g+h*C+u*_,r[2]=d*M+f*S+m*B,r[5]=d*p+f*I+m*A,r[8]=d*g+f*C+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new ue,Uc=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var ve=Ad();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=js("canvas")),ts.width=t.width,ts.height=t.height;let s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Rd=0,tl=new W,_n=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=gn,a=Ji,o=Rn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ji(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Kl;_n.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,C=(f+1)/2,B=(g+1)/2,A=(h+d)/4,_=(u+M)/4,w=(m+p)/4;return I>C&&I>B?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=A/n,r=_/n):C>B?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=A/s,r=w/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=_/r,s=w/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-M)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,M,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,M,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,M=c*u;e[0]=d+M*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,M=c*u;e[0]=d-M*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,M=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Id)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),xi.crossVectors(n,Tn),xi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),xi.crossVectors(n,Tn)),xi.normalize(),Nr.crossVectors(Tn,xi),s[0]=xi.x,s[4]=Nr.x,s[8]=Tn.x,s[1]=xi.y,s[5]=Nr.y,s[9]=Tn.y,s[2]=xi.z,s[6]=Nr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],M=n[6],p=n[10],g=n[14],S=n[3],I=n[7],C=n[11],B=n[15],A=s[0],_=s[4],w=s[8],k=s[12],E=s[1],V=s[5],j=s[9],J=s[13],$=s[2],X=s[6],at=s[10],it=s[14],gt=s[3],ct=s[7],ft=s[11],Pt=s[15];return r[0]=a*A+o*E+l*$+c*gt,r[4]=a*_+o*V+l*X+c*ct,r[8]=a*w+o*j+l*at+c*ft,r[12]=a*k+o*J+l*it+c*Pt,r[1]=h*A+u*E+d*$+f*gt,r[5]=h*_+u*V+d*X+f*ct,r[9]=h*w+u*j+d*at+f*ft,r[13]=h*k+u*J+d*it+f*Pt,r[2]=m*A+M*E+p*$+g*gt,r[6]=m*_+M*V+p*X+g*ct,r[10]=m*w+M*j+p*at+g*ft,r[14]=m*k+M*J+p*it+g*Pt,r[3]=S*A+I*E+C*$+B*gt,r[7]=S*_+I*V+C*X+B*ct,r[11]=S*w+I*j+C*at+B*ft,r[15]=S*k+I*J+C*it+B*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],M=t[7],p=t[11],g=t[15],S=l*f-c*d,I=o*f-c*u,C=o*d-l*u,B=a*f-c*h,A=a*d-l*h,_=a*u-o*h;return e*(M*S-p*I+g*C)-n*(m*S-p*B+g*A)+s*(m*I-M*B+g*_)-r*(m*C-M*A+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],M=t[13],p=t[14],g=t[15],S=e*o-n*a,I=e*l-s*a,C=e*c-r*a,B=n*l-s*o,A=n*c-r*o,_=s*c-r*l,w=h*M-u*m,k=h*p-d*m,E=h*g-f*m,V=u*p-d*M,j=u*g-f*M,J=d*g-f*p,$=S*J-I*j+C*V+B*E-A*k+_*w;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/$;return t[0]=(o*J-l*j+c*V)*X,t[1]=(s*j-n*J-r*V)*X,t[2]=(M*_-p*A+g*B)*X,t[3]=(d*A-u*_-f*B)*X,t[4]=(l*E-a*J-c*k)*X,t[5]=(e*J-s*E+r*k)*X,t[6]=(p*C-m*_-g*I)*X,t[7]=(h*_-d*C+f*I)*X,t[8]=(a*j-o*E+c*w)*X,t[9]=(n*E-e*j-r*w)*X,t[10]=(m*A-M*C+g*S)*X,t[11]=(u*C-h*A-f*S)*X,t[12]=(o*k-a*V-l*w)*X,t[13]=(e*V-n*k+s*w)*X,t[14]=(M*I-m*B-p*S)*X,t[15]=(h*B-u*I+d*S)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,M=a*h,p=a*u,g=o*u,S=l*c,I=l*h,C=l*u,B=n.x,A=n.y,_=n.z;return s[0]=(1-(M+g))*B,s[1]=(f+C)*B,s[2]=(m-I)*B,s[3]=0,s[4]=(f-C)*A,s[5]=(1-(d+g))*A,s[6]=(p+S)*A,s[7]=0,s[8]=(m+I)*_,s[9]=(p-S)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===_s)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===In)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===_s)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new W,Un=new ge,Pd=new W(0,0,0),Id=new W(1,1,1),xi=new W,Nr=new W,Tn=new W,Oc=new ge,Bc=new ze,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ld=0,kc=new W,ns=new ze,ii=new ge,Ur=new W,Bs=new W,Dd=new W,Nd=new ze,zc=new W(1,0,0),Gc=new W(0,1,0),Vc=new W(0,0,1),Hc={type:"added"},Ud={type:"removed"},is={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,xn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new un,n=new ze,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ue}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Bs,Ur,this.up):ii.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(ii),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),is.child=t,this.dispatchEvent(is),is.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ud),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};xn.DEFAULT_UP=new W(0,1,0);var De=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=lc(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ve.workingToColorSpace(hn.copy(this),t),Math.round(me(hn.r*255,0,255))*65536+Math.round(me(hn.g*255,0,255))*256+Math.round(me(hn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=He){ve.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Bi),Fn.s===0&&(Fn.h=Bi.h),Bi.s===0&&(Bi.h=Fn.h);let n=qs(Fn.h,Bi.h,e),s=qs(Fn.s,Bi.s,e),r=qs(Fn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Jt;Jt.NAMES=su;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yn=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new W,si=new W,rl=new W,ri=new W,ss=new W,rs=new W,Wc=new W,al=new W,ol=new W,ll=new W,cl=new Re,hl=new Re,ul=new Re,bs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),si.subVectors(n,e),rl.subVectors(t,e);let a=On.dot(On),o=On.dot(si),l=On.dot(rl),c=si.dot(si),h=si.dot(rl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),si.subVectors(t,e),On.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),si.subVectors(this.a,this.b),On.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),al.subVectors(t,n);let l=ss.dot(al),c=rs.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=ss.dot(ol),u=rs.dot(ol);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);ll.subVectors(t,r);let f=ss.dot(ll),m=rs.dot(ll);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(rs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Wc,o);let g=1/(p+M+d);return a=M*g,o=d*g,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),as.subVectors(t.a,ks),os.subVectors(t.b,ks),ls.subVectors(t.c,ks),!dl(Od,as,os,ls,Or)))return!1;yi.subVectors(os,as),vi.subVectors(ls,os),ki.subVectors(as,ls);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,yi.z,0,-yi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return dl(e,as,os,ls,Or)?(Br.crossVectors(yi,vi),e=[Br.x,Br.y,Br.z],dl(e,as,os,ls,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new W,new W,new W,new W,new W,new W,new W,new W],Bn=new W,Fr=new Ln,as=new W,os=new W,ls=new W,yi=new W,vi=new W,ki=new W,ks=new W,Or=new W,Br=new W,zi=new W,Od=[1,0,0,0,1,0,0,0,1];function dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new W,kr=new Rt,Bd=0,We=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var Ts=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=new Ln,zs=new W,fl=new W,ci=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(fl)),this.expandByPoint(zs.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zd=0,Pn=new ge,pl=new xn,cs=new W,wn=new Ln,Gs=new Ln,Xn=new W,zr=new W,Gr=new W,qe=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?ws:Ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,wn.min),Gr.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(wn.min,Gs.min),Gr.addVectors(wn.max,Gs.max),wn.expandByPoint(zr),wn.expandByPoint(Gr)):(wn.expandByPoint(Gs.min),wn.expandByPoint(Gs.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xn.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Xn.add(cs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new W,l[k]=new W;let h=new W,u=new W,d=new W,f=new Rt,m=new Rt,M=new Rt,p=new W,g=new W;function S(k,E,V){c[k]=c[E]=c[V]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,V),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,E),M.fromBufferAttribute(r,V),u.sub(h),d.sub(h),m.sub(f),M.sub(f);let j=1/(m.x*M.y-M.x*m.y);isFinite(j)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(j),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-M.x).multiplyScalar(j),o[k].add(p),o[E].add(p),o[V].add(p),l[k].add(g),l[E].add(g),l[V].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let k=0,E=I.length;k<E;++k){let V=I[k],j=V.start,J=V.count;for(let $=j,X=Math.min(t.count,j+J);$<X;$+=3)S(t.getX($+0),t.getX($+1),t.getX($+2))}let C=new W,B=new W,A=new W,_=new W;function w(k){A.fromBufferAttribute(s,k),_.copy(A);let E=o[k];C.copy(E),C.sub(A.multiplyScalar(A.dot(E))).normalize(),C.lengthSq()===0&&(Math.abs(_.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(_,C).normalize()),B.crossVectors(_,E);let j=B.dot(l[k])<0?-1:1;a.setXYZW(k,C.x,C.y,C.z,j)}for(let k=0,E=n.count;k<E;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new We(d,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new W,Gd=new W,Vd=new ue,mn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hd=0,hi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Is,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new W,gl=new W,Vr=new W,Hr=new W,Si=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gl).addScaledVector(Vr,d),f}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,p=e.z-a.z,g=n.x-a.x,S=n.y-a.y,I=n.z-a.z,C=Math.abs(l),B=Math.abs(c),A=Math.abs(h),_,w,k,E,V,j,J,$,X,at,it,gt;if(C>=B&&C>=A?(k=l,j=u,X=m,gt=g,l>=0?(_=c,w=h,E=d,V=f,J=M,$=p,at=S,it=I):(_=h,w=c,E=f,V=d,J=p,$=M,at=I,it=S)):B>=A?(k=c,j=d,X=M,gt=S,c>=0?(_=h,w=l,E=f,V=u,J=p,$=m,at=I,it=g):(_=l,w=h,E=u,V=f,J=m,$=p,at=g,it=I)):(k=h,j=f,X=p,gt=I,h>=0?(_=l,w=c,E=u,V=d,J=m,$=M,at=g,it=S):(_=c,w=l,E=d,V=u,J=M,$=m,at=S,it=g)),k===0)return null;let ct=_/k,ft=w/k,Pt=1/k,It=E-ct*j,Ot=V-ft*j,pt=J-ct*X,St=$-ft*X,Et=at-ct*gt,Ut=it-ft*gt,wt=Et*St-Ut*pt,Dt=It*Ut-Ot*Et,$t=pt*Ot-St*It;if(s){if(wt<0||Dt<0||$t<0)return null}else if((wt<0||Dt<0||$t<0)&&(wt>0||Dt>0||$t>0))return null;let Gt=wt+Dt+$t;if(Gt===0)return null;let Ht=Pt*(wt*j+Dt*X+$t*gt);return(Gt>0?Ht<0:Ht>0)?null:this.at(Ht/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new ge,Gi=new Si,Wr=new ci,qc=new W,Xr=new W,qr=new W,Yr=new W,Yc=new W,Zc=new W,Kc=new W,Zr=new Rt,Kr=new Rt,Jr=new Rt,_l=new Re,$r=new Re,Jc=new W,jr=new W,pe=class extends xn{constructor(t=new qe,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_l.fromBufferAttribute(a[c],e),o?$r.addScaledVector(_l,u):$r.addScaledVector(_l.sub(n),u))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Wr,qc)===null||Gi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let p=d[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),I=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let C=S,B=I;C<B;C+=3){let A=o.getX(C),_=o.getX(C+1),w=o.getX(C+2);s=Qr(this,g,t,n,c,h,u,A,_,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=m,g=M;p<g;p+=3){let S=o.getX(p),I=o.getX(p+1),C=o.getX(p+2);s=Qr(this,a,t,n,c,h,u,S,I,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let p=d[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),I=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let C=S,B=I;C<B;C+=3){let A=C,_=C+1,w=C+2;s=Qr(this,g,t,n,c,h,u,A,_,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=m,g=M;p<g;p+=3){let S=p,I=p+1,C=p+2;s=Qr(this,a,t,n,c,h,u,S,I,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wd(i,t,e,n,s,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Wd(i,t,e,n,Xr,qr,Yr,Jc);if(h){let u=new W;bs.getBarycoord(Jc,Xr,qr,Yr,u),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Rt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Rt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new W().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Kc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};bs.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var en=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new ge,$c=new ge,ta=[],jc=new Ln,Xd=new ge,Vs=new pe,Hs=new ci,Dn=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),jc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Hs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),$c.multiplyMatrices(n,hs),Vs.matrixWorld=$c,Vs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new en(new Float32Array(s*this.count),s,this.count,dn,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new ci,qd=new Rt(.5,.5),ea=new W,bi=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],M=r[9],p=r[10],g=r[11],S=r[12],I=r[13],C=r[14],B=r[15];if(s[0].setComponents(c-a,f-h,g-m,B-S).normalize(),s[1].setComponents(c+a,f+h,g+m,B+S).normalize(),s[2].setComponents(c+o,f+u,g+M,B+I).normalize(),s[3].setComponents(c-o,f-u,g-M,B-I).normalize(),n)s[4].setComponents(l,d,p,C).normalize(),s[5].setComponents(c-l,f-d,g-p,B-C).normalize();else if(s[4].setComponents(c-l,f-d,g-p,B-C).normalize(),e===In)s[5].setComponents(c+l,f+d,g+p,B+C).normalize();else if(e===_s)s[5].setComponents(l,d,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=qd.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new ge,Ca=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ti=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new W,Pa=new W,th=new ge,Ws=new Si,na=new ci,xl=new W,eh=new W,Ia=class extends xn{constructor(t=new qe,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);t.setAttribute("lineDistance",new be(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;th.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let M=f,p=m-1;M<p;M+=c){let g=h.getX(M),S=h.getX(M+1),I=ia(this,t,Ws,l,g,S,M);I&&e.push(I)}if(this.isLineLoop){let M=h.getX(m-1),p=h.getX(f),g=ia(this,t,Ws,l,M,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let M=f,p=m-1;M<p;M+=c){let g=ia(this,t,Ws,l,M,M+1,M);g&&e.push(g)}if(this.isLineLoop){let M=ia(this,t,Ws,l,m-1,f,m-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Pa,xl,eh)>n)return;xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new W,ih=new W,Hi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new be(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends _n{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends _n{constructor(t,e,n=Gn,s,r,a,o=ke,l=ke,c,h=Jn,u=1){if(h!==Jn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nr=class extends di{constructor(t,e=Gn,n=mi,s,r,a=ke,o=ke,l,c=Jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},de=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function m(M,p,g,S,I,C,B,A,_,w,k){let E=C/_,V=B/w,j=C/2,J=B/2,$=A/2,X=_+1,at=w+1,it=0,gt=0,ct=new W;for(let ft=0;ft<at;ft++){let Pt=ft*V-J;for(let It=0;It<X;It++){let Ot=It*E-j;ct[M]=Ot*S,ct[p]=Pt*I,ct[g]=$,c.push(ct.x,ct.y,ct.z),ct[M]=0,ct[p]=0,ct[g]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(It/_),u.push(1-ft/w),it+=1}}for(let ft=0;ft<w;ft++)for(let Pt=0;Pt<_;Pt++){let It=d+Pt+X*ft,Ot=d+Pt+X*(ft+1),pt=d+(Pt+1)+X*(ft+1),St=d+(Pt+1)+X*ft;l.push(It,Ot,St),l.push(Ot,pt,St),gt+=6}o.addGroup(f,gt,k),f+=gt,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class i extends qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,M=s+1,p=new W,g=new W;for(let S=0;S<=m;S++){let I=0,C=0,B=0,A=0;if(S<=n){let k=S/n,E=k*Math.PI/2;C=-h-t*Math.cos(E),B=t*Math.sin(E),A=-t*Math.cos(E),I=k*u}else if(S<=n+r){let k=(S-n)/r;C=-h+k*e,B=t,A=0,I=u+k*d}else{let k=(S-n-r)/n,E=k*Math.PI/2;C=h+t*Math.sin(E),B=t*Math.cos(E),A=t*Math.sin(E),I=u+d+k*u}let _=Math.max(0,Math.min(1,I/f)),w=0;S===0?w=-.5/s:S===m&&(w=.5/s);for(let k=0;k<=s;k++){let E=k/s,V=E*Math.PI*2,j=Math.sin(V),J=Math.cos(V);g.x=-B*J,g.y=C,g.z=B*j,o.push(g.x,g.y,g.z),p.set(-B*J,A,B*j),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+w,_)}if(S>0){let k=(S-1)*M;for(let E=0;E<s;E++){let V=k+E,j=k+E+1,J=S*M+E,$=S*M+E+1;a.push(V,j,J),a.push(j,$,J)}}}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Oe=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,M=[],p=n/2,g=0;S(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function S(){let C=new W,B=new W,A=0,_=(e-t)/n;for(let w=0;w<=r;w++){let k=[],E=w/r,V=E*(e-t)+t;for(let j=0;j<=s;j++){let J=j/s,$=J*l+o,X=Math.sin($),at=Math.cos($);B.x=V*X,B.y=-E*n+p,B.z=V*at,u.push(B.x,B.y,B.z),C.set(X,_,at).normalize(),d.push(C.x,C.y,C.z),f.push(J,1-E),k.push(m++)}M.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){let E=M[k][w],V=M[k+1][w],j=M[k+1][w+1],J=M[k][w+1];(t>0||k!==0)&&(h.push(E,V,J),A+=3),(e>0||k!==r-1)&&(h.push(V,j,J),A+=3)}c.addGroup(g,A,0),g+=A}function I(C){let B=m,A=new Rt,_=new W,w=0,k=C===!0?t:e,E=C===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),m++;let V=m;for(let j=0;j<=s;j++){let $=j/s*l+o,X=Math.cos($),at=Math.sin($);_.x=k*at,_.y=p*E,_.z=k*X,u.push(_.x,_.y,_.z),d.push(0,E,0),A.x=X*.5+.5,A.y=at*.5*E+.5,f.push(A.x,A.y),m++}for(let j=0;j<s;j++){let J=B+j,$=V+j;C===!0?h.push($,$+1,J):h.push($+1,$,J),w+=3}c.addGroup(g,w,C===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new W,ra=new W,yl=new W,aa=new bs,sr=class extends qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ps*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:M,b:p,c:g}=aa;if(M.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),aa.getNormal(yl),u[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let I=(S+1)%3,C=u[S],B=u[I],A=aa[h[S]],_=aa[h[I]],w=`${C}_${B}`,k=`${B}_${C}`,E=d.get(k);E?(yl.dot(E.normal)<=r&&(f.push(A.x,A.y,A.z),f.push(_.x,_.y,_.z)),d.set(k,null)):d.has(w)||d.set(w,{index0:c[S],index1:c[I],normal:yl.clone()})}}for(let m of d.values())if(m){let{index0:M,index1:p}=m;sa.fromBufferAttribute(o,M),ra.fromBufferAttribute(o,p),f.push(sa.x,sa.y,sa.z),f.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new be(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new ge;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends Es{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new W,rh=new W,vl=new hc,Ml=new hc,Sl=new hc,Da=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),p<1e-4&&(p=M),vl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,M,p),Ml.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,M,p),Sl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,M,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Yd(i,t){let e=1-i;return e*e*t}function Zd(i,t){return 2*(1-i)*i*t}function Kd(i,t){return i*i*t}function Ys(i,t,e,n){return Yd(i,t)+Zd(i,e)+Kd(i,n)}function Jd(i,t){let e=1-i;return e*e*e*t}function $d(i,t){let e=1-i;return 3*e*e*i*t}function jd(i,t){return 3*(1-i)*i*i*t}function Qd(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Jd(i,t)+$d(i,e)+jd(i,n)+Qd(i,s)}var rr=class extends An{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends An{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends An{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends An{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends An{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends An{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,u.x),ah(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:rr,CubicBezierCurve3:Na,EllipseCurve:Es,LineCurve:ar,LineCurve3:Ua,QuadraticBezierCurve:or,QuadraticBezierCurve3:Fa,SplineCurve:lr}),Oa=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ar(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new or(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Es(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends cr{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function tf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=af(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return hr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===_f(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(dr(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(As(e,e.next)||Be(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&uf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nf(i,n,s,r):ef(i)){t.push(l.i,i.i,c.i),dr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sf(qi(i),t),hr(i,t,e,n,s,r,2)):a===2&&rf(i,t,e,n,s,r):hr(qi(i),t,e,n,s,r,1);break}}}function ef(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Xs(s,o,r,l,a,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),M=Math.max(o,l,c),p=Math.max(h,u,d),g=Rl(f,m,t,e,n),S=Rl(M,p,t,e,n),I=i.prevZ,C=i.nextZ;for(;I&&I.z>=g&&C&&C.z<=S;){if(I.x>=f&&I.x<=M&&I.y>=m&&I.y<=p&&I!==s&&I!==a&&Xs(o,h,l,u,c,d,I.x,I.y)&&Be(I.prev,I,I.next)>=0||(I=I.prevZ,C.x>=f&&C.x<=M&&C.y>=m&&C.y<=p&&C!==s&&C!==a&&Xs(o,h,l,u,c,d,C.x,C.y)&&Be(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;I&&I.z>=g;){if(I.x>=f&&I.x<=M&&I.y>=m&&I.y<=p&&I!==s&&I!==a&&Xs(o,h,l,u,c,d,I.x,I.y)&&Be(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;C&&C.z<=S;){if(C.x>=f&&C.x<=M&&C.y>=m&&C.y<=p&&C!==s&&C!==a&&Xs(o,h,l,u,c,d,C.x,C.y)&&Be(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function sf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!As(n,s)&&ou(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),dr(e),dr(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function rf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pf(a,o)){let l=lu(a,o);a=qi(a,a.next),l=qi(l,l.next),hr(a,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function af(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ff(c))}s.sort(of);for(let r=0;r<s.length;r++)e=lf(s[r],e);return e}function of(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lf(i,t){let e=cf(i,t);if(!e)return t;let n=lu(e,i);return qi(n,n.next),qi(e,e.next)}function cf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(As(i,e))return e;do{if(As(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&hf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function hf(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function uf(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,df(s)}function df(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ff(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function pf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mf(i,t)&&(ur(i,t)&&ur(t,i)&&gf(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||As(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function As(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=la(Be(i,t,e)),r=la(Be(i,t,n)),a=la(Be(e,n,i)),o=la(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function mf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function gf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _f(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(t,e,n=2){return tf(t,e,n)}},Kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends qe{constructor(t=new wi([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:xf,I,C=!1,B,A,_,w;if(g){I=g.getSpacedPoints(h),C=!0,d=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;B=g.computeFrenetFrames(h,ut),A=new W,_=new W,w=new W}d||(p=0,f=0,m=0,M=0);let k=o.extractPoints(c),E=k.shape,V=k.holes;!Kn.isClockWise(E)&&(E=E.reverse());for(let ut=0,yt=V.length;ut<yt;ut++){let Mt=V[ut];Kn.isClockWise(Mt)&&(V[ut]=Mt.reverse())}function J(ut){let Mt=10000000000000001e-36,At=ut[0];for(let bt=1;bt<=ut.length;bt++){let Ft=bt%ut.length,Lt=ut[Ft],ie=Lt.x-At.x,Xt=Lt.y-At.y,zt=ie*ie+Xt*Xt,Z=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(At.x),Math.abs(At.y)),le=Mt*Z*Z;if(zt<=le){ut.splice(Ft,1),bt--;continue}At=Lt}}J(E),V.forEach(J);let $=V.length,X=E;for(let ut=0;ut<$;ut++){let yt=V[ut];E=E.concat(yt)}function at(ut,yt,Mt){return yt||oe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(yt,Mt)}let it=E.length;function gt(ut,yt,Mt){let At,bt,Ft,Lt=ut.x-yt.x,ie=ut.y-yt.y,Xt=Mt.x-ut.x,zt=Mt.y-ut.y,Z=Lt*Lt+ie*ie,le=Lt*zt-ie*Xt;if(Math.abs(le)>Number.EPSILON){let Zt=Math.sqrt(Z),ne=Math.sqrt(Xt*Xt+zt*zt),Ct=yt.x-ie/Zt,he=yt.y+Lt/Zt,Kt=Mt.x-zt/ne,Wt=Mt.y+Xt/ne,D=((Kt-Ct)*zt-(Wt-he)*Xt)/(Lt*zt-ie*Xt);At=Ct+Lt*D-ut.x,bt=he+ie*D-ut.y;let x=At*At+bt*bt;if(x<=2)return new Rt(At,bt);Ft=Math.sqrt(x/2)}else{let Zt=!1;Lt>Number.EPSILON?Xt>Number.EPSILON&&(Zt=!0):Lt<-Number.EPSILON?Xt<-Number.EPSILON&&(Zt=!0):Math.sign(ie)===Math.sign(zt)&&(Zt=!0),Zt?(At=-ie,bt=Lt,Ft=Math.sqrt(Z)):(At=Lt,bt=ie,Ft=Math.sqrt(Z/2))}return new Rt(At/Ft,bt/Ft)}let ct=[];for(let ut=0,yt=X.length,Mt=yt-1,At=ut+1;ut<yt;ut++,Mt++,At++)Mt===yt&&(Mt=0),At===yt&&(At=0),ct[ut]=gt(X[ut],X[Mt],X[At]);let ft=[],Pt,It=ct.concat();for(let ut=0,yt=$;ut<yt;ut++){let Mt=V[ut];Pt=[];for(let At=0,bt=Mt.length,Ft=bt-1,Lt=At+1;At<bt;At++,Ft++,Lt++)Ft===bt&&(Ft=0),Lt===bt&&(Lt=0),Pt[At]=gt(Mt[At],Mt[Ft],Mt[Lt]);ft.push(Pt),It=It.concat(Pt)}let Ot;if(p===0)Ot=Kn.triangulateShape(X,V);else{let ut=[],yt=[];for(let Mt=0;Mt<p;Mt++){let At=Mt/p,bt=f*Math.cos(At*Math.PI/2),Ft=m*Math.sin(At*Math.PI/2)+M;for(let Lt=0,ie=X.length;Lt<ie;Lt++){let Xt=at(X[Lt],ct[Lt],Ft);Dt(Xt.x,Xt.y,-bt),At===0&&ut.push(Xt)}for(let Lt=0,ie=$;Lt<ie;Lt++){let Xt=V[Lt];Pt=ft[Lt];let zt=[];for(let Z=0,le=Xt.length;Z<le;Z++){let Zt=at(Xt[Z],Pt[Z],Ft);Dt(Zt.x,Zt.y,-bt),At===0&&zt.push(Zt)}At===0&&yt.push(zt)}}Ot=Kn.triangulateShape(ut,yt)}let pt=Ot.length,St=m+M;for(let ut=0;ut<it;ut++){let yt=d?at(E[ut],It[ut],St):E[ut];C?(_.copy(B.normals[0]).multiplyScalar(yt.x),A.copy(B.binormals[0]).multiplyScalar(yt.y),w.copy(I[0]).add(_).add(A),Dt(w.x,w.y,w.z)):Dt(yt.x,yt.y,0)}for(let ut=1;ut<=h;ut++)for(let yt=0;yt<it;yt++){let Mt=d?at(E[yt],It[yt],St):E[yt];C?(_.copy(B.normals[ut]).multiplyScalar(Mt.x),A.copy(B.binormals[ut]).multiplyScalar(Mt.y),w.copy(I[ut]).add(_).add(A),Dt(w.x,w.y,w.z)):Dt(Mt.x,Mt.y,u/h*ut)}for(let ut=p-1;ut>=0;ut--){let yt=ut/p,Mt=f*Math.cos(yt*Math.PI/2),At=m*Math.sin(yt*Math.PI/2)+M;for(let bt=0,Ft=X.length;bt<Ft;bt++){let Lt=at(X[bt],ct[bt],At);Dt(Lt.x,Lt.y,u+Mt)}for(let bt=0,Ft=V.length;bt<Ft;bt++){let Lt=V[bt];Pt=ft[bt];for(let ie=0,Xt=Lt.length;ie<Xt;ie++){let zt=at(Lt[ie],Pt[ie],At);C?Dt(zt.x,zt.y+I[h-1].y,I[h-1].x+Mt):Dt(zt.x,zt.y,u+Mt)}}}Et(),Ut();function Et(){let ut=s.length/3;if(d){let yt=0,Mt=it*yt;for(let At=0;At<pt;At++){let bt=Ot[At];$t(bt[2]+Mt,bt[1]+Mt,bt[0]+Mt)}yt=h+p*2,Mt=it*yt;for(let At=0;At<pt;At++){let bt=Ot[At];$t(bt[0]+Mt,bt[1]+Mt,bt[2]+Mt)}}else{for(let yt=0;yt<pt;yt++){let Mt=Ot[yt];$t(Mt[2],Mt[1],Mt[0])}for(let yt=0;yt<pt;yt++){let Mt=Ot[yt];$t(Mt[0]+it*h,Mt[1]+it*h,Mt[2]+it*h)}}n.addGroup(ut,s.length/3-ut,0)}function Ut(){let ut=s.length/3,yt=0;wt(X,yt),yt+=X.length;for(let Mt=0,At=V.length;Mt<At;Mt++){let bt=V[Mt];wt(bt,yt),yt+=bt.length}n.addGroup(ut,s.length/3-ut,1)}function wt(ut,yt){let Mt=ut.length;for(;--Mt>=0;){let At=Mt,bt=Mt-1;bt<0&&(bt=ut.length-1);for(let Ft=0,Lt=h+p*2;Ft<Lt;Ft++){let ie=it*Ft,Xt=it*(Ft+1),zt=yt+At+ie,Z=yt+bt+ie,le=yt+bt+Xt,Zt=yt+At+Xt;Gt(zt,Z,le,Zt)}}}function Dt(ut,yt,Mt){l.push(ut),l.push(yt),l.push(Mt)}function $t(ut,yt,Mt){Ht(ut),Ht(yt),Ht(Mt);let At=s.length/3,bt=S.generateTopUV(n,s,At-3,At-2,At-1);ee(bt[0]),ee(bt[1]),ee(bt[2])}function Gt(ut,yt,Mt,At){Ht(ut),Ht(yt),Ht(At),Ht(yt),Ht(Mt),Ht(At);let bt=s.length/3,Ft=S.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ee(Ft[0]),ee(Ft[1]),ee(Ft[3]),ee(Ft[1]),ee(Ft[2]),ee(Ft[3])}function Ht(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function ee(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},xf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Rt(r,a),new Rt(o,l),new Rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],M=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Rt(a,1-l),new Rt(c,1-u),new Rt(d,1-m),new Rt(M,1-g)]:[new Rt(o,1-l),new Rt(h,1-u),new Rt(f,1-m),new Rt(p,1-g)]}};function yf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sn=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],M=[],p=[];for(let g=0;g<h;g++){let S=g*d-a;for(let I=0;I<c;I++){let C=I*u-r;m.push(C,-S,0),M.push(0,0,1),p.push(I/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let I=S+c*g,C=S+c*(g+1),B=S+1+c*(g+1),A=S+1+c*g;f.push(I,C,A),f.push(C,B,A)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(M,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ge=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new W,d=new W,f=[],m=[],M=[],p=[];for(let g=0;g<=n;g++){let S=[],I=g/n,C=a+I*o,B=t*Math.cos(C),A=Math.sqrt(t*t-B*B),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let k=w/e,E=s+k*r;u.x=-A*Math.cos(E),u.y=B,u.z=A*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(k+_,1-I),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let I=h[g][S+1],C=h[g][S],B=h[g+1][S],A=h[g+1][S+1];(g!==0||a>0)&&f.push(I,C,A),(g!==n-1||l<Math.PI)&&f.push(C,B,A)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(M,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new W,f=new W,m=new W;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let g=(s+1)*M+p-1,S=(s+1)*(M-1)+p-1,I=(s+1)*(M-1)+p,C=(s+1)*M+p;l.push(g,S,C),l.push(S,I,C)}this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var cu={clone:Qi,merge:fn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var rn=class extends hi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ka=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),M=m*m,p=M*m,g=-d*p+2*d*M-d*m,S=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*m+1,I=(-1-f)*p+(1.5+f)*M+.5*m,C=f*p-f*M;for(let B=0;B!==o;++B)r[B]=g*a[h+B]+S*a[c+B]+I*a[l+B]+C*a[u+B];return r}},Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ha=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),M=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let M=a[c+m],p=a[l+m],g=f*d+m*2,S=u[g],I=u[g+1],C=t*d+m*2,B=h[C],A=h[C+1],_=Tf(n,e,S,B,s);r[m]=hu(_,M,I,A,p)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=us(e,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:us(t.times,Array),values:us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:us(t.settings.inTangents,Array),outTangents:us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(dh(this.settings.inTangents,t),dh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ud(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let M=e[u+m];if(M!==e[d+m]||M!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function dh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ta;var Ci=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ks;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},fr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vn=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new ge,fh=new W,ph=new W,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new W,ua=new ze,qn=new W,mr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new W,mh=new Rt,gh=new Rt,Fe=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends $a{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nn=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,fs=1,Cs=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(ds,fs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(ds,fs,t,e);r.layers=this.layers,this.add(r);let a=new Fe(ds,fs,t,e);a.layers=this.layers,this.add(a);let o=new Fe(ds,fs,t,e);o.layers=this.layers,this.add(o);let l=new Fe(ds,fs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ja=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",wf=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Ef="[^"+dc.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",fc),Cf=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),If=new RegExp("^"+Af+Cf+Rf+Pf+"$"),Lf=["material","materials","bones","map"],da=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(t){let e=If.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(da.includes(n)||da.includes(e.objectIndex)||da.includes(s)||da.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Dl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var _h=new ge,pi=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Rs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _r=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Df(n);switch(e){case ec:return i*t;case dn:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case wr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(i){switch(i){case Mn:case $l:return{byteLength:1,components:1};case Ls:case jl:case Vn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Gn:case to:case an:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zf(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let M=d[f],p=d[m];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,M=d.length;m<M;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ANISOTROPY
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`uniform sampler2D dfgLUT;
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
}`,kp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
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
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,f0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Gf,alphahash_pars_fragment:Vf,alphamap_fragment:Hf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:Kf,batching_vertex:Jf,begin_vertex:$f,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:ap,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:dp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Ip,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:kp,lights_fragment_maps:zp,lights_fragment_end:Gp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Kp,map_particle_pars_fragment:Jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:_m,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:wm,skinbase_vertex:Em,skinning_pars_vertex:Am,skinning_vertex:Cm,skinnormal_vertex:Rm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:km,background_vert:zm,background_frag:Gm,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distance_vert:Zm,distance_frag:Km,equirect_vert:Jm,equirect_frag:$m,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:x0,sprite_frag:y0},Pr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:Yi});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=gn),new Cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new pe(new de(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Pr(i,{minFilter:Ji,generateMipmaps:t,type:Vn,colorSpace:Js,depthBuffer:e})}function Ns(i,t,e){return new $n({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Pe,blending:Yi,depthTest:!1,depthWrite:!1})}function du(i){return Ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(i){return Ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v0=256,pu=256,M0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),v0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(s),pu),M0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S0(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ei={basic:{uniforms:fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:fn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:fn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:fn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:fn([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:fn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:fn([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:fn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:fn([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:fn([Vt.common,Vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:fn([Vt.lights,Vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ei.physical={uniforms:fn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var ko={r:0,b:0,g:0},b0=new ge,Nu=new ue;Nu.set(-1,0,0,0,1,0,0,0,1);function T0(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function M(B){let A=B.isScene===!0?B.background:null;if(A&&A.isTexture){let _=A.mapping;(_===mi||_===Di||_===yr||_===vr)&&B.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(B):A=t.get(A)}return A}function p(B){let A=B.background,_=f.get(B);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(B,_));let w=B.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==w){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;m===null&&(m=new _c(i)),_.renderTarget=m.fromTexture(A,w,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(B){let A=!1,_=M(B);_===null?I(a,o):_&&_.isColor&&(I(_,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(B,A){let _=M(A);_&&_.isCubeTexture?(c===void 0&&(c=new pe(new de(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Qi(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,k,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=ve.getTransfer(_.colorSpace)!==Ae,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pe(new sn(2,2),new $n({name:"BackgroundMaterial",uniforms:Qi(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ve.getTransfer(_.colorSpace)!==Ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null))}function I(B,A){B.getRGB(ko,uc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,A,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(B,A=1){a.set(B),o=A,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(B){o=B,I(a,o)},render:g,addToRenderList:S,dispose:C}}function w0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(V,j,J,$,X){let at=!1,it=u(V,$,J,j);r!==it&&(r=it,c(r.object)),at=f(V,$,J,X),at&&m(V,$,J,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,C(V,j,J,$),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function u(V,j,J,$){let X=$.wireframe===!0,at=n[j.id];at===void 0&&(at={},n[j.id]=at);let it=V.isInstancedMesh===!0?V.id:0,gt=at[it];gt===void 0&&(gt={},at[it]=gt);let ct=gt[J.id];ct===void 0&&(ct={},gt[J.id]=ct);let ft=ct[X];return ft===void 0&&(ft=d(l()),ct[X]=ft),ft}function d(V){let j=[],J=[],$=[];for(let X=0;X<e;X++)j[X]=0,J[X]=0,$[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:J,attributeDivisors:$,object:V,attributes:{},index:null}}function f(V,j,J,$){let X=r.attributes,at=j.attributes,it=0,gt=J.getAttributes();for(let ct in gt)if(gt[ct].location>=0){let Pt=X[ct],It=at[ct];if(It===void 0&&(ct==="instanceMatrix"&&V.instanceMatrix&&(It=V.instanceMatrix),ct==="instanceColor"&&V.instanceColor&&(It=V.instanceColor)),Pt===void 0||Pt.attribute!==It||It&&Pt.data!==It.data)return!0;it++}return r.attributesNum!==it||r.index!==$}function m(V,j,J,$){let X={},at=j.attributes,it=0,gt=J.getAttributes();for(let ct in gt)if(gt[ct].location>=0){let Pt=at[ct];Pt===void 0&&(ct==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),ct==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor));let It={};It.attribute=Pt,Pt&&Pt.data&&(It.data=Pt.data),X[ct]=It,it++}r.attributes=X,r.attributesNum=it,r.index=$}function M(){let V=r.newAttributes;for(let j=0,J=V.length;j<J;j++)V[j]=0}function p(V){g(V,0)}function g(V,j){let J=r.newAttributes,$=r.enabledAttributes,X=r.attributeDivisors;J[V]=1,$[V]===0&&(i.enableVertexAttribArray(V),$[V]=1),X[V]!==j&&(i.vertexAttribDivisor(V,j),X[V]=j)}function S(){let V=r.newAttributes,j=r.enabledAttributes;for(let J=0,$=j.length;J<$;J++)j[J]!==V[J]&&(i.disableVertexAttribArray(J),j[J]=0)}function I(V,j,J,$,X,at,it){it===!0?i.vertexAttribIPointer(V,j,J,X,at):i.vertexAttribPointer(V,j,J,$,X,at)}function C(V,j,J,$){M();let X=$.attributes,at=J.getAttributes(),it=j.defaultAttributeValues;for(let gt in at){let ct=at[gt];if(ct.location>=0){let ft=X[gt];if(ft===void 0&&(gt==="instanceMatrix"&&V.instanceMatrix&&(ft=V.instanceMatrix),gt==="instanceColor"&&V.instanceColor&&(ft=V.instanceColor)),ft!==void 0){let Pt=ft.normalized,It=ft.itemSize,Ot=t.get(ft);if(Ot===void 0)continue;let pt=Ot.buffer,St=Ot.type,Et=Ot.bytesPerElement,Ut=St===i.INT||St===i.UNSIGNED_INT||ft.gpuType===to;if(ft.isInterleavedBufferAttribute){let wt=ft.data,Dt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,$t=ft.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Gt=0;Gt<ct.locationSize;Gt++)g(ct.location+Gt,wt.meshPerAttribute);V.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Gt=0;Gt<ct.locationSize;Gt++)p(ct.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Gt=0;Gt<ct.locationSize;Gt++)I(ct.location+Gt,It/ct.locationSize,St,Pt,Dt*Et,($t+It/ct.locationSize*Gt)*Et,Ut)}else{if(ft.isInstancedBufferAttribute){for(let wt=0;wt<ct.locationSize;wt++)g(ct.location+wt,ft.meshPerAttribute);V.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let wt=0;wt<ct.locationSize;wt++)p(ct.location+wt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let wt=0;wt<ct.locationSize;wt++)I(ct.location+wt,It/ct.locationSize,St,Pt,It*Et,It/ct.locationSize*wt*Et,Ut)}}else if(it!==void 0){let Pt=it[gt];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(ct.location,Pt);break;case 3:i.vertexAttrib3fv(ct.location,Pt);break;case 4:i.vertexAttrib4fv(ct.location,Pt);break;default:i.vertexAttrib1fv(ct.location,Pt)}}}}S()}function B(){k();for(let V in n){let j=n[V];for(let J in j){let $=j[J];for(let X in $){let at=$[X];for(let it in at)h(at[it].object),delete at[it];delete $[X]}}delete n[V]}}function A(V){if(n[V.id]===void 0)return;let j=n[V.id];for(let J in j){let $=j[J];for(let X in $){let at=$[X];for(let it in at)h(at[it].object),delete at[it];delete $[X]}}delete n[V.id]}function _(V){for(let j in n){let J=n[j];for(let $ in J){let X=J[$];if(X[V.id]===void 0)continue;let at=X[V.id];for(let it in at)h(at[it].object),delete at[it];delete X[V.id]}}}function w(V){for(let j in n){let J=n[j],$=V.isInstancedMesh===!0?V.id:0,X=J[$];if(X!==void 0){for(let at in X){let it=X[at];for(let gt in it)h(it[gt].object),delete it[gt];delete X[at]}delete J[$],Object.keys(J).length===0&&delete n[j]}}}function k(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function E0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Rn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==an&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:C,maxSamples:B,samples:A}}function C0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,I=S*4,C=g.clippingState||null;l.value=C,C=h(m,d,I,f);for(let B=0;B!==I;++B)C[B]=e[B];g.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,m!==!0||p===null){let g=f+M*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let I=0,C=f;I!==M;++I,C+=4)a.copy(u[I]).applyMatrix4(S,o),a.normal.toArray(p,C),p[C+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var mu=256,R0=3,P0=20,Uu=256,Fu=16,I0=3,L0=new W,D0=new Jt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=L0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(D0));let p=new Cs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,Ar(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-R0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=N0(),this._integrationMaterial=U0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-I0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function N0(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function U0(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function F0(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function O0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yr||f===vr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new Pr(m.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===yr||f===vr,M=f===mi||f===Di;if(m||M){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ho(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return m&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Ho(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===yr?d.mapping=mi:f===vr&&(d.mapping=Di),d}function l(d){let f=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function k0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function u(m){let M=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=M!==null?M.count:p.count-1,I=p.count>=65535?ws:Ts,C=new I(Math.ceil(S/3)*6,1),B=C.array;if(M!==null){let _=M.array;g=M.version;for(let w=0,k=0;w<S;w+=3){let E=_[w+0],V=_[w+1],j=_[w+2];B[k++]=E,B[k++]=V,B[k++]=V,B[k++]=j,B[k++]=j,B[k++]=E}}else{g=p.version;for(let _=0,w=0;_<S;_+=3){let k=_+0,E=_+1,V=_+2;B[w++]=k,B[w++]=E,B[w++]=E,B[w++]=V,B[w++]=V,B[w++]=k}}C.version=g;let A=r.get(m);A&&t.remove(A),r.set(m,C)}function d(m){let M=r.get(m);if(M){let p=m.index;p!==null&&M.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function z0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let k=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;f===!0&&(I=1),m===!0&&(I=2),M===!0&&(I=3);let C=o.attributes.position.count*I,B=1;C>t.maxTextureSize&&(B=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let A=new Float32Array(C*B*4*u),_=new Qs(A,C,B,u);_.type=an,_.needsUpdate=!0;let w=I*4;for(let E=0;E<u;E++){let V=p[E],j=g[E],J=S[E],$=C*B*4*E;for(let X=0;X<V.count;X++){let at=X*w;f===!0&&(s.fromBufferAttribute(V,X),A[$+at+0]=s.x,A[$+at+1]=s.y,A[$+at+2]=s.z,A[$+at+3]=0),m===!0&&(s.fromBufferAttribute(j,X),A[$+at+4]=s.x,A[$+at+5]=s.y,A[$+at+6]=s.z,A[$+at+7]=0),M===!0&&(s.fromBufferAttribute(J,X),A[$+at+8]=s.x,A[$+at+9]=s.y,A[$+at+10]=s.z,A[$+at+11]=J.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Rt(C,B)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function H0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var W0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function X0(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,u),f=new gr(-1,1,1,-1,0,1),m=null,M=null,p=!1,g,S=null,I=[],C=!1,B=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let w=0;w<I.length;w++){let k=I[w];k.setSize&&k.setSize(A,_)}},this.setEffects=function(A){I=A,C=I.length>0&&I[0].isRenderPass===!0;let _=a.width,w=a.height;I.length>0&&o===null&&(o=new En(_,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new En(_,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&I.some(E=>E.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new di(_,w),r===!0&&(c.format=Qn,c.type=$i)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let E=0;E<I.length;E++){let V=I[E];V.setSize&&V.setSize(_,w),k&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(A,_){if(p||A.toneMapping===jn&&I.length===0)return!1;if(S=_,_!==null){let w=_.width,k=_.height;(a.width!==w||a.height!==k)&&this.setSize(w,k)}return C===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=jn,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=g,p=!0;let _=performance.now(),w=(_-B)/1e3;B=_;let k=a,E=o;for(let V=0;V<I.length;V++){let j=I[V];j.enabled!==!1&&(j.render(A,E,k,w),j.needsSwap!==!1&&(k=E,E=E===o?l:o))}if(m!==A.outputColorSpace||M!==A.toneMapping){m=A.outputColorSpace,M=A.toneMapping,u.defines={},ve.getTransfer(m)===Ae&&(u.defines.SRGB_TRANSFER="");let V=W0[M];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(S),A.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ou=new _n,Bu=new di(1,1),ku=new nr(1),zu=new Qs,Gu=new Aa,Vu=new er,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function J0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),$e(e,n)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),$e(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),$e(e,n)}}function Q0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,e.setTexture2D(t||r,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,e.setTextureCube(t||r,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return K0;case 35674:return J0;case 35675:return $0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){let e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){let e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){let e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){let e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _g(i,t){let e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){let e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yg(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function bg(i,t){i.uniform1uiv(this.addr,t)}function Tg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function Ig(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(e,c===void 0?new xc(o,i,t):new yc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Mu(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Lg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dg=37297,Ng=0;function Ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new ue;function Fg(i){ve._getMatrix(bu,ve.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(t),o)}else return r}function Og(i,t){let e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function kg(i,t){let e=Bg[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new W;function zg(){ve.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Wg,Xg)}function Xg(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(qg,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Zg={[xr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Kg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[Di]:"ENVMAP_MODE_REFRACTION"};function $g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jg={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function Qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jg[i.combine]||"ENVMAP_BLENDING_NONE"}function t_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Kg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$g(e),u=Qg(e),d=Gg(e),f=Vg(r),m=s.createProgram(),M,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(M=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?_e.tonemapping_pars_fragment:"",e.toneMapping!==jn?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=wu(a,e),a=Eu(a,e),o=Mc(o),o=wu(o,e),o=Eu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+M+a,I=g+p+o,C=Su(s,s.VERTEX_SHADER,S),B=Su(s,s.FRAGMENT_SHADER,I);s.attachShader(m,C),s.attachShader(m,B),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(E){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",j=s.getShaderInfoLog(C)||"",J=s.getShaderInfoLog(B)||"",$=V.trim(),X=j.trim(),at=J.trim(),it=!0,gt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,B);else{let ct=Tu(s,C,"vertex"),ft=Tu(s,B,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+ct+`
`+ft)}else $!==""?ae("WebGLProgram: Program Info Log:",$):(X===""||at==="")&&(gt=!1);gt&&(E.diagnostics={runnable:it,programLog:$,vertexShader:{log:X,prefix:M},fragmentShader:{log:at,prefix:p}})}s.deleteShader(C),s.deleteShader(B),_=new Ds(s,m),w=Hg(s,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(m,Dg)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=B,this}var e_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}};function n_(i){return i===Ni||i===wr||i===Er}function i_(i,t,e,n,s,r){let a=new Ms,o=new Sc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,k,E,V,j){let J=E.fog,$=V.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,at=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||X,at),gt=d[_.type],ct=n.precision;_.precision!==null&&(ct=n.getMaxPrecision(_.precision),ct!==_.precision&&ae("WebGLProgram.getParameters:",_.precision,"not supported, using",ct,"instead."));let ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pt=ft!==void 0?ft.length:0,It=0;$.morphAttributes.position!==void 0&&(It=1),$.morphAttributes.normal!==void 0&&(It=2),$.morphAttributes.color!==void 0&&(It=3);let Ot,pt,St,Et;if(gt){let U=ei[gt];Ot=U.vertexShader,pt=U.fragmentShader}else{Ot=_.vertexShader,pt=_.fragmentShader;let U=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,U,st),St=U.id,Et=st.id}let Ut=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Dt=V.isInstancedMesh===!0,$t=V.isBatchedMesh===!0,Gt=!!_.map,Ht=!!_.matcap,ee=!!it,ut=ee&&it.isPMREMTexture===!0,yt=!!_.aoMap,Mt=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,Ft=!!_.displacementMap,Lt=!!_.emissiveMap,ie=!!_.metalnessMap,Xt=!!_.roughnessMap,zt=_.anisotropy>0,Z=_.clearcoat>0,le=_.diffuseRoughness>0,Zt=_.dispersion>0,ne=_.retroreflectivity>0,Ct=_.iridescence>0,he=_.sheen>0,Kt=_.transmission>0,Wt=zt&&!!_.anisotropyMap,D=Z&&!!_.clearcoatMap,x=Z&&!!_.clearcoatNormalMap,q=Z&&!!_.clearcoatRoughnessMap,lt=le&&!!_.diffuseRoughnessMap,N=Ct&&!!_.iridescenceMap,nt=Ct&&!!_.iridescenceThicknessMap,et=he&&!!_.sheenColorMap,T=he&&!!_.sheenRoughnessMap,P=!!_.specularMap,H=!!_.specularColorMap,R=!!_.specularIntensityMap,y=Kt&&!!_.transmissionMap,v=Kt&&!!_.thicknessMap,G=!!_.gradientMap,O=!!_.alphaMap,K=_.alphaTest>0,ot=!!_.alphaHash,vt=!!_.extensions,F=jn;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(F=i.toneMapping);let z=ut?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,Q={shaderID:gt,shaderType:_.type,shaderName:_.name,vertexShader:Ot,fragmentShader:pt,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ct,batching:$t,batchingColor:$t&&V._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&V.instanceColor!==null,instancingMorph:Dt&&V.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:Ht,envMap:ee,envMapMode:ee&&it.mapping,envMapPMREM:ut,envMapMaxLod:ut?z.length-1:null,envMapSize:ut?z[0].width:null,aoMap:yt,lightMap:Mt,bumpMap:At,normalMap:bt,displacementMap:Ft,emissiveMap:Lt,normalMapObjectSpace:bt&&_.normalMapType===Wh,normalMapTangentSpace:bt&&_.normalMapType===Oo,packedNormalMap:bt&&_.normalMapType===Oo&&n_(_.normalMap.format),metalnessMap:ie,roughnessMap:Xt,anisotropy:zt,anisotropyMap:Wt,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:x,clearcoatRoughnessMap:q,diffuseRoughness:le,diffuseRoughnessMap:lt,dispersion:Zt,retroreflection:ne,iridescence:Ct,iridescenceMap:N,iridescenceThicknessMap:nt,sheen:he,sheenColorMap:et,sheenRoughnessMap:T,specularMap:P,specularColorMap:H,specularIntensityMap:R,transmission:Kt,transmissionMap:y,thicknessMap:v,gradientMap:G,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:O,alphaTest:K,alphaHash:ot,combine:_.combine,mapUv:Gt&&f(_.map.channel),aoMapUv:yt&&f(_.aoMap.channel),lightMapUv:Mt&&f(_.lightMap.channel),bumpMapUv:At&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:Ft&&f(_.displacementMap.channel),emissiveMapUv:Lt&&f(_.emissiveMap.channel),metalnessMapUv:ie&&f(_.metalnessMap.channel),roughnessMapUv:Xt&&f(_.roughnessMap.channel),anisotropyMapUv:Wt&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:N&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:et&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:T&&f(_.sheenRoughnessMap.channel),specularMapUv:P&&f(_.specularMap.channel),specularColorMapUv:H&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:y&&f(_.transmissionMap.channel),thicknessMapUv:v&&f(_.thicknessMap.channel),alphaMapUv:O&&f(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(bt||zt),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(Gt||O),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:It,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(U=>U.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:F,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===Pe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function M(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)w.push(k),w.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let w=d[_.type],k;if(w){let E=ei[w];k=cu.clone(E.uniforms)}else k=_.uniforms;return k}function I(_,w){let k=h.get(w);return k!==void 0?++k.usedTimes:(k=new t_(i,w,_,s),c.push(k),h.set(w,k)),k}function C(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function B(_){o.remove(_)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:S,acquireProgram:I,releaseProgram:C,releaseShaderCache:B,programs:c,dispose:A}}function s_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,M,p,g){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:g},i[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=a(d),S.groupOrder=M,S.renderOrder=d.renderOrder,S.z=p,S.group=g),t++,S}function l(d,f,m,M,p,g,S){S.reversedDepth===!0&&(p=-p);let I=o(d,f,m,M,p,g);m.transmission>0?n.push(I):m.transparent===!0?s.push(I):e.push(I)}function c(d,f,m,M,p,g){let S=o(d,f,m,M,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||r_),n.length>1&&n.sort(f||Ru),s.length>1&&s.sort(f||Ru)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function a_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Jt};break;case"SpotLight":e={position:new W,direction:new W,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var c_=0;function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u_(i){let t=new o_,e=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0,f=0,m=0,M=0,p=0,g=0,S=0,I=0,C=0,B=0,A=0,_=0,w=0,k=0;c.sort(h_);for(let V=0,j=c.length;V<j;V++){let J=c[V],$=J.color,X=J.intensity,at=J.distance,it=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===Ni?it=J.shadow.map.texture:it=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)h+=$.r*X,u+=$.g*X,d+=$.b*X;else if(J.isSunLight){let gt=t.get(J);if(gt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let ct=J.shadow,ft=e.get(J);ft.shadowIntensity=ct.intensity,ft.shadowBias=ct.bias,ft.shadowNormalBias=ct.normalBias,ft.shadowRadius=ct.radius,ft.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[m]=ft,n.sunShadowMap[m]=it;let Pt=ct.getViewportCount();for(let It=0;It<Pt;It++)n.sunShadowMatrix[M+It]=ct.getMatrix(It),n.sunShadowCascade[M+It]=ct._cascadeData[It];M+=Pt,m++}n.sun[f]=gt,f++}else if(J.isDirectionalLight){let gt=t.get(J);if(gt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let ct=J.shadow,ft=e.get(J);ft.shadowIntensity=ct.intensity,ft.shadowBias=ct.bias,ft.shadowNormalBias=ct.normalBias,ft.shadowRadius=ct.radius,ft.shadowMapSize=ct.mapSize,n.directionalShadow[p]=ft,n.directionalShadowMap[p]=it,n.directionalShadowMatrix[p]=J.shadow.matrix,B++}n.directional[p]=gt,p++}else if(J.isSpotLight){let gt=t.get(J);gt.position.setFromMatrixPosition(J.matrixWorld),gt.color.copy($).multiplyScalar(X),gt.distance=at,gt.coneCos=Math.cos(J.angle),gt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),gt.decay=J.decay,n.spot[S]=gt;let ct=J.shadow;if(J.map&&(n.spotLightMap[w]=J.map,w++,ct.updateMatrices(J),J.castShadow&&k++),n.spotLightMatrix[S]=ct.matrix,J.castShadow){let ft=e.get(J);ft.shadowIntensity=ct.intensity,ft.shadowBias=ct.bias,ft.shadowNormalBias=ct.normalBias,ft.shadowRadius=ct.radius,ft.shadowMapSize=ct.mapSize,n.spotShadow[S]=ft,n.spotShadowMap[S]=it,_++}S++}else if(J.isRectAreaLight){let gt=t.get(J);gt.color.copy($).multiplyScalar(X),gt.halfWidth.set(J.width*.5,0,0),gt.halfHeight.set(0,J.height*.5,0),n.rectArea[I]=gt,I++}else if(J.isPointLight){let gt=t.get(J);if(gt.color.copy(J.color).multiplyScalar(J.intensity),gt.distance=J.distance,gt.decay=J.decay,J.castShadow){let ct=J.shadow,ft=e.get(J);ft.shadowIntensity=ct.intensity,ft.shadowBias=ct.bias,ft.shadowNormalBias=ct.normalBias,ft.shadowRadius=ct.radius,ft.shadowMapSize=ct.mapSize,ft.shadowCameraNear=ct.camera.near,ft.shadowCameraFar=ct.camera.far,n.pointShadow[g]=ft,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=J.shadow.matrix,A++}n.point[g]=gt,g++}else if(J.isHemisphereLight){let gt=t.get(J);gt.skyColor.copy(J.color).multiplyScalar(X),gt.groundColor.copy(J.groundColor).multiplyScalar(X),n.hemi[C]=gt,C++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==S||E.rectAreaLength!==I||E.hemiLength!==C||E.numSunShadows!==m||E.numDirectionalShadows!==B||E.numPointShadows!==A||E.numSpotShadows!==_||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=I,n.point.length=g,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,E.sunLength=f,E.directionalLength=p,E.pointLength=g,E.spotLength=S,E.rectAreaLength=I,E.hemiLength=C,E.numSunShadows=m,E.numDirectionalShadows=B,E.numPointShadows=A,E.numSpotShadows=_,E.numSpotMaps=w,n.version=c_++)}function l(c,h){let u=0,d=0,f=0,m=0,M=0,p=0,g=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let C=c[S];if(C.isSunLight){let B=n.sun[u];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),u++}else if(C.isDirectionalLight){let B=n.directional[d];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),d++}else if(C.isSpotLight){let B=n.spot[m];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),m++}else if(C.isRectAreaLight){let B=n.rectArea[M];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),M++}else if(C.isPointLight){let B=n.point[f];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){let B=n.hemi[p];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new u_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`,m_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],g_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Lu=new ge,Cr=new W,gc=new W;function __(i,t,e){let n=new bi,s=new Rt,r=new Rt,a=new Re,o=new ka,l=new za,c={},h=e.maxTextureSize,u={[Li]:Pe,[Pe]:Li,[Ye]:Ye},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new pe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let g=this.type;this.render=function(A,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Mh&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let k=i.getRenderTarget(),E=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Yi),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let J=g!==this.type;J&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(X=>X.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,X=A.length;$<X;$++){let at=A[$],it=at.shadow;if(it===void 0){ae("WebGLShadowMap:",at,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let gt=it.getFrameExtents();s.multiply(gt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,it.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(it.camera._reversedDepth=ct,it.map===null||J===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===Ps){if(at.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new En(s.x,s.y,{format:Ni,type:Vn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),it.map.texture.name=at.name+".shadowMap",it.map.depthTexture=new di(s.x,s.y,an),it.map.depthTexture.name=at.name+".shadowMapDepth",it.map.depthTexture.format=Jn,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=ke,it.map.depthTexture.magFilter=ke}else at.isPointLight?(it.map=new Pr(s.x),it.map.depthTexture=new nr(s.x,Gn)):(it.map=new En(s.x,s.y),it.map.depthTexture=new di(s.x,s.y,Gn)),it.map.depthTexture.name=at.name+".shadowMap",it.map.depthTexture.format=Jn,this.type===xr?(it.map.depthTexture.compareFunction=ct?sc:ic,it.map.depthTexture.minFilter=gn,it.map.depthTexture.magFilter=gn):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=ke,it.map.depthTexture.magFilter=ke);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==s.x||it.map.height!==s.y)&&it.map.setSize(s.x,s.y);let ft=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();at.isPointLight!==!0&&it.updateMatrices(at,w);let Pt=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:w.layers;for(let It=0;It<ft;It++){let Ot=it.getCamera(It);if(at.isPointLight){let pt=it.camera,St=it.matrix,Et=at.distance||pt.far;Et!==pt.far&&(pt.far=Et,pt.updateProjectionMatrix()),Cr.setFromMatrixPosition(at.matrixWorld),pt.position.copy(Cr),gc.copy(pt.position),gc.add(m_[It]),pt.up.copy(g_[It]),pt.lookAt(gc),pt.updateMatrixWorld(),St.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Lu.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),it._frustum.setFromProjectionMatrix(Lu,pt.coordinateSystem,pt.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)i.setRenderTarget(it.map,It),i.clear();else{It===0&&(i.setRenderTarget(it.map),i.clear());let pt=it.getViewport(It);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),j.viewport(a)}n=it.getFrustum(It),C(_,w,Ot,at,Pt,this.type)}it.isPointLightShadow!==!0&&this.type===Ps&&S(it,w),it.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(k,E,V)};function S(A,_){let w=t.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(s.x,s.y,{format:Ni,type:Vn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,w,f,M,null)}function I(A,_,w,k){let E=null,V=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(V!==void 0)E=V;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let j=E.uuid,J=_.uuid,$=c[j];$===void 0&&($={},c[j]=$);let X=$[J];X===void 0&&(X=E.clone(),$[J]=X,_.addEventListener("dispose",B)),E=X}if(E.visible=_.visible,E.wireframe=_.wireframe,k===Ps?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let j=i.properties.get(E);j.light=w}return E}function C(A,_,w,k,E,V){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&V===Ps)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let $=t.update(A),X=A.material;if(Array.isArray(X)){let at=$.groups;for(let it=0,gt=at.length;it<gt;it++){let ct=at[it],ft=X[ct.materialIndex];if(ft&&ft.visible){let Pt=I(A,ft,k,V);A.onBeforeShadow(i,A,_,w,$,Pt,ct),i.renderBufferDirect(w,null,$,Pt,A,ct),A.onAfterShadow(i,A,_,w,$,Pt,ct)}}}else if(X.visible){let at=I(A,X,k,V);A.onBeforeShadow(i,A,_,w,$,at,null),i.renderBufferDirect(w,null,$,at,A,null),A.onAfterShadow(i,A,_,w,$,at,null)}}let J=A.children;for(let $=0,X=J.length;$<X;$++)C(J[$],_,w,k,E,V)}function B(A){A.target.removeEventListener("dispose",B);for(let w in c){let k=c[w],E=A.target.uuid;E in k&&(k[E].dispose(),delete k[E])}}}function x_(i,t){function e(){let y=!1,v=new Re,G=null,O=new Re(0,0,0,0);return{setMask:function(K){G!==K&&!y&&(i.colorMask(K,K,K,K),G=K)},setLocked:function(K){y=K},setClear:function(K,ot,vt,F,z){z===!0&&(K*=F,ot*=F,vt*=F),v.set(K,ot,vt,F),O.equals(v)===!1&&(i.clearColor(K,ot,vt,F),O.copy(v))},reset:function(){y=!1,G=null,O.set(-1,0,0,0)}}}function n(){let y=!1,v=!1,G=null,O=null,K=null;return{setReversed:function(ot){if(v!==ot){let vt=t.get("EXT_clip_control");ot?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),v=ot;let F=K;K=null,this.setClear(F)}},getReversed:function(){return v},setTest:function(ot){ot?wt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(ot){G!==ot&&!y&&(i.depthMask(ot),G=ot)},setFunc:function(ot){if(v&&(ot=eu[ot]),O!==ot){switch(ot){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=ot}},setLocked:function(ot){y=ot},setClear:function(ot){K!==ot&&(K=ot,v&&(ot=1-ot),i.clearDepth(ot))},reset:function(){y=!1,G=null,O=null,K=null,v=!1}}}function s(){let y=!1,v=null,G=null,O=null,K=null,ot=null,vt=null,F=null,z=null;return{setTest:function(Q){y||(Q?wt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Q){v!==Q&&!y&&(i.stencilMask(Q),v=Q)},setFunc:function(Q,U,st){(G!==Q||O!==U||K!==st)&&(i.stencilFunc(Q,U,st),G=Q,O=U,K=st)},setOp:function(Q,U,st){(ot!==Q||vt!==U||F!==st)&&(i.stencilOp(Q,U,st),ot=Q,vt=U,F=st)},setLocked:function(Q){y=Q},setClear:function(Q){z!==Q&&(i.clearStencil(Q),z=Q)},reset:function(){y=!1,v=null,G=null,O=null,K=null,ot=null,vt=null,F=null,z=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],M=null,p=!1,g=null,S=null,I=null,C=null,B=null,A=null,_=null,w=new Jt(0,0,0),k=0,E=!1,V=null,j=null,J=null,$=null,X=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,gt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),it=gt>=1):ct.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),it=gt>=2);let ft=null,Pt={},It=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),pt=new Re().fromArray(It),St=new Re().fromArray(Ot);function Et(y,v,G,O){let K=new Uint8Array(4),ot=i.createTexture();i.bindTexture(y,ot),i.texParameteri(y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<G;vt++)y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?i.texImage3D(v,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(v+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return ot}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(gs),bt(!1),Ft(Fl),wt(i.CULL_FACE),Mt(Yi);function wt(y){h[y]!==!0&&(i.enable(y),h[y]=!0)}function Dt(y){h[y]!==!1&&(i.disable(y),h[y]=!1)}function $t(y,v){return y===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===v&&d[i.READ_FRAMEBUFFER]===v?!1:(i.bindFramebuffer(i.FRAMEBUFFER,v),d[i.DRAW_FRAMEBUFFER]=v,d[i.READ_FRAMEBUFFER]=v,!0):d[y]===v?!1:(i.bindFramebuffer(y,v),d[y]=v,!0)}function Gt(y){return y===i.FRAMEBUFFER&&(y=i.DRAW_FRAMEBUFFER),d[y]||null}function Ht(y,v){let G=m,O=!1;if(y){G=f.get(v),G===void 0&&(G=[],f.set(v,G));let K=y.textures;if(G.length!==K.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,vt=K.length;ot<vt;ot++)G[ot]=i.COLOR_ATTACHMENT0+ot;G.length=K.length,O=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,O=!0);O&&i.drawBuffers(G)}function ee(y){return M!==y?(i.useProgram(y),M=y,!0):!1}let ut={[Ki]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ut[wh]=i.MIN,ut[Eh]=i.MAX;let yt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(y,v,G,O,K,ot,vt,F,z,Q){if(y===Yi){p===!0&&(Dt(i.BLEND),p=!1);return}if(p===!1&&(wt(i.BLEND),p=!0),y!==Sh){if(y!==g||Q!==E){if((S!==Ki||B!==Ki)&&(i.blendEquation(i.FUNC_ADD),S=Ki,B=Ki),Q)switch(y){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",y);break}else switch(y){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",y);break}I=null,C=null,A=null,_=null,w.set(0,0,0),k=0,g=y,E=Q}return}K=K||v,ot=ot||G,vt=vt||O,(v!==S||K!==B)&&(i.blendEquationSeparate(ut[v],ut[K]),S=v,B=K),(G!==I||O!==C||ot!==A||vt!==_)&&(i.blendFuncSeparate(yt[G],yt[O],yt[ot],yt[vt]),I=G,C=O,A=ot,_=vt),(F.equals(w)===!1||z!==k)&&(i.blendColor(F.r,F.g,F.b,z),w.copy(F),k=z),g=y,E=!1}function At(y,v){y.side===Ye?Dt(i.CULL_FACE):wt(i.CULL_FACE);let G=y.side===Pe;v&&(G=!G),bt(G),y.blending===Is&&y.transparent===!1?Mt(Yi):Mt(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),a.setFunc(y.depthFunc),a.setTest(y.depthTest),a.setMask(y.depthWrite),r.setMask(y.colorWrite);let O=y.stencilWrite;o.setTest(O),O&&(o.setMask(y.stencilWriteMask),o.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),o.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),ie(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(y){V!==y&&(y?i.frontFace(i.CW):i.frontFace(i.CCW),V=y)}function Ft(y){y!==yh?(wt(i.CULL_FACE),y!==j&&(y===Fl?i.cullFace(i.BACK):y===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),j=y}function Lt(y){y!==J&&(it&&i.lineWidth(y),J=y)}function ie(y,v,G){y?(wt(i.POLYGON_OFFSET_FILL),($!==v||X!==G)&&($=v,X=G,a.getReversed()&&(v=-v,G=-G),i.polygonOffset(v,G))):Dt(i.POLYGON_OFFSET_FILL)}function Xt(y){y?wt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function zt(y){y===void 0&&(y=i.TEXTURE0+at-1),ft!==y&&(i.activeTexture(y),ft=y)}function Z(y,v,G){G===void 0&&(ft===null?G=i.TEXTURE0+at-1:G=ft);let O=Pt[G];O===void 0&&(O={type:void 0,texture:void 0},Pt[G]=O),(O.type!==y||O.texture!==v)&&(ft!==G&&(i.activeTexture(G),ft=G),i.bindTexture(y,v||Ut[y]),O.type=y,O.texture=v)}function le(){let y=Pt[ft];y!==void 0&&y.type!==void 0&&(i.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(y){oe("WebGLState:",y)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(y){oe("WebGLState:",y)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(y){oe("WebGLState:",y)}}function he(){try{i.texSubImage3D(...arguments)}catch(y){oe("WebGLState:",y)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(y){oe("WebGLState:",y)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(y){oe("WebGLState:",y)}}function D(){try{i.texStorage2D(...arguments)}catch(y){oe("WebGLState:",y)}}function x(){try{i.texStorage3D(...arguments)}catch(y){oe("WebGLState:",y)}}function q(){try{i.texImage2D(...arguments)}catch(y){oe("WebGLState:",y)}}function lt(){try{i.texImage3D(...arguments)}catch(y){oe("WebGLState:",y)}}function N(y){return u[y]!==void 0?u[y]:i.getParameter(y)}function nt(y,v){u[y]!==v&&(i.pixelStorei(y,v),u[y]=v)}function et(y){pt.equals(y)===!1&&(i.scissor(y.x,y.y,y.z,y.w),pt.copy(y))}function T(y){St.equals(y)===!1&&(i.viewport(y.x,y.y,y.z,y.w),St.copy(y))}function P(y,v){let G=c.get(v);G===void 0&&(G=new WeakMap,c.set(v,G));let O=G.get(y);O===void 0&&(O=i.getUniformBlockIndex(v,y.name),i.uniformBlockBinding(v,O,O),G.set(y,O))}function H(y,v,G){let K=c.get(v).get(y);l[K]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,K,G),l[K]=G)}function R(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ft=null,Pt={},d={},l={},f=new WeakMap,m=[],M=null,p=!1,g=null,S=null,I=null,C=null,B=null,A=null,_=null,w=new Jt(0,0,0),k=0,E=!1,V=null,j=null,J=null,$=null,X=null,pt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Dt,bindFramebuffer:$t,getBoundFramebuffer:Gt,drawBuffers:Ht,useProgram:ee,setBlending:Mt,setMaterial:At,setFlipSided:bt,setCullFace:Ft,setLineWidth:Lt,setPolygonOffset:ie,setScissorTest:Xt,activeTexture:zt,bindTexture:Z,unbindTexture:le,compressedTexImage2D:Zt,compressedTexImage3D:ne,texImage2D:q,texImage3D:lt,pixelStorei:nt,getParameter:N,updateUBOMapping:P,uniformBlockBinding:H,texStorage2D:D,texStorage3D:x,texSubImage2D:Ct,texSubImage3D:he,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Wt,scissor:et,viewport:T,reset:R}}function y_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,M=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,x){return p?new OffscreenCanvas(D,x):js("canvas")}function S(D,x,q){let lt=1,N=Wt(D);if((N.width>q||N.height>q)&&(lt=q/Math.max(N.width,N.height)),lt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let nt=Math.floor(lt*N.width),et=Math.floor(lt*N.height);d===void 0&&(d=g(nt,et));let T=x?g(nt,et):d;return T.width=nt,T.height=et,T.getContext("2d").drawImage(D,0,0,nt,et),ae("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+nt+"x"+et+")."),T}else return"data"in D&&ae("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),D;return D}function I(D){return D.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function C(D){i.generateMipmap(D)}function B(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(D,x,q,lt,N,nt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let et;lt&&(et=t.get("EXT_texture_norm16"),et||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let T=x;if(x===i.RED&&(q===i.FLOAT&&(T=i.R32F),q===i.HALF_FLOAT&&(T=i.R16F),q===i.UNSIGNED_BYTE&&(T=i.R8),q===i.UNSIGNED_SHORT&&et&&(T=et.R16_EXT),q===i.SHORT&&et&&(T=et.R16_SNORM_EXT)),x===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.R8UI),q===i.UNSIGNED_SHORT&&(T=i.R16UI),q===i.UNSIGNED_INT&&(T=i.R32UI),q===i.BYTE&&(T=i.R8I),q===i.SHORT&&(T=i.R16I),q===i.INT&&(T=i.R32I)),x===i.RG&&(q===i.FLOAT&&(T=i.RG32F),q===i.HALF_FLOAT&&(T=i.RG16F),q===i.UNSIGNED_BYTE&&(T=i.RG8),q===i.UNSIGNED_SHORT&&et&&(T=et.RG16_EXT),q===i.SHORT&&et&&(T=et.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RG8UI),q===i.UNSIGNED_SHORT&&(T=i.RG16UI),q===i.UNSIGNED_INT&&(T=i.RG32UI),q===i.BYTE&&(T=i.RG8I),q===i.SHORT&&(T=i.RG16I),q===i.INT&&(T=i.RG32I)),x===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RGB8UI),q===i.UNSIGNED_SHORT&&(T=i.RGB16UI),q===i.UNSIGNED_INT&&(T=i.RGB32UI),q===i.BYTE&&(T=i.RGB8I),q===i.SHORT&&(T=i.RGB16I),q===i.INT&&(T=i.RGB32I)),x===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(T=i.RGBA16UI),q===i.UNSIGNED_INT&&(T=i.RGBA32UI),q===i.BYTE&&(T=i.RGBA8I),q===i.SHORT&&(T=i.RGBA16I),q===i.INT&&(T=i.RGBA32I)),x===i.RGB&&(q===i.UNSIGNED_SHORT&&et&&(T=et.RGB16_EXT),q===i.SHORT&&et&&(T=et.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(T=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(T=i.R11F_G11F_B10F)),x===i.RGBA){let P=nt?$s:ve.getTransfer(N);q===i.FLOAT&&(T=i.RGBA32F),q===i.HALF_FLOAT&&(T=i.RGBA16F),q===i.UNSIGNED_BYTE&&(T=P===Ae?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&et&&(T=et.RGBA16_EXT),q===i.SHORT&&et&&(T=et.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(T=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(T=i.RGB5_A1)}return(T===i.R16F||T===i.R32F||T===i.RG16F||T===i.RG32F||T===i.RGBA16F||T===i.RGBA32F)&&t.get("EXT_color_buffer_float"),T}function _(D,x){let q;return D?x===null||x===Gn||x===$i?q=i.DEPTH24_STENCIL8:x===an?q=i.DEPTH32F_STENCIL8:x===Ls&&(q=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gn||x===$i?q=i.DEPTH_COMPONENT24:x===an?q=i.DEPTH_COMPONENT32F:x===Ls&&(q=i.DEPTH_COMPONENT16),q}function w(D,x){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==ke&&D.minFilter!==gn?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function k(D){let x=new WeakRef(D);n.get(D).__ref=x,m.add(x),M.register(D,x,x)}function E(D){let x=n.get(D).__ref;x!==void 0&&(m.delete(x),M.unregister(x))}function V(D){J(D.target)}function j(D){$(D.target)}function J(D){D.removeEventListener("dispose",V),E(D),at(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function $(D){D.removeEventListener("dispose",j),E(D),gt(D)}function X(){for(let D of m){let x=D.deref();x!==void 0&&(x.isRenderTarget===!0?$(x):J(x))}m.clear(),u.clear()}function at(D){let x=n.get(D);if(x.__webglInit===void 0)return;let q=D.source,lt=f.get(q);if(lt){let N=lt[x.__cacheKey];N.usedTimes--,N.usedTimes===0&&it(D),Object.keys(lt).length===0&&f.delete(q)}n.remove(D)}function it(D){let x=n.get(D);i.deleteTexture(x.__webglTexture);let q=D.source,lt=f.get(q);delete lt[x.__cacheKey],a.memory.textures--}function gt(D){let x=n.get(D);x.__depthDisposeCallback&&x.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&J(q),D.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(x.__webglFramebuffer[N]))for(let nt=0;nt<x.__webglFramebuffer[N].length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[N][nt]);else i.deleteFramebuffer(x.__webglFramebuffer[N]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[N])}else{if(Array.isArray(x.__webglFramebuffer))for(let N=0;N<x.__webglFramebuffer.length;N++)i.deleteFramebuffer(x.__webglFramebuffer[N]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let N=0;N<x.__webglColorRenderbuffer.length;N++)x.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[N]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let lt=D.textures;for(let N=0,nt=lt.length;N<nt;N++){let et=n.get(lt[N]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(lt[N])}n.remove(D)}let ct=0;function ft(){ct=0}function Pt(){return ct}function It(D){ct=D}function Ot(){let D=ct;return D>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,D}function pt(D){let x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.mipmapsAutoUpdate),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function St(D,x){let q=n.get(D);if(D.isVideoTexture&&he(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let lt=D.image;if(lt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(q,D,x);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+x)}function Et(D,x){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Mt(q,D,x);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+x)}function Ut(D,x){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Mt(q,D,x);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+x)}function wt(D,x){let q=n.get(D);if(D.version>0&&q.__version!==D.version){At(q,D,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+x)}let Dt={[Sa]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},$t={[ke]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Gt={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function Ht(D,x){let q=x.magFilter,lt=x.minFilter;if(x.type===an&&x.format!==Jn&&x.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((q!==ke||lt!==ke&&lt!==Qa)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=ke,lt=lt!==ke&&lt!==gn&&x.mipmaps.length>0?Qa:ke),i.texParameteri(D,i.TEXTURE_WRAP_S,Dt[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Dt[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Dt[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,$t[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,$t[lt]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==Jl&&x.minFilter!==Ji||x.type===an&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(D,x){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",V),k(x));let lt=x.source,N=f.get(lt);N===void 0&&(N={},f.set(lt,N));let nt=pt(x);if(nt!==D.__cacheKey){N[nt]===void 0&&(N[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),N[nt].usedTimes++;let et=N[D.__cacheKey];et!==void 0&&(N[D.__cacheKey].usedTimes--,et.usedTimes===0&&it(x)),D.__cacheKey=nt,D.__webglTexture=N[nt].texture}return q}function ut(D,x,q){return Math.floor(Math.floor(D/q)/x)}function yt(D,x,q,lt){let nt=D.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,q,lt,x.data);else{nt.sort((R,y)=>R.start-y.start);let et=0;for(let R=1;R<nt.length;R++){let y=nt[et],v=nt[R],G=y.start+y.count,O=ut(v.start,x.width,4),K=ut(y.start,x.width,4);v.start<=G+1&&O===K&&ut(v.start+v.count-1,x.width,4)===O?y.count=Math.max(y.count,v.start+v.count-y.start):(++et,nt[et]=v)}nt.length=et+1;let T=e.getParameter(i.UNPACK_ROW_LENGTH),P=e.getParameter(i.UNPACK_SKIP_PIXELS),H=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,y=nt.length;R<y;R++){let v=nt[R],G=Math.floor(v.start/4),O=Math.ceil(v.count/4),K=G%x.width,ot=Math.floor(G/x.width),vt=O,F=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(i.TEXTURE_2D,0,K,ot,vt,F,q,lt,x.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,T),e.pixelStorei(i.UNPACK_SKIP_PIXELS,P),e.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function Mt(D,x,q){let lt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(lt=i.TEXTURE_3D);let N=ee(D,x),nt=x.source;e.bindTexture(lt,D.__webglTexture,i.TEXTURE0+q);let et=n.get(nt);if(nt.version!==et.__version||N===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let F=ve.getPrimaries(ve.workingColorSpace),z=x.colorSpace===gi?null:ve.getPrimaries(x.colorSpace),Q=x.colorSpace===gi||F===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let P=S(x.image,!1,s.maxTextureSize);P=Kt(x,P);let H=r.convert(x.format,x.colorSpace),R=r.convert(x.type),y=A(x.internalFormat,H,R,x.normalized,x.colorSpace,x.isVideoTexture);Ht(lt,x);let v,G=x.mipmaps,O=x.isVideoTexture!==!0,K=et.__version===void 0||N===!0,ot=nt.dataReady,vt=w(x,P);if(x.isDepthTexture)y=_(x.format===Qn,x.type),K&&(O?e.texStorage2D(i.TEXTURE_2D,1,y,P.width,P.height):e.texImage2D(i.TEXTURE_2D,0,y,P.width,P.height,0,H,R,null));else if(x.isDataTexture)if(G.length>0){O&&K&&e.texStorage2D(i.TEXTURE_2D,vt,y,G[0].width,G[0].height);for(let F=0,z=G.length;F<z;F++)v=G[F],O?ot&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,v.width,v.height,H,R,v.data):e.texImage2D(i.TEXTURE_2D,F,y,v.width,v.height,0,H,R,v.data);x.generateMipmaps=!1}else O?(K&&e.texStorage2D(i.TEXTURE_2D,vt,y,P.width,P.height),ot&&yt(x,P,H,R)):e.texImage2D(i.TEXTURE_2D,0,y,P.width,P.height,0,H,R,P.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){O&&K&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,y,G[0].width,G[0].height,P.depth);for(let F=0,z=G.length;F<z;F++)if(v=G[F],x.format!==Rn)if(H!==null)if(O){if(ot)if(x.layerUpdates.size>0){let Q=pc(v.width,v.height,x.format,x.type);for(let U of x.layerUpdates){let st=v.data.subarray(U*Q/v.data.BYTES_PER_ELEMENT,(U+1)*Q/v.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,U,v.width,v.height,1,H,st)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,v.width,v.height,P.depth,H,v.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,y,v.width,v.height,P.depth,0,v.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,v.width,v.height,P.depth,H,R,v.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,y,v.width,v.height,P.depth,0,H,R,v.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{O&&K&&e.texStorage2D(i.TEXTURE_2D,vt,y,G[0].width,G[0].height);for(let F=0,z=G.length;F<z;F++)v=G[F],x.format!==Rn?H!==null?O?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,v.width,v.height,H,v.data):e.compressedTexImage2D(i.TEXTURE_2D,F,y,v.width,v.height,0,v.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ot&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,v.width,v.height,H,R,v.data):e.texImage2D(i.TEXTURE_2D,F,y,v.width,v.height,0,H,R,v.data)}else if(x.isDataArrayTexture)if(O){if(K&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,y,P.width,P.height,P.depth),ot)if(x.layerUpdates.size>0){let F=pc(P.width,P.height,x.format,x.type);for(let z of x.layerUpdates){let Q=P.data.subarray(z*F/P.data.BYTES_PER_ELEMENT,(z+1)*F/P.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,P.width,P.height,1,H,R,Q)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,H,R,P.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,y,P.width,P.height,P.depth,0,H,R,P.data);else if(x.isData3DTexture)O?(K&&e.texStorage3D(i.TEXTURE_3D,vt,y,P.width,P.height,P.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,H,R,P.data)):e.texImage3D(i.TEXTURE_3D,0,y,P.width,P.height,P.depth,0,H,R,P.data);else if(x.isFramebufferTexture){if(K)if(O)e.texStorage2D(i.TEXTURE_2D,vt,y,P.width,P.height);else{let F=P.width,z=P.height;for(let Q=0;Q<vt;Q++)e.texImage2D(i.TEXTURE_2D,Q,y,F,z,0,H,R,null),F>>=1,z>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let F=i.canvas;if(F.getAttribute("content")!=="drawable"&&F.setAttribute("content","drawable"),P.hasAttribute("drawable")||P.setAttribute("drawable",""),P.parentNode!==F){F.appendChild(P),u.add(x),F.onpaint=st=>{let Y=st.changedElements;for(let mt of u)Y.includes(mt.image)&&(mt.needsUpdate=!0)},F.requestPaint();return}let z;try{z=F.getElementImageDefaultSize(P)}catch(st){if(st.name!=="InvalidStateError")throw st;F.requestPaint();return}let Q=Math.ceil(z.width),U=Math.ceil(z.height);if(Q===0||U===0)return;(K||D.__width!==Q||D.__height!==U)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Q,U,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Q,D.__height=U),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,P,{width:Q,height:U}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(G.length>0){if(O&&K){let F=Wt(G[0]);e.texStorage2D(i.TEXTURE_2D,vt,y,F.width,F.height)}for(let F=0,z=G.length;F<z;F++)v=G[F],O?ot&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,H,R,v):e.texImage2D(i.TEXTURE_2D,F,y,H,R,v);x.generateMipmaps=!1}else if(O){if(K){let F=Wt(P);e.texStorage2D(i.TEXTURE_2D,vt,y,F.width,F.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,H,R,P)}else e.texImage2D(i.TEXTURE_2D,0,y,H,R,P);I(x)&&x.mipmapsAutoUpdate===!0&&C(lt),et.__version=nt.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function At(D,x,q){if(x.image.length!==6)return;let lt=ee(D,x),N=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let nt=n.get(N);if(N.version!==nt.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let et=ve.getPrimaries(ve.workingColorSpace),T=x.colorSpace===gi?null:ve.getPrimaries(x.colorSpace),P=x.colorSpace===gi||et===T?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let H=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,y=[];for(let U=0;U<6;U++)!H&&!R?y[U]=S(x.image[U],!0,s.maxCubemapSize):y[U]=R?x.image[U].image:x.image[U],y[U]=Kt(x,y[U]);let v=y[0],G=r.convert(x.format,x.colorSpace),O=r.convert(x.type),K=A(x.internalFormat,G,O,x.normalized,x.colorSpace),ot=x.isVideoTexture!==!0,vt=nt.__version===void 0||lt===!0,F=N.dataReady,z=w(x,v);Ht(i.TEXTURE_CUBE_MAP,x);let Q;if(x.isDepthTexture){if(K=_(x.format===Qn,x.type),vt)if(ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,K,v.width,v.height);else for(let U=0;U<6;U++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,K,v.width,v.height,0,G,O,null)}else if(H){ot&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,z,K,v.width,v.height);for(let U=0;U<6;U++){Q=y[U].mipmaps;for(let st=0;st<Q.length;st++){let Y=Q[st];x.format!==Rn?G!==null?ot?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st,0,0,Y.width,Y.height,G,Y.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st,K,Y.width,Y.height,0,Y.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st,0,0,Y.width,Y.height,G,O,Y.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st,K,Y.width,Y.height,0,G,O,Y.data)}}}else{if(Q=x.mipmaps,ot&&vt){Q.length>0&&z++;let U=Wt(y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,z,K,U.width,U.height)}for(let U=0;U<6;U++)if(R){ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,y[U].width,y[U].height,G,O,y[U].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,K,y[U].width,y[U].height,0,G,O,y[U].data);for(let st=0;st<Q.length;st++){let mt=Q[st].image[U].image;ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st+1,0,0,mt.width,mt.height,G,O,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st+1,K,mt.width,mt.height,0,G,O,mt.data)}}else{ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,G,O,y[U]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,K,G,O,y[U]);for(let st=0;st<Q.length;st++){let Y=Q[st];ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st+1,0,0,G,O,Y.image[U]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,st+1,K,G,O,Y.image[U])}}}I(x)&&x.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),nt.__version=N.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function bt(D,x,q,lt,N,nt){let et=r.convert(q.format,q.colorSpace),T=r.convert(q.type),P=A(q.internalFormat,et,T,q.normalized,q.colorSpace),H=n.get(x),R=n.get(q);if(R.__renderTarget=x,!H.__hasExternalTextures){let y=Math.max(1,x.width>>nt),v=Math.max(1,x.height>>nt);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,nt,P,y,v,x.depth,0,et,T,null):e.texImage2D(N,nt,P,y,v,0,et,T,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,N,R.__webglTexture,0,ne(x)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,N,R.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(D,x,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){let lt=x.depthTexture,N=lt&&lt.isDepthTexture?lt.type:null,nt=_(x.stencilBuffer,N),et=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),nt,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),nt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,nt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,D)}else{let lt=x.textures;for(let N=0;N<lt.length;N++){let nt=lt[N],et=r.convert(nt.format,nt.colorSpace),T=r.convert(nt.type),P=A(nt.internalFormat,et,T,nt.normalized,nt.colorSpace);Ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),P,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),P,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,P,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(D,x,q){let lt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(x.depthTexture);N.__renderTarget=x;let nt=lt?x.depthTexture.image[0]:x.depthTexture.image;(!N.__webglTexture||nt.width!==x.width||nt.height!==x.height)&&(nt.width=x.width,nt.height=x.height,x.depthTexture.needsUpdate=!0),lt?wt(x.depthTexture,0):St(x.depthTexture,0);let et=N.__webglTexture,T=ne(x),P=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,H=x.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Jn)Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,P,et,0,T):i.framebufferTexture2D(i.FRAMEBUFFER,H,P,et,0);else if(x.depthTexture.format===Qn)Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,P,et,0,T):i.framebufferTexture2D(i.FRAMEBUFFER,H,P,et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(D){let x=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){let lt=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),lt){let N=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,lt.removeEventListener("dispose",N)};lt.addEventListener("dispose",N),x.__depthDisposeCallback=N}x.__boundDepthTexture=lt}if(D.depthTexture&&!x.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)Lt(x.__webglFramebuffer[lt],D,lt);else D.texture.mipmaps.length>0?Lt(x.__webglFramebuffer[0],D,0):Lt(x.__webglFramebuffer,D,0);else if(q){x.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[lt]),x.__webglDepthbuffer[lt]===void 0)x.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[lt],D,!1);else{let N=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,nt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,D,!1);else{let N=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(D,x,q){let lt=n.get(D);x!==void 0&&bt(lt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ie(D)}function zt(D){let x=D.texture,q=n.get(D),lt=n.get(x);D.addEventListener("dispose",j),k(D);let N=D.textures,nt=D.isWebGLCubeRenderTarget===!0,et=N.length>1;if(et||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=x.version,a.memory.textures++),nt){q.__webglFramebuffer=[];for(let T=0;T<6;T++)if(x.mipmaps.length>0){q.__webglFramebuffer[T]=[];for(let P=0;P<x.mipmaps.length;P++)q.__webglFramebuffer[T][P]=i.createFramebuffer()}else q.__webglFramebuffer[T]=i.createFramebuffer()}else{if(x.mipmaps.length>0){q.__webglFramebuffer=[];for(let T=0;T<x.mipmaps.length;T++)q.__webglFramebuffer[T]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(et)for(let T=0,P=N.length;T<P;T++){let H=n.get(N[T]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Ct(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let T=0;T<N.length;T++){let P=N[T];q.__webglColorRenderbuffer[T]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[T]);let H=r.convert(P.format,P.colorSpace),R=r.convert(P.type),y=A(P.internalFormat,H,R,P.normalized,P.colorSpace,D.isXRRenderTarget===!0),v=ne(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,v,y,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+T,i.RENDERBUFFER,q.__webglColorRenderbuffer[T])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,x);for(let T=0;T<6;T++)if(x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)bt(q.__webglFramebuffer[T][P],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+T,P);else bt(q.__webglFramebuffer[T],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0);I(x)?C(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(et){for(let T=0,P=N.length;T<P;T++){let H=N[T],R=n.get(H),y=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(y=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(y,R.__webglTexture),Ht(y,H),bt(q.__webglFramebuffer,D,H,i.COLOR_ATTACHMENT0+T,y,0),I(H)&&C(y)}e.unbindTexture()}else{let T=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(T=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(T,lt.__webglTexture),Ht(T,x),x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)bt(q.__webglFramebuffer[P],D,x,i.COLOR_ATTACHMENT0,T,P);else bt(q.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,T,0);I(x)?C(T):x.mipmaps.length>0&&i.texParameteri(T,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ie(D)}function Z(D){let x=D.textures;for(let q=0,lt=x.length;q<lt;q++){let N=x[q];if(I(N)&&N.mipmapsAutoUpdate===!0){let nt=B(D),et=n.get(N).__webglTexture;e.bindTexture(nt,et),C(nt),e.unbindTexture()}}}let le=[];function Zt(D){if(D.samples>0){if(Ct(D)===!1){let x=D.textures,q=D.width,lt=D.height,N=i.COLOR_BUFFER_BIT,nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(D),T=x.length>1;if(T)for(let H=0;H<x.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let H=0;H<x.length;H++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),T){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[H]);let R=n.get(x[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,N,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+H),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&le.push(nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),T)for(let H=0;H<x.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,et.__webglColorRenderbuffer[H]);let R=n.get(x[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ne(D){return Math.min(s.maxSamples,D.samples)}function Ct(D){let x=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function he(D){let x=a.render.frame;h.get(D)!==x&&(h.set(D,x),D.update())}function Kt(D,x){let q=D.colorSpace,lt=D.format,N=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Js&&q!==gi&&(ve.getTransfer(q)===Ae?(lt!==Rn||N!==Mn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",q)),x}function Wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=ft,this.getTextureUnits=Pt,this.setTextureUnits=It,this.setTexture2D=St,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=wt,this.rebindTextures=Xt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Ct,this.dispose=X}function v_(i,t){function e(n,s=gi){let r,a=ve.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===dn)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===Tr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===wr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,M=typeof XRWebGLBinding<"u",p=new Tc,g={},S=e.getContextAttributes(),I=null,C=null,B=[],A=[],_=new Rt,w=null,k=null,E=new Fe;E.viewport=new Re;let V=new Fe;V.viewport=new Re;let j=[E,V],J=new ja,$=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let St=B[pt];return St===void 0&&(St=new Ss,B[pt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(pt){let St=B[pt];return St===void 0&&(St=new Ss,B[pt]=St),St.getGripSpace()},this.getHand=function(pt){let St=B[pt];return St===void 0&&(St=new Ss,B[pt]=St),St.getHandSpace()};function at(pt){let St=A.indexOf(pt.inputSource);if(St===-1)return;let Et=B[St];Et!==void 0&&(Et.update(pt.inputSource,pt.frame,c||a),Et.dispatchEvent({type:pt.type,data:pt.inputSource}))}function it(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",gt);for(let pt=0;pt<B.length;pt++){let St=A[pt];St!==null&&(A[pt]=null,B[pt].disconnect(St))}$=null,X=null,p.reset();for(let pt in g)delete g[pt];if(t.setRenderTarget(I),f=null,d=null,u=null,s=null,C=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),k!==null){let pt=k.camera;pt.fov=k.fov,pt.zoom=k.zoom,pt.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){o=pt,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",it),s.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,wt=null;S.depth&&(wt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=S.stencil?Qn:Jn,Ut=S.stencil?$i:Gn);let Dt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new En(d.textureWidth,d.textureHeight,{format:Rn,type:Mn,depthTexture:new di(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new En(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function gt(pt){for(let St=0;St<pt.removed.length;St++){let Et=pt.removed[St],Ut=A.indexOf(Et);Ut>=0&&(A[Ut]=null,B[Ut].disconnect(Et))}for(let St=0;St<pt.added.length;St++){let Et=pt.added[St],Ut=A.indexOf(Et);if(Ut===-1){for(let Dt=0;Dt<B.length;Dt++)if(Dt>=A.length){A.push(Et),Ut=Dt;break}else if(A[Dt]===null){A[Dt]=Et,Ut=Dt;break}if(Ut===-1)break}let wt=B[Ut];wt&&wt.connect(Et)}}function ct(pt,St){St===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(St.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let St=pt.near,Et=pt.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),J.near=V.near=E.near=St,J.far=V.far=E.far=Et,($!==J.near||X!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),$=J.near,X=J.far),J.layers.mask=pt.layers.mask|6,E.layers.mask=J.layers.mask&-5,V.layers.mask=J.layers.mask&-3;let Ut=pt.parent,wt=J.cameras;ct(J,Ut);for(let Dt=0;Dt<wt.length;Dt++)ct(wt[Dt],Ut);J.projectionMatrix.copy(E.projectionMatrix),J.projectionMatrixInverse.copy(E.projectionMatrixInverse),k===null&&pt.isPerspectiveCamera&&(k={camera:pt,fov:pt.fov,zoom:pt.zoom}),ft(pt,J,Ut)};function ft(pt,St,Et){Et===null?pt.matrix.copy(St.matrixWorld):(pt.matrix.copy(Et.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(St.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(St.projectionMatrix),pt.projectionMatrixInverse.copy(St.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=ys*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(pt){l=pt,d!==null&&(d.fixedFoveation=pt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=pt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(pt){return g[pt]};let Pt=null;function It(pt,St){if(h=St.getViewerPose(c||a),m=St,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let Ut=!1;Et.length!==J.cameras.length&&(J.cameras.length=0,Ut=!0);for(let Gt=0;Gt<Et.length;Gt++){let Ht=Et[Gt],ee=null;if(f!==null)ee=f.getViewport(Ht);else{let yt=u.getViewSubImage(d,Ht);ee=yt.viewport,Gt===0&&(t.setRenderTargetTextures(C,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(C))}let ut=j[Gt];ut===void 0&&(ut=new Fe,ut.layers.enable(Gt),ut.viewport=new Re,j[Gt]=ut),ut.matrix.fromArray(Ht.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Ht.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ee.x,ee.y,ee.width,ee.height),Gt===0&&(J.matrix.copy(ut.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ut===!0&&J.cameras.push(ut)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Gt=u.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(wt&&wt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<Et.length;Gt++){let Ht=Et[Gt].camera;if(Ht){let ee=g[Ht];ee||(ee=new ir,g[Ht]=ee);let ut=u.getCameraImage(Ht);ee.sourceTexture=ut}}}}for(let Et=0;Et<B.length;Et++){let Ut=A[Et],wt=B[Et];Ut!==null&&wt!==void 0&&wt.update(Ut,St,c||a)}Pt&&Pt(pt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Ot=new Du;Ot.setAnimationLoop(It),this.setAnimationLoop=function(pt){Pt=pt},this.dispose=function(){}}},b_=new ge,Hu=new ue;Hu.set(-1,0,0,0,1,0,0,0,1);function T_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,uc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,I,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,C)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,I):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),I=S.envMap,C=S.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,I){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=I*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={};function a(S,I){let C=I.program;n.uniformBlockBinding(S,C,s[S.id])}function o(S,I){let C=s[S.id];C===void 0&&(m(S),C=l(S),s[S.id]=C,S.addEventListener("dispose",p));let B=I.program;n.updateUBOMapping(S,B);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let I=i.createBuffer(),C=S.__size,B=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,C,B),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],C=S.uniforms,B=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let A=0,_=C.length;A<_;A++){let w=C[A];if(Array.isArray(w))for(let k=0,E=w.length;k<E;k++)h(w[k],A,k,B);else h(w,A,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,I,C,B){if(d(S,I,C,B)===!0){let A=S.__offset,_=S.value;if(Array.isArray(_)){let w=0;for(let k=0;k<_.length;k++){let E=_[k],V=M(E,!0);u(E,S.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function u(S,I,C){typeof S=="number"||typeof S=="boolean"?I[C]=S:S.isMatrix3?(I[C]=S.elements[0],I[C+1]=S.elements[1],I[C+2]=S.elements[2],I[C+3]=0,I[C+4]=S.elements[3],I[C+5]=S.elements[4],I[C+6]=S.elements[5],I[C+7]=0,I[C+8]=S.elements[6],I[C+9]=S.elements[7],I[C+10]=S.elements[8],I[C+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-C),C):S.toArray(I,C)}function d(S,I,C,B){let A=S.value,_=I+"_"+C;if(Array.isArray(A)){B[_]===void 0&&(B[_]=[]);let w=B[_],k=!1;for(let E=0;E<A.length;E++)f(A[E],w,E)===!0&&(k=!0);return k}return f(A,B,_)}function f(S,I,C){if(I[C]===void 0)return typeof S=="number"||typeof S=="boolean"?I[C]=S:ArrayBuffer.isView(S)?I[C]=S.slice():I[C]=S.clone(),!0;{let B=I[C];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return I[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(B.equals(S)===!1)return B.copy(S),!0}}return!1}function m(S){let I=S.uniforms,C=0,B=16;for(let _=0,w=I.length;_<w;_++){let k=Array.isArray(I[_])?I[_]:[I[_]];for(let E=0,V=k.length;E<V;E++){let j=k[E],J=Array.isArray(j.value)?j.value:[j.value],$=Array.isArray(I[_])||Array.isArray(j.value),X=C;for(let it=0,gt=J.length;it<gt;it++){let ct=J[it],ft=M(ct,$),Pt=C%B,It=Pt%ft.boundary,Ot=Pt+It;C+=It,Ot!==0&&B-Ot<ft.storage&&(C+=B-Ot),it===0&&(X=C),C+=ft.storage}let at=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new at((C-X)/Float32Array.BYTES_PER_ELEMENT),j.__offset=X}}let A=C%B;return A>0&&(C+=B-A),S.__size=C,S.__cache={},this}function M(S,I){let C={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(C.boundary=4,C.storage=4):S.isVector2?(C.boundary=8,C.storage=8):S.isVector3||S.isColor?(C.boundary=16,C.storage=12):S.isVector4?(C.boundary=16,C.storage=16):S.isMatrix3?(C.boundary=16,C.storage=48):S.isMatrix4?(C.boundary=16,C.storage=64):S.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(C.boundary=16,C.storage=S.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function p(S){let I=S.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function A_(){return ti===null&&(ti=new en(E_,16,16,Ni,Vn),ti.name="DFG_LUT",ti.minFilter=gn,ti.magFilter=gn,ti.wrapS=Yn,ti.wrapT=Yn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Sn=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=f,p=new Set([ro,so,io]),g=new Set([Mn,Gn,Ls,$i,eo,no]),S=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,A=null,_=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,V=!1,j=null,J=null,$=null,X=null;this._outputColorSpace=He;let at=0,it=0,gt=null,ct=-1,ft=null,Pt=new Re,It=new Re,Ot=null,pt=new Jt(0),St=0,Et=e.width,Ut=e.height,wt=1,Dt=null,$t=null,Gt=new Re(0,0,Et,Ut),Ht=new Re(0,0,Et,Ut),ee=!1,ut=new bi,yt=new Ca,Mt=!1,At=!1,bt=new ge,Ft=new W,Lt=new Re,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function zt(){return gt===null?wt:1}let Z=n;function le(b,tt){return e.getContext(b,tt)}let Zt,ne,Ct,he,Kt,Wt,D,x,q,lt,N,nt,et,T,P,H,R,y,v,G,O,K,ot;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",U,!1),Z===null){let tt="webgl2";if(Z=le(tt,b),Z===null)throw le(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(b){throw e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",U,!1),oe("WebGLRenderer: "+b.message),b}function vt(){Zt=new B0(Z),Zt.init(),O=new v_(Z,Zt),ne=new A0(Z,Zt,t,O),Ct=new x_(Z,Zt),ne.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),J=Z.createFramebuffer(),$=Z.createFramebuffer(),X=Z.createFramebuffer(),he=new G0(Z),Kt=new s_,Wt=new y_(Z,Zt,Ct,Kt,ne,O,he),D=new O0(E),x=new zf(Z),K=new w0(Z,x),q=new k0(Z,x,he,K),lt=new H0(Z,q,x,K,he),y=new V0(Z,ne,Wt),P=new C0(Kt),N=new i_(E,D,Zt,ne,K,P),nt=new T_(E,Kt),et=new a_,T=new d_(Zt),R=new T0(E,D,Ct,lt,m,l),H=new __(E,lt,ne),ot=new w_(Z,he,ne,Ct),v=new E0(Z,Zt,he),G=new z0(Z,Zt,he),he.programs=N.programs,E.capabilities=ne,E.extensions=Zt,E.properties=Kt,E.renderLists=et,E.shadowMap=H,E.state=Ct,E.info=he}M!==Mn&&(k=new X0(M,e.width,e.height,o,s,r));let F=new wc(E,Z);this.xr=F,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let b=Zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(b){b===void 0||b===wt||(wt=b,this.setSize(Et,Ut,!1))},this.getSize=function(b){return b.set(Et,Ut)},this.setSize=function(b,tt,_t=!0){if(F.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=b,Ut=tt,e.width=Math.floor(b*wt),e.height=Math.floor(tt*wt),_t===!0&&(e.style.width=b+"px",e.style.height=tt+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,b,tt)},this.getDrawingBufferSize=function(b){return b.set(Et*wt,Ut*wt).floor()},this.setDrawingBufferSize=function(b,tt,_t){Et=b,Ut=tt,wt=_t,e.width=Math.floor(b*_t),e.height=Math.floor(tt*_t),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,b,tt)},this.setEffects=function(b){if(M===Mn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let tt=0;tt<b.length;tt++)if(b[tt].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Pt)},this.getViewport=function(b){return b.copy(Gt)},this.setViewport=function(b,tt,_t,ht){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,tt,_t,ht),Ct.viewport(Pt.copy(Gt).multiplyScalar(zt()).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,tt,_t,ht){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,tt,_t,ht),Ct.scissor(It.copy(Ht).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){Ct.setScissorTest(ee=b)},this.setOpaqueSort=function(b){Dt=b},this.setTransparentSort=function(b){$t=b},this.getClearColor=function(b){return b.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(b=!0,tt=!0,_t=!0){let ht=0;if(b){let dt=!1;if(gt!==null){let Bt=gt.texture.format;dt=p.has(Bt)}if(dt){let Bt=gt.texture.type,jt=g.has(Bt),kt=R.getClearColor(),qt=R.getClearAlpha(),re=kt.r,ce=kt.g,ye=kt.b;jt?(S[0]=re,S[1]=ce,S[2]=ye,S[3]=qt,Z.clearBufferuiv(Z.COLOR,0,S)):(I[0]=re,I[1]=ce,I[2]=ye,I[3]=qt,Z.clearBufferiv(Z.COLOR,0,I))}else ht|=Z.COLOR_BUFFER_BIT}tt&&(ht|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ht|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&Z.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),j=b},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",U,!1),k!==null&&k.dispose(),R.dispose(),et.dispose(),T.dispose(),Wt.dispose(),Kt.dispose(),D.dispose(),lt.dispose(),q.dispose(),K.dispose(),ot.dispose(),N.dispose(),F.dispose(),F.removeEventListener("sessionstart",Tt),F.removeEventListener("sessionend",Nt),Yt.stop()};function z(b){b.preventDefault(),oc("WebGLRenderer: Context Lost."),V=!0}function Q(){oc("WebGLRenderer: Context Restored."),V=!1;let b=he.autoReset,tt=H.enabled,_t=H.autoUpdate,ht=H.needsUpdate,dt=H.type;vt(),he.autoReset=b,H.enabled=tt,H.autoUpdate=_t,H.needsUpdate=ht,H.type=dt}function U(b){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let tt=b.target;tt.removeEventListener("dispose",st),Y(tt)}function Y(b){mt(b),Kt.remove(b)}function mt(b){let tt=Kt.get(b).programs;tt!==void 0&&(tt.forEach(function(_t){N.releaseProgram(_t)}),(b.isShaderMaterial||b.isNodeMaterial)&&N.releaseShaderCache(b))}this.renderBufferDirect=function(b,tt,_t,ht,dt,Bt){tt===null&&(tt=ie);let jt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,kt=ad(b,tt,_t,ht,dt);Ct.setMaterial(ht,jt);let qt=_t.index,re=1;if(ht.wireframe===!0){if(qt=q.getWireframeAttribute(_t),qt===void 0)return;re=2}let ce=_t.drawRange,ye=_t.attributes.position,te=ce.start*re,xe=(ce.start+ce.count)*re;Bt!==null&&(te=Math.max(te,Bt.start*re),xe=Math.min(xe,(Bt.start+Bt.count)*re)),qt!==null?(te=Math.max(te,0),xe=Math.min(xe,qt.count)):ye!=null&&(te=Math.max(te,0),xe=Math.min(xe,ye.count));let Ve=xe-te;if(Ve<0||Ve===1/0)return;K.setup(dt,ht,kt,_t,qt);let Le,Ce=v;if(qt!==null&&(Le=x.get(qt),Ce=G,Ce.setIndex(Le)),dt.isMesh)ht.wireframe===!0?(Ct.setLineWidth(ht.wireframeLinewidth*zt()),Ce.setMode(Z.LINES)):Ce.setMode(Z.TRIANGLES);else if(dt.isLine){let on=ht.linewidth;on===void 0&&(on=1),Ct.setLineWidth(on*zt()),dt.isLineSegments?Ce.setMode(Z.LINES):dt.isLineLoop?Ce.setMode(Z.LINE_LOOP):Ce.setMode(Z.LINE_STRIP)}else dt.isPoints?Ce.setMode(Z.POINTS):dt.isSprite&&Ce.setMode(Z.TRIANGLES);if(dt.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let on=dt._multiDrawStarts,Qt=dt._multiDrawCounts,pn=dt._multiDrawCount,we=qt?x.get(qt).bytesPerElement:1,Fi=Kt.get(ht).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)Fi.setValue(Z,"_gl_DrawID",ln),Ce.render(on[ln]/we,Qt[ln])}else if(dt.isInstancedMesh)Ce.renderInstances(te,Ve,dt.count);else if(_t.isInstancedBufferGeometry){let on=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Qt=Math.min(_t.instanceCount,on);Ce.renderInstances(te,Ve,Qt)}else Ce.render(te,Ve)};function L(b,tt,_t,ht){j!==null&&b.isNodeMaterial&&j.setObject(ht,b),Mt===!0&&P.setState(b,_t,!1),b.transparent===!0&&b.side===Ye&&b.forceSinglePass===!1?(b.side=Pe,b.needsUpdate=!0,Hn(b,tt,ht),b.side=Li,b.needsUpdate=!0,Hn(b,tt,ht),b.side=Ye):Hn(b,tt,ht)}this.compile=function(b,tt,_t=null){_t===null&&(_t=b),j!==null&&j.renderStart(b,tt,_t),A=T.get(_t),A.init(tt),w.push(A),_t.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(A.pushLight(dt),dt.castShadow&&A.pushShadow(dt))}),b!==_t&&b.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(A.pushLight(dt),dt.castShadow&&A.pushShadow(dt))}),A.setupLights(),j!==null&&j.updateLights(A.state.lightsArray),At=this.localClippingEnabled,Mt=P.init(this.clippingPlanes,At),Mt===!0&&P.setGlobalState(this.clippingPlanes,tt),j!==null&&H.render(A.state.shadowsArray,_t,tt);let ht=new Set;return b.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Bt=dt.material;if(Bt)if(Array.isArray(Bt))for(let jt=0;jt<Bt.length;jt++){let kt=Bt[jt];L(kt,_t,tt,dt),ht.add(kt)}else L(Bt,_t,tt,dt),ht.add(Bt)}),A=w.pop(),j!==null&&j.renderEnd(),ht},this.compileAsync=function(b,tt,_t=null){let ht=this.compile(b,tt,_t);return new Promise(dt=>{function Bt(){if(ht.forEach(function(jt){let qt=Kt.get(jt).currentProgram;(qt===void 0||qt.isReady())&&ht.delete(jt)}),ht.size===0){dt(b);return}setTimeout(Bt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let rt=null;function xt(b){rt&&rt(b)}function Tt(){Yt.stop()}function Nt(){Yt.start()}let Yt=new Du;Yt.setAnimationLoop(xt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(b){rt=b,F.setAnimationLoop(b),b===null?Yt.stop():Yt.start()},F.addEventListener("sessionstart",Tt),F.addEventListener("sessionend",Nt),this.render=function(b,tt){if(tt!==void 0&&tt.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;j!==null&&j.renderStart(b,tt);let _t=F.enabled===!0&&F.isPresenting===!0,ht=k!==null&&(gt===null||_t)&&k.begin(E,gt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(tt),tt=F.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,tt,gt),A=T.get(b,w.length),A.init(tt),A.state.textureUnits=Wt.getTextureUnits(),w.push(A),bt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?yt.setFromArrayCamera(tt):ut.setFromProjectionMatrix(bt,In,tt.reversedDepth),At=this.localClippingEnabled,Mt=P.init(this.clippingPlanes,At),B=et.get(b,_.length),B.init(),_.push(B),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){let jt=E.xr.getDepthSensingMesh();jt!==null&&se(jt,tt,-1/0,E.sortObjects)}se(b,tt,0,E.sortObjects),B.finish(),j!==null&&j.updateLights(A.state.lightsArray),E.sortObjects===!0&&B.sort(Dt,$t),Xt=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,Xt&&R.addToRenderList(B,b),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&P.beginShadows();let dt=A.state.shadowsArray;if(H.render(dt,b,tt),Mt===!0&&P.endShadows(),(ht&&k.hasRenderPass())===!1){let jt=B.opaque,kt=B.transmissive;if(A.setupLights(),tt.isArrayCamera){let qt=tt.cameras;if(kt.length>0)for(let re=0,ce=qt.length;re<ce;re++){let ye=qt[re];fe(jt,kt,b,ye)}Xt&&R.render(b);for(let re=0,ce=qt.length;re<ce;re++){let ye=qt[re];Te(B,b,ye,ye.viewport)}}else kt.length>0&&fe(jt,kt,b,tt),Xt&&R.render(b),Te(B,b,tt)}gt!==null&&it===0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt)),ht&&k.end(E),b.isScene===!0&&b.onAfterRender(E,b,tt),K.resetDefaultState(),ct=-1,ft=null,w.pop(),w.length>0?(A=w[w.length-1],Wt.setTextureUnits(A.state.textureUnits),Mt===!0&&P.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?B=_[_.length-1]:B=null,j!==null&&j.renderEnd()};function se(b,tt,_t,ht){if(b.visible===!1)return;if(b.layers.test(tt.layers)){if(b.isGroup)_t=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(tt);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let jt=tt.isArrayCamera?yt:ut;if(!b.frustumCulled||b.intersectsFrustum(jt)){ht&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);let kt=lt.update(b),qt=b.material;qt.visible&&B.push(b,kt,qt,_t,Lt.z,null,tt)}}else if(b.isMesh||b.isLine||b.isPoints){let jt=tt.isArrayCamera?yt:ut;if(!b.frustumCulled||b.intersectsFrustum(jt)){let kt=lt.update(b),qt=b.material;if(ht&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Lt.copy(kt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(qt)){let re=kt.groups;for(let ce=0,ye=re.length;ce<ye;ce++){let te=re[ce],xe=qt[te.materialIndex];xe&&xe.visible&&B.push(b,kt,xe,_t,Lt.z,te,tt)}}else qt.visible&&B.push(b,kt,qt,_t,Lt.z,null,tt)}}}let Bt=b.children;for(let jt=0,kt=Bt.length;jt<kt;jt++)se(Bt[jt],tt,_t,ht)}function Te(b,tt,_t,ht){let{opaque:dt,transmissive:Bt,transparent:jt}=b;A.setupLightsView(_t),Mt===!0&&P.setGlobalState(E.clippingPlanes,_t),ht&&Ct.viewport(Pt.copy(ht)),dt.length>0&&Ie(dt,tt,_t),Bt.length>0&&Ie(Bt,tt,_t),jt.length>0&&Ie(jt,tt,_t),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function fe(b,tt,_t,ht){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ht.id]===void 0){let te=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ht.id]=new En(1,1,{generateMipmaps:!0,type:te?Vn:Mn,minFilter:Ji,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Bt=A.state.transmissionRenderTarget[ht.id],jt=ht.viewport||Pt;Bt.setSize(jt.z*E.transmissionResolutionScale,jt.w*E.transmissionResolutionScale);let kt=E.getRenderTarget(),qt=E.getActiveCubeFace(),re=E.getActiveMipmapLevel();E.setRenderTarget(Bt),E.getClearColor(pt),St=E.getClearAlpha(),St<1&&E.setClearColor(16777215,.5),E.clear(),Xt&&R.render(_t);let ce=E.toneMapping;E.toneMapping=jn;let ye=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),A.setupLightsView(ht),Mt===!0&&P.setGlobalState(E.clippingPlanes,ht),Ie(b,_t,ht),Wt.updateMultisampleRenderTarget(Bt),Wt.updateRenderTargetMipmap(Bt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let xe=0,Ve=tt.length;xe<Ve;xe++){let Le=tt[xe],{object:Ce,geometry:on,material:Qt,group:pn}=Le;if(Qt.side===Ye&&Ce.layers.test(ht.layers)){let we=Qt.side;Qt.side=Pe,Qt.needsUpdate=!0,Ze(Ce,_t,ht,on,Qt,pn),Qt.side=we,Qt.needsUpdate=!0,te=!0}}te===!0&&(Wt.updateMultisampleRenderTarget(Bt),Wt.updateRenderTargetMipmap(Bt))}E.setRenderTarget(kt,qt,re),E.setClearColor(pt,St),ye!==void 0&&(ht.viewport=ye),E.toneMapping=ce}function Ie(b,tt,_t){let ht=tt.isScene===!0?tt.overrideMaterial:null;for(let dt=0,Bt=b.length;dt<Bt;dt++){let jt=b[dt],{object:kt,geometry:qt,group:re}=jt,ce=jt.material;ce.allowOverride===!0&&ht!==null&&(ce=ht),kt.layers.test(_t.layers)&&Ze(kt,tt,_t,qt,ce,re)}}function Ze(b,tt,_t,ht,dt,Bt){j!==null&&dt.isNodeMaterial&&j.setObject(b,dt),b.onBeforeRender(E,tt,_t,ht,dt,Bt),b.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),dt.onBeforeRender(E,tt,_t,ht,b,Bt),dt.transparent===!0&&dt.side===Ye&&dt.forceSinglePass===!1?(dt.side=Pe,dt.needsUpdate=!0,E.renderBufferDirect(_t,tt,ht,dt,b,Bt),dt.side=Li,dt.needsUpdate=!0,E.renderBufferDirect(_t,tt,ht,dt,b,Bt),dt.side=Ye):E.renderBufferDirect(_t,tt,ht,dt,b,Bt),b.onAfterRender(E,tt,_t,ht,dt,Bt)}function Ui(b){let tt=0;for(let _t of b)_t.texture!==null&&tt++;return tt}function Hn(b,tt,_t){tt.isScene!==!0&&(tt=ie);let ht=Kt.get(b),dt=A.state.lights,Bt=A.state.shadowsArray,jt=dt.state.version,kt=N.getParameters(b,dt.state,Bt,tt,_t,A.state.lightProbeGridArray),qt=N.getProgramCacheKey(kt),re=ht.programs;ht.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?tt.environment:null,ht.fog=tt.fog;let ce=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ht.envMap=D.get(b.envMap||ht.environment,ce),ht.envMapRotation=ht.environment!==null&&b.envMap===null?tt.environmentRotation:b.envMapRotation,re===void 0&&(b.addEventListener("dispose",st),re=new Map,ht.programs=re,ht.programVariants=new Map);let ye=re.get(qt);if(ye!==void 0){if(ht.currentProgram===ye&&ht.lightsStateVersion===jt)return Rc(b,kt),ye}else kt.uniforms=N.getUniforms(b),j!==null&&b.isNodeMaterial&&j.build(b,_t,kt),b.onBeforeCompile(kt,E),ye=N.acquireProgram(kt,qt),re.set(qt,ye),ht.uniforms=kt.uniforms;let te=ht.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=P.uniform),Rc(b,kt),ht.needsLights=ld(b),ht.lightsStateVersion=jt,ht.needsLights&&(te.ambientLightColor.value=dt.state.ambient,te.sunLights.value=dt.state.sun,te.sunLightShadows.value=dt.state.sunShadow,te.directionalLights.value=dt.state.directional,te.directionalLightShadows.value=dt.state.directionalShadow,te.spotLights.value=dt.state.spot,te.spotLightShadows.value=dt.state.spotShadow,te.rectAreaLights.value=dt.state.rectArea,te.ltc_1.value=dt.state.rectAreaLTC1,te.ltc_2.value=dt.state.rectAreaLTC2,te.pointLights.value=dt.state.point,te.pointLightShadows.value=dt.state.pointShadow,te.hemisphereLights.value=dt.state.hemi,te.sunShadowMatrix.value=dt.state.sunShadowMatrix,te.sunShadowCascade.value=dt.state.sunShadowCascade,te.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,te.spotLightMatrix.value=dt.state.spotLightMatrix,te.spotLightMap.value=dt.state.spotLightMap,te.pointShadowMatrix.value=dt.state.pointShadowMatrix),ht.numLightProbeGrids=Ui(A.state.lightProbeGridArray),ht.currentProgram=ye,ht.uniformsList=null,ye}function Os(b,tt,_t,ht,dt){let Bt=Kt.get(b),jt=Bt.currentProgram.id+","+ht+","+dt,kt=Bt.programVariants.get(jt);return kt===void 0?(kt=Hn(b,tt,_t),Bt.programVariants.set(jt,kt)):(Bt.currentProgram=kt,Bt.uniformsList=null,Bt.outputColorSpace=ht,Bt.toneMapping=dt),kt}function Lr(b){if(b.uniformsList===null){let tt=b.currentProgram.getUniforms();b.uniformsList=Ds.seqWithValue(tt.seq,b.uniforms)}return b.uniformsList}function Rc(b,tt){let _t=Kt.get(b);_t.outputColorSpace=tt.outputColorSpace,_t.batching=tt.batching,_t.batchingColor=tt.batchingColor,_t.instancing=tt.instancing,_t.instancingColor=tt.instancingColor,_t.instancingMorph=tt.instancingMorph,_t.skinning=tt.skinning,_t.morphTargets=tt.morphTargets,_t.morphNormals=tt.morphNormals,_t.morphColors=tt.morphColors,_t.morphTargetsCount=tt.morphTargetsCount,_t.numClippingPlanes=tt.numClippingPlanes,_t.numIntersection=tt.numClipIntersection,_t.vertexAlphas=tt.vertexAlphas,_t.vertexTangents=tt.vertexTangents,_t.toneMapping=tt.toneMapping}function ad(b,tt,_t,ht,dt){tt.isScene!==!0&&(tt=ie),Wt.resetTextureUnits();let Bt=tt.fog,jt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?tt.environment:null,kt=gt===null?E.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ve.workingColorSpace,qt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,re=D.get(ht.envMap||jt,qt),ce=ht.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,ye=!!_t.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),te=!!_t.morphAttributes.position,xe=!!_t.morphAttributes.normal,Ve=!!_t.morphAttributes.color,Le=jn;ht.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Le=E.toneMapping);let Ce=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,on=Ce!==void 0?Ce.length:0,Qt=Kt.get(ht),pn=A.state.lights;if(Mt===!0&&(At===!0||b!==ft)){let Ne=b===ft&&ht.id===ct;P.setState(ht,b,Ne)}let we=!1,Fi=!1;ht.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==pn.state.version||dt.isBatchedMesh&&Qt.batching===!1||!dt.isBatchedMesh&&Qt.batching===!0||dt.isBatchedMesh&&Qt.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Qt.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Qt.instancing===!1||!dt.isInstancedMesh&&Qt.instancing===!0||dt.isSkinnedMesh&&Qt.skinning===!1||!dt.isSkinnedMesh&&Qt.skinning===!0||dt.isInstancedMesh&&Qt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Qt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Qt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Qt.instancingMorph===!1&&dt.morphTexture!==null||Qt.envMap!==re||ht.fog===!0&&Qt.fog!==Bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==P.numPlanes||Qt.numIntersection!==P.numIntersection)||Qt.vertexAlphas!==ce||Qt.vertexTangents!==ye||Qt.morphTargets!==te||Qt.morphNormals!==xe||Qt.morphColors!==Ve||Qt.morphTargetsCount!==on||Qt.numLightProbeGrids!==Ui(A.state.lightProbeGridArray)?we=!0:(Qt.outputColorSpace!==kt||Qt.toneMapping!==Le)&&(Fi=!0):(we=!0,Qt.__version=ht.version);let ln=Qt.currentProgram;(we===!0||Fi===!0)&&(ln=Fi===!0?Os(ht,tt,dt,kt,Le):Hn(ht,tt,dt),j&&ht.isNodeMaterial&&j.onUpdateProgram(ht,ln,Qt));let Dr=!1,_i=!1,Oi=!1,Me=ln.getUniforms(),tn=Qt.uniforms;if(Ct.useProgram(ln.program)&&(Dr=!0,_i=!0,Oi=!0),ht.id!==ct&&(ct=ht.id,_i=!0),Dr||ft!==b){Ct.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Me.setValue(Z,"projectionMatrix",b.projectionMatrix),Me.setValue(Z,"viewMatrix",b.matrixWorldInverse);let Ke=Me.map.cameraPosition;Ke!==void 0&&Ke.setValue(Z,Ft.setFromMatrixPosition(b.matrixWorld)),ne.logarithmicDepthBuffer&&Me.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Me.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),ft!==b&&(ft=b,_i=!0,Oi=!0)}if(Qt.needsLights&&(pn.state.sunShadowMap.length>0&&Me.setValue(Z,"sunShadowMap",pn.state.sunShadowMap,Wt),pn.state.directionalShadowMap.length>0&&Me.setValue(Z,"directionalShadowMap",pn.state.directionalShadowMap,Wt),pn.state.spotShadowMap.length>0&&Me.setValue(Z,"spotShadowMap",pn.state.spotShadowMap,Wt),pn.state.pointShadowMap.length>0&&Me.setValue(Z,"pointShadowMap",pn.state.pointShadowMap,Wt)),dt.isSkinnedMesh){Me.setOptional(Z,dt,"bindMatrix"),Me.setOptional(Z,dt,"bindMatrixInverse");let Ne=dt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Me.setValue(Z,"boneTexture",Ne.boneTexture,Wt))}dt.isBatchedMesh&&(Me.setOptional(Z,dt,"batchingTexture"),Me.setValue(Z,"batchingTexture",dt._matricesTexture,Wt),Me.setOptional(Z,dt,"batchingIdTexture"),Me.setValue(Z,"batchingIdTexture",dt._indirectTexture,Wt),Me.setOptional(Z,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Me.setValue(Z,"batchingColorTexture",dt._colorsTexture,Wt));let Nn=_t.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&y.update(dt,_t,ln),(_i||Qt.receiveShadow!==dt.receiveShadow)&&(Qt.receiveShadow=dt.receiveShadow,Me.setValue(Z,"receiveShadow",dt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&tt.environment!==null&&(tn.envMapIntensity.value=tt.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=A_()),_i){if(Me.setValue(Z,"toneMappingExposure",E.toneMappingExposure),Qt.needsLights&&od(tn,Oi),Bt&&ht.fog===!0&&nt.refreshFogUniforms(tn,Bt),nt.refreshMaterialUniforms(tn,ht,wt,Ut,A.state.transmissionRenderTarget[b.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ne=C,Ke=0;for(let Wn of A.state.lightProbeGridArray)Wn.texture!==null&&(Ne.textures[Ke]=Wn.texture,Ne.min[Ke]=Wn.boundingBox.min,Ne.max[Ke]=Wn.boundingBox.max,Ne.resolution[Ke]=Wn.resolution,Ne.intensity[Ke]=Wn.intensity,Ke++);for(let Wn in Ne)Ne[Wn].length=Ke;tn.probesSH.value=Ne.textures,tn.probesMin.value=Ne.min,tn.probesMax.value=Ne.max,tn.probesResolution.value=Ne.resolution,tn.probesIntensity.value=Ne.intensity}Ds.upload(Z,Lr(Qt),tn,Wt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ds.upload(Z,Lr(Qt),tn,Wt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Me.setValue(Z,"center",dt.center),Me.setValue(Z,"modelViewMatrix",dt.modelViewMatrix),Me.setValue(Z,"normalMatrix",dt.normalMatrix),Me.setValue(Z,"modelMatrix",dt.matrixWorld),ht.uniformsGroups!==void 0){let Ne=ht.uniformsGroups;for(let Ke=0,Wn=Ne.length;Ke<Wn;Ke++){let Ic=Ne[Ke];ot.update(Ic,ln),ot.bind(Ic,ln)}}return ln}function od(b,tt){b.ambientLightColor.needsUpdate=tt,b.sunLights.needsUpdate=tt,b.sunLightShadows.needsUpdate=tt,b.directionalLights.needsUpdate=tt,b.directionalLightShadows.needsUpdate=tt,b.pointLights.needsUpdate=tt,b.pointLightShadows.needsUpdate=tt,b.spotLights.needsUpdate=tt,b.spotLightShadows.needsUpdate=tt,b.rectAreaLights.needsUpdate=tt,b.hemisphereLights.needsUpdate=tt}function ld(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(b,tt,_t){let ht=Kt.get(b);ht.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Kt.get(b.texture).__webglTexture=tt,Kt.get(b.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:_t,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,tt){let _t=Kt.get(b);_t.__webglFramebuffer=tt,_t.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(b,tt=0,_t=0){gt=b,at=tt,it=_t;let ht=null,dt=!1,Bt=!1;if(b){let kt=Kt.get(b);if(kt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(Z.FRAMEBUFFER,kt.__webglFramebuffer),Pt.copy(b.viewport),It.copy(b.scissor),Ot=b.scissorTest,Ct.viewport(Pt),Ct.scissor(It),Ct.setScissorTest(Ot),ct=-1;return}else if(kt.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(kt.__hasExternalTextures)Wt.rebindTextures(b,Kt.get(b.texture).__webglTexture,Kt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ce=b.depthTexture;if(kt.__boundDepthTexture!==ce){if(ce!==null&&Kt.has(ce)&&(b.width!==ce.image.width||b.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}let qt=b.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);let re=Kt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(re[tt])?ht=re[tt][_t]:ht=re[tt],dt=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?ht=Kt.get(b).__webglMultisampledFramebuffer:Array.isArray(re)?ht=re[_t]:ht=re,Pt.copy(b.viewport),It.copy(b.scissor),Ot=b.scissorTest}else Pt.copy(Gt).multiplyScalar(wt).round(),It.copy(Ht).multiplyScalar(wt).round(),Ot=ee;if(_t!==0&&(ht=J),Ct.bindFramebuffer(Z.FRAMEBUFFER,ht)&&Ct.drawBuffers(b,ht),Ct.viewport(Pt),Ct.scissor(It),Ct.setScissorTest(Ot),dt){let kt=Kt.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt.__webglTexture,_t)}else if(Bt){let kt=tt;for(let qt=0;qt<b.textures.length;qt++){let re=Kt.get(b.textures[qt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+qt,re.__webglTexture,_t,kt)}}else if(b!==null&&_t!==0){let kt=Kt.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,kt.__webglTexture,_t)}ct=-1};function Pc(b){let tt=Kt.get(b);return(tt.__readFormat!==b.format||tt.__readType!==b.type)&&(tt.__readFormat=b.format,tt.__readType=b.type,tt.__formatReadable=ne.textureFormatReadable(b.format),tt.__typeReadable=ne.textureTypeReadable(b.type)),tt}this.readRenderTargetPixels=function(b,tt,_t,ht,dt,Bt,jt,kt=0){if(!(b&&b.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Kt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt]),Array.isArray(qt)&&(qt=qt[0]),qt){let re=Ct.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,qt);try{let ce=b.textures[kt],ye=ce.format,te=ce.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+kt);let xe=Pc(ce);if(xe.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=b.width-ht&&_t>=0&&_t<=b.height-dt&&Z.readPixels(tt,_t,ht,dt,O.convert(ye),O.convert(te),Bt)}finally{Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(b,tt,_t,ht,dt,Bt,jt,kt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Kt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(tt>=0&&tt<=b.width-ht&&_t>=0&&_t<=b.height-dt){let re=Ct.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,qt);let ce=b.textures[kt],ye=ce.format,te=ce.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+kt);let xe=Pc(ce);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ve),Z.bufferData(Z.PIXEL_PACK_BUFFER,Bt.byteLength,Z.STREAM_READ),Z.readPixels(tt,_t,ht,dt,O.convert(ye),O.convert(te),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,re);let Le=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await tu(Z,Le,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ve),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Bt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ve),Z.deleteSync(Le),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,tt=null,_t=0){let ht=Math.pow(2,-_t),dt=Math.floor(b.image.width*ht),Bt=Math.floor(b.image.height*ht),jt=tt!==null?tt.x:0,kt=tt!==null?tt.y:0;Wt.setTexture2D(b,0),Ct.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,_t,0,0,jt,kt,dt,Bt),Ct.unbindTexture()},this.copyTextureToTexture=function(b,tt,_t=null,ht=null,dt=0,Bt=0){let jt,kt,qt,re,ce,ye,te,xe,Ve,Le=b.isCompressedTexture?b.mipmaps[Bt]:b.image;if(_t!==null)jt=_t.max.x-_t.min.x,kt=_t.max.y-_t.min.y,qt=_t.isBox3?_t.max.z-_t.min.z:1,re=_t.min.x,ce=_t.min.y,ye=_t.isBox3?_t.min.z:0;else{let Me=Math.pow(2,-dt);jt=Math.floor(b.width*Me),kt=Math.floor(b.height*Me),b.isDataArrayTexture?qt=Le.depth:b.isData3DTexture?qt=Math.floor(Le.depth*Me):qt=1,re=0,ce=0,ye=0}ht!==null?(te=ht.x,xe=ht.y,Ve=ht.z):(te=0,xe=0,Ve=0);let Ce=O.convert(tt.format),on=O.convert(tt.type),Qt;tt.isData3DTexture?(Wt.setTexture3D(tt,0),Qt=Z.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Wt.setTexture2DArray(tt,0),Qt=Z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(tt,0),Qt=Z.TEXTURE_2D),Ct.activeTexture(Z.TEXTURE0),Ct.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,tt.flipY),Ct.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Ct.pixelStorei(Z.UNPACK_ALIGNMENT,tt.unpackAlignment);let pn=Ct.getParameter(Z.UNPACK_ROW_LENGTH),we=Ct.getParameter(Z.UNPACK_IMAGE_HEIGHT),Fi=Ct.getParameter(Z.UNPACK_SKIP_PIXELS),ln=Ct.getParameter(Z.UNPACK_SKIP_ROWS),Dr=Ct.getParameter(Z.UNPACK_SKIP_IMAGES);Ct.pixelStorei(Z.UNPACK_ROW_LENGTH,Le.width),Ct.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Le.height),Ct.pixelStorei(Z.UNPACK_SKIP_PIXELS,re),Ct.pixelStorei(Z.UNPACK_SKIP_ROWS,ce),Ct.pixelStorei(Z.UNPACK_SKIP_IMAGES,ye);let _i=b.isDataArrayTexture||b.isData3DTexture,Oi=tt.isDataArrayTexture||tt.isData3DTexture;if(b.isDepthTexture){let Me=Kt.get(b),tn=Kt.get(tt),Nn=Kt.get(Me.__renderTarget),Ne=Kt.get(tn.__renderTarget);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ke=0;Ke<qt;Ke++)_i&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(b).__webglTexture,dt,ye+Ke),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(tt).__webglTexture,Bt,Ve+Ke)),Z.blitFramebuffer(re,ce,re+jt,ce+kt,te,xe,te+jt,xe+kt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(dt!==0||b.isRenderTargetTexture||Kt.has(b)){let Me=Kt.get(b),tn=Kt.get(tt);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,$),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,X);for(let Nn=0;Nn<qt;Nn++)_i?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Me.__webglTexture,dt,ye+Nn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Me.__webglTexture,dt),Oi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,tn.__webglTexture,Bt,Ve+Nn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,tn.__webglTexture,Bt),dt!==0?Z.blitFramebuffer(re,ce,re+jt,ce+kt,te,xe,te+jt,xe+kt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Oi?Z.copyTexSubImage3D(Qt,Bt,te,xe,Ve+Nn,re,ce,jt,kt):Z.copyTexSubImage2D(Qt,Bt,te,xe,re,ce,jt,kt);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Oi?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(Qt,Bt,te,xe,Ve,jt,kt,qt,Ce,on,Le.data):tt.isCompressedArrayTexture?Z.compressedTexSubImage3D(Qt,Bt,te,xe,Ve,Le.width,Le.height,qt,Ce,Le.data):Z.texSubImage3D(Qt,Bt,te,xe,Ve,jt,kt,qt,Ce,on,Le):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Bt,te,xe,jt,kt,Ce,on,Le.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Bt,te,xe,Le.width,Le.height,Ce,Le.data):Z.texSubImage2D(Z.TEXTURE_2D,Bt,te,xe,jt,kt,Ce,on,Le);Ct.pixelStorei(Z.UNPACK_ROW_LENGTH,pn),Ct.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,we),Ct.pixelStorei(Z.UNPACK_SKIP_PIXELS,Fi),Ct.pixelStorei(Z.UNPACK_SKIP_ROWS,ln),Ct.pixelStorei(Z.UNPACK_SKIP_IMAGES,Dr),Bt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&Z.generateMipmap(Qt),Ct.unbindTexture()},this.initRenderTarget=function(b){Kt.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){at=0,it=0,gt=null,Ct.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Si,Xu=new mn,C_=Math.cos(70*Bo.DEG2RAD),je=new W,bn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,ni=class extends _r{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new ze,this._lastTargetPosition=new W,this._quat=new ze().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rs,this._sphericalDelta=new Rs,this._scale=1,this._panOffset=new W,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new W,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P_.bind(this),this._onPointerDown=R_.bind(this),this._onPointerUp=I_.bind(this),this._onContextMenu=B_.bind(this),this._onMouseWheel=N_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=F_.bind(this),this._onTouchMove=O_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=k_.bind(this),this._interceptControlUp=z_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=bn:n>Math.PI&&(n-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<C_?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function R_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function P_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function I_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function L_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Ac)}function D_(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function U_(i){this.enabled!==!1&&this._handleKeyDown(i)}function F_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Ee.NONE;break}this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Ee.NONE;break}this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Ac)}function O_(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function B_(i){this.enabled!==!1&&i.preventDefault()}function k_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new Jt("#4a4a5c"),G_=new Jt("#FFE45C");function Ku(i){let t=i.kanvas,e=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,u=c;l.setPixelRatio(u);let d=new yn;d.background=new Jt(Yu);let f=new Fe(32,1,.1,400),m=new ni(f,t);m.maxPolarAngle=1.35,m.minDistance=3,m.maxDistance=120,m.zoomToCursor=!0,d.add(new vn(16777215,5921408,2));let M=new nn(16777215,1.9);M.position.set(-6,14,9),d.add(M);let p=new W,g=1/1e3,S=n.map(U=>{let st=[];return U.d.split("M").slice(1).forEach(Y=>{let mt=Y.match(/-?\d+(\.\d+)?/g).map(Number),L=mt[0],rt=mt[1],xt=[[L*g,rt*g]];for(let Tt=2;Tt+1<mt.length;Tt+=2)L+=mt[Tt],rt+=mt[Tt+1],xt.push([L*g,rt*g]);xt.length>3&&st.push(xt)}),st}),I=U=>{let st=0;return U.forEach((Y,mt)=>{let L=U[(mt+1)%U.length];st+=Y[0]*L[1]-L[0]*Y[1]}),st/2},C=n.map(U=>U.negeri==="12"||U.negeri==="13"||U.negeri==="15"),B=U=>{let st=1e9,Y=1e9,mt=-1e9,L=-1e9;return S.forEach((rt,xt)=>{U(xt)&&rt.forEach(Tt=>Tt.forEach(Nt=>{st=Math.min(st,Nt[0]),Y=Math.min(Y,Nt[1]),mt=Math.max(mt,Nt[0]),L=Math.max(L,Nt[1])}))}),[st,Y,mt,L]},A=B(U=>!C[U]),_=A,w=B(U=>C[U]),k=[],E=[],V=[],j=[],J=[],$=[],X=[];S.forEach((U,st)=>{let Y=C[st]?1:0;U.forEach(mt=>{let L=I(mt)>0?mt.slice().reverse():mt,rt=L.map(Nt=>new Rt(Nt[0],Nt[1])),xt=[];try{xt=Kn.triangulateShape(rt,[])}catch{return}let Tt=(Nt,Yt,se,Te,fe,Ie)=>{k.push(Nt,Yt,se),E.push(Te,fe,Ie),V.push(st),j.push(Y)};xt.forEach(Nt=>{let[Yt,se,Te]=Nt.map(fe=>L[fe]);(se[0]-Yt[0])*(Te[1]-Yt[1])-(Te[0]-Yt[0])*(se[1]-Yt[1])>0&&([se,Te]=[Te,se]),[Yt,se,Te].forEach(fe=>Tt(fe[0],1,fe[1],0,1,0))}),L.forEach((Nt,Yt)=>{let se=L[(Yt+1)%L.length],Te=se[0]-Nt[0],fe=se[1]-Nt[1],Ie=Math.hypot(Te,fe)||1,Ze=fe/Ie,Ui=-Te/Ie;[[Nt,0],[Nt,1],[se,1],[Nt,0],[se,1],[se,0]].forEach(([Hn,Os])=>Tt(Hn[0],Os,Hn[1],-Ze*-1,0,-Ui*-1)),J.push(Nt[0],1,Nt[1],se[0],1,se[1]),$.push(st,st),X.push(Y,Y)})})});let at=new en(new Float32Array(s*2*4),s,2,Rn,an),it=at.image.data,gt={value:new Rt},ct={value:1},ft={value:0},Pt={value:-1},It=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function Ot(U,st){return U.onBeforeCompile=Y=>{Y.uniforms.tD={value:at},Y.uniforms.uB=gt,Y.uniforms.uS=ct,Y.uniforms.uR=ft,Y.uniforms.uA=Pt,Y.vertexShader=It+Y.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${st?"+.006":""},position.z*sk+uB.y*bor);`),st||(Y.fragmentShader=`varying vec3 vW;
`+Y.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},U}let pt=(U,st)=>new be(U,st),St=new en(new Uint8Array([110,190,255]),3,1,dn);St.needsUpdate=!0;let Et=new qe;Et.setAttribute("position",pt(k,3)),Et.setAttribute("normal",pt(E,3)),Et.setAttribute("kw",pt(V,1)),Et.setAttribute("bor",pt(j,1));let Ut=new qe;Ut.setAttribute("position",pt(J,3)),Ut.setAttribute("kw",pt($,1)),Ut.setAttribute("bor",pt(X,1));let wt=new pe(Et,Ot(new rn({gradientMap:St,side:Ye}))),Dt=new Hi(Ut,Ot(new Ti({color:Yu}),1));wt.frustumCulled=Dt.frustumCulled=!1,d.add(wt,Dt);let $t=S.map(U=>{let st=0,Y=[0,0];return U.forEach(mt=>Kn.triangulateShape(mt.map(L=>new Rt(L[0],L[1])),[]).forEach(L=>{let rt=L.map(Tt=>mt[Tt]),xt=Math.abs(I(rt));xt>st&&(st=xt,Y=[(rt[0][0]+rt[1][0]+rt[2][0])/3,(rt[0][1]+rt[1][1]+rt[2][1])/3])})),Y}),Gt=U=>C[U]?[$t[U][0]+gt.value.x,$t[U][1]+gt.value.y]:[$t[U][0]*ct.value,$t[U][1]*ct.value],Ht=new pe(new Oe(.018,.018,.6,8),new Se({color:"#FFE45C"}));Ht.visible=!1,d.add(Ht);let ee=.09,ut=new Float32Array(s).fill(ee),yt=new Float32Array(s).fill(ee),Mt=new Float32Array(s),At=n.map(()=>Zu.clone()),bt=[],Ft=!1,Lt=0,ie=0,Xt=[],zt=null,Z=1,le="semua",Zt=0,ne={fps:0},Ct=U=>ee+.06+Math.max(0,Math.min(1,U))*.5,he=matchMedia("(prefers-reduced-motion: reduce)").matches;function Kt(){for(let U=0;U<s;U++){let st=U*4,Y=At[U];it[st]=Y.r,it[st+1]=Y.g,it[st+2]=Y.b,it[st+3]=ut[U],it[(s+U)*4]=Mt[U]}if(at.needsUpdate=!0,r>=0){let U=Gt(r);Ht.position.set(U[0],ut[r]+.3,U[1])}}function Wt(){!Ft&&!a&&(Ft=!0,requestAnimationFrame(D))}function D(U){if(Ft=!1,a)return;let st=U-Lt,Y=Math.min(120,st||16);if(Lt=U,st>0&&st<250){if(Xt.push(st),Xt.length>=24){let Nt=1e3*Xt.length/Xt.reduce((Yt,se)=>Yt+se,0);if(Xt=[],ne.fps=Math.round(Nt),Nt<45&&h>1)h=Math.max(1,h-.25);else if(Nt<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(Nt)),a))return}else o=0}}else Xt=[];let mt=bt;if(bt=[],bt=mt.filter(Nt=>Nt(U,Y)!==!0).concat(bt),a)return;let rt=!1,xt=1-Math.pow(.004,Y/600),Tt=Math.pow(.02,Y/600);for(let Nt=0;Nt<s;Nt++){let Yt=yt[Nt]-ut[Nt];Math.abs(Yt)>.001?(ut[Nt]+=Yt*xt,rt=!0):ut[Nt]=yt[Nt],Mt[Nt]>.01?(Mt[Nt]*=Tt,rt=!0):Mt[Nt]=0}Kt(),u!==h&&(u=h,l.setPixelRatio(u)),l.render(d,f),x(),clearTimeout(ie),bt.length||rt?Wt():h<c&&(ie=setTimeout(()=>{!Ft&&!a&&(u=c,l.setPixelRatio(u),l.render(d,f))},300))}function x(){let U=i.label;if(r<0){U.hidden=!0;return}let st=Gt(r);p.set(st[0],ut[r]+.62,st[1]).project(f),U.hidden=p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>1,U.style.transform=`translate(${(p.x+1)/2*e.clientWidth}px,${(1-p.y)/2*e.clientHeight}px) translate(-50%,-100%)`}m.addEventListener("change",Wt);let q=!0;function lt(){let U=e.getBoundingClientRect();q=U.width/U.height<1.15,ct.value=q?1.35:1;let st=ct.value;gt.value.set(q?A[0]*st-.2-w[0]:A[2]+.5-w[0],q?A[3]*st-.75-w[1]:(A[1]+A[3])/2-(w[1]+w[3])/2+.6)}function N(U){let st=gt.value,Y=_.map(L=>L*ct.value),mt=[w[0]+st.x,w[1]+st.y,w[2]+st.x,w[3]+st.y];if(U==="sem")return Y;if(U==="bor")return mt;if(U==="anda"){let L=Gt(r),rt=.62*ct.value;return[L[0]-rt,L[1]-rt,L[0]+rt,L[1]+rt]}return[Math.min(Y[0],mt[0]),Math.min(Y[1],mt[1]),Math.max(Y[2],mt[2]),Math.max(Y[3],mt[3])]}function nt(U,st){let[Y,mt,L,rt]=N(U),xt=new W((Y+L)/2,0,(mt+rt)/2),Tt=U==="anda"?.95:q?.98:.86,Nt=new W(Math.sin(st||0)*Math.cos(Tt),Math.sin(Tt),Math.cos(st||0)*Math.cos(Tt)),Yt=f.clone(),se=1,Te=150,fe=q?.97:.93;for(let Ie=0;Ie<26;Ie++){let Ze=(se+Te)/2;Yt.position.copy(xt).addScaledVector(Nt,Ze),Yt.lookAt(xt),Yt.updateMatrixWorld();let Ui=!0;[[Y,mt],[L,mt],[Y,rt],[L,rt]].forEach(([Hn,Os])=>[0,.5].forEach(Lr=>{p.set(Hn,Lr,Os).project(Yt),(p.z>1||Math.abs(p.x)>fe||p.y>.8||p.y<-fe)&&(Ui=!1)})),Ui?Te=Ze:se=Ze}return[xt.clone().addScaledVector(Nt,Te),xt]}let et=0;function T(U,st,Y){U==="anda"&&r<0&&(U="semua"),U!=="anda"&&(le=U),i.pandang&&i.pandang(U);let mt=++et,L=ft.value,rt=U==="anda"?1:0,[xt,Tt]=nt(U),Nt=f.position.clone(),Yt=m.target.clone();m.enabled=!1;let se=Ie=>{ft.value=L+(rt-L)*Ie,f.position.lerpVectors(Nt,xt,Ie),m.target.lerpVectors(Yt,Tt,Ie),f.lookAt(m.target)},Te=()=>{m.enabled=!0,m.update(),Wt()};if(st||he){se(1),Te();return}let fe=0;bt.push(Ie=>{if(mt!==et)return!0;fe=fe||Ie;let Ze=Math.min(1,(Ie-fe)/(Y||1100));if(se(Ze<.5?4*Ze*Ze*Ze:1-Math.pow(-2*Ze+2,3)/2),Ze>=1)return Te(),!0}),Wt()}function P(U,st,Y){At[st].set(U.warna[st]),yt[st]=Ct(U.tinggi[st]),Y||(Mt[st]=1),Zt++,U.isytihar(st)}function H(U){zt=null,bt=[],et++,Zt=0,r=U??-1,Pt.value=r,Ht.visible=r>=0;for(let st=0;st<s;st++)yt[st]=ee,ut[st]=ee,Mt[st]=0,At[st].copy(st===r?G_:Zu);T("semua",!0)}function R(U){if(H(U.anda),zt=U,he){v();return}let st=0,Y=!1;bt.push((mt,L)=>{if(zt!==U)return!0;if(Y)return!1;st+=L*Z;let rt=Math.min(1,st/26e3),xt=Math.floor((rt<.12?rt*.45:.054+(rt-.12)*1.075)*(s+.5));for(;Zt<Math.min(s,xt);){let Tt=U.turut[Zt];if(Tt===U.anda&&U.duel)return Y=!0,y(U,()=>{Y=!1}),!1;P(U,Tt)}if(Zt>=s)return zt=null,U.siap(),!0}),Wt()}function y(U,st){let Y=0;T("anda",!1,1300),U.duelMula(),bt.push((mt,L)=>{if(zt!==U)return!0;Y+=L*Z/U.duel.ms;let rt=Math.min(1,Math.max(0,Y-.18)/.82);if(rt>.02&&At[r].set(U.duel.warna(rt)),yt[r]=.22+rt*.3,U.duelKira(rt),rt>=1){P(U,r),yt[r]=.6,U.duelTamat();let xt=0;return bt.push((Tt,Nt)=>{if(zt!==U)return!0;if(xt+=Nt*Z,xt>2800)return T("semua"),st(),!0}),!0}})}function v(){let U=zt;if(U){for(zt=null;Zt<s;)P(U,U.turut[Zt],!0);T("semua"),U.siap(),Wt()}}let G=new pi,O=new Rt,K=new mn(new W(0,1,0),0),ot=null,vt=(U,st,Y)=>{let mt=!1;for(let L=0,rt=U.length-1;L<U.length;rt=L++)U[L][1]>Y!=U[rt][1]>Y&&st<(U[rt][0]-U[L][0])*(Y-U[L][1])/(U[rt][1]-U[L][1])+U[L][0]&&(mt=!mt);return mt};function F(U,st){let Y=t.getBoundingClientRect();O.set((U-Y.left)/Y.width*2-1,1-(st-Y.top)/Y.height*2),G.setFromCamera(O,f);for(let mt=.75;mt>=0;mt-=.02)if(K.constant=-mt,!!G.ray.intersectPlane(K,p))for(let L=0;L<s;L++){if((ft.value>.5&&L!==r?.1:ut[L])<mt-.02)continue;let rt=C[L]?p.x-gt.value.x:p.x/ct.value,xt=C[L]?p.z-gt.value.y:p.z/ct.value;if(S[L].some(Tt=>vt(Tt,rt,xt)))return L}return-1}t.addEventListener("pointerdown",U=>{ot=[U.clientX,U.clientY]}),t.addEventListener("pointercancel",()=>{ot=null}),t.addEventListener("pointerup",U=>{ot&&Math.hypot(U.clientX-ot[0],U.clientY-ot[1])<=8&&i.ketik&&i.ketik(F(U.clientX,U.clientY))}),t.addEventListener("webglcontextlost",U=>{U.preventDefault(),!a&&i.hilang&&i.hilang()});function z(){let U=e.getBoundingClientRect();!U.width||!U.height||a||(l.setSize(U.width,U.height,!1),f.aspect=U.width/U.height,f.updateProjectionMatrix(),lt(),T(ft.value>.5?"anda":le,!0))}let Q=new ResizeObserver(z);return Q.observe(e),z(),Object.assign(ne,{sedia:H,mula:R,langkau:v,ke:U=>T(U),laju:U=>{Z=U},isytihar:()=>Zt,skrin:U=>{let st=Gt(U),Y=t.getBoundingClientRect();return p.set(st[0],ut[U],st[1]).project(f),[Y.left+(p.x+1)/2*Y.width,Y.top+(1-p.y)/2*Y.height]},mati:()=>{a=!0,clearTimeout(ie),Q.disconnect(),m.dispose(),Et.dispose(),Ut.dispose(),at.dispose(),wt.material.dispose(),Dt.material.dispose(),l.dispose()}})}function Qe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);let m=Ju(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new We(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let M=h.getComponent(d,m);o.setComponent(d+u,m,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var V_=new Float64Array(1),Jv=new Int32Array(V_.buffer);var Cc="#111111";function $u(i){let t=i.kanvas,e=i.bekas,n=!1,s=0,r=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new yn;c.background=new Jt("#FFE45C");let h=new Fe(30,1,.1,300),u=new ni(h,t);u.enablePan=!1,u.minPolarAngle=.55,u.maxPolarAngle=1.42,u.minAzimuthAngle=.04,u.maxAzimuthAngle=1.35,u.minDistance=6,u.maxDistance=90;let d=new vn(16777215,13482378,2);c.add(d);let f=new nn(16777215,1.8);f.position.set(6,12,9),c.add(f);let m=new en(new Uint8Array([140,205,255]),3,1,dn);m.needsUpdate=!0;let M=new rn({vertexColors:!0,gradientMap:m}),p=new Se({color:Cc,side:Pe}),g=null,S=.045,I=new ge,C=new ze,B=new un,A=new W,_=new W(1,1,1);function w(T,P,H,R,y,v,G,O,K){I.compose(A.set(R,y,v),C.setFromEuler(B.set(O||0,G||0,K||0)),_),T.applyMatrix4(I);let ot=new Jt(H),vt=T.attributes.position.count,F=new Float32Array(vt*3);for(let z=0;z<vt;z++)F[z*3]=ot.r,F[z*3+1]=ot.g,F[z*3+2]=ot.b;T.setAttribute("color",new We(F,3)),g.g.push(T),P&&(P.applyMatrix4(I),g.h.push(P))}let k=(T,P,H,R,y,v,G,O,K,ot)=>w(new de(T,P,H),new de(T+S*2,P+S*2,H+S*2),R,y,v+P/2,G,O,K,ot),E=(T,P,H,R,y,v,G,O)=>w(new de(T,P,H),null,R,y,v+P/2,G,O),V=(T,P,H,R,y,v,G,O,K,ot)=>w(new Oe(T,P,H,ot||14),new Oe(T+S,P+S,H+S*2,ot||14),R,y,v+H/2,G,0,O,K),j=(T,P,H,R,y,v)=>{let G=new Ge(T,14,10),O=new Ge(T+S,14,10);v&&(G.scale(1,v,1),O.scale(1,v,1)),w(G,O,P,H,R,y)},J=null,$=[];function X(T,P,H,R,y,v){v=v||{},g={g:[],h:[],t:[]},R();let G=new De;if(g.g.length){let O=new pe(Qe(g.g),M);O.userData.b=G,G.add(O)}return g.h.length&&G.add(new pe(Qe(g.h),p)),g.t.forEach(O=>{O.userData.b=G,G.add(O)}),G.position.set(P,v.y||0,H),G.rotation.y=v.ry||0,G.userData={nama:T,info:y,lantai:!!v.lantai},J.add(G),$.push(G),G}function at(T,P,H,R,y,v,G){let O=document.createElement("canvas"),K=180;O.width=Math.round(T*K),O.height=Math.round(P*K);let ot=O.getContext("2d");v(ot,O.width,O.height);let vt=new zn(O);vt.colorSpace=He,vt.anisotropy=4;let F=new pe(new sn(T,P),new Se({map:vt}));F.position.set(H,R,y),F.rotation.y=G||0,g.t.push(F)}let it=(T,P,H,R,y,v,G)=>{T.fillStyle=v||Cc,T.font=`800 ${y}px "Plus Jakarta Sans", sans-serif`,T.textAlign=G||"center",T.textBaseline="middle",T.fillText(P,H,R)},gt="#a9683a",ct="#7a4524",ft=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function Pt(T,P,H,R,y,v){let G=H?.55:.85;H||(V(.13,.13,.85,"#2b2f3a",-.14,0,0),V(.13,.13,.85,"#2b2f3a",.14,0,0)),V(.3,.36,.75,T,0,G,0),V(.09,.09,.55,T,-.4,G+.12,.12,-.5),V(.09,.09,.55,T,.4,G+.12,.12,-.5),R?(j(.33,R,0,G+1,-.03,1.15),j(.24,ft[P],0,G+1.02,.13)):(j(.27,ft[P],0,G+1,0,1.1),j(.275,y||"#1b1713",0,G+1.12,-.06,.8),v&&j(.29,y||"#1b1713",0,G+.92,-.12,1.2)),E(.05,.06,.03,"#111",-.09,G+1,R?.36:.27),E(.05,.06,.03,"#111",.09,G+1,R?.36:.27)}let It=T=>{k(.62,.07,.6,T,0,.48,0),k(.62,.6,.07,T,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([P,H])=>k(.07,.48,.07,T,P,0,H))},Ot=(T,P)=>{V(.34,.38,.08,"#30303a",0,0,0),V(.06,.06,.4,"#30303a",0,.08,0),k(.75,.14,.7,T,0,.48,0),k(.75,P||.8,.13,T,0,.62,-.36)},pt=T=>{k(.8,.16,.75,T,0,.42,0),k(.8,.6,.14,T,0,.55,.36),k(.1,.5,.75,ct,-.42,0,0),k(.1,.5,.75,ct,.42,0,0)},St=(T,P)=>{k(T,.4,.9,P,0,.12,0),k(T,.65,.25,P,0,.4,-.42),k(.25,.62,.95,P,-T/2,.12,0),k(.25,.62,.95,P,T/2,.12,0)},Et=T=>{V(.28*T,.2*T,.45*T,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([P,H,R,y])=>j(y*T,"#2f8f4e",P*T,H*T,R*T,1.2))},Ut=T=>{k(.75,.5*T,.65,"#8f9bab",0,0,0);for(let P=0;P<T;P++)E(.62,.4,.03,"#b3becb",0,.05+.5*P,.33),E(.2,.06,.05,"#111",0,.24+.5*P,.36)},wt=(T,P,H)=>{k(T,P,.4,ct,0,0,0);let R=Math.round(P/.7),y=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let v=0;v<R;v++){let G=.12+v*(P-.1)/R;if(E(T-.16,(P-.1)/R-.12,.02,"#4d2a14",0,G,.2),v<H)for(let O=-T/2+.2,K=v;O<T/2-.2;O+=.16,K++)E(.12,.34+K*7%3*.06,.2,y[(K*5+v)%6],O,G,.22)}},Dt=(T,P,H,R)=>{V(.13*R,.16*R,.1*R,"#4d2a14",T,P,H),V(.03*R,.03*R,.14*R,"#F2B705",T,P+.1*R,H),V(.17*R,.07*R,.24*R,"#F2B705",T,P+.24*R,H)},$t=T=>{if(V(.26,.3,.1,"#7a4524",0,0,0),V(.035,.035,2.5,"#d9b13b",0,.1,0),j(.08,"#F2B705",0,2.66,0),T==="my"){for(let P=0;P<7;P++)E(.9,.11,.05,P%2?"#ffffff":"#C8102E",.5,1.72+P*.11,0);E(.46,.46,.07,"#1f3a93",.27,2.03,0),E(.16,.16,.09,"#F2B705",.24,2.18,0,0),k(.9,.77,.02,"#ffffff",.5,1.72,0)}else k(.9,.77,.05,yt.bendera.u,.5,1.72,0),E(.9,.18,.07,yt.bendera.c,.5,2.015,0)};function Gt(T,P,H){k(T+.2,P+.2,.1,"#fffdf0",0,-.1,0),E(T,P,.04,"#8fd3f7",0,0,.05);let R=T/2,y=.08;if(H===0&&(E(T,P*.3,.03,"#4da35a",0,0,y),E(.7,.45,.04,"#c98a4b",-R*.35,P*.22,y+.02),E(.9,.16,.05,"#8c2f20",-R*.35,P*.22+.45,y+.02),[[.35,.95],[.7,.75]].forEach(([v,G])=>{E(.06,G,.04,"#7a4524",R*v,P*.2,y+.02),E(.5,.1,.04,"#2f8f4e",R*v,P*.2+G,y+.03,0),E(.1,.3,.04,"#2f8f4e",R*v,P*.2+G-.08,y+.04)})),H===1&&(E(T,P*.18,.03,"#8b8f99",0,0,y),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((v,G)=>{let O=-R+(G+.5)*T/5;E(T/5-.03,P*.5,.04,v,O,P*.16,y+.02),E(T/5-.12,.14,.05,"#3a4a63",O,P*.46,y+.03)})),H>=2){let v=Math.round(T*2.4),G=H===2?.55:H===3?.78:.6;H===4&&(E(T,P*.24,.03,"#4aa7d8",0,0,y),E(T,.06,.04,"#e8e3d0",0,P*.24,y+.01));for(let O=0;O<v;O++){let K=(O*73+17)%41/41,ot=P*(.2+K*G),vt=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][O%4],F=-R+(O+.5)*T/v;E(T/v-.02,ot,.03,vt,F,H===4?P*.24:0,y+.02);for(let z=.15;z<ot-.12;z+=.2)E(T/v*.5,.06,.04,"#ffe9a0",F,(H===4?P*.24:0)+z,y+.03)}}E(.07,P,.1,"#fffdf0",0,0,.09),T>3&&(E(.07,P,.1,"#fffdf0",-T/4,0,.09),E(.07,P,.1,"#fffdf0",T/4,0,.09))}let Ht=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],ee=Ht[0],ut=0,yt=null;function Mt(T){yt=T,ut=T.stres;let P=Ht[T.tahap];ee=P;let{W:H,D:R,H:y,id:v}=P,G=-H/2,O=-R/2;J=new De,$=[],X("Bilik",0,0,()=>{k(H,.3,R,P.l,0,-.3,0);for(let Y=1;Y<H;Y++)E(.03,.012,R,At(P.l,.86),G+Y,0,0);if(k(H+.25,y,.25,P.d1,-.125,0,O-.125),k(.25,y,R,P.d2,G-.125,0,0),E(H,.22,.05,v>2?ct:"#fffdf0",0,0,O+.03),E(.05,.22,R,v>2?ct:"#fffdf0",G+.03,0,0),v===4){for(let Y=0;Y<6;Y++){let mt=G+1+Y*(H-2)/5;Math.abs(mt)>3.3&&V(.28,.32,y,"#fffaf0",mt,0,O+.3)}E(H,.3,.12,"#d9b13b",0,y-.4,O+.06),E(.12,.3,R,"#d9b13b",G+.06,y-.4,0)}},null,{lantai:1}),v>=2&&X("Permaidani",v===4?0:-.2,v===4?.8:.6,()=>{let Y=H*.62,mt=R*.55;k(Y,.05,mt,v===4?"#1f3a93":v===3?"#8f1d2c":"#2f6f62",0,0,0),E(Y-.5,.06,mt-.5,v===4?"#2a4fc0":v===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let K=[2.2,2.6,3.2,4.8,6][v],ot=[1.3,1.5,1.8,2.5,3.6][v];X("Tingkap",v===4?0:H*.12,O+.06,()=>Gt(K,ot,v),1,{y:[1.15,1.25,1.35,1.35,1.3][v]});let vt=O+[1.9,2.1,2.5,2.9,3.6][v],F=v===4?0:H*.1,z=[1.8,2,2.4,2.9,3.8][v];X("Meja",F,vt,()=>{v===0?(k(z,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([L])=>{k(.05,.78,.05,"#7b818c",L,0,-.3),k(.05,.78,.05,"#7b818c",L,0,.3)})):(k(z,.12,1.05,v===4?ct:gt,0,.78,0),k(z-.2,.74,.1,v===4?"#5f3319":ct,0,.04,.38),k(.5,.78,.9,v===4?"#5f3319":ct,-z/2+.32,0,0),k(.5,.78,.9,v===4?"#5f3319":ct,z/2-.32,0,0),v===4&&E(z-.5,.1,.03,"#d9b13b",0,.6,.45));let Y=v?.9:.85;v>=1&&(k(.75,.48,.05,"#22252e",-z*.24,Y+.14,-.1,.25),E(.66,.38,.07,"#7cc7ee",-z*.24,Y+.19,-.1,.25),k(.1,.14,.1,"#22252e",-z*.24,Y,-.12));let mt=[1,3,5][ut];for(let L=0;L<mt;L++){let rt=ut?.12+L%3*.13:.06;k(.36,rt,.28,"#fffef4",z*(ut?-.02:.2)+L*.33-(ut?.1:0),Y,L%2?.22:-.18,L*.4)}ut>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([L,rt])=>{V(.07,.06,.15,"#fff",L,Y,rt)}):V(.07,.06,.15,"#C8102E",-z*.02,Y,.28),at(v?1:.8,.2,0,Y+.13,.46,(L,rt,xt)=>{L.fillStyle=v===4?"#5f3319":"#111",L.fillRect(0,0,rt,xt);let Tt=String(yt.plat||"").toUpperCase();it(L,Tt,rt/2,xt/2+1,Math.min(xt*.5,rt*1.45/Math.max(6,Tt.length)),"#FFE45C")})},1),X("Anda",F,vt-.95,()=>{Ot(v===0?"#b8bec8":v===4?"#6b1f1f":"#2b2f3a",v===4?1.35:.75+v*.08),Pt(yt.saya.baju,yt.saya.kulit,1,yt.saya.tudung,yt.saya.rambut,yt.saya.panjang),E(.12,.12,.04,yt.saya.lencana,.16,1.08,.31)},1),X("Papan",G+.08,v===0?.4:-.2,()=>{let Y=[1.9,2.2,2.4,3,3.2][v],mt=[1.2,1.3,1.45,1.8,2][v];k(Y+.12,mt+.12,.08,v<2?"#c9ced6":"#22252e",0,-.06,0),at(Y,mt,0,mt/2,.06,(L,rt,xt)=>{L.fillStyle=v<2?"#fff":"#15151B",L.fillRect(0,0,rt,xt);let Tt=v<2?Cc:"#fff",Nt=String(yt.papan.tajuk||"").toUpperCase();it(L,Nt,rt/2,xt*.15,Math.min(xt*.115,rt*1.45/Math.max(8,Nt.length)),Tt),yt.papan.nilai.forEach((Yt,se)=>{L.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][se];let Te=xt*.6*Math.max(.02,Math.min(1,Yt/100));L.fillRect(rt*(.12+se*.165),xt*.92-Te,rt*.11,Te)}),L.fillStyle=Tt,L.fillRect(rt*.07,xt*.92,rt*.86,xt*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][v],ry:Math.PI/2}),X("Keluarga",v===0?G+.1:F-K/2-.8,v===0?-1.75:O+.08,()=>{k(.75,.6,.07,"#d9b13b",0,0,0),E(.62,.47,.09,"#bfe3f7",0,.065,0),yt.keluarga.slice(0,5).map((Y,mt,L)=>[(mt-(L.length-1)/2)*.13,Y.dewasa?.3:.2,Y.warna]).forEach(([Y,mt,L])=>{E(.11,mt*.6,.11,L,Y,.07,0),E(.1,.1,.115,ft[0],Y,.07+mt*.6,0)})},1,{y:v===0?1.4:[0,1.7,1.9,2.3,2.6][v],ry:v===0?Math.PI/2:0});let Q=Math.max(0,Math.min([1,6,8,10,14][v],yt.piala)),U=[.9,1.3,1.7,2.2,3][v];if(X("Piala",v===4?H/2-2.3:H/2-U/2-.25,O+.35,()=>{v===0?k(.8,.75,.5,"#c98a4b",0,0,0):wt(U,[0,1.6,2.3,2.6,3.2][v],[0,1,2,2,3][v]);for(let Y=0;Y<Q;Y++){let mt=Math.max(1,Math.floor(U/.42)),L=Math.floor(Y/mt),rt=-U/2+.25+Y%mt*.42;v===0?Dt(0,.75,0,1):L===0?Dt(rt,[0,1.6,2.3,2.6,3.2][v],0,.95):Dt(rt,.12+(Math.round([0,1.6,2.3,2.6,3.2][v]/.7)-1)*([0,1.6,2.3,2.6,3.2][v]-.1)/Math.round([0,1.6,2.3,2.6,3.2][v]/.7),.26,.62)}},1),v===0&&(X("Kipas",H/2-.7,-.3,()=>{V(.3,.34,.08,"#e8e8ec",0,0,0),V(.035,.035,1.25,"#9aa0aa",0,.08,0),V(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),V(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),X("Risalah",G+.75,O+.75,()=>{k(.8,.55,.6,"#c98a4b",0,0,0),k(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),E(.36,.06,.28,"#fff",.1,1.07,.05)},1),X("Bunting",0,O+.12,()=>{for(let mt=0;mt<14;mt++){let L=G+.35+mt*(H-.7)/13,rt=2.62-Math.sin(mt/13*Math.PI)*.22;E(.26,.24,.04,[yt.bunting[0],"#ffffff",yt.bunting[1]][mt%3],L,rt,0)}E(H-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([Y,mt,L],rt)=>X("Kerusi plastik",Y,mt,()=>It("#d7262e"),1,{ry:Math.PI+L}))),v>=1&&X("Penghawa dingin",H*.33,O+.22,()=>{k(1.3,.4,.32,"#fff",0,0,0),E(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:y-.75}),v>=1&&v<4&&X("Kabinet fail",G+.55,O+.5,()=>Ut(3),1),v>=1&&[[-.55],[.55]].forEach(([Y],mt)=>{v===1&&mt||X("Kerusi tetamu",F+(v===1?0:Y*1.3),vt+1.75,()=>pt(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][v]),1)}),v>=1&&X("Bendera negara",F+z/2+.9,O+.75,()=>$t("my"),1),v>=2&&yt.bendera&&X("Bendera parti",F-z/2-1.7,O+.75,()=>$t("parti"),1),v>=1&&X("Pokok",H/2-.6,R/2-.7,()=>Et(v>2?1.35:1),1),v>=2&&(X("Sofa",G+.75,R/2-2.1,()=>St([0,0,1.9,2.4,3][v],["","","#c98a4b","#3a4a63","#6b1f1f"][v]),1,{ry:Math.PI/2}),X("Meja kopi",G+2.1,R/2-2.1,()=>{k(.7,.1,1.2,ct,0,.36,0),k(.5,.36,.9,gt,0,0,0),V(.07,.06,.14,"#fff",.1,.46,.2),V(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),v>=3){let Y=v===4?[H/2-3,R/2-2.9,3.4]:[H/2-2.6,R/2-2.4,2.6];X("Meja mesyuarat",Y[0],Y[1],()=>{k(1.3,.12,Y[2],gt,0,.74,0),k(.5,.74,Y[2]-.8,ct,0,0,0);for(let mt=0;mt<3;mt++)E(.3,.02,.22,"#fff",-.35,.87,-Y[2]/2+.5+mt*(Y[2]-1)/2),E(.3,.02,.22,"#fff",.35,.87,-Y[2]/2+.5+mt*(Y[2]-1)/2)},1),[-1,0,1].forEach(mt=>[-1,1].forEach(L=>X("Kerusi mesyuarat",Y[0]+L*1.05,Y[1]+mt*(Y[2]-1)/2,()=>Ot("#2b2f3a",.6),null,{ry:L>0?-Math.PI/2:Math.PI/2})))}if(v===4&&X("Lampu gantung",0,1,()=>{V(.03,.03,1.1,"#d9b13b",0,0,0),V(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let Y=0;Y<8;Y++){let mt=Y*Math.PI/4;j(.13,"#fff6c9",Math.cos(mt)*.85,.12,Math.sin(mt)*.85)}},1,{y:y-1.1}),v>=1&&X("Kerusi plastik lama",G+(v===4?.8:1.55),O+(v===4?.9:.65),()=>It("#d7262e"),1,{ry:.6}),[[],[[H*.28,.8,"#2a4fc0",1,"#e8344f"]],[[H*.33,.3,"#137a55",2,null],[G+3.3,R/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[H*.36,-1.6,"#22252e",3,null],[-H*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[H*.22,-1.9,"#22252e",3,null],[-H*.3,-1.5,"#1f3a93",1,"#C8102E"],[G+3.6,1.2,"#22252e",2,null]]][v].forEach(([Y,mt,L,rt,xt],Tt)=>X("Kakitangan",Y,mt,()=>{Pt(L,rt,0,xt),k(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(F-Y,vt-mt)})),ut>1)for(let Y=0;Y<9+v*4;Y++)X("Kertas",F+(Y*37%23/23-.5)*H*.5,vt+.9+Y*53%19/19*R*.35,()=>E(.32+v*.05,.015,.24+v*.04,"#fffef4",0,.06,0,Y),null,{lantai:1});return J}function At(T,P){return"#"+new Jt(T).multiplyScalar(P).getHexString()}let bt=!1,Ft=[],Lt=[],ie=0,Xt=0,zt=null,Z={fps:0},le=matchMedia("(prefers-reduced-motion: reduce)").matches;function Zt(){!bt&&!n&&(bt=!0,requestAnimationFrame(ne))}function ne(T){if(bt=!1,n)return;let P=T-ie;if(ie=T,P>0&&P<250){if(Lt.push(P),Lt.length>=24){let R=1e3*Lt.length/Lt.reduce((y,v)=>y+v,0);if(Lt=[],Z.fps=Math.round(R),R<45&&o>1)o=Math.max(1,o-.25);else if(R<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(R)),n))return}else s=0}}else Lt=[];let H=Ft;Ft=[],Ft=H.filter(R=>R(T)!==!0).concat(Ft),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(Xt),Ft.length?Zt():o<a&&(Xt=setTimeout(()=>{!bt&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}u.addEventListener("change",Zt);function Ct(){let{W:T,D:P,H}=ee,R=new W(0,H*.36,0),y=(h.aspect<1?new W(.72,.86,.8):new W(.56,.58,.82)).normalize(),v=h.clone(),G=5,O=120;for(let K=0;K<24;K++){let ot=(G+O)/2;v.position.copy(R).addScaledVector(y,ot),v.lookAt(R),v.updateMatrixWorld();let vt=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([F,z])=>[-.3,H].forEach(Q=>{Q===H&&F>0&&z>0||(A.set(F*T/2,Q,z*P/2).project(v),(Math.abs(A.x)>.94||Math.abs(A.y)>.93)&&(vt=!1))})),vt?O=ot:G=ot}return[R.clone().addScaledVector(y,O),R]}let he=0;function Kt(T){let P=++he,[H,R]=Ct(),y=h.position.clone(),v=u.target.clone(),G=K=>{h.position.lerpVectors(y,H,K),u.target.lerpVectors(v,R,K),h.lookAt(u.target)};if(T||le){G(1),u.enabled=!0,u.update(),Zt();return}u.enabled=!1;let O=0;Ft.push(K=>{if(P!==he)return!0;O=O||K;let ot=Math.min(1,(K-O)/900);if(G(1-Math.pow(1-ot,3)),ot>=1)return u.enabled=!0,u.update(),!0}),Zt()}function Wt(T){c.remove(T),T.traverse(P=>{P.geometry&&P.geometry.dispose(),P.material&&P.material!==M&&P.material!==p&&(P.material.map&&P.material.map.dispose(),P.material.dispose())})}function D(T,P){let H=zt;zt=Mt(T),c.add(zt),H&&Wt(H),d.intensity=[2,1.75,1.35][T.stres],f.intensity=[1.8,1.6,1.25][T.stres];let R=$.slice(),y=zt;if(!P&&!le){R.forEach((G,O)=>{O&&G.scale.setScalar(.001)});let v=0;Ft.push(G=>{if(y!==zt)return!0;v=v||G;let O=!0;return R.forEach((K,ot)=>{if(!ot)return;let vt=Math.max(0,Math.min(1,(G-v-250-ot*38)/380)),F=vt<=0?.001:1+2.4*Math.pow(vt-1,3)+1.4*Math.pow(vt-1,2);K.scale.setScalar(Math.max(.001,F)),vt<1&&(O=!1)}),O})}Kt(P)}function x(){Ft=[],he++,u.enabled=!0,$.forEach(T=>T.scale.setScalar(1)),Kt(!0)}let q=new pi,lt=new Rt,N=null;t.addEventListener("pointerdown",T=>{N=[T.clientX,T.clientY]}),t.addEventListener("pointercancel",()=>{N=null}),t.addEventListener("pointerup",T=>{if(!zt||!N||Math.hypot(T.clientX-N[0],T.clientY-N[1])>8)return;let P=t.getBoundingClientRect();lt.set((T.clientX-P.left)/P.width*2-1,1-(T.clientY-P.top)/P.height*2),q.setFromCamera(lt,h);let H=q.intersectObject(zt,!0).map(y=>{let v=y.object;for(;v&&!(v.userData&&v.userData.nama);)v=v.parent;return v}).filter(Boolean)[0],R=H&&H.userData.info;if(i.ketik(R?H.userData.nama:null),R&&!le){let y=0;Ft.push(v=>{y=y||v;let G=Math.min(1,(v-y)/360);return H.scale.setScalar(1+Math.sin(G*Math.PI)*.12),G>=1}),Zt()}}),t.addEventListener("webglcontextlost",T=>{T.preventDefault(),!n&&i.hilang&&i.hilang()});function nt(){let T=e.getBoundingClientRect();n||!T.width||!T.height||(r.setSize(T.width,T.height,!1),h.aspect=T.width/T.height,h.updateProjectionMatrix(),zt&&Kt(!0),Zt())}let et=new ResizeObserver(nt);return et.observe(e),nt(),Object.assign(Z,{pasang:D,siap:x,barang:()=>$.map(T=>T.userData.nama),bil:T=>$.filter(P=>P.userData.nama===T).length,skrin:T=>{let P=$.find(y=>y.userData.nama===T);new Ln().setFromObject(P).getCenter(A).project(h);let R=t.getBoundingClientRect();return[R.left+(A.x+1)/2*R.width,R.top+(1-A.y)/2*R.height]},mati:()=>{n=!0,clearTimeout(Xt),et.disconnect(),u.dispose(),zt&&Wt(zt),M.dispose(),p.dispose(),m.dispose(),r.dispose()}})}var ju="#111111";function Qu(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let u=new yn,d=new Fe(34,1,.1,300),f=new ni(d,t);f.enablePan=!1,f.minPolarAngle=.4,f.maxPolarAngle=1.5,f.minDistance=4,f.maxDistance=75;let m=new vn(13227263,5525642,2.1);u.add(m);let M=new nn(16773320,1.7);M.position.set(7,12,9),u.add(M);let p=new nn(16769696,1.2);p.position.set(0,7,-14),u.add(p);let g=new en(new Uint8Array([120,195,255]),3,1,dn);g.needsUpdate=!0;let S=new rn({vertexColors:!0,gradientMap:g}),I=new Se({color:ju,side:Pe}),C=new Se({vertexColors:!0}),B=null,A=.05,_=new ge,w=new ze,k=new un,E=new W,V=new W(1,1,1);function j(F,z){let Q=new Jt(z),U=F.attributes.position.count,st=new Float32Array(U*3);for(let Y=0;Y<U;Y++)st[Y*3]=Q.r,st[Y*3+1]=Q.g,st[Y*3+2]=Q.b;return F.setAttribute("color",new We(st,3)),F}function J(F,z,Q,U,st,Y,mt,L,rt,xt){_.compose(E.set(U,st,Y),w.setFromEuler(k.set(L||0,mt||0,rt||0)),V),F.applyMatrix4(_),j(F,Q),(xt?B.n:B.g).push(F),z&&(z.applyMatrix4(_),B.h.push(z))}let $=(F,z,Q,U,st,Y,mt,L,rt,xt)=>J(new de(F,z,Q),new de(F+A*2,z+A*2,Q+A*2),U,st,Y+z/2,mt,L,rt,xt),X=(F,z,Q,U,st,Y,mt,L)=>J(new de(F,z,Q),null,U,st,Y+z/2,mt,L),at=(F,z,Q,U,st,Y,mt,L)=>J(new de(F,z,Q),null,U,st,Y+z/2,mt,L,0,0,1),it=(F,z,Q,U,st)=>J(new Ge(F,8,6),null,z,Q,U,st,0,0,0,1),gt=(F,z,Q,U,st,Y,mt,L,rt,xt)=>J(new Oe(F,z,Q,xt||12),new Oe(F+A,z+A,Q+A*2,xt||12),U,st,Y+Q/2,mt,0,L,rt),ct=(F,z,Q,U,st,Y)=>{let mt=new Ge(F,14,10),L=new Ge(F+A,14,10);Y&&(mt.scale(1,Y,1),L.scale(1,Y,1)),J(mt,L,z,Q,U,st)};function ft(F,z,Q,U,st,Y){let mt=B;B={g:[],h:[],n:[],t:[]},F();let L=new De;return[["g",S],["h",I],["n",C]].forEach(([rt,xt])=>{B[rt].length&&L.add(new pe(Qe(B[rt]),xt))}),B.t.forEach(rt=>L.add(rt)),L.position.set(z||0,Q||0,U||0),L.rotation.y=st||0,(Y||At).add(L),B=mt,L}function Pt(F,z,Q,U,st,Y,mt){let L=document.createElement("canvas"),rt=110;L.width=Math.round(F*rt),L.height=Math.round(z*rt),Y(L.getContext("2d"),L.width,L.height);let xt=new zn(L);xt.colorSpace=He,xt.anisotropy=4;let Tt=new pe(new sn(F,z),new Se({map:xt}));Tt.position.set(Q,U,st),Tt.rotation.y=mt||0,B.t.push(Tt)}let It=(F,z,Q,U,st,Y)=>{F.fillStyle=Y,F.font=`800 ${st}px "Plus Jakarta Sans", sans-serif`,F.textAlign="center",F.textBaseline="middle",F.fillText(z,Q,U)},Ot=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],pt=7,St=()=>(pt=pt*16807%2147483647)/2147483647,Et={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Ut(F,z){return F.onBeforeCompile=Q=>{Object.assign(Q.uniforms,Et),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${z?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},F.customProgramCacheKey=()=>"orang"+(z?1:0),F}let wt=Ut(new rn({gradientMap:g})),Dt=Ut(new Se({color:ju,side:Pe})),$t=Ut(new rn({gradientMap:g}),1),Gt=Ut(new Se({})),Ht=(F,z,Q,U)=>(F.translate(z,Q,U),F),ee=F=>(F.deleteAttribute("uv"),F),ut=(F,z,Q,U,st)=>Ht(new Oe(F,z,Q,st||8),0,U,0),yt=(F,z,Q,U)=>{let st=new Ge(F,9,7);return st.scale(1,U||1,1),Ht(st,0,z,Q||0)},Mt={badan:ut(.2,.27,.8,.75),kaki:ut(.17,.15,.4,.2),kepala:yt(.21,1.32,0,1.08),rambut:yt(.225,1.4,-.05,.85),tudung:yt(.265,1.29,-.045,1.2),muka:yt(.18,1.32,.1,1),songkok:ut(.2,.22,.18,1.53),mata:Qe([Ht(new de(.04,.05,.03),-.07,1.35,1*.2),Ht(new de(.04,.05,.03),.07,1.35,.2)]),mataT:Qe([Ht(new de(.04,.05,.03),-.07,1.35,.275),Ht(new de(.04,.05,.03),.07,1.35,.275)]),luar:Qe([ut(.245,.315,.88,.75),yt(.265,1.34,-.02,1.12)]),luarT:Qe([ut(.245,.315,.88,.75),yt(.31,1.29,-.045,1.19)]),lengan:Qe([(()=>{let F=new de(.1,.55,.1);return F.rotateZ(.3),Ht(F,-.33,1.35,0)})(),(()=>{let F=new de(.1,.55,.1);return F.rotateZ(-.3),Ht(F,.33,1.35,0)})()]),bendera:Qe([Ht(new de(.03,.9,.03),.42,1.75,0),Ht(new de(.46,.3,.03),.66,2.04,0)]),telefon:Ht(new de(.13,.2,.03),-.24,1.6,.28),kerusi:Qe([Ht(new de(.5,.06,.36),0,.42,-.12),Ht(new de(.5,.5,.06),0,.72,-.24),Ht(new de(.4,.42,.24),0,.21,-.12)])},At,bt,Ft,Lt=[],ie=[],Xt=null,zt="#C8102E",Z="#ffffff",le=F=>{let z=new Jt(F);return .3*z.r+.6*z.g+.1*z.b>.45},Zt=(F,z)=>"#"+new Jt(F).multiplyScalar(z).getHexString(),ne=F=>F.traverse(z=>{z.geometry&&z.geometry.dispose(),z.material&&![S,I,C,wt,Dt,$t,Gt].includes(z.material)&&(z.material.map&&z.material.map.dispose(),z.material.dispose()),z.isInstancedMesh&&z.dispose()});function Ct(F){bt&&(bt.removeFromParent(),ne(bt)),bt=new De,At.add(bt),pt=11;let z=[],Q=F===2?25:22;for(let L=0;L<19;L++)for(let rt=0;rt<Q;rt++){let xt=(rt-(Q-1)/2)*.98+(St()-.5)*.34+L%2*.3,Tt=-4+L*.94+(St()-.5)*.3;if(Math.abs(xt)<.55&&L<7||Math.abs(xt)>10.4)continue;let Nt=L<7;!Nt&&St()<.1||z.push({x:xt,z:Tt,duduk:Nt,o:Math.min(.93,.02+(Nt?L*.035:.24+(L-7)*.045)+St()*.14)})}if(z.length>a){let L=z.length/a,rt=[];for(let xt=0;xt<a;xt++)rt.push(z[Math.floor(xt*L)]);z.length=0,z.push(...rt)}let U=[zt,"#ffffff","#ffffff",Z,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],st=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];z.forEach(L=>{L.j=St()<o.tudung?"t":St()<o.tudung*.5?"s":"r",L.b=U[Math.floor(St()*U.length)],L.k=Ot[Math.floor(St()*4)],L.td=st[Math.floor(St()*st.length)],L.sk=.92+St()*.16,L.ph=St()*6.28,L.gh=St()*.95,L.ry=Math.PI-Math.atan2(L.x,14)*-1+(St()-.5)*.2});let Y=(L,rt,xt,Tt)=>{if(!xt.length)return null;let Nt=Mt[L].clone(),Yt=new Dn(Nt,rt,xt.length),se=new Float32Array(xt.length*4),Te=new Jt;return xt.forEach((fe,Ie)=>{let Ze=fe.sk;_.compose(E.set(fe.x,fe.duduk&&L!=="kerusi"?-.12:0,fe.z),w.setFromEuler(k.set(0,Math.atan2(-fe.x,-7.5-fe.z)+(fe.ry-Math.PI)*.2,0)),new W(Ze,Ze,Ze)),Yt.setMatrixAt(Ie,_),Tt&&Yt.setColorAt(Ie,Te.set(Tt(fe,Ie))),se.set([fe.ph,L==="kerusi"?-9:fe.o,fe.duduk?1:0,L==="kerusi"?99:fe.gh],Ie*4)}),Nt.setAttribute("aP",new ui(se,4)),Yt.frustumCulled=!1,bt.add(Yt),Yt},mt=L=>z.filter(rt=>L.includes(rt.j));Y("badan",wt,z,L=>L.b),Y("kaki",wt,z,()=>"#2b2f3a"),Y("kepala",wt,mt("rs"),L=>L.k),Y("rambut",wt,mt("r"),(L,rt)=>rt%9?"#1b1713":"#d5d7dd"),Y("songkok",wt,mt("s"),()=>"#15151b"),Y("tudung",wt,mt("t"),L=>L.td),Y("muka",wt,mt("t"),L=>L.k),Y("mata",Gt,mt("rs"),()=>"#111"),Y("mataT",Gt,mt("t"),()=>"#111"),Y("luar",Dt,mt("rs")),Y("luarT",Dt,mt("t")),Y("lengan",$t,z,L=>L.k),Y("kerusi",wt,z.filter(L=>L.duduk),()=>"#d7262e"),Y("bendera",wt,z.filter((L,rt)=>!L.duduk&&rt%5===0),(L,rt)=>rt%3?zt:Z),Y("telefon",Gt,z.filter((L,rt)=>rt%9===4),()=>"#d8f2ff")}function he(F,z,Q){Q=Q||{};let U=Q.duduk?.5:.85;Q.duduk?$(.4,.16,.5,"#2b2f3a",0,.42,.22):(gt(.13,.13,.85,"#2b2f3a",-.14,0,0),gt(.13,.13,.85,"#2b2f3a",.14,0,0)),gt(.3,.36,.75,F,0,U,0),Q.tanpaLengan||(gt(.09,.09,.55,F,-.4,U+.12,.12,-.5),gt(.09,.09,.55,F,.4,U+.12,.12,-.5)),Q.td?(ct(.33,Q.td,0,U+1,-.03,1.15),ct(.24,Ot[z],0,U+1.02,.13)):(ct(.27,Ot[z],0,U+1,0,1.1),ct(.275,Q.rambut||"#1b1713",0,U+1.12,-.06,.8),Q.panjang&&ct(.29,Q.rambut||"#1b1713",0,U+.92,-.12,1.2),Q.songkok&&gt(.26,.28,.24,"#15151b",0,U+1.15,0)),X(.05,.06,.03,"#111",-.09,U+1,Q.td?.36:.27),X(.05,.06,.03,"#111",.09,U+1,Q.td?.36:.27)}function Kt(F){o=F,zt=F.warna.u,Z=F.warna.c;let z=F.kaw,Q=le(zt)?"#111111":"#ffffff";At&&(u.remove(At),ne(At),bt=null),At=new De,u.add(At),Lt=[],ie=[];let U=["#1b2050","#25205a","#1a1d3a"][z];u.background=new Jt(U),u.fog=new tr(u.background,46,95),ft(()=>{X(90,.3,74,z===0?"#3f7d46":z===1?"#5a5c6b":"#467a4c",0,-.3,-2),pt=5;for(let L=0;L<46;L++)X(1+St()*1.6,.02,.5+St(),z===1?"#6a6c7c":"#4b8f53",(St()-.5)*46,0,(St()-.5)*36);{it(2,"#fff3c4",-24,27,-40);for(let L=0;L<50;L++)it(.09+St()*.08,"#ffffff",(St()-.5)*90,14+St()*26,-42)}}),ft(()=>{$(14,1.2,5,"#2b2f3a",0,0,-9.2),X(14,.5,.06,zt,0,.35,-6.66);for(let L=0;L<14;L++)X(.5,.5,.08,L%2?Z:zt,-6.5+L,.35,-6.65);X(13.8,.05,4.8,Zt(zt,.62),0,1.2,-9.2),[0,1,2].forEach(L=>$(1.5,.4*(3-L),.45,"#3a3f4d",7.9,0,-8+(L-1)*-0+L*.45)),$(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(L=>{$(.3,9,.3,"#9aa0aa",L,0,-11.2),$(.3,9,.3,"#9aa0aa",L,0,-6.9),$(.26,.26,4.4,"#9aa0aa",L,8.8,-9.05)}),$(13,.28,.28,"#9aa0aa",0,8.8,-11.2),$(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((L,rt)=>{$(.35,.4,.4,"#22252e",L,8.35,-6.85),it(.17,["#ffe45c","#ff8a8a","#fff"][rt%3],L,8.35,-6.75)}),[-7.9,7.9].forEach(L=>{for(let rt=0;rt<3;rt++)$(1.35,1.25,1,"#1d2029",L,0+rt*1.3,-6.4-(L>0,0)),gt(.42,.42,.06,"#4a4f5e",L,.6+rt*1.3,-5.88,Math.PI/2),gt(.16,.16,.08,"#111",L,.6+rt*1.3,-5.85,Math.PI/2)}),Pt(11.2,4.7,0,3.75,-11.28,(L,rt,xt)=>{let Tt=L.createLinearGradient(0,0,0,xt);Tt.addColorStop(0,zt),Tt.addColorStop(1,Zt(zt,.55)),L.fillStyle=Tt,L.fillRect(0,0,rt,xt),L.save(),L.globalAlpha=.13,L.fillStyle="#fff";for(let fe=0;fe<24;fe+=2)L.beginPath(),L.moveTo(rt/2,xt*1.05),L.arc(rt/2,xt*1.05,rt,Math.PI+fe*Math.PI/24,Math.PI+(fe+1)*Math.PI/24),L.fill();L.restore(),L.fillStyle="#FFE45C",L.fillRect(0,xt*.88,rt,xt*.12);let Nt=(fe,Ie)=>Math.min(Ie,rt*1.4/Math.max(6,fe.length)),Yt=F.tajuk.toUpperCase(),se=F.sub.toUpperCase(),Te=F.tempat.toUpperCase();It(L,Yt,rt/2,xt*.2,Nt(Yt,xt*.17),Q),It(L,se,rt/2,xt*.38,Nt(se,xt*.1),Q==="#ffffff"?"#FFE45C":Q),It(L,Te,rt/2,xt*.945,Nt(Te,xt*.062),"#111")})}),[[-4.4,"#ffffff",1,F.tudung>.2?{td:zt}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:F.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:F.tudung>.2?"#f8fafc":null}]].forEach(([L,rt,xt,Tt])=>ft(()=>{$(.75,.14,.7,"#3a3f4d",0,.3,0),$(.75,.9,.13,"#3a3f4d",0,.42,-.36),he(rt,xt,Object.assign({duduk:1},Tt))},L,1.25,-10,0)),ft(()=>{$(.95,1.02,.55,"#a9683a",0,0,0),$(1.1,.1,.7,"#7a4524",0,1.02,0),X(.55,.5,.04,"#FFE45C",0,.3,.29),gt(.02,.02,.4,"#22252e",0,1.1,.1),ct(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ft=ft(()=>{he(F.saya.baju,F.saya.kulit,{tanpaLengan:1,songkok:F.saya.songkok,td:F.saya.tudung,rambut:F.saya.rambut,panjang:F.saya.panjang}),X(.12,.12,.04,F.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ft.scale.setScalar(1.12),[-1,1].forEach(L=>{let rt=ft(()=>{gt(.09,.09,.5,F.saya.baju,0,-.5,0),ct(.1,Ot[0],0,-.55,0)},.33*L,1.52,0,0,Ft);rt.userData.s=L,Lt.push(rt)}),[-5,-1.7,1.7,5].forEach((L,rt)=>{let xt=new Xi(1.7,11,18,1,!0);xt.translate(0,-5.5,0);let Tt=new pe(xt,new Se({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][rt],transparent:!0,opacity:.1,depthWrite:!1,side:Ye,blending:Zi,fog:!1}));Tt.position.set(L,8.4,-6.8),Tt.userData.i=rt,At.add(Tt),ie.push(Tt)}),ft(()=>{let L=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];L.forEach(([xt,Tt])=>gt(.07,.07,5,"#d8dbe2",xt,0,Tt));let rt=(xt,Tt)=>{for(let Nt=0;Nt<=12;Nt++){let Yt=Nt/12,se=4.95-Math.sin(Yt*Math.PI)*1;it(.11,["#ffe9a0","#ffd24d","#fff6d8"][Nt%3],xt[0]+(Tt[0]-xt[0])*Yt,se,xt[1]+(Tt[1]-xt[1])*Yt)}};rt(L[0],L[1]),rt(L[1],L[2]),rt(L[3],L[4]),rt(L[4],L[5]),rt(L[2],L[5]),[-9.6,9.6].forEach((xt,Tt)=>[-1.2,0,1.2].forEach((Nt,Yt)=>{Math.abs(xt+Nt)<8.6||(gt(.04,.04,4,"#d9b13b",xt+Nt,0,-9.5),$(.85,1.7,.05,Yt%2?Z:zt,xt+Nt+.45,2.2,-9.5))}))});let st=(L,rt,xt,Tt,Nt,Yt)=>ft(()=>{$(2.9,.95,.95,"#c98a4b",0,0,.3),X(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(se=>gt(.05,.05,2.5,"#d8dbe2",se,0,-.6));for(let se=0;se<6;se++)X(.5,.1,2.1,se%2?"#ffffff":Nt,-1.25+se*.5,2.45,.1);at(2.4,.07,.08,"#fff6d8",0,2.3,.4),Yt(),he(Nt,1,{td:Tt==="BURGER"?null:"#f1d9a8"}),Pt(2.6,.55,0,2.95,.75,(se,Te,fe)=>{se.fillStyle="#111",se.fillRect(0,0,Te,fe),It(se,Tt,Te/2,fe/2+2,fe*.6,"#FFE45C")})},L,0,rt,xt),Y=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((L,rt)=>{gt(.17,.15,.42,L,-.95+rt*.6,1.02,.4)}),mt=()=>{$(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(L=>{gt(.13,.15,.14,"#e0a458",L,1.1,.35)}),gt(.08,.08,.3,"#d7262e",.5,1,.35),gt(.08,.08,.3,"#F2B705",.75,1,.35)};st(-14,1,1.25,"AIR BALANG","#137a55",Y),st(14,0,-1.25,"BURGER","#d7262e",mt),st(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{gt(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let L=0;L<5;L++)X(.4,.09,.1,"#a77a5a",.6,1+L*.05,.2+L*.08)}),z===1&&(st(14.3,5,-1.35,"APAM BALIK","#F2B705",mt),st(-14.6,11,1.45,"NASI LEMAK","#e07a5f",Y),st(14.6,10,-1.45,"ABC","#7B4FD0",Y)),ft(()=>{if(pt=21,z===0){let L=(rt,xt,Tt)=>{[-1.4,1.4].forEach(Nt=>[-1,1].forEach(Yt=>$(.2,.9,.2,"#5f3319",rt+Nt*Tt,0,xt+Yt*Tt))),$(3.8*Tt,1.9*Tt,2.8*Tt,"#9a6237",rt,.9,xt),$(4.7*Tt,.25,2.2*Tt,"#6d2a20",rt,.9+2.2*Tt,xt+.9*Tt,0,.55),$(4.7*Tt,.25,2.2*Tt,"#6d2a20",rt,.9+2.2*Tt,xt-.9*Tt,0,-.55),at(.7,.8,.06,"#ffd977",rt-1*Tt,1.6,xt+1.42*Tt),at(.7,.8,.06,"#ffd977",rt+1*Tt,1.6,xt+1.42*Tt)};L(-17,-15,1.2),L(17,-16,1.3),L(-24,-8,1.1),L(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([rt,xt,Tt])=>{gt(.14,.24,Tt,"#7a5634",rt,0,xt,0,.05);for(let Nt=0;Nt<7;Nt++){let Yt=Nt*.9;$(2,.09,.42,Nt%2?"#2f8f4e":"#267a42",rt-.15+Math.cos(Yt)*.9,Tt-.1,xt+Math.sin(Yt)*.9,-Yt,0,-.35)}})}if(z===1){let L=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let rt=0;rt<14;rt++){let xt=-27.5+rt*4.2,Tt=-17;$(4,6.4,3,L[rt%6],xt,0,Tt),X(3.4,2,.1,"#3a4a63",xt,.2,Tt+1.52),at(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][rt%4],xt,2.5,Tt+1.55),[-1.1,0,1.1].forEach(Nt=>(St()<.6?at:X)(.7,1.2,.08,"#ffd977",xt+Nt,4,Tt+1.53))}}z===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([L,rt,xt],Tt)=>{$(7,xt,4,["#5b6a94","#6f7fae","#4f5d86"][Tt%3],L,0,rt);for(let Yt=1.4;Yt<xt-1;Yt+=1.6){X(7,.12,.3,"#8f9cc4",L,Yt-.35,rt+2.1);for(let se=-2.8;se<=2.8;se+=1.12)St()<.62&&at(.62,.75,.06,St()<.3?"#cfe8ff":"#ffd977",L+se,Yt,rt+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([L,rt,xt])=>{$(2.9,.7,1.5,xt,L,.3,rt),$(1.6,.6,1.35,"#9fd4ee",L-.1,1,rt),[-.9,.9].forEach(Tt=>gt(.32,.32,1.6,"#15151b",L+Tt,.02,rt,Math.PI/2))})}),Ct(z);{let rt=new sn(.2,.13),xt=new Se({side:Ye});Xt=new Dn(rt,xt,420);let Tt=new Float32Array(420*4),Nt=new Jt;for(let Yt=0;Yt<420;Yt++)_.compose(E.set((St()-.5)*20,0,-7+St()*13),w.setFromEuler(k.set(St()*6,St()*6,0)),V),Xt.setMatrixAt(Yt,_),Xt.setColorAt(Yt,Nt.set(["#FFE45C",zt,"#ffffff","#7ce0ff"][Yt%4])),Tt.set([St()*6.28,St(),0,0],Yt*4);rt.setAttribute("aP",new ui(Tt,4)),xt.onBeforeCompile=Yt=>{Yt.uniforms.uT=Et.uT,Yt.vertexShader=Yt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},Xt.frustumCulled=!1,Xt.visible=!1,At.add(Xt)}}let Wt=0,D=0,x=[];function q(F){let z=d.aspect<1,Q=z?.62:1;if(F===2)return{p:new W(z?1.7:2.6,z?5:4.1,z?-11.1:-10.9),q:new W(z?-.4:-1.2,.6,z?2:2.5),f:z?62:48};let U=F?new W(0,3.3,-9):new W(0,z?1.2:2.2,-2.5),st=(F?new W(.2,.17,1):new W(z?.42:.5,z?.72:.5,1)).normalize(),Y=d.clone(),mt=F?[[-7*Q,.6,-9],[7*Q,.6,-9],[-6.6*Q,6.8,-11],[6.6*Q,6.8,-11]]:[[-13*Q,0,-7],[13*Q,0,-7],[-11*Q,0,12],[11*Q,0,12],[-7*Q,8.9,-11],[7*Q,8.9,-11]];Y.fov=34,Y.updateProjectionMatrix();let L=5,rt=74;for(let xt=0;xt<22;xt++){let Tt=(L+rt)/2;Y.position.copy(U).addScaledVector(st,Tt),Y.lookAt(U),Y.updateMatrixWorld(),mt.every(([Nt,Yt,se])=>(E.set(Nt,Yt,se).project(Y),Math.abs(E.x)<.97&&Math.abs(E.y)<(F?.8:.9)))?rt=Tt:L=Tt}return{p:U.clone().addScaledVector(st,rt),q:U,f:34}}function lt(F,z){D=F;let Q=++Wt,U=q(F),st=d.position.clone(),Y=f.target.clone(),mt=d.fov,L=xt=>{d.position.lerpVectors(st,U.p,xt),f.target.lerpVectors(Y,U.q,xt),d.fov=mt+(U.f-mt)*xt,d.updateProjectionMatrix(),d.lookAt(f.target)};if(i.pandang(F),z||n||F===2||mt>40){L(1),f.enabled=!0,f.update(),v();return}f.enabled=!1;let rt=0;x.push(xt=>{if(Q!==Wt)return!0;rt=rt||xt;let Tt=Math.min(1,(xt-rt)/1100);if(L(Tt<.5?4*Tt*Tt*Tt:1-Math.pow(-2*Tt+2,3)/2),Tt>=1)return f.enabled=!0,f.update(),!0}),v()}let N=!1,nt=[],et=0,T=.08,P=0,H=0,R=-1,y={fps:0};function v(){!N&&!s&&(N=!0,requestAnimationFrame(G))}function G(F){if(N=!1,s)return;let z=F-et;if(et=F,z>0&&z<400){if(nt.push(z),nt.length>=30){let Y=1e3*nt.length/nt.reduce((mt,L)=>mt+L,0);if(nt=[],y.fps=Math.round(Y),Y<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(Y<28&&h<=1&&a>240&&o)a=240,Ct(o.kaw);else if(Y<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(y.fps),s))return}else r=0}}else nt=[];let Q=Math.min(.05,z/1e3||0);Et.uT.value+=n?0:Q;let U=Et.uT.value;Et.uSorak.value+=(T-Et.uSorak.value)*Math.min(1,Q*5),Et.uHadir.value+=Math.sign(P-Et.uHadir.value)*Math.min(Math.abs(P-Et.uHadir.value),Q*.42),n&&(Et.uSorak.value=T,Et.uHadir.value=P),Et.uHadir.value!==R&&(R=Et.uHadir.value,i.hadir(R)),Ft&&(Ft.rotation.y=Math.sin(U*.9)*.28*H,Ft.position.y=1.25+Math.abs(Math.sin(U*4))*.04*H,Lt.forEach(Y=>{let mt=Y.userData.s;Y.rotation.z=mt*(.25+H*(mt>0?1.9+Math.sin(U*5)*.55:.55+Math.sin(U*3.1)*.4)),Y.rotation.x=-.5-H*.35})),ie.forEach(Y=>{Y.rotation.z=Math.sin(U*.7+Y.userData.i*1.7)*.4,Y.rotation.x=-.55+Math.sin(U*.5+Y.userData.i)*.25,Y.material.opacity=(.07+Et.uSorak.value*.09)*(D===2?.35:1)});let st=x;x=[],x=st.filter(Y=>Y(F)!==!0).concat(x),l.render(u,d),(!document.hidden&&!n||x.length)&&v()}f.addEventListener("change",v),document.addEventListener("visibilitychange",v),t.addEventListener("webglcontextlost",F=>{F.preventDefault(),!s&&i.hilang&&i.hilang()});function O(){let F=e.getBoundingClientRect();s||!F.width||!F.height||(l.setSize(F.width,F.height,!1),d.aspect=F.width/F.height,d.updateProjectionMatrix(),lt(D,!0))}let K=0,ot=new ResizeObserver(()=>{cancelAnimationFrame(K),K=requestAnimationFrame(O)});ot.observe(e),O();function vt(F){F.hadir!==void 0&&(P=F.hadir),F.kini!==void 0&&(Et.uHadir.value=F.kini),F.sorak!==void 0&&(T=F.sorak),F.cakap!==void 0&&(H=F.cakap),F.konfeti!==void 0&&Xt&&(Xt.visible=F.konfeti&&!n),v()}return Object.assign(y,{pasang:F=>{Kt(F),v()},kamera:lt,suasana:vt,keadaan:()=>({hadir:Et.uHadir.value,sorak:Et.uSorak.value,tuju:T,sudut:D,konfeti:!!(Xt&&Xt.visible),bil:bt?bt.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(K),ot.disconnect(),f.dispose(),document.removeEventListener("visibilitychange",v),At&&ne(At),[S,I,C,wt,Dt,$t,Gt,g].forEach(F=>F.dispose()),Object.values(Mt).forEach(F=>F.dispose()),l.dispose()}})}var td="#111111";function ed(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new yn,h=new Fe(34,1,.1,300),u=new vn(16777215,14203274,2);c.add(u);let d=new nn(16773320,1.7);d.position.set(7,12,9),c.add(d);let f=new nn(16769696,1.2);f.position.set(0,7,-14),c.add(f);let m=new en(new Uint8Array([120,195,255]),3,1,dn);m.needsUpdate=!0;let M=new rn({vertexColors:!0,gradientMap:m}),p=new Se({color:td,side:Pe}),g=new Se({vertexColors:!0}),S=null,I=.05,C=new ge,B=new ze,A=new un,_=new W,w=new W(1,1,1);function k(R,y){let v=new Jt(y),G=R.attributes.position.count,O=new Float32Array(G*3);for(let K=0;K<G;K++)O[K*3]=v.r,O[K*3+1]=v.g,O[K*3+2]=v.b;return R.setAttribute("color",new We(O,3)),R}function E(R,y,v,G,O,K,ot,vt,F,z){C.compose(_.set(G,O,K),B.setFromEuler(A.set(vt||0,ot||0,F||0)),w),R.applyMatrix4(C),k(R,v),(z?S.n:S.g).push(R),y&&(y.applyMatrix4(C),S.h.push(y))}let V=(R,y,v,G,O,K,ot,vt,F,z)=>E(new de(R,y,v),new de(R+I*2,y+I*2,v+I*2),G,O,K+y/2,ot,vt,F,z),j=(R,y,v,G,O,K,ot,vt)=>E(new de(R,y,v),null,G,O,K+y/2,ot,vt),J=(R,y,v,G,O,K,ot,vt)=>E(new de(R,y,v),null,G,O,K+y/2,ot,vt,0,0,1),$=(R,y,v,G,O)=>E(new Ge(R,8,6),null,y,v,G,O,0,0,0,1),X=(R,y,v,G,O,K,ot,vt,F,z)=>E(new Oe(R,y,v,z||12),new Oe(R+I,y+I,v+I*2,z||12),G,O,K+v/2,ot,0,vt,F),at=(R,y,v,G,O,K)=>{let ot=new Ge(R,14,10),vt=new Ge(R+I,14,10);K&&(ot.scale(1,K,1),vt.scale(1,K,1)),E(ot,vt,y,v,G,O)};function it(R,y,v,G,O,K){let ot=S;S={g:[],h:[],n:[],t:[]},R();let vt=new De;return[["g",M],["h",p],["n",g]].forEach(([F,z])=>{S[F].length&&vt.add(new pe(Qe(S[F]),z))}),S.t.forEach(F=>vt.add(F)),vt.position.set(y||0,v||0,G||0),vt.rotation.y=O||0,(K||Ot).add(vt),S=ot,vt}function gt(R,y,v,G,O,K,ot){let vt=document.createElement("canvas"),F=110;vt.width=Math.round(R*F),vt.height=Math.round(y*F),K(vt.getContext("2d"),vt.width,vt.height);let z=new zn(vt);z.colorSpace=He,z.anisotropy=4;let Q=new pe(new sn(R,y),new Se({map:z}));Q.position.set(v,G,O),Q.rotation.y=ot||0,S.t.push(Q)}let ct=(R,y,v,G,O,K)=>{R.fillStyle=K,R.font=`800 ${O}px PJS, sans-serif`,R.textAlign="center",R.textBaseline="middle",R.fillText(y,v,G)},ft=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Pt=7,It=()=>(Pt=Pt*16807%2147483647)/2147483647,Ot;function pt(R,y,v){v=v||{};let G=v.duduk?.5:.85;v.duduk?V(.4,.16,.5,"#2b2f3a",0,.42,.22):(X(.13,.13,.85,"#2b2f3a",-.14,0,0),X(.13,.13,.85,"#2b2f3a",.14,0,0)),X(.3,.36,.75,R,0,G,0),v.tanpaLengan||(X(.09,.09,.55,R,-.4,G+.12,.12,-.5),X(.09,.09,.55,R,.4,G+.12,.12,-.5)),v.td?(at(.33,v.td,0,G+1,-.03,1.15),at(.24,ft[y],0,G+1.02,.13)):(at(.27,ft[y],0,G+1,0,1.1),at(.275,"#1b1713",0,G+1.12,-.06,.8),v.songkok&&X(.26,.28,.24,"#15151b",0,G+1.15,0)),j(.05,.06,.03,"#111",-.09,G+1,v.td?.36:.27),j(.05,.06,.03,"#111",.09,G+1,v.td?.36:.27)}let St=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function Et(R,y,v){let G=new wi;for(let O=0;O<=R*2;O++){let K=O*Math.PI/R,ot=O%2?v:y;G[O?"lineTo":"moveTo"](Math.sin(K)*ot,Math.cos(K)*ot)}return G}function Ut(R,y,v,G){let O={depth:y,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},K=new Ei(R,O);K.translate(0,0,G),K.deleteAttribute("uv");let ot=K.index?K.toNonIndexed():K;k(ot,v),S.g.push(ot)}function wt(R){let y=St[R],v=new De,G=S;S={g:[],h:[],n:[],t:[]};let O=(Q,U,st,Y,mt)=>{let L=new Ei(Et(Q,U,st),{depth:Y,bevelEnabled:!1});return L.translate(0,0,mt),L};if(Ut(Et(y.n,y.r,y.r*.62),.1,y.w,-.05),R>=1&&Ut(Et(y.n,y.r*.8,y.r*.5),.1,y.w2,.06),R>=3){let Q=Et(24,y.r*1.28,y.r*.9);Ut(Q,.05,"#ffe9a0",-.12)}let K=new Oe(y.r*.42,y.r*.42,.34,28).toNonIndexed();K.rotateX(Math.PI/2),K.deleteAttribute("uv"),k(K,y.w),S.g.push(K);let ot=new Oe(y.r*.33,y.r*.33,.4,28).toNonIndexed();ot.rotateX(Math.PI/2),ot.deleteAttribute("uv"),k(ot,y.b),S.g.push(ot),Ut(Et(5,y.r*.22,y.r*.1),.05,"#fff",.2);let vt=new pe(Qe(S.g),M),F=R>=3?y.r*1.36:y.r*1.09,z=new pe(O(R>=3?24:y.n,F,F*(R>=3?.72:.65),.1,R>=3?-.16:-.09),Dt);return v.add(vt,z),S=G,v}let Dt=new Se({color:td,side:Pe}),$t,Gt=[],Ht=[],ee,ut,yt=[],Mt=null,At=[],bt=0;function Ft(R,y){let v=y.jan;bt=R,Ot&&(c.remove(Ot),Ot.traverse(z=>{z.geometry&&z.geometry.dispose(),z.material&&![M,p,g,Dt].includes(z.material)&&z.material.dispose(),z.isInstancedMesh&&z.dispose()})),Ot=new De,c.add(Ot),yt=[],Gt=[],Ht=[],At=[],c.background=new Jt("#7a1326"),Pt=9,it(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let z=0;z<12;z++)for(let Q=0;Q<15;Q++)(z+Q)%2&&j(2,.01,2,"#dccba6",-11+z*2,0,-14+Q*2);V(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,"#C8102E",0,.001,5),V(11,.35,5,"#8f1d2c",0,0,-8),V(9.6,.35,4.2,"#a92338",0,.35,-8.4),j(9.4,.04,.1,"#F2C230",0,.62,-6.28),j(10.8,.04,.1,"#F2C230",0,.27,-5.48),V(24,9,.4,"#f4ecda",0,0,-11.2);for(let z=0;z<15;z++)X(.42,.42,7.2,z%2?"#F2C230":"#f7d25a",-5.6+z*.8,.7,-10.8);for(let z=0;z<9;z++)at(.85,"#E0A90E",-5.6+z*1.4,7.9,-10.6,.55);V(12.4,.5,.9,"#C8102E",0,8,-10.6),j(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(z=>[-9,-3.5,2,7.5].forEach(Q=>{X(.42,.5,8.4,"#fffaf0",z,0,Q),V(1.3,.4,1.3,"#F2C230",z,0,Q),V(1.3,.35,1.3,"#F2C230",z,8.2,Q)})),[-1,1].forEach(z=>{X(.32,.22,.6,"#c8573a",z*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([Q,U,st])=>at(st,Q?"#ff9ab0":"#fff",z*4.3+Q,U,-7.4))})}),[2.5,-4].forEach(z=>it(()=>{X(.04,.04,1.4,"#d9b13b",0,.3,0),X(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let Q=0;Q<10;Q++){let U=Q*Math.PI/5;$(.16,"#fff6c9",Math.cos(U)*1.2,.5,Math.sin(U)*1.2)}},0,7,z));let G=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],O=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(z=>{for(let Q=0;Q<5;Q++)for(let U=0;U<2;U++){let st=z*(3.1+U*1.5),Y=-2.2+Q*1.9,mt=Math.floor(It()*9),L=it(()=>{V(.75,.12,.7,"#8f1d2c",0,.3,0),V(.75,.85,.12,"#8f1d2c",0,.42,-.36),pt(G[(mt+Q)%6],mt%4,{duduk:1,tanpaLengan:1,td:(mt+U)%2?O[mt%4]:null,songkok:!((mt+U)%2)&&mt%3<2})},st,0,Y,-z*.75+Math.PI),rt=[-1,1].map(xt=>{let Tt=it(()=>{X(.08,.08,.5,G[(mt+Q)%6],0,-.25,.22,-1.1),at(.1,ft[mt%4],0,.12,.5)},.28*xt,1.05,.12,0,L);return Tt.userData.q=xt,Tt.userData.f=It()*6,Tt});yt.push(...rt)}}),it(()=>{X(.35,.5,1.1,"#7a4524",0,0,0),X(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),V(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(z=>[-1,1].forEach(Q=>at(.09,"#F2C230",z*.48,1.28,Q*.48)))},0,.7,-8.2),$t=new De,Ot.add($t);let K=v?"#1f3a93":"#22252e";it(()=>{X(.3,.36,.75,K,0,.85,0),v?X(.36,.46,.85,K,0,.06,0):(X(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(Q=>at(.035,"#F2C230",0,1.2+Q*.15,.34))),y.tudung?(at(.33,"#F2C230",0,1.85,-.03,1.15),at(.24,ft[y.kulit||0],0,1.87,.13)):(at(.27,ft[y.kulit||0],0,1.85,0,1.1),at(.275,y.rambut||"#1b1713",0,1.97,-.06,.8),y.panjang&&at(.29,y.rambut||"#1b1713",0,1.77,-.12,1.2),y.songkok&&X(.26,.28,.24,"#15151b",0,2,0));let z=y.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,z),j(.05,.06,.03,"#111",.09,1.85,z);{let Q=new fi(.065,.016,6,10,Math.PI);Q.rotateZ(Math.PI),E(Q,null,"#7a2a20",0,1.75,z-.005)}},0,0,0,0,$t),v||[-1,1].forEach(z=>{let Q=it(()=>X(.13,.13,.8,"#22252e",0,-.8,0),.15*z,.82,0,0,$t);Q.userData.q=z,Gt.push(Q)}),[-1,1].forEach(z=>{let Q=it(()=>{X(.09,.1,.55,K,0,-.55,0),at(.1,ft[y.kulit||0],0,-.6,0)},.37*z,1.5,0,0,$t);Q.userData.q=z,Ht.push(Q)});let ot=it(()=>{[[.4,.2,["#2a4fc0","#F2C230","#F2C230","#F2C230"][R]],[.405,.05,R?"#C8102E":"#ffffff"]].forEach(([Q,U,st])=>{let Y=new Oe(Q,Q,U,28,1,!1);Y.scale(1.5,1,1),E(Y,null,st,0,1.24,0,0,0,.86)})},0,0,0,0,$t);ot.visible=!1,$t.userData.sel=ot,ee=wt(R),Ot.add(ee),ut=new De;for(let z=0;z<14;z++){let Q=new sn(.16,9);Q.translate(0,4.9,0);let U=new pe(Q,new Se({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Ye,blending:Zi}));U.rotation.z=z*Math.PI/7,ut.add(U)}ut.visible=!1,Ot.add(ut);let vt=[90,160,260,420][R];Mt=new Dn(new sn(.2,.13),new Se({side:Ye}),vt),Mt.userData.d=[...Array(vt)].map(()=>(()=>{let z=(It()-.5)*13;return[z,It()*9,Math.abs(z)<1.5?-10+It()*3:-10+It()*8,It()*6.28,.8+It()]})());let F=new Jt;for(let z=0;z<vt;z++)Mt.setColorAt(z,F.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][z%4]));Mt.visible=!1,Mt.frustumCulled=!1,Ot.add(Mt)}let Lt=R=>(R=Math.max(0,Math.min(1,R)),R*R*(3-2*R)),ie=R=>R<=0?0:R>=1?1:1+2.4*Math.pow(R-1,3)+1.4*Math.pow(R-1,2),Xt=2.4,zt=4.8,Z=6.1,le=0,Zt=!1,ne=new W,Ct=new W;function he(R,y,v){h.position.copy(R),h.fov=v,h.updateProjectionMatrix(),h.lookAt(y)}function Kt(R,y){let v=h.aspect<1,G=Lt(R/Xt),O=9-G*15.4,K=O>-5.6?0:O>-6.4?.35:.7,ot=R<Xt?1:0;$t.position.set(0,K+ot*Math.abs(Math.sin(R*9))*.05,O),$t.rotation.y=Math.PI+Lt((R-zt+.5)/.5)*Math.PI,Gt.forEach(L=>{L.rotation.x=ot*Math.sin(R*9)*.6*L.userData.q});let vt=Lt((R-3.6)/.5)*(1-Lt((R-4.4)/.4)),F=R>5?Math.sin(Math.min(1,(R-5)/.3)*Math.PI/2):0;Ht.forEach(L=>{L.rotation.x=-ot*Math.sin(R*9)*.5*L.userData.q-vt*1.2,L.rotation.z=L.userData.q*(.15+(L.userData.q>0?F*(2.5+Math.sin(y*8)*.25):0))});let z=Lt((R-Xt)/.7),Q=Lt((R-3.75)/.55),U=ne.set(.2,1.25,.42).applyAxisAngle(_.set(0,1,0),$t.rotation.y).add($t.position);ee.position.set(0,2.2+z*1.35,-8.2).lerp(U,Q);let st=(.42+z*.5)*(1-Q)+.24*Q;ee.scale.setScalar(st),ee.rotation.set((1-z)*-1.2,z*(1-Q)*(y*3.4)+Q*$t.rotation.y,0),ut.visible=R>Xt+.2&&R<4.1,ut.position.copy(ee.position).z-=.3,ut.rotation.z=y*.5,ut.scale.setScalar(Lt((R-Xt-.2)/.5)*(1-Lt((R-3.7)/.4))),$t.userData.sel.visible=R>4.15,$t.userData.sel.scale.setScalar(Math.max(.01,ie((R-4.15)/.4)));let Y=R>4.6?1:0;yt.forEach(L=>{L.rotation.y=-L.userData.q*(Y?.32+.3*Math.abs(Math.sin(y*11+L.userData.f)):.1)}),Mt.visible=R>4.9,Mt.visible&&(Mt.userData.d.forEach((L,rt)=>{let xt=((L[1]-(R-Z)*L[4]*1.4)%9+9)%9;C.compose(_.set(L[0]+Math.sin(y*1.5+L[3])*.3,xt,L[2]),B.setFromEuler(A.set(y*2+L[3],y*1.4+L[3],0)),w),Mt.setMatrixAt(rt,C)}),Mt.instanceMatrix.needsUpdate=!0);let mt=v?1.25:1;if(R<Xt){let L=Lt(R/Xt);he(ne.set(2.4-L*1.2,3.1+L*.5,O+6.2*mt),Ct.set(0,1.7+L*.7,O-5),44)}else if(R<4.05){let L=Lt((R-Xt)/1.4);he(ne.set(-1.6+L*.9,3.4,-8.2+(4.4-L*.9)*mt),Ct.set(0,3.2,-8.2),40)}else if(R<4.95){let L=Lt((R-4.05)/.9);he(ne.set((1-L)*1.7,2.75,-6.4+4.6*mt),Ct.set(0,2,-6.4),38)}else if(R<Z){let L=Lt((R-4.95)/1.2);he(ne.set(-2.3+L*.5,3.7,-9.7),Ct.set(.5,1.3,-1.5),v?58:46)}else{let L=Lt((R-Z)/1.4);he(ne.set((1-L)*-.9,2.5,-6.4+(5.6+L*.5)*mt),Ct.set(0,v?1.45:1.35,-6.4),38)}}let Wt=!1,D=0,x=[],q=!1,lt=!1,N={fps:0};function nt(){!Wt&&!s&&q&&(Wt=!0,requestAnimationFrame(et))}function et(R){if(Wt=!1,s)return;let y=R-D;if(D=R,y>0&&y<400){if(x.push(y),x.length>=24){let v=1e3*x.length/x.reduce((G,O)=>G+O,0);if(x=[],N.fps=Math.round(v),v<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(v<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(N.fps),s))return}else r=0}}else x=[];le+=Math.min(.05,Math.max(0,y/1e3)),T(),!s&&!document.hidden&&!(n&&Zt)&&nt()}function T(){Kt(le,le),a.render(c,h),le>4.6&&!lt&&(lt=!0,i.tepuk&&i.tepuk()),le>=Z&&!Zt&&(Zt=!0,i.kad())}function P(){let R=e.getBoundingClientRect();s||!R.width||!R.height||(a.setSize(R.width,R.height,!1),h.aspect=R.width/R.height,h.updateProjectionMatrix(),q&&(Kt(le,le),a.render(c,h)))}let H=new ResizeObserver(P);return H.observe(e),P(),document.addEventListener("visibilitychange",nt),t.addEventListener("webglcontextlost",R=>{R.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(N,{pasang:R=>{Ft(R.tahap,R.saya),le=n?Z:0,Zt=lt=!1,q=!0,D=0,nt()},langkau:()=>{le<Z&&(le=Z,nt())},ke:R=>{le=R,nt()},masa:()=>le,mati:()=>{s=!0,H.disconnect(),document.removeEventListener("visibilitychange",nt),Ot&&Ot.traverse(R=>{R.geometry&&R.geometry.dispose(),R.material&&R.material.dispose(),R.isInstancedMesh&&R.dispose()}),[M,p,g,Dt,m].forEach(R=>R.dispose()),a.dispose()}})}var H_="#111111";function nd(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new yn,h=new Fe(34,1,.1,300),u=new vn(16777215,14203274,2);c.add(u);let d=new nn(16773320,1.7);d.position.set(7,12,9),c.add(d);let f=new nn(16769696,1.2);f.position.set(0,7,-14),c.add(f);let m=new en(new Uint8Array([120,195,255]),3,1,dn);m.needsUpdate=!0;let M=new rn({vertexColors:!0,gradientMap:m}),p=new Se({color:H_,side:Pe}),g=new Se({vertexColors:!0}),S=null,I=.05,C=new ge,B=new ze,A=new un,_=new W,w=new W(1,1,1);function k(N,nt){let et=new Jt(nt),T=N.attributes.position.count,P=new Float32Array(T*3);for(let H=0;H<T;H++)P[H*3]=et.r,P[H*3+1]=et.g,P[H*3+2]=et.b;return N.setAttribute("color",new We(P,3)),N}function E(N,nt,et,T,P,H,R,y,v,G){C.compose(_.set(T,P,H),B.setFromEuler(A.set(y||0,R||0,v||0)),w),N.applyMatrix4(C),k(N,et),(G?S.n:S.g).push(N),nt&&(nt.applyMatrix4(C),S.h.push(nt))}let V=(N,nt,et,T,P,H,R,y,v,G)=>E(new de(N,nt,et),new de(N+I*2,nt+I*2,et+I*2),T,P,H+nt/2,R,y,v,G),j=(N,nt,et,T,P,H,R,y)=>E(new de(N,nt,et),null,T,P,H+nt/2,R,y),J=(N,nt,et,T,P,H,R,y)=>E(new de(N,nt,et),null,T,P,H+nt/2,R,y,0,0,1),$=(N,nt,et,T,P)=>E(new Ge(N,8,6),null,nt,et,T,P,0,0,0,1),X=(N,nt,et,T,P,H,R,y,v,G)=>E(new Oe(N,nt,et,G||12),new Oe(N+I,nt+I,et+I*2,G||12),T,P,H+et/2,R,0,y,v),at=(N,nt,et,T,P,H)=>{let R=new Ge(N,14,10),y=new Ge(N+I,14,10);H&&(R.scale(1,H,1),y.scale(1,H,1)),E(R,y,nt,et,T,P)};function it(N,nt,et,T,P,H){let R=S;S={g:[],h:[],n:[],t:[]},N();let y=new De;return[["g",M],["h",p],["n",g]].forEach(([v,G])=>{S[v].length&&y.add(new pe(Qe(S[v]),G))}),S.t.forEach(v=>y.add(v)),y.position.set(nt||0,et||0,T||0),y.rotation.y=P||0,(H||Ot).add(y),S=R,y}function gt(N,nt,et,T,P,H,R){let y=document.createElement("canvas"),v=110;y.width=Math.round(N*v),y.height=Math.round(nt*v),H(y.getContext("2d"),y.width,y.height);let G=new zn(y);G.colorSpace=He,G.anisotropy=4;let O=new pe(new sn(N,nt),new Se({map:G}));O.position.set(et,T,P),O.rotation.y=R||0,S.t.push(O)}let ct=(N,nt,et,T,P,H)=>{N.fillStyle=H,N.font=`800 ${P}px PJS, sans-serif`,N.textAlign="center",N.textBaseline="middle",N.fillText(nt,et,T)},ft=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Pt=7,It=()=>(Pt=Pt*16807%2147483647)/2147483647,Ot;function pt(N,nt,et){et=et||{};let T=et.duduk?.5:.85;et.duduk?V(.4,.16,.5,"#2b2f3a",0,.42,.22):(X(.13,.13,.85,"#2b2f3a",-.14,0,0),X(.13,.13,.85,"#2b2f3a",.14,0,0)),X(.3,.36,.75,N,0,T,0),et.tanpaLengan||(X(.09,.09,.55,N,-.4,T+.12,.12,-.5),X(.09,.09,.55,N,.4,T+.12,.12,-.5)),et.td?(at(.33,et.td,0,T+1,-.03,1.15),at(.24,ft[nt],0,T+1.02,.13)):(at(.27,ft[nt],0,T+1,0,1.1),at(.275,"#1b1713",0,T+1.12,-.06,.8),et.songkok&&X(.26,.28,.24,"#15151b",0,T+1.15,0)),j(.05,.06,.03,"#111",-.09,T+1,et.td?.36:.27),j(.05,.06,.03,"#111",.09,T+1,et.td?.36:.27)}let St=[],Et,Ut=[],wt=null,Dt="ketua",$t=-1;function Gt(N,nt){let et=new De;Ot.add(et);let T=N.jan,P=ft[N.kulit||0];it(()=>{X(.3,.36,.75,nt,0,.85,0),T?X(.36,.46,.85,nt,0,.06,0):(X(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(v=>at(.035,"#F2C230",0,1.2+v*.15,.34))),N.tudung?(at(.33,N.tudung===!0?"#F2C230":N.tudung,0,1.85,-.03,1.15),at(.24,P,0,1.87,.13)):(at(.27,P,0,1.85,0,1.1),at(.275,N.rambut||"#1b1713",0,1.97,-.06,.8),N.panjang&&at(.29,N.rambut||"#1b1713",0,1.77,-.12,1.2),N.songkok&&X(.26,.28,.24,"#15151b",0,2,0));let y=N.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,y),j(.05,.06,.03,"#111",.09,1.85,y);{let v=new fi(.06,.015,6,10,Math.PI);v.rotateZ(Math.PI),E(v,null,"#7a2a20",0,1.75,y-.005)}},0,0,0,0,et);let H=T?[]:[-1,1].map(y=>{let v=it(()=>X(.13,.13,.8,"#22252e",0,-.8,0),.15*y,.82,0,0,et);return v.userData.q=y,v}),R=[-1,1].map(y=>{let v=it(()=>{X(.09,.1,.55,nt,0,-.55,0),at(.1,P,0,-.6,0)},.37*y,1.5,0,0,et);return v.userData.q=y,v});return{G:et,kaki:H,tgn:R}}function Ht(N,nt,et,T,P){let H=it(()=>{V(.75,.12,.7,"#8f1d2c",0,.3,0),V(.75,.85,.12,"#8f1d2c",0,.42,-.36),pt(nt,N.kulit||0,{duduk:1,tanpaLengan:1,td:N.tudung?N.tudung===!0?"#F2C230":N.tudung:null,songkok:N.songkok})},et,0,T,P);return[-1,1].forEach(R=>{let y=it(()=>{X(.08,.08,.5,nt,0,-.25,.22,-1.1),at(.1,ft[N.kulit||0],0,.12,.5)},.28*R,1.05,.12,0,H);y.userData.q=R,y.userData.f=It()*6,Ut.push(y)}),H}function ee(N){Dt=N.cara,Ot&&(c.remove(Ot),Ot.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&![M,p,g].includes(O.material)&&O.material.dispose(),O.isInstancedMesh&&O.dispose()})),Ot=new De,c.add(Ot),Ut=[],St=[],Et=null,c.background=new Jt(N.w2).multiplyScalar(.55),Pt=11;let nt=N.w1,et=N.w2;it(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let O=0;O<12;O++)for(let K=0;K<15;K++)(O+K)%2&&j(2,.01,2,"#dccba6",-11+O*2,0,-14+K*2);V(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,et,0,.001,5),V(12,.35,5,et,0,0,-8.6),V(9.6,.35,4.2,et,0,.35,-9),j(9.4,.04,.1,"#F2C230",0,.62,-6.88),j(11.8,.04,.1,"#F2C230",0,.27,-6.08),V(24,9,.4,"#f4ecda",0,0,-11.6);for(let O=0;O<15;O++)X(.42,.42,7.2,nt,-5.6+O*.8,.7,-11.2);for(let O=0;O<9;O++)at(.85,"#E0A90E",-5.6+O*1.4,7.9,-11,.55);V(12.4,.5,.9,et,0,8,-11),j(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(O=>[-9,-3.5,2,7.5].forEach(K=>{X(.42,.5,8.4,"#fffaf0",O,0,K),V(1.3,.4,1.3,"#F2C230",O,0,K),V(1.3,.35,1.3,"#F2C230",O,8.2,K)})),[N.takhta?[-1.05,1.05]:[0]].flat().forEach(O=>{V(1.3,.3,1.1,"#F2C230",O,.7,-9.4),V(1.1,.25,.95,et,O,1,-9.35),V(1.2,N.takhta?2.3:1.7,.2,"#F2C230",O,1,-9.9),V(.9,N.takhta?1.7:1.2,.1,et,O,1.35,-9.78),[-1,1].forEach(K=>V(.14,.55,.9,"#F2C230",O+K*.58,1.2,-9.4)),N.takhta&&(at(.2,"#F2C230",O,3.5,-9.9),[-1,1].forEach(K=>at(.13,"#F2C230",O+K*.5,3.4,-9.9)))}),V(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),V(2,.08,1,et,-2.3,.75,-4.7),j(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),j(.5,.012,.04,"#777",-2.3,.87,-4.68),j(.5,.012,.04,"#777",-2.3,.87,-4.6),X(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),X(.2,.24,.06,"#333",.5,0,-4),X(.025,.025,1.2,"#555",.5,.05,-4),at(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(O=>{X(.32,.22,.6,"#c8573a",O*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([K,ot,vt])=>at(vt,K?"#ff9ab0":"#fff",O*5+K,ot,-7))})}),N.panji.forEach((O,K)=>{let ot=K%2?1:-1,vt=ot*(3.3+Math.floor(K/2)*.95);it(()=>{X(.05,.05,4,"#d9b13b",0,0,0),at(.11,"#F2C230",0,4.1,0),O.forEach((F,z)=>{let Q=1.9/O.length;V(.62,Q,.1,F,.1*ot,1.75+(O.length-1-z)*Q,.06)})},vt,.7,-8.2)}),[2.5,-4].forEach(O=>it(()=>{X(.04,.04,1.4,"#d9b13b",0,.3,0),X(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let K=0;K<10;K++){let ot=K*Math.PI/5;$(.16,"#fff6c9",Math.cos(ot)*1.2,.5,Math.sin(ot)*1.2)}},0,7,O));let T=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],P=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],H=N.rakan.length?N.rakan:T;[-1,1].forEach(O=>{for(let K=0;K<5;K++)for(let ot=0;ot<2;ot++){let vt=O*(3.1+ot*1.5),F=-1.6+K*1.9,z=Math.floor(It()*9),Q=O*.75+Math.PI;if(Dt==="saksi"&&O===1&&K===0&&ot===0){Et=Ht(N.saya,N.saya.jan?"#1f3a93":"#22252e",vt,F,Q);continue}Ht({kulit:z%4,tudung:(z+ot)%2?P[z%4]:null,songkok:!((z+ot)%2)&&z%3<2},K<2?H[(K*2+ot+(O>0?1:0))%H.length]:T[(z+K)%6],vt,F,Q)}});let R=Gt({songkok:!0,kulit:1},"#f7f2e2");if(R.G.position.set(2.2,0,-4.6),R.G.rotation.y=-1.15,R.tgn.forEach(O=>{O.rotation.x=-.9}),it(()=>{V(.5,.05,.36,et,0,1.12,.62),j(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,R.G),Dt==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((K,ot)=>{let vt=ot===2?N.saya:{jan:ot%2===0,tudung:ot===0?"#e8a0b4":null,panjang:ot===4,songkok:ot===1,kulit:ot*3%4},F=Gt(vt,vt.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][ot]:"#22252e");F.x=K,St.push(F)});let O=Gt(N.ketua,"#22252e");O.G.position.set(-4.4,0,-5.2),O.G.rotation.y=1,Et=St[2].G}else{let O=Gt(Dt==="ketua"?N.saya:N.ketua,(Dt==="ketua"?N.saya:N.ketua).jan?"#1f3a93":"#22252e");O.x=0,St.push(O),Dt==="ketua"&&(Et=O.G)}let y=Dt==="ketua"?300:200;wt=new Dn(new sn(.2,.13),new Se({side:Ye}),y),wt.userData.d=[...Array(y)].map(()=>[(It()-.5)*13,It()*9,-9+It()*12,It()*6.28,.8+It()]);let v=new Jt,G=["#FFE45C","#ffffff",nt,et];for(let O=0;O<y;O++)wt.setColorAt(O,v.set(G[O%4]));wt.visible=!1,wt.frustumCulled=!1,Ot.add(wt)}let ut=N=>(N=Math.max(0,Math.min(1,N)),N*N*(3-2*N)),yt=2.4,Mt=6,At=8.4,bt=10.2,Ft=0,Lt=!1,ie=new W,Xt=new W;function zt(N,nt,et,T,P,H,R){h.position.set(N,nt,et),h.fov=R,h.updateProjectionMatrix(),h.lookAt(T,P,H)}function Z(N,nt){let et=h.aspect<1,T=et?1.25:1,P=Dt==="ramai",H=Dt==="saksi",R=N<yt&&!P?1:0,y=ut(N/yt),v=N<yt?0:N<Mt?1:N<At&&!P?2:3;v!==$t&&($t=v,i.babak&&i.babak(v)),St.forEach((K,ot)=>{let vt=ut((N-At+.4)/.6),F=P?0:ut((N-Mt)/.7)*(1-ut((N-At+.4)/.6));K.G.position.set(K.x-2.3*F,R*Math.abs(Math.sin(N*9))*.05,P?-3.2:9-y*12.3),K.G.rotation.y=Math.PI*(1-vt)+0,K.kaki.forEach(st=>{st.rotation.x=R*Math.sin(N*9)*.6*st.userData.q});let z=ut((N-yt-.4-ot*.06)/.5)*(1-ut((N-Mt+.4)/.4)),Q=!P&&N>Mt+.7&&N<At-.4?1:0,U=N>At+.3?Math.sin(Math.min(1,(N-At-.3)/.3)*Math.PI/2):0;K.tgn.forEach(st=>{let Y=st.userData.q<0;st.rotation.x=-R*Math.sin(N*9)*.5*st.userData.q-(Y?z*2.55+Q*(1.15+Math.sin(nt*14)*.06):0)-(P&&N>At?1.1:0),st.rotation.z=st.userData.q*(.15+(Y&&!P?U*(2.4+Math.sin(nt*8)*.25):0))+(Y?Q*Math.sin(nt*14)*.08:0)+(P&&N>At?-st.userData.q*(.3+.25*Math.abs(Math.sin(nt*11))):0)})});let G=N>At?1:0;Ut.forEach(K=>{K.rotation.y=-K.userData.q*(G?.32+.3*Math.abs(Math.sin(nt*11+K.userData.f)):.1)}),wt.visible=N>At+.3,wt.visible&&(wt.userData.d.forEach((K,ot)=>{let vt=((K[1]-(N-bt)*K[4]*1.4)%9+9)%9;C.compose(_.set(K[0]+Math.sin(nt*1.5+K[3])*.3,vt,K[2]),B.setFromEuler(A.set(nt*2+K[3],nt*1.4+K[3],0)),w),wt.setMatrixAt(ot,C)}),wt.instanceMatrix.needsUpdate=!0);let O=9-y*12.3;if(N<yt)if(H)zt(4.6,2.3,.6+1.2*T,0-y*.3,1.5,O-1,et?66:50);else if(P){let K=ut(N/yt);zt(4.5-K*4,3.2,3.5-K*.5+(T-1)*8,0,1.5,-5,et?58:44)}else zt(2.4-y*1.2,3.1,O+6.2*T,0,1.9,O-5,44);else if(N<Mt){let K=ut((N-yt)/3.4);H&&N>yt+1.7?zt(5.1,2.15,.9+.6*T,.2,1.55,-4.4,et?58:46):zt((P?1.6:1.1)-K*.7,2.15,(P?-8-(T-1)*7:-6.6-(T-1)*3)+K*.3,0,1.5,-3.2,P?et?62:46:et?54:38)}else if(N<At&&!P){let K=ut((N-Mt)/2.2);zt(-.3-K*.5,2.7,-6.7-(T-1)*2,-2.3,1.1,-4.1,et?60:44)}else if(H){let K=ut((N-At)/1.2);zt(1.35-K*.2,1.75,-3.6-.5*T,3.1,1.1,-1.6,et?52:44)}else{let K=ut((N-At)/1.6);zt((1-K)*-1.6,2.3+K*.2,-3.2+((P?6.6:5.4)+K*.4)*T,0,et?1.35:1.5,-3.2,P&&et?52:38)}}let le=!1,Zt=0,ne=[],Ct=!1,he=!1,Kt={fps:0};function Wt(){!le&&!s&&Ct&&(le=!0,requestAnimationFrame(D))}function D(N){if(le=!1,s)return;let nt=N-Zt;if(Zt=N,nt>0&&nt<400){if(ne.push(nt),ne.length>=24){let et=1e3*ne.length/ne.reduce((T,P)=>T+P,0);if(ne=[],Kt.fps=Math.round(et),et<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(et<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(Kt.fps),s))return}else r=0}}else ne=[];Ft+=Math.min(.05,Math.max(0,nt/1e3)),x(),!s&&!document.hidden&&!(n&&Lt)&&Wt()}function x(){Z(Ft,Ft),a.render(c,h),Ft>At+.2&&!he&&(he=!0,i.tepuk&&i.tepuk()),Ft>=bt&&!Lt&&(Lt=!0,i.kad())}function q(){let N=e.getBoundingClientRect();s||!N.width||!N.height||(a.setSize(N.width,N.height,!1),h.aspect=N.width/N.height,h.updateProjectionMatrix(),Ct&&(Z(Ft,Ft),a.render(c,h)))}let lt=new ResizeObserver(q);return lt.observe(e),q(),document.addEventListener("visibilitychange",Wt),t.addEventListener("webglcontextlost",N=>{N.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(Kt,{pasang:N=>{$t=-1,ee(N),Ft=n?bt:0,Lt=he=!1,Ct=!0,Zt=0,Wt()},langkau:()=>{Ft<bt&&(Ft=bt,Wt())},ke:N=>{Ft=N,Wt()},masa:()=>Ft,mati:()=>{s=!0,lt.disconnect(),document.removeEventListener("visibilitychange",Wt),Ot&&Ot.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.dispose(),N.isInstancedMesh&&N.dispose()}),[M,p,g,m].forEach(N=>N.dispose()),a.dispose()}})}var Zo=.42,Ko=6.6,Jo=1.35,id=1.05,Ir=6,Yo=1118481,W_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function rd(i){let t=Math.PI/Ir,e=c=>Math.max(1,Math.round(((Ko+c*Jo)*t-id)/.82))*Ir,n=1,s=e(0);for(;s<i&&n<12;)s+=e(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*e(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let u=Ko+h*Jo,d=id/u,f=Array(Ir).fill(Math.floor(c/Ir));for(let m=0;m<c%Ir;m++)f[l[m]]++;f.forEach((m,M)=>{for(let p=0;p<m;p++){let g=M*t+d/2+(t-d)*(p+.5)/m;o.push({t:g,r:u,x:-u*Math.cos(g),z:u*Math.sin(g),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var sd=i=>(i*2654435761>>>0)/4294967296;function X_(i){let t=i.kanvas,e=i.bekas,n=i.label,s=new Sn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new yn,c=new Fe(42,1,.1,250),h=new ni(c,t);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,t.style.touchAction="pan-y",l.add(new vn(16777215,14272394,2.1));let u=new nn(16777215,1.7);u.position.set(-8,20,12),l.add(u);let d=new en(new Uint8Array([150,215,255]),3,1,dn);d.needsUpdate=!0;let f=x=>new rn({color:x,gradientMap:d}),m=new Se({color:Yo,side:Pe}),M=new Ti({color:Yo}),p=null,g=null,S=[],I=null,C=15.6,B=!1,A="dewan",_=[],w=!1,k=0,E=[],V=0,j=0,J=null,$=0,X=0,at=0,it=!1,gt=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ct=new ge,ft=new W,Pt=new W(1,1,1),It=new W(1e-4,1e-4,1e-4),Ot=new W(0,1,0),pt=new Jt,St=new Jt("#fffdf0");function Et(x){x.traverse(q=>{q.geometry&&q.geometry.dispose(),q.material&&q.material!==m&&q.material!==M&&q.material.dispose(),q.isInstancedMesh&&q.dispose()}),l.remove(x)}function Ut(x,q,lt,N,nt,et,T){let P=new pe(new de(x,q,lt),f(N)),H=new pe(new de(x+.1,q+.1,lt+.1),m);P.position.set(nt,et,T),H.position.copy(P.position),p.add(P,H)}function wt(x){let q=C+4.4,lt=new pe(new Oe(q,q,.3,64),f("#fffdf0"));lt.position.y=-.2,p.add(lt),lt=new pe(new Oe(q+.25,q+.25,.3,64),new Se({color:Yo})),lt.position.y=-.32,p.add(lt);for(let et=1;et<x;et++){let T=new wi,P=.06;T.absarc(0,0,C,-P,Math.PI+P,!1),T.absarc(0,0,Ko+et*Jo-.72,Math.PI+P,-P,!0);let H=new Ei(T,{depth:Zo,bevelEnabled:!1,curveSegments:36});H.rotateX(Math.PI/2),lt=new pe(H,f(et%2?"#fff2a8":"#fffdf0")),lt.position.y=et*Zo;let R=new Hi(new sr(H,40),M);R.position.y=et*Zo,p.add(lt,R)}Ut(9,.5,4,"#fff2a8",0,.2,-5.2),Ut(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Ut(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Ut(1.5,3,.35,"#C8102E",0,2.4,-6.7),Ut(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Ut(2.4,.16,.16,"#F2B705",0,1,.4),Ut(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let N=new pe(new Wi(.36,.7,3,10),f("#222")),nt=new pe(new Ge(.3,14,10),f("#c98f62"));N.position.set(0,1.7,-5.9),nt.position.set(0,2.6,-5.9),p.add(N,nt)}function Dt(x,q,lt){let N=new Dn(x,q,lt);return N.frustumCulled=!1,p.add(N),N}function $t(x,q,lt,N,nt,et){ft.set(lt.x+Math.sin(lt.ry)*nt,lt.y+N,lt.z+Math.cos(lt.ry)*nt),ct.compose(ft,lt.q,et),x.setMatrixAt(q,ct)}function Gt(x,q){let lt=S[x],N=lt.naik*.55,nt=B&&lt===I?It:Pt,et=g;$t(et.badan,x,lt,.62+N,0,nt),$t(et.badanO,x,lt,.62+N,0,nt),$t(et.kep,x,lt,1.28+N,0,nt),$t(et.kepO,x,lt,1.28+N,0,nt),q&&($t(et.ker,x,lt,.55,-.34,nt),$t(et.meja,x,lt,.28,.5,nt),$t(et.perabot,x,lt,0,0,nt)),pt.set(lt.warna),lt.padam&&pt.lerp(St,.72),et.badan.setColorAt(x,pt),et.ker.setColorAt(x,pt),pt.set(lt.kulit),lt.padam&&pt.lerp(St,.6),et.kep.setColorAt(x,pt)}function Ht(x){Object.keys(g).forEach(q=>{let lt=g[q];(x||!/^(ker|meja|perabot)$/.test(q))&&(lt.instanceMatrix.needsUpdate=!0,lt.boundingSphere=null),lt.instanceColor&&(lt.instanceColor.needsUpdate=!0)}),Mt()}let ee="";function ut(x){let q=JSON.stringify(x);if(q===ee){Mt();return}ee=q,zt(),p&&Et(p),p=new De,l.add(p),B=!1;let lt=x.jumlah,N=rd(lt);C=N.luar,wt(N.baris),S=[],I=null;let nt=0;x.blok.forEach(T=>{for(let P=0;P<T.n&&nt<lt;P++,nt++){let H=N.pos[nt],R=Math.atan2(-H.x,-H.z),y=!!x.anda&&x.anda.i===nt,v={...H,i:nt,ry:R,q:new ze().setFromAxisAngle(Ot,R),blok:T.nama,warna:y?"#FFC107":T.warna,warnaB:T.warna,kj:y?!!x.anda.kj:nt<x.kj,me:y,nama:y?x.anda.nama:"",kulit:W_[Math.floor(sd(nt+1)*5)],naik:0,padam:!1};y&&(I=v),S.push(v)}});let et=S.length;if(g={badan:Dt(new Wi(.25,.42,2,8),f("#fff"),et),badanO:Dt(new Wi(.3,.42,2,8),m,et),kep:Dt(new Ge(.21,10,7),f("#fff"),et),kepO:Dt(new Ge(.255,10,7),m,et),ker:Dt(new de(.66,.85,.12),f("#fff"),et),meja:Dt(new de(.78,.5,.3),f("#c98a4b"),et),perabot:Dt(Qe([new de(.75,.94,.21).translate(0,.55,-.34),new de(.86,.58,.38).translate(0,.28,.5)]),m,et)},S.forEach((T,P)=>Gt(P,!0)),I){let T=new Se({color:Yo}),P=new pe(new fi(.62,.1,8,28),T),H=new pe(new Xi(.3,.6,4),T);P.rotation.x=Math.PI/2,H.rotation.x=Math.PI,P.position.set(I.x,I.y+.06,I.z),H.position.set(I.x,I.y+2.5,I.z),I.tanda=[P,H],p.add(P,H)}Ht(!0),Xt(A==="anda"&&!I?"dewan":A,!0)}function yt(x){x!==o&&(o=x,s.setPixelRatio(x))}function Mt(){!w&&!it&&(w=!0,requestAnimationFrame(At))}function At(x){w=!1,!(it||!t.isConnected||!e.clientWidth)&&(_=_.filter(q=>q(x)!==!0),yt(a),s.render(l,c),Ft(),bt(x),clearTimeout(at),a<r&&!_.length&&(at=setTimeout(()=>{!it&&!w&&e.clientWidth&&(yt(r),s.render(l,c))},300)),_.length&&Mt())}function bt(x){let q=x-k;if(k=x,q>250||q<=0){E=[];return}if(E.push(q),E.length<24)return;let lt=1e3*E.length/E.reduce((N,nt)=>N+nt,0);E=[],lt<45&&a>1?a=Math.max(1,a-.25):lt<15&&a<=1?++j===2&&i.perlahan&&i.perlahan(Math.round(lt)):j=0,D.fps=Math.round(lt)}function Ft(){if(n){if(!I||B){n.hidden=!0;return}ft.set(I.x,I.y+3,I.z).project(c),n.hidden=ft.z>1||Math.abs(ft.x)>1||Math.abs(ft.y)>1,n.style.transform=`translate(${(ft.x+1)/2*e.clientWidth}px,${(1-ft.y)/2*e.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",Mt);function Lt(x){if(x==="anda"&&I){let nt=new W(-I.x,0,-I.z).normalize();return[new W(I.x,I.y+2.45,I.z),new W(I.x,I.y+2.29,I.z).addScaledVector(nt,.5),62]}if(x==="speaker")return[new W(0,6.2,-7.4),new W(0,1.6,6),68];let q=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),lt=Math.max(.75,C/15.6),N=Math.max((C+1)/Math.tan(q),36*lt);return[new W(0,N*.74,3*lt+N*.67),new W(0,.5,3.4*lt),42]}function ie(x){!I||B===x||(B=x,I.tanda.forEach(q=>{q.visible=!x}),Gt(I.i,!0),Ht(!0))}function Xt(x,q){A=x;let lt=++X,[N,nt,et]=Lt(x),T=c.position.clone(),P=h.target.clone(),H=c.fov,R=0;h.enabled=!1,ie(!1);let y=G=>{c.position.lerpVectors(T,N,G),h.target.lerpVectors(P,nt,G),c.fov=H+(et-H)*G,c.updateProjectionMatrix(),c.lookAt(h.target)},v=()=>{h.enabled=!0,h.update(),x==="anda"&&ie(!0),Mt()};if(q||gt){y(1),v();return}_.push(G=>{if(lt!==X)return!0;R=R||G;let O=Math.min(1,(G-R)/1e3);if(y(O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2),O>=1)return v(),!0}),Mt()}function zt(){$++,J=null,g&&S.some(x=>x.naik||x.padam)&&(S.forEach((x,q)=>{x.naik=0,x.padam=!1,Gt(q)}),Ht())}function Z(x,q,lt){zt();let N=$,nt=S.length,et=gt?1:4200,T=0,P=S.map(y=>[y.i,(y.me?-9:0)+(y.kj?0:5)+sd(y.i+7)]).sort((y,v)=>y[1]-v[1]),H=new Array(nt).fill(!1);P.slice(0,x.sokong).forEach(y=>{H[y[0]]=!0});let R=y=>{let v=0,G=0,O=!1;S.forEach((K,ot)=>{let vt=Math.max(0,Math.min(1,(y-ot/nt)*14));vt>0&&(H[ot]?v++:G++);let F=H[ot]?vt:0,z=!H[ot]&&vt>.5;(F!==K.naik||z!==K.padam)&&(K.naik=F,K.padam=z,Gt(ot),O=!0)}),O&&Ht(),q(v,G)};J=()=>{J=null,$++,R(2),lt&&lt()},Xt("dewan",!0),_.push(y=>{if(N!==$)return!0;T=T||y;let v=(y-T)/et;if(v>1.08)return J(),!0;R(v)}),Mt()}let le=new pi,Zt=new Rt,ne=null;t.addEventListener("pointerdown",x=>{ne=[x.clientX,x.clientY]}),t.addEventListener("pointercancel",()=>{ne=null}),t.addEventListener("pointerup",x=>{if(!ne||!g||Math.hypot(x.clientX-ne[0],x.clientY-ne[1])>8)return;let q=t.getBoundingClientRect();Zt.set((x.clientX-q.left)/q.width*2-1,1-(x.clientY-q.top)/q.height*2),le.setFromCamera(Zt,c);let lt=le.intersectObjects([g.badanO,g.kepO,g.perabot],!1)[0];i.ketik&&i.ketik(lt?S[lt.instanceId]:null)}),e.addEventListener("wheel",x=>{x.ctrlKey||x.stopPropagation()},{capture:!0,passive:!0}),t.addEventListener("webglcontextlost",x=>{x.preventDefault(),!it&&i.hilang&&i.hilang()});let Ct=0,he=0;function Kt(){let x=e.clientWidth,q=e.clientHeight;!x||!q||((x!==Ct||q!==he)&&(Ct=x,he=q,s.setSize(x,q,!1),c.aspect=x/q,c.updateProjectionMatrix(),Xt(A,!0)),Mt())}let Wt=new ResizeObserver(Kt);Wt.observe(e);let D={data:ut,ke:Xt,undi:Z,batalUndi:zt,langkau:()=>{J&&J()},saiz:Kt,fps:0,latar:x=>{l.background=new Jt(x),Mt()},ahli:()=>S,skrin:x=>{let q=S[x];return ft.set(q.x,q.y+1.2,q.z).project(c),[(ft.x+1)/2*e.clientWidth,(1-ft.y)/2*e.clientHeight]},mati:()=>{it=!0,Wt.disconnect(),h.dispose(),p&&Et(p),s.dispose()}};return D}window.NusaDewan3DEnjin={buat:X_,susun:rd,buatUndi:Ku,buatPejabat:$u,buatCeramah:Qu,buatGelaran:ed,buatSumpah:nd};})();
