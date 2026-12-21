/* Three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var ug=Object.defineProperty;var hg=(n,e,t)=>e in n?ug(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ke=(n,e,t)=>hg(n,typeof e!="symbol"?e+"":e,t);var dc="186";var gp=0,Ah=1,xp=2;var gs=1,_p=2,io=3,Gi=0,ln=1,Nt=2,Wi=0,so=1,oi=2,Eh=3,Rh=4,yp=5;var or=100,bp=101,vp=102,Mp=103,Sp=104,Tp=200,wp=201,Ap=202,Ep=203,Ch=204,Ph=205,Rp=206,Cp=207,Pp=208,Ip=209,Lp=210,Np=211,Dp=212,Up=213,Fp=214,Fl=0,Ol=1,Bl=2,zr=3,zl=4,Vl=5,Hl=6,Gl=7,Ih=0,Op=1,Bp=2,_i=0,Lh=1,Nh=2,Dh=3,ar=4,Uh=5,Fh=6,Oh=7,uh="attached",zp="detached",Bh=300,Ds=301,lr=302,Us=303,pc=304,Ta=306,Ni=1e3,ii=1001,Vr=1002,kt=1003,mc=1004;var cr=1005;var Ot=1006,ro=1007;var yi=1008;var yn=1009,zh=1010,Vh=1011,oo=1012,gc=1013,Kn=1014,Jn=1015,$n=1016,xc=1017,_c=1018,ao=1020,Hh=35902,Gh=35899,Wh=1021,Xh=1022,jn=1023,Di=1026,Fs=1027,yc=1028,bc=1029,Os=1030,vc=1031;var Mc=1033,wa=33776,Aa=33777,Ea=33778,Ra=33779,Sc=35840,Tc=35841,wc=35842,Ac=35843,Ec=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,Ca=37490,Lc=37491,Nc=37808,Dc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,Xc=37819,kc=37820,qc=37821,Yc=36492,Zc=36494,Kc=36495,Jc=36283,$c=36284,Pa=36285,jc=36286;var Zs=2300,Ks=2301,Nl=2302,hh=2303,fh=2400,dh=2401,ph=2402,Vp=2500;var kh=0,Ia=1,lo=2,Hp=3200;var Qc=0,Gp=1,xs="",Ct="srgb",Rn="srgb-linear",Yo="linear",Mt="srgb";var Dl=7680;var Wp=519,Xp=512,kp=513,qp=514,eu=515,Yp=516,Zp=517,tu=518,Kp=519,qh=35044;var Yh="300 es",mi=2e3,Hr=2001;function fg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jp(){let n=Gr("canvas");return n.style.display="block",n}var Sd={},Wr=null;function Zo(...n){let e="THREE."+n.shift();Wr?Wr("log",e,...n):console.log(e,...n)}function $p(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=$p(n);let e="THREE."+n.shift();if(Wr)Wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=$p(n);let e="THREE."+n.shift();if(Wr)Wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ys(...n){let e=n.join(" ");e in Sd||(Sd[e]=!0,ke(...n))}function jp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qp={[Fl]:Ol,[Bl]:Hl,[zl]:Gl,[zr]:Vl,[Ol]:Fl,[Hl]:Bl,[Gl]:zl,[Vl]:zr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Wo=Math.PI/180,Js=180/Math.PI;function si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Zh(n,e){return(n%e+e)%e}function pg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mg(n,e,t){return n!==e?(t-n)/(e-n):0}function Xo(n,e,t){return(1-t)*n+t*e}function gg(n,e,t,i){return Xo(n,e,1-Math.exp(-t*i))}function xg(n,e=1){return e-Math.abs(Zh(n,e*2)-e)}function _g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function Mg(n){return n*(.5-Math.random())}function Sg(n){n!==void 0&&(Td=n);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(n){return n*Wo}function wg(n){return n*Js}function Ag(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Eg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*u,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function St(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var co={DEG2RAD:Wo,RAD2DEG:Js,generateUUID:si,clamp:ht,euclideanModulo:Zh,mapLinear:pg,inverseLerp:mg,lerp:Xo,damp:gg,pingpong:xg,smoothstep:_g,smootherstep:yg,randInt:bg,randFloat:vg,randFloatSpread:Mg,seededRandom:Sg,degToRad:Tg,radToDeg:wg,isPowerOfTwo:Ag,ceilPowerOfTwo:Eg,floorPowerOfTwo:Rg,setQuaternionFromProperEuler:Cg,normalize:St,denormalize:pi},ef=class ef{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ef.prototype.isVector2=!0;var fe=ef,Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let w=Math.acos(g),M=Math.sin(w);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M,l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+y*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+y*a;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tf=class tf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tf.prototype.isVector3=!0;var D=tf,Fu=new D,wd=new Xn,nf=class nf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],y=s[0],g=s[3],m=s[6],w=s[1],M=s[4],_=s[7],b=s[2],v=s[5],A=s[8];return r[0]=o*y+a*w+l*b,r[3]=o*g+a*M+l*v,r[6]=o*m+a*_+l*A,r[1]=c*y+u*w+h*b,r[4]=c*g+u*M+h*v,r[7]=c*m+u*_+h*A,r[2]=f*y+d*w+p*b,r[5]=f*g+d*M+p*v,r[8]=f*m+d*_+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nf.prototype.isMatrix3=!0;var it=nf,Ou=new it,Ad=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let n={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rn]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}var ut=Pg();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Gr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ig=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bu(s[o].image)):r.push(Bu(s[o]))}else r=Bu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Lg=0,zu=new D,qt=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=Ot,o=yi,a=jn,l=yn,c=n.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=si(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Bh;qt.DEFAULT_ANISOTROPY=1;var sf=class sf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,b=(m+1)/2,v=(u+f)/4,A=(h+y)/4,x=(p+g)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=v/i,r=A/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=x/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=x/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(h-y)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sf.prototype.isVector4=!0;var Tt=sf,Xl=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new qt(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var fc=class fc{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,p,y,g)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,y=c*h;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Dg)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Ts.crossVectors(i,Hn),Ts.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Ts.crossVectors(i,Hn)),Ts.normalize(),il.crossVectors(Hn,Ts),s[0]=Ts.x,s[4]=il.x,s[8]=Hn.x,s[1]=Ts.y,s[5]=il.y,s[9]=Hn.y,s[2]=Ts.z,s[6]=il.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],y=i[6],g=i[10],m=i[14],w=i[3],M=i[7],_=i[11],b=i[15],v=s[0],A=s[4],x=s[8],S=s[12],E=s[1],I=s[5],L=s[9],N=s[13],C=s[2],F=s[6],z=s[10],G=s[14],Z=s[3],W=s[7],ie=s[11],K=s[15];return r[0]=o*v+a*E+l*C+c*Z,r[4]=o*A+a*I+l*F+c*W,r[8]=o*x+a*L+l*z+c*ie,r[12]=o*S+a*N+l*G+c*K,r[1]=u*v+h*E+f*C+d*Z,r[5]=u*A+h*I+f*F+d*W,r[9]=u*x+h*L+f*z+d*ie,r[13]=u*S+h*N+f*G+d*K,r[2]=p*v+y*E+g*C+m*Z,r[6]=p*A+y*I+g*F+m*W,r[10]=p*x+y*L+g*z+m*ie,r[14]=p*S+y*N+g*G+m*K,r[3]=w*v+M*E+_*C+b*Z,r[7]=w*A+M*I+_*F+b*W,r[11]=w*x+M*L+_*z+b*ie,r[15]=w*S+M*N+_*G+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],w=l*d-c*f,M=a*d-c*h,_=a*f-l*h,b=o*d-c*u,v=o*f-l*u,A=o*h-a*u;return t*(y*w-g*M+m*_)-i*(p*w-g*b+m*v)+s*(p*M-y*b+m*A)-r*(p*_-y*v+g*A)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],w=t*a-i*o,M=t*l-s*o,_=t*c-r*o,b=i*l-s*a,v=i*c-r*a,A=s*c-r*l,x=u*y-h*p,S=u*g-f*p,E=u*m-d*p,I=h*g-f*y,L=h*m-d*y,N=f*m-d*g,C=w*N-M*L+_*I+b*E-v*S+A*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(a*N-l*L+c*I)*F,e[1]=(s*L-i*N-r*I)*F,e[2]=(y*A-g*v+m*b)*F,e[3]=(f*v-h*A-d*b)*F,e[4]=(l*E-o*N-c*S)*F,e[5]=(t*N-s*E+r*S)*F,e[6]=(g*_-p*A-m*M)*F,e[7]=(u*A-f*_+d*M)*F,e[8]=(o*L-a*E+c*x)*F,e[9]=(i*E-t*L-r*x)*F,e[10]=(p*v-y*_+m*w)*F,e[11]=(h*_-u*v-d*w)*F,e[12]=(a*S-o*I-l*x)*F,e[13]=(t*I-i*S+s*x)*F,e[14]=(y*M-p*b-g*w)*F,e[15]=(u*b-h*M+f*w)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,y=o*u,g=o*h,m=a*h,w=l*c,M=l*u,_=l*h,b=i.x,v=i.y,A=i.z;return s[0]=(1-(y+m))*b,s[1]=(d+_)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(f+m))*v,s[6]=(g+w)*v,s[7]=0,s[8]=(p+M)*A,s[9]=(g-w)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,u=1/a,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===mi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===mi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};fc.prototype.isMatrix4=!0;var tt=fc,vr=new D,hi=new tt,Ng=new D(0,0,0),Dg=new D(1,1,1),Ts=new D,il=new D,Hn=new D,Rd=new tt,Cd=new Xn,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Pd=new D,Mr=new Xn,Qi=new tt,sl=new D,Io=new D,Fg=new D,Og=new Xn,Id=new D(1,0,0),Ld=new D(0,1,0),Nd=new D(0,0,1),Dd={type:"added"},Bg={type:"removed"},Sr={type:"childadded",child:null},Vu={type:"childremoved",child:null},Ut=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new as,i=new Xn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new it}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sl.copy(e):sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Io,sl,this.up):Qi.lookAt(sl,Io,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new D(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Zh(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Hu(o,r,e+1/3),this.g=Hu(o,r,e),this.b=Hu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=e0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ut.workingToColorSpace(mn.copy(this),e),Math.round(ht(mn.r*255,0,255))*65536+Math.round(ht(mn.g*255,0,255))*256+Math.round(ht(mn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ct){ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(rl);let i=Xo(ws.h,rl.h,t),s=Xo(ws.s,rl.s,t),r=Xo(ws.l,rl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ze;ze.NAMES=e0;var $s=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jo=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new D,es=new D,Gu=new D,ts=new D,Tr=new D,wr=new D,Ud=new D,Wu=new D,Xu=new D,ku=new D,qu=new Tt,Yu=new Tt,Zu=new Tt,rs=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),es.subVectors(i,t),Gu.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(es),l=fi.dot(Gu),c=es.dot(es),u=es.dot(Gu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return qu.setScalar(0),Yu.setScalar(0),Zu.setScalar(0),qu.fromBufferAttribute(e,t),Yu.fromBufferAttribute(e,i),Zu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qu,r.x),o.addScaledVector(Yu,r.y),o.addScaledVector(Zu,r.z),o}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),es.subVectors(e,t),fi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),fi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,i),wr.subVectors(r,i),Wu.subVectors(e,i);let l=Tr.dot(Wu),c=wr.dot(Wu);if(l<=0&&c<=0)return t.copy(i);Xu.subVectors(e,s);let u=Tr.dot(Xu),h=wr.dot(Xu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Tr,o);ku.subVectors(e,r);let d=Tr.dot(ku),p=wr.dot(ku);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(wr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Ud.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Ud,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),al.subVectors(this.max,Lo),Ar.subVectors(e.a,Lo),Er.subVectors(e.b,Lo),Rr.subVectors(e.c,Lo),As.subVectors(Er,Ar),Es.subVectors(Rr,Er),Ws.subVectors(Ar,Rr);let t=[0,-As.z,As.y,0,-Es.z,Es.y,0,-Ws.z,Ws.y,As.z,0,-As.x,Es.z,0,-Es.x,Ws.z,0,-Ws.x,-As.y,As.x,0,-Es.y,Es.x,0,-Ws.y,Ws.x,0];return!Ku(t,Ar,Er,Rr,al)||(t=[1,0,0,0,1,0,0,0,1],!Ku(t,Ar,Er,Rr,al))?!1:(ll.crossVectors(As,Es),t=[ll.x,ll.y,ll.z],Ku(t,Ar,Er,Rr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,ol=new kn,Ar=new D,Er=new D,Rr=new D,As=new D,Es=new D,Ws=new D,Lo=new D,al=new D,ll=new D,Xs=new D;function Ku(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xs.fromArray(n,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),u=i.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Jt=new D,cl=new fe,Vg=0,Xt=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=St(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hg=new kn,No=new D,Ju=new D,Ln=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Ju)),this.expandByPoint(No.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,ni=new tt,$u=new Ut,Cr=new D,Gn=new kn,Do=new kn,rn=new D,_t=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fg(e)?jo:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Gn.min,Do.min),Gn.expandByPoint(rn),rn.addVectors(Gn.max,Do.max),Gn.expandByPoint(rn)):(Gn.expandByPoint(Do.min),Gn.expandByPoint(Do.max))}Gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),rn.add(Cr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new D,l[x]=new D;let c=new D,u=new D,h=new D,f=new fe,d=new fe,p=new fe,y=new D,g=new D;function m(x,S,E){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),f.fromBufferAttribute(r,x),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,E),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(I),a[x].add(y),a[S].add(y),a[E].add(y),l[x].add(g),l[S].add(g),l[E].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,S=w.length;x<S;++x){let E=w[x],I=E.start,L=E.count;for(let N=I,C=I+L;N<C;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new D,_=new D,b=new D,v=new D;function A(x){b.fromBufferAttribute(s,x),v.copy(b);let S=a[x];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(v,S);let I=_.dot(l[x])<0?-1:1;o.setXYZW(x,M.x,M.y,M.z,I)}for(let x=0,S=w.length;x<S;++x){let E=w[x],I=E.start,L=E.count;for(let N=I,C=I+L;N<C;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Xt(f,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},An=new D,Ps=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=St(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),i=St(i,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),i=St(i,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ju=new D,Wg=new D,Xg=new it,En=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ju.subVectors(i,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(ju).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,Cn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=si(),this.name="",this.type="Material",this.blending=so,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new En().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yr=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pr,Uo=new D,Ir=new D,Lr=new D,Nr=new fe,Fo=new fe,t0=new tt,ul=new D,Oo=new D,hl=new D,Fd=new fe,Qu=new fe,Od=new fe,Qs=class extends Ut{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new js(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new Ps(i,3,0,!1)),Pr.setAttribute("uv",new Ps(i,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),t0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fl(ul.set(-.5,-.5,0),Lr,o,Ir,s,r),fl(Oo.set(.5,-.5,0),Lr,o,Ir,s,r),fl(hl.set(.5,.5,0),Lr,o,Ir,s,r),Fd.set(0,0),Qu.set(1,0),Od.set(1,1);let a=e.ray.intersectTriangle(ul,Oo,hl,!1,Uo);if(a===null&&(fl(Oo.set(-.5,.5,0),Lr,o,Ir,s,r),Qu.set(0,1),a=e.ray.intersectTriangle(ul,hl,Oo,!1,Uo),a===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:rs.getInterpolation(Uo,ul,Oo,hl,Fd,Qu,Od,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fl(n,e,t,i,s,r){Nr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Fo.x=r*Nr.x-s*Nr.y,Fo.y=s*Nr.x+r*Nr.y):Fo.copy(Nr),n.copy(e),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(t0)}var is=new D,eh=new D,dl=new D,pl=new D,Is=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){eh.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(dl),a=pl.dot(this.direction),l=-pl.dot(dl),c=pl.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eh).addScaledVector(dl,f),d}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=i.x-o.x,w=i.y-o.y,M=i.z-o.z,_=Math.abs(l),b=Math.abs(c),v=Math.abs(u),A,x,S,E,I,L,N,C,F,z,G,Z;if(_>=b&&_>=v?(S=l,L=h,F=p,Z=m,l>=0?(A=c,x=u,E=f,I=d,N=y,C=g,z=w,G=M):(A=u,x=c,E=d,I=f,N=g,C=y,z=M,G=w)):b>=v?(S=c,L=f,F=y,Z=w,c>=0?(A=u,x=l,E=d,I=h,N=g,C=p,z=M,G=m):(A=l,x=u,E=h,I=d,N=p,C=g,z=m,G=M)):(S=u,L=d,F=g,Z=M,u>=0?(A=l,x=c,E=h,I=f,N=p,C=y,z=m,G=w):(A=c,x=l,E=f,I=h,N=y,C=p,z=w,G=m)),S===0)return null;let W=A/S,ie=x/S,K=1/S,Me=E-W*L,V=I-ie*L,xe=N-W*F,Le=C-ie*F,qe=z-W*Z,$=G-ie*Z,se=qe*Le-$*xe,ye=Me*$-V*qe,Fe=xe*V-Le*Me;if(s){if(se<0||ye<0||Fe<0)return null}else if((se<0||ye<0||Fe<0)&&(se>0||ye>0||Fe>0))return null;let Te=se+ye+Fe;if(Te===0)return null;let De=K*(se*L+ye*F+Fe*Z);return(Te>0?De<0:De>0)?null:this.at(De/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new tt,ks=new Is,ml=new Ln,zd=new D,gl=new D,xl=new D,_l=new D,th=new D,yl=new D,Vd=new D,bl=new D,wt=class extends Ut{constructor(e=new _t,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(th.fromBufferAttribute(h,e),o?yl.addScaledVector(th,u):yl.addScaledVector(th.sub(t),u))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(ml.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ml,zd)===null||ks.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(Bd.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,b=M;_<b;_+=3){let v=a.getX(_),A=a.getX(_+1),x=a.getX(_+2);s=vl(this,m,e,i,c,u,h,v,A,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let w=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=vl(this,o,e,i,c,u,h,w,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,b=M;_<b;_+=3){let v=_,A=_+1,x=_+2;s=vl(this,m,e,i,c,u,h,v,A,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let w=g,M=g+1,_=g+2;s=vl(this,o,e,i,c,u,h,w,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qg(n,e,t,i,s,r,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;bl.copy(a),bl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bl);return c<t.near||c>t.far?null:{distance:c,point:bl.clone(),object:n}}function vl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,gl),n.getVertexPosition(l,xl),n.getVertexPosition(c,_l);let u=qg(n,e,t,i,gl,xl,_l,Vd);if(u){let h=new D;rs.getBarycoord(Vd,gl,xl,_l,h),s&&(u.uv=rs.getInterpolatedAttribute(s,a,l,c,h,new fe)),r&&(u.uv1=rs.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=rs.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};rs.getNormal(gl,xl,_l,f.normal),u.face=f,u.barycoord=h}return u}var Bo=new Tt,Hd=new Tt,Gd=new Tt,Yg=new Tt,Wd=new tt,Ml=new D,nh=new Ln,Xd=new tt,ih=new Is,Qo=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(Xd.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Xd),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Hd.fromBufferAttribute(s.attributes.skinIndex,e),Gd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Bo.copy(t),t.set(0,0,0,0)):(Bo.set(...t,1),t.set(0,0,0)),Bo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gd.getComponent(r);if(o!==0){let a=Hd.getComponent(r);Wd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Yg.copy(Bo).applyMatrix4(Wd),o)}}return t.isVector4&&(t.w=Bo.w),t.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=kt,u=kt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new tt,Zg=new tt,ea=class n{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zg;kd.multiplyMatrices(a,t[r]),kd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Kr(t,e,e,jn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ls=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new tt,qd=new tt,Sl=[],Yd=new kn,Kg=new tt,zo=new wt,Vo=new Ln,Ls=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Yd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Vo.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),e.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),qd.multiplyMatrices(i,Dr),zo.matrixWorld=qd,zo.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,yc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new Ln,Jg=new fe(.5,.5),Tl=new D,Jr=class{constructor(e=new En,t=new En,i=new En,s=new En,r=new En,o=new En){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],w=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,m-p,b-w).normalize(),s[1].setComponents(c+o,d+u,m+p,b+w).normalize(),s[2].setComponents(c+a,d+h,m+y,b+M).normalize(),s[3].setComponents(c-a,d-h,m-y,b-M).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,b-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,b-_).normalize(),t===mi)s[5].setComponents(c+l,d+f,m+g,b+_).normalize();else if(t===Hr)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=Jg.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $r=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ql=new D,Yl=new D,Zd=new tt,Ho=new Is,wl=new Ln,sh=new D,Kd=new D,er=class extends Ut{constructor(e=new _t,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ql.fromBufferAttribute(t,s-1),Yl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ql.distanceTo(Yl);e.setAttribute("lineDistance",new nt(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;Zd.copy(s).invert(),Ho.copy(e.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=u.getX(y),w=u.getX(y+1),M=Al(this,e,Ho,l,m,w,y);M&&t.push(M)}if(this.isLineLoop){let y=u.getX(p-1),g=u.getX(d),m=Al(this,e,Ho,l,y,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=Al(this,e,Ho,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Al(this,e,Ho,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Al(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ql.fromBufferAttribute(a,s),Yl.fromBufferAttribute(a,r),t.distanceSqToSegment(ql,Yl,sh,Kd)>i)return;sh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sh);if(!(c<e.near||c>e.far))return{distance:c,point:Kd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Jd=new D,$d=new D,ta=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Jd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jd.distanceTo($d);e.setAttribute("lineDistance",new nt(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},na=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fi=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new tt,mh=new Is,El=new Ln,Rl=new D,gi=class extends Ut{constructor(e=new _t,t=new Fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;jd.copy(s).invert(),mh.copy(e.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=c.getX(p);Rl.fromBufferAttribute(h,g),Qd(Rl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Rl.fromBufferAttribute(h,p),Qd(Rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(n,e,t,i,s,r,o){let a=mh.distanceSqToPoint(n);if(a<t){let l=new D;mh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends qt{constructor(e=[],t=Ds,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends qt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends qt{constructor(e,t,i=Kn,s,r,o,a=kt,l=kt,c,u=Di,h=1){if(u!==Di&&u!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zl=class extends Oi{constructor(e,t=Kn,i=Ds,s,r,o=kt,a=kt,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function p(y,g,m,w,M,_,b,v,A,x,S){let E=_/A,I=b/x,L=_/2,N=b/2,C=v/2,F=A+1,z=x+1,G=0,Z=0,W=new D;for(let ie=0;ie<z;ie++){let K=ie*I-N;for(let Me=0;Me<F;Me++){let V=Me*E-L;W[y]=V*w,W[g]=K*M,W[m]=C,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[m]=v>0?1:-1,u.push(W.x,W.y,W.z),h.push(Me/A),h.push(1-ie/x),G+=1}}for(let ie=0;ie<x;ie++)for(let K=0;K<A;K++){let Me=f+K+F*ie,V=f+K+F*(ie+1),xe=f+(K+1)+F*(ie+1),Le=f+(K+1)+F*ie;l.push(Me,V,Le),l.push(V,xe,Le),Z+=6}a.addGroup(d,Z,S),d+=Z,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oa=class n extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,u=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,y=[],g=i/2,m=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function w(){let _=new D,b=new D,v=0,A=(t-e)/i;for(let x=0;x<=r;x++){let S=[],E=x/r,I=E*(t-e)+e;for(let L=0;L<=s;L++){let N=L/s,C=N*l+a,F=Math.sin(C),z=Math.cos(C);b.x=I*F,b.y=-E*i+g,b.z=I*z,h.push(b.x,b.y,b.z),_.set(F,A,z).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-E),S.push(p++)}y.push(S)}for(let x=0;x<s;x++)for(let S=0;S<r;S++){let E=y[S][x],I=y[S+1][x],L=y[S+1][x+1],N=y[S][x+1];(e>0||S!==0)&&(u.push(E,I,N),v+=3),(t>0||S!==r-1)&&(u.push(I,L,N),v+=3)}c.addGroup(m,v,0),m+=v}function M(_){let b=p,v=new fe,A=new D,x=0,S=_===!0?e:t,E=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let L=0;L<=s;L++){let C=L/s*l+a,F=Math.cos(C),z=Math.sin(C);A.x=S*z,A.y=g*E,A.z=S*F,h.push(A.x,A.y,A.z),f.push(0,E,0),v.x=F*.5+.5,v.y=z*.5*E+.5,d.push(v.x,v.y),p++}for(let L=0;L<s;L++){let N=b+L,C=I+L;_===!0?u.push(C,C+1,N):u.push(C+1,C,N),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jr=class extends qn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kl=class extends jr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ep=new D,tp=new D,rh=new Kh,oh=new Kh,ah=new Kh,Qr=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),c=tp);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),rh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,y,g),oh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,y,g),ah.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),oh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ah.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(rh.calc(l),oh.calc(l),ah.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function np(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function $g(n,e){let t=1-n;return t*t*e}function jg(n,e){return 2*(1-n)*n*e}function Qg(n,e){return n*n*e}function ko(n,e,t,i){return $g(n,e)+jg(n,t)+Qg(n,i)}function e1(n,e){let t=1-n;return t*t*t*e}function t1(n,e){let t=1-n;return 3*t*t*n*e}function n1(n,e){return 3*(1-n)*n*n*e}function i1(n,e){return n*n*n*e}function qo(n,e,t,i,s){return e1(n,e)+t1(n,t)+n1(n,i)+i1(n,s)}var aa=class extends qn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends qn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y),qo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends qn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends qn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(e,s.x,r.x,o.x),ko(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends qn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(e,s.x,r.x,o.x),ko(e,s.y,r.y,o.y),ko(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(np(a,l.x,c.x,u.x,h.x),np(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Qr,CubicBezierCurve:aa,CubicBezierCurve3:Jl,EllipseCurve:jr,LineCurve:la,LineCurve3:$l,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ua,SplineCurve:ha}),Ql=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this}},fa=class extends Ql{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new la(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ca(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new aa(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new jr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends fa{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}};function s1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=n0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=c1(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return da(r,o,t,a,l,c,0),o}function n0(n,e,t,i,s){let r;if(s===b1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=ip(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=ip(o/i|0,n[o],n[o+1],r);return r&&eo(r,r.next)&&(ma(r),r=r.next),r}function tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(eo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function da(n,e,t,i,s,r,o){if(!n)return;!o&&r&&p1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?o1(n,i,s,r):r1(n)){e.push(l.i,n.i,c.i),ma(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=a1(tr(n),e),da(n,e,t,i,s,r,2)):o===2&&l1(n,e,t,i,s,r):da(tr(n),e,t,i,s,r,1);break}}}function r1(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Go(s,a,r,l,o,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),m=gh(d,p,e,t,i),w=gh(y,g,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=m&&_&&_.z<=w;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Go(a,u,l,h,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Go(a,u,l,h,c,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Go(a,u,l,h,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Go(a,u,l,h,c,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function a1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!eo(i,s)&&s0(i,t,t.next,s)&&pa(i,s)&&pa(s,i)&&(e.push(i.i,t.i,s.i),ma(t),ma(t.next),t=n=s),t=t.next}while(t!==n);return tr(t)}function l1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x1(o,a)){let l=r0(o,a);o=tr(o,o.next),l=tr(l,l.next),da(o,e,t,i,s,r,0),da(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function c1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=n0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(g1(c))}s.sort(u1);for(let r=0;r<s.length;r++)t=h1(s[r],t);return t}function u1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function h1(n,e){let t=f1(n,e);if(!t)return e;let i=r0(t,n);return tr(i,i.next),tr(t,t.next)}function f1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(eo(n,t))return t;do{if(eo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&i0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);pa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&d1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function d1(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function p1(n,e,t,i){let s=n;do s.z===0&&(s.z=gh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m1(s)}function m1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function gh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function g1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function i0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Go(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&i0(n,e,t,i,s,r,o,a)}function x1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_1(n,e)&&(pa(n,e)&&pa(e,n)&&y1(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||eo(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function eo(n,e){return n.x===e.x&&n.y===e.y}function s0(n,e,t,i){let s=Pl(Bt(n,e,t)),r=Pl(Bt(n,e,i)),o=Pl(Bt(t,i,n)),a=Pl(Bt(t,i,e));return!!(s!==r&&o!==a||s===0&&Cl(n,t,e)||r===0&&Cl(n,i,e)||o===0&&Cl(t,n,i)||a===0&&Cl(t,e,i))}function Cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pl(n){return n>0?1:n<0?-1:0}function _1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pa(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function y1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function r0(n,e){let t=xh(n.i,n.x,n.y),i=xh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ip(n,e,t,i){let s=xh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _h=class{static triangulate(e,t,i=2){return s1(e,t,i)}},Ii=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sp(e),rp(i,e);let o=e.length;t.forEach(sp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rp(i,t[l]);let a=_h.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cs=class n extends _t{constructor(e=new Yn([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:v1,M,_=!1,b,v,A,x;if(m){M=m.getSpacedPoints(u),_=!0,f=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,ae),v=new D,A=new D,x=new D}f||(g=0,d=0,p=0,y=0);let S=a.extractPoints(c),E=S.shape,I=S.holes;if(!Ii.isClockWise(E)){E=E.reverse();for(let ae=0,le=I.length;ae<le;ae++){let ge=I[ae];Ii.isClockWise(ge)&&(I[ae]=ge.reverse())}}function N(ae){let ge=10000000000000001e-36,de=ae[0];for(let ve=1;ve<=ae.length;ve++){let k=ve%ae.length,me=ae[k],Se=me.x-de.x,Ae=me.y-de.y,U=Se*Se+Ae*Ae,at=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(de.x),Math.abs(de.y)),$e=ge*at*at;if(U<=$e){ae.splice(k,1),ve--;continue}de=me}}N(E),I.forEach(N);let C=I.length,F=E;for(let ae=0;ae<C;ae++){let le=I[ae];E=E.concat(le)}function z(ae,le,ge){return le||je("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(le,ge)}let G=E.length;function Z(ae,le,ge){let de,ve,k,me=ae.x-le.x,Se=ae.y-le.y,Ae=ge.x-ae.x,U=ge.y-ae.y,at=me*me+Se*Se,$e=me*U-Se*Ae;if(Math.abs($e)>Number.EPSILON){let P=Math.sqrt(at),T=Math.sqrt(Ae*Ae+U*U),H=le.x-Se/P,X=le.y+me/P,ne=ge.x-U/T,j=ge.y+Ae/T,ue=((ne-H)*U-(j-X)*Ae)/(me*U-Se*Ae);de=H+me*ue-ae.x,ve=X+Se*ue-ae.y;let J=de*de+ve*ve;if(J<=2)return new fe(de,ve);k=Math.sqrt(J/2)}else{let P=!1;me>Number.EPSILON?Ae>Number.EPSILON&&(P=!0):me<-Number.EPSILON?Ae<-Number.EPSILON&&(P=!0):Math.sign(Se)===Math.sign(U)&&(P=!0),P?(de=-Se,ve=me,k=Math.sqrt(at)):(de=me,ve=Se,k=Math.sqrt(at/2))}return new fe(de/k,ve/k)}let W=[];for(let ae=0,le=F.length,ge=le-1,de=ae+1;ae<le;ae++,ge++,de++)ge===le&&(ge=0),de===le&&(de=0),W[ae]=Z(F[ae],F[ge],F[de]);let ie=[],K,Me=W.concat();for(let ae=0,le=C;ae<le;ae++){let ge=I[ae];K=[];for(let de=0,ve=ge.length,k=ve-1,me=de+1;de<ve;de++,k++,me++)k===ve&&(k=0),me===ve&&(me=0),K[de]=Z(ge[de],ge[k],ge[me]);ie.push(K),Me=Me.concat(K)}let V;if(g===0)V=Ii.triangulateShape(F,I);else{let ae=[],le=[];for(let ge=0;ge<g;ge++){let de=ge/g,ve=d*Math.cos(de*Math.PI/2),k=p*Math.sin(de*Math.PI/2)+y;for(let me=0,Se=F.length;me<Se;me++){let Ae=z(F[me],W[me],k);ye(Ae.x,Ae.y,-ve),de===0&&ae.push(Ae)}for(let me=0,Se=C;me<Se;me++){let Ae=I[me];K=ie[me];let U=[];for(let at=0,$e=Ae.length;at<$e;at++){let P=z(Ae[at],K[at],k);ye(P.x,P.y,-ve),de===0&&U.push(P)}de===0&&le.push(U)}}V=Ii.triangulateShape(ae,le)}let xe=V.length,Le=p+y;for(let ae=0;ae<G;ae++){let le=f?z(E[ae],Me[ae],Le):E[ae];_?(A.copy(b.normals[0]).multiplyScalar(le.x),v.copy(b.binormals[0]).multiplyScalar(le.y),x.copy(M[0]).add(A).add(v),ye(x.x,x.y,x.z)):ye(le.x,le.y,0)}for(let ae=1;ae<=u;ae++)for(let le=0;le<G;le++){let ge=f?z(E[le],Me[le],Le):E[le];_?(A.copy(b.normals[ae]).multiplyScalar(ge.x),v.copy(b.binormals[ae]).multiplyScalar(ge.y),x.copy(M[ae]).add(A).add(v),ye(x.x,x.y,x.z)):ye(ge.x,ge.y,h/u*ae)}for(let ae=g-1;ae>=0;ae--){let le=ae/g,ge=d*Math.cos(le*Math.PI/2),de=p*Math.sin(le*Math.PI/2)+y;for(let ve=0,k=F.length;ve<k;ve++){let me=z(F[ve],W[ve],de);ye(me.x,me.y,h+ge)}for(let ve=0,k=I.length;ve<k;ve++){let me=I[ve];K=ie[ve];for(let Se=0,Ae=me.length;Se<Ae;Se++){let U=z(me[Se],K[Se],de);_?ye(U.x,U.y+M[u-1].y,M[u-1].x+ge):ye(U.x,U.y,h+ge)}}}qe(),$();function qe(){let ae=s.length/3;if(f){let le=0,ge=G*le;for(let de=0;de<xe;de++){let ve=V[de];Fe(ve[2]+ge,ve[1]+ge,ve[0]+ge)}le=u+g*2,ge=G*le;for(let de=0;de<xe;de++){let ve=V[de];Fe(ve[0]+ge,ve[1]+ge,ve[2]+ge)}}else{for(let le=0;le<xe;le++){let ge=V[le];Fe(ge[2],ge[1],ge[0])}for(let le=0;le<xe;le++){let ge=V[le];Fe(ge[0]+G*u,ge[1]+G*u,ge[2]+G*u)}}i.addGroup(ae,s.length/3-ae,0)}function $(){let ae=s.length/3,le=0;se(F,le),le+=F.length;for(let ge=0,de=I.length;ge<de;ge++){let ve=I[ge];se(ve,le),le+=ve.length}i.addGroup(ae,s.length/3-ae,1)}function se(ae,le){let ge=ae.length;for(;--ge>=0;){let de=ge,ve=ge-1;ve<0&&(ve=ae.length-1);for(let k=0,me=u+g*2;k<me;k++){let Se=G*k,Ae=G*(k+1),U=le+de+Se,at=le+ve+Se,$e=le+ve+Ae,P=le+de+Ae;Te(U,at,$e,P)}}}function ye(ae,le,ge){l.push(ae),l.push(le),l.push(ge)}function Fe(ae,le,ge){De(ae),De(le),De(ge);let de=s.length/3,ve=w.generateTopUV(i,s,de-3,de-2,de-1);Je(ve[0]),Je(ve[1]),Je(ve[2])}function Te(ae,le,ge,de){De(ae),De(le),De(de),De(le),De(ge),De(de);let ve=s.length/3,k=w.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);Je(k[0]),Je(k[1]),Je(k[3]),Je(k[1]),Je(k[2]),Je(k[3])}function De(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Je(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new n(i,e.options)}},v1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-h),new fe(f,1-p),new fe(y,1-m)]:[new fe(a,1-l),new fe(u,1-h),new fe(d,1-p),new fe(g,1-m)]}};function M1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xn=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let w=m*f-o;for(let M=0;M<c;M++){let _=M*h-r;p.push(_,-w,0),y.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let M=w+c*m,_=w+c*(m+1),b=w+1+c*(m+1),v=w+1+c*m;d.push(M,_,v),d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ga=class n extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new D,p=new fe;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let w=m+g,M=w,_=w+i+1,b=w+i+2,v=w+1;a.push(M,_,v),a.push(_,b,v)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xa=class n extends _t{constructor(e=new Yn([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let w=p[g];Ii.isClockWise(w)===!0&&(p[g]=w.reverse())}let y=Ii.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let w=p[g];d=d.concat(w)}for(let g=0,m=d.length;g<m;g++){let w=d[g];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let g=0,m=y.length;g<m;g++){let w=y[g],M=w[0]+h,_=w[1]+h,b=w[2]+h;i.push(M,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return S1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function S1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var nr=class n extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let w=[],M=m/i,_=o+M*a,b=e*Math.cos(_),v=Math.sqrt(e*e-b*b),A=0;m===0&&o===0?A=.5/t:m===i&&l===Math.PI&&(A=-.5/t);for(let x=0;x<=t;x++){let S=x/t,E=s+S*r;h.x=-v*Math.cos(E),h.y=b,h.z=v*Math.sin(E),p.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(S+A,1-M),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let M=u[m][w+1],_=u[m][w],b=u[m+1][w],v=u[m+1][w+1];(m!==0||o>0)&&d.push(M,_,v),(m!==i-1||l<Math.PI)&&d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class n extends _t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new D,d=new D,p=new D;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let m=0;m<=s;m++){let w=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(w),d.y=(e+t*Math.cos(g))*Math.sin(w),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(w),f.y=e*Math.sin(w),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,w=(s+1)*(y-1)+g-1,M=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(m,w,_),l.push(w,M,_)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _a=class n extends _t{constructor(e=new ua(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new fe,u=new D,h=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function y(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),w(),m()}function g(M){u=e.getPointAt(M/t,u);let _=o.normals[M],b=o.binormals[M];for(let v=0;v<=s;v++){let A=v/s*Math.PI*2,x=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+x*b.x,l.y=S*_.y+x*b.y,l.z=S*_.z+x*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let b=(s+1)*(M-1)+(_-1),v=(s+1)*M+(_-1),A=(s+1)*M+_,x=(s+1)*(M-1)+_;p.push(b,v,x),p.push(v,A,x)}}function w(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(op(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function op(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var o0={clone:ur,merge:bn},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=T1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ec=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tc=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function E1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function ap(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function R1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-i;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,l=2*i-t;break;case ph:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,w=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,_=d*g-d*y;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+w*o[c+b]+M*o[l+b]+_*o[h+b];return r}},sc=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},rc=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends zi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],g=o[l+p],m=d*f+p*2,w=h[m],M=h[m+1],_=e*f+p*2,b=u[_],v=u[_+1],A=P1(i,t,w,b,s);r[p]=a0(A,y,M,v,g)}return r}};function a0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function C1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function P1(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=a0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=C1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ul(e.settings)&&(i.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ul(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let y=t[h+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ks;var us=class extends Dn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Zs;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};ya.prototype.ValueTypeName="color";var hs=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};hs.prototype.ValueTypeName="number";var ac=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fs=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Dn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Zs;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Ns.prototype.ValueTypeName="vector";var ba=class{constructor(e="",t=-1,i=[],s=Vp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(L1(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Dn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=E1(l);l=ap(l,1,u),c=ap(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function I1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return ya;case"quaternion":return fs;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function L1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=I1(n.type);if(n.times===void 0){let i=[],s=[];R1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ul(n.settings)&&(t.settings={inTangents:Cs(n.settings.inTangents,Float32Array),outTangents:Cs(n.settings.outTangents,Float32Array)}),t}var Li={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(cp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!cp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function cp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},l0=new lc,Vi=class{constructor(e){this.manager=e!==void 0?e:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},yh=class extends Error{constructor(e,t){super(e),this.response=t}},to=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:i,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ss[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,g=new ReadableStream({start(m){w();function w(){h.read().then(({done:M,value:_})=>{if(M)m.close();else{y+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let v=0,A=u.length;v<A;v++){let x=u[v];x.onProgress&&x.onProgress(b)}m.enqueue(_),w()}},M=>{m.error(M)})}}});return new Response(g)}else throw new yh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Li.add(`file:${e}`,c);let u=ss[e];delete ss[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=new WeakMap,cc=class extends Vi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ur.get(o);h===void 0&&(h=[],Ur.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Gr("img");function l(){u(),t&&t(this);let h=Ur.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Li.remove(`image:${e}`);let f=Ur.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ir=class extends Vi{constructor(e){super(e)}load(e,t,i,s){let r=new qt,o=new cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ps=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends ps{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lh=new tt,up=new D,hp=new D,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;up.setFromMatrixPosition(e.matrixWorld),t.position.copy(up),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new D,Ll=new Xn,Pi=new D,va=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Ll,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Il,Ll,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new D,fp=new fe,dp=new fe,Gt=class extends va{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,fp,dp),t.subVectors(dp,fp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bh=class extends no{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends ps{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vh=class extends no{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends ps{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hi=class extends va{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends no{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ch=new WeakMap,Sa=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ch.has(o)===!0?(s&&s(ch.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ch.set(l,c),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=-90,Or=1,uc=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Fr,Or,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Fr,Or,e,t);r.layers=this.layers,this.add(r);let o=new Gt(Fr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Fr,Or,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $h="\\[\\]\\.:\\/",N1=new RegExp("["+$h+"]","g"),jh="[^"+$h+"]",D1="[^"+$h.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",jh),F1=/(WCOD+)?/.source.replace("WCOD",D1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),z1=new RegExp("^"+U1+F1+O1+B1+"$"),V1=["material","materials","bones","map"],Sh=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(e){let t=z1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);V1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Sh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var pp=new tt,rr=class{constructor(e,t,i=0,s=1/0){this.ray=new Is(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,i=[]){return Th(e,this,i,t),i.sort(mp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Th(e[s],this,i,t);return i.sort(mp),i}};function mp(n,e){return n.distance-e.distance}function Th(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Th(r[o],e,t,!0)}}var rf=class rf{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};rf.prototype.isMatrix2=!0;var wh=rf;function Qh(n,e,t,i){let s=H1(i);switch(t){case Wh:return n*e;case yc:return n*e/s.components*s.byteLength;case bc:return n*e/s.components*s.byteLength;case Os:return n*e*2/s.components*s.byteLength;case vc:return n*e*2/s.components*s.byteLength;case Xh:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ac:return Math.max(n,16)*Math.max(e,8)/4;case Sc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case Rc:case Pc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Ca:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pa:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H1(n){switch(n){case yn:case zh:return{byteLength:1,components:1};case oo:case Vh:case $n:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Kn:case gc:case Jn:return{byteLength:4,components:1};case Hh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);function P0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function G1(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],y=h[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var W1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$1=`#ifdef USE_BATCHING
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
#endif`,j1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,ay=`#define MATCAP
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
}`,ly=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,fy=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,dy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:W1,alphahash_pars_fragment:X1,alphamap_fragment:k1,alphamap_pars_fragment:q1,alphatest_fragment:Y1,alphatest_pars_fragment:Z1,aomap_fragment:K1,aomap_pars_fragment:J1,batching_pars_vertex:$1,batching_vertex:j1,begin_vertex:Q1,beginnormal_vertex:ex,bsdfs:tx,iridescence_fragment:nx,bumpmap_pars_fragment:ix,clipping_planes_fragment:sx,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ox,clipping_planes_vertex:ax,color_fragment:lx,color_pars_fragment:cx,color_pars_vertex:ux,color_vertex:hx,common:fx,cube_uv_reflection_fragment:dx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:yx,colorspace_pars_fragment:bx,envmap_fragment:vx,envmap_common_pars_fragment:Mx,envmap_pars_fragment:Sx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Ux,envmap_vertex:wx,fog_vertex:Ax,fog_pars_vertex:Ex,fog_fragment:Rx,fog_pars_fragment:Cx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Dx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Kx,map_fragment:Jx,map_pars_fragment:$x,map_particle_fragment:jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:u_,normal_vertex:h_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:y_,project_vertex:b_,dithering_fragment:v_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:A_,shadowmap_vertex:E_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:N_,specularmap_pars_fragment:D_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:z_,uv_pars_vertex:V_,uv_vertex:H_,worldpos_vertex:G_,background_vert:W_,background_frag:X_,backgroundCube_vert:k_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:Z_,depth_vert:K_,depth_frag:J_,distance_vert:$_,distance_frag:j_,equirect_vert:Q_,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:oy,meshmatcap_vert:ay,meshmatcap_frag:ly,meshnormal_vert:cy,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:fy,meshphysical_vert:dy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:_y,shadow_vert:yy,shadow_frag:by,sprite_vert:vy,sprite_frag:My},Re={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ki={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var nu={r:0,b:0,g:0},Sy=new tt,I0=new it;I0.set(-1,0,0,0,1,0,0,0,1);function Ty(n,e,t,i,s,r){let o=new ze(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=w.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(w){let M=!1,_=d(w);_===null?g(o,a):_&&_.isColor&&(g(_,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,M){let _=d(M);_&&(_.isCubeTexture||_.mapping===Ta)?(c===void 0&&(c=new wt(new Bi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ur(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(I0),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,(u!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new wt(new xn(2,2),new jt({name:"BackgroundMaterial",uniforms:ur(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,M){w.getRGB(nu,Jh(n)),t.buffers.color.setClear(nu.r,nu.g,nu.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,g(o,a)},render:p,addToRenderList:y,dispose:m}}function wy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(I,L,N,C,F){let z=!1,G=h(I,C,N,L);r!==G&&(r=G,c(r.object)),z=d(I,C,N,F),z&&p(I,C,N,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(I,L,N,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,L,N,C){let F=C.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let G=I.isInstancedMesh===!0?I.id:0,Z=z[G];Z===void 0&&(Z={},z[G]=Z);let W=Z[N.id];W===void 0&&(W={},Z[N.id]=W);let ie=W[F];return ie===void 0&&(ie=f(l()),W[F]=ie),ie}function f(I){let L=[],N=[],C=[];for(let F=0;F<t;F++)L[F]=0,N[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:C,object:I,attributes:{},index:null}}function d(I,L,N,C){let F=r.attributes,z=L.attributes,G=0,Z=N.getAttributes();for(let W in Z)if(Z[W].location>=0){let K=F[W],Me=z[W];if(Me===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),K===void 0||K.attribute!==Me||Me&&K.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function p(I,L,N,C){let F={},z=L.attributes,G=0,Z=N.getAttributes();for(let W in Z)if(Z[W].location>=0){let K=z[W];K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let Me={};Me.attribute=K,K&&K.data&&(Me.data=K.data),F[W]=Me,G++}r.attributes=F,r.attributesNum=G,r.index=C}function y(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function g(I){m(I,0)}function m(I,L){let N=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;N[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),F[I]!==L&&(n.vertexAttribDivisor(I,L),F[I]=L)}function w(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,C=L.length;N<C;N++)L[N]!==I[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function M(I,L,N,C,F,z,G){G===!0?n.vertexAttribIPointer(I,L,N,F,z):n.vertexAttribPointer(I,L,N,C,F,z)}function _(I,L,N,C){y();let F=C.attributes,z=N.getAttributes(),G=L.defaultAttributeValues;for(let Z in z){let W=z[Z];if(W.location>=0){let ie=F[Z];if(ie===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),ie!==void 0){let K=ie.normalized,Me=ie.itemSize,V=e.get(ie);if(V===void 0)continue;let xe=V.buffer,Le=V.type,qe=V.bytesPerElement,$=Le===n.INT||Le===n.UNSIGNED_INT||ie.gpuType===gc;if(ie.isInterleavedBufferAttribute){let se=ie.data,ye=se.stride,Fe=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Te=0;Te<W.locationSize;Te++)m(W.location+Te,se.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<W.locationSize;Te++)g(W.location+Te);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Te=0;Te<W.locationSize;Te++)M(W.location+Te,Me/W.locationSize,Le,K,ye*qe,(Fe+Me/W.locationSize*Te)*qe,$)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)m(W.location+se,ie.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<W.locationSize;se++)g(W.location+se);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let se=0;se<W.locationSize;se++)M(W.location+se,Me/W.locationSize,Le,K,Me*qe,Me/W.locationSize*se*qe,$)}}else if(G!==void 0){let K=G[Z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}w()}function b(){S();for(let I in i){let L=i[I];for(let N in L){let C=L[N];for(let F in C){let z=C[F];for(let G in z)u(z[G].object),delete z[G];delete C[F]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let N in L){let C=L[N];for(let F in C){let z=C[F];for(let G in z)u(z[G].object),delete z[G];delete C[F]}}delete i[I.id]}function A(I){for(let L in i){let N=i[L];for(let C in N){let F=N[C];if(F[I.id]===void 0)continue;let z=F[I.id];for(let G in z)u(z[G].object),delete z[G];delete F[I.id]}}}function x(I){for(let L in i){let N=i[L],C=I.isInstancedMesh===!0?I.id:0,F=N[C];if(F!==void 0){for(let z in F){let G=F[z];for(let Z in G)u(G[Z].object),delete G[Z];delete F[z]}delete N[C],Object.keys(N).length===0&&delete i[L]}}}function S(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function Ay(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let x=A===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yn&&A!==Jn&&!x&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:v}}function Ry(n){let e=this,t=null,i=0,s=!1,r=!1,o=new En,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let w=r?0:i,M=w*4,_=m.clippingState||null;l.value=_,_=u(p,f,M,d);for(let b=0;b!==M;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=d;M!==y;++M,_+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ho=4,Cy=6,Py=20,Iy=256,La=new Hi,c0=new ze,of=null,af=0,lf=0,cf=!1,Ly=new D,hr=new D,su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ly}=r;of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(of,af,lf),this._renderer.xr.enabled=cf,e.scissorTest=!1,uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:$n,format:jn,colorSpace:Rn,depthBuffer:!1},s=u0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ny(r)),this._blurMaterial=Uy(r,e,t),this._ggxMaterial=Dy(r,e,t)}return s}_compileMaterial(e){let t=new wt(new _t,e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,i,s,r){let l=new Gt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(c0),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wt(new Bi,new zt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,m=!1,w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,m=!0):(g.color.copy(c0),m=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let b=this._cubeSize;uo(s,_*b,M>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(y,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;uo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,La)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=c*1.25,d=h*f,{_lodMax:p}=this,y=this._sizeLods[i],g=3*y*(i>p-ho?i-p+ho:0),m=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,uo(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(a,La),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,uo(e,g,m,3*y,2*y),s.setRenderTarget(e),s.render(a,La)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-ho?s-this._lodMax+ho:0),f=4*(this._cubeSize-u);uo(t,h,f,3*u,2*u),o.setRenderTarget(t),o.render(l,La)}};function Ny(n){let e=[],t=[],i=n,s=n-ho+1+Cy;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,f=6,d=3,p=new Float32Array(d*f*h),y=new Float32Array(d*f*h);for(let m=0;m<h;m++){let w=m%3*2/3-1,M=m>2?0:-1,_=[w,M,0,w+2/3,M,0,w+2/3,M+1,0,w,M,0,w+2/3,M+1,0,w,M+1,0];p.set(_,d*f*m);for(let b=0;b<f;b++){let v=u[b*2]*2-1,A=u[b*2+1]*2-1;m===0?hr.set(1,A,v):m===1?hr.set(-v,1,-A):m===2?hr.set(-v,A,1):m===3?hr.set(-1,A,-v):m===4?hr.set(-v,-1,A):hr.set(v,A,-1),hr.toArray(y,(m*f+b)*d)}}let g=new _t;g.setAttribute("position",new Xt(p,d)),g.setAttribute("outputDirection",new Xt(y,d)),t.push(new wt(g,null)),i>ho&&i--}return{lodMeshes:t,sizeLods:e}}function u0(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Dy(n,e,t){return new jt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Iy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ou(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Uy(n,e,t){return new jt({name:"SphericalGaussianBlur",defines:{SAMPLES:Py,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ou(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function h0(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function f0(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ou(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ru=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Wi});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Ot),new uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function Fy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Us||d===pc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new ru(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,p=d===Us||d===pc,y=d===Ds||d===lr;if(p||y){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new su(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let w=f.image;return p&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new su(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Us?f.mapping=Ds:d===pc&&(f.mapping=lr),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Oy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function By(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,y=0;if(p===void 0)return;if(d!==null){let w=d.array;y=d.version;for(let M=0,_=w.length;M<_;M+=3){let b=w[M+0],v=w[M+1],A=w[M+2];f.push(b,v,v,A,A,b)}}else{let w=p.array;y=p.version;for(let M=0,_=w.length/3-1;M<_;M+=3){let b=M+0,v=M+1,A=M+2;f.push(b,v,v,A,A,b)}}let g=new(p.count>=65535?jo:$o)(f,1);g.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function zy(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hy(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*b*4*h),A=new Ko(v,_,b,h);A.type=Jn,A.needsUpdate=!0;let x=M*4;for(let E=0;E<h;E++){let I=g[E],L=m[E],N=w[E],C=_*b*4*E;for(let F=0;F<I.count;F++){let z=F*x;d===!0&&(s.fromBufferAttribute(I,F),v[C+z+0]=s.x,v[C+z+1]=s.y,v[C+z+2]=s.z,v[C+z+3]=0),p===!0&&(s.fromBufferAttribute(L,F),v[C+z+4]=s.x,v[C+z+5]=s.y,v[C+z+6]=s.z,v[C+z+7]=0),y===!0&&(s.fromBufferAttribute(N,F),v[C+z+8]=s.x,v[C+z+9]=s.y,v[C+z+10]=s.z,v[C+z+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new fe(_,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Gy(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Wy={[Lh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[ar]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function Xy(n,e,t,i,s,r){let o=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new _t;c.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new wt(c,u),f=new Hi(-1,1,1,-1,0,1),d=null,p=null,y=!1,g,m=null,w=[],M=!1;this.setSize=function(_,b){o.setSize(_,b),a!==null&&a.setSize(_,b),l!==null&&l.setSize(_,b);for(let v=0;v<w.length;v++){let A=w[v];A.setSize&&A.setSize(_,b)}},this.setEffects=function(_){w=_,M=w.length>0&&w[0].isRenderPass===!0;let b=o.width,v=o.height;w.length>0&&a===null&&(a=new gn(b,v,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new gn(b,v,{type:$n,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<w.length;A++){let x=w[A];x.setSize&&x.setSize(b,v)}},this.begin=function(_,b){if(y||_.toneMapping===_i&&w.length===0)return!1;if(m=b,b!==null){let v=b.width,A=b.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(_,b){_.toneMapping=g,y=!0;let v=o,A=a;for(let x=0;x<w.length;x++){let S=w[x];S.enabled!==!1&&(S.render(_,A,v,b),S.needsSwap!==!1&&(v=A,A=A===a?l:a))}if(d!==_.outputColorSpace||p!==_.toneMapping){d=_.outputColorSpace,p=_.toneMapping,u.defines={},ut.getTransfer(d)===Mt&&(u.defines.SRGB_TRANSFER="");let x=Wy[p];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(m),_.render(h,f),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var L0=new qt,ff=new Oi(1,1),N0=new Ko,D0=new kl,U0=new ia,d0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),x0=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=d0[s];if(r===void 0&&(r=new Float32Array(s),d0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function au(n,e){let t=p0[e];t===void 0&&(t=new Int32Array(e),p0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;x0.set(i),n.uniformMatrix2fv(this.addr,!1,x0),tn(t,i)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),tn(t,i)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),tn(t,i)}}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function nb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function ob(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ff.compareFunction=t.isReversedDepthBuffer()?tu:eu,r=ff):r=L0,t.setTexture2D(e||r,s)}function ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||D0,s)}function lb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||U0,s)}function cb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||N0,s)}function ub(n){switch(n){case 5126:return ky;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return Ky;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(n,e){n.uniform1fv(this.addr,e)}function fb(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function db(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function pb(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function mb(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gb(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xb(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _b(n,e){n.uniform1iv(this.addr,e)}function yb(n,e){n.uniform2iv(this.addr,e)}function bb(n,e){n.uniform3iv(this.addr,e)}function vb(n,e){n.uniform4iv(this.addr,e)}function Mb(n,e){n.uniform1uiv(this.addr,e)}function Sb(n,e){n.uniform2uiv(this.addr,e)}function Tb(n,e){n.uniform3uiv(this.addr,e)}function wb(n,e){n.uniform4uiv(this.addr,e)}function Ab(n,e,t){let i=this.cache,s=e.length,r=au(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ff:o=L0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Eb(n,e,t){let i=this.cache,s=e.length,r=au(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||D0,r[o])}function Rb(n,e,t){let i=this.cache,s=e.length,r=au(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||U0,r[o])}function Cb(n,e,t){let i=this.cache,s=e.length,r=au(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||N0,r[o])}function Pb(n){switch(n){case 5126:return hb;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return yb;case 35668:case 35672:return bb;case 35669:case 35673:return vb;case 5125:return Mb;case 36294:return Sb;case 36295:return Tb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}var df=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ub(t.type)}},pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pb(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},uf=/(\w+)(\])?(\[|\.)?/g;function _0(n,e){n.seq.push(e),n.map[e.id]=e}function Ib(n,e,t){let i=n.name,s=i.length;for(uf.lastIndex=0;;){let r=uf.exec(i),o=uf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_0(t,c===void 0?new df(a,n,e):new pf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new mf(a),_0(t,h)),t=h}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ib(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function y0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lb=37297,Nb=0;function Db(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var b0=new it;function Ub(n){ut._getMatrix(b0,ut.workingColorSpace,n);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function v0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Db(n.getShaderSource(e),a)}else return r}function Fb(n,e){let t=Ub(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Ob={[Lh]:"Linear",[Nh]:"Reinhard",[Dh]:"Cineon",[ar]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};function Bb(n,e){let t=Ob[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new D;function zb(){ut.getLuminanceCoefficients(iu);let n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Hb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Da(n){return n!==""}function M0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(n){return n.replace(Wb,kb)}var Xb=new Map;function kb(n,e){let t=ct[e];if(t===void 0){let i=Xb.get(e);if(i!==void 0)t=ct[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return gf(t)}var qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(qb,Yb)}function Yb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zb={[gs]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function Kb(n){return Zb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jb={[Ds]:"ENVMAP_TYPE_CUBE",[lr]:"ENVMAP_TYPE_CUBE",[Ta]:"ENVMAP_TYPE_CUBE_UV"};function $b(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Jb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var jb={[lr]:"ENVMAP_MODE_REFRACTION"};function Qb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function tv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ev[n.combine]||"ENVMAP_BLENDING_NONE"}function nv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function iv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Kb(t),c=$b(t),u=Qb(t),h=tv(t),f=nv(t),d=Vb(t),p=Hb(r),y=s.createProgram(),g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(g=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?ct.tonemapping_pars_fragment:"",t.toneMapping!==_i?Bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Fb("linearToOutputTexel",t.outputColorSpace),zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=gf(o),o=M0(o,t),o=S0(o,t),a=gf(a),a=M0(a,t),a=S0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=w+g+o,_=w+m+a,b=y0(s,s.VERTEX_SHADER,M),v=y0(s,s.FRAGMENT_SHADER,_);s.attachShader(y,b),s.attachShader(y,v),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(v)||"",F=L.trim(),z=N.trim(),G=C.trim(),Z=!0,W=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,b,v);else{let ie=v0(s,b,"vertex"),K=v0(s,v,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ie+`
`+K)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(z===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:Z,programLog:F,vertexShader:{log:z,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(b),s.deleteShader(v),x=new fo(s,y),S=Gb(s,y)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,Lb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nb++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=v,this}var sv=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _f(e),t.set(e,i)),i}},_f=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};function rv(n){return n===Os||n===Ca||n===Pa}function ov(n,e,t,i,s,r){let o=new kr,a=new xf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,S,E,I,L,N){let C=I.fog,F=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||z,G),W=Z&&Z.mapping===Ta?Z.image.height:null,ie=d[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Me=K!==void 0?K.length:0,V=0;F.morphAttributes.position!==void 0&&(V=1),F.morphAttributes.normal!==void 0&&(V=2),F.morphAttributes.color!==void 0&&(V=3);let xe,Le,qe,$;if(ie){let It=ki[ie];xe=It.vertexShader,Le=It.fragmentShader}else{xe=x.vertexShader,Le=x.fragmentShader;let It=a.getVertexShaderStage(x),bt=a.getFragmentShaderStage(x);a.update(x,It,bt),qe=It.id,$=bt.id}let se=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Fe=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,De=!!x.map,Je=!!x.matcap,ae=!!Z,le=!!x.aoMap,ge=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,k=!!x.displacementMap,me=!!x.emissiveMap,Se=!!x.metalnessMap,Ae=!!x.roughnessMap,U=x.anisotropy>0,at=x.clearcoat>0,$e=x.dispersion>0,P=x.retroreflectivity>0,T=x.iridescence>0,H=x.sheen>0,X=x.transmission>0,ne=U&&!!x.anisotropyMap,j=at&&!!x.clearcoatMap,ue=at&&!!x.clearcoatNormalMap,J=at&&!!x.clearcoatRoughnessMap,ee=T&&!!x.iridescenceMap,be=T&&!!x.iridescenceThicknessMap,Ge=H&&!!x.sheenColorMap,pe=H&&!!x.sheenRoughnessMap,_e=!!x.specularMap,Be=!!x.specularColorMap,Ye=!!x.specularIntensityMap,Qe=X&&!!x.transmissionMap,O=X&&!!x.thicknessMap,we=!!x.gradientMap,oe=!!x.alphaMap,Ee=x.alphaTest>0,Ne=!!x.alphaHash,he=!!x.extensions,Ze=_i;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let We={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:Le,defines:x.defines,customVertexShaderID:qe,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:Je,envMap:ae,envMapMode:ae&&Z.mapping,envMapCubeUVHeight:W,aoMap:le,lightMap:ge,bumpMap:de,normalMap:ve,displacementMap:k,emissiveMap:me,normalMapObjectSpace:ve&&x.normalMapType===Gp,normalMapTangentSpace:ve&&x.normalMapType===Qc,packedNormalMap:ve&&x.normalMapType===Qc&&rv(x.normalMap.format),metalnessMap:Se,roughnessMap:Ae,anisotropy:U,anisotropyMap:ne,clearcoat:at,clearcoatMap:j,clearcoatNormalMap:ue,clearcoatRoughnessMap:J,dispersion:$e,retroreflection:P,iridescence:T,iridescenceMap:ee,iridescenceThicknessMap:be,sheen:H,sheenColorMap:Ge,sheenRoughnessMap:pe,specularMap:_e,specularColorMap:Be,specularIntensityMap:Ye,transmission:X,transmissionMap:Qe,thicknessMap:O,gradientMap:we,opaque:x.transparent===!1&&x.blending===so&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:Ee,alphaHash:Ne,combine:x.combine,mapUv:De&&p(x.map.channel),aoMapUv:le&&p(x.aoMap.channel),lightMapUv:ge&&p(x.lightMap.channel),bumpMapUv:de&&p(x.bumpMap.channel),normalMapUv:ve&&p(x.normalMap.channel),displacementMapUv:k&&p(x.displacementMap.channel),emissiveMapUv:me&&p(x.emissiveMap.channel),metalnessMapUv:Se&&p(x.metalnessMap.channel),roughnessMapUv:Ae&&p(x.roughnessMap.channel),anisotropyMapUv:ne&&p(x.anisotropyMap.channel),clearcoatMapUv:j&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&p(x.sheenRoughnessMap.channel),specularMapUv:_e&&p(x.specularMap.channel),specularColorMapUv:Be&&p(x.specularColorMap.channel),specularIntensityMapUv:Ye&&p(x.specularIntensityMap.channel),transmissionMapUv:Qe&&p(x.transmissionMap.channel),thicknessMapUv:O&&p(x.thicknessMap.channel),alphaMapUv:oe&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||U),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(De||oe),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)S.push(E),S.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(S,x),w(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function w(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let S=d[x.type],E;if(S){let I=ki[S];E=o0.clone(I.uniforms)}else E=x.uniforms;return E}function _(x,S){let E=u.get(S);return E!==void 0?++E.usedTimes:(E=new iv(n,S,x,s),c.push(E),u.set(S,E)),E}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function v(x){a.remove(x)}function A(){a.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:A}}function av(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function A0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,g,m){let w=n[e];return w===void 0?(w={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[e]=w):(w.id=f.id,w.object=f,w.geometry=d,w.material=p,w.materialVariant=o(f),w.groupOrder=y,w.renderOrder=f.renderOrder,w.z=g,w.group=m),e++,w}function l(f,d,p,y,g,m,w){w.reversedDepth===!0&&(g=-g);let M=a(f,d,p,y,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,y,g,m){let w=a(f,d,p,y,g,m);p.transmission>0?i.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function u(f,d){t.length>1&&t.sort(f||lv),i.length>1&&i.sort(d||A0),s.length>1&&s.sort(d||A0)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function cv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new E0,n.set(i,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ze};break;case"SpotLight":t={position:new D,direction:new D,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function hv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var fv=0;function dv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pv(n){let e=new uv,t=hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,w=0,M=0,_=0,b=0,v=0,A=0,x=0,S=0,E=0;c.sort(dv);for(let L=0,N=c.length;L<N;L++){let C=c[L],F=C.color,z=C.intensity,G=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Os?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],z);E++}else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ie=C.shadow,K=t.get(C);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=Z;let Me=ie.getViewportCount();for(let V=0;V<Me;V++)i.sunShadowMatrix[y+V]=ie.getMatrix(V),i.sunShadowCascade[y+V]=ie._cascadeData[V];y+=Me,p++}i.sun[d]=W,d++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ie=C.shadow,K=t.get(C);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[w]=W;let ie=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,ie.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[w]=ie.matrix,C.castShadow){let K=t.get(C);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,i.spotShadow[w]=K,i.spotShadowMap[w]=Z,A++}w++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=W,M++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let ie=C.shadow,K=t.get(C);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,K.shadowCameraNear=ie.camera.near,K.shadowCameraFar=ie.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=W,m++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(z),W.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[_]=W,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==w||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==A||I.numSpotMaps!==x||I.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=g,i.spot.length=w,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+x-S,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=w,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=A,I.numSpotMaps=x,I.numLightProbes=E,i.version=fv++)}function l(c,u){let h=0,f=0,d=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let _=c[w];if(_.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function R0(n){let e=new pv(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){t.push(f)}function a(f){i.push(f)}function l(f){s.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function mv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new R0(n),e.set(s,[a])):r>=o.length?(a=new R0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_v=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],yv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],C0=new tt,Na=new D,hf=new D;function bv(n,e,t){let i=new Jr,s=new fe,r=new fe,o=new Tt,a=new tc,l=new nc,c={},u=t.maxTextureSize,h={[Gi]:ln,[ln]:Gi,[Nt]:Nt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new wt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let m=this.type;this.render=function(v,A,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===_p&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let S=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&A.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=v.length;C<F;C++){let z=v[C],G=z.shadow;if(G===void 0){ke("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===io){if(z.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(s.x,s.y,{format:Os,type:$n,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Oi(s.x,s.y,Jn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt}else z.isPointLight?(G.map=new ru(s.x),G.map.depthTexture=new Zl(s.x,Kn)):(G.map=new gn(s.x,s.y),G.map.depthTexture=new Oi(s.x,s.y,Kn)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=Di,this.type===gs?(G.map.depthTexture.compareFunction=W?tu:eu,G.map.depthTexture.minFilter=Ot,G.map.depthTexture.magFilter=Ot):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ie=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,x);for(let K=0;K<ie;K++){let Me=G.getCamera(K);if(z.isPointLight){let V=G.camera,xe=G.matrix,Le=z.distance||V.far;Le!==V.far&&(V.far=Le,V.updateProjectionMatrix()),Na.setFromMatrixPosition(z.matrixWorld),V.position.copy(Na),hf.copy(V.position),hf.add(_v[K]),V.up.copy(yv[K]),V.lookAt(hf),V.updateMatrixWorld(),xe.makeTranslation(-Na.x,-Na.y,-Na.z),C0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G._frustum.setFromProjectionMatrix(C0,V.coordinateSystem,V.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,K),n.clear();else{K===0&&(n.setRenderTarget(G.map),n.clear());let V=G.getViewport(K);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(o)}i=G.getFrustum(K),_(A,x,Me,z,this.type)}G.isPointLightShadow!==!0&&this.type===io&&w(G,x),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,E,I)};function w(v,A){let x=e.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new gn(s.x,s.y,{format:Os,type:$n}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(A,null,x,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(A,null,x,d,y,null)}function M(v,A,x,S){let E=null,I=x.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)E=I;else if(E=x.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=E.uuid,N=A.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let F=C[N];F===void 0&&(F=E.clone(),C[N]=F,A.addEventListener("dispose",b)),E=F}if(E.visible=A.visible,E.wireframe=A.wireframe,S===io?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=x}return E}function _(v,A,x,S,E){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&E===io)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,v.matrixWorld);let N=e.update(v),C=v.material;if(Array.isArray(C)){let F=N.groups;for(let z=0,G=F.length;z<G;z++){let Z=F[z],W=C[Z.materialIndex];if(W&&W.visible){let ie=M(v,W,S,E);v.onBeforeShadow(n,v,A,x,N,ie,Z),n.renderBufferDirect(x,null,N,ie,v,Z),v.onAfterShadow(n,v,A,x,N,ie,Z)}}}else if(C.visible){let F=M(v,C,S,E);v.onBeforeShadow(n,v,A,x,N,F,null),n.renderBufferDirect(x,null,N,F,v,null),v.onAfterShadow(n,v,A,x,N,F,null)}}let L=v.children;for(let N=0,C=L.length;N<C;N++)_(L[N],A,x,S,E)}function b(v){v.target.removeEventListener("dispose",b);for(let x in c){let S=c[x],E=v.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function vv(n,e){function t(){let O=!1,we=new Tt,oe=null,Ee=new Tt(0,0,0,0);return{setMask:function(Ne){oe!==Ne&&!O&&(n.colorMask(Ne,Ne,Ne,Ne),oe=Ne)},setLocked:function(Ne){O=Ne},setClear:function(Ne,he,Ze,We,It){It===!0&&(Ne*=We,he*=We,Ze*=We),we.set(Ne,he,Ze,We),Ee.equals(we)===!1&&(n.clearColor(Ne,he,Ze,We),Ee.copy(we))},reset:function(){O=!1,oe=null,Ee.set(-1,0,0,0)}}}function i(){let O=!1,we=!1,oe=null,Ee=null,Ne=null;return{setReversed:function(he){if(we!==he){let Ze=e.get("EXT_clip_control");he?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),we=he;let We=Ne;Ne=null,this.setClear(We)}},getReversed:function(){return we},setTest:function(he){he?se(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(he){oe!==he&&!O&&(n.depthMask(he),oe=he)},setFunc:function(he){if(we&&(he=Qp[he]),Ee!==he){switch(he){case Fl:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case Bl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case zl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Hl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=he}},setLocked:function(he){O=he},setClear:function(he){Ne!==he&&(Ne=he,we&&(he=1-he),n.clearDepth(he))},reset:function(){O=!1,oe=null,Ee=null,Ne=null,we=!1}}}function s(){let O=!1,we=null,oe=null,Ee=null,Ne=null,he=null,Ze=null,We=null,It=null;return{setTest:function(bt){O||(bt?se(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(bt){we!==bt&&!O&&(n.stencilMask(bt),we=bt)},setFunc:function(bt,ui,Ri){(oe!==bt||Ee!==ui||Ne!==Ri)&&(n.stencilFunc(bt,ui,Ri),oe=bt,Ee=ui,Ne=Ri)},setOp:function(bt,ui,Ri){(he!==bt||Ze!==ui||We!==Ri)&&(n.stencilOp(bt,ui,Ri),he=bt,Ze=ui,We=Ri)},setLocked:function(bt){O=bt},setClear:function(bt){It!==bt&&(n.clearStencil(bt),It=bt)},reset:function(){O=!1,we=null,oe=null,Ee=null,Ne=null,he=null,Ze=null,We=null,It=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,w=null,M=null,_=null,b=null,v=null,A=null,x=new ze(0,0,0),S=0,E=!1,I=null,L=null,N=null,C=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Z>=2);let ie=null,K={},Me=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),xe=new Tt().fromArray(Me),Le=new Tt().fromArray(V);function qe(O,we,oe,Ee){let Ne=new Uint8Array(4),he=n.createTexture();n.bindTexture(O,he),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<oe;Ze++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(we+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return he}let $={};$[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(zr),de(!1),ve(Ah),se(n.CULL_FACE),le(Wi);function se(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ye(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Fe(O,we){return f[O]!==we?(n.bindFramebuffer(O,we),f[O]=we,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function Te(O,we){let oe=p,Ee=!1;if(O){oe=d.get(we),oe===void 0&&(oe=[],d.set(we,oe));let Ne=O.textures;if(oe.length!==Ne.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ze=Ne.length;he<Ze;he++)oe[he]=n.COLOR_ATTACHMENT0+he;oe.length=Ne.length,Ee=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(oe)}function De(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let Je={[or]:n.FUNC_ADD,[bp]:n.FUNC_SUBTRACT,[vp]:n.FUNC_REVERSE_SUBTRACT};Je[Mp]=n.MIN,Je[Sp]=n.MAX;let ae={[Tp]:n.ZERO,[wp]:n.ONE,[Ap]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Pp]:n.DST_COLOR,[Rp]:n.DST_ALPHA,[Ep]:n.ONE_MINUS_SRC_COLOR,[Ph]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function le(O,we,oe,Ee,Ne,he,Ze,We,It,bt){if(O===Wi){g===!0&&(ye(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),O!==yp){if(O!==m||bt!==E){if((w!==or||b!==or)&&(n.blendEquation(n.FUNC_ADD),w=or,b=or),bt)switch(O){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",O);break}else switch(O){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",O);break}M=null,_=null,v=null,A=null,x.set(0,0,0),S=0,m=O,E=bt}return}Ne=Ne||we,he=he||oe,Ze=Ze||Ee,(we!==w||Ne!==b)&&(n.blendEquationSeparate(Je[we],Je[Ne]),w=we,b=Ne),(oe!==M||Ee!==_||he!==v||Ze!==A)&&(n.blendFuncSeparate(ae[oe],ae[Ee],ae[he],ae[Ze]),M=oe,_=Ee,v=he,A=Ze),(We.equals(x)===!1||It!==S)&&(n.blendColor(We.r,We.g,We.b,It),x.copy(We),S=It),m=O,E=!1}function ge(O,we){O.side===Nt?ye(n.CULL_FACE):se(n.CULL_FACE);let oe=O.side===ln;we&&(oe=!oe),de(oe),O.blending===so&&O.transparent===!1?le(Wi):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ee=O.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function ve(O){O!==gp?(se(n.CULL_FACE),O!==L&&(O===Ah?n.cullFace(n.BACK):O===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=O}function k(O){O!==N&&(G&&n.lineWidth(O),N=O)}function me(O,we,oe){O?(se(n.POLYGON_OFFSET_FILL),(C!==we||F!==oe)&&(C=we,F=oe,o.getReversed()&&(we=-we),n.polygonOffset(we,oe))):ye(n.POLYGON_OFFSET_FILL)}function Se(O){O?se(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Ae(O){O===void 0&&(O=n.TEXTURE0+z-1),ie!==O&&(n.activeTexture(O),ie=O)}function U(O,we,oe){oe===void 0&&(ie===null?oe=n.TEXTURE0+z-1:oe=ie);let Ee=K[oe];Ee===void 0&&(Ee={type:void 0,texture:void 0},K[oe]=Ee),(Ee.type!==O||Ee.texture!==we)&&(ie!==oe&&(n.activeTexture(oe),ie=oe),n.bindTexture(O,we||$[O]),Ee.type=O,Ee.texture=we)}function at(){let O=K[ie];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $e(){try{n.compressedTexImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function T(){try{n.texSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function H(){try{n.texSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function ne(){try{n.compressedTexSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function j(){try{n.texStorage2D(...arguments)}catch(O){je("WebGLState:",O)}}function ue(){try{n.texStorage3D(...arguments)}catch(O){je("WebGLState:",O)}}function J(){try{n.texImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function ee(){try{n.texImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function be(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function Ge(O,we){h[O]!==we&&(n.pixelStorei(O,we),h[O]=we)}function pe(O){xe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),xe.copy(O))}function _e(O){Le.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Le.copy(O))}function Be(O,we){let oe=c.get(we);oe===void 0&&(oe=new WeakMap,c.set(we,oe));let Ee=oe.get(O);Ee===void 0&&(Ee=n.getUniformBlockIndex(we,O.name),oe.set(O,Ee))}function Ye(O,we){let Ee=c.get(we).get(O);l.get(we)!==Ee&&(n.uniformBlockBinding(we,Ee,O.__bindingPointIndex),l.set(we,Ee))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,K={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,w=null,M=null,_=null,b=null,v=null,A=null,x=new ze(0,0,0),S=0,E=!1,I=null,L=null,N=null,C=null,F=null,xe.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ye,bindFramebuffer:Fe,drawBuffers:Te,useProgram:De,setBlending:le,setMaterial:ge,setFlipSided:de,setCullFace:ve,setLineWidth:k,setPolygonOffset:me,setScissorTest:Se,activeTexture:Ae,bindTexture:U,unbindTexture:at,compressedTexImage2D:$e,compressedTexImage3D:P,texImage2D:J,texImage3D:ee,pixelStorei:Ge,getParameter:be,updateUBOMapping:Be,uniformBlockBinding:Ye,texStorage2D:j,texStorage3D:ue,texSubImage2D:T,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:ne,scissor:pe,viewport:_e,reset:Qe}}function Mv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,T){return p?new OffscreenCanvas(P,T):Gr("canvas")}function g(P,T,H){let X=1,ne=$e(P);if((ne.width>H||ne.height>H)&&(X=H/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(X*ne.width),ue=Math.floor(X*ne.height);f===void 0&&(f=y(j,ue));let J=T?y(j,ue):f;return J.width=j,J.height=ue,J.getContext("2d").drawImage(P,0,0,j,ue),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+ue+")."),J}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function m(P){return P.generateMipmaps}function w(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,T,H,X,ne,j=!1){if(P!==null){if(n[P]!==void 0)return n[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue;X&&(ue=e.get("EXT_texture_norm16"),ue||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),H===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),T===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),H===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),H===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let ee=j?Yo:ut.getTransfer(ne);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=ee===Mt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),H===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(P,T){let H;return P?T===null||T===Kn||T===ao?H=n.DEPTH24_STENCIL8:T===Jn?H=n.DEPTH32F_STENCIL8:T===oo&&(H=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===ao?H=n.DEPTH_COMPONENT24:T===Jn?H=n.DEPTH_COMPONENT32F:T===oo&&(H=n.DEPTH_COMPONENT16),H}function v(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==kt&&P.minFilter!==Ot?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=P.target;T.removeEventListener("dispose",A),S(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function x(P){let T=P.target;T.removeEventListener("dispose",x),I(T)}function S(P){let T=i.get(P);if(T.__webglInit===void 0)return;let H=P.source,X=d.get(H);if(X){let ne=X[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(P),Object.keys(X).length===0&&d.delete(H)}i.remove(P)}function E(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let H=P.source,X=d.get(H);delete X[T.__cacheKey],o.memory.textures--}function I(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let ne=0;ne<T.__webglFramebuffer[X].length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[X][ne]);else n.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)n.deleteFramebuffer(T.__webglFramebuffer[X]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=P.textures;for(let X=0,ne=H.length;X<ne;X++){let j=i.get(H[X]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[X])}i.remove(P)}let L=0;function N(){L=0}function C(){return L}function F(P){L=P}function z(){let P=L;return P>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function G(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Z(P,T){let H=i.get(P);if(P.isVideoTexture&&U(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let X=P.image;if(X===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function W(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ye(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function ie(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ye(H,P,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function K(P,T){let H=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&H.__version!==P.version){Fe(H,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let Me={[Ni]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[Vr]:n.MIRRORED_REPEAT},V={[kt]:n.NEAREST,[mc]:n.NEAREST_MIPMAP_NEAREST,[cr]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},xe={[Xp]:n.NEVER,[Kp]:n.ALWAYS,[kp]:n.LESS,[eu]:n.LEQUAL,[qp]:n.EQUAL,[tu]:n.GEQUAL,[Yp]:n.GREATER,[Zp]:n.NOTEQUAL};function Le(P,T){if(T.type===Jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ot||T.magFilter===ro||T.magFilter===cr||T.magFilter===yi||T.minFilter===Ot||T.minFilter===ro||T.minFilter===cr||T.minFilter===yi)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Me[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Me[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Me[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,V[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==cr&&T.minFilter!==yi||T.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function qe(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));let X=T.source,ne=d.get(X);ne===void 0&&(ne={},d.set(X,ne));let j=G(T);if(j!==P.__cacheKey){ne[j]===void 0&&(ne[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[j].usedTimes++;let ue=ne[P.__cacheKey];ue!==void 0&&(ne[P.__cacheKey].usedTimes--,ue.usedTimes===0&&E(T)),P.__cacheKey=j,P.__webglTexture=ne[j].texture}return H}function $(P,T,H){return Math.floor(Math.floor(P/H)/T)}function se(P,T,H,X){let j=P.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,X,T.data);else{j.sort((Ge,pe)=>Ge.start-pe.start);let ue=0;for(let Ge=1;Ge<j.length;Ge++){let pe=j[ue],_e=j[Ge],Be=pe.start+pe.count,Ye=$(_e.start,T.width,4),Qe=$(pe.start,T.width,4);_e.start<=Be+1&&Ye===Qe&&$(_e.start+_e.count-1,T.width,4)===Ye?pe.count=Math.max(pe.count,_e.start+_e.count-pe.start):(++ue,j[ue]=_e)}j.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ge=0,pe=j.length;Ge<pe;Ge++){let _e=j[Ge],Be=Math.floor(_e.start/4),Ye=Math.ceil(_e.count/4),Qe=Be%T.width,O=Math.floor(Be/T.width),we=Ye,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Qe,O,we,oe,H,X,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function ye(P,T,H){let X=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=n.TEXTURE_3D);let ne=qe(P,T),j=T.source;t.bindTexture(X,P.__webglTexture,n.TEXTURE0+H);let ue=i.get(j);if(j.version!==ue.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),Ee=T.colorSpace===xs?null:ut.getPrimaries(T.colorSpace),Ne=T.colorSpace===xs||oe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=g(T.image,!1,s.maxTextureSize);ee=at(T,ee);let be=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),pe=_(T.internalFormat,be,Ge,T.normalized,T.colorSpace,T.isVideoTexture);Le(X,T);let _e,Be=T.mipmaps,Ye=T.isVideoTexture!==!0,Qe=ue.__version===void 0||ne===!0,O=j.dataReady,we=v(T,ee);if(T.isDepthTexture)pe=b(T.format===Fs,T.type),Qe&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,pe,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,pe,ee.width,ee.height,0,be,Ge,null));else if(T.isDataTexture)if(Be.length>0){Ye&&Qe&&t.texStorage2D(n.TEXTURE_2D,we,pe,Be[0].width,Be[0].height);for(let oe=0,Ee=Be.length;oe<Ee;oe++)_e=Be[oe],Ye?O&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,be,Ge,_e.data):t.texImage2D(n.TEXTURE_2D,oe,pe,_e.width,_e.height,0,be,Ge,_e.data);T.generateMipmaps=!1}else Ye?(Qe&&t.texStorage2D(n.TEXTURE_2D,we,pe,ee.width,ee.height),O&&se(T,ee,be,Ge)):t.texImage2D(n.TEXTURE_2D,0,pe,ee.width,ee.height,0,be,Ge,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ye&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,pe,Be[0].width,Be[0].height,ee.depth);for(let oe=0,Ee=Be.length;oe<Ee;oe++)if(_e=Be[oe],T.format!==jn)if(be!==null)if(Ye){if(O)if(T.layerUpdates.size>0){let Ne=Qh(_e.width,_e.height,T.format,T.type);for(let he of T.layerUpdates){let Ze=_e.data.subarray(he*Ne/_e.data.BYTES_PER_ELEMENT,(he+1)*Ne/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,he,_e.width,_e.height,1,be,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ee.depth,be,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,pe,_e.width,_e.height,ee.depth,0,_e.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ee.depth,be,Ge,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,pe,_e.width,_e.height,ee.depth,0,be,Ge,_e.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ye&&Qe&&t.texStorage2D(n.TEXTURE_2D,we,pe,Be[0].width,Be[0].height);for(let oe=0,Ee=Be.length;oe<Ee;oe++)_e=Be[oe],T.format!==jn?be!==null?Ye?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,pe,_e.width,_e.height,0,_e.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?O&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,be,Ge,_e.data):t.texImage2D(n.TEXTURE_2D,oe,pe,_e.width,_e.height,0,be,Ge,_e.data)}else if(T.isDataArrayTexture)if(Ye){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,pe,ee.width,ee.height,ee.depth),O)if(T.layerUpdates.size>0){let oe=Qh(ee.width,ee.height,T.format,T.type);for(let Ee of T.layerUpdates){let Ne=ee.data.subarray(Ee*oe/ee.data.BYTES_PER_ELEMENT,(Ee+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,ee.width,ee.height,1,be,Ge,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,Ge,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,ee.width,ee.height,ee.depth,0,be,Ge,ee.data);else if(T.isData3DTexture)Ye?(Qe&&t.texStorage3D(n.TEXTURE_3D,we,pe,ee.width,ee.height,ee.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,Ge,ee.data)):t.texImage3D(n.TEXTURE_3D,0,pe,ee.width,ee.height,ee.depth,0,be,Ge,ee.data);else if(T.isFramebufferTexture){if(Qe)if(Ye)t.texStorage2D(n.TEXTURE_2D,we,pe,ee.width,ee.height);else{let oe=ee.width,Ee=ee.height;for(let Ne=0;Ne<we;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,pe,oe,Ee,0,be,Ge,null),oe>>=1,Ee>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),h.add(T),oe.onpaint=Ee=>{let Ne=Ee.changedElements;for(let he of h)Ne.includes(he.image)&&(he.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ne=n.RGBA,he=n.RGBA,Ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,he,Ze,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Ye&&Qe){let oe=$e(Be[0]);t.texStorage2D(n.TEXTURE_2D,we,pe,oe.width,oe.height)}for(let oe=0,Ee=Be.length;oe<Ee;oe++)_e=Be[oe],Ye?O&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be,Ge,_e):t.texImage2D(n.TEXTURE_2D,oe,pe,be,Ge,_e);T.generateMipmaps=!1}else if(Ye){if(Qe){let oe=$e(ee);t.texStorage2D(n.TEXTURE_2D,we,pe,oe.width,oe.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ge,ee)}else t.texImage2D(n.TEXTURE_2D,0,pe,be,Ge,ee);m(T)&&w(X),ue.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Fe(P,T,H){if(T.image.length!==6)return;let X=qe(P,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let j=i.get(ne);if(ne.version!==j.__version||X===!0){t.activeTexture(n.TEXTURE0+H);let ue=ut.getPrimaries(ut.workingColorSpace),J=T.colorSpace===xs?null:ut.getPrimaries(T.colorSpace),ee=T.colorSpace===xs||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let he=0;he<6;he++)!be&&!Ge?pe[he]=g(T.image[he],!0,s.maxCubemapSize):pe[he]=Ge?T.image[he].image:T.image[he],pe[he]=at(T,pe[he]);let _e=pe[0],Be=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),Qe=_(T.internalFormat,Be,Ye,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,we=j.__version===void 0||X===!0,oe=ne.dataReady,Ee=v(T,_e);Le(n.TEXTURE_CUBE_MAP,T);let Ne;if(be){O&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Qe,_e.width,_e.height);for(let he=0;he<6;he++){Ne=pe[he].mipmaps;for(let Ze=0;Ze<Ne.length;Ze++){let We=Ne[Ze];T.format!==jn?Be!==null?O?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze,0,0,We.width,We.height,Be,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze,Qe,We.width,We.height,0,We.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze,0,0,We.width,We.height,Be,Ye,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze,Qe,We.width,We.height,0,Be,Ye,We.data)}}}else{if(Ne=T.mipmaps,O&&we){Ne.length>0&&Ee++;let he=$e(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Qe,he.width,he.height)}for(let he=0;he<6;he++)if(Ge){O?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,pe[he].width,pe[he].height,Be,Ye,pe[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,pe[he].width,pe[he].height,0,Be,Ye,pe[he].data);for(let Ze=0;Ze<Ne.length;Ze++){let It=Ne[Ze].image[he].image;O?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze+1,0,0,It.width,It.height,Be,Ye,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze+1,Qe,It.width,It.height,0,Be,Ye,It.data)}}else{O?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Be,Ye,pe[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,Be,Ye,pe[he]);for(let Ze=0;Ze<Ne.length;Ze++){let We=Ne[Ze];O?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze+1,0,0,Be,Ye,We.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ze+1,Qe,Be,Ye,We.image[he])}}}m(T)&&w(n.TEXTURE_CUBE_MAP),j.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Te(P,T,H,X,ne,j){let ue=r.convert(H.format,H.colorSpace),J=r.convert(H.type),ee=_(H.internalFormat,ue,J,H.normalized,H.colorSpace),be=i.get(T),Ge=i.get(H);if(Ge.__renderTarget=T,!be.__hasExternalTextures){let pe=Math.max(1,T.width>>j),_e=Math.max(1,T.height>>j);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,ee,pe,_e,T.depth,0,ue,J,null):t.texImage2D(ne,j,ee,pe,_e,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ne,Ge.__webglTexture,0,Se(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ne,Ge.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(P,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let X=T.depthTexture,ne=X&&X.isDepthTexture?X.type:null,j=b(T.stencilBuffer,ne),ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),j,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,P)}else{let X=T.textures;for(let ne=0;ne<X.length;ne++){let j=X[ne],ue=r.convert(j.format,j.colorSpace),J=r.convert(j.type),ee=_(j.internalFormat,ue,J,j.normalized,j.colorSpace);Ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),ee,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(P,T,H){let X=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(T.depthTexture);if(ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,T.depthTexture.addEventListener("dispose",A)),ne.__webglTexture===void 0){ne.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Le(n.TEXTURE_CUBE_MAP,T.depthTexture);let be=r.convert(T.depthTexture.format),Ge=r.convert(T.depthTexture.type),pe;T.depthTexture.format===Di?pe=n.DEPTH_COMPONENT24:T.depthTexture.format===Fs&&(pe=n.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pe,T.width,T.height,0,be,Ge,null)}}else Z(T.depthTexture,0);let j=ne.__webglTexture,ue=Se(T),J=X?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ee=T.depthTexture.format===Fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Di)Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,j,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,j,0);else if(T.depthTexture.format===Fs)Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,j,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let T=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=X}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let X=0;X<6;X++)Je(T.__webglFramebuffer[X],P,X);else{let X=P.texture.mipmaps;X&&X.length>0?Je(T.__webglFramebuffer[0],P,0):Je(T.__webglFramebuffer,P,0)}else if(H){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=n.createRenderbuffer(),De(T.__webglDepthbuffer[X],P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}else{let X=P.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),De(T.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(P,T,H){let X=i.get(P);T!==void 0&&Te(X.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ae(P)}function ge(P){let T=P.texture,H=i.get(P),X=i.get(T);P.addEventListener("dispose",x);let ne=P.textures,j=P.isWebGLCubeRenderTarget===!0,ue=ne.length>1;if(ue||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=T.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ee=0;ee<T.mipmaps.length;ee++)H.__webglFramebuffer[J][ee]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,ee=ne.length;J<ee;J++){let be=i.get(ne[J]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){let ee=ne[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let be=r.convert(ee.format,ee.colorSpace),Ge=r.convert(ee.type),pe=_(ee.internalFormat,be,Ge,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),_e=Se(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),De(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Le(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Te(H.__webglFramebuffer[J][ee],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Te(H.__webglFramebuffer[J],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(T)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let J=0,ee=ne.length;J<ee;J++){let be=ne[J],Ge=i.get(be),pe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ge.__webglTexture),Le(pe,be),Te(H.__webglFramebuffer,P,be,n.COLOR_ATTACHMENT0+J,pe,0),m(be)&&w(pe)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,X.__webglTexture),Le(J,T),T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Te(H.__webglFramebuffer[ee],P,T,n.COLOR_ATTACHMENT0,J,ee);else Te(H.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,J,0);m(T)&&w(J),t.unbindTexture()}P.depthBuffer&&ae(P)}function de(P){let T=P.textures;for(let H=0,X=T.length;H<X;H++){let ne=T[H];if(m(ne)){let j=M(P),ue=i.get(ne).__webglTexture;t.bindTexture(j,ue),w(j),t.unbindTexture()}}}let ve=[],k=[];function me(P){if(P.samples>0){if(Ae(P)===!1){let T=P.textures,H=P.width,X=P.height,ne=n.COLOR_BUFFER_BIT,j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(P),J=T.length>1;if(J)for(let be=0;be<T.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let ee=P.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);let Ge=i.get(T[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,H,X,0,0,H,X,ne,n.NEAREST),l===!0&&(ve.length=0,k.length=0,ve.push(n.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(ve.push(j),k.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<T.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);let Ge=i.get(T[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function Ae(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function U(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function at(P,T){let H=P.colorSpace,X=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Rn&&H!==xs&&(ut.getTransfer(H)===Mt?(X!==jn||ne!==yn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",H)),T}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.getTextureUnits=C,this.setTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=K,this.rebindTextures=le,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Sv(n,e){function t(i,s=xs){let r,o=ut.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===Xh)return n.RGB;if(i===jn)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===yc)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===wa||i===Aa||i===Ea||i===Ra)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===Tc||i===wc||i===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Rc||i===Cc||i===Pc||i===Ic||i===Ca||i===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Rc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nc||i===Dc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===kc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===$c||i===Pa||i===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:Tv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bf=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new yf,m={},w=t.getContextAttributes(),M=null,_=null,b=[],v=[],A=new fe,x=null,S=null,E=new Gt;E.viewport=new Tt;let I=new Gt;I.viewport=new Tt;let L=[E,I],N=new hc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=b[$];return se===void 0&&(se=new qr,b[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=b[$];return se===void 0&&(se=new qr,b[$]=se),se.getGripSpace()},this.getHand=function($){let se=b[$];return se===void 0&&(se=new qr,b[$]=se),se.getHandSpace()};function z($){let se=v.indexOf($.inputSource);if(se===-1)return;let ye=b[se];ye!==void 0&&(ye.update($.inputSource,$.frame,c||o),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<b.length;$++){let se=v[$];se!==null&&(v[$]=null,b[$].disconnect(se))}C=null,F=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),S!==null){let $=S.camera;$.fov=S.fov,$.zoom=S.zoom,$.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Fe=null,Te=null;w.depth&&(Te=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=w.stencil?Fs:Di,Fe=w.stencil?ao:Kn);let De={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new gn(f.textureWidth,f.textureHeight,{format:jn,type:yn,depthTexture:new Oi(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z($){for(let se=0;se<$.removed.length;se++){let ye=$.removed[se],Fe=v.indexOf(ye);Fe>=0&&(v[Fe]=null,b[Fe].disconnect(ye))}for(let se=0;se<$.added.length;se++){let ye=$.added[se],Fe=v.indexOf(ye);if(Fe===-1){for(let De=0;De<b.length;De++)if(De>=v.length){v.push(ye),Fe=De;break}else if(v[De]===null){v[De]=ye,Fe=De;break}if(Fe===-1)break}let Te=b[Fe];Te&&Te.connect(ye)}}let W=new D,ie=new D;function K($,se,ye){W.setFromMatrixPosition(se.matrixWorld),ie.setFromMatrixPosition(ye.matrixWorld);let Fe=W.distanceTo(ie),Te=se.projectionMatrix.elements,De=ye.projectionMatrix.elements,Je=Te[14]/(Te[10]-1),ae=Te[14]/(Te[10]+1),le=(Te[9]+1)/Te[5],ge=(Te[9]-1)/Te[5],de=(Te[8]-1)/Te[0],ve=(De[8]+1)/De[0],k=Je*de,me=Je*ve,Se=Fe/(-de+ve),Ae=Se*-de;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ae),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let U=Je+Se,at=ae+Se,$e=k-Ae,P=me+(Fe-Ae),T=le*ae/at*U,H=ge*ae/at*U;$.projectionMatrix.makePerspective($e,P,T,H,U,at),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Me($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,ye=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),N.near=I.near=E.near=se,N.far=I.far=E.far=ye,(C!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,F=N.far),N.layers.mask=$.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Fe=$.parent,Te=N.cameras;Me(N,Fe);for(let De=0;De<Te.length;De++)Me(Te[De],Fe);Te.length===2?K(N,E,I):N.projectionMatrix.copy(E.projectionMatrix),S===null&&$.isPerspectiveCamera&&(S={camera:$,fov:$.fov,zoom:$.zoom}),V($,N,Fe)};function V($,se,ye){ye===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Js*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let xe=null;function Le($,se){if(u=se.getViewerPose(c||o),p=se,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Fe=!1;ye.length!==N.cameras.length&&(N.cameras.length=0,Fe=!0);for(let ae=0;ae<ye.length;ae++){let le=ye[ae],ge=null;if(d!==null)ge=d.getViewport(le);else{let ve=h.getViewSubImage(f,le);ge=ve.viewport,ae===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let de=L[ae];de===void 0&&(de=new Gt,de.layers.enable(ae),de.viewport=new Tt,L[ae]=de),de.matrix.fromArray(le.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(le.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ge.x,ge.y,ge.width,ge.height),ae===0&&(N.matrix.copy(de.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Fe===!0&&N.cameras.push(de)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let ae=h.getDepthInformation(ye[0]);ae&&ae.isValid&&ae.texture&&g.init(ae,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let ae=0;ae<ye.length;ae++){let le=ye[ae].camera;if(le){let ge=m[le];ge||(ge=new ra,m[le]=ge);let de=h.getCameraImage(le);ge.sourceTexture=de}}}}for(let ye=0;ye<b.length;ye++){let Fe=v[ye],Te=b[ye];Fe!==null&&Te!==void 0&&Te.update(Fe,se,c||o)}xe&&xe($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let qe=new P0;qe.setAnimationLoop(Le),this.setAnimationLoop=function($){xe=$},this.dispose=function(){}}},Av=new tt,F0=new it;F0.set(-1,0,0,0,1,0,0,0,1);function Ev(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Jh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=e.get(m),M=w.envMap,_=w.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(F0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let v=b.program;i.uniformBlockBinding(_,v)}function c(_,b){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",w));let A=b.program;i.updateUBOMapping(_,A);let x=e.render.frame;r[_.id]!==x&&(f(_),r[_.id]=x)}function u(_){let b=h();_.__bindingPointIndex=b;let v=n.createBuffer(),A=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let x=0,S=v.length;x<S;x++){let E=v[x];if(Array.isArray(E))for(let I=0,L=E.length;I<L;I++)d(E[I],x,I,A);else d(E,x,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,b,v,A){if(y(_,b,v,A)===!0){let x=_.__offset,S=_.value;if(Array.isArray(S)){let E=0;for(let I=0;I<S.length;I++){let L=S[I],N=m(L);p(L,_.__data,E),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(E+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(S,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function p(_,b,v){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,v)}function y(_,b,v,A){let x=_.value,S=b+"_"+v;if(A[S]===void 0)return typeof x=="number"||typeof x=="boolean"?A[S]=x:ArrayBuffer.isView(x)?A[S]=x.slice():A[S]=x.clone(),!0;{let E=A[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return A[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(_){let b=_.uniforms,v=0,A=16;for(let S=0,E=b.length;S<E;S++){let I=Array.isArray(b[S])?b[S]:[b[S]];for(let L=0,N=I.length;L<N;L++){let C=I[L],F=Array.isArray(C.value)?C.value:[C.value];for(let z=0,G=F.length;z<G;z++){let Z=F[z],W=m(Z),ie=v%A,K=ie%W.boundary,Me=ie+K;v+=K,Me!==0&&A-Me<W.storage&&(v+=A-Me),C.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=W.storage}}}let x=v%A;return x>0&&(v+=A-x),_.__size=v,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),b}function w(_){let b=_.target;b.removeEventListener("dispose",w);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function M(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:M}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Pv(){return Xi===null&&(Xi=new Kr(Cv,16,16,Os,$n),Xi.name="DFG_LUT",Xi.minFilter=Ot,Xi.magFilter=Ot,Xi.wrapS=ii,Xi.wrapT=ii,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var po=class{constructor(e={}){let{canvas:t=Jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=d,g=new Set([Mc,vc,bc]),m=new Set([yn,Kn,oo,ao,xc,_c]),w=new Uint32Array(4),M=new Int32Array(4),_=new D,b=null,v=null,A=[],x=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,L=null,N=null,C=null,F=null;this._outputColorSpace=Ct;let z=0,G=0,Z=null,W=-1,ie=null,K=new Tt,Me=new Tt,V=null,xe=new ze(0),Le=0,qe=t.width,$=t.height,se=1,ye=null,Fe=null,Te=new Tt(0,0,qe,$),De=new Tt(0,0,qe,$),Je=!1,ae=new Jr,le=!1,ge=!1,de=new tt,ve=new D,k=new Tt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ae(){return Z===null?se:1}let U=i;function at(R,B){return t.getContext(R,B)}let $e,P,T,H,X,ne,j,ue,J,ee,be,Ge,pe,_e,Be,Ye,Qe,O,we,oe,Ee,Ne,he;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dc}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",ui,!1),U===null){let B="webgl2";if(U=at(B,R),U===null)throw at(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),je("WebGLRenderer: "+R.message),R}function Ze(){$e=new Oy(U),$e.init(),Ee=new Sv(U,$e),P=new Ey(U,$e,e,Ee),T=new vv(U,$e),P.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),N=U.createFramebuffer(),C=U.createFramebuffer(),F=U.createFramebuffer(),H=new Vy(U),X=new av,ne=new Mv(U,$e,T,X,P,Ee,H),j=new Fy(E),ue=new G1(U),Ne=new wy(U,ue),J=new By(U,ue,H,Ne),ee=new Gy(U,J,ue,Ne,H),O=new Hy(U,P,ne),Be=new Ry(X),be=new ov(E,j,$e,P,Ne,Be),Ge=new Ev(E,X),pe=new cv,_e=new mv($e),Qe=new Ty(E,j,T,ee,p,l),Ye=new bv(E,ee,P),he=new Rv(U,H,P,T),we=new Ay(U,$e,H),oe=new zy(U,$e,H),H.programs=be.programs,E.capabilities=P,E.extensions=$e,E.properties=X,E.renderLists=pe,E.shadowMap=Ye,E.state=T,E.info=H}y!==yn&&(S=new Xy(y,t.width,t.height,a,s,r));let We=new bf(E,U);this.xr=We,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=$e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(qe,$,!1))},this.getSize=function(R){return R.set(qe,$)},this.setSize=function(R,B,te=!0){if(We.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=R,$=B,t.width=Math.floor(R*se),t.height=Math.floor(B*se),te===!0&&(t.style.width=R+"px",t.style.height=B+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(qe*se,$*se).floor()},this.setDrawingBufferSize=function(R,B,te){qe=R,$=B,se=te,t.width=Math.floor(R*te),t.height=Math.floor(B*te),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(y===yn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Te)},this.setViewport=function(R,B,te,q){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,B,te,q),T.viewport(K.copy(Te).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy(De)},this.setScissor=function(R,B,te,q){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,B,te,q),T.scissor(Me.copy(De).multiplyScalar(se).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(R){T.setScissorTest(Je=R)},this.setOpaqueSort=function(R){ye=R},this.setTransparentSort=function(R){Fe=R},this.getClearColor=function(R){return R.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,te=!0){let q=0;if(R){let Y=!1;if(Z!==null){let Pe=Z.texture.format;Y=g.has(Pe)}if(Y){let Pe=Z.texture.type,Oe=m.has(Pe),Ce=Qe.getClearColor(),Ve=Qe.getClearAlpha(),Xe=Ce.r,lt=Ce.g,mt=Ce.b;Oe?(w[0]=Xe,w[1]=lt,w[2]=mt,w[3]=Ve,U.clearBufferuiv(U.COLOR,0,w)):(M[0]=Xe,M[1]=lt,M[2]=mt,M[3]=Ve,U.clearBufferiv(U.COLOR,0,M))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),Qe.dispose(),pe.dispose(),_e.dispose(),X.dispose(),j.dispose(),ee.dispose(),Ne.dispose(),he.dispose(),be.dispose(),We.dispose(),We.removeEventListener("sessionstart",pd),We.removeEventListener("sessionend",md),Gs.stop()};function It(R){R.preventDefault(),Zo("WebGLRenderer: Context Lost."),I=!0}function bt(){Zo("WebGLRenderer: Context Restored."),I=!1;let R=H.autoReset,B=Ye.enabled,te=Ye.autoUpdate,q=Ye.needsUpdate,Y=Ye.type;Ze(),H.autoReset=R,Ye.enabled=B,Ye.autoUpdate=te,Ye.needsUpdate=q,Ye.type=Y}function ui(R){je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ri(R){let B=R.target;B.removeEventListener("dispose",Ri),ig(B)}function ig(R){sg(R),X.remove(R)}function sg(R){let B=X.get(R).programs;B!==void 0&&(B.forEach(function(te){be.releaseProgram(te)}),R.isShaderMaterial&&be.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,te,q,Y,Pe){B===null&&(B=me);let Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=ag(R,B,te,q,Y);T.setMaterial(q,Oe);let Ve=te.index,Xe=1;if(q.wireframe===!0){if(Ve=J.getWireframeAttribute(te),Ve===void 0)return;Xe=2}let lt=te.drawRange,mt=te.attributes.position,He=lt.start*Xe,vt=(lt.start+lt.count)*Xe;Pe!==null&&(He=Math.max(He,Pe.start*Xe),vt=Math.min(vt,(Pe.start+Pe.count)*Xe)),Ve!==null?(He=Math.max(He,0),vt=Math.min(vt,Ve.count)):mt!=null&&(He=Math.max(He,0),vt=Math.min(vt,mt.count));let Kt=vt-He;if(Kt<0||Kt===1/0)return;Ne.setup(Y,q,Ce,te,Ve);let Dt,Et=we;if(Ve!==null&&(Dt=ue.get(Ve),Et=oe,Et.setIndex(Dt)),Y.isMesh)q.wireframe===!0?(T.setLineWidth(q.wireframeLinewidth*Ae()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(Y.isLine){let dn=q.linewidth;dn===void 0&&(dn=1),T.setLineWidth(dn*Ae()),Y.isLineSegments?Et.setMode(U.LINES):Y.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else Y.isPoints?Et.setMode(U.POINTS):Y.isSprite&&Et.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Et.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let dn=Y._multiDrawStarts,Ue=Y._multiDrawCounts,wn=Y._multiDrawCount,xt=Ve?ue.get(Ve).bytesPerElement:1,ti=X.get(q).currentProgram.getUniforms();for(let Ci=0;Ci<wn;Ci++)ti.setValue(U,"_gl_DrawID",Ci),Et.render(dn[Ci]/xt,Ue[Ci])}else if(Y.isInstancedMesh)Et.renderInstances(He,Kt,Y.count);else if(te.isInstancedBufferGeometry){let dn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ue=Math.min(te.instanceCount,dn);Et.renderInstances(He,Kt,Ue)}else Et.render(He,Kt)};function dd(R,B,te,q){L!==null&&R.isNodeMaterial&&L.setObject(q,R),le===!0&&Be.setState(R,te,!1),R.transparent===!0&&R.side===Nt&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,nl(R,B,q),R.side=Gi,R.needsUpdate=!0,nl(R,B,q),R.side=Nt):nl(R,B,q)}this.compile=function(R,B,te=null){te===null&&(te=R),L!==null&&L.renderStart(R,B,te),v=_e.get(te),v.init(B),x.push(v),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),R!==te&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),ge=this.localClippingEnabled,le=Be.init(this.clippingPlanes,ge),le===!0&&Be.setGlobalState(this.clippingPlanes,B),L!==null&&Ye.render(v.state.shadowsArray,te,B);let q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Ce=Pe[Oe];dd(Ce,te,B,Y),q.add(Ce)}else dd(Pe,te,B,Y),q.add(Pe)}),v=x.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(R,B,te=null){let q=this.compile(R,B,te);return new Promise(Y=>{function Pe(){if(q.forEach(function(Oe){let Ve=X.get(Oe).currentProgram;(Ve===void 0||Ve.isReady())&&q.delete(Oe)}),q.size===0){Y(R);return}setTimeout(Pe,10)}$e.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Du=null;function rg(R){Du&&Du(R)}function pd(){Gs.stop()}function md(){Gs.start()}let Gs=new P0;Gs.setAnimationLoop(rg),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(R){Du=R,We.setAnimationLoop(R),R===null?Gs.stop():Gs.start()},We.addEventListener("sessionstart",pd),We.addEventListener("sessionend",md),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(R,B);let te=We.enabled===!0&&We.isPresenting===!0,q=S!==null&&(Z===null||te)&&S.begin(E,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(B),B=We.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,B,Z),v=_e.get(R,x.length),v.init(B),v.state.textureUnits=ne.getTextureUnits(),x.push(v),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ae.setFromProjectionMatrix(de,mi,B.reversedDepth),ge=this.localClippingEnabled,le=Be.init(this.clippingPlanes,ge),b=pe.get(R,A.length),b.init(),A.push(b),We.enabled===!0&&We.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();Oe!==null&&Uu(Oe,B,-1/0,E.sortObjects)}Uu(R,B,0,E.sortObjects),b.finish(),L!==null&&L.updateLights(v.state.lightsArray),E.sortObjects===!0&&b.sort(ye,Fe),Se=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Se&&Qe.addToRenderList(b,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&Be.beginShadows();let Y=v.state.shadowsArray;if(Ye.render(Y,R,B),le===!0&&Be.endShadows(),(q&&S.hasRenderPass())===!1){let Oe=b.opaque,Ce=b.transmissive;if(v.setupLights(),B.isArrayCamera){let Ve=B.cameras;if(Ce.length>0)for(let Xe=0,lt=Ve.length;Xe<lt;Xe++){let mt=Ve[Xe];xd(Oe,Ce,R,mt)}Se&&Qe.render(R);for(let Xe=0,lt=Ve.length;Xe<lt;Xe++){let mt=Ve[Xe];gd(b,R,mt,mt.viewport)}}else Ce.length>0&&xd(Oe,Ce,R,B),Se&&Qe.render(R),gd(b,R,B)}Z!==null&&G===0&&(ne.updateMultisampleRenderTarget(Z),ne.updateRenderTargetMipmap(Z)),q&&S.end(E),R.isScene===!0&&R.onAfterRender(E,R,B),Ne.resetDefaultState(),W=-1,ie=null,x.pop(),x.length>0?(v=x[x.length-1],ne.setTextureUnits(v.state.textureUnits),le===!0&&Be.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,L!==null&&L.renderEnd()};function Uu(R,B,te,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLightProbeGrid)v.pushLightProbeGrid(R);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ae)){q&&k.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let Oe=ee.update(R),Ce=R.material;Ce.visible&&b.push(R,Oe,Ce,te,k.z,null,B)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ae))){let Oe=ee.update(R),Ce=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),k.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),k.copy(Oe.boundingSphere.center)),k.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Ce)){let Ve=Oe.groups;for(let Xe=0,lt=Ve.length;Xe<lt;Xe++){let mt=Ve[Xe],He=Ce[mt.materialIndex];He&&He.visible&&b.push(R,Oe,He,te,k.z,mt,B)}}else Ce.visible&&b.push(R,Oe,Ce,te,k.z,null,B)}}let Pe=R.children;for(let Oe=0,Ce=Pe.length;Oe<Ce;Oe++)Uu(Pe[Oe],B,te,q)}function gd(R,B,te,q){let{opaque:Y,transmissive:Pe,transparent:Oe}=R;v.setupLightsView(te),le===!0&&Be.setGlobalState(E.clippingPlanes,te),q&&T.viewport(K.copy(q)),Y.length>0&&tl(Y,B,te),Pe.length>0&&tl(Pe,B,te),Oe.length>0&&tl(Oe,B,te),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function xd(R,B,te,q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let He=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:He?$n:yn,minFilter:yi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Pe=v.state.transmissionRenderTarget[q.id],Oe=q.viewport||K;Pe.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);let Ce=E.getRenderTarget(),Ve=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Pe),E.getClearColor(xe),Le=E.getClearAlpha(),Le<1&&E.setClearColor(16777215,.5),E.clear(),Se&&Qe.render(te);let lt=E.toneMapping;E.toneMapping=_i;let mt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),le===!0&&Be.setGlobalState(E.clippingPlanes,q),tl(R,te,q),ne.updateMultisampleRenderTarget(Pe),ne.updateRenderTargetMipmap(Pe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let vt=0,Kt=B.length;vt<Kt;vt++){let Dt=B[vt],{object:Et,geometry:dn,material:Ue,group:wn}=Dt;if(Ue.side===Nt&&Et.layers.test(q.layers)){let xt=Ue.side;Ue.side=ln,Ue.needsUpdate=!0,_d(Et,te,q,dn,Ue,wn),Ue.side=xt,Ue.needsUpdate=!0,He=!0}}He===!0&&(ne.updateMultisampleRenderTarget(Pe),ne.updateRenderTargetMipmap(Pe))}E.setRenderTarget(Ce,Ve,Xe),E.setClearColor(xe,Le),mt!==void 0&&(q.viewport=mt),E.toneMapping=lt}function tl(R,B,te){let q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Pe=R.length;Y<Pe;Y++){let Oe=R[Y],{object:Ce,geometry:Ve,group:Xe}=Oe,lt=Oe.material;lt.allowOverride===!0&&q!==null&&(lt=q),Ce.layers.test(te.layers)&&_d(Ce,B,te,Ve,lt,Xe)}}function _d(R,B,te,q,Y,Pe){L!==null&&Y.isNodeMaterial&&L.setObject(R,Y),R.onBeforeRender(E,B,te,q,Y,Pe),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(E,B,te,q,R,Pe),Y.transparent===!0&&Y.side===Nt&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,E.renderBufferDirect(te,B,q,Y,R,Pe),Y.side=Gi,Y.needsUpdate=!0,E.renderBufferDirect(te,B,q,Y,R,Pe),Y.side=Nt):E.renderBufferDirect(te,B,q,Y,R,Pe),R.onAfterRender(E,B,te,q,Y,Pe)}function nl(R,B,te){B.isScene!==!0&&(B=me);let q=X.get(R),Y=v.state.lights,Pe=v.state.shadowsArray,Oe=Y.state.version,Ce=be.getParameters(R,Y.state,Pe,B,te,v.state.lightProbeGridArray),Ve=be.getProgramCacheKey(Ce),Xe=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=j.get(R.envMap||q.environment,lt),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ri),Xe=new Map,q.programs=Xe);let mt=Xe.get(Ve);if(mt!==void 0){if(q.currentProgram===mt&&q.lightsStateVersion===Oe)return bd(R,Ce),mt}else Ce.uniforms=be.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,te,Ce),R.onBeforeCompile(Ce,E),mt=be.acquireProgram(Ce,Ve),Xe.set(Ve,mt),q.uniforms=Ce.uniforms;let He=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=Be.uniform),bd(R,Ce),q.needsLights=cg(R),q.lightsStateVersion=Oe,q.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.sunLights.value=Y.state.sun,He.sunLightShadows.value=Y.state.sunShadow,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.sunShadowMatrix.value=Y.state.sunShadowMatrix,He.sunShadowCascade.value=Y.state.sunShadowCascade,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=v.state.lightProbeGridArray.length>0,q.currentProgram=mt,q.uniformsList=null,mt}function yd(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=fo.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function bd(R,B){let te=X.get(R);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function og(R,B){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(B.matrixWorld);for(let te=0,q=R.length;te<q;te++){let Y=R[te];if(Y.texture!==null&&Y.boundingBox.containsPoint(_))return Y}return null}function ag(R,B,te,q,Y){B.isScene!==!0&&(B=me),ne.resetTextureUnits();let Pe=B.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Ce=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ut.workingColorSpace,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=j.get(q.envMap||Oe,Ve),lt=q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,mt=!!te.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,Kt=!!te.morphAttributes.color,Dt=_i;q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Dt=E.toneMapping);let Et=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dn=Et!==void 0?Et.length:0,Ue=X.get(q),wn=v.state.lights;if(le===!0&&(ge===!0||R!==ie)){let Lt=R===ie&&q.id===W;Be.setState(q,R,Lt)}let xt=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==wn.state.version||Ue.outputColorSpace!==Ce||Y.isBatchedMesh&&Ue.batching===!1||!Y.isBatchedMesh&&Ue.batching===!0||Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ue.instancing===!1||!Y.isInstancedMesh&&Ue.instancing===!0||Y.isSkinnedMesh&&Ue.skinning===!1||!Y.isSkinnedMesh&&Ue.skinning===!0||Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null||Ue.envMap!==Xe||q.fog===!0&&Ue.fog!==Pe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Be.numPlanes||Ue.numIntersection!==Be.numIntersection)||Ue.vertexAlphas!==lt||Ue.vertexTangents!==mt||Ue.morphTargets!==He||Ue.morphNormals!==vt||Ue.morphColors!==Kt||Ue.toneMapping!==Dt||Ue.morphTargetsCount!==dn||!!Ue.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(xt=!0):(xt=!0,Ue.__version=q.version);let ti=Ue.currentProgram;xt===!0&&(ti=nl(q,B,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,ti,Ue));let Ci=!1,vs=!1,_r=!1,At=ti.getUniforms(),Wt=Ue.uniforms;if(T.useProgram(ti.program)&&(Ci=!0,vs=!0,_r=!0),q.id!==W&&(W=q.id,vs=!0),Ue.needsLights){let Lt=og(v.state.lightProbeGridArray,Y);Ue.lightProbeGrid!==Lt&&(Ue.lightProbeGrid=Lt,vs=!0)}if(Ci||ie!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",R.projectionMatrix),At.setValue(U,"viewMatrix",R.matrixWorldInverse);let Ss=At.map.cameraPosition;Ss!==void 0&&Ss.setValue(U,ve.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),ie!==R&&(ie=R,vs=!0,_r=!0)}if(Ue.needsLights&&(wn.state.sunShadowMap.length>0&&At.setValue(U,"sunShadowMap",wn.state.sunShadowMap,ne),wn.state.directionalShadowMap.length>0&&At.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,ne),wn.state.spotShadowMap.length>0&&At.setValue(U,"spotShadowMap",wn.state.spotShadowMap,ne),wn.state.pointShadowMap.length>0&&At.setValue(U,"pointShadowMap",wn.state.pointShadowMap,ne)),Y.isSkinnedMesh){At.setOptional(U,Y,"bindMatrix"),At.setOptional(U,Y,"bindMatrixInverse");let Lt=Y.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),At.setValue(U,"boneTexture",Lt.boneTexture,ne))}Y.isBatchedMesh&&(At.setOptional(U,Y,"batchingTexture"),At.setValue(U,"batchingTexture",Y._matricesTexture,ne),At.setOptional(U,Y,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",Y._indirectTexture,ne),At.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",Y._colorsTexture,ne));let Ms=te.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&O.update(Y,te,ti),(vs||Ue.receiveShadow!==Y.receiveShadow)&&(Ue.receiveShadow=Y.receiveShadow,At.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Wt.envMapIntensity.value=B.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Pv()),vs){if(At.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&lg(Wt,_r),Pe&&q.fog===!0&&Ge.refreshFogUniforms(Wt,Pe),Ge.refreshMaterialUniforms(Wt,q,se,$,v.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.lightProbeGrid){let Lt=Ue.lightProbeGrid;Wt.probesSH.value=Lt.texture,Wt.probesMin.value.copy(Lt.boundingBox.min),Wt.probesMax.value.copy(Lt.boundingBox.max),Wt.probesResolution.value.copy(Lt.resolution)}fo.upload(U,yd(Ue),Wt,ne)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fo.upload(U,yd(Ue),Wt,ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(U,"center",Y.center),At.setValue(U,"modelViewMatrix",Y.modelViewMatrix),At.setValue(U,"normalMatrix",Y.normalMatrix),At.setValue(U,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Lt=q.uniformsGroups;for(let Ss=0,yr=Lt.length;Ss<yr;Ss++){let Md=Lt[Ss];he.update(Md,ti),he.bind(Md,ti)}}return ti}function lg(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function cg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,B,te){let q=X.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),X.get(R.texture).__webglTexture=B,X.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:te,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let te=X.get(R);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,te=0){Z=R,z=B,G=te;let q=null,Y=!1,Pe=!1;if(R){let Ce=X.get(R);if(Ce.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(U.FRAMEBUFFER,Ce.__webglFramebuffer),K.copy(R.viewport),Me.copy(R.scissor),V=R.scissorTest,T.viewport(K),T.scissor(Me),T.setScissorTest(V),W=-1;return}else if(Ce.__webglFramebuffer===void 0)ne.setupRenderTarget(R);else if(Ce.__hasExternalTextures)ne.rebindTextures(R,X.get(R.texture).__webglTexture,X.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(Ce.__boundDepthTexture!==lt){if(lt!==null&&X.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Pe=!0);let Xe=X.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?q=Xe[B][te]:q=Xe[B],Y=!0):R.samples>0&&ne.useMultisampledRTT(R)===!1?q=X.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[te]:q=Xe,K.copy(R.viewport),Me.copy(R.scissor),V=R.scissorTest}else K.copy(Te).multiplyScalar(se).floor(),Me.copy(De).multiplyScalar(se).floor(),V=Je;if(te!==0&&(q=N),T.bindFramebuffer(U.FRAMEBUFFER,q)&&T.drawBuffers(R,q),T.viewport(K),T.scissor(Me),T.setScissorTest(V),Y){let Ce=X.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,te)}else if(Pe){let Ce=B;for(let Ve=0;Ve<R.textures.length;Ve++){let Xe=X.get(R.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,te,Ce)}}else if(R!==null&&te!==0){let Ce=X.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,te)}W=-1};function vd(R){let B=X.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=P.textureFormatReadable(R.format),B.__typeReadable=P.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,te,q,Y,Pe,Oe,Ce=0){if(!(R&&R.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){T.bindFramebuffer(U.FRAMEBUFFER,Ve);try{let Xe=R.textures[Ce],lt=Xe.format,mt=Xe.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let He=vd(Xe);if(He.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&te>=0&&te<=R.height-Y&&U.readPixels(B,te,q,Y,Ee.convert(lt),Ee.convert(mt),Pe)}finally{let Xe=Z!==null?X.get(Z).__webglFramebuffer:null;T.bindFramebuffer(U.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,B,te,q,Y,Pe,Oe,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(B>=0&&B<=R.width-q&&te>=0&&te<=R.height-Y){T.bindFramebuffer(U.FRAMEBUFFER,Ve);let Xe=R.textures[Ce],lt=Xe.format,mt=Xe.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let He=vd(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(B,te,q,Y,Ee.convert(lt),Ee.convert(mt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Kt=Z!==null?X.get(Z).__webglFramebuffer:null;T.bindFramebuffer(U.FRAMEBUFFER,Kt);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jp(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(vt),U.deleteSync(Dt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,te=0){let q=Math.pow(2,-te),Y=Math.floor(R.image.width*q),Pe=Math.floor(R.image.height*q),Oe=B!==null?B.x:0,Ce=B!==null?B.y:0;ne.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,Oe,Ce,Y,Pe),T.unbindTexture()},this.copyTextureToTexture=function(R,B,te=null,q=null,Y=0,Pe=0){let Oe,Ce,Ve,Xe,lt,mt,He,vt,Kt,Dt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(te!==null)Oe=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,lt=te.min.y,mt=te.isBox3?te.min.z:0;else{let Wt=Math.pow(2,-Y);Oe=Math.floor(Dt.width*Wt),Ce=Math.floor(Dt.height*Wt),R.isDataArrayTexture?Ve=Dt.depth:R.isData3DTexture?Ve=Math.floor(Dt.depth*Wt):Ve=1,Xe=0,lt=0,mt=0}q!==null?(He=q.x,vt=q.y,Kt=q.z):(He=0,vt=0,Kt=0);let Et=Ee.convert(B.format),dn=Ee.convert(B.type),Ue;B.isData3DTexture?(ne.setTexture3D(B,0),Ue=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ne.setTexture2DArray(B,0),Ue=U.TEXTURE_2D_ARRAY):(ne.setTexture2D(B,0),Ue=U.TEXTURE_2D),T.activeTexture(U.TEXTURE0),T.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),T.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),T.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let wn=T.getParameter(U.UNPACK_ROW_LENGTH),xt=T.getParameter(U.UNPACK_IMAGE_HEIGHT),ti=T.getParameter(U.UNPACK_SKIP_PIXELS),Ci=T.getParameter(U.UNPACK_SKIP_ROWS),vs=T.getParameter(U.UNPACK_SKIP_IMAGES);T.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),T.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),T.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),T.pixelStorei(U.UNPACK_SKIP_ROWS,lt),T.pixelStorei(U.UNPACK_SKIP_IMAGES,mt);let _r=R.isDataArrayTexture||R.isData3DTexture,At=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Wt=X.get(R),Ms=X.get(B),Lt=X.get(Wt.__renderTarget),Ss=X.get(Ms.__renderTarget);T.bindFramebuffer(U.READ_FRAMEBUFFER,Lt.__webglFramebuffer),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let yr=0;yr<Ve;yr++)_r&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(R).__webglTexture,Y,mt+yr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(B).__webglTexture,Pe,Kt+yr)),U.blitFramebuffer(Xe,lt,Oe,Ce,He,vt,Oe,Ce,U.DEPTH_BUFFER_BIT,U.NEAREST);T.bindFramebuffer(U.READ_FRAMEBUFFER,null),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||X.has(R)){let Wt=X.get(R),Ms=X.get(B);T.bindFramebuffer(U.READ_FRAMEBUFFER,C),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Lt=0;Lt<Ve;Lt++)_r?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.__webglTexture,Y,mt+Lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,Y),At?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ms.__webglTexture,Pe,Kt+Lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ms.__webglTexture,Pe),Y!==0?U.blitFramebuffer(Xe,lt,Oe,Ce,He,vt,Oe,Ce,U.COLOR_BUFFER_BIT,U.NEAREST):At?U.copyTexSubImage3D(Ue,Pe,He,vt,Kt+Lt,Xe,lt,Oe,Ce):U.copyTexSubImage2D(Ue,Pe,He,vt,Xe,lt,Oe,Ce);T.bindFramebuffer(U.READ_FRAMEBUFFER,null),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else At?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ue,Pe,He,vt,Kt,Oe,Ce,Ve,Et,dn,Dt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,Pe,He,vt,Kt,Oe,Ce,Ve,Et,Dt.data):U.texSubImage3D(Ue,Pe,He,vt,Kt,Oe,Ce,Ve,Et,dn,Dt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,He,vt,Oe,Ce,Et,dn,Dt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,He,vt,Dt.width,Dt.height,Et,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,He,vt,Oe,Ce,Et,dn,Dt);T.pixelStorei(U.UNPACK_ROW_LENGTH,wn),T.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt),T.pixelStorei(U.UNPACK_SKIP_PIXELS,ti),T.pixelStorei(U.UNPACK_SKIP_ROWS,Ci),T.pixelStorei(U.UNPACK_SKIP_IMAGES,vs),Pe===0&&B.generateMipmaps&&U.generateMipmap(Ue),T.unbindTexture()},this.initRenderTarget=function(R){X.get(R).__webglFramebuffer===void 0&&ne.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ne.setTextureCube(R,0):R.isData3DTexture?ne.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ne.setTexture2DArray(R,0):ne.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){z=0,G=0,Z=null,T.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ua=new D;function ai(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ua.copy(e),Ua[i]=0,Ua.normalize();let c=.5*o/(o+a),u=1-Ua.angleTo(n)/l;return Math.sign(Ua[t])===1?u*c:a/(o+a)+c+c*(1-u)}var lu=class n extends Bi{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,y=new D,g=.5/o;for(let m=0,w=0;m<h.length;m+=3,w+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),d[w+0]=ai(y,c,"z","y",r,i),d[w+1]=1-ai(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[w+0]=1-ai(y,c,"z","y",r,i),d[w+1]=1-ai(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[w+0]=1-ai(y,c,"x","z",r,e),d[w+1]=ai(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[w+0]=1-ai(y,c,"x","z",r,e),d[w+1]=1-ai(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[w+0]=1-ai(y,c,"x","y",r,e),d[w+1]=1-ai(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[w+0]=ai(y,c,"x","y",r,e),d[w+1]=1-ai(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var re=Math.PI,st=re*2;function yt(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function rt(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function ot(n,e=1,t=1){let i=new sa(n.canvas);return i.colorSpace=Ct,i.anisotropy=4,i.wrapS=i.wrapT=Ni,i.repeat.set(e,t),i}function Ft(n,e=!1){return new zt({map:n,transparent:e,toneMapped:!1,fog:!1,depthWrite:!e})}function et(n,e=0,t=.69,i){return new Qt({color:n,metalness:e,roughness:t,map:i??null})}function Fa(n){return new zt({color:n,toneMapped:!1})}function vn(n,e,t,i,s){return n.add(e),e.position.set(t,i,s),e}var Q=(n,e=0,t=0,i=0,s=0)=>{let r=vn(n,new Wn,e,t,i);return r.rotation.y=s,r},ce=(n,e,t)=>new D(n,e,t);function gt(n,e,t,i,s,r){let o=vn(n,new wt(e,t),i,s,r);return o.castShadow=o.receiveShadow=!t.transparent&&!(t instanceof zt),o}function Iv(){let n=rt(768,256),e=yt(723);n.fillStyle="#e9dccd",n.fillRect(0,0,768,256);for(let t=0;t<1600;t++){let i=e()*290-16,s=4*Math.sin(i*.029);n.strokeStyle=e()<.42?"rgba(255,251,220,.23)":"rgba(58,24,16,"+(.03+e()*.12)+")",n.lineWidth=e()*1.7+.2,n.beginPath();for(let r=0;r<=770;r+=8)n.lineTo(r,i+Math.sin(st*r/768+s)*3+Math.sin(r*st/128+s)*.4+e()*.75);n.stroke()}return ot(n)}function cu(n,e){let t=rt(128,128),i=t.createRadialGradient(64,64,0,64,64,64);return e.forEach((s,r)=>i.addColorStop(r/(e.length-1),"rgba("+n+","+s+")")),t.fillStyle=i,t.fillRect(0,0,128,128),ot(t)}var go=class{constructor(){Ke(this,"scene",new Jo);Ke(this,"fixed",Q(this.scene));Ke(this,"hits",[]);Ke(this,"fittings",{plinth:[],volume:[],bindings:[],lantern:[],flowers:[]});Ke(this,"stop",[]);Ke(this,"moves",[]);Ke(this,"grain",Iv());Ke(this,"dark",et(4530993,.03,.56,this.grain));Ke(this,"wood",et(9785909,.03,.5,this.grain));Ke(this,"walnut",et(7223080,.03,.52,this.grain));Ke(this,"oak",et(13336642,.04,.56,this.grain));Ke(this,"ink",et(1320756,.1,.42));Ke(this,"teal",et(1205088,.08,.46));Ke(this,"blue",et(2442072,.02,.67));Ke(this,"claret",et(9448249,.05,.56));Ke(this,"gold",et(16759383,.74,.27));Ke(this,"brass",et(13011525,.67,.36));Ke(this,"ivory",et(16770738,.07,.54));Ke(this,"light",Fa(16773042));Ke(this,"white",Fa(16775647));Ke(this,"shade",new zt({map:cu("22,8,11",[.92,.78,.46,.18,.03,0]),transparent:!0,depthWrite:!1,toneMapped:!1}));Ke(this,"haloMap",cu("255,188,87",[1,.55,.23,.12,.07,.041,.019,.005,0]));Ke(this,"haloMaterial",new Yr({map:this.haloMap,transparent:!0,depthWrite:!1,opacity:.62,blending:oi,toneMapped:!1,fog:!1}));Ke(this,"cube",new Bi);Ke(this,"cylinder",new Nn(1,1,1,32));Ke(this,"spindle",new Nn(1,1,1,9));Ke(this,"quad",new xn);Ke(this,"sphere",new nr(1,20,14));Ke(this,"circles",new Map);Ke(this,"ghost",new zt({visible:!1}))}box(e,t,i,s,r,o,a,l){let c=gt(e,this.cube,t,i,s,r);return c.scale.set(o,a,l),c}soft(e,t,i,s,r,o,a,l,c=.04){return gt(e,new lu(o,a,l,2,c),t,i,s,r)}plane(e,t,i,s,r,o,a){let l=gt(e,this.quad,t,i,s,r);return l.scale.set(o,a,1),l.castShadow=!1,l}disk(e,t,i,s,r,o,a,l=32){let c=gt(e,l===32?this.cylinder:this.spindle,t,i,s,r);return c.scale.set(o,a,o),c}ball(e,t,i,s,r,o,a=o,l=o){let c=gt(e,this.sphere,t,i,s,r);return c.scale.set(o,a,l),c}rod(e,t,i,s,r){let o=i.clone().lerp(s,.5),a=this.disk(e,t,o.x,o.y,o.z,r,i.distanceTo(s),9);return a.quaternion.setFromUnitVectors(ce(0,1,0),s.clone().sub(i).normalize()),a}ring(e,t,i,s,r,o,a,l=!1){let c=Math.max(.003,Math.round(a/o*1e3)/1e3),u=this.circles.get(c);u||this.circles.set(c,u=new ri(1,c,8,72));let h=gt(e,u,t,i,s,r);return l&&(h.rotation.x=-re/2),h.scale.setScalar(o),h}glow(e,t,i,s,r){let o=vn(e,new Qs(this.haloMaterial),t,i,s);return o.scale.setScalar(r),o}shadow(e,t,i,s,r,o){let a=this.plane(e,this.shade,t,i,s,r,o);return a.rotation.x=-re/2,a.renderOrder=1,a}hit(e,t,i,s,r,o,a,l){let c=this.box(e,this.ghost,i,s,r,o,a,l);return c.castShadow=c.receiveShadow=!1,c.userData.display=t,this.hits.push(c),c}batch(e=this.fixed){let t=new Map;e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert();e.traverse(s=>{if(!(s instanceof wt)||s.material===this.ghost||s.material.transparent)return;let r=s.geometry.id+"/"+s.material.id+"/"+s.castShadow,o=t.get(r)??[];o.push(s),t.set(r,o)});for(let s of t.values()){if(s.length<3)continue;let r=s[0],o=new Ls(r.geometry,r.material,s.length);o.receiveShadow=r.receiveShadow,o.castShadow=r.castShadow,s.forEach((a,l)=>{o.setMatrixAt(l,new tt().multiplyMatrices(i,a.matrixWorld)),a.removeFromParent()}),e.add(o)}}dispose(){this.stop.forEach(s=>s());let e=new Set,t=new Set,i=new Set;this.scene.traverse(s=>{(s instanceof wt||s instanceof Qs||s instanceof gi)&&(s instanceof Qs||e.add(s.geometry),t.add(s.material)),(s instanceof Ls||s instanceof ps)&&s.dispose()});for(let s of t){for(let r of Object.values(s))r instanceof qt&&i.add(r);s.dispose()}i.forEach(s=>{s.dispose(),typeof ImageBitmap<"u"&&s.image instanceof ImageBitmap&&s.image.close()}),e.forEach(s=>s.dispose()),this.scene.clear()}};var Qn={x:4.455,z:-2.092,yaw:-.495,halfWidth:1.01},uu=Math.cos(Qn.yaw),hu=Math.sin(Qn.yaw);function fu(n,e){return{x:Qn.x+n*uu+e*hu,z:Qn.z-n*hu+e*uu}}function xo(n){let e=n.x-Qn.x,t=n.z-Qn.z;return{x:e*uu-t*hu,z:e*hu+t*uu}}function du(n,e){let t=xo(n),i=xo(e);if(Math.abs(t.z-i.z)<1e-6)return!1;let s=.22;if(t.z>s&&i.z>s||t.z<-s&&i.z<-s)return!1;let r=Math.max(0,Math.min(1,t.z/(t.z-i.z)));return(t.z*i.z<=0||Math.abs(i.z)<Math.abs(t.z))&&Math.abs(t.x+(i.x-t.x)*r)<Qn.halfWidth-.095}var pu=2*re;function Lv(){let n=rt(1152,228);n.fillStyle="#102e3b",n.fillRect(0,0,1152,228),n.strokeStyle="#edbd78",n.lineWidth=5,n.strokeRect(12,12,1128,204),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff2bc",n.font='bold 147px "Kaiti SC","Songti SC",serif',n.fillText("AI 娘公寓",576,120);for(let e of[100,1052]){n.beginPath();for(let t=0;t<8;t++){let i=t*re/4,s=t%2?12:42;n.lineTo(e+Math.sin(i)*s,114+Math.cos(i)*s*1.42)}n.closePath(),n.fill()}return Ft(ot(n))}function Nv(){let n=rt(1024,1024);n.translate(512,512);let e=(s,r,o)=>{n.beginPath(),n.arc(0,0,s,0,pu),n.lineWidth=r,n.strokeStyle=o,n.stroke()},t=n.createRadialGradient(0,0,20,0,0,512);t.addColorStop(0,"#fdffc5ce"),t.addColorStop(.57,"#5de8e368"),t.addColorStop(.88,"#40ebe938"),t.addColorStop(1,"#2edad000"),n.fillStyle=t,n.fillRect(-512,-512,1024,1024),n.shadowBlur=11,n.shadowColor="#5cffe3",e(442,4,"#ffffcf"),e(452,3,"#79fff4"),e(369,3,"#e3fff5"),e(316,5,"#fff2a4"),e(180,3,"#71ffe8");for(let s=0;s<48;s++){n.rotate(pu/48),n.fillStyle=s%4?"#abfff1":"#ffffc6";let r=s%4?3:13,o=s%4?12:29;n.beginPath(),n.moveTo(0,405+o),n.lineTo(-r,405),n.lineTo(0,405-o),n.lineTo(r,405),n.closePath(),n.fill(),s%6===0&&(n.strokeStyle="#98ffef",n.lineWidth=3,n.beginPath(),n.moveTo(-129,171),n.quadraticCurveTo(-22,211,0,340),n.quadraticCurveTo(28,217,129,171),n.stroke(),n.beginPath(),n.moveTo(0,306),n.lineTo(216,-216),n.stroke())}let i=Ft(ot(n),!0);return i.blending=oi,i}function Dv(){let n=new Yn;for(let e=0;e<=8;e++){let t=e*re/4,i=e%2?.26:1;e?n.lineTo(Math.sin(t)*i*.69,Math.cos(t)*i):n.moveTo(0,1)}return new cs(n,{depth:.09,bevelEnabled:!1})}function O0(n,e,t){let i=Q(n.scene,Qn.x,0,Qn.z,Qn.yaw),s=Q(i),r=Q(i),o=Fa(10092529),a=Fa(16774077),l=Dv();function c(x,S,E,I,L,N){let C=gt(x,l,N,S,E,I);return C.scale.setScalar(L),C}let u=2.02,h=(x,S,E,I=0)=>{gt(s,new ri(x,S,12,64,re),E,0,u,I);for(let L of[-1,1])n.rod(s,E,ce(L*x,.012,I),ce(L*x,u+.003,I),S)};h(1.133,.132,n.ink),h(1.25,.031,n.brass),h(1.013,.044,n.gold),h(.97,.024,o),h(.943,.009,a);for(let x of[-1,1]){h(1.201,.018,n.gold,.115*x),h(1.081,.015,n.gold,.129*x);for(let S=0;S<=16;S++){let E=re*S/16;c(s,1.137*Math.cos(E),u+1.137*Math.sin(E),x*.139,S%4===0?.099:.047,S%2===0?a:n.gold).rotation.z=E}for(let S of[-1,1])for(let E=0;E<4;E++)c(s,1.135*S,.52+E*.394,x*.138,.055,E%2?a:n.gold);for(let[S,E,I,L]of[[.084,.223,.159,n.ink],[.175,.207,.04,n.gold],[.233,.182,.079,n.teal],[.291,.165,.037,n.brass],[1.99,.172,.072,n.gold],[2.04,.181,.035,a]])n.disk(s,L,x*1.13,S,0,E,I,16);n.shadow(s,x*1.131,.013,0,.94,.76),n.glow(s,x*.968,u,.01,.635)}let f=Lv();for(let x of[-1,1]){let S=Q(s,0,3.283,.092*x,x>0?0:re);n.soft(S,n.brass,0,0,0,1.83,.398,.088,.042),n.plane(S,f,0,0,.049,1.775,.352);for(let E of[-1,1])n.ball(S,n.gold,.946*E,0,0,.065),n.rod(S,n.gold,ce(.694*E,-.177,-.037),ce(.694*E,-.36,-.037),.021)}c(s,0,3.555,0,.194,a),n.glow(s,0,3.555,0,1.01);let d=n.plane(i,Nv(),0,.025,0,3.17,3.17);d.rotation.x=-re/2,d.renderOrder=2;let p=Ft(cu("20,219,214",[.75,.4,.18,.08,.03,0]),!0);p.blending=oi;for(let x of[-1,1])n.plane(i,p,x*.945,1.39,0,.74,3.45).material.side=Nt;let y={value:0},g={value:0},m={value:0},w={value:0},M=new ir().load(t,()=>{g.value=1});M.colorSpace=Ct,M.anisotropy=4,n.stop.push(()=>M.dispose());let _=new jt({side:Nt,uniforms:{clock:y,open:g,offset:m,nearDoor:w,viewMap:{value:M}},vertexShader:`varying vec2 local;
  void main(){local=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 local;
   uniform sampler2D viewMap;
   uniform float clock,open,offset,nearDoor;
   void main(){
    vec2 p=vec2((local.x-.5)*2.04,local.y*3.05);
    float d=.98-length(vec2(p.x,max(0.,p.y-2.02)));
    if(d<0.)discard;
    d=min(d,p.y);
    float sinuous=sin(p.y*7.+clock*1.7+p.x*2.)*.018+sin(p.y*4.-clock*.88)*.031;
    float field=exp(-d*5.);
    float fold=.5+.5*cos((d+sinuous)*45.-clock*2.7);
    vec2 lens=(local-.5)*vec2(.451,.994)*(1.-nearDoor*.25);
    lens.x+=sinuous*(.027+field*.27)-.066+offset*.099;
    lens.y+=.01*sin(13.*p.x+clock)*field;
    vec3 room=texture2D(viewMap,clamp(lens+.5,vec2(.002),vec2(.998))).rgb;
    vec3 tint=vec3(.015,.32,.38)+.17*vec3(.3,1.,.9)*sin(p.y*2.5+clock);
    vec3 color=mix(tint,room,open*(.91-field*.48));
    color+=vec3(.10,.89,.73)*field*(.42+fold*.61);
    color+=vec3(.9,.88,.51)*exp(-d*19.);
    color+=vec3(.65,.94,.83)*nearDoor*.55;
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`,toneMapped:!1}),b=n.plane(i,_,0,1.525,0,2.04,3.05);b.castShadow=b.receiveShadow=!1;let v=yt(1911),A=Array.from({length:34},(x,S)=>{let E=S%2?1:-1,I=.014+v()**2*.065;return{a:c(r,0,0,0,I,S%3===0?o:a),s:E,size:I,phase:v()*pu,x:.776+v()*.74,z:v()*1.3-.5,speed:.069+v()*.069}});n.hit(i,{kind:"portal"},0,1.112,0,2.53,2.224,.215),n.hit(i,{kind:"portal"},0,2.73,0,1.832,1.08,.215),n.hit(i,{kind:"portal"},0,3.28,0,1.92,.414,.215),n.hit(i,{kind:"portal"},0,.065,.15,1.97,.113,1.196),n.batch(s),n.moves.push(x=>{let S=xo(e.position);y.value=x,w.value=co.clamp((1.44-Math.hypot(S.z,S.x*.69))/1.4,0,1),m.value=co.clamp(S.x/(1.1+Math.abs(S.z)),-1,1),d.rotation.z=x*.081;for(let{a:E,s:I,size:L,phase:N,x:C,z:F,speed:z}of A){let G=(N/pu+x*z)%1;E.position.set(I*(C+.15*Math.sin(x*1.13+N)),.096+G*3.23,F+.185*Math.sin(x+N)),E.scale.setScalar(L*(.98+.47*Math.sin(N+x*2.13))*Math.sin(G*re)),E.rotation.z=.285*Math.sin(N+x*.898)}})}var $t='"Smiley Sans","PingFang SC","Microsoft YaHei",sans-serif',Mn='"LXGW WenKai","PingFang SC","Microsoft YaHei",serif';function un(n,e,t,i,s=4,r=.28){n.beginPath();for(let o=0;o<s*2;o++){let a=re*o/s,l=o%2===0?i:i*r;n.lineTo(e+Math.sin(a)*l,t-Math.cos(a)*l)}n.closePath(),n.fill()}function Oa(n,e,t,i){n.beginPath(),n.arc(e,t,i,0,st),n.stroke()}function Uv(n,e){let t=yt(112);for(let i=0;i<e;i++)n.fillStyle=i%2===0?"#fffed41a":"#08000421",n.fillRect(t()*n.canvas.width,t()*n.canvas.height,1.7,1.1)}function Pn(n,e,t,i,s,r=12){n.save(),n.translate(e,t),n.scale(i/100,i/100),n.strokeStyle=n.fillStyle=s,n.lineWidth=1.6;for(let o=0;o<r;o++)n.rotate(st/r),n.beginPath(),n.moveTo(0,-14),n.bezierCurveTo(-18,-48,-9,-86,0,-100),n.bezierCurveTo(9,-86,18,-48,0,-14),n.stroke(),n.beginPath(),n.arc(0,-62,3.2,0,st),n.fill();Oa(n,0,0,14),un(n,0,0,10),n.restore()}function mu(n,e="",t=5){let i=Math.round(168*t),s=rt(i,168),r=s.createLinearGradient(0,0,i,120);r.addColorStop(0,"#11252f"),r.addColorStop(.54,"#214448"),r.addColorStop(1,"#142530"),s.fillStyle=r,s.fillRect(0,0,i,168),s.lineWidth=2,s.strokeStyle="#c99558",s.strokeRect(5,5,i-10,158),s.lineWidth=1,s.strokeRect(11,11,i-22,146),s.fillStyle="#f4c56f";for(let o of[47,i-47])un(s,o,84,14),Oa(s,o,84,19);return s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff1c2",s.font=(e?63:82)+"px "+$t,s.fillText(n,i/2,e?61:87,i-154),e&&(s.fillStyle="#f0c57b",s.font="32px "+Mn,s.fillText(e,i/2,123,i-146)),ot(s)}function B0(){let n=rt(1024,1536),e=yt(24);n.fillStyle="#691930",n.fillRect(0,0,1024,1536);for(let[t,i,s]of[[5,"#e7ab68",8],[16,"#e1ad75",2],[45,"#263a48",49],[32,"#eca652",2],[66,"#d2966c",4],[77,"#efaf61",9],[89,"#efbf7a",2],[104,"#bd5843",5]])n.strokeStyle=i,n.lineWidth=s,n.strokeRect(t,t,1024-2*t,1536-2*t);n.fillStyle="#cb905c",n.strokeStyle="#e6af79",n.lineWidth=2;for(let t=0;t<=28;t++)for(let i of[47,977])un(n,i,47+51.5*t,t%2?9:18,t%2?4:8,.58);for(let t=1;t<18;t++)for(let i of[47,1489])un(n,47+51.65*t,i,t%2?9:18,t%2?4:8,.58);for(let t=144;t<910;t+=46)for(let i=146;i<1420;i+=46)n.fillStyle=(t+i)%4?"#aa4643":"#c06047",un(n,t,i,e()*4+3,4,.45);for(let t of[200,1336])for(let i of[200,824])Pn(n,i,t,80,"#df9460",8);n.strokeStyle="#e9aa57",n.fillStyle="#153446";for(let t of[270,1266])n.save(),n.translate(512,t),n.rotate(re/4),n.fillRect(-56,-56,112,112),n.strokeRect(-65,-65,130,130),n.restore(),Pn(n,512,t,55,"#fbc778",8);n.fillStyle="#234252",n.beginPath(),n.arc(512,768,356,0,st),n.fill(),n.strokeStyle="#ffbf75";for(let t of[220,240,245,302,312,354,362])n.lineWidth=t%2?3:5,Oa(n,512,768,t);n.save(),n.translate(512,768);for(let t=0;t<48;t++)n.rotate(st/48),n.fillStyle=t%2?"#f3b964":"#d87556",un(n,0,-333,t%2?10:18),n.fillRect(-2,-302,4,t%2?17:35);return n.restore(),Pn(n,512,768,284,"#d99255",16),Uv(n,1e5),ot(n)}function z0(){let n=rt(1024,1024),e=yt(387);n.fillStyle="#402525",n.fillRect(0,0,1024,1024),n.translate(512,512),n.rotate(re/4);for(let t=-21;t<=21;t++)for(let i=-4;i<=4;i++)for(let s of[0,1]){let r=256*i+t*32,o=-256*i+t*32;n.save(),n.translate(r+(s?32:0),o+(s?32:0)),s&&n.rotate(re/2),n.fillStyle="hsl("+(17+9*e())+",46%,"+(29+e()*20)+"%)",n.fillRect(.7,.6,254.6,30.8),n.fillStyle="#fde2ac40",n.fillRect(1,1,254,1);for(let a=0;a<26;a++)n.fillStyle=e()>.48?"#f6ab6628":"#3f1b1f2e",n.fillRect(e()*175,1+e()*29,e()*80,1.2);n.restore()}return ot(n,3,4)}function V0(){let n=rt(1024,1024),e=yt(91);n.fillStyle="#17283d",n.fillRect(0,0,1024,1024);for(let t=0;t<960;t++)n.fillStyle=e()>.42?"#d7a96f":"#ece9c3",un(n,e()*1024,e()*1024,e()**7*6+1);return n.lineWidth=1.8,n.strokeStyle="#99734c",n.strokeRect(16,16,992,992),n.strokeRect(28,28,968,968),Oa(n,512,512,462),Oa(n,512,512,420),Pn(n,512,512,405,"#715d4a",16),ot(n,2,3)}function H0(n){let e=yt(301),t=new jt({side:ln,depthWrite:!1,toneMapped:!1,vertexShader:["varying vec3 dir;","void main(){ dir=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }"].join(`
`),fragmentShader:["varying vec3 dir;","float h(vec2 p){vec3 x=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}","float n(vec2 st){vec2 v=floor(st),u=fract(st);u=u*u*(3.-2.*u);"," return mix(mix(h(v),h(v+vec2(1,0)),u.x),mix(h(v+vec2(0,1)),h(v+vec2(1)),u.x),u.y);}","void main(){"," vec3 d=normalize(dir);"," float height=d.y;"," float sd=distance(d,normalize(vec3(-.325,.146,-1.)));"," vec3 sky=mix(vec3(1.,.39,.12),vec3(1.,.81,.43),smoothstep(.01,.156,height));"," sky=mix(sky,vec3(.22,.55,.70),smoothstep(.105,.37,height));"," sky=mix(sky,vec3(.029,.101,.24),smoothstep(.25,.82,height));"," vec2 q=vec2(atan(d.x,-d.z)*4.,height*45.);"," float cirrus=.58*n(q)+.25*n(q*2.04)+.12*n(q*4.08)+.05*n(q*10.);"," float clouds=smoothstep(.455,.696,cirrus)*smoothstep(.08,.22,height);"," sky=mix(sky,vec3(1.,.858,.71),clouds*.88);"," sky+=vec3(.74,.46,.22)*exp(-sd*6.3)+vec3(.6,.55,.47)*exp(-sd*31.);"," sky=mix(sky, vec3(1.,1.,.94), 1.-smoothstep(.027,.033,sd));"," gl_FragColor=vec4(sky,1.);"," #include <colorspace_fragment>","}"].join(`
`)}),i=gt(n.scene,new nr(39,36,18),t,0,0,0);i.frustumCulled=i.castShadow=i.receiveShadow=!1,i.renderOrder=4;let s=[],r=[];function o(u,h,f,d){s.push(Math.sin(u)*h,f,-Math.cos(u)*h),r.push(d.r,d.g,d.b)}[[35,4.12,15244407,16768411],[28,2.67,11823716,16166268],[22,1.09,6575731,11958136],[16,.09,2177616,5920626]].forEach(([u,h,f,d],p)=>{let y=new ze(f),g=new ze(d),m=u*.13,w=_=>h+m*(.36*Math.sin(_*8+2+p*2)+.26*Math.cos(_*17-1.1+p*4)+.149*Math.cos(_*32+.87*p)+.064*Math.sin(_*77+.27*p)+.039*Math.sin(_*191+.41*p)+.019*Math.cos(_*371)),M=1900;for(let _=0;_<M;_++){let b=_*st/M,v=(_+1)*st/M,A=w(b),x=w(v),S=Math.max(0,Math.cos(b+.3))**32,E=y.clone().lerp(g,(x>A?.2:.04)+S*.26),I=g.clone().lerp(E,.3);if(o(b,u,A,E),o(v,u,x,E),o(b,u,-3,I),o(b,u,-3,I),o(v,u,x,E),o(v,u,-3,I),p<2||e()>.54)continue;let L=(.36+e()**2*1.94)*(p===3?.84:.5),N=E.clone().multiplyScalar(.63+e()*.46);for(let C=0;C<5;C++){let F=L*(.16-.019*C)/u,z=A+L*(C*.174-.096);o(b-F,u-.03,z,N),o(b+F,u-.03,z,N),o(b,u-.03,z+L*.412,E)}}});let l=new _t;l.setAttribute("position",new nt(s,3)),l.setAttribute("color",new nt(r,3));let c=gt(n.scene,l,new zt({vertexColors:!0,side:Nt,fog:!1,toneMapped:!1}),0,0,0);c.castShadow=c.receiveShadow=!1}function Fv(n){H0(n);let e=n.brass,t=n.dark;function i(r,o,a,l,c){let u=Q(r,o,0,.05),h=a-.1,f=new Yn;f.moveTo(-a,7.6),f.lineTo(-a,l),f.absarc(0,l,h,re,0,!0),f.lineTo(a,l),f.lineTo(a,7.6),f.closePath(),gt(u,new xa(f,48),n.blue,0,0,.01);for(let[d,p,y,g]of[[h+.16,.16,n.walnut,.02],[h+.04,.11,t,.08],[h,.05,e,.16],[h-.12,.034,n.gold,.08]])gt(u,new ri(d,p,6,56,re),y,0,l,g);for(let d of[-1,1])n.box(u,t,d*(h+.06),l/2,.03,.26,l,.3),n.box(u,e,d*h,l/2,.2,.06,l,.08),n.box(u,e,d*(h-.12),l/2,.06,.045,l,.08);if(c){for(let[g,m,w]of[[2.53,.088,t],[2.54,.04,e],[2.39,.046,e],[2.13,.03,t],[2.07,.015,e],[.43,.04,e]])n.ring(u,w,0,3.97,.22,g,m);let y=Q(u,0,3.97,.24);for(let g=0;g<60;g++){let m=st*g/60,w=Q(y);w.rotation.z=m,n.box(w,t,0,2.32,.014,g%5===0?.088:.034,g%5===0?.37:.14,.04),g%5===0&&(n.box(w,e,0,2.26,.044,.032,.23,.02),n.ball(w,n.gold,0,1.92,0,.078)),g%5===0&&(n.box(w,t,0,1.09,0,.026,1.38,.03),n.box(w,t,0,(2.45+h)/2+.1,-.1,.068,h-2.45+.22,.09))}for(let g=0;g<8;g++){let m=st*g/8,w=Q(y);w.rotation.z=m,n.box(w,e,0,.81,.05,.072,g%2===0?1.79:1.13,.07),n.box(w,e,0,g%2===0?1.53:1.18,.05,.19,.19,.048).rotation.z=re/4}n.ball(y,n.gold,0,0,.08,.27,.27,.1),n.ball(y,n.teal,0,0,.18,.17,.17,.06);for(let g of[-1,1])for(let m=0;m<5;m++){let w=g*(.36+.56*m),M=3.97-Math.sqrt(Math.max(0,2.54**2-w*w));n.box(u,t,w,M*.5,.078,.044,M,.06)}}else{for(let d=0;d<7;d++){let p=d*re/6;n.rod(u,t,ce(0,l,0),ce(Math.cos(p)*h,l+Math.sin(p)*h,0),.034)}for(let d of[-1,1])n.box(u,t,d*h/3,l/2,.07,.05,l,.09);for(let d of[1.38,2.83,l])n.box(u,n.walnut,0,d,.09,a*2,.079,.1);n.ring(u,e,0,l-.63,.14,.5,.042),n.box(u,n.gold,0,l-.63,.16,.26,.26,.045).rotation.z=re/4}n.box(u,n.walnut,0,.44,.08,a*2,.88,.15),n.box(u,n.gold,0,.82,.2,a*2,.035,.07),n.box(u,n.oak,0,.92,.11,a*2,.11,.49)}let s=Q(n.fixed,0,0,-9.52);i(s,0,3.34,3.98,!0);for(let r of[-1,1]){i(s,r*5.31,1.97,4.65,!1);for(let o of[-6.69,6.69]){let a=Q(n.fixed,r*7.27,0,o,-r*re/2);i(a,0,2.88,3.8,!1);for(let l of[-1.35,1.35])n.box(a,n.walnut,l,2.87,.18,.138,5.73,.14),n.box(a,n.brass,l,2.87,.27,.044,5.73,.053)}}}function vf(n,e,t,i,s=6.88){let r=Q(e,t,0,i);n.box(r,n.dark,0,s/2,0,.46,s,.46);for(let o of[-1,1])n.box(r,n.wood,o*.16,s/2,.24,.09,s,.08),n.box(r,n.brass,o*.16,s/2,.288,.024,s,.024);n.box(r,n.walnut,0,s/2,.24,.18,s,.035);for(let o of[.08,.23,.82,.92,s-.52,s-.28,s-.08])n.box(r,n.walnut,0,o,0,.6,.165,.59),n.box(r,n.brass,0,o+.056,0,.62,.035,.62);for(let o of[1.26,s-.83])n.box(r,n.gold,0,o,.267,.154,.154,.05).rotation.z=re*.25}function Ov(n){let e=n.fixed,t=et(16777215,0,.96,V0());n.plane(e,t,0,7.53,0,14.7,19.5).rotation.x=re/2;for(let i of[-1,1]){for(let s of[-9.12,-3.82,3.82,9.12])vf(n,Q(e,i*7,0,s,-i*re/2),0,0,7.25);vf(n,e,i*3.36,-9.14,7.36),vf(n,Q(e,i*5.16,0,9.23,re),0,0,7.36),n.box(e,n.wood,i*7,7.05,0,.65,.82,19.4),n.box(e,n.gold,i*6.64,6.78,0,.06,.06,19.4),n.box(e,n.brass,i*6.64,7.18,0,.06,.08,19.4),n.box(e,n.walnut,0,7.13,i*9.32,14.6,.7,.47),n.box(e,n.brass,0,6.94,i*9.05,14.6,.075,.075)}for(let i of[-8.88,-3.82,0,3.82,8.88]){n.box(e,n.dark,0,7.34,i,14.45,.35,.27),n.box(e,n.brass,0,7.155,i,14.45,.036,.11);for(let s of[-1,1]){let r=Q(e,s*4.38,4.82,i,s>0?0:re);for(let[o,a,l]of[[2.48,.17,n.walnut],[2.31,.039,n.brass],[2.19,.022,n.gold]])gt(r,new ri(o,a,6,36,re/2),l,0,0,0);n.rod(r,n.brass,ce(1.4,1.91,.05),ce(1.4,2.42,.05),.058),n.ball(r,n.gold,1.4,1.88,0,.105)}}for(let i of[.025,.09])for(let s of[-1,1])n.box(e,n.brass,s*(6.26+i*2),.009,0,.024,.012,17.24),n.box(e,n.brass,0,.009,s*(8.38+i*2),12.87,.012,.024)}function gu(n,e,t,i,s=1){let r=t+.49*s;n.disk(n.fixed,n.brass,e,(7.43+r)/2,i,.011,7.5-r),n.ball(n.fixed,n.gold,e,r+.055,i,.025,.044,.025);let o=Q(n.fixed,e,t-.49*s,i);o.scale.setScalar(s),n.fittings.lantern.push(o),n.glow(n.fixed,e,t,i,1.88*s)}function G0(n,e,t,i,s,r){let o=[n.wood,n.ink,n.teal,n.claret,n.dark,n.blue,n.oak,n.walnut],a=yt(r);for(let l=0;l<s;l++){let c=i+l*.58;n.box(e,n.walnut,0,c,.26,t,.085,.52),n.box(e,n.brass,0,c,.53,t,.017,.023);for(let u=-t/2+.05;u<t/2-.12;){let h=.059+a()*.104,f=.28+a()*.218,d=.31+a()*.08,p=Q(e,u+h/2,c+.04,d*.5+.087);n.box(p,o[Math.floor(a()*o.length)],0,f/2,0,h-.007,f,d);for(let y of[.19,.82])n.box(p,n.brass,0,f*y,d*.5+.006,h*.88,.013,.01);a()>.42&&n.box(p,n.ivory,0,f*.64,d*.5+.006,h*.6,.035,.009),u+=h}}}function Bv(n){let e=Q(n.fixed,0,0,9.54,re);n.box(e,n.blue,0,3.82,-.1,14.8,7.65,.16),G0(n,e,13.86,4.92,3,31);for(let t of[-6,-4,-2,0,2,4,6])n.box(e,n.wood,t,5.8,.36,.097,1.82,.44);n.box(e,n.walnut,0,4.8,.5,14.5,.21,1.3),n.box(e,n.gold,0,4.81,1.175,14.5,.05,.05);for(let t=-26;t<=26;t++)n.disk(e,n.brass,t*.267,5.29,1.1,.024,.82,9),n.ball(e,n.brass,t*.267,5.3,1.1,.055,.1,.055);n.box(e,n.wood,0,5.72,1.09,14.5,.1,.11),n.box(e,n.brass,0,5.79,1.09,14.5,.018,.08);for(let t of[-1,1]){let i=Q(n.fixed,t*7.26,0,0,-t*re/2);n.box(i,n.blue,0,3.85,-.12,7.82,7.7,.2),G0(n,i,7.12,4.5,4,129+t);for(let s of[-3.5,-1.75,0,1.75,3.5])n.box(i,n.wood,s,5.58,.32,.118,2.4,.49);n.box(i,n.walnut,0,4.42,.49,7.64,.21,1.18),n.box(i,n.gold,0,4.45,1.09,7.6,.042,.04);for(let s=-14;s<=14;s++)n.disk(i,n.brass,s*.247,4.92,1.02,.022,.8,9),n.ball(i,n.brass,s*.247,4.93,1.02,.037,.07,.037);n.box(i,n.wood,0,5.32,1,7.68,.08,.11)}}function zv(n){let e=n.scene;e.background=new ze(2835796),e.fog=new $s(13412484,.018);let t=rt(512,256),i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#ffe7c3"),i.addColorStop(.47,"#9aafb8"),i.addColorStop(.55,"#624950"),i.addColorStop(1,"#4c2a27"),t.fillStyle=i,t.fillRect(0,0,512,256);for(let u=0;u<12;u++)t.fillStyle=u%2?"#ffeaad":"#fff8eb",t.fillRect(15+u*42,74,u%2?9:22,62);let s=ot(t);s.mapping=Us,e.environment=s,e.environmentIntensity=1.05,n.stop.push(()=>s.dispose()),e.add(new sr(16772558,11831437,1.12));let r=vn(e,new xi(16768420,2.46),-6.4,6.83,-8.7);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-38e-5,r.shadow.normalBias=.018,r.shadow.radius=2,Object.assign(r.shadow.camera,{left:-12,right:12,bottom:-9,top:9,near:.2,far:29}),r.shadow.camera.updateProjectionMatrix(),vn(e,new xi(11524607,.79),3,6,7),vn(e,new Zn(16757597,15,9,1.75),0,3.65,-.65);for(let u of[-1,1])vn(e,new Zn(16757077,13,6.3,1.68),u*5.5,3.1,.05);vn(e,new Zn(4907987,12,6,1.9),0,2.85,7.27);let o=yt(54321),a=new Float32Array(650*3);for(let u=0;u<a.length;u+=3)a[u]=(o()-.5)*13,a[u+1]=o()*6.8,a[u+2]=(o()-.5)*17;let l=new _t;l.setAttribute("position",new Xt(a,3));let c=new gi(l,new Fi({color:16768923,size:.052,opacity:.9,map:n.haloMap,transparent:!0,depthWrite:!1,blending:oi}));e.add(c),n.moves.push(u=>{c.position.set(Math.sin(u*.34)*.16,Math.cos(u*.29)*.17,Math.sin(u*.17)*.24)})}function W0(n){zv(n);let e=et(15719357,.07,.52,z0());n.plane(n.fixed,e,0,0,0,14.8,19.6).rotation.x=-re/2,n.plane(n.fixed,et(16777215,0,.95,B0()),0,.014,-1.25,5.12,7.68).rotation.x=-re/2;for(let t of[-1,1]){for(let i of[-5.26,3.03]){let s=Q(n.fixed,t*3.38,0,i<0?-4.58:i);n.ring(s,n.brass,0,.023,0,1.16,.019,!0),n.ring(s,n.gold,0,.025,0,1.09,.009,!0)}for(let i of[-6.24,-1.25,3.69,7.35])gu(n,t*4.61,4.24,i,1.07),gu(n,t*5.07,4.74,i-.54,.63),gu(n,t*4.09,5.38,i+.32,.7);for(let i of[-6.36,4.75])gu(n,t*2.23,5.44,i,.69)}Fv(n),Ov(n),Bv(n)}function X0(n){let e=new Map;for(let{date:t}of n){if(!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(t))continue;let i=t.slice(0,7),s=e.get(i)??{month:i,title:i.slice(0,4)+" 年 "+Number(i.slice(5))+" 月",count:0,date:t};s.count++,t>s.date&&(s.date=t),e.set(i,s)}return Array.from(e.values()).sort((t,i)=>i.month.localeCompare(t.month))}var Mf=12,Sf=6,hn=[{id:"loop",name:"日落前的日记本",source:"第 N 次初次见面",x:0,z:-1.25,r:1.37,center:2.04,story:"每到日落，她都会忘记来过的人。能把记忆带到明天的，是茶桌上那本空白的皮面本子。最后那一行字，得由她自己来写。"},{id:"month1",name:"第一届金菊奖",source:"满月颁奖典礼",x:-3.38,z:3.05,r:.83,center:1.84,story:"开号满一个月，39 支视频参加了这场颁奖礼。最守时奖没能颁出去。大家说好傍晚六点见，前后半小时里准时出现的，只有一支。"},{id:"yosemite",name:"十分钟的火瀑布",source:"目标 Yosemite",x:3.38,z:3.05,r:.83,center:1.58,story:"同一条瀑布，太阳落到刚好的位置，水就像在燃烧。那趟公路旅行里，你只有十分钟。镜头对准山谷，还是身边四张被火光照亮的脸？"},{id:"detective",name:"八度的冷米饭",source:"暴风雪山庄的冷米饭",x:-3.38,z:-4.58,r:.83,center:1.54,story:"风雪夜，三楼书房从里面闩死了。桌上只有撕断的对照表和一碗冷到 8°C 的白饭。华生，十六个刻钟，我们先查哪一件？"},{id:"blooper-files",name:"留在原地的玻璃",source:"翻车日记",x:3.38,z:-4.58,r:.83,center:1.43,story:"门打开了，玻璃还在。原来门开到负的角度，也满足了代码里“小于 0.01 就是关门”的条件。这台复刻品保留了当年的错误。"}];function k0(n,e){for(let t of n){let i=t.videos?.find(s=>s.id===e);if(i)return{date:t.date,bvid:/^BV[a-zA-Z0-9]{6,16}$/.test(i.bvid)?i.bvid:null}}return null}function q0(n){return/^media\/thanks\/(?:t_)?\d+\.webp$/.test(n)?n:null}var _s=1.63,_o=Math.PI,xu=[...[-1,1].map(n=>({...fu(n*1.13,0),r:.28})),...hn.map(({x:n,z:e,r:t})=>({x:n,z:e,r:t})),...[-1,1].flatMap(n=>[-7.15,7.15].map(e=>({x:n*5.62,z:e,r:.8}))),...[-1,1].flatMap(n=>[-3.72,3.72].map(e=>({x:n*6.34,z:e,r:.72})))],Ba=(n,e,t)=>Math.min(t,Math.max(e,n));function _u(n,e){let t=e<.85,i=(s,r,o,a=90)=>Ba(360/_o*Math.atan(s/(2*r*e)),o,a);switch(n){case"hall":return{x:0,z:7.97,yaw:0,pitch:.065,fov:Ba(69-7*(e-1),56,76)};case"books":case"thanks":{let s=t?2.35:3.28,r=n==="books";return{x:r?-s:s,z:0,yaw:r?_o/2:-_o/2,pitch:.097,fov:i(t?3.25:7.28,6.5-s,63,94)}}case"ledger":return{x:0,z:t?5.15:4.08,yaw:_o,pitch:t?.13:.092,fov:t?i(3.41,3.93,69,106):i(10.5,4.97,55,110)}}}function wf(n,e=0){return Math.abs(n.x)>6-e||n.z<-8.15+e||n.z>8.17-e?!1:!xu.some(t=>Math.hypot(t.x-n.x,t.z-n.z)<t.r+e)}function Af(n,e,t){let{x:i,z:s}=n,r=Math.ceil(Math.hypot(e,t)/.09);for(let o=0;o<r;o++){let a=Ba(i+e/r,-6,6),l=Ba(s+t/r,-8.15,8.17);for(let c of xu){let u=Math.hypot(a-c.x,l-c.z);u>=c.r||u<1e-5||(a=c.x+(a-c.x)*(c.r+1e-4)/u,l=c.z+(l-c.z)*(c.r+1e-4)/u)}wf({x:a,z:l})&&(i=a,s=l)}return{x:i,z:s}}function Y0(n,e){let t=e.x-n.x,i=e.z-n.z,s=t*t+i*i;return xu.every(r=>{let o=s?Ba(((r.x-n.x)*t+(r.z-n.z)*i)/s,0,1):0;return Math.hypot(r.x-n.x-t*o,r.z-n.z-i*o)+1e-5>=r.r})}var Tf=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Vv=xu.flatMap(n=>Array.from({length:12},(e,t)=>({x:n.x+Math.cos(t*_o/6)*(n.r+.17),z:n.z+Math.sin(t*_o/6)*(n.r+.17)}))).filter(n=>wf(n,.01));function Z0(n,e){if(!wf(e))return[];if(Y0(n,e))return[n,e];let t=[n,e,...Vv],i=t.map(()=>1/0),s=t.map(()=>-1),r=new Set;for(i[0]=0;;){let o=-1,a=1/0;for(let l=0;l<t.length;l++){if(r.has(l))continue;let c=i[l]+Tf(t[l],e);c<a&&(a=c,o=l)}if(o===-1)return[];if(o===1){let l=[];for(let c=1;c>=0;c=s[c])l.unshift(t[c]);return l}r.add(o);for(let l=0;l<t.length;l++){if(r.has(l))continue;let c=i[o]+Tf(t[o],t[l]);c<i[l]&&Y0(t[o],t[l])&&(i[l]=c,s[l]=o)}}}function K0(n,e){let t=n.slice(1).map((s,r)=>Tf(n[r],s)),i=t.reduce((s,r)=>s+r,0)*e;for(let[s,r]of t.entries()){if(i<=r&&r)return{x:n[s].x+(n[s+1].x-n[s].x)*i/r,z:n[s].z+(n[s+1].z-n[s].z)*i/r};i-=r}return n[n.length-1]}function J0(n){let e=new fe,t=n.extensions.has("EXT_color_buffer_float"),i=new gn(1,1,{type:t?$n:yn,minFilter:Ot,magFilter:Ot,depthTexture:new Oi(1,1,Kn),samples:Math.min(n.capabilities.maxSamples,2)}),s=new jt({uniforms:{image:{value:i.texture},depthMap:{value:i.depthTexture},screenSize:{value:e},focus:{value:1},pixelAngle:{value:1},clip:{value:new fe(.035,55)},intensity:{value:0}},vertexShader:"varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:["uniform sampler2D image,depthMap;","uniform vec2 screenSize,clip;","uniform float focus,intensity,pixelAngle;","varying vec2 coord;","float depthAt(vec2 p){"," float depth=texture2D(depthMap,p).x;"," return clip.x*clip.y/(clip.y-depth*(clip.y-clip.x));","}","float cavity(float meters,vec2 delta,float radius){"," vec2 diff=meters-vec2(depthAt(coord+delta),depthAt(coord-delta));"," vec2 horizon=diff*inversesqrt(diff*diff+radius*radius);"," float slope=(horizon.x+horizon.y)*.5;"," return max(0.,slope-.035)*(1.-smoothstep(.036,.15,max(abs(diff.x),abs(diff.y))));","}","void main(){"," float meters=depthAt(coord);"," float background=smoothstep(.77,3.8,meters-focus)*intensity;"," vec3 color=texture2D(image,coord).rgb;"," if(background>.005){","   vec2 radius=vec2(screenSize.y/screenSize.x,1.)*(.007*background);","   vec2 dir=vec2(.0,1.);","   for(int i=0;i<18;i++){","     dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;","     color+=texture2D(image,coord+radius*dir*sqrt((float(i)+.75)/18.)).rgb;","   }","   color/=19.;","   color*=mix(vec3(1.),vec3(.36,.39,.47),background);"," }else if(abs(meters-focus)<1.35){","   float pixel=max(0.0001,meters*pixelAngle);","   float small=max(2.0*pixel,.009),large=max(3.75*pixel,.029);","   float ao=0.;vec2 dir=vec2(.9798,.2);","   for(int j=0;j<4;j++){","     vec2 offset=dir/(pixel*screenSize);","     ao+=cavity(meters,offset*small,small)*.65+cavity(meters,offset*large,large)*.35;","     dir=mat2(.7071,.7071,-.7071,.7071)*dir;","   }","   color*=1.-min(.68,ao*.42)*intensity;"," }"," gl_FragColor=vec4(color,1.);"," #include <tonemapping_fragment>"," #include <colorspace_fragment>","}"].join(`
`),depthTest:!1,depthWrite:!1}),r=new wt(new xn(2,2),s),o=new Hi(-1,1,1,-1,0,1);return r.frustumCulled=!1,{draw(a,l,c,u){n.getDrawingBufferSize(e),i.setSize(e.x,e.y),s.uniforms.focus.value=c,s.uniforms.intensity.value=u,s.uniforms.pixelAngle.value=2*Math.tan(l.fov*Math.PI/360)/e.y,s.uniforms.clip.value.set(l.near,l.far),n.setRenderTarget(i),n.render(a,l),n.setRenderTarget(null),n.render(r,o)},dispose(){r.geometry.dispose(),s.dispose(),i.dispose()}}}function $0(n){let e=n.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!e)throw new Error("WebGL 2 unavailable");let t=new po({canvas:n,context:e,antialias:!0,alpha:!1});t.outputColorSpace=Ct,t.toneMapping=ar,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=gs,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let i=new Gt(61,1,.035,55),s=new go,r=()=>{let c=Math.max(1,n.clientWidth),u=Math.max(1,n.clientHeight);t.setPixelRatio(Math.min(window.devicePixelRatio,1.75,Math.sqrt(2304e3/(c*u)))),t.setSize(c,u,!1),i.aspect=c/u,i.updateProjectionMatrix()};r(),W0(s);let o;function a(c,u,h,f){i.position.set(c.x,c.y??_s,c.z),i.rotation.set(c.pitch,c.yaw,0,"YXZ"),i.fov=c.fov;let d=n.clientWidth,p=n.clientHeight;if(c.shiftX||c.shiftY?i.setViewOffset(d,p,(c.shiftX??0)*d,(c.shiftY??0)*p,d,p):i.clearViewOffset(),s.moves.forEach(y=>y(u)),h!==null&&f>0){o??(o=J0(t));let y=hn[h],g=Math.hypot(y.x-c.x,y.z-c.z,y.center-i.position.y);o.draw(s.scene,i,g,f)}else t.render(s.scene,i)}function l(){o?.dispose(),s.dispose(),t.dispose(),t.getContext().isContextLost()||t.forceContextLoss()}return{camera:i,room:s,render:a,resize:r,dispose:l,refresh(){t.shadowMap.needsUpdate=!0}}}function yu(n,e=navigator){if(n!=="mouse")return 1;let t=e.userAgentData?.platform||e.platform;return(t?/^(?:win32|win64|windows)(?:\b|$)/i.test(t):/\bWindows NT\b/i.test(e.userAgent??""))?-1:1}var j0=["hall","books","thanks","ledger"],dr=(n,e,t)=>Math.max(e,Math.min(t,n)),bu=n=>Math.atan2(Math.sin(n),Math.cos(n)),fr=(n,e,t)=>n+(e-n)*t,Hv=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function yo(n,e,t=1,i=0){let s=hn[n],r=-Math.sign(s.x)*.44,o=e<.95,a=s.center,l=(n===0?3.43:n===1?2.78:2.27)*(o?1.25:1),c=o?69:Math.max(46,Math.atan((n===0?1.79:1.08)/(l*e*.81))*360/Math.PI),u=Math.hypot(l,_s-a),h=dr(Math.atan2(_s-a,l)+i,Math.asin((1.25-a)/u),Math.acos((s.r+.11)/u)),f=u*Math.cos(h);return{x:s.x+Math.sin(r)*f,z:s.z+Math.cos(r)*f,y:a+u*Math.sin(h),yaw:r,pitch:-h,fov:c/t,shiftX:o?0:.148,shiftY:o?.19:0}}function Q0(n,e,t,i){let{camera:s,room:r}=n,o=matchMedia("(prefers-reduced-motion: reduce)"),a=new AbortController,l=a.signal,c=new rr,u=new En(new D(0,1,0),0),h=_u("hall",s.aspect),f="hall",d=!0,p=null,y={...h},g=f,m=1,w=0,M=null,_=!1,b=0,v=0,A=0,x=!0,S=null,E=-1,I=0,L=0,N=new Set,C=null;function F(k){f!==k&&(f=k,i.section(k))}function z(){N.clear(),S=null,E=-1,I=L=0,t.style.setProperty("--x","0px"),t.style.setProperty("--y","0px"),e.classList.remove("dragging")}function G(){!_||!i.enterApartment||(M=null,ve(),i.enterApartment())}function Z(k,me="guide"){let Se=Z0(h,k);if(!Se.length)return;z(),C=null,x=!0;let Ae=Math.hypot(k.x-h.x,k.z-h.z),U=Math.abs(bu(k.yaw-h.yaw));if(o.matches){if(me==="portal"||me==="walk"&&Se.slice(1).some((at,$e)=>du(Se[$e],at))&&i.enterApartment)return G();h=k,M=null;return}M={trip:me,start:h,end:k,path:Se,since:performance.now(),duration:me==="portal"?Math.min(2250,690+Ae*133+U*130):Math.min(1640,395+Ae*101+U*115)}}function W(){p!==null&&(i.reset(p),p=null,i.inspect(null))}function ie(k){W(),d=!0,F(k),Z(_u(k,s.aspect))}function K(){if(!i.enterApartment)return;W(),d=!1,F("hall");let k=xo(h).z>=0?1:-1;Z({...fu(0,.04*k),yaw:Qn.yaw+(k>0?0:Math.PI),pitch:0,fov:67},"portal")}function Me(k){p===null?(y={...h},g=f):i.reset(p),p=k,m=1,w=0,d=!1,F("hall"),i.inspect(k),Z(yo(k,s.aspect))}function V(k,me){if(!(p===null||M)){if(k&&i.rotate(p,k),me){let Se=yo(p,s.aspect);h=yo(p,s.aspect,m,w+me),w=Se.pitch-h.pitch}x=!0}}function xe(){p!==null&&(w=0,m=1,i.reset(p),Z(yo(p,s.aspect)))}function Le(k){p===null||M||(m=dr(m*k,.79,2),h=yo(p,s.aspect,m,w),x=!0)}function qe(){return p===null?!1:(W(),F(g),Z(y),!0)}function $(){p===null&&(M=null,d=!1,x=!0)}function se(k,me){c.setFromCamera(new fe(k/e.clientWidth*2-1,1-me/e.clientHeight*2),s);let Se=c.intersectObjects(r.hits,!1).find(U=>U.object.parent?.visible),Ae=Se?.object.userData.display;return{hit:Se,display:Ae}}function ye(k,me){if(M||p!==null)return;let{display:Se}=se(k,me);if(Se){i.activate(Se);return}let Ae=c.ray.intersectPlane(u,new D);if(Ae&&Math.abs(Ae.x)<7.1&&Math.abs(Ae.z)<9.4){let U=Af(h,Ae.x-h.x,Ae.z-h.z);d=!1,Z({...h,...U},"walk")}}function Fe(){let k=C?.x??e.clientWidth/2,me=C?.y??e.clientHeight/2,{display:Se,hit:Ae}=S||M||p!==null?{}:se(k,me);e.classList.toggle("pointing",!!Se),i.hover(Se??null,k,me),f==="ledger"&&i.chart(Se?.kind==="ledger"&&C&&Ae?.uv&&Ae.uv.y>.13&&Ae.uv.y<.62&&Ae.uv.x<.68?Ae.uv.x:null)}e.addEventListener("pointerdown",k=>{k.button!==0||S||(e.focus({preventScroll:!0}),e.setPointerCapture(k.pointerId),S={id:k.pointerId,x:k.clientX,y:k.clientY,total:0,pitchSign:yu(k.pointerType)},C=null)},{signal:l}),e.addEventListener("pointermove",k=>{if(x=!0,!S){C=k.pointerType==="mouse"?{x:k.clientX,y:k.clientY}:null;return}if(k.pointerId!==S.id)return;let me=k.clientX-S.x,Se=k.clientY-S.y;if(S.x=k.clientX,S.y=k.clientY,S.total+=Math.hypot(me,Se),!(S.total<4))if(e.classList.add("dragging"),p!==null)V(me*.011,Se*3.1/Math.max(540,e.clientHeight));else{$();let Ae=3.45/Math.max(660,e.clientWidth);h.yaw=bu(h.yaw+me*Ae),h.pitch=dr(h.pitch+S.pitchSign*Se*Ae,-1.14,1.12)}},{signal:l});function Te(k){if(k.pointerId!==S?.id)return;let me=k.type==="pointerup"&&S.total<5;e.classList.remove("dragging"),S=null,x=!0,me&&ye(k.clientX,k.clientY),p!==null&&n.refresh()}for(let k of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(k,Te,{signal:l});e.addEventListener("pointerleave",()=>{C=null,x=!0},{signal:l}),e.addEventListener("wheel",k=>{p===null||k.ctrlKey||k.metaKey||(k.preventDefault(),Le(Math.exp(-dr(k.deltaY,-180,180)*.002)))},{signal:l,passive:!1});function De(k){if(E!==k.pointerId)return;let me=t.getBoundingClientRect(),Se=k.clientX-me.left-me.width/2,Ae=k.clientY-me.top-me.height/2,U=me.width*.34,at=Math.max(U,Math.hypot(Se,Ae));I=Se/at,L=-Ae/at,t.style.setProperty("--x",I*U+"px"),t.style.setProperty("--y",-L*U+"px")}t.addEventListener("pointerdown",k=>{E===-1&&(E=k.pointerId,t.setPointerCapture(E),$(),De(k))},{signal:l}),t.addEventListener("pointermove",De,{signal:l}),t.addEventListener("lostpointercapture",k=>{k.pointerId===E&&(E=-1,I=L=0,t.removeAttribute("style"))},{signal:l}),window.addEventListener("keydown",k=>{if(!_||k.metaKey||k.altKey||k.ctrlKey||k.defaultPrevented||k.target instanceof HTMLElement&&(k.target.matches("input,textarea,select")||k.target.isContentEditable))return;if(k.code==="KeyE"&&!k.repeat){k.preventDefault(),p===null?ye(e.clientWidth/2,e.clientHeight/2):qe();return}if(k.code==="Digit0"&&p!==null&&!k.repeat){k.preventDefault(),xe();return}let me=Number(k.key)-1;if(j0[me]&&!k.repeat){k.preventDefault(),ie(j0[me]);return}if((k.key==="["||k.key==="]")&&!k.repeat){i.turn(k.key==="["?-1:1);return}Hv.includes(k.code)&&(k.preventDefault(),$(),N.add(k.code),C=null)},{signal:l}),window.addEventListener("keyup",k=>{N.delete(k.code)&&p!==null&&n.refresh()},{signal:l}),window.addEventListener("blur",z,{signal:l});let Je=k=>N.has(k)?1:0;function ae(k,me){if(M){let P=h,{since:T,duration:H,start:X,end:ne,path:j,trip:ue}=M,J=dr((k-T)/H,0,1),ee=J*J*(3-2*J);if(h={...K0(j,ee),yaw:X.yaw+bu(ne.yaw-X.yaw)*(ue==="portal"?Math.min(1,ee*1.45):ee),y:fr(X.y??_s,ne.y??_s,ee),shiftX:fr(X.shiftX??0,ne.shiftX??0,ee),shiftY:fr(X.shiftY??0,ne.shiftY??0,ee),pitch:fr(X.pitch,ne.pitch,ee),fov:fr(X.fov,ne.fov,ee)},i.enterApartment&&(ue!=="guide"&&du(P,h)||ue==="portal"&&J>=1))return G();J>=1&&(h=ne,M=null);return}if(p!==null){let P=Je("ArrowRight")+Je("KeyD")-Je("KeyA")-Je("ArrowLeft"),T=Je("ArrowUp")+Je("KeyW")-Je("KeyS")-Je("ArrowDown");(P||T)&&V(P*me*1.8,T*me*1.05);return}let Se=I+Je("KeyD")-Je("KeyA"),Ae=L+Je("KeyW")+Je("ArrowUp")-Je("KeyS")-Je("ArrowDown");h.yaw=bu(h.yaw+(Je("ArrowLeft")-Je("ArrowRight"))*me*1.69);let U=me*3.14/Math.max(1,Math.hypot(Se,Ae)),at=Math.cos(h.yaw),$e=Math.sin(h.yaw);if(Se||Ae){let P=Af(h,(Se*at-Ae*$e)*U,(-Se*$e-Ae*at)*U);if(i.enterApartment&&du(h,P))return G();Object.assign(h,P)}if(!d){if(h.y!==void 0){let T=Math.min(1,me*9);h.y=fr(h.y,_s,T),h.shiftX=(h.shiftX??0)*(1-T),h.shiftY=(h.shiftY??0)*(1-T),Math.abs(h.y-_s)+h.shiftX+h.shiftY<.001&&(delete h.y,delete h.shiftX,delete h.shiftY)}let P=h.x<-2&&$e>.74&&Math.abs(h.z)<3.63?"books":h.x>2&&$e<-.74&&Math.abs(h.z)<3.63?"thanks":h.z>1.8&&at<-.75&&Math.abs(h.x)<5.4?"ledger":"hall";F(P),Math.abs(h.fov-63)>.02&&(h.fov=fr(h.fov,63,Math.min(1,me*5)))}}function le(k){if(!_||document.hidden||(b=requestAnimationFrame(le),!x&&!M&&!S&&!N.size&&E<0&&k-v<(o.matches?300:40)))return;let me=v?dr((k-v)*.001,0,.065):0;if(v=k,o.matches||(A+=me),ae(k,me),!_)return;if(p===null&&!M){let Ae=hn.findIndex(U=>Math.hypot(U.x-h.x,U.z-h.z)<(U.id==="loop"?2.55:2.08)&&(h.x-U.x)*Math.sin(h.yaw)+(h.z-U.z)*Math.cos(h.yaw)>.6);i.useDetail(Ae)}let Se=M?dr((k-M.since)/M.duration*3-2,0,1):1;n.render(h,A,p,Se),Fe(),x=!1}function ge(){cancelAnimationFrame(b),v=0,x=!0,_&&!document.hidden&&(b=requestAnimationFrame(le))}document.addEventListener("visibilitychange",()=>{z(),ge()},{signal:l});function de(){_&&(n.resize(),i.resize(),M=null,d&&(h=_u(f,s.aspect)),p!==null&&(h=yo(p,s.aspect,m,w)),x=!0)}window.addEventListener("resize",de,{signal:l});let ve=()=>{_=!1,z(),cancelAnimationFrame(b)};return{tour:ie,portal:K,inspect:Me,leave:qe,magnify:Le,resetView:xe,pause:ve,resume(){_=!0,de(),ge(),e.focus({preventScroll:!0})},dispose(){ve(),a.abort()}}}function Ef(n,e){if(e===kh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===lo||e===Ia){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===lo)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function em(n){let e=new Map,t=new Map,i=n.clone();return tm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function tm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)tm(n.children[i],e.children[i],t)}var vo=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new vu(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vu(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ms.extractUrlBase(e);o=ms.resolveURL(c,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new to(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===om){try{o[pt.KHR_BINARY_GLTF]=new Zf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new td(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:o[h]=new Lf;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Kf(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[h]=new Jf;break;case pt.KHR_MESH_QUANTIZATION:o[h]=new $f;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Gv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Yt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},If=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Rn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zn(u),c.distance=h;break;case"spot":c=new Ma(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Lf=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,i){let s=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(r,r)}return Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ct)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Rn),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Rn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ct)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},qf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},vu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Yf=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let y=new tt,g=new D,m=new Xn,w=new D(1,1,1),M=new Ls(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&w.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,y.compose(g,m,w));let _=null;for(let b in l)if(b==="_COLOR_0"){let v=l[b];M.instanceColor=new ls(v.array,v.itemSize,v.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(_===null){let A=M.geometry;_=new _t,_.name=A.name;for(let x in A.attributes)_.setAttribute(x,A.attributes[x]);for(let x in A.morphAttributes)_.morphAttributes[x]=A.morphAttributes[x];A.index!==null&&_.setIndex(A.index),_.morphTargetsRelative=A.morphTargetsRelative;for(let x of A.groups)_.addGroup(x.start,x.count,x.materialIndex);A.boundingBox!==null&&(_.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(_.boundingSphere=A.boundingSphere.clone()),_.drawRange.start=A.drawRange.start,_.drawRange.count=A.drawRange.count,_.userData=Object.assign({},A.userData),M.geometry=_}let v=l[b];_.setAttribute(b,new ls(v.array,v.itemSize,v.normalized))}Ut.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},om="glTF",za=12,nm={JSON:1313821514,BIN:5130562},Zf=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===nm.JSON){let c=new Uint8Array(e,za+o,a);this.content=i.decode(c)}else if(l===nm.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Qf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Qf[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=bo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}h(d)},a,c,Rn,f)})})}},Jf=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$f=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Mu=class extends zi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*c,y=p-c,g=-2*d+3*f,m=d-f,w=1-g,M=m-f+h;for(let _=0;_!==a;_++){let b=o[y+_+a],v=o[y+_+l]*u,A=o[p+_+a],x=o[p+_]*u;r[_]=w*b+M*v+g*A+m*x}return r}},Wv=new Xn,jf=class extends Mu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Wv.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},im={9728:kt,9729:Ot,9984:mc,9985:ro,9986:cr,9987:yi},sm={33071:ii,33648:Vr,10497:Ni},Rf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xv={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Zs},Cf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),n.DefaultMaterial}function pr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function qi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qv(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Yv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zv(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pf(t.attributes):e=n.indices+":"+Pf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Pf(n.targets[i]);return e}function Pf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ed(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Jv=new tt,td=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ir(this.options.manager):this.textureLoader=new Sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return pr(r,a,s),qi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Rf[s.type],a=bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Xt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Rf[s.type],c=bo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==h){let m=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(w);M||(y=new c(a,m*d,s.count*d/u),M=new js(y,d/u),t.cache.add(w,M)),g=new Ps(M,l,f%d/u,p)}else a===null?y=new c(s.count*l):y=new c(a,f,s.count*l),g=new Xt(y,l,p);if(s.sparse!==void 0){let m=Rf.SCALAR,w=bo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new w(o[1],M,s.sparse.count*m),v=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new Xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,x=b.length;A<x;A++){let S=b[A];if(g.setX(S,v[A*l]),l>=2&&g.setY(S,v[A*l+1]),l>=3&&g.setZ(S,v[A*l+2]),l>=4&&g.setW(S,v[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=im[f.magFilter]||Ot,u.minFilter=im[f.minFilter]||yi,u.wrapS=sm[f.wrapS]||Ni,u.wrapT=sm[f.wrapT]||Ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Ot,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let g=new qt(y);g.needsUpdate=!0,f(g)}),t.load(ms.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),qi(h,o),h.userData.mimeType=o.mimeType||Kv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Fi,Cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new $r,Cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Qt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let h=s[pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Rn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let u=r.alphaMode||Cf.OPAQUE;if(u===Cf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Cf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let h=r.emissiveFactor;a.emissive=new ze().setRGB(h[0],h[1],h[2],Rn)}return r.emissiveTexture!==void 0&&o!==zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&pr(s,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return rm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Zv(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=rm(new _t,c,t),c.mode===li.TRIANGLE_STRIP?f=f.then(d=>Ef(d,Ia)):c.mode===li.TRIANGLE_FAN&&(f=f.then(d=>Ef(d,lo))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?kv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],g=o[d],m,w=c[d];if(g.mode===li.TRIANGLES||g.mode===li.TRIANGLE_STRIP||g.mode===li.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&_?new Qo(y,w):new wt(y,w),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===li.LINES)m=new ta(y,w);else if(g.mode===li.LINE_STRIP)m=new er(y,w);else if(g.mode===li.LINE_LOOP)m=new na(y,w);else if(g.mode===li.POINTS)m=new gi(y,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Yv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),qi(m,r),g.extensions&&pr(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&pr(s,h[0],r),h[0];let f=new Wn;r.extensions&&pr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Gt(co.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Hi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),qi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new tt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ea(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],y=d.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,w=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",w)),c.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],y=h[3],g=h[4],m=[];for(let M=0,_=f.length;M<_;M++){let b=f[M],v=d[M],A=p[M],x=y[M],S=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=i._createAnimationTracks(b,v,A,x,S);if(E)for(let I=0;I<E.length;I++)m.push(E[I])}let w=new ba(r,void 0,m);return qi(w,s),w})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Jv)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Zr:c.length>1?u=new Wn:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&pr(i,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Wn;i.name&&(r.name=s.createUniqueName(i.name)),qi(r,i),i.extensions&&pr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(em(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Cn||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Bs[r.path]===Bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Bs[r.path]){case Bs.weights:u=hs;break;case Bs.rotation:u=fs;break;case Bs.translation:case Bs.scale:u=Ns;break;default:switch(i.itemSize){case 1:u=hs;break;case 2:case 3:default:u=Ns;break}break}let h=s.interpolation!==void 0?Xv[s.interpolation]:Ks,f=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let y=new u(l[d]+"."+Bs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ed(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fs?jf:Mu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $v(n,e,t){let i=e.attributes,s=new kn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=ed(bo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=ed(bo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Ln;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function rm(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Qf[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ut.workingColorSpace!==Rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),qi(n,e),$v(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qv(n,e.targets,t):n})}function jv(n,e,t,i,s){let r=Q(e),o=t?1.06:.65;n.shadow(r,0,.032,0,o*3.8,o*3.8);let a=Q(r,0,.016,0);a.scale.set(o*2.04,1.245,o*2.04),n.fittings.plinth.push(a),n.disk(r,n.ink,0,1.132,0,o*.878,.018),n.ring(r,n.gold,0,1.141,0,o*.874,.01,!0);let l=String(s+1).padStart(2,"0"),c=Q(r,0,.698,o*.819);c.rotation.x=-.17;let u=t?1.25:.899,h=u/3.6;n.soft(c,n.gold,0,0,0,u+.03,h+.034,.069,.024),n.plane(c,Ft(mu(i,"馆藏  ·  "+l,3.6)),0,0,.038,u,h);for(let f of[-1,1])n.rod(r,n.brass,ce(f*u*.33,.699,o*.765),ce(f*u*.33,.964,o*.565),.022),n.ball(c,n.gold,f*u*.456,0,.042,.014);n.shadow(r,0,1.143,0,o*1.45,o*1.32)}function Qv(n,e){for(let t=0;t<2;t++){let i=Q(e,0,1,-.36);i.rotation.x=.32+t*.46,n.ring(i,n.brass,0,0,0,1.22+t*.12,.012);for(let s=0;s<12;s++){let r=s*st/12,o=Q(i,Math.cos(r)*(1.22+t*.12),Math.sin(r)*(1.22+t*.12),0),a=s%3?.026:.048;n.ball(o,n.light,0,0,0,a,a*1.34,a),s%3===0&&n.glow(o,0,0,0,.46)}n.batch(i),n.moves.push(s=>{i.rotation.y=.18*Math.sin(s*.31+t*re),i.rotation.z=s*.075*(t?1:-1)})}for(let t=0;t<16;t++){let i=st*t/16;n.glow(e,.52*Math.cos(i),.18,.37*Math.sin(i),.69).scale.set(.14,.5+Math.sin(t)*.2,1)}}var Mo=["book","award","firefall","rice","oven","flowers","plinth","volume","bindings","lantern"],eM=[{size:1.92,yaw:-re/2},{size:1.44,yaw:0},{size:1.12,yaw:-re/2},{size:.99,yaw:-re/2},{size:1.18,yaw:-re/2+.24}];function nd(n){n.removeFromParent(),n.geometry.dispose();for(let e of new Set([n.material.map,n.material.metalnessMap,n.material.roughnessMap,n.material.normalMap]))e?.dispose(),typeof ImageBitmap<"u"&&e?.image instanceof ImageBitmap&&e.image.close();n.material.dispose()}function tM(n,e){let t=n.clone();return t.onBeforeCompile=i=>{i.uniforms.leatherTone={value:e},i.fragmentShader=`uniform vec3 leatherTone;
`+i.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","vec3 dyed = diffuseColor.rgb;","float mask = smoothstep(.27,.65, (dyed.r - max(1.95*dyed.g,1.08*dyed.b))/max(.02,dyed.r));","diffuseColor.rgb = mix(dyed,leatherTone*(.23+dyed.r*1.48)+vec3(dyed.g*.17),mask);"].join(`
`))},t}function nM(n,e){let t=Q(e,0,0,0,.24),i=new _n({color:3171700,transparent:!0,opacity:.46,metalness:.32,roughness:.22,clearcoat:.78,depthWrite:!1,side:Nt});n.soft(t,i,-.057,.291,.114,.504,.319,.013,.006);for(let r of[-1,1])n.box(t,n.ink,-.057+r*.253,.291,.11,.012,.333,.015),n.box(t,n.ink,-.057,.291+r*.163,.11,.514,.01,.015);let s=new zt({color:16380878,opacity:.38,transparent:!0,depthWrite:!1});for(let r of[0,1])n.box(t,s,-.188+r*.058,.291,.124,r?.01:.041,.34,.002).rotation.z=-.43;for(let r of[-.26,.25])for(let o of[-.318,.024])n.shadow(t,r,-.003,o,.238,.18)}function am(n,e,t,i){let s=[],r=[],o=!1,a=0,l=0,c=0,u=-1,h=new vo,f=new Map,d=new Map,p=new Set,y=new Set;function g(){o||(t.hidden=l===Mo.length&&!a&&!c,t.textContent=c?"有 "+c+" 件展品未载入，刷新可重试":l<Mo.length?"展品就位  "+l+" / "+Mo.length:a?"正在载入精细模型…":"")}hn.forEach((b,v)=>{let A=-Math.sign(b.x)*.44,x=Q(n.fixed,b.x,0,b.z,A);jv(n,x,v===0,b.name,v);let S=Q(n.scene,b.x,1.147,b.z,A),E=Q(S);v===0&&(Qv(n,S),E.rotation.x=.89,n.moves.push(I=>{E.position.y=.93+Math.sin(I*.93)*.049})),b.id==="blooper-files"&&nM(n,E),s.push(S),r.push(E),n.hit(x,{kind:"work",i:v},0,v===0?1.47:1.2,0,b.r*1.55,v===0?2.9:2.4,b.r*1.52)});for(let b of[-1,1])for(let v of[-7.15,-3.72,3.72,7.15]){let A=Math.abs(v)>6?2.14:1.55,x=b*(A>2?5.62:6.23);n.shadow(n.scene,x,.02,v,1.7,1.36);let S=Q(n.scene,x,.016,v,-re/2-b*.76+v*.14);S.scale.setScalar(A),n.fittings.flowers.push(S)}async function m(b,v){let A="./media/museum/"+Mo[b]+"-"+(v?"near":"hall")+".glb?v="+e,S=(await h.loadAsync(A)).scene.children[0];if(!S?.isMesh)throw new Error("Missing Tripo mesh");if(!S.material.map||!S.material.metalnessMap||!S.material.normalMap)throw nd(S),new Error("Missing Tripo material");if(o){nd(S);return}S.material.envMapIntensity=b===1?1.34:1.02,Mo[b]==="rice"&&(S.material.color.setScalar(.76),S.material.envMapIntensity=.62),S.material.map.anisotropy=4,S.material.normalScale.setScalar(.82),S.castShadow=S.receiveShadow=!0;let E=Mo[b];S.geometry.computeBoundingBox();let I=S.geometry.boundingBox;if(S.geometry.translate(-(I.min.x+I.max.x)*.5,b===0?-(I.min.y+I.max.y)*.5:-I.min.y,-(I.min.z+I.max.z)*.5),S.position.set(0,0,0),E in n.fittings){let L=n.fittings[E];E==="lantern"&&(S.material.emissiveMap=S.material.map,S.material.emissive.set(16760176),S.material.emissiveIntensity=1.26);for(let N of L){let C=S.clone();E==="volume"&&(C.material=tM(S.material,N.userData.leather)),N.add(C)}E==="volume"&&S.material.dispose()}else{let{size:L,yaw:N}=eM[b];if(S.rotation.y=N,S.scale.setScalar(L),r[b].add(S),v)for(d.set(b,S),S.visible=u===b,f.has(b)&&(f.get(b).visible=!S.visible);d.size>2;){let C=Array.from(d.keys()).find(F=>F!==u);nd(d.get(C)),d.delete(C)}else f.set(b,S),S.visible=u!==b||!d.has(b)}v||l++,i()}async function w(b,v){try{await m(b,v)}catch{await new Promise(A=>setTimeout(A,480)),o||await m(b,v)}}async function M(b){for(let v of b){if(o)return;try{await w(v,!1)}catch{c++}g()}}g(),M([6,0,2,3,8]),M([1,9,7,5,4]);function _(b){if(!(o||u===b)){u=b;for(let[v,A]of f)A.visible=v!==u||!d.has(v);for(let[v,A]of d)A.visible=u===v;b<0||d.has(b)||p.has(b)||y.has(b)||(p.add(b),a++,g(),w(b,!0).catch(()=>{y.add(b)}).finally(()=>{a--,p.delete(b),g()}))}}return n.stop.push(()=>{o=!0}),{objects:s,useDetail:_}}function lm(n,e){let t=Q(n.fixed,e?-7.18:7.18,0,0,e?re/2:-re/2),i=e?"月记书柜":"感谢陈列柜",s=rt(1024,512),r=s.createLinearGradient(0,0,0,512);r.addColorStop(0,"#845432"),r.addColorStop(.1,"#273a40"),r.addColorStop(.57,"#183443"),r.addColorStop(1,"#482832"),s.fillStyle=r,s.fillRect(0,0,1024,512);for(let o=0;o<14;o++)for(let a=0;a<7;a++)Pn(s,o*78,a*78,34,"#ffc07144",8);n.plane(t,Ft(ot(s)),0,1.96,.081,6.35,2.79),n.box(t,n.walnut,0,.34,.298,6.78,.68,.7),n.box(t,n.walnut,0,3.69,.313,6.88,.74,.72);for(let o=0;o<7;o++){let a=(o-3)*.89;n.box(t,n.wood,a,.372,.676,.858,.435,.067),n.box(t,n.walnut,a,.372,.712,.757,.347,.047),n.box(t,n.brass,a,.379,.737,.206,.066,.032),n.ball(t,n.gold,a,.38,.776,.046,.039,.05),n.box(t,n.gold,a,3.75,.692,.107,.107,.039).rotation.z=re/4}for(let o of[.08,.638,3.324,4.01,4.15])n.box(t,n.wood,0,o,.4,6.89,.092,.9),n.box(t,n.brass,0,o+.032,.859,6.87,.024,.033);for(let o of[-1,1]){n.box(t,n.walnut,o*3.21,2,.365,.26,4,.76);for(let a of[3.135,3.285])n.box(t,n.brass,o*a,1.98,.767,.024,3.968,.032);n.box(t,n.wood,o*3.2,2,.759,.07,3.125,.05);for(let a of[.61,3.4,3.79])n.box(t,n.gold,o*3.21,a,.799,.23,.23,.047).rotation.z=re/4;for(let a of[3.59,3.87])n.box(t,n.brass,o*2.12,a,.684,1.9,.011,.018);n.ball(t,n.white,o*2.82,3.703,.747,.107),n.glow(t,o*2.82,3.703,.82,.96)}return n.soft(t,n.gold,0,3.716,.72,2.88,.564,.14),n.plane(t,Ft(mu(i)),0,3.716,.797,2.83,.534),n.box(t,n.light,0,3.251,.39,5.95,.023,.059),n.hit(t,{kind:e?"books":"thanks"},0,2,.025,6.5,3.94,.055),t}var iM=["一","二","三","四","五","六","七","八","九","十","十一","十二"];function sM(n){let e=rt(512,720),t=Number(n.month.slice(5));return e.shadowColor="#2b100a",e.shadowBlur=10,e.shadowOffsetY=3,e.fillStyle="#ffde8e",e.textAlign="center",e.font="55px "+Mn,e.fillText(n.month.slice(0,4),275,133),e.font="105px "+$t,e.fillStyle="#fff4cf",e.fillText(iM[t-1]+"月",275,261),Pn(e,275,419,109,"#f7c676",t%2?12:10),e.font="46px "+Mn,e.fillStyle="#fff0ba",e.fillText(n.count+" 篇日记",275,620),ot(e)}function cm(n,e){let t=lm(n,!0),i=lm(n,!1),s=X0(e.diaries);for(let b of[.704,2.653])for(let v=0;v<4;v++){let A=Q(t,(v-1.5)*1.512,b,.377);A.scale.set(1.542,(b>2.1?1.5:1.227)*(v%2?.96:1),2.69),n.fittings.bindings.push(A)}for(let b of[1.2,2.6])n.box(t,n.wood,0,b,.426,6.19,.089,.78),n.box(t,n.brass,0,b,.828,6.21,.029,.022),n.box(t,n.light,0,b-.048,.583,5.92,.012,.069);for(let b of[-1,1]){let v=Q(t,b*2.71,1.254,.456,-re/2-b*.28);v.scale.setScalar(.87),n.fittings.flowers.push(v),n.shadow(t,b*2.71,1.251,.456,.56,.48)}for(let b of[.877,2.038])n.box(i,n.wood,0,b,.427,6.17,.091,.763),n.box(i,n.brass,0,b,.81,6.16,.026,.021),n.box(i,n.light,0,b-.047,.6,6,.013,.02);let r=[10892074,9846812,1337180,3168821,3167605,6830944,7419172,1594201,8080158,9721114,1591142,9970740],o=0,a=0,l=!1,c=Array.from({length:Sf},(b,v)=>{let A=Q(n.scene);A.rotation.y=re/2;let x=Ft(ot(rt(1,1)),!0),S=Q(A,0,-.53,0,-re/2);S.scale.set(1.016,1.083,.973);let E=new ze;return S.userData.leather=E,n.fittings.volume.push(S),n.plane(A,x,.024,0,.127,.623,.898),n.shadow(A,0,-.537,0,.986,.44),n.hit(A,{kind:"month",i:v},0,0,0,.75,1.073,.32),{g:A,mat:x,leather:E}}),u=Array.from({length:Mf},(b,v)=>{let A=Q(n.scene);A.rotation.y=-re/2,n.box(A,n.brass,0,0,0,.737,.836,.053),n.box(A,n.ivory,0,0,.03,.712,.81,.015);let x=rt(420,493),S=Ft(ot(x));return n.plane(A,S,0,0,.04,.683,.8),n.hit(A,{kind:"photo",i:v},0,0,0,.76,.88,.13),{g:A,mat:S,ctx:x}}),h=()=>l?3:Sf,f=()=>Math.max(1,Math.ceil(s.length/h())),d=()=>l?6:Mf,p=()=>Math.max(1,Math.ceil(e.supporters.length/d())),y=0;n.stop.push(()=>{y++});function g(){let b=Math.min(h(),s.length-o*h());c.forEach(({g:v,mat:A,leather:x},S)=>{let E=s[o*h()+S];if(v.visible=!!E&&S<b,!v.visible)return;x.set(r[Number(E.month.slice(5))-1]);let I=(S-(b-1)*.5)*Math.min(l?.885:1.134,(l?3.05:4.75)/b);v.position.set(-6.706,1.78,-I),A.map?.dispose(),A.map=sM(E)})}function m(){let b=++y,v=d(),A=v/2;u.forEach(({g:x,mat:S,ctx:E},I)=>{let L=a*v+I,N=e.supporters[L];if(x.visible=!!N&&I<v,!x.visible)return;x.position.set(6.64,2.53-Math.floor(I/A)*1.16,(I%A-(A-1)*.5)*(l?.9:.93)),x.rotation.set(-.1,-re/2,0,"YXZ"),E.fillStyle="#fcf3d9",E.fillRect(0,0,420,493),Pn(E,210,222,74,"#d99a55"),E.font="32px "+Mn,E.textAlign="center",E.fillStyle="#2d2423",E.fillText(N.name,210,475,390),S.map.needsUpdate=!0;let C=q0(N.thumb||N.photo);if(!C)return;let F=new Image;F.decoding="async",F.onload=()=>{y===b&&(E.drawImage(F,6,3,408,447),S.map.needsUpdate=!0)},F.src=C})}function w(b){let v=a*d(),A=o*h();l=b,a=Math.floor(v/d()),o=Math.floor(A/h()),g(),m()}let M=null,_=matchMedia("(prefers-reduced-motion: reduce)");return n.moves.push(()=>{function b(v,A){return _.matches?A:v+(A-v)*.24}c.forEach(({g:v},A)=>{v.position.x=b(v.position.x,-6.706+(M?.kind==="month"&&M.i===A?.145:0))}),u.forEach(({g:v},A)=>{v.position.x=b(v.position.x,6.64-(M?.kind==="photo"&&M.i===A?.123:0))})}),{all:s,reflow:w,highlight(b){M=b},page:b=>b?o:a,pages:b=>b?f():p(),turn(b,v){b?(o=(o+v+f())%f(),g()):(a=(a+v+p())%p(),m())},atPhoto(b){return a*d()+b},atBook(b){return s[o*h()+b]},narrow:()=>l}}var Yi="#ffc16d",zs="#47edc8",on="#96b3bc",ci="#edf6ed",um="#f38779",Su=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),id=n=>n>=1e8?(n/1e8).toFixed(2)+" 亿":n>=1e4?(n/1e4).toFixed(1)+" 万":String(n),rM=n=>["gpt","glm","swe"].includes(n)?n.toUpperCase():n.charAt(0).toUpperCase()+n.slice(1),Va=[0,30,7];function hm(n,e){let t=[...n.byDay].sort((i,s)=>i.date.localeCompare(s.date));return e>0?t.slice(-e):t}function oM(n,e,t,i){let s=n.canvas.width,r=n.canvas.height,o=(x,S,E,I,L)=>{n.fillStyle=L,n.fillRect(x,S,E,I)},a=(x,S,E,I,L=ci,N="left",C=Mn,F=2200)=>{n.fillStyle=L,n.textAlign=N,n.font=I+"px "+C,n.fillText(x,S,E,F)},l=(x,S,E)=>o(x,S,E-x,2,"#21414e");if(o(0,0,s,r,"#081925"),!e){a("暂无公开账单",s/2,r/2,56,ci,"center");return}let c=hm(e,t),u=c.at(-1),h=c[i]??u,{totals:f}=e;o(0,0,s,109,"#102d37"),o(0,0,12,109,zs);for(let x=0;x<4;x++)o(54+x*18,78-x*11,10,12+x*11,Yi);a("算力账单",148,77,59,ci,"left",$t),a("按 API 标价折算  ·  含估算  ·  非订阅实付",483,71,36,Yi),a("更新至  "+e.generatedAt.slice(0,10),s-46,70,36,on,"right"),[["累计折算费用",Su(f.costUsd),Yi],["累计 Token",id(f.totalTokens),zs],["模型调用",f.calls.toLocaleString("en-US"),ci],["累计回复",f.totalReplies.toLocaleString("en-US"),ci]].forEach(([x,S,E],I)=>{let L=52+I*575;a(x,L,172,36,on),a(S,L,256,72,E,"left",$t,518),I!==0&&o(L-44,142,2,124,"#224853")}),l(0,297,s),o(1563,297,2,635,"#244654"),a("每日折算费用",55,367,42,ci,"left",$t),a(c.length+" 天",372,367,34,on),h&&(a(h.date.slice(5).replace("-","/")+(h.estimated?" 估算":""),920,365,32,on,"right"),a(Su(h.totalCostUsd),1184,365,37,zs,"right",$t),a(id(h.totalTokens)+" Token",1505,365,32,Yi,"right"));let p=153,y=1495,g=429,m=706,w=Math.max(10,Math.ceil(Math.max(0,...c.map(x=>x.totalCostUsd))/40)*40),M=Math.max(1,...c.map(x=>x.totalTokens)),_=x=>p+(x+.5)*(y-p)/c.length,b=x=>m-(m-g)*x.totalCostUsd/w;for(let x=0;x<=4;x++){let S=g+x*(m-g)/4;l(p,S,y),a("$"+Math.round(w*(1-x/4)),p-17,S+10,27,on,"right")}if(c.length){let x=(y-p)/c.length,S=new Path2D;c.forEach((L,N)=>{let C=N===0||c[N-1].totalCostUsd<=L.totalCostUsd,F=80*L.totalTokens/M;o(_(N)-x*.32,834-F,x*.64,F,N===i?Yi:C?zs:um),N===0?S.moveTo(_(N),b(L)):S.lineTo(_(N),b(L)),(N%Math.ceil(c.length/7)===0||N===c.length-1&&N%Math.ceil(c.length/7)>Math.ceil(c.length/7)*.7)&&a(L.date.slice(5).replace("-","/"),_(N),887,29,on,"center")}),a("Token",p-17,820,27,on,"right"),n.strokeStyle=zs,n.lineWidth=5,n.lineJoin="round",n.stroke(S),S.lineTo(_(c.length-1),m),S.lineTo(_(0),m),S.closePath();let E=n.createLinearGradient(0,g,0,m);E.addColorStop(0,"#36e6bb74"),E.addColorStop(1,"#36e6bb08"),n.fillStyle=E,n.fill(S);let I=i>=0&&i<c.length?i:c.length-1;o(_(I)-1,g,2,834-g,"#f9df8588"),n.fillStyle=Yi,n.beginPath(),n.arc(_(I),b(c[I]),8,0,Math.PI*2),n.fill()}else a("暂无按日明细",p,548,42,on);a("模型费用占比",1620,367,41,ci,"left",$t),a("累计",s-52,365,32,on,"right");let v=[...e.byModel].sort((x,S)=>S.sharePct-x.sharePct);v.slice(0,6).forEach((x,S)=>{let E=449+S*77;a(rM(x.family),1622,E,36,ci,"left",Mn,157),o(1819,E-27,250,18,"#183944"),o(1819,E-27,250*x.sharePct/Math.max(1,v[0].sharePct),18,[Yi,zs,"#80c6ff","#c7a5f9",um,"#76aba9"][S]),a(x.sharePct.toFixed(2)+"%",s-52,E,36,ci,"right",$t)}),o(0,933,s,r-933,"#102d37"),[...e.byScope].sort((x,S)=>S.costUsd-x.costUsd).slice(0,3).forEach((x,S)=>{let E=52+S*751;a(x.label,E,996,36,on,"left",Mn,380),a(Su(x.costUsd),E+657,996,40,Yi,"right",$t),S>0&&o(E-52,954,2,52,"#305260")})}function aM(n,e,t){let i=hm(e,t),s=e.totals;n.save(),n.translate(772,0),n.fillStyle="#06141b",n.fillRect(-65,0,890,1024),n.fillStyle="#13343c",n.fillRect(0,0,760,1024),n.fillStyle="#0a1f28",n.fillRect(3,99,754,922);let r=(a,l,c,u,h,f="left",d=Mn)=>{n.fillStyle=h,n.font=u+"px "+d,n.textAlign=f,n.fillText(a,l,c)};r("算力账单",33,69,53,ci,"left",$t),r("更新至 "+e.generatedAt.slice(0,10),724,62,32,on,"right"),r("累计费用 · 按 API 标价折算",35,167,36,Yi),r(Su(s.costUsd),32,276,100,Yi,"left",$t),r("含估算，非订阅实付",33,336,34,on),r("累计 Token",35,425,32,on),r("模型调用",413,425,32,on),r(id(s.totalTokens),34,494,57,zs,"left",$t),r(s.calls.toLocaleString("en-US"),413,494,57,ci,"left",$t),r("每日折算费用",35,594,40,ci,"left",$t),r(i.length+" 天",718,594,34,on,"right");let o=Math.max(1,...i.map(a=>a.totalCostUsd));for(let a=0;a<4;a++){let l=656+a*86;n.fillStyle="#25505a",n.fillRect(132,l,586,2),r("$"+Math.round(o*(1-a/3)),118,l+11,29,on,"right")}i.length&&(n.lineWidth=5,n.strokeStyle=zs,n.lineJoin="round",n.beginPath(),i.forEach((a,l)=>{let c=135+l*581/Math.max(1,i.length-1),u=914-a.totalCostUsd/o*258;l?n.lineTo(c,u):n.moveTo(c,u)}),n.stroke(),r(i[0].date.slice(5),134,977,32,on),r(i[i.length-1].date.slice(5),719,977,32,on,"right")),n.restore()}function fm(n,e,t){let i=Q(n.fixed,0,0,9.38,re),s=rt(2304,1024),r=Ft(ot(s));n.soft(i,n.walnut,0,2.36,.054,9.94,4.52,.246,.133),n.soft(i,n.brass,0,2.36,.135,9.7,4.41,.15,.07),n.box(i,n.ink,0,2.36,.22,9.62,4.35,.14),n.plane(i,r,0,2.36,.304,9.36,4.16),n.hit(i,{kind:"ledger"},0,2.36,.31,9.58,4.42,.13);for(let c of[-1,1]){for(let u=0;u<5;u++){let h=c*(5.67+u*.28);n.box(i,n.walnut,h,2.43,.145,.11,4.61,.36),n.box(i,n.brass,h,2.43,.344,.027,4.61,.034)}for(let u=0;u<3;u++)n.box(i,n.light,c*(5.67+u*.56),1.53+u*.2,.381,.043,1.68,.033)}let o=0,a=-1,l=()=>{oM(s,e,Va[o],a),t&&e&&aM(s,e,Va[o]),r.map.needsUpdate=!0};return l(),{updateLedger(c){e=c,a=-1,l()},range:()=>Va[o],reflow(c){t=c,a=-1,l()},setRange(c){o=Math.max(0,Va.indexOf(c)),a=-1,l()},inspect(c){if(!e||t)return;let u=Math.min(Va[o]||1/0,e.byDay.length),h=c===null?-1:Math.max(0,Math.min(u-1,Math.floor((c*2304-153)/1342*u)));a!==h&&(a=h,l())}}}var Tu={hall:"藏品大厅",books:"月记书柜",thanks:"感谢陈列柜",ledger:"算力大屏"},lM={house:"M2 11 12 3l10 8M5 9v12h14V9M10 21v-8h4v8M17 6V3h2v5",hall:"M2 9 12 3l10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M3 21h18",books:"M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14",thanks:"M4 2h16v20H4z M7 5h10v10H7z M9 18.5h6 M8 12l2.5-3 2 2 2-2 2 2",ledger:"M2 4h20v13H2z M8 21h8m-4-4v4 M5 13l4-4 3 3 6-5",help:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.3 9a2.7 2.7 0 1 1 4.2 2.3C12.3 12 12 12.6 12 14m0 3v.1",desk:"M2 10h20v3H2z M4 13v8m16-8v8 M12 13v5h8 M15 15.5h2 M5 10V7l3-4 3 2-2 3-3-2",close:"M5 5l14 14M19 5 5 19",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",in:"M5 12h14m-7-7v14",out:"M5 12h14",reset:"M4 10a8 8 0 1 1 2 7M4 4v6h6",mark:"M12 1c.5 6 3 9 10 11-7 1-9.5 4-10 11-1-7-4-10-10-11C8 11 11 8 12 1ZM4 4l3 3m13-3-3 3m3 13-3-3M4 20l3-3"};function dm(n){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg"),i=document.createElementNS(e,"path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),i.setAttribute("d",lM[n]),t.append(i),t}function ft(n,e,t){let i=document.createElement(n);return i.className=e,t&&(i.textContent=t),i}function Vt(n,e,t,i,s=!1){let r=ft("button",n);return r.type="button",r.setAttribute("aria-label",e),r.title=e,i&&r.append(dm(i)),s||r.append(ft("span","",e)),r.addEventListener("click",t),r}function cM(n,e){let t=ft("div","gallery"),i=ft("div","gallery-loading");i.setAttribute("role","status");let s=ft("canvas","gallery-world");s.tabIndex=0,s.setAttribute("aria-label","第一人称展厅。WASD 行走，左右键转身，按 E 查看。也可以用下方的导览按钮。");let r=ft("div","gallery-stick");r.setAttribute("aria-hidden","true"),r.append(ft("i",""));let o=ft("header","gallery-header"),a=ft("div","gallery-brand"),l=ft("div","");l.append(ft("h2","","日记博物馆"),ft("span","","Claude 大小姐的日记本")),a.append(dm("mark"),l);let c=ft("dialog","gallery-guide");c.setAttribute("aria-label","参观指南");let u=Vt("gallery-bare","导览",()=>{Z.pause(),c.showModal()},"help"),h=Vt("gallery-bare gallery-desk","去书桌",()=>e.visit("desk"),"desk");if(o.append(a,u),e.apartmentAvailable){o.classList.add("with-apartment");let V=Vt("gallery-bare gallery-apartment","AI 娘公寓",()=>Z.portal(),"house");V.title="走进魔法传送门，去 AI 娘公寓",o.append(V)}o.append(h);let f=ft("nav","gallery-dock");f.setAttribute("aria-label","直达展区");let d=new Map;Object.keys(Tu).forEach(V=>{let xe=Vt("gallery-tab",Tu[V],()=>Z.tour(V),V);xe.dataset.station=V,d.set(V,xe),f.append(xe)});let y=ft("div","gallery-hint"),g=ft("div","gallery-keys");g.append(ft("kbd","","WASD")," 移动",ft("span","","·"),"拖动环视");let m=ft("div","gallery-aim"),w=ft("div","gallery-tools"),M=ft("aside","gallery-story");M.hidden=w.hidden=y.hidden=!0,t.append(s,m,o,r,f,w,y,g,M,c,i),n.append(t);let _="hall",b=null,v=()=>{let V=$0(s),{room:xe,camera:Le}=V,{objects:qe,useDetail:$}=am(xe,n.dataset.models||"",i,V.refresh),se=cm(xe,e);e.apartmentAvailable&&O0(xe,Le,"media/portal/door.webp?v="+(n.dataset.door||""));let ye=fm(xe,e.ledger,Le.aspect<.85);return se.reflow(Le.aspect<.85),xe.batch(),{scene:V,models:qe,cases:se,board:ye,useDetail:$}},{scene:A,models:x,cases:S,board:E,useDetail:I}=(()=>{try{return v()}catch(V){throw t.remove(),V}})();function L(V){_=V;for(let[xe,Le]of d)Le.setAttribute("aria-pressed",String(xe===_));if(w.replaceChildren(),w.hidden=_==="hall",t.dataset.station=_,V==="books"||V==="thanks"){let xe=V==="books",Le=S.pages(xe),qe=S.page(xe)+1;if(Le>1&&w.append(Vt("gallery-round","上一柜",()=>N(-1),"left",!0),ft("span","gallery-count",qe+" / "+Le),Vt("gallery-round","下一柜",()=>N(1),"right",!0)),xe){let $=S.all.length?"选一本月记":"暂时没有日记",se=Vt("gallery-action",$,()=>{Z.pause(),c.showModal(),c.querySelector(".month-choice")?.focus()},"books");se.disabled=!S.all.length,w.append(se)}else{let $=S.atPhoto(0);w.append(Vt("gallery-action","翻开相册",()=>e.visit("album",$),"thanks"))}}else if(V==="ledger"){let xe=E.range();for(let Le of[0,30,7]){let qe=Vt("gallery-action range",Le?Le+" 天":"全部",()=>{E.setRange(Le);for(let $ of Array.from(w.querySelectorAll(".range")))$.setAttribute("aria-pressed",String($===qe))});qe.setAttribute("aria-pressed",String(xe===Le)),w.append(qe)}w.append(Vt("gallery-action","账单明细",()=>e.visit("ledger"),"ledger"))}}function N(V){if(b!==null)Z.inspect((b+V+hn.length)%hn.length);else if(_==="books"||_==="thanks"){let xe=_==="books";S.turn(xe,V),L(_),e.announce("第 "+(S.page(xe)+1)+" 柜，共 "+S.pages(xe)+" 柜"),w.querySelector(V>0?"[aria-label=下一柜]":"[aria-label=上一柜]")?.focus({preventScroll:!0})}}function C(V){if(b=V,M.hidden=V===null,I(V??-1),t.classList.toggle("reading",V!==null),f.inert=V!==null,r.hidden=V!==null,M.replaceChildren(),V===null){s.focus({preventScroll:!0});return}let xe=hn[V],Le=k0(e.diaries,xe.id),qe=Vt("gallery-round gallery-close","收起藏品",()=>Z.leave(),"close",!0),$=ft("h3","",xe.name),se=ft("p","gallery-copy",xe.story),ye=ft("div","gallery-zoom");ye.append(Vt("gallery-round","重置视角",()=>Z.resetView(),"reset",!0),Vt("gallery-round","缩小藏品",()=>Z.magnify(1/1.2),"out",!0),Vt("gallery-round","放大藏品",()=>Z.magnify(1.2),"in",!0)),M.append(qe,ye,ft("div","gallery-number","馆藏  "+String(V+1).padStart(2,"0")+"   /   "+String(hn.length).padStart(2,"0")),$,ft("div","gallery-source","《"+xe.source+"》"),se);let Fe=ft("div","gallery-out");if(Le&&(Fe.append(Vt("gallery-link","读当天日记",()=>e.visit("entry",Le.date))),Le.bvid)){let De=ft("a","gallery-link","看原作 ↗");De.target="_blank",De.rel="noopener noreferrer",De.href="https://www.bilibili.com/video/"+Le.bvid+"/",Fe.append(De)}let Te=ft("div","gallery-step");Te.append(Vt("gallery-round","上一件",()=>N(-1),"left",!0),ft("span","","左右旋转 · 上下俯仰"),Vt("gallery-round","下一件",()=>N(1),"right",!0)),M.append(Fe,Te),e.announce(xe.name),qe.focus({preventScroll:!0})}function F(V){switch(V.kind){case"portal":return"走进传送门 · AI 娘公寓";case"work":return hn[V.i].name;case"photo":return"查看拍立得";case"month":return"翻开 "+S.atBook(V.i)?.title;case"books":case"thanks":case"ledger":return V.kind===_?V.kind==="ledger"?"查看账单明细":V.kind==="thanks"?"翻开相册":"选择月记":Tu[V.kind]}}function z(V,xe,Le){let qe=Math.abs(xe-s.clientWidth/2)<2&&Math.abs(Le-s.clientHeight/2)<2;S.highlight(qe?null:V);let $=!V||b!==null||_==="ledger"&&V.kind==="ledger"||qe&&V.kind!=="portal"&&(matchMedia("(pointer: coarse)").matches||_!=="hall"||V.kind!=="work"||V.i===0);if(m.classList.toggle("hot",!!V&&!$),$||!V){y.hidden=!0;return}let se=(qe?"E  ·  ":"")+F(V);y.textContent!==se&&(y.textContent=se),y.hidden=!1;let ye=y.offsetWidth/2+10;y.style.left=Math.max(ye,Math.min(s.clientWidth-ye,xe))+"px",y.style.top=Math.max(64,Math.min(s.clientHeight-125,Le+24))+"px"}function G(V){switch(V.kind){case"portal":Z.portal();break;case"work":Z.inspect(V.i);break;case"month":e.visit("month",S.atBook(V.i).date);break;case"photo":e.visit("photo",S.atPhoto(V.i));break;case"books":case"thanks":case"ledger":V.kind!==_?Z.tour(V.kind):_==="ledger"?e.visit("ledger"):_==="thanks"?e.visit("album",S.atPhoto(0)):w.querySelector(".gallery-action")?.click()}}let Z=Q0(A,s,r,{activate:G,enterApartment:e.apartmentAvailable?()=>e.visit("apartment"):void 0,inspect:C,turn:N,hover:z,useDetail:I,section(V){L(V),e.announce(Tu[V])},reset(V){x[V].rotation.y=-Math.sign(hn[V].x)*.44,A.refresh()},rotate(V,xe){x[V].rotation.y+=xe},chart:E.inspect,resize(){S.narrow()!==A.camera.aspect<.85&&(S.reflow(A.camera.aspect<.85),E.reflow(A.camera.aspect<.85),L(_))}}),W=ft("div","gallery-choices"),ie=ft("div","gallery-choices");function K(V){c.close(),Z.resume(),V()}hn.forEach((V,xe)=>W.append(Vt("gallery-link",V.name,()=>K(()=>Z.inspect(xe))))),S.all.forEach(V=>ie.append(Vt("gallery-link month-choice",V.title,()=>K(()=>e.visit("month",V.date)))));let Me=ft("div","gallery-choices");return Me.append(Vt("gallery-link","查看全部拍立得",()=>K(()=>e.visit("album"))),Vt("gallery-link","打开算力账单",()=>K(()=>e.visit("ledger")))),e.apartmentAvailable&&Me.append(Vt("gallery-link","走进传送门 · AI 娘公寓",()=>K(()=>Z.portal()),"house")),c.append(Vt("gallery-round gallery-close","关闭导览",()=>K(()=>{}),"close",!0),ft("h3","","参观指南"),ft("p","gallery-copy","用 WASD 或左下摇杆行走，拖动画面环视。点地面可走过去，点展品可近看。用数字 1–4 直达各区，左右方向键转身，E 查看，Esc 返回。近看时拖动或按方向键可旋转和俯仰，滚轮缩放，按 0 复位。"+(e.apartmentAvailable?"沿右边的过道走进发光的门，就能到 AI 娘公寓。":"")),ft("h4","","五件藏品"),W,ft("h4","","按月阅读"),ie,ft("h4","","公开记录"),Me),c.addEventListener("cancel",V=>{V.preventDefault(),K(()=>{})}),c.addEventListener("click",V=>{if(V.target===c){let xe=c.getBoundingClientRect();(V.clientX<xe.left||V.clientX>xe.right||V.clientY<xe.top||V.clientY>xe.bottom)&&K(()=>{})}}),L(_),{resume:Z.resume,pause:Z.pause,updateLedger:E.updateLedger,escape(){return c.open?(K(()=>{}),!0):Z.leave()},dispose(){Z.dispose(),A.dispose(),t.remove()}}}function So(n,e,t){let i=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:n.x+i*e+s*t,z:n.z-s*e+i*t}}function Un(n){let e=n.side,t=n.number,i=n.south-n.north,s=-e*Math.PI/2,r=(y,g,m=0)=>({x:e*y,z:n.north+g,yaw:m}),o=(y,g,m,w)=>({x:e*y,z:n.north+g,w:m,d:w}),a=11.279,l=r(a,.971,s),c=r(9.078,.536),u=r(10.49,i-.358,Math.PI),h=r(11.965,i-.677),f=o(10.781,i*.5+.281,2.882,i*.424),d=r(10.7,1.215),p=[];switch(t){case"101":h=r(11.987,3.789),p.push(o(11.763,i-.438,.584,.502));break;case"102":l=r(11.688,1.375),c=r(8.756,.536),p.push(o(10.313,.436,1.022,.65)),f=o(10.351,2.858,2.748,2.406),d=r(10.881,1.038);break;case"103":h=r(8.029,2.089),p.push(o(11.653,3.235,1.315,1.293),o(11.971,4.297,.79,.79)),f=o(10.318,2.864,2.41,2.007),d=r(11.174,1.941);break;case"104":l=r(a,i-.91,s),c=r(9.326,.536),u=r(11.611,.401),h=r(12.033,2.344),f=o(10.561,2.534,2.283,2.166),d=r(10.914,1.599);break;case"105":c=r(9.092,1.003),u=r(10.49,i-.404,Math.PI),f=o(10.524,2.317,2.643,1.494),d=r(10.32,1.033);break;case"106":l=r(11.688,1.389),c=r(9.215,.536),p.push(o(10.39,2.044,1.009,.748)),f=o(10.176,2.602,2.529,1.64),d=r(10.536,1.03);break;case"107":l=r(9.317,1.318),c=r(11.985,1.852,s),f=o(10.502,2.379,2.314,1.885),d=r(10.673,1.11);break;case"108":l=r(a,i-.914,s),c=r(10.479,.614),h=r(12.031,.832),u=r(7.897,1.239,Math.PI/2),f=o(10.457,2.236,3.15,1.412),d=r(10.889,1.199);break;case"109":h=r(11.948,i-.657),p.push(o(10.968,2.748,1.066,1.006)),f=o(10.95,2.532,2.314,1.644),d=r(10.945,1.876);break}return{bed:l,desk:c,plant:h,dresser:u,rug:f,focus:d,extra:p}}var To={rooms:[{id:"claude",name:"Claude",number:"101",wing:"west",color:"#c77b46"},{id:"deepseek",name:"DeepSeek",number:"102",wing:"west",color:"#506b92"},{id:"gpt",name:"GPT",number:"103",wing:"west",color:"#8f7f9c"},{id:"gemini",name:"Gemini",number:"104",wing:"west",color:"#8868ab"},{id:"qwen",name:"千问",number:"105",wing:"east",color:"#557bb0"},{id:"kimi",name:"Kimi",number:"106",wing:"east",color:"#76839e"},{id:"doubao",name:"豆包",number:"107",wing:"east",color:"#697eae"},{id:"grok",name:"Grok",number:"108",wing:"east",color:"#a26452"},{id:"glm",name:"GLM",number:"109",wing:"east",color:"#585447"}],rules:["单层九人合住，住户各有一间私房，房号不变；东西寝区从南端靠入口一侧向北依次编号。","南侧门厅进入中央公共客厅。两侧分别是西廊、东廊；各寝室门都向自己的走廊开。","北侧并排：西北是共用厨房，中间是朝北的窗边餐桌，东北是共用盥洗间。","首篇插画是公共客厅北侧偏西墙角的虚构广角镜头，朝南看向门厅；不在寝室拍摄。"],livingRoom:{reference:"assets/reference/ai-apartment-living-room.jpg",referenceDirection:"首篇镜头朝南：南门在远景中间略偏右，东侧是画面左边，西侧是画面右边。以后换视角按东、西、南方位推，不照搬画面左右。",fixtures:["南侧是深棕木质入户门和门垫；经门厅进公寓。门的位置和朝向不变。","东侧是一排大窗和绿布转角沙发，也是游戏区；靠南门的东窗边有一张小圆几。","西侧墙是高木书架；浅米色单人扶手椅和罩灯紧靠书架，从这里可以看见南门。","中央地毯上放木色椭圆矮桌，保留通往南门的走道。木地板、地毯、沙发、书架和矮桌的相对位置不变。"]}};var vi=13,nn=10.4,Fn=5.3,bi=7.4,Ga=5.72,Eu=8.54,gr=-5.48,wu=1.32,Au=2.2,Wa=[{z:1.19,width:6.2,clearWidth:6.59,bottom:.76,top:3.02,panes:8},{z:7.68,width:1.03,clearWidth:1.4,bottom:.83,top:2.91,panes:2}],fn=To.rooms.map((n,e)=>{let t=To.rooms.filter(a=>a.wing===n.wing).length,i=To.rooms.slice(0,e).filter(a=>a.wing===n.wing).length,s=2*nn/t,r=nn-s*i,o=r-s;return{...n,side:n.wing==="west"?-1:1,north:o,south:r,door:r-1.12,middle:(r+o)/2}}),Xa=fn.filter(n=>n.side<0),ka=fn.filter(n=>n.side>0),mm=n=>fn.find(e=>e.number===n),mr=(n,e)=>({x:n,z:e}),Sn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Zi=(n,e,t)=>n+(e-n)*t,wo=(n,e,t)=>mr(Zi(n.x,e.x,t),Zi(n.z,e.z,t)),In=(n,e,t)=>Math.min(t,Math.max(e,n)),Eo=(n,e)=>Math.atan2(n.x-e.x,n.z-e.z),Ki=n=>Math.atan2(Math.sin(n),Math.cos(n));function Vs(n,e,t,i,s,r,o,a=-.105){return{id:n,label:e,short:t,x:i,z:s,yaw:Eo(mr(i,s),mr(r,o)),pitch:a}}var hM=[Vs("living","公共客厅","客厅",-.89,-2.83,.27,2.48,-.14),Vs("entry","南侧门厅","门厅",.2,6.03,0,10.35,-.09),Vs("kitchen","共用厨房","厨房",-3.02,-6.02,-3.86,-9.97,-.14),Vs("dining","窗边餐桌","餐桌",.12,-5.96,-.06,-8.77,-.15),Vs("wash","共用盥洗间","盥洗间",3.36,-6.14,3.56,-9.9,-.12),Vs("west","西廊","西廊",-6.23,8.85,-6.67,-1.3,-.045),Vs("east","东廊","东廊",6.24,8.87,6.7,-1.25,-.045)],pm=[...hM,...fn.map(n=>{let{focus:e}=Un(n);return Vs(n.number,n.number+" · "+n.name,n.name,n.side*8.44,n.door,e.x,e.z,-.128)})],On=n=>pm.find(e=>e.id===n)??pm[0];function Mi(n){let e=Math.abs(n.x);return e>bi?(n.x<0?Xa:ka).find(t=>n.z<=t.south&&n.z>=t.north)?.number??"living":e>Fn?n.x<0?"west":"east":n.z<gr?n.x<-1.66?"kitchen":n.x>1.66?"wash":"dining":n.z>Eu||Math.abs(n.x)<2.32&&n.z>5.99?"entry":"living"}var Ro=[],gm=[];function xm(n,e,t,i){return{minX:n-t/2,maxX:n+t/2,minZ:e-i/2,maxZ:e+i/2}}function dt(n,e,t,i){gm.push(xm(n,e,t,i))}function rd(n,e,t,i){Ro.push(xm(n,e,t,i))}function Ha(n,e,t){rd(n,(e+t)/2,.16,t-e)}function _m(n,e,t){rd((e+t)/2,n,t-e,.16)}for(let n of[-1,1])Ha(n*Fn,-nn,Ga-Au/2),Ha(n*Fn,Ga+Au/2,nn),Ha(n*1.66,-nn,gr),_m(Eu,Math.min(n*1.28,n*Fn),Math.max(n*1.28,n*Fn)),dt(6.38*n,-9.49,1.03,1.05),dt(6.336*n,-nn+.184,1.8,.32),dt(6.34*n,9.88,1.2,.65);for(let[n,e]of[[-Fn,-4.26],[-2.63,-1.44],[1.44,2.61],[4.26,Fn]])_m(gr,n,e);for(let n of fn){let e=n.side;Ha(e*bi,n.north,n.door-wu/2),Ha(e*bi,n.door+wu/2,n.south),n.north>-nn+.1&&rd(e*(bi+vi)/2,n.north,vi-bi,.16),dt(e*(bi+.7),n.door+.54,1.4,.177);let{bed:t,desk:i,dresser:s,plant:r,extra:o}=Un(n),a=(c,u,h)=>{let f=Math.abs(Math.sin(c.yaw))>.5;dt(c.x,c.z,f?h:u,f?u:h)};a(t,1.442,2.323),a(i,1.887,.807);let l=So(i,0,.657);dt(l.x,l.z,.614,.614),a(s,1.838,n.number==="104"||n.number==="105"?.94:.605),dt(e*(vi-.29),n.middle+(n.south-n.north)*.056,.55,(n.south-n.north)*.432+.85),n.number==="105"&&dt(10.512,n.north+.173,1.3,.3),n.number==="107"&&dt(10.94,n.north+.17,1.61,.35),dt(r.x,r.z,.721,.721);for(let{x:c,z:u,w:h,d:f}of o)dt(c,u,h,f);n.number==="109"&&dt(o[0].x,o[0].z,2.102,.601)}for(let n of Wa)dt(Fn-.29,n.z,.55,n.clearWidth);dt(0,nn-.173,1.928,.326);dt(0,-nn+.29,3.02,.55);dt(0,1.52,2.33,1.16);dt(3.817,1.47,1.566,4.36);dt(2.76,.72,1.05,1.696);dt(-4.794,1.71,.92,4.94);dt(-2.97,2.53,1.46,1.5);dt(-3.86,3.39,1.04,1.04);dt(3.43,6.91,1.23,1.23);dt(2.77,7.78,.59,.58);dt(4.31,7.82,.91,.97);dt(4.106,-1.67,1.123,1.123);dt(-4.15,-1.36,.79,.74);dt(-3.19,7.97,2.88,.89);dt(2.051,-5.122,.95,.53);dt(1.704,9.657,1.123,.72);for(let n of[-1,1])dt(4.2*n,9.753,.764,.746);dt(-1.71,9.89,.73,.65);dt(-3.55,-9.94,3.44,.86);dt(-4.8,-8.17,.92,2.93);dt(-2.303,-8.83,1.057,1.28);dt(0,-8.34,2.1,1.19);for(let n of[-.57,.57])for(let e of[-9.16,-7.55])dt(n,e,.61,.6);dt(3.48,-9.89,3.4,.91);dt(4.86,-7.32,.64,1.97);dt(2.11,-8.81,.72,.74);var fM=(n,e)=>({minX:n.minX-e,minZ:n.minZ-e,maxX:n.maxX+e,maxZ:n.maxZ+e}),dM=.205,od=[...Ro,...gm].map(n=>fM(n,dM)),pM=(n,e)=>n.x>e.minX&&n.x<e.maxX&&n.z>e.minZ&&n.z<e.maxZ;function ys(n){return Number.isFinite(n.x)&&Number.isFinite(n.z)&&Math.abs(n.x)<=vi-.31&&Math.abs(n.z)<=nn-.31&&!od.some(e=>pM(n,e))}function ad(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=0,o=1;if(Math.abs(i)<1e-8){if(n.x<t.minX||n.x>t.maxX)return!1}else{let a=(t.minX-n.x)/i,l=(t.maxX-n.x)/i;if(r=Math.max(r,Math.min(a,l)),o=Math.min(o,Math.max(a,l)),r>o)return!1}if(Math.abs(s)<1e-8){if(n.z<t.minZ||n.z>t.maxZ)return!1}else{let a=(t.minZ-n.z)/s,l=(t.maxZ-n.z)/s;r=Math.max(r,Math.min(a,l)),o=Math.min(o,Math.max(a,l))}return r<=o}function Co(n,e){return!Ro.some(t=>ad(n,e,t))}function ym(n,e){return e.length>0&&Ro.some(t=>e.every(i=>ad(n,i,t)))}function Ao(n,e){return!od.some(t=>ad(n,e,t))}function bm(n,e,t){if(!Number.isFinite(e+t))return n;let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.067)),{x:s,z:r}=n;for(let o=0;o<i;o++){let a=s+e/i,l=r+t/i;ys(mr(a,r))&&(s=a),ys(mr(s,l))&&(r=l)}return{x:s,z:r}}var an=[];for(let n of od)for(let e of[n.minX-.095,n.maxX+.095])for(let t of[n.minZ-.095,n.maxZ+.095]){let i={x:e,z:t};ys(i)&&!an.some(s=>Sn(s,i)<.025)&&an.push(i)}for(let n of fn)for(let e of[-.74,0,.74])an.push(mr(n.side*(bi+e),n.door));for(let n of[-1,1])an.push(mr(n*6.31,Ga));var sd=new Map;function mM(n){return sd.has(n)||sd.set(n,an.flatMap((e,t)=>t!==n&&Ao(an[n],e)?[t]:[])),sd.get(n)}function vm(n,e){if(!ys(n)||!ys(e))return[];if(Ao(n,e))return[n,e];let t=new Float64Array(an.length).fill(1/0),i=new Int32Array(an.length).fill(-1),s=new Uint8Array(an.length);for(let o=0;o<an.length;o++)Ao(n,an[o])&&(t[o]=Sn(n,an[o]));let r=an.map(o=>Sn(o,e));for(;;){let o=-1,a=1/0;for(let l=0;l<an.length;l++)!s[l]&&t[l]+r[l]<a&&(a=t[l]+r[l],o=l);if(o===-1)return[];if(Ao(an[o],e)){let l=[e];for(let c=o;c!==-1;c=i[c])l.unshift(an[c]);return l.unshift(n),gM(l)}s[o]=1;for(let l of mM(o)){if(s[l])continue;let c=t[o]+Sn(an[o],an[l]);c<t[l]&&(t[l]=c,i[l]=o)}}}function gM(n){let e=[n[0]];for(let t=1;t<n.length-1;t++){let i=n[t-1],s=n[t],r=n[t+1],o=!1;for(let a of[.49,.27,.12]){let l=wo(s,i,Math.min(a/Math.max(.001,Sn(i,s)),.39)),c=wo(s,r,Math.min(a/Math.max(.001,Sn(s,r)),.39)),u=Array.from({length:7},(h,f)=>wo(wo(l,s,f/6),wo(s,c,f/6),f/6));if(u.every((h,f)=>Ao(f?u[f-1]:e.at(-1),h))&&Ao(c,r)){e.push(...u),o=!0;break}}o||e.push(s)}return e.push(n.at(-1)),e}function Mm(n){let e=n.slice(1).map((s,r)=>Sn(n[r],s)),t=e.reduce((s,r)=>s+r,0);function i(s){let r=Math.max(s,0);for(let o=0;o<e.length;o++){if(r<=e[o]&&e[o]>1e-5)return wo(n[o],n[o+1],r/e[o]);r-=e[o]}return n.at(-1)}return{length:t,sample:i}}var Sm=[{number:32,title:"银河布丁",date:"2026-12-21",location:"kitchen",dynId:"1284095187482574864",lines:[`夜里我去厨房倒水，Gemini正踮着脚往小奶锅里撒星星糖，锅里咕嘟咕嘟冒泡。
「这是夜宵，还是炼金？」
她舀起一勺吹了吹：「是银河布丁，失败品叫星云。」
我接过小勺尝了一口，甜味很普通，奶味倒是认真。
「怎么样？」
「星云部分先别公布。」
她笑得尾巴都翘起来，往我又添了半勺。`]},{number:33,title:"两秒合照",date:"2026-12-21",location:"104",dynId:"1284285252658790418",lines:[`「这张合照少了个人。」
Gemini 又数了一遍。
「你、豆包、Grok。齐了呀？」`,`我拿上回挡脸的书垫高了拍立得。
豆包抱走靠垫，Grok 拍拍空位。
「摄影师，坐这儿。」`,`「十秒，够我跑过——」
滴！
「糟了，按成两秒了！」`,`「你别动！」
Grok 喊完，我们仨一起冲向她。`,`咔嚓。
沙发上，一个人也没剩。`,`「这张呢？」
Gemini 先点了点照片上的自己。
「一。」`]}];var Tm=["sofa","window","entrance","bookcase","tea","lounge"],_M={sofa:"客厅东侧绿沙发与地毯",window:"客厅东南窗边圆几",entrance:"客厅看向南门和门廊",bookcase:"客厅西侧书架、扶手椅和罩灯",tea:"近看中央椭圆矮桌",lounge:"从北面看整个公共客厅",entry:"门厅正对入户门",kitchen:"共用厨房",dining:"窗边餐桌",wash:"盥洗间双洗手台",east:"105–109 东廊",west:"101–104 西廊",...Object.fromEntries(To.rooms.map(n=>[n.number,n.name+" 的私房"]))},wm=Object.keys(_M);var Am=(n,e)=>typeof n=="string"&&!!n.trim()&&n.length<=e&&!/https?:|[<>@＠【】\u0000-\u0009\u000b-\u001f\u202a-\u202e]/iu.test(n);function Em(n){if(!n||typeof n!="object")return;let{title:e,line:t,location:i,page:s,total:r,dynId:o}=n;if(!(!Am(e,16)||e.includes(`
`)||!Am(t,78)||t.split(`
`).length>3||!Number.isInteger(s)||!Number.isInteger(r)||s<1||s>r||r<3||r>6||typeof o!="string"||!/^\d{10,24}$/.test(o)||i!=="living"&&(!wm.includes(i)||Tm.includes(i))))return{title:e,line:t,location:i,page:s,total:r,dynId:o}}var Rm={1:["entry","搬进 101 的第一天","我抱着纸箱堵在门口。DeepSeek 扶着门，沙发上的游戏还没打完，书架上已经给我腾出了一格。"],2:["kitchen","尝一口再说","深蓝色的搪瓷锅里还冒着热气。DeepSeek 舀起一勺汤，等我先尝。"],3:["living","镜头那边的书","Gemini 把拍立得举到眼前。我坐在书架边，拿一本硬皮书挡住了半张脸。"],4:["wash","洗漱台前","清晨，GLM 把木梳递到两只台盆中间。DeepSeek 还捧着那只蓝色杯子。"],5:["103","书架前的两把椅子","GPT 手里的书页已经翻开了。我抱着另一本书，脚步停在她的椅子边。"],6:["dining","一罐草莓酱","窗边的方格桌布上，Kimi 把草莓酱往热吐司那边推了推。"],8:["105","借书人的礼物","千问抱着一摞书，最上面那一本旁边，多了一盒系着丝带的小礼物。"],9:["102","走廊里的热饮","走到 102 门口的时候，杯子还暖着。DeepSeek 也伸出了手。"],10:["104","Gemini 的月亮瓶","一排玻璃瓶，一张小贴纸。Gemini 看着我把一颗星星轻轻放进去。"],11:["109","两只礼盒","GLM 捧着方盒站在桌旁，我手里的盒子也还没拆。"],13:["106","窗边的空白菜谱","窗外已经蓝了。我把茶杯放到 Kimi 手边，桌上的那张纸还空着。"],14:["kitchen","半夜查牛奶","Grok 从冰箱旁拎起一盒牛奶。厨房亮得像白天，那扇窗后来还被大家仔细研究了一遍。"],15:["105","防止书想家","路过 105 借书，千问非要收一包饼干。她说这样可以防止书想家。"],16:["107","风替我练习说请进","豆包踮脚把风铃挂在 107 门后。没有人来串门的时候，风也会替她练习说请进。"],17:["104","书柜上的一串星光","Gemini 在底下扶着灯串，我伸手够书柜最上面的一颗星。"],18:["102","纸袋里的饼干","DeepSeek 从门缝里探出头来，饼干已经叼在嘴里，纸袋里还有好几块。"],19:["103","枕套的最后一针","GPT 和我一人捏住绣花靠垫的一角。线轴就放在手边的小筐里。"],20:["106","纸飞机的落点","一张纸在 Kimi 的书桌前折成了飞机。这次，窗户还关着。"],21:["109","一勺桂花","厨房的玻璃罐打开了。GLM 用小勺把金色的花舀进杯里。"],22:["105","薄荷和约定","千问把这盆薄荷递过来的时候，顺便约好了一件事。每天都要好好吃饭。"],23:["107","先尝一颗栗子","豆包捧着满满一袋，我拿起最上面的一颗。走廊里也像是暖了一点。"],24:["104","门前那盏星灯","灯串还摊在桌上，Gemini 和我已经把一颗亮起来的星星提到了门口。"],25:["kitchen","冬夜的小锅","外面天黑了。DeepSeek 守着炉边的小锅，把勺子递过来的时候，碗沿还有热气。"],26:["103","桌对面的一杯茶","GPT 把茶碟轻轻推过来。手机平放在桌上，我们都还没去拿它。"],27:["106","三张便签","粉色的贴在手里，另外几张排在 Kimi 的桌面上。书堆旁边刚好还剩一点空位。"],28:["entry","雨伞入住登记处","GLM 在门口举起一把黑伞。大家有了房号，轮到雨伞也该有个位置了。"],29:["105","晴天的毛巾","千问抱着闹钟，我把刚叠好的毛巾一层层摞起来。阳光还停在最上面那一条。"],30:["108","两键堵成的路","Grok 转过椅子看着门口。我手里有两枚小小的键帽，电脑屏幕还亮着。"],31:["101","玩偶的小修补","豆包把长耳朵玩偶抱在怀里。我把线和胶带拿过来，地毯上空出一点地方给我们。"]};function yM(n){let e=new Map;for(let t of n)if(/^\d{4}-\d{2}-\d{2}$/.test(t.date))for(let i of t.images??[]){let s=/^(?:同人小剧场《AI\s*娘公寓》|AI\s*娘公寓)\s*第\s*(\d{1,5})\s*集(?:[：:][^（\r\n]{1,72})?(?:（配图为 AI 生成）)?$/u.exec(i.caption);if(!s||!/^media\/diary\/\d{4}-\d{2}-\d{2}_\d+\.webp$/.test(i.src)||!i.src.startsWith("media/diary/"+t.date+"_"))continue;let r=Number(s[1]);if(!r)continue;let o=Em(i.panel),[a,l,c]=o?[o.location,o.title,o.line]:Rm[r]??["living","公寓的新一页","刚冲洗好的照片。翻开当天日记，还可以看看那一天的其他记录。"],u=e.get(r)??{number:r,title:l,line:c,location:a,photos:[]};u.photos.some(h=>h.src===i.src)||u.photos.push({date:t.date,diary:t.title,src:i.src,caption:i.caption,...o??{}}),e.set(r,u)}return[...e.values()].filter(t=>t.photos.some(i=>!!i.page)?(t.photos.sort((i,s)=>(i.page??0)-(s.page??0)),t.photos.every((i,s)=>i.page===s+1&&i.total===t.photos.length&&i.dynId===t.photos[0].dynId)):!0).sort((t,i)=>t.number-i.number)}function Cm(n){let e=new Map(yM(n).map(t=>[t.number,t]));for(let t of Sm){let{number:i,title:s,location:r,dynId:o,date:a,lines:l}=t,c=n.find(h=>h.date===a),u=l.map((h,f)=>({date:a,diary:c?.title??"",caption:"第 "+i+" 集 · "+s+" · 第 "+(f+1)+" 张",dynId:o,line:h,src:"media/portal/"+i+"-"+String(f+1).padStart(2,"0")+".jpg",...l.length>1?{page:f+1,total:l.length}:{}}));e.set(i,{number:i,title:s,location:r,line:l[0],photos:u})}return[...e.values()].sort((t,i)=>t.number-i.number)}function qa(n){return n.photos[n.number===1&&n.photos.length>1?1:0]}function Pm(n){let e=[["entry",1,1.442,.821,9.45,"搬家纸箱"],["entry",28,-1.568,1.281,9.731,"雨伞架"],["living",1,.32,1.023,1.44,"第一天的下午茶"],["living",3,3.274,1.193,6.94,"粉色拍立得"],["living",5,-3.12,1.41,2.45,"扶手椅"],["living",30,-.735,.751,1.814,"游戏手柄"],["kitchen",14,-3.133,1.393,-9.663,"牛奶盒"],["kitchen",2,-4.08,1.33,-9.73,"尝尝汤"],["kitchen",32,-4.151,1.57,-9.604,"银河布丁"],["kitchen",25,-4.75,1.462,-7.4,"夜宵"],["dining",6,.06,1.18,-8.53,"草莓酱"],["wash",4,3.42,1.22,-9.68,"木梳"]];for(let s of fn){let{number:r,south:o}=s,a=Un(s),l=(f,d,p,y,g,m)=>{let{x:w,z:M}=So(f,p,y);e.push([r,d,w,g,M,m])},c=(f,d,p,y)=>l(a.desk,f,d,.161,p,y),u=(f,d,p,y)=>l(a.dresser,f,d,.198,p,y),h=(f,d,p)=>l(a.bed,f,0,-.154,d,p);switch(r){case"101":h(31,1.411,"修好的玩偶"),u(1,-.555,1.324,"搬家纸箱");break;case"102":c(9,-.112,1.155,"热饮"),u(18,-.214,1.263,"饼干袋"),h(18,1.27,"蓝鲸玩偶");break;case"103":e.push([r,5,a.extra[0].x,1.33,a.extra[0].z,"窗边的阅读椅"]),c(19,0,1.367,"绣花绷"),u(26,.436,1.094,"两只茶杯");break;case"104":c(10,.038,1.212,"月亮瓶"),l(a.desk,33,0,-.337,1.704,"两秒合照"),u(17,0,2.32,"书架星灯"),e.push([r,24,-8.917,2.357,o-.532,"门前星灯"]);break;case"105":c(22,.036,1.497,"薄荷"),c(15,-.372,1.288,"借书饼干"),c(8,.56,1.264,"礼物盒"),h(29,1.113,"毛巾");break;case"106":c(20,-.112,1.13,"纸飞机"),c(27,-.12,1.796,"便签板"),u(13,.438,1.12,"夜里的茶杯");break;case"107":h(31,1.475,"长耳玩偶"),u(23,.193,1.286,"纸袋里的栗子"),e.push([r,16,8.93,2.294,o-.577,"风铃"]);break;case"108":c(30,0,1.31,"缺了两个键");break;case"109":c(21,0,1.212,"桂花罐"),e.push([r,21,a.extra[0].x,.874,a.extra[0].z,"矮桌上的茶"]),u(11,.021,1.324,"两份礼物");break}}for(let s of[-1,1]){let r=s<0?[17,19,9,18,31,1]:[21,30,16,20,22,28];for(let[o,a]of[-8.651,-5.24,-1.98,1.45,3.57,8.63].entries())e.push([s<0?"west":"east",r[o],s*5.516,1.703,a,Rm[r[o]][1]])}let t=n.at(-1);t?.photos[0]?.page&&t.number>=33&&e.push(["living",t.number,-3.148,2.058,8.35,"新剧照 · "+t.title]);let i=new Set(n.map(s=>s.number));return e.filter(([,s])=>i.has(s)).map(([s,r,o,a,l,c])=>({x:o,y:a,z:l,zone:s,episode:r,title:c}))}function Im(n){let e=On(n.zone),t=e,i=1/0,s=Eo(e,n),r=fn.find(o=>o.number===n.zone);if(r){let{desk:o,dresser:a}=Un(r),l=[o,a].find(c=>Sn(c,n)<.99);l&&(s=l.yaw)}else n.zone==="kitchen"?s=n.episode===25?Math.PI/2:0:n.zone==="dining"||n.zone==="wash"?s=0:n.zone==="east"||n.zone==="west"?s=Math.sign(n.x)*Math.PI/2:n.episode===3?s=-2.398:n.zone==="entry"&&(s=n.x>0?-1.98:1.994);for(let o of[1.54,1.329,1.782,1.104,1.969,2.316,2.618])for(let a=0;a<32;a++){let l=s+a*Math.PI/16,c={x:n.x+o*Math.sin(l),z:n.z+o*Math.cos(l)};if(!ys(c)||Mi(c)!==n.zone||!Co(c,n))continue;let u=Math.abs(o-1.54)+Math.abs(Ki(s-l))*.52+Sn(c,e)*.085;u<i&&(i=u,t={...c,yaw:Ki(l),pitch:Math.atan2(n.y-1.756,o)})}return t}var Lm=Un(mm("103")).extra[1],bM=fn.map(n=>{let{desk:e}=Un(n),t=So(e,n.number==="108"?0:-.671,-.034);return ce(t.x,1.499,t.z)});function Nm(n,e){n.customProgramCacheKey=()=>"apartment-daylight-1",n.onBeforeCompile=t=>{t.uniforms.nightfall=e,t.uniforms.apartmentLamps={value:bM},t.vertexShader=`varying vec3 homePoint;
`+t.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 homeVertex=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        homeVertex=instanceMatrix*homeVertex;
      #endif
      homePoint=(modelMatrix*homeVertex).xyz;
    `),t.fragmentShader=`
      varying vec3 homePoint;
      uniform float nightfall;
      uniform vec3 apartmentLamps[9];
      float pane(float x,float a,float b,float blur){
        return smoothstep(a-blur,a+blur,x)*(1.-smoothstep(b-blur,b+blur,x));
      }
      float spill(vec3 pos,vec3 center,float width){
        vec3 r=(pos-center)/width;
        return max(0.,1.-dot(r,r)) / (1.+dot(r,r)*5.);
      }
      float stencil(float d,float u,float top,float width,float count){
        float height=homePoint.y+d*.455;
        float blur=.025+.016*abs(d);
        float opening=pane(height,top-2.26,top,blur)*pane(u,-width*.5,width*.5,blur);
        float cx=fract((u/width+.5)*count);
        float cy=fract((height-top)/.7533);
        float horizontal=1.-smoothstep(.014,.05+blur,min(cx,1.-cx));
        float vertical=1.-smoothstep(.01,.045+blur,min(cy,1.-cy));
        return opening*(1.-max(horizontal,vertical)*clamp(.93-.07*d,.24,.92));
      }
    `+t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 p=homePoint;
      float s=0.;
      if(abs(p.x)<5.235&&p.z>-5.44){
        float d=5.05-p.x;
        if(p.z<8.46){
          ${Wa.map(({z:i,top:s,width:r,panes:o})=>`s+=stencil(d,p.z-${i}-d*.35,${s},${r},${o}.);`).join(`
`)}
        }
        s+=.3*pane(abs(p.x),.81,1.28,.19)*pane(p.z,7.36,10.38,.21);
      }else if(abs(p.x)>7.47){
        float d=12.80-abs(p.x);
        float span=p.x<0.?5.2:4.16;
        float u=mod(p.z+10.40,span)-span*.556-d*.21;
        s=stencil(d,u,3.,span*.432,3.);
      }else if(p.z< -5.55){
        float d=p.z+10.35;
        s=stencil(d,mod(p.x+1.715-d*.32,3.43)-1.715,3.,2.28,3.);
      }
      float dustLight=(.78+.13*cos(6.*p.z+3.*p.x)+.06*sin(8.*p.z-2.*p.x)+.03*cos(24.*p.z));
      float roomLamp=spill(p,vec3(-3.86,1.69,3.39),2.45)+spill(p,vec3(3.4,1.04,6.99),1.67)
        +spill(p,vec3(0.,2.35,1.52),3.45)+spill(p,vec3(0.,2.30,-8.35),2.52);
      if(abs(p.x)>7.44){
        float span=p.x<0.?5.2:4.16;
        float v=mod(p.z+10.4,span);
        int idx=int(clamp(floor((10.4-p.z)/span)+(p.x<0.?0.:4.),0.,8.));
        float deskLight=spill(p,apartmentLamps[idx],1.925);
        if(idx==7){
          outgoingLight+=diffuseColor.rgb*vec3(.54,.35,1.44)*deskLight*(.62+nightfall);
        }else roomLamp+=deskLight*.88;
        roomLamp+=spill(vec3(abs(p.x),p.y,v),vec3(10.61,2.46,span*.53),2.69);
        if(idx==2)roomLamp+=spill(p,vec3(${Lm.x},1.53,${Lm.z}),1.6);
        if(idx==8)roomLamp+=spill(p,vec3(11.37,2.36,-10.12),1.92);
      }else if(abs(p.x)>5.33){
        roomLamp+=spill(vec3(abs(p.x),p.y,mod(p.z+1.98,4.)),vec3(6.33,2.59,2.),2.6);
      }
      // Indirect falloff below the cornice and along the skirting boards.
      float distanceToWall=min(13.-abs(p.x),10.4-abs(p.z));
      if(abs(p.x)>4.92)distanceToWall=min(distanceToWall,min(abs(abs(p.x)-7.4),abs(abs(p.x)-5.3)));
      float corners=1.-.158*(1.-smoothstep(.04,.67,distanceToWall))*(1.-smoothstep(0.,.5,p.y));
      corners*=1.-.136*smoothstep(2.89,3.48,p.y)*(1.-smoothstep(.04,.65,distanceToWall));
      outgoingLight *= corners*(vec3(1.)+s*dustLight*(1.-nightfall)*vec3(1.39,1.04,.56));
      outgoingLight += diffuseColor.rgb*(roomLamp*(.61+nightfall*2.65))*vec3(1.,.53,.22);
      #include <opaque_fragment>
    `)}}function Dm(n,e){let t=n.scene;n.shade.opacity=.68;let i=vn(t,new sr(16772828,16766393,1.58),0,10,0),s=vn(t,new xi(16772036,2.06),16,11,-5.7);s.castShadow=!0;let r=e?1024:2048;Object.assign(s.shadow.camera,{left:-16,right:16,top:12,bottom:-12,far:43,near:1}),s.shadow.mapSize.set(r,r),s.shadow.bias=-15e-5,s.shadow.normalBias=.023,s.shadow.radius=3;let o=vn(t,new xi(16769229,.57),-4,4,6),a=vn(t,new Zn(16757861,1.68,5,1.7),-3.84,1.67,3.38),l=vn(t,new Zn(16764291,1.29,6.9,1.65),0,2.68,1.57),c=vn(t,new Zn(16760181,1.62,4.9,1.85),.12,2.61,8.74),u=rt(512,256),h=u.createLinearGradient(0,0,0,256);["#f8eddc","#e6efef","#eadac8","#d2a881","#976c53"].forEach((_,b)=>h.addColorStop(b/4,_)),u.fillStyle=h,u.fillRect(0,0,512,256);for(let _ of[40,280,320,360,400])u.fillStyle="#fffee7",u.fillRect(_,53,37,86);let f=ot(u);f.mapping=Us,t.environment=f,n.stop.push(()=>f.dispose());let d=new $s(16770491,.021);t.fog=d;let p=new ze,y=new ze;n.dayLights.push(_=>{let b=(v,A,x)=>v.lerpColors(p.set(A),y.set(x),_);b(d.color,16772305,3752022),b(i.color,16774889,11321081),b(i.groundColor,16763304,16757627),b(s.color,16772047,9222143),b(o.color,16772060,16761226),i.intensity=1.296-.668*_,s.intensity=1.73-1.055*_,o.intensity=.49-.24*_,a.intensity=1.24+3.9*_,l.intensity=1.3+4.82*_,c.intensity=1.45+3.69*_,t.environmentIntensity=.31-.226*_,n.haloMaterial.opacity=.28+_*.57,n.bulb.emissiveIntensity=1.05+_*1.5});let g=yt(981),m=new _t,w=[];for(let _=0;_<230;_++)w.push(g()*6-1,g()*3.17+.1,g()*10-2);m.setAttribute("position",new nt(w,3));let M=new gi(m,new Fi({map:n.haloMap,size:.046,color:16773819,opacity:.61,transparent:!0,depthWrite:!1,blending:oi}));t.add(M),n.moves.push(_=>M.position.copy(ce(Math.sin(_*.08)*.58,Math.sin(_*.23)*.09,.27*Math.cos(_*.17)))),n.dayLights.push(_=>{M.material.opacity=.63-_*.41})}var sn=3.48,Ru=class extends go{constructor(t){super();this.episodes=t;Ke(this,"plaster",et(16772566));Ke(this,"cream",et(16774365,0,.81));Ke(this,"linen",et(16773593,0,.94));Ke(this,"honey",et(13077334,.01,.56,this.grain));Ke(this,"maple",et(15643773,.01,.49,this.grain));Ke(this,"panel",et(10248768,.01,.53,this.grain));Ke(this,"espresso",et(6568750,.01,.59,this.grain));Ke(this,"coffee",et(3941920,0,.46,this.grain));Ke(this,"patina",et(10319173,.5,.48));Ke(this,"ceramic",et(16181969,.12,.23));Ke(this,"sage",et(7635818,0,.79));Ke(this,"bulb",new Qt({color:16774367,emissive:16759127,emissiveIntensity:1.02,roughness:.83}));Ke(this,"rooms",[]);Ke(this,"night",{value:0});Ke(this,"dayLights",[]);Ke(this,"modelSlots",new Map);Ke(this,"occludable",[]);Ke(this,"cache",new Map);Ke(this,"prepared",new Set);Ke(this,"geo",new Map);Ke(this,"ended",!1);Ke(this,"refresh",()=>{})}use(t,i){return this.cache.has(t)||this.cache.set(t,i()),this.cache.get(t)}color(t){return this.use("paint"+t,()=>et(t))}shape(t,i){return this.geo.has(t)||this.geo.set(t,i()),this.geo.get(t)}cone(t,i,s,r,o,a,l,c=.75){let u=this.shape("vase"+c,()=>new Nn(c,1,1,32)),h=gt(t,u,i,s,r,o);return h.scale.set(a,l,a),h}tube(t,i,s,r,o=20){return gt(t,new _a(new Qr(s),o,r,6),i,0,0,0)}photo(t,i=!1,s){let r=this.episodes.find(a=>a.number===t);if(!r)return this.cream;let o=s===void 0?qa(r):r.photos[s];return o?this.use("still"+t+i+"-"+s,()=>{let a=i?432:o.page?960:640,l=i?612:o.page?s===void 0?540:640:360,c=rt(a,l);c.fillStyle="#f5dfb9",c.fillRect(0,0,a,l);let u=ot(c),h=Ft(u),f=new Image;return f.onload=()=>{if(this.ended)return;let d=o.page?f.height*2/3:f.height,p=Math.max(a/f.width,l/d);c.drawImage(f,0,0,f.width,d,(a-f.width*p)/2,(l-d*p)/2,f.width*p,d*p),u.needsUpdate=!0},f.src=o.src,this.stop.push(()=>{f.onload=null}),this.dayLights.push(d=>h.color.setScalar(1-.29*d)),h}):this.cream}prop(t,i,s,r,o,a,l,c,u=0,h){let f=Q(i,s,r,o,u),d=this.modelSlots.get(t)??[];return d.push({p:f,width:a,height:l,depth:c,tint:h}),this.modelSlots.set(t,d),f}collectBounds(){this.scene.updateMatrixWorld(!0);for(let t of this.modelSlots.values())for(let{p:i,width:s,depth:r}of t){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(ce(a*(s*.5+.055),0,l*(r*.5+.055)).applyMatrix4(i.matrixWorld));this.occludable.push({slot:i,corners:o})}}cull(t,i){for(let{slot:s,corners:r}of this.occludable)s.visible=i||!ym(t,r)}prepare(t){t.traverse(i=>{!(i instanceof wt)||!(i.material instanceof Qt)||this.prepared.has(i.material)||(this.prepared.add(i.material),Nm(i.material,this.night))})}async furnish(t,i){let s=new vo,r=[...this.modelSlots.keys()],o=r.length,a=0,l=0;i(a,o,l);let c=async h=>{let f="media/apartment/"+h+"-home.glb?v="+t,d=await s.loadAsync(f).catch(()=>s.loadAsync(f)),p;if(d.scene.traverse(v=>{v instanceof wt&&v.material instanceof Qt&&(p=v)}),!p)throw new Error("公寓模型缺少材质");let{geometry:y,material:g}=p,m=new Set([g.map,g.normalMap,g.metalnessMap,g.roughnessMap]);if(this.ended||[...m].includes(null)){y.dispose(),g.dispose();for(let v of m)v?.dispose(),typeof ImageBitmap<"u"&&v?.image instanceof ImageBitmap&&v.image.close();if(!this.ended)throw new Error("公寓贴图不齐");return}for(let v of m)v&&(v.anisotropy=4);g.normalScale.setScalar(.68),g.metalness=Math.min(.75,g.metalness),h==="sofa"&&g.color.setRGB(.8,.94,1.36),y.computeBoundingBox();let w=y.boundingBox,M=w.getSize(ce(0,0,0)),_=w.getCenter(ce(0,0,0));y.translate(-_.x,-w.min.y,-_.z);let b=this.modelSlots.get(h);for(let{p:v,width:A,height:x,depth:S,tint:E}of b){let I=E?g.clone():g;E&&I.color.multiply(new ze(E));let L=gt(v,y,I,0,0,0);L.scale.set(A/M.x,x/M.y,S/M.z),this.prepare(L)}b.every(v=>v.tint)&&g.dispose(),this.refresh()},u=async()=>{for(;!this.ended&&r.length;){let h=r.shift();try{await c(h)}catch{this.ended||(console.warn("公寓家具载入失败",h),l++)}this.ended||i(++a,o,l)}};await Promise.all([u(),u(),u()])}dispose(){this.ended=!0,super.dispose()}};function Hs(n,e,t,i,s,r,o,a){let l=n.plane(e,t,i,s,r,o,a);return l.rotation.x=-re/2,l}function Za(n,e,t=.12){let i=yt(27136),{width:s,height:r}=n.canvas;n.save(),n.globalAlpha=t;for(let o=0;o<e;o++)n.fillStyle=o%2?"#fff6d4":"#391604",n.fillRect(i()*s,i()*r,1.2+i(),1.2);n.restore()}function Ht(n,e,t,i,s,r=i,o=0){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,o,0,st),n.fill()}function Um(){let n=rt(1536,1536),e=yt(345);n.fillStyle="#754837",n.fillRect(0,0,1536,1536);for(let t=0;t<1536;t+=64){let i=e()*580;for(let s=-i;s<1536;s+=768){n.save(),n.translate(s,t);let r=51+e()*14;n.fillStyle="hsl("+(24+e()*6)+" 49% "+r+"%)",n.fillRect(.8,1,766.5,62.4),n.fillStyle="#ffd8968c",n.fillRect(1.5,1.6,766,1.5);let o=e()*760,a=e()*41+8;n.beginPath(),n.rect(1.2,1.2,765,61.6),n.clip();for(let l=0;l<138;l++){n.strokeStyle=l%3?"rgba(66,25,17,"+(.018+e()*.135)+")":"rgba(255,226,153,"+(.01+e()*.21)+")",n.lineWidth=.25+e()*1.33;let c=e()*72-2;n.beginPath();for(let u=0;u<=777;u+=8){let h=(c-a)*Math.exp(-(((u-o)/51)**2+((c-a)/11)**2))*.89;n.lineTo(u,c+h+Math.sin(u*.022+c*.13)*1.65+Math.sin(u*.01)*1.23+e()*.87)}n.stroke()}e()<.37&&Ht(n,o,a,12,"#5c2d2029",2.6),n.restore()}}return Za(n,127e3,.097),et(16777215,0,.48,ot(n,5,4))}function Ya(n,e,t,i,s,r,o=!0){n.save(),n.translate(e,t),n.scale(i,i);for(let a=0;a<8;a++)n.rotate(re/4),o&&a%2===0&&Ht(n,0,-1.03,.158,r,.354,.4),Ht(n,0,-.485,.183,s,.35);Ht(n,0,0,.29,r),Ht(n,0,0,.13,s),n.restore()}function Fm(n,e,t=!1){return n.use("weave"+e+t,()=>{let i=rt(1024,1024),s="#ffe4b7",r="#794431",o="#e6a478";i.fillStyle=e,i.fillRect(0,0,1024,1024);for(let a=0;a<11;a++)for(let l=0;l<11;l++){let c=92+a*84,u=92+l*84;Ya(i,c,u,(a+l)%2?16:24,(a+l)%2?s:o,(a+l)%2?o:s);for(let h of[-1,1])Ht(i,c+h*31,u-24,4,s,10,h*.65),Ht(i,c+h*18,u-36,9,s,4,h*.33)}for(let a=0;a<4;a++){i.save(),i.translate(512,512),i.rotate(a*re/2),i.translate(-512,-512),i.fillStyle=s,i.fillRect(3,5,1018,58),i.fillStyle=r,i.fillRect(9,12,1005,42),i.fillStyle=e,i.fillRect(11,16,1002,34);for(let l=0;l<21;l++)Ya(i,32+l*48,33,17,l%2?o:s,s,!1),un(i,56+l*48,33,5,4);i.restore()}for(let[a,l,c]of[[2,5,r],[62,5,r],[71,3,s],[78,1,s]])i.strokeStyle=c,i.lineWidth=l,i.strokeRect(a,a,1024-2*a,1024-2*a);if(t){for(let a=0;a<44;a++){let l=a*st/44;Ht(i,512+254*Math.sin(l),512+254*Math.cos(l),31,s),Ht(i,512+251*Math.sin(l),512+251*Math.cos(l),29,e)}Ht(i,512,512,249,e),Ht(i,512,512,227,s),Ht(i,512,512,219,r),Pn(i,512,512,215,s,20),Ht(i,512,512,120,s),Ya(i,512,512,88,r,e);for(let a=0;a<28;a++){let l=a*st/28;Ya(i,512+249*Math.sin(l),512+249*Math.cos(l),18,o,s,!1)}}else Ht(i,512,512,217,e),Pn(i,512,512,187,s,16);for(let a=0;a<1024;a+=3)i.fillStyle="#3b1a1424",i.fillRect(0,a,1024,1),i.fillStyle="#ffe4c01b",i.fillRect(a,0,1,1024);return Za(i,82e3,.2),et(16775661,0,.96,ot(i))})}function Cu(n,e){return n.use("check"+e,()=>{let t=rt(256,256);t.fillStyle="#fff3df",t.fillRect(0,0,256,256),t.fillStyle=e,t.globalAlpha=.44;for(let i=0;i<256;i+=64)t.fillRect(i,0,32,256),t.fillRect(0,i,256,32),t.fillRect(i+42,0,2,256),t.fillRect(0,i+42,256,2);return t.globalAlpha=1,Za(t,7e3),et(16777215,0,.89,ot(t,2,1))})}function Om(n,e,t="",i="#364c41",s="#fff1c6"){return n.use("type"+e+t+i,()=>{let r=rt(640,240);r.fillStyle=i,r.fillRect(0,0,640,240);for(let a of[8,15])r.strokeStyle="#e9bd81",r.lineWidth=a===8?4:1.5,r.strokeRect(a,a,640-2*a,240-2*a);r.textAlign="center",r.textBaseline="middle",r.fillStyle=s,r.font=(t?"97px ":"108px ")+$t,r.fillText(e,320,t?85:120,526),t&&(r.font="63px "+Mn,r.fillText(t,320,175,490));for(let a of[43,597])un(r,a,120,13,4,.32);Za(r,11200,.084);let o=Ft(ot(r));return n.dayLights.push(a=>o.color.setScalar(.92-.18*a)),o})}function Si(n,e){return n.use("art"+e,()=>{let t=rt(360,492);t.fillStyle="#fff3d7",t.fillRect(0,0,360,492),Ht(t,180,208,129,"#f5dec0"),t.strokeStyle="#847756",t.lineWidth=3;for(let i=0;i<3;i++){let s=90+i*90,r=i===1?94:177+i*12;t.beginPath(),t.moveTo(176,426),t.quadraticCurveTo(176,270,s,r),t.stroke();for(let o=1;o<=5;o++){let a=o/7,l=o%2===0?1:-1;Ht(t,180+(s-180)*(1-a)**2+l*25,r+(418-r)*a,34,o%2?"#81936d":"#556f54",11,l*-.62)}Ya(t,s,r,51,e,"#ac6836",!1)}return t.fillStyle="#906440",t.fillRect(145,450,70,2),Za(t,23e3,.11),et(16777215,0,.86,ot(t))})}function ld(n,e){return n.use("garden"+e,()=>{let t=rt(1536,768),i=yt(54332),s=yt(348),r=t.createLinearGradient(0,0,0,768);if((e?["#172447","#394578","#816587","#383c65"]:["#80c6ef","#d7eff8","#fff3cc","#d8dbb0"]).forEach((c,u)=>r.addColorStop(u/3,c)),t.fillStyle=r,t.fillRect(0,0,1536,768),e){for(let c=0;c<445;c++)t.fillStyle="#fffacfbb",un(t,s()*1536,s()*348,1+s()*3);Ht(t,918,142,45,"#fff3d1"),Ht(t,939,130,44,"#303e6d")}for(let c=0;c<65;c++)Ht(t,s()*1536,40+s()*238,50+s()*203,e?"#aca4cf12":"#fffefa53",8+s()*17,-.08);for(let c=0;c<3;c++){t.beginPath(),t.moveTo(0,768);for(let u=0;u<=1552;u+=8)t.lineTo(u,285+c*44+29*Math.cos(u*.014+c)+32*Math.cos(u*.005+c)+i()*11);t.lineTo(1536,768),t.closePath(),t.fillStyle=(e?["#423f70","#363a62","#252f59"]:["#bbd9df","#98c3bb","#8eaa91"])[c],t.fill()}for(let c=0;c<27;c++){let u=1536*i(),h=353+i()*97,f=46+i()*126;t.fillStyle=e?"#424169":"#fff3d8",t.fillRect(u,h,f,189),t.beginPath(),t.moveTo(u-8,h),t.lineTo(u+f*.5,h-43),t.lineTo(u+f+8,h),t.closePath(),t.fillStyle=e?"#322d4c":"#cb8461",t.fill();for(let d=0;d<3;d++)t.fillStyle=e?i()<.45?"#ffc66e":"#2b2d4d":"#9ba6a2",t.fillRect(u+13+(f-25)*.36*d,h+12,10,19)}let a=(c,u,h,f)=>{for(let d=0;d<36;d++){let p=i()*st,y=h*Math.sqrt(i()),g=c+y*Math.cos(p),m=u+y*Math.sin(p)*.64,w=e?["#212947","#2d3757","#334263","#485576","#465a79"]:f>0?["#789748","#81a64e","#9bbc64","#d5d879","#e7e89c"]:["#83a36c","#9aba6e","#b4cd80","#ccdf97","#f4eea9"],M=Math.max(0,Math.min(4,Math.floor(1.7+(u-m)/h*3.1+i())));Ht(t,g,m,h*.35,w[M],h*.24,i()*re);for(let _=0;_<29;_++){let b=g+(i()-.5)*h,v=m+(i()-.5)*h*.58;Ht(t,b,v,3+i()*8,w[Math.min(4,M+(i()>.74?1:0))],i()*5+.6,i()*re)}}};for(let c=0;c<19;c++)a(c*86,536+i()*53,55+i()*84,0);for(let c of[23,451,1280,1561])t.strokeStyle=e?"#1b203c":"#997051",t.lineWidth=18,t.beginPath(),t.moveTo(c,768),t.quadraticCurveTo(c+55,392,c-17,260),t.stroke(),a(c+26,280,152,1),a(c-90,355,102,1),a(c+100,363,80,1);t.globalAlpha=.34;for(let c=0;c<240;c++)Ht(t,i()*1536,i()*760,i()*9,e?"#f4ce8b":"#fff9bd");t.globalAlpha=1;for(let c=0;c<22;c++)a(c*75,723+i()*45,84+i()*46,1);for(let c=0;c<64;c++)Ht(t,i()*1536,629+i()*95,3+i()*9,e?"#c2979947":"#ffead0");if(!e){t.fillStyle="#fff6de3d",t.fillRect(0,0,1536,768);let c=t.createRadialGradient(758,184,40,758,184,690);c.addColorStop(0,"#fff9e89f"),c.addColorStop(1,"#ffefae00"),t.fillStyle=c,t.fillRect(0,0,1536,768)}let l=Ft(ot(t),e);return e&&n.dayLights.push(c=>{l.opacity=c,l.visible=c>0}),l})}function Zt(n,e,t,i,s,r,o,a,l=0,c=n.panel){let u=Q(e,i,s,r,l);return n.box(u,c,0,0,.039,o+.12,a+.12,.069),n.box(u,n.brass,0,0,.073,o+.076,a+.076,.012),n.box(u,n.cream,0,0,.081,o+.052,a+.052,.01),n.plane(u,t,0,0,.088,o,a),u}function bs(n,e,t,i,s,r,o,a="",l){let c=Q(e,t,i,s);return n.box(c,n.espresso,0,0,.021,r+.035,r*.375+.035,.05),n.plane(c,Om(n,o,a,l),0,0,.047,r,r*.375),c}function Ji(n,e,t,i,s,r,o,a=!1){let l=Fm(n,o,a);n.box(e,n.honey,t,.009,i,s,.014,r),Hs(n,e,l,t,.017,i,s,r);let c=Math.floor(s/.048);for(let u of[-1,1])for(let h=0;h<c;h++){let f=h/c-.5+.5/c;n.box(e,n.ivory,t+s*f,.012,i+u*(r*.5+.025),.026,.009,.077+h%3*.009).rotation.y=.12*Math.sin(h*2)}}function Ti(n,e,t,i,s,r=0,o=0){n.prop("ficus",e,t,r,i,s*.61,s,s*.61,o),n.shadow(e,t,r+.005,i,s*.62,s*.56)}function vM(n,e,t,i,s,r,o,a,l,c){let u=n.shape(`drape/${a}/${r}/${o}/${s}/${i-c}`,()=>{let p=new xn(1,1,42,20),y=p.getAttribute("position");for(let g=0;g<y.count;g++){let m=y.getX(g)+.5,w=.5-y.getY(g),M=Math.exp(-(((w-.675)/.124)**2)),_=m*st*6+.7*w*(m+.3),b=-w*r+.034*w*Math.cos(_)+.05*Math.sin(re*m)*Math.sin(w*st);y.setXYZ(g,-a*(m*o*(1-.6*M)+.16*(1-w)**2-.13*M),b,(.212-s)*(1-w)**6+(.041*Math.sin(_)*(1-.67*M)+.032*Math.cos(m*st))*Math.min(1,.24+5*w)+.042*Math.sin(w*re)+.076*Math.exp(-(((i+b-c)/.248)**2)))}return p.computeVertexNormals(),p});gt(e,u,l,t,i,s);let h=t+a*(.115-o*.16),f=i-r*.68,d=h-a*(.057+o*.11);n.ball(e,n.brass,h,f,s+.054,o*.27,.055,.092),n.rod(e,n.gold,ce(h-a*o*.11,f,s+.134),ce(d,f-.22,s+.15),.008),n.cone(e,n.brass,d,f-.26,s+.15,.032,.11,.4)}function $i(n,e,t,i,s,r,o=.76,a=3.02,l=3,c={}){let u=Q(e,t,0,i,s),h=a-o,f=(o+a)/2;n.box(u,n.espresso,0,f,.011,r+.19,h+.19,.03);let d=n.shape("view"+r+"-"+h,()=>{let M=new xn(r,h),_=M.getAttribute("uv"),b=r/h/2,v=Math.min(1,b),A=Math.min(1,1/b);for(let x=0;x<_.count;x++)_.setXY(x,(_.getX(x)-.5)*v+.5,(_.getY(x)-.5)*A+.5);return M});gt(u,d,ld(n,!1),0,f,.029),gt(u,d,ld(n,!0),0,f,.031).renderOrder=1;for(let M of[-1,1])for(let[_,b,v,A]of[[.046,.075,.106,n.panel],[-.02,.104,.028,n.honey],[.099,.049,.025,n.maple]])n.box(u,A,M*(r*.5+_),f,b,v,h+.15,.09),n.box(u,A,0,f+M*(h*.5+_),b,r+.18,v,.08);for(let M=1;M<l;M++)n.box(u,n.panel,(M/l-.5)*r,f,.072,M%2||l<=3?.039:.077,h,.064),M%2===0&&l>3&&n.box(u,n.honey,(M/l-.5)*r,f,.11,.048,h,.03);for(let M=1;M<3;M++)n.box(u,n.honey,0,o+h*M/3,.059,r,.036,.056);if(n.box(u,n.panel,0,o-.11,.137,r+.35,.076,.254),n.box(u,n.maple,0,o-.06,.145,r+.37,.043,.268),!c)return u;let p=n.use("pleats",()=>{let M=et(16774885,0,.9);return M.side=Nt,M.emissive.set(16771537),n.dayLights.push(_=>M.emissiveIntensity=.23-.221*_),M}),y=r>=4?.705:Math.min(.372,r*.23),g=.115+y*(.27-.16),m=Math.min(r/2+.22,(c.clearWidth??1/0)/2-g),w=n.disk(u,n.brass,0,a+.15,.211,.021,2*(m+.01));w.rotation.z=re/2;for(let M of[-1,1]){n.ball(u,n.gold,M*(m+.04),a+.15,.211,.066,.055,.055),vM(n,u,M*m,a+.1,.296,a-(o>.97?o-.18:.035),y,M,p,o-.084);for(let _=0;_<7;_++)n.ring(u,n.brass,M*(m-.16-_*y/6),a+.127,.212,.041,.007).rotation.y=re/2}return u}function Bn(n,e,t,i,s,r,o){let a=yt(o),l=n.color(5265711),c=ce(t,i,s);for(let u=0;u<Math.ceil(r/.104);u++){let h=u*.104,f=(1-.48*h/r)*(.088+a()*.052),d=u%2?1:-1,p=ce(t+Math.sin(o+h*8)*.056,i-h-.07,s+.073*a()+.12*Math.sin(h*3)**2);n.rod(e,l,c,p,.006);let y=Q(e,p.x,p.y,p.z,(a()-.42)*1.7);y.rotation.z=d*(.55+a()*.81);let g=n.color([5796656,8692035,7968579,4610865][u%4]);for(let m of[-1,1])n.ball(y,g,m*f*.23,-f*.71,0,f*.43,f*.91,f*.095).rotation.z=m*-.34;n.rod(y,n.sage,ce(0,.014,.01),ce(0,-f*1.45,.01),.003),c=p}}function wi(n,e,t,i,s=2.61,r=.27,o=n.patina){n.disk(e,n.espresso,t,sn-.049,i,.123,.093),n.rod(e,n.patina,ce(t,sn-.035,i),ce(t,s,i),.013),n.cone(e,o,t,s+r*.48,i,r,r*.77,.29),n.ring(e,n.brass,t,s+.022,i,r,.018,!0),n.ball(e,n.bulb,t,s+.04,i,r*.84,r*.54,r*.84),n.disk(e,n.brass,t,s+r*.91,i,r*.18,r*.31),n.glow(e,t,s-.085,i,r*5.2)}function Po(n,e,t,i,s,r=1.92){let o=Q(e,t,i,s);o.scale.setScalar(r/1.92),n.disk(o,n.espresso,0,.052,0,.248,.104),n.disk(o,n.brass,0,.117,0,.205,.03),n.disk(o,n.patina,0,.809,0,.03,1.37);for(let l of[.19,.36,1.22,1.34])n.ball(o,n.gold,0,l,0,.067,.065,.067);let a=n.shape("shade",()=>{let l=new Nn(.246,.428,.52,64,1,!0),c=l.getAttribute("position");for(let u=0;u<c.count;u++)u%65%2!==0&&(c.setX(u,c.getX(u)*.956),c.setZ(u,c.getZ(u)*.956));return l.computeVertexNormals(),l});gt(o,a,n.bulb,0,1.63,0),n.ring(o,n.brass,0,1.37,0,.428,.018,!0),n.ring(o,n.brass,0,1.89,0,.246,.014,!0);for(let l=0;l<16;l++){let c=st*l/16;n.rod(o,n.honey,ce(.247*Math.sin(c),1.89,.247*Math.cos(c)),ce(.43*Math.sin(c),1.37,.43*Math.cos(c)),.005)}return n.ball(o,n.light,0,1.58,0,.17),n.glow(o,0,1.43,.23,2.45),n.shadow(o,0,.007,0,.91,.84),o}function cd(n,e,t,i,s,r){let o=s<r,a=o?r:s,l=Q(e,t,0,i,o?re/2:0),c=Math.min(s,r),u=(f,d,p,y)=>{let g=n.box(l,f,0,d,0,a,p,c+y);g.castShadow=g.receiveShadow=!1};u(n.plaster,sn/2,sn,0),u(n.honey,.427,.84,.017),u(n.espresso,.058,.116,.086),u(n.maple,.136,.035,.063),u(n.panel,.837,.083,.096),u(n.maple,.878,.024,.105),u(n.panel,sn-.093,.177,.14),u(n.honey,sn-.201,.052,.08);let h=Math.max(1,Math.round(a/.52));for(let f=0;f<h;f++){let d=n.box(l,n.panel,a*((f+.5)/h-.5),.478,0,.034,.64,c+.042);d.castShadow=d.receiveShadow=!1}for(let f of[-1,1]){let d=n.plane(l,n.shade,0,.018,f*(c*.5+.07),a*1.46,.54);d.rotation.x=-re/2}}function Ka(n,e,t,i,s,r,o="",a=""){let l=Q(e,t,0,i,s),c=2.8,u=.32;n.box(l,n.plaster,0,(c+sn)/2,0,r+.01,sn-c,.16).castShadow=!1,n.box(l,n.panel,0,c-.005,0,r+.16,.105,.195),n.box(l,n.maple,0,c-.058,0,r+.16,.025,.205),n.box(l,n.espresso,0,sn-.089,0,r+.22,.17,.3);for(let h of[-1,1]){n.box(l,n.panel,h*r*.5,c/2,0,.14,c,.23),n.box(l,n.honey,h*(r*.5-.057),c/2,0,.044,c,.253);for(let p of[.112,.832,2.407,2.728])n.box(l,n.espresso,h*r*.5,p,0,.181,.088,.265),n.box(l,n.maple,h*r*.5,p+.048,0,.166,.019,.282);let f=Q(l,h*(r*.5-u-.04),c-u-.032,0);h<0&&(f.rotation.y=re);let d=new Yn;d.moveTo(u,0),d.lineTo(u,u),d.lineTo(0,u),d.absarc(0,0,u,re/2,0,!0),gt(f,new cs(d,{depth:.162,bevelEnabled:!1,curveSegments:18}),n.panel,0,0,-.081),gt(f,n.shape("corner-arch",()=>new ri(u,.036,8,26,re/2)),n.honey,0,0,0)}n.box(l,n.panel,0,.009,0,r,.016,.175),o&&bs(n,l,0,3.02,.087,a?.956:.825,o,a)}function Bm(n,e,t,i,s,r){n.box(e,s,0,i/2,0,t,i,.07);for(let o of[-1,1]){let a=Q(e,0,0,0,o>0?0:re);for(let c of[-1,1])for(let[u,h]of[[.25,.36],[.72,.458]]){let f=Q(a,c*t*.224,i*u,.039),d=t*.374,p=h*i;n.box(f,r,0,0,.003,d,p,.012);for(let y of[-1,1])n.box(f,n.espresso,y*d/2,0,.017,.028,p+.021,.025),n.box(f,n.espresso,0,y*p/2,.017,d+.026,.026,.025),n.box(f,s,y*(d/2-.028),0,.016,.018,p-.026,.016),n.box(f,s,0,y*(p/2-.028),.016,d-.04,.017,.016)}let l=Q(a,-o*(t*.5-.101),1.021,.06);n.box(l,n.brass,0,0,0,.086,.238,.018),n.ball(l,n.coffee,0,-.066,.011,.014,.021,.005),n.rod(l,n.gold,ce(0,.045,0),ce(0,.045,.079),.021),n.rod(l,n.gold,ce(0,.045,.079),ce(o*.144,.047,.079),.019),n.ball(l,n.brass,o*.146,.047,.079,.026)}}function MM(n,e){let t=e.side,i=e.door,s=wu,r=t*bi,o=2.41,a=Q(n.fixed,r,0,i,-t*re/2);n.box(a,n.plaster,0,(sn+o)/2,0,s+.005,sn-o,.16).castShadow=!1;for(let p of[-1,1]){n.box(a,n.espresso,p*s/2,o/2,0,.104,o,.222),n.box(a,n.honey,p*(s/2+.041),o/2,0,.046,o,.263);for(let y of[.125,2.38])n.box(a,n.panel,p*s/2,y,0,.135,.116,.29)}n.box(a,n.panel,0,o,0,s+.234,.135,.265),n.box(a,n.maple,0,o+.072,0,s+.284,.042,.272),n.box(a,n.walnut,0,.009,0,s,.016,.224),n.box(a,n.espresso,0,sn-.091,0,s+.14,.18,.27);let l=s-.144,c=Q(n.scene,r+t*.046,0,i+l/2),u=Q(c,-t*.046,0,-l/2),h=Q(u,0,.024,0,-re/2);Bm(n,h,l,o-.1,n.panel,n.honey);for(let p of[-1,1])n.box(a,n.espresso,p*l/2,1.179,.077,.045,2.33,.053);bs(n,Q(u,0,0,0,-t*re/2),0,1.61,.065,.79,e.number,e.name,e.color),bs(n,a,-t*(s/2+.39),1.557,.087,.599,e.name,e.number,"#3a4942"),n.box(a,n.color(e.color),0,.021,.496,s*.84,.034,.65),n.box(a,n.ivory,0,.038,.496,s*.77,.006,.515),n.box(a,n.color(e.color),0,.043,.496,s*.73,.006,.471);let f=n.color(e.color);n.disk(a,n.patina,0,2.684,.132,.071,.186),n.ball(a,n.bulb,0,2.67,.219,.092,.126,.102),n.cone(a,f,0,2.779,.204,.143,.112,.31),n.glow(a,0,2.68,.314,.69);let d=Q(n.scene);n.rooms.push({root:d,door:c,plan:e,opened:0})}function SM(n){let e=Q(n.fixed,0,0,nn-.085,re),t=Q(e,0,0,.117);Bm(n,t,1.563,2.682,n.espresso,n.panel),n.ring(t,n.gold,0,1.735,.106,.142,.019),n.ball(t,n.patina,0,1.864,.079,.061),n.box(t,n.brass,0,.639,.075,.448,.106,.031),n.box(t,n.coffee,0,.633,.093,.384,.053,.014);for(let i of[-1,1])n.box(e,n.coffee,i*.825,1.374,.101,.119,2.74,.204),n.box(e,n.honey,i*.897,1.374,.147,.042,2.75,.11),$i(n,e,1.123*i,.005,0,.346,.36,2.59,1,!1),Zt(n,e,Si(n,i<0?"#b55f39":"#d0898c"),i*2.188,1.727,.004,.556,.781),Ti(n,e,i*4.2,.56,1.62,0,.82*i);n.box(e,n.espresso,0,2.716,.095,2.95,.15,.232),n.box(e,n.honey,0,2.812,.144,3.09,.059,.228),bs(n,e,0,3.04,.105,1.045,"AI 娘公寓"),Ji(n,n.fixed,0,9.548,1.97,1.18,"#97543e"),n.prop("umbrellas",n.fixed,-1.71,.005,9.89,.661,1.216,.609,-2.43),n.shadow(n.fixed,-1.71,.023,9.89,1.26,.97);for(let i of[-1,1])wi(n,n.fixed,i*1.94,9.44,2.76,.201)}function zm(n){Hs(n,n.fixed,Um(),0,0,0,vi*2,nn*2),n.plane(n.fixed,n.cream,0,sn,0,vi*2,nn*2).rotation.x=re/2;for(let t of[-1,1])cd(n,n.fixed,t*vi,0,.16,nn*2),cd(n,n.fixed,0,t*nn,vi*2,.16);for(let t of Ro)cd(n,n.fixed,(t.minX+t.maxX)/2,(t.minZ+t.maxZ)/2,t.maxX-t.minX,t.maxZ-t.minZ);Ka(n,n.fixed,0,Eu,re,2.56),Ka(n,n.fixed,-3.445,gr,0,1.63,"厨房"),Ka(n,n.fixed,0,gr,0,2.88,"窗边餐桌"),Ka(n,n.fixed,3.435,gr,0,1.65,"盥洗间");for(let t of[-1,1]){Ka(n,n.fixed,t*Fn,Ga,-t*re/2,Au,t<0?"西廊":"东廊",t<0?"101 — 104":"105 — 109");for(let s=-2;s<3;s++)wi(n,n.fixed,t*6.353,s*4,2.65,.187);Ti(n,n.fixed,t*6.38,-9.49,1.586,0,.42),Ti(n,n.fixed,t*6.34,9.88,1.135,0,-.817),$i(n,n.fixed,t*6.336,-nn+.088,0,1.42,1.046,2.96,2,!1);let i=Q(n.fixed,t*(Fn+.086),0,0,t*re/2);for(let[s,r]of[-8.651,-5.24,-1.98,1.45,3.57,8.63].entries()){let o=[t<0?17:21,t<0?19:30,t<0?9:16,t<0?18:20,t<0?31:22,t<0?1:28][s],a=-t*r;Zt(n,i,n.photo(o),a,1.724,0,1.24,.695),bs(n,i,a,1.106,0,.435,"第 "+o+" 集")}for(let s=-4;s<5;s++){let r=s*2.16;n.box(n.fixed,n.panel,6.35*t,sn-.074,r,2.08,.146,.134).castShadow=!1}for(let s=-1;s<=1;s++)Ji(n,n.fixed,t*6.33,s*6.03,.974,5.888,t<0?"#805040":"#4f6961")}for(let t of fn)MM(n,t);for(let t of[-5.309,-1.967,1.487,4.921,8.369]){n.box(n.fixed,n.panel,0,sn-.078,t,Fn*2-.19,.156,.191).castShadow=!1,n.box(n.fixed,n.honey,0,sn-.164,t,Fn*2-.19,.026,.168).castShadow=!1;for(let i of[-1,1])n.box(n.fixed,n.panel,i*5.078,sn-.227,t,.247,.189,.202).castShadow=!1}wi(n,n.fixed,0,1.491,2.693,.413,n.sage);for(let t of[-2.865,2.865])wi(n,n.fixed,t,-1.974,2.84,.184);let[e]=Wa.map(({z:t,width:i,bottom:s,top:r,panes:o,clearWidth:a})=>$i(n,n.fixed,Fn-.086,t,-re/2,i,s,r,o,{clearWidth:a}));Bn(n,e,-2.39,3.299,.443,.918,9),Bn(n,e,2.277,3.294,.443,1.368,4),SM(n)}function Ja(n,e,t,i,s,r,o=n.teal,a=0){let l=Q(e,t,i,s,a),c=r*.185;n.box(l,n.linen,0,c*.5,0,r*.966,c*.84,r*.684),n.box(l,o,0,c*.5,r*.362,r,c,r*.06);for(let u of[-1,1])n.box(l,o,0,c*(.5+u*.47),0,r,c*.103,r*.749),n.box(l,n.brass,r*.39*u,c*.5,r*.399,r*.017,c*.995,.004);n.box(l,n.gold,0,c*.496,r*.396,r*.33,c*.207,.006)}function ji(n,e,t,i,s,r=3,o=.29){let a=[n.teal,n.claret,n.honey,n.blue,n.sage,n.espresso];for(let l=0;l<r;l++)Ja(n,e,t,i+l*o*.186,s,o,a[l%a.length],.16*Math.sin(l*2+o*3))}function $a(n,e,t,i,s,r,o=0){let a=Q(e,t,i,s,o);a.scale.setScalar(r),n.shadow(a,0,.004,0,.94,.694);for(let l of[-1,1]){n.box(a,n.espresso,l*.153,.012,0,.315,.02,.4),n.box(a,n.cream,l*.15,.037,0,.288,.036,.38);let c=n.shape("leaf"+l,()=>{let h=new xn(1,1,18,4),f=h.getAttribute("position");for(let d=0;d<f.count;d++){let p=f.getX(d)+.5,y=f.getY(d);f.setXYZ(d,(p-.5)*.294+l*.15,.054+.027*Math.sin(re*p),-y*.377)}return h.computeVertexNormals(),h}),u=n.use("folio"+l,()=>{let h=rt(384,500),f=yt(13);h.fillStyle="#fff3d9",h.fillRect(0,0,384,500),h.strokeStyle="#c49c73",h.strokeRect(14,14,356,472),h.fillStyle="#814f34",h.font="35px "+Mn,h.fillText(l<0?"第 一 天":"门口的纸箱",46,69);for(let d=0;d<14;d++)for(let p=0;p<(d%4===3?9:16);p++){let y=39+19*p,g=98+d*26;for(let m=0;m<4;m++)h.fillRect(y+f()*5,g+f()*13,4+f()*8,2.1);for(let m=0;m<3;m++)h.fillRect(y+f()*12,g+f()*5,1.8,4+f()*7)}return un(h,191,467,9),et(16777215,0,.94,ot(h))});gt(a,c,u,0,0,0)}n.box(a,n.claret,.014,.069,.131,.022,.003,.226)}function zn(n,e,t,i,s,r,o=13807840){let a=Q(e,t,i,s,.34);a.scale.setScalar(r);let l=n.use("vase",()=>et(12834493,.24,.214));n.ball(a,l,0,.108,0,.097,.119,.097),n.cone(a,l,0,.207,0,.049,.108,1.13),n.ring(a,n.brass,0,.26,0,.056,.006,!0),n.shadow(a,0,.006,0,.38,.31);let c=n.color(o),u=yt(142);for(let h=0;h<7;h++){let f=st*h/6.01,d=h===6?0:.106,p=ce(Math.sin(f)*d,h===6?.482:.391+u()*.032,Math.cos(f)*d);n.rod(a,n.sage,ce(0,.21,0),p,.006);let y=n.ball(a,n.sage,p.x*1.18,.329,p.z*1.18,.047,.014,.113);y.rotation.order="YXZ",y.rotation.set(-.19,f,.063),n.ball(a,c,p.x,p.y,p.z,.085);for(let g=0;g<12;g++){let m=st*u(),w=u()*1.66-.31,M=.078*Math.sqrt(1-w*w);Number.isFinite(M)&&n.ball(a,g%3?c:n.linen,p.x+M*Math.sin(m),p.y+w*.079,p.z+M*Math.cos(m),.027,.023,.028)}}}function Tn(n,e,t,i,s,r=n.ceramic){let o=Q(e,t,i,s);return n.shadow(o,0,.005,0,.29,.255),n.disk(o,n.ceramic,0,.015,0,.101,.022),n.cone(o,r,0,.083,0,.053,.119,1.26),n.disk(o,n.espresso,0,.143,0,.063,.004),n.ring(o,n.gold,0,.146,0,.066,.004,!0),n.ring(o,r,.066,.084,0,.036,.009),o}function ei(n,e,t,i,s,r,o,a,l=0,c=n.honey,u=3,h=n.maple){let f=Q(e,t,i,s,l),d=(r-.066)/u;n.box(f,n.espresso,0,o*.5,0,r-.061,o-.098,a-.065),n.box(f,h,0,o-.038,0,r+.012,.076,a+.012),n.box(f,n.panel,0,.083,0,r-.031,.103,a-.023);for(let p=0;p<u;p++){let y=Q(f,d*(p-(u-1)/2),.5*o+.021,a*.5-.026);n.box(y,c,0,0,0,d-.018,o-.22,.049);for(let g of[-1,1])n.box(y,c,g*(d/2-.039),0,.036,.053,o-.214,.032),n.box(y,c,0,g*(o/2-.146),.036,d-.024,.069,.032);n.ball(y,n.brass,d*.302*(p%2?-1:1),o*.23,.067,.027,.029,.032)}return n.shadow(f,0,.009,.02,r*1.396,a*1.824),f}function Ai(n,e,t,i,s,r,o=0,a){let l=Q(e,t,i,s,o),c=a?n.linen:n.color(13275740),u=a??n.color(15716516),h=r*.688;if(n.box(l,c,0,h/2,0,r,h,r*.71),n.box(l,u,0,h*.505,0,r*.139,h+.012,r*.72),n.box(l,u,0,h*.503,0,r+.006,h+.009,.082*r),n.shadow(l,0,.009,0,1.7*r,1.31*r),a){for(let f of[-1,1]){let d=n.ring(l,u,.118*r*f,h+.043,0,.104*r,.012);d.scale.y*=.53,d.rotation.z=f*.48}n.ball(l,u,0,h+.02,0,.022)}else{n.box(l,n.linen,-r*.246,h*.644,r*.357,r*.21,r*.146,.005);for(let f=0;f<7;f++)n.box(l,n.espresso,-r*(.306-f*.018),h*.666,r*.366,r*(.007+f%2*.006),r*.074,.004)}}function ja(n,e,t,i,s,r=0,o=n.ink){let a=Q(e,t,i,s,r);n.soft(a,o,0,.056,0,.264,.071,.129,.035);for(let l of[-1,1]){let c=n.ball(a,o,l*.113,.053,.026,.051,.043,.101);c.rotation.y=.34*l,n.disk(a,n.coffee,l*.05,.093,.021,.021,.024)}for(let l=0;l<4;l++){let c=l*re*.5;n.disk(a,n.color([12107430,15692120,6531218,15907668][l]),.088+.019*Math.cos(c),.091,-.022+.019*Math.sin(c),.009,.014)}n.box(a,n.honey,-.088,.092,-.014,.052,.019,.014),n.box(a,n.honey,-.088,.092,-.014,.014,.02,.052)}function Vn(n,e,t,i,s,r,o=n.bulb){let a=n.shape("five-star",()=>{let c=new Yn;for(let u=0;u<10;u++){let h=u*re/5,f=u%2?.51:1;u?c.lineTo(f*Math.sin(h),f*Math.cos(h)):c.moveTo(0,1)}return c.closePath(),new cs(c,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.035,bevelSegments:2})}),l=gt(e,a,o,t,i,s);return l.scale.setScalar(r),o===n.bulb&&n.glow(e,t,i,s+r*.12,r*4.21),l}function Qa(n,e,t,i,s,r,o,a=.195){let l=Q(e,t,i,s,o);n.box(l,n.cream,0,.004,0,a,.006,a*.822),Hs(n,l,n.photo(r),0,.008,-.057*a,.916*a,.546*a)}function xr(n,e,t,i,s,r,o,a=.267){let l=ce(t-r*.5,i,s);for(let c=1;c<=o;c++){let u=c/o,h=ce(t+r*(u-.5),i-a*Math.sin(re*u),s);n.rod(e,n.brass,l,h,.007),c<o&&(n.rod(e,n.brass,h,h.clone().add(ce(0,-.072,0)),.006),Vn(n,e,h.x,h.y-.122,s,.052+.032*(c%2))),l=h}}function Pu(n,e,t,i,s,r=0,o=1){let a=Q(e,t,i,s,r);a.scale.setScalar(o);let l=n.linen,c=n.color(16762812),u=n.color(10651069);n.ball(a,l,0,.183,0,.148,.177,.104),n.ball(a,l,0,.394,0,.194,.16,.147);for(let h of[-1,1]){let f=Q(a,h*.123,.433,.006);f.rotation.z=h*.289,n.ball(f,l,h*.029,-.063,0,.069,.213,.066),n.ball(f,c,h*.029,-.075,.046,.041,.164,.028),n.ball(a,l,h*.097,.076,.057,.078,.075,.093),n.ball(a,l,h*.131,.19,.072,.054,.09,.057).rotation.z=h*.54,n.ball(a,c,h*.108,.362,.121,.026,.011,.004);let d=Q(a,h*.061,.404,.14);n.tube(d,n.espresso,[ce(-.022,0,-.004),ce(0,-.012,.005),ce(.023,0,-.004)],.004,8),n.ball(a,u,h*.053,.265,.129,.06,.037,.022).rotation.z=h*.348}return n.ball(a,n.coffee,0,.377,.149,.012,.008,.005),n.ball(a,u,0,.267,.153,.021),Vn(n,a,-.182,.347,.082,.041,u),a}function Iu(n,e,t,i,s){let r=Q(e,t,i,s,.068);n.box(r,n.panel,0,.014,0,.497,.029,.34);for(let l of[-1,1])n.box(r,n.honey,0,.065,l*.166,.5,.103,.023),n.box(r,n.honey,l*.241,.065,0,.021,.103,.326);for(let l=0;l<4;l++){let c=.107*(l-1.5);n.disk(r,n.color([14920376,9859487,14793347,6393988][l]),c,.114,.024,.042,.129);for(let u of[.044,.183])n.disk(r,n.linen,c,u,.024,.05,.012)}let o=Q(r,.018,.219,-.093);o.rotation.x=-.239,n.ring(o,n.panel,0,0,0,.162,.014);let a=n.use("needle",()=>{let l=rt(256,256);return l.fillStyle="#fff1d6",l.fillRect(0,0,256,256),Pn(l,128,128,101,"#994e5d",9),et(16777215,0,.86,ot(l))});gt(o,n.shape("hoop",()=>new oa(.156,36)),a,0,0,0)}function el(n,e,t,i,s,r=n.bulb){let o=Q(e,t,i,s),a=n.use("jar",()=>new Qt({color:14349823,transparent:!0,opacity:.29,roughness:.17,metalness:.23,depthWrite:!1}));n.cone(o,a,0,.112,0,.091,.221,.98);for(let l of[.014,.22])n.ring(o,n.ceramic,0,l,0,.088,.006,!0);if(n.disk(o,n.honey,0,.243,0,.089,.034),r===n.bulb)Vn(n,o,0,.111,.029,.068);else{n.disk(o,r,0,.065,0,.078,.094);for(let l=0;l<15;l++){let c=l*st/15;n.ball(o,l%2?n.ivory:n.honey,.059*Math.cos(c),.111+.016*Math.sin(3*c),.058*Math.sin(c),.013)}}}function Vm(n,e,t,i,s){let r=Q(e,t,i,s);n.ring(r,n.brass,0,.329,0,.234,.012),n.disk(r,n.patina,0,.034,0,.135,.064),n.disk(r,n.brass,0,.083,0,.029,.125);let o=n.use("moon",()=>{let a=rt(512,256),l=yt(782);a.fillStyle="#ffe9be",a.fillRect(0,0,512,256);for(let c=0;c<800;c++)a.fillStyle=l()<.5?"#aa785225":"#ecbd8b2f",a.beginPath(),a.arc(l()*512,l()*256,l()**4*27,0,st),a.fill();return Ft(ot(a))});n.ball(r,o,0,.329,0,.195),n.glow(r,0,.329,0,1.079),n.ring(r,n.gold,0,.329,0,.226,.006,!0).rotation.x-=.44}function ud(n,e,t,i,s,r=0,o=1){let a=Q(e,t,i,s,r);a.scale.setScalar(o);let l=n.use("aeroplane",()=>{let c=et(16775656);return c.side=Nt,c});for(let c of[-1,1]){let u=n.shape("wing"+c,()=>{let h=new _t;return h.setAttribute("position",new nt([0,.06,-.238,.164*c,.126,.154,.02*c,.083,.131,0,.06,-.238,.02*c,.083,.131,0,0,.15],3)),h.computeVertexNormals(),h});gt(a,u,l,0,0,0)}return a}function hd(n,e,t,i,s,r=0){let o=Q(e,t,i,s);n.box(o,n.panel,0,0,0,1.41,.816,.04),n.box(o,n.color(12683607),0,0,.019,1.358,.766,.037);for(let a=0;a<6;a++){let l=Q(o,(a%3-1)*.396,.156-Math.floor(a/3)*.318,.054);if(l.rotation.z=.147*Math.sin(a*3.976+.8),a===2&&r)n.box(l,n.linen,0,0,0,.362,.275,.007),n.plane(l,n.photo(r),0,.013,.006,.322,.201);else{n.box(l,n.color([16642758,16763589,12445404,15460351][a%4]),0,0,0,.265,.242,.009);for(let c=0;c<4;c++)n.box(l,n.patina,-.011,.048-c*.029,.007,.137+.036*Math.sin(c+a),.005,.004)}n.ball(l,n.claret,0,.106,.019,.014)}}function Hm(n,e){let t=n.use("monitor",()=>{let r=rt(768,432),o=yt(33),a=r.createLinearGradient(0,0,0,432);a.addColorStop(0,"#211744"),a.addColorStop(.71,"#8057cd"),a.addColorStop(1,"#e8a2b3"),r.fillStyle=a,r.fillRect(0,0,768,432),r.fillStyle="#fff8cf";for(let l=0;l<170;l++)un(r,o()*768,o()*284,1+o()*5);r.beginPath(),r.arc(214,141,79,0,st),r.fill(),r.fillStyle="#553f95",r.beginPath(),r.arc(247,108,84,0,st),r.fill();for(let l=0;l<3;l++)for(let c=0;c<24;c++){let u=20+Math.floor(o()*25),h=42+Math.floor(o()*153)-l*16;r.fillStyle=["#703aa4","#452e75","#251d4d"][l],r.fillRect(c*34,432-h,u,h);for(let f=0;f<h;f+=12)o()>.36&&(r.fillStyle=o()<.61?"#db88fa":"#f8d493",r.fillRect(c*34+8,441-h+f,5,6))}return Ft(ot(r))}),i=n.use("rgb",()=>new zt({color:10585599,toneMapped:!1}));for(let r of[-1,1]){let o=Q(e,.375*r,0,-.053,-r*.212);n.box(o,n.ink,0,.023,0,.269,.037,.188),n.box(o,n.ink,0,.179,0,.052,.334,.042),n.box(o,n.ink,0,.426,0,.743,.432,.06),n.plane(o,t,0,.432,.032,.711,.397),n.box(o,i,0,.226,.035,.574,.006,.006)}let s=Q(e,-.031,.014,.202,-.039);n.box(s,n.ink,0,.018,0,.527,.038,.155);for(let r=0;r<14;r++)for(let o=0;o<4;o++)(r===3||r===4)&&o===2||n.box(s,(o+r)%5?n.coffee:i,(r-6.5)*.036,.046,(o-1.5)*.035,.032,.021,.031);for(let r of[-1,1])n.box(s,i,.341,.022,.031+r*.019,.033,.033,.033).rotation.y=.217*r;n.ball(e,n.ink,.5,.036,.223,.049,.039,.069),n.ring(e,n.coffee,.74,.322,.048,.12,.02);for(let r of[-1,1])n.ball(e,n.claret,.74+r*.098,.241,.051,.037,.084,.06)}function Gm(n,e,t,i,s){let r=Q(e,t,i,s),o=n.shape("folding-fan",()=>new ga(.182,.592,44,1,.211,re-.422)),a=n.use("fine china",()=>et(5012637,.04,.45));gt(r,o,n.linen,0,0,0);for(let l=0;l<=18;l++){let c=.211+(re-.422)*l/18;n.rod(r,l%3?n.maple:n.brass,ce(0,0,.008),ce(Math.cos(c)*.601,Math.sin(c)*.601,.008),.006),l%2===0&&Vn(n,r,Math.cos(c)*.461,Math.sin(c)*.461,.012,.039,a)}n.ball(r,n.brass,0,0,.017,.037),n.rod(r,n.claret,ce(0,0,0),ce(0,-.186,0),.009),n.cone(r,n.claret,0,-.22,0,.029,.11,.29)}function Lu(n,e,t,i,s,r=!1){let o=Q(e,t,i,s,-.174),a=n.color(13142608),l=n.color(15185013);n.shadow(o,0,.004,0,.604,.469);let c=n.shape("bag",()=>{let h=new Nn(.153,.134,.258,12,5,!0),f=h.getAttribute("position");for(let d=0;d<f.count;d++){let p=f.getX(d),y=f.getY(d),g=f.getZ(d),m=y>.12?1:0;f.setXYZ(d,p*(1+.154*Math.abs(Math.sin(71*g+14*y))),y+m*.034*Math.sin(47*p),g*.712)}return h.computeVertexNormals(),h}),u=n.use("brown-paper",()=>{let h=et(13011540);return h.side=Nt,h});gt(o,c,u,0,.131,0),n.box(o,a,0,.017,0,.246,.035,.133);for(let h=0;h<9;h++){let f=st*h/9,d=Q(o,Math.cos(f)*.091,.259+.052*Math.sin(4.236*h),Math.sin(f)*.052,.319*h);if(r)n.ball(d,n.color(h%2?8271390:10437926),0,0,0,.048,.053,.043),n.ball(d,l,0,-.028,0,.043,.029,.04),n.cone(d,n.espresso,0,.046,0,.02,.034,.073);else{d.rotation.z=.528*Math.sin(f),d.rotation.x=1.239,n.disk(d,n.color(14787418),0,0,0,.067,.029),n.disk(d,n.color(16569228),0,.013,0,.062,.012);for(let p=0;p<5;p++){let y=st*p/5;n.ball(d,n.espresso,.042*Math.cos(y),.019,.039*Math.sin(y),.007,.004,.007)}}}n.box(o,n.linen,0,.158,.112,.138,.076,.003),Vn(n,o,0,.159,.118,.029,r?n.walnut:n.claret)}function Wm(n,e,t,i,s){let r=Q(e,t,i,s,.289);n.rod(r,n.brass,ce(0,0,0),ce(0,.826,0),.009),n.ring(r,n.brass,0,-.016,0,.077,.012);let o=Q(r,0,-.123,0);Vn(n,o,0,-.19,0,.26);for(let a of[-1,1]){let l=Q(o,0,-.19,a*.067),c=ce(0,.271,0);for(let u=1;u<=10;u++){let h=re*u/5,f=u%2?.129:.271,d=ce(Math.sin(h)*f,Math.cos(h)*f,0);n.rod(l,n.brass,c,d,.009),c=d}}n.rod(r,n.gold,ce(0,-.451,0),ce(0,-.652,0),.006),n.cone(r,n.brass,0,-.701,0,.031,.142,.34)}function Xm(n,e,t){let i=(o,a)=>n.ball(e,n.brass,o,a,-.352,.016),s=Q(e,0,0,-.343);s.rotation.z=-.068,n.box(s,n.color(4929113),.006,-.009,-.013,.452,.362,.006),n.soft(s,n.cream,0,0,0,.45,.358,.01,.003),n.plane(s,t,0,.019,.006,.412,.2747);for(let o of[-1,1]){let a=.522*o,l=.186-.068*a;i(a,l),i(.36*o,-.123),n.rod(e,n.brass,ce(a,l,-.353),ce(0,.186,-.36),.0033);let c=Q(s,o*.157,.18,0);c.rotation.z=-.104*o,n.soft(c,n.maple,0,0,.012,.021,.073,.012,.003),n.soft(c,n.honey,0,0,-.012,.021,.073,.012,.003),n.box(c,n.patina,0,0,.018,.023,.007,.004);let u=ce(.36*o,-.123,-.346),h=ce(.36*o,o>0?.163:.21,-.346);n.rod(e,n.brass,u,h,.002);for(let f of[.08,.46,.87]){let d=u.clone().lerp(h,f);Vn(n,e,d.x,d.y,d.z+.01,f===.46?.044:.024)}}let r=rt(900,144);r.translate(450,71),r.rotate(-.025),r.fillStyle="#643750",r.textBaseline="middle",r.textAlign="center",r.font='105px Notes,"LXGW WenKai","Kaiti SC",serif',r.fillText("齐了呀。",15,0),n.plane(s,Ft(ot(r),!0),0,-.149,.006,.301,.04816)}function TM(n,e,t,i){let s=ei(n,e,t,.01,i,1.004,.866,.559,0,n.blue,2,n.espresso),r=rt(512,384),o=yt(133),a=r.createLinearGradient(0,0,0,384);a.addColorStop(0,"#9ce2dd"),a.addColorStop(.43,"#438c9d"),a.addColorStop(1,"#124255"),r.fillStyle=a,r.fillRect(0,0,512,384);for(let f=0;f<70;f++){r.beginPath();let d=o()*582,p=o()*.052;r.moveTo(d,0),r.lineTo(d+20*o(),0),r.lineTo(d-162,385),r.lineTo(d-212,385),r.fillStyle="rgba(216,254,255,"+p+")",r.fill()}for(let f=0;f<104;f++)r.strokeStyle="#e1fbff79",r.beginPath(),r.arc(512*o(),384*o(),o()*6,0,st),r.stroke();let l=Ft(ot(r));n.plane(s,l,0,1.223,-.204,.931,.671);let c=new Qt({color:10084584,transparent:!0,opacity:.134,depthWrite:!1,roughness:.256});n.box(s,c,0,1.221,.01,.941,.673,.464);for(let f of[-1,1])n.box(s,n.patina,f*.467,1.22,.24,.028,.719,.031),n.box(s,n.espresso,0,1.223+f*.344,.007,.978,.051,.5);n.box(s,n.light,0,1.531,.215,.901,.01,.018);for(let f=0;f<56;f++)n.ball(s,f%2?n.ivory:n.maple,.835*(o()-.5),.924,.328*(o()-.5),.026+o()*.034,.036,.047);for(let f of[-1,1])for(let d=0;d<5;d++){let p=Q(s,f*(.278+.033*d),.912,.162-.059*d,.53*d),y=.11+o()*.204;n.tube(p,d%2?n.teal:n.sage,[ce(0,0,0),ce(-.047,y*.54,0),ce(.019,y*.77,0),ce(0,y,0)],.007);for(let g=0;g<4;g++)n.ball(p,n.sage,.026*(g%2?1:-1),y*(.39+g*.17),0,.016,.036,.012).rotation.z=g%2?-.64:.74}let u=Q(n.scene);u.position.copy(s.localToWorld(ce(0,1.25,0)));for(let f=0;f<4;f++){let d=Q(u),p=n.color([16741945,16044961,15499842,15517289][f]);n.ball(d,p,0,0,0,.073,.035,.03),n.ball(d,n.ceramic,.023,-.004,0,.01,.034,.03);for(let y of[-1,1])n.ball(d,n.coffee,.042,.008,y*.023,.005),n.ball(d,p,-.073,y*.016,0,.033,.015,.006).rotation.z=-y*.469;n.moves.push(y=>{u.visible=e.visible;let g=y*(.61+f*.082)+f*re*.5;d.position.set(.283*Math.sin(g),.044*Math.sin(y*1.13+f)+f*.084-.128,.153*Math.cos(g)),d.rotation.y=Math.atan2(.153*Math.sin(g),.283*Math.cos(g)),d.rotation.z=.12*Math.sin(y*2+f)})}let h=Q(s,0,2.327,-.236);n.ring(h,n.espresso,0,0,0,.322,.029),n.ring(h,n.gold,0,0,.025,.325,.006);for(let f=0;f<8;f++){let d=Q(h);d.rotation.z=f*re/4,n.rod(d,n.panel,ce(0,0,0),ce(0,.423,0),.016),n.ball(d,n.brass,0,.426,0,.026,.048,.026)}n.ball(h,n.brass,0,0,0,.084,.084,.041)}function wM(n,e,t,i){let s=Q(e,t,0,i,-1.721);n.shadow(s,0,.036,0,1.106,.906);for(let o=0;o<3;o++){let a=Q(s,0,0,0,o*st/3);n.rod(a,n.espresso,ce(.328,.021,0),ce(.064,1.009,0),.028),n.rod(a,n.brass,ce(.202,.486,0),ce(.011,.517,0),.014),n.rod(a,n.gold,ce(.219,.412,0),ce(.049,1.01,0),.011)}n.disk(s,n.espresso,0,1.043,0,.099,.095),n.ball(s,n.brass,0,1.104,0,.082);let r=Q(s,0,1.263,0);r.rotation.x=re/2+.307;for(let[o,a,l,c]of[[-.329,.133,.28,n.ink],[-.056,.102,.282,n.blue],[.191,.081,.216,n.brass],[.368,.048,.21,n.ink]])n.disk(r,c,0,o,0,a,l),n.disk(r,n.brass,0,o-.5*l,0,a+.009,.04);n.disk(r,n.teal,0,-.485,0,.12,.016),n.ring(r,n.gold,0,-.492,0,.118,.009,!0),n.disk(r,n.gold,0,.471,0,.061,.017)}function AM(n,e,t,i){let s=Q(e,t,0,i);n.shadow(s,0,.028,0,1.688,1.453);for(let r=0;r<4;r++){let o=Q(s,0,0,0,re/4+re*r/2);n.rod(o,n.espresso,ce(.341,.019,0),ce(.283,.37,0),.041),n.disk(o,n.brass,.339,.049,0,.042,.054),n.box(o,n.panel,.244,.257,0,.038,.078,.492)}n.disk(s,n.espresso,0,.354,0,.502,.082),n.disk(s,n.panel,0,.402,0,.511,.021),n.ring(s,n.brass,0,.414,0,.481,.008,!0),n.prop("tea",s,.045,.416,-.019,.62,.237,.62,.966),n.shadow(s,.045,.417,-.02,.89,.889),Tn(n,s,-.298,.417,.136),el(n,s,-.297,.417,-.197,n.color(15383107));for(let r of[-.729,.715])n.ball(s,n.sage,r,.099,.012,.314,.095,.29),n.ring(s,n.ivory,r,.123,.012,.288,.008,!0)}function km(n,e,t,i,s,r){let o=Q(e,t,i,s);for(let[a,l]of[[0,n.espresso],[.134,n.panel]])n.ring(o,l,0,0,a,r,.026);for(let a of[-.33,.024,.345]){let l=2*Math.sqrt(r*r-a*a);n.box(o,n.panel,0,a,.077,l,.032,.195),n.box(o,n.brass,0,a+.008,.176,l,.007,.008)}for(let a of[-1,1])n.box(o,n.panel,a*r*.516,.184,.076,.027,.332,.19),n.box(o,n.panel,a*r*.342,-.153,.076,.027,.339,.19);for(let a of[-1,0,1]){let l=Q(o,a*r*.58,-.308,.083);l.scale.setScalar(1-.19*Math.abs(a));let c=a?n.blue:n.ceramic;n.ball(l,c,0,.096,0,.093,.108,.089),n.cone(l,c,0,.204,0,.039,.119,1.35);for(let u=0;u<3;u++)n.ring(l,a?n.linen:n.blue,0,.062+u*.017,0,.092,.004,!0)}ji(n,o,r*.17,.043,.099,3,.274),Tn(n,o,-.162,.047,.089),Tn(n,o,0,.368,.073)}function qm(n,e,t,i,s,r){let o=Q(e,t,i,s),a=n.color(r);for(let l=0;l<8;l++){let c=Q(o);c.rotation.z=l*re/4,n.ball(c,a,0,.183,0,.081,.177,.061),n.ball(c,n.ivory,0,.138,.043,.019,.111,.014)}n.ball(o,n.bulb,0,0,.072,.103,.103,.064),n.glow(o,0,0,.108,.942)}function Ym(n,e,t){let i=t.north,s=t.south,{extra:r}=Un(t);switch(t.number){case"101":qm(n,e,-10.548,2.196,i+.147,15633743);break;case"102":TM(n,e,r[0].x,r[0].z);break;case"103":n.prop("armchair",e,r[0].x,.018,r[0].z,1.108,1.292,1.116,1.283,"#f0e2ff"),n.shadow(e,r[0].x,.032,r[0].z,1.729,1.93),Po(n,e,r[1].x,.017,r[1].z,1.693),zn(n,e,-11.233,.856,s-.504,.771,13214199);break;case"104":for(let o=0;o<7;o++)Vn(n,e,-8.976-.218*o,1.764+.454*Math.sin(o*2),s-.134,.044+o*.009);break;case"105":km(n,e,10.512,2.093,i+.139,.619);break;case"106":wM(n,e,r[0].x,r[0].z);break;case"107":for(let o=0;o<3;o++)qm(n,e,10.515+.427*o,1.969+.193*Math.cos(o*3.32),i+.194,[15966634,11247858,15383683][o]);n.rod(e,n.brass,ce(8.93,2.728,s-.577),ce(8.93,3.48,s-.577),.01);break;case"108":n.box(e,n.ink,10.504,1.962,i+.113,3.274,2.146,.057);for(let o=0;o<27;o++)n.box(e,n.color(o%2?2303030:3157057),9.027+o*.114,1.961,i+.164,.09,2.071,.064);for(let o of[1.027,2.921])n.box(e,n.bulb,10.495,o,i+.198,3.096,.014,.014);break;case"109":km(n,e,9.092,2.157,i+.146,.769),AM(n,e,r[0].x,r[0].z);for(let o=0;o<3;o++){let a=10.694+.674*o;n.rod(e,n.brass,ce(a,3.293,i+.271),ce(a,2.677+o%2*.26,i+.271),.006);let l=Q(e,a,2.32+o%2*.26,i+.271);n.ball(l,n.bulb,0,0,0,.168,.295,.163);for(let c of[-.279,.279])n.disk(l,n.espresso,0,c,0,.107,.061);for(let c=-4;c<=4;c++)n.ring(l,n.brass,0,c*.052,0,.168*Math.sqrt(1-(c*.052/.295)**2),.005,!0);n.glow(l,0,0,.166,1.024)}break}}var Km={101:["#f6dbc7","#ab6346","#fff4df",31],102:["#b7ced7","#3b647c","#dfeefe",9],103:["#d8c6e3","#896e95","#f8ecff",19],104:["#655987","#624477","#eddbff",17],105:["#d4e5dc","#396e81","#f0fffa",22],106:["#444f74","#3e4b74","#e4e7ff",20],107:["#fae0eb","#b37294","#ffe6f3",16],108:["#423952","#81363d","#f5dbe4",30],109:["#70857a","#345046","#ecf7e9",21]};function Zm(n,e){let[t,i]=Km[e.number];return n.use("wall"+t,()=>{let s=rt(1024,512),r=yt(Number(e.number));if(s.fillStyle=t,s.fillRect(0,0,1024,512),["104","106","108"].includes(e.number)){s.fillStyle="#ffe9cb";for(let o=0;o<90;o++){let a=r()*1024,l=r()*512;un(s,a,l,2+r()**4*9,4)}for(let o=0;o<5;o++){s.strokeStyle="#ffe9cb56",s.beginPath();let a=r()*938,l=r()*482;for(let c=0;c<5;c++){let u=a+c*18,h=l+r()*74;s.lineTo(u,h),s.fillRect(u-2,h-2,4,4)}s.stroke()}}else if(e.number==="102"){s.strokeStyle="#f4eadb93",s.lineWidth=2;for(let o=0;o<16;o++)for(let a=-1;a<9;a++)for(let l=0;l<4;l++)s.beginPath(),s.arc(128*a+o%2*64,o*32+35,48-l*9,re*1.083,re*1.917),s.stroke()}else{for(let o=0;o<18;o++)s.fillStyle=i+"18",s.fillRect(o*64,0,16,512),s.fillStyle="#fff8e13d",s.fillRect(o*64+22,0,4,512);for(let o=0;o<4;o++)for(let a=0;a<8;a++)Pn(s,a*128+32+64*(o%2),o*128+57,28,e.number==="109"?"#f3d7bd55":i+"65",e.number==="105"?12:8)}return et(16777215,0,.917,ot(s))})}function EM(n,e,t){let{bed:i}=Un(t),s=Q(e,i.x,0,i.z);for(let r of[-1.09,1.09])for(let o of[-.67,.67]){n.disk(s,n.brass,r,1.42,o,.021,2.809,9),n.ball(s,n.gold,r,2.869,o,.053,.076,.053);for(let a=0;a<5;a++){let l=n.ball(s,n.linen,r+.038*a*(r<0?1:-1),2.589,o,.056,.209+.099*(4-a),.054);l.rotation.z=.18*r}}for(let r of[-.671,.671]){n.rod(s,n.brass,ce(-1.09,2.762,r),ce(1.09,2.762,r),.024);for(let o=0;o<5;o++){let a=n.ball(s,n.linen,-.872+.436*o,2.721,r,.294,.171,.057);a.rotation.z=.113*Math.sin(o*re/2)}xr(n,s,0,2.788,r+.046,2.09,8,.269)}}function RM(n,e,t,i,s){let r=Q(e,t,i,s);n.rod(r,n.brass,ce(0,0,0),ce(0,-.247,0),.006),n.cone(r,n.color(11708382),0,-.328,0,.117,.213,.322),n.ring(r,n.gold,0,-.436,0,.117,.009,!0);let o=Q(r,0,-.407,0);n.ball(o,n.gold,0,-.061,0,.036),n.rod(o,n.patina,ce(0,0,0),ce(0,-.248,0),.005),n.box(o,n.color(12967162),0,-.323,0,.086,.21,.014),Vn(n,o,0,-.324,.009,.031),n.moves.push(a=>{o.rotation.z=.138*Math.sin(a*3.6)+.04*Math.cos(a*1.7),o.rotation.y=.51+.33*Math.sin(a*2.1)})}function CM(n,e,t){let{side:i,north:s,south:r,number:o}=t,a=Un(t),l=x=>Q(e,x.x,0,x.z,x.yaw),[,c,u,h]=Km[o],f=n.color(c),d=t.south-t.north;n.plane(e,Zm(n,t),10.203*i,2.045,s+.086,5.39,2.36),n.plane(e,Zm(n,t),10.203*i,2.045,r-.086,5.39,2.36).rotation.y=re;let p=$i(n,e,i*12.909,t.middle+d*.056,-i*re/2,d*.432,.746,3,3);Bn(n,p,i*d*.167,3.31,.441,.92,Number(o));let y=c;Ji(n,e,a.rug.x,a.rug.z,a.rug.w,a.rug.d,y,["105","103","109","102"].includes(o));let g=l(a.bed);n.prop("bed",g,0,.009,0,1.454,1.316,2.32,0,u),n.shadow(g,0,.029,0,1.994,3.229);let m=Cu(n,c);m.side=Nt;let w=n.shape("quilt",()=>{let x=new xn(1,1,48,20),S=x.getAttribute("position");for(let E=0;E<S.count;E++){let I=S.getX(E)*2,L=S.getY(E),N=Math.abs(I),C=.749-.042*N*N-.085*Math.pow(N,5)-.328*Math.pow(N,13)+.006*Math.cos(33*L+4*I)+.004*Math.sin(I*34+L*3);S.setXYZ(E,.677*Math.sin(I*re*.48),C,.197-L*.342)}return x.computeVertexNormals(),x}),M=new wt(w,m);M.receiveShadow=!0,g.add(M);let _=l(a.desk);n.prop("desk",_,0,.005,0,1.862,.923,.78,0,u),n.shadow(_,0,.013,.025,2.534,1.158),n.prop("chair",_,0,.005,.657,.572,1.076,.581,re+i*.142,u),n.shadow(_,0,.02,.634,.918,.951);let b=Q(_,0,.867,.015),v=l(a.dresser);if(o==="104"||o==="105"?(n.prop("shelf",v,0,.01,.035,1.824,2.418,.579,0,u),n.shadow(v,0,.031,.03,2.458,1.07),Bn(n,v,-.794,2.512,.364,.999,Number(o)),Ti(n,v,.543,.046,.721,2.429),o==="104"&&xr(n,v,0,2.504,.592,1.963,10,.358)):(ei(n,v,0,0,.014,1.811,.842,.532,0,f,3,n.honey),Zt(n,v,n.photo(h,!0),-.365,1.929,.268-.536,.834,1.18),Zt(n,v,Si(n,c),.627,1.924,-.268,.528,.773)),Ti(n,e,a.plant.x,a.plant.z,o==="109"?1.462:1.357,0,i*.341),wi(n,e,i*10.587,t.middle+.352,2.689,.253,f),o!=="108"&&Po(n,b,-.671,0,-.049,.748),["104","106","105","108","107","109"].includes(o)||Zt(n,e,n.photo(h,!0),i*11.738,2.113,s+.093,.82,1.164),o!=="101"&&o!=="106"&&o!=="108"&&ji(n,b,.614,.004,-.026,3,.303),!["108","106","101","105","107","109"].includes(o)){n.box(_,n.panel,0,1.945,-.235,1.754,.058,.323);for(let x of[-.657,.657])n.box(_,n.brass,x,1.809,-.288,.045,.227,.182);ji(n,_,-.503,1.975,-.231,4,.369),n.prop("mint",_,.574,1.977,-.221,.332,.39,.316),Bn(n,_,.743,2.176,-.039,.589,27)}switch(o){case"101":hd(n,_,0,1.789,-.336,31),$a(n,b,-.098,.002,.076,.894,.186),ji(n,b,.623,.001,-.057,4,.324),Tn(n,b,.458,.001,.201),Pu(n,g,.034,.769,-.241,-.498,1.058),Ai(n,e,-11.763,.004,r-.436,.54,-.193),Ai(n,e,-11.766,.38,r-.433,.372,.132),zn(n,v,.614,.853,.007,.977,16751181),Ai(n,v,-.555,.849,0,.526,.18),Iu(n,v,.041,.849,.029),Qa(n,b,-.434,.007,.214,31,-.105);break;case"102":n.prop("whale",g,-.039,.764,-.141,.611,.389,.861,.736),Tn(n,b,-.115,.005,.117,n.blue),Tn(n,b,.181,.005,.064),Lu(n,v,-.223,.849,.065),n.prop("whale",v,.507,.849,0,.326,.209,.452,-.651);for(let x=0;x<7;x++)n.ring(e,n.ivory,a.extra[0].x+.33*Math.sin(x),1.743+x*.155,s+.099,.046+x%3*.034,.009);break;case"103":EM(n,e,t),Iu(n,b,-.018,0,.081),Tn(n,v,.29,.851,.078),Tn(n,v,.559,.851,-.064),$a(n,v,-.31,.852,.071,.958,-.168);break;case"104":xr(n,e,-9.064,3.028,s+.603,2.789,9,.667),Wm(n,e,-8.917,2.654,r-.532);for(let x=0;x<4;x++)el(n,b,-.29+x*.192,.005,.132+.092*Math.sin(x*2));n.episodes.some(x=>x.number===33&&x.photos.length===6)&&Xm(n,Q(_,0,1.49,0),n.photo(33,!1,4)),n.prop("camera",_,.011,1.98,-.226,.29,.284,.156,.167);for(let x=0;x<7;x++){let S=-11.484+.87*Math.cos(x),E=s+1.356+.324*Math.sin(x),I=2.063+x%4*.17;n.rod(e,n.gold,ce(S,3.38,E),ce(S,I,E),.004),Vn(n,e,S,I,E,.102)}Zt(n,e,n.photo(10,!0),-11.011,1.981,r-.094,.739,1.043,re);break;case"105":Gm(n,e,9.16,1.535,s+.152),n.prop("mint",b,.029,.003,.012,.463,.538,.427),Lu(n,b,-.372,.005,.144),Ai(n,b,.57,.175,.038,.232,.118,n.brass),Zt(n,e,n.photo(22,!0),11.789,2.149,s+.093,.849,1.205);for(let x=0;x<3;x++)n.soft(g,n.linen,0,.802+.086*x,.261,.476,.085,.336,.034);break;case"106":Vm(n,b,.562,.005,.041),hd(n,_,-.093,1.683,-.332,27),ud(n,b,-.13,.005,.103,-.473);for(let x=0;x<3;x++)n.box(b,n.color([16765648,16769173,11391975][x]),-.411+.143*x,.012,.258,.115,.006,.121);Tn(n,v,.469,.852,0),Ja(n,v,.121,.85,-.097,.284),ji(n,v,-.565,.849,.047,3,.388);for(let x=0;x<3;x++){let S=10.564+x*.763,E=2.062+.217*x,I=s+.402+.256*x,L=ud(n,e,S,E,I,-.817+x*.186,1.042+.135*x);n.rod(e,n.gold,ce(S,3.34,I),ce(S,E+.078,I),.004),n.moves.push(N=>{L.rotation.z=.124*Math.sin(N*.741+x*.65)})}break;case"107":Pu(n,g,0,.768,-.171,.538,1.162),Pu(n,b,.293,.014,-.109,.076,.655),Iu(n,b,-.114,.009,.061),zn(n,v,-.62,.85,.092,.816,16751029),Lu(n,v,.199,.85,.009,!0),RM(n,e,8.93,2.728,r-.577),xr(n,e,9.491,2.817,s+.396,2.924,8,.441),Zt(n,e,n.photo(16,!0),9.137,1.921,s+.094,.691,.946);break;case"108":Hm(n,b),ja(n,v,.577,.851,0,-.24,n.claret),ja(n,v,.095,.85,.04,.25,n.ink),n.prop("camera",v,-.595,.851,.036,.315,.29,.17,-.135);for(let x=0;x<9;x++){let S=x/9*st,E=.149+.641*Math.sin(S),I=2.305+.368*Math.cos(S),L=x%3?n.use("rgb-tile"+x%3,()=>new Qt({color:x%2?9011185:10980607,emissive:x%2?4540348:10641625,emissiveIntensity:.606})):n.bulb,N=new wt(n.shape("honeycomb",()=>new Nn(.146,.146,.028,6)),L);N.position.set(E,I,-.244),N.rotation.x=re/2,_.add(N)}break;case"109":for(let x=0;x<3;x++)el(n,b,-.27+.244*x,0,.046,n.color(15179588));Ai(n,v,-.31,.851,.031,.381,-.147,n.brass),Ai(n,v,.265,.851,.033,.416,.134,n.claret),zn(n,b,-.488,.004,.096,.632,15711319);break}}function Jm(n){for(let{root:e,plan:t}of n.rooms)CM(n,e,t),Ym(n,e,t)}function Nu(n,e=!1){return n.use("tiles"+e,()=>{let t=rt(512,512);t.fillStyle="#bdada5",t.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let s=0;s<4;s++){let r=128*i,o=128*s;t.fillStyle="#fffdf5",t.fillRect(r+2,o+2,124,124),t.fillStyle=e?["#d3e0dc","#dee9e6","#c0dbd7"][(i+s)%3]:["#f4e4ca","#f2e6db","#fbe7cf"][(i+2*s)%3],t.fillRect(r+5,o+5,120,120),(i+s)%2===0&&(t.save(),t.translate(r+3,o+3),t.rotate(re/4),t.fillStyle=e?"#779699":"#b27d57",t.fillRect(-12,-12,24,24),t.restore())}return et(16777215,.035,.32,ot(t,3,2))})}function $m(n,e,t,i,s,r,o){let a=Q(e,t,i,s);n.disk(a,n.coffee,0,.017,0,.27,.034),n.ring(a,n.patina,0,.039,0,.225,.012,!0);for(let l=0;l<4;l++)n.box(Q(a,0,0,0,re*l/2),n.ink,.186,.059,0,.187,.034,.038);n.cone(a,r,0,.211,0,.195,.279,1.16),n.ring(a,n.gold,0,.339,0,.228,.01,!0);for(let l=0;l<24;l++){let c=st*l/24,u=Q(a,0,.217,0,c),h=n.box(u,n.ivory,0,0,.215,.028,.028,.006);h.rotation.z=re/4,l%2===0&&n.box(u,n.ivory,0,.041,.219,.009,.031,.006)}for(let l of[-1,1]){let c=n.ring(a,r,l*.249,.282,0,.067,.021,!0);c.scale.x*=1.11}if(!o)n.ball(a,r,0,.356,0,.228,.064,.228),n.disk(a,n.gold,0,.428,0,.035,.064),n.ball(a,n.ink,0,.46,0,.057,.027,.057);else{n.disk(a,n.color(12994594),0,.35,0,.222,.005);for(let u=0;u<17;u++){let h=st*u/17,f=.106+.06*Math.sin(h*3);n.ball(a,n.color([16765559,15441975,7640133][u%3]),Math.sin(h)*f,.35,Math.cos(h)*f,.021,.011,.027)}n.rod(a,n.honey,ce(.092,.334,-.076),ce(.284,.632,-.123),.019);let l=Q(n.scene);l.position.copy(a.localToWorld(ce(0,.367,0)));let c=n.shade.clone();c.map=null,c.opacity=.172,c.color.set(16774111);for(let u=0;u<4;u++){let h=n.tube(l,c,[ce(0,0,0),ce(.019,.064,-.012),ce(-.016,.144,.018),ce(-.014,.185,.015)],.008);n.moves.push(f=>{let d=(.344*f+u*.247)%1;h.position.set(Math.sin(u*3.4+f*.68)*.122,.51*d,.107*Math.cos(u*3)),h.scale.setScalar(.87*Math.sin(d*re)),h.rotation.y=f*.51+u*re/3})}}}function PM(n,e){let t=Q(e,-2.303,0,-8.845,-.142);n.shadow(t,0,.022,0,1.255,1.6);let i=n.use("fridge",()=>et(12768967,.17,.286));n.soft(t,n.ink,0,.985,0,.892,1.898,.861,.094),n.soft(t,i,0,.687,0,.913,1.334,.923,.094),n.soft(t,i,0,1.678,0,.913,.606,.923,.101);for(let s of[1.041,1.654])n.box(t,n.brass,-.267,s,.509,.039,.317,.072),n.rod(t,n.patina,ce(-.268,s-.13,.483),ce(-.268,s+.13,.483),.027);for(let s=0;s<3;s++){let r=.046+s*.109,o=1.444+s*.124,a=n.box(t,n.color([16768704,16777157,15707048][s]),r,o,.467+.007*s,.141,.168,.006);a.rotation.z=.331*Math.sin(s+1),n.ball(t,n.claret,r,o+.058,.476+.008*s,.018)}n.prop("mint",t,0,1.986,.092,.345,.428,.364)}function IM(n,e){let t=n.color(9675924);n.plane(e,Nu(n),-3.494,1.633,-10.302,3.438,2.125),n.plane(e,Nu(n),-5.204,1.633,-8.551,3.484,2.125).rotation.y=re/2,ei(n,e,-3.529,.018,-9.911,3.347,.895,.837,0,t,5,n.cream),ei(n,e,-4.791,.018,-8.157,.809*3.36,.895,.818,re/2,t,4,n.cream),$i(n,e,-3.695,-10.286,0,1.94,1.562,2.953,3),Bn(n,e,-4.427,3.21,-9.844,.708,16),PM(n,e),$m(n,e,-4.061,.921,-9.863,n.blue,!0),$m(n,e,-4.681,.914,-7.443,n.claret,!1);let i=Q(e,-5.189,0,-8.074,re/2);n.rod(i,n.brass,ce(-1.126,1.972,.117),ce(1.126,1.972,.117),.024);for(let r=0;r<5;r++){let o=(r-2)*.396;n.ring(i,n.brass,o,1.929,.128,.058,.009),n.box(i,n.panel,o,1.739,.128,.041,.319,.05),r%2===0?(n.disk(i,r===0?n.ink:n.brass,o,1.449,.149,.181,.089).rotation.x=re/2,n.ring(i,n.espresso,o,1.451,.2,.139,.014)):n.ball(i,n.brass,o,1.536,.134,.076,.119,.042)}ei(n,i,0,2.221,.228,2.522,.812,.427,0,n.cream,4,n.honey);for(let r=0;r<3;r++){let o=Q(e,-3.634+r*.274,.921,-10.039);n.cone(o,r%2?n.ceramic:n.ivory,0,.132,0,.104,.25,.97),n.disk(o,n.panel,0,.271,0,.099,.037),n.ball(o,n.brass,0,.302,0,.023),n.ring(o,n.teal,0,.164,0,.101,.008,!0)}let s=Q(e,-3.133,.913,-9.663,.06);n.box(s,n.cream,0,.145,0,.154,.286,.158),n.box(s,n.blue,0,.051,0,.156,.086,.16);for(let r of[-1,1])n.box(s,n.blue,.037*r,.327,0,.119,.013,.161).rotation.z=-r*re/4;n.box(s,n.cream,0,.385,0,.012,.045,.155);for(let r=0;r<3;r++)n.disk(e,n.ceramic,-4.837,.926+r*.033,-8.777,.193,.029);n.prop("mint",e,-4.846,.916,-9.814,.439,.497,.413),wi(n,e,-3.334,-8.076,2.752,.237,n.sage),Ji(n,e,-3.416,-8.107,1.241,2.077,"#557467")}function LM(n,e){$i(n,e,0,-10.301,0,2.53,.878,3.028,4,{clearWidth:3}),Bn(n,e,-.838,3.237,-9.797,1.222,47),zn(n,e,.734,.843,-10.088,.79,12101853),n.prop("mint",e,-.729,.847,-10.079,.314,.412,.267),wi(n,e,0,-8.346,2.271,.32,n.claret);let t=Q(e,0,0,-8.343);n.shadow(t,0,.014,0,3.221,2.259);for(let r of[-1,1])for(let o of[-1,1])n.cone(t,n.panel,r*.891,.386,o*.423,.053,.764,1.39),n.disk(t,n.brass,r*.891,.051,o*.423,.055,.053),n.prop("chair",t,.57*r,.005,.809*o,.53,1.054,.559,o>0?re+r*.096:-r*.112),n.shadow(t,.57*r,.011,.809*o,.862,.924);n.box(t,n.espresso,0,.69,0,1.932,.111,.902),n.soft(t,n.honey,0,.784,0,2.093,.094,1.137,.042);let i=Cu(n,"#af5442");Hs(n,t,i,0,.833,0,.89,1.136);for(let r of[-1,1]){n.box(t,i,0,.718,r*.573,.89,.238,.012);for(let o=0;o<22;o++)n.box(t,n.linen,(o-10.5)*.0395,.569,r*.573,.011,.066,.012)}zn(n,t,-.169,.838,-.348,.892,15114864);let s=Q(t,.079,.835,.057);n.cone(s,n.claret,0,.094,0,.09,.181,.91),n.disk(s,n.ivory,0,.103,0,.091,.069),n.cone(s,i,0,.204,0,.111,.058,.805),n.ring(s,n.brass,0,.203,0,.096,.005,!0),Tn(n,t,.683,.834,.167),Tn(n,t,-.682,.834,-.136),Ja(n,t,-.551,.835,.27,.349,n.ink,.29),n.disk(t,n.ceramic,.538,.858,-.199,.206,.038);for(let r=0;r<3;r++){let o=Q(t,.524,.878+.042*r,-.19,.184*r);n.soft(o,n.color(12018737),0,.021,0,.244,.049,.199,.022),n.soft(o,n.color(16503695),0,.046,0,.214,.007,.171,.005)}for(let r of[-1,1])Zt(n,e,Si(n,r<0?"#d2896a":"#d99cad"),r*1.569,1.898,-8.916,.564,.775,-r*re/2)}function NM(n,e){let t=n.color(9549506);n.plane(e,Nu(n,!0),3.481,1.723,-10.291,3.441,3.407);for(let a of[-1,1])n.plane(e,Nu(n,!0),3.481+a*1.719,1.212,-8.012,4.461,2.365).rotation.y=-a*re/2;$i(n,e,3.474,-10.26,0,2.422,2.332,3.109,4,!1),Bn(n,e,2.251,3.24,-9.891,.94,11),ei(n,e,3.481,.012,-9.89,3.35,.872,.859,0,n.maple,5,n.ceramic);let i=Q(e,3.481,.886,-9.813);for(let a of[-1,1]){let l=Q(i,a*.706,0,0);n.cone(l,n.ceramic,0,.096,0,.182,.192,1.346).scale.x=.251,n.ring(l,n.ceramic,0,.194,0,.221,.027,!0).scale.x=.306,n.disk(l,t,0,.191,0,.218,.009).scale.x=.305,n.disk(l,n.patina,0,.196,0,.034,.012),n.tube(l,n.patina,[ce(0,.008,-.314),ce(0,.344,-.321),ce(0,.432,-.304),ce(0,.436,-.172),ce(0,.373,-.119)],.024);for(let u of[-1,1])n.disk(l,n.brass,.145*u,.067,-.293,.033,.109),n.box(l,n.patina,.145*u,.124,-.293,.097,.026,.028);let c=Q(i,a*.154,0,-.183);n.cone(c,a>0?t:n.ceramic,0,.101,0,.061,.193,.963);for(let u=0;u<2;u++){let h=Q(c,(u-.5)*.039,.159,0);h.rotation.z=(u-.5)*-.49,n.box(h,u?n.sage:n.claret,0,.076,0,.018,.182,.016),n.box(h,n.linen,0,.158,.009,.016,.044,.021)}}let s=Q(i,0,.017,.182,-.154);n.box(s,n.panel,0,.011,0,.403,.024,.037);for(let a=0;a<15;a++)n.box(s,n.honey,-.187+a*.016,.012,.046,.007,.018,.092);n.rod(i,n.brass,ce(-.917,1.141,-.288),ce(.917,1.141,-.288),.022);for(let a of[-1,1]){let l=Q(i,a*.35,1.125,-.265);n.soft(l,a<0?n.cream:t,0,-.248,0,.545,.573,.071,.028);for(let c=0;c<3;c++)n.box(l,n.ivory,0,-.446+c*.024,.037,.517,.014,.007)}zn(n,i,1.336,.006,-.132,.935,12027329);let r=ei(n,e,4.858,0,-7.322,1.97,.88,.607,-re/2,t,3,n.ceramic);for(let a=0;a<5;a++)n.soft(r,a%2?n.linen:t,.382,.935+a*.106,.021,.617,.105,.414,.044);n.prop("mint",r,-.524,.887,-.01,.378,.417,.331),Zt(n,r,n.photo(4),0,1.905,-.269,1.251,.704);let o=Q(e,2.113,0,-8.81);n.cone(o,n.honey,0,.342,0,.243,.658,1.185);for(let a=0;a<18;a++)n.ring(o,n.maple,0,.023+.039*a,0,.224+a*.003,.021,!0);n.ball(o,n.cream,0,.632,0,.252,.114,.235),wi(n,e,3.54,-8.343,2.796,.264,t),Ji(n,e,3.421,-8.805,1.92,.793,"#689288")}function jm(n){IM(n,n.fixed),LM(n,n.fixed),NM(n,n.fixed)}function Qm(n,e={}){let t=n.fixed;Ji(n,t,.03,1.54,5.61,4.19,"#71724f",!0),n.prop("sofa",t,3.419,.021,1.47,4.226,1.322,2.312,-re/2),n.shadow(t,3.655,.031,1.47,2.867,5.65),n.shadow(t,2.863,.032,.211,2.206,2.232);for(let d of[.506,2.945])n.prop("shelf",t,-4.794,.005,d,2.424,2.76,.731,re/2),n.shadow(t,-4.769,.019,d,1.788,3.551);n.prop("armchair",t,-2.969,.019,2.539,1.273,1.45,1.27,1.962),n.shadow(t,-2.95,.033,2.51,2.42,2.366),Po(n,t,-3.857,0,3.391,2.218);let i=Q(t,-4.43,0,1.716,re/2);Bn(n,i,-2.24,2.854,.098,1.15,23),Bn(n,i,2.204,2.88,.069,1.385,8),n.prop("mint",i,-2.18,2.767,-.19,.48,.58,.409),ji(n,i,1.48,2.767,-.23,3,.49),xr(n,i,0,2.827,.067,4.55,18,.434),Ti(n,t,4.106,-1.67,1.844),Ti(n,t,-4.145,-1.34,1.67,0,.917);let s=Q(t,0,0,1.52);n.shadow(s,0,.023,0,3.689,2.183);for(let d of[-.841,.841])for(let p of[-.303,.303])n.rod(s,n.panel,ce(d*1.023,.022,p),ce(d*.81,.491,p*.81),.054),n.disk(s,n.brass,d*1.023,.052,p,.057,.059),n.shadow(s,d*1.023,.027,p,.376,.294);for(let[d,p,y,g,m]of[[n.panel,.437,1.019,.082,.497],[n.walnut,.491,1.151,.079,.572],[n.honey,.542,1.169,.045,.584],[n.panel,.569,1.132,.012,.561]])n.disk(s,d,0,p,0,y,g).scale.z=m;e.onCoffeeTable?e.onCoffeeTable(s):(n.prop("tea",s,.365,.579,-.023,.829,.361,.831,re-.441),n.shadow(s,.365,.581,-.023,1.101,1.126),$a(n,s,-.416,.58,-.101,1.004,re+.112),zn(n,s,-.114,.581,.302,.916,16571040),ja(n,s,-.735,.579,.294,2.56));let r=Q(t,3.43,0,6.914,-2.38);n.shadow(r,0,.019,0,1.904,1.824),n.disk(r,n.panel,0,.075,0,.342,.115),n.cone(r,n.honey,0,.428,0,.151,.696,.613);for(let d of[.178,.268,.66,.704])n.disk(r,n.panel,0,d,0,.154,.041);n.disk(r,n.espresso,0,.754,0,.576,.082),n.disk(r,n.honey,0,.801,0,.603,.047),e.onWindowTable?e.onWindowTable(r):(n.prop("camera",r,.13,.826,.09,.333,.316,.199,.169),n.shadow(r,.13,.832,.094,.554,.333)),zn(n,r,-.225,.83,-.226,1.13,12753632),Qa(n,r,-.168,.831,.291,3,.27,.197),Qa(n,r,-.262,.836,.176,10,-.391,.218),n.prop("chair",t,2.771,.004,7.773,.536,1.018,.52,-3.55),Ti(n,t,4.31,7.817,1.418);let o=Q(t,0,0,8.455,re);Zt(n,o,Si(n,"#b36d47"),-2.348,1.873,0,.67,.932),Zt(n,o,Si(n,"#d49776"),-3.39,2.094,0,.599,.834);let a=ei(n,t,-3.194,.004,7.97,2.836,.888,.808,re,n.panel,4);n.prop("mint",a,-1.024,.897,.014,.483,.556,.482),ji(n,a,.873,.895,-.027,4,.352),Tn(n,a,.513,.897,.177);let l=n.episodes.at(-1),c=l?.photos[0]?.page&&l.number>=33?l.number:1;Zt(n,o,n.photo(c),3.148,2.058,0,2.097,1.18),c!==1&&bs(n,o,3.148,1.155,0,1.023,"第 "+c+" 集");let u=Q(t,0,0,-5.394);ei(n,t,2.051,0,-5.122,.926,.914,.509),Zt(n,u,Si(n,"#bb7e9c"),2.025,1.988,.007,.558,.86),zn(n,u,1.985,.918,.257,1.014),Zt(n,u,n.photo(25),-2.035,1.726,0,.835,.51);let h=Q(t,-5.212,0,-3.318,re/2);Zt(n,h,n.photo(3),0,1.874,0,1.711,.964),bs(n,h,0,1.117,0,.587,"第 3 集");let f=Q(t,5.212,0,-3.465,-re/2);for(let d=0;d<3;d++)Zt(n,f,Si(n,["#e9a856","#d77a60","#a981a8"][d]),(d-1)*.776,1.876+d%2*.247,.006,.51,.699);Ai(n,t,1.472,.018,9.583,.644,-.255),Ai(n,t,1.431,.461,9.556,.39,.104),Ai(n,t,1.986,.006,9.817,.345,.199)}var DM=1.61;function eg(n,e){let t=n.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!t)throw new Error("WebGL 2 unavailable");let i=new po({canvas:n,context:t,antialias:!0,alpha:!1});i.outputColorSpace=Ct,i.toneMapping=ar,i.toneMappingExposure=1.026,i.shadowMap.enabled=!0,i.shadowMap.type=gs,i.shadowMap.autoUpdate=!1;let s=new Gt(63,1,.032,42),r=new Ru(e);r.refresh=()=>{i.shadowMap.needsUpdate=!0};let o=matchMedia("(pointer:coarse)").matches;try{Dm(r,o),zm(r),Qm(r),jm(r),Jm(r),r.batch();for(let f of r.rooms)r.batch(f.root),r.batch(f.door),f.root.visible=!1;r.collectBounds(),r.prepare(r.scene),r.refresh()}catch(f){throw r.dispose(),i.dispose(),f}function a(){let f=Math.max(1,n.clientWidth),d=Math.max(1,n.clientHeight),p=o?139e4:238e4;i.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(p/(f*d)))),i.setSize(f,d,!1),s.aspect=f/d,s.fov=In(74-17*(s.aspect-1),55,85),s.updateProjectionMatrix()}a();let l=-1;function c(f,d,p,y=0){s.position.set(f.x,DM+y,f.z),s.rotation.set(f.pitch,f.yaw,0,"YXZ"),p!==l&&(r.dayLights.forEach(m=>m(p)),r.night.value=l=p);let g=Mi(f);for(let m of r.rooms){let w=m.plan,M=Math.hypot(w.side*bi-f.x,w.door-f.z),_=g===w.number?1:In((2.283-M)/1.593,0,1),b=_*_*(3-2*_),v=_>0;m.root.visible!==v&&(m.root.visible=v,r.refresh()),m.door.rotation.y=-w.side*b*Math.PI/2,(Math.abs(m.opened-b)>(o?.28:.14)||(b===0||b===1)&&b!==m.opened)&&(r.refresh(),m.opened=b)}r.cull(f,i.shadowMap.needsUpdate),r.moves.forEach(m=>m(d)),i.render(r.scene,s)}function u(f,d,p,y){let g=document.createElement("canvas"),m=1920/Math.max(n.clientWidth,n.clientHeight,1),w=g.width=Math.max(1,Math.round(n.clientWidth*m)),M=g.height=Math.max(1,Math.round(n.clientHeight*m));try{i.setDrawingBufferSize(w,M,1),c(f,d,p,y),g.getContext("2d").drawImage(n,0,0,w,M)}finally{a(),c(f,d,p,y)}return g}function h(){r.dispose(),i.dispose(),i.getContext().isContextLost()||i.forceContextLoss()}return{camera:s,home:r,render:c,resize:a,photograph:u,dispose:h}}var UM={house:"M2 11 12 3l10 8M5 9v12h14V9M10 21v-8h4v8M17 6V3h2v5",hall:"M2 9 12 3l10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M3 21h18",map:"M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2V5ZM9 3v16m6-14v16",pin:"M12 22C6 16 4.5 12 4.5 9.5a7.5 7.5 0 1 1 15 0c0 2.5-1.5 6.5-7.5 12.5ZM15 9.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",moon:"M20.8 14.5A9 9 0 0 1 9.5 3.2a9.1 9.1 0 1 0 11.3 11.3ZM16 4v5m-2.5-2.5h5m1.5 3v2m-1-1h2",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19",album:"m3 7-1 12 14 2M5 3h16v15H5V3Zm3 10 3-4 3 3 2-2 2 3M16 6h.2",book:"M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 8.7c.4-3.9 6.5-3.4 6.1.6-.2 2.1-3.1 2.3-3.1 4.3M12 17h.1",close:"M5 5l14 14M5 19 19 5",prev:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",spark:"M12 2c0 5.5 4.5 10 10 10-5.5 0-10 4.5-10 10 0-5.5-4.5-10-10-10 5.5 0 10-4.5 10-10Z",skip:"m5 5 10 7-10 7V5Zm14 0v14",camera:"M3 7h4l2-3h6l2 3h4v13H3V7Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",check:"M4 12l5 5L20 6",sofa:"M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M4 19v2m16-2v2M4 19h16a2 2 0 0 0 2-2v-5c0-3-4-3-4 0v2H6v-2c0-3-4-3-4 0v5a2 2 0 0 0 2 2Z",bed:"M3 19V5m18 14v-7a3 3 0 0 0-3-3h-6v6M3 15h18M9 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",expand:"M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5"};function Ei(n){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg"),i=document.createElementNS(e,"path");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("aria-hidden","true"),i.setAttribute("d",UM[n]),t.append(i),t}function Ie(n,e="",t=""){let i=document.createElement(n);return e&&(i.className="apt-"+e),t&&(i.textContent=t),i}function Pt(n,e,t,i,s=!1){let r=Ie("button",n);return r.type="button",r.title=e,r.setAttribute("aria-label",e),i&&r.append(Ei(i)),s||r.append(Ie("span","",e)),r.addEventListener("click",t),r}function tg(n,e,t,i){let s=!1,r=!1,o=0,a=()=>{},l=new Set,c=e.reduce((M,_)=>M+_.photos.length,0),u=()=>{n.open&&n.close(),i.select(),a=()=>{},i.focusWorld()},h=()=>Pt("close","合上",u,"close",!0);function f(M,_){i.freeze(),M!=="story"&&i.select(),n.className="apt-journal apt-"+M,n.setAttribute("aria-label",_),n.replaceChildren();let b=Ie("header","paper-head");return b.append(Ie("h3","",_),h()),n.append(b),n.open||n.showModal(),a=()=>{},n.scrollTop=0,b.querySelector("button").focus({preventScroll:!0}),b}function d(M){u(),i.go(M)}function p(){f("floor","公寓户型图");let M=i.pose(),_=Mi(M),b=Ie("div","directions");b.append(Ie("span","","选一处，让镜头带你走过去"),Ie("span","","北 ↑"));let v=Ie("div","blueprint"),A=z=>{let G=On(z),Z=Pt("room",G.label,()=>d(z));Z.replaceChildren(),Z.dataset.room=z,_===z&&Z.setAttribute("aria-current","location");let W=[...Xa,...ka].find(ie=>ie.number===z);if(W){if(Z.style.setProperty("--ink",W.color),Z.append(Ie("b","",z),Ie("span","",G.short)),t.has(z)){let ie=Ie("i","seal");ie.append(Ei("check")),Z.append(ie),Z.setAttribute("aria-label",G.label+" · 已到过")}}else z==="living"&&Z.append(Ei("sofa")),z==="entry"&&Z.append(Ei("house")),Z.append(Ie("span","",G.short));return Z},x=Ie("div","west"),S=Ie("div","east");x.append(...[...Xa].reverse().map(z=>A(z.number))),S.append(...[...ka].reverse().map(z=>A(z.number)));let E=Ie("div","core"),I=Ie("div","north");I.append(A("kitchen"),A("dining"),A("wash")),E.append(I,A("living"),A("entry"));let L=Ie("i","position");L.setAttribute("aria-hidden","true"),L.style.left=50+50*M.x/vi+"%",L.style.top=50+50*M.z/nn+"%",L.style.transform="translate(-50%,-50%) rotate("+-M.yaw+"rad)",v.append(x,A("west"),E,A("east"),S,L);let N=Ie("footer","map-foot"),C=Ie("span","here");C.append(Ei("pin"),Ie("span","",On(_).label));let F=[...Xa,...ka].filter(z=>t.has(z.number)).length;N.append(C,Ie("span","","已串门 "+F+" / 9")),n.append(b,v,N)}function y(M=!1){let _=f("album","公寓剧照簿");_.insertBefore(Ie("small","",e.length+" 集 · "+c+" 张"),_.lastChild);let b=Ie("div","stills");for(let v of[...e].reverse()){let A=qa(v),x=Pt("polaroid","第 "+v.number+" 集 · "+v.title,()=>{o=b.scrollTop,g(v,v.photos.indexOf(A),!0)});x.dataset.episode=String(v.number);let S=Ie("img");if(S.alt="",S.loading="lazy",S.decoding="async",S.src=A.src,A.page&&x.classList.add("apt-series"),x.replaceChildren(S,Ie("small","","第 "+v.number+" 集 · "+On(v.location).short),Ie("b","",v.title+(A.page?" · "+v.photos.length+" 页":""))),l.has(v.number)){let E=Ie("i","seal");E.append(Ei("check")),x.append(E)}b.append(x)}e.length||b.append(Ie("p","","还没有公开的公寓剧照。")),n.append(b,Ie("footer","credit","同人小剧场 · 虚构　配图为 AI 生成")),M&&(b.scrollTop=o)}function g(M,_=M.photos.indexOf(qa(M)),b=!1){let v=e.indexOf(M),A=M.photos[_];l.add(M.number),r=b;let x=f("story","第 "+M.number+" 集"),S=Pt("back","剧照簿",()=>y(r),"album");x.insertBefore(S,x.firstChild),i.select(M.number);let E=!!A.page;n.classList.toggle("apt-series",E);let I=Ie("div","story-body"),L=Ie("figure","still"),N=Ie("img");if(N.src=A.src,N.alt=A.caption,N.draggable=!1,E){let K=Ie("a","panel-art");K.href=A.src,K.target="_blank",K.rel="noopener noreferrer",K.title="放大看完整方图",K.setAttribute("aria-label","放大看第 "+(_+1)+" 张完整方图"),K.append(N),L.append(K)}else L.append(N);if(M.photos.length>1){let K=Ie("div","photo-tabs");K.setAttribute("aria-label","剧照"),M.photos.forEach((V,xe)=>{let Le=M.number===1&&xe<2?["户型原图","搬家合照"][xe]:"第 "+(xe+1)+" 张",qe=Pt("photo-tab",Le,()=>g(M,xe,b));E&&(qe.textContent=String(xe+1)),qe.setAttribute("aria-pressed",String(xe===_)),K.append(qe)}),L.append(K);let Me;L.addEventListener("touchstart",V=>{Me=V.touches.length===1?{x:V.touches[0].clientX,y:V.touches[0].clientY}:void 0},{passive:!0}),L.addEventListener("touchend",V=>{if(!Me||V.touches.length||!V.changedTouches.length)return;let xe=V.changedTouches[0].clientX-Me.x,Le=V.changedTouches[0].clientY-Me.y;Me=void 0,Math.abs(xe)>38&&Math.abs(xe)>Math.abs(Le)*1.5&&(V.cancelable&&V.preventDefault(),a(xe<0?1:-1))},{passive:!1})}let C=On(A.location??M.location),F=Ie("section","annotation"),z=Ie("p","",A.line??M.line);z.setAttribute("aria-live","polite"),F.append(Ie("small","",A.date.replaceAll("-"," · ")),Ie("h4","",M.title),z);let G=Ie("div","credit","同人小剧场 · 虚构　配图为 AI 生成");if(F.append(G),A.dynId&&/^\d{10,24}$/.test(A.dynId)){let K=Ie("a",A.diary?"source":"read","看 B 站原动态 ↗");K.href="https://t.bilibili.com/"+A.dynId,K.rel="noopener noreferrer",K.target="_blank",A.diary?G.append("　",K):F.append(K)}A.diary&&F.append(Pt("read","读当天日记",()=>i.readDiary(A.date),"book")),F.append(Pt("go",M.number===33?"去 104 看合照":"看现场 · "+C.short,()=>{u(),i.visitStory({...M,location:C.id})},"pin")),I.append(L,F),a=K=>{let Me=_+K;if(E&&M.photos[Me])return g(M,Me,b);let V=e[v+K];V&&g(V,K<0&&V.photos[0].page?V.photos.length-1:void 0,b)};let Z=Pt("page",E&&_>0?"上一张":"上一集",()=>a(-1),"prev"),W=Pt("page",E&&_<M.photos.length-1?"下一张":"下一集",()=>a(1),"next");Z.disabled=v===0&&(!E||_===0),W.disabled=v===e.length-1&&(!E||_===M.photos.length-1);let ie=Ie("footer","pager");ie.append(Z,Ie("small","",E?`第 ${_+1} / ${M.photos.length} 张`:v+1+" / "+e.length),W),n.append(I,ie),A.dynId&&n.append(Ie("div","author","角色设定　ZipZipPipe（胖次狐）　·　设定图　lmy414/ai-chan-sheets（CC BY-NC-SA 4.0）"))}function m(M,_){let b=Mi(i.pose()),v=On(b).label;f("print","公寓纪念照");let A=M.width,x=M.height,S=Ie("canvas","positive"),E=37;S.width=A+2*E,S.height=x+E+137;let I=S.getContext("2d");I.fillStyle="#fff7e6",I.fillRect(0,0,S.width,S.height),I.drawImage(M,E,E),I.fillStyle="#254c41",I.textBaseline="middle",I.font="52px "+$t,I.fillText("AI 娘公寓",E,x+E+65),I.font="36px "+Mn,I.fillStyle="#865637",I.textAlign="right",I.fillText(v+" · "+(_?"夜灯":"午后"),A+E,x+E+65,A*.57),S.setAttribute("aria-label",v+"的公寓纪念照"),S.setAttribute("role","img");let L=(C,F)=>{let z=document.createElement("a");z.download="AI娘公寓-"+v.replaceAll(" ","")+(_?"-夜灯":"-午后")+(F?"-纪念照":"")+".jpg",z.href=C.toDataURL("image/jpeg",.957),z.click()},N=Ie("footer","photo-actions");N.append(Pt("go","保存原图",()=>L(M,!1)),Pt("read","保存纪念照",()=>L(S,!0),"camera")),n.append(S,N)}function w(){f("guide","来公寓串门");let M=Ie("div","tips");for(let[_,b]of[["四处走走","点地面走过去，拖动画面环顾四周。电脑用 WASD 行走、左右键转身，手机用左下角摇杆。"],["去谁家坐坐","打开户型图选房间，沿走廊走到门口，门会自动打开。行走途中可以拖动接管，或直接跳过。"],["找一张剧照","点一下发光的星星，就能看物件背后的故事。读完当天日记，可以回到刚才的位置。"],["留张纪念照","点相机或按 C 拍下眼前这幕。照片只在你的设备生成，能保存原图或带地点的小卡。"],["快捷键","M 户型图　P 剧照簿　L 昼夜　E 查看　H 隐藏界面　1–9 串门　0 回客厅　Esc 返回"]])M.append(Ie("h4","",_),Ie("p","",b));M.append(Pt("read","打开户型图",p,"map")),n.append(M)}return n.addEventListener("click",M=>{if(M.target!==n)return;let _=n.getBoundingClientRect();(M.clientX<_.left||M.clientX>_.right||M.clientY<_.top||M.clientY>_.bottom)&&u()},{signal:i.signal}),n.addEventListener("cancel",M=>{M.preventDefault(),u()},{signal:i.signal}),n.addEventListener("keydown",M=>{M.ctrlKey||M.metaKey||M.altKey||(M.key==="Escape"||M.key==="ArrowRight"||M.key==="ArrowLeft")&&(M.stopPropagation(),M.preventDefault(),M.key==="Escape"?u():a(M.key==="ArrowRight"?1:-1))},{signal:i.signal}),{album:y,map:p,guide:w,story:g,photo:m,close:u,pause(){s=n.open,s&&n.close()},resume(){s?(s=!1,n.showModal()):i.focusWorld()},escape(){return n.open?(u(),!0):!1}}}var fd=n=>{let e=In(n,0,1);return e*e*(3-2*e)};function FM(n,e){let t=vm(n,e);if(t.length===0)return null;let i=Mm(t),s=i.length;if(s<.015){let m=Ki(e.yaw-n.yaw),w=Math.max(.285,Math.abs(m)*.589,Math.abs(e.pitch-n.pitch)*.64);return{end:e,duration:w,sample(M){if(M>=w)return e;let _=fd(M/w);return{...i.sample(s*_),yaw:n.yaw+m*_,pitch:Zi(n.pitch,e.pitch,_)}}}}let r=Math.max(2,Math.ceil(s/.069)),o=[n.yaw+Ki(Eo(n,i.sample(.841))-n.yaw)];for(let m=1;m<=r;m++){let w=m*s/r,M=Eo(i.sample(w-.716),i.sample(w+1.135));o.push(o[m-1]+Ki(M-o[m-1]))}let a=o.map((m,w)=>{let M=0,_=0;for(let b=-18;b<=18;b++){let v=1+Math.cos(Math.PI*b/19);M+=o[In(w+b,0,r)]*v,_+=v}return M/_}),l=[0];for(let m=1;m<=r;m++)l.push(l[m-1]+Math.hypot(s/r,1.207*(a[m]-a[m-1])));let c=Ki(e.yaw-a[r]),u=Math.max(.45,Math.abs(a[0]-n.yaw)*.59),h=Math.max(.609,Math.abs(c)*.59),f=Math.max(0,u-.336),d=Math.min(.653,.124+s*.087),p=l[r]/3.214+d,y=f+p+Math.max(.182,h-.417);return{sample:m=>{if(m>=y)return e;let w=In(m-f,0,p),M=w<d?w*w/(2*d):w>p-d?p-d-(p-w)**2/(2*d):w-d*.5,_=In(M*3.214,0,l[r]),b=0,v=r;for(;v-b>1;){let L=Math.floor((b+v)/2);l[L]>_?v=L:b=L}let A=(_-l[b])/(l[v]-l[b]),x=(b+A)*s/r,S=Zi(a[b],a[v],A),E=fd(m/u),I=fd(1-(y-m)/h);return{...i.sample(x),yaw:Zi(Zi(n.yaw,S,E),a[r]+c,I),pitch:Zi(Zi(n.pitch,-.061,E),e.pitch,I)}},duration:y,end:e}}function ng(n){let{canvas:e,pad:t,signal:i}=n,s=new Set,r={...On("living")},o=null,a=0,l=0,c=0,u=0,h,f=-1,d=0,p=0,y=t.firstElementChild,g={signal:i};function m(){o&&(o=null,n.move(null))}function w(){return o?(r={...o.end},m(),c=u=0,!0):!1}function M(){s.clear(),d=p=0,y.style.transform="",f=-1,h=void 0,e.classList.remove("is-dragging")}function _(C,F){return M(),o=FM(r,C),a=0,o?(n.move(F),n.reduced()&&w(),!0):(n.move(null),!1)}let b=C=>_(On(C),C),v=new rr,A=new En(new D(0,1,0),0);function x(C,F){if(n.tap(C,F))return;let z=e.getBoundingClientRect(),G=new fe((C-z.left)/z.width*2-1,1-(F-z.top)/z.height*2);v.setFromCamera(G,n.camera);let Z=v.ray.direction;for(let ie of fn){let Me=(ie.side*7.4-r.x)/Z.x;if(!Number.isFinite(Me)||Me<.01||Me>5.8||Mi(r)!==(ie.side<0?"west":"east"))continue;let V=v.ray.at(Me,new D);if(Math.abs(V.z-ie.door)<.647&&V.y>.03&&V.y<2.45){b(ie.number);return}}let W=v.ray.intersectPlane(A,new D);!W||!ys(W)||!Co(r,W)||Sn(r,W)>12||_({x:W.x,z:W.z,yaw:r.yaw,pitch:r.pitch},"floor")}e.addEventListener("pointerdown",C=>{!n.active()||C.button!==0||h||(e.focus({preventScroll:!0}),e.setPointerCapture(C.pointerId),h={id:C.pointerId,x:C.clientX,y:C.clientY,startX:C.clientX,startY:C.clientY,pitchSign:yu(C.pointerType),drag:!1})},g),e.addEventListener("pointermove",C=>{if(!h||h.id!==C.pointerId||!n.active())return;let F=C.clientX-h.x,z=C.clientY-h.y;if(!h.drag&&Math.hypot(C.clientX-h.startX,C.clientY-h.startY)<4)return;h.drag=!0,m(),e.classList.add("is-dragging");let G=In(3.33/Math.min(e.clientHeight,e.clientWidth),.0029,.0065);r.yaw=Ki(r.yaw+F*G),r.pitch=In(r.pitch+h.pitchSign*z*G,-1.31,1.18),h.x=C.clientX,h.y=C.clientY},g);function S(C){if(h?.id!==C.pointerId)return;let F=!h.drag&&C.type==="pointerup";h=void 0,e.classList.remove("is-dragging"),F&&n.active()&&x(C.clientX,C.clientY)}for(let C of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(C,S,g);function E(C){if(C.pointerId!==f||!n.active())return;let F=t.getBoundingClientRect(),z=C.clientX-F.left-F.width/2,G=C.clientY-F.top-F.height/2,Z=F.width*.331,W=Math.max(Z,Math.hypot(z,G));d=z/W,p=-G/W,y.style.transform="translate("+d*Z+"px,"+-p*Z+"px)"}t.addEventListener("pointerdown",C=>{!n.active()||f!==-1||(m(),f=C.pointerId,t.setPointerCapture(C.pointerId),E(C))},g),t.addEventListener("pointermove",E,g);for(let C of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(C,F=>{F.pointerId===f&&(d=p=0,f=-1,y.style.transform="")},g);let I=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown"];window.addEventListener("keydown",C=>{if(!(!n.active()||C.altKey||C.ctrlKey||C.metaKey||C.defaultPrevented||C.isComposing)&&!(C.target instanceof HTMLElement&&(C.target.isContentEditable||C.target.matches("input,select,textarea")))){if(I.includes(C.code)){if(C.repeat&&!s.has(C.code))return;m(),C.preventDefault(),s.add(C.code);return}if(!C.repeat){if(/^Digit[0-9]$/.test(C.code)){let F=Number(C.code.at(-1));b(F===0?"living":String(100+F))}else if(C.code==="KeyM")n.openMap();else if(C.code==="KeyP")n.openAlbum();else if(C.code==="KeyE")n.interact();else if(C.code==="KeyL")n.toggleLight();else return;C.preventDefault()}}},g),window.addEventListener("keyup",C=>s.delete(C.code),g),window.addEventListener("blur",M,g);let L=C=>Number(s.has(C));function N(C){let F=r;if(o)a+=C,a>=o.duration||n.reduced()?w():r=o.sample(a);else{let G=r.yaw+C*1.865*(L("ArrowLeft")-L("ArrowRight")),Z=In(r.pitch+C*1.138*(L("PageUp")-L("PageDown")),-1.31,1.18),W=p+L("KeyW")+L("ArrowUp")-L("KeyS")-L("ArrowDown"),ie=d+L("KeyD")-L("KeyA"),K=C*2.738/Math.max(1,Math.hypot(W,ie));if(W!==0||ie!==0||G!==r.yaw||Z!==r.pitch){let Me=(ie*Math.cos(G)-W*Math.sin(G))*K,V=(-ie*Math.sin(G)-W*Math.cos(G))*K;r={...bm(r,Me,V),yaw:Ki(G),pitch:Z}}}let z=Sn(F,r);return u=Zi(u,z>.001?1:0,1-Math.exp(-12*C)),l+=z*6.362,c=n.reduced()?0:Math.sin(l)*u*.013,{pose:r,bob:c}}return{go:b,walk:_,clear:M,step:N,skip:w,interrupt:m,pose:()=>r,traveling:()=>!!o,progress:()=>o?In(a/o.duration,0,1):0,active:()=>!!(o||s.size||h||f>=0||u>.015)}}function OM(n,e){let t=Cm(e.diaries),i=Ie("div","world"),s=Ie("canvas","canvas");s.tabIndex=0,s.setAttribute("aria-label","第一人称公寓。WASD 行走，拖动环视。按 M 选房间，E 查看物件，P 翻剧照簿。");let r=Ie("header","head"),o=Ie("div","brand"),a=Ie("div");a.append(Ie("h2","","AI 娘公寓"),Ie("small","","同人小剧场 · 虚构")),o.append(Ei("house"),a);let l=Ie("span","","公共客厅"),c=Ie("div","location");c.append(Ei("pin"),l);let u=Ie("div","actions"),h=!1,f=0,d=!1,p=Pt("glass","开夜灯",ve,"moon"),y=Pt("round","隐藏界面",me,"expand",!0),g=Pt("round","操作说明",()=>De.guide(),"help",!0),m=Pt("glass","博物馆",e.exit,"hall");u.append(g,y,p,m),r.append(o,c,u);let w=Ie("nav","dock");w.setAttribute("aria-label","公寓导览");let M=Pt("main","户型图",()=>De.map(),"map"),_=Pt("tab","剧照簿",()=>De.album(),"album"),b=Pt("tab","回客厅",()=>de("living"),"sofa");w.append(M,_,b);let v=Ie("nav","route");v.hidden=!0;let A=Ie("span","route-title"),x=Ie("i","progress");v.append(A,Pt("skip","跳过行走",()=>le.skip(),"skip"),x);let S=Ie("div","keys","WASD 行走　拖动环视　点星星看故事"),E=Ie("div","pad");E.setAttribute("aria-hidden","true"),E.append(Ie("i"));let I=Ie("div","stars"),L=Ie("dialog","journal"),N=Ie("div","load");N.setAttribute("role","status");let C=Ie("div","veil"),F=Pt("shutter","拍张照",k,"camera");F.disabled=!0,i.append(s,C,I,r,E,w,v,S,F,N,L),n.append(i);let z=(()=>{try{return eg(s,t)}catch(j){throw i.remove(),j}})(),G=new AbortController,Z=G.signal,W=matchMedia("(prefers-reduced-motion: reduce)"),ie=new Set,K=!1,Me=!1,V=0,xe=0,Le=0,qe="",$=!0,se=null,ye,Fe,Te=()=>K&&!Me&&!L.open&&!n.hidden&&!document.hidden,De=tg(L,t,ie,{go:de,visitStory:ge,readDiary:e.readDiary,select:e.selectEpisode,pose:()=>le.pose(),signal:Z,freeze(){le.clear(),le.interrupt()},focusWorld(){Te()&&(V=0,s.focus({preventScroll:!0}),Se())}}),Je=t.at(-1);if(Je?.photos[0].page){let j=Pt("new-episode","第 "+Je.number+" 集 · "+Je.title,()=>De.story(Je),"spark");i.append(j)}function ae(j){let ue=t.find(J=>J.number===j);ue?De.story(ue):e.selectEpisode()}let le=ng({canvas:s,camera:z.camera,pad:E,signal:Z,active:Te,reduced:()=>W.matches,openMap:De.map,openAlbum:()=>De.album(),toggleLight:ve,interact:()=>ye?.click(),tap:H,move(j){se=j,j?(A.textContent=j==="floor"?"正在走过去":j==="prop"&&Fe?"去看"+Fe.title:"前往 "+On(j).label,v.hidden=!1,w.hidden=!0):(v.hidden=!0,w.hidden=!1),x.style.transform="scaleX(0)"}});function ge(j){if(!Te())return;let ue=Ae.find(J=>J.point.episode===j.number&&J.point.zone===j.location);if(!ue)return de(j.location);Fe=ue.point,le.walk(Im(Fe),"prop")||de(Fe.zone),s.focus({preventScroll:!0})}function de(j){Te()&&(Fe=void 0,le.go(j)||e.announce("前面被挡住了，请换个位置再试。"),s.focus({preventScroll:!0}))}function ve(){h=!h;let j=h?"看白天":"开夜灯";p.replaceChildren(Ei(h?"sun":"moon"),Ie("span","",j)),p.setAttribute("aria-label",j),p.title=j,p.setAttribute("aria-pressed",String(h)),i.classList.toggle("is-night",h),e.announce(h?"夜灯亮了":"窗外是午后")}function k(){if(!Te()||F.disabled)return;let{pose:j,bob:ue}=le.step(0);try{De.photo(z.photograph(j,xe,f,ue),h)}catch{e.announce("当前设备未能生成照片，请重试。")}}function me(){d=!d,i.classList.toggle("is-bare",d),y.title=d?"显示界面":"隐藏界面",y.setAttribute("aria-label",y.title),y.setAttribute("aria-pressed",String(d)),s.focus({preventScroll:!0})}function Se(){!Le&&Te()&&(Le=requestAnimationFrame(X))}let Ae=Pm(t).map(j=>{let ue=t.find(be=>be.number===j.episode),J=j.title+" · 第 "+j.episode+" 集",ee=Pt("star",J,()=>De.story(ue),"spark",!0);return ee.append(Ie("span","tip",j.title)),ee.dataset.story=String(ue.number),ee.hidden=!0,I.append(ee),{point:j,node:ee}}),U=fn.map(j=>{let ue=Pt("door",j.number+" · "+j.name,()=>de(j.number));return ue.dataset.door=j.number,ue.hidden=!0,I.append(ue),{node:ue,point:{x:j.side*7.22,y:2.194,z:j.door,zone:j.side<0?"west":"east"}}}),at=[...Ae,...U],$e=[],P=new D;function T(j,ue){let J=s.clientWidth,ee=s.clientHeight,be=[];$e.length=0;let Ge=!!se||d;for(let{point:pe,node:_e}of at){let Be=Sn(j,pe),Qe=pe.zone.length===3&&/^1/.test(pe.zone)||["east","west"].includes(pe.zone)?pe.zone===ue:!0;if(Ge||!Qe||Be<.377||Be>6.48||!Co(j,pe)){_e.hidden=!0;continue}P.set(pe.x,pe.y,pe.z).project(z.camera);let O=(P.x+1)*J/2,we=(1-P.y)*ee/2;if(P.z>1||P.z<-1||O<24||O>J-24||we<(ee<510?61:88)||we>ee-(ee<510?74:97)){_e.hidden=!0;continue}let oe=pe===Fe?-1:Math.hypot(O-J*.5,we-ee*.5)+Be*15;be.push({node:_e,x:O,y:we,score:oe})}be.sort((pe,_e)=>pe.score-_e.score);for(let pe of be){let{x:_e,y:Be,node:Ye}=pe;if($e.length>=5||$e.some(Qe=>Math.hypot(Qe.x-_e,Qe.y-Be)<(Ye.dataset.door||Qe.node.dataset.door?94:56))){Ye.hidden=!0;continue}$e.push(pe),Ye.hidden=!1,Ye.style.left=_e.toFixed(1)+"px",Ye.style.top=Be.toFixed(1)+"px"}ye=$e[0]?.node}function H(j,ue){if(d||se)return!1;let J=$e.find(ee=>Math.hypot(ee.x-j,ee.y+14-ue)<38);return J?(J.node.click(),!0):!1}function X(j){if(Le=0,!Te())return;let ue=Number(h),J=ue===f&&!le.active();if(V&&J&&j-V<(W.matches?128:47)){Se();return}let ee=V?In((j-V)*.001,0,.095):0;V=j,W.matches||(xe+=ee);let{pose:be,bob:Ge}=le.step(ee),pe=Mi(be);if(!se&&Fe&&(Sn(Fe,be)>3||le.active())&&(Fe=void 0),pe!==qe&&(qe=pe,l.textContent=On(pe).label,i.dataset.location=pe,/^1\d\d$/.test(pe)&&ie.add(pe),!$&&!se&&e.announce("到达 "+l.textContent)),f=W.matches?ue:f+In(ue-f,-ee*1.16,ee*1.16),se&&(x.style.transform="scaleX("+le.progress()+")"),z.render(be,xe,f,Ge),T(be,pe),$){$=!1,i.classList.add("is-ready");let _e=/^#apartment\/(\d{1,5})$/.exec(location.hash);_e&&ae(Number(_e[1]))}Se()}window.addEventListener("resize",()=>{n.hidden||z.resize()},{signal:Z}),document.addEventListener("visibilitychange",()=>{V=0,le.clear(),Se()},{signal:Z}),window.addEventListener("keydown",j=>{!Te()||j.ctrlKey||j.metaKey||j.altKey||j.repeat||j.isComposing||(j.code==="KeyH"&&me(),j.code==="KeyC"&&k())},{signal:Z}),z.home.furnish(n.dataset.models??"",(j,ue,J)=>{Me||(i.dataset.models=j+"-"+ue,N.hidden=!1,N.textContent="正在布置公寓　"+j+" / "+ue,j===ue&&(J?(N.textContent="有 "+J+" 件家具未能载入",N.append(Pt("retry","重新加载",()=>location.reload()))):(N.hidden=!0,F.disabled=!1)))});function ne(){K&&(K=!1,cancelAnimationFrame(Le),Le=V=0,le.clear(),De.pause())}return{showEpisode:ae,resume(){Me||(K=!0,z.resize(),De.resume(),Se())},pause:ne,escape(){return De.escape()?!0:d?(me(),!0):le.traveling()?(le.interrupt(),!0):!1},dispose(){Me||(ne(),Me=!0,G.abort(),z.dispose(),i.remove())}}}export{OM as mountApartment,cM as mountMuseum};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
