var Md=0,xh=1,Sd=2;var Ms=1,wd=2,dr=3,ui=0,gn=1,zn=2,Ss=0,pr=1,vh=2,_h=3,yh=4,Td=5;var ws=100,Ed=101,Rd=102,Ad=103,Cd=104,Pd=200,Id=201,Ld=202,Dd=203,Mh=204,Sh=205,Nd=206,Fd=207,Ud=208,kd=209,Od=210,Bd=211,zd=212,Gd=213,Hd=214,Lo=0,Do=1,No=2,js=3,Fo=4,Uo=5,ko=6,Oo=7,wh=0,Vd=1,Wd=2,fi=0,Th=1,Eh=2,Rh=3,Ah=4,Ch=5,Ph=6,Ta=7,ah="attached",qd="detached",Ih=300,Oi=301,es=302,Ea=303,Ra=304,ai=1e3,Nn=1001,Ks=1002,yt=1003,mr=1004;var Aa=1005;var kt=1006,hl=1007;var di=1008;var Sn=1009,Lh=1010,Dh=1011,gr=1012,ul=1013,Zn=1014,an=1015,Qn=1016,fl=1017,dl=1018,Ts=1020,Nh=35902,Fh=35899,Uh=1021,kh=1022,wn=1023,oi=1026,pi=1027,pl=1028,ml=1029,ts=1030,gl=1031;var bl=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,wl=37496,Tl=37488,El=37489,Da=37490,Rl=37491,Al=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Fl=37815,Ul=37816,kl=37817,Ol=37818,Bl=37819,zl=37820,Gl=37821,Hl=36492,Vl=36494,Wl=36495,ql=36283,Xl=36284,Na=36285,$l=36286;var ps=2300,ms=2301,Po=2302,oh=2303,lh=2400,ch=2401,hh=2402,Xd=2500;var Oh=0,Fa=1,br=2,$d=3200;var jl=0,jd=1,Bi="",Ft="srgb",pn="srgb-linear",ta="linear",gt="srgb";var Io=7680;var Kd=519,Yd=512,Jd=513,Zd=514,Bh=515,Qd=516,ep=517,zh=518,Gh=519,Hh=35044;var Vh="300 es",Fn=2e3,Ys=2001;function Hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Vm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vm.Float16Array=Float16Array);function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=Js("canvas");return i.style.display="block",i}var Pf={},Zs=null;function na(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=np(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=np(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Un(...i){let e=i.join(" ");e in Pf||(Pf[e]=!0,Ue(...i))}function ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sp={[Lo]:Lo,[No]:ko,[Fo]:Fo,[js]:Uo,[Do]:Do,[ko]:No,[Oo]:Oo,[Uo]:js},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,Jr=Math.PI/180,gs=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Wh(i,e){return(i%e+e)%e}function qm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xm(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function $m(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function jm(i,e=1){return e-Math.abs(Wh(i,e*2)-e)}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zm(i,e){return i+Math.random()*(e-i)}function Qm(i){return i*(.5-Math.random())}function eg(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tg(i){return i*Jr}function ng(i){return i*gs}function ig(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yl={DEG2RAD:Jr,RAD2DEG:gs,generateUUID:mi,clamp:et,euclideanModulo:Wh,mapLinear:qm,inverseLerp:Xm,lerp:Zr,damp:$m,pingpong:jm,smoothstep:Km,smootherstep:Ym,randInt:Jm,randFloat:Zm,randFloatSpread:Qm,seededRandom:eg,degToRad:tg,radToDeg:ng,isPowerOfTwo:ig,ceilPowerOfTwo:sg,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:rg,normalize:Xh,denormalize:qh},Zh=class Zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;var Le=Zh,Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qh=class Qh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qh.prototype.isVector3=!0;var q=Qh,Ic=new q,Lf=new Ht,eu=class eu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],M=s[7],S=s[2],y=s[5],b=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*_+l*y,r[6]=a*m+o*M+l*b,r[1]=c*x+h*v+f*S,r[4]=c*g+h*_+f*y,r[7]=c*m+h*M+f*b,r[2]=u*x+d*v+p*S,r[5]=u*g+d*_+p*y,r[8]=u*m+d*M+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};eu.prototype.isMatrix3=!0;var qe=eu,Lc=new qe,Df=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var it=ag();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Js("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var lg=0,Nc=new q,Zt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=kt,a=di,o=wn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=mi(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Ih;Zt.DEFAULT_ANISOTROPY=1;var tu=class tu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(d+1)/2,S=(m+1)/2,y=(h+u)/4,b=(f+x)/4,w=(p+g)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=b/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;var Ye=tu,zo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cl=class cl{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,hg)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(n,En),Wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(n,En)),Wi.normalize(),Qa.crossVectors(En,Wi),s[0]=Wi.x,s[4]=Qa.x,s[8]=En.x,s[1]=Wi.y,s[5]=Qa.y,s[9]=En.y,s[2]=Wi.z,s[6]=Qa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],M=n[11],S=n[15],y=s[0],b=s[4],w=s[8],C=s[12],T=s[1],A=s[5],L=s[9],N=s[13],k=s[2],O=s[6],Y=s[10],K=s[14],z=s[3],D=s[7],G=s[11],I=s[15];return r[0]=a*y+o*T+l*k+c*z,r[4]=a*b+o*A+l*O+c*D,r[8]=a*w+o*L+l*Y+c*G,r[12]=a*C+o*N+l*K+c*I,r[1]=h*y+f*T+u*k+d*z,r[5]=h*b+f*A+u*O+d*D,r[9]=h*w+f*L+u*Y+d*G,r[13]=h*C+f*N+u*K+d*I,r[2]=p*y+x*T+g*k+m*z,r[6]=p*b+x*A+g*O+m*D,r[10]=p*w+x*L+g*Y+m*G,r[14]=p*C+x*N+g*K+m*I,r[3]=v*y+_*T+M*k+S*z,r[7]=v*b+_*A+M*O+S*D,r[11]=v*w+_*L+M*Y+S*G,r[15]=v*C+_*N+M*K+S*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*d-c*u,_=o*d-c*f,M=o*u-l*f,S=a*d-c*h,y=a*u-l*h,b=a*f-o*h;return t*(x*v-g*_+m*M)-n*(p*v-g*S+m*y)+s*(p*_-x*S+m*b)-r*(p*M-x*y+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*o-n*a,_=t*l-s*a,M=t*c-r*a,S=n*l-s*o,y=n*c-r*o,b=s*c-r*l,w=h*x-f*p,C=h*g-u*p,T=h*m-d*p,A=f*g-u*x,L=f*m-d*x,N=u*m-d*g,k=v*N-_*L+M*A+S*T-y*C+b*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/k;return e[0]=(o*N-l*L+c*A)*O,e[1]=(s*L-n*N-r*A)*O,e[2]=(x*b-g*y+m*S)*O,e[3]=(u*y-f*b-d*S)*O,e[4]=(l*T-a*N-c*C)*O,e[5]=(t*N-s*T+r*C)*O,e[6]=(g*M-p*b-m*_)*O,e[7]=(h*b-u*M+d*_)*O,e[8]=(a*L-o*T+c*w)*O,e[9]=(n*T-t*L-r*w)*O,e[10]=(p*y-x*M+m*v)*O,e[11]=(f*M-h*y-d*v)*O,e[12]=(o*C-a*A-l*w)*O,e[13]=(t*A-n*C+s*w)*O,e[14]=(x*_-p*S-g*v)*O,e[15]=(h*S-f*_+u*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=l*c,_=l*h,M=l*f,S=n.x,y=n.y,b=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+M)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+m))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(p+_)*b,s[9]=(g-v)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Fn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ys)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Fn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ys)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};cl.prototype.isMatrix4=!0;var ze=cl,Ns=new q,$n=new ze,cg=new q(0,0,0),hg=new q(1,1,1),Wi=new q,Qa=new q,En=new q,Ff=new ze,Uf=new Ht,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ug=0,kf=new q,Fs=new Ht,Si=new ze,eo=new q,Gr=new q,fg=new q,dg=new Ht,Of=new q(1,0,0),Bf=new q(0,1,0),zf=new q(0,0,1),Gf={type:"added"},pg={type:"removed"},Us={type:"childadded",child:null},Fc={type:"childremoved",child:null},Uc=!0,kc=!0,Ot=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Cn,n=new Ht,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new qe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Bf,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Bf,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Gr,eo,this.up):Si.lookAt(eo,Gr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Si),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),Us.child=e,this.dispatchEvent(Us),Us.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=e}};Ot.DEFAULT_UP=new q(0,1,0);var dn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Wh(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ft){it.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(cs),jn.s===0&&(jn.h=cs.h),cs.s===0&&(cs.h=jn.h);let n=Zr(jn.h,cs.h,t),s=Zr(jn.s,cs.s,t),r=Zr(jn.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ae;Ae.NAMES=rp;var bs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new q,wi=new q,Bc=new q,Ti=new q,ks=new q,Os=new q,Hf=new q,zc=new q,Gc=new q,Hc=new q,Vc=new Ye,Wc=new Ye,qc=new Ye,ra=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),wi.subVectors(n,t),Bc.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(wi),l=Kn.dot(Bc),c=wi.dot(wi),h=wi.dot(Bc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Os.subVectors(r,n),zc.subVectors(e,n);let l=ks.dot(zc),c=Os.dot(zc);if(l<=0&&c<=0)return t.copy(n);Gc.subVectors(e,s);let h=ks.dot(Gc),f=Os.dot(Gc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ks,a);Hc.subVectors(e,r);let d=ks.dot(Hc),p=Os.dot(Hc);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Os,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Hf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Hf,o);let m=1/(g+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector(ks,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),no.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),zs.subVectors(e.b,Hr),Gs.subVectors(e.c,Hr),!Xc(gg,Bs,zs,Gs,no)))return!1;qi.subVectors(zs,Bs),Xi.subVectors(Gs,zs),hs.subVectors(Bs,Gs);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return Xc(t,Bs,zs,Gs,no)?(io.crossVectors(qi,Xi),t=[io.x,io.y,io.z],Xc(t,Bs,zs,Gs,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new q,new q,new q,new q,new q,new q,new q,new q],Yn=new q,to=new Qt,Bs=new q,zs=new q,Gs=new q,qi=new q,Xi=new q,hs=new q,Hr=new q,no=new q,io=new q,us=new q,gg=[1,0,0,0,1,0,0,0,1];function Xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gt=new q,so=new Le,bg=0,_t=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.array)}};var tr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nr=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},xg=new Qt,Vr=new q,$c=new q,_n=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add($c)),this.expandByPoint(Vr.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vg=0,Dn=new ze,jc=new Ot,Hs=new q,Rn=new Qt,Wr=new Qt,ii=new q,ro=new q,ao=new q,Vt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hm(e)?nr:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,Rn.min),ao.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(Rn.min,Wr.min),ao.addVectors(Rn.max,Wr.max),Rn.expandByPoint(ro),Rn.expandByPoint(ao)):(Rn.expandByPoint(Wr.min),Rn.expandByPoint(Wr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),ii.add(Hs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new q,l[C]=new q;let h=new q,f=new q,u=new q,d=new Le,p=new Le,x=new Le,g=new q,m=new q;function v(C,T,A){c[C]=c[T]=c[A]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[C].add(g),o[T].add(g),o[A].add(g),l[C].add(m),l[T].add(m),l[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,T=_.length;C<T;++C){let A=_[C],L=A.start,N=A.count;for(let k=L,O=Math.min(e.count,L+N);k<O;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new q,S=new q,y=new q,b=new q;function w(C){y.fromBufferAttribute(s,C),b.copy(y);let T=o[C];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),S.crossVectors(b,T);let L=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,T=n.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,f=new q;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new _t(u,h,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new q,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.data.array)}},Kc=new q,_g=new q,yg=new qe,Jn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kc.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yg.getNormalMatrix(e),s=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mg=0,yn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=pr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new q,Yc=new q,oo=new q,lo=new q,xs=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yc).addScaledVector(oo,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(l),S=Math.abs(c),y=Math.abs(h),b,w,C,T,A,L,N,k,O,Y,K,z;if(M>=S&&M>=y?(C=l,L=f,O=p,z=m,l>=0?(b=c,w=h,T=u,A=d,N=x,k=g,Y=v,K=_):(b=h,w=c,T=d,A=u,N=g,k=x,Y=_,K=v)):S>=y?(C=c,L=u,O=x,z=v,c>=0?(b=h,w=l,T=d,A=f,N=g,k=p,Y=_,K=m):(b=l,w=h,T=f,A=d,N=p,k=g,Y=m,K=_)):(C=h,L=d,O=g,z=_,h>=0?(b=l,w=c,T=f,A=u,N=p,k=x,Y=m,K=v):(b=c,w=l,T=u,A=f,N=x,k=p,Y=v,K=m)),C===0)return null;let D=b/C,G=w/C,I=1/C,B=T-D*L,W=A-G*L,H=N-D*O,ne=k-G*O,j=Y-D*z,U=K-G*z,Q=j*ne-U*H,ce=B*U-W*j,Oe=H*W-ne*B;if(s){if(Q<0||ce<0||Oe<0)return null}else if((Q<0||ce<0||Oe<0)&&(Q>0||ce>0||Oe>0))return null;let de=Q+ce+Oe;if(de===0)return null;let X=I*(Q*L+ce*O+Oe*z);return(de>0?X<0:X>0)?null:this.at(X/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wf=new ze,fs=new xs,co=new _n,qf=new q,ho=new q,uo=new q,fo=new q,Xf=new q,$f=new q,jf=new q,po=new Le,mo=new Le,go=new Le,Jc=new Ye,bo=new Ye,Kf=new q,xo=new q,Tt=class extends Ot{constructor(e=new Vt,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Jc.fromBufferAttribute(a[c],t),o?bo.addScaledVector(Jc,f):bo.addScaledVector(Jc.sub(n),f))}n.add(bo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(co.containsPoint(fs.origin)===!1&&(fs.intersectSphere(co,qf)===null||fs.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let y=o.getX(M),b=o.getX(M+1),w=o.getX(M+2);s=vo(this,m,e,n,c,h,f,y,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=vo(this,a,e,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){let y=M,b=M+1,w=M+2;s=vo(this,m,e,n,c,h,f,y,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,M=g+2;s=vo(this,a,e,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Sg(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",l,uo),i.getVertexAttribute("position",c,fo);let h=Sg(i,e,t,n,ho,uo,fo,Kf);if(h){let f=new q;ra.getBarycoord(Kf,ho,uo,fo,f),s&&(i.getVertexAttribute("uv",o,po),i.getVertexAttribute("uv",l,mo),i.getVertexAttribute("uv",c,go),h.uv=new Le().addScaledVector(po,f.x).addScaledVector(mo,f.y).addScaledVector(go,f.z)),r&&(i.getVertexAttribute("uv1",o,po),i.getVertexAttribute("uv1",l,mo),i.getVertexAttribute("uv1",c,go),h.uv1=new Le().addScaledVector(po,f.x).addScaledVector(mo,f.y).addScaledVector(go,f.z)),a&&(i.getVertexAttribute("normal",o,Xf),i.getVertexAttribute("normal",l,$f),i.getVertexAttribute("normal",c,jf),h.normal=new q().addScaledVector(Xf,f.x).addScaledVector($f,f.y).addScaledVector(jf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};ra.getNormal(ho,uo,fo,u.normal),h.face=u,h.barycoord=f}return h}var qr=new Ye,Yf=new Ye,Jf=new Ye,Zf=new Ye,Xr=new Ye,_o=new q,Zc=new _n,Qf=new ze,Qc=new xs,aa=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),e.ray.intersectsSphere(Zc)!==!1&&(Qf.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&Qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yf.fromBufferAttribute(s.attributes.skinIndex,e),Jf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qr.copy(t),t.set(0,0,0,0)):(qr.set(t.x,t.y,t.z,1),t.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jf.getComponent(r);if(a!==0){let o=Yf.getComponent(r);Zf.copy(qr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Zf,a)}}return t.isVector4&&(t.w=qr.w),t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new ze,wg=new ze,oa=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:wg;ed.multiplyMatrices(o,t[r]),ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,wn,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new rr),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},On=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new ze,td=new ze,yo=[],nd=new Qt,Tg=new ze,$r=new Tt,jr=new _n,vs=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),nd.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),jr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),td.multiplyMatrices(n,Vs),$r.matrixWorld=td,$r.raycast(e,yo);for(let a=0,o=yo.length;a<o;a++){let l=yo[a];l.instanceId=r,l.object=this,t.push(l)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,pl,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new _n,Eg=new Le(.5,.5),Mo=new q,Yi=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,m-p,S-v).normalize(),s[1].setComponents(c+a,d+h,m+p,S+v).normalize(),s[2].setComponents(c+o,d+f,m+x,S+_).normalize(),s[3].setComponents(c-o,d-f,m-x,S-_).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,S-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,S-M).normalize(),t===Fn)s[5].setComponents(c+l,d+u,m+g,S+M).normalize();else if(t===Ys)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Eg.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new ze,Ho=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ar=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new q,Wo=new q,sd=new ze,Kr=new xs,So=new _n,eh=new q,rd=new q,_s=class extends Ot{constructor(e=new Vt,t=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vo.fromBufferAttribute(t,s-1),Wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Wo);e.setAttribute("lineDistance",new Ut(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;sd.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(sd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),_=wo(this,e,Kr,l,m,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=wo(this,e,Kr,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=wo(this,e,Kr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=wo(this,e,Kr,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),t.distanceSqToSegment(Vo,Wo,eh,rd)>n)return;eh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ad=new q,od=new q,la=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(od);e.setAttribute("lineDistance",new Ut(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},or=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new ze,uh=new xs,To=new _n,Eo=new q,ha=class extends Ot{constructor(e=new Vt,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;ld.copy(s).invert(),uh.copy(e.ray).applyMatrix4(ld);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let g=c.getX(p);Eo.fromBufferAttribute(f,g),cd(Eo,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Eo.fromBufferAttribute(f,p),cd(Eo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cd(i,e,t,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<t){let l=new q;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Zt{constructor(e=[],t=Oi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pi=class extends Zt{constructor(e,t,n=Zn,s,r,a,o=yt,l=yt,c,h=oi,f=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Pi{constructor(e,t=Zn,n=Oi,s,r,a=yt,o=yt,l,c=oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function p(x,g,m,v,_,M,S,y,b,w,C){let T=M/b,A=S/w,L=M/2,N=S/2,k=y/2,O=b+1,Y=w+1,K=0,z=0,D=new q;for(let G=0;G<Y;G++){let I=G*A-N;for(let B=0;B<O;B++){let W=B*T-L;D[x]=W*v,D[g]=I*_,D[m]=k,c.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[m]=y>0?1:-1,h.push(D.x,D.y,D.z),f.push(B/b),f.push(1-G/w),K+=1}}for(let G=0;G<w;G++)for(let I=0;I<b;I++){let B=u+I+O*G,W=u+I+O*(G+1),H=u+(I+1)+O*(G+1),ne=u+(I+1)+O*G;l.push(B,W,ne),l.push(W,H,ne),z+=6}o.addGroup(d,z,C),d+=z,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qo=class extends pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var hd=new q,ud=new q,th=new $h,nh=new $h,ih=new $h,lr=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ud.subVectors(s[0],s[1]).add(s[0]),c=ud);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),th.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,g),nh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,g),ih.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),nh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ih.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(th.calc(l),nh.calc(l),ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Rg(i,e){let t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Cg(i,e){return i*i*e}function Qr(i,e,t,n){return Rg(i,e)+Ag(i,t)+Cg(i,n)}function Pg(i,e){let t=1-i;return t*t*t*e}function Ig(i,e){let t=1-i;return 3*t*t*i*e}function Lg(i,e){return 3*(1-i)*i*i*e}function Dg(i,e){return i*i*i*e}function ea(i,e,t,n,s){return Pg(i,e)+Ig(i,t)+Lg(i,n)+Dg(i,s)}var Xo=class extends Bn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Bn{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Bn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Bn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Bn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Bn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(fd(o,l.x,c.x,h.x,f.x),fd(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Ng=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:lr,CubicBezierCurve:Xo,CubicBezierCurve3:$o,EllipseCurve:pa,LineCurve:jo,LineCurve3:Ko,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:ma,SplineCurve:Jo});var Ii=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,M=v+c*(m+1),S=v+1+c*(m+1),y=v+1+c*m;d.push(_,M,y),d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ga=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new q,u=new q,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,M=a+_*o,S=e*Math.cos(M),y=Math.sqrt(e*e-S*S),b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let C=w/t,T=s+C*r;f.x=-y*Math.cos(T),f.y=S,f.z=y*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(C+b,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],M=h[m][v],S=h[m+1][v],y=h[m+1][v+1];(m!==0||a>0)&&d.push(_,M,y),(m!==n-1||l<Math.PI)&&d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ba=class i extends Vt{constructor(e=new ma(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,l=new q,c=new Le,h=new q,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),m()}function g(_){h=e.getPointAt(_/t,h);let M=a.normals[_],S=a.binormals[_];for(let y=0;y<=s;y++){let b=y/s*Math.PI*2,w=Math.sin(b),C=-Math.cos(b);l.x=C*M.x+w*S.x,l.y=C*M.y+w*S.y,l.z=C*M.z+w*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),y=(s+1)*_+(M-1),b=(s+1)*_+M,w=(s+1)*(_-1)+M;p.push(S,y,w),p.push(y,b,w)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)c.x=_/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ng[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ap={clone:Es,merge:on},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Og(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Bg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-n;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*n-t;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[c+S]+_*a[l+S]+M*a[f+S];return r}},nl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},il=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*u+p*2,v=f[m],_=f[m+1],M=e*u+p*2,S=h[M],y=h[M+1],b=Gg(n,t,v,S,s);r[p]=op(b,x,_,y,g)}return r}};function op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function zg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=op(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yr(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yr(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yr(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ms;var Di=class extends Mn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ps;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var Ni=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="number";var rl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ps;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],s=Xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Vg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Og(l);l=pd(l,1,h),c=pd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ni(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return xa;case"quaternion":return Fi;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hg(i.type);if(i.times===void 0){let n=[],s=[];Bg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Yr(i.settings)&&(t.settings={inTangents:ji(i.settings.inTangents,Float32Array),outTangents:ji(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new al,hi=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},fh=class extends Error{constructor(e,t){super(e),this.response=t}},cr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ai[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:_,value:M})=>{if(_)m.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let y=0,b=h.length;y<b;y++){let w=h[y];w.onProgress&&w.onProgress(S)}m.enqueue(M),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new fh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let h=Ai[e];delete Ai[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ws=new WeakMap,ol=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ws.get(a);f===void 0&&(f=[],Ws.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Js("img");function l(){h(),t&&t(this);let f=Ws.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ws.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ri.remove(`image:${e}`);let u=Ws.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _a=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new ol(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hr=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var sh=new ze,xd=new q,vd=new q,ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new q,Ao=new Ht,si=new q,ya=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Ao,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Ao,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new q,_d=new Le,yd=new Le,$t=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,_d,yd),t.subVectors(yd,_d)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends ur{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends hr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends ur{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Sa=class extends hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ys=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends ur{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rh=new WeakMap,wa=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{rh.has(a)===!0?(s&&s(rh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),rh.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=-90,Xs=1,fr=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(qs,Xs,e,t);s.layers=this.layers,this.add(s);let r=new $t(qs,Xs,e,t);r.layers=this.layers,this.add(r);let a=new $t(qs,Xs,e,t);a.layers=this.layers,this.add(a);let o=new $t(qs,Xs,e,t);o.layers=this.layers,this.add(o);let l=new $t(qs,Xs,e,t);l.layers=this.layers,this.add(l);let c=new $t(qs,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",Wg=new RegExp("["+Kh+"]","g"),Yh="[^"+Kh+"]",qg="[^"+Kh.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",Yh),$g=/(WCOD+)?/.source.replace("WCOD",qg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Yg=new RegExp("^"+Xg+$g+jg+Kg+"$"),Jg=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],gh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(s)||Co.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=gh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var nu=class nu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};nu.prototype.isMatrix2=!0;var bh=nu;function Jh(i,e,t,n){let s=Zg(n);switch(t){case Uh:return i*e;case pl:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case Sl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:case Da:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(i){switch(i){case Sn:case Lh:return{byteLength:1,components:1};case gr:case Dh:case Qn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case Zn:case ul:case an:return{byteLength:4,components:1};case Nh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,eb=`#if defined( RE_IndirectDiffuse )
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
#endif`,tb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hb=`#if defined( USE_POINTS_UV )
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
#endif`,ub=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pb=`#if defined( USE_MORPHCOLORS )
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
#endif`,mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ab=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bb=`float getShadowMask() {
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
}`,zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform float backgroundBlurriness;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:v0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:S0,common:w0,defaultnormal_vertex:T0,displacementmap_pars_vertex:E0,displacementmap_vertex:R0,emissivemap_fragment:A0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:k0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:j0,lights_phong_fragment:K0,lights_phong_pars_fragment:Y0,lights_physical_fragment:J0,lights_physical_pars_fragment:Z0,lights_fragment_begin:Q0,lights_fragment_maps:eb,lights_fragment_end:tb,lightprobes_pars_fragment:nb,logdepthbuf_fragment:ib,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:rb,logdepthbuf_vertex:ab,map_fragment:ob,map_pars_fragment:lb,map_particle_fragment:cb,map_particle_pars_fragment:hb,metalnessmap_fragment:ub,metalnessmap_pars_fragment:fb,morphinstance_vertex:db,morphcolor_vertex:pb,morphnormal_vertex:mb,morphtarget_pars_vertex:gb,morphtarget_vertex:bb,normal_fragment_begin:xb,normal_fragment_maps:vb,normal_pars_fragment:_b,normal_pars_vertex:yb,normal_vertex:Mb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Eb,iridescence_pars_fragment:Rb,opaque_fragment:Ab,packing:Cb,premultiplied_alpha_fragment:Pb,project_vertex:Ib,dithering_fragment:Lb,dithering_pars_fragment:Db,roughnessmap_fragment:Nb,roughnessmap_pars_fragment:Fb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:kb,shadowmap_vertex:Ob,shadowmask_pars_fragment:Bb,skinbase_vertex:zb,skinning_pars_vertex:Gb,skinning_vertex:Hb,skinnormal_vertex:Vb,specularmap_fragment:Wb,specularmap_pars_fragment:qb,tonemapping_fragment:Xb,tonemapping_pars_fragment:$b,transmission_fragment:jb,transmission_pars_fragment:Kb,uv_pars_fragment:Yb,uv_pars_vertex:Jb,uv_vertex:Zb,worldpos_vertex:Qb,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ax,depth_frag:ox,distance_vert:lx,distance_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:bx,meshmatcap_vert:xx,meshmatcap_frag:vx,meshnormal_vert:_x,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:wx,meshphysical_frag:Tx,meshtoon_vert:Ex,meshtoon_frag:Rx,points_vert:Ax,points_frag:Cx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Dx},Ba=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=kt),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ql=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Tt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(i,e,t){return new Ba(i,{minFilter:di,generateMipmaps:e,type:Qn,colorSpace:pn,depthBuffer:t})}function _r(i,e,t){return new rn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:gn,blending:Ss,depthTest:!1,depthWrite:!1})}function cp(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hp(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nx=256,up=256,Fx=512,ru=class{constructor(e){this._cubeMapGenerator=new Ql(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),Nx),o=Math.min(2*a,up),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ec(a,!1,!1),n.texture.minFilter=kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ux());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Oi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ua(s),up),Fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ux(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},bi={basic:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:on([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:on([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:on([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:on([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:on([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:on([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:on([Ee.common,Ee.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:on([Ee.lights,Ee.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};bi.physical={uniforms:on([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Jl={r:0,b:0,g:0},kx=new ze,Ip=new qe;Ip.set(-1,0,0,0,1,0,0,0,1);function Ox(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let b=y.mapping;(b===Oi||b===es||b===Ea||b===Ra)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(S):y=e.get(y)}return y}function g(S){let y=S.background,b=d.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(S,b));let w=S.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==w){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new ru(i)),b.renderTarget=p.fromTexture(y,w,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function m(S){let y=!1,b=x(S);b===null?_(a,o):b&&b.isColor&&(_(b,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,y){let b=x(y);b&&b.isCubeTexture?(c===void 0&&(c=new Tt(new Ji(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Es(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ip),c.material.toneMapped=it.getTransfer(b.colorSpace)!==gt,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Tt(new Ii(2,2),new rn({name:"BackgroundMaterial",uniforms:Es(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(b.colorSpace)!==gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,y){S.getRGB(Jl,jh(i)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:m,addToRenderList:v,dispose:M}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,L,N,k,O){let Y=!1,K=f(A,k,N,L);r!==K&&(r=K,c(r.object)),Y=d(A,k,N,O),Y&&p(A,k,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(A,L,N,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,L,N,k){let O=k.wireframe===!0,Y=n[L.id];Y===void 0&&(Y={},n[L.id]=Y);let K=A.isInstancedMesh===!0?A.id:0,z=Y[K];z===void 0&&(z={},Y[K]=z);let D=z[N.id];D===void 0&&(D={},z[N.id]=D);let G=D[O];return G===void 0&&(G=u(l()),D[O]=G),G}function u(A){let L=[],N=[],k=[];for(let O=0;O<t;O++)L[O]=0,N[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:A,attributes:{},index:null}}function d(A,L,N,k){let O=r.attributes,Y=L.attributes,K=0,z=N.getAttributes();for(let D in z)if(z[D].location>=0){let I=O[D],B=Y[D];if(B===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),I===void 0||I.attribute!==B||B&&I.data!==B.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function p(A,L,N,k){let O={},Y=L.attributes,K=0,z=N.getAttributes();for(let D in z)if(z[D].location>=0){let I=Y[D];I===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(I=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(I=A.instanceColor));let B={};B.attribute=I,I&&I.data&&(B.data=I.data),O[D]=B,K++}r.attributes=O,r.attributesNum=K,r.index=k}function x(){let A=r.newAttributes;for(let L=0,N=A.length;L<N;L++)A[L]=0}function g(A){m(A,0)}function m(A,L){let N=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;N[A]=1,k[A]===0&&(i.enableVertexAttribArray(A),k[A]=1),O[A]!==L&&(i.vertexAttribDivisor(A,L),O[A]=L)}function v(){let A=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==A[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function _(A,L,N,k,O,Y,K){K===!0?i.vertexAttribIPointer(A,L,N,O,Y):i.vertexAttribPointer(A,L,N,k,O,Y)}function M(A,L,N,k){x();let O=k.attributes,Y=N.getAttributes(),K=L.defaultAttributeValues;for(let z in Y){let D=Y[z];if(D.location>=0){let G=O[z];if(G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let I=G.normalized,B=G.itemSize,W=e.get(G);if(W===void 0)continue;let H=W.buffer,ne=W.type,j=W.bytesPerElement,U=ne===i.INT||ne===i.UNSIGNED_INT||G.gpuType===ul;if(G.isInterleavedBufferAttribute){let Q=G.data,ce=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Oe=G.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let de=0;de<D.locationSize;de++)m(D.location+de,Q.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<D.locationSize;de++)g(D.location+de);i.bindBuffer(i.ARRAY_BUFFER,H);for(let de=0;de<D.locationSize;de++)_(D.location+de,B/D.locationSize,ne,I,ce*j,(Oe+B/D.locationSize*de)*j,U)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,G.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Q=0;Q<D.locationSize;Q++)_(D.location+Q,B/D.locationSize,ne,I,B*j,B/D.locationSize*Q*j,U)}}else if(K!==void 0){let I=K[z];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(D.location,I);break;case 3:i.vertexAttrib3fv(D.location,I);break;case 4:i.vertexAttrib4fv(D.location,I);break;default:i.vertexAttrib1fv(D.location,I)}}}}v()}function S(){C();for(let A in n){let L=n[A];for(let N in L){let k=L[N];for(let O in k){let Y=k[O];for(let K in Y)h(Y[K].object),delete Y[K];delete k[O]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let N in L){let k=L[N];for(let O in k){let Y=k[O];for(let K in Y)h(Y[K].object),delete Y[K];delete k[O]}}delete n[A.id]}function b(A){for(let L in n){let N=n[L];for(let k in N){let O=N[k];if(O[A.id]===void 0)continue;let Y=O[A.id];for(let K in Y)h(Y[K].object),delete Y[K];delete O[A.id]}}}function w(A){for(let L in n){let N=n[L],k=A.isInstancedMesh===!0?A.id:0,O=N[k];if(O!==void 0){for(let Y in O){let K=O[Y];for(let z in K)h(K[z].object),delete K[z];delete O[Y]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function zx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==wn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Sn&&b!==an&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:y}}function Hx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,M=m.clippingState||null;l.value=M,M=h(p,u,_,d);for(let S=0;S!==_;++S)M[S]=t[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var fp=256,Vx=3,Wx=20,Lp=256,Dp=16,qx=3,Xx=new q,$x=new Ae,vr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Xx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor($x));let g=new fr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,Ua(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===es?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ec(e,!1,!1),n=Math.log2(e)-Vx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=Kx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function jx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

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
	`)}function Kx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function Yx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function Jx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ea||d===Ra)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ea||d===Ra,x=d===Oi||d===es;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Ea?u.mapping=Oi:d===Ra&&(u.mapping=es),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,_=g.count>=65535?nr:tr,M=new _(Math.ceil(v/3)*6,1),S=M.array;if(x!==null){let b=x.array;m=x.version;for(let w=0,C=0;w<v;w+=3){let T=b[w+0],A=b[w+1],L=b[w+2];S[C++]=T,S[C++]=A,S[C++]=A,S[C++]=L,S[C++]=L,S[C++]=T}}else{m=g.version;for(let b=0,w=0;b<v;b+=3){let C=b+0,T=b+1,A=b+2;S[w++]=C,S[w++]=T,S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=C}}M.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ev(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nv(i,e,t){let n=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*S*4*f),b=new ia(y,M,S,f);b.type=an,b.needsUpdate=!0;let w=_*4;for(let T=0;T<f;T++){let A=g[T],L=m[T],N=v[T],k=M*S*4*T;for(let O=0;O<A.count;O++){let Y=O*w;d===!0&&(s.fromBufferAttribute(A,O),y[k+Y+0]=s.x,y[k+Y+1]=s.y,y[k+Y+2]=s.z,y[k+Y+3]=0),p===!0&&(s.fromBufferAttribute(L,O),y[k+Y+4]=s.x,y[k+Y+5]=s.y,y[k+Y+6]=s.z,y[k+Y+7]=0),x===!0&&(s.fromBufferAttribute(N,O),y[k+Y+8]=s.x,y[k+Y+9]=s.y,y[k+Y+10]=s.z,y[k+Y+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new Le(M,S)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function iv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sv={[Th]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Ta]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function rv(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Vt;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let f=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Tt(h,f),d=new ys(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],M=!1,S=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let w=0;w<_.length;w++){let C=_[w];C.setSize&&C.setSize(y,b)}},this.setEffects=function(y){_=y,M=_.length>0&&_[0].isRenderPass===!0;let b=a.width,w=a.height;_.length>0&&o===null&&(o=new An(b,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new An(b,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Pi(b,w),r===!0&&(c.format=pi,c.type=Ts)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<_.length;T++){let A=_[T];A.setSize&&A.setSize(b,w),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,b){if(g||y.toneMapping===fi&&_.length===0)return!1;if(v=b,b!==null){let w=b.width,C=b.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,g=!0;let b=performance.now(),w=(b-S)/1e3;S=b;let C=a,T=o;for(let A=0;A<_.length;A++){let L=_[A];L.enabled!==!1&&(L.render(y,T,C,w),L.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},it.getTransfer(p)===gt&&(f.defines.SRGB_TRANSFER="");let A=sv[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Np=new Zt,Fp=new Pi(1,1),Up=new fa(1),kp=new ia,Op=new Go,Bp=new ua,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),bp=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),Kt(t,n)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),Kt(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),Kt(t,n)}}function dv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function ic(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Fp):r=Np,t.setTexture2D(e||r,s)}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Op,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(Up):r=Bp,t.setTextureCube(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kp,s)}function Tv(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return bv;case 36294:return xv;case 36295:return vv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}function Ev(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Av(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Cv(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Pv(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iv(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lv(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function Fv(i,e){i.uniform3iv(this.addr,e)}function Uv(i,e){i.uniform4iv(this.addr,e)}function kv(i,e){i.uniform1uiv(this.addr,e)}function Ov(i,e){i.uniform2uiv(this.addr,e)}function Bv(i,e){i.uniform3uiv(this.addr,e)}function zv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ic(Fp):a=Np;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hv(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Op,r[a])}function Vv(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ic(Up):a=Bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kp,r[a])}function qv(i){switch(i){case 5126:return Ev;case 35664:return Rv;case 35665:return Av;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Uv;case 5125:return kv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qv(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function xp(i,e){i.seq.push(e),i.map[e.id]=e}function Xv(i,e,t){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xp(t,c===void 0?new au(o,i,e):new ou(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new lu(o),xp(t,f)),t=f}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,jv=0;function Kv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _p=new qe;function Yv(i){it._getMatrix(_p,it.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kv(i.getShaderSource(e),o)}else return r}function Jv(i,e){let t=Yv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zv={[Th]:"Linear",[Eh]:"Reinhard",[Rh]:"Cineon",[Ah]:"ACESFilmic",[Ph]:"AgX",[Ta]:"Neutral",[Ch]:"Custom"};function Qv(i,e){let t=Zv[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new q;function e_(){it.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function n_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oa(i){return i!==""}function Mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(s_,r_)}function r_(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(a_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var l_={[Ms]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function c_(i){return l_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[es]:"ENVMAP_MODE_REFRACTION"};function u_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[wh]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function d_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function p_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u_(t),f=d_(t),u=t_(t),d=n_(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(x=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?tt.tonemapping_pars_fragment:"",t.toneMapping!==fi?Qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=cu(a),a=Mp(a,t),a=Sp(a,t),o=cu(o),o=Mp(o,t),o=Sp(o,t),a=wp(a),o=wp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,_=m+g+o,M=vp(s,s.VERTEX_SHADER,v),S=vp(s,s.FRAGMENT_SHADER,_);s.attachShader(p,M),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(S)||"",k=A.trim(),O=L.trim(),Y=N.trim(),K=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let D=yp(s,M,"vertex"),G=yp(s,S,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+D+`
`+G)}else k!==""?Ue("WebGLProgram: Program Info Log:",k):(O===""||Y==="")&&(z=!1);z&&(T.diagnostics={runnable:K,programLog:k,vertexShader:{log:O,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(M),s.deleteShader(S),b=new xr(s,p),w=i_(s,p)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,$v)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var m_=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}};function g_(i){return i===ts||i===Da||i===Na}function b_(i,e,t,n,s,r){let a=new sa,o=new hu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,w,C,T,A,L){let N=T.fog,k=A.geometry,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=e.get(b.envMap||O,Y),z=u[b.type],D=n.precision;b.precision!==null&&(D=n.getMaxPrecision(b.precision),D!==b.precision&&Ue("WebGLProgram.getParameters:",b.precision,"not supported, using",D,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,I=G!==void 0?G.length:0,B=0;k.morphAttributes.position!==void 0&&(B=1),k.morphAttributes.normal!==void 0&&(B=2),k.morphAttributes.color!==void 0&&(B=3);let W,H,ne,j;if(z){let we=bi[z];W=we.vertexShader,H=we.fragmentShader}else{W=b.vertexShader,H=b.fragmentShader;let we=o.getVertexShaderStage(b),Qe=o.getFragmentShaderStage(b);o.update(b,we,Qe),ne=we.id,j=Qe.id}let U=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ce=A.isInstancedMesh===!0,Oe=A.isBatchedMesh===!0,de=!!b.map,X=!!b.matcap,le=!!K,be=le&&K.isPMREMTexture===!0,ct=!!b.aoMap,ut=!!b.lightMap,Ke=!!b.bumpMap&&b.wireframe===!1,ft=!!b.normalMap,Pt=!!b.displacementMap,Nt=!!b.emissiveMap,hn=!!b.metalnessMap,Pn=!!b.roughnessMap,In=b.anisotropy>0,$=b.clearcoat>0,Ln=b.diffuseRoughness>0,St=b.dispersion>0,wt=b.retroreflectivity>0,xe=b.iridescence>0,qt=b.sheen>0,Ge=b.transmission>0,$e=In&&!!b.anisotropyMap,P=$&&!!b.clearcoatMap,E=$&&!!b.clearcoatNormalMap,J=$&&!!b.clearcoatRoughnessMap,he=Ln&&!!b.diffuseRoughnessMap,oe=xe&&!!b.iridescenceMap,me=xe&&!!b.iridescenceThicknessMap,ve=qt&&!!b.sheenColorMap,re=qt&&!!b.sheenRoughnessMap,ae=!!b.specularMap,ge=!!b.specularColorMap,Ce=!!b.specularIntensityMap,F=Ge&&!!b.transmissionMap,se=Ge&&!!b.thicknessMap,ue=!!b.gradientMap,pe=!!b.alphaMap,Me=b.alphaTest>0,Se=!!b.alphaHash,He=!!b.extensions,fe=fi;b.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Je=be?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Fe={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:H,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:D,batching:Oe,batchingColor:Oe&&A._colorsTexture!==null,instancing:ce,instancingColor:ce&&A.instanceColor!==null,instancingMorph:ce&&A.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:X,envMap:le,envMapMode:le&&K.mapping,envMapPMREM:be,envMapMaxLod:be?Je.length-1:null,envMapSize:be?Je[0].width:null,aoMap:ct,lightMap:ut,bumpMap:Ke,normalMap:ft,displacementMap:Pt,emissiveMap:Nt,normalMapObjectSpace:ft&&b.normalMapType===jd,normalMapTangentSpace:ft&&b.normalMapType===jl,packedNormalMap:ft&&b.normalMapType===jl&&g_(b.normalMap.format),metalnessMap:hn,roughnessMap:Pn,anisotropy:In,anisotropyMap:$e,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:Ln,diffuseRoughnessMap:he,dispersion:St,retroreflection:wt,iridescence:xe,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:qt,sheenColorMap:ve,sheenRoughnessMap:re,specularMap:ae,specularColorMap:ge,specularIntensityMap:Ce,transmission:Ge,transmissionMap:F,thicknessMap:se,gradientMap:ue,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:Me,alphaHash:Se,combine:b.combine,mapUv:de&&d(b.map.channel),aoMapUv:ct&&d(b.aoMap.channel),lightMapUv:ut&&d(b.lightMap.channel),bumpMapUv:Ke&&d(b.bumpMap.channel),normalMapUv:ft&&d(b.normalMap.channel),displacementMapUv:Pt&&d(b.displacementMap.channel),emissiveMapUv:Nt&&d(b.emissiveMap.channel),metalnessMapUv:hn&&d(b.metalnessMap.channel),roughnessMapUv:Pn&&d(b.roughnessMap.channel),anisotropyMapUv:$e&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(b.sheenRoughnessMap.channel),specularMapUv:ae&&d(b.specularMap.channel),specularColorMapUv:ge&&d(b.specularColorMap.channel),specularIntensityMapUv:Ce&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:se&&d(b.thicknessMap.channel),alphaMapUv:pe&&d(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ft||In),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!k.attributes.uv&&(de||pe),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&ft===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:B,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)w.push(C),w.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=u[b.type],C;if(w){let T=bi[w];C=ap.clone(T.uniforms)}else C=b.uniforms;return C}function _(b,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new p_(i,w,b,s),c.push(C),h.set(w,C)),C}function M(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:y}}function x_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,g,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=o(u,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,d,p,x,g,m){let v=o(u,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||v_),n.length>1&&n.sort(d||Ep),s.length>1&&s.sort(d||Ep)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function __(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rp,i.set(n,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ae};break;case"SpotLight":t={position:new q,direction:new q,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var S_=0;function w_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T_(i){let e=new y_,t=M_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new ze,a=new ze;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,g=0,m=0,v=0,_=0,M=0,S=0,y=0,b=0,w=0,C=0;c.sort(w_);for(let A=0,L=c.length;A<L;A++){let N=c[A],k=N.color,O=N.intensity,Y=N.distance,K=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ts?K=N.shadow.map.texture:K=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*O,f+=k.g*O,u+=k.b*O;else if(N.isSunLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,G=t.get(N);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=K;let I=D.getViewportCount();for(let B=0;B<I;B++)n.sunShadowMatrix[x+B]=D.getMatrix(B),n.sunShadowCascade[x+B]=D._cascadeData[B];x+=I,p++}n.sun[d]=z,d++}else if(N.isDirectionalLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let D=N.shadow,G=t.get(N);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=N.shadow.matrix,S++}n.directional[g]=z,g++}else if(N.isSpotLight){let z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(k).multiplyScalar(O),z.distance=Y,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,n.spot[v]=z;let D=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,D.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[v]=D.matrix,N.castShadow){let G=t.get(N);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=K,b++}v++}else if(N.isRectAreaLight){let z=e.get(N);z.color.copy(k).multiplyScalar(O),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=z,_++}else if(N.isPointLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let D=N.shadow,G=t.get(N);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,G.shadowCameraNear=D.camera.near,G.shadowCameraFar=D.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=N.shadow.matrix,y++}n.point[m]=z,m++}else if(N.isHemisphereLight){let z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(O),z.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[M]=z,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==y||T.numSpotShadows!==b||T.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=y,T.numSpotShadows=b,T.numSpotMaps=w,n.version=S_++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ap(i){let e=new T_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ap(i),e.set(s,[o])):r>=a.length?(o=new Ap(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,C_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],P_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Cp=new ze,ka=new q,su=new q;function I_(i,e,t){let n=new Yi,s=new Le,r=new Le,a=new Ye,o=new Qo,l=new el,c={},h=t.maxTextureSize,f={[ui]:gn,[gn]:ui,[zn]:zn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:R_,fragmentShader:A_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(y,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===wd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=y.length;k<O;k++){let Y=y[k],K=Y.shadow;if(K===void 0){Ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let z=K.getFrameExtents();s.multiply(z),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,K.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=D,K.map===null||N===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===dr){if(Y.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new An(s.x,s.y,{format:ts,type:Qn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),K.map.texture.name=Y.name+".shadowMap",K.map.depthTexture=new Pi(s.x,s.y,an),K.map.depthTexture.name=Y.name+".shadowMapDepth",K.map.depthTexture.format=oi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=yt,K.map.depthTexture.magFilter=yt}else Y.isPointLight?(K.map=new Ba(s.x),K.map.depthTexture=new fa(s.x,Zn)):(K.map=new An(s.x,s.y),K.map.depthTexture=new Pi(s.x,s.y,Zn)),K.map.depthTexture.name=Y.name+".shadowMap",K.map.depthTexture.format=oi,this.type===Ms?(K.map.depthTexture.compareFunction=D?zh:Bh,K.map.depthTexture.minFilter=kt,K.map.depthTexture.magFilter=kt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=yt,K.map.depthTexture.magFilter=yt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let G=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Y.isPointLight!==!0&&K.updateMatrices(Y,w);let I=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:w.layers;for(let B=0;B<G;B++){let W=K.getCamera(B);if(Y.isPointLight){let H=K.camera,ne=K.matrix,j=Y.distance||H.far;j!==H.far&&(H.far=j,H.updateProjectionMatrix()),ka.setFromMatrixPosition(Y.matrixWorld),H.position.copy(ka),su.copy(H.position),su.add(C_[B]),H.up.copy(P_[B]),H.lookAt(su),H.updateMatrixWorld(),ne.makeTranslation(-ka.x,-ka.y,-ka.z),Cp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Cp,H.coordinateSystem,H.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,B),i.clear();else{B===0&&(i.setRenderTarget(K.map),i.clear());let H=K.getViewport(B);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(a)}n=K.getFrustum(B),M(b,w,W,Y,I,this.type)}K.isPointLightShadow!==!0&&this.type===dr&&v(K,w),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,A)};function v(y,b){let w=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new An(s.x,s.y,{format:ts,type:Qn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(b,null,w,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(b,null,w,d,x,null)}function _(y,b,w,C){let T=null,A=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,N=b.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let O=k[N];O===void 0&&(O=T.clone(),k[N]=O,b.addEventListener("dispose",S)),T=O}if(T.visible=b.visible,T.wireframe=b.wireframe,C===dr?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:f[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=w}return T}function M(y,b,w,C,T,A){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===dr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let k=e.update(y),O=y.material;if(Array.isArray(O)){let Y=k.groups;for(let K=0,z=Y.length;K<z;K++){let D=Y[K],G=O[D.materialIndex];if(G&&G.visible){let I=_(y,G,C,A);y.onBeforeShadow(i,y,b,w,k,I,D),i.renderBufferDirect(w,null,k,I,y,D),y.onAfterShadow(i,y,b,w,k,I,D)}}}else if(O.visible){let Y=_(y,O,C,A);y.onBeforeShadow(i,y,b,w,k,Y,null),i.renderBufferDirect(w,null,k,Y,y,null),y.onAfterShadow(i,y,b,w,k,Y,null)}}let N=y.children;for(let k=0,O=N.length;k<O;k++)M(N[k],b,w,C,T,A)}function S(y){y.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],T=y.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function L_(i,e){function t(){let F=!1,se=new Ye,ue=null,pe=new Ye(0,0,0,0);return{setMask:function(Me){ue!==Me&&!F&&(i.colorMask(Me,Me,Me,Me),ue=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Se,He,fe,Je){Je===!0&&(Me*=fe,Se*=fe,He*=fe),se.set(Me,Se,He,fe),pe.equals(se)===!1&&(i.clearColor(Me,Se,He,fe),pe.copy(se))},reset:function(){F=!1,ue=null,pe.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,ue=null,pe=null,Me=null;return{setReversed:function(Se){if(se!==Se){let He=e.get("EXT_clip_control");Se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),se=Se;let fe=Me;Me=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(Se){Se?Q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Se){ue!==Se&&!F&&(i.depthMask(Se),ue=Se)},setFunc:function(Se){if(se&&(Se=sp[Se]),pe!==Se){switch(Se){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Me!==Se&&(Me=Se,se&&(Se=1-Se),i.clearDepth(Se))},reset:function(){F=!1,ue=null,pe=null,Me=null,se=!1}}}function s(){let F=!1,se=null,ue=null,pe=null,Me=null,Se=null,He=null,fe=null,Je=null;return{setTest:function(Fe){F||(Fe?Q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Fe){se!==Fe&&!F&&(i.stencilMask(Fe),se=Fe)},setFunc:function(Fe,we,Qe){(ue!==Fe||pe!==we||Me!==Qe)&&(i.stencilFunc(Fe,we,Qe),ue=Fe,pe=we,Me=Qe)},setOp:function(Fe,we,Qe){(Se!==Fe||He!==we||fe!==Qe)&&(i.stencilOp(Fe,we,Qe),Se=Fe,He=we,fe=Qe)},setLocked:function(Fe){F=Fe},setClear:function(Fe){Je!==Fe&&(i.clearStencil(Fe),Je=Fe)},reset:function(){F=!1,se=null,ue=null,pe=null,Me=null,Se=null,He=null,fe=null,Je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,S=null,y=null,b=null,w=new Ae(0,0,0),C=0,T=!1,A=null,L=null,N=null,k=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,z=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),K=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),K=z>=2);let G=null,I={},B=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),H=new Ye().fromArray(B),ne=new Ye().fromArray(W);function j(F,se,ue,pe){let Me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(F,Se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ue;He++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(se+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Se}let U={};U[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(js),ft(!1),Pt(xh),Q(i.CULL_FACE),ut(Ss);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ce(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Oe(F,se){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===se&&u[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),u[i.DRAW_FRAMEBUFFER]=se,u[i.READ_FRAMEBUFFER]=se,!0):u[F]===se?!1:(i.bindFramebuffer(F,se),u[F]=se,!0)}function de(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function X(F,se){let ue=p,pe=!1;if(F){ue=d.get(se),ue===void 0&&(ue=[],d.set(se,ue));let Me=F.textures;if(ue.length!==Me.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,He=Me.length;Se<He;Se++)ue[Se]=i.COLOR_ATTACHMENT0+Se;ue.length=Me.length,pe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ue)}function le(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let be={[ws]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};be[Ad]=i.MIN,be[Cd]=i.MAX;let ct={[Pd]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(F,se,ue,pe,Me,Se,He,fe,Je,Fe){if(F===Ss){g===!0&&(ce(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),F!==Td){if(F!==m||Fe!==T){if((v!==ws||S!==ws)&&(i.blendEquation(i.FUNC_ADD),v=ws,S=ws),Fe)switch(F){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",F);break}else switch(F){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",F);break}_=null,M=null,y=null,b=null,w.set(0,0,0),C=0,m=F,T=Fe}return}Me=Me||se,Se=Se||ue,He=He||pe,(se!==v||Me!==S)&&(i.blendEquationSeparate(be[se],be[Me]),v=se,S=Me),(ue!==_||pe!==M||Se!==y||He!==b)&&(i.blendFuncSeparate(ct[ue],ct[pe],ct[Se],ct[He]),_=ue,M=pe,y=Se,b=He),(fe.equals(w)===!1||Je!==C)&&(i.blendColor(fe.r,fe.g,fe.b,Je),w.copy(fe),C=Je),m=F,T=!1}function Ke(F,se){F.side===zn?ce(i.CULL_FACE):Q(i.CULL_FACE);let ue=F.side===gn;se&&(ue=!ue),ft(ue),F.blending===pr&&F.transparent===!1?ut(Ss):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pe=F.stencilWrite;o.setTest(pe),pe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),hn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){A!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),A=F)}function Pt(F){F!==Md?(Q(i.CULL_FACE),F!==L&&(F===xh?i.cullFace(i.BACK):F===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),L=F}function Nt(F){F!==N&&(K&&i.lineWidth(F),N=F)}function hn(F,se,ue){F?(Q(i.POLYGON_OFFSET_FILL),(k!==se||O!==ue)&&(k=se,O=ue,a.getReversed()&&(se=-se,ue=-ue),i.polygonOffset(se,ue))):ce(i.POLYGON_OFFSET_FILL)}function Pn(F){F?Q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function In(F){F===void 0&&(F=i.TEXTURE0+Y-1),G!==F&&(i.activeTexture(F),G=F)}function $(F,se,ue){ue===void 0&&(G===null?ue=i.TEXTURE0+Y-1:ue=G);let pe=I[ue];pe===void 0&&(pe={type:void 0,texture:void 0},I[ue]=pe),(pe.type!==F||pe.texture!==se)&&(G!==ue&&(i.activeTexture(ue),G=ue),i.bindTexture(F,se||U[F]),pe.type=F,pe.texture=se)}function Ln(){let F=I[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function xe(){try{i.texSubImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function qt(){try{i.texSubImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function he(){try{i.texImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function oe(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function me(F,se){f[F]!==se&&(i.pixelStorei(F,se),f[F]=se)}function ve(F){H.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function re(F){ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function ae(F,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let pe=ue.get(F);pe===void 0&&(pe=i.getUniformBlockIndex(se,F.name),i.uniformBlockBinding(se,pe,pe),ue.set(F,pe))}function ge(F,se,ue){let Me=c.get(se).get(F);l[Me]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ue),l[Me]=ue)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,I={},u={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,S=null,y=null,b=null,w=new Ae(0,0,0),C=0,T=!1,A=null,L=null,N=null,k=null,O=null,H.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ce,bindFramebuffer:Oe,getBoundFramebuffer:de,drawBuffers:X,useProgram:le,setBlending:ut,setMaterial:Ke,setFlipSided:ft,setCullFace:Pt,setLineWidth:Nt,setPolygonOffset:hn,setScissorTest:Pn,activeTexture:In,bindTexture:$,unbindTexture:Ln,compressedTexImage2D:St,compressedTexImage3D:wt,texImage2D:J,texImage3D:he,pixelStorei:me,getParameter:oe,updateUBOMapping:ae,uniformBlockBinding:ge,texStorage2D:P,texStorage3D:E,texSubImage2D:xe,texSubImage3D:qt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$e,scissor:ve,viewport:re,reset:Ce}}function D_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):Js("canvas")}function v(P,E,J){let he=1,oe=$e(P);if((oe.width>J||oe.height>J)&&(he=J/Math.max(oe.width,oe.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(he*oe.width),ve=Math.floor(he*oe.height);u===void 0&&(u=m(me,ve));let re=E?m(me,ve):u;return re.width=me,re.height=ve,re.getContext("2d").drawImage(P,0,0,me,ve),Ue("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+ve+")."),re}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function _(P){return P.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,J,he,oe,me=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=E;if(E===i.RED&&(J===i.FLOAT&&(re=i.R32F),J===i.HALF_FLOAT&&(re=i.R16F),J===i.UNSIGNED_BYTE&&(re=i.R8),J===i.UNSIGNED_SHORT&&ve&&(re=ve.R16_EXT),J===i.SHORT&&ve&&(re=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.R8UI),J===i.UNSIGNED_SHORT&&(re=i.R16UI),J===i.UNSIGNED_INT&&(re=i.R32UI),J===i.BYTE&&(re=i.R8I),J===i.SHORT&&(re=i.R16I),J===i.INT&&(re=i.R32I)),E===i.RG&&(J===i.FLOAT&&(re=i.RG32F),J===i.HALF_FLOAT&&(re=i.RG16F),J===i.UNSIGNED_BYTE&&(re=i.RG8),J===i.UNSIGNED_SHORT&&ve&&(re=ve.RG16_EXT),J===i.SHORT&&ve&&(re=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RG8UI),J===i.UNSIGNED_SHORT&&(re=i.RG16UI),J===i.UNSIGNED_INT&&(re=i.RG32UI),J===i.BYTE&&(re=i.RG8I),J===i.SHORT&&(re=i.RG16I),J===i.INT&&(re=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RGB8UI),J===i.UNSIGNED_SHORT&&(re=i.RGB16UI),J===i.UNSIGNED_INT&&(re=i.RGB32UI),J===i.BYTE&&(re=i.RGB8I),J===i.SHORT&&(re=i.RGB16I),J===i.INT&&(re=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),J===i.UNSIGNED_INT&&(re=i.RGBA32UI),J===i.BYTE&&(re=i.RGBA8I),J===i.SHORT&&(re=i.RGBA16I),J===i.INT&&(re=i.RGBA32I)),E===i.RGB&&(J===i.UNSIGNED_SHORT&&ve&&(re=ve.RGB16_EXT),J===i.SHORT&&ve&&(re=ve.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),E===i.RGBA){let ae=me?ta:it.getTransfer(oe);J===i.FLOAT&&(re=i.RGBA32F),J===i.HALF_FLOAT&&(re=i.RGBA16F),J===i.UNSIGNED_BYTE&&(re=ae===gt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&ve&&(re=ve.RGBA16_EXT),J===i.SHORT&&ve&&(re=ve.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(P,E){let J;return P?E===null||E===Zn||E===Ts?J=i.DEPTH24_STENCIL8:E===an?J=i.DEPTH32F_STENCIL8:E===gr&&(J=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===Ts?J=i.DEPTH_COMPONENT24:E===an?J=i.DEPTH_COMPONENT32F:E===gr&&(J=i.DEPTH_COMPONENT16),J}function w(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==yt&&P.minFilter!==kt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),x.register(P,E,E)}function T(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function A(P){N(P.target)}function L(P){k(P.target)}function N(P){P.removeEventListener("dispose",A),T(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function k(P){P.removeEventListener("dispose",L),T(P),z(P)}function O(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):N(E))}p.clear(),f.clear()}function Y(P){let E=n.get(P);if(E.__webglInit===void 0)return;let J=P.source,he=d.get(J);if(he){let oe=he[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&K(P),Object.keys(he).length===0&&d.delete(J)}n.remove(P)}function K(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let J=P.source,he=d.get(J);delete he[E.__cacheKey],a.memory.textures--}function z(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=P.depthTexture;if(J&&J.renderTarget===P&&N(J),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let me=0;me<E.__webglFramebuffer[oe].length;me++)i.deleteFramebuffer(E.__webglFramebuffer[oe][me]);else i.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)i.deleteFramebuffer(E.__webglFramebuffer[oe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let he=P.textures;for(let oe=0,me=he.length;oe<me;oe++){let ve=n.get(he[oe]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(he[oe])}n.remove(P)}let D=0;function G(){D=0}function I(){return D}function B(P){D=P}function W(){let P=D;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function H(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ne(P,E){let J=n.get(P);if(P.isVideoTexture&&qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let he=P.image;if(he===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(J,P,E);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function j(P,E){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ut(J,P,E);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function U(P,E){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){ut(J,P,E);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function Q(P,E){let J=n.get(P);if(P.version>0&&J.__version!==P.version){Ke(J,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let ce={[ai]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},Oe={[yt]:i.NEAREST,[mr]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},de={[Yd]:i.NEVER,[Gh]:i.ALWAYS,[Jd]:i.LESS,[Bh]:i.LEQUAL,[Zd]:i.EQUAL,[zh]:i.GEQUAL,[Qd]:i.GREATER,[ep]:i.NOTEQUAL};function X(P,E){let J=E.magFilter,he=E.minFilter;if(E.type===an&&E.format!==oi&&E.format!==pi&&e.has("OES_texture_float_linear")===!1&&((J!==yt||he!==yt&&he!==mr)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=yt,he=he!==yt&&he!==kt&&E.mipmaps.length>0?mr:yt),i.texParameteri(P,i.TEXTURE_WRAP_S,ce[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ce[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ce[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Oe[J]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Oe[he]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yt||E.minFilter!==Aa&&E.minFilter!==di||E.type===an&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function le(P,E){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A),C(E));let he=E.source,oe=d.get(he);oe===void 0&&(oe={},d.set(he,oe));let me=H(E);if(me!==P.__cacheKey){oe[me]===void 0&&(oe[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),oe[me].usedTimes++;let ve=oe[P.__cacheKey];ve!==void 0&&(oe[P.__cacheKey].usedTimes--,ve.usedTimes===0&&K(E)),P.__cacheKey=me,P.__webglTexture=oe[me].texture}return J}function be(P,E,J){return Math.floor(Math.floor(P/J)/E)}function ct(P,E,J,he){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,J,he,E.data);else{me.sort((Ce,F)=>Ce.start-F.start);let ve=0;for(let Ce=1;Ce<me.length;Ce++){let F=me[ve],se=me[Ce],ue=F.start+F.count,pe=be(se.start,E.width,4),Me=be(F.start,E.width,4);se.start<=ue+1&&pe===Me&&be(se.start+se.count-1,E.width,4)===pe?F.count=Math.max(F.count,se.start+se.count-F.start):(++ve,me[ve]=se)}me.length=ve+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ce=0,F=me.length;Ce<F;Ce++){let se=me[Ce],ue=Math.floor(se.start/4),pe=Math.ceil(se.count/4),Me=ue%E.width,Se=Math.floor(ue/E.width),He=pe,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,Me,Se,He,fe,J,he,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ut(P,E,J){let he=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(he=i.TEXTURE_3D);let oe=le(P,E),me=E.source;t.bindTexture(he,P.__webglTexture,i.TEXTURE0+J);let ve=n.get(me);if(me.version!==ve.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let fe=it.getPrimaries(it.workingColorSpace),Je=E.colorSpace===Bi?null:it.getPrimaries(E.colorSpace),Fe=E.colorSpace===Bi||fe===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=v(E.image,!1,s.maxTextureSize);ae=Ge(E,ae);let ge=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type),F=y(E.internalFormat,ge,Ce,E.normalized,E.colorSpace,E.isVideoTexture);X(he,E);let se,ue=E.mipmaps,pe=E.isVideoTexture!==!0,Me=ve.__version===void 0||oe===!0,Se=me.dataReady,He=w(E,ae);if(E.isDepthTexture)F=b(E.format===pi,E.type),Me&&(pe?t.texStorage2D(i.TEXTURE_2D,1,F,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,ge,Ce,null));else if(E.isDataTexture)if(ue.length>0){pe&&Me&&t.texStorage2D(i.TEXTURE_2D,He,F,ue[0].width,ue[0].height);for(let fe=0,Je=ue.length;fe<Je;fe++)se=ue[fe],pe?Se&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,ge,Ce,se.data):t.texImage2D(i.TEXTURE_2D,fe,F,se.width,se.height,0,ge,Ce,se.data);E.generateMipmaps=!1}else pe?(Me&&t.texStorage2D(i.TEXTURE_2D,He,F,ae.width,ae.height),Se&&ct(E,ae,ge,Ce)):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,ge,Ce,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,F,ue[0].width,ue[0].height,ae.depth);for(let fe=0,Je=ue.length;fe<Je;fe++)if(se=ue[fe],E.format!==wn)if(ge!==null)if(pe){if(Se)if(E.layerUpdates.size>0){let Fe=Jh(se.width,se.height,E.format,E.type);for(let we of E.layerUpdates){let Qe=se.data.subarray(we*Fe/se.data.BYTES_PER_ELEMENT,(we+1)*Fe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,we,se.width,se.height,1,ge,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ae.depth,ge,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,F,se.width,se.height,ae.depth,0,se.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ae.depth,ge,Ce,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,F,se.width,se.height,ae.depth,0,ge,Ce,se.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&Me&&t.texStorage2D(i.TEXTURE_2D,He,F,ue[0].width,ue[0].height);for(let fe=0,Je=ue.length;fe<Je;fe++)se=ue[fe],E.format!==wn?ge!==null?pe?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,ge,se.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,F,se.width,se.height,0,se.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Se&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,se.width,se.height,ge,Ce,se.data):t.texImage2D(i.TEXTURE_2D,fe,F,se.width,se.height,0,ge,Ce,se.data)}else if(E.isDataArrayTexture)if(pe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,F,ae.width,ae.height,ae.depth),Se)if(E.layerUpdates.size>0){let fe=Jh(ae.width,ae.height,E.format,E.type);for(let Je of E.layerUpdates){let Fe=ae.data.subarray(Je*fe/ae.data.BYTES_PER_ELEMENT,(Je+1)*fe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,ge,Ce,Fe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ce,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ae.width,ae.height,ae.depth,0,ge,Ce,ae.data);else if(E.isData3DTexture)pe?(Me&&t.texStorage3D(i.TEXTURE_3D,He,F,ae.width,ae.height,ae.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ce,ae.data)):t.texImage3D(i.TEXTURE_3D,0,F,ae.width,ae.height,ae.depth,0,ge,Ce,ae.data);else if(E.isFramebufferTexture){if(Me)if(pe)t.texStorage2D(i.TEXTURE_2D,He,F,ae.width,ae.height);else{let fe=ae.width,Je=ae.height;for(let Fe=0;Fe<He;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,F,fe,Je,0,ge,Ce,null),fe>>=1,Je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==fe){fe.appendChild(ae),f.add(E),fe.onpaint=Qe=>{let zt=Qe.changedElements;for(let qn of f)zt.includes(qn.image)&&(qn.needsUpdate=!0)},fe.requestPaint();return}let Je;try{Je=fe.getElementImageDefaultSize(ae)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;fe.requestPaint();return}let Fe=Math.ceil(Je.width),we=Math.ceil(Je.height);if(Fe===0||we===0)return;(Me||P.__width!==Fe||P.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,we,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Fe,P.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:Fe,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(pe&&Me){let fe=$e(ue[0]);t.texStorage2D(i.TEXTURE_2D,He,F,fe.width,fe.height)}for(let fe=0,Je=ue.length;fe<Je;fe++)se=ue[fe],pe?Se&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ge,Ce,se):t.texImage2D(i.TEXTURE_2D,fe,F,ge,Ce,se);E.generateMipmaps=!1}else if(pe){if(Me){let fe=$e(ae);t.texStorage2D(i.TEXTURE_2D,He,F,fe.width,fe.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ce,ae)}else t.texImage2D(i.TEXTURE_2D,0,F,ge,Ce,ae);_(E)&&E.mipmapsAutoUpdate===!0&&M(he),ve.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ke(P,E,J){if(E.image.length!==6)return;let he=le(P,E),oe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let me=n.get(oe);if(oe.version!==me.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let ve=it.getPrimaries(it.workingColorSpace),re=E.colorSpace===Bi?null:it.getPrimaries(E.colorSpace),ae=E.colorSpace===Bi||ve===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,Ce=E.image[0]&&E.image[0].isDataTexture,F=[];for(let we=0;we<6;we++)!ge&&!Ce?F[we]=v(E.image[we],!0,s.maxCubemapSize):F[we]=Ce?E.image[we].image:E.image[we],F[we]=Ge(E,F[we]);let se=F[0],ue=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),Me=y(E.internalFormat,ue,pe,E.normalized,E.colorSpace),Se=E.isVideoTexture!==!0,He=me.__version===void 0||he===!0,fe=oe.dataReady,Je=w(E,se);X(i.TEXTURE_CUBE_MAP,E);let Fe;if(E.isDepthTexture){if(Me=b(E.format===pi,E.type),He)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,se.width,se.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,se.width,se.height,0,ue,pe,null)}else if(ge){Se&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,se.width,se.height);for(let we=0;we<6;we++){Fe=F[we].mipmaps;for(let Qe=0;Qe<Fe.length;Qe++){let zt=Fe[Qe];E.format!==wn?ue!==null?Se?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,zt.width,zt.height,ue,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,Me,zt.width,zt.height,0,zt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,zt.width,zt.height,ue,pe,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,Me,zt.width,zt.height,0,ue,pe,zt.data)}}}else{if(Fe=E.mipmaps,Se&&He){Fe.length>0&&Je++;let we=$e(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,we.width,we.height)}for(let we=0;we<6;we++)if(Ce){Se?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,F[we].width,F[we].height,ue,pe,F[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,F[we].width,F[we].height,0,ue,pe,F[we].data);for(let Qe=0;Qe<Fe.length;Qe++){let qn=Fe[Qe].image[we].image;Se?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,qn.width,qn.height,ue,pe,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,Me,qn.width,qn.height,0,ue,pe,qn.data)}}else{Se?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ue,pe,F[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ue,pe,F[we]);for(let Qe=0;Qe<Fe.length;Qe++){let zt=Fe[Qe];Se?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,ue,pe,zt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,Me,ue,pe,zt.image[we])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),me.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ft(P,E,J,he,oe,me){let ve=r.convert(J.format,J.colorSpace),re=r.convert(J.type),ae=y(J.internalFormat,ve,re,J.normalized,J.colorSpace),ge=n.get(E),Ce=n.get(J);if(Ce.__renderTarget=E,!ge.__hasExternalTextures){let F=Math.max(1,E.width>>me),se=Math.max(1,E.height>>me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,ae,F,se,E.depth,0,ve,re,null):t.texImage2D(oe,me,ae,F,se,0,ve,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,Ce.__webglTexture,0,wt(E)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,Ce.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(P,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let he=E.depthTexture,oe=he&&he.isDepthTexture?he.type:null,me=b(E.stencilBuffer,oe),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(E),me,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(E),me,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,P)}else{let he=E.textures;for(let oe=0;oe<he.length;oe++){let me=he[oe],ve=r.convert(me.format,me.colorSpace),re=r.convert(me.type),ae=y(me.internalFormat,ve,re,me.normalized,me.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(E),ae,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(E),ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(P,E,J){let he=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(E.depthTexture);oe.__renderTarget=E;let me=he?E.depthTexture.image[0]:E.depthTexture.image;(!oe.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),he?Q(E.depthTexture,0):ne(E.depthTexture,0);let ve=oe.__webglTexture,re=wt(E),ae=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ge=E.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===oi)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ae,ve,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ae,ve,0);else if(E.depthTexture.format===pi)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ae,ve,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(P){let E=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),he){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,he.removeEventListener("dispose",oe)};he.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=he}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let he=0;he<6;he++)Nt(E.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],P,0):Nt(E.__webglFramebuffer,P,0);else if(J){E.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[he]),E.__webglDepthbuffer[he]===void 0)E.__webglDepthbuffer[he]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[he],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(P,E,J){let he=n.get(P);E!==void 0&&ft(he.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&hn(P)}function In(P){let E=P.texture,J=n.get(P),he=n.get(E);P.addEventListener("dispose",L),C(P);let oe=P.textures,me=P.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=E.version,a.memory.textures++),me){J.__webglFramebuffer=[];for(let re=0;re<6;re++)if(E.mipmaps.length>0){J.__webglFramebuffer[re]=[];for(let ae=0;ae<E.mipmaps.length;ae++)J.__webglFramebuffer[re][ae]=i.createFramebuffer()}else J.__webglFramebuffer[re]=i.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let re=0;re<E.mipmaps.length;re++)J.__webglFramebuffer[re]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ve)for(let re=0,ae=oe.length;re<ae;re++){let ge=n.get(oe[re]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xe(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let re=0;re<oe.length;re++){let ae=oe[re];J.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[re]);let ge=r.convert(ae.format,ae.colorSpace),Ce=r.convert(ae.type),F=y(ae.internalFormat,ge,Ce,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),se=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,J.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),X(i.TEXTURE_CUBE_MAP,E);for(let re=0;re<6;re++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)ft(J.__webglFramebuffer[re][ae],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else ft(J.__webglFramebuffer[re],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let re=0,ae=oe.length;re<ae;re++){let ge=oe[re],Ce=n.get(ge),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ce.__webglTexture),X(F,ge),ft(J.__webglFramebuffer,P,ge,i.COLOR_ATTACHMENT0+re,F,0),_(ge)&&M(F)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,he.__webglTexture),X(re,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)ft(J.__webglFramebuffer[ae],P,E,i.COLOR_ATTACHMENT0,re,ae);else ft(J.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,re,0);_(E)?M(re):E.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&hn(P)}function $(P){let E=P.textures;for(let J=0,he=E.length;J<he;J++){let oe=E[J];if(_(oe)&&oe.mipmapsAutoUpdate===!0){let me=S(P),ve=n.get(oe).__webglTexture;t.bindTexture(me,ve),M(me),t.unbindTexture()}}}let Ln=[];function St(P){if(P.samples>0){if(xe(P)===!1){let E=P.textures,J=P.width,he=P.height,oe=i.COLOR_BUFFER_BIT,me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(P),re=E.length>1;if(re)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Ce=n.get(E[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,oe,i.NEAREST),l===!0&&(Ln.length=0,Ln.push(i.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ln.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Ce=n.get(E[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function wt(P){return Math.min(s.maxSamples,P.samples)}function xe(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ge(P,E){let J=P.colorSpace,he=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==pn&&J!==Bi&&(it.getTransfer(J)===gt?(he!==wn||oe!==Sn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",J)),E}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.getTextureUnits=I,this.setTextureUnits=B,this.setTexture2D=ne,this.setTexture2DArray=j,this.setTexture3D=U,this.setTextureCube=Q,this.rebindTextures=Pn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xe,this.dispose=O}function N_(i,e){function t(n,s=Bi){let r,a=it.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===kh)return i.RGB;if(n===wn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Da||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===kl||n===Ol||n===Bl||n===zl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Xl||n===Na||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:F_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new fu,m={},v=t.getContextAttributes(),_=null,M=null,S=[],y=[],b=new Le,w=null,C=null,T=new $t;T.viewport=new Ye;let A=new $t;A.viewport=new Ye;let L=[T,A],N=new ll,k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ne=S[H];return ne===void 0&&(ne=new er,S[H]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(H){let ne=S[H];return ne===void 0&&(ne=new er,S[H]=ne),ne.getGripSpace()},this.getHand=function(H){let ne=S[H];return ne===void 0&&(ne=new er,S[H]=ne),ne.getHandSpace()};function Y(H){let ne=y.indexOf(H.inputSource);if(ne===-1)return;let j=S[ne];j!==void 0&&(j.update(H.inputSource,H.frame,c||a),j.dispatchEvent({type:H.type,data:H.inputSource}))}function K(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",z);for(let H=0;H<S.length;H++){let ne=y[H];ne!==null&&(y[H]=null,S[H].disconnect(ne))}k=null,O=null,g.reset();for(let H in m)delete m[H];if(e.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),C!==null){let H=C.camera;H.fov=C.fov,H.zoom=C.zoom,H.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",K),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,U=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?pi:oi,U=v.stencil?Ts:Zn);let ce={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new An(u.textureWidth,u.textureHeight,{format:wn,type:Sn,depthTexture:new Pi(u.textureWidth,u.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(H){for(let ne=0;ne<H.removed.length;ne++){let j=H.removed[ne],U=y.indexOf(j);U>=0&&(y[U]=null,S[U].disconnect(j))}for(let ne=0;ne<H.added.length;ne++){let j=H.added[ne],U=y.indexOf(j);if(U===-1){for(let ce=0;ce<S.length;ce++)if(ce>=y.length){y.push(j),U=ce;break}else if(y[ce]===null){y[ce]=j,U=ce;break}if(U===-1)break}let Q=S[U];Q&&Q.connect(j)}}function D(H,ne){ne===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ne.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ne=H.near,j=H.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(j=g.depthFar)),N.near=A.near=T.near=ne,N.far=A.far=T.far=j,(k!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,O=N.far),N.layers.mask=H.layers.mask|6,T.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let U=H.parent,Q=N.cameras;D(N,U);for(let ce=0;ce<Q.length;ce++)D(Q[ce],U);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&H.isPerspectiveCamera&&(C={camera:H,fov:H.fov,zoom:H.zoom}),G(H,N,U)};function G(H,ne,j){j===null?H.matrix.copy(ne.matrixWorld):(H.matrix.copy(j.matrixWorld),H.matrix.invert(),H.matrix.multiply(ne.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ne.projectionMatrix),H.projectionMatrixInverse.copy(ne.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=gs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(H){return m[H]};let I=null;function B(H,ne){if(h=ne.getViewerPose(c||a),p=ne,h!==null){let j=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let U=!1;j.length!==N.cameras.length&&(N.cameras.length=0,U=!0);for(let de=0;de<j.length;de++){let X=j[de],le=null;if(d!==null)le=d.getViewport(X);else{let ct=f.getViewSubImage(u,X);le=ct.viewport,de===0&&(e.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(M))}let be=L[de];be===void 0&&(be=new $t,be.layers.enable(de),be.viewport=new Ye,L[de]=be),be.matrix.fromArray(X.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(X.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(le.x,le.y,le.width,le.height),de===0&&(N.matrix.copy(be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),U===!0&&N.cameras.push(be)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let de=f.getDepthInformation(j[0]);de&&de.isValid&&de.texture&&g.init(de,s.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let de=0;de<j.length;de++){let X=j[de].camera;if(X){let le=m[X];le||(le=new da,m[X]=le);let be=f.getCameraImage(X);le.sourceTexture=be}}}}for(let j=0;j<S.length;j++){let U=y[j],Q=S[j];U!==null&&Q!==void 0&&Q.update(U,ne,c||a)}I&&I(H,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let W=new Pp;W.setAnimationLoop(B),this.setAnimationLoop=function(H){I=H},this.dispose=function(){}}},k_=new ze,zp=new qe;zp.set(-1,0,0,0,1,0,0,0,1);function O_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,e,t,n){let s={},r={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(v,S);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let _=i.createBuffer(),M=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,b=M.length;y<b;y++){let w=M[y];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],y,C,S);else h(w,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,M,S){if(u(v,_,M,S)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let C=0;C<b.length;C++){let T=b[C],A=x(T,!0);f(T,v.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,S){let y=v.value,b=_+"_"+M;if(Array.isArray(y)){S[b]===void 0&&(S[b]=[]);let w=S[b],C=!1;for(let T=0;T<y.length;T++)d(y[T],w,T)===!0&&(C=!0);return C}return d(y,S,b)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let S=_[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,S=16;for(let b=0,w=_.length;b<w;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,A=C.length;T<A;T++){let L=C[T],N=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(_[b])||Array.isArray(L.value),O=M;for(let K=0,z=N.length;K<z;K++){let D=N[K],G=x(D,k),I=M%S,B=I%G.boundary,W=I+B;M+=B,W!==0&&S-W<G.storage&&(M+=S-W),K===0&&(O=M),M+=G.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((M-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let y=M%S;return y>0&&(M+=S-y),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let _=v.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function G_(){return gi===null&&(gi=new Ki(z_,16,16,ts,Qn),gi.name="DFG_LUT",gi.minFilter=kt,gi.magFilter=kt,gi.wrapS=Nn,gi.wrapT=Nn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var tc=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([bl,gl,ml]),m=new Set([Sn,Zn,gr,Ts,fl,dl]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,b=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,L=null,N=null,k=null,O=null;this._outputColorSpace=Ft;let Y=0,K=0,z=null,D=-1,G=null,I=new Ye,B=new Ye,W=null,H=new Ae(0),ne=0,j=t.width,U=t.height,Q=1,ce=null,Oe=null,de=new Ye(0,0,j,U),X=new Ye(0,0,j,U),le=!1,be=new Yi,ct=new Ho,ut=!1,Ke=!1,ft=new ze,Pt=new q,Nt=new Ye,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function In(){return z===null?Q:1}let $=n;function Ln(R,V){return t.getContext(R,V)}let St,wt,xe,qt,Ge,$e,P,E,J,he,oe,me,ve,re,ae,ge,Ce,F,se,ue,pe,Me,Se;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",we,!1),$===null){let V="webgl2";if($=Ln(V,R),$===null)throw Ln(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve("WebGLRenderer: "+R.message),R}function He(){St=new Zx($),St.init(),pe=new N_($,St),wt=new Gx($,St,e,pe),xe=new L_($,St),wt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),N=$.createFramebuffer(),k=$.createFramebuffer(),O=$.createFramebuffer(),qt=new tv($),Ge=new x_,$e=new D_($,St,xe,Ge,wt,pe,qt),P=new Jx(T),E=new e0($),Me=new Bx($,E),J=new Qx($,E,qt,Me),he=new iv($,J,E,Me,qt),F=new nv($,wt,$e),ae=new Hx(Ge),oe=new b_(T,P,St,wt,Me,ae),me=new O_(T,Ge),ve=new __,re=new E_(St),Ce=new Ox(T,P,xe,he,p,l),ge=new I_(T,he,wt),Se=new B_($,qt,wt,xe),se=new zx($,St,qt),ue=new ev($,St,qt),qt.programs=oe.programs,T.capabilities=wt,T.extensions=St,T.properties=Ge,T.renderLists=ve,T.shadowMap=ge,T.state=xe,T.info=qt}x!==Sn&&(C=new rv(x,t.width,t.height,o,s,r));let fe=new du(T,$);this.xr=fe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=St.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=St.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R===void 0||R===Q||(Q=R,this.setSize(j,U,!1))},this.getSize=function(R){return R.set(j,U)},this.setSize=function(R,V,te=!0){if(fe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,U=V,t.width=Math.floor(R*Q),t.height=Math.floor(V*Q),te===!0&&(t.style.width=R+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(j*Q,U*Q).floor()},this.setDrawingBufferSize=function(R,V,te){j=R,U=V,Q=te,t.width=Math.floor(R*te),t.height=Math.floor(V*te),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(x===Sn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,V,te,Z){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,V,te,Z),xe.viewport(I.copy(de).multiplyScalar(In()).round())},this.getScissor=function(R){return R.copy(X)},this.setScissor=function(R,V,te,Z){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,V,te,Z),xe.scissor(B.copy(X).multiplyScalar(In()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){xe.setScissorTest(le=R)},this.setOpaqueSort=function(R){ce=R},this.setTransparentSort=function(R){Oe=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,te=!0){let Z=0;if(R){let ee=!1;if(z!==null){let _e=z.texture.format;ee=g.has(_e)}if(ee){let _e=z.texture.type,Pe=m.has(_e),ye=Ce.getClearColor(),Re=Ce.getClearAlpha(),Be=ye.r,We=ye.g,ht=ye.b;Pe?(v[0]=Be,v[1]=We,v[2]=ht,v[3]=Re,$.clearBufferuiv($.COLOR,0,v)):(_[0]=Be,_[1]=We,_[2]=ht,_[3]=Re,$.clearBufferiv($.COLOR,0,_))}else Z|=$.COLOR_BUFFER_BIT}V&&(Z|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&$.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),Ce.dispose(),ve.dispose(),re.dispose(),$e.dispose(),Ge.dispose(),P.dispose(),he.dispose(),J.dispose(),Me.dispose(),Se.dispose(),oe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",_f),fe.removeEventListener("sessionend",yf),as.stop()};function Je(R){R.preventDefault(),na("WebGLRenderer: Context Lost."),A=!0}function Fe(){na("WebGLRenderer: Context Restored."),A=!1;let R=qt.autoReset,V=ge.enabled,te=ge.autoUpdate,Z=ge.needsUpdate,ee=ge.type;He(),qt.autoReset=R,ge.enabled=V,ge.autoUpdate=te,ge.needsUpdate=Z,ge.type=ee}function we(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qe(R){let V=R.target;V.removeEventListener("dispose",Qe),zt(V)}function zt(R){qn(R),Ge.remove(R)}function qn(R){let V=Ge.get(R).programs;V!==void 0&&(V.forEach(function(te){oe.releaseProgram(te)}),(R.isShaderMaterial||R.isNodeMaterial)&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,te,Z,ee,_e){V===null&&(V=hn);let Pe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ye=Bm(R,V,te,Z,ee);xe.setMaterial(Z,Pe);let Re=te.index,Be=1;if(Z.wireframe===!0){if(Re=J.getWireframeAttribute(te),Re===void 0)return;Be=2}let We=te.drawRange,ht=te.attributes.position,Ne=We.start*Be,lt=(We.start+We.count)*Be;_e!==null&&(Ne=Math.max(Ne,_e.start*Be),lt=Math.min(lt,(_e.start+_e.count)*Be)),Re!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,Re.count)):ht!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,ht.count));let It=lt-Ne;if(It<0||It===1/0)return;Me.setup(ee,Z,ye,te,Re);let vt,bt=se;if(Re!==null&&(vt=E.get(Re),bt=ue,bt.setIndex(vt)),ee.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*In()),bt.setMode($.LINES)):bt.setMode($.TRIANGLES);else if(ee.isLine){let en=Z.linewidth;en===void 0&&(en=1),xe.setLineWidth(en*In()),ee.isLineSegments?bt.setMode($.LINES):ee.isLineLoop?bt.setMode($.LINE_LOOP):bt.setMode($.LINE_STRIP)}else ee.isPoints?bt.setMode($.POINTS):ee.isSprite&&bt.setMode($.TRIANGLES);if(ee.isBatchedMesh)if(St.get("WEBGL_multi_draw"))bt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let en=ee._multiDrawStarts,Ie=ee._multiDrawCounts,un=ee._multiDrawCount,pt=Re?E.get(Re).bytesPerElement:1,os=Ge.get(Z).currentProgram.getUniforms();for(let tn=0;tn<un;tn++)os.setValue($,"_gl_DrawID",tn),bt.render(en[tn]/pt,Ie[tn])}else if(ee.isInstancedMesh)bt.renderInstances(Ne,It,ee.count);else if(te.isInstancedBufferGeometry){let en=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ie=Math.min(te.instanceCount,en);bt.renderInstances(Ne,It,Ie)}else bt.render(Ne,It)};function vf(R,V,te,Z){L!==null&&R.isNodeMaterial&&L.setObject(Z,R),ut===!0&&ae.setState(R,te,!1),R.transparent===!0&&R.side===zn&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,zr(R,V,Z),R.side=ui,R.needsUpdate=!0,zr(R,V,Z),R.side=zn):zr(R,V,Z)}this.compile=function(R,V,te=null){te===null&&(te=R),L!==null&&L.renderStart(R,V,te),y=re.get(te),y.init(V),w.push(y),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),R!==te&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),Ke=this.localClippingEnabled,ut=ae.init(this.clippingPlanes,Ke),ut===!0&&ae.setGlobalState(this.clippingPlanes,V),L!==null&&ge.render(y.state.shadowsArray,te,V);let Z=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let _e=ee.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let ye=_e[Pe];vf(ye,te,V,ee),Z.add(ye)}else vf(_e,te,V,ee),Z.add(_e)}),y=w.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(R,V,te=null){let Z=this.compile(R,V,te);return new Promise(ee=>{function _e(){if(Z.forEach(function(Pe){let Re=Ge.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Pe)}),Z.size===0){ee(R);return}setTimeout(_e,10)}St.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Cc=null;function km(R){Cc&&Cc(R)}function _f(){as.stop()}function yf(){as.start()}let as=new Pp;as.setAnimationLoop(km),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(R){Cc=R,fe.setAnimationLoop(R),R===null?as.stop():as.start()},fe.addEventListener("sessionstart",_f),fe.addEventListener("sessionend",yf),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(R,V);let te=fe.enabled===!0&&fe.isPresenting===!0,Z=C!==null&&(z===null||te)&&C.begin(T,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,V,z),y=re.get(R,w.length),y.init(V),y.state.textureUnits=$e.getTextureUnits(),w.push(y),ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ct.setFromArrayCamera(V):be.setFromProjectionMatrix(ft,Fn,V.reversedDepth),Ke=this.localClippingEnabled,ut=ae.init(this.clippingPlanes,Ke),S=ve.get(R,b.length),S.init(),b.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Pc(Pe,V,-1/0,T.sortObjects)}Pc(R,V,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(y.state.lightsArray),T.sortObjects===!0&&S.sort(ce,Oe),Pn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Pn&&Ce.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ae.beginShadows();let ee=y.state.shadowsArray;if(ge.render(ee,R,V),ut===!0&&ae.endShadows(),(Z&&C.hasRenderPass())===!1){let Pe=S.opaque,ye=S.transmissive;if(y.setupLights(),V.isArrayCamera){let Re=V.cameras;if(ye.length>0)for(let Be=0,We=Re.length;Be<We;Be++){let ht=Re[Be];Sf(Pe,ye,R,ht)}Pn&&Ce.render(R);for(let Be=0,We=Re.length;Be<We;Be++){let ht=Re[Be];Mf(S,R,ht,ht.viewport)}}else ye.length>0&&Sf(Pe,ye,R,V),Pn&&Ce.render(R),Mf(S,R,V)}z!==null&&K===0&&($e.updateMultisampleRenderTarget(z),$e.updateRenderTargetMipmap(z)),Z&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,V),Me.resetDefaultState(),D=-1,G=null,w.pop(),w.length>0?(y=w[w.length-1],$e.setTextureUnits(y.state.textureUnits),ut===!0&&ae.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,L!==null&&L.renderEnd()};function Pc(R,V,te,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Pe=V.isArrayCamera?ct:be;if(!R.frustumCulled||R.intersectsFrustum(Pe)){Z&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);let ye=he.update(R),Re=R.material;Re.visible&&S.push(R,ye,Re,te,Nt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Pe=V.isArrayCamera?ct:be;if(!R.frustumCulled||R.intersectsFrustum(Pe)){let ye=he.update(R),Re=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Nt.copy(ye.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Re)){let Be=ye.groups;for(let We=0,ht=Be.length;We<ht;We++){let Ne=Be[We],lt=Re[Ne.materialIndex];lt&&lt.visible&&S.push(R,ye,lt,te,Nt.z,Ne,V)}}else Re.visible&&S.push(R,ye,Re,te,Nt.z,null,V)}}}let _e=R.children;for(let Pe=0,ye=_e.length;Pe<ye;Pe++)Pc(_e[Pe],V,te,Z)}function Mf(R,V,te,Z){let{opaque:ee,transmissive:_e,transparent:Pe}=R;y.setupLightsView(te),ut===!0&&ae.setGlobalState(T.clippingPlanes,te),Z&&xe.viewport(I.copy(Z)),ee.length>0&&Ja(ee,V,te),_e.length>0&&Ja(_e,V,te),Pe.length>0&&Ja(Pe,V,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Sf(R,V,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Z.id]===void 0){let Ne=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Z.id]=new An(1,1,{generateMipmaps:!0,type:Ne?Qn:Sn,minFilter:di,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let _e=y.state.transmissionRenderTarget[Z.id],Pe=Z.viewport||I;_e.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let ye=T.getRenderTarget(),Re=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(_e),T.getClearColor(H),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),Pn&&Ce.render(te);let We=T.toneMapping;T.toneMapping=fi;let ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),y.setupLightsView(Z),ut===!0&&ae.setGlobalState(T.clippingPlanes,Z),Ja(R,te,Z),$e.updateMultisampleRenderTarget(_e),$e.updateRenderTargetMipmap(_e),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,It=V.length;lt<It;lt++){let vt=V[lt],{object:bt,geometry:en,material:Ie,group:un}=vt;if(Ie.side===zn&&bt.layers.test(Z.layers)){let pt=Ie.side;Ie.side=gn,Ie.needsUpdate=!0,wf(bt,te,Z,en,Ie,un),Ie.side=pt,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(_e),$e.updateRenderTargetMipmap(_e))}T.setRenderTarget(ye,Re,Be),T.setClearColor(H,ne),ht!==void 0&&(Z.viewport=ht),T.toneMapping=We}function Ja(R,V,te){let Z=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,_e=R.length;ee<_e;ee++){let Pe=R[ee],{object:ye,geometry:Re,group:Be}=Pe,We=Pe.material;We.allowOverride===!0&&Z!==null&&(We=Z),ye.layers.test(te.layers)&&wf(ye,V,te,Re,We,Be)}}function wf(R,V,te,Z,ee,_e){L!==null&&ee.isNodeMaterial&&L.setObject(R,ee),R.onBeforeRender(T,V,te,Z,ee,_e),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(T,V,te,Z,R,_e),ee.transparent===!0&&ee.side===zn&&ee.forceSinglePass===!1?(ee.side=gn,ee.needsUpdate=!0,T.renderBufferDirect(te,V,Z,ee,R,_e),ee.side=ui,ee.needsUpdate=!0,T.renderBufferDirect(te,V,Z,ee,R,_e),ee.side=zn):T.renderBufferDirect(te,V,Z,ee,R,_e),R.onAfterRender(T,V,te,Z,ee,_e)}function Tf(R){let V=0;for(let te of R)te.texture!==null&&V++;return V}function zr(R,V,te){V.isScene!==!0&&(V=hn);let Z=Ge.get(R),ee=y.state.lights,_e=y.state.shadowsArray,Pe=ee.state.version,ye=oe.getParameters(R,ee.state,_e,V,te,y.state.lightProbeGridArray),Re=oe.getProgramCacheKey(ye),Be=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let We=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=P.get(R.envMap||Z.environment,We),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",Qe),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let ht=Be.get(Re);if(ht!==void 0){if(Z.currentProgram===ht&&Z.lightsStateVersion===Pe)return Rf(R,ye),ht}else ye.uniforms=oe.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,te,ye),R.onBeforeCompile(ye,T),ht=oe.acquireProgram(ye,Re),Be.set(Re,ht),Z.uniforms=ye.uniforms;let Ne=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),Rf(R,ye),Z.needsLights=Gm(R),Z.lightsStateVersion=Pe,Z.needsLights&&(Ne.ambientLightColor.value=ee.state.ambient,Ne.sunLights.value=ee.state.sun,Ne.sunLightShadows.value=ee.state.sunShadow,Ne.directionalLights.value=ee.state.directional,Ne.directionalLightShadows.value=ee.state.directionalShadow,Ne.spotLights.value=ee.state.spot,Ne.spotLightShadows.value=ee.state.spotShadow,Ne.rectAreaLights.value=ee.state.rectArea,Ne.ltc_1.value=ee.state.rectAreaLTC1,Ne.ltc_2.value=ee.state.rectAreaLTC2,Ne.pointLights.value=ee.state.point,Ne.pointLightShadows.value=ee.state.pointShadow,Ne.hemisphereLights.value=ee.state.hemi,Ne.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ne.sunShadowCascade.value=ee.state.sunShadowCascade,Ne.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ne.spotLightMatrix.value=ee.state.spotLightMatrix,Ne.spotLightMap.value=ee.state.spotLightMap,Ne.pointShadowMatrix.value=ee.state.pointShadowMatrix),Z.numLightProbeGrids=Tf(y.state.lightProbeGridArray),Z.currentProgram=ht,Z.uniformsList=null,ht}function Om(R,V,te,Z,ee){let _e=Ge.get(R),Pe=_e.currentProgram.id+","+Z+","+ee,ye=_e.programVariants.get(Pe);return ye===void 0?(ye=zr(R,V,te),_e.programVariants.set(Pe,ye)):(_e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=Z,_e.toneMapping=ee),ye}function Ef(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=xr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Rf(R,V){let te=Ge.get(R);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Bm(R,V,te,Z,ee){V.isScene!==!0&&(V=hn),$e.resetTextureUnits();let _e=V.fog,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,ye=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:it.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=P.get(Z.envMap||Pe,Re),We=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ht=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!te.morphAttributes.position,lt=!!te.morphAttributes.normal,It=!!te.morphAttributes.color,vt=fi;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(vt=T.toneMapping);let bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,en=bt!==void 0?bt.length:0,Ie=Ge.get(Z),un=y.state.lights;if(ut===!0&&(Ke===!0||R!==G)){let Mt=R===G&&Z.id===D;ae.setState(Z,R,Mt)}let pt=!1,os=!1;Z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==un.state.version||ee.isBatchedMesh&&Ie.batching===!1||!ee.isBatchedMesh&&Ie.batching===!0||ee.isBatchedMesh&&Ie.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ie.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ie.instancing===!1||!ee.isInstancedMesh&&Ie.instancing===!0||ee.isSkinnedMesh&&Ie.skinning===!1||!ee.isSkinnedMesh&&Ie.skinning===!0||ee.isInstancedMesh&&Ie.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ie.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ie.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ie.instancingMorph===!1&&ee.morphTexture!==null||Ie.envMap!==Be||Z.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==We||Ie.vertexTangents!==ht||Ie.morphTargets!==Ne||Ie.morphNormals!==lt||Ie.morphColors!==It||Ie.morphTargetsCount!==en||Ie.numLightProbeGrids!==Tf(y.state.lightProbeGridArray)?pt=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==vt)&&(os=!0):(pt=!0,Ie.__version=Z.version);let tn=Ie.currentProgram;(pt===!0||os===!0)&&(tn=os===!0?Om(Z,V,ee,ye,vt):zr(Z,V,ee),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,tn,Ie));let Za=!1,Vi=!1,ls=!1,dt=tn.getUniforms(),Jt=Ie.uniforms;if(xe.useProgram(tn.program)&&(Za=!0,Vi=!0,ls=!0),Z.id!==D&&(D=Z.id,Vi=!0),Za||G!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue($,"projectionMatrix",R.projectionMatrix),dt.setValue($,"viewMatrix",R.matrixWorldInverse);let Xt=dt.map.cameraPosition;Xt!==void 0&&Xt.setValue($,Pt.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&dt.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue($,"isOrthographic",R.isOrthographicCamera===!0),G!==R&&(G=R,Vi=!0,ls=!0)}if(Ie.needsLights&&(un.state.sunShadowMap.length>0&&dt.setValue($,"sunShadowMap",un.state.sunShadowMap,$e),un.state.directionalShadowMap.length>0&&dt.setValue($,"directionalShadowMap",un.state.directionalShadowMap,$e),un.state.spotShadowMap.length>0&&dt.setValue($,"spotShadowMap",un.state.spotShadowMap,$e),un.state.pointShadowMap.length>0&&dt.setValue($,"pointShadowMap",un.state.pointShadowMap,$e)),ee.isSkinnedMesh){dt.setOptional($,ee,"bindMatrix"),dt.setOptional($,ee,"bindMatrixInverse");let Mt=ee.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),dt.setValue($,"boneTexture",Mt.boneTexture,$e))}ee.isBatchedMesh&&(dt.setOptional($,ee,"batchingTexture"),dt.setValue($,"batchingTexture",ee._matricesTexture,$e),dt.setOptional($,ee,"batchingIdTexture"),dt.setValue($,"batchingIdTexture",ee._indirectTexture,$e),dt.setOptional($,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue($,"batchingColorTexture",ee._colorsTexture,$e));let Xn=te.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&F.update(ee,te,tn),(Vi||Ie.receiveShadow!==ee.receiveShadow)&&(Ie.receiveShadow=ee.receiveShadow,dt.setValue($,"receiveShadow",ee.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Jt.envMapIntensity.value=V.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=G_()),Vi){if(dt.setValue($,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&zm(Jt,ls),_e&&Z.fog===!0&&me.refreshFogUniforms(Jt,_e),me.refreshMaterialUniforms(Jt,Z,Q,U,y.state.transmissionRenderTarget[R.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Mt=M,Xt=0;for(let ni of y.state.lightProbeGridArray)ni.texture!==null&&(Mt.textures[Xt]=ni.texture,Mt.min[Xt]=ni.boundingBox.min,Mt.max[Xt]=ni.boundingBox.max,Mt.resolution[Xt]=ni.resolution,Mt.intensity[Xt]=ni.intensity,Xt++);for(let ni in Mt)Mt[ni].length=Xt;Jt.probesSH.value=Mt.textures,Jt.probesMin.value=Mt.min,Jt.probesMax.value=Mt.max,Jt.probesResolution.value=Mt.resolution,Jt.probesIntensity.value=Mt.intensity}xr.upload($,Ef(Ie),Jt,$e)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xr.upload($,Ef(Ie),Jt,$e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue($,"center",ee.center),dt.setValue($,"modelViewMatrix",ee.modelViewMatrix),dt.setValue($,"normalMatrix",ee.normalMatrix),dt.setValue($,"modelMatrix",ee.matrixWorld),Z.uniformsGroups!==void 0){let Mt=Z.uniformsGroups;for(let Xt=0,ni=Mt.length;Xt<ni;Xt++){let Cf=Mt[Xt];Se.update(Cf,tn),Se.bind(Cf,tn)}}return tn}function zm(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Gm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,V,te){let Z=Ge.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=V,Ge.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let te=Ge.get(R);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,te=0){z=R,Y=V,K=te;let Z=null,ee=!1,_e=!1;if(R){let ye=Ge.get(R);if(ye.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer($.FRAMEBUFFER,ye.__webglFramebuffer),I.copy(R.viewport),B.copy(R.scissor),W=R.scissorTest,xe.viewport(I),xe.scissor(B),xe.setScissorTest(W),D=-1;return}else if(ye.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(ye.__hasExternalTextures)$e.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(ye.__boundDepthTexture!==We){if(We!==null&&Ge.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}let Re=R.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let Be=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?Z=Be[V][te]:Z=Be[V],ee=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?Z=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[te]:Z=Be,I.copy(R.viewport),B.copy(R.scissor),W=R.scissorTest}else I.copy(de).multiplyScalar(Q).round(),B.copy(X).multiplyScalar(Q).round(),W=le;if(te!==0&&(Z=N),xe.bindFramebuffer($.FRAMEBUFFER,Z)&&xe.drawBuffers(R,Z),xe.viewport(I),xe.scissor(B),xe.setScissorTest(W),ee){let ye=Ge.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,te)}else if(_e){let ye=V;for(let Re=0;Re<R.textures.length;Re++){let Be=Ge.get(R.textures[Re]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Re,Be.__webglTexture,te,ye)}}else if(R!==null&&te!==0){let ye=Ge.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ye.__webglTexture,te)}D=-1};function Af(R){let V=Ge.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=wt.textureFormatReadable(R.format),V.__typeReadable=wt.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,te,Z,ee,_e,Pe,ye=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe]),Array.isArray(Re)&&(Re=Re[0]),Re){let Be=xe.getBoundFramebuffer($.READ_FRAMEBUFFER);xe.bindFramebuffer($.READ_FRAMEBUFFER,Re);try{let We=R.textures[ye],ht=We.format,Ne=We.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ye);let lt=Af(We);if(lt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&te>=0&&te<=R.height-ee&&$.readPixels(V,te,Z,ee,pe.convert(ht),pe.convert(Ne),_e)}finally{xe.bindFramebuffer($.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,V,te,Z,ee,_e,Pe,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(V>=0&&V<=R.width-Z&&te>=0&&te<=R.height-ee){let Be=xe.getBoundFramebuffer($.READ_FRAMEBUFFER);xe.bindFramebuffer($.READ_FRAMEBUFFER,Re);let We=R.textures[ye],ht=We.format,Ne=We.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ye);let lt=Af(We);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,It),$.bufferData($.PIXEL_PACK_BUFFER,_e.byteLength,$.STREAM_READ),$.readPixels(V,te,Z,ee,pe.convert(ht),pe.convert(Ne),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer($.READ_FRAMEBUFFER,Be);let vt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await ip($,vt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,It),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,_e),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(It),$.deleteSync(vt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,te=0){let Z=Math.pow(2,-te),ee=Math.floor(R.image.width*Z),_e=Math.floor(R.image.height*Z),Pe=V!==null?V.x:0,ye=V!==null?V.y:0;$e.setTexture2D(R,0),xe.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,te,0,0,Pe,ye,ee,_e),xe.unbindTexture()},this.copyTextureToTexture=function(R,V,te=null,Z=null,ee=0,_e=0){let Pe,ye,Re,Be,We,ht,Ne,lt,It,vt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(te!==null)Pe=te.max.x-te.min.x,ye=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,Be=te.min.x,We=te.min.y,ht=te.isBox3?te.min.z:0;else{let dt=Math.pow(2,-ee);Pe=Math.floor(R.width*dt),ye=Math.floor(R.height*dt),R.isDataArrayTexture?Re=vt.depth:R.isData3DTexture?Re=Math.floor(vt.depth*dt):Re=1,Be=0,We=0,ht=0}Z!==null?(Ne=Z.x,lt=Z.y,It=Z.z):(Ne=0,lt=0,It=0);let bt=pe.convert(V.format),en=pe.convert(V.type),Ie;V.isData3DTexture?($e.setTexture3D(V,0),Ie=$.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?($e.setTexture2DArray(V,0),Ie=$.TEXTURE_2D_ARRAY):($e.setTexture2D(V,0),Ie=$.TEXTURE_2D),xe.activeTexture($.TEXTURE0),xe.pixelStorei($.UNPACK_FLIP_Y_WEBGL,V.flipY),xe.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xe.pixelStorei($.UNPACK_ALIGNMENT,V.unpackAlignment);let un=xe.getParameter($.UNPACK_ROW_LENGTH),pt=xe.getParameter($.UNPACK_IMAGE_HEIGHT),os=xe.getParameter($.UNPACK_SKIP_PIXELS),tn=xe.getParameter($.UNPACK_SKIP_ROWS),Za=xe.getParameter($.UNPACK_SKIP_IMAGES);xe.pixelStorei($.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei($.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei($.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei($.UNPACK_SKIP_ROWS,We),xe.pixelStorei($.UNPACK_SKIP_IMAGES,ht);let Vi=R.isDataArrayTexture||R.isData3DTexture,ls=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let dt=Ge.get(R),Jt=Ge.get(V),Xn=Ge.get(dt.__renderTarget),Mt=Ge.get(Jt.__renderTarget);xe.bindFramebuffer($.READ_FRAMEBUFFER,Xn.__webglFramebuffer),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Xt=0;Xt<Re;Xt++)Vi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,ee,ht+Xt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,_e,It+Xt)),$.blitFramebuffer(Be,We,Be+Pe,We+ye,Ne,lt,Ne+Pe,lt+ye,$.DEPTH_BUFFER_BIT,$.NEAREST);xe.bindFramebuffer($.READ_FRAMEBUFFER,null),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||Ge.has(R)){let dt=Ge.get(R),Jt=Ge.get(V);xe.bindFramebuffer($.READ_FRAMEBUFFER,k),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,O);for(let Xn=0;Xn<Re;Xn++)Vi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.__webglTexture,ee,ht+Xn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dt.__webglTexture,ee),ls?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,It+Xn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Jt.__webglTexture,_e),ee!==0?$.blitFramebuffer(Be,We,Be+Pe,We+ye,Ne,lt,Ne+Pe,lt+ye,$.COLOR_BUFFER_BIT,$.NEAREST):ls?$.copyTexSubImage3D(Ie,_e,Ne,lt,It+Xn,Be,We,Pe,ye):$.copyTexSubImage2D(Ie,_e,Ne,lt,Be,We,Pe,ye);xe.bindFramebuffer($.READ_FRAMEBUFFER,null),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ls?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(Ie,_e,Ne,lt,It,Pe,ye,Re,bt,en,vt.data):V.isCompressedArrayTexture?$.compressedTexSubImage3D(Ie,_e,Ne,lt,It,vt.width,vt.height,Re,bt,vt.data):$.texSubImage3D(Ie,_e,Ne,lt,It,Pe,ye,Re,bt,en,vt):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,_e,Ne,lt,Pe,ye,bt,en,vt.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,_e,Ne,lt,vt.width,vt.height,bt,vt.data):$.texSubImage2D($.TEXTURE_2D,_e,Ne,lt,Pe,ye,bt,en,vt);xe.pixelStorei($.UNPACK_ROW_LENGTH,un),xe.pixelStorei($.UNPACK_IMAGE_HEIGHT,pt),xe.pixelStorei($.UNPACK_SKIP_PIXELS,os),xe.pixelStorei($.UNPACK_SKIP_ROWS,tn),xe.pixelStorei($.UNPACK_SKIP_IMAGES,Za),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&$.generateMipmap(Ie),xe.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){Y=0,K=0,z=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function mu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Gp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=Gp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Gp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new _t(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var H_=new Float64Array(1),I1=new Int32Array(H_.buffer);function gu(i,e){if(e===Oh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===br||e===Fa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===br)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hp(i){let e=new Map,t=new Map,n=i.clone();return Vp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vp(i.children[n],e.children[n],t)}var sc=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new rc(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rc(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ku(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);a=ki.resolveURL(c,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new cr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jp){try{a[st.KHR_BINARY_GLTF]=new Ou(e)}catch(f){s&&s(f);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:a[f]=new yu;break;case st.KHR_DRACO_MESH_COMPRESSION:a[f]=new Bu(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[f]=new zu;break;case st.KHR_MESH_QUANTIZATION:a[f]=new Gu;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function V_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_u=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Sa(h),c.distance=f;break;case"spot":c=new Ma(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},yu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Mu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Su=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}},wu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],pn),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Fu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Uu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},ku=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let x=new ze,g=new q,m=new Ht,v=new q(1,1,1),_=new vs(p.geometry,p.material,u);for(let S=0;S<u;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,x.compose(g,m,v));let M=null;for(let S in l)if(S==="_COLOR_0"){let y=l[S];_.instanceColor=new On(y.array,y.itemSize,y.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let b=_.geometry;M=new Vt,M.name=b.name;for(let w in b.attributes)M.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)M.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&M.setIndex(b.index),M.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)M.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(M.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(M.boundingSphere=b.boundingSphere.clone()),M.drawRange.start=b.drawRange.start,M.drawRange.count=b.drawRange.count,M.userData=Object.assign({},b.userData),_.geometry=M}let y=l[S];M.setAttribute(S,new On(y.array,y.itemSize,y.normalized))}Ot.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},jp="glTF",za=12,Wp={JSON:1313821514,BIN:5130562},Ou=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Wp.JSON){let c=new Uint8Array(e,za+a,o);this.content=n.decode(c)}else if(l===Wp.BIN){let c=za+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=Vu[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Vu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Mr[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},o,c,pn,u)})})}},zu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},ac=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,x=p-c,g=-2*d+3*u,m=d-u,v=1-g,_=m-u+f;for(let M=0;M!==o;M++){let S=a[x+M+o],y=a[x+M+l]*h,b=a[p+M+o],w=a[p+M]*h;r[M]=v*S+_*y+g*b+m*w}return r}},W_=new Ht,Hu=class extends ac{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return W_.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qp={9728:yt,9729:kt,9984:mr,9985:hl,9986:Aa,9987:di},Xp={33071:Nn,33648:Ks,10497:ai},bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q_={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function j_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K_(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vu(t.attributes):e=i.indices+":"+vu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+vu(i.targets[n]);return e}function vu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var J_=new ze,qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new _a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rs(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=bu[s.type],o=Mr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new _t(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=bu[s.type],c=Mr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(x=new c(o,m*d,s.count*d/h),_=new ir(x,d/h),t.cache.add(v,_)),g=new sr(_,l,u%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,u,s.count*l),g=new _t(x,l,p);if(s.sparse!==void 0){let m=bu.SCALAR,v=Mr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,S=new v(a[1],_,s.sparse.count*m),y=new c(a[2],M,s.sparse.count*l);o!==null&&(g=new _t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,w=S.length;b<w;b++){let C=S[b];if(g.setX(C,y[b*l]),l>=2&&g.setY(C,y[b*l+1]),l>=3&&g.setZ(C,y[b*l+2]),l>=4&&g.setW(C,y[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=qp[u.magFilter]||kt,h.minFilter=qp[u.minFilter]||di,h.wrapS=Xp[u.wrapS]||ai,h.wrapT=Xp[u.wrapT]||ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yt&&h.minFilter!==kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Zt(g);m.needsUpdate=!0,d(m)}),t.load(ki.resolveURL(u,r.path),x,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),xi(u,a),u.userData.mimeType=a.mimeType||Y_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new or,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ar,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Li}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let f=s[st.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],pn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zn);let h=r.alphaMode||xu.OPAQUE;if(h===xu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==kn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kn){let f=r.emissiveFactor;o.emissive=new Ae().setRGB(f[0],f[1],f[2],pn)}return r.emissiveTexture!==void 0&&a!==kn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rs(s,f,r),f})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $p(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=K_(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=$p(new Vt,c,t),c.mode===Gn.TRIANGLE_STRIP?u=u.then(d=>gu(d,Fa)):c.mode===Gn.TRIANGLE_FAN&&(u=u.then(d=>gu(d,br))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?X_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,v=c[d];if(g.mode===Gn.TRIANGLES||g.mode===Gn.TRIANGLE_STRIP||g.mode===Gn.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&M?new aa(x,v):new Tt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Gn.LINES)m=new la(x,v);else if(g.mode===Gn.LINE_STRIP)m=new _s(x,v);else if(g.mode===Gn.LINE_LOOP)m=new ca(x,v);else if(g.mode===Gn.POINTS)m=new ha(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&j_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),xi(m,r),g.extensions&&Rs(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rs(s,f[0],r),f[0];let u=new dn;r.extensions&&Rs(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Yl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new ze;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oa(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let _=0,M=u.length;_<M;_++){let S=u[_],y=d[_],b=p[_],w=x[_],C=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,y,b,w,C);if(T)for(let A=0;A<T.length;A++)m.push(T[A])}let v=new va(r,void 0,m);return xi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,J_)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new q().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new rr:c.length>1?h=new dn:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let f=new ze;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new dn;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&Rs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(Hp(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof yn||u instanceof Zt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ns[r.path]===ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ns[r.path]){case ns.weights:h=Ni;break;case ns.rotation:h=Fi;break;case ns.translation:case ns.scale:h=Zi;break;default:n.itemSize===1?h=Ni:h=Zi;break}let f=s.interpolation!==void 0?q_[s.interpolation]:ms,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+ns[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?Hu:ac;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Z_(i,e,t){let n=e.attributes,s=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new q(l[0],l[1],l[2]),new q(c[0],c[1],c[2])),o.normalized){let h=Wu(Mr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new q,l=new q;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let x=Wu(Mr[u.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new _n;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function $p(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Vu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),xi(i,e),Z_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$_(i,e.targets,t):i})}var Kp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var M=m.charCodeAt(_);v[_]=M>96?M-97:M>64?M-39:M+4}for(var S=0,_=0;_<m.length;++_)v[S++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function l(m,v,_,M,S,y,b){var w=m.exports.sbrk,C=M+3&-4,T=w(C*S),A=w(y.length),L=new Uint8Array(m.exports.memory.buffer);L.set(y,A);var N=v(T,M,S,A,y.length);if(N==0&&b&&b(T,C,S),_.set(L.subarray(T,T+M*S)),w(T-w(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var M=_.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(_),S=f.length;S<m;++S)f[S]=d(M);for(var S=m;S<f.length;++S)f[S].object.postMessage({});f.length=m,URL.revokeObjectURL(M)}function x(m,v,_,M,S){for(var y=f[0],b=1;b<f.length;++b)f[b].pending<y.pending&&(y=f[b]);return new Promise(function(w,C){var T=new Uint8Array(_),A=++u;y.pending+=m,y.requests[A]={resolve:w,reject:C},y.object.postMessage({id:A,count:m,size:v,source:T,mode:M,filter:S},[T.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],M,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,_,M,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,M,r.exports[c[S]])},decodeIndexBuffer:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,M)},decodeIndexSequence:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,M)},decodeGltfBuffer:function(m,v,_,M,S,y){l(r,r.exports[h[S]],m,v,_,M,r.exports[c[y]])},decodeGltfBufferAsync:function(m,v,_,M,S){return f.length>0?x(m,v,_,h[M],c[S]):a.then(function(){var y=new Uint8Array(m*v);return l(r,r.exports[h[M]],y,m,v,_,r.exports[c[S]]),y})}}})();var Xu={brass:[.94,.56,.18,.15,1,0],brass_raw:[.7,.45,.19,.32,1,0],goldplate:[.98,.62,.24,.16,1,0],silver:[.93,.925,.91,.12,1,0],nickel:[.7,.68,.64,.17,1,0],steel:[.56,.57,.59,.26,1,0],copper:[.86,.37,.2,.16,1,0],bronze:[.76,.5,.23,.28,1,0],bronze_dark:[.2,.12,.062,.42,1,0],string_steel:[.7,.7,.7,.3,1,0],string_wound:[.74,.66,.52,.35,1,0],grenadilla:[.017,.013,.012,.27,0,0],ebony:[.016,.0135,.0125,.36,0,0],cork:[.5,.3,.14,.85,0,0],cane:[.72,.52,.24,.5,0,0],thread_red:[.42,.016,.03,.6,0,0],ivory:[.82,.78,.68,.35,0,0],black_metal:[.02,.02,.022,.4,.5,0],black_lacquer:[.012,.012,.013,.12,0,0],rubber:[.03,.03,.03,.8,0,0],leather:[.11,.05,.025,.6,0,0],felt:[.86,.83,.76,.95,0,0],felt_red:[.5,.03,.04,.95,0,0],drumhead:[.84,.81,.74,.42,0,0],drumhead_coated:[.88,.875,.85,.7,0,0],pearl_red:[.45,.012,.02,.16,0,0],shell_white:[.86,.85,.82,.2,0,0],horsehair:[.86,.8,.66,.55,0,0],spruce:[.54,.2,.046,.2,0,1],maple_flame:[.36,.088,.017,.18,0,2],maple_red:[.2,.022,.012,.16,0,2],rosewood:[.24,.066,.026,.3,0,1],boxwood:[.5,.27,.09,.35,0,1],maple_pale:[.66,.45,.23,.4,0,1],walnut:[.16,.07,.03,.35,0,1],harp_maple:[.55,.27,.09,.22,0,2],plaster:[.8,.8,.8,.62,0,0]},$u={violin:/^string_/,viola:/^string_/,cello:/^string_/,bass:/^string_/,harp:/^(string_|ivory|thread_red)/,timpani:/^drumhead/,bassdrum:/^drumhead/,snare:/^drumhead/,tambourine:/^(drumhead|bronze|silver)/,xylophone:/^rosewood/,triangle:/^steel/,cymbals:/^bronze/,tamtam:/^bronze/,castanets:/^grenadilla/,woodblock:/^maple_pale/,whip:/^maple_pale/,oboe:/^cane/,bassoon:/^cane/,clarinet:/^cane/,flute:/^goldplate/,piccolo:/^goldplate/},Q_="fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))";function Sr({close:i=!1,vib:e=!1,grain:t=i}={}){let n=new Li({color:16777215,roughness:1,metalness:1,envMapIntensity:1});return i||(n.defines={...n.defines,INST:1}),t&&(n.defines={...n.defines,GRAIN:1}),n.userData.u={uReal:{value:0},uGlow:{value:new Ae(0,0,0)},uO:{value:new Ye(0,0,0,1)},uHouse:{value:1},uXray:{value:0},uShow:{value:1},uPulse:{value:new Ye(0,0,0,0)},uLip:{value:new Ye(0,0,0,0)},uEdge:{value:new Le(0,0)}},e&&Object.assign(n.userData.u,{uVb:{value:new Ye(0,0,0,1)},uVa:{value:0},uVs:{value:0},uVt:{value:1}}),n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        if (sw < .996 && ${Q_} > sw) discard;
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
        #include <opaque_fragment>`),s.fragmentShader.includes("gGl * mix")||console.warn("shader hook miss")},n.customProgramCacheKey=()=>"inst"+(i?1:0)+(e?"v":"")+(t?"g":""),n}function ju(i){let e=new bs,t=(a,o,l,c,h)=>{let f=new Tt(new Ii(l,c),new kn({color:new Ae(a).multiplyScalar(o),side:2}));f.position.set(...h),f.lookAt(0,0,0),e.add(f)},n=new Tt(new ga(20,32,16),new rn({side:1,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec3 d; void main(){ float y = d.y; float v = mix(.7, .3, smoothstep(-1., -.45, y)) * (1. - .55 * smoothstep(-.25, .6, d.x)); v = mix(v, .07 + .12 * smoothstep(.2, 1., d.z), smoothstep(-.42, -.05, y)); v = mix(v, .42, smoothstep(.0, .12, y)); v = mix(v, .22, smoothstep(.2, .5, y)); v = mix(v, .8, smoothstep(.62, 1., y)); gl_FragColor = vec4(vec3(v) * vec3(.97, .985, 1.03), 1.); }"}));e.add(n),t("#ffffff",9,9,4,[-7,8,7]),t("#fff6ea",7,2.2,9,[10,3,4]),t("#eef4ff",5,10,3,[3,7,-10]),t("#ffffff",3.4,1.4,8,[-11,2,-3]),t("#fdfbf6",2.4,8,2.4,[-2,1.4,12]),t("#fffdf8",5.5,1.5,7,[5.2,2.6,9.5]);let s=new vr(i),r=s.fromScene(e,.012,.1,60).texture;return s.dispose(),e.traverse(a=>{a.geometry&&(a.geometry.dispose(),a.material.dispose())}),r}var ey=8,Yp=`
  uniform float uT, uRest; uniform sampler2D uWave; uniform vec4 uP[N]; uniform vec4 uC[N];
  float rest(vec2 q){ float r = length(q - vec2(0., .2)), r2 = length(q - vec2(-6.5, -9.));
    return (sin(r * 5.2) * .5 + sin(r * 10.4 + 1.) * .16 + sin(r2 * 3.1) * .34) * smoothstep(.6, 3.4, r) * (1. - smoothstep(13., 26., r)); }
  // cell: 그물 한 칸 크기(칸보다 잔 물결은 솟지 않게, 가장자리가 톱니로 찢어지지 않아요) · full: 1 = 녹음 그대로의 파형(빛을 받는 결), 0 = 낮은 배음만(실제 솟아오르는 높이)
  float H(vec2 q, float full, float cell){ float h = rest(q) * .026 * uRest;
    for (int i = 0; i < N; i++) { if (uP[i].z < .002) continue; float r = length(q - uP[i].xy); if (r > 5.5) continue;
      float env = smoothstep(.22, .95, r) * (1. - smoothstep(1.6, 5.4, r)) * uP[i].z; vec2 s = textureLod(uWave, vec2(r / uC[i].w - uT * .5, (uP[i].w + .5) / 32.), 0.).rg * 2. - 1.;
      h += mix(s.g, s.r, full) * env * (1. - smoothstep(.07, .26, cell / uC[i].w)) * .115 * clamp(uC[i].w, .3, 1.5); }
    return h; }`;function Jp(i,e){let t=[90,150,220][i],n=i===0?5:ey,s=i===0?26:48,r=new Ii(2,2,t,t),a=r.attributes.position;for(let d=0;d<a.count;d++)a.setXYZ(d,a.getX(d),0,-a.getY(d));let o=new Ki(new Uint8Array(256*32*4).fill(128),256,32,wn);o.wrapS=ai,o.minFilter=o.magFilter=kt,o.needsUpdate=!0;let l=d=>Array.from({length:d},()=>new Ye),c={uT:{value:0},uWave:{value:o},uP:{value:l(n)},uC:{value:l(n)},uS:{value:l(s)},uSn:{value:0},uHouse:{value:1},uBg:{value:new Ae("#e7eaef")},uRest:{value:1},uReach:{value:0},uVeil:{value:new Ye(1,2,0,0)},uVh:{value:128},uEye:{value:new q},uMid:{value:new q(0,-3.4,.36)}};e&&Object.assign(c,{uSM:{value:null},uSX:{value:new ze},uSK:{value:new Ye(0,1,1,1)}});let h=`
      #define TAPS(p) ${/Windows/.test(navigator.userAgent)?"textureGrad(uSM, p, vec2(0.), vec2(0.))":"textureLod(uSM, p, 0.)"}
      uniform sampler2DShadow uSM; uniform mat4 uSX; uniform vec4 uSK;
      float shade(vec3 w){ if (uSK.x < .5) return 1.; vec3 s = (uSX * vec4(w, 1.)).xyz; if (s.x < .001 || s.y < .001 || s.x > .999 || s.y > .999) return 1.; s.z = min(s.z, .9999) - .0006; float a = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), n1 = 0., n2 = 0., sh = 0.;
        for (int i = 0; i < 5; i++) { float r = sqrt((float(i) + .5) / 5.) * .12, t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * r * uSK.yz; n1 += TAPS(vec3(s.xy + o, s.z - .16 * uSK.w)); n2 += TAPS(vec3(s.xy + o, s.z - .75 * uSK.w)); }
        float R = .01 + .035 * (1. - n1 * .2) + .075 * (1. - n2 * .2);
        for (int i = 0; i < TAP; i++) { float r = sqrt((float(i) + .5) / float(TAP)) * R, t = a + float(i) * 2.39996; sh += TAPS(vec3(s.xy + vec2(cos(t), sin(t)) * r * uSK.yz, s.z)); }
        return sh / float(TAP); }`,f=new rn({uniforms:c,defines:{N:n,NS:s,TAP:i>1?24:14},vertexShader:`${Yp} uniform vec3 uMid; varying vec3 vW; void main(){ vec2 a = abs(position.xz), c = (uMid.z + 3.2 * (1. - uMid.z) * pow(a, vec2(2.2))) * ${(68/t).toFixed(4)}; vec3 p = vec3(0.); p.xz = uMid.xy + sign(position.xz) * (a * uMid.z + pow(a, vec2(3.2)) * (1. - uMid.z)) * 34.; p.y = H(p.xz, 0., max(c.x, c.y)); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${Yp} uniform float uHouse, uReach; uniform vec3 uBg, uEye; uniform vec4 uVeil, uS[NS]; uniform float uVh; uniform int uSn; varying vec3 vW;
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
      }`}),u=new Tt(r,f);return u.frustumCulled=!1,u.renderOrder=2,{mesh:u,u:c,N:n,wave:o}}function Zp(i,e,t,n){let s=o=>{let l=new Float32Array(256),c=0;for(let h=0;h<256;h++){let f=0;for(let u=0;u<Math.min(o,t.length);u++)f+=t[u]*Math.sin(2*Math.PI*(u+1)*h/256+(n?n[u]||0:u*.6));l[h]=f,c=Math.max(c,Math.abs(f))}return l.map(h=>h/(c||1))},r=s(12),a=s(2);return oc(i,e,r,a),{a:r,b:a}}function oc(i,e,t,n){let s=i.image.data;for(let r=0,a=e*1024;r<256;r++,a+=4)s[a]=128+126*t[r],s[a+1]=128+126*n[r];i.needsUpdate=!0}var ln={wood:{name:"목관악기",c:[0,.42,.22],css:"#0a7d5c"},strings:{name:"현악기",c:[.42,.05,.08],css:"#c2334d"},brass:{name:"금관악기",c:[.55,.42,.02],css:"#8a6a00"},perc:{name:"타악기",c:[.03,.11,.68],css:"#2457e6"}},rt={piccolo:{f:"wood",ko:"피콜로",en:"Piccolo",at:[[3.9,-17]],y:1.5,s:1.7,r:[8,14,-14],lr:[0,10,74]},flute:{f:"wood",ko:"플루트",en:"Flute",at:[[4.05,-7],[4,-25.5]],y:1.36,s:1.35,r:[8,12,-12],lr:[0,10,74]},oboe:{f:"wood",ko:"오보에",en:"Oboe",at:[[4,5],[4,14]],y:1.12,s:1.35,r:[14,-6,6],lr:[0,-8,5]},clarinet:{f:"wood",ko:"클라리넷",en:"Clarinet",at:[[5.05,-13],[5.05,-5]],y:1.4,s:1.35,r:[14,6,-6],lr:[0,6,-4]},bassoon:{f:"wood",ko:"바순",en:"Bassoon",at:[[5.05,5],[5.05,14]],y:1.4,s:1,r:[0,-10,16],lr:[0,-8,6]},violin:{f:"strings",ko:"바이올린",en:"Violin",at:[[2,-76],[2,-46],[2.95,-78],[2.95,-58],[2.95,-39],[3.9,-74],[3.9,-58],[3.95,-42]],y:1.1,s:1.3,r:[-10,24,-10],lr:[-6,10,0]},viola:{f:"strings",ko:"비올라",en:"Viola",at:[[2,-14],[2,16],[2.95,-8],[2.95,10]],y:1.02,s:1.25,r:[-10,2,6],lr:[-6,0,0]},cello:{f:"strings",ko:"첼로",en:"Cello",at:[[2.1,48],[2.2,78],[3.1,34],[3.15,56],[3.2,76]],y:.66,s:1,r:[-12,-22,5],lr:[-6,-8,0]},bass:{f:"strings",ko:"더블베이스",en:"Double bass",at:[[4.5,52],[4.55,66],[4.6,80]],y:.97,s:1,r:[-7,-30,4],lr:[-6,-14,0]},harp:{f:"strings",ko:"하프",en:"Harp",at:[[5,-64]],y:.95,s:1,r:[0,38,0],lr:[0,24,0]},horn:{f:"brass",ko:"호른",en:"Horn",at:[[6.1,-30],[6.1,-22],[6.1,-14]],y:1.35,s:1.2,r:[0,14,0]},trumpet:{f:"brass",ko:"트럼펫",en:"Trumpet",at:[[6.1,-4],[6.1,4]],y:1.62,s:1.35,r:[6,8,-6],lr:[0,6,0]},trombone:{f:"brass",ko:"트롬본",en:"Trombone",at:[[6.05,17],[6.05,28]],y:1.5,s:1,r:[4,6,-10],lr:[0,4,0]},tuba:{f:"brass",ko:"튜바",en:"Tuba",at:[[6.05,40]],y:1,s:1.05,r:[0,-18,0]},timpani:{f:"perc",ko:"팀파니",en:"Timpani",cel:19,at:[[7.3,3]],y:.45,s:1,r:[0,0,0]},bassdrum:{f:"perc",ko:"큰북",en:"Bass drum",at:[[7.5,18]],y:.75,s:1,r:[0,-20,0]},cymbals:{f:"perc",ko:"심벌즈",en:"Cymbals",at:[[7.45,-8]],y:1.5,s:1.15,r:[0,0,0]},tambourine:{f:"perc",ko:"탬버린",en:"Tambourine",at:[[7,-36]],y:1.55,s:1.35,r:[10,18,0]},triangle:{f:"perc",ko:"트라이앵글",en:"Triangle",at:[[7,-42.5]],y:1.5,s:1.35,r:[0,18,0]},snare:{f:"perc",ko:"작은북",en:"Snare drum",cel:20,at:[[7.4,-17]],y:.55,s:1.15,r:[0,12,0]},woodblock:{f:"perc",ko:"우드블록",en:"Chinese block",at:[[7.3,-24]],y:1.3,s:1.5,r:[16,14,0]},xylophone:{f:"perc",ko:"실로폰",en:"Xylophone",cel:27,caz:-20,at:[[6.55,-52]],y:.47,s:1,r:[0,30,0]},castanets:{f:"perc",ko:"캐스터네츠",en:"Castanets",at:[[7.3,-30]],y:1.5,s:1.9,r:[10,14,0]},tamtam:{f:"perc",ko:"공(탐탐)",short:"탐탐",en:"Tam-tam",at:[[7.6,31]],y:.8,s:1,r:[0,-24,0]},whip:{f:"perc",ko:"채찍(휩)",short:"채찍",en:"Whip",at:[[7.6,42]],y:1.4,s:1.4,r:[0,-20,10]}},je=Object.keys(rt),ty={piccolo:[.02,.46,.46],flute:[0,.46,.34],oboe:[.07,.47,.12],clarinet:[0,.36,.26],bassoon:[.08,.29,.1],violin:[.52,.07,.08],viola:[.43,.05,.115],cello:[.36,.04,.06],bass:[.24,.02,.07],harp:[.5,.14,.22],trumpet:[.62,.5,.04],horn:[.55,.34,.04],trombone:[.52,.26,.02],tuba:[.36,.22,.02]},Ku=i=>ln[i].c,lc=i=>ty[i]||ln[rt[i].f].c,Yu={piccolo:[-16,10,.6,0],flute:[14,17,.62,1],oboe:[-20,18,.7,0],clarinet:[12,23,.7,1],bassoon:[-12,15,.76,0],violin:[-12,15,.66,3],viola:[24,15,.66,0],cello:[4,15,.74,3],bass:[-36,12,.8,2],harp:[38,12,.8,0],horn:[16,13,.58,1],trumpet:[-28,15,.5,0],trombone:[20,9,.5,0],tuba:[28,15,.66,0],timpani:[-12,24,.6],bassdrum:[-26,13,.7],cymbals:[-20,18,.5],tambourine:[8,13,.5],triangle:[-24,13,.66],snare:[-30,17,.54],woodblock:[-24,14,.5],xylophone:[36,26,.66],castanets:[4,13,.46],tamtam:[-32,17,.74],whip:[12,13,.56]},Qp={oboe:[0,-8,-38,-52],clarinet:[0,6,38,52],flute:[0,10,52,27],piccolo:[0,10,52,27],bassoon:[0,-8,-24,-46]},Ju={land:{d:8.38,az:0,el:25,w:3.47,h:3.07,tgt:[0,.55,0],at:{timpani:{x:-1.38,z:-3.67,r:[0,0,0]},bassdrum:{x:.37,z:-3.85,r:[0,-14,0]},tamtam:{x:1.81,z:-3.95,r:[0,-24,0]},xylophone:{x:-.95,z:.08,r:[0,14,0]},snare:{x:.07,z:.08,r:[0,10,0]},cymbals:{x:.62,z:1.78,y:1.24,r:[0,10,0]},whip:{x:1.11,z:2.04,y:1.39,r:[0,-14,8]},tambourine:{x:-.59,z:4.25,y:1.865,r:[4,18,0]},triangle:{x:-.2,z:3.72,y:1.55,r:[0,14,0]},woodblock:{x:.21,z:4.25,y:1.84,r:[18,14,0]},castanets:{x:.42,z:5.08,y:2.43,r:[6,14,0]}}},port:{d:14.3,az:0,el:27,w:3.32,h:3.92,tgt:[0,.5,0],at:{timpani:{x:-1.35,z:-3.38,r:[0,0,0]},bassdrum:{x:.21,z:-3.45,r:[0,-10,0]},tamtam:{x:1.52,z:-3.51,r:[0,-22,0]},xylophone:{x:-1.07,z:.1,r:[0,14,0]},snare:{x:.01,z:.06,r:[0,10,0]},cymbals:{x:.6,z:3.07,y:1.96,r:[0,10,0]},whip:{x:1.11,z:3.43,y:2.14,r:[0,-14,8]},tambourine:{x:-.66,z:7.2,y:3.49,r:[4,18,0]},triangle:{x:-.25,z:6.51,y:3.14,r:[0,14,0]},woodblock:{x:.2,z:7.55,y:3.74,r:[18,14,0]},castanets:{x:.45,z:8.82,y:4.55,r:[6,14,0]}}}};var mt=Math.PI/180,at=q,Yt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),cc=i=>new Promise(e=>setTimeout(e,i)),wr=new Ht,em=new Ht,ny=new ze,hc=new Cn,Lt=new at,iy=new at,Ga=new at,Ha=(i,e=new Ht)=>e.setFromEuler(hc.set(i[0]*mt,i[1]*mt,i[2]*mt)),Tr=new at(-5.4,6,4.2).normalize(),Zu=new at().crossVectors(new at(0,1,0),Tr).normalize(),tm=new at().crossVectors(Tr,Zu),sm={wood:new Ae("#0a8a60"),strings:new Ae("#d02a48"),brass:new Ae("#b58200"),perc:new Ae("#2458e6")},sy={...sm,brass:new Ae("#ffae00"),wood:new Ae("#0fb980")},ry=["cello","bass","harp","timpani","bassdrum","snare","xylophone","tamtam"],uc=[];for(let i=-1;i<2;i++)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)(i||e||t)&&uc.push([i,e,t]);function nm(i,e){let t=uc.map(()=>-1e9),n=uc.map(()=>new at);for(let s of i){let r=s.attributes.position.array,a=r.length>9e4?6:3;for(let o=0;o<r.length;o+=a){let l=r[o],c=r[o+1],h=r[o+2];for(let f=0;f<26;f++){let u=uc[f],d=l*u[0]+c*u[1]+h*u[2];d>t[f]&&(t[f]=d,n[f].set(l,c,h))}}}return n.map(s=>s.sub(e))}function ay(){try{let i=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!i)return"none";let e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER)),n=i.getExtension("WEBGL_lose_context");return n&&n.loseContext(),t}catch{return""}}function oy(){let i=new URLSearchParams(location.search).get("tier");if(i)return i==="flat"?-1:+i;let e=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4,n=matchMedia("(pointer:coarse)").matches;if(/iPad|iPhone|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)return 1;if(n)return e<=4||t<=6?0:1;let r=ay();return r==="none"||/swiftshader|basic render|llvmpipe|softpipe|software/i.test(r)?-1:/intel|iris|\buhd\b|radeon(\(tm\))? (graphics|vega|r\d)|vega \d+ graphics|adreno|mali/i.test(r)?1:2}function ly(i){let e=i.attributes.position.array,t=i.attributes.normal.array,n=i.index?i.index.array:e.map((h,f)=>f).slice(0,e.length/3),s=new Map,r=new Uint32Array(e.length/3),a=[],o=new at,l=new at,c=new at;for(let h=0;h<r.length;h++){let f=Math.round(e[h*3]*2e4)+","+Math.round(e[h*3+1]*2e4)+","+Math.round(e[h*3+2]*2e4),u=s.get(f);u==null&&(s.set(f,u=a.length),a.push(new at)),r[h]=u}for(let h=0;h<n.length;h+=3)o.fromArray(e,n[h]*3),l.fromArray(e,n[h+1]*3).sub(o),c.fromArray(e,n[h+2]*3).sub(o),l.cross(c),a[r[n[h]]].add(l),a[r[n[h+1]]].add(l),a[r[n[h+2]]].add(l);a.forEach(h=>h.normalize());for(let h=0;h<r.length;h++)a[r[h]].toArray(t,h*3)}var cy=new Ae,im={viola:[.86,.78,.72],cello:[.78,.64,.55],bass:[.62,.5,.42]},hy=(i,e)=>im[i]&&e[5]?e.map((t,n)=>n<3?t*im[i][n]:t):e,uy=new Ae("#fefeff"),fc=class extends EventTarget{constructor(e,t,n=0){super(),this.V3=at,this.base=t,this.canvas=e,this.tier=n?0:oy(),this.flat=n>1||this.tier<0,this.flat&&(this.tier=0);let s;if(!this.flat)try{s=new tc({canvas:e,antialias:this.tier>0,powerPreference:"high-performance",stencil:!1})}catch(l){console.warn("3D를 켜지 못해 그림으로 보여 줘요",l),this.flat=!0,this.tier=0}this.flat&&(s={setPixelRatio(){},getPixelRatio:()=>1,setSize(){},render(){}},this.fl=document.createElement("div"),this.fl.id="flat",e.before(this.fl),this.fi=[]),this.r=s,s.toneMapping=Ta,s.toneMappingExposure=1,s.outputColorSpace=Ft,this.dprMax=[1.25,1.6,2][this.tier],this.scale=1,this.scene=new bs,this.dim=new Ae("#0b0d14"),this.lit=new Ae("#e7eaef"),this.scene.background=this.dim.clone(),this.flat||(this.scene.environment=ju(s)),this.cam=new $t(30,1,.05,90),this.cast=!this.flat&&this.tier>0;let r=this.key=new Qi("#fff6ea",2.5);r.position.copy(Tr).multiplyScalar(20),this.scene.add(r,r.target);let a=this.fill=new Qi("#e6efff",.35);if(a.position.set(6,3,2),this.scene.add(a),this.ter=Jp(this.tier,this.cast),this.scene.add(this.ter.mesh),this.cast){let l=s.shadowMap,c=r.shadow;l.enabled=!0,l.type=Ms,l.autoUpdate=!1,r.castShadow=!0,c.mapSize.setScalar(this.tier>1?2048:1024),c.radius=2.4,this.ter.u.uSX.value=c.matrix}this.house=0,this.houseT=0,this.dark=!0,this.grp=0,this.missing=[],this.live={},this.sky(),this.level={},this.levelT={},this.real={},this.realT={},this.show={},this.showT={},je.forEach(l=>{this.level[l]=this.levelT[l]=0,this.real[l]=this.realT[l]=0,this.show[l]=this.showT[l]=1}),this.items={},this.pick=[],this.view={az:0,el:16*mt,dist:15,tgt:new at(0,.9,-3.6)},this.lens=this.lensT=1,this.goal={...this.view,tgt:this.view.tgt.clone()},this.off={x:0,y:0},this.offT={x:0,y:0},this.ghost={v:0,vT:0,id:"oboe",x:0,z:.9},this.close=null,this.mix=0,this.mixT=0,this.t=0,this.dirty=2,this.busy=0,this.bindInput(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e.parentElement),this.loader=new sc().setMeshoptDecoder(Kp),this.last=performance.now(),this.slow=0,this.still=matchMedia("(prefers-reduced-motion:reduce)").matches,e.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.gone=!0,this.dispatchEvent(new Event("lost"))}),e.addEventListener("webglcontextrestored",()=>{this.gone=!1,this.scene.environment=ju(this.r),this.resize(),this.moving=1,this.dirty=3,this.dispatchEvent(new Event("back"))});let o=l=>{this.raf=requestAnimationFrame(o),l-this.last>(this.flat?30:10.4)&&this.frame(l)};this.raf=requestAnimationFrame(o)}resize(){let e=this.canvas.parentElement,t=e.clientWidth,n=e.clientHeight;!t||!n||(this.w=t,this.h=n,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dprMax)*this.scale),this.r.setSize(t,n,!1),this.cam.aspect=t/n,this.dirty=2)}sky(){let e="#"+this.scene.background.getHexString(),t=this.house<.5;e!==this.skyC&&(this.skyC=e,document.documentElement.style.setProperty("--sky",e)),t!==this.dark&&(this.dark=t,this.dispatchEvent(new CustomEvent("house",{detail:t})))}file(e,t){return`${this.base}m/${this.meta[e]&&this.meta[e].file||e}.${t}.glb`}get mid(){return this.tier<2||Math.min(innerWidth,innerHeight)<600}async load(e,t=3){for(let n=0;;n++)try{return await this.loader.loadAsync(e)}catch(s){if(n>=t-1||s&&s.response&&s.response.status===404)throw s;await cc(500+n*1400)}}async geo(e,t){if(this.flat){let a=this.meta[e].box,o=new at(...a[0]),l=new at(...a[1]),c=o.clone().min(l),h=o.clone().max(l),f=new Ji(h.x-c.x,h.y-c.y,h.z-c.z);return f.translate((c.x+h.x)/2,(c.y+h.y)/2,(c.z+h.z)/2),{"":f}}let n;if(t===0&&this.mid&&!(this.noMid&&this.noMid[e]))try{n=await this.load(this.file(e,"m"),1)}catch{(this.noMid=this.noMid||{})[e]=1}n||(n=await this.load(this.file(e,t))),n.scene.updateMatrixWorld(!0);let s=new Map;n.scene.traverse(a=>{if(!a.isMesh)return;let o=(a.material.name||"").replace(/^g_/,"").replace(/\.\d+$/,""),l=hy(e,Xu[o]||Xu.plaster),c="";for(let A=a;A&&!c;A=A.parent){let L=A.userData&&A.userData.name||A.name||"";/^[SM]\./.test(L)&&(c=L)}if(t&&/^M\.bow\./.test(c))return;let h=/\.V(\.|$)/.test(c),f=h?255:$u[e]&&$u[e].test(o)?254:o==="spruce"&&rt[e].f==="strings"?90:0,u=t&&/^string/.test(o),d=a.geometry,p=new Vt,x=d.attributes.position.count,g=new Float32Array(x*3),m=new Float32Array(x*3),v=new Float32Array(x*2),_=new Uint8Array(x*4),M=new Uint8Array(x*4),S=new at,y=new qe().getNormalMatrix(a.matrixWorld),b=d.attributes,w=b.color;for(let A=0;A<x;A++){S.fromBufferAttribute(b.position,A).applyMatrix4(a.matrixWorld).toArray(g,A*3),S.fromBufferAttribute(b.normal,A).applyMatrix3(y).normalize().toArray(m,A*3),b.uv&&(v[A*2]=b.uv.getX(A),v[A*2+1]=b.uv.getY(A));let L=u||!w?1:w.getX(A);_[A*4]=Math.sqrt(l[0])*255,_[A*4+1]=Math.sqrt(l[1])*255,_[A*4+2]=Math.sqrt(l[2])*255,_[A*4+3]=L*255,M[A*4]=l[3]*255,M[A*4+1]=l[4]*255,M[A*4+2]=l[5]*100,M[A*4+3]=f}p.setAttribute("position",new _t(g,3)),p.setAttribute("normal",new _t(m,3)),p.setAttribute("aUv",new _t(v,2)),p.setAttribute("aAlb",new _t(_,4,!0)),p.setAttribute("aMat",new _t(M,4,!0)),p.setIndex(d.index?new _t(new Uint32Array(d.index.array),1):null),o==="copper"&&ly(p);let C=/^M\.([^.]+)/.exec(c),T=t===0?C?"M:"+C[1]+(h?":V":""):h?"V":"":"";s.has(T)||s.set(T,[]),s.get(T).push(p),d.dispose()});let r={};for(let[a,o]of s)r[a]=o.length>1?mu(o):o[0];return r}place(e,t){let n=rt[e],s=n.at[t][0]*.8,r=n.at[t][1]*.92,a=Math.sin(r*mt)*s,o=-Math.cos(r*mt)*s+(s>0,0);return[a,o]}async loadStage(e){let t;for(let h=0;!t;h++)try{let f=await fetch(this.base+"meta.json");if(!f.ok)throw new Error("meta "+f.status);t=await f.json()}catch(f){if(h>2)throw f;await cc(600+h*1400)}this.meta=t;let n=new URLSearchParams(location.search).get("standin");n&&je.forEach(h=>{t[h]||(t[h]={...t[n],file:n})});let s=je.filter(h=>t[h]);this.flat&&s.forEach(h=>{t[h].air=[],t[h].mv={}});let r=0,a=s.slice(),o=[],l=async(h,f)=>{try{await this.addStage(h,(await this.geo(h,1))[""]),this.dirty=2}catch(u){f?(console.warn(h,u),this.missing.push(h)):o.push(h)}},c=async()=>{for(;a.length;)await l(a.shift()),e&&e(++r/s.length)};if(await Promise.all([c(),c(),c(),c()]),o.length){await cc(1200);for(let h of o)await l(h,!0)}this.ids=s,this.shDirty=1,this.moving=1,this.dirty=3,this.warm()}warm(){if(this.flat||this.warmed)return;let e=new Vt;for(let[n,s]of[["position",3],["normal",3],["aUv",2],["aAlb",4],["aMat",4]])e.setAttribute(n,new _t(new Float32Array(9/3*s),s));let t=this.warmed=new dn;[!1,!0].forEach(n=>{let s=new Tt(e,Sr({close:!0,vib:n}));s.receiveShadow=this.cast,t.add(s)});try{this.r.compileAsync(t,this.cam,this.scene).catch(()=>{})}catch{}}async addStage(e,t){let n=rt[e],s=this.tier===0?n.at.slice(0,Math.ceil(n.at.length/2)):n.at;t.computeBoundingBox();let r=t.boundingBox,a=r.getCenter(new at),o=r.getSize(new at),l=Sr({grain:this.tier>0});this.origin(e,r,l);let c=new vs(t,l,s.length);c.frustumCulled=!1,c.castShadow=c.receiveShadow=this.cast;let h=new On(new Float32Array(s.length*4),4),f=new On(new Float32Array(s.length).fill(1),1);t.setAttribute("aInst",h),t.setAttribute("aFade",f),this.scene.add(c);let u=this.items[e]={id:e,I:n,inst:c,ia:h,fa:f,c:a,sz:o,ex:nm([t],a),at:s.map((d,p)=>{let[x,g]=this.place(e,p);return{x,z:g,ry:(Math.abs(x)>.5?(x>0?-1:1)*Math.min(.5,Math.abs(x)*.12):0)+n.r[1]*mt,ph:p*1.7+x,q:new Ht,S:n.s,f:1}}),s:n.s};return this.pose(u,0),this.pick.push(u),u}origin(e,t,n){let s=this.meta[e],r=s.hs,a=["embouchure","embouchure_hole","reed","mouthpiece","bridge","strings","head","bars","striking_point"].find(c=>r[c]),o=new at(...s.air[0]&&s.air[0][0]||r[a]||Object.values(r)[0]||[0,0,0]),l=0;for(let c of[t.min.x,t.max.x])for(let h of[t.min.y,t.max.y])for(let f of[t.min.z,t.max.z])l=Math.max(l,o.distanceTo(new at(c,h,f)));n.userData.u.uO.value.set(o.x,o.y,o.z,l)}seatY(e){return Math.max(e.I.y,e.sz.y*e.s/2+.02)}pose(e,t){let n=e.I,s=this.level[e.id],r=this.show[e.id],a=e.lc,o=a?this.mix:0,l=!this.flat&&this.close&&this.close.ready&&this.close.id===e.id;e.open=l,e.at.forEach((c,h)=>{let f=e.s,u=c.x,d=c.z,p=this.seatY(e);c.q.setFromEuler(hc.set(n.r[0]*mt,c.ry,n.r[2]*mt)),c.f=(a&&h?r*Math.max(0,1-o*1.8):r)*(1-(c.m||0)),a&&!h&&(u+=(a.x-u)*o,d+=(a.z-d)*o,p+=(a.y-p)*o,f+=(a.s-f)*o,c.q.slerp(a.q,o)),c.p=[u,p,d],c.S=f;let x=l&&!h?0:c.f,g=x<.004?0:f;wr.copy(c.q),!this.still&&s>.01&&wr.multiply(em.setFromAxisAngle(Ga.set(0,0,1),s*.02*Math.sin(t*2.3+c.ph))),Lt.copy(e.c).multiplyScalar(-g).applyQuaternion(wr),Lt.x+=u,Lt.z+=d,Lt.y+=p+(this.still?0:s*.03*Math.sin(t*3.1+c.ph)),e.inst.setMatrixAt(h,ny.compose(Lt,wr,iy.setScalar(g))),e.fa.setX(h,x)}),e.inst.instanceMatrix.needsUpdate=!0,e.fa.needsUpdate=!0}put(e,t,n){e.line=t;let s=Ha(t.r);(n||!e.lc||this.mix<.02)&&(e.lc={x:t.x,y:t.y,z:t.z,s:t.s,q:s}),this.moving=1}lineup(e,{real:t=!0,now:n=!1,minW:s=.16,el:r=33,gapY:a=.85,lift:o=0,sep:l=0}={}){let c=this.w/this.h,h=e.length,f=h>6?c<1?3:2:1,u=Math.ceil(h/f),d=e.map(_=>this.items[_]).filter(Boolean),p=0,x=9,g=[];s==="auto"&&(s=Math.max(...d.map(_=>Math.max(_.sz.x,_.sz.y,_.sz.z)*(t?_.s:0)))*.235);for(let _=0;_<f;_++){let M=d.slice(_*u,(_+1)*u),S=0,y=M.map(w=>{let C=w.I.lr||[0,w.I.r[1]*.5,0],T=new Ht().setFromEuler(new Cn(...C.map(O=>O*mt))),A=new Qt(w.sz.clone().multiplyScalar(-.5),w.sz.clone().multiplyScalar(.5)).applyMatrix4(new ze().makeRotationFromQuaternion(T)).getSize(new at),L=Math.max(A.x,A.y),N=t?1:Math.pow(.62/L,.72),k=Math.max(s,A.x*N);return S+=k,{it:w,lr:C,s:N,wd:k,h:A.y*N}}),b=l?.04:Math.max(.14,.1+.3/M.length);x=Math.min(x,...y.map((w,C)=>C?(w.wd+y[C-1].wd)/2+b:9)),S+=b*(M.length-1),g.push({L:y,w:S,gap:b}),p=Math.max(p,S)}let m=0;g.forEach(_=>_.L.forEach(M=>{m=Math.max(m,M.h)}));let v=f>1?(m*Math.cos(r*mt)+a)/Math.sin(r*mt):0;return g.forEach((_,M)=>{let S=-_.w/2;_.L.forEach(y=>{this.put(y.it,{x:S+y.wd/2,z:.4-(f-1-M)*v+v*(f-1)*.5,y:y.h/2+.03+o,s:y.s,r:y.lr,h:y.h,w:y.wd},n),S+=y.wd+_.gap,m=Math.max(m,y.h)})}),this.foc=null,this.lineIds=e,this.mixT=1,this.moving=1,n&&(this.mix=1,je.forEach(_=>{this.show[_]=e.includes(_)?1:0})),je.forEach(_=>{this.showT[_]=e.includes(_)?1:0}),this.dirty=2,{W:p,H:m,rows:f,dz:v,L:x}}percStage({fx:e=1,fy:t=1,port:n=this.w<this.h,now:s=!1}={}){let r=n?Ju.port:Ju.land;this.foc=null,this.lineIds=Object.keys(r.at).filter(o=>this.items[o]),this.lineIds.forEach(o=>{let l=this.items[o],c=r.at[o],h=Ha(c.r),f=0;for(let u of l.ex)f=Math.min(f,Lt.copy(u).applyQuaternion(h).y);this.put(l,{x:c.x,z:c.z,y:c.y==null?.015-f:c.y,s:1,r:c.r,h:l.sz.y,w:Math.max(.24,l.sz.x),free:c.y!=null},s)}),this.mixT=1,this.moving=1,s&&(this.mix=1),je.forEach(o=>{this.showT[o]=this.lineIds.includes(o)?1:0,s&&(this.show[o]=this.showT[o])});let a=this.frameBox(r.w,r.h,r.tgt,{fx:e,fy:t,az:r.az,el:r.el,now:s});return this.goal.dist=r.d/this.fit(),this.lensT=r.d/a,s&&(this.view.dist=r.d,this.lens=this.lensT),this.lineIds}focus(e,{fx:t=1,fy:n=1,now:s=!1}={}){let r=this.items[e];if(!r)return!1;this.seats();let a=this.w<this.h,o=a&&Yu[e].p||Yu[e],[l,c,h,f=0]=o,u=r.at[Math.min(f,r.at.length-1)],d=wr.setFromEuler(hc.set(r.I.r[0]*mt,u.ry,r.I.r[2]*mt)).clone();this.foc={id:e,k:r.at.indexOf(u)};let p=this.fitBox(r.ex,d,r.s,l*mt,c*mt,t*(a?.74:.8),n*h);return this.go({az:l,el:c,dist:p.d/this.fit(),tgt:[u.x+p.o.x,this.seatY(r)+p.o.y,u.z+p.o.z]},s,!0),this.clear(r,u,d,l*mt,c*mt,p),!0}clear(e,t,n,s,r,a){let o=Math.cos(r),l=new at(Math.sin(s)*o,Math.sin(r),Math.cos(s)*o),c=new at(Math.cos(s),0,-Math.sin(s)),h=new at().crossVectors(l,c),f=new at(t.x,this.seatY(e),t.z).add(a.o).addScaledVector(l,a.d),u=new at,d=(g,m,v)=>{let _=[9,9,-9,-9,0,0];for(let M of g.ex){u.copy(M).applyQuaternion(v).multiplyScalar(g.s),u.x+=m.x-f.x,u.y+=this.seatY(g)-f.y,u.z+=m.z-f.z;let S=-u.dot(l);if(S<.1){_[5]++;continue}let y=u.dot(c)/S*3.73,b=u.dot(h)/S*3.73;_[0]=Math.min(_[0],y),_[1]=Math.min(_[1],b),_[2]=Math.max(_[2],y),_[3]=Math.max(_[3],b),_[4]+=S}return _[4]/=Math.max(1,26-_[5]),_},p=d(e,t,n),x=(p[2]-p[0])*(p[3]-p[1]);for(let g of this.pick)g.at.forEach((m,v)=>{if(m===t){m.mT=0;return}let _=d(g,m,new Ht().setFromEuler(new Cn(g.I.r[0]*mt,m.ry,g.I.r[2]*mt))),M=Math.min(_[2],p[2])-Math.max(_[0],p[0]),S=Math.min(_[3],p[3])-Math.max(_[1],p[1]),y=(_[2]-_[0])*(_[3]-_[1]),b=this.w/this.h,w=b>1&&this.offT.x>0&&(g!==e?_[0]:(_[0]+_[2])/2)<b*(this.offT.x-1);m.mT=_[5]<26&&(w||_[4]<p[4]+.05&&(M>0&&S>0&&M*S/x>.02||y>1.6||_[5]>3))?1:0})}fitBox(e,t,n,s,r,a,o){let l=Math.tan(this.cam.fov*mt/2),c=this.w/this.h,h=Math.cos(r),f=new at(Math.sin(s)*h,Math.sin(r),Math.cos(s)*h),u=new at(Math.cos(s),0,-Math.sin(s)),d=new at().crossVectors(f,u),p=e.map(_=>(Lt.copy(_).applyQuaternion(t).multiplyScalar(n),[Lt.dot(u),Lt.dot(d),Lt.dot(f)])),x=_=>(Math.max(...p.map(M=>M[_]))+Math.min(...p.map(M=>M[_])))/2,g=x(0),m=x(1),v=0;for(let _ of p)v=Math.max(v,Math.abs(_[0]-g)/(l*c*a)+_[2],Math.abs(_[1]-m)/(l*o)+_[2]);return{d:v,o:u.multiplyScalar(g).add(d.multiplyScalar(m))}}seats(){this.foc=null,this.mixT=0,this.lineIds=null,je.forEach(e=>{this.showT[e]=1}),this.dirty=2}packShadows(){let e=0,t=this.ter.u.uS.value,n=t.length,s=this.cast,r=[],a=(o,l,c,h)=>{e<n&&h>.02&&t[e++].set(o,l,c,h)};for(let o of this.pick)for(let l=0;l<o.at.length;l++){let c=o.at[l],h=o.open&&!l,f=h?1:c.f;if(f<.05)continue;let u=9,d=-9,p=9,x=-9,g=9;for(let A of o.ex)Lt.copy(A).applyQuaternion(c.q).multiplyScalar(c.S),u=Math.min(u,Lt.x),d=Math.max(d,Lt.x),p=Math.min(p,Lt.z),x=Math.max(x,Lt.z),g=Math.min(g,Lt.y);let m=Math.max(0,c.p[1]+g),v=(d-u)/2,_=(x-p)/2,M=c.p[0]+(u+d)/2+(s?.03:.1+m*.22),S=c.p[2]+(p+x)/2-(s?.02:.06+m*.1),y=Math.max(v,_),b=Math.max(.001,c.p[1]),w=(s?.46*y*y/(y*y+b*b*.7):(h?.62:.5)/(1+m*.9))*f,C=y>1.5*Math.min(v,_)&&y>.16,T=ry.includes(o.id);if(C&&this.pick.length*2>e){let A=Math.min(v,_)+.05+m*.16,L=v>_?v*.62:0,N=v>_?0:_*.62;a(M,S,A*1.2+y*.22,w),a(M-L,S-N,A+y*.16,w*.7),a(M+L,S+N,A+y*.16,w*.7)}else a(M,S,Math.max(.12,y*.9+m*.16),w);T&&m<.06&&r.push([M-.03,S+.02,Math.max(.05,y*(o.I.f==="strings"&&o.id!=="harp"?.2:.45)),(h?.7:.45)*f*(s?.7:1)])}for(let o of r)a(...o);this.ter.u.uSn.value=e,this.cast&&this.sun()}sun(){let e=performance.now();if(this.house<.06&&e-(this.shT||0)<250){this.shLate=1;return}this.shT=e,this.shLate=0;let t=1e9,n=-1e9,s=1e9,r=-1e9,a=1e9,o=-1e9,l=0;for(let _ of this.pick){let M=_.line&&_.line.free&&this.mixT&&!_.open;if(_.inst.castShadow=!M,!M)for(let S=0;S<_.at.length;S++){let y=_.at[S];if(y.f<.05&&!(_.open&&!S))continue;l=1;let b=_.sz.length()/2*y.S+.06;Lt.set(...y.p);let w=Lt.dot(Zu),C=Lt.dot(tm),T=Lt.dot(Tr);t=Math.min(t,w-b),n=Math.max(n,w+b),s=Math.min(s,C-b),r=Math.max(r,C+b),a=Math.min(a,T-b),o=Math.max(o,T+b)}}let c=this.ter.u.uSK.value,h=this.key.shadow,f=h.camera;if(!l){c.x=0;return}let u=Math.max(n-t,r-s)>5?.5:.1,d=Math.ceil((n-t)/u)*u,p=Math.ceil((r-s)/u)*u,x=Math.round((t+n)/2/u*4)*u/4,g=Math.round((s+r)/2/u*4)*u/4,m=o-a+.4;this.key.target.position.copy(Zu).multiplyScalar(x).addScaledVector(tm,g),this.key.position.copy(this.key.target.position).addScaledVector(Tr,o+1),this.key.target.position.addScaledVector(Tr,a),f.left=-d/2-u/2,f.right=d/2+u/2,f.bottom=-p/2-u/2,f.top=p/2+u/2,f.near=.5,f.far=m+1.4,f.updateProjectionMatrix();let v=Math.max(d,p)/h.mapSize.x;h.normalBias=v*1.6,h.bias=-v*.5/(f.far-f.near),c.set(1,1/(d+u),1/(p+u),1/(f.far-f.near)),this.r.shadowMap.needsUpdate=!0}setWaves(e){this.wv=e,this.rows={},je.forEach((t,n)=>{let s=e&&e[t]||{h:[1,.5,.3,.2]};this.rows[t]=Zp(this.ter.wave,n,s.h,s.p)})}liveWave(e,t){let n=this.rows&&this.rows[e];if(!n)return;let s=this.live[e];if(!t||!t.length){s&&(s.to=null);return}s||(s=this.live[e]={a:n.a.slice(),b:n.b.slice()});let r=0,a=0,o=0,l=0,c=0;for(let p=0;p<256;p++){let x=t[p],g=p*Math.PI/128;r=Math.max(r,Math.abs(x)),a+=x*Math.sin(g),o+=x*Math.cos(g),l+=x*Math.sin(2*g),c+=x*Math.cos(2*g)}if(!(r>1e-4))return;let h=-1e9,f=0;for(let p=0;p<256;p+=4){let x=0;for(let g=0;g<256;g+=4)x+=t[g+p&255]*s.a[g];x>h&&(h=x,f=p)}let u=p=>{let x=p*Math.PI/128;return a*Math.sin(x)+o*Math.cos(x)+l*Math.sin(2*x)+c*Math.cos(2*x)},d=1e-6;for(let p=0;p<256;p+=4)d=Math.max(d,Math.abs(u(p)));s.to=s.to||{a:new Float32Array(256),b:new Float32Array(256)};for(let p=0;p<256;p++){let x=p+f&255;s.to.a[p]=t[x]/r,s.to.b[p]=u(x)/d}this.mixLive(e)}mixLive(e){let t=this.live[e],n=t.to||this.rows[e],s=0;for(let r=0;r<256;r++){let a=n.a[r]-t.a[r];s=Math.max(s,Math.abs(a)),t.a[r]+=a*.3,t.b[r]+=(n.b[r]-t.b[r])*.3}t.up=1,!t.to&&s<.02&&(oc(this.ter.wave,je.indexOf(e),n.a,n.b),delete this.live[e]),this.dirty=Math.max(this.dirty,1)}setGhost(e,t,n=0,s=.9){let r=this.ghost;r.vT=e,t&&(r.id=t),(e>0||r.v<.02)&&(r.x=n,r.z=s),this.dirty=2}frameBox(e,t,n,{fx:s=1,fy:r=1,az:a=0,el:o=8,now:l=!1,depth:c=0}={}){let h=Math.tan(this.cam.fov*mt/2),f=this.w/this.h,u=Math.max(e/(2*h*f*s),t/(2*h*r))+c;return this.go({az:a,el:o,dist:u/this.fit(),tgt:n},l),u}frameClose({fx:e=1,fy:t=1,az:n,el:s,k:r=1.06,now:a}={}){let o=this.close&&this.close.id,l=o&&this.items[o];if(!l)return;s==null&&(s=l.I.cel||10);let c=l.line,h=l.at[0],f=c?Ha(c.r):wr.setFromEuler(hc.set(l.I.r[0]*mt,h.ry,l.I.r[2]*mt)).clone(),u=c?[c.x,c.y,c.z]:[h.x,this.seatY(l),h.z],d=n??(l.I.caz||-14),p=this.fitBox(this.close.ready&&this.close.ex||l.ex,f,c?c.s:l.s,d*mt,s*mt,e,t);this.go({az:d,el:s,dist:p.d*r,tgt:[u[0]+p.o.x,u[1]+p.o.y,u[2]+p.o.z]},a)}setLevel(e,t){this.levelT[e]=t,this.dirty=2}setLevels(e){let t=0;je.forEach(n=>{let s=e[n]||0;s!==this.levelT[n]&&(this.levelT[n]=s,t=1)}),t&&(this.dirty=2)}setReal(e,t,n){this.realT[e]=t,n&&(this.real[e]=t),this.dirty=2}setHouse(e){this.houseT=e,this.dirty=2}setShow(e,t){this.showT[e]=t,this.dirty=2}go({az:e,el:t,dist:n,tgt:s},r,a){let o=this.goal;if(this.lensT=1,r&&(this.lens=1),!a)for(let l of this.pick)for(let c of l.at)c.mT=0;e!=null&&(o.az=e*mt),t!=null&&(o.el=t*mt),n!=null&&(o.dist=n),s&&o.tgt.set(...s),this.drag={az:0,el:0,z:1},r&&(Object.assign(this.view,{az:o.az,el:o.el,dist:o.dist}),this.view.tgt.copy(o.tgt)),this.dirty=2}setWash(e){document.body.toggleAttribute("data-wash",!!e),!(!e&&!this.washT)&&(this.wash=this.wash||[1,1,1],this.lit2=this.lit2||this.lit.clone(),this.washT=e?e.map(t=>.16+.84*t):[1,1,1],this.dirty=2)}far(e,t,n){let s=this.items[e],r=1e9;if(s)for(let a of s.at){if(!a.p)continue;let o=this.project(Ga.set(...a.p));o.z<1&&(r=Math.min(r,Math.hypot(o.x-t,o.y-n)))}return r}setVeil(e){return this.vlT=e?1:0,this.dirty=2,!this.flat}setOffset(e,t){this.offT={x:e,y:t},this.dirty=2}fit(){let e=this.w/this.h;return e<1?Math.min(2.1,1.15/e):e<1.35?1.35/e:1}async openClose(e){if(this.close&&this.close.id===e)return this.close;this.closeClose();let t=this.close={id:e,t:0},n;try{for(let v=0;!this.items[e];v++){if(v>250||this.missing.includes(e))throw new Error("stage "+e);if(await cc(100),this.close!==t)return null}this.lean(t),n=await this.geo(e,0)}catch(v){throw this.close===t&&(this.close=null),v}if(this.close!==t){for(let v in n)n[v].dispose();return null}let s=this.items[e],r=s.I.f==="strings",a=Object.keys(n).some(v=>/V$/.test(v)),o=Object.keys(n).filter(v=>!/^M:bow/.test(v)).map(v=>n[v]),l=Sr({close:!0}),c=new Qt,h=new dn,f=new dn,u={},d=[l];o.forEach(v=>c.union(new Qt().setFromBufferAttribute(v.attributes.position)));let p=c.min,x=c.max,g=s.c;this.origin(e,c,l),l.userData.u.uReal.value=this.real[e];for(let v in n){let _=l;if(/V$/.test(v)){_=Sr({close:!0,vib:!0});let S=new Qt().setFromBufferAttribute(n[v].attributes.position),y=S.getSize(new at),b=S.getCenter(new at),w=Math.min(y.x,y.y,y.z)<.3*Math.max(y.x,y.y,y.z)&&s.I.f==="perc";_.userData.u.uVb.value.set(b.x,b.y,b.z,Math.max(y.x,y.y,y.z)/2),_.userData.u.uVt.value=w?2:r?1:3,d.push(_)}else/^M:bow/.test(v)&&(_=Sr({close:!0}),_.userData.u.uShow.value=0,t.bow=_,d.push(_));_.userData.u.uO=l.userData.u.uO;let M=new Tt(n[v],_);M.frustumCulled=!1,M.castShadow=M.receiveShadow=this.cast,M.visible=_!==t.bow,u[v]=M,f.add(M)}f.position.copy(g).multiplyScalar(-1),h.add(f),this.scene.add(h);let m=this.meta[e].air&&this.meta[e].air[0];return m&&(s.I.f==="brass"||s.I.f==="wood")&&l.userData.u.uLip.value.set(...m[0],s.I.f==="brass"?.05:e==="clarinet"?.06:.028),Object.assign(t,{grp:h,inner:f,m:l,mats:d,parts:u,c:g,mn:p,mx:x,hasV:a,ex:this.reach(e,nm(o,g)),rad:x.clone().sub(p).length()/2,ready:!0,air:null}),this.moving=1,this.dirty=2,this.dispatchEvent(new CustomEvent("close-ready",{detail:e})),t}reach(e,t){let n=e==="trombone"&&this.meta[e].mv.slide;if(!n)return t;let s=Math.min(...t.map(r=>r.x));return t.concat(t.filter(r=>r.x<s+.08).map(r=>r.clone().addScaledVector(new at(...n.axis),n.dist*.6)))}lean(e){let t=this.items[e.id],n=Qp[e.id];if(!n||!t.line||this.flat)return;e.L0=t.line;let s=[n[0],n[1],this.w<this.h?n[3]:n[2]],r=Ha(s),a=0;for(let o of t.ex)a=Math.min(a,Lt.copy(o).applyQuaternion(r).y);this.put(t,{...t.line,r:s,y:.1-a*t.line.s})}airPath(e){let t=this.close;if(!t||!t.ready)return!1;t.air&&(t.inner.remove(t.air),t.air.geometry.dispose(),t.air.material.dispose(),t.air=null);let n=this.meta[t.id].air;if(!e||!n.length)return t.mats.forEach(o=>{o.userData.u.uXray.value=0}),this.dirty=2,!1;let s=n.map(o=>{let l=new lr(o.map(h=>new at(...h)),!1,"centripetal"),c=new ba(l,Math.min(700,o.length*8),Math.max(.0035,t.rad*.014),8);return c.userData.len=l.getLength(),c}),r={uT:{value:0},uC:{value:sm[rt[t.id].f].clone()},uLen:{value:s[0].userData.len}},a=new rn({transparent:!0,depthTest:!1,uniforms:r,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uLen; uniform vec3 uC; varying vec2 vU; void main(){ float s = fract(vU.x * uLen * 7. - uT * 1.6); float a = smoothstep(0., .55, s) * (1. - smoothstep(.86, 1., s)); float grow = step(vU.x, uT * .55); gl_FragColor = vec4(mix(uC, uC * .18, a * .85), (.5 + .5 * a) * grow); }"});return t.air=new Tt(mu(s),a),t.air.renderOrder=5,t.air.userData.t0=this.t,t.inner.add(t.air),t.mats.forEach(o=>{o.userData.u.uXray.value=1}),this.dirty=2,!0}showVib(e){let t=this.close;t&&t.ready&&(t.vib=!!e,this.dirty=2)}movable(){let e=this.close;return e&&e.ready?Object.keys(this.meta[e.id].mv).filter(t=>t!=="bow"||e.parts["M:bow"]):[]}closeClose(){let e=this.close;if(this.demoAll=!1,!!e){if(this.close=null,e.L0){let t=this.items[e.id];t.line&&this.put(t,e.L0)}if(e.grp){this.scene.remove(e.grp);for(let t in e.parts)e.parts[t].geometry.dispose();e.mats.forEach(t=>t.dispose()),e.air&&(e.air.geometry.dispose(),e.air.material.dispose())}this.moving=1,this.dirty=2}}project(e){let t=e.clone().project(this.cam);return{x:(t.x*.5+.5)*this.w,y:(-t.y*.5+.5)*this.h,z:t.z}}anchor(e,t=0){let n=this.items[e];if(!n)return null;let s=n.at[Math.min(t,n.at.length-1)];return this.project(new at(s.p[0],s.p[1],s.p[2]))}hot(e){let t=this.close;return!t||!t.ready?null:(t.inner.updateWorldMatrix(!0,!1),this.project(t.inner.localToWorld(new at(...e))))}rect(e,t=0){let n=this.items[e];if(!n)return null;let s=n.at[Math.min(t,n.at.length-1)],r=this.close,a=!t&&r&&r.ready&&r.id===e?r.ex:n.ex,o=1e9,l=-1e9,c=1e9,h=-1e9,f=1;for(let u of a){let d=this.project(Ga.copy(u).applyQuaternion(s.q).multiplyScalar(s.S).add(Lt.set(...s.p)));d.z>1||(f=Math.min(f,d.z),o=Math.min(o,d.x),l=Math.max(l,d.x),c=Math.min(c,d.y),h=Math.max(h,d.y))}return l>o?{l:o,t:c,r:l,b:h,z:f}:null}foot(e){let t=this.items[e];if(!t)return null;let n=t.line;if(n&&this.mixT&&n.free==null)return this.project(Ga.set(n.x,-.03,n.z+.12));let s=this.rect(e,this.foc&&this.foc.id===e?this.foc.k:0);return s&&{x:(s.l+s.r)/2,y:s.b+2,z:s.z}}closeReady(e){let t=this.close;return!!(t&&t.ready&&t.id===e)}get failed(){return new Set(this.missing)}closeBox(){let e=this.close;return e&&e.ready?this.rect(e.id):null}bindInput(){let e=this.canvas,t=new Map,n=0,s=0;this.drag={az:0,el:0,z:1},e.style.touchAction="none",e.addEventListener("pointerdown",a=>{t.set(a.pointerId,[a.clientX,a.clientY]),e.setPointerCapture(a.pointerId),n=0,s=0,this.aim&&this.aim(a.clientX,a.clientY)}),e.addEventListener("pointermove",a=>{let o=t.get(a.pointerId);if(!o)return;let l=a.clientX-o[0],c=a.clientY-o[1];if(t.set(a.pointerId,[a.clientX,a.clientY]),n+=Math.abs(l)+Math.abs(c),t.size===1)this.aim?this.aim(a.clientX,a.clientY):this.turn(l,c);else if(t.size===2){let[h,f]=[...t.values()],u=Math.hypot(h[0]-f[0],h[1]-f[1]);s&&this.zoom(s/u),s=u}});let r=a=>{if(t.delete(a.pointerId)){if(this.aim&&!t.size){this.aim(null);return}if(a.type==="pointerup"&&n<9&&!t.size){let o=this.hit(a.clientX,a.clientY);this.dispatchEvent(new CustomEvent("tap",{detail:{id:o,x:a.clientX,y:a.clientY}}))}}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(a.deltaY*.0012))},{passive:!1})}turn(e,t){let n=this.close,s=n?9:.62,r=this.drag;r.az=Math.max(-s,Math.min(s,r.az-e*(n?.009:.0034))),r.el=Math.max(n?-1.1:-.24,Math.min(n?1.1:.75,r.el+t*(n?.008:.0034))),this.dirty=2}zoom(e){let t=this.drag;t.z=Math.max(this.close?.38:.5,Math.min(1.35,t.z*e)),this.dirty=2}hit(e,t){let n=this.canvas.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=null,o=1e9,l=this.cam.position;for(let c of this.pick)if(!(this.show[c.id]<.5||this.only&&!this.only.includes(c.id)))for(let h of c.at){if(h.f<.3||c.line&&this.mixT&&h!==c.at[0])continue;let f=new at(...h.p),u=this.project(f),d=f.distanceTo(l);if(u.z>1||d<.4)continue;let p=this.h/(2*Math.tan(this.cam.fov*mt/2))/d,x=Math.max(26,Math.max(c.line?c.line.w*.55:0,c.sz.x*.5*h.S)*p),g=Math.max(26,(c.line?c.line.h*.55:c.sz.y*.5*h.S)*p),m=Math.hypot((u.x-s)/x,(u.y-r)/g);if(m<1.12){let v=m+d*.012;v<o&&(o=v,a=c.id)}}return a}drawFlat(){let e=this.house,t=this.h*this.lens/(2*Math.tan(this.cam.fov*mt/2)),n=new at,s=0;this.fl.style.background=`rgb(${this.scene.background.getStyle().match(/[\d.]+/g).slice(0,3).join()})`;{let r=this.ghost;this.fg||(this.fg=document.createElement("div"),this.fg.style.zIndex=0,this.fl.append(this.fg));let a=this.project(n.set(r.x,.5,r.z)),o=Math.min(this.w,this.h)*1.5,l=this.fg.style;l.width=l.height=`${o}px`,l.transform=`translate3d(${(a.x-o/2).toFixed(1)}px,${(a.y-o/2).toFixed(1)}px,0)`,l.background="radial-gradient(closest-side, rgba(255,255,255,.62), rgba(255,255,255,.2) 46%, transparent)",l.opacity=(Math.min(1,r.v)*(1-e*.8)).toFixed(3)}for(let r of this.ids||[]){let a=this.items[r];if(!a)continue;let o=this.tint(r),l=this.level[r],c=a.sz.length()/2;for(let h of a.at){let f=this.fi[s];if(f||(f=this.fi[s]={b:document.createElement("div"),i:new Image},f.i.alt="",f.b.append(f.i),this.fl.append(f.b)),s++,f.id!==r&&(f.id=r,f.i.src=`${this.base}p/${r}.webp`),!h.p||h.f<.06){f.b.style.display="none";continue}n.set(...h.p);let u=n.distanceTo(this.cam.position),d=this.project(n),p=2*c*h.S*t/u;if(d.z>1){f.b.style.display="none";continue}let x=f.b.style;x.display="",x.width=x.height=`${p.toFixed(1)}px`,x.opacity=h.f.toFixed(2),x.zIndex=Math.round(2e3-u*40),x.transform=`translate3d(${(d.x-p/2).toFixed(1)}px,${(d.y-p/2).toFixed(1)}px,0)`,x.backgroundImage=l>.02?`radial-gradient(closest-side, rgba(${o.map(g=>Math.round(Math.min(1,g)*255)).join()},${Math.min(.85,l).toFixed(2)}), transparent)`:"",f.i.style.filter=`${this.real[r]>.5?"":"grayscale(1) contrast(.75) "}brightness(${((this.real[r]>.5?1:1.5)*(.34+.66*e+l*.6)).toFixed(2)})`}}for(;s<this.fi.length;s++)this.fi[s].b.style.display="none"}tint(e,t=[]){let n=lc(e),s=Ku(rt[e].f),r=this.grp;for(let a=0;a<3;a++)t[a]=n[a]+(s[a]-n[a])*r;if(this.pure>0){let a=(t[0]+t[1]+t[2])/3;for(let o=0;o<3;o++)t[o]+=(a-t[o])*this.pure}return t}frame(e){let t=e-this.last,n=Math.min(.05,t/1e3);if(this.last=e,this.guard&&this.drew){let T=this.weary||0;this.weary=t>180?T+Math.min(t,900):Math.max(0,T-t*2),this.weary>2400&&(this.guard=!1,this.dispatchEvent(new CustomEvent("heavy",{detail:t>350})))}if(this.drew=!1,document.hidden||!this.w||this.gone)return;let s=0,r=(T,A,L,N)=>{let k=T[L],O=A[L];Math.abs(k-O)>.0015?(T[L]=Yt(k,O,N,n),s=1):k!==O&&(T[L]=O,s=1)};if(je.forEach(T=>{r(this.level,this.levelT,T,this.levelT[T]>this.level[T]?9:3.2),Math.abs(this.real[T]-this.realT[T])>.001&&(this.real[T]+=Math.sign(this.realT[T]-this.real[T])*Math.min(n/1.5,Math.abs(this.realT[T]-this.real[T])),s=1),this.show[T]!==this.showT[T]&&(this.show[T]+=Math.sign(this.showT[T]-this.show[T])*Math.min(n/.26,Math.abs(this.showT[T]-this.show[T])),s=1,this.moving=1),this.level[T]>.01&&(s=1)}),Math.abs(this.mix-this.mixT)>8e-4)this.mix=this.still?this.mixT:Yt(this.mix,this.mixT,3.4,n),s=1,this.moving=1;else if(this.mix!==this.mixT&&(this.mix=this.mixT,s=1,this.moving=1,!this.mixT))for(let T in this.items)this.items[T].line=this.items[T].lc=null;for(let T of this.pick)for(let A of T.at)(A.m||0)!==(A.mT||0)&&(A.m=(A.m||0)+Math.sign(A.mT-(A.m||0))*Math.min(n/.3,Math.abs(A.mT-(A.m||0))),s=1,this.moving=1);for(let T of this.pick){let A=T.line,L=T.lc;if(!A||!L)continue;let N=Ha(A.r,em);if(Math.abs(A.x-L.x)+Math.abs(A.y-L.y)+Math.abs(A.z-L.z)+Math.abs(A.s-L.s)+1-Math.abs(N.dot(L.q))<4e-4)continue;let k=this.still?1:1-Math.exp(-5.2*n);L.x+=(A.x-L.x)*k,L.y+=(A.y-L.y)*k,L.z+=(A.z-L.z)*k,L.s+=(A.s-L.s)*k,L.q.slerp(N,k),s=1,this.moving=1}let a=this.view,o=this.goal,l=this.still?60:2.6,c=this.drag,h=o.az+c.az,f=Math.max(-.35,Math.min(1.45,o.el+c.el)),u=o.dist*c.z*(this.close?1:this.fit()),d=[a.az,a.el,a.dist,a.tgt.x,a.tgt.y,a.tgt.z];a.az=Yt(a.az,h,c.az||c.el?9:l,n),a.el=Yt(a.el,f,c.az||c.el?9:l,n),a.dist=Yt(a.dist,u,l*1.1,n),a.tgt.lerp(o.tgt,1-Math.exp(-l*n)),this.off.x=Yt(this.off.x,this.offT.x,this.still?60:4,n),this.off.y=Yt(this.off.y,this.offT.y,this.still?60:4,n),Math.abs(this.lens-this.lensT)>8e-4?(this.lens=Yt(this.lens,this.lensT,l*1.1,n),s=1):this.lens=this.lensT,this.cam.zoom=this.lens,([a.az,a.el,a.dist,a.tgt.x,a.tgt.y,a.tgt.z].some((T,A)=>Math.abs(T-d[A])>2e-4)||Math.abs(this.off.x-this.offT.x)+Math.abs(this.off.y-this.offT.y)>.001)&&(s=1),Math.abs(this.house-this.houseT)>.002?(this.house=Yt(this.house,this.houseT,this.houseT<this.house?5.5:2.4,n),s=1):this.house=this.houseT,this.arrived=Math.abs(a.dist-u)<u*.03&&Math.abs(a.az-h)<.035&&Math.abs(a.el-f)<.035&&a.tgt.distanceTo(o.tgt)<u*.03;{let T=this.ghost;Math.abs(T.v-T.vT)>.002?(T.v=Yt(T.v,T.vT,T.vT>T.v?9:3.2,n),s=1):T.v=T.vT,T.v>.01&&(s=1)}for(let T in this.live){let A=this.live[T];(A.up||!A.to)&&(s=1)}if(this.shLate&&(s=1,e-this.shT>250&&(this.shDirty=1)),s&&(this.dirty=2),this.dirty<=0)return;if(this.dirty--,this.still||(this.t+=n),e-(this.lvT||0)>50){this.lvT=e;for(let T in this.live){let A=this.live[T];A.to?A.up&&oc(this.ter.wave,je.indexOf(T),A.a,A.b):this.mixLive(T),A&&(A.up=0)}}let p=Math.cos(a.el);this.cam.position.set(a.tgt.x+Math.sin(a.az)*p*a.dist,Math.max(.06,a.tgt.y+Math.sin(a.el)*a.dist),a.tgt.z+Math.cos(a.az)*p*a.dist),this.cam.lookAt(a.tgt),this.off.x||this.off.y?this.cam.setViewOffset(this.w,this.h,-this.off.x*this.w/2,this.off.y*this.h/2,this.w,this.h):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let x=this.house,g=this.ter.u;if(this.washT){let T=this.wash,A=0;for(let L=0;L<3;L++)T[L]=Yt(T[L],this.washT[L],3.4,n),A=Math.max(A,Math.abs(T[L]-this.washT[L]));A>.003&&(this.dirty=2),this.lit2.copy(this.lit).multiply(cy.setRGB(...T)),A<=.003&&this.washT.every(L=>L===1)&&(this.washT=null)}this.scene.background.copy(this.dim).lerp(this.washT?this.lit2:this.lit,x),this.pure>.004&&x>.5&&!this.washT&&this.scene.background.lerp(uy,this.pure*.92*(x*2-1)),this.sky(),g.uBg.value.copy(this.scene.background),g.uHouse.value=.034+.966*x,g.uT.value=this.t;{let T=this.r.getPixelRatio(),A=T*this.w,L=this.vlT||0;this.vl=this.still?L:Yt(this.vl||0,L,5,n),Math.abs(this.vl-L)<.004?this.vl=L:this.dirty=2,g.uVeil.value.set((.31-.07*x)*A,(.5-.04*x)*A,.92*this.vl,.86*(1-x)),g.uVh.value=128*T}g.uEye.value.copy(this.cam.position),g.uMid.value.set(a.tgt.x,a.tgt.z,Math.max(.1,Math.min(.36,a.dist*.026))),this.cast&&(g.uSM.value=this.key.shadow.map?this.key.shadow.map.depthTexture:null);let m=je.filter(T=>this.level[T]>.01&&this.items[T]).sort((T,A)=>this.level[A]-this.level[T]),v=[],_=T=>{let A=0,L=0,N=0;for(let k of T){let O=this.items[k],Y=O.line?1:O.at.length;for(let K=0;K<Y;K++)A+=O.at[K].p[0],L+=O.at[K].p[2],N++}return[A/N,L/N]};if(m.length<=5)v=m.map(T=>{let A=_([T]);return{x:A[0],z:A[1],a:this.level[T],id:T}});else{let T={};m.forEach(A=>{(T[rt[A].f]=T[rt[A].f]||[]).push(A)});for(let A in T){let L=_(T[A]);v.push({x:L[0]*.8,z:L[1]*.72-.4,a:Math.min(1,this.level[T[A][0]]*.75+T[A].reduce((N,k)=>N+this.level[k],0)/T[A].length*.4),id:T[A][0],c:Ku(A)})}if(v.length===4){let A=v.reduce((L,N)=>L+N.a,0)/4;v.forEach(L=>{L.a=L.a*.3+A*.7})}}{let T=new Set(m.map(A=>rt[A].f)).size===4&&m.length>3?1:0;this.pure=Yt(this.pure||0,T,3,n),Math.abs(this.pure-T)>.01?this.dirty=2:this.pure=T}this.grouped=m.length>5,this.grp=Yt(this.grp,m.length>5?1:0,4,n);let M=m.length<=5?0:v.length>3?1:.55;g.uReach.value=Yt(g.uReach.value,M,2.2,n);let S=v.reduce((T,A)=>T+A.a,0),y=(1.5-.75*x)/(1+(Math.sqrt(Math.max(1,S*.8))-1)*(1-g.uReach.value)),b=this.ghost;b.v>.01&&v.unshift({x:b.x,z:b.z,a:b.v,id:b.id,c:[.27,.27,.28]});for(let T=0;T<this.ter.N;T++){let A=v[T],L=g.uP.value[T],N=g.uC.value[T];if(!A){L.z=0;continue}let k=A.c||lc(A.id);L.set(A.x,A.z,A.a*y,je.indexOf(A.id)),N.set(k[0],k[1],k[2],.8)}let w=(1-x)*Math.max(0,1-je.reduce((T,A)=>T+this.level[A],0)*1.6-b.v*.7);for(let T of this.pick){let A=T.id,L=this.tint(A,this.tc=this.tc||[]),N=this.level[A]*(1.9-1.1*x),k=!!(this.close&&this.close.ready&&this.close.id===A);for(let O=0;O<T.at.length;O++){let Y=T.at[O].p,K=b.v>.01?b.v*.2*(1-x)/(1+((Y[0]-b.x)**2+(Y[2]-b.z)**2)*.1):0,z=K+(T.line?.014:.007)*(1-x)+w*(T.line?.08:.095),D=L[0]*N+z,G=L[1]*N+z,I=L[2]*N+z;if(!this.grouped)for(let B of v){if(B.c||B.id===A)continue;let W=B.a*.34*(1-.8*x)/(1+((Y[0]-B.x)**2+(Y[2]-B.z)**2)*.9),H=lc(B.id);D+=H[0]*W,G+=H[1]*W,I+=H[2]*W}T.ia.setXYZW(O,D,G,I,this.real[A])}T.ia.needsUpdate=!0,T.inst.material.userData.u.uHouse.value=x,(N>.01&&!this.still||this.moving||T.op!==k)&&(T.op=k,this.pose(T,this.t),this.shDirty=1)}this.moving=0,this.shDirty&&(this.packShadows(),this.shDirty=0);let C=this.close;if(C&&C.ready){let T=this.items[C.id],A=T.at[0],L=this.level[C.id],N=L*(1.7-1.1*x),k=this.tint(C.id,[]),O=sy[T.I.f],Y=this.demoAll||L>.05;C.grp.position.set(...A.p),C.grp.scale.setScalar(A.S),C.grp.quaternion.copy(A.q),C.vibA=Yt(C.vibA||0,C.vib||L>.05?1:0,6,n),C.pu=Yt(C.pu||0,C.vib?1:0,7,n),(C.vibA>.01||C.pu>.01)&&(this.dirty=2);let K=C.pu*(this.still?.8:.52+.4*Math.sin(this.t*6.4));if(C.mats.forEach(D=>{let G=D.userData.u;G.uGlow.value.setRGB(k[0]*N,k[1]*N,k[2]*N),G.uReal.value=this.real[C.id],G.uHouse.value=x,G.uPulse.value.set(O.r,O.g,O.b,D===C.bow||C.hasV&&!G.uVa&&T.I.f!=="strings"&&C.id!=="xylophone"&&C.id!=="clarinet"?0:K),G.uVa&&(G.uVa.value=this.still?0:C.vibA*(.35+L)*(C.id==="harp"?.25:1),G.uVs.value=Math.sin(this.t*34))}),C.bow){let D=this.r.getPixelRatio()*this.w,G=this.off.x>.1;C.bow.userData.u.uEdge.value.set(G?(this.off.x-.05)*D:0,G?(this.off.x+.05)*D:0);let I=C.bow.userData.u.uShow,B=Y?1:0;if(I.value!==B){I.value=this.still?B:Yt(I.value,B,7,n),Math.abs(I.value-B)<.01&&(I.value=B),this.dirty=2;for(let W in C.parts)/^M:bow/.test(W)&&(C.parts[W].visible=I.value>.01);this.cast&&(this.r.shadowMap.needsUpdate=!0)}}let z=this.meta[C.id].mv;for(let D in z){let G=z[D],I=this.demoAll||C.demo===D||!C.demo&&L>.05,B=I?this.still?.5:.5-.5*Math.cos(this.t*(D==="bow"?this.demoAll?1.9:3.4:C.demo||this.demoAll?2.2:5.5)+D.length*1.7+D.charCodeAt(D.length-1)%7):0;C.mv=C.mv||{};let W=C.mv[D]=Yt(C.mv[D]||0,B,12,n);Math.abs(W)>.002&&(this.dirty=2,this.cast&&(this.r.shadowMap.needsUpdate=!0));for(let H of["M:"+D,"M:"+D+":V"]){let ne=C.parts[H];if(!ne)continue;let j=Ga.set(...G.axis);if(G.angle){let U=new ze().makeRotationAxis(j.normalize(),G.angle*W*(Math.abs(G.angle)>3.2?mt:1)),Q=new at(...G.pivot||[0,0,0]);ne.matrixAutoUpdate=!1,ne.matrix.makeTranslation(Q.x,Q.y,Q.z).multiply(U).multiply(new ze().makeTranslation(-Q.x,-Q.y,-Q.z))}else ne.position.copy(j).multiplyScalar(G.dist*W)}}C.air&&(C.air.material.uniforms.uT.value=this.still?9:this.t-C.air.userData.t0,this.dirty=2)}this.flat?this.drawFlat():this.r.render(this.scene,this.cam),this.drew=!0,this.dispatchEvent(new Event("drawn")),s&&n>.034?++this.slow>50&&this.scale>.62&&(this.scale-=.13,this.slow=0,this.resize()):this.slow>0&&(this.slow-=.5)}};var rm={piccolo:"z9",flute:"p8",oboe:"c5",clarinet:"t4",bassoon:"f8",violin:"n5",viola:"f7",cello:"w9",bass:"b5",harp:"m6",horn:"v5",trumpet:"c3",trombone:"r9",tuba:"h7",timpani:"b6",bassdrum:"c7",cymbals:"d7",tambourine:"r5",triangle:"k8",snare:"n8",woodblock:"c9",xylophone:"f1",castanets:"t5",tamtam:"j5",whip:"v6"},Hn={piccolo:5,flute:6,oboe:5,clarinet:5,bassoon:7,violin:8,viola:7,cello:8,bass:6,harp:8,horn:8,trumpet:7,trombone:6,tuba:8,timpani:4,bassdrum:3,cymbals:3,tambourine:3,triangle:3,snare:3,woodblock:3,xylophone:5,castanets:3,tamtam:3,whip:3},Va={violin:3,viola:2,cello:3,bass:1,harp:3,flute:1,bassoon:2,horn:3,trumpet:2,trombone:1,tuba:3,timpani:1},Er={piccolo:{h:[1,.112,.139,.012,.004,.001,0,0,0,0,0,0],p:[0,.03,2.47,5.74,.41,3.44,2.39,3.61,2.09,3.12,4.98,2.84]},flute:{h:[1,.279,.841,.142,.079,.018,.024,.007,.004,.004,.001,.001],p:[0,2.81,4.03,.33,4.77,.35,.95,1.15,4.11,1.17,2.47,6.18]},oboe:{h:[.167,.407,1,.041,.01,.027,.015,.008,.02,.016,.004,.002],p:[0,.16,3.17,.55,5.29,4.11,3.6,2.67,2.77,3.14,4.67,3.01]},clarinet:{h:[1,.016,.655,.01,.716,.143,.294,.055,.086,.109,.065,.02],p:[0,5.32,1.4,.81,5.47,4.84,2.74,5.32,.7,5.04,3.85,5.56]},bassoon:{h:[.294,.477,1,.747,.485,.129,.207,.123,.208,.077,.016,.019],p:[0,2.74,2.85,6.19,4.93,3.81,.51,3.87,.42,4.54,5.36,6.02]},violin:{h:[1,.309,.19,.234,.202,.098,.08,.16,.056,.04,.03,.011],p:[0,3.32,3.89,4.85,3.14,.49,5.52,5.31,5.22,.84,6.19,1.62]},viola:{h:[.936,1,.372,.411,.188,.222,.085,.357,.143,.055,.112,.061],p:[0,4.95,.12,5.48,.27,5.85,1.81,2.42,1.45,4.28,1.35,.36]},cello:{h:[1,.13,.427,.111,.075,.069,.093,.06,.053,.055,.03,.022],p:[0,2.76,6.16,1.67,1.98,5.33,2.92,4.92,4.91,1.73,3.26,5.68]},bass:{h:[1,.068,.062,.063,.211,.1,.006,.03,.06,.057,.015,.032],p:[0,5.51,2.43,.47,3.39,3.14,5.71,6.24,3.76,5.94,3.28,.84]},harp:{h:[1,.08,.492,.053,.041,.018,.028,.006,.001,.001,0,0],p:[0,5.88,6.08,3.04,2.43,4.95,1.08,.23,2.22,1.58,4.35,2.79]},horn:{h:[.317,1,.039,.089,.047,.026,.011,.011,.004,.001,.004,.002],p:[0,3.98,.3,4,4.65,.93,5.9,4.05,5.43,3.39,4.7,1.42]},trumpet:{h:[.21,.833,.554,1,.168,.691,.506,.163,.058,.054,.027,.033],p:[0,3.14,2.55,1.02,5.21,3.49,2.86,1.61,4.98,4.93,6.1,2.45]},trombone:{h:[.294,1,.231,.824,.322,.976,.322,.695,.108,.44,.075,.141],p:[0,6.24,3.8,.16,.38,.18,5.45,5.35,5.12,3.54,.68,3.73]},tuba:{h:[.545,.553,1,.278,.334,.519,.296,.375,.199,.142,.074,.06],p:[0,2.45,1.3,3.43,4.2,5.29,6.03,5.2,5.44,5.34,1.06,1.18]},timpani:{h:[.011,.012,.012,.052,.012,1,.57,.127,.146,.247,.04,.057,.042,.204,.048,.05,.01,.116,.107,.104,.088,.079,.058,.028],p:[6.24,4.27,1.33,3.71,4.91,4.67,5.79,5.03,4.62,2.16,.22,5.63,2.7,5.26,4.72,5.68,.2,1.9,1.8,1.29,2.44,4.28,1.95,2.17],n:0},bassdrum:{h:[.147,.519,1,.303,.156,.097,.066,.095,.09,.028,.165,.087,.044,.034,.111,.045,.078,.058,.113,.043,.051,.045,.061,.013],p:[5.18,4.84,6.1,3.58,2.5,1.92,4.6,2.88,5.76,5.53,5.87,.86,5.84,1.96,.97,2.55,1.94,.38,6.23,4.37,5.03,2.56,5.76,4.64],n:1},cymbals:{h:[.596,.296,.435,.392,.898,1,.407,.036,.188,.368,.179,.109,.058,.172,.144,.179,.225,.056,.127,.114,.392,.193,.11,.08],p:[.49,.39,1.18,4.87,1.06,4.08,.15,4.26,2.79,2.24,1.22,2.58,3.83,5.15,6.17,.56,4.53,4.31,4.29,4.35,3.18,3.16,4.06,4.59],n:1},tambourine:{h:[0,.001,.002,.004,.012,.037,.018,.015,.087,.169,.133,.109,.17,.238,.318,.236,.25,.444,.346,.435,.612,.184,.507,1],p:[1.85,.32,.67,1.97,.5,.86,2.37,3.3,4.6,4.42,5.16,3.05,1.85,1.33,6.1,4.84,5.44,3.78,5.16,1.02,4.58,1.8,3.62,5.56],n:1},triangle:{h:[.005,.009,.016,.015,.078,.033,.044,.17,.034,.064,.043,.015,.051,.031,.079,.304,.573,.064,.054,.071,.105,.172,.393,1],p:[4.95,5.6,5.69,5.5,5.67,5.27,.77,3.61,5.13,2.02,2.78,2.83,3.36,4.18,5.64,6.1,5.77,4.82,3.88,3.53,4.29,3.78,4.05,3.98],n:1},snare:{h:[.012,.014,.166,.105,1,.047,.08,.366,.674,.319,.442,.061,.244,.116,.113,.078,.296,.137,.162,.141,.176,.135,.208,.082],p:[4.69,.56,1.49,4.03,5.61,5.01,1.76,5.64,5.05,.38,1.89,1.94,6.03,4.95,.23,4.45,.23,5.19,4.66,5.8,4.3,3.62,2.62,2.49],n:1},woodblock:{h:[.005,.005,.021,.183,.295,.437,.356,.264,.412,1,.401,.064,.058,.199,.279,.146,.029,.025,.023,.022,.026,.029,.056,.054],p:[2.64,.69,2.08,4.88,5.59,.41,2.12,3.75,5.96,.63,1.63,3.95,5.75,2.16,2.25,2.52,4.28,1.22,3.51,2.97,5.14,.79,.47,.37],n:1},xylophone:{h:[1,.012,.157,.005,.059,.585,.028,0,0,.013,.004,0],p:[0,4.87,3.71,5.25,2.86,4.55,.73,5.71,5.38,.5,1.33,4.31]},castanets:{h:[.007,.012,.017,.099,.207,.386,.289,.084,.192,.959,.239,.437,.405,.443,.723,.329,.727,.825,.824,.833,.368,.722,.989,1],p:[1.17,.68,1.3,5.14,5.53,6.04,1.1,.89,4.53,6.24,5.55,5.86,6.24,1.96,2.58,1.81,3.45,4.92,.37,1.18,5.63,1.68,4.55,4.77],n:1},tamtam:{h:[.008,.027,.178,.117,.189,.949,.387,1,.988,.518,.493,.342,.238,.306,.151,.158,.069,.142,.043,.144,.075,.036,.232,.081],p:[.87,1.59,3.13,3.08,1.17,3.41,1.9,1.56,2.02,2.39,2.76,2.52,5.8,4.96,5.73,3.5,2.94,3.27,4.72,5.98,1.36,4.02,.51,1.81],n:1},whip:{h:[.004,.01,.025,.06,.117,.14,.024,.203,.066,.169,.095,.309,.086,.379,.121,.26,.346,.011,.377,.594,.244,.488,1,.245],p:[1.82,2.47,.52,3.8,5.55,2.67,.81,3.63,.37,4.97,4,1.08,6.01,3.21,4.88,4.5,1.29,1.96,5.04,1.31,.63,4.52,2.2,.86],n:1}},vi=[[0,4,62],[4,4,65],[8,4,69],[12,2,74],[14,1,76],[15,1,77],[16,1,79],[17,1,77],[18,1,76],[19,1,74],[20,4,73],[24,2,81],[26,1,74],[27,1,77],[28,1,81],[29,1,77],[30,2,74],[32,4,82],[36,2,79],[38,1,72],[39,1,76],[40,1,79],[41,1,76],[42,2,72],[44,4,81],[48,2,77],[50,1,70],[51,1,74],[52,1,77],[53,1,74],[54,2,70],[56,4,79],[60,2,76],[62,1,69],[63,1,73],[64,1,76],[65,1,73],[66,2,69],[68,4,77],[72,1,76],[73,1,77],[74,1,76],[75,1,74],[76,2,73],[78,2,77],[80,1,76],[81,1,77],[82,1,76],[83,1,74],[84,2,69],[86,2,74],[88,1,73],[89,1,74],[90,1,76],[91,1,74],[92,4,74]];var Rr={piccolo:[500,2700,2],flute:[240,2200,1],oboe:[220,1500,0],clarinet:[135,1500,0],bassoon:[55,520,-1],violin:[185,1900,0],viola:[120,1050,-1],cello:[60,620,-2],bass:[38,280,-2],harp:[60,1900,0],horn:[80,720,-1],trumpet:[155,1150,0],trombone:[75,540,-1],tuba:[40,320,-2],timpani:[60,260],xylophone:[340,2700,1]},dy=new Set(["triangle","tambourine","cymbals","whip","castanets"]),dc=class extends EventTarget{constructor(e){super(),this.base=e,this.v=new Map,this.buf=new Map,this.order=[],this.muted=!1,this.vol=1,this.max=14,this.t0=0,this.ep=0}async unlock(){if(!this.ctx){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});e.onstatechange=()=>{e.state!=="running"&&this.dispatchEvent(new Event("halt"))};let t=e.createDynamicsCompressor();t.threshold.value=-5,t.ratio.value=14,t.attack.value=.003,t.release.value=.18,t.knee.value=4,this.out=e.createGain(),this.out.gain.value=this.muted?0:1.15,this.out.connect(t),t.connect(e.destination),this.up=e.createGain(),this.up.connect(this.out),this.dry=e.createGain(),this.dry.connect(this.up),this.wet=e.createGain(),this.wet.gain.value=.34;let n=e.createConvolver();if(n.buffer=gy(e,this.lite?1.1:1.9),this.wet.connect(n),n.connect(this.up),!navigator.audioSession&&/iP(ad|hone|od)|Mac/.test(navigator.platform||"")&&navigator.maxTouchPoints>1){let s=this.keep=new Audio(by());s.loop=!0,s.play().catch(()=>{})}}if(this.ctx.state!=="running")try{this.keep&&this.keep.play().catch(()=>{}),await Promise.race([this.ctx.resume(),new Promise(e=>setTimeout(e,900))])}catch{}return this.ctx.state==="running"}get on(){return!!this.ctx&&this.ctx.state==="running"}mute(e){this.muted=e,this.out&&this.out.gain.setTargetAtTime(e?0:1.15,this.ctx.currentTime,.03)}url(e,t,n=""){return`${this.base}a/${e}${rm[t]}${n}.m4a?v=3`}async load(e,t,n=""){this.ctx||await this.unlock();let s=e+t+n,r=this.buf.get(s);if(r)return this.order=this.order.filter(a=>a!==s),this.order.push(s),r;for(r=(async()=>{let a=await fetch(this.url(e,t,n));if(!a.ok)throw new Error("소리 파일 "+a.status);let o=await a.arrayBuffer(),l=this.low&&e==="b"&&!dy.has(t)?this.oc=this.oc||new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24e3):this.ctx;return await new Promise((c,h)=>{let f=l.decodeAudioData(o,c,h);f&&f.catch&&f.catch(h)})})(),this.buf.set(s,r),this.order.push(s);this.order.length>this.max;){let a=this.order.find(o=>![...this.v.values()].some(l=>l.key===o)&&o!==s);if(!a)break;this.order=this.order.filter(o=>o!==a),this.buf.delete(a)}try{return await r}catch(a){throw this.buf.delete(s),this.order=this.order.filter(o=>o!==s),this.dispatchEvent(new CustomEvent("fail",{detail:{id:t,error:a}})),a}}start(){this.t0=this.ctx.currentTime+.08}get pos(){return!this.on||!this.t0?0:((this.ctx.currentTime-this.t0)%20.64+20.64)%20.64}get beat(){return this.pos/.215}node(e,t){let n=this.ctx,s=n.createGain(),r=n.createAnalyser(),a=n.createStereoPanner?n.createStereoPanner():null;r.fftSize=Rr[e]&&Rr[e][0]<110?2048:1024,r.smoothingTimeConstant=0,s.gain.value=0,s.connect(r),a?(s.connect(a),a.connect(this.dry)):s.connect(this.dry);let o=n.createGain();return o.gain.value=1,s.connect(o),o.connect(this.wet),{id:e,key:t,g:s,a:r,p:a,w:o,lv:0,st:1,d:new Float32Array(r.fftSize)}}feed(e,t){e.st=t.numberOfChannels>1?Math.SQRT2:1,e.w.gain.value=e.st}async loop(e,t,{g:n=1,fade:s=.07,only:r=!1}={}){let a=this.ep;await this.unlock();let o=e+t,l=this.tok=(this.tok||0)+1,c=this.v.get(o);if(c&&!c.dead)return r&&this.hush(o,s),this.ramp(c,n,s),c;let h=await this.load(e,t);if(this.ep!==a||r&&this.tok!==l)return null;let f=this.v.get(o);if(f&&!f.dead)return this.ramp(f,n,s),f;let u=[...this.v.values()].some(v=>v.loop&&!v.dead)?0:.05;u&&this.start();let d=this.ctx,p=this.node(t,o),x=d.createBufferSource();x.buffer=h,this.feed(p,h),x.loop=!0,x.loopStart=.25,x.loopEnd=.25+20.64,x.connect(p.g);let g=Math.max(d.currentTime+.012,this.t0),m=((g-this.t0)%20.64+20.64)%20.64;return x.start(g-u,.25+m-u),p.s=x,p.loop=!0,p.kind=e,this.v.set(o,p),r&&this.hush(o,s),this.ramp(p,n,u?.035:s,g-u),this.dispatchEvent(new CustomEvent("change")),p}ramp(e,t,n=.07,s){let r=s||this.ctx.currentTime;e.gain=t,e.g.gain.cancelScheduledValues(r),e.g.gain.setTargetAtTime(t,r,n/2.4)}swell(e,t,n,s=.5){let r=this.v.get(e+t);!r||r.dead||!this.on||(r.g0==null&&(r.g0=r.gain),this.ramp(r,r.g0*n,s))}lift(e,t=.3){this.up&&this.up.gain.setTargetAtTime(e,this.ctx.currentTime,t/2.4)}hush(e,t=.07){for(let[n,s]of this.v)n!==e&&!s.dead&&this.kill(n,t)}kill(e,t=.12){let n=this.v.get(e);if(!n||n.dead)return;n.dead=!0,this.v.delete(e),this.v.set(e+":"+Math.random(),n),this.on||n.g.disconnect(),this.ramp(n,0,t);try{n.s.stop(this.ctx.currentTime+t*3+.05)}catch{}let s=n.s.onended,r=()=>{n.s.onended=null;for(let[a,o]of this.v)o===n&&this.v.delete(a);try{n.g.disconnect(),n.w.disconnect(),n.p&&n.p.disconnect()}catch{}s&&s()};this.on?n.s.onended=r:r(),this.dispatchEvent(new CustomEvent("change"))}stop(e,t,n=.16){this.kill(e+t,n)}stopAll(e=.18){if(this.ep++,this.tok=(this.tok||0)+1,!!this.ctx)for(let t of[...this.v.keys()])this.kill(t,e)}has(e,t){let n=this.v.get(e+t);return!!n&&!n.dead}async clip(e,t,{g:n=1,key:s,stop:r=!0,kind:a="p"}={}){let o=this.ep;await this.unlock();let l=this.tok=(this.tok||0)+1,c=await this.load(a,e,t);if(this.ep!==o||r&&this.tok!==l)return null;if(r)for(let p of[...this.v.keys()])this.kill(p,.06);let h=this.ctx,f=this.node(e,a+e+t),u=h.createBufferSource();u.buffer=c,this.feed(f,c),u.connect(f.g),f.g.gain.value=n,f.s=u,f.as=s;let d=a+e+t;return this.v.set(d,f),u.start(h.currentTime+.02),this.dispatchEvent(new CustomEvent("change")),f.done=new Promise(p=>{u.onended=()=>{for(let[x,g]of this.v)g===f&&this.v.delete(x);try{f.g.disconnect(),f.w.disconnect(),f.p&&f.p.disconnect()}catch{}this.dispatchEvent(new CustomEvent("change")),p(!f.dead)}}),f}file(e){return fetch(`${this.base}a/i${e}.m4a`).then(t=>{if(!t.ok)throw new Error("소리 파일");return t.arrayBuffer()})}preload(){return this.pre=[0,1,2,3].map(e=>this.file(e).catch(()=>null)),Promise.race([Promise.all(this.pre),new Promise(e=>setTimeout(e,12e3))])}async intro(){let e=this.ep;await this.unlock();let t=this.ctx,n=await Promise.all([0,1,2,3].map(async a=>{let o=this.pre&&await this.pre[a],l=o?o.slice(0):await this.file(a);return await new Promise((c,h)=>{let f=t.decodeAudioData(l,c,h);f&&f.catch&&f.catch(h)})}));if(this.ep!==e)return null;let s=t.currentTime+.1,r;return n.forEach((a,o)=>{let l=this.node("F"+o,"i"+o),c=t.createBufferSource();c.buffer=a,c.connect(l.g),l.g.gain.value=1,l.s=c,this.v.set("i"+o,l),c.start(s),c.onended=()=>{this.v.delete("i"+o)},r=l}),this.dispatchEvent(new CustomEvent("change")),{time:()=>t.currentTime-s,dur:r.s.buffer.duration}}place(e,t,n=1){if(this.on){for(let s of this.v.values())if(s.id===e&&s.p){let r=this.ctx.currentTime;s.p.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,t)),r,.12),s.w.gain.setTargetAtTime((1.5-n*.8)*s.st,r,.2)}}}levels(e={}){for(let t in e)e[t]=0;if(!this.on)return e;for(let t of this.v.values()){t.a.getFloatTimeDomainData&&t.a.getFloatTimeDomainData(t.d);let n=0;for(let o=t.d.length,l=o-1024;l<o;l+=2)n+=t.d[l]*t.d[l];let s=Math.sqrt(n/512)*t.st,r=Math.min(1,Math.pow(s*6.2,.72));t.lv=r>t.lv?r:t.lv*.93+r*.07;let a=t.as||t.id;e[a]=Math.max(e[a]||0,t.lv<.02?0:t.lv)}return e}loud(e=3){return[...new Set([...this.v.values()].filter(t=>!t.dead&&t.lv>.04&&Rr[t.id]).sort((t,n)=>n.lv-t.lv).map(t=>t.id))].slice(0,e)}wave(e){if(!this.on||!Rr[e])return null;let t=null;for(let m of this.v.values())!m.dead&&m.id===e&&(!t||m.lv>t.lv)&&(t=m);if(!t||t.lv<.03||!t.a.getFloatTimeDomainData)return null;let n=t.d,s=n.length,r=this.ctx.sampleRate;t.a.getFloatTimeDomainData(n);let a=py(n,r,Rr[e],t.kind==="t"?this.note()*Math.pow(2,Rr[e][2]):0);if(!a)return t.wv||null;t.hz=r/a;let o=0,l=Math.floor(a);for(let m=0;m<l;m++)o+=n[m];o/=l;let c=m=>{let v=Math.max(1,Math.min(s-3,Math.floor(m))),_=m-v,M=n[v-1],S=n[v],y=n[v+1],b=n[v+2];return S+.5*_*(y-M+_*(2*M-5*S+4*y-b+_*(3*(S-y)+b-M)))-o},h=t.wv||my(e),f=-1e9,u=1;for(let m=1,v=Math.min(1+l,s-3-l);m<=v;m++)if(n[m-1]<o&&n[m]>=o){let _=m-(n[m]-o)/(n[m]-n[m-1]||1),M=0;for(let S=0;S<256;S+=8)M+=h[S]*c(_+S/256*a);M>f&&(f=M,u=_)}let d=Math.max(1,Math.min(4,Math.floor((s-3-u)/a))),p=new Float32Array(256),x=1e-6;for(let m=0;m<256;m++){let v=0;for(let _=0;_<d;_++)v+=c(u+(_+m/256)*a);p[m]=v,x=Math.max(x,Math.abs(v))}let g=1e-6;for(let m=0;m<256;m++)p[m]=p[m]/x*.6+(t.wv?t.wv[m]:p[m]/x)*.4,g=Math.max(g,Math.abs(p[m]));for(let m=0;m<256;m++)p[m]/=g;return t.wv=p}note(){let e=this.beat,t=vi.find(n=>e>=n[0]&&e<n[0]+n[1]);return t?440*Math.pow(2,(t[2]-69)/12):0}};function py(i,e,[t,n],s){let r=i.length,a=Math.max(8,e/n),o=Math.min(r*.66,e/t),l=Math.min(720,Math.floor(r-o-2)),c=M=>s?[0,-1,1,-2,2].find(S=>Math.abs(e/M/(s*Math.pow(2,S))-1)<.2):9,h=M=>{let S=0,y=1e-9,b=1e-9;for(let w=0;w<l;w+=2){let C=i[w],T=i[w+M];S+=C*T,y+=C*C,b+=T*T}return S/Math.sqrt(y*b)},f=[],u=0,d=null;for(let M=Math.floor(a);M<=o;M+=M<48?1:Math.ceil(M/60)){let S=c(M);if(S==null)continue;let y=h(M);f.push([M,y]),y>u&&(u=y),!S&&(!d||y>d[1])&&(d=[M,y])}if(u<.5)return 0;let p=d&&d[1]>u*.82?d:f.find((M,S)=>M[1]>=u*.93&&(!f[S+1]||f[S+1][1]<=M[1]));if(!p)return 0;let[x,g]=p;for(let M of[-1,1])for(let S=x+M,y=0;y<9&&S>6&&S<o+8;S+=M,y++){let b=h(S);if(b>g)g=b,x=S;else break}let m=h(x-1),v=h(x+1),_=m-2*g+v;return x+(_?Math.max(-.5,Math.min(.5,.5*(m-v)/_)):0)}var ef={};function my(i){if(ef[i])return ef[i];let e=Er[i]||{h:[1],p:[0]},t=new Float32Array(256);for(let n=0;n<256;n++)for(let s=0;s<e.h.length;s++)t[n]+=e.h[s]*Math.sin(2*Math.PI*(s+1)*n/256+(e.p[s]||0));return ef[i]=t}function gy(i,e){let t=Math.floor(i.sampleRate*e),n=i.createBuffer(2,t,i.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),a=0;for(let o=0;o<t;o++){let l=o/i.sampleRate,c=Math.exp(-l*6.2/e)*(l<.012?0:1),h=.5-.34*Math.min(1,l/e);a+=(Math.random()*2-1-a)*h,r[o]=a*c*.34}for(let[o,l]of[[.013,.5],[.021,.36],[.029,.3],[.041,.22],[.057,.16]])r[Math.floor((o+s*.0017)*i.sampleRate)]+=l*.5}return n}function by(){let e=new Uint8Array(844),t=(r,a)=>{for(let o=0;o<a.length;o++)e[r+o]=a.charCodeAt(o)},n=new DataView(e.buffer);t(0,"RIFF"),n.setUint32(4,836,!0),t(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,8e3,!0),n.setUint32(28,8e3,!0),n.setUint16(32,1,!0),n.setUint16(34,8,!0),t(36,"data"),n.setUint32(40,800,!0),e.fill(128,44);let s="";return e.forEach(r=>{s+=String.fromCharCode(r)}),"data:audio/wav;base64,"+btoa(s)}var ie=(i,e=document)=>e.querySelector(i),De=(i,e=document)=>[...e.querySelectorAll(i)],nt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Te=i=>rt[i].ko,ke=i=>rt[i].f,Wt=matchMedia("(prefers-reduced-motion:reduce)").matches;function ot(i,e){let[t,n]=e.split("/"),s=i.replace(/\(.*?\)/g,""),r=s.charCodeAt(s.length-1),a=r>=44032&&r<=55203?(r-44032)%28:0;return i+(e==="으로/로"?a&&a!==8?t:n:a?t:n)}var cn=i=>i[Math.floor(Math.random()*i.length)],Bt=i=>{let e=i.slice();for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},tf="orchestra-v1",rf=()=>({awake:{},ear:{},met:{},heard:{},seen:{},ans:{},found:{},first:{},last:{},prac:{n:0,ok:0,per:{},mix:{},lv5:{}},note:{pick:"",words:[],why:""},at:[0,0],sent:null,sent1:null}),is=(i,e={})=>!!i&&typeof i=="object"&&Array.isArray(i)===Array.isArray(e),zi=i=>Number.isFinite(+i)?+i:0,Wa=(i,e=t=>t)=>{let t={};for(let n in i)if(rt[n]&&i[n]!=null){let s=e(i[n]);s!=null&&(t[n]=s)}return t};function xy(i){let e=rf();if(!is(i))return e;for(let s in i){let r=i[s],a=e[s];if(r!=null){if(!(s in e)||a===null){(!(s in e)||is(r))&&(e[s]=r);continue}if(typeof a!="object"){typeof r==typeof a&&(e[s]=r);continue}if(is(r,a)){if(Array.isArray(a)){e[s]=r;continue}for(let o in r)r[o]!=null&&(a[o]==null||(typeof a[o]=="object"?is(r[o],a[o]):typeof r[o]==typeof a[o]))&&(a[o]=r[o])}}}for(let s of["awake","met","heard"])e[s]=Wa(e[s]);e.ear=Wa(e.ear,s=>is(s)?{ok:zi(s.ok),miss:zi(s.miss),with:Wa(is(s.with)?s.with:{},zi)}:null);let t=e.prac,n=e.note;t.solo=Wa(is(t.solo)?t.solo:{}),t.per=Wa(t.per,s=>is(s,[])?[zi(s[0]),zi(s[1])]:null);for(let s in t.mix)(!s.split(">").every(r=>rt[r])||!/>/.test(s)||!zi(t.mix[s]))&&delete t.mix[s];return t.lv=Math.max(0,Math.min(9,Math.floor(zi(t.lv)))),typeof e.ans.color!="string"&&delete e.ans.color,rt[n.pick]||(n.pick=""),n.words=n.words.filter(s=>typeof s=="string"),e.at=[zi(e.at[0]),zi(e.at[1])],e}var Xe={d:rf(),load(){try{let i=JSON.parse(localStorage.getItem(tf)||"null");i&&(this.d=xy(i))}catch{}return this.d},save(){try{localStorage.setItem(tf,JSON.stringify(this.d))}catch{}this.on&&this.on()},wipe(){this.d=rf();try{localStorage.removeItem(tf)}catch{}}},nf=/\bpt\b/,sf=i=>i<0?-1:1,pc=class{constructor(e,t){this.root=e,this.w=t,this.list=[],t.addEventListener("drawn",()=>this.sync())}set(e){let t=document.activeElement,n=this.root.contains(t)?t.dataset.k||"":null;if(this.root.textContent="",this.n=0,this.up=!1,this.tall=null,this.F=null,this.t0=performance.now(),clearTimeout(this.tm),this.list=e.map(s=>{let r=document.createElement(s.click?"button":"span");return s.click&&(r.type="button",r.addEventListener("click",s.click)),r.className="lb "+(s.cls||""),s.f&&(r.dataset.f=s.f),r.innerHTML=s.html,s.key&&(r.dataset.k=s.key),nf.test(s.cls||"")&&(r.style.visibility="hidden"),this.root.append(r),{...s,el:r}}),this.onset&&this.onset(),this.w.dirty=3,this.sync(),this.list.some(s=>nf.test(s.cls||""))&&(this.tm=setTimeout(()=>{this.w.dirty=3},2700)),n!=null){let s=n&&this.get(n);s&&s.click&&s.el.focus({preventScroll:!0}),(!s||document.activeElement!==s.el)&&ie("#sheet").focus({preventScroll:!0})}}get(e){return this.list.find(t=>t.key===e)}fresh(){this.F=null,this.tall=null,this.list.forEach(e=>{e.bw=e.bh=0})}sync(){if(!this.list.length)return;this.n++;let e=[],t=[],n=this.w.w,s=ie("#sheet").getBoundingClientRect(),r=s.width>n*.7&&s.top>this.w.h*.28&&ie("#sheet").childElementCount?s.top:1e6;for(let a of this.list){let o=a.at();if(!o||o.z>1){a.el.style.visibility="hidden";continue}nf.test(a.cls||"")?e.push([a,o]):t.push({o:a,p:o,hw:(a.bw||(a.bw=a.el.offsetWidth||80))/2,h:a.bh||(a.bh=a.el.offsetHeight||40),x:o.x,y:o.y})}r<1e6&&t.forEach(a=>{a.o.dy==null&&(a.y=Math.min(a.y,r-12-a.h))}),t.sort((a,o)=>a.x-o.x);for(let a=0,o=t.length>1;a<24&&o;a++){o=!1;for(let l=0;l<t.length;l++)for(let c=l+1;c<t.length;c++){let h=t[l],f=t[c],u=h.hw+f.hw+4-(f.x-h.x);u>.5&&Math.abs(h.y-f.y)<(h.h+f.h)*.42&&(h.x-=u/2,f.x+=u/2,o=!0)}t.forEach(l=>{l.x=Math.max(4+l.hw,Math.min(n-4-l.hw,l.x))})}for(let{o:a,p:o,x:l,y:c,hw:h}of t)a.el.style.visibility="",a.el.style.transform=`translate3d(${Math.max(4+h,Math.min(n-4-h,l)).toFixed(1)}px,${c.toFixed(1)}px,0) translate(-50%,${a.dy==null?"6px":a.dy})`,a.after&&a.after(o);e.length&&this.place(e)}free(){let e=ie("#sheet").getBoundingClientRect(),t=ie("#hud").getBoundingClientRect(),n=this.w.w,s=this.w.h,r=(ie("#top").offsetHeight||60)+2,a=e.width>10&&ie("#sheet").childElementCount;return a&&e.width>n*.7?{l:6,r:n-6,t:r,b:e.top-5}:{l:a?e.right+10:6,r:n-6,t:r,b:Math.min(s,t.top)-2}}there(){let e=this.w;if(e.arrived!=null)return e.arrived;let t=e.view,n=e.goal;return!t||!n||Math.abs(t.dist/(n.dist*(e.drag&&e.drag.z||1))-1)<.04&&t.tgt.distanceTo(n.tgt)<t.dist*.03}box(){let e=this.w,t=e.close;if(e.closeBox)return e.closeBox();if(!t||!t.ready||!t.mn)return null;let n=[],s=[];for(let r of[t.mn.x,t.mx.x])for(let a of[t.mn.y,t.mx.y])for(let o of[t.mn.z,t.mx.z]){let l=e.hot([r,a,o]);n.push(l.x),s.push(l.y)}return{l:Math.min(...n),r:Math.max(...n),t:Math.min(...s),b:Math.max(...s)}}place(e){let t=this.w,n=()=>e.forEach(([y])=>{y.el.style.visibility="hidden"});if(!this.up&&(this.n<3||!this.there()&&performance.now()-this.t0<2600)){n(),this.n<3&&(t.dirty=Math.max(t.dirty,2));return}(!this.F||this.n%20===0)&&(this.F=this.free());let s=this.F,r=22,a=13,o=16,l=e.map(y=>y[1].x),c=e.map(y=>y[1].y),h=this.box()||{l:Math.min(...l),r:Math.max(...l),t:Math.min(...c),b:Math.max(...c)};e.forEach(([y])=>{y.bw||(y.bw=y.el.offsetWidth||80)});let f=(h.b-h.t)/Math.max(1,h.r-h.l),u=Math.max(...e.map(([y])=>y.bw)),d={[-1]:h.l-s.l-o,1:s.r-h.r-o},p=this.tall;(p==null||p&&f<.8||!p&&f>1.5)&&(this.tall=f>1.15,this.tall&&Math.max(d[-1],d[1])<u&&h.t-s.t+s.b-h.b>96?this.tall=!1:!this.tall&&h.t-s.t<44&&s.b-h.b<44&&Math.min(d[-1],d[1])>u&&(this.tall=!0));let x=this.tall,g=x?(h.l+h.r)/2:(h.t+h.b)/2,m=x?h.r-h.l:h.b-h.t,v=y=>(x?y.x:y.y)-g;if(p!==x||e.some(([y])=>!y.sd)){e.forEach(([w,C])=>{w.sd=sf(v(C))});let y=w=>x?d[w]>44:(w<0?h.t-s.t:s.b-h.b)>10,b=w=>x?0:e.filter(C=>C[0].sd===w).reduce((C,[T])=>C+T.bw+14,0);for(let w of[-1,1])!y(w)&&y(-w)&&e.forEach(([C])=>{C.sd=-w});if(y(-1)&&y(1))for(let w=0;w<e.length;w++){let C=e.filter(L=>L[0].sd<0),T=e.filter(L=>L[0].sd>0),A=C.length>T.length?C:T;if(Math.abs(C.length-T.length)<2&&b(-1)<s.r-s.l&&b(1)<s.r-s.l||A.length<2)break;A.sort((L,N)=>Math.abs(v(L[1]))-Math.abs(v(N[1])))[0][0].sd*=-1}}else e.forEach(([y,b])=>{v(b)*y.sd<-m*.3&&(!x||d[-y.sd]>y.bw)&&(y.sd=-y.sd)});let _=t.still||!this.up?1:.2,M=(h.l+h.r)/2,S=!1;e.sort((y,b)=>y[1].y-b[1].y);for(let y of[-1,1]){let b=y<0?Math.max(s.t+a,h.t-12-a):Math.min(s.b-a,h.b+12+a),w=(k,O)=>Math.abs(k.y-b)<28?k.x+sf(M-k.x)*(O+8):k.x,C=e.filter(([k])=>k.sd===y).map(([k,O])=>({o:k,p:O,hw:k.bw/2,v:x?O.y:w(O,k.bw/2)})).sort((k,O)=>x?k.v-O.v:k.p.x-O.p.x);if(!C.length)continue;let T=k=>x?s.t+a:s.l+k.hw,A=k=>x?s.b-a:s.r-k.hw,L=(k,O)=>x?40:k.hw+O.hw+12,N=!x&&C.reduce((k,O)=>k+O.hw*2+12,0)>s.r-s.l;N&&C.forEach((k,O)=>{k.t2=O%2});for(let k of N?[0,1]:[0]){let O=N?C.filter(Y=>Y.t2===k):C;O.forEach(Y=>{Y.v=Math.max(T(Y),Math.min(A(Y),Y.v))});for(let Y=1;Y<O.length;Y++)O[Y].v=Math.max(O[Y].v,O[Y-1].v+L(O[Y-1],O[Y]));for(let Y=O.length-1;Y>=0;Y--)O[Y].v=Math.min(O[Y].v,Y<O.length-1?O[Y+1].v-L(O[Y],O[Y+1]):A(O[Y]))}for(let k of C){let{o:O,p:Y,hw:K}=k,z=x?y<0?Math.max(s.l+K,h.l-o-K):Math.min(s.r-K,h.r+o+K):k.v,D=x?k.v:b+(k.t2?y*34:0);O.px==null||!this.up?(O.px=z,O.py=D):(O.px+=(z-O.px)*_,O.py+=(D-O.py)*_,Math.abs(z-O.px)+Math.abs(D-O.py)>.6&&(S=!0));let G=O.px,I=O.py,B=!x&&Math.abs(Y.y-I)<16,W=x?-y*(K+2):B?sf(Y.x-G)*(K+2):Math.max(-K+8,Math.min(K-8,Y.x-G)),H=x||B?0:-y*12,ne=Y.x-G-W,j=Y.y-I-H,U=O.el.style;U.visibility="",U.setProperty("--ox",`${(K+W).toFixed(1)}px`),U.setProperty("--oy",`${(r+H).toFixed(1)}px`),U.setProperty("--ld",`${Math.hypot(ne,j).toFixed(1)}px`),U.setProperty("--la",`${Math.atan2(j,ne).toFixed(4)}rad`),U.setProperty("--ex",`${(K+W+ne).toFixed(1)}px`),U.setProperty("--ey",`${(r+H+j).toFixed(1)}px`),U.transform=`translate3d(${G.toFixed(1)}px,${I.toFixed(1)}px,0) translate(-50%,-50%)`}}S&&(t.dirty=Math.max(t.dirty,1)),this.up||(this.up=!0,this.root.offsetWidth,e.sort((y,b)=>y[0].py-b[0].py).forEach(([y],b)=>{y.el.style.setProperty("--i",b),y.el.classList.add("in")}))}};function gc(i,e,t,n=2){let s=Er[i]||{h:[1],p:[0]},r=0,a=160,o=[];for(let l=0;l<=a;l++){let c=l/a*n,h=0;for(let f=0;f<s.h.length;f++)h+=s.h[f]*Math.sin(2*Math.PI*(f+1)*c+(s.p[f]||0));o.push(h),r=Math.max(r,Math.abs(h))}return o.map((l,c)=>`${c?"L":"M"}${(c/a*e).toFixed(1)} ${(t/2-l/r*t*.46).toFixed(1)}`).join("")}var ss=(i,e=84,t=26,n=2)=>`<svg class="wv" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" aria-hidden="true"><path d="${gc(i,e,t,n)}"/></svg>`,mc=class{constructor(e,t){this.cv=e,this.s=t;let n=vi.map(r=>r[2]);this.lo=Math.min(...n),this.hi=Math.max(...n),this.T=vi[vi.length-1][0]+vi[vi.length-1][1],this.trail=[],this.on=!0;let s=()=>{!this.on||!e.isConnected||(requestAnimationFrame(s),this.draw())};requestAnimationFrame(s)}draw(){let e=this.cv,t=Math.min(2,devicePixelRatio||1),n=e.clientWidth,s=e.clientHeight;if(!n)return;e.width!==Math.round(n*t)&&(e.width=Math.round(n*t),e.height=Math.round(s*t));let r=e.getContext("2d"),a=this.s.on&&this.who?this.s.beat:-1,o=a.toFixed(2)+this.who+getComputedStyle(e).color+n;if(o===this.key)return;this.key=o,r.setTransform(t,0,0,t,0,0),r.clearRect(0,0,n,s);let l=getComputedStyle(e).color,c=f=>f/this.T*n,h=f=>s-5-(f-this.lo)/(this.hi-this.lo)*(s-10);if(a>=0){let f=this.trail[this.trail.length-1];!f||f.who!==this.who||a<f.b?(f&&a<f.b&&(this.trail=[]),this.trail.push({who:this.who,a,b:a})):f.b=a}r.lineWidth=3.2,r.lineCap="round";for(let[f,u,d]of vi){r.globalAlpha=.26,r.strokeStyle=l,r.beginPath(),r.moveTo(c(f)+1.6,h(d)),r.lineTo(c(f+u)-2.4,h(d)),r.stroke(),r.globalAlpha=1;for(let p of this.trail){let x=Math.max(f,p.a),g=Math.min(f+u,p.b);g>x&&(r.strokeStyle=this.color(p.who),r.beginPath(),r.moveTo(c(x)+1.6,h(d)),r.lineTo(Math.max(c(x)+1.7,c(g)-2.4),h(d)),r.stroke())}}if(a>=0){let f=vi.find(u=>a>=u[0]&&a<u[0]+u[1]);f&&(r.fillStyle=this.color(this.who),r.beginPath(),r.arc(c(a),h(f[2]),5.5,0,7),r.fill())}}color(e){return getComputedStyle(document.documentElement).getPropertyValue(`--${ke(e)}-${document.body.dataset.house==="dark"?"d":"l"}`).trim()||"#888"}},Ar=class{constructor(e,t,n,s){this.o=t,this.box=e,this.end=t.end||0,this.onTime=n,this.onState=s,this.t=t.start||0;let r=/iP(ad|hone|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||"")&&navigator.maxTouchPoints>1;t.cover&&!r?(e.innerHTML=`<button type="button" class="cov" style="background-image:url(${t.cover})"><span>연주 켜기</span></button>`,ie(".cov",e).onclick=()=>{this.open(this.t,!0),this.f.focus({preventScroll:!0})}):this.open(this.t)}open(e,t){let{id:n,title:s="연주 영상"}=this.o,r=this.end,a=this.onState,o=this.box,l=encodeURIComponent(location.origin);o.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${n}?enablejsapi=1${t?"&autoplay=1":""}&playsinline=1&rel=0&cc_load_policy=0&start=${Math.floor(e)}${r?`&end=${Math.ceil(r)+1}`:""}&origin=${l}" title="${nt(s)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`,this.f=ie("iframe",o),this.h=c=>{if(!this.f||c.source!==this.f.contentWindow)return;let h;try{h=typeof c.data=="string"?JSON.parse(c.data):c.data}catch{return}if(!h||typeof h!="object")return;let f=h.info;h.event==="onReady"&&(this.ready=!0,this.m&&this.mute(!0)),f&&typeof f=="object"&&(typeof f.playerState=="number"&&f.playerState!==this.st&&(this.st=f.playerState,a&&a(this.st)),typeof f.currentTime=="number"&&(this.t=f.currentTime,this.at=performance.now(),this.end&&this.t>=this.end&&this.t<this.end+2&&this.st===1&&this.cmd("pauseVideo"),this.onTime&&this.onTime(this.t,this.st)))},addEventListener("message",this.h),this.f.addEventListener("load",()=>{let c=0;clearInterval(this.k),this.k=setInterval(()=>{this.post({event:"listening",id:1,channel:"widget"}),(++c>8||this.ready)&&clearInterval(this.k)},300)})}post(e){try{this.f.contentWindow.postMessage(JSON.stringify(e),"*")}catch{}}cmd(e,...t){this.post({event:"command",func:e,args:t})}seek(e,t){if(this.end=t||0,!this.f){this.t=e,this.box&&this.open(e,!0);return}this.cmd("seekTo",e,!0),this.cmd("playVideo")}pause(){this.cmd("pauseVideo")}mute(e){this.m=!!e,this.cmd(e?"mute":"unMute")}kill(){clearInterval(this.k),this.h&&removeEventListener("message",this.h),this.f&&this.f.remove(),this.f=this.box=null}},Et=i=>ln[i].name;var Dt={piccolo:{first:"입김(공기 줄기)과 관 속의 공기",how:"입김이 입구멍 모서리에 부딪혀 갈라지면 관 속 공기가 떨려요. 리드는 없어요.",parts:[["head","머리관","입구멍이 있는 관이에요. 여기서 소리가 시작돼요.","head_joint"],["embouchure","입구멍","입김을 모서리에 비스듬히 부는 구멍이에요.","embouchure_hole"],["body","몸통관","소리 구멍과 키가 모여 있어요.","wooden_body"],["keys","키","누르면 구멍이 여닫혀 음높이가 바뀌어요.","keys"]],mat:"그레나딜라 같은 단단한 나무(요즘 전문가용 대부분), 또는 은·양은",tim:["높은","날카로운","반짝이는","휘파람 같은"],tech:[["더블·트리플 텅잉","혀를 빠르게 번갈아 쳐 음을 잘게 끊어요."],["트릴","이웃한 두 음을 빠르게 오가요."],["빠른 음계","높은 음들을 미끄러지듯 빠르게 달려요."]],mix:["flute","플루트보다 한 옥타브 높아서, 전체 합주 위로 휘파람처럼 뚫고 나와요."],fact:"플루트의 절반 길이인 작은 악기지만 소리는 아주 커요. 플루트·피콜로 연주자가 듣는 소리를 재 보니 95데시벨로, 귀 보호 기준인 85데시벨을 넘었어요.",role:"가락을 한 옥타브 위에서 겹쳐 반짝이게 해요.",br:["A (+ 푸가 첫 등장)","플루트 2대와 함께 아주 빠르게 연주해요(하프, 바이올린, 트라이앵글이 반주). 마지막 푸가도 피콜로가 혼자 시작해요."]},flute:{first:"입김(공기 줄기)과 관 속의 공기",how:"입김이 입구멍 모서리에서 갈라지며 관 속 공기를 떨게 해요. 리드가 없는 목관악기예요.",parts:[["head","머리관","끝으로 갈수록 살짝 좁아지는 관이에요.",[.17,.0205,.0095]],["lip","입술판","아랫입술을 대는 판이에요. 가운데 입구멍이 있어요.","lip_plate"],["body","몸통관","키 대부분이 달린 가장 긴 관이에요.","trill_keys"],["foot","발관","가장 낮은 음을 내는 짧은 관이에요.","foot_joint"],["keys","키","누르면 구멍이 여닫혀 음높이가 바뀌어요.","keys"]],mat:"은·양은(도금)이 많고 금·백금도 씀. 옛 플루트는 나무",tim:["맑은","부드러운","가벼운","숨결 섞인"],tech:[["비브라토","숨의 세기를 물결처럼 흔들어 음을 떨어요."],["더블·트리플 텅잉","혀로 빠르게 음을 끊어요."],["플러터 텅잉","혀를 굴려 '푸르르' 소리를 내요."]],mix:["clarinet","음과 함께 '후' 하는 숨소리가 섞여 들려요. 클라리넷에는 이 숨소리가 거의 없어요."],fact:"독일 동굴에서 나온 독수리 뼈 피리는 3만 5천 년쯤 됐어요. 지금까지 알려진 가장 오래된 악기 가운데 하나예요.",role:"높은 자리에서 가락을 자주 맡아요.",br:["A","피콜로와 함께 첫 변주를 맡아 새처럼 빠르게 움직여요(하프, 바이올린, 트라이앵글이 반주)."]},oboe:{first:"겹리드(갈대 두 장)",how:"얇은 갈대 두 장을 맞붙인 겹리드를 불면 두 장이 서로 부딪치며 떨려요.",parts:[["reed","겹리드","갈대 두 장이 맞붙어 떨리는 소리의 출발점이에요.","double_reed"],["upper","윗관","리드를 꽂는 관이에요. 안쪽이 약 4mm로 아주 좁아요.","octave_key"],["lower","아랫관","아래로 갈수록 넓어지는 관이에요.","little_finger_keys"],["bell","벨","살짝 벌어진 끝부분이에요.","bell"],["keys","키","손가락이 닿지 않는 구멍까지 여닫아요.","finger_plate"]],mat:"그레나딜라·흑단·로즈우드 같은 단단한 나무, 양은 키",tim:["콧소리 섞인","또렷한","애절한","시골 들판 같은"],tech:[["비브라토","숨이나 턱으로 음을 가늘게 떨어요."],["긴 레가토","적은 숨으로 긴 가락을 이어 불어요."],["스타카토","혀로 리드를 막아 음을 짧게 끊어요."]],mix:["clarinet","'앵' 하는 콧소리가 섞인 가늘고 또렷한 소리면 오보에예요."],fact:"공연 전 오케스트라는 오보에가 내는 '라' 음에 맞춰 조율해요. 오보에 소리는 또렷해서 잘 들리고, 그 자리에서 음높이를 바꾸기 어려워서 다른 악기가 맞춰 줘요.",role:"홀로 노래하기도 하고, 목관악기끼리 화음도 채워요.",br:["B","오보에 2대가 느리고 노래하듯 애절한 가락을 불러요."]},clarinet:{first:"홑리드(갈대 한 장)",how:"마우스피스에 붙인 갈대 한 장이 떨려요. 한쪽이 막힌 원통관이라 낮은음이 깊게 나요.",parts:[["mouthpiece","마우스피스","리드를 붙여 입에 무는 부분이에요.","mouthpiece"],["reed","홑리드","갈대 한 장이 떨려 소리가 시작돼요.","reed"],["barrel","배럴","길이를 조절해 음을 맞추는 짧은 통이에요.",[0,.578,.0155]],["body","윗관·아랫관","구멍과 키가 달린 곧은 원통관이에요.","ring_keys"],["bell","벨","나팔처럼 벌어진 끝이에요. 낮은음을 고르게 해요.","bell"]],mat:"그레나딜라(아프리카 흑단), 연습용은 플라스틱. 마우스피스는 단단한 고무(에보나이트)",tim:["둥근","따뜻한","깊은","매끄러운"],tech:[["음역 뛰어넘기","엄지 키 하나로 한 옥타브 반쯤 위로 뛰어올라요."],["아르페지오","화음의 음을 낮은 데서 높은 데로 빠르게 펼쳐요."],["글리산도","음을 미끄러뜨리듯 끌어 올려요."]],mix:["oboe","콧소리 없이 둥글고, 낮은음으로 내려가면 속이 빈 듯 깊게 울려요."],fact:"플루트와 길이가 거의 같은데도 가장 낮은 음은 한 옥타브 가까이 더 낮아요. 한쪽 끝이 막힌 관처럼 울리기 때문이에요.",role:"낮은음부터 높은음까지 넘나들며 가락도 화음도 맡아요.",br:["C","클라리넷 2대가 날렵하게 오르내리고, 튜바가 뒤뚱뒤뚱 걷듯 반주해요."]},bassoon:{first:"겹리드(갈대 두 장)",how:"굽은 쇠관 끝에 꽂은 겹리드가 떨리고, 반으로 접힌 긴 관 속 공기가 낮게 울려요.",parts:[["reed","겹리드","오보에보다 넓은 갈대 두 장이 떨려요.","reed"],["bocal","보칼","리드와 몸통을 잇는 굽은 쇠관이에요.","bocal"],["wing","좁은 윗관","보칼을 꽂는 관이에요. 윙 조인트라고 해요.",[.018,.8,.02]],["boot","꺾인 아랫관","관이 U자로 꺾여 되돌아가는 아랫부분이에요.","boot_joint"],["bell","벨","맨 위 끝이에요. 가장 낮은 음이 여기서 나와요.","bell"]],mat:"단풍나무 몸통, 양은 키와 보칼",tim:["구수한","익살스러운","둥근","낮고 부드러운"],tech:[["스타카토","짧게 통통 끊어 익살스러운 느낌을 내요."],["레가토","음을 이어 부드럽게 노래해요."],["넓은 도약","낮은음과 높은음 사이를 훌쩍 뛰어요."]],mix:["cello","음 첫머리가 '톡' 하고 끊겨 시작돼요. 첼로처럼 활이 줄을 긋는 소리는 없어요."],fact:"높이는 135cm쯤이지만 접힌 관을 펴면 약 2.5m예요. 두 엄지손가락으로 누르는 키(누름쇠)만 13개쯤 돼요.",role:"목관악기의 낮은음을 받쳐요.",br:["D","바순 2대가 행진곡풍으로 씩씩하고 장난스럽게 걸어가요."]},violin:{first:"줄(현)",how:"활털이 줄을 문지르면 줄이 떨리고, 브리지를 거쳐 나무 몸통이 크게 울려요.",parts:[["strings","줄","네 줄을 활로 긋거나 손으로 뜯어요.","strings"],["bridge","브리지","줄의 떨림을 몸통으로 전하는 나무 다리예요.","bridge"],["fhole","f자 구멍","앞판이 잘 떨리게 돕고 소리를 내보내요.",[-.054,.141,.02]],["scroll","스크롤·줄감개","소라 모양 머리예요. 줄감개로 음을 맞춰요.","scroll"],["bow","활","말총을 팽팽하게 건 막대예요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 활털 말총",tim:["밝은","화려한","섬세한","노래하는"],tech:[["피치카토","활 대신 손가락으로 줄을 뜯어요."],["비브라토","왼손가락을 흔들어 음을 떨어요."],["더블 스톱","두 줄을 한꺼번에 그어 화음을 내요."]],mix:["viola","가장 높은 줄인 미 줄(E현)의 반짝이는 고음이 나오면 바이올린이에요."],fact:"몸통 속에는 '사운드 포스트'라는 작은 나무 기둥이 접착제 없이 끼워져 있어, 앞판의 떨림을 뒤판으로 전해요.",role:"가락을 가장 자주 맡아요.",br:["E","제1·제2바이올린이 폴란드 춤곡처럼 화려하게 연주해요."]},viola:{first:"줄(현)",how:"바이올린처럼 활로 줄을 떨게 해요. 줄이 더 길고 굵어서 도와 솔 사이만큼(5도) 낮은 소리가 나요.",parts:[["strings","줄","도–솔–레–라 네 줄이에요. 가장 낮은 줄이 도예요.","strings"],["body","몸통","바이올린보다 5cm쯤 더 긴 울림통이에요.",[.085,.09,.02]],["bridge","브리지","줄의 떨림을 몸통으로 전하는 나무 다리예요.","bridge"],["fhole","f자 구멍","앞판이 잘 떨리게 돕고 소리를 내보내요.",[-.066,.166,.024]],["bow","활","바이올린 활보다 조금 더 무거워요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단(바이올린과 같은 구성)",tim:["차분한","어두운","부드러운","그윽한"],tech:[["비브라토","왼손가락을 흔들어 음을 떨어요."],["피치카토","손가락으로 줄을 뜯어요."],["약음기(소르디노)","브리지에 끼워 소리를 더 작고 먹먹하게 해요."]],mix:["violin","바이올린이 못 내려가는 낮은 '도'까지 내려가고, 소리가 더 어둡고 살짝 콧소리가 나요."],fact:"바이올린처럼 잘 울리려면 몸통이 51cm쯤이어야 하는데, 그러면 너무 커서 어깨에 올리고 켜기 어려워요. 그래서 40cm쯤으로 만들고, 음색도 독특해졌어요.",role:"가운데에서 화음을 채워요.",br:["F","조금 느려지며 그윽하게 노래하고, 목관악기와 금관악기가 번갈아 짧게 받쳐 줘요."]},cello:{first:"줄(현)",how:"활이 굵은 줄을 떨게 하고, 큰 나무 몸통이 그 떨림을 낮고 넉넉하게 울려요.",parts:[["strings","줄","비올라보다 한 옥타브 낮은 네 줄이에요.","strings"],["body","몸통","두께가 12cm쯤 되는 큰 울림통이에요.",[.16,.47,.06]],["bridge","브리지","줄의 떨림을 앞판으로 전해요.","bridge"],["endpin","엔드핀","바닥에 꽂아 악기를 받치는 쇠막대예요.",[0,.16,0]],["bow","활","바이올린 활보다 짧고 튼튼해요.",""]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 엔드핀 강철·탄소섬유",tim:["따뜻한","묵직한","포근한","풍부한"],tech:[["노래하듯 잇기","활을 길게 써서 사람이 노래하듯 이어요."],["피치카토","줄을 뜯어 '둥' 하고 울려요."],["비브라토","왼손을 크게 흔들어 음을 따뜻하게 떨어요."]],mix:["viola","비올라보다 한 옥타브 낮게 내려가고, 가슴에서 울리는 남자 목소리처럼 두툼해요."],fact:"바닥에 꽂는 엔드핀은 1800년대 중반부터 널리 쓰였어요. 그전에는 첼로를 종아리 사이에 끼워 들고 연주하는 사람이 많았어요.",role:"낮은음을 받치다가 노래하는 가락도 맡아요.",br:["G","달래듯 달콤하고 다정한 가락을 노래해요."]},bass:{first:"줄(현)",how:"굵고 긴 줄이 천천히 떨리고, 커다란 나무 몸통이 그 떨림을 울려요. 세우면 전체 높이가 180cm쯤 돼요.",parts:[["strings","줄","미–라–레–솔 네 줄이에요. 아주 길고 굵어요.","strings"],["shoulder","처진 어깨","낮은 줄에 손이 닿도록 어깨가 비스듬해요.",[-.17,1.2,.05]],["body","몸통","첼로보다 두 배쯤 두꺼운 울림통이에요.",[.25,.5,.1]],["machine","줄감개 기어","굵은 줄을 톱니바퀴로 감아 조여요.","scroll"],["endpin","엔드핀","바닥에 꽂아 악기를 받쳐요.",[0,.1,0]]],mat:"앞판 가문비나무, 뒤판·옆판 단풍나무, 지판 흑단, 강철 줄",tim:["무거운","굵은","웅웅거리는","어두운"],tech:[["피치카토","줄을 뜯어 '둥둥' 박자를 받쳐요. 재즈에서도 많이 써요."],["트레몰로","활을 잘게 떨어 천둥 같은 긴장감을 내요."],["활 바꿔 긋기(데타셰)","음마다 활 방향을 바꿔 또박또박 그어요."]],mix:["cello","여기서는 첼로와 같은 높이로 연주해요. 음이 시작될 때 줄이 긁히는 느낌이 나고, 소리가 더 무거워요."],fact:"바이올린·비올라·첼로는 이웃한 두 줄이 도와 솔 사이(5도)만큼 벌어지는데, 더블베이스만 도와 파 사이(4도)예요. 악보도 실제 소리보다 한 옥타브 높게 적어요.",role:"현악기의 가장 낮은음으로 바닥을 받쳐요.",br:["H","느리게 시작해 점점 빨라지기를 두 번 되풀이해요. 목관악기와 탬버린이 반주해요."]},harp:{first:"줄(현)",how:"손가락 끝으로 줄을 뜯으면 줄이 떨리고, 아래쪽 울림통이 소리를 키워요.",parts:[["strings","47개의 줄","도는 빨강, 파는 검정이나 파랑이라 찾기 쉬워요.","strings"],["soundbox","울림통","줄의 떨림을 키우는 비스듬한 나무통이에요.","soundboard"],["neck","목","줄을 감는 핀과 음을 바꾸는 원판이 있어요.","neck"],["column","기둥","속이 비어 페달과 이어진 막대가 지나가요.","column"],["pedals","페달 7개","음이름마다 하나씩, 밟아서 반음을 바꿔요.","pedals"]],mat:"단풍나무 몸체, 가문비나무 울림판, 줄은 거트(동물 창자로 꼰 줄)·나일론·강철",tim:["맑은","영롱한","흐르는 듯한","은은한"],tech:[["글리산도","줄 위로 손을 훑어 물결 같은 소리를 내요."],["아르페지오","화음의 음을 차례로 펼쳐 뜯어요."],["하모닉스","줄 가운데를 살짝 짚고 뜯어 종소리를 내요."]],mix:["violin","바이올린은 활로 문질러 소리가 쭉 이어지고, 하프는 줄을 퉁겨서 울린 뒤 천천히 사라져요."],fact:"새끼손가락은 짧아서 거의 쓰지 않아요. 여덟 손가락으로 줄 47개를 다루고, 줄 전체가 당기는 힘은 약 1톤이에요.",role:"화음을 한 음씩 펼쳐서 은은하게 깔아 줘요.",br:["I","당당한 화음과 소용돌이치는 아르페지오를 펼쳐요. 플루트와 피콜로가 주인공일 때는 뒤에서 반주해요."]},horn:{first:"입술",how:"마우스피스에 댄 입술이 떨리고, 둥글게 감긴 긴 관 속 공기가 울려요.",parts:[["mouthpiece","마우스피스","깔때기 모양이라 소리가 부드러워요.","mouthpiece"],["tubing","감긴 관","펴면 약 3.7m예요. 둥글게 말아 놓았어요.","tuning_slide"],["valves","밸브(로터리)","왼손으로 눌러 관 길이를 바꿔요.","rotary_valves"],["bell","벨","지름 30cm쯤이에요. 뒤쪽을 향해 열려 있어요.","bell"]],mat:"황동·금황동·양은",tim:["부드러운","둥근","은은한","포근한"],tech:[["벨에 손 넣기","오른손을 벨에 넣어 음색과 음높이를 다듬어요."],["스톱 주법","손으로 벨을 꽉 막아 쇳소리를 내요."],["벨 업","벨을 들어 올려 소리를 크게 뻗게 해요."]],mix:["trombone","소리 테두리가 둥글고 멀리서 오는 듯해요. 트롬본은 앞으로 곧게 뻗어 더 번쩍여요."],fact:"금관악기 가운데 드물게 왼손으로 밸브를 눌러요. 오른손은 벨 속에 넣어 소리를 다듬어요.",role:"길게 이어지는 화음으로 다른 소리를 이어 줘요.",br:["J","호른 4대가 차례로 겹쳐 들어와 둥글고 넓은 화음을 만들어요."]},trumpet:{first:"입술",how:"컵 모양 마우스피스에 댄 입술이 떨리고, 굵기가 거의 일정한 관이 밝고 곧은 소리를 만들어요.",parts:[["mouthpiece","마우스피스","얕은 컵 모양이라 소리가 밝아요.","mouthpiece"],["valves","피스톤 밸브 3개","누르면 관이 길어져 음이 낮아져요.","valves"],["slide","조율관","빼고 넣어 전체 음을 맞춰요.","slide"],["bell","벨","지름 12cm쯤이에요. 소리를 앞으로 곧게 보내요.","bell"]],mat:"황동(금·은 도금 또는 래커)",tim:["밝은","화려한","당당한","날카로운"],tech:[["더블·트리플 텅잉","혀를 빠르게 번갈아 팡파르처럼 끊어요."],["약음기(뮤트)","벨에 끼우면 가늘고 콧소리 나는 음이 돼요."],["팡파르","화음의 음을 뛰어다니며 신호처럼 울려요."]],mix:["trombone","트럼펫은 트롬본보다 한 옥타브쯤 높아서, 가장 높고 번쩍이는 금관 소리예요."],fact:"고대 이집트 투탕카멘 무덤에서도 은 트럼펫과 청동 트럼펫이 하나씩 나왔어요. 3천 년도 더 된 악기예요.",role:"힘찬 가락과 신호 같은 소리를 맡아요.",br:["K","트럼펫 2대가 군악대처럼 빠르게 주고받고, 작은북과 짧게 끊는 현악기가 반주해요."]},trombone:{first:"입술",how:"입술이 떨리고, 슬라이드를 밀고 당겨 관 길이를 바꾸면 음높이가 바뀌어요.",parts:[["mouthpiece","마우스피스","트럼펫보다 큰 컵 모양이에요.","mouthpiece"],["slide","슬라이드","밀면 관이 길어져 음이 낮아져요.","slide"],["stay","버팀대","슬라이드를 잡고 움직이는 가로대예요.",[-.395,.078,-.032]],["tuning","조율관","뒤쪽 굽은 관이에요. 전체 음을 맞춰요.","tuning_slide"],["bell","벨","지름 22cm쯤이에요. 앞을 향해 곧게 울려요.","bell"]],mat:"황동·금황동, 슬라이드 안쪽 관은 양은",tim:["우렁찬","장엄한","힘찬","묵직한"],tech:[["글리산도","슬라이드를 미끄러뜨려 음을 이어 끌어요."],["슬라이드 7자리","팔을 뻗는 길이로 반음씩 음을 골라요."],["약음기(뮤트)","벨에 끼워 소리를 작고 얇게 바꿔요."]],mix:["horn","음과 음 사이가 '우웅' 하고 미끄러지거나, 앞으로 곧게 뻗는 번쩍이는 소리면 트롬본이에요."],fact:"밸브 없이 슬라이드로 음을 바꾸는 방식은 15세기 조상 악기 '색벗' 때부터 거의 그대로예요.",role:"묵직한 화음으로 소리에 힘을 실어 줘요.",br:["L","트롬본 3대(테너 2, 베이스 1)와 튜바가 뽐내듯 장엄하게 연주해요."]},tuba:{first:"입술",how:"큰 마우스피스에 댄 입술이 천천히 떨리고, 점점 넓어지는 굵은 관이 울려요.",parts:[["mouthpiece","마우스피스","금관 중 가장 크고 깊은 컵 모양이에요.","mouthpiece"],["valves","밸브 3~6개","눌러서 관을 더 길게 만들어요.","valves"],["tubing","원뿔형 관","벨 쪽으로 갈수록 계속 넓어져요.","bottom_bow"],["bell","벨","위를 향해 크게 벌어져 소리를 퍼뜨려요.","bell"]],mat:"황동·금황동·양은",tim:["묵직한","둥근","푸근한","부드러운"],tech:[["긴 음 받치기","화음의 가장 낮은 음을 길게 깔아요."],["스타카토","짧게 끊어 '붐붐' 걷는 느낌을 내요."],["텅잉","혀로 음을 또렷하게 시작해요."]],mix:["trombone","트롬본처럼 번쩍이지 않고, '붐' 하고 둥글게 바닥에 깔리는 소리예요."],fact:"1835년에 특허를 받은 젊은 악기예요. 이 곡의 주제를 쓴 퍼셀(1659~1695)은 튜바를 본 적이 없어요.",role:"금관악기의 가장 낮은음을 받쳐요.",br:["L (+ C의 반주)","트롬본과 함께 묵직하게 나와요. 클라리넷이 주인공일 때는 밑에서 뒤뚱뒤뚱 반주해요."]},timpani:{first:"막(북면)",how:"채로 북면을 치면 막이 떨리고, 솥 모양 몸통이 울려 음높이가 또렷하게 들려요.",parts:[["head","북면(막)","가죽이나 플라스틱 막이에요. 여기가 먼저 떨려요.","drumhead"],["bowl","솥 모양 몸통","구리로 만든 반구형 울림통이에요.","copper_bowl"],["rods","조임 나사","막을 고르게 당겨 음을 맞춰요.",[-.45,.86,.33]],["pedal","페달","밟아서 막을 조이면 음이 높아져요.","pedal"],["sticks","펠트 채","채 머리가 부드러울수록 소리도 부드러워요.","mallet"]],mat:"구리(또는 황동) 몸통, 송아지·염소 가죽 또는 플라스틱 막",tim:["깊은","웅장한","둥근","울림이 긴"],tech:[["롤","두 채로 잘게 번갈아 쳐 '두루루' 이어요."],["페달 글리산도","치고 페달을 밟아 음을 미끄러뜨려요."],["소리 멈추기","손바닥을 대어 울림을 끊어요."]],mix:["bassdrum","음높이를 따라 흥얼거릴 수 있으면 팀파니, '쿵' 하고 음이름을 모르겠으면 큰북이에요."],fact:"한가운데를 치면 오히려 음높이가 거의 느껴지지 않아요. 가장자리에서 10cm쯤 안쪽을 쳐야 둥글게 울려요.",role:"중요한 순간에 힘을 실어 줘요.",br:["M-1 (사이사이 반복)","타악기 변주를 열고, 다른 타악기가 바뀔 때마다 사이를 이어 줘요."]},bassdrum:{first:"막(북면)",how:"큰 채로 막을 치면 넓은 막과 통 속 공기, 반대쪽 막이 함께 낮게 떨려요.",parts:[["head","치는 막","채로 치는 쪽 막이에요. 조금 더 두꺼워요.","drumhead"],["shell","나무 통","두 막 사이의 공기를 가두는 원통이에요.",[-.505,.78,.06]],["rods","조임 나사","10~16개로 막을 팽팽하게 당겨요.","tension_rod"],["frame","받침틀","북을 매달아 원하는 각도로 돌려요.","suspension_ring"],["beater","큰 펠트 채","부드럽고 묵직한 머리가 달렸어요.","beater"]],mat:"나무(마호가니 등) 통, 송아지 가죽 또는 플라스틱 막",tim:["낮은","깊은","웅장한","울리는"],tech:[["한 번 치기","중요한 순간에 '쿵' 하고 무게를 더해요."],["롤","두 채로 잘게 쳐 천둥 같은 소리를 내요."],["손으로 막기","남은 울림을 손으로 바로 멈춰요."]],mix:["timpani","팀파니와 달리 음이름이 느껴지지 않고, 몸으로 느껴지는 '쿵'이에요."],fact:"오스만 튀르크의 큰북 '다불'에서 온 악기예요.",role:"큰 박자에 무게를 실어 줘요.",br:["M-2","심벌즈와 짝을 이뤄 '쿵–챙' 하고 나와요."]},cymbals:{first:"금속 원판",how:"두 원판을 비스듬히 부딪치면 얇은 금속 전체가 한꺼번에 떨려요.",parts:[["plate","원판","얇은 청동판이에요. 전체가 떨려요.","bow"],["dome","가운데 돔","볼록 솟은 부분이에요. 끈 구멍이 있어요.","bell"],["edge","가장자리","가장 얇은 끝이에요. 여기가 먼저 부딪쳐요.","edge"],["strap","가죽끈","손으로 잡는 끈이에요. 울림을 막지 않아요.","strap"]],mat:"청동(구리 4 : 주석 1 정도)",tim:["화려한","번쩍이는","날카로운","시원한"],tech:[["맞부딪치기","비스듬히 스치듯 부딪쳐 '챙' 소리를 내요."],["몸에 대어 멈추기","가슴에 대면 울림이 바로 끊겨요."],["채로 롤 하기","매단 심벌을 채로 굴려 점점 커지게 해요."]],mix:["tamtam","치자마자 가장 밝은 '챙!'이 터지면 심벌즈예요. 탐탐은 조금 뒤에 소리가 부풀어요."],fact:"정면으로 딱 맞부딪치면 사이에 공기가 갇혀 소리가 죽어요. 그래서 가장자리부터 비스듬히 맞대요.",role:"음악이 가장 커지는 순간을 터뜨려 줘요.",br:["M-2","큰북과 짝을 이뤄 나와요."]},tambourine:{first:"막과 징글(작은 쇠판)",how:"막을 치거나 흔들면 테에 달린 작은 쇠판들이 서로 부딪쳐 찰랑거려요.",parts:[["frame","나무 테","손으로 잡는 둥근 틀이에요.","frame"],["head","막","손가락이나 주먹으로 치는 가죽이에요.","head"],["jingles","징글","둘씩 짝지은 작은 쇠판이에요. 찰랑거려요.","jingles"]],mat:"나무 테, 송아지 가죽 또는 플라스틱 막, 황동·양은 징글(4–20쌍)",tim:["찰랑거리는","경쾌한","밝은","흥겨운"],tech:[["흔들기 롤","손목을 빠르게 흔들어 '차르르' 이어요."],["엄지 롤","엄지로 막 가장자리를 문질러 떨게 해요."],["치기","손끝·주먹·무릎으로 막을 쳐요."]],mix:["triangle","'찰찰' 여러 쇠판이 섞인 소리에 막을 치는 '툭'이 함께 들려요."],fact:"흔들지 않고 엄지로 막을 문지르기만 해도 '차르르르' 소리가 나요. 엄지에 침이나 송진을 묻히기도 해요.",role:"춤추는 듯한 리듬을 더해요.",br:["M-3","트라이앵글과 짝을 이뤄 나와요. 더블베이스가 주인공일 때도 반주로 들려요."]},triangle:{first:"강철 막대",how:"끈에 매단 쇠막대를 쇠채로 치면 막대 전체가 오래 떨려요.",parts:[["rod","강철 막대","세모꼴로 구부린 막대예요. 전체가 떨려요.","rod"],["gap","열린 모서리","한쪽 끝이 떨어져 있어 울림이 풍성해요.","open_corner"],["cord","끈","가늘게 매달아 떨림을 막지 않게 해요.","loop"],["beater","쇠채","굵기에 따라 소리 크기가 달라져요.","beater"]],mat:"강철(황동·청동도 있음)",tim:["맑은","높은","투명한","영롱한"],tech:[["한 번 치기","'팅' 하고 울린 뒤 오래 남게 해요."],["모서리 롤","한 모서리 안쪽을 빠르게 오가며 쳐요."],["손으로 막기","막대를 쥐어 소리를 짧게 끊어요."]],mix:["tambourine","한 줄기로 '팅' 하고 맑게 울려 길게 남아요. 탬버린처럼 잘게 부서지지 않아요."],fact:"세 모서리 중 하나는 일부러 붙이지 않아요. 그래야 음높이가 하나로 정해지지 않고 여러 높은 소리가 섞여 반짝여요.",role:"합주 위에 반짝이는 소리를 얹어요.",br:["M-3","탬버린과 짝을 이뤄 나와요."]},snare:{first:"윗막, 이어서 아랫막과 스네어 줄",how:"윗막을 치면 아랫막도 떨리고, 거기 닿은 줄들이 '차르르' 부딪쳐요.",parts:[["top","윗막","채로 치는 막이에요.","drumhead"],["bottom","아랫막","얇은 막이에요. 윗막을 따라 떨려요.","snare_head"],["snares","스네어 줄","아랫막에 닿아 '차르르' 소리를 내요.","snares"],["lever","스네어 레버","줄을 붙였다 뗐다 하는 손잡이예요.","strainer"],["shell","통","막 사이 공기를 가두는 짧은 원통이에요.","shell"]],mat:"금속 또는 나무 통, 플라스틱·송아지 가죽 막, 금속이나 동물 창자로 꼰 줄(8–18가닥)",tim:["딱 끊어지는","날카로운","또렷한","경쾌한"],tech:[["롤","두 채를 튕겨 '드르르르' 이어요."],["림 샷","막과 테를 함께 쳐 '탕' 소리를 내요."],["장식음 붙이기","큰 음 앞에 짧은 음을 살짝 붙여요."]],mix:["tambourine","쇠 찰랑임 없이 '탁' 하고 마른 소리 뒤에 '차르르'가 짧게 붙어요."],fact:"레버로 아래쪽 줄을 떼면 '차르르'가 사라지고 '통' 하는 보통 북소리가 나요.",role:"행진하듯 또렷한 리듬을 맡아요.",br:["M-4 (+ K의 반주)","우드블록과 짝을 이뤄 나와요. 트럼펫이 주인공일 때는 군악대처럼 반주해요."]},woodblock:{first:"나무 덩어리 윗면",how:"채로 나무 윗면을 치면 나무가 떨리고, 옆으로 판 빈 틈의 공기가 울려요.",parts:[["top","윗면","채로 치는 얇은 나무 면이에요.","top_plate"],["slot","울림 틈","옆으로 길게 판 빈 공간이에요.","resonance_slot"],["beater","채","나무나 고무 채로 딱 쳐요.","beater"]],mat:"티크·단풍나무 같은 단단한 나무(플라스틱도 있음)",tim:["딱딱한","단단한","또렷한","짧은"],tech:[["한 번 치기","'딱' 하고 짧게 끊어지는 소리예요."],["빠른 연타","'딱딱딱' 말발굽 같은 리듬을 내요."],["채 바꾸기","단단한 채는 날카롭고 무른 채는 둥근 소리가 나요."]],mix:["castanets","'딱' 한 소리가 하나씩 또렷하게 나요. 캐스터네츠는 두 쪽이 부딪쳐 '따다닥' 구르듯 이어져요."],fact:"나무토막처럼 보이지만 속을 길게 파낸 '슬릿 드럼'이에요. 절에서 쓰는 목탁과 친척이에요.",role:"톡톡 튀는 리듬을 더해요.",br:["M-4","작은북과 짝을 이뤄 나와요."]},xylophone:{first:"나무 음판",how:"단단한 채로 나무 음판을 치면 판이 떨리고, 아래 달린 관이 소리를 키워요.",parts:[["bars","나무 음판","짧을수록 높은 소리가 나요. 피아노처럼 놓였어요.","bar"],["resonators","공명관","음판마다 아래에 달려 소리를 키워요.","resonator"],["frame","받침틀","음판이 잘 떨리게 받쳐 줘요.",[.72,.8,.12]],["mallets","단단한 채","고무나 플라스틱 머리가 달린 채예요.","mallet"]],mat:"로즈우드·파두크 음판 또는 합성수지, 금속 공명관",tim:["딱딱한","통통 튀는","또렷한","익살스러운"],tech:[["롤(트레몰로)","두 채를 빠르게 번갈아 긴 음을 만들어요."],["글리산도","채로 음판을 쭉 훑어요."],["빠른 음계","또르르 구르듯 빠르게 달려요."]],mix:["woodblock","나무 소리인데 가락이 들리면 실로폰, 한두 음만 '딱딱' 하면 우드블록이에요."],fact:"학교에서 흔히 '실로폰'이라 부르는 쇠판 악기는 글로켄슈필이에요. 실로폰은 그리스 말로 '나무 소리'라는 뜻이에요.",role:"가락과 리듬을 또렷하게 짚어 줘요.",br:["M-5","타악기 변주에서 짝 없이 혼자 나와 빠른 가락을 연주해요. 타악기 변주 뒤 푸가로 넘어가는 자리에서도 들려요."]},castanets:{first:"조개 모양 나무 두 쪽",how:"오목한 나무 두 쪽이 부딪치며 떨리고, 사이의 빈 공간이 소리를 울려요.",parts:[["shells","나무 조개 두 쪽","속이 오목한 두 쪽이 서로 부딪쳐요.","shell"],["cord","끈","두 쪽을 묶어 엄지에 걸어요.","cord"],["handle","손잡이·받침대","오케스트라에서는 여기에 달아 쉽게 쳐요.",""]],mat:"단단한 나무(밤나무 등), 요즘은 유리섬유도",tim:["딱딱한","경쾌한","짧은","타닥거리는"],tech:[["한 번 치기","'딱' 하고 박을 짚어요."],["손가락 굴리기","네 손가락을 차례로 굴려 '따르르' 이어요."],["받침대로 치기","받침대에 달린 것을 손끝으로 두드려요."]],mix:["woodblock","두 쪽이 겹쳐 부딪쳐 '따닥, 따르르' 하고 살짝 거칠게 이어져요."],fact:"이름은 스페인어로 밤을 뜻하는 '카스타냐(castaña)'에서 왔어요. 두 쪽으로 갈라진 밤 껍질을 닮았기 때문이에요.",role:"스페인 춤 같은 리듬을 더해요.",br:["M-6","탐탐과 짝을 이뤄 나와요."]},tamtam:{first:"큰 금속 원판",how:"큰 채로 치면 넓은 금속판이 여러 갈래로 떨려, 낮고 거대한 울림이 퍼져요.",parts:[["plate","금속 원판","가운데 혹이 없는 평평한 판이에요.","bronze_disc"],["rim","접힌 테두리","가장자리를 살짝 뒤로 접었어요.","rim"],["cord","매다는 줄","틀에 매달아 자유롭게 떨리게 해요.","cord"],["beater","큰 채","무겁고 부드러운 머리로 쳐요.","beater"]],mat:"청동(두드려 펴거나 녹여 부어 만듦)",tim:["웅장한","신비로운","깊은","오래 남는"],tech:[["미리 떨게 하기","들리지 않게 살짝 쳐 두면 소리가 바로 나와요."],["크레셴도 롤","점점 세게 굴려 파도처럼 커지게 해요."],["손으로 멈추기","손과 몸을 대어 울림을 끊어요."]],mix:["cymbals","친 다음 소리가 '우와앙' 하고 부풀어 오르고, 훨씬 낮고 오래 남아요."],fact:"한 번 친 울림이 몇 분 동안 이어지기도 해요. 지름 95cm짜리는 무게가 20kg쯤이에요.",role:"깊은 울림으로 신비로운 느낌을 만들어요.",br:["M-6 (+ 푸가 끝)","캐스터네츠와 짝을 이뤄 나와요. 푸가 끝에서 퍼셀 주제가 돌아올 때도 울려요."]},whip:{first:"나무판 두 장",how:"경첩으로 이은 나무판 두 장을 재빨리 맞부딪치면 판이 떨려 '찰싹' 소리가 나요.",parts:[["boards","나무판 두 장","맞부딪쳐 소리를 내는 긴 판이에요.","board"],["hinge","경첩","두 판의 한쪽 끝을 이어 줘요.","hinge"],["handles","손잡이","양손으로 잡고 재빨리 닫아요.","handle"]],mat:"자작나무 합판·단풍나무 등 나무",tim:["날카로운","짧은","마른","강렬한"],tech:[["크게 치기","활짝 벌렸다 재빨리 닫아 '찰싹' 내요."],["작게 치기","조금만 벌려 부드럽게 맞대요."]],mix:["snare","'찰싹!' 한 번으로 끝나고 뒤에 '차르르'도, 울림도 남지 않아요."],fact:"진짜 채찍은 쓰지 않아요. 나무판 두 장으로 흉내 낸 소리예요. 우리 궁중음악의 '박'도 나무판을 부딪치는 친척 악기예요.",role:"깜짝 놀랄 만한 소리를 한 번씩 내요.",br:["M-7","혼자 나와 짧고 강한 소리로 귀를 깨워요. 곧이어 여러 타악기가 함께 울려요."]}};var bn=["wood","strings","brass","perc"],Ct=Object.fromEntries(bn.map(i=>[i,je.filter(e=>ke(e)===i)])),Vn=[...Ct.wood,...Ct.strings,...Ct.brass,"xylophone"],Ze=i=>Hn[i]>0,Ps=i=>Vn.includes(i)?"t":"b",xn=[...Ct.wood,...Ct.strings],cm=[...Ct.brass,...Ct.perc],Pr=(i,e,t)=>`<button type="button" class="who${e?" on":""}${t?" heard":""}" data-id="${i}" data-f="${ke(i)}" aria-pressed="${!!e}">${Te(i)}${ss(i,78,20)}</button>`,Gi=()=>document.documentElement.hasAttribute("data-board")||document.body.hasAttribute("data-board"),ei=i=>i.T||Gi(),ti=i=>new Promise(e=>setTimeout(e,i)),Wn=i=>ot(Te(i),"이에요/예요"),hm=i=>nt(Dt[i].tim.slice(0,2).join(", ")),Xa=i=>`맞아요, <span class="fam">${Wn(i)}</span>. ${hm(i)} 소리였지요.`;function rs(i,e,t,n){if(i.mark)return i.mark(e,t,n);let s=i.D.ear=i.D.ear||{},r=s[e]=s[e]||{ok:0,miss:0,with:{}};t?(r.ok++,i.awake(e)):(r.miss++,n&&(r.with[n]=(r.with[n]||0)+1)),Xe.save()}var af=i=>i.miss-(i.ok||0),_i=(i,e=je)=>e.filter(t=>i.ear[t]&&af(i.ear[t])>0).sort((t,n)=>af(i.ear[n])-af(i.ear[t])),vy=(i,e)=>e>=Hn[i]-(Va[i]||0),bc=i=>{let e=Va[i]||0,t=Hn[i]-e;return e&&Math.random()<2/3?t+Math.floor(Math.random()*e):Math.floor(Math.random()*t)},xc=(i,e,t)=>{let n=Va[i]||0,s=Hn[i]-n,r=Hn[e]-(Va[e]||0);return t>=r?n?s+(t-r)%n:0:Math.min(t,s-1)},qa=i=>[i,i,i,i,i],Cr={piccolo:[24,24,12,12,24],flute:[12,12,0,0,12],oboe:[0,-12,0,0,0],trumpet:[0,-12,0,0,0],clarinet:[0,-12,-12,-12,0],harp:[0,-12,-12,-12,0],violin:qa(0),viola:qa(-12),bassoon:[-12,-24,-24,-24,-12],trombone:[-12,-24,-24,-24,-12],horn:[-12,-24,-12,-12,-12],cello:qa(-24),bass:qa(-24),tuba:[-24,-36,-24,-24,-24],xylophone:qa(12)},Cs={timpani:"두구두구 울리면서도 음높이가 또렷해요.",bassdrum:"음높이 없이 아주 낮게 쿵 울려요.",cymbals:"챙 하고 부딪친 소리가 넓게 퍼져 남아요.",tambourine:"치는 소리에 찰랑거리는 소리가 섞여 있어요.",triangle:"맑고 높은 쇳소리가 길게 남아요.",snare:"차르르 떨리는 소리가 함께 나요.",xylophone:"나무 막대로 음높이가 또렷한 가락을 쳐요.",woodblock:"단단한 나무 소리가 톡 하고 바로 끝나요.",castanets:"작은 나무 두 짝이 딱딱 부딪쳐요.",tamtam:"깊고 어두운 쇳소리가 아주 길게 남아요.",whip:"찰싹 한 번 치고 바로 끝나요."},am={"oboe>flute":"콧소리 없이 맑고, 숨소리가 살짝 섞여 있어요.","flute>oboe":"콧소리가 섞인 또렷한 소리예요.","viola>harp":"줄을 퉁겨서 울린 뒤 천천히 사라져요.","harp>viola":"활로 문질러서 소리가 끊기지 않고 이어져요.","tuba>trombone":"더 곧고 힘차게 뻗는 소리예요.","trombone>tuba":"더 둥글고 묵직하게 깔리는 소리예요."},om={"bass>cello":"더블베이스보다 가볍고, 노래하듯 또렷해요.","harp>violin":"퉁기지 않고 활로 문질러서 소리가 끊기지 않고 이어져요."};function Ir(i,e,t=0){if(om[`${i}>${e}`])return om[`${i}>${e}`];let n=Dt[e].mix;if(n&&n[0]===i)return n[1];if(Cs[e]&&(Cs[i]||!Cr[i]||!Cr[e]))return Cs[e];let s=vy(e,t),r=Cr[i]&&Cr[e]&&!s?Cr[e][t%5]-Cr[i][t%5]:0;return!r&&!s&&am[`${i}>${e}`]?`높이는 같아요. ${am[`${i}>${e}`]}`:r?`지금 소리는 ${ot(Te(i),"이/가")} 내는 소리보다 ${r>0?"높아요":"낮아요"}.`:`지금 소리는 ${Dt[e].tim.filter(o=>!Dt[i].tim.includes(o)).slice(0,2).join(", ")} 소리예요.`}var lm=i=>i&&ke(i)==="perc"&&!["timpani","xylophone"].includes(i);function Lr(i,e,t){if(lm(e)||lm(t)){i.hidden=!0;return}let n=320,s=84,r=e===t;i.hidden=!1,i.className="duel"+(r?" same":""),i.dataset.f=t?ke(t):"",i.innerHTML=`<svg viewBox="0 0 ${n} ${s}" preserveAspectRatio="none" aria-hidden="true"><path class="m" d="${gc(e,n,s)}"/>${t?`<path class="g" d="${gc(t,n,s)}"/>`:""}</svg><p class="sub">${t?r?"두 선이 하나로 겹쳤어요.":`흰 선은 지금 소리, 색 선은 ${Te(t)} 소리예요.`:"이 선이 지금 소리의 모양이에요."}</p>`}function vc(i,e,{click:t,mark:n,small:s,cls:r}={}){i.L.set(e.map(a=>({key:a,f:ke(a),cls:[s?"sm":"",i.cur===a?"on":"",i.D.heard[a]?"heard":"",r?r(a):""].join(" ").trim(),hw:34,at:()=>$a(i,a),html:`<span>${rt[a].short||Te(a)}</span>${e.length>6?"":ss(a,s||i.port?46:60,16)}${n?n(a):""}`,click:t?()=>t(a):null})))}function $a(i,e){if(i.W.foot)return i.W.foot(e);let t=i.W.items[e],n=t&&t.line;return n?i.W.project(new i.W.V3(n.x,-.03,n.z+.12)):null}var _y={wood:[5,0],strings:[8,-13],brass:[14,9],perc:[9,0]};function Dr(i,e,t=0){if(!e.length)return null;let n=i.W,s=ke(e[0]),r=e.length>6;if(r&&n.percStage&&!i.short)return n.percStage({fx:i.fx,fy:i.fy*(i.port&&innerHeight<700?.84:1),port:i.port}),null;let a=r?{real:!1,minW:i.port?.66:.62}:i.port?{minW:"auto"}:{},o=n.lineup(e,a),l=()=>o.rows>1?o.rows*(o.H*.84+.85)+(i.port?.5:0):o.H*1.24+.2;for(let f=0,u=Math.ceil(e.length/o.rows);f<3;f++){let d=i.fx*n.w,p=Math.min(d/(o.W*1.08),i.fy*n.h/l()),x=Math.min(r||i.short?80:92,d/(u*1.16))/p;if(o.L>=x*.985)break;o=n.lineup(e,{...a,minW:x,sep:1})}let[c,h]=_y[s];return n.frameBox(o.W*1.08,l(),[0,o.rows>1?o.H*.3:o.H*.38,o.rows>1?i.port?.95:.5:.45],{fx:i.fx,fy:i.fy,el:o.rows>1?33:c+t,az:o.rows>1||i.port?0:h,depth:o.dz*(o.rows-1)*.3}),o}function ja(i){let e=i.fy;i.lay(i.mode),i.port&&i.frame&&!i.near&&Math.abs(i.fy-e)>.012&&i.frame()}function Nr(i,e,{own:t,...n}={}){if(!i.W.focus)return i.wide();i.W.focus(e,{fx:i.fx,fy:i.fy,...n}),t&&je.forEach(s=>i.W.setShow(s,ke(s)===ke(e)?1:0))}var Hi=(i,e,t="on")=>({key:e,f:ke(e),cls:t,at:()=>{let n=i.W,s=n.rect(e,n.foc&&n.foc.id===e?n.foc.k:0);return s?{x:(s.l+s.r)/2,y:Math.max(s.t,104),z:s.z}:n.anchor(e)},html:Te(e),hw:50,dy:"-112%"});function _c(i,e={}){i.W.seats();let t={az:-14,el:12,dist:12.4,tgt:[.2,1.05,-2.8],...e};i.port&&(t.dist*=1.12),i.W.go(t)}function Is(i,e){let t=i.W,n=-1,s=null,r=0,a=!1,o=[];i.house(0),i.reals(),i.sheet(`<h1>${e.h}</h1><div class="say">${e.p}</div><p class="fb" aria-live="polite"></p><div class="opts ch"></div>`);let l=i.el,c=ie(".fb",l),h=ie(".ch",l);i.fit=()=>i.wide({el:12}),i.fit(),i.map=m=>{let v={},_=0;for(let M in m)M==="x"?_=m[M]:rt[M]&&(v[M]=m[M]);t.setLevels(v),t.setGhost(_,s||"oboe",0,-2.6)};let f=()=>i.where(n<0?`소리 ${e.ids.length}개`:`${Math.min(n+1,e.ids.length)} / ${e.ids.length}`),u=async()=>{let m=i.gen;try{await i.S.clip(s,r,{key:"x"})}catch{m===i.gen&&d("소리를 불러오지 못했어요. 다시 눌러 주세요.")}},d=m=>{c.innerHTML=m},p=!1,x=m=>{if(n++,a=!1,d(""),i.L.set([]),i.reals(),n>=e.ids.length){s=null,h.innerHTML="",i.where(""),t.setGhost(0),i.S.stopAll(),e.end(o,{say:d,Y:l});return}if(n===0){let _=ie(".say",l);_.hidden=!i.T}e.judge&&(i.fam(""),i.fit()),s=e.ids[n],r=(n*2+(e.saved||0))%Hn[s];let v=e.opts(s);h.innerHTML=v.map(_=>`<button type="button" class="opt" data-k="${_}" data-f="${ke(_)}">${Te(_)}</button>`).join("")+(e.none?'<button type="button" class="opt soft" data-k="">모르겠어요</button>':""),De(".opt",h).forEach(_=>{_.onclick=()=>g(_)}),f(),i.main("다시 듣기",u),p&&(p=!1,ie(".opt",h).focus({preventScroll:!0})),m!==!0&&u(),i.lay(i.mode)},g=async m=>{if(a)return;a=!0,p=h.contains(document.activeElement);let v=m.dataset.k,_=v===s;o.push({id:s,k:v,ok:_}),e.pick&&e.pick(s,v,_),De(".opt",h).forEach(y=>{y.disabled=!0}),m.classList.add(!e.judge||_?"yes":"nope");let M=n+1>=e.ids.length;if(!e.judge){i.S.stopAll(.2);let y=i.gen,b=i.cg;await ti(420),y===i.gen&&x(b!==i.cg||document.hidden);return}let S=ie(`.opt[data-k="${s}"]`,h);S&&S.classList.add("yes"),i.fam(ke(s)),d(_?Xa(s):`${v?"아쉬워요. ":""}정답은 <span class="fam">${Wn(s)}</span>. ${nt(v?Ir(v,s,r):hm(s)+" 소리예요.")}`),_&&t.setReal(s,1),i.L.set([Hi(i,s)]),Nr(i,s,{own:1}),i.S.clip(s,r).catch(()=>{}),i.main(M?"다 들었어요":"다음 소리",x),i.lay(i.mode)};return f(),i.main("첫 소리 듣기",x),{next:x}}function Ka(i,e){let t=Dt[i].mix,n=[i],s=(r,a)=>{for(let o of Bt(r)){if(n.length>=a)break;n.includes(o)||n.push(o)}};return t&&e.includes(t[0])&&n.push(t[0]),s(e.filter(r=>ke(r)===ke(i)),3),s(e,4),Bt(n)}var yy=["금색","갈색","흰색","무지개색","아직 모르겠어요"],Tn=["cello","flute","timpani","clarinet","horn"];function of(i,e=""){let t=document.createElement("div");t.id="title",t.innerHTML=`${e?`<h1 class="sr">${e}</h1>`:""}${["w","s","b","p"].map(a=>`<span class="${a}" aria-hidden="true">${i}</span>`).join("")}`,document.body.append(t);let n=De("span",t),s=[[-7,-9],[8,-5],[-5,10],[7,8]],r=[[-1,-.5],[.95,-.62],[-.62,.66],[.8,.58]];return{T:t,L:n,put:a=>n.forEach((o,l)=>{o.style.transform=`translate(${s[l][0]*a}vw,${s[l][1]*a}vh)`}),pre:a=>n.forEach((o,l)=>{o.style.transform=`translate(${(r[l][0]*a*.036).toFixed(4)}em,${(r[l][1]*a*.034).toFixed(4)}em)`})}}function fm(i){let e=i.W;i.house(0),e.seats(),i.sheet("",{mode:"none"}),i.reals(!0),e.go({az:-20,el:5,dist:15,tgt:[0,1.1,-3.4]},!0);let{T:t,L:n,put:s,pre:r}=of("오케스트라는<br>무슨 색일까","오케스트라는 무슨 색일까");i.off.push(()=>t.remove());let a=Math.PI/180;Wt||i.seenOpen?(t.classList.add("pre"),r(0)):(s(.4),requestAnimationFrame(()=>requestAnimationFrame(()=>{t.classList.add("meet"),s(0)}))),i.seenOpen=!0,n.forEach(f=>{f.style.opacity=1});let o=0;e.setOffset(0,-.3),i.where("브리튼 〈청소년을 위한 관현악 입문〉 · 소리를 켜고 들어요");let l=!1;i.every(()=>{o+=1/60,e.setGhost(.85+(Wt?0:.15*Math.sin(o*.9)),"horn",.6,-5.6)});let c=async()=>{if(l)return;l=!0;let f=i.gen;i.main("여는 중",null,!1),i.skip(""),i.where("소리를 가져오는 중이에요");let u;try{u=await i.S.intro()}catch{if(f!==i.gen)return;l=!1,i.main("다시 켜기",c),i.where("소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.");return}if(f!==i.gen||!u)return;t.classList.remove("pre","meet"),n.forEach(g=>{g.style.opacity=0}),s(1.25),e.setGhost(0),i.main(""),i.where(""),i.say("악기군이 하나씩 나온 뒤 모두 함께 연주해요."),i.skip("건너뛰기",()=>i.next());let d={},p=!1,x=!1;e.go({az:10,el:9,dist:15.5,tgt:[0,1,-3.4]}),i.map=g=>{let m=u.time(),v={};bn.forEach((_,M)=>{let S=g["F"+M]||0;Ct[_].forEach(y=>{let b=S;m<10.2&&(_==="wood"&&(b=y==="oboe"?S:m>5.3?S*.8:0),_==="perc"&&(b=y==="timpani"?S:0),y==="harp"&&(b=0)),v[y]=Math.min(1,b*1.15)}),S>.06&&!d[_]&&(d[_]=1,n[M].style.opacity=1,x||i.put(Object.keys(d).map(Et).join(" · "),!1))}),e.setLevels(v),m>10.2&&!x&&(x=!0,i.put("네 악기군이 함께 연주해요",!1),t.classList.add("one"),n.forEach(_=>{_.style.opacity=1}),s(0),e.go({az:0,el:13,dist:14,tgt:[0,.9,-3.4]})),m>19.6&&!p&&(p=!0,t.classList.add("out"),i.house(1)),m>21.6&&i.map&&(i.map=null,i.next())},document.body.dataset.glow=1,i.off.push(()=>{delete document.body.dataset.glow}),i.every(Wt?null:()=>{let g=u.time();if(!x)s(1.25-Math.max(0,Math.min(1,g/10.2))*.55);else if(g>11.4){let m=Math.min(1,(g-11.4)/9),v=m*m*(3-2*m);e.goal.dist=14-2.6*v,e.goal.el=(13-2*v)*a}})};i.oncut=()=>{l&&i.go(0,0,{silent:!0})},i.main("소리 켜고 들어가기",c);let h=i.back;h&&i.skip(`이어서 하기: ${i.name(h[0])}`,()=>{i.S.unlock(),i.go(h[0],h[1])})}var My={strings:[0,0,1.1],brass:[-2.4,2.35,-5.6],wood:[.75,2.3,-5],perc:[3.6,2.3,-6.8]},um={wood:"oboe",strings:"viola",brass:"trumpet",perc:"timpani"};function dm(i){let e=i.D;i.house(1),i.sheet(`<h1>지금은 모두<br>하얀 석고예요</h1><p>소리가 나면 악기마다 제 빛깔이 켜져요. 소리만 듣고 <strong>누구인지 알아맞히면</strong> 진짜 나무와 금속으로 깨어나요.</p><div class="ask"><h2>오케스트라는 무슨 색일까요?</h2><p class="sub">지금 떠오르는 색을 골라요. 정답은 없어요.</p><div class="opts col">${yy.map(o=>`<button type="button" class="opt" aria-pressed="${e.ans.color===o}">${o}</button>`).join("")}</div></div>`);let t,n="",s=o=>i.W.project(new i.W.V3(...My[o])),r=()=>{n="",je.forEach(o=>i.W.setShow(o,1)),i.L.set(["strings","wood","brass","perc"].map((o,l)=>({key:o,f:o,cls:"fam4",at:()=>s(o),html:`<span>${Et(o)}</span>`,hw:46,click:()=>{r(),n=o,je.forEach(c=>i.W.setShow(c,ke(c)===o?1:0)),i.L.get(o).el.classList.add("on"),i.S.clip(um[o],0).catch(()=>{}),clearTimeout(t),t=setTimeout(r,5200)}})))};i.map=o=>{let l={};if(n){let c=o[um[n]]||0;Ct[n].forEach(h=>{l[h]=c})}else for(let c in o)rt[c]&&(l[c]=o[c]);i.W.setLevels(l)},i.fit=()=>i.wide({el:i.port?26:18}),i.fit(),r(),i.tap=o=>{o&&(n="",je.forEach(l=>i.W.setShow(l,1)),i.L.set([{key:o,f:ke(o),at:()=>i.W.anchor(o),html:Te(o)+ss(o,70,18),hw:50,dy:"-150%"}]),i.say(Te(o)),Ze(o)&&i.S.clip(o,0).catch(()=>{}),clearTimeout(t),t=setTimeout(r,4200))},i.off.push(()=>{clearTimeout(t),je.forEach(o=>i.W.setShow(o,1))});let a=()=>{De(".col .opt",i.el).forEach(o=>{let l=o.textContent===e.ans.color;o.classList.toggle("yes",l),o.setAttribute("aria-pressed",l)}),e.ans.color||ei(i)?(i.main("다음",()=>i.next()),i.skip(""),i.where(e.ans.color?"골라 두었어요. 맨 끝에서 다시 물어볼게요.":"밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요")):(i.main(""),i.where("밀면 둘러볼 수 있고, 악기나 이름을 누르면 소리가 나요"),i.skip("고르지 않고 가기",()=>i.next()))};De(".col .opt",i.el).forEach(o=>{o.onclick=()=>{e.ans.color=o.textContent,Xe.save(),a()}}),a()}function pm(i){let e=i.D,t=Object.keys(e.first).length>=Tn.length,n=()=>{i.sheet("<h1>처음 귀를<br>담아 두었어요</h1><p>다 배운 뒤에 같은 악기들의 소리를 한 번 더 들어요. 그때 귀가 얼마나 자랐는지 견줘 볼게요.</p>"),i.wide({el:12}),i.where(""),i.main("가락 하나를 따라가기",()=>i.next()),i.skip(je.some(r=>e.awake[r])||Object.keys(e.last).length?"":"처음부터 다시 듣기",()=>{e.first={},Xe.save(),s()})},s=()=>{i.skip("나중에 할래요",()=>i.next()),Is(i,{h:"배우기 전,<br>내 귀는 어떨까",p:"<p>다섯 소리를 듣고 누구 같은지 골라요. 틀려도 괜찮아요. 답은 맨 끝에서 알려 줄게요.</p>",ids:Tn,opts:()=>["flute","clarinet","cello","horn","timpani","violin"],none:!0,pick:(r,a)=>{e.first[r]=a,Xe.save()},end:n})};t?(i.house(0),n()):s()}function mm(i){i.house(0);let e=i.D.heard,t=5,n=()=>Vn.filter(u=>e[u]).length,s=null,r,a,o,l=()=>{clearTimeout(o),i.L.set([]),i.wide()};i.sheet(`<h1>가락 하나를<br>넘겨줘요</h1><p>300년도 더 된 퍼셀의 춤곡 가락이에요. 멈추지 않고 흐르는 동안 <strong>아무 악기나 눌러</strong> 가락을 넘겨줘 보세요.</p><canvas class="contour" aria-hidden="true"></canvas><div class="crowd">${Vn.filter(Ze).map(u=>Pr(u,0,e[u])).join("")}</div>`),i.fit=()=>i.wide(),i.fit(),r=new mc(ie(".contour",i.el),i.S),i.off.push(()=>{r.on=!1,clearTimeout(a),clearTimeout(o)});let c=()=>{De(".who",i.el).forEach(d=>{let p=d.dataset.id===s;d.classList.toggle("on",p),d.classList.toggle("heard",!!e[d.dataset.id]),d.setAttribute("aria-pressed",p)});let u=n();i.where(s?`${ot(Te(s),"이/가")} 이어받았어요 · 들어 본 악기 ${Math.min(u,t)} / ${t}`:u?`들어 본 악기 ${Math.min(u,t)} / ${t}`:""),u>=t?i.main("무엇이 달라졌을까?",()=>i.next()):i.main(s?"다른 악기에게 넘기기":"바이올린부터 듣기",s?h:()=>f("violin"))},h=()=>f(cn(Vn.filter(u=>Ze(u)&&!e[u]&&u!==s))||cn(Vn.filter(u=>Ze(u)&&u!==s))),f=async u=>{if(!u||!Ze(u))return;if(clearTimeout(a),u===s&&i.S.has("t",u)){i.S.stop("t",u),s=null,r.who=null,i.fam(""),c(),l();return}s=u,c(),i.fam(ke(u));let d=i.gen,p;try{p=await i.S.loop("t",u,{only:!0,g:1})}catch{if(d!==i.gen)return;s=null,c(),i.where("소리를 불러오지 못했어요. 다시 눌러 주세요.");return}d!==i.gen||!p||s!==u||(r.who=u,a=setTimeout(()=>{s===u&&d===i.gen&&(e[u]=1,Xe.save(),c())},3e3),c(),i.L.set([Hi(i,u)]),Nr(i,u),clearTimeout(o),o=setTimeout(()=>{d===i.gen&&s===u&&i.wide()},7e3))};De(".who",i.el).forEach(u=>{u.onclick=()=>f(u.dataset.id)}),i.tap=u=>{u&&!Vn.includes(u)?i.where(`${ot(Te(u),"은/는")} 여기서 이 가락을 연주하지 않아요. 나중에 만나요.`):f(u)},c(),i.oncut=()=>{s=null,r.who=null,i.fam(""),c(),l()},i.skip(ei(i)?"넘어가기":"",()=>i.next())}var yc=[["가락",0,"음이 오르내리는 모양을 따라가 보세요. 네 악기가 모두 같은 가락이에요."],["박자",0,"손으로 짚으며 들어 보세요. 빠르기와 박자는 그대로예요."],["소리의 느낌",1,"플루트와 오보에를 이어서 들려줄게요. 정말 같은 느낌인가요?"]];function gm(i){let e=i.D,t=["flute","clarinet","oboe","trumpet"],n={},s=new Set,r=null,a=-1,o=!!e.ans.timbre;i.house(1),i.sheet(`<h1>무엇이 그대로이고<br>무엇이 달라졌나요</h1><p class="lead">네 악기를 번갈아 들어 보세요. 이름 아래 선은 그 소리의 <strong>파형</strong>이에요. 소리는 공기의 떨림인데, 떨리는 모양을 그린 선이 파형이에요.</p><p class="fb" aria-live="polite"></p><div class="sort">${yc.map(([g],m)=>`<div class="so" data-i="${m}" role="group" aria-label="${g}"><b>${g}</b><button type="button" class="opt" data-v="0" aria-pressed="false">그대로예요</button><button type="button" class="opt" data-v="1" aria-pressed="false">달라졌어요</button></div>`).join("")}</div>${i.T?'<p><button type="button" class="tx key">정답 보기</button></p>':""}`);let l=i.el,c=ie(".fb",l),h=()=>i.L.set(t.map(g=>({key:g,f:ke(g),cls:`big${r===g?" on":""}${s.has(g)||o?" heard":""}`,at:()=>{let m=i.W.items[g]&&i.W.items[g].line;return m?i.W.project(new i.W.V3(m.x,-.02,m.z+.1)):null},html:`<span>${Te(g)}</span>${ss(g,i.port?66:112,i.port?26:44)}`,hw:i.port?36:60,click:()=>u(g)})));i.fit=()=>{let g=i.W.lineup(t,{real:!1,lift:.06,minW:.42});i.W.frameBox(g.W*1.1,g.H*1.3+.5,[0,g.H*.32,.4],{fx:i.fx,fy:i.fy,el:6}),h()};let f=()=>De(".lb").forEach(g=>{g.classList.toggle("on",g.dataset.k===r),g.classList.toggle("heard",o||s.has(g.dataset.k))}),u=async g=>{r=g,a=t.indexOf(g),f(),o||p();let m=i.gen;try{let v=await i.S.clip(g,0);if(m!==i.gen||!v)return!1;i.fam(ke(g)),i.later(1800,()=>{r===g&&(s.add(g),e.heard[g]=1,Xe.save(),f(),p())});let _=await v.done;return _&&m===i.gen&&r===g&&(r=null,f()),_}catch{return m===i.gen&&i.where("소리를 불러오지 못했어요. 다시 눌러 주세요."),!1}},d=()=>{ie(".lead",l).hidden=!0,l.scrollTop=0},p=()=>{let g=!o&&!ei(i)&&s.size<2;if(De(".so",l).forEach(m=>{let v=+m.dataset.i;De(".opt",m).forEach(_=>{let M=+_.dataset.v,S=o?M===yc[v][1]:n[v]===M;_.disabled=g||o,_.classList.toggle("yes",S),_.setAttribute("aria-pressed",S)})}),o){c.innerHTML="<strong>가락은 하나, 색은 여럿이에요.</strong> 가락과 박자가 같아도 다르게 들리는 소리의 느낌을 <strong>음색</strong>이라고 해요. 음색이 다르면 파형도 달라요. (플루트는 한 옥타브 위에서 불었어요.)",d(),i.where(""),i.main("브리튼은 어떻게 썼을까",()=>i.next()),i.skip("");return}i.where(g?`먼저 두 악기를 들어 보세요 · ${s.size} / 2`:""),Object.keys(n).length===3?i.main("확인하기",x):i.main(a<0?"플루트부터 들어 보기":"다른 악기 듣기",()=>u(t[(a+1)%t.length])),i.skip(ei(i)?"넘어가기":"",()=>i.next())},x=async()=>{let g=yc.findIndex((v,_)=>n[_]!==v[1]);if(g<0){o=!0,e.ans.timbre=1,Xe.save(),f(),p(),i.lay(i.mode);return}delete n[g],p(),c.textContent=yc[g][2],d(),i.lay(i.mode);let m=i.gen;g===2&&await u("flute")&&m===i.gen&&u("oboe")};De(".so .opt",l).forEach(g=>{g.onclick=()=>{n[+g.closest(".so").dataset.i]=+g.dataset.v,p()}}),i.T&&(ie(".key",l).onclick=()=>{o=!0,f(),p()}),i.tap=g=>g&&t.includes(g)&&u(g),i.fit(),p(),i.oncut=()=>{r=null,f()}}var Fr="4vbvhU22uAM",Ur="WDR 쾰른 방송교향악단 · 유카페카 사라스테 지휘 (2010년 쾰른 실황, ARD Klassik)";var Sy=["horn","trumpet","trombone","tuba"],wy=["timpani","bassdrum","cymbals","tambourine","triangle","snare","woodblock","xylophone","castanets","tamtam","whip"],Ya={theme:{yt:Fr,start:0,end:117.1,title:"브리튼은 가락을 이렇게 돌렸어요",lead:"1945년, 브리튼은 퍼셀의 가락을 빌려 와 악기군마다 한 번씩 연주하게 했어요. 빛의 색이 언제 바뀌는지 보세요.",credit:Ur,next:"목관악기 만나러 가기",cues:[{t:1.5,name:"모두 함께",text:"네 악기군이 한꺼번에 울려 흰빛이에요."},{t:23.9,f:"wood",name:"목관악기",text:"관 속의 공기가 떨려요."},{t:47.1,f:"brass",name:"금관악기",text:"입술이 떨려요."},{t:66.2,f:"strings",name:"현악기",text:"줄이 떨려요. 하프도 함께예요."},{t:83.8,f:"perc",name:"타악기",text:"가락의 음 대신 리듬이 남아요."},{t:98.9,name:"다시 모두",text:"처음 들은 합주와 견줘 보세요."}]},wood:{yt:Fr,start:117.4,end:295.5,show:["oboe","bassoon","piccolo","clarinet","flute"],vq:{id:"oboe",o:["느리게 노래해요","빠르게 굴러가요","행진하듯 걸어요"],ok:"맞아요. 같은 가락인데 느려지니 쓸쓸한 노래처럼 들려요."},title:"브리튼의 무대: 목관악기",game:1,lead:"브리튼은 퍼셀의 가락을 악기마다 새 모습으로 바꿔 들려줘요. 이렇게 가락의 모습을 바꿔 가는 것을 <strong>변주</strong>라고 해요.",credit:Ur,next:"현악기 만나러 가기",cues:[{t:117.6,f:"wood",ids:["flute","piccolo"],who:"flute",name:"플루트·피콜로"},{t:150.5,f:"wood",ids:["oboe"],who:"oboe",name:"오보에"},{t:212,f:"wood",ids:["clarinet"],who:"clarinet",name:"클라리넷"},{t:255.8,f:"wood",ids:["bassoon"],who:"bassoon",name:"바순"}]},strings:{yt:Fr,start:306.6,end:577.5,show:["cello","harp","violin","bass","viola"],vq:{id:"violin",o:["춤추듯 화려해요","아주 조용해요","한 음만 길게 끌어요"],ok:"맞아요. 폴란드 춤인 폴로네즈처럼 화려해졌어요."},title:"브리튼의 무대: 현악기",game:1,lead:"이번에도 악기마다 새 변주가 이어져요. 소리가 점점 높아지는지 낮아지는지도 들어 보세요.",credit:Ur,next:"1차시 마무리하기",cues:[{t:306.8,f:"strings",ids:["violin"],who:"violin",name:"바이올린"},{t:341,f:"strings",ids:["viola"],who:"viola",name:"비올라"},{t:402,f:"strings",ids:["cello"],who:"cello",name:"첼로"},{t:471.4,f:"strings",ids:["bass"],who:"bass",name:"더블베이스"},{t:530.6,f:"strings",ids:["harp"],who:"harp",name:"하프"}]},brass:{yt:Fr,start:577.8,end:727.9,show:["trombone","horn","tuba","trumpet"],vq:{id:"trumpet",o:["말이 달리듯 빨라요","자장가처럼 느려요","점점 느려져요"],ok:"맞아요. 작은북과 함께 말이 달리듯 빨라졌어요."},title:"브리튼의 무대: 금관악기",game:1,lead:"같은 금관악기인데도 변주마다 느낌이 아주 달라요. 누가 주인공인지 들어 보세요.",credit:Ur,next:"타악기 만나러 가기",cues:[{t:578.6,f:"brass",ids:["horn"],who:"horn",name:"호른"},{t:627.9,f:"brass",ids:[],name:"전주",q:1,text:"작은북과 현악기가 먼저 달려요. 트럼펫을 기다려 보세요.",g:"작은북과 현악기가 먼저 달려요. 곧 새 주인공이 나와요."},{t:630,f:"brass",ids:["trumpet"],who:"trumpet",name:"트럼펫"},{t:658,f:"brass",ids:["trombone"],also:["tuba"],who:"trombone",name:"트롬본·튜바"},{t:673,f:"brass",ids:["trombone","tuba"],who:"trombone",name:"튜바도 함께",q:1}]},perc:{yt:Fr,start:728.3,end:847.2,show:wy,title:"브리튼의 무대: 타악기",lead:"타악기 열한 가지가 차례로 나오고, 사이사이 팀파니가 되돌아와요. 둘씩 짝지어 나오는 악기가 많아요. 어떤 짝이 가장 마음에 드나요?",credit:Ur,next:"다시 모두 모으기",cues:[{t:732.2,f:"perc",ids:["timpani"],name:"팀파니"},{t:747.7,f:"perc",ids:["bassdrum","cymbals"],name:"큰북·심벌즈"},{t:755.9,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:759.4,f:"perc",ids:["tambourine"],name:"탬버린"},{t:763.2,f:"perc",ids:["triangle"],name:"트라이앵글"},{t:767.1,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:771.6,f:"perc",ids:["snare"],name:"작은북"},{t:776.1,f:"perc",ids:["woodblock"],name:"우드블록"},{t:778.8,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:782.6,f:"perc",ids:["xylophone"],name:"실로폰"},{t:790.7,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:794.8,f:"perc",ids:["castanets"],name:"캐스터네츠"},{t:800.7,f:"perc",ids:["tamtam"],name:"공(탐탐)"},{t:802.5,f:"perc",ids:["timpani"],name:"팀파니",q:1},{t:809.7,f:"perc",ids:["whip"],name:"채찍"},{t:814.4,f:"perc",name:"다 함께"},{t:826.6,f:"perc",name:"하나씩 사라져요",text:"악기들이 차례로 짧게 울리고 사라져요."},{t:833.6,f:"perc",ids:["triangle","xylophone"],name:"트라이앵글·실로폰",q:1,text:"트라이앵글과 실로폰만 남아요. 이제 다시 모일 차례예요."}]},fugue:{yt:Fr,start:847.6,end:1004.6,title:"브리튼의 푸가",lead:"한 악기가 새 가락을 시작하면 다음 악기들이 <strong>같은 가락</strong>을 차례로 이어받으며 들어와요. 이렇게 꼬리를 물고 쌓는 짜임을 <strong>푸가</strong>라고 해요.",credit:Ur,next:"불 끈 무대로",build:1,cues:[{t:847.7,f:"wood",ids:["piccolo"],name:"피콜로",text:"가장 높은 악기가 혼자 시작해요."},{t:853,f:"wood",ids:["flute"],name:"플루트"},{t:862,f:"wood",ids:["oboe"],name:"오보에"},{t:867.2,f:"wood",ids:["clarinet"],name:"클라리넷"},{t:877.5,f:"wood",ids:["bassoon"],name:"바순",text:"화면에는 다른 연주자가 보여도 소리는 바순이에요."},{t:888,f:"strings",ids:["violin"],name:"바이올린"},{t:896.1,f:"strings",ids:["viola"],name:"비올라"},{t:901.4,f:"strings",ids:["cello"],name:"첼로"},{t:906.6,f:"strings",ids:["bass"],name:"더블베이스",text:"화면에는 다른 연주자가 보여도 소리는 더블베이스예요."},{t:918.3,f:"strings",ids:["harp"],name:"하프"},{t:930.4,f:"brass",ids:["horn"],name:"호른"},{t:935.8,f:"brass",ids:["trumpet"],name:"트럼펫"},{t:944.2,f:"brass",ids:["trombone","tuba"],name:"트롬본·튜바"},{t:949.5,f:"perc",ids:["timpani","bassdrum","cymbals","snare","tambourine","xylophone"],name:"타악기"},{t:959.4,f:"brass",ids:Sy,name:"금관: 퍼셀의 가락",text:"바쁜 푸가 위로 금관이 처음의 퍼셀 가락을 다시 노래해요."},{t:988.6,name:"모두 함께",text:"네 빛이 모두 모여 흰빛으로 끝나요."}]}};var bm=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function Mc(i){return e=>{let t=Ya[i],n=e.W,s=e.D,r=t.show||null,a=!!t.game,o=t.cues,l=o.map((U,Q)=>Q).filter(U=>!o[U].q&&o[U].ids&&o[U].ids.length),c=new Set,h=new Set,f=t.vq,u=f?o.findIndex(U=>U.who===f.id):-1,d=f&&!s.ans["var"+i]?0:2,p=!1,x=a&&!ei(e),g=-1,m=-1,v=!1,_=0,M=0,S=!1;e.house(0);let y=e.sheet(`<h2>${t.title}</h2><p class="sub lead">${t.lead}</p><div class="tube"></div><p class="now" aria-live="polite"></p><div class="vq" hidden></div>${r&&r.length<7?"":`<ol class="cues">${o.map((U,Q)=>`<li ${U.q?"hidden ":""}${U.f?`data-f="${U.f}"`:""}><button type="button" data-i="${Q}"><time>${bm(U.t)}</time>${U.name}</button></li>`).join("")}</ol>`}<p class="sub by">${a?'<button type="button" class="tx mode"></button> · ':""}칠판으로 다 같이 봐도 좋아요 · ${t.credit}</p>`,{mode:"film"}),b=!1,w=()=>{e.where(""),B.f?B.cmd("playVideo"):B.open(B.t,!0),e.later(6e3,()=>{g<0&&e.where("영상 화면을 한 번 눌러 주세요")})},C=()=>{if(!b||d===1)return;let U=t.next||"다음",Q=()=>e.next(),ce=l[l.length-1],Oe=x?c.has(m):m>=0;if(g<0){e.main("연주 켜기",w),e.skip(e.T?U:"넘어가기",Q);return}if(d===0&&u>=0&&(x?c.has(u):m>=u)){e.main("퍼셀의 가락과 견주기",A),e.skip("넘어가기",Q);return}if(S||ei(e)||(a?m===ce&&Oe:g>=o.length-1)){e.main(U,Q),e.skip("");return}a&&Oe?e.main(x?"다음 주인공 찾기":"다음 악기 듣기",()=>B.seek(o[m+1].t-.6,t.end)):e.main(""),e.skip("넘어가기",Q)},T=async()=>{B.pause(),p=!0;let U=e.gen;e.fam(ke(f.id));try{let Q=await e.S.clip(f.id,0);Q&&await Q.done}catch{U===e.gen&&(ie(".vq .fb",y).textContent="소리를 불러오지 못했어요. 다시 눌러 주세요.")}U===e.gen&&(p=!1)},A=()=>{d=1,e.where("");let U=ie(".vq",y),Q=o[l[l.indexOf(u)+1]];U.hidden=!1,y.classList.add("asks"),U.innerHTML=`<p class="q">퍼셀의 가락이 어떻게 달라졌나요?</p><div class="row"><button type="button" class="bt a">퍼셀의 가락</button><button type="button" class="bt b">브리튼의 변주</button></div><div class="opts">${Bt(f.o).map(Oe=>`<button type="button" class="opt">${Oe}</button>`).join("")}</div><p class="fb" aria-live="polite"></p>`;let ce=ie(".fb",U);ie(".a",U).onclick=T,ie(".b",U).onclick=()=>{e.S.stopAll(),B.seek(o[u].t,(Q?Q.t:t.end)-.4)},De(".opt",U).forEach(Oe=>{Oe.onclick=()=>{let de=Oe.textContent,X=de===f.o[0];if(s.ans["var"+i]||(s.ans["var"+i]=de,Xe.save()),!X){Oe.classList.add("nope"),Oe.disabled=!0,ce.textContent="퍼셀의 가락을 다시 듣고 견줘 보세요.",T();return}Oe.classList.add("yes"),De(".opt",U).forEach(le=>{le.disabled=!0}),ce.textContent=f.ok,d=2,Q?(e.main("이어서 보기",()=>{U.hidden=!0,y.classList.remove("asks"),e.S.stopAll(),B.seek(Q.t,t.end),I(),C(),e.fit()}),e.skip(t.next||"다음",()=>e.next())):C(),e.fit()}}),e.main("퍼셀의 가락 듣기",T),e.skip("넘어가기",()=>{d=2,B.end=t.end,U.hidden=!0,y.classList.remove("asks"),e.S.stopAll(),I(),C(),e.fit()}),e.fit(),y.scrollTop=U.offsetTop+U.offsetHeight>y.clientHeight?U.offsetTop-6:0,T()},L=(U,Q="")=>{let ce=ie(".now",y);ce.innerHTML!==U&&(ce.innerHTML=U,ce.className="now "+Q)},N=U=>!x||c.has(U),k=U=>l.filter(Q=>s.found[i+Q]).length,O=U=>l.find(Q=>o[Q].ids.includes(U)||(o[Q].also||[]).includes(U)),Y=()=>{if(!r||r.length>6)return e.L.set([]);e.L.set(r.map(U=>{let Q=O(U),ce=o[g];return{key:U,f:ke(U),cls:[ce&&ce.ids&&ce.ids.includes(U)&&N(m)?"on heard":"",s.found[i+Q]?"heard":""].join(" "),hw:34,at:()=>$a(e,U),html:`<span>${rt[U].short||Te(U)}</span>${x?ss(U,46,14):`<span class="mk">${Q!=null?bm(o[Q].t):""}</span>`}`,click:()=>G(U)}}))};e.fit=()=>{if(e.port){let U=innerHeight,Q=y.getBoundingClientRect().top,ce=U-Q+(r?40:6);document.body.style.setProperty("--sh",`${Math.round(U-Q-14)}px`),e.fy=Math.max(.14,1-(ce+56)/U)*.94,n.setOffset(0,(ce-56)/U)}r?Dr(e,r,6):e.wide({el:16}),Y()};let K=U=>U.text||(U.who&&Dt[U.who].br?Dt[U.who].br[1]:""),z=()=>{let U=o[g];if(!U)return L(x?"이름을 가렸어요. 소리를 듣고 <strong>주인공</strong>을 눌러요. 처음에 맞혀야 찾은 것으로 세요.":"연주를 켜면 지금 나오는 이름이 여기에 나와요.");N(m)||U.q?L(U.q&&x&&U.g?U.g:U.q&&!N(m)?"":`<b class="fam">${U.name}</b> ${K(U)}`):L(_>1?`실마리: ${nt(Dt[U.ids[0]].tim.slice(0,2).join(", "))} 소리를 내는 악기예요.`:"지금 주인공은 누구일까요? 들리면 그 악기를 눌러요.")},D=U=>{if(U===g)return;g=U;let Q=o[U];Q&&!Q.q&&(x&&m>=0&&U>m&&c.add(m),m=U,_=1),De(".cues li",y).forEach((ce,Oe)=>{ce.classList.toggle("on",Oe===U),Oe===U&&ce.parentNode.scrollWidth>ce.parentNode.clientWidth&&ce.parentNode.scrollTo({left:ce.offsetLeft-ce.parentNode.clientWidth/2,behavior:Wt?"auto":"smooth"})}),e.fam(Q&&(N(m)||!Q.ids)&&Q.f||""),z(),Y(),j&&j.on(U),C()},G=U=>{if(!U||r&&!r.includes(U))return;if(x&&g>=0&&(m<0||o[g].q)){L("곧 다음 주인공이 나와요. 소리가 바뀌면 눌러요.");return}if(x&&g>=0&&!c.has(m)){let ce=o[m];if(ce.ids.includes(U)||(ce.also||[]).includes(U)){c.add(m),h.has(m)||(s.found[i+m]=1,Xe.save()),C(),e.fam(ce.f),Y();let Oe=ie(`.lb[data-k="${U}"]`);Oe&&Oe.classList.add("bang"),L(`<b class="fam">맞아요, ${ce.name}.</b> ${K(ce)}${h.has(m)?' <span class="soft2">(첫 답이 아니어서 세지는 않았어요)</span>':""}`),I()}else{h.add(m);let Oe=ie(`.lb[data-k="${U}"]`);Oe&&(Oe.classList.remove("no"),Oe.offsetWidth,Oe.classList.add("no")),L("아직 아니에요. 조금 더 들어 봐요.")}return}if(x){g<0&&L("먼저 연주를 켜요.");return}let Q=O(U);Q!=null&&(B.seek(o[Q].t,t.end),D(Q))},I=()=>{x&&e.where(`첫 답에 찾은 곳 ${k()} / ${l.length}`)},B=e.tube=new Ar(ie(".tube",y),{id:t.yt,start:t.start,end:t.end,title:t.title,cover:`assets/c/${i}.webp`},U=>{M=U;let Q=-1;o.forEach((ce,Oe)=>{M>=ce.t-.2&&(Q=Oe)}),D(Q),x&&m>=0&&!c.has(m)&&_===1&&M>o[m].t+12&&(_=2,z()),!S&&M>=t.end-.6&&(S=!0,x&&(c.add(m),C(),Y(),L(`진짜 연주에서 ${l.length}곳 가운데 <strong>${k()}곳</strong>을 첫 답에 찾았어요.`)),C()),M<t.end-3&&(S=!1)},U=>{v=U===1,v&&p&&e.S.stopAll()}),W=t.build?0:1,H=r?-1.6:-3;e.every(()=>{let U=o[g],Q={};if(p){n.setGhost(0),n.setLevels({[f.id]:.72});return}if(v&&U){if(!N(m)&&!U.q){n.setLevels({}),n.setGhost(.7,U.ids[0],0,r?-1.4:-2.6);return}n.setGhost(0),!W&&U.ids&&o.slice(0,g).forEach(ce=>(ce.ids||[]).forEach(Oe=>{Q[Oe]=.26})),U.q&&x&&!N(m)||(U.ids||(U.f?Ct[U.f]:je)).forEach(ce=>{Q[ce]=U.ids||U.f?.72:.5})}else n.setGhost(g<0?.55:.3,"cello",H,1);n.setLevels(Q),j&&j.at(M)}),De(".cues button",y).forEach(U=>{U.onclick=()=>{let Q=+U.dataset.i;B.seek(o[Q].t,t.end),D(Q)}});let ne=()=>{let U=ie(".mode",y);U&&(U.textContent=x?"이름 보고 듣기":"이름 가리고 듣기",U.onclick=()=>{x=!x,g=-1,ne(),z(),Y(),I(),x||e.where(""),C()})};ne();let j=null;if(t.build){y.classList.add("fug");let U=o.filter(de=>de.t<955),Q=de=>((de-t.start)/(t.end-t.start)*100).toFixed(2),ce=document.createElement("div");ce.className="stairs",ce.innerHTML=`<p class="sub">굵은 띠가 모두 <strong>같은 가락</strong>이에요. 계단처럼 이어받으며 들어와요.</p><div class="st">${U.map(de=>`<button type="button" data-f="${de.f}" data-i="${o.indexOf(de)}" style="--x:${Q(de.t)}%"><i></i><span>${de.name}</span></button>`).join("")}<button type="button" class="gold" data-f="brass" data-i="${o.findIndex(de=>de.t>955)}" style="--x:${Q(959.4)}%"><i></i><span>퍼셀의 가락</span></button><b class="ph" aria-hidden="true"></b></div>`;let Oe=e.fit;document.body.append(ce),e.fit=()=>{let de=!!(e.port||e.short);if(ie(".cues",y).hidden=!de,de?ce.setAttribute("aria-hidden","true"):ce.removeAttribute("aria-hidden"),De(".st button",ce).forEach(be=>{be.tabIndex=de?-1:0}),e.port){Oe(),ce.style.setProperty("--h",`${Math.round(y.getBoundingClientRect().top-58-18)}px`);return}let X=y.getBoundingClientRect().right+12,le=ce.offsetHeight/innerHeight;n.setOffset(X/innerWidth,le+.04),e.wide({el:13,fy:Math.max(.3,1-le-.3)*.9})},De(".st button",ce).forEach(de=>{de.onclick=()=>{let X=+de.dataset.i;B.seek(o[X].t,t.end),D(X)}}),e.off.push(()=>ce.remove()),j={at:de=>{ce.style.setProperty("--p",`${Math.max(0,Math.min(100,Q(de)))}%`)},on:de=>De(".st button",ce).forEach(X=>{X.classList.toggle("in",+X.dataset.i<=de),X.classList.toggle("on",+X.dataset.i===de)})}}r&&r.length>6&&y.classList.add("one"),e.tap=r?G:null,z(),I(),e.lay("film"),e.fit(),e.off.push(()=>{B.kill(),e.tube=null}),b=!0,C()}}var vn="클리블랜드 오케스트라",Ls="미네소타 오케스트라",lf="블랙 스왐프 퍼커션(타악기 회사)",xm={piccolo:["Dw-wheB4gcM",5,20.4,Ls,"비발디 피콜로 협주곡 C장조"],flute:["XlTzSymTpT4",5,17.9,Ls,"바흐 관현악 모음곡 2번 〈바디네리〉"],oboe:["Z4ZbiE3nG2g",160.2,188.6,vn,""],clarinet:["8QllTg1ni9A",92.4,112.9,vn,"프로코피예프 〈로미오와 줄리엣〉"],bassoon:["ZXkneglFCEU",8.6,34.3,Ls,"도니체티 〈남몰래 흐르는 눈물〉"],violin:["7nZMISOBA1A",225.3,245.4,vn,"모차르트 바이올린 협주곡"],viola:["tNDQP8fADVc",89.5,112.8,vn,""],cello:["YWxbh86BlH8",116.4,140.2,vn,"〈오버 더 레인보〉"],bass:["RzaGcvluSdc",208.2,235.9,vn,"생상스 〈코끼리〉"],harp:["-08Os0q3ROs",79.3,117.6,vn,""],horn:["Rt7_KK67Pg0",89,117.3,vn,""],trumpet:["FtpMRm_j6KM",423.3,456.7,Ls,"무소륵스키 〈전람회의 그림〉"],trombone:["m6HgVhRCX04",186.3,218.3,Ls,"드파예 〈두 개의 춤〉"],tuba:["OL81oGvSukY",57.2,87.8,vn,""],timpani:["X7LOAHSgPM8",282.4,308.8,Ls,""],snare:["v_h1EfMKmK4",84.1,91.2,vn,""],bassdrum:["v_h1EfMKmK4",168.2,182.8,vn,""],cymbals:["v_h1EfMKmK4",137.7,144.4,vn,""],triangle:["v_h1EfMKmK4",126.2,137.5,vn,""],tambourine:["v_h1EfMKmK4",91.5,103.6,vn,""],tamtam:["v_h1EfMKmK4",69,83.8,vn,""],xylophone:["06KJiJUUxl4",228.3,254,Ls,"그린 〈통나무집 블루스〉"],castanets:["wxyBljNmGfE",14,36.5,lf,""],whip:["tPHfwEBE7QM",2.3,26.7,lf,""],woodblock:["z999WNJKCvw",.4,21.7,lf,""]};var Rt={flute:{t:"드뷔시 〈시링크스〉",by:"세라 배싱스웨이트",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Debussy_-_Syrinx.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},oboe:{t:"페를링 오보에 연습곡 작품 31 중 28번",by:"에런 힐",lic:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Ferling_Oboe_Study_No_28_Aaron_Hill.ogg",lurl:"https://creativecommons.org/licenses/by/3.0/"},clarinet:{t:"거슈윈 〈랩소디 인 블루〉",by:"미국 해병대 군악대",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:US_Marine_Band_Rhapsody_in_Blue.oga",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},bassoon:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Carl_Nielsen_-_Wind_Quintet_-_3._Praeludium_-_Adagio._Tema_con_variazioni_-_Un_poco_andantino.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},violin:{t:"바흐 〈무반주 바이올린 소나타 1번〉 1악장",by:"이름이 알려지지 않은 연주자",lic:"CC0 1.0",url:"https://commons.wikimedia.org/wiki/File:J._S._Bach_%E2%80%93_Violin_Sonata_No.1_in_G_minor,_BWV_1001,_I._Adagio.ogg",lurl:"https://creativecommons.org/publicdomain/zero/1.0/"},viola:{t:"바흐 〈무반주 첼로 모음곡 5번〉 전주곡(비올라로 연주)",by:"일라이어스 골드스타인",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Bach_-_Cello_Suite_No._5_-_1._Prelude.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/"},cello:{t:"바흐 〈무반주 첼로 모음곡 1번〉 전주곡",by:"존 미셸",lic:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:JOHN_MICHEL_CELLO-J_S_BACH_CELLO_SUITE_1_in_G_Prelude.ogg",lurl:"https://creativecommons.org/licenses/by-sa/3.0/"},bass:{t:"베토벤 〈교향곡 8번〉 4악장의 더블베이스 부분",by:"발터 바흐쾨니히",lic:"CC BY 4.0",url:"https://doi.org/10.14279/depositonce-6729",lurl:"https://creativecommons.org/licenses/by/4.0/"},harp:{t:"라벨 〈서주와 알레그로〉",by:"캐런 그림지(미국 해병대 군악대)",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:US_Marine_Band_Introduction_and_Allegro_(Ravel).opus",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},horn:{t:"바그너 〈지크프리트〉의 뿔피리 신호",by:"미국 해병대 군악대",lic:"퍼블릭 도메인",url:"https://commons.wikimedia.org/wiki/File:Siegfried_Fantasie_(military_band_pastiche).ogg",lurl:"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps"},trumpet:{t:"하이든 〈트럼펫 협주곡〉 1악장",by:"에스테반 바타얀, 갈리시아 왕립 필하모니아",lic:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Real_Filharmon%C3%ADa_de_Galicia_-_Haydn's_Trumpet_Concerto_in_E-flat_major,_Hob.VIIe-1_-_I._Allegro.ogg",lurl:"https://creativecommons.org/licenses/by/3.0/"},trombone:{t:"프라이어 〈스코틀랜드의 블루벨〉",by:"데니스 스미스",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Arthur_Pryor_-_Blue_Bells_of_Scotland,_for_Trombone_and_Band.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/",look:1},tuba:{t:"텔레만 코랄의 튜바 부분",by:"이름이 알려지지 않은 연주자(ChoraleBricks 녹음)",lic:"CC BY 4.0",url:"https://www.audiolabs-erlangen.de/resources/MIR/2025-ChoraleBricks/Telemann_DerLiebenSonneLichtUndPracht",lurl:"https://creativecommons.org/licenses/by/4.0/"},timpani:{t:"베토벤 〈교향곡 8번〉 1악장의 팀파니 부분",by:"파울 브람뵈크",lic:"CC BY 4.0",url:"https://doi.org/10.14279/depositonce-6729",lurl:"https://creativecommons.org/licenses/by/4.0/"},xylophone:{t:"생상스 〈동물의 사육제〉 중 '화석'",by:"시애틀 청소년 교향악단",lic:"CC BY-SA 2.0",url:"https://commons.wikimedia.org/wiki/File:Saint-Saens_-_The_Carnival_of_the_Animals_-_12_Fossiles.ogg",lurl:"https://creativecommons.org/licenses/by-sa/2.0/",look:"피아노와 현악기도 함께 나와요"}},cf={violin:{},viola:{},cello:{},bass:{},harp:{},flute:{},oboe:{},clarinet:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단"},bassoon:{},horn:{t:"닐센 〈목관 5중주〉 3악장",by:"카리온 목관 5중주단"},trumpet:{},tuba:{},timpani:{}},kr=Object.keys(Rt).filter(i=>!Rt[i].look),vm=[["악기 소리","Versilian Studios의 VSCO 2 CE·VCSL(CC0), 아이오와대학교 전자음악 스튜디오의 악기 녹음, freesound의 Noted451·SamuelGremaud·JarredGibb(CC0)"],["문제에 나오는 진짜 연주 토막","아래 '진짜 연주'와 같은 녹음의 다른 대목이에요. 클라리넷과 호른은 닐센 〈목관 5중주〉 3악장(카리온 목관 5중주단, CC BY-SA 2.0)에서도 골랐어요. 파일마다의 출처는 assets/a/CREDITS.txt에 있어요"],["연주 영상","유튜브 WDR·ARD Klassik, 클리블랜드 오케스트라, 미네소타 오케스트라, 블랙 스왐프 퍼커션"],["글꼴과 도구","Asta Sans(OFL), three.js(MIT)"]];var hf=i=>cf[i]?1:"",_m=i=>({...Rt[i],...cf[i]}),ym=["piccolo","flute","oboe","clarinet","bassoon","violin","viola","cello","bass","harp","horn","trumpet","trombone","tuba","timpani","bassdrum","cymbals","tambourine","triangle","snare","xylophone","tamtam","whip","woodblock","castanets"],yi={가락:["violin","flute","trumpet"],화음:["oboe","clarinet","piccolo","viola","harp","horn","trombone"],낮은음:["bassoon","cello","bass","tuba"],리듬:["timpani","bassdrum","cymbals","tambourine","triangle","snare","xylophone","tamtam","whip","woodblock","castanets"]},Ty={piccolo:-9,flute:-5,oboe:-6,clarinet:-6,bassoon:-6,violin:0,viola:-4,cello:-3,bass:-4,harp:-8,horn:-6,trumpet:-4,trombone:-7,tuba:-7,timpani:-5,bassdrum:-8,cymbals:-11,tambourine:-13,triangle:-14,snare:-12,xylophone:-13,tamtam:-14,whip:-12,woodblock:-13,castanets:-13},Or=i=>Math.pow(10,(Ty[i]-5)/20),Ey=i=>{let e=0,t=0;for(let n of i){let s=Vn.includes(n),r=Or(n);e+=r*r*(s?.01:.005),t=Math.max(t,r*(s?.62:.89))}return e?Math.min(5.6,.8/t,Math.max(1,Math.pow(10,.75*(-17.6-10*Math.log10(e))/20))):1},Mm={wood:"분홍빛",strings:"청록빛",brass:"푸른빛",perc:"노란빛"},Ry=i=>ke(i)==="perc"?Cs[i]:`${{wood:"관 속의 공기가 떨리는 소리예요.",strings:"줄에서 나는 소리예요. 활로 문지르거나 손가락으로 퉁겨요.",brass:"입술을 떨어 내는 소리예요."}[ke(i)]} ${Dt[i].tim.slice(0,2).join(", ")} 소리지요.`,uf=["바닥이 사라진 듯 허전해요","가락이 안 들려요","빨라졌어요"];function df(i,e){let t=i.gen;if(Wt){i.house(1),e&&e();return}let{T:n,L:s,put:r}=of("흰빛");n.classList.add("pre","mid"),r(1.1),s.forEach(a=>{a.style.opacity=0}),i.off.push(()=>n.remove()),i.later(60,()=>{n.classList.remove("pre"),n.classList.add("one"),s.forEach(a=>{a.style.opacity=1}),r(0)}),i.later(1250,()=>{i.house(1),n.classList.add("out"),e&&t===i.gen&&e()}),i.later(2300,()=>n.remove())}function wm(i){let e=i.D,t=new Set,n=ym.filter(Ze),s=yi.낮은음,r=yi.가락,a=!1,o=null,l="",c="",h=e.ans.low?9:0,f=[],u=0;i.house(0),i.sheet(`<h1>다시 흰빛으로</h1><div class="top" aria-live="polite"><p>브리튼은 끝에서 악기를 차례차례 다시 불러 모아요. <strong>피콜로부터</strong> 불러 보세요. 네 악기군의 빛이 다 모이면 무슨 색이 될까요?</p></div><div class="band">${Object.keys(yi).map(X=>`<div><button type="button" class="tx role" data-r="${X}"></button><div class="set">${yi[X].filter(Ze).map(le=>Pr(le)).join("")}</div></div>`).join("")}</div><p class="sub">퍼셀의 가락으로 새로 엮은 연습용 합주예요. 브리튼의 푸가는 다음 영상에서 들어요.</p><div class="wl wait"><p class="q" aria-live="polite"></p><div class="mix4">${bn.map(X=>`<button type="button" class="opt" data-f="${X}">${Et(X)}</button>`).join("")}<button type="button" class="tx list">악기 다시 고르기</button></div></div>`);let d=0,p=!1,x={};i.fit=()=>{d?_c(i):i.wide()},i.fit();let g=i.el,m=ie(".wl",g),v=()=>!h||h===9,_=ie(".top",g),M=_.innerHTML,S=()=>bn.filter(X=>[...t].some(le=>ke(le)===X)),y=X=>yi[X].some(le=>t.has(le)),b=X=>{f=yi[X].filter(le=>t.has(le)),f.forEach(le=>{t.delete(le),i.S.stop("b",le,.3)})},w=()=>{f.forEach(X=>ce(X,!0)),f=[]},C=[null,['<p class="q">잠깐, <strong>낮은음</strong>을 빼면 어떻게 될까요?</p>',"낮은음 빼 보기",()=>{b("낮은음"),k(2)}],[`<p class="q">낮은음이 빠졌어요. 무엇이 달라졌나요?</p><div class="opts">${uf.map(X=>`<button type="button" class="opt">${X}</button>`).join("")}</div><p class="fb" aria-live="polite"></p>`,"",null],['<p class="q">낮은음은 소리의 바닥을 받쳐 줘요. 이번에는 <strong>가락</strong>을 빼 볼까요?</p>',"가락 빼 보기",()=>{b("가락"),k(4)}],['<p class="q">반주만 남았어요. 노래할 사람이 사라진 것 같지요? 이렇게 악기마다 맡은 <strong>역할</strong>이 있어요. 역할은 곡에 따라 바뀌어요. 브리튼의 무대에서는 늘 밑을 받치던 더블베이스도 주인공이 됐어요.</p>',"가락 돌려놓기",()=>{w(),k(9)}]],T=X=>{h&&h!==9||(_.innerHTML=X?'<p class="q">네 빛이 모두 모이니 <strong>흰빛</strong>이 됐어요. 오케스트라의 소리는 이렇게 서로 다른 음색이 모여서 나요.</p>':"<p>이제 나머지 악기도 불러 모아요. 네 빛이 다 모이면 무슨 색이 될까요?</p>",i.lay(i.mode))},A=X=>{if(d===X)return;let le=g.contains(document.activeElement);d=X,x={},g.classList.toggle("whole",!!X),X||i.W.setWash(null),i.lay(X?"stage":"side"),i.fit(),le&&g.focus({preventScroll:!0})},L=X=>{let le=x[X];if(le){delete x[X],le.forEach(be=>ce(be,!0));return}x[X]=n.filter(be=>t.has(be)&&ke(be)===X),x[X].forEach(be=>{t.delete(be),i.S.stop("b",be,.3)}),j()},N=X=>{let le=bn.filter(Pt=>!X.includes(Pt)),be=[0,1,2].map(Pt=>X.reduce((Nt,hn)=>Nt+ln[hn].c[Pt],0)),ct=Math.max(...be,1e-6),ut=m.classList.contains("wait");De(".mix4 .opt",m).forEach(Pt=>Pt.setAttribute("aria-pressed",X.includes(Pt.dataset.f))),i.W.setWash(X.length>3||!X.length?null:be.map(Pt=>Pt/ct)),ut||i.house(X.length?1:0);let Ke=X.length>3?l||"네 악기군의 빛이 다 모이니 <strong>흰빛</strong>이 됐어요. 한 악기군을 빼면 무슨 색이 될까요?":X.length===3?`${ot(Et(le[0]),"이/가")} 빠지니 <strong>${Mm[le[0]]}</strong>이 됐어요. 소리는 어떻게 달라졌나요?`:X.length?`${X.map(Et).join(", ")}의 빛만 남았어요.`:"빛이 모두 꺼지고 조용해졌어요.",ft=ie(".q",m);!ut&&ft.innerHTML!==Ke&&(ft.innerHTML=Ke)},k=X=>{if(h=X,X===9){T(a),j(),i.lay(i.mode);return}_.innerHTML=C[X][0],De(".opt",_).forEach(le=>{le.onclick=()=>{e.ans.low=le.textContent,Xe.save(),De(".opt",_).forEach(be=>{be.classList.toggle("yes",be===le)}),ie(".fb",_).textContent=le.textContent===uf[0]?"맞아요. 밑을 받쳐 주던 소리가 사라졌어요.":le.textContent===uf[1]?"가락은 그대로 들려요. 밑에서 받쳐 주던 소리가 있었는지 다시 넣어 견줘 봐요.":"빠르기는 그대로예요. 다시 넣어서 아래쪽 소리를 견줘 봐요.",i.main("낮은음 돌려놓기",()=>{w(),k(3)})}}),i.sheet&&g.scrollTo({top:0}),j(),i.lay(i.mode)},O=X=>{ie(".q",m).innerHTML=X},Y=()=>{i.W.setWash(null),i.house(0),i.map=X=>{let le=0;for(let be in X)le=Math.max(le,X[be]);i.W.setLevels({}),i.W.setGhost(le,"horn",0,-2.8)},De(".mix4 .opt",m).forEach(X=>X.setAttribute("aria-pressed","false"))},K=()=>{i.map=null,i.W.setGhost(0)},z=X=>{x[X]=n.filter(le=>t.has(le)&&ke(le)===X),x[X].forEach(le=>{t.delete(le),i.S.stop("b",le,.8)})},D=X=>{let le=x[X];return delete x[X],le&&Promise.all(le.map(be=>ce(be,!0)))},G=()=>{o={L:Bt(bn).slice(0,3),i:-1,hit:0,k:0},l="",ie(".list",m).hidden=!0,B()},I=(X,le)=>X===o&&X.k===le,B=async()=>{let X=o,le=++X.k,be=i.gen;if(X.open=!1,X.f&&await D(X.f),!(be!==i.gen||!I(X,le))){if(++X.i>=X.L.length)return e.ans.hunt=`${X.hit}/${X.L.length}`,Xe.save(),l=`세 번 가운데 <strong>${X.hit}번</strong> 바로 알아들었어요. 네 소리가 모두 있어야 흰빛이에요.`,ne();X.f=X.L[X.i],X.miss=!1,Y(),W(X,le)}},W=async(X,le)=>{let be=i.gen;X.open=!1,O(`<strong>${X.i+1} / ${X.L.length}</strong> 지금은 네 악기군이 모두 울려요. 잘 들어 두세요.`),i.main("듣는 중이에요",null,!1),i.skip("그만하기",ne),i.where(""),await ti(3e3),!(be!==i.gen||!I(X,le))&&(z(X.f),O("방금 한 악기군이 사라졌어요. <strong>어떤 소리</strong>가 빠졌을까요?"),X.open=!0,i.main("다시 견줘 듣기",async()=>{let ct=++X.k;X.open=!1,await D(X.f),be===i.gen&&I(X,ct)&&W(X,ct)}))},H=async X=>{let le=o,be=i.gen;if(!le.open)return;le.open=!1;let ct=++le.k;if(X===le.f){le.miss||le.hit++,K(),N(bn.filter(Ke=>Ke!==X)),O(`맞아요. ${ot(Et(X),"이/가")} 빠져서 <strong>${Mm[X]}</strong>이 됐어요.`),i.main(le.i+1<le.L.length?"다음 소리 찾기":"다시 흰빛으로",B);return}le.miss=!0,O(`${ot(Et(X),"은/는")} 아직 울리고 있어요. 빠진 소리만 들려줄게요.`),i.main("듣는 중이에요",null,!1),[...t].forEach(Ke=>i.S.swell("b",Ke,.03,.3)),await D(le.f);let ut=()=>[...t].forEach(Ke=>i.S.swell("b",Ke,1,.4));if(be===i.gen){if(!I(le,ct))return ut();if(await ti(2800),be===i.gen){if(!I(le,ct))return ut();z(le.f),ut(),O("방금 들은 소리가 빠졌어요. 어떤 악기군이었을까요?"),le.open=!0,i.main("다시 견줘 듣기",async()=>{let Ke=++le.k;le.open=!1,await D(le.f),be===i.gen&&I(le,Ke)&&W(le,Ke)})}}},ne=async()=>{let X=o;o=null,X&&(X.k++,K(),ie(".list",m).hidden=!1,X.f&&await D(X.f),[...t].forEach(le=>i.S.swell("b",le,1,.3)),j())},j=()=>{if(o)return;i.S.lift(Ey(t)),De(".who",g).forEach(Ke=>{let ft=t.has(Ke.dataset.id);Ke.classList.toggle("on",ft),Ke.setAttribute("aria-pressed",ft)}),De(".role",g).forEach(Ke=>{let ft=yi[Ke.dataset.r].filter(Ze),Pt=ft.filter(Nt=>t.has(Nt)).length;Ke.textContent=`${Ke.dataset.r} ${Pt?"빼기":"넣기"}`});let X=t.size,le=S(),be=le.length===4&&X>=12,ct=bn.filter(Ke=>!le.includes(Ke)),ut=n.find(Ke=>!t.has(Ke));if(be||(p=!1),be&&v()&&!d&&!p&&(m.classList.toggle("wait",!a),A(1)),be!==a&&(a=be,be?(e.seen.white=1,Xe.save(),(!d||m.classList.contains("wait"))&&df(i,()=>{m.classList.remove("wait"),a&&T(!0),d&&N(S())})):d||(i.house(0),T(!1))),d&&N(le),i.where(a?"네 빛이 모두 모여 흰빛이 됐어요":le.length===3&&X>7?`${Et(ct[0])} 빛만 더 오면 흰빛이에요`:X?c?`${c} · ${X}가지`:`${X}가지 악기가 함께 울려요`:""),!h&&y("가락")&&y("화음")&&y("낮은음")&&(i.later(2200,()=>{h===.5&&(y("낮은음")?k(1):h=0)}),h=.5),h>=1&&h<9){C[h][1]?i.main(C[h][1],C[h][2]):ie(".opt.yes",_)||i.main(""),i.skip("그냥 계속 부르기",()=>{w(),e.ans.low=e.ans.low||"건너뜀",k(9)});return}if(d&&!a){let Ke=bn.find(ft=>x[ft]);i.where(""),i.main(Ke?`${Et(Ke)} 다시 부르기`:"악기 다시 고르기",()=>Ke?L(Ke):Q()),i.skip("진짜 푸가 듣기",()=>i.next());return}if(a&&d&&!e.ans.hunt&&!i.hunted){i.main("빠진 빛 찾기",()=>{i.hunted=1,G()}),i.skip("진짜 푸가 듣기",()=>i.next());return}a?i.main("진짜 푸가 듣기",()=>i.next()):le.length===3&&ct[0]==="perc"&&!ym.slice(0,14).filter(Ze).some(Ke=>!t.has(Ke))?i.main("타악기 모두 부르기",()=>de()):i.main(X?`${Te(ut||n[0])} 부르기`:"피콜로부터 부르기",()=>ce(ut,!0)),i.skip(a||X>=n.length?"모두 멈추기":X>4?"한꺼번에 부르기":e.seen.white||i.T?"진짜 푸가 듣기":"",a||X>=n.length?()=>{u++,t.clear(),i.S.stopAll(),U(),j()}:X>4?de:()=>i.next())},U=()=>{d&&(A(0),a=!1,i.house(0),T(!1))},Q=()=>{p=!0,A(0),i.house(a?1:0),T(a),j()};De(".mix4 .opt",m).forEach(X=>{X.onclick=()=>o?H(X.dataset.f):(l="",L(X.dataset.f))}),ie(".list",m).onclick=Q;let ce=async(X,le)=>{if(!X)return;if(t.has(X)){if(le)return;t.delete(X),c="",i.S.stop("b",X),j();return}t.add(X);let be=Object.keys(yi).find(ut=>yi[ut].includes(X));c=Oe?"":`${ot(Te(X),"이/가")} ${ot(be,"을/를")} 맡았어요`,j();let ct=i.gen;try{await i.S.loop("b",X,{g:Or(X),fade:.1}),ct===i.gen&&!t.has(X)&&i.S.stop("b",X)}catch{if(ct!==i.gen)return;t.delete(X),j(),i.where("소리를 불러오지 못했어요.")}},Oe=!1,de=async()=>{let X=i.gen,le=++u;Oe=!0;for(let be of n){if(X!==i.gen||le!==u)break;t.has(be)||(await ce(be,!0),await ti(170))}le===u&&(Oe=!1)};i.S.max=40,i.S.low=i.W.tier<2,i.oncut=()=>{u++,Oe=!1,c=l="",o&&(o=null,K(),ie(".list",m).hidden=!1),t.clear(),f=[],h&&h<9&&(h=0,_.innerHTML=M),U(),j()},i.off.push(()=>{i.W.setWash(null),t.clear(),i.S.lift(1,.1),i.S.max=14,i.S.low=!1}),i.tap=X=>X&&Ze(X)&&(o?H(ke(X)):d?L(ke(X)):ce(X)),De(".who",g).forEach(X=>{X.onclick=()=>ce(X.dataset.id)}),De(".role",g).forEach(X=>{X.onclick=()=>{let le=yi[X.dataset.r].filter(Ze),be=le.some(ct=>t.has(ct));le.forEach(ct=>{t.has(ct)===be&&ce(ct)})}}),j()}var Br=[["악기군 맞히기","네 악기군 가운데 어디인지 골라요."],["넷 가운데 하나","넷 가운데 누구의 소리인지 골라요."],["헷갈리는 짝","비슷한 두 소리를 구별해 들어요."],["둘이 함께","두 악기가 동시에 울려요. 둘 다 찾아요."],["누가 빠졌을까","함께 울리다가 하나가 사라져요. 누구일까요?"],["진짜 연주자","처음 듣는 대목이에요. 사람이 연주한 녹음을 듣고 누구인지 골라요."]],Sm={violin:"가락",flute:"가락",trumpet:"가락",cello:"낮은음",bassoon:"낮은음",tuba:"낮은음"},ff=kr.length>4?Br.length:Br.length-1;function Tm(i){let e=i.W,t=i.D,n=t.prac,s=je.filter(Ze);n.lv5=n.lv5||{},n.solo=n.solo||{};let r=Math.min(ff-1,n.lv||0),a=null,o=new Set,l=!1,c=!1,h=[],f=[],u=[],d=0,p=0;i.house(0);let x=z=>n.per[z]=n.per[z]||[0,0],g=()=>n.lv5[r]=n.lv5[r]||[0,0],m=z=>{let D=z.map(I=>{let[B,W]=x(I);return 1+(W?3*(1-B/W):1.4)}),G=Math.random()*D.reduce((I,B)=>I+B,0);for(let I=0;I<z.length;I++)if(G-=D[I],G<=0)return z[I];return z[0]};i.sheet(`<h1>불 끈 무대</h1><div class="opts lvs" role="group" aria-label="연습 고르기">${Br.slice(0,ff).map((z,D)=>`<button type="button" class="tx" data-l="${D}">${z[0]}</button>`).join("")}</div><p class="what"></p><p class="fb" aria-live="polite"></p><div class="opts ch"></div><div class="row cmp" hidden></div><div class="duel" hidden></div>${i.T?'<p><button type="button" class="tx key">정답 보기</button></p>':""}<p class="sub rec"></p>`);let v=i.el,_=ie(".fb",v),M=ie(".ch",v),S=ie(".cmp",v),y=ie(".duel",v);i.T&&(ie(".key",v).onclick=()=>{_.textContent=a?`정답: ${a.a.map(z=>r===0?`${Et(ke(z))} (${Te(z)})`:Te(z)).join(", ")}`:"먼저 소리를 들려주세요."}),i.fit=()=>i.wide({el:11}),i.fit(),i.map=z=>{let D={},G=0;for(let I in z)I[0]==="x"?l&&r===5&&a?D[a.a[0]]=z[I]:G=Math.max(G,z[I]):rt[I]&&(l||I===(a&&a.cmp)?D[I]=z[I]*(l?1:.08):G=Math.max(G,z[I]));e.setLevels(D),e.setGhost(G,a&&a.a[0]||"oboe",0,-2.6)};let b=()=>{i.where(`이번 판 ${Math.min(h.length+(a&&!l&&(!a.miss||a.again)?1:0),5)} / 5${h.length?` · 바로 맞힌 소리 ${h.filter(Boolean).length}`:""}`)},w=()=>{let z=Object.entries(n.mix).sort((G,I)=>I[1]-G[1])[0],D=ie(".rec",v);if(z&&z[1]>1&&(!a||l)){let[G,I]=z[0].split(">");D.innerHTML=`${ot(Te(G),"을/를")} ${ot(Te(I),"으로/로")} ${z[1]}번 들었어요. <button type="button" class="tx">두 소리 견줘 듣기</button>`,ie("button",D).onclick=async()=>{let B=i.gen;i.where(`먼저 ${Te(G)}`);let W=await i.S.clip(G,0).catch(()=>null);W&&await W.done&&B===i.gen&&(i.where(`이어서 ${Te(I)}`),i.S.clip(I,0).catch(()=>{}))}}else D.textContent=""},C=()=>{S.hidden=y.hidden=!0,_.textContent="",i.L.set([]),i.fam("")},T=z=>{p++,r=z,n.lv=z,Xe.save(),De(".lvs button",v).forEach((G,I)=>{if(G.setAttribute("aria-pressed",I===z),I===z){let B=G.parentNode;B.scrollLeft=G.offsetLeft-B.offsetLeft-(B.clientWidth-G.offsetWidth)/2}});let D=ie(".what",v);D.hidden=!1,D.textContent=`${Br[z][1]} 다섯 번이 한 판이에요.`,a=null,h=[],f=[],d=0,M.innerHTML="",C(),i.reals(),i.house(0),i.S.stopAll(),i.fit(),b(),w(),i.main("첫 소리 듣기",()=>A()),i.skip("마무리로",()=>i.next()),i.lay(i.mode)},A=z=>{i.S.stopAll(.15),o=new Set,l=!1,d++,i.reals(),i.house(0),C(),i.fit(),ie(".what",v).hidden=!i.T&&document.body.dataset.lay!=="none"&&d>0;let D=s.filter(j=>Dt[j].mix&&Ze(Dt[j].mix[0])),G=s.filter(j=>Vn.includes(j)&&j!=="piccolo"),I=f.findIndex(j=>j.at<=d),B=z||(I>=0&&r<3?f.splice(I,1)[0].id:null),W,H,ne=j=>{let U=j.filter(Q=>!u.includes(Q));return U.length?U:j};if(r===0)W=[B||m(ne(s))],H=bn;else if(r===1){W=[B||m(ne(s))];let j=Bt(s.filter(Q=>Q!==W[0]&&ke(Q)===ke(W[0]))),U=Bt(s.filter(Q=>ke(Q)!==ke(W[0])));H=Bt([W[0],...j.slice(0,1),...U].slice(0,4))}else if(r===2){W=[B||m(ne(D))];let j=Dt[W[0]].mix[0];H=Bt([W[0],j]),z&&(W=[cn(H)])}else if(r===3)W=Bt(G).slice(0,2),ke(W[0])===ke(W[1])&&(W[1]=cn(G.filter(j=>ke(j)!==ke(W[0])))),H=Bt([...W,...Bt(G.filter(j=>!W.includes(j))).slice(0,3)]);else if(r===5)W=[m(ne(kr))],H=Ka(W[0],s);else{let j=[cn(["violin","flute","trumpet"].filter(Ze)),cn(["cello","bassoon","tuba"].filter(Ze)),cn(["clarinet","harp","horn"].filter(Ze)),cn(["snare","timpani","tambourine"].filter(Ze))].filter(Boolean);W=[cn(j)],H=Bt(j)}u=[...u,...W].slice(-5),a={a:W,o:H,c:bc(W[0]),again:!!z},c=r===4,M.innerHTML=H.map(j=>`<button type="button" class="opt" data-k="${j}" data-f="${ln[j]?j:ke(j)}" ${c?"disabled":""}>${ln[j]?ln[j].name:Te(j)}</button>`).join(""),De(".opt",M).forEach(j=>{j.onclick=()=>O(j)}),b(),w(),i.skip("마무리로",()=>i.next()),L(),i.lay(i.mode)},L=async()=>{let z=++p,D=a,G=i.gen,I=()=>z===p&&G===i.gen;D.cmp=null,i.main("다시 듣기",L);try{if(r<3)await i.S.clip(D.a[0],D.c,{key:"x"});else if(r===5)await i.S.clip(D.a[0],hf(D.a[0]),{kind:"r",key:"x"});else if(r===3){if(i.S.stopAll(.05),await Promise.all(D.a.map(B=>i.S.load("t",B))),!I())return;await i.S.loop("t",D.a[0],{g:.7}),I()&&await i.S.loop("t",D.a[1],{g:.7})}else{if(i.S.stopAll(.05),c=!0,De(".opt",M).forEach(B=>{B.disabled=!0}),_.textContent="아직 모두 울리고 있어요. 귀를 기울여요.",await Promise.all(D.o.map(B=>i.S.load("b",B))),!I())return;for(let B of D.o)if(await i.S.loop("b",B,{g:Or(B)*1.7}),!I())return;i.later(5600,()=>{I()&&!l&&(i.S.stop("b",D.a[0],.5),c=!1,De(".opt",M).forEach(B=>{B.disabled=B.classList.contains("nope")}),_.textContent="방금 하나가 사라졌어요. 누구였을까요?")})}}catch{I()&&(_.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요.")}},N=z=>{let D=a;if(D.miss||(D.miss=!0,D.again||(n.n++,g()[1]++,h.push(0)),D.a.forEach(G=>{x(G)[1]++}),(r===1||r===2)&&rs(i,D.a[0],!1,z),r<3&&f.push({id:D.a[0],at:d+3})),r&&r<3||r===5){let G=`${D.a[0]}>${z}`;n.mix[G]=(n.mix[G]||0)+1}Xe.save()},k=z=>{let D=a;S.hidden=!1,S.innerHTML=`<button type="button" class="bt" data-c="q">맞혀야 할 소리</button><button type="button" class="bt" data-c="w">${Te(z)} 소리</button>`;let G=r===5;ie("[data-c=q]",S).onclick=()=>{D.cmp=null,i.S.clip(D.a[0],G?hf(D.a[0]):D.c,{key:"x",kind:G?"r":"p"}).catch(()=>{})},ie("[data-c=w]",S).onclick=()=>{D.cmp=z,(G&&Rt[z]?i.S.clip(z,"",{kind:"r"}):i.S.clip(z,xc(z,D.a[0],D.c))).catch(()=>{})}},O=z=>{if(!a||l||c||z.classList.contains("nope"))return;let D=z.dataset.k,G=a;if(r===0?ke(G.a[0])===D:G.a.includes(D)){if(o.has(D))return;if(o.add(D),z.classList.add("yes"),r===3&&o.size<2){_.textContent=`하나 찾았어요. ${Wn(D)}. 하나 더 있어요.`;return}return Y()}if(z.classList.add("nope"),N(D),b(),r===2){l=!0;let B=G.a[0],W=i.gen,H=++p;i.fam(ke(B)),_.innerHTML=`${Wn(B)}. ${nt(Ir(D,B,0))} 두 소리를 이어서 들려줄게요.`,Lr(y,B,D),i.main("새 소리로 다시 맞히기",()=>A(B)),(async()=>{for(let ne of[B,D]){if(W!==i.gen||H!==p)return;i.L.set([Hi(i,ne)]);let j=await i.S.clip(ne,0).catch(()=>null);if(!j||!await j.done)return}})(),i.lay(i.mode);return}_.innerHTML=r===0?`다른 악기군이에요. <strong>실마리:</strong> ${nt(Ry(G.a[0]))} 다시 들어 보세요.`:r===1?`${ot(Te(D),"은/는")} 아니에요. <strong>실마리:</strong> ${nt(Ir(D,G.a[0],G.c))}`:r===5?`${ot(Te(D),"은/는")} 아니에요. <strong>실마리:</strong> ${nt(Dt[G.a[0]].tim.slice(0,2).join(", "))} 소리를 내는 ${Et(ke(G.a[0]))}예요.`:r===3?`${ot(Te(D),"은/는")} 없어요. <strong>실마리:</strong> ${nt(Dt[G.a.find(B=>!o.has(B))].tim.slice(0,2).join(", "))} 소리를 찾아보세요.`:`${ot(Te(D),"은/는")} 아직 울리고 있어요. 다시 들려줄게요.`,r===1?(k(D),Lr(y,G.a[0],D),L()):r===5?(k(D),L()):r===0?L():r===4&&(c=!0,De(".opt",M).forEach(B=>{B.disabled=!0}),i.soon(900,()=>{a===G&&!l&&L()})),i.lay(i.mode)},Y=()=>{let z=a,D=!z.miss,G=M.contains(document.activeElement);l=!0,p++,D&&(z.again||(n.n++,n.ok++,g()[0]++,g()[1]++,h.push(1)),z.a.forEach(B=>{x(B)[0]++,x(B)[1]++,r&&!z.again&&(r<3?rs(i,B,!0):r===5?n.solo[B]=1:i.awake(B))})),Xe.save();let I=z.a[0];i.fam(ke(I)),S.hidden=y.hidden=!0,De(".opt",M).forEach(B=>{B.disabled=!0}),_.innerHTML=r===5?`${D?`맞아요, <span class="fam">${Wn(I)}</span>. 처음 듣는 대목에서도 알아들었어요.`:`${ot(Te(I),"이었어요/였어요")}. 끝까지 들으며 기억해 둬요.`} <span class="soft2">${nt(_m(I).t)} · ${nt(_m(I).by)}</span>`:r===3?`${D?"맞아요! ":""}${ot(Te(z.a[0]),"과/와")} ${ot(Te(z.a[1]),"이었어요/였어요")}.`:r===4?`${D?"맞아요! ":""}${ot(Te(I),"이/가")} 빠졌어요.${Sm[I]?` ${ot(Sm[I],"을/를")} 맡고 있었지요.`:""}`:D?r===0?`맞아요! <span class="fam">${Et(ke(I))}</span>, 그 가운데 ${Wn(I)}.`:Xa(I):`${ot(Te(I),"이었어요/였어요")}. 한 번 더 듣고 기억해 둬요.`,D&&r&&z.a.forEach(B=>e.setReal(B,1)),i.L.set(z.a.map(B=>Hi(i,B))),z.a.length===1&&(i.house(0),Nr(i,I,{own:1})),r<3?i.S.clip(I,z.c).catch(()=>{}):r===5?[...i.S.v.values()].some(B=>!B.dead&&B.as==="x")||i.S.clip(I,hf(I),{kind:"r",key:"x"}).catch(()=>{}):r===4&&i.S.loop("b",I,{g:Or(I)*1.9}).catch(()=>{}),w(),b(),h.length>=5?i.main("이번 판 결과",K):i.main("다음 소리",()=>A()),G&&ie("#btDo").focus({preventScroll:!0}),i.lay(i.mode)},K=()=>{let z=h.filter(Boolean).length;p++,a=null,i.S.stopAll(),C(),M.innerHTML="",i.fit(),i.reals(),i.house(z===5?1:0),_.innerHTML=`이번 판은 다섯 소리 가운데 <strong>${z}가지</strong>를 바로 알아들었어요.${r===5?` 처음 듣는 연주에서 알아들은 악기는 모두 ${Object.keys(n.solo).length} / ${kr.length}가지예요.`:""}${z===5?" 귀가 아주 밝아요.":z<3?" 만나기에서 두 악기를 번갈아 들어 보면 도움이 돼요.":""}`;let D=z>=4&&r<ff-1;if(i.where(""),i.main(D?"더 어려운 단계로":"한 판 더",()=>{D?T(r+1):(h=[],f=[],d=0,A())}),i.skip("마무리로",()=>i.next()),D){let G=document.createElement("button");G.type="button",G.className="tx",G.textContent="이 단계로 한 판 더",G.onclick=()=>{h=[],f=[],d=0,A()},M.append(G)}h=[],w(),i.lay(i.mode)};De(".lvs button",v).forEach(z=>{z.onclick=()=>T(+z.dataset.l)}),i.off.push(()=>{p++}),i.oncut=()=>{p++,a&&!l&&(c=r===4,c&&(De(".opt",M).forEach(z=>{z.disabled=!0}),_.textContent="소리가 끊겼어요. 다시 듣기를 눌러 주세요."),i.main("다시 듣기",L))},T(r)}function Sc(i,e){let t=i.D,n=xn.filter(Ze),s=cm.filter(Ze),r=e>1?[...n,...s]:n,a=p=>p.filter(x=>t.awake[x]).length,o=p=>t.awake[p]||t.ear[p]&&(t.ear[p].ok||t.ear[p].miss),l=e>1?bn:["wood","strings"],c=_i(t,r),h=[];r.forEach(p=>{let x=t.ear[p]&&t.ear[p].with||{};for(let g in x)rt[g]&&h.push([p,g,x[g]])}),h.sort((p,x)=>x[2]-p[2]);let f=(e>1?["wood","strings","brass"]:["wood","strings"]).map(p=>{let x=Ya[p].cues.map((g,m)=>[g,m]).filter(([g])=>!g.q&&g.ids&&g.ids.length);return`${ln[p].name} ${x.filter(([,g])=>t.found[p+g]).length}/${x.length}`}),u={"제출 차시":`${e}차시까지`,"차시별 점수":`1차시 ${a(n)}/${n.length}${e>1?` · 2차시 ${a(s)}/${s.length}`:""}`,"귀로 알아들은 악기":l.map(p=>`${ln[p].name} ${a(Ct[p].filter(Ze))}/${Ct[p].filter(Ze).length}`).join(" · "),"첫 답에 맞힌 횟수":l.map(p=>{let x=Ct[p].map(v=>t.ear[v]).filter(Boolean),g=x.reduce((v,_)=>v+(_.ok||0),0),m=g+x.reduce((v,_)=>v+_.miss,0);return`${ln[p].name} ${m?`${m}번 중 ${g}번`:"안 함"}`}).join(" · "),"다시 들어야 할 악기":c.map(p=>`${Te(p)}(${t.ear[p].miss}번 놓침)`).join(", ")||"없음","아직 안 해 본 악기":r.filter(p=>!o(p)).map(Te).join(", ")||"없음","헷갈린 소리":h.slice(0,4).map(([p,x,g])=>`${ot(Te(p),"을/를")} ${ot(Te(x),"으로/로")} ${g}번`).join(", ")||"없음","진짜 연주에서 첫 답에 찾은 곳":f.join(" · "),"처음 고른 색":t.ans.color||"안 고름"},d=(e>1?["wood","strings","brass"]:["wood","strings"]).filter(p=>t.ans["var"+p]);if(d.length&&(u["변주에서 달라진 점"]=d.map(p=>`${Te(Ya[p].vq.id)}: ${t.ans["var"+p]}`).join(" · ")),e>1&&t.ans.hunt&&(u["흰빛에서 사라진 악기군 찾기"]=t.ans.hunt),t.ans.recall&&(u["1차시 마무리 다시 듣기"]=t.ans.recall),e>1){let p=t.prac,x=m=>Tn.some(v=>v in m)?`${Tn.filter(v=>m[v]===v).length}/${Tn.length}`:"안 함";u["처음 귀 → 지금 귀"]=`${x(t.first)} → ${x(t.last)}`,u["귀 연습"]=Br.map((m,v)=>p.lv5&&p.lv5[v]?`${m[0]} ${p.lv5[v][0]}/${p.lv5[v][1]}`:"").filter(Boolean).join(" · ")||"안 함";let g=Object.keys(p.solo||{}).length;g&&(u["처음 듣는 진짜 연주에서 알아들은 악기"]=`${g}/${kr.length}: ${Object.keys(p.solo).map(Te).join(", ")}`),u["낮은음을 뺐을 때"]=t.ans.low||"안 함",u["지금 생각하는 오케스트라의 색"]=t.note.why.trim()||"안 씀",u["마음에 남은 음색"]=t.note.pick?`${Te(t.note.pick)}${t.note.words.length?` (${t.note.words.join(", ")})`:""}`:"안 고름"}return{score:a(r),total:r.length,wrong:c.map(Te),answers:u}}var pf=!1;async function mf(i,e,t,n){if(pf)return n.textContent="앞에서 누른 것을 아직 보내고 있어요. 잠깐 뒤에 다시 눌러 주세요.",!1;let s=i.gen,r=Sc(i,e),a=JSON.stringify(r),o=e>1?"sent":"sent1";if(i.D[o]&&i.D[o].sig===a)return n.textContent="이미 보냈어요. 달라진 것이 생기면 다시 보낼 수 있어요.",!0;pf=!0,t.disabled=!0,n.textContent="보내는 중이에요.";let l;try{l=window.Classroom?await Promise.race([window.Classroom.submit(r),ti(3e4).then(()=>({ok:!1,error:"답이 늦어요"}))]):{ok:!1,error:"연결 없음"}}catch(h){l={ok:!1,error:h.message}}pf=!1;let c=!!(l&&l.ok);return c&&(l.teacher||!l.offline)&&(i.D[o]={at:Date.now(),sig:a},Xe.save()),s!==i.gen?!1:(t.disabled=!1,n.textContent=c?l.teacher?"교사 모드라 보내지 않고 화면에서만 확인했어요.":l.offline?"이 기기에만 저장했어요. 인터넷이 이어지면 다시 보내 주세요.":"선생님께 잘 전해졌어요.":`아직 보내지 못했어요. 적은 내용은 이 기기에 남아 있으니 다시 눌러 주세요.${l&&l.error?` (${l.error})`:""}`,c||i.where("아직 못 보냈어요. 인터넷을 확인하고 다시 눌러 주세요."),n.scrollIntoView({block:"nearest"}),c&&(l.teacher||!l.offline))}var Em=["flute","clarinet","horn","timpani","cello"];function Rm(i){let e=i.D,t=i.W,n=o=>Tn.filter(l=>o[l]===l).length,s=0,r=async()=>{let o=[i.gen,++s].join(),l=Object.keys(e.first).length>0;i.sheet(`<h1>${l?"처음 귀,<br>지금 귀":"지금 귀"}</h1><p class="fb" aria-live="polite"></p>`);let c=ie(".fb",i.el);i.fit=()=>{let u=t.lineup(Em,{real:!1,minW:.5});t.frameBox(u.W*1.1,u.H*1.25+.4,[0,u.H*.36,.4],{fx:i.fx,fy:i.fy,el:7})},i.fit(),i.map=null,i.house(0),i.where(""),i.main("나의 오케스트라로",()=>i.next()),i.skip("다시 듣기",a),je.forEach(u=>t.setReal(u,0)),i.off.push(()=>i.reals());let h=u=>{let d=Tn.filter(x=>u[x]===x),p=x=>{let g={};d.forEach(m=>{g[m]=.4});for(let m in x)rt[m]&&(g[m]=Math.max(g[m]||0,x[m]));t.setLevels(g)};i.map=p,p({}),Tn.forEach(x=>t.setReal(x,u[x]===x?1:0)),i.L.set(Em.map(x=>({key:x,f:ke(x),cls:u[x]===x?"on heard":"",hw:44,at:()=>$a(i,x),html:`<span>${Te(x)}</span><span class="mk">${u[x]===x?"알아들음":"아직"}</span>`,click:()=>i.S.clip(x,0).catch(()=>{})})))},f=()=>{i.oncut=null,h(e.last),i.map=null,t.setLevels({}),i.house(1);let u=Tn.filter(d=>e.last[d]!==d);c.innerHTML=`${l?`배우기 전에는 ${n(e.first)}가지, `:""}지금은 <strong>${n(e.last)}가지</strong>를 알아들었어요.${u.length?` ${ot(u.map(Te).join(", "),"은/는")} 불 끈 무대에서 더 들어 볼 수 있어요.`:" 다섯 소리를 모두 구별해요."}`};if(i.oncut=()=>{s++,f()},!(l&&(h(e.first),c.innerHTML=`배우기 전에는 다섯 소리 가운데 <strong>${n(e.first)}가지</strong>를 알아들었어요.`,await ti(Wt?1200:3e3),o!==[i.gen,s].join()))){i.S.stopAll();for(let u of Tn){if(e.last[u]!==u||l&&e.first[u]===u)continue;h({...l?e.first:{},...Object.fromEntries(Tn.slice(0,Tn.indexOf(u)+1).map(p=>[p,e.last[p]===p?p:l?e.first[p]:""]))});let d=await i.S.clip(u,0).catch(()=>null);if(o!==[i.gen,s].join()||(await ti(d?1900:300),o!==[i.gen,s].join()))return}f()}},a=()=>{s++,i.oncut=null,e.last={},Xe.save(),Is(i,{h:"지금 귀는<br>어떨까",p:"<p>맨 처음에 들었던 악기들이에요. 이번에는 다른 가락으로 들려줄게요.</p>",ids:["horn","clarinet","timpani","cello","flute"],opts:()=>["flute","clarinet","cello","horn","timpani","violin"],none:!0,saved:1,pick:(o,l)=>{e.last[o]=l,Xe.save()},end:r}),i.skip("건너뛰기",()=>i.next())};Object.keys(e.last).length>=Tn.length?r():a()}function Am(i){let e=i.D,t=e.note,n=je.filter(I=>e.awake[I]&&Ze(I)),s=n.length,r=new Set(n.map(ke)).size===4,a=_i(e).filter(Ze),o=!1,l=0;i.house(1),i.reals(!0),i.sheet(`<h1>오케스트라는<br>무슨 색일까요</h1><p>${s?`귀로 알아본 악기가 <strong>${s}가지</strong>예요. 그 악기들만으로 합주를 들어 보세요.${r?" 네 빛이 모이면 무대가 하얘져요.":""}`:"귀로 깨우기에서 소리를 알아맞히면 여기에 모여 함께 연주해요."}</p><div class="row"><button type="button" class="bt band1" ${s?"":"disabled"} aria-pressed="false">내 오케스트라 듣기</button>${a.length?'<button type="button" class="tx re">놓친 소리 다시 듣기</button>':""}</div>${a.length?`<p class="sub">다시 들으면 좋은 악기: ${a.map(Te).join(", ")}</p>`:""}<div class="me solo"><h3>${e.ans.color&&e.ans.color!=="아직 모르겠어요"?`처음에는 ${ot(e.ans.color,"이라고/라고")} 했어요. 지금은 어떤가요?`:"지금은 무슨 색이라고 생각하나요?"}</h3><textarea class="note" maxlength="400" aria-label="지금 생각하는 오케스트라의 색" placeholder="예) 오케스트라는 흰색 같아요. 악기마다 색이 다른데 함께 울리면…"></textarea><p class="sub tip" hidden>따로 들으면 악기마다 제 빛깔이 있고, 함께 울리면 하나의 흰빛이 돼요. 그래서 한 가지로 답하기 어려운 질문이에요.</p><h3>가장 마음에 남은 음색은?</h3><div class="crowd">${je.filter(Ze).map(I=>Pr(I,t.pick===I,e.heard[I])).join("")}</div><h3>그 소리를 말로 나타내면?</h3><div class="opts wd"></div><div class="row"><button type="button" class="go send">선생님께 보내기</button></div></div><div class="talk" hidden><p class="q">수업을 시작할 때 고른 색을 떠올려 보세요. 지금은 무슨 색이라고 말하고 싶나요?</p><p>까닭을 짝에게 말해 보세요. 태블릿에서 나의 오케스트라를 열고 써도 좋아요.</p><p class="end" hidden>따로 들으면 악기마다 제 빛깔이 있고, 함께 울리면 하나의 흰빛이 돼요. 그래서 한 가지로 답하기 어려운 질문이에요.</p></div><p class="fb" aria-live="polite"></p><div class="wl"><p class="q">귀로 알아본 악기 ${s}가지가 함께 울려요</p><p class="sub">손가락으로 악기를 비춰 보세요. 비춘 악기의 소리가 커져요.</p><div class="mix4">${bn.filter(I=>n.some(B=>ke(B)===I)).map(I=>`<button type="button" class="opt" data-f="${I}" aria-pressed="false">${Et(I)}</button>`).join("")}</div></div>`);let c=0,h=!1,f=0,u=0,d="",p=!1,x=!1,g="",m={};i.fit=()=>{f?_c(i,{az:-16,el:11,dist:11.6,tgt:[.2,1.05,-2.6]}):i.wide({el:14})},i.fit();let v=i.el,_=ie(".wd",v),M=ie(".note",v),S=ie(".fb",v),y=ie(".send",v),b=()=>(t.why.match(/[가-힣]/g)||[]).length>=6;M.value=t.why;let w=()=>{let I=t.pick?Dt[t.pick].tim:[],B=["맑은","어두운","날카로운","포근한","씩씩한","쓸쓸한"].filter(W=>!I.includes(W)).slice(0,4);_.innerHTML=[...I,...B].map(W=>`<button type="button" class="opt${t.words.includes(W)?" yes":""}" aria-pressed="${t.words.includes(W)}">${nt(W)}</button>`).join(""),De(".opt",_).forEach(W=>{W.onclick=()=>{let H=W.textContent;t.words=t.words.includes(H)?t.words.filter(j=>j!==H):[...t.words,H].slice(-4),Xe.save(),w(),O();let ne=De(".opt",_).find(j=>j.textContent===H);ne&&ne.focus()}})},C=I=>()=>{I.scrollIntoView({block:"center",behavior:Wt?"auto":"smooth"}),I===M&&M.focus({preventScroll:!0})},T=()=>e.sent&&e.sent.sig===JSON.stringify(Sc(i,2)),A=I=>{n.forEach(B=>{let W=f?I?I(B):1:.4;m[B]!==W&&(m[B]=W,i.S.swell("b",B,W,.3))}),i.map=f&&I?B=>{let W={};n.forEach(H=>{W[H]=m[H]>1?Math.min(1,Math.max(.42,(B[H]||0)*1.15)):0}),i.W.setLevels(W)}:null,o&&i.house(!f||x&&!I?1:0)},L=(I,B)=>{if(!o||!f)return;if(I==null){p=!1,g="",i.L.set([]),N(d);return}p=!0;let W=Math.max(120,Math.min(innerWidth,innerHeight)*.2),H={};n.forEach(j=>{H[j]=i.W.far(j,I,B)});let ne=n.filter(j=>H[j]<W).sort((j,U)=>H[j]-H[U]).slice(0,3);A(j=>ne.includes(j)?1.7:.1),ne.join()!==g&&(g=ne.join(),i.L.set(ne.map(j=>Hi(i,j))))},N=I=>{d=I||"",De(".mix4 .opt",v).forEach(B=>B.setAttribute("aria-pressed",B.dataset.f===d)),A(d?B=>ke(B)===d?1.5:.1:null)},k=I=>{f!==I&&(f=I,u=performance.now(),d=g="",p=!1,i.L.set([]),i.W.aim=I?L:null,v.classList.toggle("whole",!!I),i.lay(I?"stage":"side"),i.fit(),v.scrollTop=0,v.focus({preventScroll:!0}),N(""),O())};i.every(()=>{if(!f||Wt||p)return;let I=Math.min(1,(performance.now()-u)/42e3),B=I*I*(3-2*I),W=i.W.goal;W.az=(-16+38*B)*Math.PI/180,W.el=(11-3*B)*Math.PI/180,W.dist=(11.6-2.4*B)*(i.port?1.12:1)});let O=()=>{if(f){i.main(Gi()?"돌아가기":"내 생각 쓰기",()=>{k(0),!Gi()&&!b()&&C(M)()}),i.skip("멈추기",()=>z());return}i.skip("");let I=ie(".talk",v);if(I.hidden=!Gi()||!c,Gi()){ie(".end",I).hidden=c<2,i.where(""),s&&!h?(i.main("내 오케스트라 듣기",()=>D()),Y()):c<2?i.main(c?"함께 정리하기":"다 같이 이야기하기",()=>{c++,O(),i.lay(i.mode),I.scrollIntoView({block:"nearest"})}):i.main("");return}ie(".tip",v).hidden=!b();let B=s&&!e.seen.mineband?["내 오케스트라 듣기",()=>D()]:b()?t.pick?t.words.length?T()?["불 끈 무대 더 하기",()=>i.go(i.st-1)]:["선생님께 보내기",()=>y.click()]:["소리를 말로 나타내기",C(_)]:["마음에 남은 음색 고르기",C(ie(".crowd",v))]:["지금 생각 쓰기",C(M)];i.main(B[0],B[1]),Y(),i.where(e.sent?T()?"선생님께 보냈어요":"보낸 뒤에 달라진 것이 있어요. 다시 보낼 수 있어요.":"")},Y=()=>{let I=ie("#btDo").textContent.trim();[ie(".band1",v),y].forEach(B=>{B.hidden=B.textContent.trim()===I})},K=()=>{let I=ie(".band1",v);I.setAttribute("aria-pressed",o),I.textContent=o?"멈추기":"내 오케스트라 듣기"},z=()=>{o=!1,l++,i.map=null,i.S.stopAll(),k(0),K(),i.house(1)},D=async()=>{if(o)return z();o=!0,x=!1,K(),h=!0,e.seen.mineband=1,Xe.save(),i.fam("");for(let ne in m)delete m[ne];k(1),i.house(0);let I=i.gen,B=new Set,W=++l,H=[];for(let ne of n){if(!o||I!==i.gen||W!==l)return;try{await i.S.loop("b",ne,{g:Or(ne)*(s<5?1.8:1.1)})}catch{H.push(ne);continue}if(!o||I!==i.gen){I===i.gen&&i.S.stop("b",ne);return}i.S.swell("b",ne,m[ne]==null?1:m[ne],.05);let j=B.size;B.add(ke(ne)),B.size===4&&j<4&&df(i,()=>{x=!0,o&&(p||d?i.house(0):A(null))}),await ti(s>9?260:420)}!H.length||I!==i.gen||W!==l||(H.length===n.length?(z(),S.textContent="소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.",S.scrollIntoView({block:"nearest"})):i.where(`${H.map(Te).join(", ")} 소리는 불러오지 못해서 빼고 들려줘요`))};De(".who",v).forEach(I=>{I.onclick=()=>{let B=I.dataset.id;t.pick=B,t.words=t.words.filter(W=>Dt[B].tim.includes(W)),Xe.save(),De(".who",v).forEach(W=>{let H=W===I;W.classList.toggle("on",H),W.setAttribute("aria-pressed",H)}),i.fam(ke(B)),w(),o&&(o=!1,i.house(1)),K(),i.S.clip(B,0).catch(()=>{}),O()}}),M.oninput=()=>{t.why=M.value,Xe.save(),O()},ie(".band1",v).onclick=D,De(".mix4 .opt",v).forEach(I=>{I.onclick=()=>N(d===I.dataset.f?"":I.dataset.f)});let G=ie(".re",v);G&&(G.onclick=async()=>{o=!1,K(),i.S.stopAll(),i.house(1);let I=i.gen;for(let B of a){i.L.set([Hi(i,B)]);let W;try{W=await i.S.clip(B,1%Hn[B])}catch{I===i.gen&&(i.L.set([]),S.textContent="소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.",S.scrollIntoView({block:"nearest"}));return}if(!W||!await W.done||I!==i.gen)return}i.L.set([])}),y.onclick=()=>mf(i,2,y,S).then(I=>{I&&(O(),S.scrollIntoView({block:"nearest"}))}),i.S.max=40,i.S.low=i.W.tier<2,i.oncut=()=>{o&&z()},i.onboard=O,i.off.push(()=>{i.onboard=null,o=!1,i.W.aim=null,i.map=null,i.S.max=14,i.S.low=!1}),w(),O()}var Cm={wood:["긴 관 속의 공기를 떨리게 해서 소리 내요. 플루트와 피콜로는 구멍 모서리에 입김을 불고, 나머지는 얇은 갈대 <strong>리드</strong>를 떨리게 해요.","요즘 플루트는 대부분 금속이지만 옛날에는 나무로 만들었어요. 그래서 지금도 목관악기예요."],strings:["줄을 활로 문지르거나 손가락으로 뜯어 소리 내요. 네 형제는 생김새가 닮았지만 <strong>몸집이 클수록 낮은 소리</strong>가 나요.","하프는 활 없이 두 손으로 줄을 뜯어요."],brass:["마우스피스에 댄 <strong>입술을 떨어</strong> 관 속의 공기를 울려요. 관이 길어지면 소리가 낮아져요. 밸브와 슬라이드가 관의 길이를 바꿔요.","모두 진짜 크기 비율로 세워 두었어요."],perc:["치고, 흔들고, 맞부딪쳐 소리 내요. 팀파니와 실로폰은 <strong>음높이가 뚜렷</strong>하고, 나머지는 음높이를 딱 정하기 어려워요.","큰 단추를 따라 네 가지를 먼저 만나요. 나머지는 궁금한 것을 눌러 봐요."]},Ay={...Ct,perc:["timpani","snare","cymbals","xylophone"]},gf={clarinet:"oboe",viola:"violin",trombone:"horn"},wc=(i,e)=>i.port&&e.length>6;function Lm(i){return e=>{let t=Ct[i],n=Ay[i],s=e.D.met,r=0,a=null,o=()=>{a&&a(),a=null},l=()=>i==="perc"&&!e.D.ans.pitch?["음높이 듣고 나누기",()=>{r++,o(),e.cur=null,e.W.closeClose(),Cy(e)}]:["귀로 깨우기",()=>e.next()],c=()=>{Dr(e,t),e.cur||vc(e,t,{click:f,small:t.length>6,cls:u=>wc(e,t)&&s[u]?"met":"",mark:u=>s[u]?`<span class="${wc(e,t)?"sr":"mk"}">만났어요</span>`:""})},h=()=>{r++,o(),e.cur=null,e.reals(),e.S.stopAll(),e.W.closeClose(),e.house(1),e.fam(i),e.sheet(`<h1><span class="fam">${Et(i)}</span></h1><p>${Cm[i][0]}</p><p class="sub">${Cm[i][1]}</p>`),e.fit=c,c();let u=n.filter(d=>!s[d]);e.where(`만난 악기 ${t.filter(d=>s[d]).length} / ${t.length} · 이어폰을 끼고 각자 들어요`),u.length?(e.main(`${Te(u[0])} 만나기`,()=>f(u[0])),e.skip("귀로 깨우기로",()=>e.next())):(e.main(...l()),e.skip("")),e.tap=d=>d&&t.includes(d)&&f(d)},f=u=>{let d=++r;o(),Py(e,u,{ids:t,path:n,out:l,back:h,enter:f,live:()=>d===r,bye:p=>{a=p}})};e.off.push(()=>{e.cur=null,r++,o()}),h()}}var Pm={timpani:0,bassdrum:1,xylophone:0,snare:1};function Cy(i){let e=i.D,t=Object.keys(Pm),n=new Set,s=new Set;i.reals(),i.S.stopAll(),i.house(1),i.fam("perc"),i.map=null,i.where(""),i.sheet(`<h1>따라 부를 수 있는 소리</h1><p>들은 소리를 “음~” 하고 따라 불러 보세요. 따라 부를 수 있으면 <strong>음높이가 또렷한</strong> 악기예요. 음높이가 또렷한가요?</p><div class="sort">${t.map(u=>`<div class="so" data-i="${u}" role="group" aria-label="${Te(u)}"><button type="button" class="tx pl">${Te(u)}</button><button type="button" class="opt" data-v="0" aria-pressed="false" disabled>또렷해요</button><button type="button" class="opt" data-v="1" aria-pressed="false" disabled>아니에요</button></div>`).join("")}</div><p class="fb" aria-live="polite"></p>`);let r=i.el,a=ie(".fb",r),o=u=>ie(`.so[data-i="${u}"]`,r),l=()=>vc(i,t,{click:f}),c=u=>(i.port||i.short)&&u.scrollIntoView({block:"nearest",behavior:Wt?"auto":"smooth"});i.fit=()=>{Dr(i,t),l()};let h=()=>{let u=t.find(d=>!n.has(d));s.size===t.length?(e.ans.pitch=1,Xe.save(),a.innerHTML="<strong>음높이가 또렷한 타악기는 가락도 연주할 수 있어요.</strong> 팀파니와 실로폰이 그래요. 큰북과 작은북은 리듬을 맡아요.",i.main("귀로 깨우기",()=>i.next()),i.skip(""),i.later(60,()=>c(a))):(i.main(u?`${Te(u)} 듣기`:"다시 듣기",()=>f(u||t.find(d=>!s.has(d)))),i.skip("넘어가기",()=>i.next())),i.lay(i.mode)},f=async u=>{let d=i.gen;c(o(u)),De(".lb").forEach(p=>p.classList.toggle("on",p.dataset.k===u));try{let p=await i.S.clip(u,0);if(d!==i.gen||!p)return}catch{if(d!==i.gen)return;a.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요."}n.has(u)||(n.add(u),e.heard[u]=1,Xe.save(),De(".opt",o(u)).forEach(p=>{p.disabled=!1}),h())};t.forEach(u=>{ie(".pl",o(u)).onclick=()=>f(u),De(".opt",o(u)).forEach(d=>{d.onclick=()=>{if(s.has(u))return;let p=+d.dataset.v===Pm[u];d.classList.add(p?"yes":"nope"),d.setAttribute("aria-pressed",p),p?(s.add(u),De(".opt",o(u)).forEach(x=>{x.disabled=!0}),a.textContent=`맞아요. ${ot(Te(u),"은/는")} ${Cs[u]}`):(d.disabled=!0,a.textContent="한 번 더 듣고 낮게 “음~” 하고 따라 불러 보세요.",f(u)),h()}})}),i.tap=u=>u&&t.includes(u)&&f(u),i.fit(),h()}var bf=new Set(["violin","viola","cello","flute","oboe","bassoon","horn","trumpet","trombone"]),Im="손가락으로 밀면 돌아가고, 두 손가락을 벌리면 가까이 보여요";function Py(i,e,{ids:t,path:n,out:s,back:r,enter:a,live:o,bye:l}){let c=Dt[e],h=ke(e),f=rt[e],u=i.W,d=i.D,p=h==="wood"||h==="brass",x=c.mix&&Ze(c.mix[0])?c.mix[0]:null,g=xm[e];i.S.stopAll(),i.S.unlock(),i.cur=e,i.fam(h),i.L.set([]),i.house(1),je.forEach(I=>u.setShow(I,I===e?1:0)),i.reals(),i.later(420,()=>{o()&&u.setReal(e,1)});let m=null,v=0,_,M=Rt[e]&&Vn.includes(e)?"같은 가락 듣기":"소리 듣기",S='<button type="button" class="bt real" aria-pressed="false">진짜 연주 듣기</button>',y=Rt[e]&&bf.has(e);i.sheet(`<h1>${Te(e)}<span class="en" lang="en">${f.en}</span></h1><p>${c.how}</p><div class="row">${Rt[e]&&bf.has(e)?S:""}<button type="button" class="bt hear" aria-pressed="false" ${Ze(e)?"":"disabled"}>${Ze(e)?M:"소리 준비 중"}</button>${Rt[e]&&!bf.has(e)?S:""}<button type="button" class="tx path" aria-pressed="false" hidden></button><button type="button" class="tx move" aria-pressed="false" hidden>움직여 보기</button></div>${Rt[e]?`<p class="sub">진짜 연주: ${nt(Rt[e].t)}${Rt[e].look>"1"?`. ${nt(Rt[e].look)}`:""}</p>`:""}<p class="tim" aria-label="음색">${c.tim.map(I=>`<span>${nt(I)}</span>`).join("")}</p><p class="rl"><b>오케스트라에서는</b> ${nt(c.role)}</p>${x?`<h3>${ot(Te(x),"과/와")} 헷갈린다면</h3><p>${nt(c.mix[1])}</p><div class="row ab"><button type="button" class="bt" data-ab="${e}" aria-pressed="false">${Te(e)}</button><button type="button" class="bt" data-ab="${x}" aria-pressed="false">${Te(x)}</button><button type="button" class="tx both">번갈아 듣기</button></div>`:""}${g?`<details class="more vid"><summary>연주하는 모습 보기</summary><div class="tube"></div><p class="sub">${g[4]?nt(g[4])+" · ":""}${nt(g[3])}</p></details>`:""}<details class="more"><summary>더 알아보기</summary>${c.br?`<h3>브리튼은 이렇게 썼어요</h3><p>${nt(c.br[1])}</p>`:""}${c.fact?`<h3>알고 있었나요</h3><p>${nt(c.fact)}</p>`:""}<h3>연주하는 법</h3><ul class="parts">${c.tech.map(I=>`<li><b>${nt(I[0])}</b> ${nt(I[1])}</li>`).join("")}</ul><h3>재료</h3><p>${nt(c.mat)}</p></details>`),i.fit=()=>{u.close&&u.close.ready&&u.frameClose({fx:i.fx,fy:i.fy*(i.port&&rt[e].f==="wood"?.8:1)})},i.tap=null;let b=i.el,w=()=>{De(".hear,.ab .bt",b).forEach(B=>{let W=B.dataset.ab||e,H=i.S.has(Ps(W),W);B.setAttribute("aria-pressed",H),B.classList.contains("hear")&&(B.textContent=H?"멈추기":M)});let I=ie(".real",b);if(I){let B=i.S.has("r",e);I.setAttribute("aria-pressed",B),I.textContent=B?"멈추기":"진짜 연주 듣기"}},C=n[n.indexOf(e)+1]||n.find(I=>!d.met[I]&&I!==e),T=x&&gf[e]&&d.met[gf[e]]&&!d.ans["ab"+e]?gf[e]:null,A=()=>{if(o()){if(!d.met[e]&&!ei(i)&&Ze(e)){let I=i.S.has(Ps(e),e)||i.S.has("r",e);i.main(I?"듣는 중이에요":"소리 듣기",I?null:()=>y?k():N(e),!I);return}if(T&&!d.ans["ab"+e])return i.main(`${ot(Te(T),"과/와")} 번갈아 듣기`,O);C&&!(d.met[C]&&n.every(I=>d.met[I]))?i.main(`다음: ${Te(C)}`,()=>a(C)):i.main(...s())}},L=I=>{d.heard[I]=1,I===e&&!d.met[e]&&(clearTimeout(_),_=setTimeout(()=>{o()&&(i.S.has(Ps(e),e)||i.S.has("r",e))&&(d.met[e]=1,Xe.save(),A())},2600)),Xe.save(),A()},N=async(I,B)=>{B||(v=0);let W=Ps(I);if(i.S.has(W,I)){i.S.stop(W,I),w(),A();return}m&&m.pause();try{let H=await i.S.loop(W,I,{only:!0});if(!o()){H&&i.S.stop(W,I);return}H&&L(I)}catch{o()&&(i.where("소리를 불러오지 못했어요. 다시 눌러 주세요."),d.met[e]=1,A())}w()},k=async()=>{if(v=0,i.S.has("r",e)){i.S.stop("r",e),w(),A();return}m&&m.pause();try{let I=await i.S.clip(e,"",{kind:"r"});if(!o()){I&&i.S.stopAll();return}I&&(i.where(`연주: ${Rt[e].by}`),L(e),y&&I.done.then(B=>{B&&o()&&!document.hidden&&!v&&!(m&&m.f&&!m.paused)&&![...i.S.v.values()].some(W=>!W.dead)&&(i.where("이번에는 모든 악기가 똑같이 연주하는 가락이에요"),N(e))}))}catch{o()&&(i.where("소리를 불러오지 못했어요. 다시 눌러 주세요."),y&&(d.met[e]=1,A()))}w()},O=async()=>{let I=v=Math.random();d.ans["ab"+e]=1,Xe.save();for(let B=0;B<4&&o()&&v===I;B++){let W=B%2?x:e;try{if(!await i.S.loop(Ps(W),W,{only:!0})||!o()||v!==I)break}catch{break}L(W),w(),i.where(`지금은 ${Te(W)}`),await new Promise(H=>setTimeout(H,5160))}o()&&v===I&&(i.S.stopAll(),i.where(""),w()),A()};Ze(e)?ie(".hear",b).onclick=()=>N(e):(d.met[e]=1,Xe.save()),De(".ab .bt",b).forEach(I=>{I.onclick=()=>N(I.dataset.ab)}),x&&(ie(".both",b).onclick=O);let Y=ie(".real",b);Y&&(Y.onclick=()=>k());let K=()=>{o()&&(w(),A())};i.on(i.S,"change",K),l(()=>{clearTimeout(_),v=0,m&&(m.kill(),i.tube=m=null),i.S.removeEventListener("change",K)}),i.oncut=()=>{v=0};let z=ie(".vid",b);z&&(z.ontoggle=()=>{z.open&&!m?(v=0,i.S.stopAll(),i.tube=m=new Ar(ie(".tube",z),{id:g[0],start:g[1],end:g[2],title:`${Te(e)} 연주`})):!z.open&&m&&(m.kill(),i.tube=m=null)}),i.map=I=>{let B={};B[e]=I[e]||0,u.setLevels(B),x&&I[x]>.02?u.setGhost(I[x],x,u.items[e]&&u.items[e].line?u.items[e].line.x:0,1.2):u.setGhost(0)};let D=0,G=()=>{D||!Ze(e)||!o()||(D=1,!i.S.has(Ps(e),e)&&!i.S.has("r",e)&&!(m&&m.f)&&(y?k():N(e)))};i.soon(900,G),u.openClose(e).then(I=>{if(!I||!o())return;u.flat||i.where(Im),i.fit(),G();let B=u.meta[e].air.length&&p,W=ie(".path",b),H=u.meta[e].hs,ne=B?"소리 나는 길 ":"떨리는 곳 ";if(W.hidden=!1,W.textContent=ne+"보기",W.onclick=()=>{let j=W.getAttribute("aria-pressed")!=="true";W.setAttribute("aria-pressed",j),W.textContent=ne+(j?"끄기":"보기"),B&&u.airPath(j),u.showVib(j),i.where(j?`먼저 떨리는 곳: ${c.first}`:"")},u.movable().length){let j=ie(".move",b);j.hidden=!1,j.onclick=()=>{let U=j.getAttribute("aria-pressed")!=="true";j.setAttribute("aria-pressed",U),j.textContent=U?"그만 움직이기":"움직여 보기",u.demoAll=U,u.dirty=2,i.where(U&&h==="strings"&&e!=="harp"?"활이 줄을 문질러요. 줄이 떨리면 나무 몸통이 소리를 키워요.":"")}}i.L.set(c.parts.map(j=>[...j,Array.isArray(j[3])?j[3]:H[j[3]]]).filter(j=>j[4]).map(j=>({key:j[0],cls:"pt",hw:40,at:()=>u.arrived===!1?null:u.hot(j[4]),dy:"calc(-100% - 26px)",html:`<span>${nt(j[1])}</span>`,click:()=>{De(".lb.pt").forEach(U=>U.classList.toggle("on",U.dataset.k===j[0])),i.caption(`${j[1]}: ${j[2]}`)}})))}).catch(()=>{o()&&(i.where("모형을 불러오지 못했어요. 글과 소리로 만나 보세요."),G())}),i.where(u.flat?"부위 이름을 누르면 하는 일을 알 수 있어요":u.closeReady&&u.closeReady(e)?Im:`${ot(Te(e),"을/를")} 가까이 가져오는 중이에요`),i.say(`${Te(e)}. ${c.how}`),b.focus({preventScroll:!0}),A(),i.skip(innerWidth<=480?"모두 보기":`${Et(h)} 모두 보기`,r)}function Dm(i){return e=>{let t=e.W,n=W=>!!(t.failed&&t.failed.has(W)),s=Ct[i].filter(W=>!n(W)),r=Ct[i].filter(n),a=s.filter(Ze),o=e.D,l=i==="perc"?5:a.length,c=null,h=0,f=!1,u=0,d=null,p=0,x=null,g=[],m=!1,v=null,_={},M=new Set;e.house(0),e.sheet(`<h1>귀로 깨우기</h1><p class="lead">불을 껐어요. ${t.flat?"흰빛":"흰 물결"}이 지금 소리예요. <strong>누구의 소리인지</strong> 악기를 눌러 주세요. 처음에 바로 알아맞히면 깨어나요.</p>${Gi()?`<p class="lead"><strong>태블릿에서</strong> ${Et(i)} › 귀로 깨우기를 열고 깨워 보세요.</p>`:""}<div class="row"><button type="button" class="bt again">다시 듣기</button><button type="button" class="tx other">다른 가락으로 듣기</button>${e.T?'<button type="button" class="tx key">정답 보기</button>':""}</div><p class="fb" aria-live="polite"></p><div class="row cmp" hidden></div><div class="duel" hidden></div>`);let S=e.el,y=ie(".fb",S),b=ie(".cmp",S),w=ie(".duel",S),C=()=>a.filter(W=>!o.awake[W]),T=()=>a.length-C().length,A=s.length>6,L=()=>vc(e,e.near&&v?[v]:s,{small:A,click:B,cls:W=>wc(e,s)&&o.awake[W]?"met":"",mark:W=>o.awake[W]?`<span class="${wc(e,s)?"sr":"mk"}">깨어남</span>`:Ze(W)?"":'<span class="mk">준비 중</span>'});e.frame=()=>Dr(e,s,4),e.fit=()=>{e.frame(),L()},e.map=W=>{let H={},ne=0;for(let j in W)j==="x"?ne=W[j]:rt[j]&&(H[j]=W[j]*(j===x?.08:1));v&&(H[v]=Math.max(H[v]||0,.5)),t.setLevels(H),t.setGhost(ne,c||"oboe",0,A?-3.4:-1.5)};let N=!1,k=()=>{let W=l-T();if(N||W<=0||ei(e))return e.next();N=!0,e.strip(i==="perc"?`${W}가지를 더 깨우면 목표에 닿아요.`:`아직 ${W}가지를 못 깨웠어요.`,[["계속 깨우기",()=>{}],["그냥 넘어가기",()=>e.next()]])},O=()=>{let W=T();if(e.where(`깨운 악기 ${W} / ${a.length}${c||f?"":" · 이어폰을 끼고 각자 들어요"}`),W>=l&&!c)e.main("무대에서 듣기",()=>e.next()),e.skip(W<a.length?"더 깨우기":"한 번 더 듣기",()=>G(!0));else{let ne=a.filter(j=>!o.heard[j]);!c&&!p&&ne.length>1?(e.main("먼저 한 바퀴 들어 보기",()=>z(ne)),e.skip("바로 시작하기",()=>G(!0))):(e.main(c?"다시 듣기":p?"다음 소리":"첫 소리 듣기",()=>G(!c)),e.skip("넘어가기",k))}ie(".again",S).disabled=ie(".other",S).disabled=!c},Y=()=>{v&&(v=null,t.setLevels({})),e.near&&(e.near=0,e.fit())},K=0,z=async W=>{let H=0,ne=e.gen,j=++K,U=()=>ne!==e.gen||j!==K;f=!0,e.main("듣는 중이에요",null,!1),e.skip("바로 시작하기",()=>{f=!1,e.S.stopAll(),G(!0)});for(let Q of W){if(U())return;y.innerHTML=`이 소리는 <b>${Wn(Q)}</b>.`,ja(e),e.fam(ke(Q)),De(".lb").forEach(ce=>ce.classList.toggle("on",ce.dataset.k===Q));try{let ce=await e.S.clip(Q,0);if(U())return;if(!ce){H=1;break}if(o.heard[Q]=1,!await ce.done){H=1;break}}catch{H=2;break}}if(!U()){if(f=!1,Xe.save(),e.fam(""),H){y.textContent=H>1?"소리를 불러오지 못했어요. 다시 눌러 주세요.":"",L(),O();return}y.textContent="이제 이름 없이 들려줄게요.",L(),p=Math.max(p,0),e.main("첫 소리 듣기",()=>G(!0)),e.skip("")}},D=()=>{let W=g.find(U=>U.at<=p&&U.id!==d);if(W)return g=g.filter(U=>U!==W),W.id;let H=C().filter(U=>U!==d&&!g.some(Q=>Q.id===U)),ne=a.filter(U=>o.awake[U]&&U!==d);if(ne.length&&(!H.length||C().length<=1&&Math.random()<.5||Math.random()<1/3))return cn(ne);if(H.length)return cn(H);let j=g.find(U=>U.id!==d);return j?(g=g.filter(U=>U!==j),j.id):cn(a.filter(U=>U!==d))||a[0]},G=async W=>{if(K++,!a.length)return;b.hidden=!0,x=null;let H=e.gen;W&&(Y(),e.reals(),e.house(0),c=D(),d=c,p++,_[c]=_[c]==null?bc(c):(_[c]+1)%Hn[c],h=_[c],u=0,M.clear(),y.textContent="",S.classList.add("play"),e.fam(""),w.hidden=!0,p===1&&De(".lead",S).forEach(ne=>{ne.hidden=!e.T&&!Gi()}),L(),ja(e)),f=!1,O();try{await e.S.clip(c,h,{key:"x"})}catch{H===e.gen&&(y.textContent="소리를 불러오지 못했어요. 다시 눌러 주세요.")}},I=(W,H,ne,j)=>{x=ne?null:W,e.S.clip(W,ne?H:xc(W,j,H),ne?{key:ne}:{}).catch(()=>{})},B=async W=>{if(f)return;if(!c){T()<l&&G(!0);return}if(!Ze(W)){y.textContent="이 악기 소리는 아직 준비 중이에요.";return}e.fam(ke(W));let H=e.gen,ne=ie(`.lb[data-k="${W}"]`);if(W!==c){u++;let de=M.has(W);if(M.add(W),u===1)rs(e,c,!1,W);else if(!de){let be=o.ear[c];be.with[W]=(be.with[W]||0)+1,Xe.save()}ne&&(ne.classList.remove("no"),ne.offsetWidth,ne.classList.add("no")),y.innerHTML=`${ot(Te(W),"은/는")} 아니에요. <strong>실마리:</strong> ${nt(Ir(W,c,h))}`,b.hidden=!1,b.innerHTML=`<button type="button" class="bt" data-c="q">맞혀야 할 소리</button><button type="button" class="bt" data-c="w">${Te(W)} 소리</button>`;let X=h,le=c;ie("[data-c=q]",b).onclick=()=>I(le,X,"x"),ie("[data-c=w]",b).onclick=()=>I(W,X,"",le),Lr(w,c,W),I(W,X,"",le),ja(e);return}f=!0;let j=e.cg,U=c,Q=o.awake[U],ce=u===0;c=null,b.hidden=!0,Lr(w,U,U),ce?(rs(e,U,!0),g=g.filter(de=>de.id!==U)):Q||g.push({id:U,at:p+2}),y.innerHTML=ce?Q?`여전히 잘 알아듣네요. <span class="fam">${Wn(U)}</span>.`:Xa(U):`맞아요, <span class="fam">${Wn(U)}</span>.${Q?"":" 조금 뒤에 한 번 더 들려줄게요."}`,ce&&(v=U,e.near=!Wt&&t.items[U]&&t.items[U].line?1:0),L();let Oe=ie(`.lb[data-k="${U}"]`);if(Oe&&Oe.classList.add("bang"),e.S.stopAll(.1),ce){let de=e.near&&t.items[U].line;if(t.setLevels({[U]:.5}),de&&(t.frameBox(Math.max(de.w*2.4,.7),Math.max(de.h*1.5,.6),[de.x,de.y==null?de.h*.5:de.y,de.z],{fx:e.fx,fy:e.fy,el:9}),s.forEach(X=>t.setShow(X,X===U?1:0))),await new Promise(X=>setTimeout(X,Wt?200:1e3)),H!==e.gen||c)return}O(),ie("#btDo").focus({preventScroll:!0}),j===e.cg&&!document.hidden&&e.S.clip(U,h).catch(()=>{}),!C().length&&!m&&(m=!0,e.later(2600,()=>{H!==e.gen||c||(Y(),e.house(1),y.innerHTML=`<strong>${ot(Et(i),"이/가")} 모두 깨어났어요.</strong>`)})),e.later(500,()=>{c||(f=!1)}),ja(e)};ie(".again",S).onclick=()=>c&&G(!1),e.T&&(ie(".key",S).onclick=()=>{y.textContent=c?`지금 소리는 ${Wn(c)}.`:"먼저 소리를 들려주세요."}),ie(".other",S).onclick=()=>{c&&(h=_[c]=(h+1)%Hn[c],G(!1))},e.near=0,e.fit(),e.tap=W=>W&&B(W),O(),r.length&&(y.textContent=`${ot(r.map(Te).join(", "),"은/는")} 그림을 불러오지 못해서 이번에는 빼고 해요.`),e.off.push(()=>{e.near=0,e.frame=null})}}function Nm(i){let e=i.D,t=r=>{i.S.stopAll(),i.L.set([]),i.map=null,i.W.setGhost(0),i.fam("");let a=r.filter(h=>h.ok).length;r.length&&(e.ans.recall=`${a}/${r.length}`,Xe.save()),i.sheet(`<h1>1차시를<br>마쳤어요</h1><p>${r.length?`다섯 소리 가운데 <strong>${a}가지</strong>를 바로 알아들었어요. `:""}${xn.some(h=>e.awake[h])?`오늘 귀로 깨운 악기는 <strong>${xn.filter(h=>e.awake[h]).length}가지</strong>예요.`:"귀로 깨우기는 언제든 차례에서 다시 할 수 있어요."}</p>${_i(e,xn).length?`<p class="sub">다시 들으면 좋은 악기: ${_i(e,xn).map(Te).join(", ")}</p>`:""}<button type="button" class="send" hidden>선생님께 보내기</button><p class="fb" aria-live="polite"></p>`),i.where(""),i.wide({el:14}),i.house(1),i.reals();let o=ie(".send",i.el),l=ie(".fb",i.el),c=()=>{i.main("2차시로 가기",()=>i.next()),i.skip(""),i.where("")};o.onclick=()=>mf(i,1,o,l).then(h=>{h&&c()}),i.main("선생님께 보내기",()=>o.click()),i.skip("2차시로 가기",()=>i.next()),i.T||e.sent1&&e.sent1.sig===JSON.stringify(Sc(i,1))?c():e.sent1&&i.where("보낸 뒤에 달라진 것이 있어요. 다시 보낼 수 있어요.")},n=_i(e,xn),s=[...n,...Bt(xn.filter(r=>!n.includes(r)&&e.met[r])),...Bt(xn.filter(r=>!n.includes(r)&&!e.met[r]))].filter(Ze).slice(0,5);Is(i,{h:"오늘 깨운 소리,<br>아직 기억하나요?",p:"<p>다섯 소리를 다시 들어요. 보기 넷 가운데 하나를 골라요.</p>",ids:Bt(s),opts:r=>Ka(r,xn),judge:!0,saved:2,pick:(r,a,o)=>rs(i,r,o,a),end:t}),i.skip("바로 보내기로",()=>t([],{}))}function Fm(i){let e=i.D,t=_i(e,xn),n=Bt([...t,...Bt(xn.filter(s=>!t.includes(s)))].filter(Ze).slice(0,3));Is(i,{h:"지난 소리부터<br>깨워 볼까요?",p:"<p>목관악기와 현악기 가운데 셋을 들려줄게요. 몸풀기예요.</p>",ids:n,opts:s=>Ka(s,xn),judge:!0,saved:3,pick:(s,r,a)=>rs(i,s,a,r),end:(s,{say:r})=>{i.house(1),i.wide(),r(`몸풀기 끝. ${s.length}가지 가운데 <strong>${s.filter(a=>a.ok).length}가지</strong>를 바로 알아들었어요.`),i.main("금관악기 만나기",()=>i.next()),i.skip("")}}),i.skip("바로 금관악기로",()=>i.next())}var Iy=i=>e=>{let t=Ct[i].filter(Ze),n=t.filter(s=>e.D.awake[s]).length;return n?`${n} / ${t.length} 깨어남`:""},Tc=(i,e,t,n)=>({id:i,name:Et(i),f:i,lesson:e,names:[...t?[t[0]]:[],"만나기","귀로 깨우기","브리튼의 무대",...n?[n[0]]:[]],steps:[...t?[t[1]]:[],Lm(i),Dm(i),Mc(i),...n?[n[1]]:[]],done:Iy(i)}),Mi=[{id:"open",name:"문 열기",lesson:1,names:["시작","무슨 색일까","처음 귀"],steps:[fm,dm,pm]},{id:"theme",name:"가락과 음색",lesson:1,names:["이어받기","견줘 듣기","브리튼의 무대"],steps:[mm,gm,Mc("theme")],done:i=>i.D.ans.timbre?"음색을 알아요":""},Tc("wood",1),Tc("strings",1,null,["1차시 마무리",Nm]),Tc("brass",2,["지난 소리",Fm]),Tc("perc",2),{id:"fugue",name:"다시 흰빛으로",lesson:2,names:["하나씩 부르기","브리튼의 푸가"],steps:[wm,Mc("fugue")],done:i=>i.D.seen.white?"흰빛을 만들었어요":""},{id:"dark",name:"불 끈 무대",lesson:2,names:["귀 연습"],steps:[Tm],done:i=>i.D.prac.n?`${i.D.prac.ok} / ${i.D.prac.n} 맞힘`:""},{id:"mine",name:"나의 오케스트라",lesson:2,names:["지금 귀","무슨 색일까"],steps:[Rm,Am],done:i=>i.D.sent?"보냈어요":""}];var Ly=!!(window.Classroom&&window.Classroom.teacher),Rc=new URLSearchParams(location.search),Ec=document.documentElement,Um=350,xf=class{constructor(){this.D=Xe.load(),this.T=Ly,this.S=new dc("assets/"),this.off=[],this.lv={},this.el=ie("#sheet"),this.st=0,this.step=0,this.gen=0,this.lw=[],this.sq=[];try{let e=sessionStorage;e.orchestra_gl==="starting"&&(e.orchestra_crash=+(e.orchestra_crash||0)+1),Rc.has("tier")||(this.crash=+(e.orchestra_crash||0)),e.orchestra_gl="starting",addEventListener("pagehide",()=>{e.orchestra_gl==="starting"&&(e.orchestra_gl="left")})}catch{}this.W=new fc(ie("#gl"),"assets/",this.crash||0),this.S.lite=this.W.tier===0,this.W.setWaves(Er),this.L=new pc(ie("#labels"),this.W),this.L.onset=()=>this.tint(),Xe.on=()=>this.tint(),this.W.setHouse(0),this.W.house=0,this.skin(!0),this.bind(),this.pump()}house(e){this.W.setHouse(e)}skin(e){this.dk!==e&&(this.dk=e,document.body.dataset.house=e?"dark":"light",ie("meta[name=theme-color]").content=e?"#0b0d14":"#e7eaef")}fam(e){document.body.dataset.f=e||""}get short(){return!this.port&&innerHeight<=560}get port(){let e=innerWidth/innerHeight;return e<=1||innerWidth<=760&&e<=1.25}get board(){return Ec.hasAttribute("data-board")}lay(e="side"){this.mode=e,document.body.dataset.lay=e;let t=innerWidth,n=innerHeight,s=1,r=1,a=0,o=0;if(e!=="none")if(this.port){this.hh=ie("#hud").offsetHeight||76;let c=Math.min(n*(e==="film"?.66:.45),this.el.scrollHeight||n*.4)+this.hh+6;document.body.style.setProperty("--sh",`${Math.round(c)}px`),r=Math.max(.26,1-(c+58)/n),o=(c-58)/n,s=.92}else if(e==="stage")s=.94,r=.62,o=this.short?-.2:-.13;else if(e==="low")s=.92,r=.56,a=.06,o=.3;else{let c=this.el.getBoundingClientRect(),h=(c.right||t*.4)+12;s=1-h/t,a=h/t,r=.76,this.short?(r=Math.max(.42,1-168/n),o=44/n):this.board&&(r=Math.min(.76,1-270/n),o=.04)}else s=.92,r=.7;this.fx=s*.94,this.fy=r*.9,this.W.setOffset(a,o);let l=!this.port&&!["none","low","stage"].includes(e);return document.body.toggleAttribute("data-glv",this.W.setVeil(l)&&l),this}sheet(e,{mode:t="side",keep:n}={}){let s=document.activeElement,r=s!==this.el&&this.el.contains(s);return this.el.className=t==="film"?"film":"",this.el.innerHTML=e,n||(this.el.scrollTop=0,this.el.offsetWidth,this.el.classList.add("in")),r&&this.el.focus({preventScroll:!0}),this.tint(),this.lay(e?t:"none"),this.el}tint(){this.tt||(this.tt=requestAnimationFrame(()=>{this.tt=0;let e=this.D.heard;De(".who,.lb").forEach(t=>t.classList.toggle("heard",!!e[t.dataset.id||t.dataset.k]))}))}say(e){if(!e)return;this.sq.push(String(e));let t=ie("#live");t.textContent="",clearTimeout(this.sk),this.sk=setTimeout(()=>{t.textContent=this.sq.splice(0).join(" ")},60)}put(e,t){let n=ie("#where");n.setAttribute("aria-live",t?"polite":"off"),n.textContent!==e&&(n.textContent=e)}where(e){this.wt=e||"",this.put(this.wt,!0)}caption(e){this.wt=e||"",this.put(this.wt,!1),this.say(e)}btn(e,t,n=!0){let s=ie(e),r=document.activeElement===s,a=e+"At";s.textContent!==(t||"")&&(this[a]=performance.now()),s.hidden=!t,s.textContent=t||"",s.disabled=!n,r&&(!t||!n)&&this.el.focus({preventScroll:!0})}hit(e,t){ie(e).onclick=n=>{if(performance.now()-(this[e+"At"]||0)<=Um)return;let s=n.detail===0&&document.activeElement===ie(e),r=s&&new Set(De(".opt",this.el));t(),s&&this.later(160,()=>{if(document.activeElement!==ie(e))return;let a=De(".opt",this.el).find(o=>!r.has(o)&&!o.disabled&&o.offsetParent);a&&a.focus({preventScroll:!0})})}}main(e,t,n=!0){this.btn("#btDo",e,n),this.doFn=t}skip(e,t){this.btn("#btSkip",e),this.skFn=t}strip(e,t=[]){let n=ie("#strip"),s=n.contains(document.activeElement);if(n.textContent="",this.sq0=!1,e){let r=document.createElement("p");r.textContent=e,n.append(r),t.slice(0,2).forEach(([a,o])=>{let l=document.createElement("button");l.type="button",l.className="tx",l.textContent=a,l.onclick=()=>{this.strip(),o&&o()},n.append(l)})}if(document.body.style.setProperty("--strip",`${e?n.offsetHeight:0}px`),s&&!e){let r=ie("#btDo");(r.hidden||r.disabled?this.el:r).focus({preventScroll:!0})}return n}hush(){!this.S.muted||this.okq||ie("#strip").childElementCount||!(this.tb||[...this.S.v.values()].some(e=>!e.dead))||(this.strip("소리가 꺼져 있어요.",[["소리 켜기",()=>this.mute(!1)],["끈 채로 하기",()=>{this.okq=!0}]]),this.sq0=!0)}mute(e){this.S.mute(e),this.okq=!1,this.tb&&this.tb.mute(e);let t=ie("#btMute");t.textContent=e?"소리 켜기":"소리 끄기",t.classList.toggle("on",e),!e&&this.sq0&&this.strip(),e&&this.hush()}get tube(){return this.tb}set tube(e){this.tb=e,e&&this.S.muted&&(e.m=!0,this.later(400,()=>this.hush()))}soon(e,t){let n=this.cg;return this.later(e,()=>{n===this.cg&&!document.hidden&&t()})}later(e,t){let n=setTimeout(t,e);return this.off.push(()=>clearTimeout(n)),n}on(e,t,n,s){e.addEventListener(t,n,s),this.off.push(()=>e.removeEventListener(t,n,s))}every(e){this.tick=e}count(e){return Mi[e].steps.length}name(e){return Mi[e].name}part(e,t){let n=Mi[e].names;return n&&this.count(e)>1&&n[t]||""}leave(){this.gen++,this.oncut=null,this.off.splice(0).forEach(e=>{try{e()}catch(t){console.warn(t)}}),this.tick=null,this.map=null,this.W.only=null,this.W.setGhost(0),this.S.stopAll(),this.W.closeClose(),this.L.set([]),this.W.setLevels({}),this.lv={},this.skip(),this.strip()}go(e,t=0,{silent:n}={}){e=Math.max(0,Math.min(Mi.length-1,e)),this.leave(),this.reals();let s=ie("#boot");s&&s.remove(),(e||t)&&(this.back=null),this.st=e,this.step=Math.max(0,Math.min(this.count(e)-1,t));let r=Mi[e],a=this.part(e,this.step);this.back||(this.D.at=[this.st,this.step]),this.D.seen[r.id]=Math.max(this.D.seen[r.id]||0,this.step+1),Xe.save(),ie("#stNo").textContent=e+1,ie("#stName").innerHTML=`<span class="nm">${r.name}</span>${a?`<span class="sp">${a}</span>`:""}`,ie("#btPrev").hidden=!e&&!this.step,this["#btPrevAt"]=performance.now(),this.fam(r.f),this.where(""),this.main("");try{history.replaceState(null,"",`#${r.id}${this.step?"-"+(this.step+1):""}`)}catch{}if(this.lighter&&!n){location.reload();return}if(n||this.say(`${e+1}. ${r.name}${a?", "+a:""}.`),r.steps[this.step](this),!n){let o=!a&&ie("h1,h2",this.el),l=o?o.innerText.replace(/\s+/g," ").trim():"";l&&l!==r.name&&this.say(`${l}.`),this.el.focus({preventScroll:!0})}}next(){this.step+1<this.count(this.st)?this.go(this.st,this.step+1):this.go(this.st+1)}prev(){this.step?this.go(this.st,this.step-1):this.st&&this.go(this.st-1,this.count(this.st-1)-1)}cut(e){this.cg=(this.cg||0)+1,this.S.stopAll(.03),this.lv={},this.W.setLevels({}),this.W.setGhost(0),(e!=="audio"||document.hidden)&&this.tb&&this.tb.pause(),this.oncut&&this.oncut()}pump(){let e=t=>{if(requestAnimationFrame(e),!document.hidden){if(this.S.on&&(this.S.v.size||this.live))if(this.S.levels(this.lv),this.live=this.S.v.size>0,this.map)this.map(this.lv);else{let n={};for(let s in this.lv)if(rt[s]&&(n[s]=this.lv[s],this.lv[s]>.02)){let r=this.W.anchor(s);r&&this.S.place(s,(r.x/innerWidth-.5)*1.5,1)}this.W.setLevels(n)}this.W.liveWave&&!Wt&&this.ripple(t),this.tick&&this.tick()}};requestAnimationFrame(e)}ripple(e){if(e-(this.rt||0)<(this.S.lite?120:47))return;this.rt=e;let t=this.S.on?this.S.loud(this.S.lite?1:3):[];!t.length&&!this.lw.length||(t.forEach(n=>{let s=this.S.wave(n);s&&this.W.liveWave(n,s)}),this.lw.forEach(n=>{t.includes(n)||this.W.liveWave(n,null)}),this.lw=t)}reals(e){je.forEach(t=>this.W.setReal(t,this.D.awake[t]?1:0,e))}awake(e){this.D.awake[e]||(this.D.awake[e]=Date.now(),Xe.save()),this.W.setReal(e,1)}get nAwake(){return je.filter(e=>this.D.awake[e]).length}mark(e,t,n){let s=this.D.ear[e]=this.D.ear[e]||{ok:0,miss:0,with:{}};return t?s.ok++:(s.miss++,n&&rt[n]&&(s.with[n]=(s.with[n]||0)+1)),Xe.save(),t&&this.awake(e),s}get again(){return _i(this.D)}wide(e={}){this.W.seats(),this.W.frameBox(this.port?9.6:10.2,5,[0,.7,-2.7],{fx:this.fx*(this.port?1.06:1.12),fy:this.fy,el:(this.port,26),...e})}setBoard(e){let t=ie("#btBoard");Ec.toggleAttribute("data-board",e),t.classList.toggle("on",e),t.textContent=e?"수업 모드 끄기":"수업 모드",e&&Ec.requestFullscreen&&Ec.requestFullscreen().catch(()=>{}),!e&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),ie("#index").hidden||(this.index(!0),t.focus()),setTimeout(()=>{this.onboard&&this.onboard(),this.relay()},60)}bind(){this.hit("#btDo",()=>this.doFn&&this.doFn()),this.hit("#btSkip",()=>this.skFn&&this.skFn()),this.hit("#btPrev",()=>this.prev()),ie("#btMute").onclick=()=>{this.S.unlock(),this.mute(!this.S.muted)},ie("#btBoard").onclick=()=>this.setBoard(!this.board),ie("#btPrint").onclick=()=>window.print(),ie("#btQR").onclick=()=>window.QrDock&&window.QrDock.toggle(),ie("#btIndex").onclick=()=>this.index(!0);let e;addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>this.relay(),160)}),addEventListener("keydown",s=>{if(s.key!=="Escape")return;let r=ie("#qdPop");r&&!r.hidden||(ie("#index").hidden?ie("#strip").childElementCount?this.strip():this.cur&&this.skFn&&this.skFn():this.index(!1))},!0),document.addEventListener("classroom:away",()=>this.cut()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.cut()}),this.S.addEventListener("halt",()=>this.cut("audio")),this.S.addEventListener("change",()=>this.hush());let t=()=>{let s=this.S.ctx;s&&s.state!=="running"&&this.S.unlock()};["pointerup","touchend","keydown"].forEach(s=>addEventListener(s,t,{capture:!0,passive:!0})),document.addEventListener("classroom:switch",()=>{Xe.wipe(),this.D=Xe.d,this.back=null;try{history.replaceState(null,"",location.pathname+location.search)}catch{}}),this.W.addEventListener("house",s=>this.skin(!!s.detail)),this.W.addEventListener("drawn",()=>this.skin(this.W.house<.5)),this.W.addEventListener("tap",s=>this.tap&&this.tap(s.detail.id)),this.W.addEventListener("lost",()=>this.lost()),this.W.addEventListener("heavy",s=>this.heavy(s.detail)),this.W.addEventListener("back",()=>{clearTimeout(this.lt),this.told&&(this.told=!1,this.where(""))}),window.ResizeObserver&&new ResizeObserver(()=>this.bar()).observe(ie("#hud"));let n=()=>{let s=ie("body > .cr-chip");s&&ie(".ext").append(s)};n(),new MutationObserver(n).observe(document.body,{childList:!0}),addEventListener("beforeprint",()=>this.print())}bar(){let e=document.body.style,t=ie("#hud").offsetHeight;this.port&&Math.abs(t-(this.hh||t))>12&&(this.hh=t,clearTimeout(this.rb),this.rb=setTimeout(()=>this.relay(),30)),this.port?e.setProperty("--hud",`${t}px`):e.removeProperty("--hud")}relay(){this.bar(),this.lay(this.mode),this.L.fresh(),this.fit&&this.fit(),this.W.dirty=2}heavy(e){try{sessionStorage.orchestra_crash=this.W.tier>0&&!e?1:2}catch{return}let t=()=>location.reload();if(!this.st&&!this.step&&!this.S.on){[...document.querySelectorAll(".cr-card select, .cr-card input")].some(s=>s.value)&&window.Classroom&&window.Classroom.ready?window.Classroom.ready.then(t):t();return}this.lighter=!0,this.strip("화면이 느린가요? 가벼운 화면으로 바꿀 수 있어요.",[["가볍게 바꾸기",t]])}lost(){clearTimeout(this.lt),this.lt=setTimeout(()=>{if(document.hidden){this.lost();return}try{sessionStorage.orchestra_crash=+(sessionStorage.orchestra_crash||0)+1}catch{}this.told=!0,this.where("그림이 잠시 멈췄어요. 새로고침하면 이어서 할 수 있어요.")},3e3)}index(e,{back:t=!0}={}){let n=ie("#index"),s=ie("#btIndex"),r=ie(".ext");if(ie(".tools").append(r),["#stage","#labels","#top","#sheet","#strip","#hud","#title"].forEach(h=>{let f=ie(h);f&&(f.inert=e)}),s.setAttribute("aria-expanded",e),!e){n.hidden=!0,n.innerHTML="",t&&s.focus();return}let a=h=>{let f=je.filter(u=>["wood","strings"].includes(rt[u].f)===(h===1));return`${f.filter(u=>this.D.awake[u]).length} / ${f.length}`},o=Mi.some(h=>h.lesson)?[1,2]:[0],l=(h,f)=>{let u=f===this.st,d=this.count(f),p=h.done&&h.done(this)||(this.D.seen[h.id]?"봤어요":"");return`<li${h.f?` data-f="${h.f}"`:""}${u?' class="me"':""}><button type="button" class="ib" data-i="${f}"${u?' aria-current="step"':""}><b>${f+1}</b><span>${h.name}</span><i>${p}</i></button>${d>1&&h.names?`<div class="ik">${h.names.slice(0,d).map((x,g)=>`<button type="button" data-i="${f}" data-k="${g}"${u&&g===this.step?' aria-current="step"':""}>${x}</button>`).join("")}</div>`:""}</li>`};n.innerHTML=`<button type="button" class="x tx">닫기</button><div class="il">${o.map(h=>`<section>${h?`<h2>${h}차시 <small>깨운 악기 ${a(h)}</small></h2>`:""}<ol>${Mi.map((f,u)=>!h||(f.lesson||1)===h?l(f,u):"").join("")}</ol></section>`).join("")}</div><div class="it">${this.T||this.board?'<button type="button" class="in" aria-live="polite">다음 반 준비하기</button>':""}</div><details class="more cred"><summary>소리와 영상의 출처</summary>${vm.map(([h,f])=>`<p><b>${h}</b> ${f}</p>`).join("")}${Object.keys(Rt).length?`<p><b>진짜 연주</b> ${je.filter(h=>Rt[h]).map(h=>`${Te(h)}: ${nt(Rt[h].t)}, ${nt(Rt[h].by)} (${this.T||this.board?`<a href="${Rt[h].url}" target="_blank" rel="noopener">원본</a>, <a href="${Rt[h].lurl}" target="_blank" rel="noopener">${nt(Rt[h].lic)}</a>`:nt(Rt[h].lic)})`).join(" · ")}. 일부를 잘라 소리를 다듬었어요. CC BY-SA 녹음을 자른 소리 파일은 같은 조건으로 나눠요. 원본 주소는 ${this.T||this.board?'<a href="assets/a/CREDITS.txt" target="_blank" rel="noopener">출처 파일</a>':"출처 파일(assets/a/CREDITS.txt)"}에 모두 적어 두었어요.</p>`:""}</details>`,ie(".it",n).append(r),n.hidden=!1,n.scrollTop=0,ie(".x",n).onclick=()=>this.index(!1),De("li button",n).forEach(h=>{h.onclick=()=>{this.index(!1,{back:!1}),this.S.unlock(),this.go(+h.dataset.i,+(h.dataset.k||0))}});let c=ie(".in",n);if(c){let h=0;c.onclick=()=>{if(!h){c.textContent="한 번 더 누르면 기록을 지우고 모두 하얀 석고로 돌아가요",c.classList.add("sure"),h=performance.now(),setTimeout(()=>{c.isConnected&&h&&(h=0,c.classList.remove("sure"),c.textContent="다음 반 준비하기")},7e3);return}performance.now()-h<Um||(h=0,Xe.wipe(),this.D=Xe.d,this.back=null,this.reals(!0),this.index(!1,{back:!1}),this.go(0,0))}}ie(".x",n).focus()}print(){let e=this.D,t=!this.T&&window.Classroom&&window.Classroom.student,n=e.ear,s=a=>Object.entries(a.with).sort((o,l)=>l[1]-o[1])[0],r=this.again.map(a=>{let o=s(n[a]);return`${Te(a)}(${n[a].miss}번 틀림${o?`, ${ot(Te(o[0]),"으로/로")} 들음`:""})`});ie("#print").innerHTML=`<h1>오케스트라는 무슨 색일까</h1><p>브리튼 〈청소년을 위한 관현악 입문〉 · ${t?nt(t.num+" "+t.name):"학번 __________ 이름 __________"}</p><table><tr><th>악기군</th><th>소리만 듣고 알아맞힌 악기</th><th>아직 모르는 악기</th></tr>${Object.keys(ln).map(a=>`<tr><td>${ln[a].name}</td><td>${je.filter(o=>rt[o].f===a&&e.awake[o]).map(Te).join(", ")||"-"}</td><td>${je.filter(o=>rt[o].f===a&&!e.awake[o]).map(Te).join(", ")||"-"}</td></tr>`).join("")}</table><p><b>다시 들어야 할 악기</b> ${r.join(", ")||(Object.keys(n).length?"없어요":"아직 귀로 깨우기를 하지 않았어요")}</p><p><b>가장 마음에 남은 음색</b> ${nt(e.note.pick?Te(e.note.pick):"")} ${nt(e.note.words.join(", "))}</p><p><b>지금 생각하는 오케스트라의 색</b></p><p class="wr">${nt(e.note.why)}</p>`}progress(e){this.loaded=e,!this.st&&!this.step&&!ie("#btDo").hidden&&this.put(e<1?`악기를 자리에 놓는 중이에요 · ${Math.round(e*je.length)} / ${je.length}`:this.wt,!1),this.onload&&this.onload(e)}async start(){let e=location.hash.slice(1).split("?")[0].split("-"),t=Mi.findIndex(r=>r.id===e[0]),n=+e[1]-1||0;t<0&&(t=0,n=0),this.reals(!0);let s=this.D.at;this.back=!t&&!n&&(s[0]||s[1])&&Mi[s[0]]?s.slice():null,this.go(t,n,{silent:!0}),!t&&!n&&await this.S.preload(),this.progress(0);try{await this.W.loadStage(r=>this.progress(r))}catch(r){console.warn(r),this.progress(1),this.strip("악기 모형을 불러오지 못했어요. 인터넷을 확인해 주세요.",[["다시 불러오기",()=>location.reload()]]);return}this.ready=!0;try{sessionStorage.orchestra_gl="ok"}catch{}this.progress(1),this.fit&&this.fit(),this.W.dirty=3,!this.W.flat&&!Rc.has("tier")&&setTimeout(()=>{this.W.last=performance.now(),this.W.guard=!0},1e3),Rc.has("lab")&&(document.title="ready")}},Ac=window.A=new xf;document.body.classList.toggle("still",Wt);(window.Classroom&&window.Classroom.ready?Promise.race([window.Classroom.ready,new Promise(i=>{Rc.has("lab")&&i()})]):Promise.resolve()).then(()=>Ac.go(Ac.st,Ac.step,{silent:!0})).catch(()=>{});Ac.start();
