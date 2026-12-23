var Ad=0,vh=1,Cd=2;var Ss=1,Pd=2,pr=3,ui=0,mn=1,zn=2,ws=0,mr=1,_h=2,yh=3,Mh=4,Id=5;var Ts=100,Ld=101,Dd=102,Nd=103,Fd=104,Ud=200,kd=201,Od=202,Bd=203,Sh=204,wh=205,zd=206,Gd=207,Hd=208,Vd=209,Wd=210,qd=211,Xd=212,$d=213,jd=214,Io=0,Lo=1,Do=2,Ks=3,No=4,Fo=5,Uo=6,ko=7,Th=0,Kd=1,Yd=2,fi=0,Eh=1,Rh=2,Ah=3,Ch=4,Ph=5,Ih=6,Ta=7,oh="attached",Jd="detached",Lh=300,Oi=301,es=302,Ea=303,Ra=304,ai=1e3,Nn=1001,Ys=1002,yt=1003,gr=1004;var Aa=1005;var kt=1006,cl=1007;var di=1008;var Mn=1009,Dh=1010,Nh=1011,br=1012,hl=1013,Zn=1014,an=1015,Qn=1016,ul=1017,fl=1018,Es=1020,Fh=35902,Uh=35899,kh=1021,Oh=1022,Sn=1023,oi=1026,pi=1027,dl=1028,pl=1029,ts=1030,ml=1031;var gl=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,bl=35840,xl=35841,vl=35842,_l=35843,yl=36196,Ml=37492,Sl=37496,wl=37488,Tl=37489,Da=37490,El=37491,Rl=37808,Al=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Fl=37816,Ul=37817,kl=37818,Ol=37819,Bl=37820,zl=37821,Gl=36492,Hl=36494,Vl=36495,Wl=36283,ql=36284,Na=36285,Xl=36286;var ms=2300,gs=2301,Co=2302,lh=2303,ch=2400,hh=2401,uh=2402,Zd=2500;var Bh=0,Fa=1,xr=2,Qd=3200;var $l=0,ep=1,Bi="",Ft="srgb",dn="srgb-linear",ta="linear",gt="srgb";var Po=7680;var tp=519,np=512,ip=513,sp=514,zh=515,rp=516,ap=517,Gh=518,Hh=519,Vh=35044;var Wh="300 es",Fn=2e3,Js=2001;function ig(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=Zs("canvas");return i.style.display="block",i}var Uf={},Qs=null;function na(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function lp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=lp(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=lp(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Un(...i){let e=i.join(" ");e in Uf||(Uf[e]=!0,ke(...i))}function cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hp={[Io]:Io,[Do]:Uo,[No]:No,[Ks]:Fo,[Lo]:Lo,[Uo]:Do,[ko]:ko,[Fo]:Ks},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,Jr=Math.PI/180,bs=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function og(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*Jr}function bg(i){return i*bs}function xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _g(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kl={DEG2RAD:Jr,RAD2DEG:bs,generateUUID:mi,clamp:tt,euclideanModulo:qh,mapLinear:ag,inverseLerp:og,lerp:Zr,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:fg,randFloat:dg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:bg,isPowerOfTwo:xg,ceilPowerOfTwo:vg,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:_g,normalize:$h,denormalize:Xh},Qh=class Qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var De=Qh,Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*b;m<0&&(u=-u,d=-d,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,o=Math.sin(o*v)/_,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+b*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eu=class eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;var W=eu,Lc=new W,Of=new Ht,tu=class tu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],v=s[1],_=s[4],M=s[7],S=s[2],y=s[5],x=s[8];return r[0]=a*b+o*v+l*S,r[3]=a*m+o*_+l*y,r[6]=a*g+o*M+l*x,r[1]=c*b+h*v+f*S,r[4]=c*m+h*_+f*y,r[7]=c*g+h*M+f*x,r[2]=u*b+d*v+p*S,r[5]=u*m+d*_+p*y,r[8]=u*g+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var qe=tu,Dc=new qe,Bf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var it=yg();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Zs("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Sg=0,Fc=new W,Zt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=kt,a=di,o=Sn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=mi(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Lh;Zt.DEFAULT_ANISOTROPY=1;var nu=class nu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(d+1)/2,S=(g+1)/2,y=(h+u)/4,x=(f+b)/4,T=(p+m)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=x/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;var Ye=nu,Bo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,b=c*f;t[0]=u+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,b=c*f;t[0]=u-b*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,b=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Tg)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(n,En),Wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(n,En)),Wi.normalize(),Za.crossVectors(En,Wi),s[0]=Wi.x,s[4]=Za.x,s[8]=En.x,s[1]=Wi.y,s[5]=Za.y,s[9]=En.y,s[2]=Wi.z,s[6]=Za.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],v=n[3],_=n[7],M=n[11],S=n[15],y=s[0],x=s[4],T=s[8],C=s[12],w=s[1],A=s[5],N=s[9],L=s[13],O=s[2],z=s[6],j=s[10],$=s[14],ne=s[3],D=s[7],F=s[11],B=s[15];return r[0]=a*y+o*w+l*O+c*ne,r[4]=a*x+o*A+l*z+c*D,r[8]=a*T+o*N+l*j+c*F,r[12]=a*C+o*L+l*$+c*B,r[1]=h*y+f*w+u*O+d*ne,r[5]=h*x+f*A+u*z+d*D,r[9]=h*T+f*N+u*j+d*F,r[13]=h*C+f*L+u*$+d*B,r[2]=p*y+b*w+m*O+g*ne,r[6]=p*x+b*A+m*z+g*D,r[10]=p*T+b*N+m*j+g*F,r[14]=p*C+b*L+m*$+g*B,r[3]=v*y+_*w+M*O+S*ne,r[7]=v*x+_*A+M*z+S*D,r[11]=v*T+_*N+M*j+S*F,r[15]=v*C+_*L+M*$+S*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=l*d-c*u,_=o*d-c*f,M=o*u-l*f,S=a*d-c*h,y=a*u-l*h,x=a*f-o*h;return t*(b*v-m*_+g*M)-n*(p*v-m*S+g*y)+s*(p*_-b*S+g*x)-r*(p*M-b*y+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-n*a,_=t*l-s*a,M=t*c-r*a,S=n*l-s*o,y=n*c-r*o,x=s*c-r*l,T=h*b-f*p,C=h*m-u*p,w=h*g-d*p,A=f*m-u*b,N=f*g-d*b,L=u*g-d*m,O=v*L-_*N+M*A+S*w-y*C+x*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*L-l*N+c*A)*z,e[1]=(s*N-n*L-r*A)*z,e[2]=(b*x-m*y+g*S)*z,e[3]=(u*y-f*x-d*S)*z,e[4]=(l*w-a*L-c*C)*z,e[5]=(t*L-s*w+r*C)*z,e[6]=(m*M-p*x-g*_)*z,e[7]=(h*x-u*M+d*_)*z,e[8]=(a*N-o*w+c*T)*z,e[9]=(n*w-t*N-r*T)*z,e[10]=(p*y-b*M+g*v)*z,e[11]=(f*M-h*y-d*v)*z,e[12]=(o*C-a*A-l*T)*z,e[13]=(t*A-n*C+s*T)*z,e[14]=(b*_-p*S-m*v)*z,e[15]=(h*S-f*_+u*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,b=a*h,m=a*f,g=o*f,v=l*c,_=l*h,M=l*f,S=n.x,y=n.y,x=n.z;return s[0]=(1-(b+g))*S,s[1]=(d+M)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+_)*x,s[9]=(m-v)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Fn)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Js)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Fn)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Js)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ll.prototype.isMatrix4=!0;var ze=ll,Fs=new W,$n=new ze,wg=new W(0,0,0),Tg=new W(1,1,1),Wi=new W,Za=new W,En=new W,Gf=new ze,Hf=new Ht,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eg=0,Vf=new W,Us=new Ht,Si=new ze,Qa=new W,Gr=new W,Rg=new W,Ag=new Ht,Wf=new W(1,0,0),qf=new W(0,1,0),Xf=new W(0,0,1),$f={type:"added"},Cg={type:"removed"},ks={type:"childadded",child:null},Uc={type:"childremoved",child:null},kc=!0,Oc=!0,Ot=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Cn,n=new Ht,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new qe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Gr,Qa,this.up):Si.lookAt(Qa,Gr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Si),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),ks.child=e,this.dispatchEvent(ks),ks.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=e}};Ot.DEFAULT_UP=new W(0,1,0);var fn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=qh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bc(a,r,e+1/3),this.g=Bc(a,r,e),this.b=Bc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace(sn.copy(this),e),Math.round(tt(sn.r*255,0,255))*65536+Math.round(tt(sn.g*255,0,255))*256+Math.round(tt(sn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ft){it.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(hs),jn.s===0&&(jn.h=hs.h),hs.s===0&&(hs.h=jn.h);let n=Zr(jn.h,hs.h,t),s=Zr(jn.s,hs.s,t),r=Zr(jn.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ce;Ce.NAMES=up;var xs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new W,wi=new W,zc=new W,Ti=new W,Os=new W,Bs=new W,jf=new W,Gc=new W,Hc=new W,Vc=new W,Wc=new Ye,qc=new Ye,Xc=new Ye,ra=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),wi.subVectors(n,t),zc.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(wi),l=Kn.dot(zc),c=wi.dot(wi),h=wi.dot(zc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wc.setScalar(0),qc.setScalar(0),Xc.setScalar(0),Wc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),Gc.subVectors(e,n);let l=Os.dot(Gc),c=Bs.dot(Gc);if(l<=0&&c<=0)return t.copy(n);Hc.subVectors(e,s);let h=Os.dot(Hc),f=Bs.dot(Hc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Os,a);Vc.subVectors(e,r);let d=Os.dot(Vc),p=Bs.dot(Vc);if(p>=0&&d<=p)return t.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return jf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(jf,o);let g=1/(m+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),to.subVectors(this.max,Hr),zs.subVectors(e.a,Hr),Gs.subVectors(e.b,Hr),Hs.subVectors(e.c,Hr),!$c(Ig,zs,Gs,Hs,to)))return!1;qi.subVectors(Gs,zs),Xi.subVectors(Hs,Gs),us.subVectors(zs,Hs);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return $c(t,zs,Gs,Hs,to)?(no.crossVectors(qi,Xi),t=[no.x,no.y,no.z],$c(t,zs,Gs,Hs,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],Yn=new W,eo=new Qt,zs=new W,Gs=new W,Hs=new W,qi=new W,Xi=new W,us=new W,Hr=new W,to=new W,no=new W,fs=new W,Ig=[1,0,0,0,1,0,0,0,1];function $c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gt=new W,io=new De,Lg=0,_t=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var nr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new Qt,Vr=new W,jc=new W,vn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(jc)),this.expandByPoint(Vr.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,Dn=new ze,Kc=new Ot,Vs=new W,Rn=new Qt,Wr=new Qt,ii=new W,so=new W,ro=new W,Vt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,Rn.min),ro.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(Rn.min,Wr.min),ro.addVectors(Rn.max,Wr.max),Rn.expandByPoint(so),Rn.expandByPoint(ro)):(Rn.expandByPoint(Wr.min),Rn.expandByPoint(Wr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),ii.add(Vs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new W,l[C]=new W;let h=new W,f=new W,u=new W,d=new De,p=new De,b=new De,m=new W,g=new W;function v(C,w,A){c[C]=c[w]=c[A]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),b.fromBufferAttribute(r,A),f.sub(h),u.sub(h),p.sub(d),b.sub(d);let N=1/(p.x*b.y-b.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(N),o[C].add(m),o[w].add(m),o[A].add(m),l[C].add(g),l[w].add(g),l[A].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let A=_[C],N=A.start,L=A.count;for(let O=N,z=Math.min(e.count,N+L);O<z;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new W,S=new W,y=new W,x=new W;function T(C){y.fromBufferAttribute(s,C),x.copy(y);let w=o[C];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),S.crossVectors(x,w);let N=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,w=n.count;C<w;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new _t(u,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new W,rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},Yc=new W,Fg=new W,Ug=new qe,Jn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yc.subVectors(n,t).cross(Fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,_n=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=mr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=wh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new W,Jc=new W,ao=new W,oo=new W,vs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(ao,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(l),S=Math.abs(c),y=Math.abs(h),x,T,C,w,A,N,L,O,z,j,$,ne;if(M>=S&&M>=y?(C=l,N=f,z=p,ne=g,l>=0?(x=c,T=h,w=u,A=d,L=b,O=m,j=v,$=_):(x=h,T=c,w=d,A=u,L=m,O=b,j=_,$=v)):S>=y?(C=c,N=u,z=b,ne=v,c>=0?(x=h,T=l,w=d,A=f,L=m,O=p,j=_,$=g):(x=l,T=h,w=f,A=d,L=p,O=m,j=g,$=_)):(C=h,N=d,z=m,ne=_,h>=0?(x=l,T=c,w=f,A=u,L=p,O=b,j=g,$=v):(x=c,T=l,w=u,A=f,L=b,O=p,j=v,$=g)),C===0)return null;let D=x/C,F=T/C,B=1/C,q=w-D*N,P=A-F*N,G=L-D*z,Q=O-F*z,J=j-D*ne,se=$-F*ne,U=J*Q-se*G,re=q*se-P*J,Se=G*P-Q*q;if(s){if(U<0||re<0||Se<0)return null}else if((U<0||re<0||Se<0)&&(U>0||re>0||Se>0))return null;let pe=U+re+Se;if(pe===0)return null;let H=B*(U*N+re*z+Se*ne);return(pe>0?H<0:H>0)?null:this.at(H/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new ze,ds=new vs,lo=new vn,Jf=new W,co=new W,ho=new W,uo=new W,Zf=new W,Qf=new W,ed=new W,fo=new De,po=new De,mo=new De,Zc=new Ye,go=new Ye,td=new W,bo=new W,Tt=class extends Ot{constructor(e=new Vt,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Zc.fromBufferAttribute(a[c],t),o?go.addScaledVector(Zc,f):go.addScaledVector(Zc.sub(n),f))}n.add(go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(lo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(lo,Jf)===null||ds.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let y=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);s=xo(this,g,e,n,c,h,f,y,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=xo(this,a,e,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let y=M,x=M+1,T=M+2;s=xo(this,g,e,n,c,h,f,y,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let v=m,_=m+1,M=m+2;s=xo(this,a,e,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Og(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:i}}function xo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=Og(i,e,t,n,co,ho,uo,td);if(h){let f=new W;ra.getBarycoord(td,co,ho,uo,f),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new De().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new De().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),a&&(i.getVertexAttribute("normal",o,Zf),i.getVertexAttribute("normal",l,Qf),i.getVertexAttribute("normal",c,ed),h.normal=new W().addScaledVector(Zf,f.x).addScaledVector(Qf,f.y).addScaledVector(ed,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};ra.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=f}return h}var qr=new Ye,nd=new Ye,id=new Ye,sd=new Ye,Xr=new Ye,vo=new W,Qc=new vn,rd=new ze,eh=new vs,aa=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(s),e.ray.intersectsSphere(Qc)!==!1&&(rd.copy(s).invert(),eh.copy(e.ray).applyMatrix4(rd),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nd.fromBufferAttribute(s.attributes.skinIndex,e),id.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qr.copy(t),t.set(0,0,0,0)):(qr.set(t.x,t.y,t.z,1),t.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=id.getComponent(r);if(a!==0){let o=nd.getComponent(r);sd.copy(qr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(sd,a)}}return t.isVector4&&(t.w=qr.w),t.applyMatrix4(this.bindMatrixInverse)}},ar=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ad=new ze,Bg=new ze,oa=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Bg;ad.multiplyMatrices(o,t[r]),ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,Sn,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},On=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new ze,od=new ze,_o=[],ld=new Qt,zg=new ze,$r=new Tt,jr=new vn,_s=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),ld.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),jr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),od.multiplyMatrices(n,Ws),$r.matrixWorld=od,$r.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,dl,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new vn,Gg=new De(.5,.5),yo=new W,Yi=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,g-p,S-v).normalize(),s[1].setComponents(c+a,d+h,g+p,S+v).normalize(),s[2].setComponents(c+o,d+f,g+b,S+_).normalize(),s[3].setComponents(c-o,d-f,g-b,S-_).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,S-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,S-M).normalize(),t===Fn)s[5].setComponents(c+l,d+u,g+m,S+M).normalize();else if(t===Js)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Gg.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new ze,Go=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var or=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new W,Vo=new W,hd=new ze,Kr=new vs,Mo=new vn,th=new W,ud=new W,ys=class extends Ot{constructor(e=new Vt,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ho.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Vo);e.setAttribute("lineDistance",new Ut(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;hd.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(hd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=h.getX(b),v=h.getX(b+1),_=So(this,e,Kr,l,g,v,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(d),g=So(this,e,Kr,l,b,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=So(this,e,Kr,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=So(this,e,Kr,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),t.distanceSqToSegment(Ho,Vo,th,ud)>n)return;th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(th);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fd=new W,dd=new W,la=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fd.fromBufferAttribute(t,s),dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fd.distanceTo(dd);e.setAttribute("lineDistance",new Ut(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},lr=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pd=new ze,fh=new vs,wo=new vn,To=new W,ha=class extends Ot{constructor(e=new Vt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;pd.copy(s).invert(),fh.copy(e.ray).applyMatrix4(pd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,b=d;p<b;p++){let m=c.getX(p);To.fromBufferAttribute(f,m),md(To,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,b=d;p<b;p++)To.fromBufferAttribute(f,p),md(To,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function md(i,e,t,n,s,r,a){let o=fh.distanceSqToPoint(i);if(o<t){let l=new W;fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Zt{constructor(e=[],t=Oi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pi=class extends Zt{constructor(e,t,n=Zn,s,r,a,o=yt,l=yt,c,h=oi,f=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Pi{constructor(e,t=Zn,n=Oi,s,r,a=yt,o=yt,l,c=oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function p(b,m,g,v,_,M,S,y,x,T,C){let w=M/x,A=S/T,N=M/2,L=S/2,O=y/2,z=x+1,j=T+1,$=0,ne=0,D=new W;for(let F=0;F<j;F++){let B=F*A-L;for(let q=0;q<z;q++){let P=q*w-N;D[b]=P*v,D[m]=B*_,D[g]=O,c.push(D.x,D.y,D.z),D[b]=0,D[m]=0,D[g]=y>0?1:-1,h.push(D.x,D.y,D.z),f.push(q/x),f.push(1-F/T),$+=1}}for(let F=0;F<T;F++)for(let B=0;B<x;B++){let q=u+B+z*F,P=u+B+z*(F+1),G=u+(B+1)+z*(F+1),Q=u+(B+1)+z*F;l.push(q,P,Q),l.push(P,G,Q),ne+=6}o.addGroup(d,ne,C),d+=ne,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new De:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gd=new W,bd=new W,nh=new jh,ih=new jh,sh=new jh,cr=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),c=bd);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),nh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,b,m),ih.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,b,m),sh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ih.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),sh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Hg(i,e){let t=1-i;return t*t*e}function Vg(i,e){return 2*(1-i)*i*e}function Wg(i,e){return i*i*e}function Qr(i,e,t,n){return Hg(i,e)+Vg(i,t)+Wg(i,n)}function qg(i,e){let t=1-i;return t*t*t*e}function Xg(i,e){let t=1-i;return 3*t*t*i*e}function $g(i,e){return 3*(1-i)*i*i*e}function jg(i,e){return i*i*i*e}function ea(i,e,t,n,s){return qg(i,e)+Xg(i,t)+$g(i,n)+jg(i,s)}var qo=class extends Bn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends Bn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Bn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Bn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Bn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Bn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(xd(o,l.x,c.x,h.x,f.x),xd(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Kg=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:cr,CubicBezierCurve:qo,CubicBezierCurve3:Xo,EllipseCurve:pa,LineCurve:$o,LineCurve3:jo,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:ma,SplineCurve:Yo});var Ii=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,M=v+c*(g+1),S=v+1+c*(g+1),y=v+1+c*g;d.push(_,M,y),d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ga=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new W,u=new W,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=a+_*o,S=e*Math.cos(M),y=Math.sqrt(e*e-S*S),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let C=T/t,w=s+C*r;f.x=-y*Math.cos(w),f.y=S,f.z=y*Math.sin(w),p.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(C+x,1-_),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],M=h[g][v],S=h[g+1][v],y=h[g+1][v+1];(g!==0||a>0)&&d.push(_,M,y),(g!==n-1||l<Math.PI)&&d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(b,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ba=class i extends Vt{constructor(e=new ma(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new De,h=new W,f=[],u=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function b(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),g()}function m(_){h=e.getPointAt(_/t,h);let M=a.normals[_],S=a.binormals[_];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,T=Math.sin(x),C=-Math.cos(x);l.x=C*M.x+T*S.x,l.y=C*M.y+T*S.y,l.z=C*M.z+T*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),y=(s+1)*_+(M-1),x=(s+1)*_+M,T=(s+1)*(_-1)+M;p.push(S,y,T),p.push(y,x,T)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)c.x=_/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Kg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vd(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var fp={clone:Rs,merge:on},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zo=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _d(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function e0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hh:r=e,o=2*t-n;break;case uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:a=e,l=2*n-t;break;case uh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*b+.5*p,M=d*m-d*b;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+_*a[l+S]+M*a[f+S];return r}},tl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},nl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},il=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],_=f[g+1],M=e*u+p*2,S=h[M],y=h[M+1],x=n0(n,t,v,S,s);r[p]=dp(x,b,_,y,m)}return r}};function dp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function t0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function n0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=dp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=t0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yr(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yr(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yr(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let b=t[f+p];if(b!==t[u+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=gs;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ms;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var Ni=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="number";var sl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends yn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ms;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],s=Zd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(s0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qg(l);l=_d(l,1,h),c=_d(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ni(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function i0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return xa;case"quaternion":return Fi;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i0(i.type);if(i.times===void 0){let n=[],s=[];e0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Yr(i.settings)&&(t.settings={inTangents:ji(i.settings.inTangents,Float32Array),outTangents:ji(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new rl,hi=class{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},dh=class extends Error{constructor(e,t){super(e),this.response=t}},hr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ai[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,b=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:_,value:M})=>{if(_)g.close();else{b+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let y=0,x=h.length;y<x;y++){let T=h[y];T.onProgress&&T.onProgress(S)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(m)}else throw new dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let h=Ai[e];delete Ai[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=new WeakMap,al=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=qs.get(a);f===void 0&&(f=[],qs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Zs("img");function l(){h(),t&&t(this);let f=qs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ri.remove(`image:${e}`);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _a=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ur=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var rh=new ze,wd=new W,Td=new W,fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Js||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new W,Ro=new Ht,si=new W,ya=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Ro,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,Ro,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new W,Ed=new De,Rd=new De,$t=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Rd),t.subVectors(Rd,Ed)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends fr{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mh=class extends fr{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Sa=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends fr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ah=new WeakMap,wa=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ah.has(a)===!0?(s&&s(ah.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ah.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=-90,$s=1,dr=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Xs,$s,e,t);s.layers=this.layers,this.add(s);let r=new $t(Xs,$s,e,t);r.layers=this.layers,this.add(r);let a=new $t(Xs,$s,e,t);a.layers=this.layers,this.add(a);let o=new $t(Xs,$s,e,t);o.layers=this.layers,this.add(o);let l=new $t(Xs,$s,e,t);l.layers=this.layers,this.add(l);let c=new $t(Xs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",r0=new RegExp("["+Yh+"]","g"),Jh="[^"+Yh+"]",a0="[^"+Yh.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",Jh),l0=/(WCOD+)?/.source.replace("WCOD",a0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),u0=new RegExp("^"+o0+l0+c0+h0+"$"),f0=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],bh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(t.objectIndex)||Ao.includes(s)||Ao.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=bh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);var iu=class iu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};iu.prototype.isMatrix2=!0;var xh=iu;function Zh(i,e,t,n){let s=d0(n);switch(t){case kh:return i*e;case dl:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case bl:case vl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case Ml:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Da:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(i){switch(i){case Mn:case Dh:return{byteLength:1,components:1};case br:case Nh:case Qn:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Zn:case hl:case an:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Up(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let b=u[d],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ob=`#ifdef USE_ANISOTROPY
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
#endif`,lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fb=`PhysicalMaterial material;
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
#endif`,db=`uniform sampler2D dfgLUT;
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
}`,pb=`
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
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
#endif`,Lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ob=`#ifdef USE_NORMALMAP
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
#endif`,Bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:g0,alphahash_pars_fragment:b0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:E0,beginnormal_vertex:R0,bsdfs:A0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:U0,color_pars_vertex:k0,color_vertex:O0,common:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:G0,displacementmap_vertex:H0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:q0,colorspace_pars_fragment:X0,envmap_fragment:$0,envmap_common_pars_fragment:j0,envmap_pars_fragment:K0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:ob,envmap_vertex:J0,fog_vertex:Z0,fog_pars_vertex:Q0,fog_fragment:eb,fog_pars_fragment:tb,gradientmap_pars_fragment:nb,lightmap_pars_fragment:ib,lights_lambert_fragment:sb,lights_lambert_pars_fragment:rb,lights_pars_begin:ab,lights_toon_fragment:lb,lights_toon_pars_fragment:cb,lights_phong_fragment:hb,lights_phong_pars_fragment:ub,lights_physical_fragment:fb,lights_physical_pars_fragment:db,lights_fragment_begin:pb,lights_fragment_maps:mb,lights_fragment_end:gb,lightprobes_pars_fragment:bb,logdepthbuf_fragment:xb,logdepthbuf_pars_fragment:vb,logdepthbuf_pars_vertex:_b,logdepthbuf_vertex:yb,map_fragment:Mb,map_pars_fragment:Sb,map_particle_fragment:wb,map_particle_pars_fragment:Tb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Ab,morphcolor_vertex:Cb,morphnormal_vertex:Pb,morphtarget_pars_vertex:Ib,morphtarget_vertex:Lb,normal_fragment_begin:Db,normal_fragment_maps:Nb,normal_pars_fragment:Fb,normal_pars_vertex:Ub,normal_vertex:kb,normalmap_pars_fragment:Ob,clearcoat_normal_fragment_begin:Bb,clearcoat_normal_fragment_maps:zb,clearcoat_pars_fragment:Gb,iridescence_pars_fragment:Hb,opaque_fragment:Vb,packing:Wb,premultiplied_alpha_fragment:qb,project_vertex:Xb,dithering_fragment:$b,dithering_pars_fragment:jb,roughnessmap_fragment:Kb,roughnessmap_pars_fragment:Yb,shadowmap_pars_fragment:Jb,shadowmap_pars_vertex:Zb,shadowmap_vertex:Qb,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:bx,backgroundCube_frag:xx,cube_vert:vx,cube_frag:_x,depth_vert:yx,depth_frag:Mx,distance_vert:Sx,distance_frag:wx,equirect_vert:Tx,equirect_frag:Ex,linedashed_vert:Rx,linedashed_frag:Ax,meshbasic_vert:Cx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Nx,meshnormal_vert:Fx,meshnormal_frag:Ux,meshphong_vert:kx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:zx,meshtoon_vert:Gx,meshtoon_frag:Hx,points_vert:Vx,points_frag:Wx,shadow_vert:qx,shadow_frag:Xx,sprite_vert:$x,sprite_frag:jx},Ba=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ws});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=kt),new dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Tt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,e,t){return new Ba(i,{minFilter:di,generateMipmaps:e,type:Qn,colorSpace:dn,depthBuffer:t})}function yr(i,e,t){return new rn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:mn,blending:ws,depthTest:!1,depthWrite:!1})}function mp(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kx=256,bp=256,Yx=512,au=class{constructor(e){this._cubeMapGenerator=new Zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),Kx),o=Math.min(2*a,bp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Oi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ua(s),bp),Yx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jx(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},bi={basic:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:on([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:on([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:on([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:on([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:on([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:on([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:on([Re.common,Re.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:on([Re.lights,Re.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};bi.physical={uniforms:on([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yl={r:0,b:0,g:0},Zx=new ze,kp=new qe;kp.set(-1,0,0,0,1,0,0,0,1);function Qx(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function b(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Oi||x===es||x===Ea||x===Ra)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(S):y=e.get(y)}return y}function m(S){let y=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==T){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new au(i)),x.renderTarget=p.fromTexture(y,T,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(S){let y=!1,x=b(S);x===null?_(a,o):x&&x.isColor&&(_(x,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,y){let x=b(y);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new Ji(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Rs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kp),c.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new Ii(2,2),new rn({name:"BackgroundMaterial",uniforms:Rs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,y){S.getRGB(Yl,Kh(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:g,addToRenderList:v,dispose:M}}function ev(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,N,L,O,z){let j=!1,$=f(A,O,L,N);r!==$&&(r=$,c(r.object)),j=d(A,O,L,z),j&&p(A,O,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(A,N,L,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,N,L,O){let z=O.wireframe===!0,j=n[N.id];j===void 0&&(j={},n[N.id]=j);let $=A.isInstancedMesh===!0?A.id:0,ne=j[$];ne===void 0&&(ne={},j[$]=ne);let D=ne[L.id];D===void 0&&(D={},ne[L.id]=D);let F=D[z];return F===void 0&&(F=u(l()),D[z]=F),F}function u(A){let N=[],L=[],O=[];for(let z=0;z<t;z++)N[z]=0,L[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:O,object:A,attributes:{},index:null}}function d(A,N,L,O){let z=r.attributes,j=N.attributes,$=0,ne=L.getAttributes();for(let D in ne)if(ne[D].location>=0){let B=z[D],q=j[D];if(q===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function p(A,N,L,O){let z={},j=N.attributes,$=0,ne=L.getAttributes();for(let D in ne)if(ne[D].location>=0){let B=j[D];B===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(B=A.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),z[D]=q,$++}r.attributes=z,r.attributesNum=$,r.index=O}function b(){let A=r.newAttributes;for(let N=0,L=A.length;N<L;N++)A[N]=0}function m(A){g(A,0)}function g(A,N){let L=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;L[A]=1,O[A]===0&&(i.enableVertexAttribArray(A),O[A]=1),z[A]!==N&&(i.vertexAttribDivisor(A,N),z[A]=N)}function v(){let A=r.newAttributes,N=r.enabledAttributes;for(let L=0,O=N.length;L<O;L++)N[L]!==A[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function _(A,N,L,O,z,j,$){$===!0?i.vertexAttribIPointer(A,N,L,z,j):i.vertexAttribPointer(A,N,L,O,z,j)}function M(A,N,L,O){b();let z=O.attributes,j=L.getAttributes(),$=N.defaultAttributeValues;for(let ne in j){let D=j[ne];if(D.location>=0){let F=z[ne];if(F===void 0&&(ne==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),ne==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),F!==void 0){let B=F.normalized,q=F.itemSize,P=e.get(F);if(P===void 0)continue;let G=P.buffer,Q=P.type,J=P.bytesPerElement,se=Q===i.INT||Q===i.UNSIGNED_INT||F.gpuType===hl;if(F.isInterleavedBufferAttribute){let U=F.data,re=U.isInterleavedBuffer===!0?U.stride:U.itemSize,Se=F.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let pe=0;pe<D.locationSize;pe++)g(D.location+pe,U.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pe=0;pe<D.locationSize;pe++)m(D.location+pe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let pe=0;pe<D.locationSize;pe++)_(D.location+pe,q/D.locationSize,Q,B,re*J,(Se+q/D.locationSize*pe)*J,se)}else{if(F.isInstancedBufferAttribute){for(let U=0;U<D.locationSize;U++)g(D.location+U,F.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let U=0;U<D.locationSize;U++)m(D.location+U);i.bindBuffer(i.ARRAY_BUFFER,G);for(let U=0;U<D.locationSize;U++)_(D.location+U,q/D.locationSize,Q,B,q*J,q/D.locationSize*U*J,se)}}else if($!==void 0){let B=$[ne];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(D.location,B);break;case 3:i.vertexAttrib3fv(D.location,B);break;case 4:i.vertexAttrib4fv(D.location,B);break;default:i.vertexAttrib1fv(D.location,B)}}}}v()}function S(){C();for(let A in n){let N=n[A];for(let L in N){let O=N[L];for(let z in O){let j=O[z];for(let $ in j)h(j[$].object),delete j[$];delete O[z]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let L in N){let O=N[L];for(let z in O){let j=O[z];for(let $ in j)h(j[$].object),delete j[$];delete O[z]}}delete n[A.id]}function x(A){for(let N in n){let L=n[N];for(let O in L){let z=L[O];if(z[A.id]===void 0)continue;let j=z[A.id];for(let $ in j)h(j[$].object),delete j[$];delete z[A.id]}}}function T(A){for(let N in n){let L=n[N],O=A.isInstancedMesh===!0?A.id:0,z=L[O];if(z!==void 0){for(let j in z){let $=z[j];for(let ne in $)h($[ne].object),delete $[ne];delete z[j]}delete L[O],Object.keys(L).length===0&&delete n[N]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function tv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==an&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:y}}function iv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,M=g.clippingState||null;l.value=M,M=h(p,u,_,d);for(let S=0;S!==_;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==b;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var xp=256,sv=3,rv=20,Op=256,Bp=16,av=3,ov=new W,lv=new Ce,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ov}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(lv));let m=new dr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xp,Ua(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===es?this._setSize(e.image.length===0?xp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),n=Math.log2(e)-sv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-av)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cv(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function hv(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function uv(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function fv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ea||d===Ra)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new Ba(p.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ea||d===Ra,b=d===Oi||d===es;if(p||b){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ea?u.mapping=Oi:d===Ra&&(u.mapping=es),u}function l(u){let d=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function dv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,_=m.count>=65535?ir:nr,M=new _(Math.ceil(v/3)*6,1),S=M.array;if(b!==null){let x=b.array;g=b.version;for(let T=0,C=0;T<v;T+=3){let w=x[T+0],A=x[T+1],N=x[T+2];S[C++]=w,S[C++]=A,S[C++]=A,S[C++]=N,S[C++]=N,S[C++]=w}}else{g=m.version;for(let x=0,T=0;x<v;x+=3){let C=x+0,w=x+1,A=x+2;S[T++]=C,S[T++]=w,S[T++]=w,S[T++]=A,S[T++]=A,S[T++]=C}}M.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function mv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,e,t){let n=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let M=o.attributes.position.count*_,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*S*4*f),x=new ia(y,M,S,f);x.type=an,x.needsUpdate=!0;let T=_*4;for(let w=0;w<f;w++){let A=m[w],N=g[w],L=v[w],O=M*S*4*w;for(let z=0;z<A.count;z++){let j=z*T;d===!0&&(s.fromBufferAttribute(A,z),y[O+j+0]=s.x,y[O+j+1]=s.y,y[O+j+2]=s.z,y[O+j+3]=0),p===!0&&(s.fromBufferAttribute(N,z),y[O+j+4]=s.x,y[O+j+5]=s.y,y[O+j+6]=s.z,y[O+j+7]=0),b===!0&&(s.fromBufferAttribute(L,z),y[O+j+8]=s.x,y[O+j+9]=s.y,y[O+j+10]=s.z,y[O+j+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new De(M,S)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vv={[Eh]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Ch]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Ta]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Vt;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let f=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Tt(h,f),d=new Ms(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,_=[],M=!1,S=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let T=0;T<_.length;T++){let C=_[T];C.setSize&&C.setSize(y,x)}},this.setEffects=function(y){_=y,M=_.length>0&&_[0].isRenderPass===!0;let x=a.width,T=a.height;_.length>0&&o===null&&(o=new An(x,T,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new An(x,T,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Pi(x,T),r===!0&&(c.format=pi,c.type=Es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<_.length;w++){let A=_[w];A.setSize&&A.setSize(x,T),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===fi&&_.length===0)return!1;if(v=x,x!==null){let T=x.width,C=x.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let C=a,w=o;for(let A=0;A<_.length;A++){let N=_[A];N.enabled!==!1&&(N.render(y,w,C,T),N.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(p!==y.outputColorSpace||b!==y.toneMapping){p=y.outputColorSpace,b=y.toneMapping,f.defines={},it.getTransfer(p)===gt&&(f.defines.SRGB_TRANSFER="");let A=vv[b];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var zp=new Zt,Gp=new Pi(1,1),Hp=new fa(1),Vp=new ia,Wp=new zo,qp=new ua,vp=[],_p=[],yp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),Kt(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),Kt(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),Kt(t,n)}}function Av(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(Gp):r=zp,t.setTexture2D(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wp,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Hp):r=qp,t.setTextureCube(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vp,s)}function zv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Ev;case 35676:return Rv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Nv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Hv(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vv(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function qv(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xv(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $v(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jv(i,e){i.uniform1iv(this.addr,e)}function Kv(i,e){i.uniform2iv(this.addr,e)}function Yv(i,e){i.uniform3iv(this.addr,e)}function Jv(i,e){i.uniform4iv(this.addr,e)}function Zv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(Gp):a=zp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wp,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(Hp):a=qp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vp,r[a])}function a_(i){switch(i){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return $v;case 5124:case 35670:return jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Yv;case 35669:case 35673:return Jv;case 5125:return Zv;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function wp(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(t,c===void 0?new ou(o,i,e):new lu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new cu(o),wp(t,f)),t=f}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ep=new qe;function u_(i){it._getMatrix(Ep,it.workingColorSpace,i);let e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),o)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[Eh]:"Linear",[Rh]:"Reinhard",[Ah]:"Cineon",[Ch]:"ACESFilmic",[Ih]:"AgX",[Ta]:"Neutral",[Ph]:"Custom"};function p_(i,e){let t=d_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new W;function m_(){it.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function b_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oa(i){return i!==""}function Ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(v_,__)}function __(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hu(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(i){return i.replace(y_,M_)}function M_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var S_={[Ss]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function w_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[es]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Th]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function A_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=w_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(t),f=A_(t),u=g_(t),d=b_(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(b=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==fi?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=hu(a),a=Ap(a,t),a=Cp(a,t),o=hu(o),o=Ap(o,t),o=Cp(o,t),a=Pp(a),o=Pp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,_=g+m+o,M=Tp(s,s.VERTEX_SHADER,v),S=Tp(s,s.FRAGMENT_SHADER,_);s.attachShader(p,M),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(w){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(S)||"",O=A.trim(),z=N.trim(),j=L.trim(),$=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let D=Rp(s,M,"vertex"),F=Rp(s,S,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+D+`
`+F)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(z===""||j==="")&&(ne=!1);ne&&(w.diagnostics={runnable:$,programLog:O,vertexShader:{log:z,prefix:b},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(S),x=new vr(s,p),T=x_(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,l_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var P_=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(i){return i===ts||i===Da||i===Na}function L_(i,e,t,n,s,r){let a=new sa,o=new uu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,C,w,A,N){let L=w.fog,O=A.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||z,j),ne=u[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let F=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=F!==void 0?F.length:0,q=0;O.morphAttributes.position!==void 0&&(q=1),O.morphAttributes.normal!==void 0&&(q=2),O.morphAttributes.color!==void 0&&(q=3);let P,G,Q,J;if(ne){let Te=bi[ne];P=Te.vertexShader,G=Te.fragmentShader}else{P=x.vertexShader,G=x.fragmentShader;let Te=o.getVertexShaderStage(x),et=o.getFragmentShaderStage(x);o.update(x,Te,et),Q=Te.id,J=et.id}let se=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),re=A.isInstancedMesh===!0,Se=A.isBatchedMesh===!0,pe=!!x.map,H=!!x.matcap,le=!!$,me=le&&$.isPMREMTexture===!0,Qe=!!x.aoMap,ht=!!x.lightMap,Ke=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Pt=!!x.displacementMap,Nt=!!x.emissiveMap,cn=!!x.metalnessMap,Pn=!!x.roughnessMap,In=x.anisotropy>0,X=x.clearcoat>0,Ln=x.diffuseRoughness>0,St=x.dispersion>0,wt=x.retroreflectivity>0,xe=x.iridescence>0,qt=x.sheen>0,Ge=x.transmission>0,je=In&&!!x.anisotropyMap,I=X&&!!x.clearcoatMap,E=X&&!!x.clearcoatNormalMap,K=X&&!!x.clearcoatRoughnessMap,he=Ln&&!!x.diffuseRoughnessMap,ce=xe&&!!x.iridescenceMap,ge=xe&&!!x.iridescenceThicknessMap,ve=qt&&!!x.sheenColorMap,ae=qt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,be=!!x.specularColorMap,Pe=!!x.specularIntensityMap,k=Ge&&!!x.transmissionMap,ie=Ge&&!!x.thicknessMap,ue=!!x.gradientMap,de=!!x.alphaMap,Me=x.alphaTest>0,we=!!x.alphaHash,He=!!x.extensions,fe=fi;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Je=me?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ue={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:P,fragmentShader:G,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Se,batchingColor:Se&&A._colorsTexture!==null,instancing:re,instancingColor:re&&A.instanceColor!==null,instancingMorph:re&&A.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pe,matcap:H,envMap:le,envMapMode:le&&$.mapping,envMapPMREM:me,envMapMaxLod:me?Je.length-1:null,envMapSize:me?Je[0].width:null,aoMap:Qe,lightMap:ht,bumpMap:Ke,normalMap:ut,displacementMap:Pt,emissiveMap:Nt,normalMapObjectSpace:ut&&x.normalMapType===ep,normalMapTangentSpace:ut&&x.normalMapType===$l,packedNormalMap:ut&&x.normalMapType===$l&&I_(x.normalMap.format),metalnessMap:cn,roughnessMap:Pn,anisotropy:In,anisotropyMap:je,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:Ln,diffuseRoughnessMap:he,dispersion:St,retroreflection:wt,iridescence:xe,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:qt,sheenColorMap:ve,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:be,specularIntensityMap:Pe,transmission:Ge,transmissionMap:k,thicknessMap:ie,gradientMap:ue,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:we,combine:x.combine,mapUv:pe&&d(x.map.channel),aoMapUv:Qe&&d(x.aoMap.channel),lightMapUv:ht&&d(x.lightMap.channel),bumpMapUv:Ke&&d(x.bumpMap.channel),normalMapUv:ut&&d(x.normalMap.channel),displacementMapUv:Pt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:cn&&d(x.metalnessMap.channel),roughnessMapUv:Pn&&d(x.roughnessMap.channel),anisotropyMapUv:je&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(x.sheenRoughnessMap.channel),specularMapUv:oe&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:Pe&&d(x.specularIntensityMap.channel),transmissionMapUv:k&&d(x.transmissionMap.channel),thicknessMapUv:ie&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||In),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(pe||de),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:q,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:pe&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function b(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=u[x.type],C;if(T){let w=bi[T];C=fp.clone(w.uniforms)}else C=x.uniforms;return C}function _(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new C_(i,T,x,s),c.push(C),h.set(T,C)),C}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:y}}function D_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,b,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,d,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let _=o(u,d,p,b,m,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,d,p,b,m,g){let v=o(u,d,p,b,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||N_),n.length>1&&n.sort(d||Lp),s.length>1&&s.sort(d||Lp)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function F_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dp,i.set(n,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ce};break;case"SpotLight":t={position:new W,direction:new W,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O_=0;function B_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z_(i){let e=new U_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ze,a=new ze;function o(c){let h=0,f=0,u=0,d=0,p=0,b=0,m=0,g=0,v=0,_=0,M=0,S=0,y=0,x=0,T=0,C=0;c.sort(B_);for(let A=0,N=c.length;A<N;A++){let L=c[A],O=L.color,z=L.intensity,j=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ts?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(L.isSunLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let D=L.shadow,F=t.get(L);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=$;let B=D.getViewportCount();for(let q=0;q<B;q++)n.sunShadowMatrix[b+q]=D.getMatrix(q),n.sunShadowCascade[b+q]=D._cascadeData[q];b+=B,p++}n.sun[d]=ne,d++}else if(L.isDirectionalLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let D=L.shadow,F=t.get(L);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=ne,m++}else if(L.isSpotLight){let ne=e.get(L);ne.position.setFromMatrixPosition(L.matrixWorld),ne.color.copy(O).multiplyScalar(z),ne.distance=j,ne.coneCos=Math.cos(L.angle),ne.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ne.decay=L.decay,n.spot[v]=ne;let D=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,D.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=D.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=$,x++}v++}else if(L.isRectAreaLight){let ne=e.get(L);ne.color.copy(O).multiplyScalar(z),ne.halfWidth.set(L.width*.5,0,0),ne.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=ne,_++}else if(L.isPointLight){let ne=e.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),ne.distance=L.distance,ne.decay=L.decay,L.castShadow){let D=L.shadow,F=t.get(L);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=ne,g++}else if(L.isHemisphereLight){let ne=e.get(L);ne.skyColor.copy(L.color).multiplyScalar(z),ne.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=ne,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==_||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==S||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=v,w.rectAreaLength=_,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=S,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=T,n.version=O_++)}function l(c,h){let f=0,u=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Np(i){let e=new z_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Np(i),e.set(s,[o])):r>=a.length?(o=new Np(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,W_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],q_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Fp=new ze,ka=new W,ru=new W;function X_(i,e,t){let n=new Yi,s=new De,r=new De,a=new Ye,o=new Zo,l=new Qo,c={},h=t.maxTextureSize,f={[ui]:mn,[mn]:ui,[zn]:zn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:H_,fragmentShader:V_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Tt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(y,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Pd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=y.length;O<z;O++){let j=y[O],$=j.shadow;if($===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ne=$.getFrameExtents();s.multiply(ne),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,$.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=D,$.map===null||L===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===pr){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new An(s.x,s.y,{format:ts,type:Qn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new Pi(s.x,s.y,an),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=oi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yt,$.map.depthTexture.magFilter=yt}else j.isPointLight?($.map=new Ba(s.x),$.map.depthTexture=new fa(s.x,Zn)):($.map=new An(s.x,s.y),$.map.depthTexture=new Pi(s.x,s.y,Zn)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=oi,this.type===Ss?($.map.depthTexture.compareFunction=D?Gh:zh,$.map.depthTexture.minFilter=kt,$.map.depthTexture.magFilter=kt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yt,$.map.depthTexture.magFilter=yt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let F=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,T);let B=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let q=0;q<F;q++){let P=$.getCamera(q);if(j.isPointLight){let G=$.camera,Q=$.matrix,J=j.distance||G.far;J!==G.far&&(G.far=J,G.updateProjectionMatrix()),ka.setFromMatrixPosition(j.matrixWorld),G.position.copy(ka),ru.copy(G.position),ru.add(W_[q]),G.up.copy(q_[q]),G.lookAt(ru),G.updateMatrixWorld(),Q.makeTranslation(-ka.x,-ka.y,-ka.z),Fp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Fp,G.coordinateSystem,G.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,q),i.clear();else{q===0&&(i.setRenderTarget($.map),i.clear());let G=$.getViewport(q);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),N.viewport(a)}n=$.getFrustum(q),M(x,T,P,j,B,this.type)}$.isPointLightShadow!==!0&&this.type===pr&&v($,T),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,w,A)};function v(y,x){let T=e.update(b);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new An(s.x,s.y,{format:ts,type:Qn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,b,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,T,d,b,null)}function _(y,x,T,C){let w=null,A=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=w.uuid,L=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let z=O[L];z===void 0&&(z=w.clone(),O[L]=z,x.addEventListener("dispose",S)),w=z}if(w.visible=x.visible,w.wireframe=x.wireframe,C===pr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=i.properties.get(w);N.light=T}return w}function M(y,x,T,C,w,A){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===pr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let O=e.update(y),z=y.material;if(Array.isArray(z)){let j=O.groups;for(let $=0,ne=j.length;$<ne;$++){let D=j[$],F=z[D.materialIndex];if(F&&F.visible){let B=_(y,F,C,A);y.onBeforeShadow(i,y,x,T,O,B,D),i.renderBufferDirect(T,null,O,B,y,D),y.onAfterShadow(i,y,x,T,O,B,D)}}}else if(z.visible){let j=_(y,z,C,A);y.onBeforeShadow(i,y,x,T,O,j,null),i.renderBufferDirect(T,null,O,j,y,null),y.onAfterShadow(i,y,x,T,O,j,null)}}let L=y.children;for(let O=0,z=L.length;O<z;O++)M(L[O],x,T,C,w,A)}function S(y){y.target.removeEventListener("dispose",S);for(let T in c){let C=c[T],w=y.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function $_(i,e){function t(){let k=!1,ie=new Ye,ue=null,de=new Ye(0,0,0,0);return{setMask:function(Me){ue!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),ue=Me)},setLocked:function(Me){k=Me},setClear:function(Me,we,He,fe,Je){Je===!0&&(Me*=fe,we*=fe,He*=fe),ie.set(Me,we,He,fe),de.equals(ie)===!1&&(i.clearColor(Me,we,He,fe),de.copy(ie))},reset:function(){k=!1,ue=null,de.set(-1,0,0,0)}}}function n(){let k=!1,ie=!1,ue=null,de=null,Me=null;return{setReversed:function(we){if(ie!==we){let He=e.get("EXT_clip_control");we?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ie=we;let fe=Me;Me=null,this.setClear(fe)}},getReversed:function(){return ie},setTest:function(we){we?U(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(we){ue!==we&&!k&&(i.depthMask(we),ue=we)},setFunc:function(we){if(ie&&(we=hp[we]),de!==we){switch(we){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=we}},setLocked:function(we){k=we},setClear:function(we){Me!==we&&(Me=we,ie&&(we=1-we),i.clearDepth(we))},reset:function(){k=!1,ue=null,de=null,Me=null,ie=!1}}}function s(){let k=!1,ie=null,ue=null,de=null,Me=null,we=null,He=null,fe=null,Je=null;return{setTest:function(Ue){k||(Ue?U(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!k&&(i.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,Te,et){(ue!==Ue||de!==Te||Me!==et)&&(i.stencilFunc(Ue,Te,et),ue=Ue,de=Te,Me=et)},setOp:function(Ue,Te,et){(we!==Ue||He!==Te||fe!==et)&&(i.stencilOp(Ue,Te,et),we=Ue,He=Te,fe=et)},setLocked:function(Ue){k=Ue},setClear:function(Ue){Je!==Ue&&(i.clearStencil(Ue),Je=Ue)},reset:function(){k=!1,ie=null,ue=null,de=null,Me=null,we=null,He=null,fe=null,Je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,M=null,S=null,y=null,x=null,T=new Ce(0,0,0),C=0,w=!1,A=null,N=null,L=null,O=null,z=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ne=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(D)[1]),$=ne>=1):D.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),$=ne>=2);let F=null,B={},q=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),G=new Ye().fromArray(q),Q=new Ye().fromArray(P);function J(k,ie,ue,de){let Me=new Uint8Array(4),we=i.createTexture();i.bindTexture(k,we),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ue;He++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ie+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return we}let se={};se[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(Ks),ut(!1),Pt(vh),U(i.CULL_FACE),ht(ws);function U(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function re(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Se(k,ie){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ie&&u[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),u[i.DRAW_FRAMEBUFFER]=ie,u[i.READ_FRAMEBUFFER]=ie,!0):u[k]===ie?!1:(i.bindFramebuffer(k,ie),u[k]=ie,!0)}function pe(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function H(k,ie){let ue=p,de=!1;if(k){ue=d.get(ie),ue===void 0&&(ue=[],d.set(ie,ue));let Me=k.textures;if(ue.length!==Me.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let we=0,He=Me.length;we<He;we++)ue[we]=i.COLOR_ATTACHMENT0+we;ue.length=Me.length,de=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,de=!0);de&&i.drawBuffers(ue)}function le(k){return b!==k?(i.useProgram(k),b=k,!0):!1}let me={[Ts]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};me[Nd]=i.MIN,me[Fd]=i.MAX;let Qe={[Ud]:i.ZERO,[kd]:i.ONE,[Od]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(k,ie,ue,de,Me,we,He,fe,Je,Ue){if(k===ws){m===!0&&(re(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),k!==Id){if(k!==g||Ue!==w){if((v!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,S=Ts),Ue)switch(k){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",k);break}else switch(k){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",k);break}_=null,M=null,y=null,x=null,T.set(0,0,0),C=0,g=k,w=Ue}return}Me=Me||ie,we=we||ue,He=He||de,(ie!==v||Me!==S)&&(i.blendEquationSeparate(me[ie],me[Me]),v=ie,S=Me),(ue!==_||de!==M||we!==y||He!==x)&&(i.blendFuncSeparate(Qe[ue],Qe[de],Qe[we],Qe[He]),_=ue,M=de,y=we,x=He),(fe.equals(T)===!1||Je!==C)&&(i.blendColor(fe.r,fe.g,fe.b,Je),T.copy(fe),C=Je),g=k,w=!1}function Ke(k,ie){k.side===zn?re(i.CULL_FACE):U(i.CULL_FACE);let ue=k.side===mn;ie&&(ue=!ue),ut(ue),k.blending===mr&&k.transparent===!1?ht(ws):ht(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let de=k.stencilWrite;o.setTest(de),de&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),cn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){A!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),A=k)}function Pt(k){k!==Ad?(U(i.CULL_FACE),k!==N&&(k===vh?i.cullFace(i.BACK):k===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),N=k}function Nt(k){k!==L&&($&&i.lineWidth(k),L=k)}function cn(k,ie,ue){k?(U(i.POLYGON_OFFSET_FILL),(O!==ie||z!==ue)&&(O=ie,z=ue,a.getReversed()&&(ie=-ie,ue=-ue),i.polygonOffset(ie,ue))):re(i.POLYGON_OFFSET_FILL)}function Pn(k){k?U(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function In(k){k===void 0&&(k=i.TEXTURE0+j-1),F!==k&&(i.activeTexture(k),F=k)}function X(k,ie,ue){ue===void 0&&(F===null?ue=i.TEXTURE0+j-1:ue=F);let de=B[ue];de===void 0&&(de={type:void 0,texture:void 0},B[ue]=de),(de.type!==k||de.texture!==ie)&&(F!==ue&&(i.activeTexture(ue),F=ue),i.bindTexture(k,ie||se[k]),de.type=k,de.texture=ie)}function Ln(){let k=B[F];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function xe(){try{i.texSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function qt(){try{i.texSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function I(){try{i.texStorage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function E(){try{i.texStorage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function K(){try{i.texImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function ce(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function ge(k,ie){f[k]!==ie&&(i.pixelStorei(k,ie),f[k]=ie)}function ve(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function ae(k){Q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function oe(k,ie){let ue=c.get(ie);ue===void 0&&(ue=new WeakMap,c.set(ie,ue));let de=ue.get(k);de===void 0&&(de=i.getUniformBlockIndex(ie,k.name),i.uniformBlockBinding(ie,de,de),ue.set(k,de))}function be(k,ie,ue){let Me=c.get(ie).get(k);l[Me]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ue),l[Me]=ue)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,B={},u={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,M=null,S=null,y=null,x=null,T=new Ce(0,0,0),C=0,w=!1,A=null,N=null,L=null,O=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:re,bindFramebuffer:Se,getBoundFramebuffer:pe,drawBuffers:H,useProgram:le,setBlending:ht,setMaterial:Ke,setFlipSided:ut,setCullFace:Pt,setLineWidth:Nt,setPolygonOffset:cn,setScissorTest:Pn,activeTexture:In,bindTexture:X,unbindTexture:Ln,compressedTexImage2D:St,compressedTexImage3D:wt,texImage2D:K,texImage3D:he,pixelStorei:ge,getParameter:ce,updateUBOMapping:oe,uniformBlockBinding:be,texStorage2D:I,texStorage3D:E,texSubImage2D:xe,texSubImage3D:qt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:je,scissor:ve,viewport:ae,reset:Pe}}function j_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,b=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Zs("canvas")}function v(I,E,K){let he=1,ce=je(I);if((ce.width>K||ce.height>K)&&(he=K/Math.max(ce.width,ce.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ge=Math.floor(he*ce.width),ve=Math.floor(he*ce.height);u===void 0&&(u=g(ge,ve));let ae=E?g(ge,ve):u;return ae.width=ge,ae.height=ve,ae.getContext("2d").drawImage(I,0,0,ge,ve),ke("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+ve+")."),ae}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function _(I){return I.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,E,K,he,ce,ge=!1){if(I!==null){if(i[I]!==void 0)return i[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=E;if(E===i.RED&&(K===i.FLOAT&&(ae=i.R32F),K===i.HALF_FLOAT&&(ae=i.R16F),K===i.UNSIGNED_BYTE&&(ae=i.R8),K===i.UNSIGNED_SHORT&&ve&&(ae=ve.R16_EXT),K===i.SHORT&&ve&&(ae=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.R8UI),K===i.UNSIGNED_SHORT&&(ae=i.R16UI),K===i.UNSIGNED_INT&&(ae=i.R32UI),K===i.BYTE&&(ae=i.R8I),K===i.SHORT&&(ae=i.R16I),K===i.INT&&(ae=i.R32I)),E===i.RG&&(K===i.FLOAT&&(ae=i.RG32F),K===i.HALF_FLOAT&&(ae=i.RG16F),K===i.UNSIGNED_BYTE&&(ae=i.RG8),K===i.UNSIGNED_SHORT&&ve&&(ae=ve.RG16_EXT),K===i.SHORT&&ve&&(ae=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RG8UI),K===i.UNSIGNED_SHORT&&(ae=i.RG16UI),K===i.UNSIGNED_INT&&(ae=i.RG32UI),K===i.BYTE&&(ae=i.RG8I),K===i.SHORT&&(ae=i.RG16I),K===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),K===i.UNSIGNED_INT&&(ae=i.RGB32UI),K===i.BYTE&&(ae=i.RGB8I),K===i.SHORT&&(ae=i.RGB16I),K===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),K===i.UNSIGNED_INT&&(ae=i.RGBA32UI),K===i.BYTE&&(ae=i.RGBA8I),K===i.SHORT&&(ae=i.RGBA16I),K===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&ve&&(ae=ve.RGB16_EXT),K===i.SHORT&&ve&&(ae=ve.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),E===i.RGBA){let oe=ge?ta:it.getTransfer(ce);K===i.FLOAT&&(ae=i.RGBA32F),K===i.HALF_FLOAT&&(ae=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ae=oe===gt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ve&&(ae=ve.RGBA16_EXT),K===i.SHORT&&ve&&(ae=ve.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(I,E){let K;return I?E===null||E===Zn||E===Es?K=i.DEPTH24_STENCIL8:E===an?K=i.DEPTH32F_STENCIL8:E===br&&(K=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===Es?K=i.DEPTH_COMPONENT24:E===an?K=i.DEPTH_COMPONENT32F:E===br&&(K=i.DEPTH_COMPONENT16),K}function T(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==yt&&I.minFilter!==kt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),b.register(I,E,E)}function w(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function A(I){L(I.target)}function N(I){O(I.target)}function L(I){I.removeEventListener("dispose",A),w(I),j(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function O(I){I.removeEventListener("dispose",N),w(I),ne(I)}function z(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):L(E))}p.clear(),f.clear()}function j(I){let E=n.get(I);if(E.__webglInit===void 0)return;let K=I.source,he=d.get(K);if(he){let ce=he[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&$(I),Object.keys(he).length===0&&d.delete(K)}n.remove(I)}function $(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let K=I.source,he=d.get(K);delete he[E.__cacheKey],a.memory.textures--}function ne(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&L(K),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let ge=0;ge<E.__webglFramebuffer[ce].length;ge++)i.deleteFramebuffer(E.__webglFramebuffer[ce][ge]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let he=I.textures;for(let ce=0,ge=he.length;ce<ge;ce++){let ve=n.get(he[ce]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(he[ce])}n.remove(I)}let D=0;function F(){D=0}function B(){return D}function q(I){D=I}function P(){let I=D;return I>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function G(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Q(I,E){let K=n.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let he=I.image;if(he===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(K,I,E);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function J(I,E){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){ht(K,I,E);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function se(I,E){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){ht(K,I,E);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function U(I,E){let K=n.get(I);if(I.version>0&&K.__version!==I.version){Ke(K,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let re={[ai]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},Se={[yt]:i.NEAREST,[gr]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},pe={[np]:i.NEVER,[Hh]:i.ALWAYS,[ip]:i.LESS,[zh]:i.LEQUAL,[sp]:i.EQUAL,[Gh]:i.GEQUAL,[rp]:i.GREATER,[ap]:i.NOTEQUAL};function H(I,E){let K=E.magFilter,he=E.minFilter;if(E.type===an&&E.format!==oi&&E.format!==pi&&e.has("OES_texture_float_linear")===!1&&((K!==yt||he!==yt&&he!==gr)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=yt,he=he!==yt&&he!==kt&&E.mipmaps.length>0?gr:yt),i.texParameteri(I,i.TEXTURE_WRAP_S,re[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,re[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,re[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Se[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Se[he]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yt||E.minFilter!==Aa&&E.minFilter!==di||E.type===an&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function le(I,E){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A),C(E));let he=E.source,ce=d.get(he);ce===void 0&&(ce={},d.set(he,ce));let ge=G(E);if(ge!==I.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ce[ge].usedTimes++;let ve=ce[I.__cacheKey];ve!==void 0&&(ce[I.__cacheKey].usedTimes--,ve.usedTimes===0&&$(E)),I.__cacheKey=ge,I.__webglTexture=ce[ge].texture}return K}function me(I,E,K){return Math.floor(Math.floor(I/K)/E)}function Qe(I,E,K,he){let ge=I.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,he,E.data);else{ge.sort((Pe,k)=>Pe.start-k.start);let ve=0;for(let Pe=1;Pe<ge.length;Pe++){let k=ge[ve],ie=ge[Pe],ue=k.start+k.count,de=me(ie.start,E.width,4),Me=me(k.start,E.width,4);ie.start<=ue+1&&de===Me&&me(ie.start+ie.count-1,E.width,4)===de?k.count=Math.max(k.count,ie.start+ie.count-k.start):(++ve,ge[ve]=ie)}ge.length=ve+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Pe=0,k=ge.length;Pe<k;Pe++){let ie=ge[Pe],ue=Math.floor(ie.start/4),de=Math.ceil(ie.count/4),Me=ue%E.width,we=Math.floor(ue/E.width),He=de,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Me,we,He,fe,K,he,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ht(I,E,K){let he=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(he=i.TEXTURE_3D);let ce=le(I,E),ge=E.source;t.bindTexture(he,I.__webglTexture,i.TEXTURE0+K);let ve=n.get(ge);if(ge.version!==ve.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let fe=it.getPrimaries(it.workingColorSpace),Je=E.colorSpace===Bi?null:it.getPrimaries(E.colorSpace),Ue=E.colorSpace===Bi||fe===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=v(E.image,!1,s.maxTextureSize);oe=Ge(E,oe);let be=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),k=y(E.internalFormat,be,Pe,E.normalized,E.colorSpace,E.isVideoTexture);H(he,E);let ie,ue=E.mipmaps,de=E.isVideoTexture!==!0,Me=ve.__version===void 0||ce===!0,we=ge.dataReady,He=T(E,oe);if(E.isDepthTexture)k=x(E.format===pi,E.type),Me&&(de?t.texStorage2D(i.TEXTURE_2D,1,k,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,k,oe.width,oe.height,0,be,Pe,null));else if(E.isDataTexture)if(ue.length>0){de&&Me&&t.texStorage2D(i.TEXTURE_2D,He,k,ue[0].width,ue[0].height);for(let fe=0,Je=ue.length;fe<Je;fe++)ie=ue[fe],de?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ie.width,ie.height,be,Pe,ie.data):t.texImage2D(i.TEXTURE_2D,fe,k,ie.width,ie.height,0,be,Pe,ie.data);E.generateMipmaps=!1}else de?(Me&&t.texStorage2D(i.TEXTURE_2D,He,k,oe.width,oe.height),we&&Qe(E,oe,be,Pe)):t.texImage2D(i.TEXTURE_2D,0,k,oe.width,oe.height,0,be,Pe,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,k,ue[0].width,ue[0].height,oe.depth);for(let fe=0,Je=ue.length;fe<Je;fe++)if(ie=ue[fe],E.format!==Sn)if(be!==null)if(de){if(we)if(E.layerUpdates.size>0){let Ue=Zh(ie.width,ie.height,E.format,E.type);for(let Te of E.layerUpdates){let et=ie.data.subarray(Te*Ue/ie.data.BYTES_PER_ELEMENT,(Te+1)*Ue/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Te,ie.width,ie.height,1,be,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ie.width,ie.height,oe.depth,be,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,k,ie.width,ie.height,oe.depth,0,ie.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ie.width,ie.height,oe.depth,be,Pe,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,k,ie.width,ie.height,oe.depth,0,be,Pe,ie.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&Me&&t.texStorage2D(i.TEXTURE_2D,He,k,ue[0].width,ue[0].height);for(let fe=0,Je=ue.length;fe<Je;fe++)ie=ue[fe],E.format!==Sn?be!==null?de?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ie.width,ie.height,be,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,k,ie.width,ie.height,0,ie.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ie.width,ie.height,be,Pe,ie.data):t.texImage2D(i.TEXTURE_2D,fe,k,ie.width,ie.height,0,be,Pe,ie.data)}else if(E.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,k,oe.width,oe.height,oe.depth),we)if(E.layerUpdates.size>0){let fe=Zh(oe.width,oe.height,E.format,E.type);for(let Je of E.layerUpdates){let Ue=oe.data.subarray(Je*fe/oe.data.BYTES_PER_ELEMENT,(Je+1)*fe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,oe.width,oe.height,1,be,Pe,Ue)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,Pe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,oe.width,oe.height,oe.depth,0,be,Pe,oe.data);else if(E.isData3DTexture)de?(Me&&t.texStorage3D(i.TEXTURE_3D,He,k,oe.width,oe.height,oe.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,Pe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,k,oe.width,oe.height,oe.depth,0,be,Pe,oe.data);else if(E.isFramebufferTexture){if(Me)if(de)t.texStorage2D(i.TEXTURE_2D,He,k,oe.width,oe.height);else{let fe=oe.width,Je=oe.height;for(let Ue=0;Ue<He;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,k,fe,Je,0,be,Pe,null),fe>>=1,Je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==fe){fe.appendChild(oe),f.add(E),fe.onpaint=et=>{let zt=et.changedElements;for(let qn of f)zt.includes(qn.image)&&(qn.needsUpdate=!0)},fe.requestPaint();return}let Je;try{Je=fe.getElementImageDefaultSize(oe)}catch(et){if(et.name!=="InvalidStateError")throw et;fe.requestPaint();return}let Ue=Math.ceil(Je.width),Te=Math.ceil(Je.height);if(Ue===0||Te===0)return;(Me||I.__width!==Ue||I.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ue,I.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:Ue,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(de&&Me){let fe=je(ue[0]);t.texStorage2D(i.TEXTURE_2D,He,k,fe.width,fe.height)}for(let fe=0,Je=ue.length;fe<Je;fe++)ie=ue[fe],de?we&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,be,Pe,ie):t.texImage2D(i.TEXTURE_2D,fe,k,be,Pe,ie);E.generateMipmaps=!1}else if(de){if(Me){let fe=je(oe);t.texStorage2D(i.TEXTURE_2D,He,k,fe.width,fe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Pe,oe)}else t.texImage2D(i.TEXTURE_2D,0,k,be,Pe,oe);_(E)&&E.mipmapsAutoUpdate===!0&&M(he),ve.__version=ge.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ke(I,E,K){if(E.image.length!==6)return;let he=le(I,E),ce=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let ge=n.get(ce);if(ce.version!==ge.__version||he===!0){t.activeTexture(i.TEXTURE0+K);let ve=it.getPrimaries(it.workingColorSpace),ae=E.colorSpace===Bi?null:it.getPrimaries(E.colorSpace),oe=E.colorSpace===Bi||ve===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let be=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,k=[];for(let Te=0;Te<6;Te++)!be&&!Pe?k[Te]=v(E.image[Te],!0,s.maxCubemapSize):k[Te]=Pe?E.image[Te].image:E.image[Te],k[Te]=Ge(E,k[Te]);let ie=k[0],ue=r.convert(E.format,E.colorSpace),de=r.convert(E.type),Me=y(E.internalFormat,ue,de,E.normalized,E.colorSpace),we=E.isVideoTexture!==!0,He=ge.__version===void 0||he===!0,fe=ce.dataReady,Je=T(E,ie);H(i.TEXTURE_CUBE_MAP,E);let Ue;if(E.isDepthTexture){if(Me=x(E.format===pi,E.type),He)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ie.width,ie.height,0,ue,de,null)}else if(be){we&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,ie.width,ie.height);for(let Te=0;Te<6;Te++){Ue=k[Te].mipmaps;for(let et=0;et<Ue.length;et++){let zt=Ue[et];E.format!==Sn?ue!==null?we?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,zt.width,zt.height,ue,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,Me,zt.width,zt.height,0,zt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,zt.width,zt.height,ue,de,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,Me,zt.width,zt.height,0,ue,de,zt.data)}}}else{if(Ue=E.mipmaps,we&&He){Ue.length>0&&Je++;let Te=je(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Pe){we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,k[Te].width,k[Te].height,ue,de,k[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,k[Te].width,k[Te].height,0,ue,de,k[Te].data);for(let et=0;et<Ue.length;et++){let qn=Ue[et].image[Te].image;we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,qn.width,qn.height,ue,de,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,Me,qn.width,qn.height,0,ue,de,qn.data)}}else{we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ue,de,k[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ue,de,k[Te]);for(let et=0;et<Ue.length;et++){let zt=Ue[et];we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,ue,de,zt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,Me,ue,de,zt.image[Te])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ge.__version=ce.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ut(I,E,K,he,ce,ge){let ve=r.convert(K.format,K.colorSpace),ae=r.convert(K.type),oe=y(K.internalFormat,ve,ae,K.normalized,K.colorSpace),be=n.get(E),Pe=n.get(K);if(Pe.__renderTarget=E,!be.__hasExternalTextures){let k=Math.max(1,E.width>>ge),ie=Math.max(1,E.height>>ge);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ge,oe,k,ie,E.depth,0,ve,ae,null):t.texImage2D(ce,ge,oe,k,ie,0,ve,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ce,Pe.__webglTexture,0,wt(E)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ce,Pe.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(I,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let he=E.depthTexture,ce=he&&he.isDepthTexture?he.type:null,ge=x(E.stencilBuffer,ce),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(E),ge,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(E),ge,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ge,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{let he=E.textures;for(let ce=0;ce<he.length;ce++){let ge=he[ce],ve=r.convert(ge.format,ge.colorSpace),ae=r.convert(ge.type),oe=y(ge.internalFormat,ve,ae,ge.normalized,ge.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(E),oe,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(E),oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,E,K){let he=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(E.depthTexture);ce.__renderTarget=E;let ge=he?E.depthTexture.image[0]:E.depthTexture.image;(!ce.__webglTexture||ge.width!==E.width||ge.height!==E.height)&&(ge.width=E.width,ge.height=E.height,E.depthTexture.needsUpdate=!0),he?U(E.depthTexture,0):Q(E.depthTexture,0);let ve=ce.__webglTexture,ae=wt(E),oe=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,be=E.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===oi)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,ve,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,ve,0);else if(E.depthTexture.format===pi)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,ve,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(I){let E=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),he){let ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,he.removeEventListener("dispose",ce)};he.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=he}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let he=0;he<6;he++)Nt(E.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],I,0):Nt(E.__webglFramebuffer,I,0);else if(K){E.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[he]),E.__webglDepthbuffer[he]===void 0)E.__webglDepthbuffer[he]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[he],I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(I,E,K){let he=n.get(I);E!==void 0&&ut(he.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&cn(I)}function In(I){let E=I.texture,K=n.get(I),he=n.get(E);I.addEventListener("dispose",N),C(I);let ce=I.textures,ge=I.isWebGLCubeRenderTarget===!0,ve=ce.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=E.version,a.memory.textures++),ge){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let oe=0;oe<E.mipmaps.length;oe++)K.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else K.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)K.__webglFramebuffer[ae]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ae=0,oe=ce.length;ae<oe;ae++){let be=n.get(ce[ae]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<ce.length;ae++){let oe=ce[ae];K.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let be=r.convert(oe.format,oe.colorSpace),Pe=r.convert(oe.type),k=y(oe.internalFormat,be,Pe,oe.normalized,oe.colorSpace,I.isXRRenderTarget===!0),ie=wt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,k,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),H(i.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ut(K.__webglFramebuffer[ae][oe],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else ut(K.__webglFramebuffer[ae],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);_(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ae=0,oe=ce.length;ae<oe;ae++){let be=ce[ae],Pe=n.get(be),k=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Pe.__webglTexture),H(k,be),ut(K.__webglFramebuffer,I,be,i.COLOR_ATTACHMENT0+ae,k,0),_(be)&&M(k)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,he.__webglTexture),H(ae,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ut(K.__webglFramebuffer[oe],I,E,i.COLOR_ATTACHMENT0,ae,oe);else ut(K.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ae,0);_(E)?M(ae):E.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&cn(I)}function X(I){let E=I.textures;for(let K=0,he=E.length;K<he;K++){let ce=E[K];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let ge=S(I),ve=n.get(ce).__webglTexture;t.bindTexture(ge,ve),M(ge),t.unbindTexture()}}}let Ln=[];function St(I){if(I.samples>0){if(xe(I)===!1){let E=I.textures,K=I.width,he=I.height,ce=i.COLOR_BUFFER_BIT,ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),ae=E.length>1;if(ae)for(let be=0;be<E.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let be=0;be<E.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);let Pe=n.get(E[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,K,he,0,0,K,he,ce,i.NEAREST),l===!0&&(Ln.length=0,Ln.push(i.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ln.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let be=0;be<E.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);let Pe=n.get(E[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function wt(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qt(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ge(I,E){let K=I.colorSpace,he=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==dn&&K!==Bi&&(it.getTransfer(K)===gt?(he!==Sn||ce!==Mn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",K)),E}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=F,this.getTextureUnits=B,this.setTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=J,this.setTexture3D=se,this.setTextureCube=U,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=xe,this.dispose=z}function K_(i,e){function t(n,s=Bi){let r,a=it.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Sn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===xl||n===vl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===wl||n===Tl||n===Da||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===kl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Hl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ql||n===Na||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:Y_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new du,g={},v=t.getContextAttributes(),_=null,M=null,S=[],y=[],x=new De,T=null,C=null,w=new $t;w.viewport=new Ye;let A=new $t;A.viewport=new Ye;let N=[w,A],L=new ol,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=S[G];return Q===void 0&&(Q=new tr,S[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=S[G];return Q===void 0&&(Q=new tr,S[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=S[G];return Q===void 0&&(Q=new tr,S[G]=Q),Q.getHandSpace()};function j(G){let Q=y.indexOf(G.inputSource);if(Q===-1)return;let J=S[Q];J!==void 0&&(J.update(G.inputSource,G.frame,c||a),J.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ne);for(let G=0;G<S.length;G++){let Q=y[G];Q!==null&&(y[G]=null,S[G].disconnect(Q))}O=null,z=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,se=null,U=null;v.depth&&(U=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?pi:oi,se=v.stencil?Es:Zn);let re={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new An(u.textureWidth,u.textureHeight,{format:Sn,type:Mn,depthTexture:new Pi(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),P.setContext(s),P.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(G){for(let Q=0;Q<G.removed.length;Q++){let J=G.removed[Q],se=y.indexOf(J);se>=0&&(y[se]=null,S[se].disconnect(J))}for(let Q=0;Q<G.added.length;Q++){let J=G.added[Q],se=y.indexOf(J);if(se===-1){for(let re=0;re<S.length;re++)if(re>=y.length){y.push(J),se=re;break}else if(y[re]===null){y[re]=J,se=re;break}if(se===-1)break}let U=S[se];U&&U.connect(J)}}function D(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Q=G.near,J=G.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(J=m.depthFar)),L.near=A.near=w.near=Q,L.far=A.far=w.far=J,(O!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,z=L.far),L.layers.mask=G.layers.mask|6,w.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let se=G.parent,U=L.cameras;D(L,se);for(let re=0;re<U.length;re++)D(U[re],se);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),F(G,L,se)};function F(G,Q,J){J===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=bs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return g[G]};let B=null;function q(G,Q){if(h=Q.getViewerPose(c||a),p=Q,h!==null){let J=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let se=!1;J.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let pe=0;pe<J.length;pe++){let H=J[pe],le=null;if(d!==null)le=d.getViewport(H);else{let Qe=f.getViewSubImage(u,H);le=Qe.viewport,pe===0&&(e.setRenderTargetTextures(M,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(M))}let me=N[pe];me===void 0&&(me=new $t,me.layers.enable(pe),me.viewport=new Ye,N[pe]=me),me.matrix.fromArray(H.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(H.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(le.x,le.y,le.width,le.height),pe===0&&(L.matrix.copy(me.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(me)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let pe=f.getDepthInformation(J[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,s.renderState)}if(U&&U.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let pe=0;pe<J.length;pe++){let H=J[pe].camera;if(H){let le=g[H];le||(le=new da,g[H]=le);let me=f.getCameraImage(H);le.sourceTexture=me}}}}for(let J=0;J<S.length;J++){let se=y[J],U=S[J];se!==null&&U!==void 0&&U.update(se,Q,c||a)}B&&B(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let P=new Up;P.setAnimationLoop(q),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}},Z_=new ze,Xp=new qe;Xp.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(v,S);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let _=i.createBuffer(),M=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,x=M.length;y<x;y++){let T=M[y];if(Array.isArray(T))for(let C=0,w=T.length;C<w;C++)h(T[C],y,C,S);else h(T,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,M,S){if(u(v,_,M,S)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let w=x[C],A=b(w,!0);f(w,v.__data,T),T+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,S){let y=v.value,x=_+"_"+M;if(Array.isArray(y)){S[x]===void 0&&(S[x]=[]);let T=S[x],C=!1;for(let w=0;w<y.length;w++)d(y[w],T,w)===!0&&(C=!0);return C}return d(y,S,x)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let S=_[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,S=16;for(let x=0,T=_.length;x<T;x++){let C=Array.isArray(_[x])?_[x]:[_[x]];for(let w=0,A=C.length;w<A;w++){let N=C[w],L=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(_[x])||Array.isArray(N.value),z=M;for(let $=0,ne=L.length;$<ne;$++){let D=L[$],F=b(D,O),B=M%S,q=B%F.boundary,P=B+q;M+=q,P!==0&&S-P<F.storage&&(M+=S-P),$===0&&(z=M),M+=F.storage}let j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let y=M%S;return y>0&&(M+=S-y),v.__size=M,v.__cache={},this}function b(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let _=v.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function ny(){return gi===null&&(gi=new Ki(ty,16,16,ts,Qn),gi.name="DFG_LUT",gi.minFilter=kt,gi.magFilter=kt,gi.wrapS=Nn,gi.wrapT=Nn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var ec=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,m=new Set([gl,ml,pl]),g=new Set([Mn,Zn,br,Es,ul,fl]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,x=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,N=null,L=null,O=null,z=null;this._outputColorSpace=Ft;let j=0,$=0,ne=null,D=-1,F=null,B=new Ye,q=new Ye,P=null,G=new Ce(0),Q=0,J=t.width,se=t.height,U=1,re=null,Se=null,pe=new Ye(0,0,J,se),H=new Ye(0,0,J,se),le=!1,me=new Yi,Qe=new Go,ht=!1,Ke=!1,ut=new ze,Pt=new W,Nt=new Ye,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return ne===null?U:1}let X=n;function Ln(R,V){return t.getContext(R,V)}let St,wt,xe,qt,Ge,je,I,E,K,he,ce,ge,ve,ae,oe,be,Pe,k,ie,ue,de,Me,we;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Te,!1),X===null){let V="webgl2";if(X=Ln(V,R),X===null)throw Ln(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+R.message),R}function He(){St=new dv(X),St.init(),de=new K_(X,St),wt=new nv(X,St,e,de),xe=new $_(X,St),wt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),L=X.createFramebuffer(),O=X.createFramebuffer(),z=X.createFramebuffer(),qt=new gv(X),Ge=new D_,je=new j_(X,St,xe,Ge,wt,de,qt),I=new fv(w),E=new m0(X),Me=new ev(X,E),K=new pv(X,E,qt,Me),he=new xv(X,K,E,Me,qt),k=new bv(X,wt,je),oe=new iv(Ge),ce=new L_(w,I,St,wt,Me,oe),ge=new Q_(w,Ge),ve=new F_,ae=new G_(St),Pe=new Qx(w,I,xe,he,p,l),be=new X_(w,he,wt),we=new ey(X,qt,wt,xe),ie=new tv(X,St,qt),ue=new mv(X,St,qt),qt.programs=ce.programs,w.capabilities=wt,w.extensions=St,w.properties=Ge,w.renderLists=ve,w.shadowMap=be,w.state=xe,w.info=qt}b!==Mn&&(C=new _v(b,t.width,t.height,o,s,r));let fe=new pu(w,X);this.xr=fe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=St.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=St.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R===void 0||R===U||(U=R,this.setSize(J,se,!1))},this.getSize=function(R){return R.set(J,se)},this.setSize=function(R,V,ee=!0){if(fe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,se=V,t.width=Math.floor(R*U),t.height=Math.floor(V*U),ee===!0&&(t.style.width=R+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(J*U,se*U).floor()},this.setDrawingBufferSize=function(R,V,ee){J=R,se=V,U=ee,t.width=Math.floor(R*ee),t.height=Math.floor(V*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(b===Mn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(pe)},this.setViewport=function(R,V,ee,Y){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,V,ee,Y),xe.viewport(B.copy(pe).multiplyScalar(In()).round())},this.getScissor=function(R){return R.copy(H)},this.setScissor=function(R,V,ee,Y){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,V,ee,Y),xe.scissor(q.copy(H).multiplyScalar(In()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){xe.setScissorTest(le=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ee=!0){let Y=0;if(R){let Z=!1;if(ne!==null){let _e=ne.texture.format;Z=m.has(_e)}if(Z){let _e=ne.texture.type,Ie=g.has(_e),ye=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Be=ye.r,We=ye.g,ct=ye.b;Ie?(v[0]=Be,v[1]=We,v[2]=ct,v[3]=Ae,X.clearBufferuiv(X.COLOR,0,v)):(_[0]=Be,_[1]=We,_[2]=ct,_[3]=Ae,X.clearBufferiv(X.COLOR,0,_))}else Y|=X.COLOR_BUFFER_BIT}V&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Pe.dispose(),ve.dispose(),ae.dispose(),je.dispose(),Ge.dispose(),I.dispose(),he.dispose(),K.dispose(),Me.dispose(),we.dispose(),ce.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ef),fe.removeEventListener("sessionend",Rf),os.stop()};function Je(R){R.preventDefault(),na("WebGLRenderer: Context Lost."),A=!0}function Ue(){na("WebGLRenderer: Context Restored."),A=!1;let R=qt.autoReset,V=be.enabled,ee=be.autoUpdate,Y=be.needsUpdate,Z=be.type;He(),qt.autoReset=R,be.enabled=V,be.autoUpdate=ee,be.needsUpdate=Y,be.type=Z}function Te(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let V=R.target;V.removeEventListener("dispose",et),zt(V)}function zt(R){qn(R),Ge.remove(R)}function qn(R){let V=Ge.get(R).programs;V!==void 0&&(V.forEach(function(ee){ce.releaseProgram(ee)}),(R.isShaderMaterial||R.isNodeMaterial)&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ee,Y,Z,_e){V===null&&(V=cn);let Ie=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=eg(R,V,ee,Y,Z);xe.setMaterial(Y,Ie);let Ae=ee.index,Be=1;if(Y.wireframe===!0){if(Ae=K.getWireframeAttribute(ee),Ae===void 0)return;Be=2}let We=ee.drawRange,ct=ee.attributes.position,Fe=We.start*Be,lt=(We.start+We.count)*Be;_e!==null&&(Fe=Math.max(Fe,_e.start*Be),lt=Math.min(lt,(_e.start+_e.count)*Be)),Ae!==null?(Fe=Math.max(Fe,0),lt=Math.min(lt,Ae.count)):ct!=null&&(Fe=Math.max(Fe,0),lt=Math.min(lt,ct.count));let It=lt-Fe;if(It<0||It===1/0)return;Me.setup(Z,Y,ye,ee,Ae);let vt,bt=ie;if(Ae!==null&&(vt=E.get(Ae),bt=ue,bt.setIndex(vt)),Z.isMesh)Y.wireframe===!0?(xe.setLineWidth(Y.wireframeLinewidth*In()),bt.setMode(X.LINES)):bt.setMode(X.TRIANGLES);else if(Z.isLine){let en=Y.linewidth;en===void 0&&(en=1),xe.setLineWidth(en*In()),Z.isLineSegments?bt.setMode(X.LINES):Z.isLineLoop?bt.setMode(X.LINE_LOOP):bt.setMode(X.LINE_STRIP)}else Z.isPoints?bt.setMode(X.POINTS):Z.isSprite&&bt.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(St.get("WEBGL_multi_draw"))bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,Le=Z._multiDrawCounts,hn=Z._multiDrawCount,pt=Ae?E.get(Ae).bytesPerElement:1,ls=Ge.get(Y).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)ls.setValue(X,"_gl_DrawID",tn),bt.render(en[tn]/pt,Le[tn])}else if(Z.isInstancedMesh)bt.renderInstances(Fe,It,Z.count);else if(ee.isInstancedBufferGeometry){let en=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Le=Math.min(ee.instanceCount,en);bt.renderInstances(Fe,It,Le)}else bt.render(Fe,It)};function Tf(R,V,ee,Y){N!==null&&R.isNodeMaterial&&N.setObject(Y,R),ht===!0&&oe.setState(R,ee,!1),R.transparent===!0&&R.side===zn&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,zr(R,V,Y),R.side=ui,R.needsUpdate=!0,zr(R,V,Y),R.side=zn):zr(R,V,Y)}this.compile=function(R,V,ee=null){ee===null&&(ee=R),N!==null&&N.renderStart(R,V,ee),y=ae.get(ee),y.init(V),T.push(y),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),R!==ee&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),Ke=this.localClippingEnabled,ht=oe.init(this.clippingPlanes,Ke),ht===!0&&oe.setGlobalState(this.clippingPlanes,V),N!==null&&be.render(y.state.shadowsArray,ee,V);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let ye=_e[Ie];Tf(ye,ee,V,Z),Y.add(ye)}else Tf(_e,ee,V,Z),Y.add(_e)}),y=T.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(R,V,ee=null){let Y=this.compile(R,V,ee);return new Promise(Z=>{function _e(){if(Y.forEach(function(Ie){let Ae=Ge.get(Ie).currentProgram;(Ae===void 0||Ae.isReady())&&Y.delete(Ie)}),Y.size===0){Z(R);return}setTimeout(_e,10)}St.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Pc=null;function Zm(R){Pc&&Pc(R)}function Ef(){os.stop()}function Rf(){os.start()}let os=new Up;os.setAnimationLoop(Zm),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){Pc=R,fe.setAnimationLoop(R),R===null?os.stop():os.start()},fe.addEventListener("sessionstart",Ef),fe.addEventListener("sessionend",Rf),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(R,V);let ee=fe.enabled===!0&&fe.isPresenting===!0,Y=C!==null&&(ne===null||ee)&&C.begin(w,ne);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,V,ne),y=ae.get(R,T.length),y.init(V),y.state.textureUnits=je.getTextureUnits(),T.push(y),ut.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Qe.setFromArrayCamera(V):me.setFromProjectionMatrix(ut,Fn,V.reversedDepth),Ke=this.localClippingEnabled,ht=oe.init(this.clippingPlanes,Ke),S=ve.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ie=w.xr.getDepthSensingMesh();Ie!==null&&Ic(Ie,V,-1/0,w.sortObjects)}Ic(R,V,0,w.sortObjects),S.finish(),N!==null&&N.updateLights(y.state.lightsArray),w.sortObjects===!0&&S.sort(re,Se),Pn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Pn&&Pe.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&oe.beginShadows();let Z=y.state.shadowsArray;if(be.render(Z,R,V),ht===!0&&oe.endShadows(),(Y&&C.hasRenderPass())===!1){let Ie=S.opaque,ye=S.transmissive;if(y.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(ye.length>0)for(let Be=0,We=Ae.length;Be<We;Be++){let ct=Ae[Be];Cf(Ie,ye,R,ct)}Pn&&Pe.render(R);for(let Be=0,We=Ae.length;Be<We;Be++){let ct=Ae[Be];Af(S,R,ct,ct.viewport)}}else ye.length>0&&Cf(Ie,ye,R,V),Pn&&Pe.render(R),Af(S,R,V)}ne!==null&&$===0&&(je.updateMultisampleRenderTarget(ne),je.updateRenderTargetMipmap(ne)),Y&&C.end(w),R.isScene===!0&&R.onAfterRender(w,R,V),Me.resetDefaultState(),D=-1,F=null,T.pop(),T.length>0?(y=T[T.length-1],je.setTextureUnits(y.state.textureUnits),ht===!0&&oe.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,N!==null&&N.renderEnd()};function Ic(R,V,ee,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Ie=V.isArrayCamera?Qe:me;if(!R.frustumCulled||R.intersectsFrustum(Ie)){Y&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ut);let ye=he.update(R),Ae=R.material;Ae.visible&&S.push(R,ye,Ae,ee,Nt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Ie=V.isArrayCamera?Qe:me;if(!R.frustumCulled||R.intersectsFrustum(Ie)){let ye=he.update(R),Ae=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Nt.copy(ye.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(ut)),Array.isArray(Ae)){let Be=ye.groups;for(let We=0,ct=Be.length;We<ct;We++){let Fe=Be[We],lt=Ae[Fe.materialIndex];lt&&lt.visible&&S.push(R,ye,lt,ee,Nt.z,Fe,V)}}else Ae.visible&&S.push(R,ye,Ae,ee,Nt.z,null,V)}}}let _e=R.children;for(let Ie=0,ye=_e.length;Ie<ye;Ie++)Ic(_e[Ie],V,ee,Y)}function Af(R,V,ee,Y){let{opaque:Z,transmissive:_e,transparent:Ie}=R;y.setupLightsView(ee),ht===!0&&oe.setGlobalState(w.clippingPlanes,ee),Y&&xe.viewport(B.copy(Y)),Z.length>0&&Ya(Z,V,ee),_e.length>0&&Ya(_e,V,ee),Ie.length>0&&Ya(Ie,V,ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Cf(R,V,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Fe=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new An(1,1,{generateMipmaps:!0,type:Fe?Qn:Mn,minFilter:di,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let _e=y.state.transmissionRenderTarget[Y.id],Ie=Y.viewport||B;_e.setSize(Ie.z*w.transmissionResolutionScale,Ie.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),Ae=w.getActiveCubeFace(),Be=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(G),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),Pn&&Pe.render(ee);let We=w.toneMapping;w.toneMapping=fi;let ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),ht===!0&&oe.setGlobalState(w.clippingPlanes,Y),Ya(R,ee,Y),je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e),St.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let lt=0,It=V.length;lt<It;lt++){let vt=V[lt],{object:bt,geometry:en,material:Le,group:hn}=vt;if(Le.side===zn&&bt.layers.test(Y.layers)){let pt=Le.side;Le.side=mn,Le.needsUpdate=!0,Pf(bt,ee,Y,en,Le,hn),Le.side=pt,Le.needsUpdate=!0,Fe=!0}}Fe===!0&&(je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e))}w.setRenderTarget(ye,Ae,Be),w.setClearColor(G,Q),ct!==void 0&&(Y.viewport=ct),w.toneMapping=We}function Ya(R,V,ee){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,_e=R.length;Z<_e;Z++){let Ie=R[Z],{object:ye,geometry:Ae,group:Be}=Ie,We=Ie.material;We.allowOverride===!0&&Y!==null&&(We=Y),ye.layers.test(ee.layers)&&Pf(ye,V,ee,Ae,We,Be)}}function Pf(R,V,ee,Y,Z,_e){N!==null&&Z.isNodeMaterial&&N.setObject(R,Z),R.onBeforeRender(w,V,ee,Y,Z,_e),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,V,ee,Y,R,_e),Z.transparent===!0&&Z.side===zn&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,w.renderBufferDirect(ee,V,Y,Z,R,_e),Z.side=ui,Z.needsUpdate=!0,w.renderBufferDirect(ee,V,Y,Z,R,_e),Z.side=zn):w.renderBufferDirect(ee,V,Y,Z,R,_e),R.onAfterRender(w,V,ee,Y,Z,_e)}function If(R){let V=0;for(let ee of R)ee.texture!==null&&V++;return V}function zr(R,V,ee){V.isScene!==!0&&(V=cn);let Y=Ge.get(R),Z=y.state.lights,_e=y.state.shadowsArray,Ie=Z.state.version,ye=ce.getParameters(R,Z.state,_e,V,ee,y.state.lightProbeGridArray),Ae=ce.getProgramCacheKey(ye),Be=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let We=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=I.get(R.envMap||Y.environment,We),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",et),Be=new Map,Y.programs=Be,Y.programVariants=new Map);let ct=Be.get(Ae);if(ct!==void 0){if(Y.currentProgram===ct&&Y.lightsStateVersion===Ie)return Df(R,ye),ct}else ye.uniforms=ce.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ee,ye),R.onBeforeCompile(ye,w),ct=ce.acquireProgram(ye,Ae),Be.set(Ae,ct),Y.uniforms=ye.uniforms;let Fe=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),Df(R,ye),Y.needsLights=ng(R),Y.lightsStateVersion=Ie,Y.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.sunLights.value=Z.state.sun,Fe.sunLightShadows.value=Z.state.sunShadow,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Fe.sunShadowCascade.value=Z.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=If(y.state.lightProbeGridArray),Y.currentProgram=ct,Y.uniformsList=null,ct}function Qm(R,V,ee,Y,Z){let _e=Ge.get(R),Ie=_e.currentProgram.id+","+Y+","+Z,ye=_e.programVariants.get(Ie);return ye===void 0?(ye=zr(R,V,ee),_e.programVariants.set(Ie,ye)):(_e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=Z),ye}function Lf(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=vr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Df(R,V){let ee=Ge.get(R);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function eg(R,V,ee,Y,Z){V.isScene!==!0&&(V=cn),je.resetTextureUnits();let _e=V.fog,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,ye=ne===null?w.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,Ae=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Be=I.get(Y.envMap||Ie,Ae),We=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ct=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Fe=!!ee.morphAttributes.position,lt=!!ee.morphAttributes.normal,It=!!ee.morphAttributes.color,vt=fi;Y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(vt=w.toneMapping);let bt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,en=bt!==void 0?bt.length:0,Le=Ge.get(Y),hn=y.state.lights;if(ht===!0&&(Ke===!0||R!==F)){let Mt=R===F&&Y.id===D;oe.setState(Y,R,Mt)}let pt=!1,ls=!1;Y.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==hn.state.version||Z.isBatchedMesh&&Le.batching===!1||!Z.isBatchedMesh&&Le.batching===!0||Z.isBatchedMesh&&Le.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Le.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Le.instancing===!1||!Z.isInstancedMesh&&Le.instancing===!0||Z.isSkinnedMesh&&Le.skinning===!1||!Z.isSkinnedMesh&&Le.skinning===!0||Z.isInstancedMesh&&Le.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Le.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Le.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Le.instancingMorph===!1&&Z.morphTexture!==null||Le.envMap!==Be||Y.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==We||Le.vertexTangents!==ct||Le.morphTargets!==Fe||Le.morphNormals!==lt||Le.morphColors!==It||Le.morphTargetsCount!==en||Le.numLightProbeGrids!==If(y.state.lightProbeGridArray)?pt=!0:(Le.outputColorSpace!==ye||Le.toneMapping!==vt)&&(ls=!0):(pt=!0,Le.__version=Y.version);let tn=Le.currentProgram;(pt===!0||ls===!0)&&(tn=ls===!0?Qm(Y,V,Z,ye,vt):zr(Y,V,Z),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,tn,Le));let Ja=!1,Vi=!1,cs=!1,ft=tn.getUniforms(),Jt=Le.uniforms;if(xe.useProgram(tn.program)&&(Ja=!0,Vi=!0,cs=!0),Y.id!==D&&(D=Y.id,Vi=!0),Ja||F!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(X,"projectionMatrix",R.projectionMatrix),ft.setValue(X,"viewMatrix",R.matrixWorldInverse);let Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(X,Pt.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&ft.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,Vi=!0,cs=!0)}if(Le.needsLights&&(hn.state.sunShadowMap.length>0&&ft.setValue(X,"sunShadowMap",hn.state.sunShadowMap,je),hn.state.directionalShadowMap.length>0&&ft.setValue(X,"directionalShadowMap",hn.state.directionalShadowMap,je),hn.state.spotShadowMap.length>0&&ft.setValue(X,"spotShadowMap",hn.state.spotShadowMap,je),hn.state.pointShadowMap.length>0&&ft.setValue(X,"pointShadowMap",hn.state.pointShadowMap,je)),Z.isSkinnedMesh){ft.setOptional(X,Z,"bindMatrix"),ft.setOptional(X,Z,"bindMatrixInverse");let Mt=Z.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ft.setValue(X,"boneTexture",Mt.boneTexture,je))}Z.isBatchedMesh&&(ft.setOptional(X,Z,"batchingTexture"),ft.setValue(X,"batchingTexture",Z._matricesTexture,je),ft.setOptional(X,Z,"batchingIdTexture"),ft.setValue(X,"batchingIdTexture",Z._indirectTexture,je),ft.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ft.setValue(X,"batchingColorTexture",Z._colorsTexture,je));let Xn=ee.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&k.update(Z,ee,tn),(Vi||Le.receiveShadow!==Z.receiveShadow)&&(Le.receiveShadow=Z.receiveShadow,ft.setValue(X,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(Jt.envMapIntensity.value=V.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=ny()),Vi){if(ft.setValue(X,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&tg(Jt,cs),_e&&Y.fog===!0&&ge.refreshFogUniforms(Jt,_e),ge.refreshMaterialUniforms(Jt,Y,U,se,y.state.transmissionRenderTarget[R.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Mt=M,Xt=0;for(let ni of y.state.lightProbeGridArray)ni.texture!==null&&(Mt.textures[Xt]=ni.texture,Mt.min[Xt]=ni.boundingBox.min,Mt.max[Xt]=ni.boundingBox.max,Mt.resolution[Xt]=ni.resolution,Mt.intensity[Xt]=ni.intensity,Xt++);for(let ni in Mt)Mt[ni].length=Xt;Jt.probesSH.value=Mt.textures,Jt.probesMin.value=Mt.min,Jt.probesMax.value=Mt.max,Jt.probesResolution.value=Mt.resolution,Jt.probesIntensity.value=Mt.intensity}vr.upload(X,Lf(Le),Jt,je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vr.upload(X,Lf(Le),Jt,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(X,"center",Z.center),ft.setValue(X,"modelViewMatrix",Z.modelViewMatrix),ft.setValue(X,"normalMatrix",Z.normalMatrix),ft.setValue(X,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Mt=Y.uniformsGroups;for(let Xt=0,ni=Mt.length;Xt<ni;Xt++){let Ff=Mt[Xt];we.update(Ff,tn),we.bind(Ff,tn)}}return tn}function tg(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ng(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(R,V,ee){let Y=Ge.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=V,Ge.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let ee=Ge.get(R);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ee=0){ne=R,j=V,$=ee;let Y=null,Z=!1,_e=!1;if(R){let ye=Ge.get(R);if(ye.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(X.FRAMEBUFFER,ye.__webglFramebuffer),B.copy(R.viewport),q.copy(R.scissor),P=R.scissorTest,xe.viewport(B),xe.scissor(q),xe.setScissorTest(P),D=-1;return}else if(ye.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(ye.__hasExternalTextures)je.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(ye.__boundDepthTexture!==We){if(We!==null&&Ge.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Be=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?Y=Be[V][ee]:Y=Be[V],Z=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?Y=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[ee]:Y=Be,B.copy(R.viewport),q.copy(R.scissor),P=R.scissorTest}else B.copy(pe).multiplyScalar(U).round(),q.copy(H).multiplyScalar(U).round(),P=le;if(ee!==0&&(Y=L),xe.bindFramebuffer(X.FRAMEBUFFER,Y)&&xe.drawBuffers(R,Y),xe.viewport(B),xe.scissor(q),xe.setScissorTest(P),Z){let ye=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,ee)}else if(_e){let ye=V;for(let Ae=0;Ae<R.textures.length;Ae++){let Be=Ge.get(R.textures[Ae]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,ee,ye)}}else if(R!==null&&ee!==0){let ye=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ye.__webglTexture,ee)}D=-1};function Nf(R){let V=Ge.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=wt.textureFormatReadable(R.format),V.__typeReadable=wt.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ee,Y,Z,_e,Ie,ye=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=xe.getBoundFramebuffer(X.READ_FRAMEBUFFER);xe.bindFramebuffer(X.READ_FRAMEBUFFER,Ae);try{let We=R.textures[ye],ct=We.format,Fe=We.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ye);let lt=Nf(We);if(lt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&ee>=0&&ee<=R.height-Z&&X.readPixels(V,ee,Y,Z,de.convert(ct),de.convert(Fe),_e)}finally{xe.bindFramebuffer(X.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,V,ee,Y,Z,_e,Ie,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(V>=0&&V<=R.width-Y&&ee>=0&&ee<=R.height-Z){let Be=xe.getBoundFramebuffer(X.READ_FRAMEBUFFER);xe.bindFramebuffer(X.READ_FRAMEBUFFER,Ae);let We=R.textures[ye],ct=We.format,Fe=We.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ye);let lt=Nf(We);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,It),X.bufferData(X.PIXEL_PACK_BUFFER,_e.byteLength,X.STREAM_READ),X.readPixels(V,ee,Y,Z,de.convert(ct),de.convert(Fe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(X.READ_FRAMEBUFFER,Be);let vt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cp(X,vt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,It),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,_e),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(It),X.deleteSync(vt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ee=0){let Y=Math.pow(2,-ee),Z=Math.floor(R.image.width*Y),_e=Math.floor(R.image.height*Y),Ie=V!==null?V.x:0,ye=V!==null?V.y:0;je.setTexture2D(R,0),xe.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ee,0,0,Ie,ye,Z,_e),xe.unbindTexture()},this.copyTextureToTexture=function(R,V,ee=null,Y=null,Z=0,_e=0){let Ie,ye,Ae,Be,We,ct,Fe,lt,It,vt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(ee!==null)Ie=ee.max.x-ee.min.x,ye=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,Be=ee.min.x,We=ee.min.y,ct=ee.isBox3?ee.min.z:0;else{let ft=Math.pow(2,-Z);Ie=Math.floor(R.width*ft),ye=Math.floor(R.height*ft),R.isDataArrayTexture?Ae=vt.depth:R.isData3DTexture?Ae=Math.floor(vt.depth*ft):Ae=1,Be=0,We=0,ct=0}Y!==null?(Fe=Y.x,lt=Y.y,It=Y.z):(Fe=0,lt=0,It=0);let bt=de.convert(V.format),en=de.convert(V.type),Le;V.isData3DTexture?(je.setTexture3D(V,0),Le=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Le=X.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Le=X.TEXTURE_2D),xe.activeTexture(X.TEXTURE0),xe.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),xe.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xe.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);let hn=xe.getParameter(X.UNPACK_ROW_LENGTH),pt=xe.getParameter(X.UNPACK_IMAGE_HEIGHT),ls=xe.getParameter(X.UNPACK_SKIP_PIXELS),tn=xe.getParameter(X.UNPACK_SKIP_ROWS),Ja=xe.getParameter(X.UNPACK_SKIP_IMAGES);xe.pixelStorei(X.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei(X.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei(X.UNPACK_SKIP_ROWS,We),xe.pixelStorei(X.UNPACK_SKIP_IMAGES,ct);let Vi=R.isDataArrayTexture||R.isData3DTexture,cs=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let ft=Ge.get(R),Jt=Ge.get(V),Xn=Ge.get(ft.__renderTarget),Mt=Ge.get(Jt.__renderTarget);xe.bindFramebuffer(X.READ_FRAMEBUFFER,Xn.__webglFramebuffer),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Xt=0;Xt<Ae;Xt++)Vi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,Z,ct+Xt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,_e,It+Xt)),X.blitFramebuffer(Be,We,Be+Ie,We+ye,Fe,lt,Fe+Ie,lt+ye,X.DEPTH_BUFFER_BIT,X.NEAREST);xe.bindFramebuffer(X.READ_FRAMEBUFFER,null),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ge.has(R)){let ft=Ge.get(R),Jt=Ge.get(V);xe.bindFramebuffer(X.READ_FRAMEBUFFER,O),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,z);for(let Xn=0;Xn<Ae;Xn++)Vi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ft.__webglTexture,Z,ct+Xn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ft.__webglTexture,Z),cs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,It+Xn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Jt.__webglTexture,_e),Z!==0?X.blitFramebuffer(Be,We,Be+Ie,We+ye,Fe,lt,Fe+Ie,lt+ye,X.COLOR_BUFFER_BIT,X.NEAREST):cs?X.copyTexSubImage3D(Le,_e,Fe,lt,It+Xn,Be,We,Ie,ye):X.copyTexSubImage2D(Le,_e,Fe,lt,Be,We,Ie,ye);xe.bindFramebuffer(X.READ_FRAMEBUFFER,null),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else cs?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Le,_e,Fe,lt,It,Ie,ye,Ae,bt,en,vt.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Le,_e,Fe,lt,It,vt.width,vt.height,Ae,bt,vt.data):X.texSubImage3D(Le,_e,Fe,lt,It,Ie,ye,Ae,bt,en,vt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,_e,Fe,lt,Ie,ye,bt,en,vt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,_e,Fe,lt,vt.width,vt.height,bt,vt.data):X.texSubImage2D(X.TEXTURE_2D,_e,Fe,lt,Ie,ye,bt,en,vt);xe.pixelStorei(X.UNPACK_ROW_LENGTH,hn),xe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pt),xe.pixelStorei(X.UNPACK_SKIP_PIXELS,ls),xe.pixelStorei(X.UNPACK_SKIP_ROWS,tn),xe.pixelStorei(X.UNPACK_SKIP_IMAGES,Ja),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Le),xe.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){j=0,$=0,ne=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function gu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=$p(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][u]);let p=$p(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function $p(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new _t(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let b=h.getComponent(u,p);o.setComponent(u+f,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var iy=new Float64Array(1),j1=new Int32Array(iy.buffer);function bu(i,e){if(e===Bh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===xr||e===Fa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function jp(i){let e=new Map,t=new Map,n=i.clone();return Kp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Kp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Kp(i.children[n],e.children[n],t)}var ic=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new sc(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sc(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ou(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);a=ki.resolveURL(c,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new hr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===em){try{a[st.KHR_BINARY_GLTF]=new Bu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:a[f]=new Mu;break;case st.KHR_DRACO_MESH_COMPRESSION:a[f]=new zu(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[f]=new Gu;break;case st.KHR_MESH_QUANTIZATION:a[f]=new Hu;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function sy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Sa(h),c.distance=f;break;case"spot":c=new Ma(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Mu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Su=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Eu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],dn),Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Uu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ku=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},sc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Ou=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let b=new ze,m=new W,g=new Ht,v=new W(1,1,1),_=new _s(p.geometry,p.material,u);for(let S=0;S<u;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,b.compose(m,g,v));let M=null;for(let S in l)if(S==="_COLOR_0"){let y=l[S];_.instanceColor=new On(y.array,y.itemSize,y.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let x=_.geometry;M=new Vt,M.name=x.name;for(let T in x.attributes)M.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)M.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)M.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),_.geometry=M}let y=l[S];M.setAttribute(S,new On(y.array,y.itemSize,y.normalized))}Ot.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},em="glTF",za=12,Yp={JSON:1313821514,BIN:5130562},Bu=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==em)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Yp.JSON){let c=new Uint8Array(e,za+a,o);this.content=n.decode(c)}else if(l===Yp.BIN){let c=za+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=Wu[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Wu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Sr[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}f(d)},o,c,dn,u)})})}},Gu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},rc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,b=p-c,m=-2*d+3*u,g=d-u,v=1-m,_=g-u+f;for(let M=0;M!==o;M++){let S=a[b+M+o],y=a[b+M+l]*h,x=a[p+M+o],T=a[p+M]*h;r[M]=v*S+_*y+m*x+g*T}return r}},ry=new Ht,Vu=class extends rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ry.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jp={9728:yt,9729:kt,9984:gr,9985:cl,9986:Aa,9987:di},Zp={33071:Nn,33648:Ys,10497:ai},xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ay={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},vu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),i.DefaultMaterial}function As(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ly(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function cy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hy(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_u(t.attributes):e=i.indices+":"+_u(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_u(i.targets[n]);return e}function _u(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fy=new ze,Xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new _a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return As(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=xu[s.type],o=Sr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new _t(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xu[s.type],c=Sr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(v);_||(b=new c(o,g*d,s.count*d/h),_=new sr(b,d/h),t.cache.add(v,_)),m=new rr(_,l,u%d/h,p)}else o===null?b=new c(s.count*l):b=new c(o,u,s.count*l),m=new _t(b,l,p);if(s.sparse!==void 0){let g=xu.SCALAR,v=Sr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,S=new v(a[1],_,s.sparse.count*g),y=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=S.length;x<T;x++){let C=S[x];if(m.setX(C,y[x*l]),l>=2&&m.setY(C,y[x*l+1]),l>=3&&m.setZ(C,y[x*l+2]),l>=4&&m.setW(C,y[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Jp[u.magFilter]||kt,h.minFilter=Jp[u.minFilter]||di,h.wrapS=Zp[u.wrapS]||ai,h.wrapT=Zp[u.wrapT]||ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yt&&h.minFilter!==kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let g=new Zt(m);g.needsUpdate=!0,d(g)}),t.load(ki.resolveURL(u,r.path),b,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),xi(u,a),u.userData.mimeType=a.mimeType||uy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new lr,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new or,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Li}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let f=s[st.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],dn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zn);let h=r.alphaMode||vu.OPAQUE;if(h===vu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===vu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kn){let f=r.emissiveFactor;o.emissive=new Ce().setRGB(f[0],f[1],f[2],dn)}return r.emissiveTexture!==void 0&&a!==kn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&As(s,f,r),f})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Qp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=hy(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Qp(new Vt,c,t),c.mode===Gn.TRIANGLE_STRIP?u=u.then(d=>bu(d,Fa)):c.mode===Gn.TRIANGLE_FAN&&(u=u.then(d=>bu(d,xr))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?oy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],m=a[d],g,v=c[d];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,M=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new aa(b,v):new Tt(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Gn.LINES)g=new la(b,v);else if(m.mode===Gn.LINE_STRIP)g=new ys(b,v);else if(m.mode===Gn.LINE_LOOP)g=new ca(b,v);else if(m.mode===Gn.POINTS)g=new ha(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&cy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),xi(g,r),m.extensions&&As(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&As(s,f[0],r),f[0];let u=new fn;r.extensions&&As(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Kl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new ze;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oa(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],b=d.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],b=f[3],m=f[4],g=[];for(let _=0,M=u.length;_<M;_++){let S=u[_],y=d[_],x=p[_],T=b[_],C=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=n._createAnimationTracks(S,y,x,T,C);if(w)for(let A=0;A<w.length;A++)g.push(w[A])}let v=new va(r,void 0,g);return xi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,fy)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new W().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ar:c.length>1?h=new fn:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&As(n,h,r),r.matrix!==void 0){let f=new ze;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new fn;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&As(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(jp(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof _n||u instanceof Zt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ns[r.path]===ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ns[r.path]){case ns.weights:h=Ni;break;case ns.rotation:h=Fi;break;case ns.translation:case ns.scale:h=Zi;break;default:n.itemSize===1?h=Ni:h=Zi;break}let f=s.interpolation!==void 0?ay[s.interpolation]:gs,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let b=new h(l[d]+"."+ns[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?Vu:rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dy(i,e,t){let n=e.attributes,s=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),o.normalized){let h=qu(Sr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new W,l=new W;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let b=qu(Sr[u.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Qp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Wu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),xi(i,e),dy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ly(i,e.targets,t):i})}var tm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var M=g.charCodeAt(_);v[_]=M>96?M-97:M>64?M-39:M+4}for(var S=0,_=0;_<g.length;++_)v[S++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function l(g,v,_,M,S,y,x){var T=g.exports.sbrk,C=M+3&-4,w=T(C*S),A=T(y.length),N=new Uint8Array(g.exports.memory.buffer);N.set(y,A);var L=v(w,M,S,A,y.length);if(L==0&&x&&x(w,C,S),_.set(N.subarray(w,w+M*S)),T(w-T(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var M=_.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(_),S=f.length;S<g;++S)f[S]=d(M);for(var S=g;S<f.length;++S)f[S].object.postMessage({});f.length=g,URL.revokeObjectURL(M)}function b(g,v,_,M,S){for(var y=f[0],x=1;x<f.length;++x)f[x].pending<y.pending&&(y=f[x]);return new Promise(function(T,C){var w=new Uint8Array(_),A=++u;y.pending+=g,y.requests[A]={resolve:T,reject:C},y.object.postMessage({id:A,count:g,size:v,source:w,mode:M,filter:S},[w.buffer])})}function m(g){var v=g.data;self.ready.then(function(_){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],M,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,_,M,S){l(r,r.exports.meshopt_decodeVertexBuffer,g,v,_,M,r.exports[c[S]])},decodeIndexBuffer:function(g,v,_,M){l(r,r.exports.meshopt_decodeIndexBuffer,g,v,_,M)},decodeIndexSequence:function(g,v,_,M){l(r,r.exports.meshopt_decodeIndexSequence,g,v,_,M)},decodeGltfBuffer:function(g,v,_,M,S,y){l(r,r.exports[h[S]],g,v,_,M,r.exports[c[y]])},decodeGltfBufferAsync:function(g,v,_,M,S){return f.length>0?b(g,v,_,h[M],c[S]):a.then(function(){var y=new Uint8Array(g*v);return l(r,r.exports[h[M]],y,g,v,_,r.exports[c[S]]),y})}}})();var $u={brass:[.94,.56,.18,.15,1,0],brass_raw:[.7,.45,.19,.32,1,0],goldplate:[.98,.62,.24,.16,1,0],silver:[.93,.925,.91,.12,1,0],nickel:[.7,.68,.64,.17,1,0],steel:[.56,.57,.59,.26,1,0],copper:[.86,.37,.2,.16,1,0],bronze:[.76,.5,.23,.28,1,0],bronze_dark:[.2,.12,.062,.42,1,0],string_steel:[.7,.7,.7,.3,1,0],string_wound:[.74,.66,.52,.35,1,0],grenadilla:[.017,.013,.012,.27,0,0],ebony:[.016,.0135,.0125,.36,0,0],cork:[.5,.3,.14,.85,0,0],cane:[.72,.52,.24,.5,0,0],thread_red:[.42,.016,.03,.6,0,0],ivory:[.82,.78,.68,.35,0,0],black_metal:[.02,.02,.022,.4,.5,0],black_lacquer:[.012,.012,.013,.12,0,0],rubber:[.03,.03,.03,.8,0,0],leather:[.11,.05,.025,.6,0,0],felt:[.86,.83,.76,.95,0,0],felt_red:[.5,.03,.04,.95,0,0],drumhead:[.84,.81,.74,.42,0,0],drumhead_coated:[.88,.875,.85,.7,0,0],pearl_red:[.45,.012,.02,.16,0,0],shell_white:[.86,.85,.82,.2,0,0],horsehair:[.86,.8,.66,.55,0,0],spruce:[.54,.2,.046,.2,0,1],maple_flame:[.36,.088,.017,.18,0,2],maple_red:[.2,.022,.012,.16,0,2],rosewood:[.24,.066,.026,.3,0,1],boxwood:[.5,.27,.09,.35,0,1],maple_pale:[.66,.45,.23,.4,0,1],walnut:[.16,.07,.03,.35,0,1],harp_maple:[.55,.27,.09,.22,0,2],plaster:[.8,.8,.8,.62,0,0]},ju={violin:/^string_/,viola:/^string_/,cello:/^string_/,bass:/^string_/,harp:/^(string_|ivory|thread_red)/,timpani:/^drumhead/,bassdrum:/^drumhead/,snare:/^drumhead/,tambourine:/^(drumhead|bronze|silver)/,xylophone:/^rosewood/,triangle:/^steel/,cymbals:/^bronze/,tamtam:/^bronze/,castanets:/^grenadilla/,woodblock:/^maple_pale/,whip:/^maple_pale/,oboe:/^cane/,bassoon:/^cane/,clarinet:/^cane/,flute:/^goldplate/,piccolo:/^goldplate/},py="fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))";function wr({close:i=!1,vib:e=!1,grain:t=i}={}){let n=new Li({color:16777215,roughness:1,metalness:1,envMapIntensity:1});return i||(n.defines={...n.defines,INST:1}),t&&(n.defines={...n.defines,GRAIN:1}),n.userData.u={uReal:{value:0},uGlow:{value:new Ce(0,0,0)},uO:{value:new Ye(0,0,0,1)},uHouse:{value:1},uXray:{value:0},uShow:{value:1},uPulse:{value:new Ye(0,0,0,0)},uLip:{value:new Ye(0,0,0,0)},uEdge:{value:new De(0,0)}},e&&Object.assign(n.userData.u,{uVb:{value:new Ye(0,0,0,1)},uVa:{value:0},uVs:{value:0},uVt:{value:1}}),n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${e?"uniform vec4 uVb, uPulse; uniform float uVa, uVs, uVt;":""}
      attribute vec4 aAlb; attribute vec4 aMat; varying vec4 vAlb; varying vec4 vMat; varying vec3 vLoc; varying vec2 vG; attribute vec2 aUv;
      #ifdef USE_INSTANCING
      attribute vec4 aInst; attribute float aFade; varying vec4 vInst; varying float vFade;
      #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vAlb = vec4(aAlb.rgb * aAlb.rgb, aAlb.a); vMat = aMat; vLoc = position; vG = aUv;
      ${e?"{ vec3 o = position - uVb.xyz; float R = uVb.w; if (uVt < 1.5) { float t = clamp(o.y / R * .5 + .5, 0., 1.); transformed.x += sin(t * 3.1416) * uVs * uVa * R * .016 * (mod(floor(position.x * 260.), 2.) * 2. - 1.); transformed += normal * uPulse.w * R * .007; } else if (uVt < 2.5) { float r = length(o) / R; transformed += normal * (1. - smoothstep(0., 1., r)) * uVs * uVa * R * .05; } else transformed += normal * uVs * uVa * R * .05; }":""}
      #ifdef USE_INSTANCING
      vInst = aInst; vFade = aFade;
      #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vAlb; varying vec4 vMat; varying vec3 vLoc; varying vec2 vG; uniform float uReal, uHouse, uXray, uShow; uniform vec3 uGlow; uniform vec4 uO, uPulse, uLip; uniform vec2 uEdge; float gReal, gEdge, gLit, gKey; vec3 gGl;
      #ifdef INST
      varying vec4 vInst; varying float vFade;
      #endif
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        #ifdef INST
        float re = vInst.w; vec3 gl = vInst.rgb; float sw = vFade;
        #else
        float re = uReal; vec3 gl = uGlow; float sw = uShow; if (uEdge.y > 0.) sw *= smoothstep(uEdge.x, uEdge.y, gl_FragCoord.x);
        #endif
        if (sw < .996 && ${py} > sw) discard;
        float y = distance(vLoc, uO.xyz) / uO.w + (n2(vLoc.xy * 34.) + n2(vLoc.zy * 34.) - 1.) * .05;
        float e = re * 1.24 - .12; gGl = gl; gReal = smoothstep(y - .035, y + .035, e); gEdge = re > .001 && re < .999 ? smoothstep(.07, 0., abs(e - y)) : 0.;
        gLit = mix(uHouse, 1., gReal * .92 * saturate(max(gl.r, max(gl.g, gl.b)) * 1.5)); // 진짜 악기가 연주하면 그 악기만 비추는 흰 조명이 켜져요
        vec3 alb = vAlb.rgb;
        #ifdef GRAIN
        vec2 fw = fwidth(vG);
        if (vMat.z > .2 && gReal > 0.) { // 나뭇결: 화면에서 너무 촘촘해지는 결은 스스로 옅어져요
          float g = (n2(vG * vec2(5., 760.)) - .5) * .55 * (1. - smoothstep(.2, .65, fw.y * 760.)) + (n2(vG * vec2(8., 230.) + 7.) - .5) * .5 * (1. - smoothstep(.25, .8, fw.y * 230.)) + (n2(vG * vec2(2.5, 42.) + 3.) - .5) * .42;
          if (vMat.z > .6) { float sw2 = dot(normalize(vViewPosition), vec3(1., 0., 0.)) * 1.4, f = n2(vec2(vG.x * 88. + n2(vG * vec2(16., 34.)) * 1.7 + sw2, vG.y * 9.)); g = g * .62 + (smoothstep(.22, .78, f) - .55) * .62 * (1. - smoothstep(.3, .9, fw.x * 88.)); }
          alb *= mix(vec3(.44, .33, .27), vec3(1.2, 1.24, 1.32), saturate(g + .62)) ; }
        #endif
        diffuseColor.rgb = mix(vec3(.59, .6, .62), alb, gReal) * mix(mix(.2, .35, gReal), 1., vAlb.a);
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.7, vMat.x + (n2(vLoc.xy * 42. + vLoc.z * 31.) - .5) * .05 * vMat.y, gReal);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vMat.y * gReal;").replace("#include <aomap_fragment>",`
        { float ao = vAlb.a; gKey = min(1.2, dot(reflectedLight.directDiffuse, vec3(1.)) / max(.03, dot(diffuseColor.rgb, vec3(1.)))); reflectedLight.directDiffuse *= mix(.025, 1., gLit); reflectedLight.directSpecular *= mix(.02, 1., gLit) * mix(.5, 1., ao); reflectedLight.indirectDiffuse *= mix(.25, 1., ao) * mix(.055, 1., gLit); reflectedLight.indirectSpecular *= mix(.3, 1., ao) * mix(.1, 1., gLit) * mix(1., 1.25, gReal * (1. - vMat.y)); }`).replace("#include <opaque_fragment>",`
        { vec3 N = normalize(normal), Vv = normalize(vViewPosition); float up = inverseTransformDirection(N, viewMatrix).y; float fr = pow(1. - saturate(dot(N, Vv)), mix(3.4, 2.5, gReal));
          float wrap = saturate(.62 - .5 * up); vec3 base = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(1.), .35), metalnessFactor);
          { vec3 tn = diffuseColor.rgb / max(.001, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))); outgoingLight *= mix(vec3(1.), mix(vec3(1.), tn, .42) * 1.06, metalnessFactor * (1. - smoothstep(.12, .75, max(outgoingLight.r, outgoingLight.g)))); } // 어두운 쪽 금속은 서로 비쳐서 더 붉고 진해요(올리브빛 막기)
          outgoingLight += gGl * mix(base * 1.3 * (wrap * 1.02 + .1 + gKey * 1.05) + fr * .5, base * wrap * .42 + fr * .2 * mix(1., .5, metalnessFactor), gReal) * mix(.4, 1., vAlb.a);
          outgoingLight *= 1. + .75 * (1. - uHouse) * (1. - gReal) * (1. - saturate(max(gGl.r, max(gGl.g, gGl.b)) * 3.)); // 어두운 무대의 석고: 고르는 단추라서 형태가 보일 만큼
          outgoingLight += gEdge * (gGl * .8 + vec3(1., .96, .9) * .9);
          if (uXray > .5) outgoingLight = mix(outgoingLight, vec3(.9, .91, .93) * uHouse, .5);
          if (uPulse.w > 0.) { float pw = uLip.w > 0. ? 1. - smoothstep(uLip.w * .75, uLip.w, distance(vLoc, uLip.xyz)) : 0.; outgoingLight = mix(min(outgoingLight, vec3(1.1)), uPulse.rgb * (.62 + .55 * fr + .3 * up) + min(outgoingLight, vec3(1.)) * .12, uPulse.w * max(vMat.w, pw)); } }
        #include <opaque_fragment>`),s.fragmentShader.includes("gGl * mix")||console.warn("shader hook miss")},n.customProgramCacheKey=()=>"inst"+(i?1:0)+(e?"v":"")+(t?"g":""),n}function Ku(i){let e=new xs,t=(a,o,l,c,h)=>{let f=new Tt(new Ii(l,c),new kn({color:new Ce(a).multiplyScalar(o),side:2}));f.position.set(...h),f.lookAt(0,0,0),e.add(f)},n=new Tt(new ga(20,32,16),new rn({side:1,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 d; void main(){ float y = d.y; float v = mix(.7, .3, smoothstep(-1., -.45, y)) * (1. - .55 * smoothstep(-.25, .6, d.x)); v = mix(v, .07 + .12 * smoothstep(.2, 1., d.z), smoothstep(-.42, -.05, y)); v = mix(v, .42, smoothstep(.0, .12, y)); v = mix(v, .22, smoothstep(.2, .5, y)); v = mix(v, .8, smoothstep(.62, 1., y)); gl_FragColor = vec4(vec3(v) * vec3(.97, .985, 1.03), 1.); }"}));e.add(n),t("#ffffff",9,9,4,[-7,8,7]),t("#fff6ea",7,2.2,9,[10,3,4]),t("#eef4ff",5,10,3,[3,7,-10]),t("#ffffff",3.4,1.4,8,[-11,2,-3]),t("#fdfbf6",2.4,8,2.4,[-2,1.4,12]),t("#fffdf8",5.5,1.5,7,[5.2,2.6,9.5]);let s=new _r(i),r=s.fromScene(e,.012,.1,60).texture;return s.dispose(),e.traverse(a=>{a.geometry&&(a.geometry.dispose(),a.material.dispose())}),r}var my=8,nm=`
  uniform float uT, uRest; uniform sampler2D uWave; uniform vec4 uP[N]; uniform vec4 uC[N];
  float rest(vec2 q){ float r = length(q - vec2(0., .2)), r2 = length(q - vec2(-6.5, -9.));
    return (sin(r * 5.2) * .5 + sin(r * 10.4 + 1.) * .16 + sin(r2 * 3.1) * .34) * smoothstep(.6, 3.4, r) * (1. - smoothstep(13., 26., r)); }
  // cell: 그물 한 칸 크기(칸보다 잔 물결은 솟지 않게, 가장자리가 톱니로 찢어지지 않아요) · full: 1 = 녹음 그대로의 파형(빛을 받는 결), 0 = 낮은 배음만(실제 솟아오르는 높이)
  float H(vec2 q, float full, float cell){ float h = rest(q) * .026 * uRest;
    for (int i = 0; i < N; i++) { if (uP[i].z < .002) continue; float r = length(q - uP[i].xy); if (r > 5.5) continue;
      float env = smoothstep(.22, .95, r) * (1. - smoothstep(1.6, 5.4, r)) * uP[i].z; vec2 s = textureLod(uWave, vec2(r / uC[i].w - uT * .5, (uP[i].w + .5) / 32.), 0.).rg * 2. - 1.;
      h += mix(s.g, s.r, full) * env * (1. - smoothstep(.07, .26, cell / uC[i].w)) * .115 * clamp(uC[i].w, .3, 1.5); }
    return h; }`;function im(i,e){let t=[90,150,220][i],n=i===0?5:my,s=i===0?26:48,r=new Ii(2,2,t,t),a=r.attributes.position;for(let d=0;d<a.count;d++)a.setXYZ(d,a.getX(d),0,-a.getY(d));let o=new Ki(new Uint8Array(256*32*4).fill(128),256,32,Sn);o.wrapS=ai,o.minFilter=o.magFilter=kt,o.needsUpdate=!0;let l=d=>Array.from({length:d},()=>new Ye),c={uT:{value:0},uWave:{value:o},uP:{value:l(n)},uC:{value:l(n)},uS:{value:l(s)},uSn:{value:0},uHouse:{value:1},uBg:{value:new Ce("#e7eaef")},uRest:{value:1},uReach:{value:0},uVeil:{value:new Ye(1,2,0,0)},uVh:{value:128},uEye:{value:new W},uMid:{value:new W(0,-3.4,.36)}};e&&Object.assign(c,{uSM:{value:null},uSX:{value:new ze},uSK:{value:new Ye(0,1,1,1)}});let h=`
      #define TAPS(p) ${/Windows/.test(navigator.userAgent)?"textureGrad(uSM, p, vec2(0.), vec2(0.))":"textureLod(uSM, p, 0.)"}
      uniform sampler2DShadow uSM; uniform mat4 uSX; uniform vec4 uSK;
      float shade(vec3 w){ if (uSK.x < .5) return 1.; vec3 s = (uSX * vec4(w, 1.)).xyz; if (s.x < .001 || s.y < .001 || s.x > .999 || s.y > .999) return 1.; s.z = min(s.z, .9999) - .0006; float a = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), n1 = 0., n2 = 0., sh = 0.;
        for (int i = 0; i < 5; i++) { float r = sqrt((float(i) + .5) / 5.) * .12, t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * r * uSK.yz; n1 += TAPS(vec3(s.xy + o, s.z - .16 * uSK.w)); n2 += TAPS(vec3(s.xy + o, s.z - .75 * uSK.w)); }
        float R = .01 + .035 * (1. - n1 * .2) + .075 * (1. - n2 * .2);
        for (int i = 0; i < TAP; i++) { float r = sqrt((float(i) + .5) / float(TAP)) * R, t = a + float(i) * 2.39996; sh += TAPS(vec3(s.xy + vec2(cos(t), sin(t)) * r * uSK.yz, s.z)); }
        return sh / float(TAP); }`,f=new rn({uniforms:c,defines:{N:n,NS:s,TAP:i>1?24:14},vertexShader:`${nm} uniform vec3 uMid; varying vec3 vW; void main(){ vec2 a = abs(position.xz), c = (uMid.z + 3.2 * (1. - uMid.z) * pow(a, vec2(2.2))) * ${(68/t).toFixed(4)}; vec3 p = vec3(0.); p.xz = uMid.xy + sign(position.xz) * (a * uMid.z + pow(a, vec2(3.2)) * (1. - uMid.z)) * 34.; p.y = H(p.xz, 0., max(c.x, c.y)); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${nm} uniform float uHouse, uReach; uniform vec3 uBg, uEye; uniform vec4 uVeil, uS[NS]; uniform float uVh; uniform int uSn; varying vec3 vW;
      ${e?h:""}
      void main(){ vec2 q = vW.xz; float dist = distance(uEye, vW), e = .012 + .0042 * dist; float h = H(q, 1., 0.), hx = H(q + vec2(e, 0.), 1., 0.), hz = H(q + vec2(0., e), 1., 0.); vec2 sl = vec2(h - hx, h - hz) / e; sl *= mix(1., .62, uHouse) / (1. + length(sl) * .55 * uHouse); vec3 n = normalize(vec3(sl.x, 1., sl.y));
        vec3 key = normalize(vec3(-.55, .62, .42)); float d = clamp(dot(n, key), 0., 1.), sky = .5 + .5 * n.y; vec3 alb = vec3(.86, .87, .885);
        float sh = 1.; for (int i = 0; i < NS; i++) { if (i >= uSn) break; vec2 o = q - uS[i].xy; float k = uS[i].z; sh *= 1. - uS[i].w * exp(-dot(o, o) / (k * k)); }
        float cs = ${e?"uHouse > .06 && uReach < 2. ? shade(vW) : 1.":"1."};
        vec3 c = alb * uHouse * vec3(.985, .99, 1.02) * (.36 * sky * sky + .533 * pow(d / .62, 1.6) * mix(.3, 1., cs)) * sh;
        vec3 Lc = vec3(0., 1.1, -2.6) - vW; float c2 = dot(Lc, Lc), fc = smoothstep(-.05, .9, Lc.y / sqrt(c2)), wide = 1.95 / (1. + c2 * .052); // 여럿이 모이면 평평한 바닥은 모두 같은 자리에서 비춘 것처럼(합이 물들지 않은 흰빛), 색은 물결의 비탈에만 남아요
        for (int i = 0; i < N; i++) { float a = uP[i].z; if (a < .002) continue; vec3 L = vec3(uP[i].x, 1.1, uP[i].y) - vW; float r2 = dot(L, L), ir = 1. / sqrt(r2), lit = smoothstep(-.05, .9, dot(n, L) * ir); lit = max(0., lit + uReach * (fc - smoothstep(-.05, .9, L.y * ir))); c += alb * uC[i].rgb * a * (lit * .85 + .15) * mix(4.4 / (1. + r2 * 1.15), wide, uReach); }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float f = smoothstep(8.5, 24., length(q + vec2(0., 3.4))); vec3 bg = sRGBTransferOETF(vec4(uBg, 1.)).rgb;
        // 글이 놓이는 왼쪽과 맨 아래는 배경색으로 비워요(uVeil: 옅어지기 시작·끝나는 가로 자리, 세기, 아래쪽 세기). 끝에 고운 알갱이를 섞어 색 띠가 안 생기게
        if (uVeil.z > 0.) { float x = gl_FragCoord.x, a = x < uVeil.x ? 1. - .18 * x / uVeil.x : .82 * clamp((uVeil.y - x) / (uVeil.y - uVeil.x), 0., 1.), b = uVeil.w * clamp(1. - gl_FragCoord.y / uVh, 0., 1.); f = 1. - (1. - f) * (1. - uVeil.z * (1. - (1. - a) * (1. - b))); }
        gl_FragColor.rgb = mix(gl_FragColor.rgb, bg, f) + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.;
      }`}),u=new Tt(r,f);return u.frustumCulled=!1,u.renderOrder=2,{mesh:u,u:c,N:n,wave:o}}function sm(i,e,t,n){let s=o=>{let l=new Float32Array(256),c=0;for(let h=0;h<256;h++){let f=0;for(let u=0;u<Math.min(o,t.length);u++)f+=t[u]*Math.sin(2*Math.PI*(u+1)*h/256+(n?n[u]||0:u*.6));l[h]=f,c=Math.max(c,Math.abs(f))}return l.map(h=>h/(c||1))},r=s(12),a=s(2);return ac(i,e,r,a),{a:r,b:a}}function ac(i,e,t,n){let s=i.image.data;for(let r=0,a=e*1024;r<256;r++,a+=4)s[a]=128+126*t[r],s[a+1]=128+126*n[r];i.needsUpdate=!0}var ln={wood:{name:"목관악기",c:[0,.42,.22],css:"#0a7d5c"},strings:{name:"현악기",c:[.42,.05,.08],css:"#c2334d"},brass:{name:"금관악기",c:[.55,.42,.02],css:"#8a6a00"},perc:{name:"타악기",c:[.03,.11,.68],css:"#2457e6"}},rt={piccolo:{f:"wood",ko:"피콜로",en:"Piccolo",at:[[3.9,-17]],y:1.5,s:1.7,r:[8,14,-14],lr:[0,10,74]},flute:{f:"wood",ko:"플루트",en:"Flute",at:[[4.05,-7],[4,-25.5]],y:1.36,s:1.35,r:[8,12,-12],lr:[0,10,74]},oboe:{f:"wood",ko:"오보에",en:"Oboe",at:[[4,5],[4,14]],y:1.12,s:1.35,r:[14,-6,6],lr:[0,-8,5]},clarinet:{f:"wood",ko:"클라리넷",en:"Clarinet",at:[[5.05,-13],[5.05,-5]],y:1.4,s:1.35,r:[14,6,-6],lr:[0,6,-4]},bassoon:{f:"wood",ko:"바순",en:"Bassoon",at:[[5.05,5],[5.05,14]],y:1.4,s:1,r:[0,-10,16],lr:[0,-8,6]},violin:{f:"strings",ko:"바이올린",en:"Violin",at:[[2,-76],[2,-46],[2.95,-78],[2.95,-58],[2.95,-39],[3.9,-74],[3.9,-58],[3.95,-42]],y:1.1,s:1.3,r:[-10,24,-10],lr:[-6,10,0]},viola:{f:"strings",ko:"비올라",en:"Viola",at:[[2,-14],[2,16],[2.95,-8],[2.95,10]],y:1.02,s:1.25,r:[-10,2,6],lr:[-6,0,0]},cello:{f:"strings",ko:"첼로",en:"Cello",at:[[2.1,48],[2.2,78],[3.1,34],[3.15,56],[3.2,76]],y:.66,s:1,r:[-12,-22,5],lr:[-6,-8,0]},bass:{f:"strings",ko:"더블베이스",en:"Double bass",at:[[4.5,52],[4.55,66],[4.6,80]],y:.97,s:1,r:[-7,-30,4],lr:[-6,-14,0]},harp:{f:"strings",ko:"하프",en:"Harp",at:[[5,-64]],y:.95,s:1,r:[0,38,0],lr:[0,24,0]},horn:{f:"brass",ko:"호른",en:"Horn",at:[[6.1,-30],[6.1,-22],[6.1,-14]],y:1.35,s:1.2,r:[0,14,0]},trumpet:{f:"brass",ko:"트럼펫",en:"Trumpet",at:[[6.1,-4],[6.1,4]],y:1.62,s:1.35,r:[6,8,-6],lr:[0,6,0]},trombone:{f:"brass",ko:"트롬본",en:"Trombone",at:[[6.05,17],[6.05,28]],y:1.5,s:1,r:[4,6,-10],lr:[0,4,0]},tuba:{f:"brass",ko:"튜바",en:"Tuba",at:[[6.05,40]],y:1,s:1.05,r:[0,-18,0]},timpani:{f:"perc",ko:"팀파니",en:"Timpani",cel:19,at:[[7.3,3]],y:.45,s:1,r:[0,0,0]},bassdrum:{f:"perc",ko:"큰북",en:"Bass drum",at:[[7.5,18]],y:.75,s:1,r:[0,-20,0]},cymbals:{f:"perc",ko:"심벌즈",en:"Cymbals",at:[[7.45,-8]],y:1.5,s:1.15,r:[0,0,0]},tambourine:{f:"perc",ko:"탬버린",en:"Tambourine",at:[[7,-36]],y:1.55,s:1.35,r:[10,18,0]},triangle:{f:"perc",ko:"트라이앵글",en:"Triangle",at:[[7,-42.5]],y:1.5,s:1.35,r:[0,18,0]},snare:{f:"perc",ko:"작은북",en:"Snare drum",cel:20,at:[[7.4,-17]],y:.55,s:1.15,r:[0,12,0]},woodblock:{f:"perc",ko:"우드블록",en:"Chinese block",at:[[7.3,-24]],y:1.3,s:1.5,r:[16,14,0]},xylophone:{f:"perc",ko:"실로폰",en:"Xylophone",cel:27,caz:-20,at:[[6.55,-52]],y:.47,s:1,r:[0,30,0]},castanets:{f:"perc",ko:"캐스터네츠",en:"Castanets",at:[[7.3,-30]],y:1.5,s:1.9,r:[10,14,0]},tamtam:{f:"perc",ko:"공(탐탐)",short:"탐탐",en:"Tam-tam",at:[[7.6,31]],y:.8,s:1,r:[0,-24,0]},whip:{f:"perc",ko:"채찍(휩)",short:"채찍",en:"Whip",at:[[7.6,42]],y:1.4,s:1.4,r:[0,-20,10]}},$e=Object.keys(rt),gy={piccolo:[.02,.46,.46],flute:[0,.46,.34],oboe:[.07,.47,.12],clarinet:[0,.36,.26],bassoon:[.08,.29,.1],violin:[.52,.07,.08],viola:[.43,.05,.115],cello:[.36,.04,.06],bass:[.24,.02,.07],harp:[.5,.14,.22],trumpet:[.62,.5,.04],horn:[.55,.34,.04],trombone:[.52,.26,.02],tuba:[.36,.22,.02]},Yu=i=>ln[i].c,oc=i=>gy[i]||ln[rt[i].f].c,Ju={piccolo:[-16,10,.6,0],flute:[14,17,.62,1],oboe:[-20,18,.7,0],clarinet:[12,23,.7,1],bassoon:[-12,15,.76,0],violin:[-12,15,.66,3],viola:[24,15,.66,0],cello:[4,15,.74,3],bass:[-36,12,.8,2],harp:[38,12,.8,0],horn:[16,13,.58,1],trumpet:[-28,15,.5,0],trombone:[20,9,.5,0],tuba:[28,15,.66,0],timpani:[-12,24,.6],bassdrum:[-26,13,.7],cymbals:[-20,18,.5],tambourine:[8,13,.5],triangle:[-24,13,.66],snare:[-30,17,.54],woodblock:[-24,14,.5],xylophone:[36,26,.66],castanets:[4,13,.46],tamtam:[-32,17,.74],whip:[12,13,.56]},rm={oboe:[0,-8,-38,-52],clarinet:[0,6,38,52],flute:[0,10,52,27],piccolo:[0,10,52,27],bassoon:[0,-8,-24,-46]},Zu={land:{d:8.38,az:0,el:25,w:3.47,h:3.07,tgt:[0,.55,0],at:{timpani:{x:-1.38,z:-3.67,r:[0,0,0]},bassdrum:{x:.37,z:-3.85,r:[0,-14,0]},tamtam:{x:1.81,z:-3.95,r:[0,-24,0]},xylophone:{x:-.95,z:.08,r:[0,14,0]},snare:{x:.07,z:.08,r:[0,10,0]},cymbals:{x:.62,z:1.78,y:1.24,r:[0,10,0]},whip:{x:1.11,z:2.04,y:1.39,r:[0,-14,8]},tambourine:{x:-.59,z:4.25,y:1.865,r:[4,18,0]},triangle:{x:-.2,z:3.72,y:1.55,r:[0,14,0]},woodblock:{x:.21,z:4.25,y:1.84,r:[18,14,0]},castanets:{x:.42,z:5.08,y:2.43,r:[6,14,0]}}},port:{d:14.3,az:0,el:27,w:3.32,h:3.92,tgt:[0,.5,0],at:{timpani:{x:-1.35,z:-3.38,r:[0,0,0]},bassdrum:{x:.21,z:-3.45,r:[0,-10,0]},tamtam:{x:1.52,z:-3.51,r:[0,-22,0]},xylophone:{x:-1.07,z:.1,r:[0,14,0]},snare:{x:.01,z:.06,r:[0,10,0]},cymbals:{x:.6,z:3.07,y:1.96,r:[0,10,0]},whip:{x:1.11,z:3.43,y:2.14,r:[0,-14,8]},tambourine:{x:-.66,z:7.2,y:3.49,r:[4,18,0]},triangle:{x:-.25,z:6.51,y:3.14,r:[0,14,0]},woodblock:{x:.2,z:7.55,y:3.74,r:[18,14,0]},castanets:{x:.45,z:8.82,y:4.55,r:[6,14,0]}}}};var mt=Math.PI/180,at=W,Yt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),lc=i=>new Promise(e=>setTimeout(e,i)),Tr=new Ht,am=new Ht,by=new ze,cc=new Cn,Lt=new at,xy=new at,Ga=new at,Ha=(i,e=new Ht)=>e.setFromEuler(cc.set(i[0]*mt,i[1]*mt,i[2]*mt)),Er=new at(-5.4,6,4.2).normalize(),Qu=new at().crossVectors(new at(0,1,0),Er).normalize(),om=new at().crossVectors(Er,Qu),hm={wood:new Ce("#0a8a60"),strings:new Ce("#d02a48"),brass:new Ce("#b58200"),perc:new Ce("#2458e6")},vy={...hm,brass:new Ce("#ffae00"),wood:new Ce("#0fb980")},_y=["cello","bass","harp","timpani","bassdrum","snare","xylophone","tamtam"],hc=[];for(let i=-1;i<2;i++)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)(i||e||t)&&hc.push([i,e,t]);function lm(i,e){let t=hc.map(()=>-1e9),n=hc.map(()=>new at);for(let s of i){let r=s.attributes.position.array,a=r.length>9e4?6:3;for(let o=0;o<r.length;o+=a){let l=r[o],c=r[o+1],h=r[o+2];for(let f=0;f<26;f++){let u=hc[f],d=l*u[0]+c*u[1]+h*u[2];d>t[f]&&(t[f]=d,n[f].set(l,c,h))}}}return n.map(s=>s.sub(e))}function yy(){try{let i=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!i)return"none";let e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER)),n=i.getExtension("WEBGL_lose_context");return n&&n.loseContext(),t}catch{return""}}function My(){let i=new URLSearchParams(location.search).get("tier");if(i)return i==="flat"?-1:+i;let e=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4,n=matchMedia("(pointer:coarse)").matches;if(/iPad|iPhone|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)return 1;if(n)return e<=4||t<=6?0:1;let r=yy();return r==="none"||/swiftshader|basic render|llvmpipe|softpipe|software/i.test(r)?-1:/intel|iris|\buhd\b|radeon(\(tm\))? (graphics|vega|r\d)|vega \d+ graphics|adreno|mali/i.test(r)?1:2}function Sy(i){let e=i.attributes.position.array,t=i.attributes.normal.array,n=i.index?i.index.array:e.map((h,f)=>f).slice(0,e.length/3),s=new Map,r=new Uint32Array(e.length/3),a=[],o=new at,l=new at,c=new at;for(let h=0;h<r.length;h++){let f=Math.round(e[h*3]*2e4)+","+Math.round(e[h*3+1]*2e4)+","+Math.round(e[h*3+2]*2e4),u=s.get(f);u==null&&(s.set(f,u=a.length),a.push(new at)),r[h]=u}for(let h=0;h<n.length;h+=3)o.fromArray(e,n[h]*3),l.fromArray(e,n[h+1]*3).sub(o),c.fromArray(e,n[h+2]*3).sub(o),l.cross(c),a[r[n[h]]].add(l),a[r[n[h+1]]].add(l),a[r[n[h+2]]].add(l);a.forEach(h=>h.normalize());for(let h=0;h<r.length;h++)a[r[h]].toArray(t,h*3)}var wy=new Ce,cm={viola:[.86,.78,.72],cello:[.78,.64,.55],bass:[.62,.5,.42]},Ty=(i,e)=>cm[i]&&e[5]?e.map((t,n)=>n<3?t*cm[i][n]:t):e,Ey=new Ce("#fefeff"),uc=class extends EventTarget{constructor(e,t,n=0){super(),this.V3=at,this.base=t,this.canvas=e,this.tier=n?0:My(),this.flat=n>1||this.tier<0,this.flat&&(this.tier=0);let s;if(!this.flat)try{s=new ec({canvas:e,antialias:this.tier>0,powerPreference:"high-performance",stencil:!1})}catch(l){console.warn("3D를 켜지 못해 그림으로 보여 줘요",l),this.flat=!0,this.tier=0}this.flat&&(s={setPixelRatio(){},getPixelRatio:()=>1,setSize(){},render(){}},this.fl=document.createElement("div"),this.fl.id="flat",e.before(this.fl),this.fi=[]),this.r=s,s.toneMapping=Ta,s.toneMappingExposure=1,s.outputColorSpace=Ft,this.dprMax=[1.25,1.6,2][this.tier],this.scale=1,this.scene=new xs,this.dim=new Ce("#0b0d14"),this.lit=new Ce("#e7eaef"),this.scene.background=this.dim.clone(),this.flat||(this.scene.environment=Ku(s)),this.cam=new $t(30,1,.05,90),this.cast=!this.flat&&this.tier>0;let r=this.key=new Qi("#fff6ea",2.5);r.position.copy(Er).multiplyScalar(20),this.scene.add(r,r.target);let a=this.fill=new Qi("#e6efff",.35);if(a.position.set(6,3,2),this.scene.add(a),this.ter=im(this.tier,this.cast),this.scene.add(this.ter.mesh),this.cast){let l=s.shadowMap,c=r.shadow;l.enabled=!0,l.type=Ss,l.autoUpdate=!1,r.castShadow=!0,c.mapSize.setScalar(this.tier>1?2048:1024),c.radius=2.4,this.ter.u.uSX.value=c.matrix}this.house=0,this.houseT=0,this.dark=!0,this.grp=0,this.missing=[],this.live={},this.sky(),this.level={},this.levelT={},this.real={},this.realT={},this.show={},this.showT={},$e.forEach(l=>{this.level[l]=this.levelT[l]=0,this.real[l]=this.realT[l]=0,this.show[l]=this.showT[l]=1}),this.items={},this.pick=[],this.view={az:0,el:16*mt,dist:15,tgt:new at(0,.9,-3.6)},this.lens=this.lensT=1,this.goal={...this.view,tgt:this.view.tgt.clone()},this.off={x:0,y:0},this.offT={x:0,y:0},this.ghost={v:0,vT:0,id:"oboe",x:0,z:.9},this.close=null,this.mix=0,this.mixT=0,this.t=0,this.dirty=2,this.busy=0,this.bindInput(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e.parentElement),this.loader=new ic().setMeshoptDecoder(tm),this.last=performance.now(),this.slow=0,this.still=matchMedia("(prefers-reduced-motion:reduce)").matches,e.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.gone=!0,this.dispatchEvent(new Event("lost"))}),e.addEventListener("webglcontextrestored",()=>{this.gone=!1,this.scene.environment=Ku(this.r),this.resize(),this.moving=1,this.dirty=3,this.dispatchEvent(new Event("back"))});let o=l=>{this.raf=requestAnimationFrame(o),l-this.last>(this.flat?30:10.4)&&this.frame(l)};this.raf=requestAnimationFrame(o)}resize(){let e=this.canvas.parentElement,t=e.clientWidth,n=e.clientHeight;!t||!n||(this.w=t,this.h=n,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dprMax)*this.scale),this.r.setSize(t,n,!1),this.cam.aspect=t/n,this.dirty=2)}sky(){let e="#"+this.scene.background.getHexString(),t=this.house<.5;e!==this.skyC&&(this.skyC=e,document.documentElement.style.setProperty("--sky",e)),t!==this.dark&&(this.dark=t,this.dispatchEvent(new CustomEvent("house",{detail:t})))}file(e,t){return`${this.base}m/${this.meta[e]&&this.meta[e].file||e}.${t}.glb`}get mid(){return this.tier<2||Math.min(innerWidth,innerHeight)<600}async load(e,t=3){for(let n=0;;n++)try{return await this.loader.loadAsync(e)}catch(s){if(n>=t-1||s&&s.response&&s.response.status===404)throw s;await lc(500+n*1400)}}async geo(e,t){if(this.flat){let a=this.meta[e].box,o=new at(...a[0]),l=new at(...a[1]),c=o.clone().min(l),h=o.clone().max(l),f=new Ji(h.x-c.x,h.y-c.y,h.z-c.z);return f.translate((c.x+h.x)/2,(c.y+h.y)/2,(c.z+h.z)/2),{"":f}}let n;if(t===0&&this.mid&&!(this.noMid&&this.noMid[e]))try{n=await this.load(this.file(e,"m"),1)}catch{(this.noMid=this.noMid||{})[e]=1}n||(n=await this.load(this.file(e,t))),n.scene.updateMatrixWorld(!0);let s=new Map;n.scene.traverse(a=>{if(!a.isMesh)return;let o=(a.material.name||"").replace(/^g_/,"").replace(/\.\d+$/,""),l=Ty(e,$u[o]||$u.plaster),c="";for(let A=a;A&&!c;A=A.parent){let N=A.userData&&A.userData.name||A.name||"";/^[SM]\./.test(N)&&(c=N)}if(t&&/^M\.bow\./.test(c))return;let h=/\.V(\.|$)/.test(c),f=h?255:ju[e]&&ju[e].test(o)?254:o==="spruce"&&rt[e].f==="strings"?90:0,u=t&&/^string/.test(o),d=a.geometry,p=new Vt,b=d.attributes.position.count,m=new Float32Array(b*3),g=new Float32Array(b*3),v=new Float32Array(b*2),_=new Uint8Array(b*4),M=new Uint8Array(b*4),S=new at,y=new qe().getNormalMatrix(a.matrixWorld),x=d.attributes,T=x.color;for(let A=0;A<b;A++){S.fromBufferAttribute(x.position,A).applyMatrix4(a.matrixWorld).toArray(m,A*3),S.fromBufferAttribute(x.normal,A).applyMatrix3(y).normalize().toArray(g,A*3),x.uv&&(v[A*2]=x.uv.getX(A),v[A*2+1]=x.uv.getY(A));let N=u||!T?1:T.getX(A);_[A*4]=Math.sqrt(l[0])*255,_[A*4+1]=Math.sqrt(l[1])*255,_[A*4+2]=Math.sqrt(l[2])*255,_[A*4+3]=N*255,M[A*4]=l[3]*255,M[A*4+1]=l[4]*255,M[A*4+2]=l[5]*100,M[A*4+3]=f}p.setAttribute("position",new _t(m,3)),p.setAttribute("normal",new _t(g,3)),p.setAttribute("aUv",new _t(v,2)),p.setAttribute("aAlb",new _t(_,4,!0)),p.setAttribute("aMat",new _t(M,4,!0)),p.setIndex(d.index?new _t(new Uint32Array(d.index.array),1):null),o==="copper"&&Sy(p);let C=/^M\.([^.]+)/.exec(c),w=t===0?C?"M:"+C[1]+(h?":V":""):h?"V":"":"";s.has(w)||s.set(w,[]),s.get(w).push(p),d.dispose()});let r={};for(let[a,o]of s)r[a]=o.length>1?gu(o):o[0];return r}place(e,t){let n=rt[e],s=n.at[t][0]*.8,r=n.at[t][1]*.92,a=Math.sin(r*mt)*s,o=-Math.cos(r*mt)*s+(s>0,0);return[a,o]}async loadStage(e){let t;for(let h=0;!t;h++)try{let f=await fetch(this.base+"meta.json");if(!f.ok)throw new Error("meta "+f.status);t=await f.json()}catch(f){if(h>2)throw f;await lc(600+h*1400)}this.meta=t;let n=new URLSearchParams(location.search).get("standin");n&&$e.forEach(h=>{t[h]||(t[h]={...t[n],file:n})});let s=$e.filter(h=>t[h]);this.flat&&s.forEach(h=>{t[h].air=[],t[h].mv={}});let r=0,a=s.slice(),o=[],l=async(h,f)=>{try{await this.addStage(h,(await this.geo(h,1))[""]),this.dirty=2}catch(u){f?(console.warn(h,u),this.missing.push(h)):o.push(h)}},c=async()=>{for(;a.length;)await l(a.shift()),e&&e(++r/s.length)};if(await Promise.all([c(),c(),c(),c()]),o.length){await lc(1200);for(let h of o)await l(h,!0)}this.ids=s,this.shDirty=1,this.moving=1,this.dirty=3,this.warm()}warm(){if(this.flat||this.warmed)return;let e=new Vt;for(let[n,s]of[["position",3],["normal",3],["aUv",2],["aAlb",4],["aMat",4]])e.setAttribute(n,new _t(new Float32Array(9/3*s),s));let t=this.warmed=new fn;[!1,!0].forEach(n=>{let s=new Tt(e,wr({close:!0,vib:n}));s.receiveShadow=this.cast,t.add(s)});try{this.r.compileAsync(t,this.cam,this.scene).catch(()=>{})}catch{}}async addStage(e,t){let n=rt[e],s=this.tier===0?n.at.slice(0,Math.ceil(n.at.length/2)):n.at;t.computeBoundingBox();let r=t.boundingBox,a=r.getCenter(new at),o=r.getSize(new at),l=wr({grain:this.tier>0});this.origin(e,r,l);let c=new _s(t,l,s.length);c.frustumCulled=!1,c.castShadow=c.receiveShadow=this.cast;let h=new On(new Float32Array(s.length*4),4),f=new On(new Float32Array(s.length).fill(1),1);t.setAttribute("aInst",h),t.setAttribute("aFade",f),this.scene.add(c);let u=this.items[e]={id:e,I:n,inst:c,ia:h,fa:f,c:a,sz:o,ex:lm([t],a),at:s.map((d,p)=>{let[b,m]=this.place(e,p);return{x:b,z:m,ry:(Math.abs(b)>.5?(b>0?-1:1)*Math.min(.5,Math.abs(b)*.12):0)+n.r[1]*mt,ph:p*1.7+b,q:new Ht,S:n.s,f:1}}),s:n.s};return this.pose(u,0),this.pick.push(u),u}origin(e,t,n){let s=this.meta[e],r=s.hs,a=["embouchure","embouchure_hole","reed","mouthpiece","bridge","strings","head","bars","striking_point"].find(c=>r[c]),o=new at(...s.air[0]&&s.air[0][0]||r[a]||Object.values(r)[0]||[0,0,0]),l=0;for(let c of[t.min.x,t.max.x])for(let h of[t.min.y,t.max.y])for(let f of[t.min.z,t.max.z])l=Math.max(l,o.distanceTo(new at(c,h,f)));n.userData.u.uO.value.set(o.x,o.y,o.z,l)}seatY(e){return Math.max(e.I.y,e.sz.y*e.s/2+.02)}pose(e,t){let n=e.I,s=this.level[e.id],r=this.show[e.id],a=e.lc,o=a?this.mix:0,l=!this.flat&&this.close&&this.close.ready&&this.close.id===e.id;e.open=l,e.at.forEach((c,h)=>{let f=e.s,u=c.x,d=c.z,p=this.seatY(e);c.q.setFromEuler(cc.set(n.r[0]*mt,c.ry,n.r[2]*mt)),c.f=(a&&h?r*Math.max(0,1-o*1.8):r)*(1-(c.m||0)),a&&!h&&(u+=(a.x-u)*o,d+=(a.z-d)*o,p+=(a.y-p)*o,f+=(a.s-f)*o,c.q.slerp(a.q,o)),c.p=[u,p,d],c.S=f;let b=l&&!h?0:c.f,m=b<.004?0:f;Tr.copy(c.q),!this.still&&s>.01&&Tr.multiply(am.setFromAxisAngle(Ga.set(0,0,1),s*.02*Math.sin(t*2.3+c.ph))),Lt.copy(e.c).multiplyScalar(-m).applyQuaternion(Tr),Lt.x+=u,Lt.z+=d,Lt.y+=p+(this.still?0:s*.03*Math.sin(t*3.1+c.ph)),e.inst.setMatrixAt(h,by.compose(Lt,Tr,xy.setScalar(m))),e.fa.setX(h,b)}),e.inst.instanceMatrix.needsUpdate=!0,e.fa.needsUpdate=!0}put(e,t,n){e.line=t;let s=Ha(t.r);(n||!e.lc||this.mix<.02)&&(e.lc={x:t.x,y:t.y,z:t.z,s:t.s,q:s}),this.moving=1}lineup(e,{real:t=!0,now:n=!1,minW:s=.16,el:r=33,gapY:a=.85,lift:o=0,sep:l=0}={}){let c=this.w/this.h,h=e.length,f=h>6?c<1?3:2:1,u=Math.ceil(h/f),d=e.map(_=>this.items[_]).filter(Boolean),p=0,b=9,m=[];s==="auto"&&(s=Math.max(...d.map(_=>Math.max(_.sz.x,_.sz.y,_.sz.z)*(t?_.s:0)))*.235);for(let _=0;_<f;_++){let M=d.slice(_*u,(_+1)*u),S=0,y=M.map(T=>{let C=T.I.lr||[0,T.I.r[1]*.5,0],w=new Ht().setFromEuler(new Cn(...C.map(z=>z*mt))),A=new Qt(T.sz.clone().multiplyScalar(-.5),T.sz.clone().multiplyScalar(.5)).applyMatrix4(new ze().makeRotationFromQuaternion(w)).getSize(new at),N=Math.max(A.x,A.y),L=t?1:Math.pow(.62/N,.72),O=Math.max(s,A.x*L);return S+=O,{it:T,lr:C,s:L,wd:O,h:A.y*L}}),x=l?.04:Math.max(.14,.1+.3/M.length);b=Math.min(b,...y.map((T,C)=>C?(T.wd+y[C-1].wd)/2+x:9)),S+=x*(M.length-1),m.push({L:y,w:S,gap:x}),p=Math.max(p,S)}let g=0;m.forEach(_=>_.L.forEach(M=>{g=Math.max(g,M.h)}));let v=f>1?(g*Math.cos(r*mt)+a)/Math.sin(r*mt):0;return m.forEach((_,M)=>{let S=-_.w/2;_.L.forEach(y=>{this.put(y.it,{x:S+y.wd/2,z:.4-(f-1-M)*v+v*(f-1)*.5,y:y.h/2+.03+o,s:y.s,r:y.lr,h:y.h,w:y.wd},n),S+=y.wd+_.gap,g=Math.max(g,y.h)})}),this.foc=null,this.lineIds=e,this.mixT=1,this.moving=1,n&&(this.mix=1,$e.forEach(_=>{this.show[_]=e.includes(_)?1:0})),$e.forEach(_=>{this.showT[_]=e.includes(_)?1:0}),this.dirty=2,{W:p,H:g,rows:f,dz:v,L:b}}percStage({fx:e=1,fy:t=1,port:n=this.w<this.h,now:s=!1}={}){let r=n?Zu.port:Zu.land;this.foc=null,this.lineIds=Object.keys(r.at).filter(o=>this.items[o]),this.lineIds.forEach(o=>{let l=this.items[o],c=r.at[o],h=Ha(c.r),f=0;for(let u of l.ex)f=Math.min(f,Lt.copy(u).applyQuaternion(h).y);this.put(l,{x:c.x,z:c.z,y:c.y==null?.015-f:c.y,s:1,r:c.r,h:l.sz.y,w:Math.max(.24,l.sz.x),free:c.y!=null},s)}),this.mixT=1,this.moving=1,s&&(this.mix=1),$e.forEach(o=>{this.showT[o]=this.lineIds.includes(o)?1:0,s&&(this.show[o]=this.showT[o])});let a=this.frameBox(r.w,r.h,r.tgt,{fx:e,fy:t,az:r.az,el:r.el,now:s});return this.goal.dist=r.d/this.fit(),this.lensT=r.d/a,s&&(this.view.dist=r.d,this.lens=this.lensT),this.lineIds}focus(e,{fx:t=1,fy:n=1,now:s=!1}={}){let r=this.items[e];if(!r)return!1;this.seats();let a=this.w<this.h,o=a&&Ju[e].p||Ju[e],[l,c,h,f=0]=o,u=r.at[Math.min(f,r.at.length-1)],d=Tr.setFromEuler(cc.set(r.I.r[0]*mt,u.ry,r.I.r[2]*mt)).clone();this.foc={id:e,k:r.at.indexOf(u)};let p=this.fitBox(r.ex,d,r.s,l*mt,c*mt,t*(a?.74:.8),n*h);return this.go({az:l,el:c,dist:p.d/this.fit(),tgt:[u.x+p.o.x,this.seatY(r)+p.o.y,u.z+p.o.z]},s,!0),this.clear(r,u,d,l*mt,c*mt,p),!0}clear(e,t,n,s,r,a){let o=Math.cos(r),l=new at(Math.sin(s)*o,Math.sin(r),Math.cos(s)*o),c=new at(Math.cos(s),0,-Math.sin(s)),h=new at().crossVectors(l,c),f=new at(t.x,this.seatY(e),t.z).add(a.o).addScaledVector(l,a.d),u=new at,d=(m,g,v)=>{let _=[9,9,-9,-9,0,0];for(let M of m.ex){u.copy(M).applyQuaternion(v).multiplyScalar(m.s),u.x+=g.x-f.x,u.y+=this.seatY(m)-f.y,u.z+=g.z-f.z;let S=-u.dot(l);if(S<.1){_[5]++;continue}let y=u.dot(c)/S*3.73,x=u.dot(h)/S*3.73;_[0]=Math.min(_[0],y),_[1]=Math.min(_[1],x),_[2]=Math.max(_[2],y),_[3]=Math.max(_[3],x),_[4]+=S}return _[4]/=Math.max(1,26-_[5]),_},p=d(e,t,n),b=(p[2]-p[0])*(p[3]-p[1]);for(let m of this.pick)m.at.forEach((g,v)=>{if(g===t){g.mT=0;return}let _=d(m,g,new Ht().setFromEuler(new Cn(m.I.r[0]*mt,g.ry,m.I.r[2]*mt))),M=Math.min(_[2],p[2])-Math.max(_[0],p[0]),S=Math.min(_[3],p[3])-Math.max(_[1],p[1]),y=(_[2]-_[0])*(_[3]-_[1]),x=this.w/this.h,T=x>1&&this.offT.x>0&&(m!==e?_[0]:(_[0]+_[2])/2)<x*(this.offT.x-1);g.mT=_[5]<26&&(T||_[4]<p[4]+.05&&(M>0&&S>0&&M*S/b>.02||y>1.6||_[5]>3))?1:0})}fitBox(e,t,n,s,r,a,o){let l=Math.tan(this.cam.fov*mt/2),c=this.w/this.h,h=Math.cos(r),f=new at(Math.sin(s)*h,Math.sin(r),Math.cos(s)*h),u=new at(Math.cos(s),0,-Math.sin(s)),d=new at().crossVectors(f,u),p=e.map(_=>(Lt.copy(_).applyQuaternion(t).multiplyScalar(n),[Lt.dot(u),Lt.dot(d),Lt.dot(f)])),b=_=>(Math.max(...p.map(M=>M[_]))+Math.min(...p.map(M=>M[_])))/2,m=b(0),g=b(1),v=0;for(let _ of p)v=Math.max(v,Math.abs(_[0]-m)/(l*c*a)+_[2],Math.abs(_[1]-g)/(l*o)+_[2]);return{d:v,o:u.multiplyScalar(m).add(d.multiplyScalar(g))}}seats(){this.foc=null,this.mixT=0,this.lineIds=null,$e.forEach(e=>{this.showT[e]=1}),this.dirty=2}packShadows(){let e=0,t=this.ter.u.uS.value,n=t.length,s=this.cast,r=[],a=(o,l,c,h)=>{e<n&&h>.02&&t[e++].set(o,l,c,h)};for(let o of this.pick)for(let l=0;l<o.at.length;l++){let c=o.at[l],h=o.open&&!l,f=h?1:c.f;if(f<.05)continue;let u=9,d=-9,p=9,b=-9,m=9;for(let A of o.ex)Lt.copy(A).applyQuaternion(c.q).multiplyScalar(c.S),u=Math.min(u,Lt.x),d=Math.max(d,Lt.x),p=Math.min(p,Lt.z),b=Math.max(b,Lt.z),m=Math.min(m,Lt.y);let g=Math.max(0,c.p[1]+m),v=(d-u)/2,_=(b-p)/2,M=c.p[0]+(u+d)/2+(s?.03:.1+g*.22),S=c.p[2]+(p+b)/2-(s?.02:.06+g*.1),y=Math.max(v,_),x=Math.max(.001,c.p[1]),T=(s?.46*y*y/(y*y+x*x*.7):(h?.62:.5)/(1+g*.9))*f,C=y>1.5*Math.min(v,_)&&y>.16,w=_y.includes(o.id);if(C&&this.pick.length*2>e){let A=Math.min(v,_)+.05+g*.16,N=v>_?v*.62:0,L=v>_?0:_*.62;a(M,S,A*1.2+y*.22,T),a(M-N,S-L,A+y*.16,T*.7),a(M+N,S+L,A+y*.16,T*.7)}else a(M,S,Math.max(.12,y*.9+g*.16),T);w&&g<.06&&r.push([M-.03,S+.02,Math.max(.05,y*(o.I.f==="strings"&&o.id!=="harp"?.2:.45)),(h?.7:.45)*f*(s?.7:1)])}for(let o of r)a(...o);this.ter.u.uSn.value=e,this.cast&&this.sun()}sun(){let e=performance.now();if(this.house<.06&&e-(this.shT||0)<250){this.shLate=1;return}this.shT=e,this.shLate=0;let t=1e9,n=-1e9,s=1e9,r=-1e9,a=1e9,o=-1e9,l=0;for(let _ of this.pick){let M=_.line&&_.line.free&&this.mixT&&!_.open;if(_.inst.castShadow=!M,!M)for(let S=0;S<_.at.length;S++){let y=_.at[S];if(y.f<.05&&!(_.open&&!S))continue;l=1;let x=_.sz.length()/2*y.S+.06;Lt.set(...y.p);let T=Lt.dot(Qu),C=Lt.dot(om),w=Lt.dot(Er);t=Math.min(t,T-x),n=Math.max(n,T+x),s=Math.min(s,C-x),r=Math.max(r,C+x),a=Math.min(a,w-x),o=Math.max(o,w+x)}}let c=this.ter.u.uSK.value,h=this.key.shadow,f=h.camera;if(!l){c.x=0;return}let u=Math.max(n-t,r-s)>5?.5:.1,d=Math.ceil((n-t)/u)*u,p=Math.ceil((r-s)/u)*u,b=Math.round((t+n)/2/u*4)*u/4,m=Math.round((s+r)/2/u*4)*u/4,g=o-a+.4;this.key.target.position.copy(Qu).multiplyScalar(b).addScaledVector(om,m),this.key.position.copy(this.key.target.position).addScaledVector(Er,o+1),this.key.target.position.addScaledVector(Er,a),f.left=-d/2-u/2,f.right=d/2+u/2,f.bottom=-p/2-u/2,f.top=p/2+u/2,f.near=.5,f.far=g+1.4,f.updateProjectionMatrix();let v=Math.max(d,p)/h.mapSize.x;h.normalBias=v*1.6,h.bias=-v*.5/(f.far-f.near),c.set(1,1/(d+u),1/(p+u),1/(f.far-f.near)),this.r.shadowMap.needsUpdate=!0}setWaves(e){this.wv=e,this.rows={},$e.forEach((t,n)=>{let s=e&&e[t]||{h:[1,.5,.3,.2]};this.rows[t]=sm(this.ter.wave,n,s.h,s.p)})}liveWave(e,t){let n=this.rows&&this.rows[e];if(!n)return;let s=this.live[e];if(!t||!t.length){s&&(s.to=null);return}s||(s=this.live[e]={a:n.a.slice(),b:n.b.slice()});let r=0,a=0,o=0,l=0,c=0;for(let p=0;p<256;p++){let b=t[p],m=p*Math.PI/128;r=Math.max(r,Math.abs(b)),a+=b*Math.sin(m),o+=b*Math.cos(m),l+=b*Math.sin(2*m),c+=b*Math.cos(2*m)}if(!(r>1e-4))return;let h=-1e9,f=0;for(let p=0;p<256;p+=4){let b=0;for(let m=0;m<256;m+=4)b+=t[m+p&255]*s.a[m];b>h&&(h=b,f=p)}let u=p=>{let b=p*Math.PI/128;return a*Math.sin(b)+o*Math.cos(b)+l*Math.sin(2*b)+c*Math.cos(2*b)},d=1e-6;for(let p=0;p<256;p+=4)d=Math.max(d,Math.abs(u(p)));s.to=s.to||{a:new Float32Array(256),b:new Float32Array(256)};for(let p=0;p<256;p++){let b=p+f&255;s.to.a[p]=t[b]/r,s.to.b[p]=u(b)/d}this.mixLive(e)}mixLive(e){let t=this.live[e],n=t.to||this.rows[e],s=0;for(let r=0;r<256;r++){let a=n.a[r]-t.a[r];s=Math.max(s,Math.abs(a)),t.a[r]+=a*.3,t.b[r]+=(n.b[r]-t.b[r])*.3}t.up=1,!t.to&&s<.02&&(ac(this.ter.wave,$e.indexOf(e),n.a,n.b),delete this.live[e]),this.dirty=Math.max(this.dirty,1)}setGhost(e,t,n=0,s=.9){let r=this.ghost;r.vT=e,t&&(r.id=t),(e>0||r.v<.02)&&(r.x=n,r.z=s),this.dirty=2}frameBox(e,t,n,{fx:s=1,fy:r=1,az:a=0,el:o=8,now:l=!1,depth:c=0}={}){let h=Math.tan(this.cam.fov*mt/2),f=this.w/this.h,u=Math.max(e/(2*h*f*s),t/(2*h*r))+c;return this.go({az:a,el:o,dist:u/this.fit(),tgt:n},l),u}frameClose({fx:e=1,fy:t=1,az:n,el:s,k:r=1.06,now:a}={}){let o=this.close&&this.close.id,l=o&&this.items[o];if(!l)return;s==null&&(s=l.I.cel||10);let c=l.line,h=l.at[0],f=c?Ha(c.r):Tr.setFromEuler(cc.set(l.I.r[0]*mt,h.ry,l.I.r[2]*mt)).clone(),u=c?[c.x,c.y,c.z]:[h.x,this.seatY(l),h.z],d=n??(l.I.caz||-14),p=this.fitBox(this.close.ready&&this.close.ex||l.ex,f,c?c.s:l.s,d*mt,s*mt,e,t);this.go({az:d,el:s,dist:p.d*r,tgt:[u[0]+p.o.x,u[1]+p.o.y,u[2]+p.o.z]},a)}setLevel(e,t){this.levelT[e]=t,this.dirty=2}setLevels(e){let t=0;$e.forEach(n=>{let s=e[n]||0;s!==this.levelT[n]&&(this.levelT[n]=s,t=1)}),t&&(this.dirty=2)}setReal(e,t,n){this.realT[e]=t,n&&(this.real[e]=t),this.dirty=2}setHouse(e){this.houseT=e,this.dirty=2}setShow(e,t){this.showT[e]=t,this.dirty=2}go({az:e,el:t,dist:n,tgt:s},r,a){let o=this.goal;if(this.lensT=1,r&&(this.lens=1),!a)for(let l of this.pick)for(let c of l.at)c.mT=0;e!=null&&(o.az=e*mt),t!=null&&(o.el=t*mt),n!=null&&(o.dist=n),s&&o.tgt.set(...s),this.drag={az:0,el:0,z:1},r&&(Object.assign(this.view,{az:o.az,el:o.el,dist:o.dist}),this.view.tgt.copy(o.tgt)),this.dirty=2}setWash(e){document.body.toggleAttribute("data-wash",!!e),!(!e&&!this.washT)&&(this.wash=this.wash||[1,1,1],this.lit2=this.lit2||this.lit.clone(),this.washT=e?e.map(t=>.16+.84*t):[1,1,1],this.dirty=2)}far(e,t,n){let s=this.items[e],r=1e9;if(s)for(let a of s.at){if(!a.p)continue;let o=this.project(Ga.set(...a.p));o.z<1&&(r=Math.min(r,Math.hypot(o.x-t,o.y-n)))}return r}setVeil(e){return this.vlT=e?1:0,this.dirty=2,!this.flat}setOffset(e,t){this.offT={x:e,y:t},this.dirty=2}fit(){let e=this.w/this.h;return e<1?Math.min(2.1,1.15/e):e<1.35?1.35/e:1}async openClose(e){if(this.close&&this.close.id===e)return this.close;this.closeClose();let t=this.close={id:e,t:0},n;try{for(let v=0;!this.items[e];v++){if(v>250||this.missing.includes(e))throw new Error("stage "+e);if(await lc(100),this.close!==t)return null}this.lean(t),n=await this.geo(e,0)}catch(v){throw this.close===t&&(this.close=null),v}if(this.close!==t){for(let v in n)n[v].dispose();return null}let s=this.items[e],r=s.I.f==="strings",a=Object.keys(n).some(v=>/V$/.test(v)),o=Object.keys(n).filter(v=>!/^M:bow/.test(v)).map(v=>n[v]),l=wr({close:!0}),c=new Qt,h=new fn,f=new fn,u={},d=[l];o.forEach(v=>c.union(new Qt().setFromBufferAttribute(v.attributes.position)));let p=c.min,b=c.max,m=s.c;this.origin(e,c,l),l.userData.u.uReal.value=this.real[e];for(let v in n){let _=l;if(/V$/.test(v)){_=wr({close:!0,vib:!0});let S=new Qt().setFromBufferAttribute(n[v].attributes.position),y=S.getSize(new at),x=S.getCenter(new at),T=Math.min(y.x,y.y,y.z)<.3*Math.max(y.x,y.y,y.z)&&s.I.f==="perc";_.userData.u.uVb.value.set(x.x,x.y,x.z,Math.max(y.x,y.y,y.z)/2),_.userData.u.uVt.value=T?2:r?1:3,d.push(_)}else/^M:bow/.test(v)&&(_=wr({close:!0}),_.userData.u.uShow.value=0,t.bow=_,d.push(_));_.userData.u.uO=l.userData.u.uO;let M=new Tt(n[v],_);M.frustumCulled=!1,M.castShadow=M.receiveShadow=this.cast,M.visible=_!==t.bow,u[v]=M,f.add(M)}f.position.copy(m).multiplyScalar(-1),h.add(f),this.scene.add(h);let g=this.meta[e].air&&this.meta[e].air[0];return g&&(s.I.f==="brass"||s.I.f==="wood")&&l.userData.u.uLip.value.set(...g[0],s.I.f==="brass"?.05:e==="clarinet"?.06:.028),Object.assign(t,{grp:h,inner:f,m:l,mats:d,parts:u,c:m,mn:p,mx:b,hasV:a,ex:this.reach(e,lm(o,m)),rad:b.clone().sub(p).length()/2,ready:!0,air:null}),this.moving=1,this.dirty=2,this.dispatchEvent(new CustomEvent("close-ready",{detail:e})),t}reach(e,t){let n=e==="trombone"&&this.meta[e].mv.slide;if(!n)return t;let s=Math.min(...t.map(r=>r.x));return t.concat(t.filter(r=>r.x<s+.08).map(r=>r.clone().addScaledVector(new at(...n.axis),n.dist*.6)))}lean(e){let t=this.items[e.id],n=rm[e.id];if(!n||!t.line||this.flat)return;e.L0=t.line;let s=[n[0],n[1],this.w<this.h?n[3]:n[2]],r=Ha(s),a=0;for(let o of t.ex)a=Math.min(a,Lt.copy(o).applyQuaternion(r).y);this.put(t,{...t.line,r:s,y:.1-a*t.line.s})}airPath(e){let t=this.close;if(!t||!t.ready)return!1;t.air&&(t.inner.remove(t.air),t.air.geometry.dispose(),t.air.material.dispose(),t.air=null);let n=this.meta[t.id].air;if(!e||!n.length)return t.mats.forEach(o=>{o.userData.u.uXray.value=0}),this.dirty=2,!1;let s=n.map(o=>{let l=new cr(o.map(h=>new at(...h)),!1,"centripetal"),c=new ba(l,Math.min(700,o.length*8),Math.max(.0035,t.rad*.014),8);return c.userData.len=l.getLength(),c}),r={uT:{value:0},uC:{value:hm[rt[t.id].f].clone()},uLen:{value:s[0].userData.len}},a=new rn({transparent:!0,depthTest:!1,uniforms:r,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uLen; uniform vec3 uC; varying vec2 vU; void main(){ float s = fract(vU.x * uLen * 7. - uT * 1.6); float a = smoothstep(0., .55, s) * (1. - smoothstep(.86, 1., s)); float grow = step(vU.x, uT * .55); gl_FragColor = vec4(mix(uC, uC * .18, a * .85), (.5 + .5 * a) * grow); }"});return t.air=new Tt(gu(s),a),t.air.renderOrder=5,t.air.userData.t0=this.t,t.inner.add(t.air),t.mats.forEach(o=>{o.userData.u.uXray.value=1}),this.dirty=2,!0}showVib(e){let t=this.close;t&&t.ready&&(t.vib=!!e,this.dirty=2)}movable(){let e=this.close;return e&&e.ready?Object.keys(this.meta[e.id].mv).filter(t=>t!=="bow"||e.parts["M:bow"]):[]}closeClose(){let e=this.close;if(this.demoAll=!1,!!e){if(this.close=null,e.L0){let t=this.items[e.id];t.line&&this.put(t,e.L0)}if(e.grp){this.scene.remove(e.grp);for(let t in e.parts)e.parts[t].geometry.dispose();e.mats.forEach(t=>t.dispose()),e.air&&(e.air.geometry.dispose(),e.air.material.dispose())}this.moving=1,this.dirty=2}}project(e){let t=e.clone().project(this.cam);return{x:(t.x*.5+.5)*this.w,y:(-t.y*.5+.5)*this.h,z:t.z}}anchor(e,t=0){let n=this.items[e];if(!n)return null;let s=n.at[Math.min(t,n.at.length-1)];return this.project(new at(s.p[0],s.p[1],s.p[2]))}hot(e){let t=this.close;return!t||!t.ready?null:(t.inner.updateWorldMatrix(!0,!1),this.project(t.inner.localToWorld(new at(...e))))}rect(e,t=0){let n=this.items[e];if(!n)return null;let s=n.at[Math.min(t,n.at.length-1)],r=this.close,a=!t&&r&&r.ready&&r.id===e?r.ex:n.ex,o=1e9,l=-1e9,c=1e9,h=-1e9,f=1;for(let u of a){let d=this.project(Ga.copy(u).applyQuaternion(s.q).multiplyScalar(s.S).add(Lt.set(...s.p)));d.z>1||(f=Math.min(f,d.z),o=Math.min(o,d.x),l=Math.max(l,d.x),c=Math.min(c,d.y),h=Math.max(h,d.y))}return l>o?{l:o,t:c,r:l,b:h,z:f}:null}foot(e){let t=this.items[e];if(!t)return null;let n=t.line;if(n&&this.mixT&&n.free==null)return this.project(Ga.set(n.x,-.03,n.z+.12));let s=this.rect(e,this.foc&&this.foc.id===e?this.foc.k:0);return s&&{x:(s.l+s.r)/2,y:s.b+2,z:s.z}}closeReady(e){let t=this.close;return!!(t&&t.ready&&t.id===e)}get failed(){return new Set(this.missing)}closeBox(){let e=this.close;return e&&e.ready?this.rect(e.id):null}bindInput(){let e=this.canvas,t=new Map,n=0,s=0;this.drag={az:0,el:0,z:1},e.style.touchAction="none",e.addEventListener("pointerdown",a=>{t.set(a.pointerId,[a.clientX,a.clientY]),e.setPointerCapture(a.pointerId),n=0,s=0,this.aim&&this.aim(a.clientX,a.clientY)}),e.addEventListener("pointermove",a=>{let o=t.get(a.pointerId);if(!o)return;let l=a.clientX-o[0],c=a.clientY-o[1];if(t.set(a.pointerId,[a.clientX,a.clientY]),n+=Math.abs(l)+Math.abs(c),t.size===1)this.aim?this.aim(a.clientX,a.clientY):this.turn(l,c);else if(t.size===2){let[h,f]=[...t.values()],u=Math.hypot(h[0]-f[0],h[1]-f[1]);s&&this.zoom(s/u),s=u}});let r=a=>{if(t.delete(a.pointerId)){if(this.aim&&!t.size){this.aim(null);return}if(a.type==="pointerup"&&n<9&&!t.size){let o=this.hit(a.clientX,a.clientY);this.dispatchEvent(new CustomEvent("tap",{detail:{id:o,x:a.clientX,y:a.clientY}}))}}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(a.deltaY*.0012))},{passive:!1})}turn(e,t){let n=this.close,s=n?9:.62,r=this.drag;r.az=Math.max(-s,Math.min(s,r.az-e*(n?.009:.0034))),r.el=Math.max(n?-1.1:-.24,Math.min(n?1.1:.75,r.el+t*(n?.008:.0034))),this.dirty=2}zoom(e){let t=this.drag;t.z=Math.max(this.close?.38:.5,Math.min(1.35,t.z*e)),this.dirty=2}hit(e,t){let n=this.canvas.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=null,o=1e9,l=this.cam.position;for(let c of this.pick)if(!(this.show[c.id]<.5||this.only&&!this.only.includes(c.id)))for(let h of c.at){if(h.f<.3||c.line&&this.mixT&&h!==c.at[0])continue;let f=new at(...h.p),u=this.project(f),d=f.distanceTo(l);if(u.z>1||d<.4)continue;let p=this.h/(2*Math.tan(this.cam.fov*mt/2))/d,b=Math.max(26,Math.max(c.line?c.line.w*.55:0,c.sz.x*.5*h.S)*p),m=Math.max(26,(c.line?c.line.h*.55:c.sz.y*.5*h.S)*p),g=Math.hypot((u.x-s)/b,(u.y-r)/m);if(g<1.12){let v=g+d*.012;v<o&&(o=v,a=c.id)}}return a}drawFlat(){let e=this.house,t=this.h*this.lens/(2*Math.tan(this.cam.fov*mt/2)),n=new at,s=0;this.fl.style.background=`rgb(${this.scene.background.getStyle().match(/[\d.]+/g).slice(0,3).join()})`;{let r=this.ghost;this.fg||(this.fg=document.createElement("div"),this.fg.style.zIndex=0,this.fl.append(this.fg));let a=this.project(n.set(r.x,.5,r.z)),o=Math.min(this.w,this.h)*1.5,l=this.fg.style;l.width=l.height=`${o}px`,l.transform=`translate3d(${(a.x-o/2).toFixed(1)}px,${(a.y-o/2).toFixed(1)}px,0)`,l.background="radial-gradient(closest-side, rgba(255,255,255,.62), rgba(255,255,255,.2) 46%, transparent)",l.opacity=(Math.min(1,r.v)*(1-e*.8)).toFixed(3)}for(let r of this.ids||[]){let a=this.items[r];if(!a)continue;let o=this.tint(r),l=this.level[r],c=a.sz.length()/2;for(let h of a.at){let f=this.fi[s];if(f||(f=this.fi[s]={b:document.createElement("div"),i:new Image},f.i.alt="",f.b.append(f.i),this.fl.append(f.b)),s++,f.id!==r&&(f.id=r,f.i.src=`${this.base}p/${r}.webp`),!h.p||h.f<.06){f.b.style.display="none";continue}n.set(...h.p);let u=n.distanceTo(this.cam.position),d=this.project(n),p=2*c*h.S*t/u;if(d.z>1){f.b.style.display="none";continue}let b=f.b.style;b.display="",b.width=b.height=`${p.toFixed(1)}px`,b.opacity=h.f.toFixed(2),b.zIndex=Math.round(2e3-u*40),b.transform=`translate3d(${(d.x-p/2).toFixed(1)}px,${(d.y-p/2).toFixed(1)}px,0)`,b.backgroundImage=l>.02?`radial-gradient(closest-side, rgba(${o.map(m=>Math.round(Math.min(1,m)*255)).join()},${Math.min(.85,l).toFixed(2)}), transparent)`:"",f.i.style.filter=`${this.real[r]>.5?"":"grayscale(1) contrast(.75) "}brightness(${((this.real[r]>.5?1:1.5)*(.34+.66*e+l*.6)).toFixed(2)})`}}for(;s<this.fi.length;s++)this.fi[s].b.style.display="none"}tint(e,t=[]){let n=oc(e),s=Yu(rt[e].f),r=this.grp;for(let a=0;a<3;a++)t[a]=n[a]+(s[a]-n[a])*r;if(this.pure>0){let a=(t[0]+t[1]+t[2])/3;for(let o=0;o<3;o++)t[o]+=(a-t[o])*this.pure}return t}frame(e){let t=e-this.last,n=Math.min(.05,t/1e3);if(this.last=e,this.guard&&this.drew){let w=this.weary||0;this.weary=t>180?w+Math.min(t,900):Math.max(0,w-t*2),this.weary>2400&&(this.guard=!1,this.dispatchEvent(new CustomEvent("heavy",{detail:t>350})))}if(this.drew=!1,document.hidden||!this.w||this.gone)return;let s=0,r=(w,A,N,L)=>{let O=w[N],z=A[N];Math.abs(O-z)>.0015?(w[N]=Yt(O,z,L,n),s=1):O!==z&&(w[N]=z,s=1)};if($e.forEach(w=>{r(this.level,this.levelT,w,this.levelT[w]>this.level[w]?9:3.2),Math.abs(this.real[w]-this.realT[w])>.001&&(this.real[w]+=Math.sign(this.realT[w]-this.real[w])*Math.min(n/1.5,Math.abs(this.realT[w]-this.real[w])),s=1),this.show[w]!==this.showT[w]&&(this.show[w]+=Math.sign(this.showT[w]-this.show[w])*Math.min(n/.26,Math.abs(this.showT[w]-this.show[w])),s=1,this.moving=1),this.level[w]>.01&&(s=1)}),Math.abs(this.mix-this.mixT)>8e-4)this.mix=this.still?this.mixT:Yt(this.mix,this.mixT,3.4,n),s=1,this.moving=1;else if(this.mix!==this.mixT&&(this.mix=this.mixT,s=1,this.moving=1,!this.mixT))for(let w in this.items)this.items[w].line=this.items[w].lc=null;for(let w of this.pick)for(let A of w.at)(A.m||0)!==(A.mT||0)&&(A.m=(A.m||0)+Math.sign(A.mT-(A.m||0))*Math.min(n/.3,Math.abs(A.mT-(A.m||0))),s=1,this.moving=1);for(let w of this.pick){let A=w.line,N=w.lc;if(!A||!N)continue;let L=Ha(A.r,am);if(Math.abs(A.x-N.x)+Math.abs(A.y-N.y)+Math.abs(A.z-N.z)+Math.abs(A.s-N.s)+1-Math.abs(L.dot(N.q))<4e-4)continue;let O=this.still?1:1-Math.exp(-5.2*n);N.x+=(A.x-N.x)*O,N.y+=(A.y-N.y)*O,N.z+=(A.z-N.z)*O,N.s+=(A.s-N.s)*O,N.q.slerp(L,O),s=1,this.moving=1}let a=this.view,o=this.goal,l=this.still?60:2.6,c=this.drag,h=o.az+c.az,f=Math.max(-.35,Math.min(1.45,o.el+c.el)),u=o.dist*c.z*(this.close?1:this.fit()),d=[a.az,a.el,a.dist,a.tgt.x,a.tgt.y,a.tgt.z];a.az=Yt(a.az,h,c.az||c.el?9:l,n),a.el=Yt(a.el,f,c.az||c.el?9:l,n),a.dist=Yt(a.dist,u,l*1.1,n),a.tgt.lerp(o.tgt,1-Math.exp(-l*n)),this.off.x=Yt(this.off.x,this.offT.x,this.still?60:4,n),this.off.y=Yt(this.off.y,this.offT.y,this.still?60:4,n),Math.abs(this.lens-this.lensT)>8e-4?(this.lens=Yt(this.lens,this.lensT,l*1.1,n),s=1):this.lens=this.lensT,this.cam.zoom=this.lens,([a.az,a.el,a.dist,a.tgt.x,a.tgt.y,a.tgt.z].some((w,A)=>Math.abs(w-d[A])>2e-4)||Math.abs(this.off.x-this.offT.x)+Math.abs(this.off.y-this.offT.y)>.001)&&(s=1),Math.abs(this.house-this.houseT)>.002?(this.house=Yt(this.house,this.houseT,this.houseT<this.house?5.5:2.4,n),s=1):this.house=this.houseT,this.arrived=Math.abs(a.dist-u)<u*.03&&Math.abs(a.az-h)<.035&&Math.abs(a.el-f)<.035&&a.tgt.distanceTo(o.tgt)<u*.03;{let w=this.ghost;Math.abs(w.v-w.vT)>.002?(w.v=Yt(w.v,w.vT,w.vT>w.v?9:3.2,n),s=1):w.v=w.vT,w.v>.01&&(s=1)}for(let w in this.live){let A=this.live[w];(A.up||!A.to)&&(s=1)}if(this.shLate&&(s=1,e-this.shT>250&&(this.shDirty=1)),s&&(this.dirty=2),this.dirty<=0)return;if(this.dirty--,this.still||(this.t+=n),e-(this.lvT||0)>50){this.lvT=e;for(let w in this.live){let A=this.live[w];A.to?A.up&&ac(this.ter.wave,$e.indexOf(w),A.a,A.b):this.mixLive(w),A&&(A.up=0)}}let p=Math.cos(a.el);this.cam.position.set(a.tgt.x+Math.sin(a.az)*p*a.dist,Math.max(.06,a.tgt.y+Math.sin(a.el)*a.dist),a.tgt.z+Math.cos(a.az)*p*a.dist),this.cam.lookAt(a.tgt),this.off.x||this.off.y?this.cam.setViewOffset(this.w,this.h,-this.off.x*this.w/2,this.off.y*this.h/2,this.w,this.h):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let b=this.house,m=this.ter.u;if(this.washT){let w=this.wash,A=0;for(let N=0;N<3;N++)w[N]=Yt(w[N],this.washT[N],3.4,n),A=Math.max(A,Math.abs(w[N]-this.washT[N]));A>.003&&(this.dirty=2),this.lit2.copy(this.lit).multiply(wy.setRGB(...w)),A<=.003&&this.washT.every(N=>N===1)&&(this.washT=null)}this.scene.background.copy(this.dim).lerp(this.washT?this.lit2:this.lit,b),this.pure>.004&&b>.5&&!this.washT&&this.scene.background.lerp(Ey,this.pure*.92*(b*2-1)),this.sky(),m.uBg.value.copy(this.scene.background),m.uHouse.value=.034+.966*b,m.uT.value=this.t;{let w=this.r.getPixelRatio(),A=w*this.w,N=this.vlT||0;this.vl=this.still?N:Yt(this.vl||0,N,5,n),Math.abs(this.vl-N)<.004?this.vl=N:this.dirty=2,m.uVeil.value.set((.31-.07*b)*A,(.5-.04*b)*A,.92*this.vl,.86*(1-b)),m.uVh.value=128*w}m.uEye.value.copy(this.cam.position),m.uMid.value.set(a.tgt.x,a.tgt.z,Math.max(.1,Math.min(.36,a.dist*.026))),this.cast&&(m.uSM.value=this.key.shadow.map?this.key.shadow.map.depthTexture:null);let g=$e.filter(w=>this.level[w]>.01&&this.items[w]).sort((w,A)=>this.level[A]-this.level[w]),v=[],_=w=>{let A=0,N=0,L=0;for(let O of w){let z=this.items[O],j=z.line?1:z.at.length;for(let $=0;$<j;$++)A+=z.at[$].p[0],N+=z.at[$].p[2],L++}return[A/L,N/L]};if(g.length<=5)v=g.map(w=>{let A=_([w]);return{x:A[0],z:A[1],a:this.level[w],id:w}});else{let w={};g.forEach(A=>{(w[rt[A].f]=w[rt[A].f]||[]).push(A)});for(let A in w){let N=_(w[A]);v.push({x:N[0]*.8,z:N[1]*.72-.4,a:Math.min(1,this.level[w[A][0]]*.75+w[A].reduce((L,O)=>L+this.level[O],0)/w[A].length*.4),id:w[A][0],c:Yu(A)})}if(v.length===4){let A=v.reduce((N,L)=>N+L.a,0)/4;v.forEach(N=>{N.a=N.a*.3+A*.7})}}{let w=new Set(g.map(A=>rt[A].f)).size===4&&g.length>3?1:0;this.pure=Yt(this.pure||0,w,3,n),Math.abs(this.pure-w)>.01?this.dirty=2:this.pure=w}this.grouped=g.length>5,this.grp=Yt(this.grp,g.length>5?1:0,4,n);let M=g.length<=5?0:v.length>3?1:.55;m.uReach.value=Yt(m.uReach.value,M,2.2,n);let S=v.reduce((w,A)=>w+A.a,0),y=(1.5-.75*b)/(1+(Math.sqrt(Math.max(1,S*.8))-1)*(1-m.uReach.value)),x=this.ghost;x.v>.01&&v.unshift({x:x.x,z:x.z,a:x.v,id:x.id,c:[.27,.27,.28]});for(let w=0;w<this.ter.N;w++){let A=v[w],N=m.uP.value[w],L=m.uC.value[w];if(!A){N.z=0;continue}let O=A.c||oc(A.id);N.set(A.x,A.z,A.a*y,$e.indexOf(A.id)),L.set(O[0],O[1],O[2],.8)}let T=(1-b)*Math.max(0,1-$e.reduce((w,A)=>w+this.level[A],0)*1.6-x.v*.7);for(let w of this.pick){let A=w.id,N=this.tint(A,this.tc=this.tc||[]),L=this.level[A]*(1.9-1.1*b),O=!!(this.close&&this.close.ready&&this.close.id===A);for(let z=0;z<w.at.length;z++){let j=w.at[z].p,$=x.v>.01?x.v*.2*(1-b)/(1+((j[0]-x.x)**2+(j[2]-x.z)**2)*.1):0,ne=$+(w.line?.014:.007)*(1-b)+T*(w.line?.08:.095),D=N[0]*L+ne,F=N[1]*L+ne,B=N[2]*L+ne;if(!this.grouped)for(let q of v){if(q.c||q.id===A)continue;let P=q.a*.34*(1-.8*b)/(1+((j[0]-q.x)**2+(j[2]-q.z)**2)*.9),G=oc(q.id);D+=G[0]*P,F+=G[1]*P,B+=G[2]*P}w.ia.setXYZW(z,D,F,B,this.real[A])}w.ia.needsUpdate=!0,w.inst.material.userData.u.uHouse.value=b,(L>.01&&!this.still||this.moving||w.op!==O)&&(w.op=O,this.pose(w,this.t),this.shDirty=1)}this.moving=0,this.shDirty&&(this.packShadows(),this.shDirty=0);let C=this.close;if(C&&C.ready){let w=this.items[C.id],A=w.at[0],N=this.level[C.id],L=N*(1.7-1.1*b),O=this.tint(C.id,[]),z=vy[w.I.f],j=this.demoAll||N>.05;C.grp.position.set(...A.p),C.grp.scale.setScalar(A.S),C.grp.quaternion.copy(A.q),C.vibA=Yt(C.vibA||0,C.vib||N>.05?1:0,6,n),C.pu=Yt(C.pu||0,C.vib?1:0,7,n),(C.vibA>.01||C.pu>.01)&&(this.dirty=2);let $=C.pu*(this.still?.8:.52+.4*Math.sin(this.t*6.4));if(C.mats.forEach(D=>{let F=D.userData.u;F.uGlow.value.setRGB(O[0]*L,O[1]*L,O[2]*L),F.uReal.value=this.real[C.id],F.uHouse.value=b,F.uPulse.value.set(z.r,z.g,z.b,D===C.bow||C.hasV&&!F.uVa&&w.I.f!=="strings"&&C.id!=="xylophone"&&C.id!=="clarinet"?0:$),F.uVa&&(F.uVa.value=this.still?0:C.vibA*(.35+N)*(C.id==="harp"?.25:1),F.uVs.value=Math.sin(this.t*34))}),C.bow){let D=this.r.getPixelRatio()*this.w,F=this.off.x>.1;C.bow.userData.u.uEdge.value.set(F?(this.off.x-.05)*D:0,F?(this.off.x+.05)*D:0);let B=C.bow.userData.u.uShow,q=j?1:0;if(B.value!==q){B.value=this.still?q:Yt(B.value,q,7,n),Math.abs(B.value-q)<.01&&(B.value=q),this.dirty=2;for(let P in C.parts)/^M:bow/.test(P)&&(C.parts[P].visible=B.value>.01);this.cast&&(this.r.shadowMap.needsUpdate=!0)}}let ne=this.meta[C.id].mv;for(let D in ne){let F=ne[D],B=this.demoAll||C.demo===D||!C.demo&&N>.05,q=B?this.still?.5:.5-.5*Math.cos(this.t*(D==="bow"?this.demoAll?1.9:3.4:C.demo||this.demoAll?2.2:5.5)+D.length*1.7+D.charCodeAt(D.length-1)%7):0;C.mv=C.mv||{};let P=C.mv[D]=Yt(C.mv[D]||0,q,12,n);Math.abs(P)>.002&&(this.dirty=2,this.cast&&(this.r.shadowMap.needsUpdate=!0));for(let G of["M:"+D,"M:"+D+":V"]){let Q=C.parts[G];if(!Q)continue;let J=Ga.set(...F.axis);if(F.angle){let se=new ze().makeRotationAxis(J.normalize(),F.angle*P*(Math.abs(F.angle)>3.2?mt:1)),U=new at(...F.pivot||[0,0,0]);Q.matrixAutoUpdate=!1,Q.matrix.makeTranslation(U.x,U.y,U.z).multiply(se).multiply(new ze().makeTranslation(-U.x,-U.y,-U.z))}else Q.position.copy(J).multiplyScalar(F.dist*P)}}C.air&&(C.air.material.uniforms.uT.value=this.still?9:this.t-C.air.userData.t0,this.dirty=2)}this.flat?this.drawFlat():this.r.render(this.scene,this.cam),this.drew=!0,this.dispatchEvent(new Event("drawn")),s&&n>.034?++this.slow>50&&this.scale>.62&&(this.scale-=.13,this.slow=0,this.resize()):this.slow>0&&(this.slow-=.5)}};var um={piccolo:"z9",flute:"p8",oboe:"c5",clarinet:"t4",bassoon:"f8",violin:"n5",viola:"f7",cello:"w9",bass:"b5",harp:"m6",horn:"v5",trumpet:"c3",trombone:"r9",tuba:"h7",timpani:"b6",bassdrum:"c7",cymbals:"d7",tambourine:"r5",triangle:"k8",snare:"n8",woodblock:"c9",xylophone:"f1",castanets:"t5",tamtam:"j5",whip:"v6"},vi={piccolo:3,flute:7,oboe:4,clarinet:6,bassoon:7,violin:8,viola:6,cello:7,bass:6,harp:7,horn:7,trumpet:7,trombone:2,tuba:3,timpani:4,bassdrum:3,cymbals:3,tambourine:3,triangle:3,snare:3,woodblock:3,xylophone:5,castanets:3,tamtam:3,whip:3},Va={flute:7,oboe:4,clarinet:6,bassoon:7,violin:8,viola:6,cello:7,harp:7,horn:7,trumpet:7,trombone:2,tuba:3,bass:1,timpani:1},Rr={piccolo:{h:[1,.112,.139,.012,.004,.001,0,0,0,0,0,0],p:[0,.03,2.47,5.74,.41,3.44,2.39,3.61,2.09,3.12,4.98,2.84]},flute:{h:[1,.279,.841,.142,.079,.018,.024,.007,.004,.004,.001,.001],p:[0,2.81,4.03,.33,4.77,.35,.95,1.15,4.11,1.17,2.47,6.18]},oboe:{h:[.167,.407,1,.041,.01,.027,.015,.008,.02,.016,.004,.002],p:[0,.16,3.17,.55,5.29,4.11,3.6,2.67,2.77,3.14,4.67,3.01]},clarinet:{h:[1,.016,.655,.01,.716,.143,.294,.055,.086,.109,.065,.02],p:[0,5.32,1.4,.81,5.47,4.84,2.74,5.32,.7,5.04,3.85,5.56]},bassoon:{h:[.294,.477,1,.747,.485,.129,.207,.123,.208,.077,.016,.019],p:[0,2.74,2.85,6.19,4.93,3.81,.51,3.87,.42,4.54,5.36,6.02]},violin:{h:[1,.309,.19,.234,.202,.098,.08,.16,.056,.04,.03,.011],p:[0,3.32,3.89,4.85,3.14,.49,5.52,5.31,5.22,.84,6.19,1.62]},viola:{h:[.936,1,.372,.411,.188,.222,.085,.357,.143,.055,.112,.061],p:[0,4.95,.12,5.48,.27,5.85,1.81,2.42,1.45,4.28,1.35,.36]},cello:{h:[1,.13,.427,.111,.075,.069,.093,.06,.053,.055,.03,.022],p:[0,2.76,6.16,1.67,1.98,5.33,2.92,4.92,4.91,1.73,3.26,5.68]},bass:{h:[1,.068,.062,.063,.211,.1,.006,.03,.06,.057,.015,.032],p:[0,5.51,2.43,.47,3.39,3.14,5.71,6.24,3.76,5.94,3.28,.84]},harp:{h:[1,.08,.492,.053,.041,.018,.028,.006,.001,.001,0,0],p:[0,5.88,6.08,3.04,2.43,4.95,1.08,.23,2.22,1.58,4.35,2.79]},horn:{h:[.317,1,.039,.089,.047,.026,.011,.011,.004,.001,.004,.002],p:[0,3.98,.3,4,4.65,.93,5.9,4.05,5.43,3.39,4.7,1.42]},trumpet:{h:[.21,.833,.554,1,.168,.691,.506,.163,.058,.054,.027,.033],p:[0,3.14,2.55,1.02,5.21,3.49,2.86,1.61,4.98,4.93,6.1,2.45]},trombone:{h:[.294,1,.231,.824,.322,.976,.322,.695,.108,.44,.075,.141],p:[0,6.24,3.8,.16,.38,.18,5.45,5.35,5.12,3.54,.68,3.73]},tuba:{h:[.545,.553,1,.278,.334,.519,.296,.375,.199,.142,.074,.06],p:[0,2.45,1.3,3.43,4.2,5.29,6.03,5.2,5.44,5.34,1.06,1.18]},timpani:{h:[.011,.012,.012,.052,.012,1,.57,.127,.146,.247,.04,.057,.042,.204,.048,.05,.01,.116,.107,.104,.088,.079,.058,.028],p:[6.24,4.27,1.33,3.71,4.91,4.67,5.79,5.03,4.62,2.16,.22,5.63,2.7,5.26,4.72,5.68,.2,1.9,1.8,1.29,2.44,4.28,1.95,2.17],n:0},bassdrum:{h:[.147,.519,1,.303,.156,.097,.066,.095,.09,.028,.165,.087,.044,.034,.111,.045,.078,.058,.113,.043,.051,.045,.061,.013],p:[5.18,4.84,6.1,3.58,2.5,1.92,4.6,2.88,5.76,5.53,5.87,.86,5.84,1.96,.97,2.55,1.94,.38,6.23,4.37,5.03,2.56,5.76,4.64],n:1},cymbals:{h:[.596,.296,.435,.392,.898,1,.407,.036,.188,.368,.179,.109,.058,.172,.144,.179,.225,.056,.127,.114,.392,.193,.11,.08],p:[.49,.39,1.18,4.87,1.06,4.08,.15,4.26,2.79,2.24,1.22,2.58,3.83,5.15,6.17,.56,4.53,4.31,4.29,4.35,3.18,3.16,4.06,4.59],n:1},tambourine:{h:[0,.001,.002,.004,.012,.037,.018,.015,.087,.169,.133,.109,.17,.238,.318,.236,.25,.444,.346,.435,.612,.184,.507,1],p:[1.85,.32,.67,1.97,.5,.86,2.37,3.3,4.6,4.42,5.16,3.05,1.85,1.33,6.1,4.84,5.44,3.78,5.16,1.02,4.58,1.8,3.62,5.56],n:1},triangle:{h:[.005,.009,.016,.015,.078,.033,.044,.17,.034,.064,.043,.015,.051,.031,.079,.304,.573,.064,.054,.071,.105,.172,.393,1],p:[4.95,5.6,5.69,5.5,5.67,5.27,.77,3.61,5.13,2.02,2.78,2.83,3.36,4.18,5.64,6.1,5.77,4.82,3.88,3.53,4.29,3.78,4.05,3.98],n:1},snare:{h:[.012,.014,.166,.105,1,.047,.08,.366,.674,.319,.442,.061,.244,.116,.113,.078,.296,.137,.162,.141,.176,.135,.208,.082],p:[4.69,.56,1.49,4.03,5.61,5.01,1.76,5.64,5.05,.38,1.89,1.94,6.03,4.95,.23,4.45,.23,5.19,4.66,5.8,4.3,3.62,2.62,2.49],n:1},woodblock:{h:[.005,.005,.021,.183,.295,.437,.356,.264,.412,1,.401,.064,.058,.199,.279,.146,.029,.025,.023,.022,.026,.029,.056,.054],p:[2.64,.69,2.08,4.88,5.59,.41,2.12,3.75,5.96,.63,1.63,3.95,5.75,2.16,2.25,2.52,4.28,1.22,3.51,2.97,5.14,.79,.47,.37],n:1},xylophone:{h:[1,.012,.157,.005,.059,.585,.028,0,0,.013,.004,0],p:[0,4.87,3.71,5.25,2.86,4.55,.73,5.71,5.38,.5,1.33,4.31]},castanets:{h:[.007,.012,.017,.099,.207,.386,.289,.084,.192,.959,.239,.437,.405,.443,.723,.329,.727,.825,.824,.833,.368,.722,.989,1],p:[1.17,.68,1.3,5.14,5.53,6.04,1.1,.89,4.53,6.24,5.55,5.86,6.24,1.96,2.58,1.81,3.45,4.92,.37,1.18,5.63,1.68,4.55,4.77],n:1},tamtam:{h:[.008,.027,.178,.117,.189,.949,.387,1,.988,.518,.493,.342,.238,.306,.151,.158,.069,.142,.043,.144,.075,.036,.232,.081],p:[.87,1.59,3.13,3.08,1.17,3.41,1.9,1.56,2.02,2.39,2.76,2.52,5.8,4.96,5.73,3.5,2.94,3.27,4.72,5.98,1.36,4.02,.51,1.81],n:1},whip:{h:[.004,.01,.025,.06,.117,.14,.024,.203,.066,.169,.095,.309,.086,.379,.121,.26,.346,.011,.377,.594,.244,.488,1,.245],p:[1.82,2.47,.52,3.8,5.55,2.67,.81,3.63,.37,4.97,4,1.08,6.01,3.21,4.88,4.5,1.29,1.96,5.04,1.31,.63,4.52,2.2,.86],n:1}},fm=[[0,4,62],[4,4,65],[8,4,69],[12,2,74],[14,1,76],[15,1,77],[16,1,79],[17,1,77],[18,1,76],[19,1,74],[20,4,73],[24,2,81],[26,1,74],[27,1,77],[28,1,81],[29,1,77],[30,2,74],[32,4,82],[36,2,79],[38,1,72],[39,1,76],[40,1,79],[41,1,76],[42,2,72],[44,4,81],[48,2,77],[50,1,70],[51,1,74],[52,1,77],[53,1,74],[54,2,70],[56,4,79],[60,2,76],[62,1,69],[63,1,73],[64,1,76],[65,1,73],[66,2,69],[68,4,77],[72,1,76],[73,1,77],[74,1,76],[75,1,74],[76,2,73],[78,2,77],[80,1,76],[81,1,77],[82,1,76],[83,1,74],[84,2,69],[86,2,74],[88,1,73],[89,1,74],[90,1,76],[91,1,74],[92,4,74]],Hn=[[0,2,0],[2,2,7],[4,2,3],[6,2,0],[8,2,-1],[10,1,0],[11,1,2],[12,2.5,3],[14.5,.5,5],[15,.5,3],[15.5,.5,2],[16,1,0]],wn={flute:[.09,1.05,2.11,3.16,4.23,5.35,5.84,6.3,7.62,7.89,8.14,8.39,8.85],oboe:[.07,1.34,2.46,3.62,4.78,5.9,6.41,6.97,8.34,8.59,8.85,9.14,9.64],clarinet:[.07,.99,2.1,3.19,4.23,5.32,5.83,6.36,7.65,7.89,8.12,8.43,9.4],bassoon:[.07,1.18,2.19,3.37,4.43,5.46,5.99,6.59,7.85,8.11,8.36,8.66,9.85],violin:[.07,1.38,2.56,3.74,4.92,6.05,6.51,7.09,8.52,8.8,9.05,9.35,9.86],viola:[.07,1.13,2.14,3.26,4.23,5.34,5.89,6.75,7.65,7.95,8.2,8.51,9.62],cello:[.07,1.29,2.16,3.35,4.33,5.35,5.9,6.52,7.84,8.12,8.39,8.67,9.51],horn:[.07,1.1,2.13,3.21,4.26,5.33,5.87,6.41,7.68,7.92,8.17,8.42,9.67],trumpet:[.07,1.29,2.42,3.58,4.83,5.91,6.45,6.97,8.53,8.71,8.92,9.18,9.65],trombone:[.07,1.19,2.22,3.27,4.31,5.36,5.87,6.42,7.77,8.02,8.27,8.52,9.81]},dm=["clarinet","viola","horn"],ef=["flute","oboe","clarinet","trumpet"];var Ar={piccolo:[500,2700,2],flute:[240,2200,1],oboe:[220,1500,0],clarinet:[135,1500,0],bassoon:[55,520,-1],violin:[185,1900,0],viola:[120,1050,-1],cello:[60,620,-2],bass:[38,280,-2],harp:[60,1900,0],horn:[80,720,-1],trumpet:[155,1150,0],trombone:[75,540,-1],tuba:[40,320,-2],timpani:[60,260],xylophone:[340,2700,1]},Ay=new Set(["triangle","tambourine","cymbals","whip","castanets"]),fc=class extends EventTarget{constructor(e){super(),this.base=e,this.v=new Map,this.buf=new Map,this.order=[],this.muted=!1,this.vol=1,this.max=14,this.t0=0,this.ep=0}async unlock(){if(!this.ctx){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});e.onstatechange=()=>{e.state!=="running"&&this.dispatchEvent(new Event("halt"))};let t=e.createDynamicsCompressor();t.threshold.value=-5,t.ratio.value=14,t.attack.value=.003,t.release.value=.18,t.knee.value=4,this.out=e.createGain(),this.out.gain.value=this.muted?0:1.15,this.out.connect(t),t.connect(e.destination),this.up=e.createGain(),this.up.connect(this.out),this.dry=e.createGain(),this.dry.connect(this.up),this.wet=e.createGain(),this.wet.gain.value=.34;let n=e.createConvolver();if(n.buffer=Iy(e,this.lite?1.1:1.9),this.wet.connect(n),n.connect(this.up),!navigator.audioSession&&/iP(ad|hone|od)|Mac/.test(navigator.platform||"")&&navigator.maxTouchPoints>1){let s=this.keep=new Audio(Ly());s.loop=!0,s.play().catch(()=>{})}}if(this.ctx.state!=="running")try{this.keep&&this.keep.play().catch(()=>{}),await Promise.race([this.ctx.resume(),new Promise(e=>setTimeout(e,900))])}catch{}return this.ctx.state==="running"}get on(){return!!this.ctx&&this.ctx.state==="running"}mute(e){this.muted=e,this.out&&this.out.gain.setTargetAtTime(e?0:1.15,this.ctx.currentTime,.03)}url(e,t,n=""){return`${this.base}a/${e}${um[t]}${n}.m4a?v=4`}async load(e,t,n=""){this.ctx||await this.unlock();let s=e+t+n,r=this.buf.get(s);if(r)return this.order=this.order.filter(a=>a!==s),this.order.push(s),r;for(r=(async()=>{let a=await fetch(this.url(e,t,n));if(!a.ok)throw new Error("소리 파일 "+a.status);let o=await a.arrayBuffer(),l=this.low&&e==="b"&&!Ay.has(t)?this.oc=this.oc||new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24e3):this.ctx;return await new Promise((c,h)=>{let f=l.decodeAudioData(o,c,h);f&&f.catch&&f.catch(h)})})(),this.buf.set(s,r),this.order.push(s);this.order.length>this.max;){let a=this.order.find(o=>![...this.v.values()].some(l=>l.key===o)&&o!==s);if(!a)break;this.order=this.order.filter(o=>o!==a),this.buf.delete(a)}try{return await r}catch(a){throw this.buf.delete(s),this.order=this.order.filter(o=>o!==s),this.dispatchEvent(new CustomEvent("fail",{detail:{id:t,error:a}})),a}}start(){this.t0=this.ctx.currentTime+.08}get pos(){return!this.on||!this.t0?0:((this.ctx.currentTime-this.t0)%20.64+20.64)%20.64}get beat(){return this.pos/.215}node(e,t){let n=this.ctx,s=n.createGain(),r=n.createAnalyser(),a=n.createStereoPanner?n.createStereoPanner():null;r.fftSize=Ar[e]&&Ar[e][0]<110?2048:1024,r.smoothingTimeConstant=0,s.gain.value=0,s.connect(r),a?(s.connect(a),a.connect(this.dry)):s.connect(this.dry);let o=n.createGain();return o.gain.value=1,s.connect(o),o.connect(this.wet),{id:e,key:t,g:s,a:r,p:a,w:o,lv:0,st:1,d:new Float32Array(r.fftSize)}}feed(e,t){e.st=t.numberOfChannels>1?Math.SQRT2:1,e.w.gain.value=e.st}async loop(e,t,{g:n=1,fade:s=.07,only:r=!1}={}){let a=this.ep;await this.unlock();let o=e+t,l=this.tok=(this.tok||0)+1,c=this.v.get(o);if(c&&!c.dead)return r&&this.hush(o,s),this.ramp(c,n,s),c;let h=await this.load(e,t);if(this.ep!==a||r&&this.tok!==l)return null;let f=this.v.get(o);if(f&&!f.dead)return this.ramp(f,n,s),f;let u=[...this.v.values()].some(v=>v.loop&&!v.dead)?0:.05;u&&this.start();let d=this.ctx,p=this.node(t,o),b=d.createBufferSource();b.buffer=h,this.feed(p,h),b.loop=!0,b.loopStart=.25,b.loopEnd=.25+20.64,b.connect(p.g);let m=Math.max(d.currentTime+.012,this.t0),g=((m-this.t0)%20.64+20.64)%20.64;return b.start(m-u,.25+g-u),p.s=b,p.loop=!0,p.kind=e,this.v.set(o,p),r&&this.hush(o,s),this.ramp(p,n,u?.035:s,m-u),this.dispatchEvent(new CustomEvent("change")),p}ramp(e,t,n=.07,s){let r=s||this.ctx.currentTime;e.gain=t,e.g.gain.cancelScheduledValues(r),e.g.gain.setTargetAtTime(t,r,n/2.4)}swell(e,t,n,s=.5){let r=this.v.get(e+t);!r||r.dead||!this.on||(r.g0==null&&(r.g0=r.gain),this.ramp(r,r.g0*n,s))}lift(e,t=.3){this.up&&this.up.gain.setTargetAtTime(e,this.ctx.currentTime,t/2.4)}hush(e,t=.07){for(let[n,s]of this.v)n!==e&&!s.dead&&this.kill(n,t)}kill(e,t=.12){let n=this.v.get(e);if(!n||n.dead)return;n.dead=!0,this.v.delete(e),this.v.set(e+":"+Math.random(),n),this.on||n.g.disconnect(),this.ramp(n,0,t);try{n.s.stop(this.ctx.currentTime+t*3+.05)}catch{}let s=n.s.onended,r=()=>{n.s.onended=null;for(let[a,o]of this.v)o===n&&this.v.delete(a);try{n.g.disconnect(),n.w.disconnect(),n.p&&n.p.disconnect()}catch{}s&&s()};this.on?n.s.onended=r:r(),this.dispatchEvent(new CustomEvent("change"))}stop(e,t,n=.16){this.kill(e+t,n)}stopAll(e=.18){if(this.ep++,this.tok=(this.tok||0)+1,!!this.ctx)for(let t of[...this.v.keys()])this.kill(t,e)}has(e,t){let n=this.v.get(e+t);return!!n&&!n.dead}async clip(e,t,{g:n=1,key:s,stop:r=!0,kind:a="p",at:o}={}){let l=this.ep;await this.unlock();let c=this.tok=(this.tok||0)+1,h=await this.load(a,e,t);if(this.ep!==l||r&&this.tok!==c)return null;if(r)for(let b of[...this.v.keys()])this.kill(b,.06);let f=this.ctx,u=this.node(e,a+e+t),d=f.createBufferSource();d.buffer=h,this.feed(u,h),d.connect(u.g),u.g.gain.value=n,u.s=d,u.as=s;let p=a+e+t;return this.v.set(p,u),u.t0=Math.max(o||0,f.currentTime+.02),d.start(u.t0),this.dispatchEvent(new CustomEvent("change")),u.done=new Promise(b=>{d.onended=()=>{for(let[m,g]of this.v)g===u&&this.v.delete(m);try{u.g.disconnect(),u.w.disconnect(),u.p&&u.p.disconnect()}catch{}this.dispatchEvent(new CustomEvent("change")),b(!u.dead)}}),u}now(e,t){let n=this.v.get(e+t);return n&&!n.dead&&this.on&&n.t0?this.ctx.currentTime-n.t0:-1}file(e){return fetch(`${this.base}a/i${e}.m4a`).then(t=>{if(!t.ok)throw new Error("소리 파일");return t.arrayBuffer()})}preload(){return this.pre=[0,1,2,3].map(e=>this.file(e).catch(()=>null)),Promise.race([Promise.all(this.pre),new Promise(e=>setTimeout(e,12e3))])}async intro(){let e=this.ep;await this.unlock();let t=this.ctx,n=await Promise.all([0,1,2,3].map(async a=>{let o=this.pre&&await this.pre[a],l=o?o.slice(0):await this.file(a);return await new Promise((c,h)=>{let f=t.decodeAudioData(l,c,h);f&&f.catch&&f.catch(h)})}));if(this.ep!==e)return null;let s=t.currentTime+.1,r;return n.forEach((a,o)=>{let l=this.node("F"+o,"i"+o),c=t.createBufferSource();c.buffer=a,c.connect(l.g),l.g.gain.value=1,l.s=c,this.v.set("i"+o,l),c.start(s),c.onended=()=>{this.v.delete("i"+o)},r=l}),this.dispatchEvent(new CustomEvent("change")),{time:()=>t.currentTime-s,dur:r.s.buffer.duration}}place(e,t,n=1){if(this.on){for(let s of this.v.values())if(s.id===e&&s.p){let r=this.ctx.currentTime;s.p.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,t)),r,.12),s.w.gain.setTargetAtTime((1.5-n*.8)*s.st,r,.2)}}}levels(e={}){for(let t in e)e[t]=0;if(!this.on)return e;for(let t of this.v.values()){t.a.getFloatTimeDomainData&&t.a.getFloatTimeDomainData(t.d);let n=0;for(let o=t.d.length,l=o-1024;l<o;l+=2)n+=t.d[l]*t.d[l];let s=Math.sqrt(n/512)*t.st,r=Math.min(1,Math.pow(s*6.2,.72));t.lv=r>t.lv?r:t.lv*.93+r*.07;let a=t.as||t.id;e[a]=Math.max(e[a]||0,t.lv<.02?0:t.lv)}return e}loud(e=3){return[...new Set([...this.v.values()].filter(t=>!t.dead&&t.lv>.04&&Ar[t.id]).sort((t,n)=>n.lv-t.lv).map(t=>t.id))].slice(0,e)}wave(e){if(!this.on||!Ar[e])return null;let t=null;for(let g of this.v.values())!g.dead&&g.id===e&&(!t||g.lv>t.lv)&&(t=g);if(!t||t.lv<.03||!t.a.getFloatTimeDomainData)return null;let n=t.d,s=n.length,r=this.ctx.sampleRate;t.a.getFloatTimeDomainData(n);let a=Cy(n,r,Ar[e],t.kind==="t"?this.note()*Math.pow(2,Ar[e][2]):0);if(!a)return t.wv||null;t.hz=r/a;let o=0,l=Math.floor(a);for(let g=0;g<l;g++)o+=n[g];o/=l;let c=g=>{let v=Math.max(1,Math.min(s-3,Math.floor(g))),_=g-v,M=n[v-1],S=n[v],y=n[v+1],x=n[v+2];return S+.5*_*(y-M+_*(2*M-5*S+4*y-x+_*(3*(S-y)+x-M)))-o},h=t.wv||Py(e),f=-1e9,u=1;for(let g=1,v=Math.min(1+l,s-3-l);g<=v;g++)if(n[g-1]<o&&n[g]>=o){let _=g-(n[g]-o)/(n[g]-n[g-1]||1),M=0;for(let S=0;S<256;S+=8)M+=h[S]*c(_+S/256*a);M>f&&(f=M,u=_)}let d=Math.max(1,Math.min(4,Math.floor((s-3-u)/a))),p=new Float32Array(256),b=1e-6;for(let g=0;g<256;g++){let v=0;for(let _=0;_<d;_++)v+=c(u+(_+g/256)*a);p[g]=v,b=Math.max(b,Math.abs(v))}let m=1e-6;for(let g=0;g<256;g++)p[g]=p[g]/b*.6+(t.wv?t.wv[g]:p[g]/b)*.4,m=Math.max(m,Math.abs(p[g]));for(let g=0;g<256;g++)p[g]/=m;return t.wv=p}note(){let e=this.beat,t=fm.find(n=>e>=n[0]&&e<n[0]+n[1]);return t?440*Math.pow(2,(t[2]-69)/12):0}};function Cy(i,e,[t,n],s){let r=i.length,a=Math.max(8,e/n),o=Math.min(r*.66,e/t),l=Math.min(720,Math.floor(r-o-2)),c=M=>s?[0,-1,1,-2,2].find(S=>Math.abs(e/M/(s*Math.pow(2,S))-1)<.2):9,h=M=>{let S=0,y=1e-9,x=1e-9;for(let T=0;T<l;T+=2){let C=i[T],w=i[T+M];S+=C*w,y+=C*C,x+=w*w}return S/Math.sqrt(y*x)},f=[],u=0,d=null;for(let M=Math.floor(a);M<=o;M+=M<48?1:Math.ceil(M/60)){let S=c(M);if(S==null)continue;let y=h(M);f.push([M,y]),y>u&&(u=y),!S&&(!d||y>d[1])&&(d=[M,y])}if(u<.5)return 0;let p=d&&d[1]>u*.82?d:f.find((M,S)=>M[1]>=u*.93&&(!f[S+1]||f[S+1][1]<=M[1]));if(!p)return 0;let[b,m]=p;for(let M of[-1,1])for(let S=b+M,y=0;y<9&&S>6&&S<o+8;S+=M,y++){let x=h(S);if(x>m)m=x,b=S;else break}let g=h(b-1),v=h(b+1),_=g-2*m+v;return b+(_?Math.max(-.5,Math.min(.5,.5*(g-v)/_)):0)}var nf={};function Py(i){if(nf[i])return nf[i];let e=Rr[i]||{h:[1],p:[0]},t=new Float32Array(256);for(let n=0;n<256;n++)for(let s=0;s<e.h.length;s++)t[n]+=e.h[s]*Math.sin(2*Math.PI*(s+1)*n/256+(e.p[s]||0));return nf[i]=t}function Iy(i,e){let t=Math.floor(i.sampleRate*e),n=i.createBuffer(2,t,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),a=0;for(let o=0;o<t;o++){let l=o/i.sampleRate,c=Math.exp(-l*6.2/e)*(l<.012?0:1),h=.5-.34*Math.min(1,l/e);a+=(Math.random()*2-1-a)*h,r[o]=a*c*.34}for(let[o,l]of[[.013,.5],[.021,.36],[.029,.3],[.041,.22],[.057,.16]])r[Math.floor((o+s*.0017)*i.sampleRate)]+=l*.5}return n}function Ly(){let e=new Uint8Array(844),t=(r,a)=>{for(let o=0;o<a.length;o++)e[r+o]=a.charCodeAt(o)},n=new DataView(e.buffer);t(0,"RIFF"),n.setUint32(4,836,!0),t(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,8e3,!0),n.setUint32(28,8e3,!0),n.setUint16(32,1,!0),n.setUint16(34,8,!0),t(36,"data"),n.setUint32(40,800,!0),e.fill(128,44);let s="";return e.forEach(r=>{s+=String.fromCharCode(r)}),"data:audio/wav;base64,"+btoa(s)}var te=(i,e=document)=>e.querySelector(i),Ne=(i,e=document)=>[...e.querySelectorAll(i)],Ze=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ee=i=>rt[i].ko,Oe=i=>rt[i].f,Wt=matchMedia("(prefers-reduced-motion:reduce)").matches;function ot(i,e){let[t,n]=e.split("/"),s=i.replace(/\(.*?\)/g,""),r=s.charCodeAt(s.length-1),a=r>=44032&&r<=55203?(r-44032)%28:0;return i+(e==="으로/로"?a&&a!==8?t:n:a?t:n)}var Vn=i=>i[Math.floor(Math.random()*i.length)],Bt=i=>{let e=i.slice();for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},sf="orchestra-v1",of=()=>({awake:{},ear:{},met:{},heard:{},seen:{},ans:{},found:{},first:{},last:{},prac:{n:0,ok:0,per:{},mix:{},lv5:{}},note:{pick:"",words:[],why:""},at:[0,0],sent:null,sent1:null}),is=(i,e={})=>!!i&&typeof i=="object"&&Array.isArray(i)===Array.isArray(e),zi=i=>Number.isFinite(+i)?+i:0,Wa=(i,e=t=>t)=>{let t={};for(let n in i)if(rt[n]&&i[n]!=null){let s=e(i[n]);s!=null&&(t[n]=s)}return t};function Dy(i){let e=of();if(!is(i))return e;for(let s in i){let r=i[s],a=e[s];if(r!=null){if(!(s in e)||a===null){(!(s in e)||is(r))&&(e[s]=r);continue}if(typeof a!="object"){typeof r==typeof a&&(e[s]=r);continue}if(is(r,a)){if(Array.isArray(a)){e[s]=r;continue}for(let o in r)r[o]!=null&&(a[o]==null||(typeof a[o]=="object"?is(r[o],a[o]):typeof r[o]==typeof a[o]))&&(a[o]=r[o])}}}for(let s of["awake","met","heard"])e[s]=Wa(e[s]);e.ear=Wa(e.ear,s=>is(s)?{ok:zi(s.ok),miss:zi(s.miss),with:Wa(is(s.with)?s.with:{},zi)}:null);let t=e.prac,n=e.note;t.solo=Wa(is(t.solo)?t.solo:{}),t.per=Wa(t.per,s=>is(s,[])?[zi(s[0]),zi(s[1])]:null);for(let s in t.mix)(!s.split(">").every(r=>rt[r])||!/>/.test(s)||!zi(t.mix[s]))&&delete t.mix[s];return t.lv=Math.max(0,Math.min(9,Math.floor(zi(t.lv)))),typeof e.ans.color!="string"&&delete e.ans.color,rt[n.pick]||(n.pick=""),n.words=n.words.filter(s=>typeof s=="string"),e.at=[zi(e.at[0]),zi(e.at[1])],e}var Xe={d:of(),load(){try{let i=JSON.parse(localStorage.getItem(sf)||"null");i&&(this.d=Dy(i))}catch{}return this.d},save(){try{localStorage.setItem(sf,JSON.stringify(this.d))}catch{}this.on&&this.on()},wipe(){this.d=of();try{localStorage.removeItem(sf)}catch{}}},rf=/\bpt\b/,af=i=>i<0?-1:1,dc=class{constructor(e,t){this.root=e,this.w=t,this.list=[],t.addEventListener("drawn",()=>this.sync())}set(e){let t=document.activeElement,n=this.root.contains(t)?t.dataset.k||"":null;if(this.root.textContent="",this.n=0,this.up=!1,this.tall=null,this.F=null,this.t0=performance.now(),clearTimeout(this.tm),this.list=e.map(s=>{let r=document.createElement(s.click?"button":"span");return s.click&&(r.type="button",r.addEventListener("click",s.click)),r.className="lb "+(s.cls||""),s.f&&(r.dataset.f=s.f),r.innerHTML=s.html,s.key&&(r.dataset.k=s.key),rf.test(s.cls||"")&&(r.style.visibility="hidden"),this.root.append(r),{...s,el:r}}),this.onset&&this.onset(),this.w.dirty=3,this.sync(),this.list.some(s=>rf.test(s.cls||""))&&(this.tm=setTimeout(()=>{this.w.dirty=3},2700)),n!=null){let s=n&&this.get(n);s&&s.click&&s.el.focus({preventScroll:!0}),(!s||document.activeElement!==s.el)&&te("#sheet").focus({preventScroll:!0})}}get(e){return this.list.find(t=>t.key===e)}fresh(){this.F=null,this.tall=null,this.list.forEach(e=>{e.bw=e.bh=0})}sync(){if(!this.list.length)return;this.n++;let e=[],t=[],n=this.w.w,s=te("#sheet").getBoundingClientRect(),r=s.width>n*.7&&s.top>this.w.h*.28&&te("#sheet").childElementCount?s.top:1e6;for(let a of this.list){let o=a.at();if(!o||o.z>1){a.el.style.visibility="hidden";continue}rf.test(a.cls||"")?e.push([a,o]):t.push({o:a,p:o,hw:(a.bw||(a.bw=a.el.offsetWidth||80))/2,h:a.bh||(a.bh=a.el.offsetHeight||40),x:o.x,y:o.y})}r<1e6&&t.forEach(a=>{a.o.dy==null&&(a.y=Math.min(a.y,r-12-a.h))}),t.sort((a,o)=>a.x-o.x);for(let a=0,o=t.length>1;a<24&&o;a++){o=!1;for(let l=0;l<t.length;l++)for(let c=l+1;c<t.length;c++){let h=t[l],f=t[c],u=h.hw+f.hw+4-(f.x-h.x);u>.5&&Math.abs(h.y-f.y)<(h.h+f.h)*.42&&(h.x-=u/2,f.x+=u/2,o=!0)}t.forEach(l=>{l.x=Math.max(4+l.hw,Math.min(n-4-l.hw,l.x))})}for(let{o:a,p:o,x:l,y:c,hw:h}of t)a.el.style.visibility="",a.el.style.transform=`translate3d(${Math.max(4+h,Math.min(n-4-h,l)).toFixed(1)}px,${c.toFixed(1)}px,0) translate(-50%,${a.dy==null?"6px":a.dy})`,a.after&&a.after(o);e.length&&this.place(e)}free(){let e=te("#sheet").getBoundingClientRect(),t=te("#hud").getBoundingClientRect(),n=this.w.w,s=this.w.h,r=(te("#top").offsetHeight||60)+2,a=e.width>10&&te("#sheet").childElementCount;return a&&e.width>n*.7?{l:6,r:n-6,t:r,b:e.top-5}:{l:a?e.right+10:6,r:n-6,t:r,b:Math.min(s,t.top)-2}}there(){let e=this.w;if(e.arrived!=null)return e.arrived;let t=e.view,n=e.goal;return!t||!n||Math.abs(t.dist/(n.dist*(e.drag&&e.drag.z||1))-1)<.04&&t.tgt.distanceTo(n.tgt)<t.dist*.03}box(){let e=this.w,t=e.close;if(e.closeBox)return e.closeBox();if(!t||!t.ready||!t.mn)return null;let n=[],s=[];for(let r of[t.mn.x,t.mx.x])for(let a of[t.mn.y,t.mx.y])for(let o of[t.mn.z,t.mx.z]){let l=e.hot([r,a,o]);n.push(l.x),s.push(l.y)}return{l:Math.min(...n),r:Math.max(...n),t:Math.min(...s),b:Math.max(...s)}}place(e){let t=this.w,n=()=>e.forEach(([y])=>{y.el.style.visibility="hidden"});if(!this.up&&(this.n<3||!this.there()&&performance.now()-this.t0<2600)){n(),this.n<3&&(t.dirty=Math.max(t.dirty,2));return}(!this.F||this.n%20===0)&&(this.F=this.free());let s=this.F,r=22,a=13,o=16,l=e.map(y=>y[1].x),c=e.map(y=>y[1].y),h=this.box()||{l:Math.min(...l),r:Math.max(...l),t:Math.min(...c),b:Math.max(...c)};e.forEach(([y])=>{y.bw||(y.bw=y.el.offsetWidth||80)});let f=(h.b-h.t)/Math.max(1,h.r-h.l),u=Math.max(...e.map(([y])=>y.bw)),d={[-1]:h.l-s.l-o,1:s.r-h.r-o},p=this.tall;(p==null||p&&f<.8||!p&&f>1.5)&&(this.tall=f>1.15,this.tall&&Math.max(d[-1],d[1])<u&&h.t-s.t+s.b-h.b>96?this.tall=!1:!this.tall&&h.t-s.t<44&&s.b-h.b<44&&Math.min(d[-1],d[1])>u&&(this.tall=!0));let b=this.tall,m=b?(h.l+h.r)/2:(h.t+h.b)/2,g=b?h.r-h.l:h.b-h.t,v=y=>(b?y.x:y.y)-m;if(p!==b||e.some(([y])=>!y.sd)){e.forEach(([T,C])=>{T.sd=af(v(C))});let y=T=>b?d[T]>44:(T<0?h.t-s.t:s.b-h.b)>10,x=T=>b?0:e.filter(C=>C[0].sd===T).reduce((C,[w])=>C+w.bw+14,0);for(let T of[-1,1])!y(T)&&y(-T)&&e.forEach(([C])=>{C.sd=-T});if(y(-1)&&y(1))for(let T=0;T<e.length;T++){let C=e.filter(N=>N[0].sd<0),w=e.filter(N=>N[0].sd>0),A=C.length>w.length?C:w;if(Math.abs(C.length-w.length)<2&&x(-1)<s.r-s.l&&x(1)<s.r-s.l||A.length<2)break;A.sort((N,L)=>Math.abs(v(N[1]))-Math.abs(v(L[1])))[0][0].sd*=-1}}else e.forEach(([y,x])=>{v(x)*y.sd<-g*.3&&(!b||d[-y.sd]>y.bw)&&(y.sd=-y.sd)});let _=t.still||!this.up?1:.2,M=(h.l+h.r)/2,S=!1;e.sort((y,x)=>y[1].y-x[1].y);for(let y of[-1,1]){let x=y<0?Math.max(s.t+a,h.t-12-a):Math.min(s.b-a,h.b+12+a),T=(O,z)=>Math.abs(O.y-x)<28?O.x+af(M-O.x)*(z+8):O.x,C=e.filter(([O])=>O.sd===y).map(([O,z])=>({o:O,p:z,hw:O.bw/2,v:b?z.y:T(z,O.bw/2)})).sort((O,z)=>b?O.v-z.v:O.p.x-z.p.x);if(!C.length)continue;let w=O=>b?s.t+a:s.l+O.hw,A=O=>b?s.b-a:s.r-O.hw,N=(O,z)=>b?40:O.hw+z.hw+12,L=!b&&C.reduce((O,z)=>O+z.hw*2+12,0)>s.r-s.l;L&&C.forEach((O,z)=>{O.t2=z%2});for(let O of L?[0,1]:[0]){let z=L?C.filter(j=>j.t2===O):C;z.forEach(j=>{j.v=Math.max(w(j),Math.min(A(j),j.v))});for(let j=1;j<z.length;j++)z[j].v=Math.max(z[j].v,z[j-1].v+N(z[j-1],z[j]));for(let j=z.length-1;j>=0;j--)z[j].v=Math.min(z[j].v,j<z.length-1?z[j+1].v-N(z[j],z[j+1]):A(z[j]))}for(let O of C){let{o:z,p:j,hw:$}=O,ne=b?y<0?Math.max(s.l+$,h.l-o-$):Math.min(s.r-$,h.r+o+$):O.v,D=b?O.v:x+(O.t2?y*34:0);z.px==null||!this.up?(z.px=ne,z.py=D):(z.px+=(ne-z.px)*_,z.py+=(D-z.py)*_,Math.abs(ne-z.px)+Math.abs(D-z.py)>.6&&(S=!0));let F=z.px,B=z.py,q=!b&&Math.abs(j.y-B)<16,P=b?-y*($+2):q?af(j.x-F)*($+2):Math.max(-$+8,Math.min($-8,j.x-F)),G=b||q?0:-y*12,Q=j.x-F-P,J=j.y-B-G,se=z.el.style;se.visibility="",se.setProperty("--ox",`${($+P).toFixed(1)}px`),se.setProperty("--oy",`${(r+G).toFixed(1)}px`),se.setProperty("--ld",`${Math.hypot(Q,J).toFixed(1)}px`),se.setProperty("--la",`${Math.atan2(J,Q).toFixed(4)}rad`),se.setProperty("--ex",`${($+P+Q).toFixed(1)}px`),se.setProperty("--ey",`${(r+G+J).toFixed(1)}px`),se.transform=`translate3d(${F.toFixed(1)}px,${B.toFixed(1)}px,0) translate(-50%,-50%)`}}S&&(t.dirty=Math.max(t.dirty,1)),this.up||(this.up=!0,this.root.offsetWidth,e.sort((y,x)=>y[0].py-x[0].py).forEach(([y],x)=>{y.el.style.setProperty("--i",x),y.el.classList.add("in")}))}};function mc(i,e,t,n=2){let s=Rr[i]||{h:[1],p:[0]},r=0,a=160,o=[];for(let l=0;l<=a;l++){let c=l/a*n,h=0;for(let f=0;f<s.h.length;f++)h+=s.h[f]*Math.sin(2*Math.PI*(f+1)*c+(s.p[f]||0));o.push(h),r=Math.max(r,Math.abs(h))}return o.map((l,c)=>`${c?"L":"M"}${(c/a*e).toFixed(1)} ${(t/2-l/r*t*.46).toFixed(1)}`).join("")}var ss=(i,e=84,t=26,n=2)=>`<svg class="wv" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" aria-hidden="true"><path d="${mc(i,e,t,n)}"/></svg>`,pc=class{constructor(e,t){this.cv=e,this.s=t,this.T=Hn[Hn.length-1][0]+Hn[Hn.length-1][1],this.on=!0;let n=()=>{!this.on||!e.isConnected||(requestAnimationFrame(n),this.draw())};requestAnimationFrame(n)}beat(e){let t=wn[e],n=this.s.now("p",e+"0");if(!t||n<0)return-1;if(n<t[0])return 0;let s=0;for(;s<Hn.length-1&&n>=t[s+1];)s++;let r=Hn[s][0],a=s<Hn.length-1?Hn[s+1][0]:this.T;return Math.min(this.T,r+(a-r)*(n-t[s])/(t[s+1]-t[s]))}draw(){let e=this.cv,t=Math.min(2,devicePixelRatio||1),n=e.clientWidth,s=e.clientHeight;if(!n)return;e.width!==Math.round(n*t)&&(e.width=Math.round(n*t),e.height=Math.round(s*t));let r=e.getContext("2d"),a=this.who?this.beat(this.who):-1,o=getComputedStyle(e).color,l=a.toFixed(2)+this.who+o+n;if(l===this.key)return;this.key=l,r.setTransform(t,0,0,t,0,0),r.clearRect(0,0,n,s);let c=dm.includes(this.who),h=d=>d/this.T*n,f=d=>s-5-(d+1)/8*(s-10),u=d=>d===1&&c?5:Hn[d][2];if(r.lineWidth=3.2,r.lineCap="round",Hn.forEach(([d,p],b)=>{let m=f(u(b)),g=h(d)+1.6,v=h(d+p)-2.4;r.globalAlpha=.26,r.strokeStyle=o,r.beginPath(),r.moveTo(g,m),r.lineTo(v,m),r.stroke(),r.globalAlpha=1,a>d&&(r.strokeStyle=this.color(this.who),r.beginPath(),r.moveTo(g,m),r.lineTo(Math.max(g+.1,Math.min(v,h(a)-2.4)),m),r.stroke())}),a>=0){let d=Hn.findIndex(p=>a>=p[0]&&a<=p[0]+p[1]);d>=0&&(r.fillStyle=this.color(this.who),r.beginPath(),r.arc(h(a),f(u(d)),5.5,0,7),r.fill())}}color(e){return getComputedStyle(document.documentElement).getPropertyValue(`--${Oe(e)}-${document.body.dataset.house==="dark"?"d":"l"}`).trim()||"#888"}},Cr=class{constructor(e,t,n,s){this.o=t,this.box=e,this.end=t.end||0,this.onTime=n,this.onState=s,this.t=t.start||0;let r=/iP(ad|hone|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||"")&&navigator.maxTouchPoints>1;t.cover&&!r?(e.innerHTML=`<button type="button" class="cov" style="background-image:url(${t.cover})"><span>연주 켜기</span></button>`,te(".cov",e).onclick=()=>{this.open(this.t,!0),this.f.focus({preventScroll:!0})}):this.open(this.t)}open(e,t){let{id:n,title:s="연주 영상"}=this.o,r=this.end,a=this.onState,o=this.box,l=encodeURIComponent(location.origin);o.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${n}?enablejsapi=1${t?"&autoplay=1":""}&playsinline=1&rel=0&cc_load_policy=0&start=${Math.floor(e)}${r?`&end=${Math.ceil(r)+1}`:""}&origin=${l}" title="${Ze(s)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`,this.f=te("iframe",o),this.h=c=>{if(!this.f||c.source!==this.f.contentWindow)return;let h;try{h=typeof c.data=="string"?JSON.parse(c.data):c.data}catch{return}if(!h||typeof h!="object")return;let f=h.info;h.event==="onReady"&&(this.ready=!0,this.m&&this.mute(!0)),f&&typeof f=="object"&&(typeof f.playerState=="number"&&f.playerState!==this.st&&(this.st=f.playerState,a&&a(this.st)),typeof f.currentTime=="number"&&(this.t=f.currentTime,this.at=performance.now(),this.end&&this.t>=this.end&&this.t<this.end+2&&this.st===1&&this.cmd("pauseVideo"),this.onTime&&this.onTime(this.t,this.st)))},addEventListener("message",this.h),this.f.addEventListener("load",()=>{let c=0;clearInterval(this.k),this.k=setInterval(()=>{this.post({event:"listening",id:1,channel:"widget"}),(++c>8||this.ready)&&clearInterval(this.k)},300)})}post(e){try{this.f.contentWindow.postMessage(JSON.stringify(e),"*")}catch{}}cmd(e,...t){this.post({event:"command",func:e,args:t})}seek(e,t){if(this.end=t||0,!this.f){this.t=e,this.box&&this.open(e,!0);return}this.cmd("seekTo",e,!0),this.cmd("playVideo")}pause(){this.cmd("pauseVideo")}mute(e){this.m=!!e,this.cmd(e?"mute":"unMute")}kill(){clearInterval(this.k),this.h&&removeEventListener("message",this.h),this.f&&this.f.remove(),this.f=this.box=null}},Et=i=>ln[i].name;var Dt={piccolo:{first:"입김(공기 줄기)과 관 속의 공기",how:"입김이 입구멍 모서리에 부딪혀 갈라지면 관 속 공기가 떨려요. 리드는 없어요.",parts:[["head","머리관","입구멍이 있는 관이에요. 여기서 소리가 시작돼요.","head_joint"],["embouchure","입구멍","입김을 모서리에 비스듬히 부는 구멍이에요.","embouchure_hole"],["body","몸통관","소리 구멍과 키가 모여 있어요.","wooden_body"],["keys","키","누르면 구멍이 여닫혀 음높이가 바뀌어요.","keys"]],mat:"그레나딜라 같은 단단한 나무(요즘 전문가용 대부분), 또는 은·양은",tim:["높은","날카로운","반짝이는","휘파람 같은"],tech:[["더블·트리플 텅잉","혀를 빠르게 번갈아 쳐 음을 잘게 끊어요."],["트릴","이웃한 두 음을 빠르게 오가요."],["빠른 음계","높은 음들을 미끄러지듯 빠르게 달려요."]],mix:["flute","플루트보다 한 옥타브 높아서, 전체 합주 위로 휘파람처럼 뚫고 나와요."],fact:"플루트의 절반 길이인 작은 악기지만 소리는 아주 커요. 플루트·피콜로 연주자가 듣는 소리를 재 보니 95데시벨로, 귀 보호 기준인 85데시벨을 넘었어요.",role:"멜로디를 한 옥타브 위에서 겹쳐 반짝이게 해요.",br:["A (+ 푸가 첫 등장)","플루트 2대와 함께 아주 빠르게 연주해요(하프, 바이올린, 트라이앵글이 반주). 마지막 푸가도 피콜로가 혼자 시작해요."]},flute:{first:"입김(공기 줄기)과 관 속의 공기",how:"입김이 입구멍 모서리에서 갈라지며 관 속 공기를 떨게 해요. 리드가 없는 목관악기예요.",parts:[["head","머리관","끝으로 갈수록 살짝 좁아지는 관이에요.",[.17,.0205,.0095]],["lip","입술판","아랫입술을 대는 판이에요. 가운데 입구멍이 있어요.","lip_plate"],["body","몸통관","키 대부분이 달린 가장 긴 관이에요.","trill_keys"],["foot","발관","가장 낮은 음을 내는 짧은 관이에요.","foot_joint"],["keys","키","누르면 구멍이 여닫혀 음높이가 바뀌어요.","keys"]],mat:"은·양은(도금)이 많고 금·백금도 씀. 옛 플루트는 나무",tim:["맑은","부드러운","가벼운","숨결 섞인"],tech:[["비브라토","숨의 세기를 물결처럼 흔들어 음을 떨어요."],["더블·트리플 텅잉","혀로 빠르게 음을 끊어요."],["플러터 텅잉","혀를 굴려 '푸르르' 소리를 내요."]],mix:["clarinet","음과 함께 '후' 하는 숨소리가 섞여 들려요. 클라리넷에는 이 숨소리가 거의 없어요."],fact:"독일 동굴에서 나온 독수리 뼈 피리는 3만 5천 년쯤 됐어요. 지금까지 알려진 가장 오래된 악기 가운데 하나예요.",role:"높은 자리에서 멜로디를 자주 맡아요.",br:["A","피콜로와 함께 첫 변주를 맡아 새처럼 빠르게 움직여요(하프, 바이올린, 트라이앵글이 반주)."]},oboe:{first:"겹리드(갈대 두 장)",how:"얇은 갈대 두 장을 맞붙인 겹리드를 불면 두 장이 서로 부딪치며 떨려요.",parts:[["reed","겹리드","갈대 두 장이 맞붙어 떨리는 소리의 출발점이에요.","double_reed"],["upper","윗관","리드를 꽂는 관이에요. 안쪽이 약 4mm로 아주 좁아요.","octave_key"],["lower","아랫관","아래로 갈수록 넓어지는 관이에요.","little_finger_keys"],["bell","벨","살짝 벌어진 끝부분이에요.","bell"],["keys","키","손가락이 닿지 않는 구멍까지 여닫아요.","finger_plate"]],mat:"그레나딜라·흑단·로즈우드 같은 단단한 나무, 양은 키",tim:["콧소리 섞인","또렷한","애절한","시골 들판 같은"],tech:[["비브라토","숨이나 턱으로 음을 가늘게 떨어요."],["긴 레가토","적은 숨으로 긴 멜로디를 이어 불어요."],["스타카토","혀로 리드를 막아 음을 짧게 끊어요."]],mix:["clarinet","'앵' 하는 콧소리가 섞인 가늘고 또렷한 소리면 오보에예요."],fact:"공연 전 오케스트라는 오보에가 내는 '라' 음에 맞춰 조율해요. 오보에 소리는 또렷해서 잘 들리고, 그 자리에서 음높이를 바꾸기 어려워서 다른 악기가 맞춰 줘요.",role:"홀로 노래하기도 하고, 목관악기끼리 화음도 채워요.",br:["B","오보에 2대가 느리고 노래하듯 애절한 멜로디를 불러요."]},clarinet:{first:"홑리드(갈대 한 장)",how:"마우스피스에 붙인 갈대 한 장이 떨려요. 한쪽이 막힌 원통관이라 낮은음이 깊게 나요.",parts:[["mouthpiece","마우스피스","리드를 붙여 입에 무는 부분이에요.","mouthpiece"],["reed","홑리드","갈대 한 장이 떨려 소리가 시작돼요.","reed"],["barrel","배럴","길이를 조절해 음을 맞추는 짧은 통이에요.",[0,.578,.0155]],["body","윗관·아랫관","구멍과 키가 달린 곧은 원통관이에요.","ring_keys"],["bell","벨","나팔처럼 벌어진 끝이에요. 낮은음을 고르게 해요.","bell"]],mat:"그레나딜라(아프리카 흑단), 연습용은 플라스틱. 마우스피스는 단단한 고무(에보나이트)",tim:["둥근","따뜻한","깊은","매끄러운"],tech:[["음역 뛰어넘기","엄지 키 하나로 한 옥타브 반쯤 위로 뛰어올라요."],["아르페지오","화음의 음을 낮은 데서 높은 데로 빠르게 펼쳐요."],["글리산도","음을 미끄러뜨리듯 끌어 올려요."]],mix:["oboe","콧소리 없이 둥글고, 낮은음으로 내려가면 속이 빈 듯 깊게 울려요."],fact:"플루트와 길이가 거의 같은데도 가장 낮은 음은 한 옥타브 가까이 더 낮아요. 한쪽 끝이 막힌 관처럼 울리기 때문이에요.",role:"낮은음부터 높은음까지 넘나들며 멜로디도 화음도 맡아요.",br:["C","클라리넷 2대가 날렵하게 오르내리고, 튜바가 뒤뚱뒤뚱 걷듯 반주해요."]},bassoon:{first:"겹리드(갈대 두 장)",how:"굽은 쇠관 끝에 꽂은 겹리드가 떨리고, 반으로 접힌 긴 관 속 공기가 낮게 울려요.",parts:[["reed","겹리드","오보에보다 넓은 갈대 두 장이 떨려요.","reed"],["bocal","보칼","리드와 몸통을 잇는 굽은 쇠관이에요.","bocal"],["wing","좁은 윗관","보칼을 꽂는 관이에요. 윙 조인트라고 해요.",[.018,.8,.02]],["boot","꺾인 아랫관","관이 U자로 꺾여 되돌아가는 아랫부분이에요.","boot_joint"],["bell","벨","맨 위 끝이에요. 가장 낮은 음이 여기서 나와요.","bell"]],mat:"단풍나무 몸통, 양은 키와 보칼",tim:["구수한","익살스러운","둥근","낮고 부드러운"],tech:[["스타카토","짧게 통통 끊어 익살스러운 느낌을 내요."],["레가토","음을 이어 부드럽게 노래해요."],["넓은 도약","낮은음과 높은음 사이를 훌쩍 뛰어요."]],mix:["cello","음 첫머리가 '톡' 하고 끊겨 시작돼요. 첼로처럼 활이 줄을 긋는 소리는 없어요."],fact:"높이는 135cm쯤이지만 접힌 관을 펴면 약 2.5m예요. 두 엄지손가락으로 누르는 키(누름쇠)만 13개쯤 돼요.",role:"목관악기의 낮은음을 받쳐요.",br:["D","바순 2대가 행진곡풍으로 씩씩하고 장난스럽게 걸어가요."]},violin:{first:"줄(현)",how:"활털이 줄을 문지르면 줄이 떨리고, 브리지를 거쳐 나무 몸통이 크게 울려요.",parts:[["strings","줄","네 줄을 활로 긋거나 손으로 뜯어요.","strings"],["bridge","브리지","줄의 떨림을 몸통으로 전하는 나무 다리예요.","bridge"],["fhole","f자 구멍","앞판이 잘 떨리게 돕고 소리를 내보내요.",[-.054,.141,.02]],["scroll","스크롤·줄감개","소라 모양 머리예요. 줄감개로 음을 맞춰요.","scroll"],["bow","활","말총을 팽팽하게 건 막대예요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 활털 말총",tim:["밝은","화려한","섬세한","노래하는"],tech:[["피치카토","활 대신 손가락으로 줄을 뜯어요."],["비브라토","왼손가락을 흔들어 음을 떨어요."],["더블 스톱","두 줄을 한꺼번에 그어 화음을 내요."]],mix:["viola","가장 높은 줄인 미 줄(E현)의 반짝이는 고음이 나오면 바이올린이에요."],fact:"몸통 속에는 '사운드 포스트'라는 작은 나무 기둥이 접착제 없이 끼워져 있어, 앞판의 떨림을 뒤판으로 전해요.",role:"멜로디를 가장 자주 맡아요.",br:["E","제1·제2바이올린이 폴란드 춤곡처럼 화려하게 연주해요."]},viola:{first:"줄(현)",how:"바이올린처럼 활로 줄을 떨게 해요. 줄이 더 길고 굵어서 도와 솔 사이만큼(5도) 낮은 소리가 나요.",parts:[["strings","줄","도–솔–레–라 네 줄이에요. 가장 낮은 줄이 도예요.","strings"],["body","몸통","바이올린보다 5cm쯤 더 긴 울림통이에요.",[.085,.09,.02]],["bridge","브리지","줄의 떨림을 몸통으로 전하는 나무 다리예요.","bridge"],["fhole","f자 구멍","앞판이 잘 떨리게 돕고 소리를 내보내요.",[-.066,.166,.024]],["bow","활","바이올린 활보다 조금 더 무거워요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단(바이올린과 같은 구성)",tim:["차분한","어두운","부드러운","그윽한"],tech:[["비브라토","왼손가락을 흔들어 음을 떨어요."],["피치카토","손가락으로 줄을 뜯어요."],["약음기(소르디노)","브리지에 끼워 소리를 더 작고 먹먹하게 해요."]],mix:["violin","바이올린이 못 내려가는 낮은 '도'까지 내려가고, 소리가 더 어둡고 살짝 콧소리가 나요."],fact:"바이올린처럼 잘 울리려면 몸통이 51cm쯤이어야 하는데, 그러면 너무 커서 어깨에 올리고 켜기 어려워요. 그래서 40cm쯤으로 만들고, 음색도 독특해졌어요.",role:"가운데에서 화음을 채워요.",br:["F","조금 느려지며 그윽하게 노래하고, 목관악기와 금관악기가 번갈아 짧게 받쳐 줘요."]},cello:{first:"줄(현)",how:"활이 굵은 줄을 떨게 하고, 큰 나무 몸통이 그 떨림을 낮고 넉넉하게 울려요.",parts:[["strings","줄","비올라보다 한 옥타브 낮은 네 줄이에요.","strings"],["body","몸통","두께가 12cm쯤 되는 큰 울림통이에요.",[.16,.47,.06]],["bridge","브리지","줄의 떨림을 앞판으로 전해요.","bridge"],["endpin","엔드핀","바닥에 꽂아 악기를 받치는 쇠막대예요.",[0,.16,0]],["bow","활","바이올린 활보다 짧고 튼튼해요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 엔드핀 강철·탄소섬유",tim:["따뜻한","묵직한","포근한","풍부한"],tech:[["노래하듯 잇기","활을 길게 써서 사람이 노래하듯 이어요."],["피치카토","줄을 뜯어 '둥' 하고 울려요."],["비브라토","왼손을 크게 흔들어 음을 따뜻하게 떨어요."]],mix:["viola","비올라보다 한 옥타브 낮게 내려가고, 가슴에서 울리는 남자 목소리처럼 두툼해요."],fact:"바닥에 꽂는 엔드핀은 1800년대 중반부터 널리 쓰였어요. 그전에는 첼로를 종아리 사이에 끼워 들고 연주하는 사람이 많았어요.",role:"낮은음을 받치다가 노래하는 멜로디도 맡아요.",br:["G","달래듯 달콤하고 다정한 멜로디를 노래해요."]},bass:{first:"줄(현)",how:"굵고 긴 줄이 천천히 떨리고, 커다란 나무 몸통이 그 떨림을 울려요. 세우면 전체 높이가 180cm쯤 돼요.",parts:[["strings","줄","미–라–레–솔 네 줄이에요. 아주 길고 굵어요.","strings"],["shoulder","처진 어깨","낮은 줄에 손이 닿도록 어깨가 비스듬해요.",[-.17,1.2,.05]],["body","몸통","첼로보다 두 배쯤 두꺼운 울림통이에요.",[.25,.5,.1]],["machine","줄감개 기어","굵은 줄을 톱니바퀴로 감아 조여요.","scroll"],["endpin","엔드핀","바닥에 꽂아 악기를 받쳐요.",[0,.1,0]]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 강철 줄",tim:["무거운","굵은","웅웅거리는","어두운"],tech:[["피치카토","줄을 뜯어 '둥둥' 박자를 받쳐요. 재즈에서도 많이 써요."],["트레몰로","활을 잘게 떨어 천둥 같은 긴장감을 내요."],["활 바꿔 긋기(데타셰)","음마다 활 방향을 바꿔 또박또박 그어요."]],mix:["cello","첼로보다 더 낮은 음까지 내려가요. 음이 시작될 때 줄이 긁히는 느낌이 나고, 소리가 더 무거워요."],fact:"바이올린·비올라·첼로는 이웃한 두 줄이 도와 솔 사이(5도)만큼 벌어지는데, 더블베이스만 도와 파 사이(4도)예요. 악보도 실제 소리보다 한 옥타브 높게 적어요.",role:"현악기의 가장 낮은음으로 바닥을 받쳐요.",br:["H","느리게 시작해 점점 빨라지기를 두 번 되풀이해요. 목관악기와 탬버린이 반주해요."]},harp:{first:"줄(현)",how:"손가락 끝으로 줄을 뜯으면 줄이 떨리고, 아래쪽 울림통이 소리를 키워요.",parts:[["strings","47개의 줄","도는 빨강, 파는 검정이나 파랑이라 찾기 쉬워요.","strings"],["soundbox","울림통","줄의 떨림을 키우는 비스듬한 나무통이에요.","soundboard"],["neck","목","줄을 감는 핀과 음을 바꾸는 원판이 있어요.","neck"],["column","기둥","속이 비어 페달과 이어진 막대가 지나가요.","column"],["pedals","페달 7개","음이름마다 하나씩, 밟아서 반음을 바꿔요.","pedals"]],mat:"단풍나무 몸체, 가문비나무 울림판, 줄은 거트(동물 창자로 꼰 줄)·나일론·강철",tim:["맑은","영롱한","흐르는 듯한","은은한"],tech:[["글리산도","줄 위로 손을 훑어 물결 같은 소리를 내요."],["아르페지오","화음의 음을 차례로 펼쳐 뜯어요."],["하모닉스","줄 가운데를 살짝 짚고 뜯어 종소리를 내요."]],mix:["violin","바이올린은 활로 문질러 소리가 쭉 이어지고, 하프는 줄을 퉁겨서 울린 뒤 천천히 사라져요."],fact:"새끼손가락은 짧아서 거의 쓰지 않아요. 여덟 손가락으로 줄 47개를 다루고, 줄 전체가 당기는 힘은 약 1톤이에요.",role:"화음을 한 음씩 펼쳐서 은은하게 깔아 줘요.",br:["I","당당한 화음과 소용돌이치는 아르페지오를 펼쳐요. 플루트와 피콜로가 주인공일 때는 뒤에서 반주해요."]},horn:{first:"입술",how:"마우스피스에 댄 입술이 떨리고, 둥글게 감긴 긴 관 속 공기가 울려요.",parts:[["mouthpiece","마우스피스","깔때기 모양이라 소리가 부드러워요.","mouthpiece"],["tubing","감긴 관","펴면 약 3.7m예요. 둥글게 말아 놓았어요.","tuning_slide"],["valves","밸브(로터리)","왼손으로 눌러 관 길이를 바꿔요.","rotary_valves"],["bell","벨","지름 30cm쯤이에요. 뒤쪽을 향해 열려 있어요.","bell"]],mat:"황동·금황동·양은",tim:["부드러운","둥근","은은한","포근한"],tech:[["벨에 손 넣기","오른손을 벨에 넣어 음색과 음높이를 다듬어요."],["스톱 주법","손으로 벨을 꽉 막아 쇳소리를 내요."],["벨 업","벨을 들어 올려 소리를 크게 뻗게 해요."]],mix:["trombone","소리 테두리가 둥글고 멀리서 오는 듯해요. 트롬본은 앞으로 곧게 뻗어 더 번쩍여요."],fact:"금관악기 가운데 드물게 왼손으로 밸브를 눌러요. 오른손은 벨 속에 넣어 소리를 다듬어요.",role:"길게 이어지는 화음으로 다른 소리를 이어 줘요.",br:["J","호른 4대가 차례로 겹쳐 들어와 둥글고 넓은 화음을 만들어요."]},trumpet:{first:"입술",how:"컵 모양 마우스피스에 댄 입술이 떨리고, 굵기가 거의 일정한 관이 밝고 곧은 소리를 만들어요.",parts:[["mouthpiece","마우스피스","얕은 컵 모양이라 소리가 밝아요.","mouthpiece"],["valves","피스톤 밸브 3개","누르면 관이 길어져 음이 낮아져요.","valves"],["slide","조율관","빼고 넣어 전체 음을 맞춰요.","slide"],["bell","벨","지름 12cm쯤이에요. 소리를 앞으로 곧게 보내요.","bell"]],mat:"황동(금·은 도금 또는 래커)",tim:["밝은","화려한","당당한","날카로운"],tech:[["더블·트리플 텅잉","혀를 빠르게 번갈아 팡파르처럼 끊어요."],["약음기(뮤트)","벨에 끼우면 가늘고 콧소리 나는 음이 돼요."],["팡파르","화음의 음을 뛰어다니며 신호처럼 울려요."]],mix:["trombone","트럼펫은 트롬본보다 한 옥타브쯤 높아서, 가장 높고 번쩍이는 금관 소리예요."],fact:"고대 이집트 투탕카멘 무덤에서도 은 트럼펫과 청동 트럼펫이 하나씩 나왔어요. 3천 년도 더 된 악기예요.",role:"힘찬 멜로디와 신호 같은 소리를 맡아요.",br:["K","트럼펫 2대가 군악대처럼 빠르게 주고받고, 작은북과 짧게 끊는 현악기가 반주해요."]},trombone:{first:"입술",how:"입술이 떨리고, 슬라이드를 밀고 당겨 관 길이를 바꾸면 음높이가 바뀌어요.",parts:[["mouthpiece","마우스피스","트럼펫보다 큰 컵 모양이에요.","mouthpiece"],["slide","슬라이드","밀면 관이 길어져 음이 낮아져요.","slide"],["stay","버팀대","슬라이드를 잡고 움직이는 가로대예요.",[-.395,.078,-.032]],["tuning","조율관","뒤쪽 굽은 관이에요. 전체 음을 맞춰요.","tuning_slide"],["bell","벨","지름 22cm쯤이에요. 앞을 향해 곧게 울려요.","bell"]],mat:"황동·금황동, 슬라이드 안쪽 관은 양은",tim:["우렁찬","장엄한","힘찬","묵직한"],tech:[["글리산도","슬라이드를 미끄러뜨려 음을 이어 끌어요."],["슬라이드 7자리","팔을 뻗는 길이로 반음씩 음을 골라요."],["약음기(뮤트)","벨에 끼워 소리를 작고 얇게 바꿔요."]],mix:["horn","음과 음 사이가 '우웅' 하고 미끄러지거나, 앞으로 곧게 뻗는 번쩍이는 소리면 트롬본이에요."],fact:"밸브 없이 슬라이드로 음을 바꾸는 방식은 15세기 조상 악기 '색벗' 때부터 거의 그대로예요.",role:"묵직한 화음으로 소리에 힘을 실어 줘요.",br:["L","트롬본 3대(테너 2, 베이스 1)와 튜바가 뽐내듯 장엄하게 연주해요."]},tuba:{first:"입술",how:"큰 마우스피스에 댄 입술이 천천히 떨리고, 점점 넓어지는 굵은 관이 울려요.",parts:[["mouthpiece","마우스피스","금관 중 가장 크고 깊은 컵 모양이에요.","mouthpiece"],["valves","밸브 3~6개","눌러서 관을 더 길게 만들어요.","valves"],["tubing","원뿔형 관","벨 쪽으로 갈수록 계속 넓어져요.","bottom_bow"],["bell","벨","위를 향해 크게 벌어져 소리를 퍼뜨려요.","bell"]],mat:"황동·금황동·양은",tim:["묵직한","둥근","푸근한","부드러운"],tech:[["긴 음 받치기","화음의 가장 낮은 음을 길게 깔아요."],["스타카토","짧게 끊어 '붐붐' 걷는 느낌을 내요."],["텅잉","혀로 음을 또렷하게 시작해요."]],mix:["trombone","트롬본처럼 번쩍이지 않고, '붐' 하고 둥글게 바닥에 깔리는 소리예요."],fact:"1835년에 특허를 받은 젊은 악기예요. 이 곡의 주제를 쓴 퍼셀(1659~1695)은 튜바를 본 적이 없어요.",role:"금관악기의 가장 낮은음을 받쳐요.",br:["L (+ C의 반주)","트롬본과 함께 묵직하게 나와요. 클라리넷이 주인공일 때는 밑에서 뒤뚱뒤뚱 반주해요."]},timpani:{first:"막(북면)",how:"채로 북면을 치면 막이 떨리고, 솥 모양 몸통이 울려 음높이가 또렷하게 들려요.",parts:[["head","북면(막)","가죽이나 플라스틱 막이에요. 여기가 먼저 떨려요.","drumhead"],["bowl","솥 모양 몸통","구리로 만든 반구형 울림통이에요.","copper_bowl"],["rods","조임 나사","막을 고르게 당겨 음을 맞춰요.",[-.45,.86,.33]],["pedal","페달","밟아서 막을 조이면 음이 높아져요.","pedal"],["sticks","펠트 채","채 머리가 부드러울수록 소리도 부드러워요.","mallet"]],mat:"구리(또는 황동) 몸통, 송아지·염소 가죽 또는 플라스틱 막",tim:["깊은","웅장한","둥근","울림이 긴"],tech:[["롤","두 채로 잘게 번갈아 쳐 '두루루' 이어요."],["페달 글리산도","치고 페달을 밟아 음을 미끄러뜨려요."],["소리 멈추기","손바닥을 대어 울림을 끊어요."]],mix:["bassdrum","음높이를 따라 흥얼거릴 수 있으면 팀파니, '쿵' 하고 음이름을 모르겠으면 큰북이에요."],fact:"한가운데를 치면 오히려 음높이가 거의 느껴지지 않아요. 가장자리에서 10cm쯤 안쪽을 쳐야 둥글게 울려요.",role:"중요한 순간에 힘을 실어 줘요.",br:["M-1 (사이사이 반복)","타악기 변주를 열고, 다른 타악기가 바뀔 때마다 사이를 이어 줘요."]},bassdrum:{first:"막(북면)",how:"큰 채로 막을 치면 넓은 막과 통 속 공기, 반대쪽 막이 함께 낮게 떨려요.",parts:[["head","치는 막","채로 치는 쪽 막이에요. 조금 더 두꺼워요.","drumhead"],["shell","나무 통","두 막 사이의 공기를 가두는 원통이에요.",[-.505,.78,.06]],["rods","조임 나사","10~16개로 막을 팽팽하게 당겨요.","tension_rod"],["frame","받침틀","북을 매달아 원하는 각도로 돌려요.","suspension_ring"],["beater","큰 펠트 채","부드럽고 묵직한 머리가 달렸어요.","beater"]],mat:"나무(마호가니 등) 통, 송아지 가죽 또는 플라스틱 막",tim:["낮은","깊은","웅장한","울리는"],tech:[["한 번 치기","중요한 순간에 '쿵' 하고 무게를 더해요."],["롤","두 채로 잘게 쳐 천둥 같은 소리를 내요."],["손으로 막기","남은 울림을 손으로 바로 멈춰요."]],mix:["timpani","팀파니와 달리 음이름이 느껴지지 않고, 몸으로 느껴지는 '쿵'이에요."],fact:"오스만 튀르크의 큰북 '다불'에서 온 악기예요.",role:"큰 박자에 무게를 실어 줘요.",br:["M-2","심벌즈와 짝을 이뤄 '쿵–챙' 하고 나와요."]},cymbals:{first:"금속 원판",how:"두 원판을 비스듬히 부딪치면 얇은 금속 전체가 한꺼번에 떨려요.",parts:[["plate","원판","얇은 청동판이에요. 전체가 떨려요.","bow"],["dome","가운데 돔","볼록 솟은 부분이에요. 끈 구멍이 있어요.","bell"],["edge","가장자리","가장 얇은 끝이에요. 여기가 먼저 부딪쳐요.","edge"],["strap","가죽끈","손으로 잡는 끈이에요. 울림을 막지 않아요.","strap"]],mat:"청동(구리 4 : 주석 1 정도)",tim:["화려한","번쩍이는","날카로운","시원한"],tech:[["맞부딪치기","비스듬히 스치듯 부딪쳐 '챙' 소리를 내요."],["몸에 대어 멈추기","가슴에 대면 울림이 바로 끊겨요."],["채로 롤 하기","매단 심벌을 채로 굴려 점점 커지게 해요."]],mix:["tamtam","치자마자 가장 밝은 '챙!'이 터지면 심벌즈예요. 탐탐은 조금 뒤에 소리가 부풀어요."],fact:"정면으로 딱 맞부딪치면 사이에 공기가 갇혀 소리가 죽어요. 그래서 가장자리부터 비스듬히 맞대요.",role:"음악이 가장 커지는 순간을 터뜨려 줘요.",br:["M-2","큰북과 짝을 이뤄 나와요."]},tambourine:{first:"막과 징글(작은 쇠판)",how:"막을 치거나 흔들면 테에 달린 작은 쇠판들이 서로 부딪쳐 찰랑거려요.",parts:[["frame","나무 테","손으로 잡는 둥근 틀이에요.","frame"],["head","막","손가락이나 주먹으로 치는 가죽이에요.","head"],["jingles","징글","둘씩 짝지은 작은 쇠판이에요. 찰랑거려요.","jingles"]],mat:"나무 테, 송아지 가죽 또는 플라스틱 막, 황동·양은 징글(4–20쌍)",tim:["찰랑거리는","경쾌한","밝은","흥겨운"],tech:[["흔들기 롤","손목을 빠르게 흔들어 '차르르' 이어요."],["엄지 롤","엄지로 막 가장자리를 문질러 떨게 해요."],["치기","손끝·주먹·무릎으로 막을 쳐요."]],mix:["triangle","'찰찰' 여러 쇠판이 섞인 소리에 막을 치는 '툭'이 함께 들려요."],fact:"흔들지 않고 엄지로 막을 문지르기만 해도 '차르르르' 소리가 나요. 엄지에 침이나 송진을 묻히기도 해요.",role:"춤추는 듯한 리듬을 더해요.",br:["M-3","트라이앵글과 짝을 이뤄 나와요. 더블베이스가 주인공일 때도 반주로 들려요."]},triangle:{first:"강철 막대",how:"끈에 매단 쇠막대를 쇠채로 치면 막대 전체가 오래 떨려요.",parts:[["rod","강철 막대","세모꼴로 구부린 막대예요. 전체가 떨려요.","rod"],["gap","열린 모서리","한쪽 끝이 떨어져 있어 울림이 풍성해요.","open_corner"],["cord","끈","가늘게 매달아 떨림을 막지 않게 해요.","loop"],["beater","쇠채","굵기에 따라 소리 크기가 달라져요.","beater"]],mat:"강철(황동·청동도 있음)",tim:["맑은","높은","투명한","영롱한"],tech:[["한 번 치기","'팅' 하고 울린 뒤 오래 남게 해요."],["모서리 롤","한 모서리 안쪽을 빠르게 오가며 쳐요."],["손으로 막기","막대를 쥐어 소리를 짧게 끊어요."]],mix:["tambourine","한 줄기로 '팅' 하고 맑게 울려 길게 남아요. 탬버린처럼 잘게 부서지지 않아요."],fact:"세 모서리 중 하나는 일부러 붙이지 않아요. 그래야 음높이가 하나로 정해지지 않고 여러 높은 소리가 섞여 반짝여요.",role:"합주 위에 반짝이는 소리를 얹어요.",br:["M-3","탬버린과 짝을 이뤄 나와요."]},snare:{first:"윗막, 이어서 아랫막과 스네어 줄",how:"윗막을 치면 아랫막도 떨리고, 거기 닿은 줄들이 '차르르' 부딪쳐요.",parts:[["top","윗막","채로 치는 막이에요.","drumhead"],["bottom","아랫막","얇은 막이에요. 윗막을 따라 떨려요.","snare_head"],["snares","스네어 줄","아랫막에 닿아 '차르르' 소리를 내요.","snares"],["lever","스네어 레버","줄을 붙였다 뗐다 하는 손잡이예요.","strainer"],["shell","통","막 사이 공기를 가두는 짧은 원통이에요.","shell"]],mat:"금속 또는 나무 통, 플라스틱·송아지 가죽 막, 금속이나 동물 창자로 꼰 줄(8–18가닥)",tim:["딱 끊어지는","날카로운","또렷한","경쾌한"],tech:[["롤","두 채를 튕겨 '드르르르' 이어요."],["림 샷","막과 테를 함께 쳐 '탕' 소리를 내요."],["장식음 붙이기","큰 음 앞에 짧은 음을 살짝 붙여요."]],mix:["tambourine","쇠 찰랑임 없이 '탁' 하고 마른 소리 뒤에 '차르르'가 짧게 붙어요."],fact:"레버로 아래쪽 줄을 떼면 '차르르'가 사라지고 '통' 하는 보통 북소리가 나요.",role:"행진하듯 또렷한 리듬을 맡아요.",br:["M-4 (+ K의 반주)","우드블록과 짝을 이뤄 나와요. 트럼펫이 주인공일 때는 군악대처럼 반주해요."]},woodblock:{first:"나무 덩어리 윗면",how:"채로 나무 윗면을 치면 나무가 떨리고, 옆으로 판 빈 틈의 공기가 울려요.",parts:[["top","윗면","채로 치는 얇은 나무 면이에요.","top_plate"],["slot","울림 틈","옆으로 길게 판 빈 공간이에요.","resonance_slot"],["beater","채","나무나 고무 채로 딱 쳐요.","beater"]],mat:"티크·단풍나무 같은 단단한 나무(플라스틱도 있음)",tim:["딱딱한","단단한","또렷한","짧은"],tech:[["한 번 치기","'딱' 하고 짧게 끊어지는 소리예요."],["빠른 연타","'딱딱딱' 말발굽 같은 리듬을 내요."],["채 바꾸기","단단한 채는 날카롭고 무른 채는 둥근 소리가 나요."]],mix:["castanets","'딱' 한 소리가 하나씩 또렷하게 나요. 캐스터네츠는 두 쪽이 부딪쳐 '따다닥' 구르듯 이어져요."],fact:"나무토막처럼 보이지만 속을 길게 파낸 '슬릿 드럼'이에요. 절에서 쓰는 목탁과 친척이에요.",role:"톡톡 튀는 리듬을 더해요.",br:["M-4","작은북과 짝을 이뤄 나와요."]},xylophone:{first:"나무 음판",how:"단단한 채로 나무 음판을 치면 판이 떨리고, 아래 달린 관이 소리를 키워요.",parts:[["bars","나무 음판","짧을수록 높은 소리가 나요. 피아노처럼 놓였어요.","bar"],["resonators","공명관","음판마다 아래에 달려 소리를 키워요.","resonator"],["frame","받침틀","음판이 잘 떨리게 받쳐 줘요.",[.72,.8,.12]],["mallets","단단한 채","고무나 플라스틱 머리가 달린 채예요.","mallet"]],mat:"로즈우드·파두크 음판 또는 합성수지, 금속 공명관",tim:["딱딱한","통통 튀는","또렷한","익살스러운"],tech:[["롤(트레몰로)","두 채를 빠르게 번갈아 긴 음을 만들어요."],["글리산도","채로 음판을 쭉 훑어요."],["빠른 음계","또르르 구르듯 빠르게 달려요."]],mix:["woodblock","나무 소리인데 멜로디가 들리면 실로폰, 한두 음만 '딱딱' 하면 우드블록이에요."],fact:"학교에서 흔히 '실로폰'이라 부르는 쇠판 악기는 글로켄슈필이에요. 실로폰은 그리스 말로 '나무 소리'라는 뜻이에요.",role:"멜로디와 리듬을 또렷하게 짚어 줘요.",br:["M-5","타악기 변주에서 짝 없이 혼자 나와 빠른 멜로디를 연주해요. 타악기 변주 뒤 푸가로 넘어가는 자리에서도 들려요."]},castanets:{first:"조개 모양 나무 두 쪽",how:"오목한 나무 두 쪽이 부딪치며 떨리고, 사이의 빈 공간이 소리를 울려요.",parts:[["shells","나무 조개 두 쪽","속이 오목한 두 쪽이 서로 부딪쳐요.","shell"],["cord","끈","두 쪽을 묶어 엄지에 걸어요.","cord"],["handle","손잡이·받침대","오케스트라에서는 여기에 달아 쉽게 쳐요.",""]],mat:"단단한 나무(밤나무 등), 요즘은 유리섬유도",tim:["딱딱한","경쾌한","짧은","타닥거리는"],tech:[["한 번 치기","'딱' 하고 박을 짚어요."],["손가락 굴리기","네 손가락을 차례로 굴려 '따르르' 이어요."],["받침대로 치기","받침대에 달린 것을 손끝으로 두드려요."]],mix:["woodblock","두 쪽이 겹쳐 부딪쳐 '따닥, 따르르' 하고 살짝 거칠게 이어져요."],fact:"이름은 스페인어로 밤을 뜻하는 '카스타냐(castaña)'에서 왔어요. 두 쪽으로 갈라진 밤 껍질을 닮았기 때문이에요.",role:"스페인 춤 같은 리듬을 더해요.",br:["M-6","탐탐과 짝을 이뤄 나와요."]},tamtam:{first:"큰 금속 원판",how:"큰 채로 치면 넓은 금속판이 여러 갈래로 떨려, 낮고 거대한 울림이 퍼져요.",parts:[["plate","금속 원판","가운데 혹이 없는 평평한 판이에요.","bronze_disc"],["rim","접힌 테두리","가장자리를 살짝 뒤로 접었어요.","rim"],["cord","매다는 줄","틀에 매달아 자유롭게 떨리게 해요.","cord"],["beater","큰 채","무겁고 부드러운 머리로 쳐요.","beater"]],mat:"청동(두드려 펴거나 녹여 부어 만듦)",tim:["웅장한","신비로운","깊은","오래 남는"],tech:[["미리 떨게 하기","들리지 않게 살짝 쳐 두면 소리가 바로 나와요."],["크레셴도 롤","점점 세게 굴려 파도처럼 커지게 해요."],["손으로 멈추기","손과 몸을 대어 울림을 끊어요."]],mix:["cymbals","친 다음 소리가 '우와앙' 하고 부풀어 오르고, 훨씬 낮고 오래 남아요."],fact:"한 번 친 울림이 몇 분 동안 이어지기도 해요. 지름 95cm짜리는 무게가 20kg쯤이에요.",role:"깊은 울림으로 신비로운 느낌을 만들어요.",br:["M-6 (+ 푸가 끝)","캐스터네츠와 짝을 이뤄 나와요. 푸가 끝에서 퍼셀 주제가 돌아올 때도 울려요."]},whip:{first:"나무판 두 장",how:"경첩으로 이은 나무판 두 장을 재빨리 맞부딪치면 판이 떨려 '찰싹' 소리가 나요.",parts:[["boards","나무판 두 장","맞부딪쳐 소리를 내는 긴 판이에요.","board"],["hinge","경첩","두 판의 한쪽 끝을 이어 줘요.","hinge"],["handles","손잡이","양손으로 잡고 재빨리 닫아요.","handle"]],mat:"자작나무 합판·단풍나무 등 나무",tim:["날카로운","짧은","마른","강렬한"],tech:[["크게 치기","활짝 벌렸다 재빨리 닫아 '찰싹' 내요."],["작게 치기","조금만 벌려 부드럽게 맞대요."]],mix:["snare","'찰싹!' 한 번으로 끝나고 뒤에 '차르르'도, 울림도 남지 않아요."],fact:"진짜 채찍은 쓰지 않아요. 나무판 두 장으로 흉내 낸 소리예요. 우리 궁중음악의 '박'도 나무판을 부딪치는 친척 악기예요.",role:"깜짝 놀랄 만한 소리를 한 번씩 내요.",br:["M-7","혼자 나와 짧고 강한 소리로 귀를 깨워요. 곧이어 여러 타악기가 함께 울려요."]}};var gn=["wood","strings","brass","perc"],Rt=Object.fromEntries(gn.map(i=>[i,$e.filter(e=>Oe(e)===i)])),gc=[...Rt.wood,...Rt.strings,...Rt.brass,"xylophone"],dt=i=>vi[i]>0,hf=i=>gc.includes(i)?"t":"b",bn=[...Rt.wood,...Rt.strings],vm=[...Rt.brass,...Rt.perc],Ir=(i,e,t)=>`<button type="button" class="who${e?" on":""}${t?" heard":""}" data-id="${i}" data-f="${Oe(i)}" aria-pressed="${!!e}">${Ee(i)}${ss(i,78,20)}</button>`,Gi=()=>document.documentElement.hasAttribute("data-board")||document.body.hasAttribute("data-board"),ei=i=>i.T||Gi(),ti=i=>new Promise(e=>setTimeout(e,i)),Wn=i=>ot(Ee(i),"이에요/예요"),_m=i=>Ze(Dt[i].tim.slice(0,2).join(", ")),qa=i=>`맞아요, <span class="fam">${Wn(i)}</span>. ${_m(i)} 소리였지요.`;function rs(i,e,t,n){if(i.mark)return i.mark(e,t,n);let s=i.D.ear=i.D.ear||{},r=s[e]=s[e]||{ok:0,miss:0,with:{}};t?(r.ok++,i.awake(e)):(r.miss++,n&&(r.with[n]=(r.with[n]||0)+1)),Xe.save()}var lf=i=>i.miss-(i.ok||0),_i=(i,e=$e)=>e.filter(t=>i.ear[t]&&lf(i.ear[t])>0).sort((t,n)=>lf(i.ear[n])-lf(i.ear[t])),as=i=>Va[i]===vi[i],ym=(i,e,t)=>t===0&&wn[i]&&wn[e]||t===1&&ef.includes(i)&&ef.includes(e),pm=(i,e)=>e>=vi[i]-(Va[i]||0),uf=["violin","viola","cello","bassoon"],ff=(i,e)=>uf.includes(i)?1+e%(vi[i]-1):e%vi[i],df=(i,e)=>ff(i,uf.includes(i)?e:e+1),bc=i=>{if(uf.includes(i))return ff(i,Math.floor(Math.random()*60));let e=Va[i]||0,t=vi[i]-e;return e&&(!t||Math.random()<2/3)?t+Math.floor(Math.random()*e):Math.floor(Math.random()*t)},Is=(i,e,t)=>{if(i==="cello"&&e==="bass")return 0;let n=Va[i]||0,s=vi[i]-n;return ym(i,e,t)?t:n?s+t%n:Math.min(t,s-1)},cf=i=>[i,i,i,i,i],Pr={piccolo:cf(24),bass:cf(-24),xylophone:cf(12)},Ps={timpani:"두구두구 울리면서도 음높이가 또렷해요.",bassdrum:"음높이 없이 아주 낮게 쿵 울려요.",cymbals:"챙 하고 부딪친 소리가 넓게 퍼져 남아요.",tambourine:"치는 소리에 찰랑거리는 소리가 섞여 있어요.",triangle:"맑고 높은 쇳소리가 길게 남아요.",snare:"차르르 떨리는 소리가 함께 나요.",xylophone:"나무 막대로 음높이가 또렷한 멜로디를 쳐요.",woodblock:"단단한 나무 소리가 톡 하고 바로 끝나요.",castanets:"작은 나무 두 짝이 딱딱 부딪쳐요.",tamtam:"깊고 어두운 쇳소리가 아주 길게 남아요.",whip:"찰싹 한 번 치고 바로 끝나요."},mm={"oboe>flute":"콧소리 없이 맑고, 숨소리가 살짝 섞여 있어요.","flute>oboe":"콧소리가 섞인 또렷한 소리예요.","viola>violin":"비올라보다 밝고 화려하게 뻗는 소리예요.","violin>viola":"바이올린보다 어둡고 그윽한 소리예요.","viola>harp":"줄을 퉁겨서 울린 뒤 천천히 사라져요.","harp>viola":"활로 문질러서 소리가 끊기지 않고 이어져요.","tuba>trombone":"더 곧고 힘차게 뻗는 소리예요.","trombone>tuba":"더 둥글고 묵직하게 깔리는 소리예요.","cello>bass":"더 굵고 무거운 소리예요. 음이 시작될 때 줄이 긁히는 느낌이 나요.","bass>cello":"더블베이스보다 가볍고, 노래하듯 또렷해요.","harp>violin":"퉁기지 않고 활로 문질러서 소리가 끊기지 않고 이어져요."},gm={flute:74,oboe:67,clarinet:62,trumpet:62,violin:62,viola:57,horn:57,bassoon:55,cello:50,trombone:50},bm={flute:60,oboe:58,clarinet:50,trumpet:52,violin:55,viola:48,horn:35,bassoon:34,cello:36,trombone:40},Ny=(i,e)=>{let t=gm[e]-gm[i],n=bm[e]-bm[i];return t*n>0&&Math.abs(n)>4?t:0};function Lr(i,e,t=0){if(mm[`${i}>${e}`])return mm[`${i}>${e}`];let n=Dt[e].mix;if(n&&n[0]===i)return n[1];if(Ps[e]&&(Ps[i]||!Pr[i]||!Pr[e]))return Ps[e];let s=ym(i,e,t)?t?(e==="flute")-(i==="flute"):Ny(i,e):t>=0&&!pm(e,t)&&!pm(i,Is(i,e,t))&&Pr[i]&&Pr[e]?Pr[e][t%5]-Pr[i][t%5]:0;return s?`지금 소리는 ${ot(Ee(i),"이/가")} 내는 소리보다 ${s>0?"높아요":"낮아요"}.`:`지금 소리는 ${Dt[e].tim.filter(a=>!Dt[i].tim.includes(a)).slice(0,2).join(", ")} 소리예요.`}var xm=i=>i&&Oe(i)==="perc"&&!["timpani","xylophone"].includes(i);function Dr(i,e,t){if(xm(e)||xm(t)){i.hidden=!0;return}let n=320,s=84,r=e===t;i.hidden=!1,i.className="duel"+(r?" same":""),i.dataset.f=t?Oe(t):"",i.innerHTML=`<svg viewBox="0 0 ${n} ${s}" preserveAspectRatio="none" aria-hidden="true"><path class="m" d="${mc(e,n,s)}"/>${t?`<path class="g" d="${mc(t,n,s)}"/>`:""}</svg><p class="sub">${t?r?"두 선이 하나로 겹쳤어요.":`흰 선은 지금 소리, 색 선은 ${Ee(t)} 소리예요.`:"이 선이 지금 소리의 모양이에요."}</p>`}function xc(i,e,{click:t,mark:n,small:s,cls:r}={}){i.L.set(e.map(a=>({key:a,f:Oe(a),cls:[s?"sm":"",i.cur===a?"on":"",i.D.heard[a]?"heard":"",r?r(a):""].join(" ").trim(),hw:34,at:()=>Xa(i,a),html:`<span>${rt[a].short||Ee(a)}</span>${e.length>6?"":ss(a,s||i.port?46:60,16)}${n?n(a):""}`,click:t?()=>t(a):null})))}function Xa(i,e){if(i.W.foot)return i.W.foot(e);let t=i.W.items[e],n=t&&t.line;return n?i.W.project(new i.W.V3(n.x,-.03,n.z+.12)):null}var Fy={wood:[5,0],strings:[8,-13],brass:[14,9],perc:[9,0]};function Nr(i,e,t=0){if(!e.length)return null;let n=i.W,s=Oe(e[0]),r=e.length>6;if(r&&n.percStage&&!i.short)return n.percStage({fx:i.fx,fy:i.fy*(i.port&&innerHeight<700?.84:1),port:i.port}),null;let a=r?{real:!1,minW:i.port?.66:.62}:i.port?{minW:"auto"}:{},o=n.lineup(e,a),l=()=>o.rows>1?o.rows*(o.H*.84+.85)+(i.port?.5:0):o.H*1.24+.2;for(let f=0,u=Math.ceil(e.length/o.rows);f<3;f++){let d=i.fx*n.w,p=Math.min(d/(o.W*1.08),i.fy*n.h/l()),b=Math.min(r||i.short?80:92,d/(u*1.16))/p;if(o.L>=b*.985)break;o=n.lineup(e,{...a,minW:b,sep:1})}let[c,h]=Fy[s];return n.frameBox(o.W*1.08,l(),[0,o.rows>1?o.H*.3:o.H*.38,o.rows>1?i.port?.95:.5:.45],{fx:i.fx,fy:i.fy,el:o.rows>1?33:c+t,az:o.rows>1||i.port?0:h,depth:o.dz*(o.rows-1)*.3}),o}function $a(i){let e=i.fy;i.lay(i.mode),i.port&&i.frame&&!i.near&&Math.abs(i.fy-e)>.012&&i.frame()}function Fr(i,e,{own:t,...n}={}){if(!i.W.focus)return i.wide();i.W.focus(e,{fx:i.fx,fy:i.fy,...n}),t&&$e.forEach(s=>i.W.setShow(s,Oe(s)===Oe(e)?1:0))}var Hi=(i,e,t="on")=>({key:e,f:Oe(e),cls:t,at:()=>{let n=i.W,s=n.rect(e,n.foc&&n.foc.id===e?n.foc.k:0);return s?{x:(s.l+s.r)/2,y:Math.max(s.t,104),z:s.z}:n.anchor(e)},html:Ee(e),hw:50,dy:"-112%"});function vc(i,e={}){i.W.seats();let t={az:-14,el:12,dist:12.4,tgt:[.2,1.05,-2.8],...e};i.port&&(t.dist*=1.12),i.W.go(t)}function Ls(i,e){let t=i.W,n=-1,s=null,r=0,a=!1,o=[];i.house(0),i.reals(),i.sheet(`<h1>${e.h}</h1><div class="say">${e.p}</div><p class="fb" aria-live="polite"></p><div class="opts ch"></div>`);let l=i.el,c=te(".fb",l),h=te(".ch",l);i.fit=()=>i.wide({el:12}),i.fit(),i.map=g=>{let v={},_=0;for(let M in g)M==="x"?_=g[M]:rt[M]&&(v[M]=g[M]);t.setLevels(v),t.setGhost(_,s||"oboe",0,-2.6)};let f=()=>i.where(n<0?`소리 ${e.ids.length}개`:`${Math.min(n+1,e.ids.length)} / ${e.ids.length}`),u=async()=>{let g=i.gen;try{await i.S.clip(s,r,{key:"x"})}catch{g===i.gen&&d("소리를 불러오지 못했어요. 다시 눌러 주세요.")}},d=g=>{c.innerHTML=g},p=!1,b=g=>{if(n++,a=!1,d(""),i.L.set([]),i.reals(),n>=e.ids.length){s=null,h.innerHTML="",i.where(""),t.setGhost(0),i.S.stopAll(),e.end(o,{say:d,Y:l});return}if(n===0){let _=te(".say",l);_.hidden=!i.T}e.judge&&(i.fam(""),i.fit()),s=e.ids[n],r=e.at?e.at[s]:ff(s,n*2+(e.saved||0));let v=e.opts(s);h.innerHTML=v.map(_=>`<button type="button" class="opt" data-k="${_}" data-f="${Oe(_)}">${Ee(_)}</button>`).join("")+(e.none?'<button type="button" class="opt soft" data-k="">모르겠어요</button>':""),Ne(".opt",h).forEach(_=>{_.onclick=()=>m(_)}),f(),i.main("다시 듣기",u),p&&(p=!1,te(".opt",h).focus({preventScroll:!0})),g!==!0&&u(),i.lay(i.mode)},m=async g=>{if(a)return;a=!0,p=h.contains(document.activeElement);let v=g.dataset.k,_=v===s;o.push({id:s,k:v,ok:_}),e.pick&&e.pick(s,v,_),Ne(".opt",h).forEach(y=>{y.disabled=!0}),g.classList.add(!e.judge||_?"yes":"nope");let M=n+1>=e.ids.length;if(!e.judge){i.S.stopAll(.2);let y=i.gen,x=i.cg;await ti(420),y===i.gen&&b(x!==i.cg||document.hidden);return}let S=te(`.opt[data-k="${s}"]`,h);S&&S.classList.add("yes"),i.fam(Oe(s)),d(_?qa(s):`${v?"아쉬워요. ":""}정답은 <span class="fam">${Wn(s)}</span>. ${Ze(v?Lr(v,s,-1):_m(s)+" 소리예요.")}`),_&&t.setReal(s,1),i.L.set([Hi(i,s)]),Fr(i,s,{own:1}),i.S.clip(s,r).catch(()=>{}),i.main(M?"다 들었어요":"다음 소리",b),i.lay(i.mode)};return f(),i.main("첫 소리 듣기",b),{next:b}}function ja(i,e){let t=Dt[i].mix,n=[i],s=(r,a)=>{for(let o of Bt(r)){if(n.length>=a)break;n.includes(o)||n.push(o)}};return t&&e.includes(t[0])&&n.push(t[0]),s(e.filter(r=>Oe(r)===Oe(i)),3),s(e,4),Bt(n)}var Uy=["금색","갈색","흰색","무지개색","아직 모르겠어요"],Tn=["cello","flute","timpani","clarinet","horn"],pf=[{cello:1,flute:1,timpani:0,clarinet:1,horn:1},{cello:5,flute:2,timpani:3,clarinet:2,horn:4}];function mf(i,e=""){let t=document.createElement("div");t.id="title",t.innerHTML=`${e?`<h1 class="sr">${e}</h1>`:""}${["w","s","b","p"].map(a=>`<span class="${a}" aria-hidden="true">${i}</span>`).join("")}`,document.body.append(t);let n=Ne("span",t),s=[[-7,-9],[8,-5],[-5,10],[7,8]],r=[[-1,-.5],[.95,-.62],[-.62,.66],[.8,.58]];return{T:t,L:n,put:a=>n.forEach((o,l)=>{o.style.transform=`translate(${s[l][0]*a}vw,${s[l][1]*a}vh)`}),pre:a=>n.forEach((o,l)=>{o.style.transform=`translate(${(r[l][0]*a*.036).toFixed(4)}em,${(r[l][1]*a*.034).toFixed(4)}em)`})}}function Sm(i){let e=i.W;i.house(0),e.seats(),i.sheet("",{mode:"none"}),i.reals(!0),e.go({az:-20,el:5,dist:15,tgt:[0,1.1,-3.4]},!0);let{T:t,L:n,put:s,pre:r}=mf("오케스트라는<br>무슨 색일까","오케스트라는 무슨 색일까");i.off.push(()=>t.remove());let a=Math.PI/180;Wt||i.seenOpen?(t.classList.add("pre"),r(0)):(s(.4),requestAnimationFrame(()=>requestAnimationFrame(()=>{t.classList.add("meet"),s(0)}))),i.seenOpen=!0,n.forEach(f=>{f.style.opacity=1});let o=0;e.setOffset(0,-.3),i.where("브리튼 〈청소년을 위한 관현악 입문〉 · 소리를 켜고 들어요");let l=!1;i.every(()=>{o+=1/60,e.setGhost(.85+(Wt?0:.15*Math.sin(o*.9)),"horn",.6,-5.6)});let c=async()=>{if(l)return;l=!0;let f=i.gen;i.main("여는 중",null,!1),i.skip(""),i.where("소리를 가져오는 중이에요");let u;try{u=await i.S.intro()}catch{if(f!==i.gen)return;l=!1,i.main("다시 켜기",c),i.where("소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.");return}if(f!==i.gen||!u)return;t.classList.remove("pre","meet"),n.forEach(m=>{m.style.opacity=0}),s(1.25),e.setGhost(0),i.main(""),i.where("퍼셀의 멜로디로 새로 엮은 연습용 합주예요"),i.say("악기군이 하나씩 나온 뒤 모두 함께 연주해요."),i.skip("건너뛰기",()=>i.next());let d={},p=!1,b=!1;e.go({az:10,el:9,dist:15.5,tgt:[0,1,-3.4]}),i.map=m=>{let g=u.time(),v={};gn.forEach((_,M)=>{let S=m["F"+M]||0;Rt[_].forEach(y=>{let x=S;g<10.2&&(_==="wood"&&(x=y==="oboe"?S:g>5.3?S*.8:0),_==="perc"&&(x=y==="timpani"?S:0),y==="harp"&&(x=0)),v[y]=Math.min(1,x*1.15)}),S>.06&&!d[_]&&(d[_]=1,n[M].style.opacity=1,b||i.put(Object.keys(d).map(Et).join(" · "),!1))}),e.setLevels(v),g>10.2&&!b&&(b=!0,i.put("네 악기군이 함께 연주해요",!1),t.classList.add("one"),n.forEach(_=>{_.style.opacity=1}),s(0),e.go({az:0,el:13,dist:14,tgt:[0,.9,-3.4]})),g>19.6&&!p&&(p=!0,t.classList.add("out"),i.house(1)),g>21.6&&i.map&&(i.map=null,i.next())},document.body.dataset.glow=1,i.off.push(()=>{delete document.body.dataset.glow}),i.every(Wt?null:()=>{let m=u.time();if(!b)s(1.25-Math.max(0,Math.min(1,m/10.2))*.55);else if(m>11.4){let g=Math.min(1,(m-11.4)/9),v=g*g*(3-2*g);e.goal.dist=14-2.6*v,e.goal.el=(13-2*v)*a}})};i.oncut=()=>{l&&i.go(0,0,{silent:!0})},i.main("소리 켜고 들어가기",c);let h=i.back;h&&i.skip(`이어서 하기: ${i.name(h[0])}`,()=>{i.S.unlock(),i.go(h[0],h[1])})}var ky={strings:[0,0,1.1],brass:[-2.4,2.35,-5.6],wood:[.75,2.3,-5],perc:[3.6,2.3,-6.8]},Mm={wood:"oboe",strings:"viola",brass:"trumpet",perc:"timpani"};function wm(i){let e=i.D;i.house(1),i.sheet(`<h1>지금은 모두<br>하얀 석고예요</h1><p>소리가 나면 악기마다 제 빛깔이 켜져요. 소리만 듣고 <strong>누구인지 알아맞히면</strong> 진짜 나무와 금속으로 깨어나요.</p><div class="ask"><h2>오케스트라는 무슨 색일까요?</h2><p class="sub">지금 떠오르는 색을 골라요. 정답은 없어요.</p><div class="opts col">${Uy.map(o=>`<button type="button" class="opt" aria-pressed="${e.ans.color===o}">${o}</button>`).join("")}</div></div>`);let t,n="",s=o=>i.W.project(new i.W.V3(...ky[o])),r=()=>{n="",$e.forEach(o=>i.W.setShow(o,1)),i.L.set(["strings","wood","brass","perc"].map((o,l)=>({key:o,f:o,cls:"fam4",at:()=>s(o),html:`<span>${Et(o)}</span>`,hw:46,click:()=>{r(),n=o,$e.forEach(c=>i.W.setShow(c,Oe(c)===o?1:0)),i.L.get(o).el.classList.add("on"),i.S.clip(Mm[o],0).catch(()=>{}),clearTimeout(t),t=setTimeout(r,10500)}})))};i.map=o=>{let l={};if(n){let c=o[Mm[n]]||0;Rt[n].forEach(h=>{l[h]=c})}else for(let c in o)rt[c]&&(l[c]=o[c]);i.W.setLevels(l)},i.fit=()=>i.wide({el:i.port?26:18}),i.fit(),r(),i.tap=o=>{o&&(n="",$e.forEach(l=>i.W.setShow(l,1)),i.L.set([{key:o,f:Oe(o),at:()=>i.W.anchor(o),html:Ee(o)+ss(o,70,18),hw:50,dy:"-150%"}]),i.say(Ee(o)),dt(o)&&i.S.clip(o,0).catch(()=>{}),clearTimeout(t),t=setTimeout(r,10500))},i.off.push(()=>{clearTimeout(t),$e.forEach(o=>i.W.setShow(o,1))});let a=()=>{Ne(".col .opt",i.el).forEach(o=>{let l=o.textContent===e.ans.color;o.classList.toggle("yes",l),o.setAttribute("aria-pressed",l)}),e.ans.color||ei(i)?(i.main("다음",()=>i.next()),i.skip(""),i.where(e.ans.color?"골라 두었어요. 맨 끝에서 다시 물어볼게요.":"밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요")):(i.main(""),i.where("밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요"),i.skip("고르지 않고 가기",()=>i.next()))};Ne(".col .opt",i.el).forEach(o=>{o.onclick=()=>{e.ans.color=o.textContent,Xe.save(),a()}}),a()}function Tm(i){let e=i.D,t=Object.keys(e.first).length>=Tn.length,n=()=>{i.sheet("<h1>처음 귀를<br>담아 두었어요</h1><p>다 배운 뒤에 같은 악기들의 소리를 한 번 더 들어요. 그때 귀가 얼마나 자랐는지 견줘 볼게요.</p>"),i.wide({el:12}),i.where(""),i.main("멜로디 하나를 따라가기",()=>i.next()),i.skip($e.some(r=>e.awake[r])||Object.keys(e.last).length?"":"처음부터 다시 듣기",()=>{e.first={},Xe.save(),s()})},s=()=>{i.skip("나중에 할래요",()=>i.next()),Ls(i,{h:"배우기 전,<br>내 귀는 어떨까",p:"<p>다섯 소리를 듣고 누구 같은지 골라요. 틀려도 괜찮아요. 답은 맨 끝에서 알려 줄게요.</p>",ids:Tn,opts:()=>["flute","clarinet","cello","horn","timpani","violin"],none:!0,at:pf[0],pick:(r,a)=>{e.first[r]=a,Xe.save()},end:n})};t?(i.house(0),n()):s()}function Em(i){i.house(0);let e=i.D.heard,t=5,n=$e.filter(d=>wn[d]),s=()=>n.filter(d=>e[d]).length,r=null,a,o,l,c=()=>{clearTimeout(l),i.L.set([]),i.wide()};i.sheet(`<h1>멜로디 하나를<br>넘겨줘요</h1><p>약 280년 전에 바흐가 쓴 〈푸가의 기법〉의 멜로디예요. 열 사람이 저마다 자기 악기로 연주했어요. <strong>아무 악기나 눌러</strong> 멜로디를 넘겨줘 보세요.</p><canvas class="contour" aria-hidden="true"></canvas><div class="crowd">${n.map(d=>Ir(d,0,e[d])).join("")}</div>`),i.fit=()=>i.wide(),i.fit(),a=new pc(te(".contour",i.el),i.S),i.off.push(()=>{a.on=!1,clearTimeout(o),clearTimeout(l)});let h=()=>{Ne(".who",i.el).forEach(p=>{let b=p.dataset.id===r;p.classList.toggle("on",b),p.classList.toggle("heard",!!e[p.dataset.id]),p.setAttribute("aria-pressed",b)});let d=s();i.where(r?`${ot(Ee(r),"이/가")} 이어받았어요 · 들어 본 악기 ${Math.min(d,t)} / ${t}`:d?`들어 본 악기 ${Math.min(d,t)} / ${t}`:""),d>=t?i.main("무엇이 달라졌을까?",()=>i.next()):i.main(r?"다른 악기에게 넘기기":"바이올린부터 듣기",r?f:()=>u("violin"))},f=()=>{let d=n.filter(b=>b!==r),p=b=>Vn(b.filter(m=>!r||Oe(m)!==Oe(r)))||Vn(b);u(p(d.filter(b=>!e[b]))||p(d))},u=async d=>{if(!wn[d])return;if(clearTimeout(o),d===r&&i.S.has("p",d+"0")){r=null,i.S.stopAll(),a.who=null,i.fam(""),h(),c();return}r=d,h(),i.fam(Oe(d));let p=i.gen,b;try{b=await i.S.clip(d,0)}catch{if(p!==i.gen||r!==d)return;r=null,a.who=null,i.S.stopAll(),i.fam(""),h(),c(),i.where("소리를 불러오지 못했어요. 다시 눌러 주세요.");return}p!==i.gen||!b||r!==d||(a.who=d,o=setTimeout(()=>{r===d&&p===i.gen&&(e[d]=1,Xe.save(),h())},3e3),h(),i.L.set([Hi(i,d)]),Fr(i,d),clearTimeout(l),l=setTimeout(()=>{p===i.gen&&r===d&&i.wide()},7e3),!(!await b.done||p!==i.gen||r!==d||document.hidden)&&(s()<n.length?f():(r=null,a.who=null,i.fam(""),h(),c())))};Ne(".who",i.el).forEach(d=>{d.onclick=()=>u(d.dataset.id)}),i.tap=d=>{d&&!wn[d]?i.where(`${ot(Ee(d),"은/는")} 여기서 이 멜로디를 연주하지 않아요. 나중에 만나요.`):u(d)},h(),i.oncut=()=>{r=null,a.who=null,i.fam(""),h(),c()},i.skip(ei(i)?"넘어가기":"",()=>i.next())}var _c=[["멜로디",0,"음이 오르내리는 모양을 따라가 보세요. 플루트는 더 높은 자리에서 불지만, 네 악기가 모두 같은 노래를 연주해요."],["박자",0,"손으로 짚으며 들어 보세요. 빠르기와 박자는 그대로예요."],["소리의 느낌",1,"플루트와 오보에를 이어서 들려줄게요. 정말 같은 느낌인가요?"]];function Rm(i){let e=i.D,t=["flute","clarinet","oboe","trumpet"],n={},s=new Set,r=null,a=-1,o=!!e.ans.timbre;i.house(1),i.sheet(`<h1>무엇이 그대로이고<br>무엇이 달라졌나요</h1><p class="lead">네 악기를 번갈아 들어 보세요. 이름 아래 선은 그 소리의 <strong>파형</strong>이에요. 소리는 공기의 떨림인데, 떨리는 모양을 그린 선이 파형이에요.</p><p class="fb" aria-live="polite"></p><div class="sort">${_c.map(([m],g)=>`<div class="so" data-i="${g}" role="group" aria-label="${m}"><b>${m}</b><button type="button" class="opt" data-v="0" aria-pressed="false">그대로예요</button><button type="button" class="opt" data-v="1" aria-pressed="false">달라졌어요</button></div>`).join("")}</div>${i.T?'<p><button type="button" class="tx key">정답 보기</button></p>':""}`);let l=i.el,c=te(".fb",l),h=()=>i.L.set(t.map(m=>({key:m,f:Oe(m),cls:`big${r===m?" on":""}${s.has(m)||o?" heard":""}`,at:()=>{let g=i.W.items[m]&&i.W.items[m].line;return g?i.W.project(new i.W.V3(g.x,-.02,g.z+.1)):null},html:`<span>${Ee(m)}</span>${ss(m,i.port?66:112,i.port?26:44)}`,hw:i.port?36:60,click:()=>u(m)})));i.fit=()=>{let m=i.W.lineup(t,{real:!1,lift:.06,minW:.42});i.W.frameBox(m.W*1.1,m.H*1.3+.5,[0,m.H*.32,.4],{fx:i.fx,fy:i.fy,el:6}),h()};let f=()=>Ne(".lb").forEach(m=>{m.classList.toggle("on",m.dataset.k===r),m.classList.toggle("heard",o||s.has(m.dataset.k))}),u=async m=>{r=m,a=t.indexOf(m),f(),o||p();let g=i.gen;try{let v=await i.S.clip(m,1);if(g!==i.gen||!v)return!1;i.fam(Oe(m)),i.later(1800,()=>{r===m&&(s.add(m),e.heard[m]=1,Xe.save(),f(),p())});let _=await v.done;return _&&g===i.gen&&r===m&&(r=null,f()),_}catch{return g===i.gen&&r===m&&(r=null,i.S.stopAll(),f(),i.where("소리를 불러오지 못했어요. 다시 눌러 주세요.")),!1}},d=()=>{te(".lead",l).hidden=!0,l.scrollTop=0},p=()=>{let m=!o&&!ei(i)&&s.size<2;if(Ne(".so",l).forEach(g=>{let v=+g.dataset.i;Ne(".opt",g).forEach(_=>{let M=+_.dataset.v,S=o?M===_c[v][1]:n[v]===M;_.disabled=m||o,_.classList.toggle("yes",S),_.setAttribute("aria-pressed",S)})}),o){c.innerHTML="<strong>멜로디는 하나, 색은 여럿이에요.</strong> 멜로디와 박자가 같아도 다르게 들리는 소리의 느낌을 <strong>음색</strong>이라고 해요. 음색이 다르면 파형도 달라요. (플루트는 한 옥타브 위에서 불었어요.)",d(),i.where(""),i.main("브리튼은 어떻게 썼을까",()=>i.next()),i.skip("");return}i.where(m?`먼저 두 악기를 들어 보세요 · ${s.size} / 2`:""),Object.keys(n).length===3?i.main("확인하기",b):i.main(a<0?"플루트부터 들어 보기":"다른 악기 듣기",()=>u(t[(a+1)%t.length])),i.skip(ei(i)?"넘어가기":"",()=>i.next())},b=async()=>{let m=_c.findIndex((v,_)=>n[_]!==v[1]);if(m<0){o=!0,e.ans.timbre=1,Xe.save(),f(),p(),i.lay(i.mode);return}delete n[m],p(),c.textContent=_c[m][2],d(),i.lay(i.mode);let g=i.gen;m===2&&await u("flute")&&g===i.gen&&u("oboe")};Ne(".so .opt",l).forEach(m=>{m.onclick=()=>{n[+m.closest(".so").dataset.i]=+m.dataset.v,p()}}),i.T&&(te(".key",l).onclick=()=>{o=!0,f(),p()}),i.tap=m=>m&&t.includes(m)&&u(m),i.fit(),p(),i.oncut=()=>{r=null,f()}}var Ur="4vbvhU22uAM",kr="WDR 쾰른 방송교향악단 · 유카페카 사라스테 지휘 (2010년 쾰른 실황, ARD Klassik)";var Oy=["horn","trumpet","trombone","tuba"],By=["timpani","bassdrum","cymbals","tambourine","triangle","snare","woodblock","xylophone","castanets","tamtam","whip"],Ka={theme:{yt:Ur,start:0,end:117.1,title:"브리튼은 멜로디를 이렇게 돌렸어요",lead:"1945년, 브리튼은 퍼셀의 멜로디를 빌려 와 악기군마다 한 번씩 연주하게 했어요. 빛의 색이 언제 바뀌는지 보세요.",credit:kr,next:"목관악기 만나러 가기",cues:[{t:1.5,name:"모두 함께",text:"네 악기군이 한꺼번에 울려 흰빛이에요."},{t:23.9,f:"wood",name:"목관악기",text:"관 속의 공기가 떨려요."},{t:47.1,f:"brass",name:"금관악기",text:"입술이 떨려요."},{t:66.2,f:"strings",name:"현악기",text:"줄이 떨려요. 하프도 함께예요."},{t:83.8,f:"perc",name:"타악기",text:"멜로디의 음 대신 리듬이 남아요."},{t:98.9,name:"다시 모두",text:"처음 들은 합주와 견줘 보세요."}]},wood:{yt:Ur,start:117.4,end:295.5,show:["oboe","bassoon","piccolo","clarinet","flute"],vq:{id:"oboe",t:[23.9,35],o:["느리게 노래해요","빠르게 굴러가요","행진하듯 걸어요"],ok:"맞아요. 같은 멜로디인데 느려지니 쓸쓸한 노래처럼 들려요."},title:"브리튼의 무대: 목관악기",game:1,lead:"브리튼은 퍼셀의 멜로디를 악기마다 새 모습으로 바꿔 들려줘요. 이렇게 멜로디의 모습을 바꿔 가는 것을 <strong>변주</strong>라고 해요.",credit:kr,next:"현악기 만나러 가기",cues:[{t:117.6,f:"wood",ids:["flute","piccolo"],who:"flute",name:"플루트·피콜로"},{t:150.5,f:"wood",ids:["oboe"],who:"oboe",name:"오보에"},{t:212,f:"wood",ids:["clarinet"],who:"clarinet",name:"클라리넷"},{t:255.8,f:"wood",ids:["bassoon"],who:"bassoon",name:"바순"}]},strings:{yt:Ur,start:306.6,end:577.5,show:["cello","harp","violin","bass","viola"],vq:{id:"violin",t:[66.2,75.2],o:["춤추듯 화려해요","아주 조용해요","한 음만 길게 끌어요"],ok:"맞아요. 폴란드 춤인 폴로네즈처럼 화려해졌어요."},title:"브리튼의 무대: 현악기",game:1,lead:"이번에도 악기마다 새 변주가 이어져요. 소리가 점점 높아지는지 낮아지는지도 들어 보세요.",credit:kr,next:"1차시 마무리하기",cues:[{t:306.8,f:"strings",ids:["violin"],who:"violin",name:"바이올린"},{t:341,f:"strings",ids:["viola"],who:"viola",name:"비올라"},{t:402,f:"strings",ids:["cello"],who:"cello",name:"첼로"},{t:471.4,f:"strings",ids:["bass"],who:"bass",name:"더블베이스"},{t:530.6,f:"strings",ids:["harp"],who:"harp",name:"하프"}]},brass:{yt:Ur,start:577.8,end:727.9,show:["trombone","horn","tuba","trumpet"],vq:{id:"trumpet",t:[47.1,56.8],o:["말이 달리듯 빨라요","자장가처럼 느려요","점점 느려져요"],ok:"맞아요. 작은북과 함께 말이 달리듯 빨라졌어요."},title:"브리튼의 무대: 금관악기",game:1,lead:"같은 금관악기인데도 변주마다 느낌이 아주 달라요. 누가 주인공인지 들어 보세요.",credit:kr,next:"타악기 만나러 가기",cues:[{t:578.6,f:"brass",ids:["horn"],who:"horn",name:"호른"},{t:627.9,f:"brass",ids:[],name:"전주",q:1,text:"작은북과 현악기가 먼저 달려요. 트럼펫을 기다려 보세요.",g:"작은북과 현악기가 먼저 달려요. 곧 새 주인공이 나와요."},{t:630,f:"brass",ids:["trumpet"],who:"trumpet",name:"트럼펫"},{t:658,f:"brass",ids:["trombone"],also:["tuba"],who:"trombone",name:"트롬본·튜바"},{t:673,f:"brass",ids:["trombone","tuba"],who:"trombone",name:"튜바도 함께",q:1}]},perc:{yt:Ur,start:728.3,end:847.2,show:By,title:"브리튼의 무대: 타악기",lead:"타악기 열한 가지가 차례로 나오고, 사이사이 팀파니가 되돌아와요. 둘씩 짝지어 나오는 악기가 많아요. 어떤 짝이 가장 마음에 드나요?",credit:kr,next:"다시 모두 모으기",cues:[{t:732.2,f:"perc",ids:["timpani"],name:"팀파니"},{t:747.7,f:"perc",ids:["bassdrum","cymbals"],name:"큰북·심벌즈"},{t:755.9,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:759.4,f:"perc",ids:["tambourine"],name:"탬버린"},{t:763.2,f:"perc",ids:["triangle"],name:"트라이앵글"},{t:767.1,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:771.6,f:"perc",ids:["snare"],name:"작은북"},{t:776.1,f:"perc",ids:["woodblock"],name:"우드블록"},{t:778.8,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:782.6,f:"perc",ids:["xylophone"],name:"실로폰"},{t:790.7,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:794.8,f:"perc",ids:["castanets"],name:"캐스터네츠"},{t:800.7,f:"perc",ids:["tamtam"],name:"공(탐탐)"},{t:802.5,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:809.7,f:"perc",ids:["whip"],name:"채찍"},{t:814.4,f:"perc",name:"다 함께"},{t:826.6,f:"perc",name:"하나씩 사라져요",text:"악기들이 차례로 짧게 울리고 사라져요."},{t:833.6,f:"perc",ids:["triangle","xylophone"],name:"트라이앵글·실로폰",q:1,text:"트라이앵글과 실로폰만 남아요. 이제 다시 모일 차례예요."}]},fugue:{yt:Ur,start:847.6,end:1004.6,title:"브리튼의 푸가",lead:"한 악기가 새 멜로디를 시작하면 다음 악기들이 <strong>같은 멜로디</strong>를 차례로 이어받으며 들어와요. 이렇게 꼬리를 물고 쌓는 짜임을 <strong>푸가</strong>라고 해요.",credit:kr,next:"불 끈 무대로",build:1,cues:[{t:847.7,f:"wood",ids:["piccolo"],name:"피콜로",text:"가장 높은 악기가 혼자 시작해요."},{t:853,f:"wood",ids:["flute"],name:"플루트"},{t:862,f:"wood",ids:["oboe"],name:"오보에"},{t:867.2,f:"wood",ids:["clarinet"],name:"클라리넷"},{t:877.5,f:"wood",ids:["bassoon"],name:"바순",text:"화면에는 다른 연주자가 보여도 소리는 바순이에요."},{t:888,f:"strings",ids:["violin"],name:"바이올린"},{t:896.1,f:"strings",ids:["viola"],name:"비올라"},{t:901.4,f:"strings",ids:["cello"],name:"첼로"},{t:906.6,f:"strings",ids:["bass"],name:"더블베이스",text:"화면에는 다른 연주자가 보여도 소리는 더블베이스예요."},{t:918.3,f:"strings",ids:["harp"],name:"하프"},{t:930.4,f:"brass",ids:["horn"],name:"호른"},{t:935.8,f:"brass",ids:["trumpet"],name:"트럼펫"},{t:944.2,f:"brass",ids:["trombone","tuba"],name:"트롬본·튜바"},{t:949.5,f:"perc",ids:["timpani","bassdrum","cymbals","snare","tambourine","xylophone"],name:"타악기"},{t:959.4,f:"brass",ids:Oy,name:"금관: 퍼셀의 멜로디",text:"바쁜 푸가 위로 금관이 처음의 퍼셀 멜로디를 다시 노래해요."},{t:988.6,name:"모두 함께",text:"네 빛이 모두 모여 흰빛으로 끝나요."}]}};var Am=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function yc(i){return e=>{let t=Ka[i],n=e.W,s=e.D,r=t.show||null,a=!!t.game,o=t.cues,l=o.map((U,re)=>re).filter(U=>!o[U].q&&o[U].ids&&o[U].ids.length),c=new Set,h=new Set,f=t.vq,u=f?o.findIndex(U=>U.who===f.id):-1,d=f&&!s.ans["var"+i]?0:2,p=a&&!ei(e),b=-1,m=-1,g=!1,v=0,_=0,M=!1;e.house(0);let S=e.sheet(`<h2>${t.title}</h2><p class="sub lead">${t.lead}</p><div class="tube"></div><p class="now" aria-live="polite"></p><div class="vq" hidden></div>${r&&r.length<7?"":`<ol class="cues">${o.map((U,re)=>`<li ${U.q?"hidden ":""}${U.f?`data-f="${U.f}"`:""}><button type="button" data-i="${re}"><time>${Am(U.t)}</time>${U.name}</button></li>`).join("")}</ol>`}<p class="sub by">${a?'<button type="button" class="tx mode"></button> · ':""}칠판으로 다 같이 봐도 좋아요 · ${t.credit}</p>`,{mode:"film"}),y=!1,x=()=>{e.where(""),P.f?P.cmd("playVideo"):P.open(P.t,!0),e.later(6e3,()=>{b<0&&e.where("영상 화면을 한 번 눌러 주세요")})},T=()=>d===1||d===1.5,C=()=>{if(!y||T())return;let U=t.next||"다음",re=()=>e.next(),Se=l[l.length-1],pe=p?c.has(m):m>=0;if(b<0){e.main("연주 켜기",x),e.skip(e.T?U:"넘어가기",re);return}if(d===0&&u>=0&&(p?c.has(u):m>=u)){e.main("퍼셀의 멜로디와 견주기",N),e.skip("넘어가기",re);return}if(M||ei(e)||(a?m===Se&&pe:b>=o.length-1)){e.main(U,re),e.skip("");return}a&&pe?e.main(p?"다음 주인공 찾기":"다음 악기 듣기",()=>P.seek(o[m+1].t-.6,t.end)):e.main(""),e.skip("넘어가기",re)},w=()=>d>0&&!!f&&b>=0&&_<t.start-2,A=()=>{e.fam(Oe(f.id)),P.seek(f.t[0],f.t[1])},N=()=>{d=1,e.where("");let U=te(".vq",S),re=o[l[l.indexOf(u)+1]];U.hidden=!1,S.classList.add("asks"),U.innerHTML=`<p class="q">퍼셀의 멜로디가 어떻게 달라졌나요?</p><div class="row"><button type="button" class="bt a">퍼셀의 멜로디</button><button type="button" class="bt b">브리튼의 변주</button></div><div class="opts">${Bt(f.o).map(H=>`<button type="button" class="opt">${H}</button>`).join("")}</div><p class="fb" aria-live="polite"></p>`;let Se=te(".fb",U),pe=()=>{d=2,U.hidden=!0,S.classList.remove("asks"),P.seek(re?re.t:o[u].t,t.end),q(),C(),e.fit()};te(".a",U).onclick=A,te(".b",U).onclick=()=>{P.seek(o[u].t,(re?re.t:t.end)-.4)},Ne(".opt",U).forEach(H=>{H.onclick=()=>{let le=H.textContent,me=le===f.o[0];if(s.ans["var"+i]||(s.ans["var"+i]=le,Xe.save()),!me){H.classList.add("nope"),H.disabled=!0,Se.textContent="퍼셀의 멜로디를 다시 듣고 견줘 보세요.",A();return}H.classList.add("yes"),Ne(".opt",U).forEach(Qe=>{Qe.disabled=!0}),Se.textContent=f.ok,d=1.5,re?(e.main("이어서 보기",pe),e.skip(t.next||"다음",()=>e.next())):(e.main(t.next||"다음",()=>e.next()),e.skip("")),e.fit()}}),e.main("퍼셀의 멜로디 듣기",A),e.skip("넘어가기",pe),e.fit(),S.scrollTop=U.offsetTop+U.offsetHeight>S.clientHeight?U.offsetTop-6:0,A()},L=(U,re="")=>{let Se=te(".now",S);Se.innerHTML!==U&&(Se.innerHTML=U,Se.className="now "+re)},O=U=>!p||c.has(U),z=U=>l.filter(re=>s.found[i+re]).length,j=U=>l.find(re=>o[re].ids.includes(U)||(o[re].also||[]).includes(U)),$=()=>{if(!r||r.length>6)return e.L.set([]);e.L.set(r.map(U=>{let re=j(U),Se=o[b];return{key:U,f:Oe(U),cls:[Se&&Se.ids&&Se.ids.includes(U)&&O(m)?"on heard":"",s.found[i+re]?"heard":""].join(" "),hw:34,at:()=>Xa(e,U),html:`<span>${rt[U].short||Ee(U)}</span>${p?ss(U,46,14):`<span class="mk">${re!=null?Am(o[re].t):""}</span>`}`,click:()=>B(U)}}))};e.fit=()=>{if(e.port){let U=innerHeight,re=S.getBoundingClientRect().top,Se=U-re+(r?40:6);document.body.style.setProperty("--sh",`${Math.round(U-re-14)}px`),e.fy=Math.max(.14,1-(Se+56)/U)*.94,n.setOffset(0,(Se-56)/U)}r?Nr(e,r,6):e.wide({el:16}),$()};let ne=U=>U.text||(U.who&&Dt[U.who].br?Dt[U.who].br[1]:""),D=()=>{let U=o[b];if(!U)return L(p?"이름을 가렸어요. 소리를 듣고 <strong>주인공</strong>을 눌러요. 처음에 맞혀야 찾은 것으로 세요.":"연주를 켜면 지금 나오는 이름이 여기에 나와요.");O(m)||U.q?L(U.q&&p&&U.g?U.g:U.q&&!O(m)?"":`<b class="fam">${U.name}</b> ${ne(U)}`):L(v>1?`실마리: ${Ze(Dt[U.ids[0]].tim.slice(0,2).join(", "))} 소리를 내는 악기예요.`:"지금 주인공은 누구일까요? 들리면 그 악기를 눌러요.")},F=U=>{if(U===b)return;b=U;let re=o[U];re&&!re.q&&(p&&m>=0&&U>m&&c.add(m),m=U,v=1),Ne(".cues li",S).forEach((Se,pe)=>{Se.classList.toggle("on",pe===U),pe===U&&Se.parentNode.scrollWidth>Se.parentNode.clientWidth&&Se.parentNode.scrollTo({left:Se.offsetLeft-Se.parentNode.clientWidth/2,behavior:Wt?"auto":"smooth"})}),e.fam(re&&(O(m)||!re.ids)&&re.f||""),D(),$(),se&&se.on(U),C()},B=U=>{if(!U||r&&!r.includes(U))return;if(p&&b>=0&&(m<0||o[b].q)){L("곧 다음 주인공이 나와요. 소리가 바뀌면 눌러요.");return}if(p&&b>=0&&!c.has(m)){let Se=o[m];if(Se.ids.includes(U)||(Se.also||[]).includes(U)){c.add(m),h.has(m)||(s.found[i+m]=1,Xe.save()),C(),e.fam(Se.f),$();let pe=te(`.lb[data-k="${U}"]`);pe&&pe.classList.add("bang"),L(`<b class="fam">맞아요, ${Se.name}.</b> ${ne(Se)}${h.has(m)?' <span class="soft2">(첫 답이 아니어서 세지는 않았어요)</span>':""}`),q()}else{h.add(m);let pe=te(`.lb[data-k="${U}"]`);pe&&(pe.classList.remove("no"),pe.offsetWidth,pe.classList.add("no")),L("아직 아니에요. 조금 더 들어 봐요.")}return}if(p){b<0&&L("먼저 연주를 켜요.");return}let re=j(U);re!=null&&(P.seek(o[re].t,t.end),F(re))},q=()=>{p&&e.where(`첫 답에 찾은 곳 ${z()} / ${l.length}`)},P=e.tube=new Cr(te(".tube",S),{id:t.yt,start:t.start,end:t.end,title:t.title,cover:`assets/c/${i}.webp`},U=>{if(_=U,w())return;let re=-1;o.forEach((Se,pe)=>{_>=Se.t-.2&&(re=pe)}),F(re),p&&m>=0&&!c.has(m)&&v===1&&_>o[m].t+12&&(v=2,D()),!M&&_>=t.end-.6&&(M=!0,p&&(c.add(m),C(),$(),L(`진짜 연주에서 ${l.length}곳 가운데 <strong>${z()}곳</strong>을 첫 답에 찾았어요.`)),C()),_<t.end-3&&(M=!1)},U=>{g=U===1}),G=t.build?0:1,Q=r?-1.6:-3;e.every(()=>{let U=o[b],re={};if(w()){n.setGhost(0),g&&Rt[Oe(f.id)].forEach(Se=>{re[Se]=.6}),n.setLevels(re);return}if(g&&U){if(!O(m)&&!U.q){n.setLevels({}),n.setGhost(.7,U.ids[0],0,r?-1.4:-2.6);return}n.setGhost(0),!G&&U.ids&&o.slice(0,b).forEach(Se=>(Se.ids||[]).forEach(pe=>{re[pe]=.26})),U.q&&p&&!O(m)||(U.ids||(U.f?Rt[U.f]:$e)).forEach(Se=>{re[Se]=U.ids||U.f?.72:.5})}else n.setGhost(b<0?.55:.3,"cello",Q,1);n.setLevels(re),se&&se.at(_)}),Ne(".cues button",S).forEach(U=>{U.onclick=()=>{let re=+U.dataset.i;P.seek(o[re].t,t.end),F(re)}});let J=()=>{let U=te(".mode",S);U&&(U.textContent=p?"이름 보고 듣기":"이름 가리고 듣기",U.onclick=()=>{p=!p,b=-1,J(),D(),$(),q(),p||e.where(""),C()})};J();let se=null;if(t.build){S.classList.add("fug");let U=o.filter(H=>H.t<955),re=H=>((H-t.start)/(t.end-t.start)*100).toFixed(2),Se=document.createElement("div");Se.className="stairs",Se.innerHTML=`<p class="sub">굵은 띠가 모두 <strong>같은 멜로디</strong>예요. 계단처럼 이어받으며 들어와요.</p><div class="st">${U.map(H=>`<button type="button" data-f="${H.f}" data-i="${o.indexOf(H)}" style="--x:${re(H.t)}%"><i></i><span>${H.name}</span></button>`).join("")}<button type="button" class="gold" data-f="brass" data-i="${o.findIndex(H=>H.t>955)}" style="--x:${re(959.4)}%"><i></i><span>퍼셀의 멜로디</span></button><b class="ph" aria-hidden="true"></b></div>`;let pe=e.fit;document.body.append(Se),e.fit=()=>{let H=!!(e.port||e.short);if(te(".cues",S).hidden=!H,H?Se.setAttribute("aria-hidden","true"):Se.removeAttribute("aria-hidden"),Ne(".st button",Se).forEach(Qe=>{Qe.tabIndex=H?-1:0}),e.port){pe(),Se.style.setProperty("--h",`${Math.round(S.getBoundingClientRect().top-58-18)}px`);return}let le=S.getBoundingClientRect().right+12,me=Se.offsetHeight/innerHeight;n.setOffset(le/innerWidth,me+.04),e.wide({el:13,fy:Math.max(.3,1-me-.3)*.9})},Ne(".st button",Se).forEach(H=>{H.onclick=()=>{let le=+H.dataset.i;P.seek(o[le].t,t.end),F(le)}}),e.off.push(()=>Se.remove()),se={at:H=>{Se.style.setProperty("--p",`${Math.max(0,Math.min(100,re(H)))}%`)},on:H=>Ne(".st button",Se).forEach(le=>{le.classList.toggle("in",+le.dataset.i<=H),le.classList.toggle("on",+le.dataset.i===H)})}}r&&r.length>6&&S.classList.add("one"),e.tap=r?B:null,D(),q(),e.lay("film"),e.fit(),e.off.push(()=>{P.kill(),e.tube=null}),y=!0,C()}}var xn="클리블랜드 오케스트라",Ds="미네소타 오케스트라",gf="블랙 스왐프 퍼커션(타악기 회사)",Cm={piccolo:["Dw-wheB4gcM",5,20.4,Ds,"비발디 피콜로 협주곡 C장조"],flute:["XlTzSymTpT4",5,17.9,Ds,"바흐 관현악 모음곡 2번 〈바디네리〉"],oboe:["Z4ZbiE3nG2g",160.2,188.6,xn,""],clarinet:["8QllTg1ni9A",92.4,112.9,xn,"프로코피예프 〈로미오와 줄리엣〉"],bassoon:["ZXkneglFCEU",8.6,34.3,Ds,"도니체티 〈남몰래 흐르는 눈물〉"],violin:["7nZMISOBA1A",225.3,245.4,xn,"모차르트 바이올린 협주곡"],viola:["tNDQP8fADVc",89.5,112.8,xn,""],cello:["YWxbh86BlH8",116.4,140.2,xn,"〈오버 더 레인보〉"],bass:["RzaGcvluSdc",208.2,235.9,xn,"생상스 〈코끼리〉"],harp:["-08Os0q3ROs",79.3,117.6,xn,""],horn:["Rt7_KK67Pg0",89,117.3,xn,""],trumpet:["FtpMRm_j6KM",423.3,456.7,Ds,"무소륵스키 〈전람회의 그림〉"],trombone:["m6HgVhRCX04",186.3,218.3,Ds,"드파예 〈두 개의 춤〉"],tuba:["OL81oGvSukY",57.2,87.8,xn,""],timpani:["X7LOAHSgPM8",282.4,308.8,Ds,""],snare:["v_h1EfMKmK4",84.1,91.2,xn,""],bassdrum:["v_h1EfMKmK4",168.2,182.8,xn,""],cymbals:["v_h1EfMKmK4",137.7,144.4,xn,""],triangle:["v_h1EfMKmK4",126.2,137.5,xn,""],tambourine:["v_h1EfMKmK4",91.5,103.6,xn,""],tamtam:["v_h1EfMKmK4",69,83.8,xn,""],xylophone:["06KJiJUUxl4",228.3,254,Ds,"그린 〈통나무집 블루스〉"],castanets:["wxyBljNmGfE",14,36.5,gf,""],whip:["tPHfwEBE7QM",2.3,26.7,gf,""],woodblock:["z999WNJKCvw",.4,21.7,gf,""]};var Ct={flute:{t:"드뷔시 〈시링크스〉",by:"세라 배싱스웨이트",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Debussy_-_Syrinx.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},oboe:{t:"페를링 오보에 연습곡 작품 31 중 28번",by:"에런 힐",lic:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Ferling_Oboe_Study_No_28_Aaron_Hill.ogg",lurl:"https://creativecommons.org/licenses/by/3.0/"},clarinet:{t:"거슈윈 〈랩소디 인 블루〉",by:"미국 해병대 군악대",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:US_Marine_Band_Rhapsody_in_Blue.oga",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},bassoon:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Carl_Nielsen_-_Wind_Quintet_-_3._Praeludium_-_Adagio._Tema_con_variazioni_-_Un_poco_andantino.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},violin:{t:"바흐 〈무반주 바이올린 소나타 1번〉 1악장",by:"이름이 알려지지 않은 연주자",lic:"CC0 1.0",url:"https://commons.wikimedia.org/wiki/File:J._S._Bach_%E2%80%93_Violin_Sonata_No.1_in_G_minor,_BWV_1001,_I._Adagio.ogg",lurl:"https://creativecommons.org/publicdomain/zero/1.0/"},viola:{t:"바흐 〈무반주 첼로 모음곡 5번〉 전주곡(비올라로 연주)",by:"일라이어스 골드스타인",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Bach_-_Cello_Suite_No._5_-_1._Prelude.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},cello:{t:"바흐 〈무반주 첼로 모음곡 1번〉 전주곡",by:"존 미셸",lic:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:JOHN_MICHEL_CELLO-J_S_BACH_CELLO_SUITE_1_in_G_Prelude.ogg",lurl:"https://creativecommons.org/licenses/by-sa/3.0/"},bass:{t:"베토벤 〈교향곡 8번〉 4악장의 더블베이스 부분",by:"발터 바흐쾨니히",lic:"CC BY 4.0",url:"https://doi.org/10.14279/depositonce-6729",lurl:"https://creativecommons.org/licenses/by/4.0/"},harp:{t:"라벨 〈서주와 알레그로〉",by:"캐런 그림지(미국 해병대 군악대)",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:US_Marine_Band_Introduction_and_Allegro_(Ravel).opus",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},horn:{t:"바그너 〈지크프리트〉의 뿔피리 신호",by:"미국 해병대 군악대",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:Siegfried_Fantasie_(military_band_pastiche).ogg",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},trumpet:{t:"하이든 〈트럼펫 협주곡〉 1악장",by:"에스테반 바타얀, 갈리시아 왕립 필하모니아",lic:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Real_Filharmon%C3%ADa_de_Galicia_-_Haydn's_Trumpet_Concerto_in_E-flat_major,_Hob.VIIe-1_-_I._Allegro.ogg",lurl:"https://creativecommons.org/licenses/by/3.0/"},trombone:{t:"프라이어 〈스코틀랜드의 블루벨〉",by:"데니스 스미스",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Arthur_Pryor_-_Blue_Bells_of_Scotland,_for_Trombone_and_Band.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/",look:1},tuba:{t:"텔레만 코랄의 튜바 부분",by:"아드리안 마이보름",arr:"루돌프 마우어스베르거",lic:"CC BY 4.0",url:"https://www.audiolabs-erlangen.de/resources/MIR/2025-ChoraleBricks/Telemann_DerLiebenSonneLichtUndPracht",lurl:"https://creativecommons.org/licenses/by/4.0/"},timpani:{t:"베토벤 〈교향곡 8번〉 1악장의 팀파니 부분",by:"파울 브람뵈크",lic:"CC BY 4.0",url:"https://doi.org/10.14279/depositonce-6729",lurl:"https://creativecommons.org/licenses/by/4.0/"},xylophone:{t:"생상스 〈동물의 사육제〉 중 '화석'",by:"시애틀 청소년 교향악단",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Saint-Saens_-_The_Carnival_of_the_Animals_-_12_Fossiles.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/",look:"피아노와 현악기도 함께 나와요"}},Mc={flute:{},oboe:{},clarinet:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단"},bassoon:{},violin:{},viola:{},cello:{},harp:{},horn:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단"},trumpet:{},tuba:{},bass:{},timpani:{}},Or=Object.keys(Mc),Pm=[["악기 소리","Versilian Studios의 VSCO 2 CE·VCSL(CC0), 아이오와대학교 전자음악 스튜디오의 악기 녹음, freesound의 Noted451·SamuelGremaud·JarredGibb(CC0)"],["문제에 나오는 진짜 연주 토막","열 악기의 같은 멜로디, 함께 연주하는 토막, 그리고 다른 대목 가운데 일부는 바흐 〈푸가의 기법〉(로체스터 대학교 URMP 녹음 자료, CC0)이에요. 네 관악기의 찬송 멜로디는 크뤼거의 곡이에요(ChoraleBricks 녹음 자료, 연주 크리스티나 멩거젠·하이케 발케·니콜 크로이스·슈테판 발케, 자료를 만든 사람 Balke·Berndt·Müller, CC BY 4.0). 나머지는 아래 '진짜 연주'와 같은 녹음의 다른 대목이고, 클라리넷과 호른은 닐센 〈목관 5중주〉 3악장(카리온 목관 5중주단, CC BY-SA 2.0)에서도 골랐어요. 소리는 짧게 자르고 크기를 고르고 울림을 조금 더했어요. 파일마다의 출처는 assets/a/CREDITS.txt에 있어요"],["연주 영상","유튜브 WDR·ARD Klassik, 클리블랜드 오케스트라, 미네소타 오케스트라, 블랙 스왐프 퍼커션"],["글꼴과 도구","Asta Sans(OFL), three.js(MIT)"]];var bf=i=>Mc[i]?1:"",Im=i=>({...Ct[i],...Mc[i]}),Lm=["piccolo","flute","oboe","clarinet","bassoon","violin","viola","cello","bass","harp","horn","trumpet","trombone","tuba","timpani","bassdrum","cymbals","tambourine","triangle","snare","xylophone","tamtam","whip","woodblock","castanets"],yi={멜로디:["violin","flute","trumpet"],화음:["oboe","clarinet","piccolo","viola","harp","horn","trombone"],낮은음:["bassoon","cello","bass","tuba"],리듬:["timpani","bassdrum","cymbals","tambourine","triangle","snare","xylophone","tamtam","whip","woodblock","castanets"]},zy={piccolo:-9,flute:-5,oboe:-6,clarinet:-6,bassoon:-6,violin:0,viola:-4,cello:-3,bass:-4,harp:-8,horn:-6,trumpet:-4,trombone:-7,tuba:-7,timpani:-5,bassdrum:-8,cymbals:-11,tambourine:-13,triangle:-14,snare:-12,xylophone:-13,tamtam:-14,whip:-12,woodblock:-13,castanets:-13},Sc=i=>Math.pow(10,(zy[i]-5)/20),Gy=i=>{let e=0,t=0;for(let n of i){let s=gc.includes(n),r=Sc(n);e+=r*r*(s?.01:.005),t=Math.max(t,r*(s?.62:.89))}return e?Math.min(5.6,.8/t,Math.max(1,Math.pow(10,.75*(-17.6-10*Math.log10(e))/20))):1},Dm={wood:"분홍빛",strings:"청록빛",brass:"푸른빛",perc:"노란빛"},Hy=i=>Oe(i)==="perc"?Ps[i]:`${{wood:"관 속의 공기가 떨리는 소리예요.",strings:"줄에서 나는 소리예요. 활로 문지르거나 손가락으로 퉁겨요.",brass:"입술을 떨어 내는 소리예요."}[Oe(i)]} ${Dt[i].tim.slice(0,2).join(", ")} 소리지요.`,xf=["바닥이 사라진 듯 허전해요","멜로디가 안 들려요","빨라졌어요"];function _f(i,e){let t=i.gen;if(Wt){i.house(1),e&&e();return}let{T:n,L:s,put:r}=mf("흰빛");n.classList.add("pre","mid"),r(1.1),s.forEach(a=>{a.style.opacity=0}),i.off.push(()=>n.remove()),i.later(60,()=>{n.classList.remove("pre"),n.classList.add("one"),s.forEach(a=>{a.style.opacity=1}),r(0)}),i.later(1250,()=>{i.house(1),n.classList.add("out"),e&&t===i.gen&&e()}),i.later(2300,()=>n.remove())}function Um(i){let e=i.D,t=new Set,n=Lm.filter(dt),s=yi.낮은음,r=yi.멜로디,a=!1,o=null,l="",c="",h=e.ans.low?9:0,f=[],u=0;i.house(0),i.sheet(`<h1>다시 흰빛으로</h1><div class="top" aria-live="polite"><p>브리튼은 끝에서 악기를 차례차례 다시 불러 모아요. <strong>피콜로부터</strong> 불러 보세요. 네 악기군의 빛이 다 모이면 무슨 색이 될까요?</p></div><div class="band">${Object.keys(yi).map(H=>`<div><button type="button" class="tx role" data-r="${H}"></button><div class="set">${yi[H].filter(dt).map(le=>Ir(le)).join("")}</div></div>`).join("")}</div><p class="sub">악기 소리를 하나씩 이어 붙여 만든 연습용 합주예요. 브리튼의 푸가는 다음 영상에서 들어요.</p><div class="wl wait"><p class="q" aria-live="polite"></p><div class="mix4">${gn.map(H=>`<button type="button" class="opt" data-f="${H}">${Et(H)}</button>`).join("")}<button type="button" class="tx list">악기 다시 고르기</button></div></div>`);let d=0,p=!1,b={};i.fit=()=>{d?vc(i):i.wide()},i.fit();let m=i.el,g=te(".wl",m),v=()=>!h||h===9,_=te(".top",m),M=_.innerHTML,S=()=>gn.filter(H=>[...t].some(le=>Oe(le)===H)),y=H=>yi[H].some(le=>t.has(le)),x=H=>{f=yi[H].filter(le=>t.has(le)),f.forEach(le=>{t.delete(le),i.S.stop("b",le,.3)})},T=()=>{f.forEach(H=>re(H,!0)),f=[]},C=[null,['<p class="q">잠깐, <strong>낮은음</strong>을 빼면 어떻게 될까요?</p>',"낮은음 빼 보기",()=>{x("낮은음"),O(2)}],[`<p class="q">낮은음이 빠졌어요. 무엇이 달라졌나요?</p><div class="opts">${xf.map(H=>`<button type="button" class="opt">${H}</button>`).join("")}</div><p class="fb" aria-live="polite"></p>`,"",null],['<p class="q">낮은음은 소리의 바닥을 받쳐 줘요. 이번에는 <strong>멜로디</strong>를 빼 볼까요?</p>',"멜로디 빼 보기",()=>{x("멜로디"),O(4)}],['<p class="q">반주만 남았어요. 노래할 사람이 사라진 것 같지요? 이렇게 악기마다 맡은 <strong>역할</strong>이 있어요. 역할은 곡에 따라 바뀌어요. 브리튼의 무대에서는 늘 밑을 받치던 더블베이스도 주인공이 됐어요.</p>',"멜로디 돌려놓기",()=>{T(),O(9)}]],w=H=>{h&&h!==9||(_.innerHTML=H?'<p class="q">네 빛이 모두 모이니 <strong>흰빛</strong>이 됐어요. 오케스트라의 소리는 이렇게 서로 다른 음색이 모여서 나요.</p>':"<p>이제 나머지 악기도 불러 모아요. 네 빛이 다 모이면 무슨 색이 될까요?</p>",i.lay(i.mode))},A=H=>{if(d===H)return;let le=m.contains(document.activeElement);d=H,b={},m.classList.toggle("whole",!!H),H||i.W.setWash(null),i.lay(H?"stage":"side"),i.fit(),le&&m.focus({preventScroll:!0})},N=H=>{let le=b[H];if(le){delete b[H],le.forEach(me=>re(me,!0));return}b[H]=n.filter(me=>t.has(me)&&Oe(me)===H),b[H].forEach(me=>{t.delete(me),i.S.stop("b",me,.3)}),J()},L=H=>{let le=gn.filter(Pt=>!H.includes(Pt)),me=[0,1,2].map(Pt=>H.reduce((Nt,cn)=>Nt+ln[cn].c[Pt],0)),Qe=Math.max(...me,1e-6),ht=g.classList.contains("wait");Ne(".mix4 .opt",g).forEach(Pt=>Pt.setAttribute("aria-pressed",H.includes(Pt.dataset.f))),i.W.setWash(H.length>3||!H.length?null:me.map(Pt=>Pt/Qe)),ht||i.house(H.length?1:0);let Ke=H.length>3?l||"네 악기군의 빛이 다 모이니 <strong>흰빛</strong>이 됐어요. 한 악기군을 빼면 무슨 색이 될까요?":H.length===3?`${ot(Et(le[0]),"이/가")} 빠지니 <strong>${Dm[le[0]]}</strong>이 됐어요. 소리는 어떻게 달라졌나요?`:H.length?`${H.map(Et).join(", ")}의 빛만 남았어요.`:"빛이 모두 꺼지고 조용해졌어요.",ut=te(".q",g);!ht&&ut.innerHTML!==Ke&&(ut.innerHTML=Ke)},O=H=>{if(h=H,H===9){w(a),J(),i.lay(i.mode);return}_.innerHTML=C[H][0],Ne(".opt",_).forEach(le=>{le.onclick=()=>{e.ans.low=le.textContent,Xe.save(),Ne(".opt",_).forEach(me=>{me.classList.toggle("yes",me===le)}),te(".fb",_).textContent=le.textContent===xf[0]?"맞아요. 밑을 받쳐 주던 소리가 사라졌어요.":le.textContent===xf[1]?"멜로디는 그대로 들려요. 밑에서 받쳐 주던 소리가 있었는지 다시 넣어 견줘 봐요.":"빠르기는 그대로예요. 다시 넣어서 아래쪽 소리를 견줘 봐요.",i.main("낮은음 돌려놓기",()=>{T(),O(3)})}}),i.sheet&&m.scrollTo({top:0}),J(),i.lay(i.mode)},z=H=>{te(".q",g).innerHTML=H},j=()=>{i.W.setWash(null),i.house(0),i.map=H=>{let le=0;for(let me in H)le=Math.max(le,H[me]);i.W.setLevels({}),i.W.setGhost(le,"horn",0,-2.8)},Ne(".mix4 .opt",g).forEach(H=>H.setAttribute("aria-pressed","false"))},$=()=>{i.map=null,i.W.setGhost(0)},ne=H=>{b[H]=n.filter(le=>t.has(le)&&Oe(le)===H),b[H].forEach(le=>{t.delete(le),i.S.stop("b",le,.8)})},D=H=>{let le=b[H];return delete b[H],le&&Promise.all(le.map(me=>re(me,!0)))},F=()=>{o={L:Bt(gn).slice(0,3),i:-1,hit:0,k:0},l="",te(".list",g).hidden=!0,q()},B=(H,le)=>H===o&&H.k===le,q=async()=>{let H=o,le=++H.k,me=i.gen;if(H.open=!1,H.f&&await D(H.f),!(me!==i.gen||!B(H,le))){if(++H.i>=H.L.length)return e.ans.hunt=`${H.hit}/${H.L.length}`,Xe.save(),l=`세 번 가운데 <strong>${H.hit}번</strong> 바로 알아들었어요. 네 소리가 모두 있어야 흰빛이에요.`,Q();H.f=H.L[H.i],H.miss=!1,j(),P(H,le)}},P=async(H,le)=>{let me=i.gen;H.open=!1,z(`<strong>${H.i+1} / ${H.L.length}</strong> 지금은 네 악기군이 모두 울려요. 잘 들어 두세요.`),i.main("듣는 중이에요",null,!1),i.skip("그만하기",Q),i.where(""),await ti(3e3),!(me!==i.gen||!B(H,le))&&(ne(H.f),z("방금 한 악기군이 사라졌어요. <strong>어떤 소리</strong>가 빠졌을까요?"),H.open=!0,i.main("다시 견줘 듣기",async()=>{let Qe=++H.k;H.open=!1,await D(H.f),me===i.gen&&B(H,Qe)&&P(H,Qe)}))},G=async H=>{let le=o,me=i.gen;if(!le.open)return;le.open=!1;let Qe=++le.k;if(H===le.f){le.miss||le.hit++,$(),L(gn.filter(Ke=>Ke!==H)),z(`맞아요. ${ot(Et(H),"이/가")} 빠져서 <strong>${Dm[H]}</strong>이 됐어요.`),i.main(le.i+1<le.L.length?"다음 소리 찾기":"다시 흰빛으로",q);return}le.miss=!0,z(`${ot(Et(H),"은/는")} 아직 울리고 있어요. 빠진 소리만 들려줄게요.`),i.main("듣는 중이에요",null,!1),[...t].forEach(Ke=>i.S.swell("b",Ke,.03,.3)),await D(le.f);let ht=()=>[...t].forEach(Ke=>i.S.swell("b",Ke,1,.4));if(me===i.gen){if(!B(le,Qe))return ht();if(await ti(2800),me===i.gen){if(!B(le,Qe))return ht();ne(le.f),ht(),z("방금 들은 소리가 빠졌어요. 어떤 악기군이었을까요?"),le.open=!0,i.main("다시 견줘 듣기",async()=>{let Ke=++le.k;le.open=!1,await D(le.f),me===i.gen&&B(le,Ke)&&P(le,Ke)})}}},Q=async()=>{let H=o;o=null,H&&(H.k++,$(),te(".list",g).hidden=!1,H.f&&await D(H.f),[...t].forEach(le=>i.S.swell("b",le,1,.3)),J())},J=()=>{if(o)return;i.S.lift(Gy(t)),Ne(".who",m).forEach(Ke=>{let ut=t.has(Ke.dataset.id);Ke.classList.toggle("on",ut),Ke.setAttribute("aria-pressed",ut)}),Ne(".role",m).forEach(Ke=>{let ut=yi[Ke.dataset.r].filter(dt),Pt=ut.filter(Nt=>t.has(Nt)).length;Ke.textContent=`${Ke.dataset.r} ${Pt?"빼기":"넣기"}`});let H=t.size,le=S(),me=le.length===4&&H>=12,Qe=gn.filter(Ke=>!le.includes(Ke)),ht=n.find(Ke=>!t.has(Ke));if(me||(p=!1),me&&v()&&!d&&!p&&(g.classList.toggle("wait",!a),A(1)),me!==a&&(a=me,me?(e.seen.white=1,Xe.save(),(!d||g.classList.contains("wait"))&&_f(i,()=>{g.classList.remove("wait"),a&&w(!0),d&&L(S())})):d||(i.house(0),w(!1))),d&&L(le),i.where(a?"네 빛이 모두 모여 흰빛이 됐어요":le.length===3&&H>7?`${Et(Qe[0])} 빛만 더 오면 흰빛이에요`:H?c?`${c} · ${H}가지`:`${H}가지 악기가 함께 울려요`:""),!h&&y("멜로디")&&y("화음")&&y("낮은음")&&(i.later(2200,()=>{h===.5&&(y("낮은음")?O(1):h=0)}),h=.5),h>=1&&h<9){C[h][1]?i.main(C[h][1],C[h][2]):te(".opt.yes",_)||i.main(""),i.skip("그냥 계속 부르기",()=>{T(),e.ans.low=e.ans.low||"건너뜀",O(9)});return}if(d&&!a){let Ke=gn.find(ut=>b[ut]);i.where(""),i.main(Ke?`${Et(Ke)} 다시 부르기`:"악기 다시 고르기",()=>Ke?N(Ke):U()),i.skip("진짜 푸가 듣기",()=>i.next());return}if(a&&d&&!e.ans.hunt&&!i.hunted){i.main("빠진 빛 찾기",()=>{i.hunted=1,F()}),i.skip("진짜 푸가 듣기",()=>i.next());return}a?i.main("진짜 푸가 듣기",()=>i.next()):le.length===3&&Qe[0]==="perc"&&!Lm.slice(0,14).filter(dt).some(Ke=>!t.has(Ke))?i.main("타악기 모두 부르기",()=>pe()):i.main(H?`${Ee(ht||n[0])} 부르기`:"피콜로부터 부르기",()=>re(ht,!0)),i.skip(a||H>=n.length?"모두 멈추기":H>4?"한꺼번에 부르기":e.seen.white||i.T?"진짜 푸가 듣기":"",a||H>=n.length?()=>{u++,t.clear(),i.S.stopAll(),se(),J()}:H>4?pe:()=>i.next())},se=()=>{d&&(A(0),a=!1,i.house(0),w(!1))},U=()=>{p=!0,A(0),i.house(a?1:0),w(a),J()};Ne(".mix4 .opt",g).forEach(H=>{H.onclick=()=>o?G(H.dataset.f):(l="",N(H.dataset.f))}),te(".list",g).onclick=U;let re=async(H,le)=>{if(!H)return;if(t.has(H)){if(le)return;t.delete(H),c="",i.S.stop("b",H),J();return}t.add(H);let me=Object.keys(yi).find(ht=>yi[ht].includes(H));c=Se?"":`${ot(Ee(H),"이/가")} ${ot(me,"을/를")} 맡았어요`,J();let Qe=i.gen;try{await i.S.loop("b",H,{g:Sc(H),fade:.1}),Qe===i.gen&&!t.has(H)&&i.S.stop("b",H)}catch{if(Qe!==i.gen)return;t.delete(H),J(),i.where("소리를 불러오지 못했어요.")}},Se=!1,pe=async()=>{let H=i.gen,le=++u;Se=!0;for(let me of n){if(H!==i.gen||le!==u)break;t.has(me)||(await re(me,!0),await ti(170))}le===u&&(Se=!1)};i.S.max=40,i.S.low=i.W.tier<2,i.oncut=()=>{u++,Se=!1,c=l="",o&&(o=null,$(),te(".list",g).hidden=!1),t.clear(),f=[],h&&h<9&&(h=0,_.innerHTML=M),se(),J()},i.off.push(()=>{i.W.setWash(null),t.clear(),i.S.lift(1,.1),i.S.max=14,i.S.low=!1}),i.tap=H=>H&&dt(H)&&(o?G(Oe(H)):d?N(Oe(H)):re(H)),Ne(".who",m).forEach(H=>{H.onclick=()=>re(H.dataset.id)}),Ne(".role",m).forEach(H=>{H.onclick=()=>{let le=yi[H.dataset.r].filter(dt),me=le.some(Qe=>t.has(Qe));le.forEach(Qe=>{t.has(Qe)===me&&re(Qe)})}}),J()}var Br=[["악기군 맞히기","네 악기군 가운데 어디인지 골라요."],["넷 가운데 하나","넷 가운데 누구의 소리인지 골라요."],["헷갈리는 짝","비슷한 두 소리를 구별해 들어요."],["둘이 함께","두 연주자가 동시에 연주해요. 둘 다 찾아요."],["누가 빠졌을까","함께 연주하다가 한 사람이 멈춰요. 누구일까요?"],["처음 듣는 대목","지금까지 나오지 않은 연주예요. 누구인지 골라요."]],km=["flute","oboe","clarinet","bassoon"],Om=[["violin","trumpet"],["viola","horn"],["cello","trombone"]],Vy=[...km,...Om.flat()],Nm=i=>Bt(Math.random()<.4?km:Om.map(e=>Vn(e))).slice(0,i),Fm={violin:"높은음",flute:"높은음",trumpet:"높은음",cello:"낮은음",bassoon:"낮은음",trombone:"낮은음"},vf=Or.length>4?Br.length:Br.length-1;function Bm(i){let e=i.W,t=i.D,n=t.prac,s=$e.filter(dt);n.lv5=n.lv5||{},n.solo=n.solo||{};let r=Math.min(vf-1,n.lv||0),a=null,o=new Set,l=!1,c=!1,h=[],f=[],u=[],d=0,p=0;i.house(0);let b=D=>n.per[D]=n.per[D]||[0,0],m=()=>n.lv5[r]=n.lv5[r]||[0,0],g=D=>{let F=D.map(q=>{let[P,G]=b(q);return 1+(G?3*(1-P/G):1.4)}),B=Math.random()*F.reduce((q,P)=>q+P,0);for(let q=0;q<D.length;q++)if(B-=F[q],B<=0)return D[q];return D[0]};i.sheet(`<h1>불 끈 무대</h1><div class="opts lvs" role="group" aria-label="연습 고르기">${Br.slice(0,vf).map((D,F)=>`<button type="button" class="tx" data-l="${F}">${D[0]}</button>`).join("")}</div><p class="what"></p><p class="fb" aria-live="polite"></p><div class="opts ch"></div><div class="row cmp" hidden></div><div class="duel" hidden></div>${i.T?'<p><button type="button" class="tx key">정답 보기</button></p>':""}<p class="sub rec"></p>`);let v=i.el,_=te(".fb",v),M=te(".ch",v),S=te(".cmp",v),y=te(".duel",v);i.T&&(te(".key",v).onclick=()=>{_.textContent=a?`정답: ${a.a.map(D=>r===0?`${Et(Oe(D))} (${Ee(D)})`:Ee(D)).join(", ")}`:"먼저 소리를 들려주세요."}),i.fit=()=>i.wide({el:11}),i.fit(),i.map=D=>{let F={},B=0;for(let q in D)q==="x"?l&&r===5&&a?F[a.a[0]]=D[q]:B=Math.max(B,D[q]):rt[q]&&(l||q===(a&&a.cmp)?F[q]=D[q]*(l?1:.08):B=Math.max(B,D[q]));e.setLevels(F),e.setGhost(B,a&&a.a[0]||"oboe",0,-2.6)};let x=()=>{i.where(`이번 판 ${Math.min(h.length+(a&&!l&&(!a.miss||a.again)?1:0),5)} / 5${h.length?` · 바로 맞힌 소리 ${h.filter(Boolean).length}`:""}`)},T=()=>{let D=Object.entries(n.mix).sort((B,q)=>q[1]-B[1])[0],F=te(".rec",v);if(D&&D[1]>1&&(!a||l)){let[B,q]=D[0].split(">");F.innerHTML=`${ot(Ee(B),"을/를")} ${ot(Ee(q),"으로/로")} ${D[1]}번 들었어요. <button type="button" class="tx">두 소리 견줘 듣기</button>`,te("button",F).onclick=async()=>{let P=i.gen;i.where(`먼저 ${Ee(B)}`);let G=await i.S.clip(B,0).catch(()=>null);G&&await G.done&&P===i.gen&&(i.where(`이어서 ${Ee(q)}`),i.S.clip(q,Is(q,B,0)).catch(()=>{}))}}else F.textContent=""},C=()=>{S.hidden=y.hidden=!0,_.textContent="",i.L.set([]),i.fam("")},w=D=>{p++,r=D,n.lv=D,Xe.save(),Ne(".lvs button",v).forEach((B,q)=>{if(B.setAttribute("aria-pressed",q===D),q===D){let P=B.parentNode;P.scrollLeft=B.offsetLeft-P.offsetLeft-(P.clientWidth-B.offsetWidth)/2}});let F=te(".what",v);F.hidden=!1,F.textContent=`${Br[D][1]} 다섯 번이 한 판이에요.`,a=null,h=[],f=[],d=0,M.innerHTML="",C(),i.reals(),i.house(0),i.S.stopAll(),i.fit(),x(),T(),i.main("첫 소리 듣기",()=>A()),i.skip("마무리로",()=>i.next()),i.lay(i.mode)},A=D=>{i.S.stopAll(.15),o=new Set,l=!1,d++,i.reals(),i.house(0),C(),i.fit(),te(".what",v).hidden=!i.T&&document.body.dataset.lay!=="none"&&d>0;let F=s.filter(J=>Dt[J].mix&&dt(Dt[J].mix[0])),B=f.findIndex(J=>J.at<=d),q=D||(B>=0&&r<3?f.splice(B,1)[0].id:null),P,G,Q=J=>{let se=J.filter(U=>!u.includes(U));return se.length?se:J};if(r===0)P=[q||g(Q(s))],G=gn;else if(r===1){P=[q||g(Q(s))];let J=Bt(s.filter(U=>U!==P[0]&&Oe(U)===Oe(P[0]))),se=Bt(s.filter(U=>Oe(U)!==Oe(P[0])));G=Bt([P[0],...J.slice(0,1),...se].slice(0,4))}else if(r===2){P=[q||g(Q(F))];let J=Dt[P[0]].mix[0];G=Bt([P[0],J]),D&&(P=[Vn(G)])}else if(r===3)P=Nm(2),G=Bt([...P,...Bt(Vy.filter(J=>!P.includes(J))).slice(0,3)]);else if(r===5)P=[g(Q(Or))],G=ja(P[0],s);else{let J=Nm(4);P=[Vn(Q(J))],G=Bt(J)}u=[...u,...P].slice(-5),a={a:P,o:G,c:bc(P[0]),d:Math.random()<.5?0:1,again:!!D},c=r===4,M.innerHTML=G.map(J=>`<button type="button" class="opt" data-k="${J}" data-f="${ln[J]?J:Oe(J)}" ${c?"disabled":""}>${ln[J]?ln[J].name:Ee(J)}</button>`).join(""),Ne(".opt",M).forEach(J=>{J.onclick=()=>j(J)}),x(),T(),i.skip("마무리로",()=>i.next()),L(),i.lay(i.mode)},N=async(D,F,B,q)=>{if(i.S.stopAll(.05),await i.S.unlock(),await Promise.all(D.map(G=>i.S.load("d",G,F))),!B())return!1;let P=i.S.ctx.currentTime+.09;return await Promise.all(D.map(G=>i.S.clip(G,F,{kind:"d",g:q,stop:!1,at:P}))),B()},L=async()=>{let D=++p,F=a,B=i.gen,q=()=>D===p&&B===i.gen;F.cmp=null,i.main("다시 듣기",L);try{if(r<3)await i.S.clip(F.a[0],F.c,{key:"x"});else if(r===5)await i.S.clip(F.a[0],bf(F.a[0]),{kind:"r",key:"x"});else if(r===3)await N(F.a,F.d,q,.8);else{if(c=!0,Ne(".opt",M).forEach(P=>{P.disabled=!0}),_.textContent="아직 모두 연주하고 있어요. 귀를 기울여요.",!await N(F.o,F.d,q,F.o.length>3?.62:.7))return;i.later(5400,()=>{q()&&!l&&(i.S.stop("d",F.a[0]+F.d,.45),c=!1,Ne(".opt",M).forEach(P=>{P.disabled=P.classList.contains("nope")}),_.textContent="방금 한 사람이 멈췄어요. 누구였을까요?")})}}catch{q()&&(_.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요.")}},O=D=>{let F=a;if(F.miss||(F.miss=!0,F.again||(n.n++,m()[1]++,h.push(0)),F.a.forEach(B=>{b(B)[1]++}),(r===1||r===2)&&rs(i,F.a[0],!1,D),r<3&&f.push({id:F.a[0],at:d+3})),r&&r<3||r===5){let B=`${F.a[0]}>${D}`;n.mix[B]=(n.mix[B]||0)+1}Xe.save()},z=D=>{let F=a;S.hidden=!1,S.innerHTML=`<button type="button" class="bt" data-c="q">맞혀야 할 소리</button><button type="button" class="bt" data-c="w">${Ee(D)} 소리</button>`;let B=r===5;te("[data-c=q]",S).onclick=()=>{F.cmp=null,i.S.clip(F.a[0],B?bf(F.a[0]):F.c,{key:"x",kind:B?"r":"p"}).catch(()=>{})},te("[data-c=w]",S).onclick=()=>{F.cmp=D,(B&&Ct[D]?i.S.clip(D,"",{kind:"r"}):i.S.clip(D,Is(D,F.a[0],F.c))).catch(()=>{})}},j=D=>{if(!a||l||c||D.classList.contains("nope"))return;let F=D.dataset.k,B=a;if(r===0?Oe(B.a[0])===F:B.a.includes(F)){if(o.has(F))return;if(o.add(F),D.classList.add("yes"),r===3&&o.size<2){_.textContent=`하나 찾았어요. ${Wn(F)}. 하나 더 있어요.`;return}return $()}if(D.classList.add("nope"),O(F),x(),r===2){l=!0;let P=B.a[0],G=i.gen,Q=++p;i.fam(Oe(P)),_.innerHTML=`${Wn(P)}. ${Ze(Lr(F,P,B.c))} 두 소리를 이어서 들려줄게요.`,Dr(y,P,F),i.main("새 소리로 다시 맞히기",()=>A(P)),(async()=>{for(let J of[P,F]){if(G!==i.gen||Q!==p)return;i.L.set([Hi(i,J)]);let se=await i.S.clip(J,J===P?B.c:Is(F,P,B.c)).catch(()=>null);if(!se||!await se.done)return}})(),i.lay(i.mode);return}_.innerHTML=r===0?`다른 악기군이에요. <strong>실마리:</strong> ${Ze(Hy(B.a[0]))} 다시 들어 보세요.`:r===1?`${ot(Ee(F),"은/는")} 아니에요. <strong>실마리:</strong> ${Ze(Lr(F,B.a[0],B.c))}`:r===5?`${ot(Ee(F),"은/는")} 아니에요. <strong>실마리:</strong> ${Ze(Dt[B.a[0]].tim.slice(0,2).join(", "))} 소리를 내는 ${Et(Oe(B.a[0]))}예요.`:r===3?`${ot(Ee(F),"은/는")} 없어요. <strong>실마리:</strong> ${Ze(Dt[B.a.find(P=>!o.has(P))].tim.slice(0,2).join(", "))} 소리를 찾아보세요.`:`${ot(Ee(F),"은/는")} 아직 연주하고 있어요. 다시 들려줄게요.`,r===1?(z(F),Dr(y,B.a[0],F),L()):r===5?(z(F),L()):r===0?L():r===4&&(c=!0,Ne(".opt",M).forEach(P=>{P.disabled=!0}),i.soon(900,()=>{a===B&&!l&&L()})),i.lay(i.mode)},$=()=>{let D=a,F=!D.miss,B=M.contains(document.activeElement);l=!0,p++,F&&(D.again||(n.n++,n.ok++,m()[0]++,m()[1]++,h.push(1)),D.a.forEach(P=>{b(P)[0]++,b(P)[1]++,r&&!D.again&&(r<3?rs(i,P,!0):r===5?n.solo[P]=1:i.awake(P))})),Xe.save();let q=D.a[0];if(i.fam(Oe(q)),S.hidden=y.hidden=!0,Ne(".opt",M).forEach(P=>{P.disabled=!0}),_.innerHTML=r===5?`${F?`맞아요, <span class="fam">${Wn(q)}</span>. 처음 듣는 대목에서도 알아들었어요.`:`${ot(Ee(q),"이었어요/였어요")}. 끝까지 들으며 기억해 둬요.`} <span class="soft2">${Ze(Im(q).t)} · ${Ze(Im(q).by)}</span>`:r===3?`${F?"맞아요! ":""}${ot(Ee(D.a[0]),"과/와")} ${ot(Ee(D.a[1]),"이었어요/였어요")}.`:r===4?`${F?"맞아요! ":""}${ot(Ee(q),"이/가")} 빠졌어요.${Fm[q]?` ${ot(Fm[q],"을/를")} 맡고 있었지요.`:""}`:F?r===0?`맞아요! <span class="fam">${Et(Oe(q))}</span>, 그 가운데 ${Wn(q)}.`:qa(q):`${ot(Ee(q),"이었어요/였어요")}. 한 번 더 듣고 기억해 둬요.`,F&&r&&D.a.forEach(P=>e.setReal(P,1)),i.L.set(D.a.map(P=>Hi(i,P))),D.a.length===1&&(i.house(0),Fr(i,q,{own:1})),r<3)i.S.clip(q,D.c).catch(()=>{});else if(r===5)[...i.S.v.values()].some(P=>!P.dead&&P.as==="x")||i.S.clip(q,bf(q),{kind:"r",key:"x"}).catch(()=>{});else if(r===4)i.S.clip(q,D.d,{kind:"d"}).catch(()=>{});else if(r===3&&!D.a.some(P=>i.S.has("d",P+D.d))){let P=p,G=i.gen;N(D.a,D.d,()=>P===p&&G===i.gen,.8).catch(()=>{})}T(),x(),h.length>=5?i.main("이번 판 결과",ne):i.main("다음 소리",()=>A()),B&&te("#btDo").focus({preventScroll:!0}),i.lay(i.mode)},ne=()=>{let D=h.filter(Boolean).length;p++,a=null,i.S.stopAll(),C(),M.innerHTML="",i.fit(),i.reals(),i.house(D===5?1:0),_.innerHTML=`이번 판은 다섯 소리 가운데 <strong>${D}가지</strong>를 바로 알아들었어요.${r===5?` 처음 듣는 연주에서 알아들은 악기는 모두 ${Object.keys(n.solo).length} / ${Or.length}가지예요.`:""}${D===5?" 귀가 아주 밝아요.":D<3?" 만나기에서 두 악기를 번갈아 들어 보면 도움이 돼요.":""}`;let F=D>=4&&r<vf-1;if(i.where(""),i.main(F?"더 어려운 단계로":"한 판 더",()=>{F?w(r+1):(h=[],f=[],d=0,A())}),i.skip("마무리로",()=>i.next()),F){let B=document.createElement("button");B.type="button",B.className="tx",B.textContent="이 단계로 한 판 더",B.onclick=()=>{h=[],f=[],d=0,A()},M.append(B)}h=[],T(),i.lay(i.mode)};Ne(".lvs button",v).forEach(D=>{D.onclick=()=>w(+D.dataset.l)}),i.off.push(()=>{p++}),i.oncut=()=>{p++,a&&!l&&(c=r===4,c&&(Ne(".opt",M).forEach(D=>{D.disabled=!0}),_.textContent="소리가 끊겼어요. 다시 듣기를 눌러 주세요."),i.main("다시 듣기",L))},w(r)}function wc(i,e){let t=i.D,n=bn.filter(dt),s=vm.filter(dt),r=e>1?[...n,...s]:n,a=p=>p.filter(b=>t.awake[b]).length,o=p=>t.awake[p]||t.ear[p]&&(t.ear[p].ok||t.ear[p].miss),l=e>1?gn:["wood","strings"],c=_i(t,r),h=[];r.forEach(p=>{let b=t.ear[p]&&t.ear[p].with||{};for(let m in b)rt[m]&&h.push([p,m,b[m]])}),h.sort((p,b)=>b[2]-p[2]);let f=(e>1?["wood","strings","brass"]:["wood","strings"]).map(p=>{let b=Ka[p].cues.map((m,g)=>[m,g]).filter(([m])=>!m.q&&m.ids&&m.ids.length);return`${ln[p].name} ${b.filter(([,m])=>t.found[p+m]).length}/${b.length}`}),u={"제출 차시":`${e}차시까지`,"차시별 점수":`1차시 ${a(n)}/${n.length}${e>1?` · 2차시 ${a(s)}/${s.length}`:""}`,"귀로 알아들은 악기":l.map(p=>`${ln[p].name} ${a(Rt[p].filter(dt))}/${Rt[p].filter(dt).length}`).join(" · "),"첫 답에 맞힌 횟수":l.map(p=>{let b=Rt[p].map(v=>t.ear[v]).filter(Boolean),m=b.reduce((v,_)=>v+(_.ok||0),0),g=m+b.reduce((v,_)=>v+_.miss,0);return`${ln[p].name} ${g?`${g}번 중 ${m}번`:"안 함"}`}).join(" · "),"다시 들어야 할 악기":c.map(p=>`${Ee(p)}(${t.ear[p].miss}번 놓침)`).join(", ")||"없음","아직 안 해 본 악기":r.filter(p=>!o(p)).map(Ee).join(", ")||"없음","헷갈린 소리":h.slice(0,4).map(([p,b,m])=>`${ot(Ee(p),"을/를")} ${ot(Ee(b),"으로/로")} ${m}번`).join(", ")||"없음","진짜 연주에서 첫 답에 찾은 곳":f.join(" · "),"처음 고른 색":t.ans.color||"안 고름"},d=(e>1?["wood","strings","brass"]:["wood","strings"]).filter(p=>t.ans["var"+p]);if(d.length&&(u["변주에서 달라진 점"]=d.map(p=>`${Ee(Ka[p].vq.id)}: ${t.ans["var"+p]}`).join(" · ")),e>1&&t.ans.hunt&&(u["흰빛에서 사라진 악기군 찾기"]=t.ans.hunt),t.ans.recall&&(u["1차시 마무리 다시 듣기"]=t.ans.recall),e>1){let p=t.prac,b=g=>Tn.some(v=>v in g)?`${Tn.filter(v=>g[v]===v).length}/${Tn.length}`:"안 함";u["처음 귀 → 지금 귀"]=`${b(t.first)} → ${b(t.last)}`,u["귀 연습"]=Br.map((g,v)=>p.lv5&&p.lv5[v]?`${g[0]} ${p.lv5[v][0]}/${p.lv5[v][1]}`:"").filter(Boolean).join(" · ")||"안 함";let m=Object.keys(p.solo||{}).length;m&&(u["처음 듣는 진짜 연주에서 알아들은 악기"]=`${m}/${Or.length}: ${Object.keys(p.solo).map(Ee).join(", ")}`),u["낮은음을 뺐을 때"]=t.ans.low||"안 함",u["지금 생각하는 오케스트라의 색"]=t.note.why.trim()||"안 씀",u["마음에 남은 음색"]=t.note.pick?`${Ee(t.note.pick)}${t.note.words.length?` (${t.note.words.join(", ")})`:""}`:"안 고름"}return{score:a(r),total:r.length,wrong:c.map(Ee),answers:u}}var yf=!1;async function Mf(i,e,t,n){if(yf)return n.textContent="앞에서 누른 것을 아직 보내고 있어요. 잠깐 뒤에 다시 눌러 주세요.",!1;let s=i.gen,r=wc(i,e),a=JSON.stringify(r),o=e>1?"sent":"sent1";if(i.D[o]&&i.D[o].sig===a)return n.textContent="이미 보냈어요. 달라진 것이 생기면 다시 보낼 수 있어요.",!0;yf=!0,t.disabled=!0,n.textContent="보내는 중이에요.";let l;try{l=window.Classroom?await Promise.race([window.Classroom.submit(r),ti(3e4).then(()=>({ok:!1,error:"답이 늦어요"}))]):{ok:!1,error:"연결 없음"}}catch(h){l={ok:!1,error:h.message}}yf=!1;let c=!!(l&&l.ok);return c&&(l.teacher||!l.offline)&&(i.D[o]={at:Date.now(),sig:a},Xe.save()),s!==i.gen?!1:(t.disabled=!1,n.textContent=c?l.teacher?"교사 모드라 보내지 않고 화면에서만 확인했어요.":l.offline?"이 기기에만 저장했어요. 인터넷이 이어지면 다시 보내 주세요.":"선생님께 잘 전해졌어요.":`아직 보내지 못했어요. 적은 내용은 이 기기에 남아 있으니 다시 눌러 주세요.${l&&l.error?` (${l.error})`:""}`,c||i.where("아직 못 보냈어요. 인터넷을 확인하고 다시 눌러 주세요."),n.scrollIntoView({block:"nearest"}),c&&(l.teacher||!l.offline))}var zm=["flute","clarinet","horn","timpani","cello"];function Gm(i){let e=i.D,t=i.W,n=o=>Tn.filter(l=>o[l]===l).length,s=0,r=async()=>{let o=[i.gen,++s].join(),l=Object.keys(e.first).length>0;i.sheet(`<h1>${l?"처음 귀,<br>지금 귀":"지금 귀"}</h1><p class="fb" aria-live="polite"></p>`);let c=te(".fb",i.el);i.fit=()=>{let u=t.lineup(zm,{real:!1,minW:.5});t.frameBox(u.W*1.1,u.H*1.25+.4,[0,u.H*.36,.4],{fx:i.fx,fy:i.fy,el:7})},i.fit(),i.map=null,i.house(0),i.where(""),i.main("나의 오케스트라로",()=>i.next()),i.skip("다시 듣기",a),$e.forEach(u=>t.setReal(u,0)),i.off.push(()=>i.reals());let h=u=>{let d=Tn.filter(b=>u[b]===b),p=b=>{let m={};d.forEach(g=>{m[g]=.4});for(let g in b)rt[g]&&(m[g]=Math.max(m[g]||0,b[g]));t.setLevels(m)};i.map=p,p({}),Tn.forEach(b=>t.setReal(b,u[b]===b?1:0)),i.L.set(zm.map(b=>({key:b,f:Oe(b),cls:u[b]===b?"on heard":"",hw:44,at:()=>Xa(i,b),html:`<span>${Ee(b)}</span><span class="mk">${u[b]===b?"알아들음":"아직"}</span>`,click:()=>i.S.clip(b,0).catch(()=>{})})))},f=()=>{i.oncut=null,h(e.last),i.map=null,t.setLevels({}),i.house(1);let u=Tn.filter(d=>e.last[d]!==d);c.innerHTML=`${l?`배우기 전에는 ${n(e.first)}가지, `:""}지금은 <strong>${n(e.last)}가지</strong>를 알아들었어요.${u.length?` ${ot(u.map(Ee).join(", "),"은/는")} 불 끈 무대에서 더 들어 볼 수 있어요.`:" 다섯 소리를 모두 구별해요."}`};if(i.oncut=()=>{s++,f()},!(l&&(h(e.first),c.innerHTML=`배우기 전에는 다섯 소리 가운데 <strong>${n(e.first)}가지</strong>를 알아들었어요.`,await ti(Wt?1200:3e3),o!==[i.gen,s].join()))){i.S.stopAll();for(let u of Tn){if(e.last[u]!==u||l&&e.first[u]===u)continue;h({...l?e.first:{},...Object.fromEntries(Tn.slice(0,Tn.indexOf(u)+1).map(p=>[p,e.last[p]===p?p:l?e.first[p]:""]))});let d=await i.S.clip(u,0).catch(()=>null);if(o!==[i.gen,s].join()||(await ti(d?2600:300),o!==[i.gen,s].join()))return}f()}},a=()=>{s++,i.S.stopAll(),i.oncut=null,e.last={},Xe.save(),Ls(i,{h:"지금 귀는<br>어떨까",p:"<p>맨 처음에 들었던 악기들이에요. 이번에는 다른 대목으로 들려줄게요.</p>",ids:["horn","clarinet","timpani","cello","flute"],opts:()=>["flute","clarinet","cello","horn","timpani","violin"],none:!0,at:pf[1],pick:(o,l)=>{e.last[o]=l,Xe.save()},end:r}),i.skip("건너뛰기",()=>i.next())};Object.keys(e.last).length>=Tn.length?r():a()}function Hm(i){let e=i.D,t=e.note,n=$e.filter(B=>e.awake[B]&&dt(B)),s=n.length,r=new Set(n.map(Oe)).size===4,a=_i(e).filter(dt),o=!1,l=0;i.house(1),i.reals(!0),i.sheet(`<h1>오케스트라는<br>무슨 색일까요</h1><p>${s?`귀로 알아본 악기가 <strong>${s}가지</strong>예요. 그 악기들만으로 <strong>연습용 합주</strong>를 들어 보세요. 악기 소리를 하나씩 이어 붙여 만든 합주예요.${r?" 네 빛이 모이면 무대가 하얘져요.":""}`:"귀로 깨우기에서 소리를 알아맞히면 여기에 모여 함께 연주해요."}</p><div class="row"><button type="button" class="bt band1" ${s?"":"disabled"} aria-pressed="false">내 오케스트라 듣기</button>${a.length?'<button type="button" class="tx re">놓친 소리 다시 듣기</button>':""}</div>${a.length?`<p class="sub">다시 들으면 좋은 악기: ${a.map(Ee).join(", ")}</p>`:""}<div class="me solo"><h3>${e.ans.color&&e.ans.color!=="아직 모르겠어요"?`처음에는 ${ot(e.ans.color,"이라고/라고")} 했어요. 지금은 어떤가요?`:"지금은 무슨 색이라고 생각하나요?"}</h3><textarea class="note" maxlength="400" aria-label="지금 생각하는 오케스트라의 색" placeholder="예) 오케스트라는 흰색 같아요. 악기마다 색이 다른데 함께 울리면…"></textarea><p class="sub tip" hidden>따로 들으면 악기마다 제 빛깔이 있고, 함께 울리면 하나의 흰빛이 돼요. 그래서 한 가지로 답하기 어려운 질문이에요.</p><h3>가장 마음에 남은 음색은?</h3><div class="crowd">${$e.filter(dt).map(B=>Ir(B,t.pick===B,e.heard[B])).join("")}</div><h3>그 소리를 말로 나타내면?</h3><div class="opts wd"></div><div class="row"><button type="button" class="go send">선생님께 보내기</button></div></div><div class="talk" hidden><p class="q">수업을 시작할 때 고른 색을 떠올려 보세요. 지금은 무슨 색이라고 말하고 싶나요?</p><p>까닭을 짝에게 말해 보세요. 태블릿에서 나의 오케스트라를 열고 써도 좋아요.</p><p class="end" hidden>따로 들으면 악기마다 제 빛깔이 있고, 함께 울리면 하나의 흰빛이 돼요. 그래서 한 가지로 답하기 어려운 질문이에요.</p></div><p class="fb" aria-live="polite"></p><div class="wl"><p class="q">귀로 알아본 악기 ${s}가지가 함께 울려요</p><p class="sub">손가락으로 악기를 비춰 보세요. 비춘 악기의 소리가 커져요.</p><div class="mix4">${gn.filter(B=>n.some(q=>Oe(q)===B)).map(B=>`<button type="button" class="opt" data-f="${B}" aria-pressed="false">${Et(B)}</button>`).join("")}</div></div>`);let c=0,h=!1,f=0,u=0,d="",p=!1,b=!1,m="",g={};i.fit=()=>{f?vc(i,{az:-16,el:11,dist:11.6,tgt:[.2,1.05,-2.6]}):i.wide({el:14})},i.fit();let v=i.el,_=te(".wd",v),M=te(".note",v),S=te(".fb",v),y=te(".send",v),x=()=>(t.why.match(/[가-힣]/g)||[]).length>=6;M.value=t.why;let T=()=>{let B=t.pick?Dt[t.pick].tim:[],q=["맑은","어두운","날카로운","포근한","씩씩한","쓸쓸한"].filter(P=>!B.includes(P)).slice(0,4);_.innerHTML=[...B,...q].map(P=>`<button type="button" class="opt${t.words.includes(P)?" yes":""}" aria-pressed="${t.words.includes(P)}">${Ze(P)}</button>`).join(""),Ne(".opt",_).forEach(P=>{P.onclick=()=>{let G=P.textContent;t.words=t.words.includes(G)?t.words.filter(J=>J!==G):[...t.words,G].slice(-4),Xe.save(),T(),z();let Q=Ne(".opt",_).find(J=>J.textContent===G);Q&&Q.focus()}})},C=B=>()=>{B.scrollIntoView({block:"center",behavior:Wt?"auto":"smooth"}),B===M&&M.focus({preventScroll:!0})},w=()=>e.sent&&e.sent.sig===JSON.stringify(wc(i,2)),A=B=>{n.forEach(q=>{let P=f?B?B(q):1:.4;g[q]!==P&&(g[q]=P,i.S.swell("b",q,P,.3))}),i.map=f&&B?q=>{let P={};n.forEach(G=>{P[G]=g[G]>1?Math.min(1,Math.max(.42,(q[G]||0)*1.15)):0}),i.W.setLevels(P)}:null,o&&i.house(!f||b&&!B?1:0)},N=(B,q)=>{if(!o||!f)return;if(B==null){p=!1,m="",i.L.set([]),L(d);return}p=!0;let P=Math.max(120,Math.min(innerWidth,innerHeight)*.2),G={};n.forEach(J=>{G[J]=i.W.far(J,B,q)});let Q=n.filter(J=>G[J]<P).sort((J,se)=>G[J]-G[se]).slice(0,3);A(J=>Q.includes(J)?1.7:.1),Q.join()!==m&&(m=Q.join(),i.L.set(Q.map(J=>Hi(i,J))))},L=B=>{d=B||"",Ne(".mix4 .opt",v).forEach(q=>q.setAttribute("aria-pressed",q.dataset.f===d)),A(d?q=>Oe(q)===d?1.5:.1:null)},O=B=>{f!==B&&(f=B,u=performance.now(),d=m="",p=!1,i.L.set([]),i.W.aim=B?N:null,v.classList.toggle("whole",!!B),i.lay(B?"stage":"side"),i.fit(),v.scrollTop=0,v.focus({preventScroll:!0}),L(""),z())};i.every(()=>{if(!f||Wt||p)return;let B=Math.min(1,(performance.now()-u)/42e3),q=B*B*(3-2*B),P=i.W.goal;P.az=(-16+38*q)*Math.PI/180,P.el=(11-3*q)*Math.PI/180,P.dist=(11.6-2.4*q)*(i.port?1.12:1)});let z=()=>{if(f){i.main(Gi()?"돌아가기":"내 생각 쓰기",()=>{O(0),!Gi()&&!x()&&C(M)()}),i.skip("멈추기",()=>ne());return}i.skip("");let B=te(".talk",v);if(B.hidden=!Gi()||!c,Gi()){te(".end",B).hidden=c<2,i.where(""),s&&!h?(i.main("내 오케스트라 듣기",()=>D()),j()):c<2?i.main(c?"함께 정리하기":"다 같이 이야기하기",()=>{c++,z(),i.lay(i.mode),B.scrollIntoView({block:"nearest"})}):i.main("");return}te(".tip",v).hidden=!x();let q=s&&!e.seen.mineband?["내 오케스트라 듣기",()=>D()]:x()?t.pick?t.words.length?w()?["불 끈 무대 더 하기",()=>i.go(i.st-1)]:["선생님께 보내기",()=>y.click()]:["소리를 말로 나타내기",C(_)]:["마음에 남은 음색 고르기",C(te(".crowd",v))]:["지금 생각 쓰기",C(M)];i.main(q[0],q[1]),j(),i.where(e.sent?w()?"선생님께 보냈어요":"보낸 뒤에 달라진 것이 있어요. 다시 보낼 수 있어요.":"")},j=()=>{let B=te("#btDo").textContent.trim();[te(".band1",v),y].forEach(q=>{q.hidden=q.textContent.trim()===B})},$=()=>{let B=te(".band1",v);B.setAttribute("aria-pressed",o),B.textContent=o?"멈추기":"내 오케스트라 듣기"},ne=()=>{o=!1,l++,i.map=null,i.S.stopAll(),O(0),$(),i.house(1)},D=async()=>{if(o)return ne();o=!0,i.S.stopAll(),b=!1,$(),h=!0,e.seen.mineband=1,Xe.save(),i.fam("");for(let Q in g)delete g[Q];O(1),i.house(0);let B=i.gen,q=new Set,P=++l,G=[];for(let Q of n){if(!o||B!==i.gen||P!==l)return;try{await i.S.loop("b",Q,{g:Sc(Q)*(s<5?1.8:1.1)})}catch{G.push(Q);continue}if(!o||B!==i.gen){B===i.gen&&i.S.stop("b",Q);return}i.S.swell("b",Q,g[Q]==null?1:g[Q],.05);let J=q.size;q.add(Oe(Q)),q.size===4&&J<4&&_f(i,()=>{b=!0,o&&(p||d?i.house(0):A(null))}),await ti(s>9?260:420)}!G.length||B!==i.gen||P!==l||(G.length===n.length?(ne(),S.textContent="소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.",S.scrollIntoView({block:"nearest"})):i.where(`${G.map(Ee).join(", ")} 소리는 불러오지 못해서 빼고 들려줘요`))};Ne(".who",v).forEach(B=>{B.onclick=()=>{let q=B.dataset.id;t.pick=q,t.words=t.words.filter(P=>Dt[q].tim.includes(P)),Xe.save(),Ne(".who",v).forEach(P=>{let G=P===B;P.classList.toggle("on",G),P.setAttribute("aria-pressed",G)}),i.fam(Oe(q)),T(),o&&(o=!1,i.house(1)),$(),i.S.clip(q,0).catch(()=>{}),z()}}),M.oninput=()=>{t.why=M.value,Xe.save(),z()},te(".band1",v).onclick=D,Ne(".mix4 .opt",v).forEach(B=>{B.onclick=()=>L(d===B.dataset.f?"":B.dataset.f)});let F=te(".re",v);F&&(F.onclick=async()=>{o=!1,$(),i.S.stopAll(),i.house(1);let B=i.gen;for(let q of a){i.L.set([Hi(i,q)]);let P;try{P=await i.S.clip(q,1%vi[q])}catch{B===i.gen&&(i.L.set([]),S.textContent="소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.",S.scrollIntoView({block:"nearest"}));return}if(!P||!await P.done||B!==i.gen)return}i.L.set([])}),y.onclick=()=>Mf(i,2,y,S).then(B=>{B&&(z(),S.scrollIntoView({block:"nearest"}))}),i.S.max=40,i.S.low=i.W.tier<2,i.oncut=()=>{o&&ne()},i.onboard=z,i.off.push(()=>{i.onboard=null,o=!1,i.W.aim=null,i.map=null,i.S.max=14,i.S.low=!1}),T(),z()}var Vm={wood:["긴 관 속의 공기를 떨리게 해서 소리 내요. 플루트와 피콜로는 구멍 모서리에 입김을 불고, 나머지는 얇은 갈대 <strong>리드</strong>를 떨리게 해요.","요즘 플루트는 대부분 금속이지만 옛날에는 나무로 만들었어요. 그래서 지금도 목관악기예요."],strings:["줄을 활로 문지르거나 손가락으로 뜯어 소리 내요. 네 형제는 생김새가 닮았지만 <strong>몸집이 클수록 낮은 소리</strong>가 나요.","하프는 활 없이 두 손으로 줄을 뜯어요."],brass:["마우스피스에 댄 <strong>입술을 떨어</strong> 관 속의 공기를 울려요. 관이 길어지면 소리가 낮아져요. 밸브와 슬라이드가 관의 길이를 바꿔요.","모두 진짜 크기 비율로 세워 두었어요."],perc:["치고, 흔들고, 맞부딪쳐 소리 내요. 팀파니와 실로폰은 <strong>음높이가 뚜렷</strong>하고, 나머지는 음높이를 딱 정하기 어려워요.","큰 단추를 따라 네 가지를 먼저 만나요. 나머지는 궁금한 것을 눌러 봐요."]},Wy={...Rt,perc:["timpani","snare","cymbals","xylophone"]},Sf={clarinet:"oboe",viola:"violin",trombone:"horn"},Tc=(i,e)=>i.port&&e.length>6;function $m(i){return e=>{let t=Rt[i],n=Wy[i],s=e.D.met,r=0,a=null,o=()=>{a&&a(),a=null},l=()=>i==="perc"&&!e.D.ans.pitch?["음높이 듣고 나누기",()=>{r++,o(),e.cur=null,e.W.closeClose(),qy(e)}]:["귀로 깨우기",()=>e.next()],c=()=>{Nr(e,t),e.cur||xc(e,t,{click:f,small:t.length>6,cls:u=>Tc(e,t)&&s[u]?"met":"",mark:u=>s[u]?`<span class="${Tc(e,t)?"sr":"mk"}">만났어요</span>`:""})},h=()=>{r++,o(),e.cur=null,e.reals(),e.S.stopAll(),e.W.closeClose(),e.house(1),e.fam(i),e.sheet(`<h1><span class="fam">${Et(i)}</span></h1><p>${Vm[i][0]}</p><p class="sub">${Vm[i][1]}</p>`),e.fit=c,c();let u=n.filter(d=>!s[d]);e.where(`만난 악기 ${t.filter(d=>s[d]).length} / ${t.length} · 이어폰을 끼고 각자 들어요`),u.length?(e.main(`${Ee(u[0])} 만나기`,()=>f(u[0])),e.skip("귀로 깨우기로",()=>e.next())):(e.main(...l()),e.skip("")),e.tap=d=>d&&t.includes(d)&&f(d)},f=u=>{let d=++r;o(),$y(e,u,{ids:t,path:n,out:l,back:h,enter:f,live:()=>d===r,bye:p=>{a=p}})};e.off.push(()=>{e.cur=null,r++,o()}),h()}}var Wm={timpani:0,bassdrum:1,xylophone:0,snare:1};function qy(i){let e=i.D,t=Object.keys(Wm),n=new Set,s=new Set;i.reals(),i.S.stopAll(),i.house(1),i.fam("perc"),i.map=null,i.where(""),i.sheet(`<h1>따라 부를 수 있는 소리</h1><p>들은 소리를 “음~” 하고 따라 불러 보세요. 따라 부를 수 있으면 <strong>음높이가 또렷한</strong> 악기예요. 음높이가 또렷한가요?</p><div class="sort">${t.map(u=>`<div class="so" data-i="${u}" role="group" aria-label="${Ee(u)}"><button type="button" class="tx pl">${Ee(u)}</button><button type="button" class="opt" data-v="0" aria-pressed="false" disabled>또렷해요</button><button type="button" class="opt" data-v="1" aria-pressed="false" disabled>아니에요</button></div>`).join("")}</div><p class="fb" aria-live="polite"></p>`);let r=i.el,a=te(".fb",r),o=u=>te(`.so[data-i="${u}"]`,r),l=()=>xc(i,t,{click:f}),c=u=>(i.port||i.short)&&u.scrollIntoView({block:"nearest",behavior:Wt?"auto":"smooth"});i.fit=()=>{Nr(i,t),l()};let h=()=>{let u=t.find(d=>!n.has(d));s.size===t.length?(e.ans.pitch=1,Xe.save(),a.innerHTML="<strong>음높이가 또렷한 타악기는 멜로디도 연주할 수 있어요.</strong> 팀파니와 실로폰이 그래요. 큰북과 작은북은 리듬을 맡아요.",i.main("귀로 깨우기",()=>i.next()),i.skip(""),i.later(60,()=>c(a))):(i.main(u?`${Ee(u)} 듣기`:"다시 듣기",()=>f(u||t.find(d=>!s.has(d)))),i.skip("넘어가기",()=>i.next())),i.lay(i.mode)},f=async u=>{let d=i.gen;c(o(u)),Ne(".lb").forEach(p=>p.classList.toggle("on",p.dataset.k===u));try{let p=await i.S.clip(u,0);if(d!==i.gen||!p)return}catch{if(d!==i.gen)return;a.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요."}n.has(u)||(n.add(u),e.heard[u]=1,Xe.save(),Ne(".opt",o(u)).forEach(p=>{p.disabled=!1}),h())};t.forEach(u=>{te(".pl",o(u)).onclick=()=>f(u),Ne(".opt",o(u)).forEach(d=>{d.onclick=()=>{if(s.has(u))return;let p=+d.dataset.v===Wm[u];d.classList.add(p?"yes":"nope"),d.setAttribute("aria-pressed",p),p?(s.add(u),Ne(".opt",o(u)).forEach(b=>{b.disabled=!0}),a.textContent=`맞아요. ${ot(Ee(u),"은/는")} ${Ps[u]}`):(d.disabled=!0,a.textContent="한 번 더 듣고 낮게 “음~” 하고 따라 불러 보세요.",f(u)),h()}})}),i.tap=u=>u&&t.includes(u)&&f(u),i.fit(),h()}var Xy=["bass","xylophone"],qm=i=>as(i)?["p",i+"0"]:[hf(i),i],Xm="손가락으로 밀면 돌아가고, 두 손가락을 벌리면 가까이 보여요";function $y(i,e,{ids:t,path:n,out:s,back:r,enter:a,live:o,bye:l}){let c=Dt[e],h=Oe(e),f=rt[e],u=i.W,d=i.D,p=h==="wood"||h==="brass",b=c.mix&&dt(c.mix[0])?c.mix[0]:null,m=Cm[e];i.S.stopAll(),i.S.unlock(),i.cur=e,i.fam(h),i.L.set([]),i.house(1),$e.forEach(P=>u.setShow(P,P===e?1:0)),i.reals(),i.later(420,()=>{o()&&u.setReal(e,1)});let g=null,v=0,_,M=wn[e]?"같은 멜로디 듣기":as(e)?"다른 대목 듣기":"소리 듣기",S='<button type="button" class="bt real" aria-pressed="false">진짜 연주 듣기</button>',y=Ct[e]&&!Xy.includes(e),x=P=>i.S.has(...qm(P)),T=P=>as(P)?i.S.clip(P,0):i.S.loop(hf(P),P,{only:!0});i.sheet(`<h1>${Ee(e)}<span class="en" lang="en">${f.en}</span></h1><p>${c.how}</p><div class="row">${y?S:""}<button type="button" class="bt hear" aria-pressed="false" ${dt(e)?"":"disabled"}>${dt(e)?M:"소리 준비 중"}</button>${Ct[e]&&!y?S:""}<button type="button" class="tx path" aria-pressed="false" hidden></button><button type="button" class="tx move" aria-pressed="false" hidden>움직여 보기</button></div>${Ct[e]?`<p class="sub">진짜 연주: ${Ze(Ct[e].t)}${Ct[e].look>"1"?`. ${Ze(Ct[e].look)}`:""}</p>`:""}<p class="tim" aria-label="음색">${c.tim.map(P=>`<span>${Ze(P)}</span>`).join("")}</p><p class="rl"><b>오케스트라에서는</b> ${Ze(c.role)}</p>${b?`<h3>${ot(Ee(b),"과/와")} 헷갈린다면</h3><p>${Ze(c.mix[1])}</p>${wn[e]&&wn[b]?'<p class="sub">아래 두 단추는 같은 멜로디예요. 높낮이보다 소리의 느낌을 견줘 보세요.</p>':""}<div class="row ab"><button type="button" class="bt" data-ab="${e}" aria-pressed="false">${Ee(e)}</button><button type="button" class="bt" data-ab="${b}" aria-pressed="false">${Ee(b)}</button><button type="button" class="tx both">번갈아 듣기</button></div>`:""}${m?`<details class="more vid"><summary>연주하는 모습 보기</summary><div class="tube"></div><p class="sub">${m[4]?Ze(m[4])+" · ":""}${Ze(m[3])}</p></details>`:""}<details class="more"><summary>더 알아보기</summary>${c.br?`<h3>브리튼은 이렇게 썼어요</h3><p>${Ze(c.br[1])}</p>`:""}${c.fact?`<h3>알고 있었나요</h3><p>${Ze(c.fact)}</p>`:""}<h3>연주하는 법</h3><ul class="parts">${c.tech.map(P=>`<li><b>${Ze(P[0])}</b> ${Ze(P[1])}</li>`).join("")}</ul><h3>재료</h3><p>${Ze(c.mat)}</p></details>`),i.fit=()=>{u.close&&u.close.ready&&u.frameClose({fx:i.fx,fy:i.fy*(i.port&&rt[e].f==="wood"?.8:1)})},i.tap=null;let C=i.el,w=()=>{Ne(".hear,.ab .bt",C).forEach(G=>{let Q=x(G.dataset.ab||e);G.setAttribute("aria-pressed",Q),G.classList.contains("hear")&&(G.textContent=Q?"멈추기":M)});let P=te(".real",C);if(P){let G=i.S.has("r",e);P.setAttribute("aria-pressed",G),P.textContent=G?"멈추기":"진짜 연주 듣기"}},A=n[n.indexOf(e)+1]||n.find(P=>!d.met[P]&&P!==e),N=b&&Sf[e]&&d.met[Sf[e]]&&!d.ans["ab"+e]?Sf[e]:null,L=()=>{if(o()){if(!d.met[e]&&!ei(i)&&dt(e)){let P=x(e)||i.S.has("r",e);i.main(P?"듣는 중이에요":"소리 듣기",P?null:()=>y?j():z(e),!P);return}if(N&&!d.ans["ab"+e])return i.main(`${ot(Ee(N),"과/와")} 번갈아 듣기`,$);A&&!(d.met[A]&&n.every(P=>d.met[P]))?i.main(`다음: ${Ee(A)}`,()=>a(A)):i.main(...s())}},O=P=>{d.heard[P]=1,P===e&&!d.met[e]&&(clearTimeout(_),_=setTimeout(()=>{o()&&(x(e)||i.S.has("r",e))&&(d.met[e]=1,Xe.save(),L())},2600)),Xe.save(),L()},z=async P=>{if(v=0,x(P)){i.S.stopAll(),w(),L();return}g&&g.pause();try{let G=await T(P);if(!o()){G&&i.S.stop(...qm(P));return}G&&(O(P),wn[P]?i.where("바흐 〈푸가의 기법〉의 멜로디예요. 열 악기가 모두 이 멜로디를 연주했어요"):as(P)&&i.where(`연주: ${Ct[P].by}`))}catch{o()&&(i.where("소리를 불러오지 못했어요. 다시 눌러 주세요."),d.met[e]=1,L())}w()},j=async()=>{if(v=0,i.S.has("r",e)){i.S.stopAll(),w(),L();return}g&&g.pause();try{let P=await i.S.clip(e,"",{kind:"r"});if(!o()){P&&i.S.stopAll();return}P&&(i.where(`연주: ${Ct[e].by}`),O(e))}catch{o()&&(i.where("소리를 불러오지 못했어요. 다시 눌러 주세요."),y&&(d.met[e]=1,L()))}w()},$=async()=>{g&&g.pause();let P=v=Math.random();d.ans["ab"+e]=1,Xe.save();let G=as(e)||as(b);for(let Q=0;Q<(G?2:4)&&o()&&v===P;Q++){let J=Q%2?b:e,se;try{if(se=await T(J),!se||!o()||v!==P)break}catch{break}O(J),w(),i.where(`지금은 ${Ee(J)}`),await Promise.race([se.done||new Promise(()=>{}),new Promise(U=>setTimeout(U,as(J)?13e3:G?10320:5160))])}o()&&v===P&&(i.S.stopAll(),i.where(""),w()),L()};dt(e)?te(".hear",C).onclick=()=>z(e):(d.met[e]=1,Xe.save()),Ne(".ab .bt",C).forEach(P=>{P.onclick=()=>z(P.dataset.ab)}),b&&(te(".both",C).onclick=$);let ne=te(".real",C);ne&&(ne.onclick=()=>j());let D=()=>{o()&&(w(),L())};i.on(i.S,"change",D),l(()=>{clearTimeout(_),v=0,g&&(g.kill(),i.tube=g=null),i.S.removeEventListener("change",D)}),i.oncut=()=>{v=0};let F=te(".vid",C);F&&(F.ontoggle=()=>{F.open&&!g?(v=0,i.S.stopAll(),i.tube=g=new Cr(te(".tube",F),{id:m[0],start:m[1],end:m[2],title:`${Ee(e)} 연주`},null,P=>{P===1&&o()&&(v=0,i.S.stopAll())})):!F.open&&g&&(g.kill(),i.tube=g=null)}),i.map=P=>{let G={};G[e]=P[e]||0,u.setLevels(G),b&&P[b]>.02?u.setGhost(P[b],b,u.items[e]&&u.items[e].line?u.items[e].line.x:0,1.2):u.setGhost(0)};let B=0,q=()=>{B||!dt(e)||!o()||(B=1,!x(e)&&!i.S.has("r",e)&&!(g&&g.f)&&(y?j():z(e)))};i.soon(900,q),u.openClose(e).then(P=>{if(!P||!o())return;u.flat||i.where(Xm),i.fit(),q();let G=u.meta[e].air.length&&p,Q=te(".path",C),J=u.meta[e].hs,se=G?"소리 나는 길 ":"떨리는 곳 ";if(Q.hidden=!1,Q.textContent=se+"보기",Q.onclick=()=>{let U=Q.getAttribute("aria-pressed")!=="true";Q.setAttribute("aria-pressed",U),Q.textContent=se+(U?"끄기":"보기"),G&&u.airPath(U),u.showVib(U),i.where(U?`먼저 떨리는 곳: ${c.first}`:"")},u.movable().length){let U=te(".move",C);U.hidden=!1,U.onclick=()=>{let re=U.getAttribute("aria-pressed")!=="true";U.setAttribute("aria-pressed",re),U.textContent=re?"그만 움직이기":"움직여 보기",u.demoAll=re,u.dirty=2,i.where(re&&h==="strings"&&e!=="harp"?"활이 줄을 문질러요. 줄이 떨리면 나무 몸통이 소리를 키워요.":"")}}i.L.set(c.parts.map(U=>[...U,Array.isArray(U[3])?U[3]:J[U[3]]]).filter(U=>U[4]).map(U=>({key:U[0],cls:"pt",hw:40,at:()=>u.arrived===!1?null:u.hot(U[4]),dy:"calc(-100% - 26px)",html:`<span>${Ze(U[1])}</span>`,click:()=>{Ne(".lb.pt").forEach(re=>re.classList.toggle("on",re.dataset.k===U[0])),i.caption(`${U[1]}: ${U[2]}`)}})))}).catch(()=>{o()&&(i.where("모형을 불러오지 못했어요. 글과 소리로 만나 보세요."),q())}),i.where(u.flat?"부위 이름을 누르면 하는 일을 알 수 있어요":u.closeReady&&u.closeReady(e)?Xm:`${ot(Ee(e),"을/를")} 가까이 가져오는 중이에요`),i.say(`${Ee(e)}. ${c.how}`),C.focus({preventScroll:!0}),L(),i.skip(innerWidth<=480?"모두 보기":`${Et(h)} 모두 보기`,r)}function jm(i){return e=>{let t=e.W,n=P=>!!(t.failed&&t.failed.has(P)),s=Rt[i].filter(P=>!n(P)),r=Rt[i].filter(n),a=s.filter(dt),o=e.D,l=i==="perc"?5:a.length,c=null,h=0,f=!1,u=0,d=null,p=0,b=null,m=[],g=!1,v=null,_={},M=new Set;e.house(0),e.sheet(`<h1>귀로 깨우기</h1><p class="lead">불을 껐어요. ${t.flat?"흰빛":"흰 물결"}이 지금 소리예요. <strong>누구의 소리인지</strong> 악기를 눌러 주세요. 처음에 바로 알아맞히면 깨어나요.</p>${Gi()?`<p class="lead"><strong>태블릿에서</strong> ${Et(i)} › 귀로 깨우기를 열고 깨워 보세요.</p>`:""}<div class="row"><button type="button" class="bt again">다시 듣기</button><button type="button" class="tx other">${i==="perc"?"다른 소리로 듣기":"다른 멜로디로 듣기"}</button>${e.T?'<button type="button" class="tx key">정답 보기</button>':""}</div><p class="fb" aria-live="polite"></p><div class="row cmp" hidden></div><div class="duel" hidden></div>`);let S=e.el,y=te(".fb",S),x=te(".cmp",S),T=te(".duel",S),C=()=>a.filter(P=>!o.awake[P]),w=()=>a.length-C().length,A=s.length>6,N=()=>xc(e,e.near&&v?[v]:s,{small:A,click:q,cls:P=>Tc(e,s)&&o.awake[P]?"met":"",mark:P=>o.awake[P]?`<span class="${Tc(e,s)?"sr":"mk"}">깨어남</span>`:dt(P)?"":'<span class="mk">준비 중</span>'});e.frame=()=>Nr(e,s,4),e.fit=()=>{e.frame(),N()},e.map=P=>{let G={},Q=0;for(let J in P)J==="x"?Q=P[J]:rt[J]&&(G[J]=P[J]*(J===b?.08:1));v&&(G[v]=Math.max(G[v]||0,.5)),t.setLevels(G),t.setGhost(Q,c||"oboe",0,A?-3.4:-1.5)};let L=!1,O=()=>{let P=l-w();if(L||P<=0||ei(e))return e.next();L=!0,e.strip(i==="perc"?`${P}가지를 더 깨우면 목표에 닿아요.`:`아직 ${P}가지를 못 깨웠어요.`,[["계속 깨우기",()=>{}],["그냥 넘어가기",()=>e.next()]])},z=()=>{let P=w();if(e.where(`깨운 악기 ${P} / ${a.length}${c||f?"":" · 이어폰을 끼고 각자 들어요"}`),P>=l&&!c)e.main("무대에서 듣기",()=>e.next()),e.skip(P<a.length?"더 깨우기":"한 번 더 듣기",()=>F(!0));else{let Q=a.filter(J=>!o.heard[J]);!c&&!p&&Q.length>1?(e.main("먼저 한 바퀴 들어 보기",()=>ne(Q)),e.skip("바로 시작하기",()=>F(!0))):(e.main(c?"다시 듣기":p?"다음 소리":"첫 소리 듣기",()=>F(!c)),e.skip("넘어가기",O))}te(".again",S).disabled=te(".other",S).disabled=!c},j=()=>{v&&(v=null,t.setLevels({})),e.near&&(e.near=0,e.fit())},$=0,ne=async P=>{let G=0,Q=e.gen,J=++$,se=()=>Q!==e.gen||J!==$;f=!0,e.main("듣는 중이에요",null,!1),e.skip("바로 시작하기",()=>{f=!1,e.S.stopAll(),F(!0)});for(let U of P){if(se())return;y.innerHTML=`이 소리는 <b>${Wn(U)}</b>.`,$a(e),e.fam(Oe(U)),Ne(".lb").forEach(re=>re.classList.toggle("on",re.dataset.k===U));try{let re=await e.S.clip(U,0);if(se())return;if(!re){G=1;break}if(o.heard[U]=1,!await re.done){G=1;break}}catch{G=2;break}}if(!se()){if(f=!1,Xe.save(),e.fam(""),G){y.textContent=G>1?"소리를 불러오지 못했어요. 다시 눌러 주세요.":"",N(),z();return}y.textContent="이제 이름 없이 들려줄게요.",N(),p=Math.max(p,0),e.main("첫 소리 듣기",()=>F(!0)),e.skip("")}},D=()=>{let P=m.find(se=>se.at<=p&&se.id!==d);if(P)return m=m.filter(se=>se!==P),P.id;let G=C().filter(se=>se!==d&&!m.some(U=>U.id===se)),Q=a.filter(se=>o.awake[se]&&se!==d);if(Q.length&&(!G.length||C().length<=1&&Math.random()<.5||Math.random()<1/3))return Vn(Q);if(G.length)return Vn(G);let J=m.find(se=>se.id!==d);return J?(m=m.filter(se=>se!==J),J.id):Vn(a.filter(se=>se!==d))||a[0]},F=async P=>{if($++,!a.length)return;x.hidden=!0,b=null;let G=e.gen;P&&(j(),e.reals(),e.house(0),c=D(),d=c,p++,_[c]=_[c]==null?bc(c):df(c,_[c]),h=_[c],u=0,M.clear(),y.textContent="",S.classList.add("play"),e.fam(""),T.hidden=!0,p===1&&Ne(".lead",S).forEach(Q=>{Q.hidden=!e.T&&!Gi()}),N(),$a(e)),f=!1,z();try{await e.S.clip(c,h,{key:"x"})}catch{G===e.gen&&(y.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요.")}},B=(P,G,Q,J)=>{b=Q?null:P,e.S.clip(P,Q?G:Is(P,J,G),Q?{key:Q}:{}).catch(()=>{})},q=async P=>{if(f)return;if(!c){w()<l&&F(!0);return}if(!dt(P)){y.textContent="이 악기 소리는 아직 준비 중이에요.";return}e.fam(Oe(P));let G=e.gen,Q=te(`.lb[data-k="${P}"]`);if(P!==c){u++;let pe=M.has(P);if(M.add(P),u===1)rs(e,c,!1,P);else if(!pe){let me=o.ear[c];me.with[P]=(me.with[P]||0)+1,Xe.save()}Q&&(Q.classList.remove("no"),Q.offsetWidth,Q.classList.add("no")),y.innerHTML=`${ot(Ee(P),"은/는")} 아니에요. <strong>실마리:</strong> ${Ze(Lr(P,c,h))}`,x.hidden=!1,x.innerHTML=`<button type="button" class="bt" data-c="q">맞혀야 할 소리</button><button type="button" class="bt" data-c="w">${Ee(P)} 소리</button>`;let H=h,le=c;te("[data-c=q]",x).onclick=()=>B(le,H,"x"),te("[data-c=w]",x).onclick=()=>B(P,H,"",le),Dr(T,c,P),B(P,H,"",le),$a(e);return}f=!0;let J=e.cg,se=c,U=o.awake[se],re=u===0;c=null,x.hidden=!0,Dr(T,se,se),re?(rs(e,se,!0),m=m.filter(pe=>pe.id!==se)):U||m.push({id:se,at:p+2}),y.innerHTML=re?U?`여전히 잘 알아듣네요. <span class="fam">${Wn(se)}</span>.`:qa(se):`맞아요, <span class="fam">${Wn(se)}</span>.${U?"":" 조금 뒤에 한 번 더 들려줄게요."}`,re&&(v=se,e.near=!Wt&&t.items[se]&&t.items[se].line?1:0),N();let Se=te(`.lb[data-k="${se}"]`);if(Se&&Se.classList.add("bang"),e.S.stopAll(.1),re){let pe=e.near&&t.items[se].line;if(t.setLevels({[se]:.5}),pe&&(t.frameBox(Math.max(pe.w*2.4,.7),Math.max(pe.h*1.5,.6),[pe.x,pe.y==null?pe.h*.5:pe.y,pe.z],{fx:e.fx,fy:e.fy,el:9}),s.forEach(H=>t.setShow(H,H===se?1:0))),await new Promise(H=>setTimeout(H,Wt?200:1e3)),G!==e.gen||c)return}z(),te("#btDo").focus({preventScroll:!0}),J===e.cg&&!document.hidden&&e.S.clip(se,h).catch(()=>{}),!C().length&&!g&&(g=!0,e.later(2600,()=>{G!==e.gen||c||(j(),e.house(1),y.innerHTML=`<strong>${ot(Et(i),"이/가")} 모두 깨어났어요.</strong>`)})),e.later(500,()=>{c||(f=!1)}),$a(e)};te(".again",S).onclick=()=>c&&F(!1),e.T&&(te(".key",S).onclick=()=>{y.textContent=c?`지금 소리는 ${Wn(c)}.`:"먼저 소리를 들려주세요."}),te(".other",S).onclick=()=>{c&&(h=_[c]=df(c,h),F(!1))},e.near=0,e.fit(),e.tap=P=>P&&q(P),z(),r.length&&(y.textContent=`${ot(r.map(Ee).join(", "),"은/는")} 그림을 불러오지 못해서 이번에는 빼고 해요.`),e.off.push(()=>{e.near=0,e.frame=null})}}function Km(i){let e=i.D,t=r=>{i.S.stopAll(),i.L.set([]),i.map=null,i.W.setGhost(0),i.fam("");let a=r.filter(h=>h.ok).length;r.length&&(e.ans.recall=`${a}/${r.length}`,Xe.save()),i.sheet(`<h1>1차시를<br>마쳤어요</h1><p>${r.length?`다섯 소리 가운데 <strong>${a}가지</strong>를 바로 알아들었어요. `:""}${bn.some(h=>e.awake[h])?`오늘 귀로 깨운 악기는 <strong>${bn.filter(h=>e.awake[h]).length}가지</strong>예요.`:"귀로 깨우기는 언제든 차례에서 다시 할 수 있어요."}</p>${_i(e,bn).length?`<p class="sub">다시 들으면 좋은 악기: ${_i(e,bn).map(Ee).join(", ")}</p>`:""}<button type="button" class="send" hidden>선생님께 보내기</button><p class="fb" aria-live="polite"></p>`),i.where(""),i.wide({el:14}),i.house(1),i.reals();let o=te(".send",i.el),l=te(".fb",i.el),c=()=>{i.main("2차시로 가기",()=>i.next()),i.skip(""),i.where("")};o.onclick=()=>Mf(i,1,o,l).then(h=>{h&&c()}),i.main("선생님께 보내기",()=>o.click()),i.skip("2차시로 가기",()=>i.next()),i.T||e.sent1&&e.sent1.sig===JSON.stringify(wc(i,1))?c():e.sent1&&i.where("보낸 뒤에 달라진 것이 있어요. 다시 보낼 수 있어요.")},n=_i(e,bn),s=[...n,...Bt(bn.filter(r=>!n.includes(r)&&e.met[r])),...Bt(bn.filter(r=>!n.includes(r)&&!e.met[r]))].filter(dt).slice(0,5);Ls(i,{h:"오늘 깨운 소리,<br>아직 기억하나요?",p:"<p>다섯 소리를 다시 들어요. 보기 넷 가운데 하나를 골라요.</p>",ids:Bt(s),opts:r=>ja(r,bn),judge:!0,saved:2,pick:(r,a,o)=>rs(i,r,o,a),end:t}),i.skip("바로 보내기로",()=>t([],{}))}function Ym(i){let e=i.D,t=_i(e,bn),n=Bt([...t,...Bt(bn.filter(s=>!t.includes(s)))].filter(dt).slice(0,3));Ls(i,{h:"지난 소리부터<br>깨워 볼까요?",p:"<p>목관악기와 현악기 가운데 셋을 들려줄게요. 몸풀기예요.</p>",ids:n,opts:s=>ja(s,bn),judge:!0,saved:3,pick:(s,r,a)=>rs(i,s,a,r),end:(s,{say:r})=>{i.house(1),i.wide(),r(`몸풀기 끝. ${s.length}가지 가운데 <strong>${s.filter(a=>a.ok).length}가지</strong>를 바로 알아들었어요.`),i.main("금관악기 만나기",()=>i.next()),i.skip("")}}),i.skip("바로 금관악기로",()=>i.next())}var jy=i=>e=>{let t=Rt[i].filter(dt),n=t.filter(s=>e.D.awake[s]).length;return n?`${n} / ${t.length} 깨어남`:""},Ec=(i,e,t,n)=>({id:i,name:Et(i),f:i,lesson:e,names:[...t?[t[0]]:[],"만나기","귀로 깨우기","브리튼의 무대",...n?[n[0]]:[]],steps:[...t?[t[1]]:[],$m(i),jm(i),yc(i),...n?[n[1]]:[]],done:jy(i)}),Mi=[{id:"open",name:"문 열기",lesson:1,names:["시작","무슨 색일까","처음 귀"],steps:[Sm,wm,Tm]},{id:"theme",name:"멜로디와 음색",lesson:1,names:["이어받기","견줘 듣기","브리튼의 무대"],steps:[Em,Rm,yc("theme")],done:i=>i.D.ans.timbre?"음색을 알아요":""},Ec("wood",1),Ec("strings",1,null,["1차시 마무리",Km]),Ec("brass",2,["지난 소리",Ym]),Ec("perc",2),{id:"fugue",name:"다시 흰빛으로",lesson:2,names:["하나씩 부르기","브리튼의 푸가"],steps:[Um,yc("fugue")],done:i=>i.D.seen.white?"흰빛을 만들었어요":""},{id:"dark",name:"불 끈 무대",lesson:2,names:["귀 연습"],steps:[Bm],done:i=>i.D.prac.n?`${i.D.prac.ok} / ${i.D.prac.n} 맞힘`:""},{id:"mine",name:"나의 오케스트라",lesson:2,names:["지금 귀","무슨 색일까"],steps:[Gm,Hm],done:i=>i.D.sent?"보냈어요":""}];var Ky=!!(window.Classroom&&window.Classroom.teacher),Ac=new URLSearchParams(location.search),Rc=document.documentElement,Jm=350,wf=class{constructor(){this.D=Xe.load(),this.T=Ky,this.S=new fc("assets/"),this.off=[],this.lv={},this.el=te("#sheet"),this.st=0,this.step=0,this.gen=0,this.lw=[],this.sq=[];try{let e=sessionStorage;e.orchestra_gl==="starting"&&(e.orchestra_crash=+(e.orchestra_crash||0)+1),Ac.has("tier")||(this.crash=+(e.orchestra_crash||0)),e.orchestra_gl="starting",addEventListener("pagehide",()=>{e.orchestra_gl==="starting"&&(e.orchestra_gl="left")})}catch{}this.W=new uc(te("#gl"),"assets/",this.crash||0),this.S.lite=this.W.tier===0,this.W.setWaves(Rr),this.L=new dc(te("#labels"),this.W),this.L.onset=()=>this.tint(),Xe.on=()=>this.tint(),this.W.setHouse(0),this.W.house=0,this.skin(!0),this.bind(),this.pump()}house(e){this.W.setHouse(e)}skin(e){this.dk!==e&&(this.dk=e,document.body.dataset.house=e?"dark":"light",te("meta[name=theme-color]").content=e?"#0b0d14":"#e7eaef")}fam(e){document.body.dataset.f=e||""}get short(){return!this.port&&innerHeight<=560}get port(){let e=innerWidth/innerHeight;return e<=1||innerWidth<=760&&e<=1.25}get board(){return Rc.hasAttribute("data-board")}lay(e="side"){this.mode=e,document.body.dataset.lay=e;let t=innerWidth,n=innerHeight,s=1,r=1,a=0,o=0;if(e!=="none")if(this.port){this.hh=te("#hud").offsetHeight||76;let c=Math.min(n*(e==="film"?.66:.45),this.el.scrollHeight||n*.4)+this.hh+6;document.body.style.setProperty("--sh",`${Math.round(c)}px`),r=Math.max(.26,1-(c+58)/n),o=(c-58)/n,s=.92}else if(e==="stage")s=.94,r=.62,o=this.short?-.2:-.13;else if(e==="low")s=.92,r=.56,a=.06,o=.3;else{let c=this.el.getBoundingClientRect(),h=(c.right||t*.4)+12;s=1-h/t,a=h/t,r=.76,this.short?(r=Math.max(.42,1-168/n),o=44/n):this.board&&(r=Math.min(.76,1-270/n),o=.04)}else s=.92,r=.7;this.fx=s*.94,this.fy=r*.9,this.W.setOffset(a,o);let l=!this.port&&!["none","low","stage"].includes(e);return document.body.toggleAttribute("data-glv",this.W.setVeil(l)&&l),this}sheet(e,{mode:t="side",keep:n}={}){let s=document.activeElement,r=s!==this.el&&this.el.contains(s);return this.el.className=t==="film"?"film":"",this.el.innerHTML=e,n||(this.el.scrollTop=0,this.el.offsetWidth,this.el.classList.add("in")),r&&this.el.focus({preventScroll:!0}),this.tint(),this.lay(e?t:"none"),this.el}tint(){this.tt||(this.tt=requestAnimationFrame(()=>{this.tt=0;let e=this.D.heard;Ne(".who,.lb").forEach(t=>t.classList.toggle("heard",!!e[t.dataset.id||t.dataset.k]))}))}say(e){if(!e)return;this.sq.push(String(e));let t=te("#live");t.textContent="",clearTimeout(this.sk),this.sk=setTimeout(()=>{t.textContent=this.sq.splice(0).join(" ")},60)}put(e,t){let n=te("#where");n.setAttribute("aria-live",t?"polite":"off"),n.textContent!==e&&(n.textContent=e)}where(e){this.wt=e||"",this.put(this.wt,!0)}caption(e){this.wt=e||"",this.put(this.wt,!1),this.say(e)}btn(e,t,n=!0){let s=te(e),r=document.activeElement===s,a=e+"At";s.textContent!==(t||"")&&(this[a]=performance.now()),s.hidden=!t,s.textContent=t||"",s.disabled=!n,r&&(!t||!n)&&this.el.focus({preventScroll:!0})}hit(e,t){te(e).onclick=n=>{if(performance.now()-(this[e+"At"]||0)<=Jm)return;let s=n.detail===0&&document.activeElement===te(e),r=s&&new Set(Ne(".opt",this.el));t(),s&&this.later(160,()=>{if(document.activeElement!==te(e))return;let a=Ne(".opt",this.el).find(o=>!r.has(o)&&!o.disabled&&o.offsetParent);a&&a.focus({preventScroll:!0})})}}main(e,t,n=!0){this.btn("#btDo",e,n),this.doFn=t}skip(e,t){this.btn("#btSkip",e),this.skFn=t}strip(e,t=[]){let n=te("#strip"),s=n.contains(document.activeElement);if(n.textContent="",this.sq0=!1,e){let r=document.createElement("p");r.textContent=e,n.append(r),t.slice(0,2).forEach(([a,o])=>{let l=document.createElement("button");l.type="button",l.className="tx",l.textContent=a,l.onclick=()=>{this.strip(),o&&o()},n.append(l)})}if(document.body.style.setProperty("--strip",`${e?n.offsetHeight:0}px`),s&&!e){let r=te("#btDo");(r.hidden||r.disabled?this.el:r).focus({preventScroll:!0})}return n}hush(){!this.S.muted||this.okq||te("#strip").childElementCount||!(this.tb||[...this.S.v.values()].some(e=>!e.dead))||(this.strip("소리가 꺼져 있어요.",[["소리 켜기",()=>this.mute(!1)],["끈 채로 하기",()=>{this.okq=!0}]]),this.sq0=!0)}mute(e){this.S.mute(e),this.okq=!1,this.tb&&this.tb.mute(e);let t=te("#btMute");t.textContent=e?"소리 켜기":"소리 끄기",t.classList.toggle("on",e),!e&&this.sq0&&this.strip(),e&&this.hush()}get tube(){return this.tb}set tube(e){this.tb=e,e&&this.S.muted&&(e.m=!0,this.later(400,()=>this.hush()))}soon(e,t){let n=this.cg;return this.later(e,()=>{n===this.cg&&!document.hidden&&t()})}later(e,t){let n=setTimeout(t,e);return this.off.push(()=>clearTimeout(n)),n}on(e,t,n,s){e.addEventListener(t,n,s),this.off.push(()=>e.removeEventListener(t,n,s))}every(e){this.tick=e}count(e){return Mi[e].steps.length}name(e){return Mi[e].name}part(e,t){let n=Mi[e].names;return n&&this.count(e)>1&&n[t]||""}leave(){this.gen++,this.oncut=null,this.off.splice(0).forEach(e=>{try{e()}catch(t){console.warn(t)}}),this.tick=null,this.map=null,this.W.only=null,this.W.setGhost(0),this.S.stopAll(),this.W.closeClose(),this.L.set([]),this.W.setLevels({}),this.lv={},this.skip(),this.strip()}go(e,t=0,{silent:n}={}){e=Math.max(0,Math.min(Mi.length-1,e)),this.leave(),this.reals();let s=te("#boot");s&&s.remove(),(e||t)&&(this.back=null),this.st=e,this.step=Math.max(0,Math.min(this.count(e)-1,t));let r=Mi[e],a=this.part(e,this.step);this.back||(this.D.at=[this.st,this.step]),this.D.seen[r.id]=Math.max(this.D.seen[r.id]||0,this.step+1),Xe.save(),te("#stNo").textContent=e+1,te("#stName").innerHTML=`<span class="nm">${r.name}</span>${a?`<span class="sp">${a}</span>`:""}`,te("#btPrev").hidden=!e&&!this.step,this["#btPrevAt"]=performance.now(),this.fam(r.f),this.where(""),this.main("");try{history.replaceState(null,"",`#${r.id}${this.step?"-"+(this.step+1):""}`)}catch{}if(this.lighter&&!n){location.reload();return}if(n||this.say(`${e+1}. ${r.name}${a?", "+a:""}.`),r.steps[this.step](this),!n){let o=!a&&te("h1,h2",this.el),l=o?o.innerText.replace(/\s+/g," ").trim():"";l&&l!==r.name&&this.say(`${l}.`),this.el.focus({preventScroll:!0})}}next(){this.step+1<this.count(this.st)?this.go(this.st,this.step+1):this.go(this.st+1)}prev(){this.step?this.go(this.st,this.step-1):this.st&&this.go(this.st-1,this.count(this.st-1)-1)}cut(e){this.cg=(this.cg||0)+1,this.S.stopAll(.03),this.lv={},this.W.setLevels({}),this.W.setGhost(0),(e!=="audio"||document.hidden)&&this.tb&&this.tb.pause(),this.oncut&&this.oncut()}pump(){let e=t=>{if(requestAnimationFrame(e),!document.hidden){if(this.S.on&&(this.S.v.size||this.live))if(this.S.levels(this.lv),this.live=this.S.v.size>0,this.map)this.map(this.lv);else{let n={};for(let s in this.lv)if(rt[s]&&(n[s]=this.lv[s],this.lv[s]>.02)){let r=this.W.anchor(s);r&&this.S.place(s,(r.x/innerWidth-.5)*1.5,1)}this.W.setLevels(n)}this.W.liveWave&&!Wt&&this.ripple(t),this.tick&&this.tick()}};requestAnimationFrame(e)}ripple(e){if(e-(this.rt||0)<(this.S.lite?120:47))return;this.rt=e;let t=this.S.on?this.S.loud(this.S.lite?1:3):[];!t.length&&!this.lw.length||(t.forEach(n=>{let s=this.S.wave(n);s&&this.W.liveWave(n,s)}),this.lw.forEach(n=>{t.includes(n)||this.W.liveWave(n,null)}),this.lw=t)}reals(e){$e.forEach(t=>this.W.setReal(t,this.D.awake[t]?1:0,e))}awake(e){this.D.awake[e]||(this.D.awake[e]=Date.now(),Xe.save()),this.W.setReal(e,1)}get nAwake(){return $e.filter(e=>this.D.awake[e]).length}mark(e,t,n){let s=this.D.ear[e]=this.D.ear[e]||{ok:0,miss:0,with:{}};return t?s.ok++:(s.miss++,n&&rt[n]&&(s.with[n]=(s.with[n]||0)+1)),Xe.save(),t&&this.awake(e),s}get again(){return _i(this.D)}wide(e={}){this.W.seats(),this.W.frameBox(this.port?9.6:10.2,5,[0,.7,-2.7],{fx:this.fx*(this.port?1.06:1.12),fy:this.fy,el:(this.port,26),...e})}setBoard(e){let t=te("#btBoard");Rc.toggleAttribute("data-board",e),t.classList.toggle("on",e),t.textContent=e?"수업 모드 끄기":"수업 모드",e&&Rc.requestFullscreen&&Rc.requestFullscreen().catch(()=>{}),!e&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),te("#index").hidden||(this.index(!0),t.focus()),setTimeout(()=>{this.onboard&&this.onboard(),this.relay()},60)}bind(){this.hit("#btDo",()=>this.doFn&&this.doFn()),this.hit("#btSkip",()=>this.skFn&&this.skFn()),this.hit("#btPrev",()=>this.prev()),te("#btMute").onclick=()=>{this.S.unlock(),this.mute(!this.S.muted)},te("#btBoard").onclick=()=>this.setBoard(!this.board),te("#btPrint").onclick=()=>window.print(),te("#btQR").onclick=()=>window.QrDock&&window.QrDock.toggle(),te("#btIndex").onclick=()=>this.index(!0);let e;addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>this.relay(),160)}),addEventListener("keydown",s=>{if(s.key!=="Escape")return;let r=te("#qdPop");r&&!r.hidden||(te("#index").hidden?te("#strip").childElementCount?this.strip():this.cur&&this.skFn&&this.skFn():this.index(!1))},!0),document.addEventListener("classroom:away",()=>this.cut()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.cut()}),this.S.addEventListener("halt",()=>this.cut("audio")),this.S.addEventListener("change",()=>this.hush());let t=()=>{let s=this.S.ctx;s&&s.state!=="running"&&this.S.unlock()};["pointerup","touchend","keydown"].forEach(s=>addEventListener(s,t,{capture:!0,passive:!0})),document.addEventListener("classroom:switch",()=>{Xe.wipe(),this.D=Xe.d,this.back=null;try{history.replaceState(null,"",location.pathname+location.search)}catch{}}),this.W.addEventListener("house",s=>this.skin(!!s.detail)),this.W.addEventListener("drawn",()=>this.skin(this.W.house<.5)),this.W.addEventListener("tap",s=>this.tap&&this.tap(s.detail.id)),this.W.addEventListener("lost",()=>this.lost()),this.W.addEventListener("heavy",s=>this.heavy(s.detail)),this.W.addEventListener("back",()=>{clearTimeout(this.lt),this.told&&(this.told=!1,this.where(""))}),window.ResizeObserver&&new ResizeObserver(()=>this.bar()).observe(te("#hud"));let n=()=>{let s=te("body > .cr-chip");s&&te(".ext").append(s)};n(),new MutationObserver(n).observe(document.body,{childList:!0}),addEventListener("beforeprint",()=>this.print())}bar(){let e=document.body.style,t=te("#hud").offsetHeight;this.port&&Math.abs(t-(this.hh||t))>12&&(this.hh=t,clearTimeout(this.rb),this.rb=setTimeout(()=>this.relay(),30)),this.port?e.setProperty("--hud",`${t}px`):e.removeProperty("--hud")}relay(){this.bar(),this.lay(this.mode),this.L.fresh(),this.fit&&this.fit(),this.W.dirty=2}heavy(e){try{sessionStorage.orchestra_crash=this.W.tier>0&&!e?1:2}catch{return}let t=()=>location.reload();if(!this.st&&!this.step&&!this.S.on){[...document.querySelectorAll(".cr-card select, .cr-card input")].some(s=>s.value)&&window.Classroom&&window.Classroom.ready?window.Classroom.ready.then(t):t();return}this.lighter=!0,this.strip("화면이 느린가요? 가벼운 화면으로 바꿀 수 있어요.",[["가볍게 바꾸기",t]])}lost(){clearTimeout(this.lt),this.lt=setTimeout(()=>{if(document.hidden){this.lost();return}try{sessionStorage.orchestra_crash=+(sessionStorage.orchestra_crash||0)+1}catch{}this.told=!0,this.where("그림이 잠시 멈췄어요. 새로고침하면 이어서 할 수 있어요.")},3e3)}index(e,{back:t=!0}={}){let n=te("#index"),s=te("#btIndex"),r=te(".ext");if(te(".tools").append(r),["#stage","#labels","#top","#sheet","#strip","#hud","#title"].forEach(h=>{let f=te(h);f&&(f.inert=e)}),s.setAttribute("aria-expanded",e),!e){n.hidden=!0,n.innerHTML="",t&&s.focus();return}let a=h=>{let f=$e.filter(u=>["wood","strings"].includes(rt[u].f)===(h===1));return`${f.filter(u=>this.D.awake[u]).length} / ${f.length}`},o=Mi.some(h=>h.lesson)?[1,2]:[0],l=(h,f)=>{let u=f===this.st,d=this.count(f),p=h.done&&h.done(this)||(this.D.seen[h.id]?"봤어요":"");return`<li${h.f?` data-f="${h.f}"`:""}${u?' class="me"':""}><button type="button" class="ib" data-i="${f}"${u?' aria-current="step"':""}><b>${f+1}</b><span>${h.name}</span><i>${p}</i></button>${d>1&&h.names?`<div class="ik">${h.names.slice(0,d).map((b,m)=>`<button type="button" data-i="${f}" data-k="${m}"${u&&m===this.step?' aria-current="step"':""}>${b}</button>`).join("")}</div>`:""}</li>`};n.innerHTML=`<button type="button" class="x tx">닫기</button><div class="il">${o.map(h=>`<section>${h?`<h2>${h}차시 <small>깨운 악기 ${a(h)}</small></h2>`:""}<ol>${Mi.map((f,u)=>!h||(f.lesson||1)===h?l(f,u):"").join("")}</ol></section>`).join("")}</div><div class="it">${this.T||this.board?'<button type="button" class="in" aria-live="polite">다음 반 준비하기</button>':""}</div><details class="more cred"><summary>소리와 영상의 출처</summary>${Pm.map(([h,f])=>`<p><b>${h}</b> ${f}</p>`).join("")}${Object.keys(Ct).length?`<p><b>진짜 연주</b> ${$e.filter(h=>Ct[h]).map(h=>`${Ee(h)}: ${Ze(Ct[h].t)}, ${Ze(Ct[h].by)}${Ct[h].arr?`, 화성 ${Ze(Ct[h].arr)}`:""} (${this.T||this.board?`<a href="${Ct[h].url}" target="_blank" rel="noopener">원본</a>, <a href="${Ct[h].lurl}" target="_blank" rel="noopener">${Ze(Ct[h].lic)}</a>`:Ze(Ct[h].lic)})`).join(" · ")}. 일부를 잘라 소리를 다듬었어요. CC BY-SA 녹음을 자른 소리 파일은 같은 조건으로 나눠요. 원본 주소는 ${this.T||this.board?'<a href="assets/a/CREDITS.txt" target="_blank" rel="noopener">출처 파일</a>':"출처 파일(assets/a/CREDITS.txt)"}에 모두 적어 두었어요.</p>`:""}</details>`,te(".it",n).append(r),n.hidden=!1,n.scrollTop=0,te(".x",n).onclick=()=>this.index(!1),Ne("li button",n).forEach(h=>{h.onclick=()=>{this.index(!1,{back:!1}),this.S.unlock(),this.go(+h.dataset.i,+(h.dataset.k||0))}});let c=te(".in",n);if(c){let h=0;c.onclick=()=>{if(!h){c.textContent="한 번 더 누르면 기록을 지우고 모두 하얀 석고로 돌아가요",c.classList.add("sure"),h=performance.now(),setTimeout(()=>{c.isConnected&&h&&(h=0,c.classList.remove("sure"),c.textContent="다음 반 준비하기")},7e3);return}performance.now()-h<Jm||(h=0,Xe.wipe(),this.D=Xe.d,this.back=null,this.reals(!0),this.index(!1,{back:!1}),this.go(0,0))}}te(".x",n).focus()}print(){let e=this.D,t=!this.T&&window.Classroom&&window.Classroom.student,n=e.ear,s=a=>Object.entries(a.with).sort((o,l)=>l[1]-o[1])[0],r=this.again.map(a=>{let o=s(n[a]);return`${Ee(a)}(${n[a].miss}번 틀림${o?`, ${ot(Ee(o[0]),"으로/로")} 들음`:""})`});te("#print").innerHTML=`<h1>오케스트라는 무슨 색일까</h1><p>브리튼 〈청소년을 위한 관현악 입문〉 · ${t?Ze(t.num+" "+t.name):"학번 __________ 이름 __________"}</p><table><tr><th>악기군</th><th>소리만 듣고 알아맞힌 악기</th><th>아직 모르는 악기</th></tr>${Object.keys(ln).map(a=>`<tr><td>${ln[a].name}</td><td>${$e.filter(o=>rt[o].f===a&&e.awake[o]).map(Ee).join(", ")||"-"}</td><td>${$e.filter(o=>rt[o].f===a&&!e.awake[o]).map(Ee).join(", ")||"-"}</td></tr>`).join("")}</table><p><b>다시 들어야 할 악기</b> ${r.join(", ")||(Object.keys(n).length?"없어요":"아직 귀로 깨우기를 하지 않았어요")}</p><p><b>가장 마음에 남은 음색</b> ${Ze(e.note.pick?Ee(e.note.pick):"")} ${Ze(e.note.words.join(", "))}</p><p><b>지금 생각하는 오케스트라의 색</b></p><p class="wr">${Ze(e.note.why)}</p>`}progress(e){this.loaded=e,!this.st&&!this.step&&!te("#btDo").hidden&&this.put(e<1?`악기를 자리에 놓는 중이에요 · ${Math.round(e*$e.length)} / ${$e.length}`:this.wt,!1),this.onload&&this.onload(e)}async start(){let e=location.hash.slice(1).split("?")[0].split("-"),t=Mi.findIndex(r=>r.id===e[0]),n=+e[1]-1||0;t<0&&(t=0,n=0),this.reals(!0);let s=this.D.at;this.back=!t&&!n&&(s[0]||s[1])&&Mi[s[0]]?s.slice():null,this.go(t,n,{silent:!0}),!t&&!n&&await this.S.preload(),this.progress(0);try{await this.W.loadStage(r=>this.progress(r))}catch(r){console.warn(r),this.progress(1),this.strip("악기 모형을 불러오지 못했어요. 인터넷을 확인해 주세요.",[["다시 불러오기",()=>location.reload()]]);return}this.ready=!0;try{sessionStorage.orchestra_gl="ok"}catch{}this.progress(1),this.fit&&this.fit(),this.W.dirty=3,!this.W.flat&&!Ac.has("tier")&&setTimeout(()=>{this.W.last=performance.now(),this.W.guard=!0},1e3),Ac.has("lab")&&(document.title="ready")}},Cc=window.A=new wf;document.body.classList.toggle("still",Wt);(window.Classroom&&window.Classroom.ready?Promise.race([window.Classroom.ready,new Promise(i=>{Ac.has("lab")&&i()})]):Promise.resolve()).then(()=>Cc.go(Cc.st,Cc.step,{silent:!0})).catch(()=>{});Cc.start();
