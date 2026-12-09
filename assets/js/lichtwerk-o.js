/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var Qp=0,wf=1,jp=2;var Tf=1,em=2,ss=3,Wi=0,Gn=1,Fn=2,Xi=0,Mr=1,er=2,Af=3,Rf=4,Ic=5,Ys=100,tm=101,nm=102,im=103,sm=104,rm=200,Lc=201,am=202,om=203,Ql=204,xa=205,lm=206,cm=207,um=208,hm=209,fm=210,dm=211,pm=212,mm=213,gm=214,Dc=0,Uc=1,Fc=2,br=3,Nc=4,Bc=5,Oc=6,zc=7,Cf=0,vm=1,xm=2,Ss=0,kc=1,Hc=2,Vc=3,Gc=4,_m=5,Wc=6,Aa=7;var Pf=300,Pr=301,Ir=302,Xc=303,qc=304,ko=306,jl=1e3,Zs=1001,ec=1002,jn=1003,ym=1004;var Ho=1005;var Mi=1006,Zc=1007;var tr=1008;var rs=1009,If=1010,Lf=1011,Ra=1012,Yc=1013,nr=1014,Ui=1015,li=1016,Kc=1017,$c=1018,Lr=1020,Df=35902,Uf=1021,Ff=1022,pi=1023,Nf=1024,Bf=1025,yr=1026,Sr=1027,Of=1028,Jc=1029,zf=1030,Qc=1031;var jc=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,eu=35840,tu=35841,nu=35842,iu=35843,su=36196,ru=37492,au=37496,ou=37808,lu=37809,cu=37810,uu=37811,hu=37812,fu=37813,du=37814,pu=37815,mu=37816,gu=37817,vu=37818,xu=37819,_u=37820,yu=37821,qo=36492,Mu=36494,bu=36495,kf=36283,Su=36284,Eu=36285,wu=36286;var fo=2300,tc=2301,Jl=2302,df=2400,pf=2401,mf=2402;var Mm=3200,bm=3201;var Sm=0,Em=1,Es="",Vn="srgb",Er="srgb-linear",po="linear",en="srgb";var _r=7680;var gf=519,wm=512,Tm=513,Am=514,Hf=515,Rm=516,Cm=517,Pm=518,Im=519,vf=35044,Fi=35048;var Vf="300 es",ns=2e3,mo=2001,ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kh=Math.PI/180,nc=180/Math.PI;function Ca(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function h0(i,e){return(i%e+e)%e}function Hh(i,e,t){return(1-t)*i+t*e}function so(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class i{constructor(e,t,n,s,r,a,o,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u)}set(e,t,n,s,r,a,o,c,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],f=n[4],d=n[7],h=n[2],m=n[5],_=n[8],S=s[0],v=s[3],p=s[6],I=s[1],A=s[4],w=s[7],z=s[2],D=s[5],F=s[8];return r[0]=a*S+o*I+c*z,r[3]=a*v+o*A+c*D,r[6]=a*p+o*w+c*F,r[1]=u*S+f*I+d*z,r[4]=u*v+f*A+d*D,r[7]=u*p+f*w+d*F,r[2]=h*S+m*I+_*z,r[5]=h*v+m*A+_*D,r[8]=h*p+m*w+_*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-n*r*f+n*o*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],d=f*a-o*u,h=o*c-f*r,m=u*r-a*c,_=t*d+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=d*S,e[1]=(s*u-f*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(f*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(n*c-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new Dt;function Gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lm(){let i=_a("canvas");return i.style.display="block",i}var bp={};function Dr(i){i in bp||(bp[i]=!0,console.warn(i))}function Dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Um(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Sp=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?po:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Sp,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:en,toXYZ:Sp,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var Xt=f0();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ia,ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ia===void 0&&(ia=_a("canvas")),ia.width=e.width,ia.height=e.height;let n=ia.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ia}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,ei=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zs,s=Zs,r=Mi,a=tr,o=pi,c=rs,u=i.DEFAULT_ANISOTROPY,f=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Ca(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jl:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jl:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Pf;ei.DEFAULT_ANISOTROPY=1;var nn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],f=c[4],d=c[8],h=c[1],m=c[5],_=c[9],S=c[2],v=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+S)<.1&&Math.abs(_+v)<.1&&Math.abs(u+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,w=(m+1)/2,z=(p+1)/2,D=(f+h)/4,F=(d+S)/4,G=(_+v)/4;return A>w&&A>z?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=F/n):w>z?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=D/s,r=G/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=F/r,s=G/r),this.set(n,s,r,t),this}let I=Math.sqrt((v-_)*(v-_)+(d-S)*(d-S)+(h-f)*(h-f));return Math.abs(I)<.001&&(I=1),this.x=(v-_)/I,this.y=(d-S)/I,this.z=(h-f)/I,this.w=Math.acos((u+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends ys{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ei(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],u=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],S=r[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=S;return}if(d!==S||c!==h||u!==m||f!==_){let v=1-o,p=c*h+u*m+f*_+d*S,I=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let z=Math.sqrt(A),D=Math.atan2(z,p*I);v=Math.sin(v*D)/z,o=Math.sin(o*D)/z}let w=o*I;if(c=c*v+h*w,u=u*v+m*w,f=f*v+_*w,d=d*v+S*w,v===1-o){let z=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=z,u*=z,f*=z,d*=z}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+f*d+c*m-u*h,e[t+1]=c*_+f*h+u*d-o*m,e[t+2]=u*_+f*m+o*h-c*d,e[t+3]=f*_-o*d-c*h-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),f=o(s/2),d=o(r/2),h=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=h*f*d+u*m*_,this._y=u*m*d-h*f*_,this._z=u*f*_+h*m*d,this._w=u*f*d-h*m*_;break;case"YXZ":this._x=h*f*d+u*m*_,this._y=u*m*d-h*f*_,this._z=u*f*_-h*m*d,this._w=u*f*d+h*m*_;break;case"ZXY":this._x=h*f*d-u*m*_,this._y=u*m*d+h*f*_,this._z=u*f*_+h*m*d,this._w=u*f*d-h*m*_;break;case"ZYX":this._x=h*f*d-u*m*_,this._y=u*m*d+h*f*_,this._z=u*f*_-h*m*d,this._w=u*f*d+h*m*_;break;case"YZX":this._x=h*f*d+u*m*_,this._y=u*m*d+h*f*_,this._z=u*f*_-h*m*d,this._w=u*f*d-h*m*_;break;case"XZY":this._x=h*f*d-u*m*_,this._y=u*m*d-h*f*_,this._z=u*f*_+h*m*d,this._w=u*f*d+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,f=t._w;return this._x=n*f+a*o+s*u-r*c,this._y=s*f+a*c+r*o-n*u,this._z=r*f+a*u+n*c-s*o,this._w=a*f-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),f=Math.atan2(u,o),d=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*u+a*d-o*f,this.y=n+c*f+o*u-r*d,this.z=s+c*d+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new O,wp=new Cn,Ks=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Al.subVectors(this.max,ro),sa.subVectors(e.a,ro),ra.subVectors(e.b,ro),aa.subVectors(e.c,ro),ks.subVectors(ra,sa),Hs.subVectors(aa,ra),mr.subVectors(sa,aa);let t=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-mr.z,mr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,mr.z,0,-mr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-mr.y,mr.x,0];return!Xh(t,sa,ra,aa,Al)||(t=[1,0,0,0,1,0,0,0,1],!Xh(t,sa,ra,aa,Al))?!1:(Rl.crossVectors(ks,Hs),t=[Rl.x,Rl.y,Rl.z],Xh(t,sa,ra,aa,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ps=[new O,new O,new O,new O,new O,new O,new O,new O],Hi=new O,Tl=new Ks,sa=new O,ra=new O,aa=new O,ks=new O,Hs=new O,mr=new O,ro=new O,Al=new O,Rl=new O,gr=new O;function Xh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gr.fromArray(i,r);let o=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),c=e.dot(gr),u=t.dot(gr),f=n.dot(gr);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}var m0=new Ks,ao=new O,qh=new O,$s=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(qh)),this.expandByPoint(ao.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ms=new O,Zh=new O,Cl=new O,Vs=new O,Yh=new O,Pl=new O,Kh=new O,wr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zh.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(Zh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=Vs.dot(this.direction),c=-Vs.dot(Cl),u=Vs.lengthSq(),f=Math.abs(1-a*a),d,h,m,_;if(f>0)if(d=a*c-o,h=a*o-c,_=r*f,d>=0)if(h>=-_)if(h<=_){let S=1/f;d*=S,h*=S,m=d*(d+a*h+2*o)+h*(a*d+h+2*c)+u}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+u):h<=_?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zh).addScaledVector(Cl,h),m}intersectSphere(e,t){ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){Yh.subVectors(t,e),Pl.subVectors(n,e),Kh.crossVectors(Yh,Pl);let a=this.direction.dot(Kh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vs.subVectors(this.origin,e);let c=o*this.direction.dot(Pl.crossVectors(Vs,Pl));if(c<0)return null;let u=o*this.direction.dot(Yh.cross(Vs));if(u<0||c+u>a)return null;let f=-o*Vs.dot(Kh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class i{constructor(e,t,n,s,r,a,o,c,u,f,d,h,m,_,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u,f,d,h,m,_,S,v)}set(e,t,n,s,r,a,o,c,u,f,d,h,m,_,S,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=u,p[6]=f,p[10]=d,p[14]=h,p[3]=m,p[7]=_,p[11]=S,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,m=a*d,_=o*f,S=o*d;t[0]=c*f,t[4]=-c*d,t[8]=u,t[1]=m+_*u,t[5]=h-S*u,t[9]=-o*c,t[2]=S-h*u,t[6]=_+m*u,t[10]=a*c}else if(e.order==="YXZ"){let h=c*f,m=c*d,_=u*f,S=u*d;t[0]=h+S*o,t[4]=_*o-m,t[8]=a*u,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=m*o-_,t[6]=S+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*f,m=c*d,_=u*f,S=u*d;t[0]=h-S*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*f,t[9]=S-h*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*f,m=a*d,_=o*f,S=o*d;t[0]=c*f,t[4]=_*u-m,t[8]=h*u+S,t[1]=c*d,t[5]=S*u+h,t[9]=m*u-_,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*u,_=o*c,S=o*u;t[0]=c*f,t[4]=S-h*d,t[8]=_*d+m,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=m*d+_,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*c,m=a*u,_=o*c,S=o*u;t[0]=c*f,t[4]=-d,t[8]=u*f,t[1]=h*d+S,t[5]=a*f,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*f,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,v0)}lookAt(e,t,n){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Gs.crossVectors(n,_i),Gs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Gs.crossVectors(n,_i)),Gs.normalize(),Il.crossVectors(_i,Gs),s[0]=Gs.x,s[4]=Il.x,s[8]=_i.x,s[1]=Gs.y,s[5]=Il.y,s[9]=_i.y,s[2]=Gs.z,s[6]=Il.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],f=n[1],d=n[5],h=n[9],m=n[13],_=n[2],S=n[6],v=n[10],p=n[14],I=n[3],A=n[7],w=n[11],z=n[15],D=s[0],F=s[4],G=s[8],R=s[12],b=s[1],L=s[5],oe=s[9],Z=s[13],Q=s[2],Y=s[6],te=s[10],he=s[14],j=s[3],Me=s[7],Ge=s[11],Je=s[15];return r[0]=a*D+o*b+c*Q+u*j,r[4]=a*F+o*L+c*Y+u*Me,r[8]=a*G+o*oe+c*te+u*Ge,r[12]=a*R+o*Z+c*he+u*Je,r[1]=f*D+d*b+h*Q+m*j,r[5]=f*F+d*L+h*Y+m*Me,r[9]=f*G+d*oe+h*te+m*Ge,r[13]=f*R+d*Z+h*he+m*Je,r[2]=_*D+S*b+v*Q+p*j,r[6]=_*F+S*L+v*Y+p*Me,r[10]=_*G+S*oe+v*te+p*Ge,r[14]=_*R+S*Z+v*he+p*Je,r[3]=I*D+A*b+w*Q+z*j,r[7]=I*F+A*L+w*Y+z*Me,r[11]=I*G+A*oe+w*te+z*Ge,r[15]=I*R+A*Z+w*he+z*Je,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],f=e[2],d=e[6],h=e[10],m=e[14],_=e[3],S=e[7],v=e[11],p=e[15];return _*(+r*c*d-s*u*d-r*o*h+n*u*h+s*o*m-n*c*m)+S*(+t*c*m-t*u*h+r*a*h-s*a*m+s*u*f-r*c*f)+v*(+t*u*d-t*o*m-r*a*d+n*a*m+r*o*f-n*u*f)+p*(-s*o*f-t*c*d+t*o*h+s*a*d-n*a*h+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],d=e[9],h=e[10],m=e[11],_=e[12],S=e[13],v=e[14],p=e[15],I=d*v*u-S*h*u+S*c*m-o*v*m-d*c*p+o*h*p,A=_*h*u-f*v*u-_*c*m+a*v*m+f*c*p-a*h*p,w=f*S*u-_*d*u+_*o*m-a*S*m-f*o*p+a*d*p,z=_*d*c-f*S*c-_*o*h+a*S*h+f*o*v-a*d*v,D=t*I+n*A+s*w+r*z;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=I*F,e[1]=(S*h*r-d*v*r-S*s*m+n*v*m+d*s*p-n*h*p)*F,e[2]=(o*v*r-S*c*r+S*s*u-n*v*u-o*s*p+n*c*p)*F,e[3]=(d*c*r-o*h*r-d*s*u+n*h*u+o*s*m-n*c*m)*F,e[4]=A*F,e[5]=(f*v*r-_*h*r+_*s*m-t*v*m-f*s*p+t*h*p)*F,e[6]=(_*c*r-a*v*r-_*s*u+t*v*u+a*s*p-t*c*p)*F,e[7]=(a*h*r-f*c*r+f*s*u-t*h*u-a*s*m+t*c*m)*F,e[8]=w*F,e[9]=(_*d*r-f*S*r-_*n*m+t*S*m+f*n*p-t*d*p)*F,e[10]=(a*S*r-_*o*r+_*n*u-t*S*u-a*n*p+t*o*p)*F,e[11]=(f*o*r-a*d*r-f*n*u+t*d*u+a*n*m-t*o*m)*F,e[12]=z*F,e[13]=(f*S*s-_*d*s+_*n*h-t*S*h-f*n*v+t*d*v)*F,e[14]=(_*o*s-a*S*s-_*n*c+t*S*c+a*n*v-t*o*v)*F,e[15]=(a*d*s-f*o*s+f*n*c-t*d*c-a*n*h+t*o*h)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,u=r*a,f=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,f*o+n,f*c-s*a,0,u*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,f=a+a,d=o+o,h=r*u,m=r*f,_=r*d,S=a*f,v=a*d,p=o*d,I=c*u,A=c*f,w=c*d,z=n.x,D=n.y,F=n.z;return s[0]=(1-(S+p))*z,s[1]=(m+w)*z,s[2]=(_-A)*z,s[3]=0,s[4]=(m-w)*D,s[5]=(1-(h+p))*D,s[6]=(v+I)*D,s[7]=0,s[8]=(_+A)*F,s[9]=(v-I)*F,s[10]=(1-(h+S))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=oa.set(s[0],s[1],s[2]).length(),a=oa.set(s[4],s[5],s[6]).length(),o=oa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vi.copy(this);let u=1/r,f=1/a,d=1/o;return Vi.elements[0]*=u,Vi.elements[1]*=u,Vi.elements[2]*=u,Vi.elements[4]*=f,Vi.elements[5]*=f,Vi.elements[6]*=f,Vi.elements[8]*=d,Vi.elements[9]*=d,Vi.elements[10]*=d,t.setFromRotationMatrix(Vi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ns){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),m,_;if(o===ns)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===mo)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ns){let c=this.elements,u=1/(t-e),f=1/(n-s),d=1/(a-r),h=(t+e)*u,m=(n+s)*f,_,S;if(o===ns)_=(a+r)*d,S=-2*d;else if(o===mo)_=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oa=new O,Vi=new vn,g0=new O(0,0,0),v0=new O(1,1,1),Gs=new O,Il=new O,_i=new O,Tp=new vn,Ap=new Cn,Li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],f=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Rp=new O,la=new Cn,gs=new vn,Ll=new O,oo=new O,_0=new O,y0=new Cn,Cp=new O(1,0,0),Pp=new O(0,1,0),Ip=new O(0,0,1),Lp={type:"added"},M0={type:"removed"},ca={type:"childadded",child:null},$h={type:"childremoved",child:null},fi=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Li,n=new Cn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vn},normalMatrix:{value:new Dt}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ll.copy(e):Ll.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(oo,Ll,this.up):gs.lookAt(Ll,oo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(gs),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lp),ca.child=e,this.dispatchEvent(ca),ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),$h.child=e,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lp),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let d=c[u];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let u in o){let f=o[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};fi.DEFAULT_UP=new O(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=new O,vs=new O,Jh=new O,xs=new O,ua=new O,ha=new O,Dp=new O,Qh=new O,jh=new O,ef=new O,tf=new nn,nf=new nn,sf=new nn,qs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gi.subVectors(s,t),vs.subVectors(n,t),Jh.subVectors(e,t);let a=Gi.dot(Gi),o=Gi.dot(vs),c=Gi.dot(Jh),u=vs.dot(vs),f=vs.dot(Jh),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(u*c-o*f)*h,_=(a*f-o*c)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xs.x),c.addScaledVector(a,xs.y),c.addScaledVector(o,xs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tf,r.x),a.addScaledVector(nf,r.y),a.addScaledVector(sf,r.z),a}static isFrontFacing(e,t,n,s){return Gi.subVectors(n,t),vs.subVectors(e,t),Gi.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Gi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ua.subVectors(s,n),ha.subVectors(r,n),Qh.subVectors(e,n);let c=ua.dot(Qh),u=ha.dot(Qh);if(c<=0&&u<=0)return t.copy(n);jh.subVectors(e,s);let f=ua.dot(jh),d=ha.dot(jh);if(f>=0&&d<=f)return t.copy(s);let h=c*d-f*u;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(ua,a);ef.subVectors(e,r);let m=ua.dot(ef),_=ha.dot(ef);if(_>=0&&m<=_)return t.copy(r);let S=m*u-c*_;if(S<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(ha,o);let v=f*_-m*d;if(v<=0&&d-f>=0&&m-_>=0)return Dp.subVectors(r,s),o=(d-f)/(d-f+(m-_)),t.copy(s).addScaledVector(Dp,o);let p=1/(v+S+h);return a=S*p,o=h*p,t.copy(n).addScaledVector(ua,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function rf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var wt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Xt.workingColorSpace){if(e=h0(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rf(a,r,e+1/3),this.g=rf(a,r,e),this.b=rf(a,r,e-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=Nm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return Xt.fromWorkingColorSpace(Jn.copy(this),e),Math.round(Vt(Jn.r*255,0,255))*65536+Math.round(Vt(Jn.g*255,0,255))*256+Math.round(Vt(Jn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Jn.copy(this),t);let n=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,f=(o+a)/2;if(o===a)c=0,u=0;else{let d=a-o;switch(u=f<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Vn){Xt.fromWorkingColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,s=Jn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(Dl);let n=Hh(Ws.h,Dl.h,t),s=Hh(Ws.s,Dl.s,t),r=Hh(Ws.l,Dl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new wt;wt.NAMES=Nm;var b0=0,Ms=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Mr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=xa,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ql&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==Ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tr=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rn=new O,Ul=new Ee,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=so(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=so(t,this.array)),t}setX(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=so(t,this.array)),t}setY(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=so(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=so(t,this.array)),t}setW(e,t){return this.normalized&&(t=hi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array),s=hi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=hi(t,this.array),n=hi(n,this.array),s=hi(s,this.array),r=hi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vf&&(e.usage=this.usage),e}};var xo=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pn=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},S0=0,Pi=new vn,af=new fi,fa=new O,yi=new Ks,lo=new Ks,Hn=new O,an=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?_o:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,n){return Pi.makeTranslation(e,t,n),this.applyMatrix4(Pi),this}scale(e,t,n){return Pi.makeScale(e,t,n),this.applyMatrix4(Pi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lo.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors(yi.min,lo.min),yi.expandByPoint(Hn),Hn.addVectors(yi.max,lo.max),yi.expandByPoint(Hn)):(yi.expandByPoint(lo.min),yi.expandByPoint(lo.max))}yi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Hn.fromBufferAttribute(o,u),c&&(fa.fromBufferAttribute(e,u),Hn.add(fa)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let G=0;G<n.count;G++)o[G]=new O,c[G]=new O;let u=new O,f=new O,d=new O,h=new Ee,m=new Ee,_=new Ee,S=new O,v=new O;function p(G,R,b){u.fromBufferAttribute(n,G),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,b),h.fromBufferAttribute(r,G),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,b),f.sub(u),d.sub(u),m.sub(h),_.sub(h);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(S.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(L),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(L),o[G].add(S),o[R].add(S),o[b].add(S),c[G].add(v),c[R].add(v),c[b].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,R=I.length;G<R;++G){let b=I[G],L=b.start,oe=b.count;for(let Z=L,Q=L+oe;Z<Q;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let A=new O,w=new O,z=new O,D=new O;function F(G){z.fromBufferAttribute(s,G),D.copy(z);let R=o[G];A.copy(R),A.sub(z.multiplyScalar(z.dot(R))).normalize(),w.crossVectors(D,R);let L=w.dot(c[G])<0?-1:1;a.setXYZW(G,A.x,A.y,A.z,L)}for(let G=0,R=I.length;G<R;++G){let b=I[G],L=b.start,oe=b.count;for(let Z=L,Q=L+oe;Z<Q;Z+=3)F(e.getX(Z+0)),F(e.getX(Z+1)),F(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,u=new O,f=new O,d=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){let _=e.getX(h+0),S=e.getX(h+1),v=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(f),c.add(f),u.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,c){let u=o.array,f=o.itemSize,d=o.normalized,h=new u.constructor(c.length*f),m=0,_=0;for(let S=0,v=c.length;S<v;S++){o.isInterleavedBufferAttribute?m=c[S]*o.data.stride+o.offset:m=c[S]*f;for(let p=0;p<f;p++)h[_++]=u[m++]}return new pt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=e(c,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let f=0,d=u.length;f<d;f++){let h=u[f],m=e(h,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let d=0,h=u.length;d<h;d++){let m=u[d];f.push(m.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],d=r[u];for(let h=0,m=d.length;h<m;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Up=new vn,vr=new wr,Fl=new $s,Fp=new O,Nl=new O,Bl=new O,Ol=new O,of=new O,zl=new O,Np=new O,kl=new O,$t=class extends fi{constructor(e=new an,t=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zl.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let f=o[c],d=r[c];f!==0&&(of.fromBufferAttribute(d,e),a?zl.addScaledVector(of,f):zl.addScaledVector(of.sub(t),f))}t.add(zl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(Fl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Fl,Fp)===null||vr.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Up.copy(r).invert(),vr.copy(e.ray).applyMatrix4(Up),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let v=h[_],p=a[v.materialIndex],I=Math.max(v.start,m.start),A=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let w=I,z=A;w<z;w+=3){let D=o.getX(w),F=o.getX(w+1),G=o.getX(w+2);s=Hl(this,p,e,n,u,f,d,D,F,G),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let v=_,p=S;v<p;v+=3){let I=o.getX(v),A=o.getX(v+1),w=o.getX(v+2);s=Hl(this,a,e,n,u,f,d,I,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let v=h[_],p=a[v.materialIndex],I=Math.max(v.start,m.start),A=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let w=I,z=A;w<z;w+=3){let D=w,F=w+1,G=w+2;s=Hl(this,p,e,n,u,f,d,D,F,G),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let v=_,p=S;v<p;v+=3){let I=v,A=v+1,w=v+2;s=Hl(this,a,e,n,u,f,d,I,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function E0(i,e,t,n,s,r,a,o){let c;if(e.side===Gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wi,o),c===null)return null;kl.copy(o),kl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(kl);return u<t.near||u>t.far?null:{distance:u,point:kl.clone(),object:i}}function Hl(i,e,t,n,s,r,a,o,c,u){i.getVertexPosition(o,Nl),i.getVertexPosition(c,Bl),i.getVertexPosition(u,Ol);let f=E0(i,e,t,n,Nl,Bl,Ol,Np);if(f){let d=new O;qs.getBarycoord(Np,Nl,Bl,Ol,d),s&&(f.uv=qs.getInterpolatedAttribute(s,o,c,u,d,new Ee)),r&&(f.uv1=qs.getInterpolatedAttribute(r,o,c,u,d,new Ee)),a&&(f.normal=qs.getInterpolatedAttribute(a,o,c,u,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:u,normal:new O,materialIndex:0};qs.getNormal(Nl,Bl,Ol,h.normal),f.face=h,f.barycoord=d}return f}var Ma=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],f=[],d=[],h=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pn(u,3)),this.setAttribute("normal",new pn(f,3)),this.setAttribute("uv",new pn(d,2));function _(S,v,p,I,A,w,z,D,F,G,R){let b=w/F,L=z/G,oe=w/2,Z=z/2,Q=D/2,Y=F+1,te=G+1,he=0,j=0,Me=new O;for(let Ge=0;Ge<te;Ge++){let Je=Ge*L-Z;for(let Tt=0;Tt<Y;Tt++){let Zt=Tt*b-oe;Me[S]=Zt*I,Me[v]=Je*A,Me[p]=Q,u.push(Me.x,Me.y,Me.z),Me[S]=0,Me[v]=0,Me[p]=D>0?1:-1,f.push(Me.x,Me.y,Me.z),d.push(Tt/F),d.push(1-Ge/G),he+=1}}for(let Ge=0;Ge<G;Ge++)for(let Je=0;Je<F;Je++){let Tt=h+Je+Y*Ge,Zt=h+Je+Y*(Ge+1),le=h+(Je+1)+Y*(Ge+1),we=h+(Je+1)+Y*Ge;c.push(Tt,Zt,we),c.push(Zt,le,we),j+=6}o.addGroup(m,j,R),m+=j,h+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ti(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function w0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}var ws={clone:Ur,merge:ti},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=ns}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new O,Bp=new Ee,Op=new Ee,Qn=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,Op),t.subVectors(Op,Bp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},da=-90,pa=1,ac=class extends fi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(da,pa,e,t);s.layers=this.layers,this.add(s);let r=new Qn(da,pa,e,t);r.layers=this.layers,this.add(r);let a=new Qn(da,pa,e,t);a.layers=this.layers,this.add(a);let o=new Qn(da,pa,e,t);o.layers=this.layers,this.add(o);let c=new Qn(da,pa,e,t);c.layers=this.layers,this.add(c);let u=new Qn(da,pa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let u of t)this.remove(u);if(e===ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mo=class extends ei{constructor(e,t,n,s,r,a,o,c,u,f){e=e!==void 0?e:[],t=t!==void 0?t:Pr,super(e,t,n,s,r,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oc=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ma(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Xi});r.uniforms.tEquirect.value=t;let a=new $t(s,r),o=t.minFilter;return t.minFilter===tr&&(t.minFilter=Mi),new ac(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var bo=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ba=class extends ei{constructor(e=null,t=1,n=1,s,r,a,o,c,u=jn,f=jn,d,h){super(null,a,o,c,u,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lf=new O,R0=new O,C0=new Dt,Ii=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lf.subVectors(n,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C0.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new $s,Vl=new O,So=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ns){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],_=s[9],S=s[10],v=s[11],p=s[12],I=s[13],A=s[14],w=s[15];if(n[0].setComponents(c-r,h-u,v-m,w-p).normalize(),n[1].setComponents(c+r,h+u,v+m,w+p).normalize(),n[2].setComponents(c+a,h+f,v+_,w+I).normalize(),n[3].setComponents(c-a,h-f,v-_,w-I).normalize(),n[4].setComponents(c-o,h-d,v-S,w-A).normalize(),t===ns)n[5].setComponents(c+o,h+d,v+S,w+A).normalize();else if(t===mo)n[5].setComponents(o,d,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lc=class extends Ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new O,uc=new O,zp=new vn,co=new wr,Gl=new $s,cf=new O,kp=new O,hc=class extends fi{constructor(e=new an,t=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cc.distanceTo(uc);e.setAttribute("lineDistance",new pn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;zp.copy(s).invert(),co.copy(e.ray).applyMatrix4(zp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let S=m,v=_-1;S<v;S+=u){let p=f.getX(S),I=f.getX(S+1),A=Wl(this,e,co,c,p,I);A&&t.push(A)}if(this.isLineLoop){let S=f.getX(_-1),v=f.getX(m),p=Wl(this,e,co,c,S,v);p&&t.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=m,v=_-1;S<v;S+=u){let p=Wl(this,e,co,c,S,S+1);p&&t.push(p)}if(this.isLineLoop){let S=Wl(this,e,co,c,_-1,m);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wl(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,r),t.distanceSqToSegment(cc,uc,cf,kp)>n)return;cf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cf);if(!(c<e.near||c>e.far))return{distance:c,point:kp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hp=new O,Vp=new O,bs=class extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hp.fromBufferAttribute(t,s),Vp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hp.distanceTo(Vp);e.setAttribute("lineDistance",new pn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fc=class extends Ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new vn,xf=new wr,Xl=new $s,ql=new O,Js=class extends fi{constructor(e=new an,t=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;Gp.copy(s).invert(),xf.copy(e.ray).applyMatrix4(Gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=h,S=m;_<S;_++){let v=u.getX(_);ql.fromBufferAttribute(d,v),Wp(ql,v,c,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=h,S=m;_<S;_++)ql.fromBufferAttribute(d,_),Wp(ql,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wp(i,e,t,n,s,r,a){let o=xf.distanceSqToPoint(i);if(o<t){let c=new O;xf.closestPointToPoint(i,c),c.applyMatrix4(n);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var is=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eo=class extends ei{constructor(e,t,n,s,r,a,o,c,u){super(e,t,n,s,r,a,o,c,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Mi,this.magFilter=r!==void 0?r:Mi,this.generateMipmaps=!1;let f=this;function d(){f.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var wo=class extends ei{constructor(e,t,n,s,r,a,o,c,u,f=yr){if(f!==yr&&f!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===yr&&(n=nr),n===void 0&&f===Sr&&(n=Lr),super(null,s,r,a,o,c,f,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jn,this.minFilter=c!==void 0?c:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,m=(a-f)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ee:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],a=[],o=new O,c=new vn;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new O)}r[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),h<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Vt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Vt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Sa=class extends bi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,m=u-this.aY;c=h*f-m*d+this.aX,u=h*d+m*f+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dc=class extends Sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,f,d){let h=(a-r)/u-(o-r)/(u+f)+(o-a)/f,m=(o-a)/f-(c-a)/(f+d)+(c-o)/d;h*=f,m*=f,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zl=new O,uf=new Xf,hf=new Xf,ff=new Xf,pc=class extends bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(Zl.subVectors(s[0],s[1]).add(s[0]),u=Zl);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),uf.initNonuniformCatmullRom(u.x,d.x,h.x,f.x,_,S,v),hf.initNonuniformCatmullRom(u.y,d.y,h.y,f.y,_,S,v),ff.initNonuniformCatmullRom(u.z,d.z,h.z,f.z,_,S,v)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(u.x,d.x,h.x,f.x,this.tension),hf.initCatmullRom(u.y,d.y,h.y,f.y,this.tension),ff.initCatmullRom(u.z,d.z,h.z,f.z,this.tension));return n.set(uf.calc(c),hf.calc(c),ff.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function P0(i,e){let t=1-i;return t*t*e}function I0(i,e){return 2*(1-i)*i*e}function L0(i,e){return i*i*e}function uo(i,e,t,n){return P0(i,e)+I0(i,t)+L0(i,n)}function D0(i,e){let t=1-i;return t*t*t*e}function U0(i,e){let t=1-i;return 3*t*t*i*e}function F0(i,e){return 3*(1-i)*i*i*e}function N0(i,e){return i*i*i*e}function ho(i,e,t,n,s){return D0(i,e)+U0(i,t)+F0(i,n)+N0(i,s)}var To=class extends bi{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends bi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y),ho(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends bi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends bi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends bi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends bi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y),uo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Xp(o,c.x,u.x,f.x,d.x),Xp(o,c.y,u.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},_f=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:pc,CubicBezierCurve:To,CubicBezierCurve3:mc,EllipseCurve:Sa,LineCurve:Ao,LineCurve3:gc,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:vc,SplineCurve:Co}),xc=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _f[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let f=c[u];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _f[s.type]().fromJSON(s))}return this}},Po=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ao(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ro(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new To(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let u=new Sa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ea=class extends Po{constructor(e){super(e),this.uuid=Ca(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}},B0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u,f,d,h,m;if(n&&(r=V0(i,e,r,t)),i.length>80*t){o=u=i[0],c=f=i[1];for(let _=t;_<s;_+=t)d=i[_],h=i[_+1],d<o&&(o=d),h<c&&(c=h),d>u&&(u=d),h>f&&(f=h);m=Math.max(u-o,f-c),m=m!==0?32767/m:0}return Io(r,a,t,o,c,m,0),a}};function Bm(i,e,t,n,s){let r,a;if(s===j0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=qp(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=qp(r,i[r],i[r+1],a);return a&&Tu(a,a.next)&&(Do(a),a=a.next),a}function Ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Tu(t,t.next)||_n(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Z0(i,n,s,r);let o=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?z0(i,n,s,r):O0(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Do(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=k0(Ar(i),e,t),Io(i,e,t,n,s,r,2)):a===2&&H0(i,e,t,n,s,r):Io(Ar(i),e,t,n,s,r,1);break}}}function O0(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,u=n.y,f=s<r?s<a?s:a:r<a?r:a,d=o<c?o<u?o:u:c<u?c:u,h=s>r?s>a?s:a:r>a?r:a,m=o>c?o>u?o:u:c>u?c:u,_=n.next;for(;_!==e;){if(_.x>=f&&_.x<=h&&_.y>=d&&_.y<=m&&ma(s,o,r,c,a,u,_.x,_.y)&&_n(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function z0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_n(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,f=s.y,d=r.y,h=a.y,m=o<c?o<u?o:u:c<u?c:u,_=f<d?f<h?f:h:d<h?d:h,S=o>c?o>u?o:u:c>u?c:u,v=f>d?f>h?f:h:d>h?d:h,p=yf(m,_,e,t,n),I=yf(S,v,e,t,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=p&&w&&w.z<=I;){if(A.x>=m&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&ma(o,f,c,d,u,h,A.x,A.y)&&_n(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=m&&w.x<=S&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&ma(o,f,c,d,u,h,w.x,w.y)&&_n(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&ma(o,f,c,d,u,h,A.x,A.y)&&_n(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=I;){if(w.x>=m&&w.x<=S&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&ma(o,f,c,d,u,h,w.x,w.y)&&_n(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function k0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Tu(s,r)&&Om(s,n,n.next,r)&&Lo(s,r)&&Lo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Do(n),Do(n.next),n=i=r),n=n.next}while(n!==i);return Ar(n)}function H0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$0(a,o)){let c=zm(a,o);a=Ar(a,a.next),c=Ar(c,c.next),Io(a,e,t,n,s,r,0),Io(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function V0(i,e,t,n){let s=[],r,a,o,c,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,u=Bm(i,o,c,n,!1),u===u.next&&(u.steiner=!0),s.push(K0(u));for(s.sort(G0),r=0;r<s.length;r++)t=W0(s[r],t);return t}function G0(i,e){return i.x-e.x}function W0(i,e){let t=X0(i,e);if(!t)return e;let n=zm(t,i);return Ar(n,n.next),Ar(t,t.next)}function X0(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,u=s.y,f=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ma(a<u?r:n,a,c,u,a<u?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Lo(t,i)&&(d<f||d===f&&(t.x>s.x||t.x===s.x&&q0(s,t)))&&(s=t,f=d)),t=t.next;while(t!==o);return s}function q0(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function Z0(i,e,t,n){let s=i;do s.z===0&&(s.z=yf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(i){let e,t,n,s,r,a,o,c,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(c=u;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function yf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function K0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ma(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!J0(i,e)&&(Lo(i,e)&&Lo(e,i)&&Q0(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||Tu(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Tu(i,e){return i.x===e.x&&i.y===e.y}function Om(i,e,t,n){let s=Kl(_n(i,e,t)),r=Kl(_n(i,e,n)),a=Kl(_n(t,n,i)),o=Kl(_n(t,n,e));return!!(s!==r&&a!==o||s===0&&Yl(i,t,e)||r===0&&Yl(i,n,e)||a===0&&Yl(t,i,n)||o===0&&Yl(t,e,n))}function Yl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Kl(i){return i>0?1:i<0?-1:0}function J0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Om(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lo(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function Q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zm(i,e){let t=new Mf(i.i,i.x,i.y),n=new Mf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qp(i,e,t,n){let s=new Mf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var va=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zp(e),Yp(n,e);let a=e.length;t.forEach(Zp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Yp(n,t[c]);let o=B0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Uo=class i extends an{constructor(e=new Ea([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new pn(s,3)),this.setAttribute("uv",new pn(r,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,I=t.UVGenerator!==void 0?t.UVGenerator:ev,A,w=!1,z,D,F,G;p&&(A=p.getSpacedPoints(f),w=!0,h=!1,z=p.computeFrenetFrames(f,!1),D=new O,F=new O,G=new O),h||(v=0,m=0,_=0,S=0);let R=o.extractPoints(u),b=R.shape,L=R.holes;if(!va.isClockWise(b)){b=b.reverse();for(let ae=0,be=L.length;ae<be;ae++){let C=L[ae];va.isClockWise(C)&&(L[ae]=C.reverse())}}let Z=va.triangulateShape(b,L),Q=b;for(let ae=0,be=L.length;ae<be;ae++){let C=L[ae];b=b.concat(C)}function Y(ae,be,C){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(be,C)}let te=b.length,he=Z.length;function j(ae,be,C){let Qe,de,qe,Te=ae.x-be.x,mt=ae.y-be.y,Ae=C.x-ae.x,T=C.y-ae.y,M=Te*Te+mt*mt,X=Te*T-mt*Ae;if(Math.abs(X)>Number.EPSILON){let ie=Math.sqrt(M),pe=Math.sqrt(Ae*Ae+T*T),se=be.x-mt/ie,He=be.y+Te/ie,Fe=C.x-T/pe,We=C.y+Ae/pe,xt=((Fe-se)*T-(We-He)*Ae)/(Te*T-mt*Ae);Qe=se+Te*xt-ae.x,de=He+mt*xt-ae.y;let me=Qe*Qe+de*de;if(me<=2)return new Ee(Qe,de);qe=Math.sqrt(me/2)}else{let ie=!1;Te>Number.EPSILON?Ae>Number.EPSILON&&(ie=!0):Te<-Number.EPSILON?Ae<-Number.EPSILON&&(ie=!0):Math.sign(mt)===Math.sign(T)&&(ie=!0),ie?(Qe=-mt,de=Te,qe=Math.sqrt(M)):(Qe=Te,de=mt,qe=Math.sqrt(M/2))}return new Ee(Qe/qe,de/qe)}let Me=[];for(let ae=0,be=Q.length,C=be-1,Qe=ae+1;ae<be;ae++,C++,Qe++)C===be&&(C=0),Qe===be&&(Qe=0),Me[ae]=j(Q[ae],Q[C],Q[Qe]);let Ge=[],Je,Tt=Me.concat();for(let ae=0,be=L.length;ae<be;ae++){let C=L[ae];Je=[];for(let Qe=0,de=C.length,qe=de-1,Te=Qe+1;Qe<de;Qe++,qe++,Te++)qe===de&&(qe=0),Te===de&&(Te=0),Je[Qe]=j(C[Qe],C[qe],C[Te]);Ge.push(Je),Tt=Tt.concat(Je)}for(let ae=0;ae<v;ae++){let be=ae/v,C=m*Math.cos(be*Math.PI/2),Qe=_*Math.sin(be*Math.PI/2)+S;for(let de=0,qe=Q.length;de<qe;de++){let Te=Y(Q[de],Me[de],Qe);xe(Te.x,Te.y,-C)}for(let de=0,qe=L.length;de<qe;de++){let Te=L[de];Je=Ge[de];for(let mt=0,Ae=Te.length;mt<Ae;mt++){let T=Y(Te[mt],Je[mt],Qe);xe(T.x,T.y,-C)}}}let Zt=_+S;for(let ae=0;ae<te;ae++){let be=h?Y(b[ae],Tt[ae],Zt):b[ae];w?(F.copy(z.normals[0]).multiplyScalar(be.x),D.copy(z.binormals[0]).multiplyScalar(be.y),G.copy(A[0]).add(F).add(D),xe(G.x,G.y,G.z)):xe(be.x,be.y,0)}for(let ae=1;ae<=f;ae++)for(let be=0;be<te;be++){let C=h?Y(b[be],Tt[be],Zt):b[be];w?(F.copy(z.normals[ae]).multiplyScalar(C.x),D.copy(z.binormals[ae]).multiplyScalar(C.y),G.copy(A[ae]).add(F).add(D),xe(G.x,G.y,G.z)):xe(C.x,C.y,d/f*ae)}for(let ae=v-1;ae>=0;ae--){let be=ae/v,C=m*Math.cos(be*Math.PI/2),Qe=_*Math.sin(be*Math.PI/2)+S;for(let de=0,qe=Q.length;de<qe;de++){let Te=Y(Q[de],Me[de],Qe);xe(Te.x,Te.y,d+C)}for(let de=0,qe=L.length;de<qe;de++){let Te=L[de];Je=Ge[de];for(let mt=0,Ae=Te.length;mt<Ae;mt++){let T=Y(Te[mt],Je[mt],Qe);w?xe(T.x,T.y+A[f-1].y,A[f-1].x+C):xe(T.x,T.y,d+C)}}}le(),we();function le(){let ae=s.length/3;if(h){let be=0,C=te*be;for(let Qe=0;Qe<he;Qe++){let de=Z[Qe];Ze(de[2]+C,de[1]+C,de[0]+C)}be=f+v*2,C=te*be;for(let Qe=0;Qe<he;Qe++){let de=Z[Qe];Ze(de[0]+C,de[1]+C,de[2]+C)}}else{for(let be=0;be<he;be++){let C=Z[be];Ze(C[2],C[1],C[0])}for(let be=0;be<he;be++){let C=Z[be];Ze(C[0]+te*f,C[1]+te*f,C[2]+te*f)}}n.addGroup(ae,s.length/3-ae,0)}function we(){let ae=s.length/3,be=0;Ie(Q,be),be+=Q.length;for(let C=0,Qe=L.length;C<Qe;C++){let de=L[C];Ie(de,be),be+=de.length}n.addGroup(ae,s.length/3-ae,1)}function Ie(ae,be){let C=ae.length;for(;--C>=0;){let Qe=C,de=C-1;de<0&&(de=ae.length-1);for(let qe=0,Te=f+v*2;qe<Te;qe++){let mt=te*qe,Ae=te*(qe+1),T=be+Qe+mt,M=be+de+mt,X=be+de+Ae,ie=be+Qe+Ae;_t(T,M,X,ie)}}}function xe(ae,be,C){c.push(ae),c.push(be),c.push(C)}function Ze(ae,be,C){it(ae),it(be),it(C);let Qe=s.length/3,de=I.generateTopUV(n,s,Qe-3,Qe-2,Qe-1);Bt(de[0]),Bt(de[1]),Bt(de[2])}function _t(ae,be,C,Qe){it(ae),it(be),it(Qe),it(be),it(C),it(Qe);let de=s.length/3,qe=I.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Bt(qe[0]),Bt(qe[1]),Bt(qe[3]),Bt(qe[1]),Bt(qe[2]),Bt(qe[3])}function it(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function Bt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _f[s.type]().fromJSON(s)),new i(n,e.options)}},ev={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],u=e[s*3],f=e[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(u,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[n*3],f=e[n*3+1],d=e[n*3+2],h=e[s*3],m=e[s*3+1],_=e[s*3+2],S=e[r*3],v=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new Ee(a,1-c),new Ee(u,1-d),new Ee(h,1-_),new Ee(S,1-p)]:[new Ee(o,1-c),new Ee(f,1-d),new Ee(m,1-_),new Ee(v,1-p)]}};function tv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var di=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),u=o+1,f=c+1,d=e/o,h=t/c,m=[],_=[],S=[],v=[];for(let p=0;p<f;p++){let I=p*h-a;for(let A=0;A<u;A++){let w=A*d-r;_.push(w,-I,0),S.push(0,0,1),v.push(A/o),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let I=0;I<o;I++){let A=I+u*p,w=I+u*(p+1),z=I+1+u*(p+1),D=I+1+u*p;m.push(A,w,D),m.push(w,z,D)}this.setIndex(m),this.setAttribute("position",new pn(_,3)),this.setAttribute("normal",new pn(S,3)),this.setAttribute("uv",new pn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,f=[],d=new O,h=new O,m=[],_=[],S=[],v=[];for(let p=0;p<=n;p++){let I=[],A=p/n,w=0;p===0&&a===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let z=0;z<=t;z++){let D=z/t;d.x=-e*Math.cos(s+D*r)*Math.sin(a+A*o),d.y=e*Math.cos(a+A*o),d.z=e*Math.sin(s+D*r)*Math.sin(a+A*o),_.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),v.push(D+w,1-A),I.push(u++)}f.push(I)}for(let p=0;p<n;p++)for(let I=0;I<t;I++){let A=f[p][I+1],w=f[p][I],z=f[p+1][I],D=f[p+1][I+1];(p!==0||a>0)&&m.push(A,w,D),(p!==n-1||c<Math.PI)&&m.push(w,z,D)}this.setIndex(m),this.setAttribute("position",new pn(_,3)),this.setAttribute("normal",new pn(S,3)),this.setAttribute("uv",new pn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var No=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _c=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $l(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends Rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pf:r=e,o=2*t-n;break;case mf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pf:a=e,c=2*n-t;break;case mf:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),S=_*_,v=S*_,p=-h*v+2*h*S-h*_,I=(1+h)*v+(-1.5-2*h)*S+(-.5+h)*_+1,A=(-1-m)*v+(1.5+m)*S+.5*_,w=m*v-m*S;for(let z=0;z!==o;++z)r[z]=p*a[f+z]+I*a[u+z]+A*a[c+z]+w*a[d+z];return r}},bc=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[c+h]*f;return r}},Sc=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$l(t,this.TimeBufferType),this.values=$l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$l(e.times,Array),values:$l(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case tc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&nv(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,m=d+n;for(let _=0;_!==n;++_){let S=t[d+_];if(S!==t[h+_]||S!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=tc;var Qs=class extends Di{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=fo;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Di{};Ec.prototype.ValueTypeName="color";var wc=class extends Di{};wc.prototype.ValueTypeName="number";var Tc=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),u=e*o;for(let f=u+o;u!==f;u+=4)Cn.slerpFlat(r,0,a,u-o,a,u,c);return r}},Bo=class extends Di{InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Di{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=fo;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Di{};Ac.prototype.ValueTypeName="vector";var bf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=u.length;d<h;d+=2){let m=u[d],_=u[d+1];if(m.global&&(m.lastIndex=0),m.test(f))return _}return null}}},km=new Rc,wa=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cc=class extends wa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=_a("img");function c(){f(),bf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(d){f(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Oo=class extends wa{constructor(e){super(e)}load(e,t,n,s){let r=new ei,a=new Cc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ta=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pc=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Cr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Kp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Kp(){return performance.now()}var qf="\\[\\]\\.:\\/",iv=new RegExp("["+qf+"]","g"),Zf="[^"+qf+"]",sv="[^"+qf.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",Zf),av=/(WCOD+)?/.source.replace("WCOD",sv),ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),cv=new RegExp("^"+rv+av+ov+lv+"$"),uv=["material","materials","bones","map"],Sf=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Sf;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);var $p=new vn,zo=class{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $p.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($p),this}intersectObject(e,t=!0,n=[]){return Ef(e,this,n,t),n.sort(Jp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ef(e[s],this,n,t);return n.sort(Jp),n}};function Jp(i,e){return i.distance-e.distance}function Ef(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ef(r[a],e,t,!0)}}function Yf(i,e,t,n){let s=hv(n);switch(t){case Uf:return i*e;case Nf:return i*e;case Bf:return i*e*2;case Of:return i*e/s.components*s.byteLength;case Jc:return i*e/s.components*s.byteLength;case zf:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case pi:return i*e*4/s.components*s.byteLength;case jc:return i*e*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(i,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(i,8)*Math.max(e,8)/2;case su:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case Mu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kf:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hv(i){switch(i){case rs:case If:return{byteLength:1,components:1};case Ra:case Lf:case li:return{byteLength:2,components:1};case Kc:case $c:return{byteLength:2,components:4};case nr:case Yc:case Ui:return{byteLength:4,components:1};case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function ug(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dv(i){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,f);else{d.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<d.length;m++){let _=d[h],S=d[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++h,d[h]=S)}d.length=h+1;for(let m=0,_=d.length;m<_;m++){let S=d[m];i.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:s,remove:r,update:a}}var pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mv=`#ifdef USE_ALPHAHASH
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
#endif`,gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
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
#endif`,Mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bv=`#ifdef USE_BATCHING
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
#endif`,Sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Rv=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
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
}`,nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rx=`uniform bool receiveShadow;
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
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,fx=`struct PhysicalMaterial {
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
}`,dx=`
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,F_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,B_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,k_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:pv,alphahash_pars_fragment:mv,alphamap_fragment:gv,alphamap_pars_fragment:vv,alphatest_fragment:xv,alphatest_pars_fragment:_v,aomap_fragment:yv,aomap_pars_fragment:Mv,batching_pars_vertex:bv,batching_vertex:Sv,begin_vertex:Ev,beginnormal_vertex:wv,bsdfs:Tv,iridescence_fragment:Av,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Pv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Lv,color_fragment:Dv,color_pars_fragment:Uv,color_pars_vertex:Fv,color_vertex:Nv,common:Bv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:zv,displacementmap_pars_vertex:kv,displacementmap_vertex:Hv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Gv,colorspace_fragment:Wv,colorspace_pars_fragment:Xv,envmap_fragment:qv,envmap_common_pars_fragment:Zv,envmap_pars_fragment:Yv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:ax,envmap_vertex:$v,fog_vertex:Jv,fog_pars_vertex:Qv,fog_fragment:jv,fog_pars_fragment:ex,gradientmap_pars_fragment:tx,lightmap_pars_fragment:nx,lights_lambert_fragment:ix,lights_lambert_pars_fragment:sx,lights_pars_begin:rx,lights_toon_fragment:ox,lights_toon_pars_fragment:lx,lights_phong_fragment:cx,lights_phong_pars_fragment:ux,lights_physical_fragment:hx,lights_physical_pars_fragment:fx,lights_fragment_begin:dx,lights_fragment_maps:px,lights_fragment_end:mx,logdepthbuf_fragment:gx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:xx,logdepthbuf_vertex:_x,map_fragment:yx,map_pars_fragment:Mx,map_particle_fragment:bx,map_particle_pars_fragment:Sx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:wx,morphinstance_vertex:Tx,morphcolor_vertex:Ax,morphnormal_vertex:Rx,morphtarget_pars_vertex:Cx,morphtarget_vertex:Px,normal_fragment_begin:Ix,normal_fragment_maps:Lx,normal_pars_fragment:Dx,normal_pars_vertex:Ux,normal_vertex:Fx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:zx,iridescence_pars_fragment:kx,opaque_fragment:Hx,packing:Vx,premultiplied_alpha_fragment:Gx,project_vertex:Wx,dithering_fragment:Xx,dithering_pars_fragment:qx,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Yx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:$x,shadowmap_vertex:Jx,shadowmask_pars_fragment:Qx,skinbase_vertex:jx,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:u_,uv_vertex:h_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:v_,cube_frag:x_,depth_vert:__,depth_frag:y_,distanceRGBA_vert:M_,distanceRGBA_frag:b_,equirect_vert:S_,equirect_frag:E_,linedashed_vert:w_,linedashed_frag:T_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:P_,meshmatcap_vert:I_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:U_,meshphong_vert:F_,meshphong_frag:N_,meshphysical_vert:B_,meshphysical_frag:O_,meshtoon_vert:z_,meshtoon_frag:k_,points_vert:H_,points_frag:V_,shadow_vert:G_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},Be={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},as={basic:{uniforms:ti([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:ti([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new wt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:ti([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:ti([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:ti([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new wt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:ti([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:ti([Be.points,Be.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:ti([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:ti([Be.common,Be.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:ti([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:ti([Be.sprite,Be.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:ti([Be.common,Be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:ti([Be.lights,Be.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};as.physical={uniforms:ti([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Au={r:0,b:0,g:0},Fr=new Li,Z_=new vn;function Y_(i,e,t,n,s,r,a){let o=new wt(0),c=r===!0?0:1,u,f,d=null,h=0,m=null;function _(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function S(A){let w=!1,z=_(A);z===null?p(o,c):z&&z.isColor&&(p(z,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,w){let z=_(w);z&&(z.isCubeTexture||z.mapping===ko)?(f===void 0&&(f=new $t(new Ma(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ur(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,F,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Fr.copy(w.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),f.material.uniforms.envMap.value=z,f.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Fr)),f.material.toneMapped=Xt.getTransfer(z.colorSpace)!==en,(d!==z||h!==z.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,d=z,h=z.version,m=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new $t(new di(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ur(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Xt.getTransfer(z.colorSpace)!==en,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(d!==z||h!==z.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=z,h=z.version,m=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function p(A,w){A.getRGB(Au,Wf(i)),n.buffers.color.setClear(Au.r,Au.g,Au.b,w,a)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),c=w,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(o,c)},render:S,addToRenderList:v,dispose:I}}function K_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(b,L,oe,Z,Q){let Y=!1,te=d(Z,oe,L);r!==te&&(r=te,u(r.object)),Y=m(b,Z,oe,Q),Y&&_(b,Z,oe,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(b,L,oe,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function u(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function d(b,L,oe){let Z=oe.wireframe===!0,Q=n[b.id];Q===void 0&&(Q={},n[b.id]=Q);let Y=Q[L.id];Y===void 0&&(Y={},Q[L.id]=Y);let te=Y[Z];return te===void 0&&(te=h(c()),Y[Z]=te),te}function h(b){let L=[],oe=[],Z=[];for(let Q=0;Q<t;Q++)L[Q]=0,oe[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:oe,attributeDivisors:Z,object:b,attributes:{},index:null}}function m(b,L,oe,Z){let Q=r.attributes,Y=L.attributes,te=0,he=oe.getAttributes();for(let j in he)if(he[j].location>=0){let Ge=Q[j],Je=Y[j];if(Je===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Je=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Je=b.instanceColor)),Ge===void 0||Ge.attribute!==Je||Je&&Ge.data!==Je.data)return!0;te++}return r.attributesNum!==te||r.index!==Z}function _(b,L,oe,Z){let Q={},Y=L.attributes,te=0,he=oe.getAttributes();for(let j in he)if(he[j].location>=0){let Ge=Y[j];Ge===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Ge=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Ge=b.instanceColor));let Je={};Je.attribute=Ge,Ge&&Ge.data&&(Je.data=Ge.data),Q[j]=Je,te++}r.attributes=Q,r.attributesNum=te,r.index=Z}function S(){let b=r.newAttributes;for(let L=0,oe=b.length;L<oe;L++)b[L]=0}function v(b){p(b,0)}function p(b,L){let oe=r.newAttributes,Z=r.enabledAttributes,Q=r.attributeDivisors;oe[b]=1,Z[b]===0&&(i.enableVertexAttribArray(b),Z[b]=1),Q[b]!==L&&(i.vertexAttribDivisor(b,L),Q[b]=L)}function I(){let b=r.newAttributes,L=r.enabledAttributes;for(let oe=0,Z=L.length;oe<Z;oe++)L[oe]!==b[oe]&&(i.disableVertexAttribArray(oe),L[oe]=0)}function A(b,L,oe,Z,Q,Y,te){te===!0?i.vertexAttribIPointer(b,L,oe,Q,Y):i.vertexAttribPointer(b,L,oe,Z,Q,Y)}function w(b,L,oe,Z){S();let Q=Z.attributes,Y=oe.getAttributes(),te=L.defaultAttributeValues;for(let he in Y){let j=Y[he];if(j.location>=0){let Me=Q[he];if(Me===void 0&&(he==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),he==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),Me!==void 0){let Ge=Me.normalized,Je=Me.itemSize,Tt=e.get(Me);if(Tt===void 0)continue;let Zt=Tt.buffer,le=Tt.type,we=Tt.bytesPerElement,Ie=le===i.INT||le===i.UNSIGNED_INT||Me.gpuType===Yc;if(Me.isInterleavedBufferAttribute){let xe=Me.data,Ze=xe.stride,_t=Me.offset;if(xe.isInstancedInterleavedBuffer){for(let it=0;it<j.locationSize;it++)p(j.location+it,xe.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let it=0;it<j.locationSize;it++)v(j.location+it);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let it=0;it<j.locationSize;it++)A(j.location+it,Je/j.locationSize,le,Ge,Ze*we,(_t+Je/j.locationSize*it)*we,Ie)}else{if(Me.isInstancedBufferAttribute){for(let xe=0;xe<j.locationSize;xe++)p(j.location+xe,Me.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let xe=0;xe<j.locationSize;xe++)v(j.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let xe=0;xe<j.locationSize;xe++)A(j.location+xe,Je/j.locationSize,le,Ge,Je*we,Je/j.locationSize*xe*we,Ie)}}else if(te!==void 0){let Ge=te[he];if(Ge!==void 0)switch(Ge.length){case 2:i.vertexAttrib2fv(j.location,Ge);break;case 3:i.vertexAttrib3fv(j.location,Ge);break;case 4:i.vertexAttrib4fv(j.location,Ge);break;default:i.vertexAttrib1fv(j.location,Ge)}}}}I()}function z(){G();for(let b in n){let L=n[b];for(let oe in L){let Z=L[oe];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete L[oe]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let oe in L){let Z=L[oe];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete L[oe]}delete n[b.id]}function F(b){for(let L in n){let oe=n[L];if(oe[b.id]===void 0)continue;let Z=oe[b.id];for(let Q in Z)f(Z[Q].object),delete Z[Q];delete oe[b.id]}}function G(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:D,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:v,disableUnusedAttributes:I}}function $_(i,e,t){let n;function s(u){n=u}function r(u,f){i.drawArrays(n,u,f),t.update(f,n,1)}function a(u,f,d){d!==0&&(i.drawArraysInstanced(n,u,f,d),t.update(f,n,d))}function o(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=f[_];t.update(m,n,1)}function c(u,f,d,h){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<u.length;_++)a(u[_],f[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(n,u,0,f,0,h,0,d);let _=0;for(let S=0;S<d;S++)_+=f[S]*h[S];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function J_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==pi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let G=F===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==rs&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Ui&&!G)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:I,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:z,maxSamples:D}}function Q_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ii,o=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,m){let _=d.clippingPlanes,S=d.clipIntersection,v=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!v)r?f(null):u();else{let I=r?0:n,A=I*4,w=p.clippingState||null;c.value=w,w=f(_,h,A,m);for(let z=0;z!==A;++z)w[z]=t[z];p.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=I}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,m,_){let S=d!==null?d.length:0,v=null;if(S!==0){if(v=c.value,_!==!0||v===null){let p=m+S*4,I=h.matrixWorldInverse;o.getNormalMatrix(I),(v===null||v.length<p)&&(v=new Float32Array(p));for(let A=0,w=m;A!==S;++A,w+=4)a.copy(d[A]).applyMatrix4(I,o),a.normal.toArray(v,w),v[w+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function j_(i){let e=new WeakMap;function t(a,o){return o===Xc?a.mapping=Pr:o===qc&&(a.mapping=Ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xc||o===qc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=new oc(c.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ia=4,Hm=[.125,.215,.35,.446,.526,.582],Or=20,Kf=new Ta,Vm=new wt,$f=null,Jf=0,Qf=0,jf=!1,Br=(1+Math.sqrt(5))/2,Pa=1/Br,Gm=[new O(-Br,Pa,0),new O(Br,Pa,0),new O(-Pa,0,Br),new O(Pa,0,Br),new O(0,Br,-Pa),new O(0,Br,Pa),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Pu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){$f=this._renderer.getRenderTarget(),Jf=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($f,Jf,Qf),this._renderer.xr.enabled=jf,e.scissorTest=!1,Ru(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$f=this._renderer.getRenderTarget(),Jf=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:li,format:pi,colorSpace:Er,depthBuffer:!1},s=Wm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ey(r)),this._blurMaterial=ty(r,e,t)}return s}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,Kf)}_sceneToCubeUV(e,t,n,s){let o=new Qn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Vm),f.toneMapping=Ss,f.autoClear=!1;let m=new Tr({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),_=new $t(new Ma,m),S=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,S=!0):(m.color.copy(Vm),S=!0);for(let p=0;p<6;p++){let I=p%3;I===0?(o.up.set(0,c[p],0),o.lookAt(u[p],0,0)):I===1?(o.up.set(0,0,c[p]),o.lookAt(0,u[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,u[p]));let A=this._cubeSize;Ru(s,I*A,p>2?A:0,A,A),f.setRenderTarget(s),S&&f.render(_,o),f.render(e,o)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Pr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ru(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Kf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gm[(s-r-1)%Gm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new $t(this._lodPlanes[s],u),h=u.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Or-1),S=r/_,v=isFinite(r)?1+Math.floor(f*S):Or;v>Or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Or}`);let p=[],I=0;for(let F=0;F<Or;++F){let G=F/S,R=Math.exp(-G*G/2);p.push(R),F===0?I+=R:F<v&&(I+=2*R)}for(let F=0;F<p.length;F++)p[F]=p[F]/I;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=_,h.mipInt.value=A-n;let w=this._sizeLods[s],z=3*w*(s>A-Ia?s-A+Ia:0),D=4*(this._cubeSize-w);Ru(t,z,D,3*w,2*w),c.setRenderTarget(t),c.render(d,Kf)}};function ey(i){let e=[],t=[],n=[],s=i,r=i-Ia+1+Hm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ia?c=Hm[a-i+Ia-1]:a===0&&(c=0),n.push(c);let u=1/(o-2),f=-u,d=1+u,h=[f,f,d,f,d,d,f,f,d,d,f,d],m=6,_=6,S=3,v=2,p=1,I=new Float32Array(S*_*m),A=new Float32Array(v*_*m),w=new Float32Array(p*_*m);for(let D=0;D<m;D++){let F=D%3*2/3-1,G=D>2?0:-1,R=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];I.set(R,S*_*D),A.set(h,v*_*D);let b=[D,D,D,D,D,D];w.set(b,p*_*D)}let z=new an;z.setAttribute("position",new pt(I,S)),z.setAttribute("uv",new pt(A,v)),z.setAttribute("faceIndex",new pt(w,p)),e.push(z),s>Ia&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wm(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ru(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ty(i,e,t){let n=new Float32Array(Or),s=new O(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Xm(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function qm(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function ny(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,u=c===Xc||c===qc,f=c===Pr||c===Ir;if(u||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Pu(i)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return u&&m&&m.height>0||f&&m&&s(m)?(t===null&&(t=new Pu(i)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&c++;return c===u}function r(o){let c=o.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function u(d){let h=[],m=d.index,_=d.attributes.position,S=0;if(m!==null){let I=m.array;S=m.version;for(let A=0,w=I.length;A<w;A+=3){let z=I[A+0],D=I[A+1],F=I[A+2];h.push(z,D,D,F,F,z)}}else if(_!==void 0){let I=_.array;S=_.version;for(let A=0,w=I.length/3-1;A<w;A+=3){let z=A+0,D=A+1,F=A+2;h.push(z,D,D,F,F,z)}}else return;let v=new(Gf(h)?_o:xo)(h,1);v.version=S;let p=r.get(d);p&&e.remove(p),r.set(d,v)}function f(d){let h=r.get(d);if(h){let m=d.index;m!==null&&h.version<m.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function ry(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,m){i.drawElements(n,m,r,h*a),t.update(m,n,1)}function u(h,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,h*a,_),t.update(m,n,_))}function f(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,_);let v=0;for(let p=0;p<_;p++)v+=m[p];t.update(v,n,1)}function d(h,m,_,S){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<h.length;p++)u(h[p]/a,m[p],S[p]);else{v.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,S,0,_);let p=0;for(let I=0;I<_;I++)p+=m[I]*S[I];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function ay(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function oy(i,e,t){let n=new WeakMap,s=new nn;function r(a,o,c){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],A=0;m===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let w=o.attributes.position.count*A,z=1;w>e.maxTextureSize&&(z=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let D=new Float32Array(w*z*4*d),F=new vo(D,w,z,d);F.type=Ui,F.needsUpdate=!0;let G=A*4;for(let b=0;b<d;b++){let L=v[b],oe=p[b],Z=I[b],Q=w*z*4*b;for(let Y=0;Y<L.count;Y++){let te=Y*G;m===!0&&(s.fromBufferAttribute(L,Y),D[Q+te+0]=s.x,D[Q+te+1]=s.y,D[Q+te+2]=s.z,D[Q+te+3]=0),_===!0&&(s.fromBufferAttribute(oe,Y),D[Q+te+4]=s.x,D[Q+te+5]=s.y,D[Q+te+6]=s.z,D[Q+te+7]=0),S===!0&&(s.fromBufferAttribute(Z,Y),D[Q+te+8]=s.x,D[Q+te+9]=s.y,D[Q+te+10]=s.z,D[Q+te+11]=Z.itemSize===4?s.w:1)}}h={count:d,texture:F,size:new Ee(w,z)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<u.length;S++)m+=u[S];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ly(i,e,t,n){let s=new WeakMap;function r(c){let u=n.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var hg=new ei,Zm=new wo(1,1),fg=new vo,dg=new rc,pg=new Mo,Ym=[],Km=[],$m=new Float32Array(16),Jm=new Float32Array(9),Qm=new Float32Array(4);function Da(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lu(i,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Bn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Bn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Bn(t,e)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,n))return;Qm.set(n),i.uniformMatrix2fv(this.addr,!1,Qm),Bn(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),Bn(t,n)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(Nn(t,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),Bn(t,n)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Bn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Bn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Bn(t,e)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Bn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Bn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Bn(t,e)}}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zm.compareFunction=Hf,r=Zm):r=hg,t.setTexture2D(e||r,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dg,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pg,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fg,s)}function Ry(i){switch(i){case 5126:return cy;case 35664:return uy;case 35665:return hy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return yy;case 36294:return My;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(i,e){i.uniform1fv(this.addr,e)}function Py(i,e){let t=Da(e,this.size,2);i.uniform2fv(this.addr,t)}function Iy(i,e){let t=Da(e,this.size,3);i.uniform3fv(this.addr,t)}function Ly(i,e){let t=Da(e,this.size,4);i.uniform4fv(this.addr,t)}function Dy(i,e){let t=Da(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uy(i,e){let t=Da(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fy(i,e){let t=Da(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ny(i,e){i.uniform1iv(this.addr,e)}function By(i,e){i.uniform2iv(this.addr,e)}function Oy(i,e){i.uniform3iv(this.addr,e)}function zy(i,e){i.uniform4iv(this.addr,e)}function ky(i,e){i.uniform1uiv(this.addr,e)}function Hy(i,e){i.uniform2uiv(this.addr,e)}function Vy(i,e){i.uniform3uiv(this.addr,e)}function Gy(i,e){i.uniform4uiv(this.addr,e)}function Wy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hg,r[a])}function Xy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dg,r[a])}function qy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pg,r[a])}function Zy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fg,r[a])}function Yy(i){switch(i){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return Ny;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Hy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Zy}}var td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}},id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function jm(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),a=ed.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){jm(t,u===void 0?new td(o,i,e):new nd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new id(o),jm(t,d)),t=d}}}var La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ky(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function eg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $y=37297,Jy=0;function Qy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tg=new Dt;function jy(i){Xt._getMatrix(tg,Xt.workingColorSpace,i);let e=`mat3( ${tg.elements.map(t=>t.toFixed(4))} )`;switch(Xt.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ng(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qy(i.getShaderSource(e),a)}else return s}function eM(i,e){let t=jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tM(i,e){let t;switch(e){case kc:t="Linear";break;case Hc:t="Reinhard";break;case Vc:t="Cineon";break;case Gc:t="ACESFilmic";break;case Wc:t="AgX";break;case Aa:t="Neutral";break;case _m:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cu=new O;function nM(){Xt.getLuminanceCoefficients(Cu);let i=Cu.x.toFixed(4),e=Cu.y.toFixed(4),t=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zo(i){return i!==""}function ig(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace(aM,lM)}var oM=new Map;function lM(i,e){let t=Nt[e];if(t===void 0){let n=oM.get(e);if(n!==void 0)t=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sd(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(i){return i.replace(cM,uM)}function uM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ag(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function hM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===em?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ss&&(e="SHADOWMAP_TYPE_VSM"),e}function fM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Ir:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ir&&(e="ENVMAP_MODE_REFRACTION"),e}function pM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cf:e="ENVMAP_BLENDING_MULTIPLY";break;case vm:e="ENVMAP_BLENDING_MIX";break;case xm:e="ENVMAP_BLENDING_ADD";break}return e}function mM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=hM(t),u=fM(t),f=dM(t),d=pM(t),h=mM(t),m=iM(t),_=sM(r),S=s.createProgram(),v,p,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zo).join(`
`),p.length>0&&(p+=`
`)):(v=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),p=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?Nt.tonemapping_pars_fragment:"",t.toneMapping!==Ss?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),a=sd(a),a=ig(a,t),a=sg(a,t),o=sd(o),o=ig(o,t),o=sg(o,t),a=rg(a),o=rg(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=I+v+a,w=I+p+o,z=eg(s,s.VERTEX_SHADER,A),D=eg(s,s.FRAGMENT_SHADER,w);s.attachShader(S,z),s.attachShader(S,D),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function F(L){if(i.debug.checkShaderErrors){let oe=s.getProgramInfoLog(S).trim(),Z=s.getShaderInfoLog(z).trim(),Q=s.getShaderInfoLog(D).trim(),Y=!0,te=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,z,D);else{let he=ng(s,z,"vertex"),j=ng(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+oe+`
`+he+`
`+j)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(Z===""||Q==="")&&(te=!1);te&&(L.diagnostics={runnable:Y,programLog:oe,vertexShader:{log:Z,prefix:v},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(z),s.deleteShader(D),G=new La(s,S),R=rM(s,S)}let G;this.getUniforms=function(){return G===void 0&&F(this),G};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(S,$y)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=z,this.fragmentShader=D,this}var vM=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function xM(i,e,t,n,s,r,a){let o=new ya,c=new rd,u=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,b,L,oe,Z){let Q=oe.fog,Y=Z.geometry,te=R.isMeshStandardMaterial?oe.environment:null,he=(R.isMeshStandardMaterial?t:e).get(R.envMap||te),j=he&&he.mapping===ko?he.image.height:null,Me=_[R.type];R.precision!==null&&(m=s.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));let Ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=Ge!==void 0?Ge.length:0,Tt=0;Y.morphAttributes.position!==void 0&&(Tt=1),Y.morphAttributes.normal!==void 0&&(Tt=2),Y.morphAttributes.color!==void 0&&(Tt=3);let Zt,le,we,Ie;if(Me){let qt=as[Me];Zt=qt.vertexShader,le=qt.fragmentShader}else Zt=R.vertexShader,le=R.fragmentShader,c.update(R),we=c.getVertexShaderID(R),Ie=c.getFragmentShaderID(R);let xe=i.getRenderTarget(),Ze=i.state.buffers.depth.getReversed(),_t=Z.isInstancedMesh===!0,it=Z.isBatchedMesh===!0,Bt=!!R.map,ae=!!R.matcap,be=!!he,C=!!R.aoMap,Qe=!!R.lightMap,de=!!R.bumpMap,qe=!!R.normalMap,Te=!!R.displacementMap,mt=!!R.emissiveMap,Ae=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,X=R.clearcoat>0,ie=R.dispersion>0,pe=R.iridescence>0,se=R.sheen>0,He=R.transmission>0,Fe=M&&!!R.anisotropyMap,We=X&&!!R.clearcoatMap,xt=X&&!!R.clearcoatNormalMap,me=X&&!!R.clearcoatRoughnessMap,ye=pe&&!!R.iridescenceMap,lt=pe&&!!R.iridescenceThicknessMap,dt=se&&!!R.sheenColorMap,$e=se&&!!R.sheenRoughnessMap,Ot=!!R.specularMap,Ct=!!R.specularColorMap,Gt=!!R.specularIntensityMap,N=He&&!!R.transmissionMap,Ue=He&&!!R.thicknessMap,ee=!!R.gradientMap,ce=!!R.alphaMap,Oe=R.alphaTest>0,Ne=!!R.alphaHash,St=!!R.extensions,on=Ss;R.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(on=i.toneMapping);let Pn={shaderID:Me,shaderType:R.type,shaderName:R.name,vertexShader:Zt,fragmentShader:le,defines:R.defines,customVertexShaderID:we,customFragmentShaderID:Ie,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:it,batchingColor:it&&Z._colorsTexture!==null,instancing:_t,instancingColor:_t&&Z.instanceColor!==null,instancingMorph:_t&&Z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Er,alphaToCoverage:!!R.alphaToCoverage,map:Bt,matcap:ae,envMap:be,envMapMode:be&&he.mapping,envMapCubeUVHeight:j,aoMap:C,lightMap:Qe,bumpMap:de,normalMap:qe,displacementMap:h&&Te,emissiveMap:mt,normalMapObjectSpace:qe&&R.normalMapType===Em,normalMapTangentSpace:qe&&R.normalMapType===Sm,metalnessMap:Ae,roughnessMap:T,anisotropy:M,anisotropyMap:Fe,clearcoat:X,clearcoatMap:We,clearcoatNormalMap:xt,clearcoatRoughnessMap:me,dispersion:ie,iridescence:pe,iridescenceMap:ye,iridescenceThicknessMap:lt,sheen:se,sheenColorMap:dt,sheenRoughnessMap:$e,specularMap:Ot,specularColorMap:Ct,specularIntensityMap:Gt,transmission:He,transmissionMap:N,thicknessMap:Ue,gradientMap:ee,opaque:R.transparent===!1&&R.blending===Mr&&R.alphaToCoverage===!1,alphaMap:ce,alphaTest:Oe,alphaHash:Ne,combine:R.combine,mapUv:Bt&&S(R.map.channel),aoMapUv:C&&S(R.aoMap.channel),lightMapUv:Qe&&S(R.lightMap.channel),bumpMapUv:de&&S(R.bumpMap.channel),normalMapUv:qe&&S(R.normalMap.channel),displacementMapUv:Te&&S(R.displacementMap.channel),emissiveMapUv:mt&&S(R.emissiveMap.channel),metalnessMapUv:Ae&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:Fe&&S(R.anisotropyMap.channel),clearcoatMapUv:We&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:xt&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:$e&&S(R.sheenRoughnessMap.channel),specularMapUv:Ot&&S(R.specularMap.channel),specularColorMapUv:Ct&&S(R.specularColorMap.channel),specularIntensityMapUv:Gt&&S(R.specularIntensityMap.channel),transmissionMapUv:N&&S(R.transmissionMap.channel),thicknessMapUv:Ue&&S(R.thicknessMap.channel),alphaMapUv:ce&&S(R.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(qe||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!Y.attributes.uv&&(Bt||ce),fog:!!Q,useFog:R.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ze,skinning:Z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:Tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:on,decodeVideoTexture:Bt&&R.map.isVideoTexture===!0&&Xt.getTransfer(R.map.colorSpace)===en,decodeVideoTextureEmissive:mt&&R.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(R.emissiveMap.colorSpace)===en,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Fn,flipSided:R.side===Gn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:St&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&R.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Pn.vertexUv1s=u.has(1),Pn.vertexUv2s=u.has(2),Pn.vertexUv3s=u.has(3),u.clear(),Pn}function p(R){let b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(let L in R.defines)b.push(L),b.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(I(b,R),A(b,R),b.push(i.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function I(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function A(R,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),R.push(o.mask)}function w(R){let b=_[R.type],L;if(b){let oe=as[b];L=ws.clone(oe.uniforms)}else L=R.uniforms;return L}function z(R,b){let L;for(let oe=0,Z=f.length;oe<Z;oe++){let Q=f[oe];if(Q.cacheKey===b){L=Q,++L.usedTimes;break}}return L===void 0&&(L=new gM(i,b,R,r),f.push(L)),L}function D(R){if(--R.usedTimes===0){let b=f.indexOf(R);f[b]=f[f.length-1],f.pop(),R.destroy()}}function F(R){c.remove(R)}function G(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:w,acquireProgram:z,releaseProgram:D,releaseShaderCache:F,programs:f,dispose:G}}function _M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,m,_,S,v){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:m,groupOrder:_,renderOrder:d.renderOrder,z:S,group:v},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=S,p.group=v),e++,p}function o(d,h,m,_,S,v){let p=a(d,h,m,_,S,v);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,h,m,_,S,v){let p=a(d,h,m,_,S,v);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function u(d,h){t.length>1&&t.sort(d||yM),n.length>1&&n.sort(h||og),s.length>1&&s.sort(h||og)}function f(){for(let d=e,h=i.length;d<h;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lg,i.set(n,[a])):s>=r.length?(a=new lg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new wt};break;case"SpotLight":t={position:new O,direction:new O,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var EM=0;function wM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TM(i){let e=new bM,t=SM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);let s=new O,r=new vn,a=new vn;function o(u){let f=0,d=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,_=0,S=0,v=0,p=0,I=0,A=0,w=0,z=0,D=0,F=0;u.sort(wM);for(let R=0,b=u.length;R<b;R++){let L=u[R],oe=L.color,Z=L.intensity,Q=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=oe.r*Z,d+=oe.g*Z,h+=oe.b*Z;else if(L.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(L.sh.coefficients[te],Z);F++}else if(L.isDirectionalLight){let te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let he=L.shadow,j=t.get(L);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=L.shadow.matrix,I++}n.directional[m]=te,m++}else if(L.isSpotLight){let te=e.get(L);te.position.setFromMatrixPosition(L.matrixWorld),te.color.copy(oe).multiplyScalar(Z),te.distance=Q,te.coneCos=Math.cos(L.angle),te.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),te.decay=L.decay,n.spot[S]=te;let he=L.shadow;if(L.map&&(n.spotLightMap[z]=L.map,z++,he.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[S]=he.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=Y,w++}S++}else if(L.isRectAreaLight){let te=e.get(L);te.color.copy(oe).multiplyScalar(Z),te.halfWidth.set(L.width*.5,0,0),te.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=te,v++}else if(L.isPointLight){let te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),te.distance=L.distance,te.decay=L.decay,L.castShadow){let he=L.shadow,j=t.get(L);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,j.shadowCameraNear=he.camera.near,j.shadowCameraFar=he.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=L.shadow.matrix,A++}n.point[_]=te,_++}else if(L.isHemisphereLight){let te=e.get(L);te.skyColor.copy(L.color).multiplyScalar(Z),te.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[p]=te,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let G=n.hash;(G.directionalLength!==m||G.pointLength!==_||G.spotLength!==S||G.rectAreaLength!==v||G.hemiLength!==p||G.numDirectionalShadows!==I||G.numPointShadows!==A||G.numSpotShadows!==w||G.numSpotMaps!==z||G.numLightProbes!==F)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=v,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=w+z-D,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=F,G.directionalLength=m,G.pointLength=_,G.spotLength=S,G.rectAreaLength=v,G.hemiLength=p,G.numDirectionalShadows=I,G.numPointShadows=A,G.numSpotShadows=w,G.numSpotMaps=z,G.numLightProbes=F,n.version=EM++)}function c(u,f){let d=0,h=0,m=0,_=0,S=0,v=f.matrixWorldInverse;for(let p=0,I=u.length;p<I;p++){let A=u[p];if(A.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),d++}else if(A.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),m++}else if(A.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),h++}else if(A.isHemisphereLight){let w=n.hemi[S];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(v),S++}}}return{setup:o,setupView:c,state:n}}function cg(i){let e=new TM(i),t=[],n=[];function s(f){u.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function AM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cg(i),e.set(s,[o])):r>=a.length?(o=new cg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`;function PM(i,e,t){let n=new So,s=new Ee,r=new Ee,a=new nn,o=new _c({depthPacking:bm}),c=new yc,u={},f=t.maxTextureSize,d={[Wi]:Gn,[Gn]:Wi,[Fn]:Fn},h=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new $t(_,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let p=this.type;this.render=function(D,F,G){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let R=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),oe=i.state;oe.setBlending(Xi),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);let Z=p!==ss&&this.type===ss,Q=p===ss&&this.type!==ss;for(let Y=0,te=D.length;Y<te;Y++){let he=D[Y],j=he.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Me=j.getFrameExtents();if(s.multiply(Me),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Me.x),s.x=r.x*Me.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Me.y),s.y=r.y*Me.y,j.mapSize.y=r.y)),j.map===null||Z===!0||Q===!0){let Je=this.type!==ss?{minFilter:jn,magFilter:jn}:{};j.map!==null&&j.map.dispose(),j.map=new Un(s.x,s.y,Je),j.map.texture.name=he.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Ge=j.getViewportCount();for(let Je=0;Je<Ge;Je++){let Tt=j.getViewport(Je);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),oe.viewport(a),j.updateMatrices(he,Je),n=j.getFrustum(),w(F,G,j.camera,he,this.type)}j.isPointLightShadow!==!0&&this.type===ss&&I(j,G),j.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(R,b,L)};function I(D,F){let G=e.update(S);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Un(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(F,null,G,h,S,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(F,null,G,m,S,null)}function A(D,F,G,R){let b=null,L=G.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(L!==void 0)b=L;else if(b=G.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let oe=b.uuid,Z=F.uuid,Q=u[oe];Q===void 0&&(Q={},u[oe]=Q);let Y=Q[Z];Y===void 0&&(Y=b.clone(),Q[Z]=Y,F.addEventListener("dispose",z)),b=Y}if(b.visible=F.visible,b.wireframe=F.wireframe,R===ss?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:d[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,G.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let oe=i.properties.get(b);oe.light=G}return b}function w(D,F,G,R,b){if(D.visible===!1)return;if(D.layers.test(F.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===ss)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,D.matrixWorld);let Z=e.update(D),Q=D.material;if(Array.isArray(Q)){let Y=Z.groups;for(let te=0,he=Y.length;te<he;te++){let j=Y[te],Me=Q[j.materialIndex];if(Me&&Me.visible){let Ge=A(D,Me,R,b);D.onBeforeShadow(i,D,F,G,Z,Ge,j),i.renderBufferDirect(G,null,Z,Ge,D,j),D.onAfterShadow(i,D,F,G,Z,Ge,j)}}}else if(Q.visible){let Y=A(D,Q,R,b);D.onBeforeShadow(i,D,F,G,Z,Y,null),i.renderBufferDirect(G,null,Z,Y,D,null),D.onAfterShadow(i,D,F,G,Z,Y,null)}}let oe=D.children;for(let Z=0,Q=oe.length;Z<Q;Z++)w(oe[Z],F,G,R,b)}function z(D){D.target.removeEventListener("dispose",z);for(let G in u){let R=u[G],b=D.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}var IM={[Dc]:Uc,[Fc]:Oc,[Nc]:zc,[br]:Bc,[Uc]:Dc,[Oc]:Fc,[zc]:Nc,[Bc]:br};function LM(i,e){function t(){let N=!1,Ue=new nn,ee=null,ce=new nn(0,0,0,0);return{setMask:function(Oe){ee!==Oe&&!N&&(i.colorMask(Oe,Oe,Oe,Oe),ee=Oe)},setLocked:function(Oe){N=Oe},setClear:function(Oe,Ne,St,on,Pn){Pn===!0&&(Oe*=on,Ne*=on,St*=on),Ue.set(Oe,Ne,St,on),ce.equals(Ue)===!1&&(i.clearColor(Oe,Ne,St,on),ce.copy(Ue))},reset:function(){N=!1,ee=null,ce.set(-1,0,0,0)}}}function n(){let N=!1,Ue=!1,ee=null,ce=null,Oe=null;return{setReversed:function(Ne){if(Ue!==Ne){let St=e.get("EXT_clip_control");Ue?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);let on=Oe;Oe=null,this.setClear(on)}Ue=Ne},getReversed:function(){return Ue},setTest:function(Ne){Ne?xe(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(Ne){ee!==Ne&&!N&&(i.depthMask(Ne),ee=Ne)},setFunc:function(Ne){if(Ue&&(Ne=IM[Ne]),ce!==Ne){switch(Ne){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){Oe!==Ne&&(Ue&&(Ne=1-Ne),i.clearDepth(Ne),Oe=Ne)},reset:function(){N=!1,ee=null,ce=null,Oe=null,Ue=!1}}}function s(){let N=!1,Ue=null,ee=null,ce=null,Oe=null,Ne=null,St=null,on=null,Pn=null;return{setTest:function(qt){N||(qt?xe(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(qt){Ue!==qt&&!N&&(i.stencilMask(qt),Ue=qt)},setFunc:function(qt,ni,Ei){(ee!==qt||ce!==ni||Oe!==Ei)&&(i.stencilFunc(qt,ni,Ei),ee=qt,ce=ni,Oe=Ei)},setOp:function(qt,ni,Ei){(Ne!==qt||St!==ni||on!==Ei)&&(i.stencilOp(qt,ni,Ei),Ne=qt,St=ni,on=Ei)},setLocked:function(qt){N=qt},setClear:function(qt){Pn!==qt&&(i.clearStencil(qt),Pn=qt)},reset:function(){N=!1,Ue=null,ee=null,ce=null,Oe=null,Ne=null,St=null,on=null,Pn=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,u=new WeakMap,f={},d={},h=new WeakMap,m=[],_=null,S=!1,v=null,p=null,I=null,A=null,w=null,z=null,D=null,F=new wt(0,0,0),G=0,R=!1,b=null,L=null,oe=null,Z=null,Q=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,he=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=he>=1):j.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=he>=2);let Me=null,Ge={},Je=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Zt=new nn().fromArray(Je),le=new nn().fromArray(Tt);function we(N,Ue,ee,ce){let Oe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(N,Ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ee;St++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Ue,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Ue+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Ne}let Ie={};Ie[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(br),de(!1),qe(wf),xe(i.CULL_FACE),C(Xi);function xe(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Ze(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function _t(N,Ue){return d[N]!==Ue?(i.bindFramebuffer(N,Ue),d[N]=Ue,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ue),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ue),!0):!1}function it(N,Ue){let ee=m,ce=!1;if(N){ee=h.get(Ue),ee===void 0&&(ee=[],h.set(Ue,ee));let Oe=N.textures;if(ee.length!==Oe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,St=Oe.length;Ne<St;Ne++)ee[Ne]=i.COLOR_ATTACHMENT0+Ne;ee.length=Oe.length,ce=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ee)}function Bt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let ae={[Ys]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};ae[im]=i.MIN,ae[sm]=i.MAX;let be={[rm]:i.ZERO,[Lc]:i.ONE,[am]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[um]:i.DST_COLOR,[lm]:i.DST_ALPHA,[om]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[dm]:i.CONSTANT_COLOR,[pm]:i.ONE_MINUS_CONSTANT_COLOR,[mm]:i.CONSTANT_ALPHA,[gm]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,Ue,ee,ce,Oe,Ne,St,on,Pn,qt){if(N===Xi){S===!0&&(Ze(i.BLEND),S=!1);return}if(S===!1&&(xe(i.BLEND),S=!0),N!==Ic){if(N!==v||qt!==R){if((p!==Ys||w!==Ys)&&(i.blendEquation(i.FUNC_ADD),p=Ys,w=Ys),qt)switch(N){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}I=null,A=null,z=null,D=null,F.set(0,0,0),G=0,v=N,R=qt}return}Oe=Oe||Ue,Ne=Ne||ee,St=St||ce,(Ue!==p||Oe!==w)&&(i.blendEquationSeparate(ae[Ue],ae[Oe]),p=Ue,w=Oe),(ee!==I||ce!==A||Ne!==z||St!==D)&&(i.blendFuncSeparate(be[ee],be[ce],be[Ne],be[St]),I=ee,A=ce,z=Ne,D=St),(on.equals(F)===!1||Pn!==G)&&(i.blendColor(on.r,on.g,on.b,Pn),F.copy(on),G=Pn),v=N,R=!1}function Qe(N,Ue){N.side===Fn?Ze(i.CULL_FACE):xe(i.CULL_FACE);let ee=N.side===Gn;Ue&&(ee=!ee),de(ee),N.blending===Mr&&N.transparent===!1?C(Xi):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;o.setTest(ce),ce&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function qe(N){N!==Qp?(xe(i.CULL_FACE),N!==L&&(N===wf?i.cullFace(i.BACK):N===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),L=N}function Te(N){N!==oe&&(te&&i.lineWidth(N),oe=N)}function mt(N,Ue,ee){N?(xe(i.POLYGON_OFFSET_FILL),(Z!==Ue||Q!==ee)&&(i.polygonOffset(Ue,ee),Z=Ue,Q=ee)):Ze(i.POLYGON_OFFSET_FILL)}function Ae(N){N?xe(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+Y-1),Me!==N&&(i.activeTexture(N),Me=N)}function M(N,Ue,ee){ee===void 0&&(Me===null?ee=i.TEXTURE0+Y-1:ee=Me);let ce=Ge[ee];ce===void 0&&(ce={type:void 0,texture:void 0},Ge[ee]=ce),(ce.type!==N||ce.texture!==Ue)&&(Me!==ee&&(i.activeTexture(ee),Me=ee),i.bindTexture(N,Ue||Ie[N]),ce.type=N,ce.texture=Ue)}function X(){let N=Ge[Me];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(N){Zt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Zt.copy(N))}function $e(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function Ot(N,Ue){let ee=u.get(Ue);ee===void 0&&(ee=new WeakMap,u.set(Ue,ee));let ce=ee.get(N);ce===void 0&&(ce=i.getUniformBlockIndex(Ue,N.name),ee.set(N,ce))}function Ct(N,Ue){let ce=u.get(Ue).get(N);c.get(Ue)!==ce&&(i.uniformBlockBinding(Ue,ce,N.__bindingPointIndex),c.set(Ue,ce))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Me=null,Ge={},d={},h=new WeakMap,m=[],_=null,S=!1,v=null,p=null,I=null,A=null,w=null,z=null,D=null,F=new wt(0,0,0),G=0,R=!1,b=null,L=null,oe=null,Z=null,Q=null,Zt.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Ze,bindFramebuffer:_t,drawBuffers:it,useProgram:Bt,setBlending:C,setMaterial:Qe,setFlipSided:de,setCullFace:qe,setLineWidth:Te,setPolygonOffset:mt,setScissorTest:Ae,activeTexture:T,bindTexture:M,unbindTexture:X,compressedTexImage2D:ie,compressedTexImage3D:pe,texImage2D:ye,texImage3D:lt,updateUBOMapping:Ot,uniformBlockBinding:Ct,texStorage2D:xt,texStorage3D:me,texSubImage2D:se,texSubImage3D:He,compressedTexSubImage2D:Fe,compressedTexSubImage3D:We,scissor:dt,viewport:$e,reset:Gt}}function DM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,f=new WeakMap,d,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,M){return m?new OffscreenCanvas(T,M):_a("canvas")}function S(T,M,X){let ie=1,pe=Ae(T);if((pe.width>X||pe.height>X)&&(ie=X/Math.max(pe.width,pe.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(ie*pe.width),He=Math.floor(ie*pe.height);d===void 0&&(d=_(se,He));let Fe=M?_(se,He):d;return Fe.width=se,Fe.height=He,Fe.getContext("2d").drawImage(T,0,0,se,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+He+")."),Fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),T;return T}function v(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,X,ie,pe=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se=M;if(M===i.RED&&(X===i.FLOAT&&(se=i.R32F),X===i.HALF_FLOAT&&(se=i.R16F),X===i.UNSIGNED_BYTE&&(se=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.R8UI),X===i.UNSIGNED_SHORT&&(se=i.R16UI),X===i.UNSIGNED_INT&&(se=i.R32UI),X===i.BYTE&&(se=i.R8I),X===i.SHORT&&(se=i.R16I),X===i.INT&&(se=i.R32I)),M===i.RG&&(X===i.FLOAT&&(se=i.RG32F),X===i.HALF_FLOAT&&(se=i.RG16F),X===i.UNSIGNED_BYTE&&(se=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RG8UI),X===i.UNSIGNED_SHORT&&(se=i.RG16UI),X===i.UNSIGNED_INT&&(se=i.RG32UI),X===i.BYTE&&(se=i.RG8I),X===i.SHORT&&(se=i.RG16I),X===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGB8UI),X===i.UNSIGNED_SHORT&&(se=i.RGB16UI),X===i.UNSIGNED_INT&&(se=i.RGB32UI),X===i.BYTE&&(se=i.RGB8I),X===i.SHORT&&(se=i.RGB16I),X===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),X===i.UNSIGNED_INT&&(se=i.RGBA32UI),X===i.BYTE&&(se=i.RGBA8I),X===i.SHORT&&(se=i.RGBA16I),X===i.INT&&(se=i.RGBA32I)),M===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),M===i.RGBA){let He=pe?po:Xt.getTransfer(ie);X===i.FLOAT&&(se=i.RGBA32F),X===i.HALF_FLOAT&&(se=i.RGBA16F),X===i.UNSIGNED_BYTE&&(se=He===en?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function w(T,M){let X;return T?M===null||M===nr||M===Lr?X=i.DEPTH24_STENCIL8:M===Ui?X=i.DEPTH32F_STENCIL8:M===Ra&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===nr||M===Lr?X=i.DEPTH_COMPONENT24:M===Ui?X=i.DEPTH_COMPONENT32F:M===Ra&&(X=i.DEPTH_COMPONENT16),X}function z(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==jn&&T.minFilter!==Mi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function D(T){let M=T.target;M.removeEventListener("dispose",D),G(M),M.isVideoTexture&&f.delete(M)}function F(T){let M=T.target;M.removeEventListener("dispose",F),b(M)}function G(T){let M=n.get(T);if(M.__webglInit===void 0)return;let X=T.source,ie=h.get(X);if(ie){let pe=ie[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&R(T),Object.keys(ie).length===0&&h.delete(X)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let X=T.source,ie=h.get(X);delete ie[M.__cacheKey],a.memory.textures--}function b(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let pe=0;pe<M.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[ie]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=T.textures;for(let ie=0,pe=X.length;ie<pe;ie++){let se=n.get(X[ie]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(X[ie])}n.remove(T)}let L=0;function oe(){L=0}function Z(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Q(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Y(T,M){let X=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let ie=T.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,T,M);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function te(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){le(X,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function he(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){le(X,T,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function j(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){we(X,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Me={[jl]:i.REPEAT,[Zs]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},Ge={[jn]:i.NEAREST,[ym]:i.NEAREST_MIPMAP_NEAREST,[Ho]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},Je={[wm]:i.NEVER,[Im]:i.ALWAYS,[Tm]:i.LESS,[Hf]:i.LEQUAL,[Am]:i.EQUAL,[Pm]:i.GEQUAL,[Rm]:i.GREATER,[Cm]:i.NOTEQUAL};function Tt(T,M){if(M.type===Ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mi||M.magFilter===Zc||M.magFilter===Ho||M.magFilter===tr||M.minFilter===Mi||M.minFilter===Zc||M.minFilter===Ho||M.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Me[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Me[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Me[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ge[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ge[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jn||M.minFilter!==Ho&&M.minFilter!==tr||M.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Zt(T,M){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",D));let ie=M.source,pe=h.get(ie);pe===void 0&&(pe={},h.set(ie,pe));let se=Q(M);if(se!==T.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),pe[se].usedTimes++;let He=pe[T.__cacheKey];He!==void 0&&(pe[T.__cacheKey].usedTimes--,He.usedTimes===0&&R(M)),T.__cacheKey=se,T.__webglTexture=pe[se].texture}return X}function le(T,M,X){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);let pe=Zt(T,M),se=M.source;t.bindTexture(ie,T.__webglTexture,i.TEXTURE0+X);let He=n.get(se);if(se.version!==He.__version||pe===!0){t.activeTexture(i.TEXTURE0+X);let Fe=Xt.getPrimaries(Xt.workingColorSpace),We=M.colorSpace===Es?null:Xt.getPrimaries(M.colorSpace),xt=M.colorSpace===Es||Fe===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let me=S(M.image,!1,s.maxTextureSize);me=mt(M,me);let ye=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),dt=A(M.internalFormat,ye,lt,M.colorSpace,M.isVideoTexture);Tt(ie,M);let $e,Ot=M.mipmaps,Ct=M.isVideoTexture!==!0,Gt=He.__version===void 0||pe===!0,N=se.dataReady,Ue=z(M,me);if(M.isDepthTexture)dt=w(M.format===Sr,M.type),Gt&&(Ct?t.texStorage2D(i.TEXTURE_2D,1,dt,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,dt,me.width,me.height,0,ye,lt,null));else if(M.isDataTexture)if(Ot.length>0){Ct&&Gt&&t.texStorage2D(i.TEXTURE_2D,Ue,dt,Ot[0].width,Ot[0].height);for(let ee=0,ce=Ot.length;ee<ce;ee++)$e=Ot[ee],Ct?N&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,$e.width,$e.height,ye,lt,$e.data):t.texImage2D(i.TEXTURE_2D,ee,dt,$e.width,$e.height,0,ye,lt,$e.data);M.generateMipmaps=!1}else Ct?(Gt&&t.texStorage2D(i.TEXTURE_2D,Ue,dt,me.width,me.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,ye,lt,me.data)):t.texImage2D(i.TEXTURE_2D,0,dt,me.width,me.height,0,ye,lt,me.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ct&&Gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,dt,Ot[0].width,Ot[0].height,me.depth);for(let ee=0,ce=Ot.length;ee<ce;ee++)if($e=Ot[ee],M.format!==pi)if(ye!==null)if(Ct){if(N)if(M.layerUpdates.size>0){let Oe=Yf($e.width,$e.height,M.format,M.type);for(let Ne of M.layerUpdates){let St=$e.data.subarray(Ne*Oe/$e.data.BYTES_PER_ELEMENT,(Ne+1)*Oe/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,$e.width,$e.height,1,ye,St)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,$e.width,$e.height,me.depth,ye,$e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,dt,$e.width,$e.height,me.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,$e.width,$e.height,me.depth,ye,lt,$e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,dt,$e.width,$e.height,me.depth,0,ye,lt,$e.data)}else{Ct&&Gt&&t.texStorage2D(i.TEXTURE_2D,Ue,dt,Ot[0].width,Ot[0].height);for(let ee=0,ce=Ot.length;ee<ce;ee++)$e=Ot[ee],M.format!==pi?ye!==null?Ct?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,$e.width,$e.height,ye,$e.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,dt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?N&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,$e.width,$e.height,ye,lt,$e.data):t.texImage2D(i.TEXTURE_2D,ee,dt,$e.width,$e.height,0,ye,lt,$e.data)}else if(M.isDataArrayTexture)if(Ct){if(Gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,dt,me.width,me.height,me.depth),N)if(M.layerUpdates.size>0){let ee=Yf(me.width,me.height,M.format,M.type);for(let ce of M.layerUpdates){let Oe=me.data.subarray(ce*ee/me.data.BYTES_PER_ELEMENT,(ce+1)*ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,me.width,me.height,1,ye,lt,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ye,lt,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,me.width,me.height,me.depth,0,ye,lt,me.data);else if(M.isData3DTexture)Ct?(Gt&&t.texStorage3D(i.TEXTURE_3D,Ue,dt,me.width,me.height,me.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ye,lt,me.data)):t.texImage3D(i.TEXTURE_3D,0,dt,me.width,me.height,me.depth,0,ye,lt,me.data);else if(M.isFramebufferTexture){if(Gt)if(Ct)t.texStorage2D(i.TEXTURE_2D,Ue,dt,me.width,me.height);else{let ee=me.width,ce=me.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,dt,ee,ce,0,ye,lt,null),ee>>=1,ce>>=1}}else if(Ot.length>0){if(Ct&&Gt){let ee=Ae(Ot[0]);t.texStorage2D(i.TEXTURE_2D,Ue,dt,ee.width,ee.height)}for(let ee=0,ce=Ot.length;ee<ce;ee++)$e=Ot[ee],Ct?N&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ye,lt,$e):t.texImage2D(i.TEXTURE_2D,ee,dt,ye,lt,$e);M.generateMipmaps=!1}else if(Ct){if(Gt){let ee=Ae(me);t.texStorage2D(i.TEXTURE_2D,Ue,dt,ee.width,ee.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,lt,me)}else t.texImage2D(i.TEXTURE_2D,0,dt,ye,lt,me);v(M)&&p(ie),He.__version=se.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function we(T,M,X){if(M.image.length!==6)return;let ie=Zt(T,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let se=n.get(pe);if(pe.version!==se.__version||ie===!0){t.activeTexture(i.TEXTURE0+X);let He=Xt.getPrimaries(Xt.workingColorSpace),Fe=M.colorSpace===Es?null:Xt.getPrimaries(M.colorSpace),We=M.colorSpace===Es||He===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let xt=M.isCompressedTexture||M.image[0].isCompressedTexture,me=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let ce=0;ce<6;ce++)!xt&&!me?ye[ce]=S(M.image[ce],!0,s.maxCubemapSize):ye[ce]=me?M.image[ce].image:M.image[ce],ye[ce]=mt(M,ye[ce]);let lt=ye[0],dt=r.convert(M.format,M.colorSpace),$e=r.convert(M.type),Ot=A(M.internalFormat,dt,$e,M.colorSpace),Ct=M.isVideoTexture!==!0,Gt=se.__version===void 0||ie===!0,N=pe.dataReady,Ue=z(M,lt);Tt(i.TEXTURE_CUBE_MAP,M);let ee;if(xt){Ct&&Gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ot,lt.width,lt.height);for(let ce=0;ce<6;ce++){ee=ye[ce].mipmaps;for(let Oe=0;Oe<ee.length;Oe++){let Ne=ee[Oe];M.format!==pi?dt!==null?Ct?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Ne.width,Ne.height,dt,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Ot,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Ne.width,Ne.height,dt,$e,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Ot,Ne.width,Ne.height,0,dt,$e,Ne.data)}}}else{if(ee=M.mipmaps,Ct&&Gt){ee.length>0&&Ue++;let ce=Ae(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ot,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(me){Ct?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ye[ce].width,ye[ce].height,dt,$e,ye[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ot,ye[ce].width,ye[ce].height,0,dt,$e,ye[ce].data);for(let Oe=0;Oe<ee.length;Oe++){let St=ee[Oe].image[ce].image;Ct?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,St.width,St.height,dt,$e,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Ot,St.width,St.height,0,dt,$e,St.data)}}else{Ct?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,dt,$e,ye[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ot,dt,$e,ye[ce]);for(let Oe=0;Oe<ee.length;Oe++){let Ne=ee[Oe];Ct?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,dt,$e,Ne.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Ot,dt,$e,Ne.image[ce])}}}v(M)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ie(T,M,X,ie,pe,se){let He=r.convert(X.format,X.colorSpace),Fe=r.convert(X.type),We=A(X.internalFormat,He,Fe,X.colorSpace),xt=n.get(M),me=n.get(X);if(me.__renderTarget=M,!xt.__hasExternalTextures){let ye=Math.max(1,M.width>>se),lt=Math.max(1,M.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,We,ye,lt,M.depth,0,He,Fe,null):t.texImage2D(pe,se,We,ye,lt,0,He,Fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,pe,me.__webglTexture,0,de(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,pe,me.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(T,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ie=M.depthTexture,pe=ie&&ie.isDepthTexture?ie.type:null,se=w(M.stencilBuffer,pe),He=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=de(M);qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,se,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,T)}else{let ie=M.textures;for(let pe=0;pe<ie.length;pe++){let se=ie[pe],He=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),We=A(se.internalFormat,He,Fe,se.colorSpace),xt=de(M);X&&qe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,We,M.width,M.height):qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,We,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,We,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let pe=ie.__webglTexture,se=de(M);if(M.depthTexture.format===yr)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(M.depthTexture.format===Sr)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function _t(T){let M=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",pe)};ie.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=ie}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ze(M.__webglFramebuffer,T)}else if(X){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),xe(M.__webglDepthbuffer[ie],T,!1);else{let pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),xe(M.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,M,X){let ie=n.get(T);M!==void 0&&Ie(ie.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&_t(T)}function Bt(T){let M=T.texture,X=n.get(T),ie=n.get(M);T.addEventListener("dispose",F);let pe=T.textures,se=T.isWebGLCubeRenderTarget===!0,He=pe.length>1;if(He||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,a.memory.textures++),se){X.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[Fe]=[];for(let We=0;We<M.mipmaps.length;We++)X.__webglFramebuffer[Fe][We]=i.createFramebuffer()}else X.__webglFramebuffer[Fe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let Fe=0;Fe<M.mipmaps.length;Fe++)X.__webglFramebuffer[Fe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(He)for(let Fe=0,We=pe.length;Fe<We;Fe++){let xt=n.get(pe[Fe]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&qe(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Fe=0;Fe<pe.length;Fe++){let We=pe[Fe];X.__webglColorRenderbuffer[Fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Fe]);let xt=r.convert(We.format,We.colorSpace),me=r.convert(We.type),ye=A(We.internalFormat,xt,me,We.colorSpace,T.isXRRenderTarget===!0),lt=de(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,X.__webglColorRenderbuffer[Fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,M);for(let Fe=0;Fe<6;Fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let We=0;We<M.mipmaps.length;We++)Ie(X.__webglFramebuffer[Fe][We],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,We);else Ie(X.__webglFramebuffer[Fe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);v(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Fe=0,We=pe.length;Fe<We;Fe++){let xt=pe[Fe],me=n.get(xt);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),Tt(i.TEXTURE_2D,xt),Ie(X.__webglFramebuffer,T,xt,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,0),v(xt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Fe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Fe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ie.__webglTexture),Tt(Fe,M),M.mipmaps&&M.mipmaps.length>0)for(let We=0;We<M.mipmaps.length;We++)Ie(X.__webglFramebuffer[We],T,M,i.COLOR_ATTACHMENT0,Fe,We);else Ie(X.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Fe,0);v(M)&&p(Fe),t.unbindTexture()}T.depthBuffer&&_t(T)}function ae(T){let M=T.textures;for(let X=0,ie=M.length;X<ie;X++){let pe=M[X];if(v(pe)){let se=I(T),He=n.get(pe).__webglTexture;t.bindTexture(se,He),p(se),t.unbindTexture()}}}let be=[],C=[];function Qe(T){if(T.samples>0){if(qe(T)===!1){let M=T.textures,X=T.width,ie=T.height,pe=i.COLOR_BUFFER_BIT,se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(T),Fe=M.length>1;if(Fe)for(let We=0;We<M.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let We=0;We<M.length;We++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[We]);let xt=n.get(M[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,X,ie,0,0,X,ie,pe,i.NEAREST),c===!0&&(be.length=0,C.length=0,be.push(i.COLOR_ATTACHMENT0+We),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push(se),C.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Fe)for(let We=0;We<M.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,He.__webglColorRenderbuffer[We]);let xt=n.get(M[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,xt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(T){return Math.min(s.maxSamples,T.samples)}function qe(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(T){let M=a.render.frame;f.get(T)!==M&&(f.set(T,M),T.update())}function mt(T,M){let X=T.colorSpace,ie=T.format,pe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==Er&&X!==Es&&(Xt.getTransfer(X)===en?(ie!==pi||pe!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Ae(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=oe,this.setTexture2D=Y,this.setTexture2DArray=te,this.setTexture3D=he,this.setTextureCube=j,this.rebindTextures=it,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=qe}function UM(i,e){function t(n,s=Es){let r,a=Xt.getTransfer(s);if(n===rs)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===If)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===pi)return i.RGBA;if(n===Nf)return i.LUMINANCE;if(n===Bf)return i.LUMINANCE_ALPHA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Of)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===zf)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===Vo||n===Go||n===Wo||n===Xo)if(a===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eu||n===tu||n===nu||n===iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===su||n===ru||n===au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===su||n===ru)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===au)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ou||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu||n===gu||n===vu||n===xu||n===_u||n===yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ou)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Mu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kf||n===Su||n===Eu||n===wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var FM={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),p=this._getHandJoint(u,S);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),m=.02,_=.005;u.inputState.pinching&&h>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(FM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new is;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ei,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:NM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,f=null,d=null,h=null,m=null,_=null,S=new od,v=t.getContextAttributes(),p=null,I=null,A=[],w=[],z=new Ee,D=null,F=new Qn;F.viewport=new nn;let G=new Qn;G.viewport=new nn;let R=[F,G],b=new Pc,L=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let we=A[le];return we===void 0&&(we=new Yo,A[le]=we),we.getTargetRaySpace()},this.getControllerGrip=function(le){let we=A[le];return we===void 0&&(we=new Yo,A[le]=we),we.getGripSpace()},this.getHand=function(le){let we=A[le];return we===void 0&&(we=new Yo,A[le]=we),we.getHandSpace()};function Z(le){let we=w.indexOf(le.inputSource);if(we===-1)return;let Ie=A[we];Ie!==void 0&&(Ie.update(le.inputSource,le.frame,u||a),Ie.dispatchEvent({type:le.type,data:le.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Y);for(let le=0;le<A.length;le++){let we=w[le];we!==null&&(w[le]=null,A[le].disconnect(we))}L=null,oe=null,S.reset(),e.setRenderTarget(p),m=null,h=null,d=null,s=null,I=null,Zt.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new Un(m.framebufferWidth,m.framebufferHeight,{format:pi,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let we=null,Ie=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Sr:yr,Ie=v.stencil?Lr:nr);let Ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),I=new Un(h.textureWidth,h.textureHeight,{format:pi,type:rs,depthTexture:new wo(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Y(le){for(let we=0;we<le.removed.length;we++){let Ie=le.removed[we],xe=w.indexOf(Ie);xe>=0&&(w[xe]=null,A[xe].disconnect(Ie))}for(let we=0;we<le.added.length;we++){let Ie=le.added[we],xe=w.indexOf(Ie);if(xe===-1){for(let _t=0;_t<A.length;_t++)if(_t>=w.length){w.push(Ie),xe=_t;break}else if(w[_t]===null){w[_t]=Ie,xe=_t;break}if(xe===-1)break}let Ze=A[xe];Ze&&Ze.connect(Ie)}}let te=new O,he=new O;function j(le,we,Ie){te.setFromMatrixPosition(we.matrixWorld),he.setFromMatrixPosition(Ie.matrixWorld);let xe=te.distanceTo(he),Ze=we.projectionMatrix.elements,_t=Ie.projectionMatrix.elements,it=Ze[14]/(Ze[10]-1),Bt=Ze[14]/(Ze[10]+1),ae=(Ze[9]+1)/Ze[5],be=(Ze[9]-1)/Ze[5],C=(Ze[8]-1)/Ze[0],Qe=(_t[8]+1)/_t[0],de=it*C,qe=it*Qe,Te=xe/(-C+Qe),mt=Te*-C;if(we.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(mt),le.translateZ(Te),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Ze[10]===-1)le.projectionMatrix.copy(we.projectionMatrix),le.projectionMatrixInverse.copy(we.projectionMatrixInverse);else{let Ae=it+Te,T=Bt+Te,M=de-mt,X=qe+(xe-mt),ie=ae*Bt/T*Ae,pe=be*Bt/T*Ae;le.projectionMatrix.makePerspective(M,X,ie,pe,Ae,T),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Me(le,we){we===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(we.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let we=le.near,Ie=le.far;S.texture!==null&&(S.depthNear>0&&(we=S.depthNear),S.depthFar>0&&(Ie=S.depthFar)),b.near=G.near=F.near=we,b.far=G.far=F.far=Ie,(L!==b.near||oe!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,oe=b.far),F.layers.mask=le.layers.mask|2,G.layers.mask=le.layers.mask|4,b.layers.mask=F.layers.mask|G.layers.mask;let xe=le.parent,Ze=b.cameras;Me(b,xe);for(let _t=0;_t<Ze.length;_t++)Me(Ze[_t],xe);Ze.length===2?j(b,F,G):b.projectionMatrix.copy(F.projectionMatrix),Ge(le,b,xe)};function Ge(le,we,Ie){Ie===null?le.matrix.copy(we.matrixWorld):(le.matrix.copy(Ie.matrixWorld),le.matrix.invert(),le.matrix.multiply(we.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(we.projectionMatrix),le.projectionMatrixInverse.copy(we.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=nc*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(le){c=le,h!==null&&(h.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(b)};let Je=null;function Tt(le,we){if(f=we.getViewerPose(u||a),_=we,f!==null){let Ie=f.views;m!==null&&(e.setRenderTargetFramebuffer(I,m.framebuffer),e.setRenderTarget(I));let xe=!1;Ie.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let _t=0;_t<Ie.length;_t++){let it=Ie[_t],Bt=null;if(m!==null)Bt=m.getViewport(it);else{let be=d.getViewSubImage(h,it);Bt=be.viewport,_t===0&&(e.setRenderTargetTextures(I,be.colorTexture,h.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(I))}let ae=R[_t];ae===void 0&&(ae=new Qn,ae.layers.enable(_t),ae.viewport=new nn,R[_t]=ae),ae.matrix.fromArray(it.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(it.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),_t===0&&(b.matrix.copy(ae.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(ae)}let Ze=s.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")){let _t=d.getDepthInformation(Ie[0]);_t&&_t.isValid&&_t.texture&&S.init(e,_t,s.renderState)}}for(let Ie=0;Ie<A.length;Ie++){let xe=w[Ie],Ze=A[Ie];xe!==null&&Ze!==void 0&&Ze.update(xe,we,u||a)}Je&&Je(le,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),_=null}let Zt=new ug;Zt.setAnimationLoop(Tt),this.setAnimationLoop=function(le){Je=le},this.dispose=function(){}}},Nr=new Li,OM=new vn;function zM(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Wf(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,I,A,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),d(v,p)):p.isMeshPhongMaterial?(r(v,p),f(v,p)):p.isMeshStandardMaterial?(r(v,p),h(v,p),p.isMeshPhysicalMaterial&&m(v,p,w)):p.isMeshMatcapMaterial?(r(v,p),_(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),S(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?c(v,p,I,A):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Gn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Gn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let I=e.get(p),A=I.envMap,w=I.envMapRotation;A&&(v.envMap.value=A,Nr.copy(w),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),v.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(Nr)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,I,A){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*I,v.scale.value=A*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function h(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,I){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=I.texture,v.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,p){p.matcap&&(v.matcap.value=p.matcap)}function S(v,p){let I=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(I.matrixWorld),v.nearDistance.value=I.shadow.camera.near,v.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,A){let w=A.program;n.uniformBlockBinding(I,w)}function u(I,A){let w=s[I.id];w===void 0&&(_(I),w=f(I),s[I.id]=w,I.addEventListener("dispose",v));let z=A.program;n.updateUBOMapping(I,z);let D=e.render.frame;r[I.id]!==D&&(h(I),r[I.id]=D)}function f(I){let A=d();I.__bindingPointIndex=A;let w=i.createBuffer(),z=I.__size,D=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,z,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,w),w}function d(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(I){let A=s[I.id],w=I.uniforms,z=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,F=w.length;D<F;D++){let G=Array.isArray(w[D])?w[D]:[w[D]];for(let R=0,b=G.length;R<b;R++){let L=G[R];if(m(L,D,R,z)===!0){let oe=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],Q=0;for(let Y=0;Y<Z.length;Y++){let te=Z[Y],he=S(te);typeof te=="number"||typeof te=="boolean"?(L.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,oe+Q,L.__data)):te.isMatrix3?(L.__data[0]=te.elements[0],L.__data[1]=te.elements[1],L.__data[2]=te.elements[2],L.__data[3]=0,L.__data[4]=te.elements[3],L.__data[5]=te.elements[4],L.__data[6]=te.elements[5],L.__data[7]=0,L.__data[8]=te.elements[6],L.__data[9]=te.elements[7],L.__data[10]=te.elements[8],L.__data[11]=0):(te.toArray(L.__data,Q),Q+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,oe,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(I,A,w,z){let D=I.value,F=A+"_"+w;if(z[F]===void 0)return typeof D=="number"||typeof D=="boolean"?z[F]=D:z[F]=D.clone(),!0;{let G=z[F];if(typeof D=="number"||typeof D=="boolean"){if(G!==D)return z[F]=D,!0}else if(G.equals(D)===!1)return G.copy(D),!0}return!1}function _(I){let A=I.uniforms,w=0,z=16;for(let F=0,G=A.length;F<G;F++){let R=Array.isArray(A[F])?A[F]:[A[F]];for(let b=0,L=R.length;b<L;b++){let oe=R[b],Z=Array.isArray(oe.value)?oe.value:[oe.value];for(let Q=0,Y=Z.length;Q<Y;Q++){let te=Z[Q],he=S(te),j=w%z,Me=j%he.boundary,Ge=j+Me;w+=Me,Ge!==0&&z-Ge<he.storage&&(w+=z-Ge),oe.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=w,w+=he.storage}}}let D=w%z;return D>0&&(w+=z-D),I.__size=w,I.__cache={},this}function S(I){let A={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(A.boundary=4,A.storage=4):I.isVector2?(A.boundary=8,A.storage=8):I.isVector3||I.isColor?(A.boundary=16,A.storage=12):I.isVector4?(A.boundary=16,A.storage=16):I.isMatrix3?(A.boundary=48,A.storage=48):I.isMatrix4?(A.boundary=64,A.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),A}function v(I){let A=I.target;A.removeEventListener("dispose",v);let w=a.indexOf(A.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:c,update:u,dispose:p}}var Iu=class{constructor(e={}){let{canvas:t=Lm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),S=new Int32Array(4),v=null,p=null,I=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=Ss,this.toneMappingExposure=1;let w=this,z=!1,D=0,F=0,G=null,R=-1,b=null,L=new nn,oe=new nn,Z=null,Q=new wt(0),Y=0,te=t.width,he=t.height,j=1,Me=null,Ge=null,Je=new nn(0,0,te,he),Tt=new nn(0,0,te,he),Zt=!1,le=new So,we=!1,Ie=!1,xe=new vn,Ze=new vn,_t=new O,it=new nn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function be(){return G===null?j:1}let C=n;function Qe(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),C===null){let B="webgl2";if(C=Qe(B,E),C===null)throw Qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let de,qe,Te,mt,Ae,T,M,X,ie,pe,se,He,Fe,We,xt,me,ye,lt,dt,$e,Ot,Ct,Gt,N;function Ue(){de=new iy(C),de.init(),Ct=new UM(C,de),qe=new J_(C,de,e,Ct),Te=new LM(C,de),qe.reverseDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),mt=new ay(C),Ae=new _M,T=new DM(C,de,Te,Ae,qe,Ct,mt),M=new j_(w),X=new ny(w),ie=new dv(C),Gt=new K_(C,ie),pe=new sy(C,ie,mt,Gt),se=new ly(C,pe,ie,mt),dt=new oy(C,qe,T),me=new Q_(Ae),He=new xM(w,M,X,de,qe,Gt,me),Fe=new zM(w,Ae),We=new MM,xt=new AM(de),lt=new Y_(w,M,X,Te,se,m,c),ye=new PM(w,se,qe),N=new kM(C,mt,qe,Te),$e=new $_(C,de,mt),Ot=new ry(C,de,mt),mt.programs=He.programs,w.capabilities=qe,w.extensions=de,w.properties=Ae,w.renderLists=We,w.shadowMap=ye,w.state=Te,w.info=mt}Ue();let ee=new ld(w,C);this.xr=ee,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(te,he,!1))},this.getSize=function(E){return E.set(te,he)},this.setSize=function(E,B,q=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,he=B,t.width=Math.floor(E*j),t.height=Math.floor(B*j),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(te*j,he*j).floor()},this.setDrawingBufferSize=function(E,B,q){te=E,he=B,j=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Je)},this.setViewport=function(E,B,q,K){E.isVector4?Je.set(E.x,E.y,E.z,E.w):Je.set(E,B,q,K),Te.viewport(L.copy(Je).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(Tt)},this.setScissor=function(E,B,q,K){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,B,q,K),Te.scissor(oe.copy(Tt).multiplyScalar(j).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){Te.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){Me=E},this.setTransparentSort=function(E){Ge=E},this.getClearColor=function(E){return E.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(E=!0,B=!0,q=!0){let K=0;if(E){let H=!1;if(G!==null){let _e=G.texture.format;H=_e===jc||_e===Qc||_e===Jc}if(H){let _e=G.texture.type,Re=_e===rs||_e===nr||_e===Ra||_e===Lr||_e===Kc||_e===$c,Ye=lt.getClearColor(),ke=lt.getClearAlpha(),ut=Ye.r,ht=Ye.g,rt=Ye.b;Re?(_[0]=ut,_[1]=ht,_[2]=rt,_[3]=ke,C.clearBufferuiv(C.COLOR,0,_)):(S[0]=ut,S[1]=ht,S[2]=rt,S[3]=ke,C.clearBufferiv(C.COLOR,0,S))}else K|=C.COLOR_BUFFER_BIT}B&&(K|=C.DEPTH_BUFFER_BIT),q&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),lt.dispose(),We.dispose(),xt.dispose(),Ae.dispose(),M.dispose(),X.dispose(),se.dispose(),Gt.dispose(),N.dispose(),He.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",$o),ee.removeEventListener("sessionend",Zn),qi.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let E=mt.autoReset,B=ye.enabled,q=ye.autoUpdate,K=ye.needsUpdate,H=ye.type;Ue(),mt.autoReset=E,ye.enabled=B,ye.autoUpdate=q,ye.needsUpdate=K,ye.type=H}function Ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let B=E.target;B.removeEventListener("dispose",St),on(B)}function on(E){Pn(E),Ae.remove(E)}function Pn(E){let B=Ae.get(E).programs;B!==void 0&&(B.forEach(function(q){He.releaseProgram(q)}),E.isShaderMaterial&&He.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,K,H,_e){B===null&&(B=Bt);let Re=H.isMesh&&H.matrixWorld.determinant()<0,Ye=En(E,B,q,K,H);Te.setMaterial(K,Re);let ke=q.index,ut=1;if(K.wireframe===!0){if(ke=pe.getWireframeAttribute(q),ke===void 0)return;ut=2}let ht=q.drawRange,rt=q.attributes.position,Wt=ht.start*ut,Jt=(ht.start+ht.count)*ut;_e!==null&&(Wt=Math.max(Wt,_e.start*ut),Jt=Math.min(Jt,(_e.start+_e.count)*ut)),ke!==null?(Wt=Math.max(Wt,0),Jt=Math.min(Jt,ke.count)):rt!=null&&(Wt=Math.max(Wt,0),Jt=Math.min(Jt,rt.count));let yn=Jt-Wt;if(yn<0||yn===1/0)return;Gt.setup(H,K,Ye,q,ke);let sn,zt=$e;if(ke!==null&&(sn=ie.get(ke),zt=Ot,zt.setIndex(sn)),H.isMesh)K.wireframe===!0?(Te.setLineWidth(K.wireframeLinewidth*be()),zt.setMode(C.LINES)):zt.setMode(C.TRIANGLES);else if(H.isLine){let et=K.linewidth;et===void 0&&(et=1),Te.setLineWidth(et*be()),H.isLineSegments?zt.setMode(C.LINES):H.isLineLoop?zt.setMode(C.LINE_LOOP):zt.setMode(C.LINE_STRIP)}else H.isPoints?zt.setMode(C.POINTS):H.isSprite&&zt.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)zt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))zt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let et=H._multiDrawStarts,hn=H._multiDrawCounts,Yt=H._multiDrawCount,ci=ke?ie.get(ke).bytesPerElement:1,Bi=Ae.get(K).currentProgram.getUniforms();for(let Kt=0;Kt<Yt;Kt++)Bi.setValue(C,"_gl_DrawID",Kt),zt.render(et[Kt]/ci,hn[Kt])}else if(H.isInstancedMesh)zt.renderInstances(Wt,yn,H.count);else if(q.isInstancedBufferGeometry){let et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,hn=Math.min(q.instanceCount,et);zt.renderInstances(Wt,yn,hn)}else zt.render(Wt,yn)};function qt(E,B,q){E.transparent===!0&&E.side===Fn&&E.forceSinglePass===!1?(E.side=Gn,E.needsUpdate=!0,gt(E,B,q),E.side=Wi,E.needsUpdate=!0,gt(E,B,q),E.side=Fn):gt(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=xt.get(q),p.init(B),A.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let K=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Ye=_e[Re];qt(Ye,q,H),K.add(Ye)}else qt(_e,q,H),K.add(_e)}),A.pop(),p=null,K},this.compileAsync=function(E,B,q=null){let K=this.compile(E,B,q);return new Promise(H=>{function _e(){if(K.forEach(function(Re){Ae.get(Re).currentProgram.isReady()&&K.delete(Re)}),K.size===0){H(E);return}setTimeout(_e,10)}de.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ni=null;function Ei(E){ni&&ni(E)}function $o(){qi.stop()}function Zn(){qi.start()}let qi=new ug;qi.setAnimationLoop(Ei),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){ni=E,ee.setAnimationLoop(E),E===null?qi.stop():qi.start()},ee.addEventListener("sessionstart",$o),ee.addEventListener("sessionend",Zn),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(B),B=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,B,G),p=xt.get(E,A.length),p.init(B),A.push(p),Ze.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),le.setFromProjectionMatrix(Ze),Ie=this.localClippingEnabled,we=me.init(this.clippingPlanes,Ie),v=We.get(E,I.length),v.init(),I.push(v),ee.enabled===!0&&ee.isPresenting===!0){let _e=w.xr.getDepthSensingMesh();_e!==null&&Na(_e,B,-1/0,w.sortObjects)}Na(E,B,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(Me,Ge),ae=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ae&&lt.addToRenderList(v,E),this.info.render.frame++,we===!0&&me.beginShadows();let q=p.state.shadowsArray;ye.render(q,E,B),we===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=v.opaque,H=v.transmissive;if(p.setupLights(),B.isArrayCamera){let _e=B.cameras;if(H.length>0)for(let Re=0,Ye=_e.length;Re<Ye;Re++){let ke=_e[Re];Ni(K,H,E,ke)}ae&&lt.render(E);for(let Re=0,Ye=_e.length;Re<Ye;Re++){let ke=_e[Re];Jo(v,E,ke,ke.viewport)}}else H.length>0&&Ni(K,H,E,B),ae&&lt.render(E),Jo(v,E,B);G!==null&&(T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G)),E.isScene===!0&&E.onAfterRender(w,E,B),Gt.resetDefaultState(),R=-1,b=null,A.pop(),A.length>0?(p=A[A.length-1],we===!0&&me.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,I.pop(),I.length>0?v=I[I.length-1]:v=null};function Na(E,B,q,K){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){K&&it.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ze);let Re=se.update(E),Ye=E.material;Ye.visible&&v.push(E,Re,Ye,q,it.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let Re=se.update(E),Ye=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),it.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),it.copy(Re.boundingSphere.center)),it.applyMatrix4(E.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ye)){let ke=Re.groups;for(let ut=0,ht=ke.length;ut<ht;ut++){let rt=ke[ut],Wt=Ye[rt.materialIndex];Wt&&Wt.visible&&v.push(E,Re,Wt,q,it.z,rt)}}else Ye.visible&&v.push(E,Re,Ye,q,it.z,null)}}let _e=E.children;for(let Re=0,Ye=_e.length;Re<Ye;Re++)Na(_e[Re],B,q,K)}function Jo(E,B,q,K){let H=E.opaque,_e=E.transmissive,Re=E.transparent;p.setupLightsView(q),we===!0&&me.setGlobalState(w.clippingPlanes,q),K&&Te.viewport(L.copy(K)),H.length>0&&Ts(H,B,q),_e.length>0&&Ts(_e,B,q),Re.length>0&&Ts(Re,B,q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ni(E,B,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Un(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?li:rs,minFilter:tr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[K.id],Re=K.viewport||L;_e.setSize(Re.z,Re.w);let Ye=w.getRenderTarget();w.setRenderTarget(_e),w.getClearColor(Q),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),ae&&lt.render(q);let ke=w.toneMapping;w.toneMapping=Ss;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),we===!0&&me.setGlobalState(w.clippingPlanes,K),Ts(E,q,K),T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e),de.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let rt=0,Wt=B.length;rt<Wt;rt++){let Jt=B[rt],yn=Jt.object,sn=Jt.geometry,zt=Jt.material,et=Jt.group;if(zt.side===Fn&&yn.layers.test(K.layers)){let hn=zt.side;zt.side=Gn,zt.needsUpdate=!0,un(yn,q,K,sn,zt,et),zt.side=hn,zt.needsUpdate=!0,ht=!0}}ht===!0&&(T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e))}w.setRenderTarget(Ye),w.setClearColor(Q,Y),ut!==void 0&&(K.viewport=ut),w.toneMapping=ke}function Ts(E,B,q){let K=B.isScene===!0?B.overrideMaterial:null;for(let H=0,_e=E.length;H<_e;H++){let Re=E[H],Ye=Re.object,ke=Re.geometry,ut=K===null?Re.material:K,ht=Re.group;Ye.layers.test(q.layers)&&un(Ye,B,q,ke,ut,ht)}}function un(E,B,q,K,H,_e){E.onBeforeRender(w,B,q,K,H,_e),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(w,B,q,K,E,_e),H.transparent===!0&&H.side===Fn&&H.forceSinglePass===!1?(H.side=Gn,H.needsUpdate=!0,w.renderBufferDirect(q,B,K,H,E,_e),H.side=Wi,H.needsUpdate=!0,w.renderBufferDirect(q,B,K,H,E,_e),H.side=Fn):w.renderBufferDirect(q,B,K,H,E,_e),E.onAfterRender(w,B,q,K,H,_e)}function gt(E,B,q){B.isScene!==!0&&(B=Bt);let K=Ae.get(E),H=p.state.lights,_e=p.state.shadowsArray,Re=H.state.version,Ye=He.getParameters(E,H.state,_e,B,q),ke=He.getProgramCacheKey(Ye),ut=K.programs;K.environment=E.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(E.isMeshStandardMaterial?X:M).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,ut===void 0&&(E.addEventListener("dispose",St),ut=new Map,K.programs=ut);let ht=ut.get(ke);if(ht!==void 0){if(K.currentProgram===ht&&K.lightsStateVersion===Re)return wi(E,Ye),ht}else Ye.uniforms=He.getUniforms(E),E.onBeforeCompile(Ye,w),ht=He.acquireProgram(Ye,ke),ut.set(ke,ht),K.uniforms=Ye.uniforms;let rt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(rt.clippingPlanes=me.uniform),wi(E,Ye),K.needsLights=sr(E),K.lightsStateVersion=Re,K.needsLights&&(rt.ambientLightColor.value=H.state.ambient,rt.lightProbe.value=H.state.probe,rt.directionalLights.value=H.state.directional,rt.directionalLightShadows.value=H.state.directionalShadow,rt.spotLights.value=H.state.spot,rt.spotLightShadows.value=H.state.spotShadow,rt.rectAreaLights.value=H.state.rectArea,rt.ltc_1.value=H.state.rectAreaLTC1,rt.ltc_2.value=H.state.rectAreaLTC2,rt.pointLights.value=H.state.point,rt.pointLightShadows.value=H.state.pointShadow,rt.hemisphereLights.value=H.state.hemi,rt.directionalShadowMap.value=H.state.directionalShadowMap,rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,rt.spotShadowMap.value=H.state.spotShadowMap,rt.spotLightMatrix.value=H.state.spotLightMatrix,rt.spotLightMap.value=H.state.spotLightMap,rt.pointShadowMap.value=H.state.pointShadowMap,rt.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=ht,K.uniformsList=null,ht}function Xe(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=La.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function wi(E,B){let q=Ae.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function En(E,B,q,K,H){B.isScene!==!0&&(B=Bt),T.resetTextureUnits();let _e=B.fog,Re=K.isMeshStandardMaterial?B.environment:null,Ye=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Er,ke=(K.isMeshStandardMaterial?X:M).get(K.envMap||Re),ut=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ht=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),rt=!!q.morphAttributes.position,Wt=!!q.morphAttributes.normal,Jt=!!q.morphAttributes.color,yn=Ss;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(yn=w.toneMapping);let sn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=sn!==void 0?sn.length:0,et=Ae.get(K),hn=p.state.lights;if(we===!0&&(Ie===!0||E!==b)){let Tn=E===b&&K.id===R;me.setState(K,E,Tn)}let Yt=!1;K.version===et.__version?(et.needsLights&&et.lightsStateVersion!==hn.state.version||et.outputColorSpace!==Ye||H.isBatchedMesh&&et.batching===!1||!H.isBatchedMesh&&et.batching===!0||H.isBatchedMesh&&et.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&et.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&et.instancing===!1||!H.isInstancedMesh&&et.instancing===!0||H.isSkinnedMesh&&et.skinning===!1||!H.isSkinnedMesh&&et.skinning===!0||H.isInstancedMesh&&et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&et.instancingMorph===!1&&H.morphTexture!==null||et.envMap!==ke||K.fog===!0&&et.fog!==_e||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==me.numPlanes||et.numIntersection!==me.numIntersection)||et.vertexAlphas!==ut||et.vertexTangents!==ht||et.morphTargets!==rt||et.morphNormals!==Wt||et.morphColors!==Jt||et.toneMapping!==yn||et.morphTargetsCount!==zt)&&(Yt=!0):(Yt=!0,et.__version=K.version);let ci=et.currentProgram;Yt===!0&&(ci=gt(K,B,H));let Bi=!1,Kt=!1,Ce=!1,kt=ci.getUniforms(),ii=et.uniforms;if(Te.useProgram(ci.program)&&(Bi=!0,Kt=!0,Ce=!0),K.id!==R&&(R=K.id,Kt=!0),Bi||b!==E){Te.buffers.depth.getReversed()?(xe.copy(E.projectionMatrix),Um(xe),Fm(xe),kt.setValue(C,"projectionMatrix",xe)):kt.setValue(C,"projectionMatrix",E.projectionMatrix),kt.setValue(C,"viewMatrix",E.matrixWorldInverse);let Xn=kt.map.cameraPosition;Xn!==void 0&&Xn.setValue(C,_t.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&kt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&kt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Kt=!0,Ce=!0)}if(H.isSkinnedMesh){kt.setOptional(C,H,"bindMatrix"),kt.setOptional(C,H,"bindMatrixInverse");let Tn=H.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),kt.setValue(C,"boneTexture",Tn.boneTexture,T))}H.isBatchedMesh&&(kt.setOptional(C,H,"batchingTexture"),kt.setValue(C,"batchingTexture",H._matricesTexture,T),kt.setOptional(C,H,"batchingIdTexture"),kt.setValue(C,"batchingIdTexture",H._indirectTexture,T),kt.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&kt.setValue(C,"batchingColorTexture",H._colorsTexture,T));let Yn=q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&dt.update(H,q,ci),(Kt||et.receiveShadow!==H.receiveShadow)&&(et.receiveShadow=H.receiveShadow,kt.setValue(C,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ii.envMap.value=ke,ii.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(ii.envMapIntensity.value=B.environmentIntensity),Kt&&(kt.setValue(C,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&Wn(ii,Ce),_e&&K.fog===!0&&Fe.refreshFogUniforms(ii,_e),Fe.refreshMaterialUniforms(ii,K,j,he,p.state.transmissionRenderTarget[E.id]),La.upload(C,Xe(et),ii,T)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(La.upload(C,Xe(et),ii,T),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&kt.setValue(C,"center",H.center),kt.setValue(C,"modelViewMatrix",H.modelViewMatrix),kt.setValue(C,"normalMatrix",H.normalMatrix),kt.setValue(C,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Tn=K.uniformsGroups;for(let Xn=0,rr=Tn.length;Xn<rr;Xn++){let Oi=Tn[Xn];N.update(Oi,ci),N.bind(Oi,ci)}}return ci}function Wn(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function sr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,B,q){Ae.get(E.texture).__webglTexture=B,Ae.get(E.depthTexture).__webglTexture=q;let K=Ae.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let q=Ae.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){G=E,D=B,F=q;let K=!0,H=null,_e=!1,Re=!1;if(E){let ke=Ae.get(E);if(ke.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(C.FRAMEBUFFER,null),K=!1;else if(ke.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(ke.__hasExternalTextures)T.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(ke.__boundDepthTexture!==rt){if(rt!==null&&Ae.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let ut=E.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Re=!0);let ht=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ht[B])?H=ht[B][q]:H=ht[B],_e=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?H=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(ht)?H=ht[q]:H=ht,L.copy(E.viewport),oe.copy(E.scissor),Z=E.scissorTest}else L.copy(Je).multiplyScalar(j).floor(),oe.copy(Tt).multiplyScalar(j).floor(),Z=Zt;if(Te.bindFramebuffer(C.FRAMEBUFFER,H)&&K&&Te.drawBuffers(E,H),Te.viewport(L),Te.scissor(oe),Te.setScissorTest(Z),_e){let ke=Ae.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,ke.__webglTexture,q)}else if(Re){let ke=Ae.get(E.texture),ut=B||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.__webglTexture,q||0,ut)}R=-1},this.readRenderTargetPixels=function(E,B,q,K,H,_e,Re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Ye=Ye[Re]),Ye){Te.bindFramebuffer(C.FRAMEBUFFER,Ye);try{let ke=E.texture,ut=ke.format,ht=ke.type;if(!qe.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-K&&q>=0&&q<=E.height-H&&C.readPixels(B,q,K,H,Ct.convert(ut),Ct.convert(ht),_e)}finally{let ke=G!==null?Ae.get(G).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,K,H,_e,Re){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Ye=Ye[Re]),Ye){let ke=E.texture,ut=ke.format,ht=ke.type;if(!qe.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-K&&q>=0&&q<=E.height-H){Te.bindFramebuffer(C.FRAMEBUFFER,Ye);let rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(B,q,K,H,Ct.convert(ut),Ct.convert(ht),0);let Wt=G!==null?Ae.get(G).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Wt);let Jt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dm(C,Jt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(rt),C.deleteSync(Jt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let K=Math.pow(2,-q),H=Math.floor(E.image.width*K),_e=Math.floor(E.image.height*K),Re=B!==null?B.x:0,Ye=B!==null?B.y:0;T.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,Re,Ye,H,_e),Te.unbindTexture()};let zr=C.createFramebuffer(),kr=C.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,K=null,H=0,_e=null){E.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1],B=arguments[2],_e=arguments[3]||0,q=null),_e===null&&(H!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=H,H=0):_e=0);let Re,Ye,ke,ut,ht,rt,Wt,Jt,yn,sn=E.isCompressedTexture?E.mipmaps[_e]:E.image;if(q!==null)Re=q.max.x-q.min.x,Ye=q.max.y-q.min.y,ke=q.isBox3?q.max.z-q.min.z:1,ut=q.min.x,ht=q.min.y,rt=q.isBox3?q.min.z:0;else{let Yn=Math.pow(2,-H);Re=Math.floor(sn.width*Yn),Ye=Math.floor(sn.height*Yn),E.isDataArrayTexture?ke=sn.depth:E.isData3DTexture?ke=Math.floor(sn.depth*Yn):ke=1,ut=0,ht=0,rt=0}K!==null?(Wt=K.x,Jt=K.y,yn=K.z):(Wt=0,Jt=0,yn=0);let zt=Ct.convert(B.format),et=Ct.convert(B.type),hn;B.isData3DTexture?(T.setTexture3D(B,0),hn=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),hn=C.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),hn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let Yt=C.getParameter(C.UNPACK_ROW_LENGTH),ci=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Bi=C.getParameter(C.UNPACK_SKIP_PIXELS),Kt=C.getParameter(C.UNPACK_SKIP_ROWS),Ce=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,sn.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,sn.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,ht),C.pixelStorei(C.UNPACK_SKIP_IMAGES,rt);let kt=E.isDataArrayTexture||E.isData3DTexture,ii=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Yn=Ae.get(E),Tn=Ae.get(B),Xn=Ae.get(Yn.__renderTarget),rr=Ae.get(Tn.__renderTarget);Te.bindFramebuffer(C.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Oi=0;Oi<ke;Oi++)kt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,H,rt+Oi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,_e,yn+Oi)),C.blitFramebuffer(ut,ht,Re,Ye,Wt,Jt,Re,Ye,C.DEPTH_BUFFER_BIT,C.NEAREST);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ae.has(E)){let Yn=Ae.get(E),Tn=Ae.get(B);Te.bindFramebuffer(C.READ_FRAMEBUFFER,zr),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,kr);for(let Xn=0;Xn<ke;Xn++)kt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yn.__webglTexture,H,rt+Xn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yn.__webglTexture,H),ii?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tn.__webglTexture,_e,yn+Xn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Tn.__webglTexture,_e),H!==0?C.blitFramebuffer(ut,ht,Re,Ye,Wt,Jt,Re,Ye,C.COLOR_BUFFER_BIT,C.NEAREST):ii?C.copyTexSubImage3D(hn,_e,Wt,Jt,yn+Xn,ut,ht,Re,Ye):C.copyTexSubImage2D(hn,_e,Wt,Jt,ut,ht,Re,Ye);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ii?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(hn,_e,Wt,Jt,yn,Re,Ye,ke,zt,et,sn.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(hn,_e,Wt,Jt,yn,Re,Ye,ke,zt,sn.data):C.texSubImage3D(hn,_e,Wt,Jt,yn,Re,Ye,ke,zt,et,sn):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,Wt,Jt,Re,Ye,zt,et,sn.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,Wt,Jt,sn.width,sn.height,zt,sn.data):C.texSubImage2D(C.TEXTURE_2D,_e,Wt,Jt,Re,Ye,zt,et,sn);C.pixelStorei(C.UNPACK_ROW_LENGTH,Yt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ci),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Bi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ce),_e===0&&B.generateMipmaps&&C.generateMipmap(hn),Te.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,K=null,H=0){return E.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,E=arguments[2],B=arguments[3],H=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,K,H)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){D=0,F=0,G=null,Te.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}};var Du={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},VM=new Ta(-1,1,1,-1,0,1),ud=class extends an{constructor(){super(),this.setAttribute("position",new pn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pn([0,2,0,0,2,0],2))}},GM=new ud,ir=class{constructor(e){this._mesh=new $t(GM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,VM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ua=class extends Si{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ws.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ko=class extends Si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Uu=class extends Si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Fu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ua(Du),this.copyPass.material.blending=Xi,this.clock=new Cr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ko!==void 0&&(a instanceof Ko?n=!0:a instanceof Uu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nu=class extends Si{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var mg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Fa=class i extends Si{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(r,a,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let h=new Un(r,a,{type:li});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let m=new Un(r,a,{type:li});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=mg;this.highPassUniforms=ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Du;this.copyUniforms=ws.clone(f.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:er,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wt,this.oldClearAlpha=1,this.basic=new Tr,this.fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Fa.BlurDirectionX=new Ee(1,0);Fa.BlurDirectionY=new Ee(0,1);var gg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Bu=class extends Si{constructor(){super();let e=gg;this.uniforms=ws.clone(e.uniforms),this.material=new No({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xt.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"";function r(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){r("ruhig");return}let a=null;try{a=document.createElement("canvas").getContext("webgl2")}catch{}if(!a){r("kein-webgl2");return}i.classList.add("lw-3d");let o=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),c=O,u=(l,g,x)=>new c(l,g,x),f=Math.PI*2,d=(l,g,x)=>Math.min(x,Math.max(g,l)),h=(l,g,x)=>{let y=d((x-l)/(g-l),0,1);return y*y*(3-2*y)},m=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),_=()=>{let l=0;for(let g=0;g<4;g++)l+=m();return(l-2)*.87},S=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new wt().setRGB(l[0],l[1],l[2],Vn));function v(l,g){l=d(l,0,1)*6;let x=Math.min(5,Math.floor(l));return(g||new wt).copy(S[x]).lerp(S[x+1],l-x)}let p=new wt(1,.97,.92),I=l=>1.47+.15*l,A=1.05,w={x:0,z:.34};function z(l){let g=[];for(let x=0;x<3;x++){let y=l+x*f/3;g.push([w.x+A*Math.cos(y),w.z+A*Math.sin(y)])}return g}function D(l,g,x,y,P,k){let V=-(l*x+g*y),U=P/k,W=1-U*U*(1-V*V);if(W<0)return null;let J=U*V-Math.sqrt(W);return[U*l+J*x,U*g+J*y]}function F(l,g){let x=z(l),y=-50,P=0,k=1,V=0,U=!1,W=[];for(let J=0;J<6;J++){let ne=null;for(let fe=0;fe<3;fe++){let ue=x[fe],ge=x[(fe+1)%3],ze=ge[0]-ue[0],Ke=ge[1]-ue[1],bt=k*Ke-V*ze;if(Math.abs(bt)<1e-9)continue;let at=((ue[0]-y)*Ke-(ue[1]-P)*ze)/bt,At=((ue[0]-y)*V-(ue[1]-P)*k)/bt;if(at>1e-6&&At>=0&&At<=1&&(!ne||at<ne.t)){let nt=Ke,ft=-ze,vt=Math.hypot(nt,ft);nt/=vt,ft/=vt;let tn=(ue[0]+ge[0])/2-w.x,Qt=(ue[1]+ge[1])/2-w.z;nt*tn+ft*Qt<0&&(nt=-nt,ft=-ft),ne={t:at,nx:nt,nz:ft,s:At,k:fe}}}if(!ne)return null;if(y+=k*ne.t,P+=V*ne.t,W.push([y,P,ne.s,ne.k]),U){let fe=D(k,V,-ne.nx,-ne.nz,g,1);if(fe)return{ein:W[0],aus:[y,P],d:fe};let ue=k*ne.nx+V*ne.nz;k-=2*ue*ne.nx,V-=2*ue*ne.nz}else{let fe=D(k,V,ne.nx,ne.nz,1,g);if(!fe)return null;k=fe[0],V=fe[1],U=!0}}return null}let G=0,R=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let g=F(l,I(.5));if(!g)continue;let x=Math.atan2(g.d[1],g.d[0]);x>.2&&x<R&&g.ein[2]>.3&&g.ein[2]<.7&&(R=x,G=l)}let b={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},L=l=>d((l-b.geburt[0])/(b.geburt[1]-b.geburt[0]),0,1),oe=b.bruch,Z=b.ideen[1]+8e-4,Q={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Echte <em>Bilder</em> statt Stockfotos.","Edel, aber nicht steif.","Am liebsten mit <em>Film</em>.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Auf dem <em>Handy</em> genauso stark.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","Zuerst f\xFCrs Handy gebaut.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Y=7,te=o?.4:.25,he=-22,j=[28,45],Me=60,Ge=-18.5,Je=-4.6,Tt=-8.6,Zt=3.6,le=1.1,we=l=>Zt*(1-.93*h(Tt,Je,l)),Ie=he+.8,xe=Ge-.75,Ze=xe+.3,_t=2.6,it=8,Bt=1.26,ae=o?1.4:1.9,be=.55,C=Ze+_t+2.45,Qe=l=>C+l*Bt,de=8.6,qe=1,Te=.35,mt=1.5,Ae=9.4,T=1,M=Ae+(Y-1)*T,X=l=>de+(l-3)*qe,ie=l=>mt*(l-3)*(l-3)/9,pe=l=>2*mt*(l-3)/(9*qe),se=l=>Ae+l*T,He=Math.ceil(Me/te)+1,Fe=Math.ceil((M+2)/te)+1,We=l=>l/(Y-1),xt=[];for(let l=0;l<Y;l++)xt.push(F(G,I(We(l))));let me=xt[0].ein[0],ye=[{s:j[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:j[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ye.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=v(l.u)});let lt=new Float32Array(Y),dt=o?M+1.05:M+.15;function $e(l,g,x){let y=ye[l];return g!==y.leit?0:l===ye.length-1?1-h(y.unten_s+.6,y.unten_s+3,x):1}let Ot=u(),Ct=u(),Gt=[0,0,0,0];function N(l,g,x){let y=g.d[1]/g.d[0],P=g.aus[1],k=g.aus[0],V=X(l),U=se(l),W=2*(k+(V-P)/y)-U,J=Math.max(U-W,.5),ne=d((x-W)/J,0,1);return x<=W?(Gt[0]=P+y*(x-k),Gt[1]=y):x>=U?(Gt[0]=V,Gt[1]=0):(Gt[0]=P+y*(W-k)+y*(x-W-J*ne*ne*ne*(1-.5*ne)),Gt[1]=y*(1-ne*ne*(3-2*ne))),Gt[2]=ne,Gt[3]=ie(l)*h(W,U+1.5,x),Gt}function Ue(l,g,x,y,P){let k=x[l],V=h(1.5,6,g),U=(k.aus[0]+k.d[0]*g)*(1-V)+g*V,W=N(l,k,U),J=W[0],ne=W[1],fe=W[2],ue=W[3],ge=l===3?0:ue/ie(l);y.set(J,-U,ue),P.set(1,ne,pe(l)*ge+.42*Math.sin(Math.PI*fe)).normalize();let ze=l<Y-1?l+1:l-1;W=N(ze,x[ze],U);let Ke=Math.max(.012,Math.hypot(W[0]-J,W[3]-ue)/Math.sqrt(1+ne*ne)*.52),bt=Math.min(Ke,Te)*(1+(l===ye[0].leit?.78:.55)*lt[l]*h(Ae-1.2,Ae-.2,g)),at=1-h(.8,1.15,Ke/Te);for(let ft=0;ft<ye.length;ft++){let vt=ye[ft],tn=ft===ye.length-1;if(g<vt.oben_s-7||!tn&&g>vt.unten_s+6.4)continue;let Qt=h(vt.oben_s-7,vt.oben_s-.8,g)*(tn?1:1-h(vt.unten_s+.8,vt.unten_s+6.4,g)),qn=0,Pt=0;for(let Se=0;Se<Y;Se++){let Le=1+1.4*$e(ft,Se,g);qn+=Le,Se<l&&(Pt+=Le)}let mn=1+1.4*$e(ft,l,g);Ot.set(de+((Pt+mn/2)/qn-.5)*vt.b,-g,-.06),y.lerp(Ot,Qt),Ct.set(1,0,0),P.lerp(Ct,Qt).normalize(),bt+=(mn/qn*vt.b/2*1.02-bt)*Qt,at=Math.max(at,Qt)}let At=ye[1].unten_s+.8,nt=d((g-At)/(Me-.15-At),0,1);return nt>0&&(y.x+=(de-y.x)*nt,y.z*=1-nt,bt=Math.max(.012,bt*(1-nt)*(1+1.8*nt))),[bt,at]}let ee=new Float32Array(He*Y*4),ce=new Float32Array(He*Y*4),Oe=u(),Ne=u(),St=xt;function on(l,g){St=l;for(let x=0;x<Y;x++)for(let y=0;y<g;y++){let P=Ue(x,y*te,l,Oe,Ne),k=(x*He+y)*4;ee[k]=Oe.x,ee[k+1]=Oe.y,ee[k+2]=Oe.z,ee[k+3]=P[0],ce[k]=Ne.x,ce[k+1]=Ne.y,ce[k+2]=Ne.z,ce[k+3]=P[1]}}on(xt,He);function Pn(l){let g=new ba(l,He,Y,pi,Ui);return g.minFilter=g.magFilter=jn,g.needsUpdate=!0,g}let qt=Pn(ee),ni=Pn(ce),Ei=!1;function $o(l,g){let[x,y]=ye,P=1-Math.exp(-g*7),k=[h(dt,dt+.6,l)*(1-h(x.unten_s+2,x.unten_s+4,l)),h(x.unten_s+5.15,x.unten_s+5.75,l)*(1-h(y.unten_s+2,y.unten_s+4,l))],V=!1;[x.leit,y.leit].forEach((U,W)=>{let J=lt[U]+(k[W]-lt[U])*P;Math.abs(k[W]-J)<.002&&(J=k[W]),J!==lt[U]&&(lt[U]=J,V=!0)}),Xe.uLeitA.value=lt[x.leit],Xe.uLeitB.value=lt[y.leit],(V||!Ei)&&(Ei=!0,on(St,He),qt.needsUpdate=!0,ni.needsUpdate=!0)}let Zn=new Iu({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),qi=window.devicePixelRatio||1,Na=Math.min(qi,o?1.5:2),Jo=Math.min(qi,o?1:1.25),Ni=(function(){let l=[Na];[1.5,1.25,1].forEach(y=>{y<l[l.length-1]-.01&&y>=Jo-.01&&l.push(y)});let g=l.map(y=>({pr:y,schein:1,menge:1})),x=l[l.length-1];return g.push({pr:x,schein:.62,menge:1},{pr:x,schein:.62,menge:.55}),g})(),Ts=1;Zn.setPixelRatio(Ni[0].pr),Zn.setClearColor(0,1);let un=new bo,gt=new Qn(45,1,.05,300),Xe={uFront:{value:he},uZeit:{value:0},uMaus:{value:new Ee(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:S},tC:{value:qt},tB:{value:ni},uWelle0:{value:new nn(0,0,0,-99)},uWelle1:{value:new nn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new nn(0,22,0,0)},uStrahlL:{value:new nn(0,0,0,0)},uRingL:{value:new nn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},wi=(l,g)=>{let x={};return l.forEach(y=>{x[y]=Xe[y]}),Object.assign(x,g||{})},En={blending:er,depthWrite:!1,depthTest:!1,transparent:!0},Wn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,sr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,zr=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,kr=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,E=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${He}.0; const float NB = ${Y}.0; const float DS = ${te.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ye[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ye[1].leit}.0))) * uLeitB) * smoothstep(${(Ae-1.2).toFixed(2)}, ${(Ae-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(Ae-1.2).toFixed(2)}, ${(Ae-.2).toFixed(2)}, s); }`;(function(){let l=Y*He*2,g=new Float32Array(l),x=new Float32Array(l),y=new Float32Array(l),P=[];for(let nt=0,ft=0;nt<Y;nt++)for(let vt=0;vt<He;vt++)for(let tn=0;tn<2;tn++,ft++)g[ft]=vt*te,x[ft]=tn?1:-1,y[ft]=nt;for(let nt=0;nt<Y;nt++)for(let ft=0;ft<He-1;ft++){let vt=(nt*He+ft)*2;P.push(vt,vt+1,vt+2,vt+1,vt+3,vt+2)}let k=new an;k.setAttribute("position",new pt(new Float32Array(l*3),3)),k.setAttribute("aS",new pt(g,1)),k.setAttribute("aU",new pt(x,1)),k.setAttribute("aI",new pt(y,1)),k.setIndex(P);let V=new $t(k,new Lt(Object.assign({side:Fn,uniforms:wi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Wn+sr+E+`
        attribute float aS; attribute float aU; attribute float aI;
        varying float vS; varying float vU; varying float vI; varying float vFrei; varying float vWeit; varying float vNdv; varying float vNah;
        void main() {
          vec3 n; float frei; vec3 p = bandPunkt(aS, aI, aU, n, frei);
          float ring; stoss(p, uWelle1, 7.0, ring);
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          float lt = leit(aS, aI);
          vNah = nah * .65 + ring + .34 * lt - .3 * (leitZone(aS) - lt);     /* Zeiger und Klick machen das Band nur heller; die Leitfarbe leuchtet eine Spur st\xE4rker, die anderen treten eine Spur zur\xFCck */
          vS = aS; vU = aU; vI = aI / (NB - 1.0); vFrei = frei; vWeit = -mv.z;
          vNdv = abs(dot(normalize(mat3(viewMatrix) * n), normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Wn+`
        uniform float uFront; uniform float uHell; uniform float uPuls;
        varying float vS; varying float vU; varying float vI; varying float vFrei; varying float vWeit; varying float vNdv; varying float vNah;
        void main() {
          float da = smoothstep(uFront + .05, uFront - .6, vS); if (da <= 0.0) discard;
          float u4 = vU * vU * vU * vU, kante = mix(pow(max(0.0, 1.0 - u4), 1.6), 1.0, 1.0 - vFrei);      /* freie Bahn: voller Kern, weicher Rand */
          float lauf = vS * .5 - uZeit * .75, saat = vI * 23.7;
          float schleier = fbm(vec2(vU * 1.5 + saat, lauf));
          float faden = smoothstep(.58, .9, rausch(vec2(vU * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch(vec2(vU * 15.0 - saat, lauf * .33 + 9.0)));
          float puls = .62 + .38 * sin(vS * 1.1 - uZeit * 2.6 + saat);
          float kopf = exp(-max(uFront - vS, 0.0) * mix(1.2, 2.0, vFrei)) * step(vS, uFront + .05);
          float streif = mix(2.1, mix(.55, 1.3, vFrei), smoothstep(0.0, .75, vNdv));           /* flach gesehen leuchtet ein Band st\xE4rker; die Bahnen stehen uns zugewandt und bleiben trotzdem satt */
          float stark = kante * (.14 + .2 * vFrei + .6 * schleier * schleier + 1.15 * faden * puls) * streif * (1.0 + 1.3 * kopf * vFrei);   /* die Spitze einer Bahn leuchtet in ihrer Farbe, nicht wei\xDF */
          vec3 c = spektrum(vI) * stark + vec3(1.0, .98, .95) * kante * (faden * puls * .16 + kopf * mix(.35, .2, vFrei));
          c *= da * uHell * (1.0 + 1.6 * vNah + uPuls * .6) * smoothstep(.3, 2.8, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045);
          gl_FragColor = vec4(c, 1.0); }`},En)));V.frustumCulled=!1,V.renderOrder=3,un.add(V),Xe.bandHell=V.material.uniforms.uHell;let U=o?900:2600,W=U*2,J=new Float32Array(W),ne=new Float32Array(W),fe=new Float32Array(W),ue=new Float32Array(W),ge=new Float32Array(W),ze=new Float32Array(W);for(let nt=0;nt<U;nt++){let ft=Math.floor(m()*Y),vt=m()*Me,tn=(m()*2-1)*.95,Qt=1.6+m()*3.4,qn=m()*100;for(let Pt=0;Pt<2;Pt++){let mn=nt*2+Pt;J[mn]=ft,ne[mn]=vt,fe[mn]=tn,ue[mn]=Qt,ge[mn]=qn,ze[mn]=Pt}}let Ke=new an;Ke.setAttribute("position",new pt(new Float32Array(W*3),3)),[["aI",J],["aS0",ne],["aU",fe],["aV",ue],["aK",ge],["aEnde",ze]].forEach(nt=>Ke.setAttribute(nt[0],new pt(nt[1],1)));let bt=nt=>new Lt(Object.assign({uniforms:wi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Wn+sr+E+zr+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Me.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${nt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:nt?kr+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},En)),at=new bs(Ke,bt(!1)),At=new Js(Ke,bt(!0));at.frustumCulled=At.frustumCulled=!1,at.renderOrder=At.renderOrder=4,un.add(at,At),Xe.flussGroesse=At.material.uniforms.uGroesse})();let B=(function(){let l=o?240:420,g=l*2,x=new Float32Array(g),y=new Float32Array(g),P=[],k=Ze-.3,V=me+.02;for(let ne=0;ne<l;ne++)for(let fe=0;fe<2;fe++)x[ne*2+fe]=k+(V-k)*ne/(l-1),y[ne*2+fe]=fe?1:-1;for(let ne=0;ne<l-1;ne++){let fe=ne*2;P.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}let U=new an;U.setAttribute("position",new pt(new Float32Array(g*3),3)),U.setAttribute("aS",new pt(x,1)),U.setAttribute("aSeite",new pt(y,1)),U.setIndex(P);let W=[];for(let ne=0;ne<it;ne++)W.push(new nn(99,0,99,0));let J=new $t(U,new Lt(Object.assign({side:Fn,uniforms:wi(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:W}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Wn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${it}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${it}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
          float rc = max(uKern * (1.0 + uSchritt * n), .7 * vWpp), x = abs(vX);
          float kern = exp(-x * x / (rc * rc));                                            /* heller Kern */
          float rb = rc * 2.7 + 2.0 * vWpp, koerper = exp(-x * x / (rb * rb));             /* K\xF6rper: weich wie ein echter Lichtstrahl, kein harter Rand */
          float rh = rb * 2.0 + 4.0 * vWpp, schein = exp(-x / rh), weit = exp(-x / (rh * 2.8));   /* Streulicht in der Luft */
          float a = vX / rb, lauf = vS - uFluss;                                           /* quer im K\xF6rper gemessen; lauf: das Licht flie\xDFt nach unten */
          vec2 q = vec2(a * 1.5 + .07 * sin(lauf * .8), lauf * .85);                       /* lang gestreckt: F\xE4den l\xE4ngs des Strahls, kein Schl\xE4ngeln */
          float f1 = 1.0 - abs(2.0 * rausch(q) - 1.0), f2 = 1.0 - abs(2.0 * rausch(vec2(a * 2.3 + 5.3, (vS - uFluss * 1.08) * 1.3)) - 1.0);
          float kaustik = pow(f1, 16.0) + .6 * pow(f2, 20.0);                              /* feine Lichtf\xE4den, die nach unten flie\xDFen */
          float leben = .9 + .07 * sin(lauf * 2.3) + .14 * pow(rausch(vec2(lauf * .8, 4.0)), 3.0);
          float I = kern * (.78 + .04 * n) + koerper * (.11 + .014 * n + (.6 + .05 * n) * kaustik) + schein * (.03 + .004 * n) + weit * .01;   /* O: am noch d\xFCnnen Strahl die F\xE4den zarter (sonst wirkt er wie zwei Linien) */
          float ke = (vS - uEnde) / .22, ende = smoothstep(uEnde + .04, uEnde - .4, vS), kopf = exp(-ke * ke);
          I = I * leben * ende + kopf * (kern * .6 + schein * .18);
          I += stoss * (kern * .7 + koerper * .34 + schein * .1) * smoothstep(uEnde + .1, uEnde - .25, vS);   /* das Licht einer Umsetzung l\xE4uft als feines Lichtpaket hinunter */
          I *= smoothstep(${(Ze-.06).toFixed(3)}, ${(Ze+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},En)));return J.frustumCulled=!1,J.renderOrder=6,J.visible=!1,un.add(J),J})(),q=.46,K=u(1,0,0),H=u(0,Math.sin(q),-Math.cos(q)),_e=u(0,Math.cos(q),Math.sin(q)),Re=o?.7:1.02,Ye=.085,ke=new $t(new di(2*Re+1.8,2*Re+1.8),new Lt(Object.assign({side:Fn,uniforms:{uZeit:Xe.uZeit,uR:{value:Re},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Re+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Wn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},En)));ke.rotation.x=-Math.PI/2+q,ke.renderOrder=5,ke.frustumCulled=!1,ke.visible=!1,un.add(ke);let ut=new $t(new di(1,1),new Lt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},En)));ut.renderOrder=11,ut.frustumCulled=!1,ut.visible=!1,un.add(ut);let ht=new $t(new di(16,16),new Lt(Object.assign({side:Fn,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},En)));ht.rotation.x=-Math.PI/2+q,ht.renderOrder=8,ht.frustumCulled=!1,ht.visible=!1,un.add(ht);let rt=Q.linie.map((l,g)=>({text:l,j:g,seite:g%2?-1:1,p:[u(),u(),u(),u()],z:new nn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Wt=(function(){let l=o?56:90,g=it*l*2,x=new Float32Array(g),y=new Float32Array(g),P=new Float32Array(g),k=[];for(let J=0,ne=0;J<it;J++)for(let fe=0;fe<l;fe++)for(let ue=0;ue<2;ue++,ne++)x[ne]=J,y[ne]=fe/(l-1),P[ne]=ue?1:-1;for(let J=0;J<it;J++)for(let ne=0;ne<l-1;ne++){let fe=(J*l+ne)*2;k.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}let V=new an;V.setAttribute("position",new pt(new Float32Array(g*3),3)),V.setAttribute("aJ",new pt(x,1)),V.setAttribute("aT",new pt(y,1)),V.setAttribute("aSeite",new pt(P,1)),V.setIndex(k);let U=J=>rt.map(ne=>ne.p[J]),W=new $t(V,new Lt(Object.assign({side:Fn,uniforms:wi(["uFront","uZeit"],{uP0:{value:U(0)},uP1:{value:U(1)},uP2:{value:U(2)},uP3:{value:U(3)},uZ:{value:rt.map(J=>J.z)},uBreite:{value:o?.034:.03}}),vertexShader:`uniform vec3 uP0[${it}]; uniform vec3 uP1[${it}]; uniform vec3 uP2[${it}]; uniform vec3 uP3[${it}]; uniform vec4 uZ[${it}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Wn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() {
          float kopfT = vZ.x, schwanz = vZ.y, spur = vZ.z, hell = vZ.w, t = vT, u = vX;      /* u: Abstand von der Mitte in Kernradien */
          float ende = 1.0 - smoothstep(.8, 1.0, t);                                       /* geht im Strahl auf: kein harter Abschluss an der M\xFCndung (sonst ein heller Kasten \xFCber ihr) */
          float rest = smoothstep(schwanz - .02, schwanz + .16, t) * smoothstep(0.0, .22, t) * hell * ende;
          float lit = smoothstep(kopfT + .004, kopfT - .03, t) * rest;
          float litHof = exp(-max(t - kopfT, 0.0) * vL * 7.0) * step(.001, kopfT) * rest;    /* der Schein um den Kopf l\xE4uft weich voraus (kein gerader Abschnitt quer \xFCber ihn) */
          float spurA = spur * smoothstep(0.0, .3, t) * (t <= kopfT ? 1.0 : exp(-(t - kopfT) * vL * 7.0)) * ende;   /* die Spur l\xE4uft vorn weich aus wie litHof */
          if (lit + litHof + spurA <= .001) discard;
          float dichte = exp(-u * u), kern = exp(-u * u * 8.0), hof = .07 / (1.0 + u * u * .4);
          float fl = t * vL - uZeit * .55 - uFront * .25;
          float faden = smoothstep(.35, .95, rausch(vec2(u * .55 + vJ * 7.3, fl * 1.3)));
          float zum = (.5 + .5 * smoothstep(kopfT - .55, kopfT, t)) * (.65 + .7 * pow(rausch(vec2(vJ * 3.1, fl * 1.7)), 2.0));   /* zum Kopf hin heller, Lichtpulse flie\xDFen zur M\xFCndung */
          float kopf = exp(-max(kopfT - t, 0.0) * vL * 3.0) * step(t, kopfT + .004) * (1.0 - smoothstep(.97, 1.0, kopfT));
          float kopfHof = exp(-abs(kopfT - t) * vL * 3.0) * (1.0 - smoothstep(.97, 1.0, kopfT));
          vec3 farbe = mix(vec3(1.0, .95, .88), vec3(.95, .96, 1.0), fract(vJ * .37 + .2));    /* O: alles wei\xDFes bis warmwei\xDFes Licht (Farbe gibt es erst ab dem Prisma) */
          vec3 c = farbe * (lit * (kern * .7 + dichte * (.16 + .55 * faden)) * zum * (1.0 + 2.4 * kopf) + litHof * hof * .5 * zum * (1.0 + 2.4 * kopfHof) + spurA * (hof * .75 + dichte * .09));
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},En)));return W.frustumCulled=!1,W.renderOrder=6,W.visible=!1,un.add(W),W})();function Jt(l,g,x){let y=1-g,[P,k,V,U]=l.p;return x.set(y*y*y*P.x+3*y*y*g*k.x+3*y*g*g*V.x+g*g*g*U.x,y*y*y*P.y+3*y*y*g*k.y+3*y*g*g*V.y+g*g*g*U.y,y*y*y*P.z+3*y*y*g*k.z+3*y*g*g*V.z+g*g*g*U.z)}function yn(l){rt.forEach(function(g,x){let y=Qe(x),P=(l?.98:1.5)+(l?.1:.2)*(x*7%3)/2,k=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(l?.45:1),V=(l?1.75:2.05)+.14*(x*5%3),[U,W,J,ne]=g.p;ne.set(0,-(y-be),0),U.set(g.seite*P,ne.y+V,k),W.set(U.x*.42,U.y-.22,U.z*.42),J.copy(ne),J.y+=.95})}let sn=Ou();sn.visible=!1;let zt=o?8:16,et=14,hn=(function(){let l=zt*(et+1)*2,g=new Float32Array(l*3),x=new Float32Array(l*3),y=new Float32Array(l),P=new Float32Array(l),k=new Float32Array(l),V=new Float32Array(l),U=[];for(let fe=0;fe<zt;fe++)for(let ue=0;ue<=et;ue++)for(let ge=0;ge<2;ge++){let ze=(fe*(et+1)+ue)*2+ge;y[ze]=ge?1:-1,P[ze]=ue/et}for(let fe=0;fe<zt;fe++)for(let ue=0;ue<et;ue++){let ge=(fe*(et+1)+ue)*2;U.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let W=new an;W.setAttribute("position",new pt(g,3).setUsage(Fi)),W.setAttribute("aTan",new pt(x,3).setUsage(Fi)),W.setAttribute("aSeite",new pt(y,1)),W.setAttribute("aK",new pt(P,1)),W.setAttribute("aA",new pt(k,1).setUsage(Fi)),W.setAttribute("aB",new pt(V,1).setUsage(Fi)),W.setIndex(U);let J=new $t(W,new Lt(Object.assign({side:Fn,uniforms:wi(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},En)));J.frustumCulled=!1,J.renderOrder=7,J.visible=!1,un.add(J);let ne=[];for(let fe=zt-1;fe>=0;fe--)ne.push(fe);return{m:J,g:W,pos:g,tan:x,aa:k,bb:V,frei:ne}})();function Yt(){return hn.frei.length?hn.frei.pop():-1}function ci(l){l.schweif>=0&&(hn.frei.push(l.schweif),l.schweif=-1)}let Bi=[-1,-.9,1.5,1.6],Kt=o?88:156,Ce=[],kt=new an,ii=new Float32Array(Kt*6),Yn=new Float32Array(Kt*2),Tn=new Float32Array(Kt*2),Xn=new Float32Array(Kt*2),rr=new Float32Array(Kt*2);(function(){let l=Q.ideen,g=o?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],y=0,P=0;for(let V=0;V<Kt;V++){let U=(V+m()*.8)/Kt,W=!1,J=U<.55?.26+.58*U/.55:.84+.145*(U-.55)/.45,ne,fe,ue;if(W)ne=g[V][0],fe=g[V][1],ue=g[V][2];else{let Pt=m()*f,mn=(.55+.45*m())*(.85+.75*J);ne=Math.cos(Pt)*mn*(o?1:1.3),fe=Math.sin(Pt)*mn*(o?1.5:1),fe<.12&&(fe=.12+(.12-fe)*.7),ue=_()*1}let ge=J-.25*m()*m(),ze=m()*f,Ke=Math.acos(m()*2-1),bt=(o?1.3:1.75)+Math.pow(m(),.8)*(o?1.25:2.15),at=u(Math.sin(Ke)*Math.cos(ze)*bt*(o?.85:1.25),Math.cos(Ke)*bt,Math.sin(Ke)*Math.sin(ze)*bt);at.y<0?at.y*=.4:o&&(at.y*=1.4);let At="",nt=J>.84?.1+.04*m():.14+.04*m(),ft=m()*100,vt=m(),tn=Math.pow(m(),2.6),Qt=.62+.45*vt+1*tn,qn=.42+1.9*tn;Ce.push({g:J,auf:Math.max(0,J-ge),reise:nt,ab:u(ne,fe,ue),heim:u(),weit:at,k:ft,gr:Qt,hell:qn,text:At,versteckt:!W,sicht:0,ort:u(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Xn[V*2+1]=1}Ce.forEach(function(V){let U=V.k*.6180339%1;V.geb=d(Math.min(.74*U,.06+1.5*(V.g-V.reise)-.1),0,.74)}),kt.setAttribute("position",new pt(ii,3).setUsage(Fi)),kt.setAttribute("aA",new pt(Yn,1).setUsage(Fi)),kt.setAttribute("aG",new pt(Tn,1)),kt.setAttribute("aEnde",new pt(Xn,1)),kt.setAttribute("aS",new pt(rr,1).setUsage(Fi));for(let V=0;V<Kt;V++)Tn[V*2]=Tn[V*2+1]=Ce[V].gr;let k=new Float32Array(Kt*2);for(let V=0;V<Kt;V++)k[V*2]=k[V*2+1]=Ce[V].k;kt.setAttribute("aK",new pt(k,1))})();let Oi=(function(){let l=y=>new Lt(Object.assign({uniforms:wi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Wn+sr+zr+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${y?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${y?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:y?kr+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},En)),g=new Js(kt,l(!0)),x=new bs(kt,l(!1));return g.frustumCulled=x.frustumCulled=!1,g.renderOrder=x.renderOrder=7,un.add(g,x),Xe.ideenGroesse=g.material.uniforms.uGroesse,{punkte:g,striche:x}})(),Hr=(function(){let l=o?3200:8200,g=new Float32Array(l*3),x=new Float32Array(l),y=new Float32Array(l),P=new Float32Array(l);for(let ne=0;ne<l;ne++){let fe=he-12+m()*(Me-he+26),ue=fe<3,ge=(ue?5.2:5)+Math.pow(m(),.65)*17,ze=m()*f;ue&&Math.sin(ze)*ge>1.2&&(ze=-ze),g.set([Math.cos(ze)*ge+de*h(1,9,fe),-fe,Math.sin(ze)*ge],ne*3),x[ne]=m()*100,y[ne]=(.2+m()*.42)*(1+1.6*h(0,Me,fe)),P[ne]=fe<0?0:h(0,20,fe)*(m()<.55?1:0)}let k=new an;k.setAttribute("position",new pt(g,3)),k.setAttribute("aK",new pt(x,1)),k.setAttribute("aH",new pt(y,1)),k.setAttribute("aF",new pt(P,1));let V={value:1},U=()=>{let ne=new Js(k,new Lt(Object.assign({uniforms:wi(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:V,uDa:{value:1}}),vertexShader:Wn+sr+zr+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .21 + aK), sin(uZeit * .17 + aK * 1.7), cos(uZeit * .19 + aK * 2.3)) * .14;
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                                 /* O: Ort in der Welt (die gedrehte Fassung steht um den Funken gedreht) */
          float r0, r1; vec3 st = stoss(p, uWelle0, 9.0, r0) * 1.6; stoss(p, uWelle1, 7.0, r1); p += st;       /* der Sto\xDF des Brechens schiebt sie; ein Klick l\xE4sst sie nur aufleuchten */
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .1 * (-mv.z) * uTanH;
          float da = smoothstep(-position.y - 6.0, -position.y + 1.0, uFront);
          float funkeln = .5 + .5 * sin(uZeit * (.7 + fract(aK) * 1.9) + aK * 6.0);
          vA = uDa * aH * (.32 + .68 * da) * funkeln * (1.0 + 3.0 * nah + 4.0 * r0 + 2.0 * r1 + uPuls * .7) * smoothstep(.3, 1.8, -mv.z) * exp(-max(-mv.z - 8.0, 0.0) * .035);
          float bunt = smoothstep(-.4, .3, uFront);                                             /* O: Farbe erst ab dem Prisma */
          vC = mix(mix(mix(vec3(.95, .965, 1.0), vec3(.74, .8, 1.0), bunt), vec3(1.0, .96, .92), step(.78, fract(aK * 3.17)) * .6), mix(spektrum(fract(aK * .37)), vec3(1.0), .35), max(aF * da, r0 * bunt));   /* H 07.12.: einzelne Sterne eine Spur w\xE4rmer */   /* O3: vor dem Prisma fast reines Wei\xDF */
          vA *= 1.15 * punktFlaeche(min(uGroesse * (.6 + fract(aK * 7.3) * .9) * (1.0 + nah * .9 + r0) / max(-mv.z, .3), uGroesse * .42), -mv.z, 1.0, 4.0); gl_Position = projectionMatrix * mv;
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:kr+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},En)));return ne.frustumCulled=!1,ne.renderOrder=1,un.add(ne),ne},W=U(),J=U();return J.visible=!1,Xe.leereGroesse=V,{a:W,b:J}})(),Ba=(function(){let l=o?1300:3400,g=o?8:20,x=o?260:620,y=l+g+x,P=new Float32Array(y*3),k=new Float32Array(y),V=new Float32Array(y),U=new Float32Array(y);for(let ge=0;ge<l;ge++){let ze=m()<.2,Ke=ze?he-5+m()*(Ze+5-he+5):he-3+m()*(me+.5-he+3),bt=ze?3.8+m()*5.4:.3+3.3*m(),at=m()*f,At=Math.cos(at)*bt,nt=Math.sin(at)*bt;nt>.8&&Math.abs(At)<2.4&&(nt=-nt),P.set([At,-Ke,nt],ge*3),k[ge]=m()*100,V[ge]=.35+.9*Math.pow(m(),2.2)}{let ge=(Ke,bt)=>{let at=Math.sin(Ke*12.9898+bt*78.233)*43758.5453;return at-Math.floor(at)},ze=(Ie+xe)/2;for(let Ke=0;Ke<g;Ke++){let bt=l+Ke,at=ge(Ke,1)*2-1,At=ge(Ke,2)*f,nt=Math.sqrt(1-at*at),ft=4.3+1.2*ge(Ke,3),vt=nt*Math.cos(At),tn=nt*Math.sin(At)*.8,Qt=at;Qt>.55&&(Qt=-Qt),P.set([vt*ft,-ze+tn*ft,Qt*ft],bt*3),k[bt]=ge(Ke,4)*100,V[bt]=4+3*ge(Ke,5)}for(let Ke=0;Ke<x;Ke++){let bt=l+g+Ke,at=ge(Ke,6)*f,At=(ge(Ke,7)<.7?.17:.5)*Math.sqrt(ge(Ke,8)),nt=Ze+.2+ge(Ke,9)*(me+.1-Ze-.2);P.set([Math.cos(at)*At,-nt,Math.sin(at)*At],bt*3),k[bt]=ge(Ke,10)*100,V[bt]=1,U[bt]=1}}let W=new an;W.setAttribute("position",new pt(P,3)),W.setAttribute("aK",new pt(k,1)),W.setAttribute("aH",new pt(V,1)),W.setAttribute("aT",new pt(U,1));let J={value:1},ne=()=>{let ge=new Js(W,new Lt(Object.assign({uniforms:wi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:J,uHell:{value:1}}),vertexShader:Wn+sr+zr+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(q).toFixed(4)}, ${Math.sin(q).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:kr+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},En)));return ge.frustumCulled=!1,ge.renderOrder=2,un.add(ge),ge},fe=ne(),ue=ne();return ue.visible=!1,Xe.staubGroesse=J,{a:fe,b:ue}})(),Vr=new $t(new Fo(150,40,20),new Lt({side:Gn,depthWrite:!1,depthTest:!1,blending:er,transparent:!0,uniforms:wi(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Wn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Vr.renderOrder=0,Vr.frustumCulled=!1,un.add(Vr);function Ou(){let l=new $t(new di(1,1),new Lt(Object.assign({uniforms:{uZeit:Xe.uZeit,uSp:Xe.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ee(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Wn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
        void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
          float flack = 1.0 + (rausch(vec2(uZeit * 12.0, 1.7)) - .5) * .8 * uUnruhe + (rausch(vec2(uZeit * 2.3, 9.1)) - .5) * .35 * uUnruhe + uGlimm;
          float kern = mix(smoothstep(uKern + .9, uKern - .9, d), exp(-d * d / (uKern * uKern * 1.2)) * 1.1 + exp(-d * d / (uHof * uHof * .16)) * .3, uWeich);   /* L: uWeich = 1: weicher Kern ohne Rand (die Lichter der Umsetzungen) */
          float hof = exp(-d / (uHof * .26)) * .62 + exp(-d * d / (uHof * uHof * .5)) * .07;      /* spitz zur Mitte hin: gl\xFChender Punkt, kein Ball */
          float licht = kern * mix(1.7, .9, uFlach) + hof * flack * (1.0 - uFlach);
          float spl = 0.0;                                                                 /* Splitter: uSplit = (Alter in Sekunden, Zufallswert) */
          if (uSplit.x < .38) { float a = uSplit.x / .38;
            for (int i = 0; i < 5; i++) { float fi = float(i); float w = hash(vec2(uSplit.y, fi + .3)) * 6.2832; vec2 r = vec2(cos(w), sin(w));
              float lang = dot(q, r), quer = abs(q.x * r.y - q.y * r.x), weite = 10.0 + 18.0 * hash(vec2(fi + 2.1, uSplit.y));
              float kopf = uKern + 3.0 + weite * (1.0 - (1.0 - a) * (1.0 - a));
              spl += smoothstep(1.0, .2, quer) * smoothstep(kopf + .8, kopf - .8, lang) * smoothstep(kopf - 5.0 - weite * .3, kopf, lang) * (1.0 - a) * step(fi, 2.5 + 2.5 * hash(vec2(uSplit.y, 7.7))); } }
          vec3 farbe = vec3(1.0, .97, .92) * (licht + spl * 1.3 * (1.0 - uFlach)) + vec3(1.0, .94, .86) * exp(-d / (uHof * 1.3 + 8.0)) * .018 * uWarm;   /* O3: warmwei\xDF statt orange-braun */   /* L nachgebessert: ein kaum sichtbarer warmer Schein um den Funken, er w\xE4chst mit jeder Idee (\xFCber uHof) */
          if (uBunt > 0.0) {                                                               /* D: der Schlussfunke tr\xE4gt alle Farben (wie in Konzept C): ein Kranz, der langsam uml\xE4uft */
            float w = atan(q.y, q.x); float kranz = pow(rausch(vec2(cos(w), sin(w)) * 3.0 + uZeit * .12), 4.0) * exp(-d / (uHof * .55)) * 2.2;
            farbe += spektrum(fract(w / 6.2832 + uZeit * .03)) * (kranz * 1.6 + exp(-pow((d - uHof * .75) / (uHof * .16), 2.0)) * .3) * uBunt; }
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},En)));return l.frustumCulled=!1,l.renderOrder=9,un.add(l),l}function zu(l,g,x,y,P){let k=l.material.uniforms,V=2*(y*3.2+36);k.uKern.value=x,k.uHof.value=y,k.uPx.value=V,l.position.copy(g),l.scale.setScalar(V*P)}let Gr=Ou(),Qo=Ou(),hd=u(de,-Me,0),As=1,Wr=new is;Wr.position.set(w.z,-w.x,0);let Xr=z(G).map(l=>new Ee(l[1]-w.z,-(l[0]-w.x))),fd=(function(){let l=new Ea(Xr),g=new Uo(l,{depth:2*As-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return g.translate(0,0,-As+.07),g.computeVertexNormals(),g})(),dd=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,ku=new Un(4,4,{type:li,depthBuffer:!1}),ar=new Lt({transparent:!0,depthWrite:!1,depthTest:!1,side:Wi,uniforms:{tHinter:{value:ku.texture},uAufl:{value:new Ee(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new O},uZeit:Xe.uZeit,uSp:Xe.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Wn+dd+`
      uniform sampler2D tHinter; uniform vec2 uAufl; uniform float uLicht; uniform float uBruch; uniform float uGlut; uniform float uFarbig; uniform vec3 uEin;
      varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() {
        vec3 n = normalize(vNv), v = normalize(-vPv); float ndv = max(dot(n, v), 0.0);
        vec2 uv = gl_FragCoord.xy / uAufl; float fres = .04 + .96 * pow(1.0 - ndv, 5.0);
        vec2 ver = -n.xy * (.05 + .16 * (1.0 - ndv));                                   /* Glas lenkt den Blick ab, an den Fasen stark */
        vec3 hinten = vec3(texture2D(tHinter, uv + ver * .86).r, texture2D(tHinter, uv + ver).g, texture2D(tHinter, uv + ver * 1.16).b);
        vec3 nw = normalize(vNw), vw = normalize(cameraPosition - vPw); vec3 r = reflect(-vw, nw);
        vec3 farbe = hinten * (1.0 - fres) * vec3(.95, .975, 1.0);
        farbe += vec3(studio(r)) * fres * 2.3 * mix(vec3(1.0), spektrum(fract(r.x * .8 + r.y * 1.4 + .3)), .25 + .5 * uBruch);
        farbe += vec3(.55, .68, 1.0) * (pow(1.0 - ndv, 2.5) * .22 + .018);
        float dEin = length(vPw.xy - uEin.xy);                                           /* der Strahl erleuchtet das Glas von innen */
        farbe += mix(vec3(1.0, .97, .9), spektrum(fract(atan(vPw.y - uEin.y, vPw.x - uEin.x) / 6.2832 * 1.6 + .15)), uFarbig * .8) * uGlut * (exp(-dEin * dEin / .5) * .2 + exp(-dEin * dEin / .03) * .5);
        farbe += spektrum(fract(vPw.x * .55 + vPw.y * .35 + uZeit * .05)) * pow(1.0 - ndv, 2.0) * (.05 + uBruch * .9);   /* beim Brechen blitzen die Kanten in Farbe */
        gl_FragColor = vec4(farbe, uLicht); }`}),pd=new Lt(Object.assign({side:Gn,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:dd+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},En)),Oa=new $t(fd,ar),Hu=new $t(fd,pd);Oa.renderOrder=12,Hu.renderOrder=8;let za=(function(){let l=[],g=[],x=[];for(let U=0;U<3;U++){let W=Xr[U],J=Xr[(U+1)%3];x.push([W.x,W.y,As,J.x,J.y,As])}for(let U=0;U<3;U++){let W=Xr[U];x.push([W.x,W.y,As,W.x,W.y,-As])}for(let U=0;U<3;U++){let W=Xr[U],J=Xr[(U+1)%3];x.push([W.x,W.y,-As,J.x,J.y,-As])}let y=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((U,W)=>{let J=W<3?y[W]:W<6?.54:[.7,.8,.9][W-6],ne=W<3?P[W]:W<6?.7:[.8,.9,1][W-6];l.push(...U),g.push(J,ne)});let k=new an;k.setAttribute("position",new pn(l,3)),k.setAttribute("aL",new pn(g,1));let V=new bs(k,new Lt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},En)));return V.renderOrder=13,V})();Wr.add(Hu,Oa,za),un.add(Wr);let qr=new an,Vu=new Float32Array((Y+1)*2*3),Gu=new Float32Array((Y+1)*2*3),Wu=new Float32Array((Y+1)*2),jo=new wt;{let l=[];for(let g=0;g<Y;g++){let x=g*2;l.push(x,x+1,x+2,x+1,x+3,x+2)}qr.setIndex(l);for(let g=0;g<=Y;g++)v((g-.5)/(Y-1),jo).lerp(p,.35),Gu.set([1,.97,.92],g*6),Gu.set([jo.r,jo.g,jo.b],g*6+3),Wu[g*2]=0,Wu[g*2+1]=1}qr.setAttribute("position",new pt(Vu,3).setUsage(Fi)),qr.setAttribute("color",new pt(Gu,3)),qr.setAttribute("aD",new pt(Wu,1));let ka=new $t(qr,new Lt(Object.assign({side:Fn,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Xe.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},En)));ka.frustumCulled=!1,ka.renderOrder=10,un.add(ka);function md(l){for(let x=0;x<=Y;x++){let y=l[Math.min(x,Y-1)],P=l[Math.max(x-1,0)],k=(x/Y-.5)*2*.07;Vu.set([y.ein[1]+k,-y.ein[0],0],x*6);let V=(y.aus[1]+P.aus[1])/2,U=-(y.aus[0]+P.aus[0])/2,W=x===0?y.aus[1]-(l[1].aus[1]-y.aus[1])*.5:x===Y?P.aus[1]+(P.aus[1]-l[Y-2].aus[1])*.5:V,J=x===0?-y.aus[0]+(l[1].aus[0]-y.aus[0])*.5:x===Y?-P.aus[0]-(P.aus[0]-l[Y-2].aus[0])*.5:U;Vu.set([W,J,0],x*6+3)}qr.attributes.position.needsUpdate=!0}md(xt),ar.uniforms.uEin.value.set(xt[0].ein[1],-xt[0].ein[0],0);let Rs=u((xt[0].aus[1]+xt[Y-1].aus[1])/2,-(xt[0].aus[0]+xt[Y-1].aus[0])/2,0),os=new $t(new di(15,15),new Lt(Object.assign({uniforms:{uZeit:Xe.uZeit,uSp:Xe.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Wn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},En)));os.position.copy(Rs),os.frustumCulled=!1,os.renderOrder=14,un.add(os);let Zi=new $t(new di(56,56),new Lt(Object.assign({side:Fn,uniforms:{uSp:Xe.uSp,uZeit:Xe.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Wn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},En)));Zi.position.copy(Rs),Zi.frustumCulled=!1,Zi.renderOrder=14,un.add(Zi);let gd=[Oa,os,Zi];function vg(l){let g=[];for(let x=0;x<Y;x++)g.push(F(l,I(We(x)))||xt[x]);on(g,Fe),qt.needsUpdate=!0,ni.needsUpdate=!0,md(g)}let xg=new Oo;function Xu(l){let g=xg.load(l);return g.colorSpace=Vn,g.anisotropy=4,g}let el=new ba(new Uint8Array([6,7,10,255]),1,1);el.needsUpdate=!0,ye.forEach(function(l){let g=new is;g.position.set(de,-l.s,0),un.add(g);let x=new $t(new di(l.b,l.h),new Lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ic,blendSrc:Lc,blendDst:xa,uniforms:{uBild:{value:el},uBild2:{value:el},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Xe.uZeit,uSp:Xe.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Wn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
        vec3 seite(vec2 uv) { return mix(texture2D(uBild, uv).rgb, texture2D(uBild2, uv).rgb, uMisch); }
        void main() {
          float y = 1.0 - vUv.y, linie = uAuf * 1.5 - .2;
          float da = smoothstep(linie, linie - .012, y);
          float frisch = 1.0 - smoothstep(0.0, .3, linie - y);
          float sp = frisch * .04;
          vec3 c = vec3(seite(vUv + vec2(sp * .35, sp)).r, seite(vUv).g, seite(vUv - vec2(sp * .35, sp)).b) * .8;
          vec3 bunt = spektrum(vUv.x);
          c += bunt * frisch * .55 * (.6 + .4 * sin(y * 240.0 - uZeit * 14.0));
          float scan = exp(-abs(y - linie) * 80.0) * step(.002, uAuf) * step(uAuf, .995);
          c += (bunt * 1.8 + vec3(1.0)) * scan;
          c = c * (1.0 + uBlitz * .75) + bunt * uBlitz * .16;                                /* D: die fertige Seite blitzt einmal auf */
          float alpha = max(da, scan);
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let y=new $t(new di(l.b+5,l.h+5),new Lt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Ee(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Xe.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},En)));y.position.z=-.08,y.renderOrder=2,y.frustumCulled=!1,g.add(y,x);let P=new $t(Zi.geometry,Zi.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,g.add(P),l.ring=P,l.moment=-99,l.gruppe=g,l.flaeche=x.material.uniforms,l.schein=y.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let vd=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Zr=[],tl=0,nl=0,_g=Xu(vd[0]);ye[0].flaeche.uBild.value=_g;let yg=Xu("/assets/img/ref-golf-film.webp");ye[1].flaeche.uBild.value=yg;let si=null,Ha=null;function Mg(){si||(si=document.createElement("video"),si.muted=!0,si.loop=!0,si.playsInline=!0,si.setAttribute("playsinline",""),si.preload="auto",si.src="/assets/img/ref-golf-film.mp4",si.addEventListener("playing",function(){Ha||(Ha=new Eo(si),Ha.colorSpace=Vn,ye[1].flaeche.uBild2.value=Ha)}))}let bg=new Un(4,4,{type:li,samples:o?0:4}),or=new Fu(Zn,bg);or.addPass(new Nu(un,gt));let mi=new Fa(new Ee(256,256),.5,.6,.78);or.addPass(mi),(function(){let l=[1.36,2.45,3.53,4.6,5.7];mi.separableBlurMaterials.forEach(g=>g.dispose()),mi.separableBlurMaterials=l.map(function(g){let x=Math.ceil(g*3)+1,y=mi.getSeperableBlurMaterial(x),P=[];for(let k=0;k<x;k++)P.push(Math.exp(-.5*k*k/(g*g)));return y.uniforms.gaussianCoefficients.value=P,y}),mi.threshold=.6,mi.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=mi.compositeMaterial;mi.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ee(1,1))};let g=(P,k)=>`bik(blurTexture${P}, vUv, uTexel[${k}])`,x=P=>`texture2D(blurTexture${P}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${x(1)} + bloomFactors[1] * ${o?x(2):g(2,1)} + bloomFactors[2] * ${g(3,2)}
        + bloomFactors[3] * ${g(4,3)} + bloomFactors[4] * ${g(5,4)}); }`,l.needsUpdate=!0;let y=mi.setSize.bind(mi);mi.setSize=function(P,k){y(Math.max(8,Math.round(P*Ts)),Math.max(8,Math.round(k*Ts))),mi.renderTargetsVertical.forEach((V,U)=>{l.uniforms.uTexel.value[U].set(1/V.width,1/V.height)})}})(),Zn.toneMapping=Aa,Zn.toneMappingExposure=1,or.addPass(new Bu);let qu=new Ua({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});or.addPass(qu);let Ut=(function(){let l=null,g,x,y,P,k=[],V,U,W=!1,J=!1,ne=!1,fe=0,ue=0,ge=0,ze=0,Ke=1.5;try{W=sessionStorage.getItem("lw-ton")==="aus"}catch{}let bt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],at=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],At=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],nt=0,ft=.55,vt=0,tn=()=>W||ne?0:ft*(1-.8*fe)*(1-.85*vt);function Qt(Le,ct){let ve=Math.floor(l.sampleRate*Le),Ve=l.createBuffer(2,ve,l.sampleRate);for(let Pe=0;Pe<2;Pe++){let je=Ve.getChannelData(Pe);for(let ot=0;ot<ve;ot++)je[ot]=(Math.random()*2-1)*(ct?Math.pow(1-ot/ve,ct):1)}return Ve}function qn(){let Le=window.AudioContext||window.webkitAudioContext;if(!Le)return!1;l=new Le,g=l.createGain(),g.gain.value=0;let ct=l.createDynamicsCompressor();ct.threshold.value=-16,ct.ratio.value=4,ct.attack.value=.01,ct.release.value=.3,P=l.createAnalyser(),P.fftSize=1024,g.connect(ct),ct.connect(P),P.connect(l.destination),y=l.createConvolver(),y.buffer=Qt(3.8,2.6);let ve=l.createGain();ve.gain.value=.6,y.connect(ve),ve.connect(g),x=l.createBiquadFilter(),x.type="lowpass",x.frequency.value=230,x.Q.value=.5,x.connect(g),x.connect(y),bt[0].forEach(function(Pe,je){let ot=l.createGain();ot.gain.value=0,ot.connect(x);let It=[-7,6].map(function(An){let xn=l.createOscillator();return xn.type="sawtooth",xn.frequency.value=Pe,xn.detune.value=An+(je-2)*1.5,xn.connect(ot),xn.start(),xn}),Ht=l.createOscillator(),ln=l.createGain();Ht.frequency.value=.05+je*.023,ln.gain.value=.012,Ht.connect(ln),ln.connect(ot.gain),Ht.start(),k.push({g:ot,os:It})});let Ve=l.createBufferSource();return Ve.buffer=Qt(2,0),Ve.loop=!0,U=l.createBiquadFilter(),U.type="bandpass",U.frequency.value=500,U.Q.value=.7,V=l.createGain(),V.gain.value=0,Ve.connect(U),U.connect(V),V.connect(g),V.connect(y),Ve.start(),!0}function Pt(Le,ct,ve,Ve){if(!J||W)return;let Pe=l.currentTime+(ve||0),je=Ve||2.4,ot=l.createGain();ot.gain.setValueAtTime(0,Pe),ot.gain.linearRampToValueAtTime(ct,Pe+.008),ot.gain.exponentialRampToValueAtTime(1e-4,Pe+je);let It=l.createOscillator();It.type="sine",It.frequency.value=Le,It.connect(ot);let Ht=l.createOscillator(),ln=l.createGain();Ht.type="sine",Ht.frequency.value=Le*2.76,ln.gain.value=.22,Ht.connect(ln),ln.connect(ot);let An=ot;if(l.createStereoPanner){let dr=l.createStereoPanner();dr.pan.value=Math.random()*1.4-.7,ot.connect(dr),An=dr}let xn=l.createGain();xn.gain.value=.45,An.connect(xn),xn.connect(g),An.connect(y),It.start(Pe),Ht.start(Pe),It.stop(Pe+je+.1),Ht.stop(Pe+je+.1)}function mn(){if(!l)return;let Le=l.currentTime,ct=[.17,.13,.1*ue,.085*ue,.07*ue];k.forEach((ve,Ve)=>{ve.g.gain.setTargetAtTime(ct[Ve],Le,1.4)}),x.frequency.setTargetAtTime(230+2500*Math.pow(ue,1.4),Le,1)}function Se(){if(W||!l&&!qn())return!1;if(l.state==="suspended"&&l.resume(),!J){J=!0,g.gain.setTargetAtTime(tn(),l.currentTime,.9),mn();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:Se,laeuft:()=>J&&!W,aus:()=>W,schalte(){W=!W;try{sessionStorage.setItem("lw-ton",W?"aus":"an")}catch{}return W?(l&&g.gain.setTargetAtTime(0,l.currentTime,.15),J=!1):Se(),!W},takt(Le,ct,ve,Ve,Pe){if(!J||W)return;let je=l.currentTime;Math.abs((Pe||0)-fe)>.02&&(fe=Pe||0,ne||g.gain.setTargetAtTime(tn(),je,2.2));let ot=Ve?(.35+.65*h(oe+.005,.62,ct))*(1-.72*h(.84,.97,ct)):0;Math.abs(ot-ue)>.02&&(ue=ot,mn());let It=Math.min(1,Math.abs(ve)*9);if(V.gain.setTargetAtTime(It*.16,je,.12),U.frequency.setTargetAtTime(350+It*1500,je,.2),ze+=Le,ze>13&&(ze=0,ge=(ge+1)%bt.length,k.forEach((Ht,ln)=>Ht.os.forEach(An=>An.frequency.setTargetAtTime(bt[ge][ln],je,1.3)))),Ke-=Le*(1+It*2),Ke<=0){Ke=((Ve?.7:1.8)+Math.random()*(Ve?1.9:3.2))*(1+2.5*fe);let Ht=Ve?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Pt(at[Ht]*(ge===1?.943874:1),(Ve?.05:.035)*(1-.5*fe),0,3)}},ereignis(Le,ct){if(!J||W)return;let ve=l.currentTime;if(Le==="bruch"){let Ve=l.createOscillator(),Pe=l.createGain();Ve.type="sine",Ve.frequency.setValueAtTime(96,ve),Ve.frequency.exponentialRampToValueAtTime(30,ve+1.5),Pe.gain.setValueAtTime(.9,ve),Pe.gain.exponentialRampToValueAtTime(1e-4,ve+2),Ve.connect(Pe),Pe.connect(g),Ve.start(ve),Ve.stop(ve+2.1);let je=l.createBufferSource(),ot=l.createBiquadFilter(),It=l.createGain();je.buffer=Qt(1.6,1.5),ot.type="lowpass",ot.frequency.setValueAtTime(8e3,ve),ot.frequency.exponentialRampToValueAtTime(160,ve+1.4),It.gain.value=.4,je.connect(ot),ot.connect(It),It.connect(g),It.connect(y),je.start(ve),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Ht,ln)=>Pt(Ht,.11,.03+ln*.07,4.5)),ue=.5,mn()}else if(Le==="werk"){let Ve=l.createOscillator(),Pe=l.createGain();Ve.type="sine",Ve.frequency.setValueAtTime(110,ve),Ve.frequency.exponentialRampToValueAtTime(41,ve+1.2),Pe.gain.setValueAtTime(.55,ve),Pe.gain.exponentialRampToValueAtTime(1e-4,ve+1.6),Ve.connect(Pe),Pe.connect(g),Ve.start(ve),Ve.stop(ve+1.7);let je=l.createBufferSource(),ot=l.createBiquadFilter(),It=l.createGain();je.buffer=Qt(1.3,1.8),ot.type="lowpass",ot.frequency.setValueAtTime(400,ve),ot.frequency.exponentialRampToValueAtTime(5200,ve+.5),It.gain.value=.16,je.connect(ot),ot.connect(It),It.connect(g),It.connect(y),je.start(ve),(ct?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Ht,ln)=>Pt(Ht,.1-ln*.012,.04+ln*.09,4.2))}else if(Le==="ring"){Pt(1174.66,.075,0,3.6),Pt(2349.32,.04,.02,3),Pt(1760,.035,.09,3.2);let Ve=l.createBufferSource(),Pe=l.createBiquadFilter(),je=l.createGain();Ve.buffer=Qt(1.1,1.6),Pe.type="bandpass",Pe.Q.value=3,Pe.frequency.setValueAtTime(700,ve),Pe.frequency.exponentialRampToValueAtTime(2600,ve+.7),je.gain.setValueAtTime(1e-4,ve),je.gain.exponentialRampToValueAtTime(.04,ve+.12),je.gain.exponentialRampToValueAtTime(1e-4,ve+1),Ve.connect(Pe),Pe.connect(je),je.connect(g),je.connect(y),Ve.start(ve)}else if(Le==="enger"){let Ve=l.createBufferSource(),Pe=l.createBiquadFilter(),je=l.createGain();Ve.buffer=Qt(3.2,.6),Pe.type="bandpass",Pe.Q.value=7,Pe.frequency.setValueAtTime(420,ve),Pe.frequency.exponentialRampToValueAtTime(1900,ve+3),je.gain.setValueAtTime(1e-4,ve),je.gain.exponentialRampToValueAtTime(.06,ve+1.6),je.gain.exponentialRampToValueAtTime(1e-4,ve+3.2),Ve.connect(Pe),Pe.connect(je),je.connect(g),je.connect(y),Ve.start(ve),[587.33,880].forEach((ot,It)=>Pt(ot,.028,.3+It*.5,3.6)),[[293.66,.034],[440,.014]].forEach(function(ot){let It=l.createOscillator(),Ht=l.createGain();It.type="sine",It.frequency.setValueAtTime(ot[0],ve),It.frequency.exponentialRampToValueAtTime(ot[0]*4,ve+2.9),Ht.gain.setValueAtTime(1e-4,ve),Ht.gain.exponentialRampToValueAtTime(ot[1],ve+2.2),Ht.gain.exponentialRampToValueAtTime(1e-4,ve+3.1),It.connect(Ht),Ht.connect(g),Ht.connect(y),It.start(ve),It.stop(ve+3.2)})}else if(Le==="zuenden2"){let Ve=l.createOscillator(),Pe=l.createOscillator(),je=l.createGain();Ve.type="sine",Pe.type="triangle",Ve.frequency.setValueAtTime(98,ve),Ve.frequency.exponentialRampToValueAtTime(65.41,ve+1.2),Pe.frequency.setValueAtTime(196,ve),Pe.frequency.exponentialRampToValueAtTime(130.81,ve+1.2);let ot=l.createGain();ot.gain.value=.25,Pe.connect(ot),ot.connect(je),je.gain.setValueAtTime(1e-4,ve),je.gain.exponentialRampToValueAtTime(.38,ve+.03),je.gain.exponentialRampToValueAtTime(1e-4,ve+1.5),Ve.connect(je),je.connect(g),je.connect(y),Ve.start(ve),Pe.start(ve),Ve.stop(ve+1.6),Pe.stop(ve+1.6);let It=l.createBufferSource(),Ht=l.createBiquadFilter(),ln=l.createGain();It.buffer=Qt(.9,2.4),Ht.type="lowpass",Ht.frequency.setValueAtTime(5200,ve),Ht.frequency.exponentialRampToValueAtTime(260,ve+.8),ln.gain.value=.13,It.connect(Ht),Ht.connect(ln),ln.connect(g),ln.connect(y),It.start(ve);{let An=l.createOscillator(),xn=l.createGain();An.type="sine",An.frequency.setValueAtTime(1760,ve),An.frequency.exponentialRampToValueAtTime(110,ve+.42),xn.gain.setValueAtTime(1e-4,ve),xn.gain.exponentialRampToValueAtTime(.05,ve+.02),xn.gain.exponentialRampToValueAtTime(1e-4,ve+.5),An.connect(xn),xn.connect(g),xn.connect(y),An.start(ve),An.stop(ve+.55)}[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((An,xn)=>Pt(An[0],An[1],.02+xn*.045,4.2))}else if(Le==="muendung"){let Ve=at[2+ct%8];Pt(Ve,.05,0,3.4),Pt(Ve*1.5,.018,.06,2.6);let Pe=l.createOscillator(),je=l.createGain();Pe.type="sine",Pe.frequency.value=Ve/4,je.gain.setValueAtTime(1e-4,ve),je.gain.exponentialRampToValueAtTime(.07,ve+.12),je.gain.exponentialRampToValueAtTime(1e-4,ve+1.6),Pe.connect(je),je.connect(g),Pe.start(ve),Pe.stop(ve+1.7)}else if(Le==="zuenden")Pt(1174.66,.11,0,3.6),Pt(2349.32,.035,.015,2.2),Pt(1760,.045,.11,3.2);else if(Le==="welle")Pt(at[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Le==="tipp")Pt(at[4+ct%9],.016,0,.8);else if(Le==="funke")Pt(1174.66,.09,0,3),Pt(1760,.06,.12,3.4);else if(Le==="feld")Pt(1174.66,.045,0,2.6),Pt(1760,.03,.12,2.8);else if(Le==="bahn")Pt(at[2+ct%7],.04,0,2.2);else if(Le==="idee")nt=d(ct,0,1),Pt(At[Math.min(At.length-1,Math.floor(nt*At.length))],.03+.03*nt,0,1.2);else if(Le==="wunsch"){let Ve=At[Math.min(At.length-1,Math.floor(nt*At.length))];Pt(Ve,.05,0,2.6),Pt(Ve*1.5,.02,.07,2.2)}},ducke(Le){ne=Le,l&&J&&g.gain.setTargetAtTime(tn(),l.currentTime,Le?.25:.8)},pegel(){if(!P)return 0;let Le=new Float32Array(P.fftSize);P.getFloatTimeDomainData(Le);let ct=0;for(let ve=0;ve<Le.length;ve++)ct+=Le[ve]*Le[ve];return Math.sqrt(ct/Le.length)},zustand(){return l?l.state:"keiner"},leiser(){return fe},stille(Le){Math.abs(Le-vt)<.01||(vt=Le,l&&J&&!ne&&g.gain.setTargetAtTime(tn(),l.currentTime,.6))},stilleWert(){return vt}}})();function ls(l){let g=l.length,x=[];for(let y=0;y<g;y++){let P=l[Math.max(0,y-1)],k=l[Math.min(g-1,y+1)],V=(k[1]-P[1])/(k[0]-P[0]);if(y>0&&y<g-1){let U=(l[y][1]-P[1])/(l[y][0]-P[0]),W=(k[1]-l[y][1])/(k[0]-l[y][0]);V=U*W<=0?0:Math.sign(U)*Math.min(Math.abs(V),3*Math.abs(U),3*Math.abs(W))}x.push(V)}return function(y){let P=0;for(;P<g-2&&y>l[P+1][0];)P++;let k=l[P],V=l[P+1],U=V[0]-k[0],W=d((y-k[0])/U,0,1),J=W*W,ne=J*W;return(2*ne-3*J+1)*k[1]+(ne-2*J+W)*U*x[P]+(-2*ne+3*J)*V[1]+(ne-J)*U*x[P+1]}}let Sg=1.35,xd=.25,Zu=[5,5],Yu=null,Va=null,_d=null,yd=null,Md=null,bd=null,Sd=null,Ed=null,wd=null,Yr=45,Eg=112;function wg(){let l=gt.aspect,g=Math.tan(Yr*Math.PI/360),x=l<.8;Zu=ye.map(ze=>Math.max(ze.b/((x?.94:.7)*2*g*l),ze.h/(.62*2*g)));let[y,P]=ye,k=Zu,V=Me,U=b,W=x?1.25:1;Va=ls([[0,he],[U.auftakt,he+.1],[U.ideen[0],Ie],[.106,Ie+(xe-Ie)*.205],[.13,Ie+(xe-Ie)*.494],[.152,Ie+(xe-Ie)*.759],[U.ideen[1],xe],[U.zuend,Ze],[U.schuss,Ze+_t],[U.loesungen,Ze+_t+.55],[U.linie,Qe(it-1)+.35],[.32,-2.3],[.347,-1.15],[U.eintritt,me-.05],[U.bruch,0],[.378,3.4],[.392,5.2],[U.faecher,7.6],[U.lenken[0],Ae],[U.lenken[1],M],[U.bahnen,M+2.2],[.62,y.oben_s-2.8],[U.werk1[0],y.oben_s],[U.werk1[1],y.unten_s+.4],[U.werk1[2],y.unten_s+1.3],[U.andere,y.unten_s+4.8],[.762,P.oben_s-3.85],[U.werk2[0],P.oben_s],[U.werk2[1],P.unten_s+.4],[U.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,V-2.5],[U.schluss,V],[.945,V+1.5],[1,V+3]]);let J=x?.74:1,ne=[[0,.05,4.4],[U.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[U.ideen[1],.03,6.4],[.1815,-.02,5.95],[U.zuend,-.06,5],[U.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(ze=>[ze[0],Va(ze[0])-ze[1]*2*ze[2]*J*g,ze[2]*J]),fe=ze=>[ze,Va(ze)-Sg];Yu=ls(ne.map(ze=>[ze[0],ze[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],fe(.408),fe(U.faecher),fe(U.lenken[0]),fe(U.lenken[1]),fe(U.bahnen),fe(.62),[.638,y.s-2.9],[U.werk1[1],y.s-.12],[U.werk1[2],y.s+.45],fe(U.andere),fe(.762),[.779,P.s-3],[U.werk2[1],P.s-.12],[U.werk2[2],P.s+.45],fe(.875),[.915,V-3.2],[.935,V-.1],[1,V]]));let ue=x?(6*qe+1.6)/(2*g*l):Math.max(d(innerHeight/(224*g)*.93,6.4,9.2),4.9/(g*l)),ge=6.2;Eg=x?0:112,_d=ls(ne.map(ze=>[ze[1],ze[2]]).concat([[-3.3,6.3*J],[-1.6,(x?5.3:6)*W],[-.4,(x?5.35:5.45)*W],[1.5,5.6*W],[4.2,ue*.94],[6.5,ue],[y.s-6.2,ue],[y.s-1.6,k[0]],[y.s+.8,k[0]],[y.s+5.5,ue],[P.s-6.5,ue],[P.s-1.6,k[1]],[P.s+.8,k[1]],[V-2,ge],[V,ge]])),yd=ls([[he-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),Md=ls([[he-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[y.s-5.5,.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),bd=ls([[he-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[y.s-5.5,1.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),yl=mp(),Sd=ls([[he-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,de],[V,de]]),Ed=ls([[he-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,de],[V,de]]),wd=ls([[he-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[y.s-4,.42],[y.s-1.2,.24],[y.s+.8,.24],[y.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),xd=.04*2*4.5*J*g*l,Xe.uRadK.value=x?.85:1,yn(x),Bg()}let Ti=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(l=>{let g=l.getAttribute("data-lw-st").split(",");return{el:l,von:+g[0],bis:+g[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),Td=Ti.find(l=>l.ort==="anfrage"),il=Td?Td.von:.935;function Ad(l){let g=Ti.length?Ti[0].ort:"";return Ti.forEach(x=>{x.ort&&l>=x.von-.004&&(g=x.ort)}),g}let Rd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),sl=e.querySelector(".lw-weg");function Cd(){return Math.max(1,(sl?sl.offsetHeight:i.scrollHeight)-innerHeight)}function Tg(l,g){let x=innerHeight;Ti.forEach((y,P)=>{let k=1/ih(y.von),V=1/ih(y.bis),U=y.von<=0?1:h(y.von-.004*k,y.von+.012*k,l),W=y.bis>=1?1:1-h(y.bis-.012*V,y.bis+.004*V,l),J=Math.min(U,W);if(J<=0&&y.sicht===0&&!(y.bleibt&&l>y.bis&&l<y.bis+.06))return;let ne=J;if(y.bleibt){let ue=1-h(y.bis+.03*V,y.bis+.044*V,l),ge=Math.min(U,ue);ne=Math.max(J,ge);let ze=ne>.001?J/ne:0;y.el.style.setProperty("--lw-rest",ze.toFixed(3)),y.el.style.setProperty("--lw-glanz",d((ge-J)*1.4,0,1).toFixed(3))}y.sicht=ne,y.el.style.opacity=ne.toFixed(3);let fe=P===0?-h(0,b.auftakt*1.12,l)*.12*x:(W-U)*.07*x+((y.von+y.bis)/2-l)*60;y.el.style.transform="translate3d("+(y.ort==="anfrage"?0:-g*9).toFixed(1)+"px,"+fe.toFixed(1)+"px,0)",y.el.classList.toggle("lw-da",J>.6),y.spaet.forEach(ue=>{ue.el.style.opacity=(h(ue.ab,ue.ab+.014/ih(ue.ab),l)*(y.bleibt&&ne>.001?J/ne:1)).toFixed(3)})}),Rd.forEach(y=>{let P=+y.getAttribute("data-lw-sprung");y.setAttribute("aria-current",Math.abs(l-P)<.06?"true":"false")})}function rl(l,g){window.scrollTo({top:sh(l)*Cd(),behavior:g?"auto":"smooth"})}Ti.forEach((l,g)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||rl(g===0?0:(l.von+l.bis)/2,!0)})}),Rd.forEach(l=>{l.addEventListener("click",function(){rl(+l.getAttribute("data-lw-sprung"))})});let Pd=document.querySelector("#menue [data-kontakt]");Pd&&Pd.addEventListener("click",function(l){l.preventDefault(),rl(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let g=Ad(Math.max(0,yt));g==="loesungen"&&!/\/o\/?$/.test(l.getAttribute("href").split("#")[0])&&(g="linie"),l.href=l.getAttribute("href").split("#")[0]+(g&&g!=="anfang"?"#zu="+g:"")})});let Ga=e.querySelector(".lw-weiter"),Ku=Ga?Ga.querySelector("span"):null,Id=performance.now(),$u=!1,Ju=0,WM=e.querySelector(".lw-start"),Yi=null;function Cs(){let l=Ut.laeuft();i.classList.toggle("lw-ton-an",l),Yi&&(Yi.setAttribute("aria-pressed",l?"true":"false"),Yi.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),Yi.title=l?"Musik aus":"Musik an")}function Qu(){i.classList.add("lw-gewaehlt"),Ju=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(Yi=document.createElement("button"),Yi.type="button",Yi.className="rund lw-ton",Yi.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(Yi,l.firstChild),Yi.addEventListener("click",function(){Ut.laeuft()||Ut.aus()?Ut.schalte():Ut.start(),Cs(),Qu()}));let g=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");g&&g.addEventListener("click",function(){Ut.aus()?Ut.schalte():Ut.start(),Cs(),Qu(),Ut.ereignis("funke"),Xe.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){Ut.aus()||Ut.schalte(),Cs(),Qu()});let y="";try{y=sessionStorage.getItem("lw-ton")||""}catch{}if(y&&i.classList.add("lw-gewaehlt"),y==="an"){Ut.start();let P=function(){Ut.start(),Cs(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}Cs()})();let ju=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),In=e.querySelector(".lw-live"),eh=In?In.querySelector("iframe"):null,Ag=In?In.querySelector("[data-lw-live-name]"):null,Rg=In?In.querySelector("[data-lw-live-neu]"):null,Ai=!1;function Ld(l){let g=ye[l],x=ju[l];if(!In||Ai)return;let y=x.getBoundingClientRect();In.style.setProperty("--x",y.left+"px"),In.style.setProperty("--y",y.top+"px"),In.style.setProperty("--w",y.width+"px"),In.style.setProperty("--h",y.height+"px"),Ag.textContent=g.name,Rg.href=g.url.split("?")[0],eh.title="Website "+g.name,eh.src=g.url,In.hidden=!1,In.offsetWidth,In.classList.add("lw-auf"),i.classList.add("lw-fest"),Ai=!0,Ut.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+g.name);let P=In.querySelector("[data-lw-live-zu]");P&&P.focus()}function al(l){if(Ai){if(Ai=!1,In.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Ut.ducke(!1),setTimeout(function(){Ai||(In.hidden=!0,eh.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}wh.getDelta(),Ju=performance.now()+7e3}}if(ju.forEach((l,g)=>{l.addEventListener("click",function(){Ut.start(),Cs(),Ld(g)})}),In){let l=In.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){al(!1)})}window.addEventListener("popstate",function(){al(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Ai&&al(!1)});let Ps=e.querySelector("form"),Kr=0,Cg=0;function Pg(){if(!Ps)return;let l=x=>{let y=Ps.querySelector('[name="'+x+'"]');return y&&y.value.trim()?1:0},g=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");g>Kr&&Ut.ereignis("feld"),Kr=g,Ps.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ps&&(Ps.addEventListener("input",function(){Xe.uPuls.value=Math.min(1,Xe.uPuls.value+.5),Ut.ereignis("tipp",Cg++),Pg()}),Ps.addEventListener("focusin",function(){Xe.uPuls.value=Math.max(Xe.uPuls.value,.6),Ut.start(),Cs()}));let th=!1,Is=0,yt=-1,Wa=0,Ln=0,Ls=0,Ds=0,cs=0,Us=0,Fs=!1,Ki=null,Dd=0,lr=0,Ns=0,Xa=0;window.addEventListener("wheel",function(l){!Ai&&l.deltaX&&(Ns=d(Ns+l.deltaX*.0018,-1,1)),!Ai&&yt>.985&&l.deltaY&&($i=d($i+l.deltaY*.0011,0,1))},{passive:!0});let $i=0,ol=null;window.addEventListener("touchstart",function(l){ol=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(ol===null||!l.touches[0]||yt<.985)return;let g=l.touches[0].clientY;$i=d($i+(ol-g)*.0025,0,1),ol=g},{passive:!0}),document.addEventListener("keydown",function(l){yt<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?$i=d($i+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&($i=d($i-.15,0,1)))}),document.addEventListener("keydown",function(l){Ai||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?Ns=d(Ns-.55,-1,1):l.key==="ArrowRight"&&(Ns=d(Ns+.55,-1,1)))});let Ud=1839,Fd=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[1,0]],Ig=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[1,0]],Nd=l=>g=>{let x=0;for(;x<l.length-2&&g>l[x+1][0];)x++;let y=l[x],P=l[x+1];return y[1]+(P[1]-y[1])*h(y[0],P[0],g)},nh=Nd(o?Ig:Fd),Ji={r:Ud/1400},us=4e3,Qi=new Float64Array(us+1);{let l=1/us,g=P=>{let k=0,V=P(0);for(let U=1;U<=us;U++){let W=P(U*l);k+=(V+W)*l/2,V=W}return k};Ji.f=1+(Ji.r-1)/g(Nd(Fd));let x=0,y=nh(0);for(let P=1;P<=us;P++){let k=nh(P*l);x+=(y+k)*l/2,y=k,Qi[P]=x}if(o){Ji.r=1+(Ji.f-1)*x;let P=Ji.r*1400-Ud;if(sl&&P>.5){let k=document.createElement("div");k.style.height=P.toFixed(1)+"vh",sl.appendChild(k)}}for(let P=0;P<=us;P++)Qi[P]=P*l+(Ji.f-1)*Qi[P]}function ih(l){return 1+(Ji.f-1)*nh(l)}function sh(l){let g=d(l,0,1)*us,x=Math.min(us-1,Math.floor(g));return d((Qi[x]+(Qi[x+1]-Qi[x])*(g-x))/Ji.r,0,1)}function Lg(l){let g=d(l,0,1)*Ji.r,x=0,y=us;for(;y-x>1;){let P=x+y>>1;Qi[P]<=g?x=P:y=P}return d((x+(g-Qi[x])/Math.max(1e-12,Qi[y]-Qi[x]))/us,0,1)}function ll(){Is=Ki!==null?Ki:Lg(d((window.scrollY||i.scrollTop)/Cd(),0,1))}window.addEventListener("scroll",function(){ll(),Id=performance.now(),(window.scrollY||0)>30&&($u=!0,Is>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let hs=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let g=l.clientX/innerWidth*2-1,x=l.clientY/innerHeight*2-1;if(Dd+=Math.hypot(g-Ls,x-Ds),Ls=g,Ds=x,Fs=!0,th=l.pointerType==="mouse",hs&&l.pointerType==="mouse"){hs.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",hs.classList.add("lw-an");let y=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;hs.classList.toggle("lw-tauchen",!!(y&&y.hasAttribute("data-lw-tauch"))),hs.classList.toggle("lw-klick",!!(y&&!y.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Fs=!1,hs&&hs.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Fs=!1)});let cl=new zo,XM=u(),zi=u(),Bd=new Ii,$r=u();function Dg(l,g,x){return cl.setFromCamera({x:l,y:-g},gt),gt.getWorldDirection(zi),Bd.setFromNormalAndCoplanarPoint(zi,$r),cl.ray.intersectPlane(Bd,x)}window.addEventListener("pointerdown",function(l){if(Ai)return;let g=l.target;if(g&&g.closest&&g.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=Dg(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,u());x&&(Xe.uWelle1.value.set(x.x,x.y,x.z,Xe.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Ut.aus()&&(Ut.start(),Cs()),Ut.ereignis("welle"))});let Od=e.querySelector(".lw-buehne");function rh(){let l=Od.clientWidth||innerWidth,g=Od.clientHeight||innerHeight,x=l/g;Zn.setSize(l,g,!1),or.setPixelRatio(Zn.getPixelRatio()),or.setSize(l,g);let y=Zn.getPixelRatio();ku.setSize(Math.max(2,Math.round(l*y*(o?.5:.75))),Math.max(2,Math.round(g*y*(o?.5:.75)))),ar.uniforms.uAufl.value.set(l*y,g*y),gt.aspect=x,Yr=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),gt.fov=Yr,gt.updateProjectionMatrix();let P=g*y;Xe.uSeit.value=x,Xe.uTanH.value=Math.tan(Yr*Math.PI/360),Xe.uBildPx.value=P,Xe.leereGroesse.value=P*.012,Xe.staubGroesse.value=P*.014,Xe.ideenGroesse.value=P*.028,Xe.flussGroesse.value=P*.01,wg(),yt=-1,Jr.forEach(k=>{k.breit=0})}let zd=e.querySelector(".lw-schilder"),Jr=[],qa=u();function ul(l,g){let x=document.createElement("span");x.className="lw-schild"+(g?" "+g:""),x.innerHTML=l,zd&&zd.appendChild(x);let y={el:x,ort:u(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,k,V){let U=d(P||0,0,1),W=1;if(y.k=1,U>.004){qa.copy(y.ort).applyMatrix4(gt.matrixWorldInverse);let J=-qa.z;if(J<.3)U=0;else{U*=h(y.nah*.5,y.nah,J)*(1-h(y.fern*.7,y.fern,J)),W=y.fest?1:d(5.5/J,y.kMin||.55,y.kMax||1.3),y.zug&&(W*=1-.3*y.zug),y.k=W,qa.applyMatrix4(gt.projectionMatrix),y.breit||(y.breit=Math.max(x.offsetWidth,y.platz?y.platz.offsetWidth:0)||1);let ne=y.breit*W/2;y.x=y.randX?y.randX>0?innerWidth-16-ne:16+ne:d((qa.x*.5+.5)*innerWidth+(k||0)+y.seite*(ne+y.luft),ne+10,innerWidth-ne-10),y.y=(-qa.y*.5+.5)*innerHeight+(V||0)+y.hoch,U*=h(o?112:64,o?150:104,y.y)}}if(U<=.004){y.da&&(y.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}y.da||(y.da=!0,x.style.visibility="visible"),x.style.opacity=U.toFixed(3),x.style.transform="translate3d("+y.x.toFixed(1)+"px,"+y.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+W.toFixed(3)+")"}};return Jr.push(y),y}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Jr.forEach(l=>{l.breit=0})});let hl=e.querySelector(".lw-satzpunkt"),Qr=Ti.length?Ti[0].el:null,Mn=u(),Za=u(),qM=u(),On=u(),cr=0,ZM=0,YM=0,KM=0,Ug=-1,ur=0,$M=0,kd=0,Hd=0,Vd=0,Bs=u(),Gd=u(),JM=u(),ui=u(),Wd=u(),jr=new Cn,Xd=new Cn;function QM(l,g){if(cr<.3)return-1;let x=-1,y=o?38:26;for(let P=0;P<Kt;P++){let k=Ce[P];if(k.sx<-900)continue;let V=Math.hypot(k.sx-l,k.sy-g);V<y&&(y=V,x=P)}return x}let Fg=null,jM=6,fl=-9,ah=.5,oh=2.2,dl=-1,qd=0,lh=!1,Zd=0,Yd=0,e1=null,ea=-9,ch=-99,uh=0,Kd=.8,Ng=.02,$d=.095,zn=0,ki=0,hr=0,pl=Re,fr=null,ji=-99,hh=-99,fh=null,Jd=new Cn,Qd=new Cn,dh=u(),jd=new Cn,Ya=0,ta=0,ph=-9,ep=!1,Ka=u(0,-Ze,0),$a=0,Ja=0;function tp(l,g){let x=h(he+.05,he+.7,l)*(1-h(Ie+.9,xe-.45,l));return g.set(Math.sin((l-he)*1.9)*xd*x,-l,0)}function t1(l,g,x){cl.setFromCamera({x:l/innerWidth*2-1,y:-(g/innerHeight*2-1)},gt);let y=cl.ray;return Math.abs(y.direction.z)<1e-5?null:x.copy(y.direction).multiplyScalar(-y.origin.z/y.direction.z).add(y.origin)}function Bg(){Ce.forEach(function(l){tp(Ie+(xe-Ie)*l.g,l.heim).add(l.ab)})}let Qa=ul(Q.funke,o?"lw-marke lw-mittig":"lw-marke");o?Qa.hoch=30:(Qa.seite=1,Qa.luft=20),Qa.wo=function(){return Qa.ort.copy(Mn),h(b.funke[0]+.001,b.funke[0]+.012,yt)*(1-h(b.funke[1]-.01,b.funke[1]+.001,yt))};function ml(l,g){let x=ul(l,"lw-wunsch");return x.kMin=.98,o?(x.seite=g?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=g?1:-1,x.luft=13,x.el.classList.add(g?"lw-nach-rechts":"lw-nach-links")),x}let np=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Og=Q.fest.slice(),gl=[];function zg(){let l=Og.shift();if(!l){let g=Q.versteckt.filter(x=>gl.indexOf(x)<0);l=g[Math.floor(Math.random()*g.length)]||Q.versteckt[0]}return gl.push(l),gl.length>10&&gl.shift(),l}let kg=[];for(let l=0;l<6;l++){let g=ml("",!0);g.el.classList.add("lw-versteckt"),g.pt=-1,g.a=0,g.ziel=0,g.rechts=null,g.wo=function(){if(g.pt<0||g.a<.004)return 0;let x=Ce[g.pt];g.ort.copy(x.ort);let y=x.sx>=innerWidth/2;return y!==g.rechts&&(g.rechts=y,g.seite=y?1:-1,g.breit=0,o||(g.el.classList.toggle("lw-nach-rechts",y),g.el.classList.toggle("lw-nach-links",!y))),g.a},kg.push(g)}let Dn=Ce.map((l,g)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,g)),mh=(function(){let l=Q.versteckt.slice();for(let g=l.length-1;g>0;g--){let x=Math.floor(m()*(g+1)),y=l[g];l[g]=l[x],l[x]=y}return Q.fest.concat(l).map(function(g){let x=ml(np(g),!0);x.el.classList.add("lw-versteckt"),x.text=g,x.id=null,x.hoch0=x.hoch;let y=null;return x.wo=function(){let P=x.id;return!P||P.lbl<.004?(y=null,x.zug=0,0):(x.ort.copy(P.ort),y===null&&(y=P.sx>=ri||P.sx<-900,x.seite=o?0:y?1:-1,x.breit=0,o||(x.el.classList.toggle("lw-nach-rechts",y),x.el.classList.toggle("lw-nach-links",!y)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(P.schieb||0),x.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*h(gi-8,gi-34,P.sy+x.hoch+12))},x})})(),vl=()=>mh.find(l=>!l.id)||mh.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||mh.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,g)=>(l.id.seit||0)-(g.id.seit||0))[0];function Hg(l){if(l.schild)return!0;let g=vl();return g?(g.id&&(g.id.schild=null,g.id.spruch=null),g.id=l,l.schild=g,l.spruch=g.text,!0):!1}Ce.forEach(function(l){if(!l.text)return;let g=ml(l.text,l.ab.x>0);if(!l.versteckt){g.wo=function(){return g.ort.copy(l.ort),l.sicht};return}g.el.classList.add("lw-versteckt");let x=null,y=!1;g.wo=function(){if(l.sicht<.004)return y=!1,0;y||(y=!0,g.el.innerHTML=np(zg()),g.breit=0),g.ort.copy(l.ort);let P=l.sx>=innerWidth/2;return P!==x&&(x=P,g.seite=P?1:-1,g.breit=0,o||(g.el.classList.toggle("lw-nach-rechts",P),g.el.classList.toggle("lw-nach-links",!P))),l.sicht}});let ri=0,fs=0,gh=Ti.find(l=>l.ort==="ideen")||null,ip=gh?gh.el.querySelector("h2"):null,gi=600,Vg=["funke","linie","loesungen"].map(l=>Ti.find(g=>g.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Gg(){let l=ip?ip.getBoundingClientRect().top-(gh.sicht<.5?innerHeight*.075:0):innerHeight*.74;Vg.forEach(g=>{g.s.sicht>.03&&(l=Math.min(l,g.h2.getBoundingClientRect().top))}),gi=l}function vh(l,g){let x=innerWidth,y=innerHeight;if(l.sx<-900)return!1;let P=l.schild||vl(),k=(P&&(P.breit||P.el.offsetWidth)||230)*d(5.5/Math.max(.5,Xe.uFokus.value-l.nah),.98,1.3);if(o)return(g?l.vz<.3||l.nah<.35||l.sy<172||l.sy>gi-60:l.vz<.1||l.sy<120||l.sy>gi-26)?!1:!(Math.abs(l.sy-19-fs)<32&&Math.abs(d(l.sx,k/2+10,x-k/2-10)-ri)<k/2+22);if(g){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(y*.69,gi-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>gi-30||l.sx<8||l.sx>x-8)return!1;let V=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=ri;if((V?x-l.sx:l.sx)<13+k+(g?18:0))return!1;let U=V?l.sx:l.sx-13-k,W=V?l.sx+13+k:l.sx;return!(Math.abs(l.sy-fs)<34&&ri>U-26&&ri<W+26)}function Wg(l){let g=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(o)return l.sy>=110&&l.sy<=gi-26&&l.sx>20&&l.sx<g-20;if(l.sy<80||l.sy>gi-30||l.sx<8||l.sx>g-8)return!1;let x=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?g-l.sx:l.sx)>=13+x*.9}let sp=new Cn,xh=u(),rp=u(),ja=u();function Xg(l){let g=ur;if(g<.05)return 1.5;rp.set(ui.x/g,ui.y/g,0),xh.copy(l.weit).applyQuaternion(jr);let x=innerHeight/(2*Math.tan(gt.fov*Math.PI/360)),y=Xe.uFokus.value,P=Math.max(.01,xh.length()),k=0;for(let V=1;V<=6;V++){let U=V*.25;sp.setFromAxisAngle(rp,g*U),ja.copy(xh).applyQuaternion(sp);let W=x/Math.max(1,y-ja.z),J=ri+ja.x*W,ne=fs-ja.y*W;if(ja.z/P<.06||ne<96||ne>gi-36||J<40||J>innerWidth-40)break;k=U}return k}function qg(l){let g=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>gi-56)return!1;if(o)return!0;let x=l.schild||vl(),y=(x&&(x.breit||x.el.offsetWidth)||230)*1.06,P=l.sx>=ri;if((P?g-l.sx:l.sx)<13+y+10)return!1;let k=P?l.sx:l.sx-13-y,V=P?l.sx+13+y:l.sx;return!(Math.abs(l.sy-fs)<34&&ri>k-26&&ri<V+26)}function Zg(l){let g=l.schild||vl(),x=(g&&g.breit||230)*1.1,y=l.sx>=ri,P=o?d(l.sx,x/2+10,innerWidth-x/2-10)-x/2:y?l.sx:l.sx-15-x,k=P+x+(o?0:15),V=l.sy+(o?-19:0);for(let U=0;U<Dn.length;U++){let W=Ce[Dn[U]];if(W===l||!(W.zeigen&&W.t===0||W.lbl>.02)||W.sx<-900)continue;if(Math.abs(W.sy-l.sy)<26&&Math.abs(W.sx-l.sx)<70)return!1;let J=W.schild;if(!J)continue;let ne=(J.breit||230)*(J.k||1)/2,fe=J.da?J.x:W.sx+(J.seite||0)*(ne+13),ue=J.da?J.y:W.sy;if(Math.abs(ue-V)<42&&P<fe+ne+16&&k>fe-ne-16)return!1}return!0}function ap(l){let g=l.schild;if(!g||l.sx<-900)return 0;let x=(g.breit||230)*(g.k||1)/2,y=(g.seite||0)*(x+(g.luft||13));for(let P=0;P<Dn.length;P++){let k=Ce[Dn[P]];if(k===l||!(k.lbl>.03)||!k.schild||!k.schild.da)continue;let V=k.schild,U=V.breit*(V.k||1)/2;for(let W=1;W<=5;W++){let J=W/6,ne=l.sx+(ri-l.sx)*J+y,fe=l.sy+(fs-l.sy)*J+(g.hoch||0);if(Math.abs(ne-V.x)<x+U+10&&Math.abs(fe-V.y)<30)return 0}}return 1}rt.forEach(function(l,g){let x=ml(l.text,l.seite>0),y=Qe(g),P=g===0,k=g===it-1;x.el.classList.add("lw-antwort","lw-zufluss"),l.schild=x,o?(x.randX=l.seite,x.hoch=-34,x.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(x.luft=6,x.hoch=2),x.wo=function(){let V=Xe.uFront.value,U=V-y;return!(yt>b.zuend)||U<-ae-Bt||U>1.6?0:(x.ort.copy(l.p[0]),o?(P?h(-ae+.05,-ae+.3,U):h(-Bt-.02,-Bt+.08,U))*(1-(k?h(.25,.5,U):h(-.08,.02,U))):h(-ae,-ae+.28,U)*(1-h(.9,1.3,U)))}});let Yg=1.9,op=.14,Kg=.96,$g=2.2,lp=.995,_h=l=>lp-$d-l*Ng,cp=-9,up=0;function Jg(l,g,x){let y=Math.tan(gt.fov*Math.PI/360),P=d(x,he,me);tp(P,Za),gt.getWorldDirection(zi);let k=2*Math.max(.5,On.copy(Za).sub(gt.position).dot(zi))*y/innerHeight,V=1-h(Ie+.9,xe-.45,P);Za.x+=cs*20*k*V*lr,Za.y-=Us*12*k*V*lr,Mn.copy(Za),bn.copy(Mn).project(gt),ri=(bn.x*.5+.5)*innerWidth,fs=(-bn.y*.5+.5)*innerHeight;let U=Gr.material.uniforms,W=1,J=0,ne=2.4,fe=g*.045/b.auftakt,ue=Math.exp(-Math.pow((fe-.036)/.0055,2));Yd<.034&&fe>=.034&&fe<.05&&Ln>0&&(Ut.ereignis("zuenden"),fl=tt,ah=tt*7.31%1),Yd=fe,fe<.05?(W=h(.031,.037,fe),J=0,ne=2.4,hl&&(hl.style.opacity=(1-h(.016,.025,fe)).toFixed(3)),Qr&&(Qr.style.setProperty("--lw-weg",h(.004,.026,fe).toFixed(3)),Qr.style.setProperty("--lw-fort",h(.002,.012,fe).toFixed(3))),lh=!1):lh||(lh=!0,hl&&(hl.style.opacity="0"),Qr&&(Qr.style.setProperty("--lw-weg","1"),Qr.style.setProperty("--lw-fort","1")));let ge=(x-Ie)/(xe-Ie),ze=L(g),Ke=ze>0&&g<Z;uh=ge;let bt=!Ke&&g>=Z?Kt:0,at=0,At=0,nt=!1;{let Ft=d((g-b.ring[0])/(b.ring[1]-b.ring[0]),0,1);hr=1-(1-Ft)*(1-Ft)*(1-Ft)}{let Ft=d((g-b.eng[0])/(b.zuend-b.eng[0]),0,1);zn=Ft*Ft*(.55+.45*Ft)}if(ki=h(b.zuend-.003,b.zuend+.0015,g),pl=(Ye+(Re-Ye)*Math.pow(1-zn,1.25))*(.1+.9*hr),Ke){let Ft=Xe.uZug.value*.18/(xe-Ie),wn=h(.03,.4,Math.abs(Xe.uZug.value)),Sn=h(.3,1,ze)*(1-h(Z-.0035,Z-4e-4,g));cr=h(Bi[0],Bi[1],ge)*(1-h(Bi[2],Bi[3],ge));{let gn=Fs?Ls-kd:0,re=Fs?Ds-Hd:0;kd=Ls,Hd=Ds;let Rt=Math.abs(gn)<.4&&Math.abs(re)<.4?1:0,Kn=1-Math.exp(-l*5),cn=Math.max(l,.008),vi=1-Math.exp(-l*9);$a+=(Ls-$a)*vi,Ja+=(Ds-Ja)*vi;let Ri=Math.max(Math.abs($a),Math.abs(Ja)),oi=Math.hypot($a,Ja)||1,zs=Yg*Math.pow(d((Ri-op)/(Kg-op),0,1),$g)*lr*(th?1:0),pr=(-(gn/cn)*1.35*Rt-$a/oi*zs-Xa*1+(o?.3:.03))*Sn,xi=(-(re/cn)*1.35*Rt-Ja/oi*zs-d(Ln*22,-.5,.5)*Sn*(1-h(.45,.62,ge)))*Sn;ui.x+=(xi-ui.x)*Kn,ui.y+=(pr-ui.y)*Kn;{let rn=Math.hypot(ui.x,ui.y);rn>3.4&&ui.multiplyScalar(3.4/rn)}let Ci=Math.hypot(ui.x,ui.y);Ci>1e-5&&(Wd.set(ui.x/Ci,ui.y/Ci,0),Xd.setFromAxisAngle(Wd,Ci*l),jr.premultiply(Xd).normalize(),Vd+=Ci*l),ur=Ci}gt.getWorldDirection(zi),Gd.copy(gt.position).sub(Mn).normalize(),dh.set(0,-x,0),Jd.copy(jd).invert().premultiply(Os),jd.copy(Os);let ai=hn;for(let gn=0;gn<Kt;gn++){let re=Ce[gn],Rt=d((ge-(re.g-re.reise))/re.reise,0,1);Rt>0&&!re.los&&(re.flugMit=!!(re.zeigen&&re.schild));let Kn=Rt>0&&re.flugMit,cn=Kn?Rt*(.55+.45*Rt):Rt*Rt*(.3+.7*Rt);if(re.eFlug=cn,Rt>0&&Rt<1){(re.eAlt===null||re.eAlt===void 0)&&(re.eAlt=cn,re.ev=0,re.bew=0);let rn=(cn-re.eAlt)/Math.max(l,.001),kn=Math.sign(re.ev)*h(.05,.25,Math.abs(re.ev));re.eAlt=cn,re.ev+=(rn-re.ev)*(1-Math.exp(-l*6)),re.bew+=(kn-re.bew)*(1-Math.exp(-l*(kn*re.bew>=0&&Math.abs(kn)>Math.abs(re.bew)?7:4.5)))}else re.eAlt=null,re.ev=0,re.bew=0;let vi=h(re.geb,re.geb+.26,ze);re.eb=vi;let Ri=.8+.2*Math.sin(tt*(.45+re.k%.9)+re.k)+.55*Math.pow(Math.max(0,Math.sin(tt*(.11+re.k*7.7%.09)+re.k*3.1)),60),oi=vi*(1-h(.88,1,Rt)),zs=.024*(1-cn);if(Bs.copy(re.heim),!re.text||re.versteckt){bn.copy(Mn).addScaledVector(re.weit,1+.6*(1-vi)*(1-vi)),Bs.lerp(bn,cr);let rn=re.weit.dot(Gd),kn=rn/Math.max(.01,re.weit.length());re.dvz=(re.dvz||0)+((kn-(re.vz||0))/Math.max(l,.001)-(re.dvz||0))*(1-Math.exp(-l*4)),re.vz=kn,re.nah=rn}if(Rt>0){if(re.los||(re.los=u().copy(Bs),re.tVor=Rt,re.tBew=tt,Rt<.7&&(re.flugMit||re.hell>1.2)&&(re.schweif=Yt())),Rt>re.tVor+1e-6&&(re.tBew=tt),Kn){let rn=h(0,.4,Rt)*d((Rt-re.tVor)/Math.max(l,.001)/.25,0,1);rn>.001&&(Qd.identity().slerp(Jd,rn),re.los.sub(dh).applyQuaternion(Qd).add(dh))}re.tVor=Rt,Bs.copy(re.los)}else re.los=null,re.flugMit=!1;if((Rt<=0||Rt>=1)&&re.schweif>=0){let rn=re.schweif*(et+1)*2;for(let kn=0;kn<(et+1)*2;kn++)ai.aa[rn+kn]=0;ci(re)}re.t=Rt;let pr=Math.exp(-Math.max(0,tt-re.klick)*1.6),xi=d(Rt-Ft/re.reise,0,1);re.ort.set(Bs.x+Math.sin(tt*.33+re.k)*zs,Bs.y+Math.sin(tt*.29+re.k*1.7)*zs,Bs.z).lerp(Mn,cn);{let rn=Kn?xi*(.55+.45*xi):xi*xi*(.3+.7*xi);On.copy(Bs).lerp(Mn,rn)}if(re.schweif>=0&&re.los){let rn=Math.abs(re.bew||0),kn=(re.bew||0)<0,Et=(Kn?.24:.17)*h(0,.7,rn),$=oi*h(0,.09,Rt)*(1-h(.8,.97,Rt))*(Kn?.62:.2*Math.min(1.5,re.hell))*h(0,.45,rn),De=(Kn?7.5:4.2)*(o?.8:1);ds.copy(Mn).sub(re.los).normalize();for(let st=0;st<=et;st++){let jt=(re.schweif*(et+1)+st)*2,fn=st*Et/et,ts=kn?Math.min(1,cn+fn):Math.max(0,cn-fn);bn.copy(re.los).lerp(Mn,ts),ai.pos.set([bn.x,bn.y,bn.z,bn.x,bn.y,bn.z],jt*3),ai.tan.set([ds.x,ds.y,ds.z,ds.x,ds.y,ds.z],jt*3),ai.aa[jt]=ai.aa[jt+1]=(kn?cn+fn<1:cn>fn)?$:0,ai.bb[jt]=ai.bb[jt+1]=De*(1-.82*st/et)}nt=!0}oi>.05?(bn.copy(re.ort).project(gt),re.sx=(bn.x*.5+.5)*innerWidth,re.sy=(-bn.y*.5+.5)*innerHeight):re.sx=-999,re.hov=re.lbl,ii.set([re.ort.x,re.ort.y,re.ort.z,On.x,On.y,On.z],gn*6);let Ci=re.schweif>=0&&Rt>0?h(0,.12,Rt)*h(0,.5,Math.abs(re.bew||0)):0;Yn[gn*2]=oi*re.hell*(Ri+1.3*cn)*(1+1.4*re.hov+2.2*pr+(Kn?.9:.5)*Ci),Yn[gn*2+1]=oi*re.hell*(Rt>0&&Rt<1?1:0)*wn*(re.schweif>=0?.35:1),Tn[gn*2]=re.gr*(1+.6*re.hov+.9*pr+(Kn?.35:.15)*Ci),rr[gn*2]=rr[gn*2+1]=Math.min(1,re.hov*1.6+(Kn?1:0)),re.sicht=re.versteckt?re.hov*oi:h(re.auf,re.auf+.07,ge)*(1-h(.55,.92,Rt)),bt+=h(0,.028,ge-re.g);{let rn=(ge-re.g)/.06;rn>0&&rn<1&&(at+=Math.sin(rn*Math.PI)*(1-rn))}ge>=re.g&&At++}at=Math.min(at,1.1),ta+=(at-ta)*(1-Math.exp(-l*5)),at=ta;{let gn=o?2:6,re=1-Math.exp(-l*7),Rt=ge>Kd,Kn=innerWidth,cn=ur<.5,vi=cn?1.5:.7;Gg(),ge<Kd-.02&&Ce.forEach(Et=>{Et.fin=!1}),Dn.forEach(Et=>{let $=Ce[Et];$.t>=.985?$.zeigen&&($.zeigen=!1,$.sperre=tt+2):$.t>0&&$.t<.9&&Ln<0&&$.flugMit&&!$.zeigen&&$.schild&&$.schild.id===$?($.zeigen=!0,$.seit=tt,$.dimm=1):$.zeigen&&$.t===0&&!(Rt&&$.fin?$.sx>0&&$.sx<Kn&&$.sy>60&&$.sy<gi-24&&$.vz>-.3:tt-$.seit<vi?Wg($):vh($,!1))&&($.zeigen=!1,$.fin=!1,$.sperre=tt+1.2)}),ge<ea-.02&&(ea=-9);let Ri=-1,oi=9;for(let Et=0;Et<Kt;Et++){let $=Ce[Et],De=$.g-$.reise;$.t===0&&De>ge&&De<oi&&(oi=De,Ri=Et)}let zs=(Et,$)=>ap(Ce[$])-ap(Ce[Et])||Ce[Et].seit-Ce[$].seit,pr=Et=>!Dn.some($=>Ce[$].fin&&Ce[$].finPlatz===Et&&(Ce[$].zeigen||Ce[$].t>0&&Ce[$].t<1));if(Rt){let Et=Dn.filter($=>{let De=Ce[$];return De.zeigen&&De.t===0&&!De.fin}).sort(zs);for(let $=Et.length-1;$>=0;$--){let De=Ce[Et[$]],st=0;for(;st<gn&&!(pr(st)&&_h(st)>=ge+.003);)st++;let jt=st<gn?_h(st):ge+.003,fn=Math.min($d,lp-jt);if(fn<.03){De.zeigen=!1;continue}De.g=jt+fn,De.reise=fn,De.fin=!0,De.finPlatz=st<gn?st:-1}}else if(Ri>=0&&!Ce[Ri].zeigen&&oi-ge<.03&&Ln>0&&oi-ea>.055){let Et=Dn.filter(De=>Ce[De].t>0&&Ce[De].t<.985&&Ce[De].flugMit&&Ce[De].schild).map(De=>Ce[De].schild.seite),$=Dn.filter(De=>{let st=Ce[De];return st.zeigen&&st.t===0&&st.lbl>.5&&tt-st.seit>.9&&(o?!Et.length:Et.indexOf(st.schild.seite)<0)}).sort(zs)[0];if($!==void 0){let De=Ce[Ri],st=Ce[$];[De.g,st.g]=[st.g,De.g],[De.reise,st.reise]=[st.reise,De.reise],st.reise=.17,st.g=oi+.17,ea=oi}}let xi=Dn.filter(Et=>{let $=Ce[Et];return $.zeigen&&$.t===0||$.lbl>.02&&(!o||$.t===0)}).length,Ci=cn?ze<.95?.4:.22:.14,rn=!Rt;if(Rt)for(let Et=0;Et<gn;Et++)pr(Et)&&_h(Et)>=ge+.03&&(rn=!0);let kn=Rt&&!rn&&xi<2;if(kn&&(rn=!0),xi<gn&&rn&&ze>.2&&tt-ph>Ci){let Et=Dn.filter($=>{let De=Ce[$];return!De.zeigen&&De.t===0&&De.eb>.55&&!(De.sperre>tt)&&(Rt&&!kn||De.g-De.reise-ge>(kn?.015:.035))&&(cn?vh(De,!0):qg(De)&&(De.dauer=Xg(De))>=(xi<2?.5:.75))}).sort(($,De)=>cn?Ce[De].nah-Ce[$].nah:Ce[De].dauer-Ce[$].dauer||Ce[De].nah-Ce[$].nah);for(let $=0;$<Et.length&&xi<gn&&tt-ph>Ci;$++){let De=Ce[Et[$]];if(Zg(De)&&Hg(De)&&(De.zeigen=!0,De.seit=tt,De.schieb=0,De.dimm=1,De.fin=kn,De.finPlatz=-1,De.vzMin=cn?.1:-.02,xi++,ph=tt,ur>.2&&tt-cp>.28&&(cp=tt,Ut.ereignis("tipp",Et[$])),!Rt)){let st=null;for(let jt=0;jt<Kt;jt++){let fn=Ce[jt];!fn.zeigen&&fn.t===0&&(!st||fn.g-fn.reise>st.g-st.reise)&&(st=fn)}st&&st.g-st.reise>De.g-De.reise&&([De.g,st.g]=[st.g,De.g],[De.reise,st.reise]=[st.reise,De.reise])}}}Ce.forEach(Et=>{Et.vorn=0}),Dn.forEach(Et=>{let $=Ce[Et];$.dimmZ=1,$.schiebZ=0});{let Et=Dn.filter($=>Ce[$].lbl>.03&&Ce[$].schild&&Ce[$].schild.da);Et.forEach($=>{let De=Ce[$],st=De.schild,jt=st.breit*(st.k||1)/2+14,fn=11*(st.k||1)+14;Math.abs(ri-st.x)<jt&&Math.abs(fs-st.y)<fn&&(De.dimmZ=0,De.t>0&&(De.wegF=!0))});for(let $=0;$<Et.length;$++)for(let De=$+1;De<Et.length;De++){let st=Ce[Et[$]],jt=Ce[Et[De]],fn=st.schild,ts=jt.schild,Nh=fn.y-(st.schieb||0),Bh=ts.y-(jt.schieb||0),Oh=st.t>0&&tt-(st.tBew||-9)<.4,_p=jt.t>0&&tt-(jt.tBew||-9)<.4,zh=Oh||_p;if(Math.abs(fn.x-ts.x)>(fn.breit*(fn.k||1)+ts.breit*(ts.k||1))/2+(zh?34:12)||Math.abs(Nh-Bh)>=(zh?62:44))continue;if(zh){(Oh&&_p?st.t>jt.t?st:jt:Oh?jt:st).dimmZ=0;continue}let yp=(44-Math.abs(Nh-Bh))/2,Mp=Nh<=Bh?st:jt,u0=Mp===st?jt:st;if(Mp.schiebZ-=yp,u0.schiebZ+=yp,Math.abs(fn.y-ts.y)<(cn?21:34)&&Math.abs(fn.x-ts.x)<(fn.breit*(fn.k||1)+ts.breit*(ts.k||1))/2+(cn?-4:10)){let wl=st.seit>jt.seit?st:jt;wl.dimmZ=0,cn||(wl.dimm=Math.min(wl.dimm===void 0?1:wl.dimm,.5))}}Dn.forEach($=>{let De=Ce[$];De.t>0&&De.wegF?De.dimmZ=0:De.t===0&&(De.wegF=!1)})}Ya=0,Dn.forEach(Et=>{let $=Ce[Et];$.dimm=($.dimm===void 0?1:$.dimm)+($.dimmZ-($.dimm===void 0?1:$.dimm))*(1-Math.exp(-l*($.dimmZ<$.dimm?15:9))),$.schieb=($.schieb||0)+($.schiebZ-($.schieb||0))*(1-Math.exp(-l*5));let De=$.zeigen?($.t>0?1:$.fin?h(-.35,-.05,$.vz):h($.vzMin===void 0?.1:$.vzMin,($.vzMin===void 0?.1:$.vzMin)+.2,$.vz))*h(.3,.7,cr):0;if($.lbl+=(De-$.lbl)*re,$.t>0){let st=$.sx>-900?Math.hypot($.sx-ri,$.sy-fs):0;($.d0===null||$.d0===void 0)&&($.d0=Math.max(st,40));let jt=Math.min(h(.08,.26,st/$.d0),h(22,58,st))*(1-h(.9,.975,$.t));jt*=1-h(.15,.5,On.copy($.ort).distanceTo(gt.position)-Mn.distanceTo(gt.position)),$.lbl=Math.min($.lbl,jt),$.zug=1-jt}else $.d0=null,$.zug=0;$.vorn=$.lbl,$.zeigen&&$.t>0&&($.mit=!0),$.mit&&$.t<.985&&(Ya=Math.max(Ya,h(.8,.985,$.t))),$.mit&&$.t>=.985?($.mit=!1,Ln>0&&(ch=tt,Ut.ereignis("wunsch",Et))):$.t===0&&($.mit=!1)})}kt.attributes.position.needsUpdate=!0,kt.attributes.aA.needsUpdate=!0,kt.attributes.aG.needsUpdate=!0,kt.attributes.aS.needsUpdate=!0,Oi.striche.material.uniforms.uStrich.value=wn,(nt||ai.m.visible)&&["position","aTan","aA","aB"].forEach(gn=>{ai.g.attributes[gn].needsUpdate=!0}),ai.m.visible=nt,At>dl&&dl>=0&&Ln>0&&tt-qd>.11&&(qd=tt,Ut.ereignis("idee",At/Kt)),dl=At}else dl=ge<=-.02?0:Kt,cr=0,Ug=-1,ea=-9,Ya=0,ur=0,ui.set(0,0,0),ta*=Math.exp(-l*1.6),g<Z&&(ta=0),at=ta,hn.m.visible&&(hn.m.visible=!1,hn.aa.fill(0),Ce.forEach(ci)),Dn.forEach(Ft=>{let wn=Ce[Ft];wn.zeigen=!1,wn.lbl=0,wn.mit=!1,wn.zug=0});Oi.punkte.visible=Oi.striche.visible=Ke;{let Ft=Ke&&cr>.5&&!o;Ft!==ep&&(ep=Ft,i.classList.toggle("lw-o-wolke",Ft))}fr!==null&&fr<b.ring[0]&&g>=b.ring[0]&&g<b.eng[0]&&Ln>0&&(hh=tt,Ut.ereignis("ring")),fr!==null&&fr<b.eng[0]+.003&&g>=b.eng[0]+.003&&Ln>0&&Ut.ereignis("enger"),fr!==null&&fr<b.zuend&&g>=b.zuend&&Ln>0&&(ji=tt,Xe.uWelle0.value.set(Ka.x,Ka.y,Ka.z,tt),Ut.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),fr=g;let ft=tt-ji,vt=ji>0&&ft>=0&&ft<4,tn=vt?(1-Math.exp(-ft*30))*Math.exp(-ft*3):0,Qt=tt-hh,qn=hh>0&&Qt>=0&&Qt<3&&g<b.zuend?(1-Math.exp(-Qt*20))*Math.exp(-Qt*2.4):0,Pt=ke.material.uniforms;ke.visible=hr>.002&&ki<1&&g<b.zuend+.004,ke.visible&&(ke.position.copy(Mn),Pt.uR.value=pl,Pt.uB.value=(o?.019:.0165)*(1-.4*zn)+.005,Pt.uA.value=h(0,.22,hr)*(.8+2*zn*zn+.55*qn)*(1-ki),Pt.uEng.value=zn,Pt.uInnen.value=.1*hr+1.25*Math.pow(zn,1.5));let mn=ut.material.uniforms;if(ut.visible=vt||zn>.02&&ki<1,ut.visible){let Ft=vt?Ka:Mn,wn=2*Math.max(.5,On.copy(Ft).sub(gt.position).dot(zi))*y/innerHeight;ut.position.copy(Ft),mn.uPx.value=o?620:900,ut.scale.setScalar(mn.uPx.value*wn),mn.uA.value=vt?ft:-1,mn.uEng.value=zn*zn*(1-ki)}if(ht.visible=vt&&ft<1,ht.visible){let Ft=ht.material.uniforms;ht.position.copy(Ka),Ft.uR.value=.1+(o?2.4:3.2)*(1-Math.exp(-ft*4.5)),Ft.uB.value=.012+.03*ft,Ft.uA.value=Math.exp(-ft*5.5)*.55*(1-Math.exp(-ft*40))}let Se=B.material.uniforms,Le=g>b.zuend,ct=0,ve=-1,Ve=0,Pe=0;if(rt.forEach(function(Ft,wn){let Sn=Qe(wn),ai=Le?d((x-(Sn-ae))/ae,0,1):0;Ft.z.set(ai*ai*(3-2*ai)*.55+ai*.45,h(Sn+.05,Sn+1.05,x),h(Sn-ae+.3,Sn-.2,x)*(1-h(Sn+.9,Sn+2.7,x)),Le?h(Sn-ae,Sn-ae+.32,x):0);let gn=Le?h(Sn,Sn+.32,x):0;ct+=gn,fh!==null&&fh<Sn&&x>=Sn&&Ln>0&&Le?(Ft.blitzZeit=tt,Ft.tAn=-99,Ut.ereignis("muendung",wn)):x<Sn-.05&&(Ft.blitzZeit=-99,Ft.tAn=-99);let re=tt-Ft.blitzZeit,Rt=Ft.blitzZeit>0&&re>=0&&re<4,Kn=Rt?Math.exp(-re*2.1)*(1-Math.exp(-re*16)):0,cn=Sn-be,vi=Rt?cn+re*2.6:99;if(Ft.blitz=Le?.45*Math.exp(-Math.pow((x-Sn)/.38,2))+.9*Kn:0,Rt&&vi>=x-.05&&Ft.tAn<0&&(Ft.tAn=tt),Se.uKom.value[wn].set(cn,gn,vi,Rt?Math.exp(-re*.9)*(1-Math.exp(-re*25))*(1-h(x-.1,x+.3,vi))*1.1:0),Ft.tAn>0){let Ri=tt-Ft.tAn;Ri<2.5&&(Pe=Math.max(Pe,(1-Math.exp(-Ri*14))*Math.exp(-Ri*2.4)))}Ft.blitz>Ve&&(Ve=Ft.blitz,ve=wn)}),fh=x,Wt.visible=Le&&x>Qe(0)-ae-.05&&x<Qe(it-1)+2.8,sn.visible=Ve>.01,sn.visible){let Ft=rt[ve],wn=sn.material.uniforms,Sn=2*Math.max(.5,On.copy(Ft.p[3]).sub(gt.position).dot(zi))*y/innerHeight;wn.uStark.value=Math.min(.9,.75*Ve),wn.uUnruhe.value=.15,wn.uGlimm.value=0,wn.uSplit.value.set(9,0),wn.uBunt.value=0,wn.uWeich.value=1,zu(sn,Ft.p[3],1.4+1.4*Ve,(15+26*Ve)*(o?.7:1),Sn)}let je=2*Math.max(.5,Math.hypot(gt.position.x,gt.position.z))*y/innerHeight;B.visible=g>=b.zuend-.001&&x>Ze+.005&&x<30,B.visible&&(Se.uKern.value=(o?1.3:1.55)*je,Se.uEnde.value=x,Se.uAn.value=1,Se.uZuend.value=vt?Math.exp(-ft*5)*.6:0,Se.uBreit.value=Math.min(1.8,((Se.uKern.value*(1+it*Se.uSchritt.value)*2.7+2*je)*2+4*je)*2.8*3.4));let ot=bt/Kt,It=h(Ze,Je,x),Ht=1-h(.5,.9,ot),ln=Math.abs(Ln);oh-=l,(oh<=0||ln>.02&&Zd<=.02&&tt-fl>.7)&&Ht>0&&W>.9&&(fl=tt,ah=tt*7.31%1,oh=3+tt*3.7%1*1.4),Zd=ln;let An=tt-fl;U.uSplit.value.set(Ht>0?An:9,ah);let xn=tt-ch,dr=Math.max(Ya,xn>=0&&xn<3.5?Math.exp(-xn*2.3):0)*1.45;U.uGlimm.value=(Math.exp(-An*5)*.55+Math.min(.6,ln*7))*(.35+.65*Ht)+at*.7+Xe.uPuls.value*.5+ue*1.4+dr*1.05+qn*.9+zn*zn*(1-ki)*.8+tn*1.2+Pe*.9,U.uGlimm.value+=.7*h(.92,1,ot)*(1-ki),U.uUnruhe.value=(1-.62*ot)*(1-.5*It)+zn*(1-ki)*.5,U.uFlach.value=J,U.uStark.value=W*(1-h(-.2,4,x)*.85);let El=h(b.zuend-.0015,b.zuend+.0025,g),a0=1-.5*Math.pow(zn,1.4),o0=h(.92,1,ot)*(1-El),vp=(fe<.05?ne:2.4+4.6*ot+.6*It+at*.9)*(1+.9*ue+.36*dr+.3*qn+.25*Pe),xp=(13+37*ot+14*It)*(1+at*.12+1.5*ue+.42*dr+.3*qn+.18*Pe)*(o?.65:1)*a0*(1+.3*o0),l0=(2.2+.22*ct)*(1+.35*Pe)*(o?.85:1),c0=(13+1.6*ct)*(1+.45*Pe+.35*tn)*(o?.75:1);zu(Gr,Mn,vp+(l0-vp)*El,xp+(c0-xp)*El,k),Gr.visible=U.uStark.value>.002,U.uWarm.value=h(0,.3,ot)*(1-El)*(1-.6*zn),Xe.uFunkeL.value.set(Mn.x,Mn.y,Mn.z,U.uStark.value*(.6+.9*ot+.5*qn+.5*zn*(1-ki)+1.6*tn+.6*Pe)),Xe.uRingL.value.set(Mn.x,Mn.y,Mn.z,pl),Xe.uRingHell.value=ke.visible?h(0,.5,hr)*(.35+2*zn)*(1-ki):0,Xe.uStrahlL.value.set(Ze,x,B.visible?(.42+.085*ct)*(1+1.5*tn):0,Se.uKern.value*(1+Se.uSchritt.value*ct)*2.7+2*je),up=ct}ye.forEach(function(l){let g=l.b/2+.04,x=l.h/2+.04,y=[],P=[];[[0,x,g,x,0,.25],[g,x,g,-x,.25,.7],[g,-x,0,-x,.7,1]].forEach(U=>{[1,-1].forEach(W=>{y.push(U[0]*W,U[1],0,U[2]*W,U[3],0),P.push(U[4],U[5])})});let k=new an;k.setAttribute("position",new pn(y,3)),k.setAttribute("aL",new pn(P,1));let V=new bs(k,za.material.clone());V.renderOrder=16,V.frustumCulled=!1,l.gruppe.add(V),l.rahmen=V.material.uniforms});let hp=Q.farben.map(function(l,g){let x=ul("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let y={};return v(We(g)).getRGB(y,Vn),x.el.style.setProperty("--lw-f","rgb("+[y.r,y.g,y.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),na=[],yh=[],fp=new Float32Array(Y),Mh=new Float32Array(Y),bh=u(),xl=u(),bn=u(),ds=u();for(let l=0;l<Y;l++)na.push(u()),yh.push({x:0,y:0,w:0});let eo=new an,dp=new Float32Array(Y*6),Sh=new Float32Array(Y*2);eo.setAttribute("position",new pt(dp,3).setUsage(Fi)),eo.setAttribute("aA",new pt(Sh,1).setUsage(Fi));let _l=new bs(eo,new Lt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},En)));_l.frustumCulled=!1,_l.renderOrder=5,un.add(_l);let Eh=-1,pp=0,yl=1.4,Ml=null;function mp(){let l=Math.tan(Yr*Math.PI/360),g=gt.aspect<.8;!Ml&&Ps&&(Ml=Ps.closest(".lw-text"));let x=Ml?Ml.offsetTop:0;return(x>20?1-2*Math.max(g?120:96,x-(g?26:58))/innerHeight:g?.7:.53)*6.2*l}function Qg(l,g){let x=Math.tan(gt.fov*Math.PI/360),[y,P]=ye;if(g>4.7&&g<P.oben_s-3){gt.getWorldDirection(zi),bh.setFromMatrixColumn(gt.matrixWorld,0),xl.setFromMatrixColumn(gt.matrixWorld,1);let J=0;for(let ue=0;ue<Y;ue++){let ge=yh[ue];Ue(ue,g,St,na[ue],ds),ge.w=2*Math.max(.5,On.copy(na[ue]).sub(gt.position).dot(zi))*x/innerHeight,On.copy(na[ue]).project(gt),ge.x=(On.x*.5+.5)*innerWidth,ge.y=(-On.y*.5+.5)*innerHeight,J=Math.max(J,ge.y),Ue(ue,g+.85,St,bn,ds),bn.project(gt),fp[ue]=(bn.x*.5+.5)*innerWidth}let ne=J+(o?46:70);for(let ue=0;ue<Y;ue++)Mh[ue]=d(fp[ue],70,innerWidth-70);let fe=1-h(M+2.6,M+4.2,g);for(let ue=0;ue<Y;ue++){let ge=hp[ue],ze=yh[ue],Ke=se(ue),bt=o?4.9+.5*ue:5+.29*ue,at,At;if(o)at=h(bt-.1,bt+.05,g)*(1-h(bt+.27,bt+.39,g))+h(Ke-.83,Ke-.63,g)*(ue<Y-1?1-h(Ke-.05,Ke+.13,g):1-h(Ke+.35,Ke+.7,g)),At=h(Ke-.83,Ke-.63,g);else{at=h(Ke-.95,Ke-.45,g)*fe,At=h(Ke-.4,Ke-.15,g)*(ue<Y-1?1-h(Ke+T-.65,Ke+T-.42,g):1)*(1-h(M+1.6,M+2.6,g));let vt=d(Math.round((g-Ae)/T),0,Y-1),tn=h(Ae-1.2,Ae-.7,g)*(1-h(M+.4,M+1.2,g));ue!==vt&&(at*=1-.55*tn)}let nt=ue===y.leit?h(dt+.05,dt+1.05,g)*(1-h(y.oben_s-3.9,y.oben_s-2.7,g)):ue===P.leit?h(y.unten_s+5.2,y.unten_s+6.2,g)*(1-h(P.oben_s-3.9,P.oben_s-2.7,g)):0;at=Math.max(at,nt),At=Math.max(At,h(.5,1,nt));{let vt=nt>.02?ue===y.leit?y.leitText:P.leitText:Q.farben[ue][1];ge.platz.textContent!==vt&&(ge.el.classList.toggle("lw-leit",nt>.02),ge.platz.textContent=vt,ge.breit=Math.max(ge.el.offsetWidth,ge.platz.offsetWidth)+8||0)}ge.sicht=at,ge.ort.copy(na[ue]).addScaledVector(bh,(Mh[ue]-ze.x)*ze.w).addScaledVector(xl,(ze.y-ne)*ze.w),Math.abs(At-ge.platzA)>.004&&(ge.platzA=At,ge.platz.style.opacity=At.toFixed(3));let ft=(ne-15-ze.y-10)/Math.max(1,ne-ze.y);On.copy(na[ue]).addScaledVector(xl,-10*ze.w),bn.copy(On).addScaledVector(bh,(Mh[ue]-ze.x)*ze.w*ft).addScaledVector(xl,-(ne-15-ze.y-10)*ze.w),dp.set([On.x,On.y,On.z,bn.x,bn.y,bn.z],ue*6),Sh[ue*2]=at*.22,Sh[ue*2+1]=at*.8}eo.attributes.position.needsUpdate=!0,eo.attributes.aA.needsUpdate=!0}else for(let J=0;J<Y;J++)hp[J].sicht=0;_l.visible=!1;let V=d(Math.floor((g-Ae)/T)+1,0,Y);V>Eh&&Eh>=0&&Ln>0&&tt-pp>.09&&(pp=tt,Ut.ereignis("bahn",V-1)),Eh=V;let U=h(Me-1.5,Me+1.2,g),W=Qo.material.uniforms;if(Qo.visible=U>.001,Qo.visible){gt.getWorldDirection(zi);let J=2*Math.max(.5,On.copy(hd).sub(gt.position).dot(zi))*x/innerHeight;yl+=(mp()-yl)*(1-Math.exp(-l*5)),W.uStark.value=U,W.uGlimm.value=Xe.uPuls.value*.7,W.uUnruhe.value=.8-.1*Kr,W.uBunt.value=.6+.1*Kr,zu(Qo,hd,3.2+Kr*1.5+Xe.uPuls.value*1.2,(24+Kr*13)*(o?.7:1),J)}}window.addEventListener("resize",rh),rh(),ll();let wh=new Cr,to=G,Th=!0,Ah=!document.hidden,tt=0,no=null,bl=-99,Rh=null,Sl=0,gp=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Ah=!document.hidden,Ah&&(wh.getDelta(),Dh(1500),Mt.letzt=0,requestAnimationFrame(Lh))}),window.addEventListener("resize",function(){Dh(1500)});let Ch=u(),es=u(),io=u(),Ph=u(),Os=new Cn,jg=new Cn,e0=new Cn,t0=new Li,Ih=u(),n0=new Cn;function i0(l,g){let x=1-h(-1.5,1.5,l),y=g&&yt<b.zuend?1-h(Z+.0015,b.zuend-.005,yt):0,P=g?1-y:1;Hr.a.material.uniforms.uDa.value=P,Hr.b.visible=y>.002,Hr.b.material.uniforms.uDa.value=y,Ba.a.visible=x*P>.001,Ba.a.material.uniforms.uHell.value=x*P,Ba.b.visible=x*y>.002,Ba.b.material.uniforms.uHell.value=x*y,y>.002&&(Ih.set(0,-l,0),[Hr.b,Ba.b].forEach(function(k){k.quaternion.copy(jr),k.position.copy(Ih).applyQuaternion(jr).negate().add(Ih)})),Vr.quaternion.copy(g?jr:n0)}function Lh(){if(!Ah)return;requestAnimationFrame(Lh);let l=Math.min(wh.getDelta(),.05);if(Ai)return;tt+=l,yt<0?(yt=Is,Wa=yt):yt+=(Is-yt)*(1-Math.exp(-l*6.5)),Math.abs(Is-yt)<2e-5&&(yt=Is),Ln+=((yt-Wa)/Math.max(l,.001)-Ln)*(1-Math.exp(-l*8)),Wa=yt;let g=Yu(yt),x=Va(yt);$o(x,Th?9:l),Sl+=((x-(Rh===null?x:Rh))/Math.max(l,.001)-Sl)*(1-Math.exp(-l*10)),Rh=x,Xe.uZug.value=d(Sl*.11,-1.3,1.3),Xe.uFront.value=x,Xe.uZeit.value=tt,qu.uniforms.uZeit.value=tt%10,Xe.uPuls.value*=Math.exp(-l*2.2),Xe.uFluss.value+=l*(.85+1.25*Math.max(0,Sl)),Xe.uNebel.value=1-h(-3,2,x),Vr.visible=Xe.uNebel.value>.001,cs+=(Ls-cs)*(1-Math.exp(-l*3.5)),Us+=(Ds-Us)*(1-Math.exp(-l*3.5)),lr+=((Fs?1:0)-lr)*(1-Math.exp(-l*5)),Xe.uMausAn.value=lr,Fs&&Xe.uMaus.value.set(Ls,-Ds),Ns*=Math.exp(-l*1.4),Xa+=(Ns-Xa)*(1-Math.exp(-l*5));let y=d(cs+Xa,-1.4,1.4);Tg(yt,y),no===null?x>=0&&i.classList.add("lw-gebrochen"):no<0&&x>=0?(bl=tt,i.classList.add("lw-gebrochen"),Xe.uWelle0.value.set(Rs.x,Rs.y,Rs.z,tt),Ut.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&no>=-.3&&i.classList.remove("lw-gebrochen"),no=x,gp!==null&&(bl=tt-gp,Xe.uWelle0.value.set(Rs.x,Rs.y,Rs.z,bl));let P=tt-bl,k=P<6?Math.exp(-P*1.7):0,V=P<2?Math.exp(-P*11):0,U=P<3?Math.exp(-P*2.4)*(1-Math.exp(-P*22)):0,W=h(-2,-1.3,x),J=h(-1.5,-1,x)*(1-h(14,22,x)),ne=.44*(1-h(-1.6,-.9,x)),fe=Math.exp(-Math.pow((x+.86)/.1,2));za.material.uniforms.uZeichne.value=W,za.material.uniforms.uAn.value=1-h(12,20,x)*.9+fe*1.5,za.visible=W>0&&x<24,ar.uniforms.uLicht.value=J,pd.uniforms.uLicht.value=J,ar.uniforms.uBruch.value=k,ar.uniforms.uGlut.value=h(me-2.5,me+.1,x)*(1-h(10,20,x)*.7)+k*1.2,ar.uniforms.uFarbig.value=h(-.1,.3,x),Oa.visible=Hu.visible=J>.002,ka.material.uniforms.uInnen.value=d((x-me)/-me,0,1)*1.15,ka.visible=x>me&&x<26;let ue=h(-2,-1.3,x)*(1-h(.6,3.5,x)),ge=G+(Math.sin(tt*.5)*.012+cs*.13)*ue;Math.abs(ge-to)>1e-5&&(to+=(ge-to)*(1-Math.exp(-l*7)),vg(to)),Wr.rotation.z=to-G+ne,Wr.rotation.x=Us*.1*ue,Wr.rotation.y=Math.sin(tt*.3)*.03+cs*.06*ue,os.material.uniforms.uBruch.value=k,os.material.uniforms.uGrell.value=V,os.material.uniforms.uRest.value=h(-.05,.4,x)*(1-h(3,7,x)),os.visible=x>-.1&&x<8,Zi.material.uniforms.uR.value=P*.16,Zi.material.uniforms.uA.value=P<5?Math.exp(-P*1.1)*1.4:0,Zi.visible=P<5,Xe.bandHell.value=1+k*.9;let ze=-1,Ke=-1,bt=0,at=0;if(ye.forEach((Se,Le)=>{let ct=d((x-Se.oben_s)/(Se.unten_s+.4-Se.oben_s),0,1),ve=h(Se.s+1,Se.s+2.6,g),Ve=h(Se.oben_s-2.2,Se.oben_s-.3,x);Se.auf=ct,Se.fern=ve,Se.flaeche.uAuf.value=ct,Se.schein.uAn.value=h(.1,1,ct),Se.rahmen.uZeichne.value=Ve,Se.rahmen.uAn.value=1-.8*h(.05,.9,ct),Se.gruppe.visible=Ve>0&&g<Se.s+9,ct>.985&&ve<.03&&(ze=Le),ct>.3&&ve<.6&&(Ke=Le),ct>.985&&!Se.fertig?(Se.fertig=!0,no!==null&&Ln>1e-5&&(Se.moment=tt,Xe.uWelle0.value.set(de,-Se.s,0,tt),Xe.uWelle1.value.set(de,-Se.s,0,tt),Ut.ereignis("werk",Le))):ct<.5&&(Se.fertig=!1);let Pe=tt-Se.moment,je=Pe<3?Math.exp(-Pe*3.2)*(1-Math.exp(-Pe*30)):0;Se.flaeche.uBlitz.value=je,Se.schein.uAn.value*=1+2.6*je,Se.ring.visible=Pe<4.5,Se.ring.visible&&(Se.ring.material.uniforms.uR.value=Pe*.2+.12,Se.ring.material.uniforms.uA.value=Math.exp(-Pe*1.2)*1.1),bt=Math.max(bt,je),at=Math.max(at,Pe<3?Math.exp(-Pe*2.6)*(1-Math.exp(-Pe*22)):0);let ot=ze===Le?1:0;Se.gruppe.rotation.y+=(cs*.09*ot-Se.gruppe.rotation.y)*(1-Math.exp(-l*4)),Se.gruppe.rotation.x+=(Us*.06*ot-Se.gruppe.rotation.x)*(1-Math.exp(-l*4))}),x>j[0]-9&&!Zr.length&&(Zr=vd.map(Xu)),ze===0&&Zr.length){nl+=l;let Se=ye[0].flaeche;nl>4.2?(Se.uBild.value=Zr[tl],tl=(tl+1)%Zr.length,Se.uBild2.value=Zr[tl],Se.uMisch.value=0,nl=0):Se.uBild2.value!==el&&(Se.uMisch.value=h(3,4.2,nl))}if(x>j[1]-12&&Mg(),si){let Se=ye[1].auf>.5&&ye[1].fern<.6;if(Se&&si.paused){let ct=si.play();ct&&ct.catch&&ct.catch(function(){})}else!Se&&!si.paused&&si.pause();let Le=ye[1].flaeche;Le.uMisch.value+=((Ha&&Se?1:0)-Le.uMisch.value)*(1-Math.exp(-l*3))}let At=ji>0&&tt-ji>=0&&tt-ji<2?Math.exp(-(tt-ji)*9)*.6:0;mi.strength=.5+.22*h(.3,1,yt)+V*.9+k*.2+bt*.45+At*.5,qu.uniforms.uSaum.value=7e-4*h(-.5,.5,x)+k*.012+Math.min(.004,Math.abs(Ln)*.02)*h(-.6,.4,x);let nt=wd(g),ft=tt-ji,vt=ji>0&&ft>=0&&ft<3?Math.exp(-ft*2.6)*(1-Math.exp(-ft*22)):0,tn=_d(g)+U*1.3+at*.55+vt*.45,Qt=yd(g)+y*.3*nt+Math.sin(tt*.17)*.015*nt,qn=Md(g)-Us*.5*nt+Math.sin(tt*.23)*.03*nt;if(es.set(Ed(g)+Math.sin(Qt)*tn,-g+qn,Math.cos(Qt)*tn),$r.set(Sd(g)+y*.42*nt,-g-bd(g)-h(Me-6,Me-1,g)*yl-Us*.2*nt,0),U>.001&&(es.x+=Math.sin(P*41)*.05*U,es.y+=Math.cos(P*53)*.05*U),vt>.001&&(es.x+=Math.sin(ft*37)*.025*vt,es.y+=Math.cos(ft*47)*.03*vt),o){let Se=ye[0],Le=h(dt-.2,dt+1.3,x)*(1-h(Se.oben_s-7,Se.oben_s-3.2,x))*1.05;es.x-=Le,$r.x-=Le}{let Se=h(.15,.85,L(yt)),Le=yt>=Z,ct=Se*lr*(1-h(b.eng[0],b.zuend-.002,yt));Os.identity(),Ph.set(0,1,0),Se>.001&&yt<b.zuend&&(io.set(0,-x,0),Le||Os.slerp(jg.copy(jr).invert(),Se),Os.multiply(e0.setFromEuler(t0.set(Us*.05*ct,cs*.07*ct,0))),es.sub(io).applyQuaternion(Os).add(io),$r.sub(io).applyQuaternion(Os).add(io),Ph.applyQuaternion(Os)),i0(x,Le)}gt.position.copy(es),gt.up.copy(Ph),gt.lookAt($r),Vr.position.copy(es),Xe.uFokus.value=es.distanceTo($r);let Pt=h(b.zuend-.004,b.zuend+.004,yt)*(1-h(oe-.01,oe+.02,yt));gt.rotateZ(d(Ln*1.4,-.07,.07)*(1-.7*h(1,6,g))*(1-Pt)-y*.055*nt*(1-.6*Pt));let mn=Yr+d(Math.abs(Ln)*70,0,7)+U*6+at*3.5+vt*2.5;Math.abs(gt.fov-mn)>.01&&(gt.fov+=(mn-gt.fov)*(1-Math.exp(-l*6)),gt.updateProjectionMatrix()),gt.updateMatrixWorld(),Jg(l,yt,x),Qg(l,x);for(let Se=0;Se<Jr.length;Se++){let Le=Jr[Se];Le.wo&&Le.zeige(Le.wo())}if(ju.forEach((Se,Le)=>{let ct=ye[Le],ve=Ke===Le;if(ve){ct.gruppe.updateMatrixWorld();let Ve=1e9,Pe=1e9,je=-1e9,ot=-1e9;for(let It=0;It<4;It++){Ch.set((It%2?.5:-.5)*ct.b,(It<2?.5:-.5)*ct.h,0).applyMatrix4(ct.gruppe.matrixWorld).project(gt);let Ht=(Ch.x*.5+.5)*innerWidth,ln=(-Ch.y*.5+.5)*innerHeight;Ve=Math.min(Ve,Ht),Pe=Math.min(Pe,ln),je=Math.max(je,Ht),ot=Math.max(ot,ln)}Se.style.left=Ve+"px",Se.style.top=Pe+"px",Se.style.width=je-Ve+"px",Se.style.height=ot-Pe+"px"}Se.hidden===ve&&(Se.hidden=!ve,!ve&&hs&&hs.classList.remove("lw-tauchen"))}),Ga){let Se=performance.now(),Le=Se-Id,ct=!$u&&yt<.02,ve=Se<Ju&&Le>250,Ve=cr>.5&&yt<Z,Pe=(ct||ve||Le>(Ve?900:1800)&&yt<il-.04)&&!Ai&&yt<il-.005;if(Ga.classList.toggle("lw-an",Pe),Ga.classList.toggle("lw-gross",ct||ve||Ve&&Le>2600),Ku){let je=ct?"Nach unten scrollen":Ke>=0?o?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Ku.textContent!==je&&(Ku.textContent=je)}}yt<il-.01&&($i*=Math.exp(-l*.8)),Ut.stille($i),Ut.takt(l,yt,Ln,x>=0,h(.86,il+.02,yt)),Oa.visible&&(gd.forEach(Se=>{Se.userData.s=Se.visible,Se.visible=!1}),Zn.setRenderTarget(ku),Zn.clear(),Zn.render(un,gt),Zn.setRenderTarget(null),gd.forEach(Se=>{Se.visible=Se.userData.s})),or.render(l),Th&&(Th=!1,i.classList.add("lw-bereit")),s0()}let Mt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function Dh(l){Mt.ruhBis=Math.max(Mt.ruhBis,performance.now()+l),Mt.t=0,Mt.n=0}function Uh(l){let g=Mt.stufe,x=Ni[g],y=Ni[l],P=performance.now();if(l>g&&P-Mt.hochZeit<2e4&&(Mt.gesperrt[g]=!0),l<g&&(Mt.hochZeit=P),Mt.stufe=l,Mt.gut=0,Mt.schlecht=0,Mt.wechsel++,i.setAttribute("data-lw-stufe",l),Xe.uMenge.value=y.menge,y.pr!==x.pr||y.schein!==x.schein){Ts=y.schein,Zn.setPixelRatio(y.pr);let k=yt;rh(),yt=k,Wa=k}Dh(1500)}function s0(){let l=performance.now(),g=Mt.letzt?(l-Mt.letzt)/1e3:0;if(Mt.letzt=l,!g||l<Mt.ruhBis){Mt.t=0,Mt.n=0;return}if(g>.2){Mt.t=0,Mt.n=0;return}if(Mt.t+=g,Mt.n++,Mt.t<2)return;let x=Mt.n/Mt.t;Mt.bps=x,Mt.t=0,Mt.n=0,x<30?(Mt.gut=0,++Mt.schlecht>=3&&Mt.stufe<Ni.length-1&&Uh(Mt.stufe+1)):x>50?(Mt.schlecht=0,++Mt.gut>=(o?8:5)&&Mt.stufe>0&&!Mt.gesperrt[Mt.stufe-1]&&Uh(Mt.stufe-1)):(Mt.schlecht=0,Mt.gut=0)}n.has("p")&&(Ki=d(parseFloat(n.get("p"))||0,0,1),Is=Ki);let Fh=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),r0={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Fh&&Ki===null){let l=Ti.find(g=>g.ort===Fh[1])||Ti.find(g=>g.ort===r0[Fh[1]]);l&&l.von>0&&(rl((l.von+l.bis)/2,!0),ll(),$u=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:yt,ort:Ad(Math.max(0,yt)),tau:Yu(Math.max(0,yt)),front:Xe.uFront.value,leicht:o,abstand:Zu,ton:Ut.zustand(),pegel:Ut.pegel(),tonAn:Ut.laeuft(),leiser:Ut.leiser(),neigung:cs+Xa,sEin:me,funke:[Mn.x,Mn.y,Mn.z],punktOk:Fg}},wolke:function(){return Ce.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Dn.map(l=>[+Ce[l].vz.toFixed(2),+(Ce[l].g-Ce[l].reise).toFixed(3),+Ce[l].t.toFixed(2),Math.round(Ce[l].sx),Math.round(Ce[l].sy),Ce[l].zeigen?1:0,+Ce[l].lbl.toFixed(2),+(Ce[l].nah||0).toFixed(2),(Ce[l].spruch||"").replace(/<[^>]+>/g,""),+(Ce[l].bew||0).toFixed(2),Ce[l].schweif])},wolkeStand:function(){return{g:(Va(Math.max(0,yt))-Ie)/(xe-Ie),geburt:L(Math.max(0,yt)),wunschLetzt:ea,wunschAb:ch,zeit:tt,roh:sh(Math.max(0,yt)),dehnF:Ji.f}},roh:function(l){return sh(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ur.toFixed(2)};return Dn.forEach(g=>{let x=Ce[g];if(x.zeigen){l.zeigen++;return}if(x.t>0){l.fliegt++;return}if(x.sperre>tt){l.sperre++;return}if(!(x.g-x.reise-uh>.035)){l.baldLos++;return}if(!vh(x,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Dn.forEach(g=>{let x=Ce[g],y=x.schild;if(!y||!y.da)return;let P=+y.el.style.opacity;if(!(P>.05))return;let k=y.el.getBoundingClientRect();l.push({text:(x.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(k.left),y0:Math.round(k.top),x1:Math.round(k.right),y1:Math.round(k.bottom),t:+x.t.toFixed(2),vz:+x.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(gi),funke:[Math.round(ri),Math.round(fs)],tempo:+ur.toFixed(3),g:+uh.toFixed(3),winkel:+Vd.toFixed(3),punkte:Ce.filter(g=>g.sx>-900).length}},zuendung:function(){return{ringDa:+hr.toFixed(3),kEng:+zn.toFixed(3),koll:+ki.toFixed(3),rRing:+pl.toFixed(3),ring:ke.visible,front:+Xe.uFront.value.toFixed(3),sZuend:Ze,zuendZeit:ji,strahl:B.visible,eingemuendet:+up.toFixed(2),funke:[Gr.visible,+Gr.material.uniforms.uStark.value.toFixed(3),+Gr.scale.x.toFixed(4)],zufluesse:rt.map(l=>[+Qe(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:B.material.uniforms.uKom.value.map(l=>l.toArray().map(g=>+g.toFixed(2))),hand:yt>=Z,umweltGedreht:Hr.b.visible?+Hr.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Ni[Mt.stufe];return{stufe:Mt.stufe,von:Ni.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Mt.bps),wechsel:Mt.wechsel,gesperrt:Object.keys(Mt.gesperrt).join(",")}},stufe:function(l){return Uh(d(l|0,0,Ni.length-1)),Ni[Mt.stufe]},szene:un,oeffne:Ld,zu:al,klang:Ut,schild:ul,schilder:Jr,kamera:gt,zeiger:function(l,g){Ls=l,Ds=g,Fs=!0,th=!0,Dd+=.05},setze:function(l,g){if(l===null){Ki=null,ll();return}Ki=d(+l||0,0,1),Is=Ki,g&&(yt=Ki,Wa=Ki)}},requestAnimationFrame(Lh)})();
