/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var hm=0,Gf=1,fm=2;var Wf=1,dm=2,ms=3,ts=0,oi=1,Jn=2,ns=0,Dr=1,pr=2,qf=3,Xf=4,Yc=5,lr=100,pm=101,mm=102,gm=103,vm=104,xm=200,Kc=201,_m=202,ym=203,mc=204,Ua=205,Mm=206,bm=207,Sm=208,wm=209,Em=210,Tm=211,Am=212,Rm=213,Cm=214,$c=0,Jc=1,Qc=2,Ur=3,jc=4,eu=5,tu=6,nu=7,Zf=0,Pm=1,Im=2,Bs=0,iu=1,su=2,ru=3,au=4,Lm=5,ou=6,Ga=7;var Yf=300,Vr=301,Gr=302,lu=303,cu=304,sl=306,gc=1e3,or=1001,vc=1002,pi=1003,Dm=1004;var rl=1005;var Ni=1006,uu=1007;var mr=1008;var gs=1009,Kf=1010,$f=1011,Wa=1012,hu=1013,gr=1014,qi=1015,bi=1016,fu=1017,du=1018,Wr=1020,Jf=35902,Qf=1021,jf=1022,Ri=1023,ed=1024,td=1025,Lr=1026,Fr=1027,nd=1028,pu=1029,id=1030,mu=1031;var gu=1033,al=33776,ol=33777,ll=33778,cl=33779,vu=35840,xu=35841,_u=35842,yu=35843,Mu=36196,bu=37492,Su=37496,wu=37808,Eu=37809,Tu=37810,Au=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Du=37817,Uu=37818,Fu=37819,Nu=37820,Bu=37821,ul=36492,Ou=36494,zu=36495,sd=36283,ku=36284,Hu=36285,Vu=36286;var Io=2300,xc=2301,pc=2302,If=2400,Lf=2401,Df=2402;var Um=3200,Fm=3201;var Nm=0,Bm=1,Os="",ai="srgb",Nr="srgb-linear",Lo="linear",un="srgb";var Ir=7680;var Uf=519,Om=512,zm=513,km=514,rd=515,Hm=516,Vm=517,Gm=518,Wm=519,Ff=35044,Xi=35048;var ad="300 es",ds=2e3,Do=2001,Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,_c=180/Math.PI;function qa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function y0(i,e){return(i%e+e)%e}function af(i,e,t){return(1-t)*i+t*e}function So(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],p=n[7],d=n[2],f=n[5],x=n[8],S=s[0],v=s[3],m=s[6],L=s[1],A=s[4],E=s[7],B=s[2],U=s[5],N=s[8];return r[0]=a*S+o*L+l*B,r[3]=a*v+o*A+l*U,r[6]=a*m+o*E+l*N,r[1]=u*S+h*L+p*B,r[4]=u*v+h*A+p*U,r[7]=u*m+h*E+p*N,r[2]=d*S+f*L+x*B,r[5]=d*v+f*A+x*U,r[8]=d*m+f*E+x*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,f=u*r-a*l,x=t*p+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=p*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(of.makeScale(e,t)),this}rotate(e){return this.premultiply(of.makeRotation(-e)),this}translate(e,t){return this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new Vt;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=Fa("canvas");return i.style.display="block",i}var Fp={};function qr(i){i in Fp||(Fp[i]=!0,console.warn(i))}function Xm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ym(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Np=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===un&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===un&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Lo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Np,fromXYZ:Bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:n,transfer:un,toXYZ:Np,fromXYZ:Bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),i}var sn=M0();function Ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _a,yc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_a===void 0&&(_a=Fa("canvas")),_a.width=e.width,_a.height=e.height;let n=_a.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ds(t[n]/255)*255):t[n]=Ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lf(s[a].image)):r.push(lf(s[a]))}else r=lf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,mi=class i extends Us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=or,s=or,r=Ni,a=mr,o=Ri,l=gs,u=i.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=qa(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gc:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gc:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Yf;mi.DEFAULT_ANISOTROPY=1;var dn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],f=l[5],x=l[9],S=l[2],v=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-S)<.01&&Math.abs(x-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+S)<.1&&Math.abs(x+v)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,E=(f+1)/2,B=(m+1)/2,U=(h+d)/4,N=(p+S)/4,q=(x+v)/4;return A>E&&A>B?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=U/n,r=N/n):E>B?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=U/s,r=q/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=N/r,s=q/r),this.set(n,s,r,t),this}let L=Math.sqrt((v-x)*(v-x)+(p-S)*(p-S)+(d-h)*(d-h));return Math.abs(L)<.001&&(L=1),this.x=(v-x)/L,this.y=(p-S)/L,this.z=(d-h)/L,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this.w=jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this.w=jt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends mi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends mi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=S;return}if(p!==S||l!==d||u!==f||h!==x){let v=1-o,m=l*d+u*f+h*x+p*S,L=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let B=Math.sqrt(A),U=Math.atan2(B,m*L);v=Math.sin(v*U)/B,o=Math.sin(o*U)/B}let E=o*L;if(l=l*v+d*E,u=u*v+f*E,h=h*v+x*E,p=p*v+S*E,v===1-o){let B=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=B,u*=B,h*=B,p*=B}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*p+l*f-u*d,e[t+1]=l*x+h*d+u*p-o*f,e[t+2]=u*x+h*f+o*d-l*p,e[t+3]=h*x-o*p-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*f*x,this._y=u*f*p-d*h*x,this._z=u*h*x+d*f*p,this._w=u*h*p-d*f*x;break;case"YXZ":this._x=d*h*p+u*f*x,this._y=u*f*p-d*h*x,this._z=u*h*x-d*f*p,this._w=u*h*p+d*f*x;break;case"ZXY":this._x=d*h*p-u*f*x,this._y=u*f*p+d*h*x,this._z=u*h*x+d*f*p,this._w=u*h*p-d*f*x;break;case"ZYX":this._x=d*h*p-u*f*x,this._y=u*f*p+d*h*x,this._z=u*h*x-d*f*p,this._w=u*h*p+d*f*x;break;case"YZX":this._x=d*h*p+u*f*x,this._y=u*f*p+d*h*x,this._z=u*h*x-d*f*p,this._w=u*h*p-d*f*x;break;case"XZY":this._x=d*h*p-u*f*x,this._y=u*f*p-d*h*x,this._z=u*h*x+d*f*p,this._w=u*h*p+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),p=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*u+a*p-o*h,this.y=n+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new z,Op=new Hn,cr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gl.copy(n.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Wl.subVectors(this.max,wo),ya.subVectors(e.a,wo),Ma.subVectors(e.b,wo),ba.subVectors(e.c,wo),er.subVectors(Ma,ya),tr.subVectors(ba,Ma),Ar.subVectors(ya,ba);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Ar.z,Ar.y,er.z,0,-er.x,tr.z,0,-tr.x,Ar.z,0,-Ar.x,-er.y,er.x,0,-tr.y,tr.x,0,-Ar.y,Ar.x,0];return!uf(t,ya,Ma,ba,Wl)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,ya,Ma,ba,Wl))?!1:(ql.crossVectors(er,tr),t=[ql.x,ql.y,ql.z],uf(t,ya,Ma,ba,Wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Rs=[new z,new z,new z,new z,new z,new z,new z,new z],Qi=new z,Gl=new cr,ya=new z,Ma=new z,ba=new z,er=new z,tr=new z,Ar=new z,wo=new z,Wl=new z,ql=new z,Rr=new z;function uf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rr.fromArray(i,r);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=e.dot(Rr),u=t.dot(Rr),h=n.dot(Rr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var w0=new cr,Eo=new z,hf=new z,ur=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(hf)),this.expandByPoint(Eo.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cs=new z,ff=new z,Xl=new z,nr=new z,df=new z,Zl=new z,pf=new z,Br=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ff.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(ff);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=nr.dot(this.direction),l=-nr.dot(Xl),u=nr.lengthSq(),h=Math.abs(1-a*a),p,d,f,x;if(h>0)if(p=a*l-o,d=a*o-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let S=1/h;p*=S,d*=S,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ff).addScaledVector(Xl,d),f}intersectSphere(e,t){Cs.subVectors(e.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,n,s,r){df.subVectors(t,e),Zl.subVectors(n,e),pf.crossVectors(df,Zl);let a=this.direction.dot(pf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nr.subVectors(this.origin,e);let l=o*this.direction.dot(Zl.crossVectors(nr,Zl));if(l<0)return null;let u=o*this.direction.dot(df.cross(nr));if(u<0||l+u>a)return null;let h=-o*nr.dot(pf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class i{constructor(e,t,n,s,r,a,o,l,u,h,p,d,f,x,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,p,d,f,x,S,v)}set(e,t,n,s,r,a,o,l,u,h,p,d,f,x,S,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=x,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Sa.setFromMatrixColumn(e,0).length(),r=1/Sa.setFromMatrixColumn(e,1).length(),a=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,x=o*h,S=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=f+x*u,t[5]=d-S*u,t[9]=-o*l,t[2]=S-d*u,t[6]=x+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,x=u*h,S=u*p;t[0]=d+S*o,t[4]=x*o-f,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,x=u*h,S=u*p;t[0]=d-S*o,t[4]=-a*p,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,x=o*h,S=o*p;t[0]=l*h,t[4]=x*u-f,t[8]=d*u+S,t[1]=l*p,t[5]=S*u+d,t[9]=f*u-x,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,x=o*l,S=o*u;t[0]=l*h,t[4]=S-d*p,t[8]=x*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*p+x,t[10]=d-S*p}else if(e.order==="XZY"){let d=a*l,f=a*u,x=o*l,S=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+S,t[5]=a*h,t[9]=f*p-x,t[2]=x*p-f,t[6]=o*h,t[10]=S*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,T0)}lookAt(e,t,n){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),ir.crossVectors(n,Ui),ir.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),ir.crossVectors(n,Ui)),ir.normalize(),Yl.crossVectors(Ui,ir),s[0]=ir.x,s[4]=Yl.x,s[8]=Ui.x,s[1]=ir.y,s[5]=Yl.y,s[9]=Ui.y,s[2]=ir.z,s[6]=Yl.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],p=n[5],d=n[9],f=n[13],x=n[2],S=n[6],v=n[10],m=n[14],L=n[3],A=n[7],E=n[11],B=n[15],U=s[0],N=s[4],q=s[8],R=s[12],w=s[1],I=s[5],oe=s[9],$=s[13],ee=s[2],he=s[6],G=s[10],we=s[14],K=s[3],Le=s[7],De=s[11],rt=s[15];return r[0]=a*U+o*w+l*ee+u*K,r[4]=a*N+o*I+l*he+u*Le,r[8]=a*q+o*oe+l*G+u*De,r[12]=a*R+o*$+l*we+u*rt,r[1]=h*U+p*w+d*ee+f*K,r[5]=h*N+p*I+d*he+f*Le,r[9]=h*q+p*oe+d*G+f*De,r[13]=h*R+p*$+d*we+f*rt,r[2]=x*U+S*w+v*ee+m*K,r[6]=x*N+S*I+v*he+m*Le,r[10]=x*q+S*oe+v*G+m*De,r[14]=x*R+S*$+v*we+m*rt,r[3]=L*U+A*w+E*ee+B*K,r[7]=L*N+A*I+E*he+B*Le,r[11]=L*q+A*oe+E*G+B*De,r[15]=L*R+A*$+E*we+B*rt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],f=e[14],x=e[3],S=e[7],v=e[11],m=e[15];return x*(+r*l*p-s*u*p-r*o*d+n*u*d+s*o*f-n*l*f)+S*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*p-t*o*f-r*a*p+n*a*f+r*o*h-n*u*h)+m*(-s*o*h-t*l*p+t*o*d+s*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],f=e[11],x=e[12],S=e[13],v=e[14],m=e[15],L=p*v*u-S*d*u+S*l*f-o*v*f-p*l*m+o*d*m,A=x*d*u-h*v*u-x*l*f+a*v*f+h*l*m-a*d*m,E=h*S*u-x*p*u+x*o*f-a*S*f-h*o*m+a*p*m,B=x*p*l-h*S*l-x*o*d+a*S*d+h*o*v-a*p*v,U=t*L+n*A+s*E+r*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return e[0]=L*N,e[1]=(S*d*r-p*v*r-S*s*f+n*v*f+p*s*m-n*d*m)*N,e[2]=(o*v*r-S*l*r+S*s*u-n*v*u-o*s*m+n*l*m)*N,e[3]=(p*l*r-o*d*r-p*s*u+n*d*u+o*s*f-n*l*f)*N,e[4]=A*N,e[5]=(h*v*r-x*d*r+x*s*f-t*v*f-h*s*m+t*d*m)*N,e[6]=(x*l*r-a*v*r-x*s*u+t*v*u+a*s*m-t*l*m)*N,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*N,e[8]=E*N,e[9]=(x*p*r-h*S*r-x*n*f+t*S*f+h*n*m-t*p*m)*N,e[10]=(a*S*r-x*o*r+x*n*u-t*S*u-a*n*m+t*o*m)*N,e[11]=(h*o*r-a*p*r-h*n*u+t*p*u+a*n*f-t*o*f)*N,e[12]=B*N,e[13]=(h*S*s-x*p*s+x*n*d-t*S*d-h*n*v+t*p*v)*N,e[14]=(x*o*s-a*S*s-x*n*l+t*S*l+a*n*v-t*o*v)*N,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*d+t*o*d)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,f=r*h,x=r*p,S=a*h,v=a*p,m=o*p,L=l*u,A=l*h,E=l*p,B=n.x,U=n.y,N=n.z;return s[0]=(1-(S+m))*B,s[1]=(f+E)*B,s[2]=(x-A)*B,s[3]=0,s[4]=(f-E)*U,s[5]=(1-(d+m))*U,s[6]=(v+L)*U,s[7]=0,s[8]=(x+A)*N,s[9]=(v-L)*N,s[10]=(1-(d+S))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Sa.set(s[0],s[1],s[2]).length(),a=Sa.set(s[4],s[5],s[6]).length(),o=Sa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ji.copy(this);let u=1/r,h=1/a,p=1/o;return ji.elements[0]*=u,ji.elements[1]*=u,ji.elements[2]*=u,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=p,ji.elements[9]*=p,ji.elements[10]*=p,t.setFromRotationMatrix(ji),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ds){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),f,x;if(o===ds)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Do)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ds){let l=this.elements,u=1/(t-e),h=1/(n-s),p=1/(a-r),d=(t+e)*u,f=(n+s)*h,x,S;if(o===ds)x=(a+r)*p,S=-2*p;else if(o===Do)x=r*p,S=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sa=new z,ji=new An,E0=new z(0,0,0),T0=new z(1,1,1),ir=new z,Yl=new z,Ui=new z,zp=new An,kp=new Hn,Gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A0=0,Hp=new z,wa=new Hn,Ps=new An,Kl=new z,To=new z,R0=new z,C0=new Hn,Vp=new z(1,0,0),Gp=new z(0,1,0),Wp=new z(0,0,1),qp={type:"added"},P0={type:"removed"},Ea={type:"childadded",child:null},mf={type:"childremoved",child:null},Ti=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Gi,n=new Hn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new An},normalMatrix:{value:new Vt}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Vp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(To,Kl,this.up):Ps.lookAt(Kl,To,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(Ps),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),mf.child=e,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,R0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,C0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ti.DEFAULT_UP=new z(0,1,0);Ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=new z,Is=new z,gf=new z,Ls=new z,Ta=new z,Aa=new z,Xp=new z,vf=new z,xf=new z,_f=new z,yf=new dn,Mf=new dn,bf=new dn,ar=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),es.subVectors(e,t),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){es.subVectors(s,t),Is.subVectors(n,t),gf.subVectors(e,t);let a=es.dot(es),o=es.dot(Is),l=es.dot(gf),u=Is.dot(Is),h=Is.dot(gf),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(u*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(a,Ls.y),l.addScaledVector(o,Ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return yf.setScalar(0),Mf.setScalar(0),bf.setScalar(0),yf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,n),bf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yf,r.x),a.addScaledVector(Mf,r.y),a.addScaledVector(bf,r.z),a}static isFrontFacing(e,t,n,s){return es.subVectors(n,t),Is.subVectors(e,t),es.cross(Is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),es.cross(Is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,n),Aa.subVectors(r,n),vf.subVectors(e,n);let l=Ta.dot(vf),u=Aa.dot(vf);if(l<=0&&u<=0)return t.copy(n);xf.subVectors(e,s);let h=Ta.dot(xf),p=Aa.dot(xf);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ta,a);_f.subVectors(e,r);let f=Ta.dot(_f),x=Aa.dot(_f);if(x>=0&&f<=x)return t.copy(r);let S=f*u-l*x;if(S<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(n).addScaledVector(Aa,o);let v=h*x-f*p;if(v<=0&&p-h>=0&&f-x>=0)return Xp.subVectors(r,s),o=(p-h)/(p-h+(f-x)),t.copy(s).addScaledVector(Xp,o);let m=1/(v+S+d);return a=S*m,o=d*m,t.copy(n).addScaledVector(Ta,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Sf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=y0(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sf(a,r,e+1/3),this.g=Sf(a,r,e),this.b=Sf(a,r,e-1/3)}return sn.toWorkingColorSpace(this,s),this}setStyle(e,t=ai){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let n=Km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return sn.fromWorkingColorSpace(fi.copy(this),e),Math.round(jt(fi.r*255,0,255))*65536+Math.round(jt(fi.g*255,0,255))*256+Math.round(jt(fi.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.fromWorkingColorSpace(fi.copy(this),t);let n=fi.r,s=fi.g,r=fi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=sn.workingColorSpace){return sn.fromWorkingColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=ai){sn.fromWorkingColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,s=fi.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL($l);let n=af(sr.h,$l.h,t),s=af(sr.s,$l.s,t),r=af(sr.l,$l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Ot;Ot.NAMES=Km;var I0=0,Fs=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Dr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=Ua,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Or=class extends Fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kn=new z,Jl=new Ae,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=So(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ei(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=So(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=So(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=So(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=So(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ei(t,this.array),n=Ei(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ei(t,this.array),n=Ei(n,this.array),s=Ei(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ei(t,this.array),n=Ei(n,this.array),s=Ei(s,this.array),r=Ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ff&&(e.usage=this.usage),e}};var No=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wn=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},L0=0,Hi=new An,wf=new Ti,Ra=new z,Fi=new cr,Ao=new cr,ri=new z,_n=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?Bo:No)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,n){return Hi.makeTranslation(e,t,n),this.applyMatrix4(Hi),this}scale(e,t,n){return Hi.makeScale(e,t,n),this.applyMatrix4(Hi),this}lookAt(e){return wf.lookAt(e),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ao.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(Fi.min,Ao.min),Fi.expandByPoint(ri),ri.addVectors(Fi.max,Ao.max),Fi.expandByPoint(ri)):(Fi.expandByPoint(Ao.min),Fi.expandByPoint(Ao.max))}Fi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)ri.fromBufferAttribute(o,u),l&&(Ra.fromBufferAttribute(e,u),ri.add(Ra)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let q=0;q<n.count;q++)o[q]=new z,l[q]=new z;let u=new z,h=new z,p=new z,d=new Ae,f=new Ae,x=new Ae,S=new z,v=new z;function m(q,R,w){u.fromBufferAttribute(n,q),h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,q),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,w),h.sub(u),p.sub(u),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(S.copy(h).multiplyScalar(x.y).addScaledVector(p,-f.y).multiplyScalar(I),v.copy(p).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),o[q].add(S),o[R].add(S),o[w].add(S),l[q].add(v),l[R].add(v),l[w].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let q=0,R=L.length;q<R;++q){let w=L[q],I=w.start,oe=w.count;for(let $=I,ee=I+oe;$<ee;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}let A=new z,E=new z,B=new z,U=new z;function N(q){B.fromBufferAttribute(s,q),U.copy(B);let R=o[q];A.copy(R),A.sub(B.multiplyScalar(B.dot(R))).normalize(),E.crossVectors(U,R);let I=E.dot(l[q])<0?-1:1;a.setXYZW(q,A.x,A.y,A.z,I)}for(let q=0,R=L.length;q<R;++q){let w=L[q],I=w.start,oe=w.count;for(let $=I,ee=I+oe;$<ee;$+=3)N(e.getX($+0)),N(e.getX($+1)),N(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,u=new z,h=new z,p=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),S=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),f=0,x=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let m=0;m<h;m++)d[x++]=u[f++]}return new St(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let f=u[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zp=new An,Cr=new Br,Ql=new ur,Yp=new z,jl=new z,ec=new z,tc=new z,Ef=new z,nc=new z,Kp=new z,ic=new z,ln=class extends Ti{constructor(e=new _n,t=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],p=r[l];h!==0&&(Ef.fromBufferAttribute(p,e),a?nc.addScaledVector(Ef,h):nc.addScaledVector(Ef.sub(t),h))}t.add(nc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Ql.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Ql,Yp)===null||Cr.origin.distanceToSquared(Yp)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Zp),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let v=d[x],m=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=L,B=A;E<B;E+=3){let U=o.getX(E),N=o.getX(E+1),q=o.getX(E+2);s=sc(this,m,e,n,u,h,p,U,N,q),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=x,m=S;v<m;v+=3){let L=o.getX(v),A=o.getX(v+1),E=o.getX(v+2);s=sc(this,a,e,n,u,h,p,L,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let v=d[x],m=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let E=L,B=A;E<B;E+=3){let U=E,N=E+1,q=E+2;s=sc(this,m,e,n,u,h,p,U,N,q),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let v=x,m=S;v<m;v+=3){let L=v,A=v+1,E=v+2;s=sc(this,a,e,n,u,h,p,L,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function D0(i,e,t,n,s,r,a,o){let l;if(e.side===oi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ts,o),l===null)return null;ic.copy(o),ic.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(ic);return u<t.near||u>t.far?null:{distance:u,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,jl),i.getVertexPosition(l,ec),i.getVertexPosition(u,tc);let h=D0(i,e,t,n,jl,ec,tc,Kp);if(h){let p=new z;ar.getBarycoord(Kp,jl,ec,tc,p),s&&(h.uv=ar.getInterpolatedAttribute(s,o,l,u,p,new Ae)),r&&(h.uv1=ar.getInterpolatedAttribute(r,o,l,u,p,new Ae)),a&&(h.normal=ar.getInterpolatedAttribute(a,o,l,u,p,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new z,materialIndex:0};ar.getNormal(jl,ec,tc,d.normal),h.face=d,h.barycoord=p}return h}var Ba=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wn(u,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(p,2));function x(S,v,m,L,A,E,B,U,N,q,R){let w=E/N,I=B/q,oe=E/2,$=B/2,ee=U/2,he=N+1,G=q+1,we=0,K=0,Le=new z;for(let De=0;De<G;De++){let rt=De*I-$;for(let Bt=0;Bt<he;Bt++){let rn=Bt*w-oe;Le[S]=rn*L,Le[v]=rt*A,Le[m]=ee,u.push(Le.x,Le.y,Le.z),Le[S]=0,Le[v]=0,Le[m]=U>0?1:-1,h.push(Le.x,Le.y,Le.z),p.push(Bt/N),p.push(1-De/q),we+=1}}for(let De=0;De<q;De++)for(let rt=0;rt<N;rt++){let Bt=d+rt+he*De,rn=d+rt+he*(De+1),le=d+(rt+1)+he*(De+1),Ce=d+(rt+1)+he*De;l.push(Bt,rn,Ce),l.push(rn,le,Ce),K+=6}o.addGroup(f,K,R),f+=K,d+=we}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gi(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let s in n)e[s]=n[s]}return e}function U0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}var zs={clone:Xr,merge:gi},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new z,$p=new Ae,Jp=new Ae,di=class extends Oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Jp),t.subVectors(Jp,$p)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ca=-90,Pa=1,Sc=class extends Ti{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(Ca,Pa,e,t);s.layers=this.layers,this.add(s);let r=new di(Ca,Pa,e,t);r.layers=this.layers,this.add(r);let a=new di(Ca,Pa,e,t);a.layers=this.layers,this.add(a);let o=new di(Ca,Pa,e,t);o.layers=this.layers,this.add(o);let l=new di(Ca,Pa,e,t);l.layers=this.layers,this.add(l);let u=new di(Ca,Pa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===ds)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},zo=class extends mi{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Vr,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ba(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:ns});r.uniforms.tEquirect.value=t;let a=new ln(s,r),o=t.minFilter;return t.minFilter===mr&&(t.minFilter=Ni),new Sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ko=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Oa=class extends mi{constructor(e=null,t=1,n=1,s,r,a,o,l,u=pi,h=pi,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tf=new z,B0=new z,O0=new Vt,Vi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tf.subVectors(n,t).cross(B0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Tf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new ur,rc=new z,Ho=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ds){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],p=s[6],d=s[7],f=s[8],x=s[9],S=s[10],v=s[11],m=s[12],L=s[13],A=s[14],E=s[15];if(n[0].setComponents(l-r,d-u,v-f,E-m).normalize(),n[1].setComponents(l+r,d+u,v+f,E+m).normalize(),n[2].setComponents(l+a,d+h,v+x,E+L).normalize(),n[3].setComponents(l-a,d-h,v-x,E-L).normalize(),n[4].setComponents(l-o,d-p,v-S,E-A).normalize(),t===ds)n[5].setComponents(l+o,d+p,v+S,E+A).normalize();else if(t===Do)n[5].setComponents(o,p,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){return Pr.center.set(0,0,0),Pr.radius=.7071067811865476,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ec=class extends Fs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tc=new z,Ac=new z,Qp=new An,Ro=new Br,ac=new ur,Af=new z,jp=new z,Rc=class extends Ti{constructor(e=new _n,t=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tc.fromBufferAttribute(t,s-1),Ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tc.distanceTo(Ac);e.setAttribute("lineDistance",new wn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Qp.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(Qp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=f,v=x-1;S<v;S+=u){let m=h.getX(S),L=h.getX(S+1),A=oc(this,e,Ro,l,m,L);A&&t.push(A)}if(this.isLineLoop){let S=h.getX(x-1),v=h.getX(f),m=oc(this,e,Ro,l,S,v);m&&t.push(m)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=f,v=x-1;S<v;S+=u){let m=oc(this,e,Ro,l,S,S+1);m&&t.push(m)}if(this.isLineLoop){let S=oc(this,e,Ro,l,x-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Tc.fromBufferAttribute(a,s),Ac.fromBufferAttribute(a,r),t.distanceSqToSegment(Tc,Ac,Af,jp)>n)return;Af.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Af);if(!(l<e.near||l>e.far))return{distance:l,point:jp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var em=new z,tm=new z,Ns=class extends Rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)em.fromBufferAttribute(t,s),tm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+em.distanceTo(tm);e.setAttribute("lineDistance",new wn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cc=class extends Fs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm=new An,Nf=new Br,lc=new ur,cc=new z,hr=class extends Ti{constructor(e=new _n,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;nm.copy(s).invert(),Nf.copy(e.ray).applyMatrix4(nm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,S=f;x<S;x++){let v=u.getX(x);cc.fromBufferAttribute(p,v),im(cc,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let x=d,S=f;x<S;x++)cc.fromBufferAttribute(p,x),im(cc,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function im(i,e,t,n,s,r,a){let o=Nf.distanceSqToPoint(i);if(o<t){let l=new z;Nf.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ps=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vo=class extends mi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ni,this.magFilter=r!==void 0?r:Ni,this.generateMipmaps=!1;let h=this;function p(){h.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Go=class extends mi{constructor(e,t,n,s,r,a,o,l,u,h=Lr){if(h!==Lr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Lr&&(n=gr),n===void 0&&h===Fr&&(n=Wr),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,s=[],r=[],a=[],o=new z,l=new An;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},za=class extends Bi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*p+this.aX,u=d*p+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pc=class extends za{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,p){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var uc=new z,Rf=new cd,Cf=new cd,Pf=new cd,Ic=class extends Bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),u=uc);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),x<1e-4&&(x=S),v<1e-4&&(v=S),Rf.initNonuniformCatmullRom(u.x,p.x,d.x,h.x,x,S,v),Cf.initNonuniformCatmullRom(u.y,p.y,d.y,h.y,x,S,v),Pf.initNonuniformCatmullRom(u.z,p.z,d.z,h.z,x,S,v)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(u.x,p.x,d.x,h.x,this.tension),Cf.initCatmullRom(u.y,p.y,d.y,h.y,this.tension),Pf.initCatmullRom(u.z,p.z,d.z,h.z,this.tension));return n.set(Rf.calc(l),Cf.calc(l),Pf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function z0(i,e){let t=1-i;return t*t*e}function k0(i,e){return 2*(1-i)*i*e}function H0(i,e){return i*i*e}function Co(i,e,t,n){return z0(i,e)+k0(i,t)+H0(i,n)}function V0(i,e){let t=1-i;return t*t*t*e}function G0(i,e){let t=1-i;return 3*t*t*i*e}function W0(i,e){return 3*(1-i)*i*i*e}function q0(i,e){return i*i*i*e}function Po(i,e,t,n,s){return V0(i,e)+G0(i,t)+W0(i,n)+q0(i,s)}var Wo=class extends Bi{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,s.x,r.x,a.x,o.x),Po(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Bi{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,s.x,r.x,a.x,o.x),Po(e,s.y,r.y,a.y,o.y),Po(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Bi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends Bi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Bi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,s.x,r.x,a.x),Co(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends Bi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,s.x,r.x,a.x),Co(e,s.y,r.y,a.y),Co(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(sm(o,l.x,u.x,h.x,p.x),sm(o,l.y,u.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ic,CubicBezierCurve:Wo,CubicBezierCurve3:Lc,EllipseCurve:za,LineCurve:qo,LineCurve3:Dc,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Uc,SplineCurve:Zo}),Fc=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bf[s.type]().fromJSON(s))}return this}},Yo=class extends Fc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new za(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ka=class extends Yo{constructor(e){super(e),this.uuid=qa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yo().fromJSON(s))}return this}},X0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$m(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,p,d,f;if(n&&(r=J0(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let x=t;x<s;x+=t)p=i[x],d=i[x+1],p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return Ko(r,a,t,o,l,f,0),a}};function $m(i,e,t,n,s){let r,a;if(s===lv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=rm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=rm(r,i[r],i[r+1],a);return a&&Gu(a,a.next)&&(Jo(a),a=a.next),a}function zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gu(t,t.next)||Cn(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,s,r,a){if(!i)return;!a&&r&&nv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?Y0(i,n,s,r):Z0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Jo(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=K0(zr(i),e,t),Ko(i,e,t,n,s,r,2)):a===2&&$0(i,e,t,n,s,r):Ko(zr(i),e,t,n,s,r,1);break}}}function Z0(i){let e=i.prev,t=i,n=i.next;if(Cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=p&&x.y<=f&&Ia(s,o,r,l,a,u,x.x,x.y)&&Cn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Y0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,p=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,x=h<p?h<d?h:d:p<d?p:d,S=o>l?o>u?o:u:l>u?l:u,v=h>p?h>d?h:d:p>d?p:d,m=Of(f,x,e,t,n),L=Of(S,v,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=m&&E&&E.z<=L;){if(A.x>=f&&A.x<=S&&A.y>=x&&A.y<=v&&A!==s&&A!==a&&Ia(o,h,l,p,u,d,A.x,A.y)&&Cn(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=f&&E.x<=S&&E.y>=x&&E.y<=v&&E!==s&&E!==a&&Ia(o,h,l,p,u,d,E.x,E.y)&&Cn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=S&&A.y>=x&&A.y<=v&&A!==s&&A!==a&&Ia(o,h,l,p,u,d,A.x,A.y)&&Cn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=L;){if(E.x>=f&&E.x<=S&&E.y>=x&&E.y<=v&&E!==s&&E!==a&&Ia(o,h,l,p,u,d,E.x,E.y)&&Cn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function K0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Gu(s,r)&&Jm(s,n,n.next,r)&&$o(s,r)&&$o(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Jo(n),Jo(n.next),n=i=r),n=n.next}while(n!==i);return zr(n)}function $0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rv(a,o)){let l=Qm(a,o);a=zr(a,a.next),l=zr(l,l.next),Ko(a,e,t,n,s,r,0),Ko(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function J0(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=$m(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(sv(u));for(s.sort(Q0),r=0;r<s.length;r++)t=j0(s[r],t);return t}function Q0(i,e){return i.x-e.x}function j0(i,e){let t=ev(i,e);if(!t)return e;let n=Qm(t,i);return zr(n,n.next),zr(t,t.next)}function ev(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ia(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),$o(t,i)&&(p<h||p===h&&(t.x>s.x||t.x===s.x&&tv(s,t)))&&(s=t,h=p)),t=t.next;while(t!==o);return s}function tv(i,e){return Cn(i.prev,i,e.prev)<0&&Cn(e.next,i,i.next)<0}function nv(i,e,t,n){let s=i;do s.z===0&&(s.z=Of(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,iv(s)}function iv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Of(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ia(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function rv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!av(i,e)&&($o(i,e)&&$o(e,i)&&ov(i,e)&&(Cn(i.prev,i,e.prev)||Cn(i,e.prev,e))||Gu(i,e)&&Cn(i.prev,i,i.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gu(i,e){return i.x===e.x&&i.y===e.y}function Jm(i,e,t,n){let s=fc(Cn(i,e,t)),r=fc(Cn(i,e,n)),a=fc(Cn(t,n,i)),o=fc(Cn(t,n,e));return!!(s!==r&&a!==o||s===0&&hc(i,t,e)||r===0&&hc(i,n,e)||a===0&&hc(t,i,n)||o===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function av(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return Cn(i.prev,i,i.next)<0?Cn(i,e,i.next)>=0&&Cn(i,i.prev,e)>=0:Cn(i,e,i.prev)<0||Cn(i,i.next,e)<0}function ov(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qm(i,e){let t=new zf(i.i,i.x,i.y),n=new zf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rm(i,e,t,n){let s=new zf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function lv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Da=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];am(e),om(n,e);let a=e.length;t.forEach(am);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,om(n,t[l]);let o=X0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function am(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function om(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qo=class i extends _n{constructor(e=new ka([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new wn(s,3)),this.setAttribute("uv",new wn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:cv,A,E=!1,B,U,N,q;m&&(A=m.getSpacedPoints(h),E=!0,d=!1,B=m.computeFrenetFrames(h,!1),U=new z,N=new z,q=new z),d||(v=0,f=0,x=0,S=0);let R=o.extractPoints(u),w=R.shape,I=R.holes;if(!Da.isClockWise(w)){w=w.reverse();for(let de=0,be=I.length;de<be;de++){let C=I[de];Da.isClockWise(C)&&(I[de]=C.reverse())}}let $=Da.triangulateShape(w,I),ee=w;for(let de=0,be=I.length;de<be;de++){let C=I[de];w=w.concat(C)}function he(de,be,C){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(be,C)}let G=w.length,we=$.length;function K(de,be,C){let mt,_e,Fe,Re=de.x-be.x,Et=de.y-be.y,qe=C.x-de.x,T=C.y-de.y,M=Re*Re+Et*Et,X=Re*T-Et*qe;if(Math.abs(X)>Number.EPSILON){let se=Math.sqrt(M),ge=Math.sqrt(qe*qe+T*T),ae=be.x-Et/se,ut=be.y+Re/se,Pe=C.x-T/ge,et=C.y+qe/ge,Xt=((Pe-ae)*T-(et-ut)*qe)/(Re*T-Et*qe);mt=ae+Re*Xt-de.x,_e=ut+Et*Xt-de.y;let xe=mt*mt+_e*_e;if(xe<=2)return new Ae(mt,_e);Fe=Math.sqrt(xe/2)}else{let se=!1;Re>Number.EPSILON?qe>Number.EPSILON&&(se=!0):Re<-Number.EPSILON?qe<-Number.EPSILON&&(se=!0):Math.sign(Et)===Math.sign(T)&&(se=!0),se?(mt=-Et,_e=Re,Fe=Math.sqrt(M)):(mt=Re,_e=Et,Fe=Math.sqrt(M/2))}return new Ae(mt/Fe,_e/Fe)}let Le=[];for(let de=0,be=ee.length,C=be-1,mt=de+1;de<be;de++,C++,mt++)C===be&&(C=0),mt===be&&(mt=0),Le[de]=K(ee[de],ee[C],ee[mt]);let De=[],rt,Bt=Le.concat();for(let de=0,be=I.length;de<be;de++){let C=I[de];rt=[];for(let mt=0,_e=C.length,Fe=_e-1,Re=mt+1;mt<_e;mt++,Fe++,Re++)Fe===_e&&(Fe=0),Re===_e&&(Re=0),rt[mt]=K(C[mt],C[Fe],C[Re]);De.push(rt),Bt=Bt.concat(rt)}for(let de=0;de<v;de++){let be=de/v,C=f*Math.cos(be*Math.PI/2),mt=x*Math.sin(be*Math.PI/2)+S;for(let _e=0,Fe=ee.length;_e<Fe;_e++){let Re=he(ee[_e],Le[_e],mt);Me(Re.x,Re.y,-C)}for(let _e=0,Fe=I.length;_e<Fe;_e++){let Re=I[_e];rt=De[_e];for(let Et=0,qe=Re.length;Et<qe;Et++){let T=he(Re[Et],rt[Et],mt);Me(T.x,T.y,-C)}}}let rn=x+S;for(let de=0;de<G;de++){let be=d?he(w[de],Bt[de],rn):w[de];E?(N.copy(B.normals[0]).multiplyScalar(be.x),U.copy(B.binormals[0]).multiplyScalar(be.y),q.copy(A[0]).add(N).add(U),Me(q.x,q.y,q.z)):Me(be.x,be.y,0)}for(let de=1;de<=h;de++)for(let be=0;be<G;be++){let C=d?he(w[be],Bt[be],rn):w[be];E?(N.copy(B.normals[de]).multiplyScalar(C.x),U.copy(B.binormals[de]).multiplyScalar(C.y),q.copy(A[de]).add(N).add(U),Me(q.x,q.y,q.z)):Me(C.x,C.y,p/h*de)}for(let de=v-1;de>=0;de--){let be=de/v,C=f*Math.cos(be*Math.PI/2),mt=x*Math.sin(be*Math.PI/2)+S;for(let _e=0,Fe=ee.length;_e<Fe;_e++){let Re=he(ee[_e],Le[_e],mt);Me(Re.x,Re.y,p+C)}for(let _e=0,Fe=I.length;_e<Fe;_e++){let Re=I[_e];rt=De[_e];for(let Et=0,qe=Re.length;Et<qe;Et++){let T=he(Re[Et],rt[Et],mt);E?Me(T.x,T.y+A[h-1].y,A[h-1].x+C):Me(T.x,T.y,p+C)}}}le(),Ce();function le(){let de=s.length/3;if(d){let be=0,C=G*be;for(let mt=0;mt<we;mt++){let _e=$[mt];st(_e[2]+C,_e[1]+C,_e[0]+C)}be=h+v*2,C=G*be;for(let mt=0;mt<we;mt++){let _e=$[mt];st(_e[0]+C,_e[1]+C,_e[2]+C)}}else{for(let be=0;be<we;be++){let C=$[be];st(C[2],C[1],C[0])}for(let be=0;be<we;be++){let C=$[be];st(C[0]+G*h,C[1]+G*h,C[2]+G*h)}}n.addGroup(de,s.length/3-de,0)}function Ce(){let de=s.length/3,be=0;ft(ee,be),be+=ee.length;for(let C=0,mt=I.length;C<mt;C++){let _e=I[C];ft(_e,be),be+=_e.length}n.addGroup(de,s.length/3-de,1)}function ft(de,be){let C=de.length;for(;--C>=0;){let mt=C,_e=C-1;_e<0&&(_e=de.length-1);for(let Fe=0,Re=h+v*2;Fe<Re;Fe++){let Et=G*Fe,qe=G*(Fe+1),T=be+mt+Et,M=be+_e+Et,X=be+_e+qe,se=be+mt+qe;pt(T,M,X,se)}}}function Me(de,be,C){l.push(de),l.push(be),l.push(C)}function st(de,be,C){wt(de),wt(be),wt(C);let mt=s.length/3,_e=L.generateTopUV(n,s,mt-3,mt-2,mt-1);At(_e[0]),At(_e[1]),At(_e[2])}function pt(de,be,C,mt){wt(de),wt(be),wt(mt),wt(be),wt(C),wt(mt);let _e=s.length/3,Fe=L.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);At(Fe[0]),At(Fe[1]),At(Fe[3]),At(Fe[1]),At(Fe[2]),At(Fe[3])}function wt(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function At(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return uv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bf[s.type]().fromJSON(s)),new i(n,e.options)}},cv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],S=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Ae(a,1-l),new Ae(u,1-p),new Ae(d,1-x),new Ae(S,1-m)]:[new Ae(o,1-l),new Ae(h,1-p),new Ae(f,1-x),new Ae(v,1-m)]}};function uv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ai=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,f=[],x=[],S=[],v=[];for(let m=0;m<h;m++){let L=m*d-a;for(let A=0;A<u;A++){let E=A*p-r;x.push(E,-L,0),S.push(0,0,1),v.push(A/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let L=0;L<o;L++){let A=L+u*m,E=L+u*(m+1),B=L+1+u*(m+1),U=L+1+u*m;f.push(A,E,U),f.push(E,B,U)}this.setIndex(f),this.setAttribute("position",new wn(x,3)),this.setAttribute("normal",new wn(S,3)),this.setAttribute("uv",new wn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var jo=class i extends _n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new z,d=new z,f=[],x=[],S=[],v=[];for(let m=0;m<=n;m++){let L=[],A=m/n,E=0;m===0&&a===0?E=.5/t:m===n&&l===Math.PI&&(E=-.5/t);for(let B=0;B<=t;B++){let U=B/t;p.x=-e*Math.cos(s+U*r)*Math.sin(a+A*o),p.y=e*Math.cos(a+A*o),p.z=e*Math.sin(s+U*r)*Math.sin(a+A*o),x.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),v.push(U+E,1-A),L.push(u++)}h.push(L)}for(let m=0;m<n;m++)for(let L=0;L<t;L++){let A=h[m][L+1],E=h[m][L],B=h[m+1][L],U=h[m+1][L+1];(m!==0||a>0)&&f.push(A,E,U),(m!==n-1||l<Math.PI)&&f.push(E,B,U)}this.setIndex(f),this.setAttribute("position",new wn(x,3)),this.setAttribute("normal",new wn(S,3)),this.setAttribute("uv",new wn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var el=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nc=class extends Fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends Fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var kr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends kr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lf:r=e,o=2*t-n;break;case Df:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:a=e,l=2*n-t;break;case Df:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),S=x*x,v=S*x,m=-d*v+2*d*S-d*x,L=(1+d)*v+(-1.5-2*d)*S+(-.5+d)*x+1,A=(-1-f)*v+(1.5+f)*S+.5*x,E=f*v-f*S;for(let B=0;B!==o;++B)r[B]=m*a[h+B]+L*a[u+B]+A*a[l+B]+E*a[p+B];return r}},zc=class extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},kc=class extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hv(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let x=0;x!==n;++x){let S=t[p+x];if(S!==t[d+x]||S!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=xc;var fr=class extends Wi{constructor(e,t,n){super(e,t,n)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Io;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Wi{};Hc.prototype.ValueTypeName="color";var Vc=class extends Wi{};Vc.prototype.ValueTypeName="number";var Gc=class extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)Hn.slerpFlat(r,0,a,u-o,a,u,l);return r}},tl=class extends Wi{InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Wi{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Io;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Wi{};Wc.prototype.ValueTypeName="vector";var kf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let f=u[p],x=u[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},jm=new qc,Ha=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc=class extends Ha{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Fa("img");function l(){h(),kf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var nl=class extends Ha{constructor(e){super(e)}load(e,t,n,s){let r=new mi,a=new Xc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Va=class extends Oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zc=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Hr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=lm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function lm(){return performance.now()}var ud="\\[\\]\\.:\\/",fv=new RegExp("["+ud+"]","g"),hd="[^"+ud+"]",dv="[^"+ud.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",hd),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),xv=new RegExp("^"+pv+mv+gv+vv+"$"),_v=["material","materials","bones","map"],Hf=class{constructor(e,t,n){let s=n||Sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(e){let t=xv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=Hf;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var cm=new An,il=class{constructor(e,t,n=0,s=1/0){this.ray=new Br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cm),this}intersectObject(e,t=!0,n=[]){return Vf(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vf(e[s],this,n,t);return n.sort(um),n}};function um(i,e){return i.distance-e.distance}function Vf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vf(r[a],e,t,!0)}}function fd(i,e,t,n){let s=yv(n);switch(t){case Qf:return i*e;case ed:return i*e;case td:return i*e*2;case nd:return i*e/s.components*s.byteLength;case pu:return i*e/s.components*s.byteLength;case id:return i*e*2/s.components*s.byteLength;case mu:return i*e*2/s.components*s.byteLength;case jf:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case gu:return i*e*4/s.components*s.byteLength;case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:case yu:return Math.max(i,16)*Math.max(e,8)/4;case vu:case _u:return Math.max(i,8)*Math.max(e,8)/2;case Mu:case bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case Ou:case zu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sd:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hu:case Vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(i){switch(i){case gs:case Kf:return{byteLength:1,components:1};case Wa:case $f:case bi:return{byteLength:2,components:1};case fu:case du:return{byteLength:2,components:4};case gr:case hu:case qi:return{byteLength:4,components:1};case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Sg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bv(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let h=l.array,p=l.updateRanges;if(i.bindBuffer(u,o),p.length===0)i.bufferSubData(u,0,h);else{p.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<p.length;f++){let x=p[d],S=p[f];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++d,p[d]=S)}p.length=d+1;for(let f=0,x=p.length;f<x;f++){let S=p[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,Zv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,Mx=`struct PhysicalMaterial {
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
}`,bx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,k_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,Z_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,K_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,j_=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Sv,alphahash_pars_fragment:wv,alphamap_fragment:Ev,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Pv,batching_pars_vertex:Iv,batching_vertex:Lv,begin_vertex:Dv,beginnormal_vertex:Uv,bsdfs:Fv,iridescence_fragment:Nv,bumpmap_pars_fragment:Bv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Hv,color_fragment:Vv,color_pars_fragment:Gv,color_pars_vertex:Wv,color_vertex:qv,common:Xv,cube_uv_reflection_fragment:Zv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Kv,displacementmap_vertex:$v,emissivemap_fragment:Jv,emissivemap_pars_fragment:Qv,colorspace_fragment:jv,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ax,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:hx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:vx,lights_phong_fragment:xx,lights_phong_pars_fragment:_x,lights_physical_fragment:yx,lights_physical_pars_fragment:Mx,lights_fragment_begin:bx,lights_fragment_maps:Sx,lights_fragment_end:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:Nx,morphnormal_vertex:Bx,morphtarget_pars_vertex:Ox,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Hx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Kx,opaque_fragment:$x,packing:Jx,premultiplied_alpha_fragment:Qx,project_vertex:jx,dithering_fragment:e_,dithering_pars_fragment:t_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:u_,skinnormal_vertex:h_,specularmap_fragment:f_,specularmap_pars_fragment:d_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:v_,uv_pars_fragment:x_,uv_pars_vertex:__,uv_vertex:y_,worldpos_vertex:M_,background_vert:b_,background_frag:S_,backgroundCube_vert:w_,backgroundCube_frag:E_,cube_vert:T_,cube_frag:A_,depth_vert:R_,depth_frag:C_,distanceRGBA_vert:P_,distanceRGBA_frag:I_,equirect_vert:L_,equirect_frag:D_,linedashed_vert:U_,linedashed_frag:F_,meshbasic_vert:N_,meshbasic_frag:B_,meshlambert_vert:O_,meshlambert_frag:z_,meshmatcap_vert:k_,meshmatcap_frag:H_,meshnormal_vert:V_,meshnormal_frag:G_,meshphong_vert:W_,meshphong_frag:q_,meshphysical_vert:X_,meshphysical_frag:Z_,meshtoon_vert:Y_,meshtoon_frag:K_,points_vert:$_,points_frag:J_,shadow_vert:Q_,shadow_frag:j_,sprite_vert:ey,sprite_frag:ty},Ge={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},vs={basic:{uniforms:gi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:gi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:gi([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:gi([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:gi([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:gi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:gi([Ge.points,Ge.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:gi([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:gi([Ge.common,Ge.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:gi([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:gi([Ge.sprite,Ge.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:gi([Ge.common,Ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:gi([Ge.lights,Ge.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};vs.physical={uniforms:gi([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Wu={r:0,b:0,g:0},Zr=new Gi,ny=new An;function iy(i,e,t,n,s,r,a){let o=new Ot(0),l=r===!0?0:1,u,h,p=null,d=0,f=null;function x(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function S(A){let E=!1,B=x(A);B===null?m(o,l):B&&B.isColor&&(m(B,1),E=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,E){let B=x(E);B&&(B.isCubeTexture||B.mapping===sl)?(h===void 0&&(h=new ln(new Ba(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Xr(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,N,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zr.copy(E.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),h.material.uniforms.envMap.value=B,h.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Zr)),h.material.toneMapped=sn.getTransfer(B.colorSpace)!==un,(p!==B||d!==B.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=B,d=B.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):B&&B.isTexture&&(u===void 0&&(u=new ln(new Ai(2,2),new Ht({name:"BackgroundMaterial",uniforms:Xr(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=B,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=sn.getTransfer(B.colorSpace)!==un,B.matrixAutoUpdate===!0&&B.updateMatrix(),u.material.uniforms.uvTransform.value.copy(B.matrix),(p!==B||d!==B.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=B,d=B.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function m(A,E){A.getRGB(Wu,ld(i)),n.buffers.color.setClear(Wu.r,Wu.g,Wu.b,E,a)}function L(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:S,addToRenderList:v,dispose:L}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,I,oe,$,ee){let he=!1,G=p($,oe,I);r!==G&&(r=G,u(r.object)),he=f(w,$,oe,ee),he&&x(w,$,oe,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(he||a)&&(a=!1,E(w,I,oe,$),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function p(w,I,oe){let $=oe.wireframe===!0,ee=n[w.id];ee===void 0&&(ee={},n[w.id]=ee);let he=ee[I.id];he===void 0&&(he={},ee[I.id]=he);let G=he[$];return G===void 0&&(G=d(l()),he[$]=G),G}function d(w){let I=[],oe=[],$=[];for(let ee=0;ee<t;ee++)I[ee]=0,oe[ee]=0,$[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:oe,attributeDivisors:$,object:w,attributes:{},index:null}}function f(w,I,oe,$){let ee=r.attributes,he=I.attributes,G=0,we=oe.getAttributes();for(let K in we)if(we[K].location>=0){let De=ee[K],rt=he[K];if(rt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),De===void 0||De.attribute!==rt||rt&&De.data!==rt.data)return!0;G++}return r.attributesNum!==G||r.index!==$}function x(w,I,oe,$){let ee={},he=I.attributes,G=0,we=oe.getAttributes();for(let K in we)if(we[K].location>=0){let De=he[K];De===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(De=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(De=w.instanceColor));let rt={};rt.attribute=De,De&&De.data&&(rt.data=De.data),ee[K]=rt,G++}r.attributes=ee,r.attributesNum=G,r.index=$}function S(){let w=r.newAttributes;for(let I=0,oe=w.length;I<oe;I++)w[I]=0}function v(w){m(w,0)}function m(w,I){let oe=r.newAttributes,$=r.enabledAttributes,ee=r.attributeDivisors;oe[w]=1,$[w]===0&&(i.enableVertexAttribArray(w),$[w]=1),ee[w]!==I&&(i.vertexAttribDivisor(w,I),ee[w]=I)}function L(){let w=r.newAttributes,I=r.enabledAttributes;for(let oe=0,$=I.length;oe<$;oe++)I[oe]!==w[oe]&&(i.disableVertexAttribArray(oe),I[oe]=0)}function A(w,I,oe,$,ee,he,G){G===!0?i.vertexAttribIPointer(w,I,oe,ee,he):i.vertexAttribPointer(w,I,oe,$,ee,he)}function E(w,I,oe,$){S();let ee=$.attributes,he=oe.getAttributes(),G=I.defaultAttributeValues;for(let we in he){let K=he[we];if(K.location>=0){let Le=ee[we];if(Le===void 0&&(we==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),we==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor)),Le!==void 0){let De=Le.normalized,rt=Le.itemSize,Bt=e.get(Le);if(Bt===void 0)continue;let rn=Bt.buffer,le=Bt.type,Ce=Bt.bytesPerElement,ft=le===i.INT||le===i.UNSIGNED_INT||Le.gpuType===hu;if(Le.isInterleavedBufferAttribute){let Me=Le.data,st=Me.stride,pt=Le.offset;if(Me.isInstancedInterleavedBuffer){for(let wt=0;wt<K.locationSize;wt++)m(K.location+wt,Me.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let wt=0;wt<K.locationSize;wt++)v(K.location+wt);i.bindBuffer(i.ARRAY_BUFFER,rn);for(let wt=0;wt<K.locationSize;wt++)A(K.location+wt,rt/K.locationSize,le,De,st*Ce,(pt+rt/K.locationSize*wt)*Ce,ft)}else{if(Le.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me,Le.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Me=0;Me<K.locationSize;Me++)v(K.location+Me);i.bindBuffer(i.ARRAY_BUFFER,rn);for(let Me=0;Me<K.locationSize;Me++)A(K.location+Me,rt/K.locationSize,le,De,rt*Ce,rt/K.locationSize*Me*Ce,ft)}}else if(G!==void 0){let De=G[we];if(De!==void 0)switch(De.length){case 2:i.vertexAttrib2fv(K.location,De);break;case 3:i.vertexAttrib3fv(K.location,De);break;case 4:i.vertexAttrib4fv(K.location,De);break;default:i.vertexAttrib1fv(K.location,De)}}}}L()}function B(){q();for(let w in n){let I=n[w];for(let oe in I){let $=I[oe];for(let ee in $)h($[ee].object),delete $[ee];delete I[oe]}delete n[w]}}function U(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let oe in I){let $=I[oe];for(let ee in $)h($[ee].object),delete $[ee];delete I[oe]}delete n[w.id]}function N(w){for(let I in n){let oe=n[I];if(oe[w.id]===void 0)continue;let $=oe[w.id];for(let ee in $)h($[ee].object),delete $[ee];delete oe[w.id]}}function q(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:S,enableAttribute:v,disableUnusedAttributes:L}}function ry(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let f=0;for(let x=0;x<p;x++)f+=h[x];t.update(f,n,1)}function l(u,h,p,d){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<u.length;x++)a(u[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,p);let x=0;for(let S=0;S<p;S++)x+=h[S]*d[S];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Ri&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let q=N===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==gs&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==qi&&!q)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:B,maxSamples:U}}function oy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let x=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!v)r?h(null):u();else{let L=r?0:n,A=L*4,E=m.clippingState||null;l.value=E,E=h(x,d,A,f);for(let B=0;B!==A;++B)E[B]=t[B];m.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,x){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=l.value,x!==!0||v===null){let m=f+S*4,L=d.matrixWorldInverse;o.getNormalMatrix(L),(v===null||v.length<m)&&(v=new Float32Array(m));for(let A=0,E=f;A!==S;++A,E+=4)a.copy(p[A]).applyMatrix4(L,o),a.normal.toArray(v,E),v[E+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function ly(i){let e=new WeakMap;function t(a,o){return o===lu?a.mapping=Vr:o===cu&&(a.mapping=Gr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===lu||o===cu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new wc(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Za=4,eg=[.125,.215,.35,.446,.526,.582],$r=20,dd=new Va,tg=new Ot,pd=null,md=0,gd=0,vd=!1,Kr=(1+Math.sqrt(5))/2,Xa=1/Kr,ng=[new z(-Kr,Xa,0),new z(Kr,Xa,0),new z(-Xa,0,Kr),new z(Xa,0,Kr),new z(0,Kr,-Xa),new z(0,Kr,Xa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Zu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=vd,e.scissorTest=!1,qu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:bi,format:Ri,colorSpace:Nr,depthBuffer:!1},s=ig(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ig(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(r)),this._blurMaterial=uy(r,e,t)}return s}_compileMaterial(e){let t=new ln(this._lodPlanes[0],e);this._renderer.compile(t,dd)}_sceneToCubeUV(e,t,n,s){let o=new di(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(tg),h.toneMapping=Bs,h.autoClear=!1;let f=new Or({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1}),x=new ln(new Ba,f),S=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,S=!0):(f.color.copy(tg),S=!0);for(let m=0;m<6;m++){let L=m%3;L===0?(o.up.set(0,l[m],0),o.lookAt(u[m],0,0)):L===1?(o.up.set(0,0,l[m]),o.lookAt(0,u[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,u[m]));let A=this._cubeSize;qu(s,L*A,m>2?A:0,A,A),h.setRenderTarget(s),S&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vr||e.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ln(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,dd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ng[(s-r-1)%ng.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new ln(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$r-1),S=r/x,v=isFinite(r)?1+Math.floor(h*S):$r;v>$r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${$r}`);let m=[],L=0;for(let N=0;N<$r;++N){let q=N/S,R=Math.exp(-q*q/2);m.push(R),N===0?L+=R:N<v&&(L+=2*R)}for(let N=0;N<m.length;N++)m[N]=m[N]/L;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=x,d.mipInt.value=A-n;let E=this._sizeLods[s],B=3*E*(s>A-Za?s-A+Za:0),U=4*(this._cubeSize-E);qu(t,B,U,3*E,2*E),l.setRenderTarget(t),l.render(p,dd)}};function cy(i){let e=[],t=[],n=[],s=i,r=i-Za+1+eg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Za?l=eg[a-i+Za-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,p=1+u,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,x=6,S=3,v=2,m=1,L=new Float32Array(S*x*f),A=new Float32Array(v*x*f),E=new Float32Array(m*x*f);for(let U=0;U<f;U++){let N=U%3*2/3-1,q=U>2?0:-1,R=[N,q,0,N+2/3,q,0,N+2/3,q+1,0,N,q,0,N+2/3,q+1,0,N,q+1,0];L.set(R,S*x*U),A.set(d,v*x*U);let w=[U,U,U,U,U,U];E.set(w,m*x*U)}let B=new _n;B.setAttribute("position",new St(L,S)),B.setAttribute("uv",new St(A,v)),B.setAttribute("faceIndex",new St(E,m)),e.push(B),s>Za&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ig(i,e,t){let n=new $n(i,e,t);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uy(i,e,t){let n=new Float32Array($r),s=new z(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function sg(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function rg(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function hy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===lu||l===cu,h=l===Vr||l===Gr;if(u||h){let p=e.get(o),d=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Zu(i)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Zu(i)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dy(i,e,t,n){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(p){let d=[],f=p.index,x=p.attributes.position,S=0;if(f!==null){let L=f.array;S=f.version;for(let A=0,E=L.length;A<E;A+=3){let B=L[A+0],U=L[A+1],N=L[A+2];d.push(B,U,U,N,N,B)}}else if(x!==void 0){let L=x.array;S=x.version;for(let A=0,E=L.length/3-1;A<E;A+=3){let B=A+0,U=A+1,N=A+2;d.push(B,U,U,N,N,B)}}else return;let v=new(od(d)?Bo:No)(d,1);v.version=S;let m=r.get(p);m&&e.remove(m),r.set(p,v)}function h(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function py(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*a,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let v=0;for(let m=0;m<x;m++)v+=f[m];t.update(v,n,1)}function p(d,f,x,S){if(x===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<d.length;m++)u(d[m]/a,f[m],S[m]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,S,0,x);let m=0;for(let L=0;L<x;L++)m+=f[L]*S[L];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gy(i,e,t){let n=new WeakMap,s=new dn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let R=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),S===!0&&(A=3);let E=o.attributes.position.count*A,B=1;E>e.maxTextureSize&&(B=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*B*4*p),N=new Fo(U,E,B,p);N.type=qi,N.needsUpdate=!0;let q=A*4;for(let w=0;w<p;w++){let I=v[w],oe=m[w],$=L[w],ee=E*B*4*w;for(let he=0;he<I.count;he++){let G=he*q;f===!0&&(s.fromBufferAttribute(I,he),U[ee+G+0]=s.x,U[ee+G+1]=s.y,U[ee+G+2]=s.z,U[ee+G+3]=0),x===!0&&(s.fromBufferAttribute(oe,he),U[ee+G+4]=s.x,U[ee+G+5]=s.y,U[ee+G+6]=s.z,U[ee+G+7]=0),S===!0&&(s.fromBufferAttribute($,he),U[ee+G+8]=s.x,U[ee+G+9]=s.y,U[ee+G+10]=s.z,U[ee+G+11]=$.itemSize===4?s.w:1)}}d={count:p,texture:N,size:new Ae(E,B)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var wg=new mi,ag=new Go(1,1),Eg=new Fo,Tg=new bc,Ag=new zo,og=[],lg=[],cg=new Float32Array(16),ug=new Float32Array(9),hg=new Float32Array(4);function Ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=og[s];if(r===void 0&&(r=new Float32Array(s),og[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ku(i,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qn(t,e))return;i.uniform2fv(this.addr,e),jn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qn(t,e))return;i.uniform3fv(this.addr,e),jn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qn(t,e))return;i.uniform4fv(this.addr,e),jn(t,e)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jn(t,e)}else{if(Qn(t,n))return;hg.set(n),i.uniformMatrix2fv(this.addr,!1,hg),jn(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jn(t,e)}else{if(Qn(t,n))return;ug.set(n),i.uniformMatrix3fv(this.addr,!1,ug),jn(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jn(t,e)}else{if(Qn(t,n))return;cg.set(n),i.uniformMatrix4fv(this.addr,!1,cg),jn(t,n)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qn(t,e))return;i.uniform2iv(this.addr,e),jn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qn(t,e))return;i.uniform3iv(this.addr,e),jn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qn(t,e))return;i.uniform4iv(this.addr,e),jn(t,e)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qn(t,e))return;i.uniform2uiv(this.addr,e),jn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qn(t,e))return;i.uniform3uiv(this.addr,e),jn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qn(t,e))return;i.uniform4uiv(this.addr,e),jn(t,e)}}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ag.compareFunction=rd,r=ag):r=wg,t.setTexture2D(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tg,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ag,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eg,s)}function By(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Oy(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=Ka(e,this.size,2);i.uniform2fv(this.addr,t)}function ky(i,e){let t=Ka(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Ka(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=Ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gy(i,e){let t=Ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function Zy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function $y(i,e){i.uniform2uiv(this.addr,e)}function Jy(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Qn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||wg,r[a])}function e1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Qn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tg,r[a])}function t1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Qn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ag,r[a])}function n1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Qn(n,r)||(i.uniform1iv(this.addr,r),jn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Eg,r[a])}function i1(i){switch(i){case 5126:return Oy;case 35664:return zy;case 35665:return ky;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Zy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return $y;case 36295:return Jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}var _d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i1(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function fg(i,e){i.seq.push(e),i.map[e.id]=e}function s1(i,e,t){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),a=xd.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){fg(t,u===void 0?new _d(o,i,e):new yd(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Md(o),fg(t,p)),t=p}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);s1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r1=37297,a1=0;function o1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pg=new Vt;function l1(i){sn._getMatrix(pg,sn.workingColorSpace,i);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+o1(i.getShaderSource(e),a)}else return s}function c1(i,e){let t=l1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u1(i,e){let t;switch(e){case iu:t="Linear";break;case su:t="Reinhard";break;case ru:t="Cineon";break;case au:t="ACESFilmic";break;case ou:t="AgX";break;case Ga:t="Neutral";break;case Lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xu=new z;function h1(){sn.getLuminanceCoefficients(Xu);let i=Xu.x.toFixed(4),e=Xu.y.toFixed(4),t=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function d1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hl(i){return i!==""}function gg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(m1,v1)}var g1=new Map;function v1(i,e){let t=Zt[e];if(t===void 0){let n=g1.get(e);if(n!==void 0)t=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bd(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(i){return i.replace(x1,_1)}function _1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _g(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function y1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ms&&(e="SHADOWMAP_TYPE_VSM"),e}function M1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vr:case Gr:e="ENVMAP_TYPE_CUBE";break;case sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function S1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zf:e="ENVMAP_BLENDING_MULTIPLY";break;case Pm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function w1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y1(t),u=M1(t),h=b1(t),p=S1(t),d=w1(t),f=f1(t),x=d1(r),S=s.createProgram(),v,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(hl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(hl).join(`
`),m.length>0&&(m+=`
`)):(v=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),m=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?Zt.tonemapping_pars_fragment:"",t.toneMapping!==Bs?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hl).join(`
`)),a=bd(a),a=gg(a,t),a=vg(a,t),o=bd(o),o=gg(o,t),o=vg(o,t),a=xg(a),o=xg(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=L+v+a,E=L+m+o,B=dg(s,s.VERTEX_SHADER,A),U=dg(s,s.FRAGMENT_SHADER,E);s.attachShader(S,B),s.attachShader(S,U),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function N(I){if(i.debug.checkShaderErrors){let oe=s.getProgramInfoLog(S).trim(),$=s.getShaderInfoLog(B).trim(),ee=s.getShaderInfoLog(U).trim(),he=!0,G=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,B,U);else{let we=mg(s,B,"vertex"),K=mg(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+oe+`
`+we+`
`+K)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):($===""||ee==="")&&(G=!1);G&&(I.diagnostics={runnable:he,programLog:oe,vertexShader:{log:$,prefix:v},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(B),s.deleteShader(U),q=new Ya(s,S),R=p1(s,S)}let q;this.getUniforms=function(){return q===void 0&&N(this),q};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,r1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=U,this}var T1=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function A1(i,e,t,n,s,r,a){let o=new Na,l=new Sd,u=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,w,I,oe,$){let ee=oe.fog,he=$.geometry,G=R.isMeshStandardMaterial?oe.environment:null,we=(R.isMeshStandardMaterial?t:e).get(R.envMap||G),K=we&&we.mapping===sl?we.image.height:null,Le=x[R.type];R.precision!==null&&(f=s.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let De=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,rt=De!==void 0?De.length:0,Bt=0;he.morphAttributes.position!==void 0&&(Bt=1),he.morphAttributes.normal!==void 0&&(Bt=2),he.morphAttributes.color!==void 0&&(Bt=3);let rn,le,Ce,ft;if(Le){let an=vs[Le];rn=an.vertexShader,le=an.fragmentShader}else rn=R.vertexShader,le=R.fragmentShader,l.update(R),Ce=l.getVertexShaderID(R),ft=l.getFragmentShaderID(R);let Me=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),pt=$.isInstancedMesh===!0,wt=$.isBatchedMesh===!0,At=!!R.map,de=!!R.matcap,be=!!we,C=!!R.aoMap,mt=!!R.lightMap,_e=!!R.bumpMap,Fe=!!R.normalMap,Re=!!R.displacementMap,Et=!!R.emissiveMap,qe=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,X=R.clearcoat>0,se=R.dispersion>0,ge=R.iridescence>0,ae=R.sheen>0,ut=R.transmission>0,Pe=M&&!!R.anisotropyMap,et=X&&!!R.clearcoatMap,Xt=X&&!!R.clearcoatNormalMap,xe=X&&!!R.clearcoatRoughnessMap,ze=ge&&!!R.iridescenceMap,Oe=ge&&!!R.iridescenceThicknessMap,Mt=ae&&!!R.sheenColorMap,$e=ae&&!!R.sheenRoughnessMap,Jt=!!R.specularMap,kt=!!R.specularColorMap,pn=!!R.specularIntensityMap,F=ut&&!!R.transmissionMap,ke=ut&&!!R.thicknessMap,te=!!R.gradientMap,ue=!!R.alphaMap,He=R.alphaTest>0,Ve=!!R.alphaHash,Ft=!!R.extensions,gn=Bs;R.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(gn=i.toneMapping);let zn={shaderID:Le,shaderType:R.type,shaderName:R.name,vertexShader:rn,fragmentShader:le,defines:R.defines,customVertexShaderID:Ce,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:wt,batchingColor:wt&&$._colorsTexture!==null,instancing:pt,instancingColor:pt&&$.instanceColor!==null,instancingMorph:pt&&$.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Nr,alphaToCoverage:!!R.alphaToCoverage,map:At,matcap:de,envMap:be,envMapMode:be&&we.mapping,envMapCubeUVHeight:K,aoMap:C,lightMap:mt,bumpMap:_e,normalMap:Fe,displacementMap:d&&Re,emissiveMap:Et,normalMapObjectSpace:Fe&&R.normalMapType===Bm,normalMapTangentSpace:Fe&&R.normalMapType===Nm,metalnessMap:qe,roughnessMap:T,anisotropy:M,anisotropyMap:Pe,clearcoat:X,clearcoatMap:et,clearcoatNormalMap:Xt,clearcoatRoughnessMap:xe,dispersion:se,iridescence:ge,iridescenceMap:ze,iridescenceThicknessMap:Oe,sheen:ae,sheenColorMap:Mt,sheenRoughnessMap:$e,specularMap:Jt,specularColorMap:kt,specularIntensityMap:pn,transmission:ut,transmissionMap:F,thicknessMap:ke,gradientMap:te,opaque:R.transparent===!1&&R.blending===Dr&&R.alphaToCoverage===!1,alphaMap:ue,alphaTest:He,alphaHash:Ve,combine:R.combine,mapUv:At&&S(R.map.channel),aoMapUv:C&&S(R.aoMap.channel),lightMapUv:mt&&S(R.lightMap.channel),bumpMapUv:_e&&S(R.bumpMap.channel),normalMapUv:Fe&&S(R.normalMap.channel),displacementMapUv:Re&&S(R.displacementMap.channel),emissiveMapUv:Et&&S(R.emissiveMap.channel),metalnessMapUv:qe&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:Pe&&S(R.anisotropyMap.channel),clearcoatMapUv:et&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:$e&&S(R.sheenRoughnessMap.channel),specularMapUv:Jt&&S(R.specularMap.channel),specularColorMapUv:kt&&S(R.specularColorMap.channel),specularIntensityMapUv:pn&&S(R.specularIntensityMap.channel),transmissionMapUv:F&&S(R.transmissionMap.channel),thicknessMapUv:ke&&S(R.thicknessMap.channel),alphaMapUv:ue&&S(R.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Fe||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!he.attributes.uv&&(At||ue),fog:!!ee,useFog:R.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:st,skinning:$.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gn,decodeVideoTexture:At&&R.map.isVideoTexture===!0&&sn.getTransfer(R.map.colorSpace)===un,decodeVideoTextureEmissive:Et&&R.emissiveMap.isVideoTexture===!0&&sn.getTransfer(R.emissiveMap.colorSpace)===un,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Jn,flipSided:R.side===oi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ft&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&R.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return zn.vertexUv1s=u.has(1),zn.vertexUv2s=u.has(2),zn.vertexUv3s=u.has(3),u.clear(),zn}function m(R){let w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(let I in R.defines)w.push(I),w.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(L(w,R),A(w,R),w.push(i.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function L(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function A(R,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),R.push(o.mask)}function E(R){let w=x[R.type],I;if(w){let oe=vs[w];I=zs.clone(oe.uniforms)}else I=R.uniforms;return I}function B(R,w){let I;for(let oe=0,$=h.length;oe<$;oe++){let ee=h[oe];if(ee.cacheKey===w){I=ee,++I.usedTimes;break}}return I===void 0&&(I=new E1(i,w,R,r),h.push(I)),I}function U(R){if(--R.usedTimes===0){let w=h.indexOf(R);h[w]=h[h.length-1],h.pop(),R.destroy()}}function N(R){l.remove(R)}function q(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:E,acquireProgram:B,releaseProgram:U,releaseShaderCache:N,programs:h,dispose:q}}function R1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function C1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,d,f,x,S,v){let m=i[e];return m===void 0?(m={id:p.id,object:p,geometry:d,material:f,groupOrder:x,renderOrder:p.renderOrder,z:S,group:v},i[e]=m):(m.id=p.id,m.object=p,m.geometry=d,m.material=f,m.groupOrder=x,m.renderOrder=p.renderOrder,m.z=S,m.group=v),e++,m}function o(p,d,f,x,S,v){let m=a(p,d,f,x,S,v);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(p,d,f,x,S,v){let m=a(p,d,f,x,S,v);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function u(p,d){t.length>1&&t.sort(p||C1),n.length>1&&n.sort(d||yg),s.length>1&&s.sort(d||yg)}function h(){for(let p=e,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function P1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mg,i.set(n,[a])):s>=r.length?(a=new Mg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ot};break;case"SpotLight":t={position:new z,direction:new z,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var D1=0;function U1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F1(i){let e=new I1,t=L1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new z);let s=new z,r=new An,a=new An;function o(u){let h=0,p=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,x=0,S=0,v=0,m=0,L=0,A=0,E=0,B=0,U=0,N=0;u.sort(U1);for(let R=0,w=u.length;R<w;R++){let I=u[R],oe=I.color,$=I.intensity,ee=I.distance,he=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=oe.r*$,p+=oe.g*$,d+=oe.b*$;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],$);N++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let we=I.shadow,K=t.get(I);K.shadowIntensity=we.intensity,K.shadowBias=we.bias,K.shadowNormalBias=we.normalBias,K.shadowRadius=we.radius,K.shadowMapSize=we.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=he,n.directionalShadowMatrix[f]=I.shadow.matrix,L++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(oe).multiplyScalar($),G.distance=ee,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[S]=G;let we=I.shadow;if(I.map&&(n.spotLightMap[B]=I.map,B++,we.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[S]=we.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=we.intensity,K.shadowBias=we.bias,K.shadowNormalBias=we.normalBias,K.shadowRadius=we.radius,K.shadowMapSize=we.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=he,E++}S++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(oe).multiplyScalar($),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=G,v++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let we=I.shadow,K=t.get(I);K.shadowIntensity=we.intensity,K.shadowBias=we.bias,K.shadowNormalBias=we.normalBias,K.shadowRadius=we.radius,K.shadowMapSize=we.mapSize,K.shadowCameraNear=we.camera.near,K.shadowCameraFar=we.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=he,n.pointShadowMatrix[x]=I.shadow.matrix,A++}n.point[x]=G,x++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar($),G.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[m]=G,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let q=n.hash;(q.directionalLength!==f||q.pointLength!==x||q.spotLength!==S||q.rectAreaLength!==v||q.hemiLength!==m||q.numDirectionalShadows!==L||q.numPointShadows!==A||q.numSpotShadows!==E||q.numSpotMaps!==B||q.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=v,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+B-U,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=N,q.directionalLength=f,q.pointLength=x,q.spotLength=S,q.rectAreaLength=v,q.hemiLength=m,q.numDirectionalShadows=L,q.numPointShadows=A,q.numSpotShadows=E,q.numSpotMaps=B,q.numLightProbes=N,n.version=D1++)}function l(u,h){let p=0,d=0,f=0,x=0,S=0,v=h.matrixWorldInverse;for(let m=0,L=u.length;m<L;m++){let A=u[m];if(A.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),p++}else if(A.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(A.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),d++}else if(A.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(v),S++}}}return{setup:o,setupView:l,state:n}}function bg(i){let e=new F1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function N1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bg(i),e.set(s,[o])):r>=a.length?(o=new bg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function z1(i,e,t){let n=new Ho,s=new Ae,r=new Ae,a=new dn,o=new Nc({depthPacking:Fm}),l=new Bc,u={},h=t.maxTextureSize,p={[ts]:oi,[oi]:ts,[Jn]:Jn},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:B1,fragmentShader:O1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new _n;x.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ln(x,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wf;let m=this.type;this.render=function(U,N,q){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||U.length===0)return;let R=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),oe=i.state;oe.setBlending(ns),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);let $=m!==ms&&this.type===ms,ee=m===ms&&this.type!==ms;for(let he=0,G=U.length;he<G;he++){let we=U[he],K=we.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",we,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Le=K.getFrameExtents();if(s.multiply(Le),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Le.x),s.x=r.x*Le.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Le.y),s.y=r.y*Le.y,K.mapSize.y=r.y)),K.map===null||$===!0||ee===!0){let rt=this.type!==ms?{minFilter:pi,magFilter:pi}:{};K.map!==null&&K.map.dispose(),K.map=new $n(s.x,s.y,rt),K.map.texture.name=we.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let De=K.getViewportCount();for(let rt=0;rt<De;rt++){let Bt=K.getViewport(rt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),oe.viewport(a),K.updateMatrices(we,rt),n=K.getFrustum(),E(N,q,K.camera,we,this.type)}K.isPointLightShadow!==!0&&this.type===ms&&L(K,q),K.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(R,w,I)};function L(U,N){let q=e.update(S);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(N,null,q,d,S,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(N,null,q,f,S,null)}function A(U,N,q,R){let w=null,I=q.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)w=I;else if(w=q.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let oe=w.uuid,$=N.uuid,ee=u[oe];ee===void 0&&(ee={},u[oe]=ee);let he=ee[$];he===void 0&&(he=w.clone(),ee[$]=he,N.addEventListener("dispose",B)),w=he}if(w.visible=N.visible,w.wireframe=N.wireframe,R===ms?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:p[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let oe=i.properties.get(w);oe.light=q}return w}function E(U,N,q,R,w){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===ms)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,U.matrixWorld);let $=e.update(U),ee=U.material;if(Array.isArray(ee)){let he=$.groups;for(let G=0,we=he.length;G<we;G++){let K=he[G],Le=ee[K.materialIndex];if(Le&&Le.visible){let De=A(U,Le,R,w);U.onBeforeShadow(i,U,N,q,$,De,K),i.renderBufferDirect(q,null,$,De,U,K),U.onAfterShadow(i,U,N,q,$,De,K)}}}else if(ee.visible){let he=A(U,ee,R,w);U.onBeforeShadow(i,U,N,q,$,he,null),i.renderBufferDirect(q,null,$,he,U,null),U.onAfterShadow(i,U,N,q,$,he,null)}}let oe=U.children;for(let $=0,ee=oe.length;$<ee;$++)E(oe[$],N,q,R,w)}function B(U){U.target.removeEventListener("dispose",B);for(let q in u){let R=u[q],w=U.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}var k1={[$c]:Jc,[Qc]:tu,[jc]:nu,[Ur]:eu,[Jc]:$c,[tu]:Qc,[nu]:jc,[eu]:Ur};function H1(i,e){function t(){let F=!1,ke=new dn,te=null,ue=new dn(0,0,0,0);return{setMask:function(He){te!==He&&!F&&(i.colorMask(He,He,He,He),te=He)},setLocked:function(He){F=He},setClear:function(He,Ve,Ft,gn,zn){zn===!0&&(He*=gn,Ve*=gn,Ft*=gn),ke.set(He,Ve,Ft,gn),ue.equals(ke)===!1&&(i.clearColor(He,Ve,Ft,gn),ue.copy(ke))},reset:function(){F=!1,te=null,ue.set(-1,0,0,0)}}}function n(){let F=!1,ke=!1,te=null,ue=null,He=null;return{setReversed:function(Ve){if(ke!==Ve){let Ft=e.get("EXT_clip_control");ke?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let gn=He;He=null,this.setClear(gn)}ke=Ve},getReversed:function(){return ke},setTest:function(Ve){Ve?Me(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Ve){te!==Ve&&!F&&(i.depthMask(Ve),te=Ve)},setFunc:function(Ve){if(ke&&(Ve=k1[Ve]),ue!==Ve){switch(Ve){case $c:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case eu:i.depthFunc(i.GEQUAL);break;case tu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ve}},setLocked:function(Ve){F=Ve},setClear:function(Ve){He!==Ve&&(ke&&(Ve=1-Ve),i.clearDepth(Ve),He=Ve)},reset:function(){F=!1,te=null,ue=null,He=null,ke=!1}}}function s(){let F=!1,ke=null,te=null,ue=null,He=null,Ve=null,Ft=null,gn=null,zn=null;return{setTest:function(an){F||(an?Me(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(an){ke!==an&&!F&&(i.stencilMask(an),ke=an)},setFunc:function(an,vi,Ci){(te!==an||ue!==vi||He!==Ci)&&(i.stencilFunc(an,vi,Ci),te=an,ue=vi,He=Ci)},setOp:function(an,vi,Ci){(Ve!==an||Ft!==vi||gn!==Ci)&&(i.stencilOp(an,vi,Ci),Ve=an,Ft=vi,gn=Ci)},setLocked:function(an){F=an},setClear:function(an){zn!==an&&(i.clearStencil(an),zn=an)},reset:function(){F=!1,ke=null,te=null,ue=null,He=null,Ve=null,Ft=null,gn=null,zn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},p={},d=new WeakMap,f=[],x=null,S=!1,v=null,m=null,L=null,A=null,E=null,B=null,U=null,N=new Ot(0,0,0),q=0,R=!1,w=null,I=null,oe=null,$=null,ee=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,we=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(we=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=we>=1):K.indexOf("OpenGL ES")!==-1&&(we=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=we>=2);let Le=null,De={},rt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),rn=new dn().fromArray(rt),le=new dn().fromArray(Bt);function Ce(F,ke,te,ue){let He=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(F,Ve),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<te;Ft++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ke,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(ke+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ve}let ft={};ft[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ur),_e(!1),Fe(Gf),Me(i.CULL_FACE),C(ns);function Me(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function st(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function pt(F,ke){return p[F]!==ke?(i.bindFramebuffer(F,ke),p[F]=ke,F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ke),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ke),!0):!1}function wt(F,ke){let te=f,ue=!1;if(F){te=d.get(ke),te===void 0&&(te=[],d.set(ke,te));let He=F.textures;if(te.length!==He.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,Ft=He.length;Ve<Ft;Ve++)te[Ve]=i.COLOR_ATTACHMENT0+Ve;te.length=He.length,ue=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ue=!0);ue&&i.drawBuffers(te)}function At(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let de={[lr]:i.FUNC_ADD,[pm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};de[gm]=i.MIN,de[vm]=i.MAX;let be={[xm]:i.ZERO,[Kc]:i.ONE,[_m]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Sm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[Tm]:i.CONSTANT_COLOR,[Am]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Cm]:i.ONE_MINUS_CONSTANT_ALPHA};function C(F,ke,te,ue,He,Ve,Ft,gn,zn,an){if(F===ns){S===!0&&(st(i.BLEND),S=!1);return}if(S===!1&&(Me(i.BLEND),S=!0),F!==Yc){if(F!==v||an!==R){if((m!==lr||E!==lr)&&(i.blendEquation(i.FUNC_ADD),m=lr,E=lr),an)switch(F){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.ONE,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}L=null,A=null,B=null,U=null,N.set(0,0,0),q=0,v=F,R=an}return}He=He||ke,Ve=Ve||te,Ft=Ft||ue,(ke!==m||He!==E)&&(i.blendEquationSeparate(de[ke],de[He]),m=ke,E=He),(te!==L||ue!==A||Ve!==B||Ft!==U)&&(i.blendFuncSeparate(be[te],be[ue],be[Ve],be[Ft]),L=te,A=ue,B=Ve,U=Ft),(gn.equals(N)===!1||zn!==q)&&(i.blendColor(gn.r,gn.g,gn.b,zn),N.copy(gn),q=zn),v=F,R=!1}function mt(F,ke){F.side===Jn?st(i.CULL_FACE):Me(i.CULL_FACE);let te=F.side===oi;ke&&(te=!te),_e(te),F.blending===Dr&&F.transparent===!1?C(ns):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ue=F.stencilWrite;o.setTest(ue),ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Et(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Fe(F){F!==hm?(Me(i.CULL_FACE),F!==I&&(F===Gf?i.cullFace(i.BACK):F===fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),I=F}function Re(F){F!==oe&&(G&&i.lineWidth(F),oe=F)}function Et(F,ke,te){F?(Me(i.POLYGON_OFFSET_FILL),($!==ke||ee!==te)&&(i.polygonOffset(ke,te),$=ke,ee=te)):st(i.POLYGON_OFFSET_FILL)}function qe(F){F?Me(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+he-1),Le!==F&&(i.activeTexture(F),Le=F)}function M(F,ke,te){te===void 0&&(Le===null?te=i.TEXTURE0+he-1:te=Le);let ue=De[te];ue===void 0&&(ue={type:void 0,texture:void 0},De[te]=ue),(ue.type!==F||ue.texture!==ke)&&(Le!==te&&(i.activeTexture(te),Le=te),i.bindTexture(F,ke||ft[F]),ue.type=F,ue.texture=ke)}function X(){let F=De[Le];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(F){rn.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),rn.copy(F))}function $e(F){le.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function Jt(F,ke){let te=u.get(ke);te===void 0&&(te=new WeakMap,u.set(ke,te));let ue=te.get(F);ue===void 0&&(ue=i.getUniformBlockIndex(ke,F.name),te.set(F,ue))}function kt(F,ke){let ue=u.get(ke).get(F);l.get(ke)!==ue&&(i.uniformBlockBinding(ke,ue,F.__bindingPointIndex),l.set(ke,ue))}function pn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Le=null,De={},p={},d=new WeakMap,f=[],x=null,S=!1,v=null,m=null,L=null,A=null,E=null,B=null,U=null,N=new Ot(0,0,0),q=0,R=!1,w=null,I=null,oe=null,$=null,ee=null,rn.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:st,bindFramebuffer:pt,drawBuffers:wt,useProgram:At,setBlending:C,setMaterial:mt,setFlipSided:_e,setCullFace:Fe,setLineWidth:Re,setPolygonOffset:Et,setScissorTest:qe,activeTexture:T,bindTexture:M,unbindTexture:X,compressedTexImage2D:se,compressedTexImage3D:ge,texImage2D:ze,texImage3D:Oe,updateUBOMapping:Jt,uniformBlockBinding:kt,texStorage2D:Xt,texStorage3D:xe,texSubImage2D:ae,texSubImage3D:ut,compressedTexSubImage2D:Pe,compressedTexSubImage3D:et,scissor:Mt,viewport:$e,reset:pn}}function V1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ae,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,M){return f?new OffscreenCanvas(T,M):Fa("canvas")}function S(T,M,X){let se=1,ge=qe(T);if((ge.width>X||ge.height>X)&&(se=X/Math.max(ge.width,ge.height)),se<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ae=Math.floor(se*ge.width),ut=Math.floor(se*ge.height);p===void 0&&(p=x(ae,ut));let Pe=M?x(ae,ut):p;return Pe.width=ae,Pe.height=ut,Pe.getContext("2d").drawImage(T,0,0,ae,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ae+"x"+ut+")."),Pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),T;return T}function v(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function L(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,X,se,ge=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae=M;if(M===i.RED&&(X===i.FLOAT&&(ae=i.R32F),X===i.HALF_FLOAT&&(ae=i.R16F),X===i.UNSIGNED_BYTE&&(ae=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.R8UI),X===i.UNSIGNED_SHORT&&(ae=i.R16UI),X===i.UNSIGNED_INT&&(ae=i.R32UI),X===i.BYTE&&(ae=i.R8I),X===i.SHORT&&(ae=i.R16I),X===i.INT&&(ae=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ae=i.RG32F),X===i.HALF_FLOAT&&(ae=i.RG16F),X===i.UNSIGNED_BYTE&&(ae=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RG8UI),X===i.UNSIGNED_SHORT&&(ae=i.RG16UI),X===i.UNSIGNED_INT&&(ae=i.RG32UI),X===i.BYTE&&(ae=i.RG8I),X===i.SHORT&&(ae=i.RG16I),X===i.INT&&(ae=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),X===i.UNSIGNED_INT&&(ae=i.RGB32UI),X===i.BYTE&&(ae=i.RGB8I),X===i.SHORT&&(ae=i.RGB16I),X===i.INT&&(ae=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),X===i.UNSIGNED_INT&&(ae=i.RGBA32UI),X===i.BYTE&&(ae=i.RGBA8I),X===i.SHORT&&(ae=i.RGBA16I),X===i.INT&&(ae=i.RGBA32I)),M===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),M===i.RGBA){let ut=ge?Lo:sn.getTransfer(se);X===i.FLOAT&&(ae=i.RGBA32F),X===i.HALF_FLOAT&&(ae=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ae=ut===un?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function E(T,M){let X;return T?M===null||M===gr||M===Wr?X=i.DEPTH24_STENCIL8:M===qi?X=i.DEPTH32F_STENCIL8:M===Wa&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gr||M===Wr?X=i.DEPTH_COMPONENT24:M===qi?X=i.DEPTH_COMPONENT32F:M===Wa&&(X=i.DEPTH_COMPONENT16),X}function B(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==pi&&T.minFilter!==Ni?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function U(T){let M=T.target;M.removeEventListener("dispose",U),q(M),M.isVideoTexture&&h.delete(M)}function N(T){let M=T.target;M.removeEventListener("dispose",N),w(M)}function q(T){let M=n.get(T);if(M.__webglInit===void 0)return;let X=T.source,se=d.get(X);if(se){let ge=se[M.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&R(T),Object.keys(se).length===0&&d.delete(X)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let X=T.source,se=d.get(X);delete se[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ge=0;ge<M.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)i.deleteFramebuffer(M.__webglFramebuffer[se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=T.textures;for(let se=0,ge=X.length;se<ge;se++){let ae=n.get(X[se]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(X[se])}n.remove(T)}let I=0;function oe(){I=0}function $(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function ee(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function he(T,M){let X=n.get(T);if(T.isVideoTexture&&Re(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let se=T.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,T,M);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function G(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){le(X,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function we(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){le(X,T,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function K(T,M){let X=n.get(T);if(T.version>0&&X.__version!==T.version){Ce(X,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Le={[gc]:i.REPEAT,[or]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},De={[pi]:i.NEAREST,[Dm]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[Ni]:i.LINEAR,[uu]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},rt={[Om]:i.NEVER,[Wm]:i.ALWAYS,[zm]:i.LESS,[rd]:i.LEQUAL,[km]:i.EQUAL,[Gm]:i.GEQUAL,[Hm]:i.GREATER,[Vm]:i.NOTEQUAL};function Bt(T,M){if(M.type===qi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ni||M.magFilter===uu||M.magFilter===rl||M.magFilter===mr||M.minFilter===Ni||M.minFilter===uu||M.minFilter===rl||M.minFilter===mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Le[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Le[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Le[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,De[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,De[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pi||M.minFilter!==rl&&M.minFilter!==mr||M.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function rn(T,M){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",U));let se=M.source,ge=d.get(se);ge===void 0&&(ge={},d.set(se,ge));let ae=ee(M);if(ae!==T.__cacheKey){ge[ae]===void 0&&(ge[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ge[ae].usedTimes++;let ut=ge[T.__cacheKey];ut!==void 0&&(ge[T.__cacheKey].usedTimes--,ut.usedTimes===0&&R(M)),T.__cacheKey=ae,T.__webglTexture=ge[ae].texture}return X}function le(T,M,X){let se=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=i.TEXTURE_3D);let ge=rn(T,M),ae=M.source;t.bindTexture(se,T.__webglTexture,i.TEXTURE0+X);let ut=n.get(ae);if(ae.version!==ut.__version||ge===!0){t.activeTexture(i.TEXTURE0+X);let Pe=sn.getPrimaries(sn.workingColorSpace),et=M.colorSpace===Os?null:sn.getPrimaries(M.colorSpace),Xt=M.colorSpace===Os||Pe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let xe=S(M.image,!1,s.maxTextureSize);xe=Et(M,xe);let ze=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),Mt=A(M.internalFormat,ze,Oe,M.colorSpace,M.isVideoTexture);Bt(se,M);let $e,Jt=M.mipmaps,kt=M.isVideoTexture!==!0,pn=ut.__version===void 0||ge===!0,F=ae.dataReady,ke=B(M,xe);if(M.isDepthTexture)Mt=E(M.format===Fr,M.type),pn&&(kt?t.texStorage2D(i.TEXTURE_2D,1,Mt,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Mt,xe.width,xe.height,0,ze,Oe,null));else if(M.isDataTexture)if(Jt.length>0){kt&&pn&&t.texStorage2D(i.TEXTURE_2D,ke,Mt,Jt[0].width,Jt[0].height);for(let te=0,ue=Jt.length;te<ue;te++)$e=Jt[te],kt?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,$e.width,$e.height,ze,Oe,$e.data):t.texImage2D(i.TEXTURE_2D,te,Mt,$e.width,$e.height,0,ze,Oe,$e.data);M.generateMipmaps=!1}else kt?(pn&&t.texStorage2D(i.TEXTURE_2D,ke,Mt,xe.width,xe.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,ze,Oe,xe.data)):t.texImage2D(i.TEXTURE_2D,0,Mt,xe.width,xe.height,0,ze,Oe,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){kt&&pn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Mt,Jt[0].width,Jt[0].height,xe.depth);for(let te=0,ue=Jt.length;te<ue;te++)if($e=Jt[te],M.format!==Ri)if(ze!==null)if(kt){if(F)if(M.layerUpdates.size>0){let He=fd($e.width,$e.height,M.format,M.type);for(let Ve of M.layerUpdates){let Ft=$e.data.subarray(Ve*He/$e.data.BYTES_PER_ELEMENT,(Ve+1)*He/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ve,$e.width,$e.height,1,ze,Ft)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,$e.width,$e.height,xe.depth,ze,$e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Mt,$e.width,$e.height,xe.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,$e.width,$e.height,xe.depth,ze,Oe,$e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Mt,$e.width,$e.height,xe.depth,0,ze,Oe,$e.data)}else{kt&&pn&&t.texStorage2D(i.TEXTURE_2D,ke,Mt,Jt[0].width,Jt[0].height);for(let te=0,ue=Jt.length;te<ue;te++)$e=Jt[te],M.format!==Ri?ze!==null?kt?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,$e.width,$e.height,ze,$e.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Mt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,$e.width,$e.height,ze,Oe,$e.data):t.texImage2D(i.TEXTURE_2D,te,Mt,$e.width,$e.height,0,ze,Oe,$e.data)}else if(M.isDataArrayTexture)if(kt){if(pn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Mt,xe.width,xe.height,xe.depth),F)if(M.layerUpdates.size>0){let te=fd(xe.width,xe.height,M.format,M.type);for(let ue of M.layerUpdates){let He=xe.data.subarray(ue*te/xe.data.BYTES_PER_ELEMENT,(ue+1)*te/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,ze,Oe,He)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,ze,Oe,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,xe.width,xe.height,xe.depth,0,ze,Oe,xe.data);else if(M.isData3DTexture)kt?(pn&&t.texStorage3D(i.TEXTURE_3D,ke,Mt,xe.width,xe.height,xe.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,ze,Oe,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Mt,xe.width,xe.height,xe.depth,0,ze,Oe,xe.data);else if(M.isFramebufferTexture){if(pn)if(kt)t.texStorage2D(i.TEXTURE_2D,ke,Mt,xe.width,xe.height);else{let te=xe.width,ue=xe.height;for(let He=0;He<ke;He++)t.texImage2D(i.TEXTURE_2D,He,Mt,te,ue,0,ze,Oe,null),te>>=1,ue>>=1}}else if(Jt.length>0){if(kt&&pn){let te=qe(Jt[0]);t.texStorage2D(i.TEXTURE_2D,ke,Mt,te.width,te.height)}for(let te=0,ue=Jt.length;te<ue;te++)$e=Jt[te],kt?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ze,Oe,$e):t.texImage2D(i.TEXTURE_2D,te,Mt,ze,Oe,$e);M.generateMipmaps=!1}else if(kt){if(pn){let te=qe(xe);t.texStorage2D(i.TEXTURE_2D,ke,Mt,te.width,te.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,Oe,xe)}else t.texImage2D(i.TEXTURE_2D,0,Mt,ze,Oe,xe);v(M)&&m(se),ut.__version=ae.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ce(T,M,X){if(M.image.length!==6)return;let se=rn(T,M),ge=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let ae=n.get(ge);if(ge.version!==ae.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let ut=sn.getPrimaries(sn.workingColorSpace),Pe=M.colorSpace===Os?null:sn.getPrimaries(M.colorSpace),et=M.colorSpace===Os||ut===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,ze=[];for(let ue=0;ue<6;ue++)!Xt&&!xe?ze[ue]=S(M.image[ue],!0,s.maxCubemapSize):ze[ue]=xe?M.image[ue].image:M.image[ue],ze[ue]=Et(M,ze[ue]);let Oe=ze[0],Mt=r.convert(M.format,M.colorSpace),$e=r.convert(M.type),Jt=A(M.internalFormat,Mt,$e,M.colorSpace),kt=M.isVideoTexture!==!0,pn=ae.__version===void 0||se===!0,F=ge.dataReady,ke=B(M,Oe);Bt(i.TEXTURE_CUBE_MAP,M);let te;if(Xt){kt&&pn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Jt,Oe.width,Oe.height);for(let ue=0;ue<6;ue++){te=ze[ue].mipmaps;for(let He=0;He<te.length;He++){let Ve=te[He];M.format!==Ri?Mt!==null?kt?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Ve.width,Ve.height,Mt,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Jt,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Ve.width,Ve.height,Mt,$e,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Jt,Ve.width,Ve.height,0,Mt,$e,Ve.data)}}}else{if(te=M.mipmaps,kt&&pn){te.length>0&&ke++;let ue=qe(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Jt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){kt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze[ue].width,ze[ue].height,Mt,$e,ze[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Jt,ze[ue].width,ze[ue].height,0,Mt,$e,ze[ue].data);for(let He=0;He<te.length;He++){let Ft=te[He].image[ue].image;kt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Ft.width,Ft.height,Mt,$e,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Jt,Ft.width,Ft.height,0,Mt,$e,Ft.data)}}else{kt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Mt,$e,ze[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Jt,Mt,$e,ze[ue]);for(let He=0;He<te.length;He++){let Ve=te[He];kt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Mt,$e,Ve.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Jt,Mt,$e,Ve.image[ue])}}}v(M)&&m(i.TEXTURE_CUBE_MAP),ae.__version=ge.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ft(T,M,X,se,ge,ae){let ut=r.convert(X.format,X.colorSpace),Pe=r.convert(X.type),et=A(X.internalFormat,ut,Pe,X.colorSpace),Xt=n.get(M),xe=n.get(X);if(xe.__renderTarget=M,!Xt.__hasExternalTextures){let ze=Math.max(1,M.width>>ae),Oe=Math.max(1,M.height>>ae);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ae,et,ze,Oe,M.depth,0,ut,Pe,null):t.texImage2D(ge,ae,et,ze,Oe,0,ut,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ge,xe.__webglTexture,0,_e(M)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ge,xe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(T,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let se=M.depthTexture,ge=se&&se.isDepthTexture?se.type:null,ae=E(M.stencilBuffer,ge),ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=_e(M);Fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ae,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,T)}else{let se=M.textures;for(let ge=0;ge<se.length;ge++){let ae=se[ge],ut=r.convert(ae.format,ae.colorSpace),Pe=r.convert(ae.type),et=A(ae.internalFormat,ut,Pe,ae.colorSpace),Xt=_e(M);X&&Fe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,et,M.width,M.height):Fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),he(M.depthTexture,0);let ge=se.__webglTexture,ae=_e(M);if(M.depthTexture.format===Lr)Fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(M.depthTexture.format===Fr)Fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function pt(T){let M=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let se=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ge=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ge)};se.addEventListener("dispose",ge),M.__depthDisposeCallback=ge}M.__boundDepthTexture=se}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");st(M.__webglFramebuffer,T)}else if(X){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=i.createRenderbuffer(),Me(M.__webglDepthbuffer[se],T,!1);else{let ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Me(M.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(T,M,X){let se=n.get(T);M!==void 0&&ft(se.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&pt(T)}function At(T){let M=T.texture,X=n.get(T),se=n.get(M);T.addEventListener("dispose",N);let ge=T.textures,ae=T.isWebGLCubeRenderTarget===!0,ut=ge.length>1;if(ut||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=M.version,a.memory.textures++),ae){X.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[Pe]=[];for(let et=0;et<M.mipmaps.length;et++)X.__webglFramebuffer[Pe][et]=i.createFramebuffer()}else X.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)X.__webglFramebuffer[Pe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Pe=0,et=ge.length;Pe<et;Pe++){let Xt=n.get(ge[Pe]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Fe(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Pe=0;Pe<ge.length;Pe++){let et=ge[Pe];X.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Pe]);let Xt=r.convert(et.format,et.colorSpace),xe=r.convert(et.type),ze=A(et.internalFormat,Xt,xe,et.colorSpace,T.isXRRenderTarget===!0),Oe=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ze,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,X.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,M);for(let Pe=0;Pe<6;Pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ft(X.__webglFramebuffer[Pe][et],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et);else ft(X.__webglFramebuffer[Pe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);v(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ut){for(let Pe=0,et=ge.length;Pe<et;Pe++){let Xt=ge[Pe],xe=n.get(Xt);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),Bt(i.TEXTURE_2D,Xt),ft(X.__webglFramebuffer,T,Xt,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),v(Xt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Pe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,se.__webglTexture),Bt(Pe,M),M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ft(X.__webglFramebuffer[et],T,M,i.COLOR_ATTACHMENT0,Pe,et);else ft(X.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Pe,0);v(M)&&m(Pe),t.unbindTexture()}T.depthBuffer&&pt(T)}function de(T){let M=T.textures;for(let X=0,se=M.length;X<se;X++){let ge=M[X];if(v(ge)){let ae=L(T),ut=n.get(ge).__webglTexture;t.bindTexture(ae,ut),m(ae),t.unbindTexture()}}}let be=[],C=[];function mt(T){if(T.samples>0){if(Fe(T)===!1){let M=T.textures,X=T.width,se=T.height,ge=i.COLOR_BUFFER_BIT,ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(T),Pe=M.length>1;if(Pe)for(let et=0;et<M.length;et++)t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let et=0;et<M.length;et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[et]);let Xt=n.get(M[et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,X,se,0,0,X,se,ge,i.NEAREST),l===!0&&(be.length=0,C.length=0,be.push(i.COLOR_ATTACHMENT0+et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push(ae),C.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let et=0;et<M.length;et++){t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,ut.__webglColorRenderbuffer[et]);let Xt=n.get(M[et]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,Xt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function Fe(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Et(T,M){let X=T.colorSpace,se=T.format,ge=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==Nr&&X!==Os&&(sn.getTransfer(X)===un?(se!==Ri||ge!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=$,this.resetTextureUnits=oe,this.setTexture2D=he,this.setTexture2DArray=G,this.setTexture3D=we,this.setTextureCube=K,this.rebindTextures=wt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Fe}function G1(i,e){function t(n,s=Os){let r,a=sn.getTransfer(s);if(n===gs)return i.UNSIGNED_BYTE;if(n===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.BYTE;if(n===$f)return i.SHORT;if(n===Wa)return i.UNSIGNED_SHORT;if(n===hu)return i.INT;if(n===gr)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Qf)return i.ALPHA;if(n===jf)return i.RGB;if(n===Ri)return i.RGBA;if(n===ed)return i.LUMINANCE;if(n===td)return i.LUMINANCE_ALPHA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===nd)return i.RED;if(n===pu)return i.RED_INTEGER;if(n===id)return i.RG;if(n===mu)return i.RG_INTEGER;if(n===gu)return i.RGBA_INTEGER;if(n===al||n===ol||n===ll||n===cl)if(a===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===xu||n===_u||n===yu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_u)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mu||n===bu||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mu||n===bu)return a===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Su)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wu||n===Eu||n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Uu||n===Fu||n===Nu||n===Bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ru)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Iu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===Ou||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===ku||n===Hu||n===Vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W1={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),m=this._getHandJoint(u,S);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,x=.005;u.inputState.pinching&&d>f+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:q1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends Us{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,f=null,x=null,S=new Ed,v=t.getContextAttributes(),m=null,L=null,A=[],E=[],B=new Ae,U=null,N=new di;N.viewport=new dn;let q=new di;q.viewport=new dn;let R=[N,q],w=new Zc,I=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Ce=A[le];return Ce===void 0&&(Ce=new fl,A[le]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(le){let Ce=A[le];return Ce===void 0&&(Ce=new fl,A[le]=Ce),Ce.getGripSpace()},this.getHand=function(le){let Ce=A[le];return Ce===void 0&&(Ce=new fl,A[le]=Ce),Ce.getHandSpace()};function $(le){let Ce=E.indexOf(le.inputSource);if(Ce===-1)return;let ft=A[Ce];ft!==void 0&&(ft.update(le.inputSource,le.frame,u||a),ft.dispatchEvent({type:le.type,data:le.inputSource}))}function ee(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",he);for(let le=0;le<A.length;le++){let Ce=E[le];Ce!==null&&(E[le]=null,A[le].disconnect(Ce))}I=null,oe=null,S.reset(),e.setRenderTarget(m),f=null,d=null,p=null,s=null,L=null,rn.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",he),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),L=new $n(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:gs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Ce=null,ft=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?Fr:Lr,ft=v.stencil?Wr:gr);let st={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};p=new XRWebGLBinding(s,t),d=p.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),L=new $n(d.textureWidth,d.textureHeight,{format:Ri,type:gs,depthTexture:new Go(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),rn.setContext(s),rn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function he(le){for(let Ce=0;Ce<le.removed.length;Ce++){let ft=le.removed[Ce],Me=E.indexOf(ft);Me>=0&&(E[Me]=null,A[Me].disconnect(ft))}for(let Ce=0;Ce<le.added.length;Ce++){let ft=le.added[Ce],Me=E.indexOf(ft);if(Me===-1){for(let pt=0;pt<A.length;pt++)if(pt>=E.length){E.push(ft),Me=pt;break}else if(E[pt]===null){E[pt]=ft,Me=pt;break}if(Me===-1)break}let st=A[Me];st&&st.connect(ft)}}let G=new z,we=new z;function K(le,Ce,ft){G.setFromMatrixPosition(Ce.matrixWorld),we.setFromMatrixPosition(ft.matrixWorld);let Me=G.distanceTo(we),st=Ce.projectionMatrix.elements,pt=ft.projectionMatrix.elements,wt=st[14]/(st[10]-1),At=st[14]/(st[10]+1),de=(st[9]+1)/st[5],be=(st[9]-1)/st[5],C=(st[8]-1)/st[0],mt=(pt[8]+1)/pt[0],_e=wt*C,Fe=wt*mt,Re=Me/(-C+mt),Et=Re*-C;if(Ce.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Et),le.translateZ(Re),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),st[10]===-1)le.projectionMatrix.copy(Ce.projectionMatrix),le.projectionMatrixInverse.copy(Ce.projectionMatrixInverse);else{let qe=wt+Re,T=At+Re,M=_e-Et,X=Fe+(Me-Et),se=de*At/T*qe,ge=be*At/T*qe;le.projectionMatrix.makePerspective(M,X,se,ge,qe,T),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Le(le,Ce){Ce===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Ce.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Ce=le.near,ft=le.far;S.texture!==null&&(S.depthNear>0&&(Ce=S.depthNear),S.depthFar>0&&(ft=S.depthFar)),w.near=q.near=N.near=Ce,w.far=q.far=N.far=ft,(I!==w.near||oe!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,oe=w.far),N.layers.mask=le.layers.mask|2,q.layers.mask=le.layers.mask|4,w.layers.mask=N.layers.mask|q.layers.mask;let Me=le.parent,st=w.cameras;Le(w,Me);for(let pt=0;pt<st.length;pt++)Le(st[pt],Me);st.length===2?K(w,N,q):w.projectionMatrix.copy(N.projectionMatrix),De(le,w,Me)};function De(le,Ce,ft){ft===null?le.matrix.copy(Ce.matrixWorld):(le.matrix.copy(ft.matrixWorld),le.matrix.invert(),le.matrix.multiply(Ce.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Ce.projectionMatrix),le.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=_c*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(le){l=le,d!==null&&(d.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let rt=null;function Bt(le,Ce){if(h=Ce.getViewerPose(u||a),x=Ce,h!==null){let ft=h.views;f!==null&&(e.setRenderTargetFramebuffer(L,f.framebuffer),e.setRenderTarget(L));let Me=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,Me=!0);for(let pt=0;pt<ft.length;pt++){let wt=ft[pt],At=null;if(f!==null)At=f.getViewport(wt);else{let be=p.getViewSubImage(d,wt);At=be.viewport,pt===0&&(e.setRenderTargetTextures(L,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(L))}let de=R[pt];de===void 0&&(de=new di,de.layers.enable(pt),de.viewport=new dn,R[pt]=de),de.matrix.fromArray(wt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(wt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(At.x,At.y,At.width,At.height),pt===0&&(w.matrix.copy(de.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Me===!0&&w.cameras.push(de)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let pt=p.getDepthInformation(ft[0]);pt&&pt.isValid&&pt.texture&&S.init(e,pt,s.renderState)}}for(let ft=0;ft<A.length;ft++){let Me=E[ft],st=A[ft];Me!==null&&st!==void 0&&st.update(Me,Ce,u||a)}rt&&rt(le,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),x=null}let rn=new Sg;rn.setAnimationLoop(Bt),this.setAnimationLoop=function(le){rt=le},this.dispose=function(){}}},Yr=new Gi,Z1=new An;function Y1(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,ld(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,L,A,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),p(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&f(v,m,E)):m.isMeshMatcapMaterial?(r(v,m),x(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),S(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,L,A):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===oi&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===oi&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let L=e.get(m),A=L.envMap,E=L.envMapRotation;A&&(v.envMap.value=A,Yr.copy(E),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),v.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Yr)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,L,A){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*L,v.scale.value=A*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function p(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function f(v,m,L){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===oi&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){let L=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,A){let E=A.program;n.uniformBlockBinding(L,E)}function u(L,A){let E=s[L.id];E===void 0&&(x(L),E=h(L),s[L.id]=E,L.addEventListener("dispose",v));let B=A.program;n.updateUBOMapping(L,B);let U=e.render.frame;r[L.id]!==U&&(d(L),r[L.id]=U)}function h(L){let A=p();L.__bindingPointIndex=A;let E=i.createBuffer(),B=L.__size,U=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,B,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function p(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(L){let A=s[L.id],E=L.uniforms,B=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let U=0,N=E.length;U<N;U++){let q=Array.isArray(E[U])?E[U]:[E[U]];for(let R=0,w=q.length;R<w;R++){let I=q[R];if(f(I,U,R,B)===!0){let oe=I.__offset,$=Array.isArray(I.value)?I.value:[I.value],ee=0;for(let he=0;he<$.length;he++){let G=$[he],we=S(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,oe+ee,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,ee),ee+=we.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,oe,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,A,E,B){let U=L.value,N=A+"_"+E;if(B[N]===void 0)return typeof U=="number"||typeof U=="boolean"?B[N]=U:B[N]=U.clone(),!0;{let q=B[N];if(typeof U=="number"||typeof U=="boolean"){if(q!==U)return B[N]=U,!0}else if(q.equals(U)===!1)return q.copy(U),!0}return!1}function x(L){let A=L.uniforms,E=0,B=16;for(let N=0,q=A.length;N<q;N++){let R=Array.isArray(A[N])?A[N]:[A[N]];for(let w=0,I=R.length;w<I;w++){let oe=R[w],$=Array.isArray(oe.value)?oe.value:[oe.value];for(let ee=0,he=$.length;ee<he;ee++){let G=$[ee],we=S(G),K=E%B,Le=K%we.boundary,De=K+Le;E+=Le,De!==0&&B-De<we.storage&&(E+=B-De),oe.__data=new Float32Array(we.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=E,E+=we.storage}}}let U=E%B;return U>0&&(E+=B-U),L.__size=E,L.__cache={},this}function S(L){let A={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(A.boundary=4,A.storage=4):L.isVector2?(A.boundary=8,A.storage=8):L.isVector3||L.isColor?(A.boundary=16,A.storage=12):L.isVector4?(A.boundary=16,A.storage=16):L.isMatrix3?(A.boundary=48,A.storage=48):L.isMatrix4?(A.boundary=64,A.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),A}function v(L){let A=L.target;A.removeEventListener("dispose",v);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:u,dispose:m}}var Yu=class{constructor(e={}){let{canvas:t=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),S=new Int32Array(4),v=null,m=null,L=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Bs,this.toneMappingExposure=1;let E=this,B=!1,U=0,N=0,q=null,R=-1,w=null,I=new dn,oe=new dn,$=null,ee=new Ot(0),he=0,G=t.width,we=t.height,K=1,Le=null,De=null,rt=new dn(0,0,G,we),Bt=new dn(0,0,G,we),rn=!1,le=new Ho,Ce=!1,ft=!1,Me=new An,st=new An,pt=new z,wt=new dn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function be(){return q===null?K:1}let C=n;function mt(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),C===null){let k="webgl2";if(C=mt(k,b),C===null)throw mt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let _e,Fe,Re,Et,qe,T,M,X,se,ge,ae,ut,Pe,et,Xt,xe,ze,Oe,Mt,$e,Jt,kt,pn,F;function ke(){_e=new fy(C),_e.init(),kt=new G1(C,_e),Fe=new ay(C,_e,e,kt),Re=new H1(C,_e),Fe.reverseDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),Et=new my(C),qe=new R1,T=new V1(C,_e,Re,qe,Fe,kt,Et),M=new ly(E),X=new hy(E),se=new bv(C),pn=new sy(C,se),ge=new dy(C,se,Et,pn),ae=new vy(C,ge,se,Et),Mt=new gy(C,Fe,T),xe=new oy(qe),ut=new A1(E,M,X,_e,Fe,pn,xe),Pe=new Y1(E,qe),et=new P1,Xt=new N1(_e),Oe=new iy(E,M,X,Re,ae,f,l),ze=new z1(E,ae,Fe),F=new K1(C,Et,Fe,Re),$e=new ry(C,_e,Et),Jt=new py(C,_e,Et),Et.programs=ut.programs,E.capabilities=Fe,E.extensions=_e,E.properties=qe,E.renderLists=et,E.shadowMap=ze,E.state=Re,E.info=Et}ke();let te=new Td(E,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=_e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(G,we,!1))},this.getSize=function(b){return b.set(G,we)},this.setSize=function(b,k,Y=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,we=k,t.width=Math.floor(b*K),t.height=Math.floor(k*K),Y===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(G*K,we*K).floor()},this.setDrawingBufferSize=function(b,k,Y){G=b,we=k,K=Y,t.width=Math.floor(b*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,k,Y,Z){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,k,Y,Z),Re.viewport(I.copy(rt).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,k,Y,Z){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,k,Y,Z),Re.scissor(oe.copy(Bt).multiplyScalar(K).round())},this.getScissorTest=function(){return rn},this.setScissorTest=function(b){Re.setScissorTest(rn=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(b=!0,k=!0,Y=!0){let Z=0;if(b){let V=!1;if(q!==null){let Ee=q.texture.format;V=Ee===gu||Ee===mu||Ee===pu}if(V){let Ee=q.texture.type,We=Ee===gs||Ee===gr||Ee===Wa||Ee===Wr||Ee===fu||Ee===du,Xe=Oe.getClearColor(),at=Oe.getClearAlpha(),xt=Xe.r,yt=Xe.g,ht=Xe.b;We?(x[0]=xt,x[1]=yt,x[2]=ht,x[3]=at,C.clearBufferuiv(C.COLOR,0,x)):(S[0]=xt,S[1]=yt,S[2]=ht,S[3]=at,C.clearBufferiv(C.COLOR,0,S))}else Z|=C.COLOR_BUFFER_BIT}k&&(Z|=C.DEPTH_BUFFER_BIT),Y&&(Z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Oe.dispose(),et.dispose(),Xt.dispose(),qe.dispose(),M.dispose(),X.dispose(),ae.dispose(),pn.dispose(),F.dispose(),ut.dispose(),te.dispose(),te.removeEventListener("sessionstart",Qa),te.removeEventListener("sessionend",pl),Ln.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let b=Et.autoReset,k=ze.enabled,Y=ze.autoUpdate,Z=ze.needsUpdate,V=ze.type;ke(),Et.autoReset=b,ze.enabled=k,ze.autoUpdate=Y,ze.needsUpdate=Z,ze.type=V}function Ve(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ft(b){let k=b.target;k.removeEventListener("dispose",Ft),gn(k)}function gn(b){zn(b),qe.remove(b)}function zn(b){let k=qe.get(b).programs;k!==void 0&&(k.forEach(function(Y){ut.releaseProgram(Y)}),b.isShaderMaterial&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Y,Z,V,Ee){k===null&&(k=At);let We=V.isMesh&&V.matrixWorld.determinant()<0,Xe=Zi(b,k,Y,Z,V);Re.setMaterial(Z,We);let at=Y.index,xt=1;if(Z.wireframe===!0){if(at=ge.getWireframeAttribute(Y),at===void 0)return;xt=2}let yt=Y.drawRange,ht=Y.attributes.position,Gt=yt.start*xt,on=(yt.start+yt.count)*xt;Ee!==null&&(Gt=Math.max(Gt,Ee.start*xt),on=Math.min(on,(Ee.start+Ee.count)*xt)),at!==null?(Gt=Math.max(Gt,0),on=Math.min(on,at.count)):ht!=null&&(Gt=Math.max(Gt,0),on=Math.min(on,ht.count));let Un=on-Gt;if(Un<0||Un===1/0)return;pn.setup(V,Z,Xe,Y,at);let En,Kt=$e;if(at!==null&&(En=se.get(at),Kt=Jt,Kt.setIndex(En)),V.isMesh)Z.wireframe===!0?(Re.setLineWidth(Z.wireframeLinewidth*be()),Kt.setMode(C.LINES)):Kt.setMode(C.TRIANGLES);else if(V.isLine){let _t=Z.linewidth;_t===void 0&&(_t=1),Re.setLineWidth(_t*be()),V.isLineSegments?Kt.setMode(C.LINES):V.isLineLoop?Kt.setMode(C.LINE_LOOP):Kt.setMode(C.LINE_STRIP)}else V.isPoints?Kt.setMode(C.POINTS):V.isSprite&&Kt.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Kt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Kt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let _t=V._multiDrawStarts,hn=V._multiDrawCounts,$t=V._multiDrawCount,Ii=at?se.get(at).bytesPerElement:1,xs=qe.get(Z).currentProgram.getUniforms();for(let ei=0;ei<$t;ei++)xs.setValue(C,"_gl_DrawID",ei),Kt.render(_t[ei]/Ii,hn[ei])}else if(V.isInstancedMesh)Kt.renderInstances(Gt,Un,V.count);else if(Y.isInstancedBufferGeometry){let _t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,hn=Math.min(Y.instanceCount,_t);Kt.renderInstances(Gt,Un,hn)}else Kt.render(Gt,Un)};function an(b,k,Y){b.transparent===!0&&b.side===Jn&&b.forceSinglePass===!1?(b.side=oi,b.needsUpdate=!0,vn(b,k,Y),b.side=ts,b.needsUpdate=!0,vn(b,k,Y),b.side=Jn):vn(b,k,Y)}this.compile=function(b,k,Y=null){Y===null&&(Y=b),m=Xt.get(Y),m.init(k),A.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),b!==Y&&b.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Ee=V.material;if(Ee)if(Array.isArray(Ee))for(let We=0;We<Ee.length;We++){let Xe=Ee[We];an(Xe,Y,V),Z.add(Xe)}else an(Ee,Y,V),Z.add(Ee)}),A.pop(),m=null,Z},this.compileAsync=function(b,k,Y=null){let Z=this.compile(b,k,Y);return new Promise(V=>{function Ee(){if(Z.forEach(function(We){qe.get(We).currentProgram.isReady()&&Z.delete(We)}),Z.size===0){V(b);return}setTimeout(Ee,10)}_e.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let vi=null;function Ci(b){vi&&vi(b)}function Qa(){Ln.stop()}function pl(){Ln.start()}let Ln=new Sg;Ln.setAnimationLoop(Ci),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){vi=b,te.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},te.addEventListener("sessionstart",Qa),te.addEventListener("sessionend",pl),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(k),k=te.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,k,q),m=Xt.get(b,A.length),m.init(k),A.push(m),st.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),le.setFromProjectionMatrix(st),ft=this.localClippingEnabled,Ce=xe.init(this.clippingPlanes,ft),v=et.get(b,L.length),v.init(),L.push(v),te.enabled===!0&&te.isPresenting===!0){let Ee=E.xr.getDepthSensingMesh();Ee!==null&&Jr(Ee,k,-1/0,E.sortObjects)}Jr(b,k,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(Le,De),de=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,de&&Oe.addToRenderList(v,b),this.info.render.frame++,Ce===!0&&xe.beginShadows();let Y=m.state.shadowsArray;ze.render(Y,b,k),Ce===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=v.opaque,V=v.transmissive;if(m.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(V.length>0)for(let We=0,Xe=Ee.length;We<Xe;We++){let at=Ee[We];gl(Z,V,b,at)}de&&Oe.render(b);for(let We=0,Xe=Ee.length;We<Xe;We++){let at=Ee[We];ml(v,b,at,at.viewport)}}else V.length>0&&gl(Z,V,b,k),de&&Oe.render(b),ml(v,b,k);q!==null&&(T.updateMultisampleRenderTarget(q),T.updateRenderTargetMipmap(q)),b.isScene===!0&&b.onAfterRender(E,b,k),pn.resetDefaultState(),R=-1,w=null,A.pop(),A.length>0?(m=A[A.length-1],Ce===!0&&xe.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?v=L[L.length-1]:v=null};function Jr(b,k,Y,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||le.intersectsSprite(b)){Z&&wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let We=ae.update(b),Xe=b.material;Xe.visible&&v.push(b,We,Xe,Y,wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||le.intersectsObject(b))){let We=ae.update(b),Xe=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),wt.copy(b.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),wt.copy(We.boundingSphere.center)),wt.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Xe)){let at=We.groups;for(let xt=0,yt=at.length;xt<yt;xt++){let ht=at[xt],Gt=Xe[ht.materialIndex];Gt&&Gt.visible&&v.push(b,We,Gt,Y,wt.z,ht)}}else Xe.visible&&v.push(b,We,Xe,Y,wt.z,null)}}let Ee=b.children;for(let We=0,Xe=Ee.length;We<Xe;We++)Jr(Ee[We],k,Y,Z)}function ml(b,k,Y,Z){let V=b.opaque,Ee=b.transmissive,We=b.transparent;m.setupLightsView(Y),Ce===!0&&xe.setGlobalState(E.clippingPlanes,Y),Z&&Re.viewport(I.copy(Z)),V.length>0&&Pi(V,k,Y),Ee.length>0&&Pi(Ee,k,Y),We.length>0&&Pi(We,k,Y),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function gl(b,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new $n(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?bi:gs,minFilter:mr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:sn.workingColorSpace}));let Ee=m.state.transmissionRenderTarget[Z.id],We=Z.viewport||I;Ee.setSize(We.z,We.w);let Xe=E.getRenderTarget();E.setRenderTarget(Ee),E.getClearColor(ee),he=E.getClearAlpha(),he<1&&E.setClearColor(16777215,.5),E.clear(),de&&Oe.render(Y);let at=E.toneMapping;E.toneMapping=Bs;let xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),Ce===!0&&xe.setGlobalState(E.clippingPlanes,Z),Pi(b,Y,Z),T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee),_e.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let ht=0,Gt=k.length;ht<Gt;ht++){let on=k[ht],Un=on.object,En=on.geometry,Kt=on.material,_t=on.group;if(Kt.side===Jn&&Un.layers.test(Z.layers)){let hn=Kt.side;Kt.side=oi,Kt.needsUpdate=!0,Qr(Un,Y,Z,En,Kt,_t),Kt.side=hn,Kt.needsUpdate=!0,yt=!0}}yt===!0&&(T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Xe),E.setClearColor(ee,he),xt!==void 0&&(Z.viewport=xt),E.toneMapping=at}function Pi(b,k,Y){let Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Ee=b.length;V<Ee;V++){let We=b[V],Xe=We.object,at=We.geometry,xt=Z===null?We.material:Z,yt=We.group;Xe.layers.test(Y.layers)&&Qr(Xe,k,Y,at,xt,yt)}}function Qr(b,k,Y,Z,V,Ee){b.onBeforeRender(E,k,Y,Z,V,Ee),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(E,k,Y,Z,b,Ee),V.transparent===!0&&V.side===Jn&&V.forceSinglePass===!1?(V.side=oi,V.needsUpdate=!0,E.renderBufferDirect(Y,k,Z,V,b,Ee),V.side=ts,V.needsUpdate=!0,E.renderBufferDirect(Y,k,Z,V,b,Ee),V.side=Jn):E.renderBufferDirect(Y,k,Z,V,b,Ee),b.onAfterRender(E,k,Y,Z,V,Ee)}function vn(b,k,Y){k.isScene!==!0&&(k=At);let Z=qe.get(b),V=m.state.lights,Ee=m.state.shadowsArray,We=V.state.version,Xe=ut.getParameters(b,V.state,Ee,k,Y),at=ut.getProgramCacheKey(Xe),xt=Z.programs;Z.environment=b.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(b.isMeshStandardMaterial?X:M).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,xt===void 0&&(b.addEventListener("dispose",Ft),xt=new Map,Z.programs=xt);let yt=xt.get(at);if(yt!==void 0){if(Z.currentProgram===yt&&Z.lightsStateVersion===We)return Je(b,Xe),yt}else Xe.uniforms=ut.getUniforms(b),b.onBeforeCompile(Xe,E),yt=ut.acquireProgram(Xe,at),xt.set(at,yt),Z.uniforms=Xe.uniforms;let ht=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ht.clippingPlanes=xe.uniform),Je(b,Xe),Z.needsLights=li(b),Z.lightsStateVersion=We,Z.needsLights&&(ht.ambientLightColor.value=V.state.ambient,ht.lightProbe.value=V.state.probe,ht.directionalLights.value=V.state.directional,ht.directionalLightShadows.value=V.state.directionalShadow,ht.spotLights.value=V.state.spot,ht.spotLightShadows.value=V.state.spotShadow,ht.rectAreaLights.value=V.state.rectArea,ht.ltc_1.value=V.state.rectAreaLTC1,ht.ltc_2.value=V.state.rectAreaLTC2,ht.pointLights.value=V.state.point,ht.pointLightShadows.value=V.state.pointShadow,ht.hemisphereLights.value=V.state.hemi,ht.directionalShadowMap.value=V.state.directionalShadowMap,ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ht.spotShadowMap.value=V.state.spotShadowMap,ht.spotLightMatrix.value=V.state.spotLightMatrix,ht.spotLightMap.value=V.state.spotLightMap,ht.pointShadowMap.value=V.state.pointShadowMap,ht.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=yt,Z.uniformsList=null,yt}function Rt(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Ya.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Je(b,k){let Y=qe.get(b);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Zi(b,k,Y,Z,V){k.isScene!==!0&&(k=At),T.resetTextureUnits();let Ee=k.fog,We=Z.isMeshStandardMaterial?k.environment:null,Xe=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Nr,at=(Z.isMeshStandardMaterial?X:M).get(Z.envMap||We),xt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,yt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ht=!!Y.morphAttributes.position,Gt=!!Y.morphAttributes.normal,on=!!Y.morphAttributes.color,Un=Bs;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Un=E.toneMapping);let En=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Kt=En!==void 0?En.length:0,_t=qe.get(Z),hn=m.state.lights;if(Ce===!0&&(ft===!0||b!==w)){let Vn=b===w&&Z.id===R;xe.setState(Z,b,Vn)}let $t=!1;Z.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==hn.state.version||_t.outputColorSpace!==Xe||V.isBatchedMesh&&_t.batching===!1||!V.isBatchedMesh&&_t.batching===!0||V.isBatchedMesh&&_t.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&_t.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&_t.instancing===!1||!V.isInstancedMesh&&_t.instancing===!0||V.isSkinnedMesh&&_t.skinning===!1||!V.isSkinnedMesh&&_t.skinning===!0||V.isInstancedMesh&&_t.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&_t.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&_t.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&_t.instancingMorph===!1&&V.morphTexture!==null||_t.envMap!==at||Z.fog===!0&&_t.fog!==Ee||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==xe.numPlanes||_t.numIntersection!==xe.numIntersection)||_t.vertexAlphas!==xt||_t.vertexTangents!==yt||_t.morphTargets!==ht||_t.morphNormals!==Gt||_t.morphColors!==on||_t.toneMapping!==Un||_t.morphTargetsCount!==Kt)&&($t=!0):($t=!0,_t.__version=Z.version);let Ii=_t.currentProgram;$t===!0&&(Ii=vn(Z,k,V));let xs=!1,ei=!1,Tn=!1,Se=Ii.getUniforms(),yn=_t.uniforms;if(Re.useProgram(Ii.program)&&(xs=!0,ei=!0,Tn=!0),Z.id!==R&&(R=Z.id,ei=!0),xs||w!==b){Re.buffers.depth.getReversed()?(Me.copy(b.projectionMatrix),Zm(Me),Ym(Me),Se.setValue(C,"projectionMatrix",Me)):Se.setValue(C,"projectionMatrix",b.projectionMatrix),Se.setValue(C,"viewMatrix",b.matrixWorldInverse);let Gn=Se.map.cameraPosition;Gn!==void 0&&Gn.setValue(C,pt.setFromMatrixPosition(b.matrixWorld)),Fe.logarithmicDepthBuffer&&Se.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Se.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,ei=!0,Tn=!0)}if(V.isSkinnedMesh){Se.setOptional(C,V,"bindMatrix"),Se.setOptional(C,V,"bindMatrixInverse");let Vn=V.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Se.setValue(C,"boneTexture",Vn.boneTexture,T))}V.isBatchedMesh&&(Se.setOptional(C,V,"batchingTexture"),Se.setValue(C,"batchingTexture",V._matricesTexture,T),Se.setOptional(C,V,"batchingIdTexture"),Se.setValue(C,"batchingIdTexture",V._indirectTexture,T),Se.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Se.setValue(C,"batchingColorTexture",V._colorsTexture,T));let xi=Y.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&Mt.update(V,Y,Ii),(ei||_t.receiveShadow!==V.receiveShadow)&&(_t.receiveShadow=V.receiveShadow,Se.setValue(C,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yn.envMap.value=at,yn.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),ei&&(Se.setValue(C,"toneMappingExposure",E.toneMappingExposure),_t.needsLights&&Dn(yn,Tn),Ee&&Z.fog===!0&&Pe.refreshFogUniforms(yn,Ee),Pe.refreshMaterialUniforms(yn,Z,K,we,m.state.transmissionRenderTarget[b.id]),Ya.upload(C,Rt(_t),yn,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ya.upload(C,Rt(_t),yn,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Se.setValue(C,"center",V.center),Se.setValue(C,"modelViewMatrix",V.modelViewMatrix),Se.setValue(C,"normalMatrix",V.normalMatrix),Se.setValue(C,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Vn=Z.uniformsGroups;for(let Gn=0,ea=Vn.length;Gn<ea;Gn++){let Yi=Vn[Gn];F.update(Yi,Ii),F.bind(Yi,Ii)}}return Ii}function Dn(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function li(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,k,Y){qe.get(b.texture).__webglTexture=k,qe.get(b.depthTexture).__webglTexture=Y;let Z=qe.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){let Y=qe.get(b);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Y=0){q=b,U=k,N=Y;let Z=!0,V=null,Ee=!1,We=!1;if(b){let at=qe.get(b);if(at.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(C.FRAMEBUFFER,null),Z=!1;else if(at.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(at.__hasExternalTextures)T.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ht=b.depthTexture;if(at.__boundDepthTexture!==ht){if(ht!==null&&qe.has(ht)&&(b.width!==ht.image.width||b.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(We=!0);let yt=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(yt[k])?V=yt[k][Y]:V=yt[k],Ee=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?V=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(yt)?V=yt[Y]:V=yt,I.copy(b.viewport),oe.copy(b.scissor),$=b.scissorTest}else I.copy(rt).multiplyScalar(K).floor(),oe.copy(Bt).multiplyScalar(K).floor(),$=rn;if(Re.bindFramebuffer(C.FRAMEBUFFER,V)&&Z&&Re.drawBuffers(b,V),Re.viewport(I),Re.scissor(oe),Re.setScissorTest($),Ee){let at=qe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,at.__webglTexture,Y)}else if(We){let at=qe.get(b.texture),xt=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,at.__webglTexture,Y||0,xt)}R=-1},this.readRenderTargetPixels=function(b,k,Y,Z,V,Ee,We){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe){Re.bindFramebuffer(C.FRAMEBUFFER,Xe);try{let at=b.texture,xt=at.format,yt=at.type;if(!Fe.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&Y>=0&&Y<=b.height-V&&C.readPixels(k,Y,Z,V,kt.convert(xt),kt.convert(yt),Ee)}finally{let at=q!==null?qe.get(q).__webglFramebuffer:null;Re.bindFramebuffer(C.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(b,k,Y,Z,V,Ee,We){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe){let at=b.texture,xt=at.format,yt=at.type;if(!Fe.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-Z&&Y>=0&&Y<=b.height-V){Re.bindFramebuffer(C.FRAMEBUFFER,Xe);let ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ht),C.bufferData(C.PIXEL_PACK_BUFFER,Ee.byteLength,C.STREAM_READ),C.readPixels(k,Y,Z,V,kt.convert(xt),kt.convert(yt),0);let Gt=q!==null?qe.get(q).__webglFramebuffer:null;Re.bindFramebuffer(C.FRAMEBUFFER,Gt);let on=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Xm(C,on,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ee),C.deleteBuffer(ht),C.deleteSync(on),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,Y=0){b.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);let Z=Math.pow(2,-Y),V=Math.floor(b.image.width*Z),Ee=Math.floor(b.image.height*Z),We=k!==null?k.x:0,Xe=k!==null?k.y:0;T.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,We,Xe,V,Ee),Re.unbindTexture()};let xr=C.createFramebuffer(),jr=C.createFramebuffer();this.copyTextureToTexture=function(b,k,Y=null,Z=null,V=0,Ee=null){b.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],k=arguments[2],Ee=arguments[3]||0,Y=null),Ee===null&&(V!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=V,V=0):Ee=0);let We,Xe,at,xt,yt,ht,Gt,on,Un,En=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(Y!==null)We=Y.max.x-Y.min.x,Xe=Y.max.y-Y.min.y,at=Y.isBox3?Y.max.z-Y.min.z:1,xt=Y.min.x,yt=Y.min.y,ht=Y.isBox3?Y.min.z:0;else{let xi=Math.pow(2,-V);We=Math.floor(En.width*xi),Xe=Math.floor(En.height*xi),b.isDataArrayTexture?at=En.depth:b.isData3DTexture?at=Math.floor(En.depth*xi):at=1,xt=0,yt=0,ht=0}Z!==null?(Gt=Z.x,on=Z.y,Un=Z.z):(Gt=0,on=0,Un=0);let Kt=kt.convert(k.format),_t=kt.convert(k.type),hn;k.isData3DTexture?(T.setTexture3D(k,0),hn=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(T.setTexture2DArray(k,0),hn=C.TEXTURE_2D_ARRAY):(T.setTexture2D(k,0),hn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let $t=C.getParameter(C.UNPACK_ROW_LENGTH),Ii=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xs=C.getParameter(C.UNPACK_SKIP_PIXELS),ei=C.getParameter(C.UNPACK_SKIP_ROWS),Tn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,En.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,En.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,yt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ht);let Se=b.isDataArrayTexture||b.isData3DTexture,yn=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let xi=qe.get(b),Vn=qe.get(k),Gn=qe.get(xi.__renderTarget),ea=qe.get(Vn.__renderTarget);Re.bindFramebuffer(C.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Yi=0;Yi<at;Yi++)Se&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,V,ht+Yi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.get(k).__webglTexture,Ee,Un+Yi)),C.blitFramebuffer(xt,yt,We,Xe,Gt,on,We,Xe,C.DEPTH_BUFFER_BIT,C.NEAREST);Re.bindFramebuffer(C.READ_FRAMEBUFFER,null),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||qe.has(b)){let xi=qe.get(b),Vn=qe.get(k);Re.bindFramebuffer(C.READ_FRAMEBUFFER,xr),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,jr);for(let Gn=0;Gn<at;Gn++)Se?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xi.__webglTexture,V,ht+Gn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xi.__webglTexture,V),yn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vn.__webglTexture,Ee,Un+Gn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vn.__webglTexture,Ee),V!==0?C.blitFramebuffer(xt,yt,We,Xe,Gt,on,We,Xe,C.COLOR_BUFFER_BIT,C.NEAREST):yn?C.copyTexSubImage3D(hn,Ee,Gt,on,Un+Gn,xt,yt,We,Xe):C.copyTexSubImage2D(hn,Ee,Gt,on,xt,yt,We,Xe);Re.bindFramebuffer(C.READ_FRAMEBUFFER,null),Re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else yn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(hn,Ee,Gt,on,Un,We,Xe,at,Kt,_t,En.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(hn,Ee,Gt,on,Un,We,Xe,at,Kt,En.data):C.texSubImage3D(hn,Ee,Gt,on,Un,We,Xe,at,Kt,_t,En):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ee,Gt,on,We,Xe,Kt,_t,En.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ee,Gt,on,En.width,En.height,Kt,En.data):C.texSubImage2D(C.TEXTURE_2D,Ee,Gt,on,We,Xe,Kt,_t,En);C.pixelStorei(C.UNPACK_ROW_LENGTH,$t),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ii),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xs),C.pixelStorei(C.UNPACK_SKIP_ROWS,ei),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Tn),Ee===0&&k.generateMipmaps&&C.generateMipmap(hn),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,k,Y=null,Z=null,V=0){return b.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],k=arguments[3],V=arguments[4]||0),qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,Y,Z,V)},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){U=0,N=0,q=null,Re.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}};var $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J1=new Va(-1,1,1,-1,0,1),Rd=class extends _n{constructor(){super(),this.setAttribute("position",new wn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wn([0,2,0,0,2,0],2))}},Q1=new Rd,vr=class{constructor(e){this._mesh=new ln(Q1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $a=class extends Oi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zs.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dl=class extends Oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ju=class extends Oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $a($u),this.copyPass.material.blending=ns,this.clock=new Hr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dl!==void 0&&(a instanceof dl?n=!0:a instanceof Ju&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ju=class extends Oi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ot}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Rg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ja=class i extends Oi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new Ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(r,a,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new $n(r,a,{type:bi});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new $n(r,a,{type:bi});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Rg;this.highPassUniforms=zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=$u;this.copyUniforms=zs.clone(h.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ot,this.oldClearAlpha=1,this.basic=new Or,this.fsQuad=new vr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ja.BlurDirectionX=new Ae(1,0);Ja.BlurDirectionY=new Ae(0,1);var Cg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var eh=class extends Oi{constructor(){super();let e=Cg;this.uniforms=zs.clone(e.uniforms),this.material=new el({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===un&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===iu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===su?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===au?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ga&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=z,h=(c,g,y)=>new u(c,g,y),p=Math.PI*2,d=(c,g,y)=>Math.min(y,Math.max(g,c)),f=(c,g,y)=>{let _=d((y-c)/(g-c),0,1);return _*_*(3-2*_)},x=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let g=0;g<4;g++)c+=x();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Ot().setRGB(c[0],c[1],c[2],ai));function m(c,g){c=d(c,0,1)*6;let y=Math.min(5,Math.floor(c));return(g||new Ot).copy(v[y]).lerp(v[y+1],c-y)}let L=new Ot(1,.97,.92),A=c=>1.47+.15*c,E=1.05,B={x:0,z:.34};function U(c){let g=[];for(let y=0;y<3;y++){let _=c+y*p/3;g.push([B.x+E*Math.cos(_),B.z+E*Math.sin(_)])}return g}function N(c,g,y,_,P,O){let H=-(c*y+g*_),D=P/O,W=1-D*D*(1-H*H);if(W<0)return null;let J=D*H-Math.sqrt(W);return[D*c+J*y,D*g+J*_]}function q(c,g){let y=U(c),_=-50,P=0,O=1,H=0,D=!1,W=[];for(let J=0;J<6;J++){let j=null;for(let ce=0;ce<3;ce++){let re=y[ce],pe=y[(ce+1)%3],Ne=pe[0]-re[0],Ze=pe[1]-re[1],ct=O*Ze-H*Ne;if(Math.abs(ct)<1e-9)continue;let Ye=((re[0]-_)*Ze-(re[1]-P)*Ne)/ct,Ct=((re[0]-_)*H-(re[1]-P)*O)/ct;if(Ye>1e-6&&Ct>=0&&Ct<=1&&(!j||Ye<j.t)){let Qe=Ze,gt=-Ne,bt=Math.hypot(Qe,gt);Qe/=bt,gt/=bt;let tn=(re[0]+pe[0])/2-B.x,en=(re[1]+pe[1])/2-B.z;Qe*tn+gt*en<0&&(Qe=-Qe,gt=-gt),j={t:Ye,nx:Qe,nz:gt,s:Ct,k:ce}}}if(!j)return null;if(_+=O*j.t,P+=H*j.t,W.push([_,P,j.s,j.k]),D){let ce=N(O,H,-j.nx,-j.nz,g,1);if(ce)return{ein:W[0],aus:[_,P],d:ce};let re=O*j.nx+H*j.nz;O-=2*re*j.nx,H-=2*re*j.nz}else{let ce=N(O,H,j.nx,j.nz,1,g);if(!ce)return null;O=ce[0],H=ce[1],D=!0}}return null}let R=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let g=q(c,A(.5));if(!g)continue;let y=Math.atan2(g.d[1],g.d[0]);y>.2&&y<w&&g.ein[2]>.3&&g.ein[2]<.7&&(w=y,R=c)}let I={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},oe=c=>d((c-I.geburt[0])/(I.geburt[1]-I.geburt[0]),0,1),$=I.bruch,ee=I.ideen[1]+8e-4,he={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},G=7,we=l?.4:.25,K=-22,Le=[28,45],De=60,rt=-18.5,Bt=-4.6,rn=-8.6,le=3.6,Ce=1.1,ft=c=>le*(1-.93*f(rn,Bt,c)),Me=K+.8,st=rt-.75,pt=st+.3,wt=2.6,At=8,de=1.26,be=l?1.4:1.9,C=.55,mt=pt+wt+2.45,_e=c=>mt+c*de,Fe=8.6,Re=1,Et=.35,qe=1.5,T=9.4,M=1,X=T+(G-1)*M,se=c=>Fe+(c-3)*Re,ge=c=>qe*(c-3)*(c-3)/9,ae=c=>2*qe*(c-3)/(9*Re),ut=c=>T+c*M,Pe=Math.ceil(De/we)+1,et=Math.ceil((X+2)/we)+1,Xt=c=>c/(G-1),xe=[];for(let c=0;c<G;c++)xe.push(q(R,A(Xt(c))));let ze=xe[0].ein[0],Oe=[{s:Le[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Le[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Oe.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=m(c.u)});let Mt=new Float32Array(G),$e=l?X+1.05:X+.15;function Jt(c,g,y){let _=Oe[c];return g!==_.leit?0:c===Oe.length-1?1-f(_.unten_s+.6,_.unten_s+3,y):1}let kt=h(),pn=h(),F=[0,0,0,0];function ke(c,g,y){let _=g.d[1]/g.d[0],P=g.aus[1],O=g.aus[0],H=se(c),D=ut(c),W=2*(O+(H-P)/_)-D,J=Math.max(D-W,.5),j=d((y-W)/J,0,1);return y<=W?(F[0]=P+_*(y-O),F[1]=_):y>=D?(F[0]=H,F[1]=0):(F[0]=P+_*(W-O)+_*(y-W-J*j*j*j*(1-.5*j)),F[1]=_*(1-j*j*(3-2*j))),F[2]=j,F[3]=ge(c)*f(W,D+1.5,y),F}function te(c,g,y,_,P){let O=y[c],H=f(1.5,6,g),D=(O.aus[0]+O.d[0]*g)*(1-H)+g*H,W=ke(c,O,D),J=W[0],j=W[1],ce=W[2],re=W[3],pe=c===3?0:re/ge(c);_.set(J,-D,re),P.set(1,j,ae(c)*pe+.42*Math.sin(Math.PI*ce)).normalize();let Ne=c<G-1?c+1:c-1;W=ke(Ne,y[Ne],D);let Ze=Math.max(.012,Math.hypot(W[0]-J,W[3]-re)/Math.sqrt(1+j*j)*.52),ct=Math.min(Ze,Et)*(1+(c===Oe[0].leit?.78:.55)*Mt[c]*f(T-1.2,T-.2,g)),Ye=1-f(.8,1.15,Ze/Et);for(let gt=0;gt<Oe.length;gt++){let bt=Oe[gt],tn=gt===Oe.length-1;if(g<bt.oben_s-7||!tn&&g>bt.unten_s+6.4)continue;let en=f(bt.oben_s-7,bt.oben_s-.8,g)*(tn?1:1-f(bt.unten_s+.8,bt.unten_s+6.4,g)),Ke=0,dt=0;for(let ve=0;ve<G;ve++){let Ie=1+1.4*Jt(gt,ve,g);Ke+=Ie,ve<c&&(dt+=Ie)}let qt=1+1.4*Jt(gt,c,g);kt.set(Fe+((dt+qt/2)/Ke-.5)*bt.b,-g,-.06),_.lerp(kt,en),pn.set(1,0,0),P.lerp(pn,en).normalize(),ct+=(qt/Ke*bt.b/2*1.02-ct)*en,Ye=Math.max(Ye,en)}let Ct=Oe[1].unten_s+.8,Qe=d((g-Ct)/(De-.15-Ct),0,1);return Qe>0&&(_.x+=(Fe-_.x)*Qe,_.z*=1-Qe,ct=Math.max(.012,ct*(1-Qe)*(1+1.8*Qe))),[ct,Ye]}let ue=new Float32Array(Pe*G*4),He=new Float32Array(Pe*G*4),Ve=h(),Ft=h(),gn=xe;function zn(c,g){gn=c;for(let y=0;y<G;y++)for(let _=0;_<g;_++){let P=te(y,_*we,c,Ve,Ft),O=(y*Pe+_)*4;ue[O]=Ve.x,ue[O+1]=Ve.y,ue[O+2]=Ve.z,ue[O+3]=P[0],He[O]=Ft.x,He[O+1]=Ft.y,He[O+2]=Ft.z,He[O+3]=P[1]}}zn(xe,Pe);function an(c){let g=new Oa(c,Pe,G,Ri,qi);return g.minFilter=g.magFilter=pi,g.needsUpdate=!0,g}let vi=an(ue),Ci=an(He),Qa=!1;function pl(c,g){let[y,_]=Oe,P=1-Math.exp(-g*7),O=[f($e,$e+.6,c)*(1-f(y.unten_s+2,y.unten_s+4,c)),f(y.unten_s+5.15,y.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],H=!1;[y.leit,_.leit].forEach((D,W)=>{let J=Mt[D]+(O[W]-Mt[D])*P;Math.abs(O[W]-J)<.002&&(J=O[W]),J!==Mt[D]&&(Mt[D]=J,H=!0)}),Je.uLeitA.value=Mt[y.leit],Je.uLeitB.value=Mt[_.leit],(H||!Qa)&&(Qa=!0,zn(gn,Pe),vi.needsUpdate=!0,Ci.needsUpdate=!0)}let Ln=new Yu({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Jr=window.devicePixelRatio||1,ml=Math.min(Jr,l?1.5:2),gl=Math.min(Jr,l?1:1.25),Pi=(function(){let c=[ml];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=gl-.01&&c.push(_)});let g=c.map(_=>({pr:_,schein:1,menge:1})),y=c[c.length-1];return g.push({pr:y,schein:.62,menge:1},{pr:y,schein:.62,menge:.55}),g})(),Qr=1;Ln.setPixelRatio(Pi[0].pr),Ln.setClearColor(0,1);let vn=new ko,Rt=new di(45,1,.05,300),Je={uFront:{value:K},uZeit:{value:0},uMaus:{value:new Ae(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:vi},tB:{value:Ci},uWelle0:{value:new dn(0,0,0,-99)},uWelle1:{value:new dn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new dn(0,22,0,0)},uStrahlL:{value:new dn(0,0,0,0)},uRingL:{value:new dn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Zi=(c,g)=>{let y={};return c.forEach(_=>{y[_]=Je[_]}),Object.assign(y,g||{})},Dn={blending:pr,depthWrite:!1,depthTest:!1,transparent:!0},li=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,xr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,jr=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,b=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,k=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Pe}.0; const float NB = ${G}.0; const float DS = ${we.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Oe[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Oe[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let c=G*Pe*2,g=new Float32Array(c),y=new Float32Array(c),_=new Float32Array(c),P=[];for(let Qe=0,gt=0;Qe<G;Qe++)for(let bt=0;bt<Pe;bt++)for(let tn=0;tn<2;tn++,gt++)g[gt]=bt*we,y[gt]=tn?1:-1,_[gt]=Qe;for(let Qe=0;Qe<G;Qe++)for(let gt=0;gt<Pe-1;gt++){let bt=(Qe*Pe+gt)*2;P.push(bt,bt+1,bt+2,bt+1,bt+3,bt+2)}let O=new _n;O.setAttribute("position",new St(new Float32Array(c*3),3)),O.setAttribute("aS",new St(g,1)),O.setAttribute("aU",new St(y,1)),O.setAttribute("aI",new St(_,1)),O.setIndex(P);let H=new ln(O,new Ht(Object.assign({side:Jn,uniforms:Zi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:li+xr+k+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:li+`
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
          gl_FragColor = vec4(c, 1.0); }`},Dn)));H.frustumCulled=!1,H.renderOrder=3,vn.add(H),Je.bandHell=H.material.uniforms.uHell;let D=l?900:2600,W=D*2,J=new Float32Array(W),j=new Float32Array(W),ce=new Float32Array(W),re=new Float32Array(W),pe=new Float32Array(W),Ne=new Float32Array(W);for(let Qe=0;Qe<D;Qe++){let gt=Math.floor(x()*G),bt=x()*De,tn=(x()*2-1)*.95,en=1.6+x()*3.4,Ke=x()*100;for(let dt=0;dt<2;dt++){let qt=Qe*2+dt;J[qt]=gt,j[qt]=bt,ce[qt]=tn,re[qt]=en,pe[qt]=Ke,Ne[qt]=dt}}let Ze=new _n;Ze.setAttribute("position",new St(new Float32Array(W*3),3)),[["aI",J],["aS0",j],["aU",ce],["aV",re],["aK",pe],["aEnde",Ne]].forEach(Qe=>Ze.setAttribute(Qe[0],new St(Qe[1],1)));let ct=Qe=>new Ht(Object.assign({uniforms:Zi(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:li+xr+k+jr+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${De.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Qe?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Qe?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Dn)),Ye=new Ns(Ze,ct(!1)),Ct=new hr(Ze,ct(!0));Ye.frustumCulled=Ct.frustumCulled=!1,Ye.renderOrder=Ct.renderOrder=4,vn.add(Ye,Ct),Je.flussGroesse=Ct.material.uniforms.uGroesse})();let Y=(function(){let c=l?240:420,g=c*2,y=new Float32Array(g),_=new Float32Array(g),P=[],O=pt-.3,H=ze+.02;for(let j=0;j<c;j++)for(let ce=0;ce<2;ce++)y[j*2+ce]=O+(H-O)*j/(c-1),_[j*2+ce]=ce?1:-1;for(let j=0;j<c-1;j++){let ce=j*2;P.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}let D=new _n;D.setAttribute("position",new St(new Float32Array(g*3),3)),D.setAttribute("aS",new St(y,1)),D.setAttribute("aSeite",new St(_,1)),D.setIndex(P);let W=[];for(let j=0;j<At;j++)W.push(new dn(99,0,99,0));let J=new ln(D,new Ht(Object.assign({side:Jn,uniforms:Zi(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:W}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:li+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${At}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${At}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(pt-.06).toFixed(3)}, ${(pt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Dn)));return J.frustumCulled=!1,J.renderOrder=6,J.visible=!1,vn.add(J),J})(),Z=.46,V=h(1,0,0),Ee=h(0,Math.sin(Z),-Math.cos(Z)),We=h(0,Math.cos(Z),Math.sin(Z)),Xe=l?.7:1.02,at=.085,xt=new ln(new Ai(2*Xe+1.8,2*Xe+1.8),new Ht(Object.assign({side:Jn,uniforms:{uZeit:Je.uZeit,uR:{value:Xe},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Xe+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:li+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Dn)));xt.rotation.x=-Math.PI/2+Z,xt.renderOrder=5,xt.frustumCulled=!1,xt.visible=!1,vn.add(xt);let yt=new ln(new Ai(1,1),new Ht(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Dn)));yt.renderOrder=11,yt.frustumCulled=!1,yt.visible=!1,vn.add(yt);let ht=new ln(new Ai(16,16),new Ht(Object.assign({side:Jn,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Dn)));ht.rotation.x=-Math.PI/2+Z,ht.renderOrder=8,ht.frustumCulled=!1,ht.visible=!1,vn.add(ht);let Gt=he.linie.map((c,g)=>({text:c,j:g,seite:g%2?-1:1,p:[h(),h(),h(),h()],z:new dn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),on=(function(){let c=l?56:90,g=At*c*2,y=new Float32Array(g),_=new Float32Array(g),P=new Float32Array(g),O=[];for(let J=0,j=0;J<At;J++)for(let ce=0;ce<c;ce++)for(let re=0;re<2;re++,j++)y[j]=J,_[j]=ce/(c-1),P[j]=re?1:-1;for(let J=0;J<At;J++)for(let j=0;j<c-1;j++){let ce=(J*c+j)*2;O.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}let H=new _n;H.setAttribute("position",new St(new Float32Array(g*3),3)),H.setAttribute("aJ",new St(y,1)),H.setAttribute("aT",new St(_,1)),H.setAttribute("aSeite",new St(P,1)),H.setIndex(O);let D=J=>Gt.map(j=>j.p[J]),W=new ln(H,new Ht(Object.assign({side:Jn,uniforms:Zi(["uFront","uZeit"],{uP0:{value:D(0)},uP1:{value:D(1)},uP2:{value:D(2)},uP3:{value:D(3)},uZ:{value:Gt.map(J=>J.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${At}]; uniform vec3 uP1[${At}]; uniform vec3 uP2[${At}]; uniform vec3 uP3[${At}]; uniform vec4 uZ[${At}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:li+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Dn)));return W.frustumCulled=!1,W.renderOrder=6,W.visible=!1,vn.add(W),W})();function Un(c,g,y){let _=1-g,[P,O,H,D]=c.p;return y.set(_*_*_*P.x+3*_*_*g*O.x+3*_*g*g*H.x+g*g*g*D.x,_*_*_*P.y+3*_*_*g*O.y+3*_*g*g*H.y+g*g*g*D.y,_*_*_*P.z+3*_*_*g*O.z+3*_*g*g*H.z+g*g*g*D.z)}function En(c){Gt.forEach(function(g,y){let _=_e(y),P=(c?.98:1.5)+(c?.1:.2)*(y*7%3)/2,O=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][y]*(c?.45:1),H=(c?1.75:2.05)+.14*(y*5%3),[D,W,J,j]=g.p;j.set(0,-(_-C),0),D.set(g.seite*P,j.y+H,O),W.set(D.x*.42,D.y-.22,D.z*.42),J.copy(j),J.y+=.95})}let Kt=nh();Kt.visible=!1;let _t=l?8:16,hn=14,$t=(function(){let c=_t*(hn+1)*2,g=new Float32Array(c*3),y=new Float32Array(c*3),_=new Float32Array(c),P=new Float32Array(c),O=new Float32Array(c),H=new Float32Array(c),D=[];for(let ce=0;ce<_t;ce++)for(let re=0;re<=hn;re++)for(let pe=0;pe<2;pe++){let Ne=(ce*(hn+1)+re)*2+pe;_[Ne]=pe?1:-1,P[Ne]=re/hn}for(let ce=0;ce<_t;ce++)for(let re=0;re<hn;re++){let pe=(ce*(hn+1)+re)*2;D.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let W=new _n;W.setAttribute("position",new St(g,3).setUsage(Xi)),W.setAttribute("aTan",new St(y,3).setUsage(Xi)),W.setAttribute("aSeite",new St(_,1)),W.setAttribute("aK",new St(P,1)),W.setAttribute("aA",new St(O,1).setUsage(Xi)),W.setAttribute("aB",new St(H,1).setUsage(Xi)),W.setIndex(D);let J=new ln(W,new Ht(Object.assign({side:Jn,uniforms:Zi(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Dn)));J.frustumCulled=!1,J.renderOrder=7,J.visible=!1,vn.add(J);let j=[];for(let ce=_t-1;ce>=0;ce--)j.push(ce);return{m:J,g:W,pos:g,tan:y,aa:O,bb:H,frei:j}})();function Ii(){return $t.frei.length?$t.frei.pop():-1}function xs(c){c.schweif>=0&&($t.frei.push(c.schweif),c.schweif=-1)}let ei=[-1,-.9,1.5,1.6],Tn=l?88:156,Se=[],yn=new _n,xi=new Float32Array(Tn*6),Vn=new Float32Array(Tn*2),Gn=new Float32Array(Tn*2),ea=new Float32Array(Tn*2),Yi=new Float32Array(Tn*2);(function(){let c=he.ideen,g=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],y=[.24,.36,.48,.9],_=0,P=0;for(let H=0;H<Tn;H++){let D=(H+x()*.8)/Tn,W=!1,J=D<.55?.26+.58*D/.55:.84+.145*(D-.55)/.45,j,ce,re;if(W)j=g[H][0],ce=g[H][1],re=g[H][2];else{let dt=x()*p,qt=(.55+.45*x())*(.85+.75*J);j=Math.cos(dt)*qt*(l?1:1.3),ce=Math.sin(dt)*qt*(l?1.5:1),ce<.12&&(ce=.12+(.12-ce)*.7),re=S()*1}let pe=J-.25*x()*x(),Ne=x()*p,Ze=Math.acos(x()*2-1),ct=(l?1.3:1.75)+Math.pow(x(),.8)*(l?1.25:2.15),Ye=h(Math.sin(Ze)*Math.cos(Ne)*ct*(l?.85:1.25),Math.cos(Ze)*ct,Math.sin(Ze)*Math.sin(Ne)*ct);Ye.y<0?Ye.y*=.4:l&&(Ye.y*=1.4);let Ct="",Qe=J>.84?.1+.04*x():.14+.04*x(),gt=x()*100,bt=x(),tn=Math.pow(x(),2.6),en=.62+.45*bt+1*tn,Ke=.42+1.9*tn;Se.push({g:J,auf:Math.max(0,J-pe),reise:Qe,ab:h(j,ce,re),heim:h(),weit:Ye,k:gt,gr:en,hell:Ke,text:Ct,versteckt:!W,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),ea[H*2+1]=1}Se.forEach(function(H){let D=H.k*.6180339%1;H.geb=d(Math.min(.74*D,.06+1.5*(H.g-H.reise)-.1),0,.74)}),yn.setAttribute("position",new St(xi,3).setUsage(Xi)),yn.setAttribute("aA",new St(Vn,1).setUsage(Xi)),yn.setAttribute("aG",new St(Gn,1)),yn.setAttribute("aEnde",new St(ea,1)),yn.setAttribute("aS",new St(Yi,1).setUsage(Xi));for(let H=0;H<Tn;H++)Gn[H*2]=Gn[H*2+1]=Se[H].gr;let O=new Float32Array(Tn*2);for(let H=0;H<Tn;H++)O[H*2]=O[H*2+1]=Se[H].k;yn.setAttribute("aK",new St(O,1))})();let th=(function(){let c=_=>new Ht(Object.assign({uniforms:Zi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:li+xr+jr+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Dn)),g=new hr(yn,c(!0)),y=new Ns(yn,c(!1));return g.frustumCulled=y.frustumCulled=!1,g.renderOrder=y.renderOrder=7,vn.add(g,y),Je.ideenGroesse=g.material.uniforms.uGroesse,{punkte:g,striche:y}})(),ta=(function(){let c=l?3200:8200,g=new Float32Array(c*3),y=new Float32Array(c),_=new Float32Array(c),P=new Float32Array(c);for(let j=0;j<c;j++){let ce=K-12+x()*(De-K+26),re=ce<3,pe=(re?5.2:5)+Math.pow(x(),.65)*17,Ne=x()*p;re&&Math.sin(Ne)*pe>1.2&&(Ne=-Ne),g.set([Math.cos(Ne)*pe+Fe*f(1,9,ce),-ce,Math.sin(Ne)*pe],j*3),y[j]=x()*100,_[j]=(.2+x()*.42)*(1+1.6*f(0,De,ce)),P[j]=ce<0?0:f(0,20,ce)*(x()<.55?1:0)}let O=new _n;O.setAttribute("position",new St(g,3)),O.setAttribute("aK",new St(y,1)),O.setAttribute("aH",new St(_,1)),O.setAttribute("aF",new St(P,1));let H={value:1},D=()=>{let j=new hr(O,new Ht(Object.assign({uniforms:Zi(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:H,uDa:{value:1}}),vertexShader:li+xr+jr+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Dn)));return j.frustumCulled=!1,j.renderOrder=1,vn.add(j),j},W=D(),J=D();return J.visible=!1,Je.leereGroesse=H,{a:W,b:J}})(),ja=(function(){let c=l?1300:3400,g=l?8:20,y=l?260:620,_=c+g+y,P=new Float32Array(_*3),O=new Float32Array(_),H=new Float32Array(_),D=new Float32Array(_);for(let pe=0;pe<c;pe++){let Ne=x()<.2,Ze=Ne?K-5+x()*(pt+5-K+5):K-3+x()*(ze+.5-K+3),ct=Ne?3.8+x()*5.4:.3+3.3*x(),Ye=x()*p,Ct=Math.cos(Ye)*ct,Qe=Math.sin(Ye)*ct;Qe>.8&&Math.abs(Ct)<2.4&&(Qe=-Qe),P.set([Ct,-Ze,Qe],pe*3),O[pe]=x()*100,H[pe]=.35+.9*Math.pow(x(),2.2)}{let pe=(Ze,ct)=>{let Ye=Math.sin(Ze*12.9898+ct*78.233)*43758.5453;return Ye-Math.floor(Ye)},Ne=(Me+st)/2;for(let Ze=0;Ze<g;Ze++){let ct=c+Ze,Ye=pe(Ze,1)*2-1,Ct=pe(Ze,2)*p,Qe=Math.sqrt(1-Ye*Ye),gt=4.3+1.2*pe(Ze,3),bt=Qe*Math.cos(Ct),tn=Qe*Math.sin(Ct)*.8,en=Ye;en>.55&&(en=-en),P.set([bt*gt,-Ne+tn*gt,en*gt],ct*3),O[ct]=pe(Ze,4)*100,H[ct]=4+3*pe(Ze,5)}for(let Ze=0;Ze<y;Ze++){let ct=c+g+Ze,Ye=pe(Ze,6)*p,Ct=(pe(Ze,7)<.7?.17:.5)*Math.sqrt(pe(Ze,8)),Qe=pt+.2+pe(Ze,9)*(ze+.1-pt-.2);P.set([Math.cos(Ye)*Ct,-Qe,Math.sin(Ye)*Ct],ct*3),O[ct]=pe(Ze,10)*100,H[ct]=1,D[ct]=1}}let W=new _n;W.setAttribute("position",new St(P,3)),W.setAttribute("aK",new St(O,1)),W.setAttribute("aH",new St(H,1)),W.setAttribute("aT",new St(D,1));let J={value:1},j=()=>{let pe=new hr(W,new Ht(Object.assign({uniforms:Zi(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:J,uHell:{value:1}}),vertexShader:li+xr+jr+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Z).toFixed(4)}, ${Math.sin(Z).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Dn)));return pe.frustumCulled=!1,pe.renderOrder=2,vn.add(pe),pe},ce=j(),re=j();return re.visible=!1,Je.staubGroesse=J,{a:ce,b:re}})(),na=new ln(new jo(150,40,20),new Ht({side:oi,depthWrite:!1,depthTest:!1,blending:pr,transparent:!0,uniforms:Zi(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:li+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));na.renderOrder=0,na.frustumCulled=!1,vn.add(na);function nh(){let c=new ln(new Ai(1,1),new Ht(Object.assign({uniforms:{uZeit:Je.uZeit,uSp:Je.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ae(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:li+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Dn)));return c.frustumCulled=!1,c.renderOrder=9,vn.add(c),c}function ih(c,g,y,_,P){let O=c.material.uniforms,H=2*(_*3.2+36);O.uKern.value=y,O.uHof.value=_,O.uPx.value=H,c.position.copy(g),c.scale.setScalar(H*P)}let ia=nh(),vl=nh(),Cd=h(Fe,-De,0),ks=1,sa=new ps;sa.position.set(B.z,-B.x,0);let ra=U(R).map(c=>new Ae(c[1]-B.z,-(c[0]-B.x))),Pd=(function(){let c=new ka(ra),g=new Qo(c,{depth:2*ks-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return g.translate(0,0,-ks+.07),g.computeVertexNormals(),g})(),Id=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,sh=new $n(4,4,{type:bi,depthBuffer:!1}),_r=new Ht({transparent:!0,depthWrite:!1,depthTest:!1,side:ts,uniforms:{tHinter:{value:sh.texture},uAufl:{value:new Ae(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new z},uZeit:Je.uZeit,uSp:Je.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:li+Id+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Ld=new Ht(Object.assign({side:oi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Id+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Dn)),eo=new ln(Pd,_r),rh=new ln(Pd,Ld);eo.renderOrder=12,rh.renderOrder=8;let to=(function(){let c=[],g=[],y=[];for(let D=0;D<3;D++){let W=ra[D],J=ra[(D+1)%3];y.push([W.x,W.y,ks,J.x,J.y,ks])}for(let D=0;D<3;D++){let W=ra[D];y.push([W.x,W.y,ks,W.x,W.y,-ks])}for(let D=0;D<3;D++){let W=ra[D],J=ra[(D+1)%3];y.push([W.x,W.y,-ks,J.x,J.y,-ks])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];y.forEach((D,W)=>{let J=W<3?_[W]:W<6?.54:[.7,.8,.9][W-6],j=W<3?P[W]:W<6?.7:[.8,.9,1][W-6];c.push(...D),g.push(J,j)});let O=new _n;O.setAttribute("position",new wn(c,3)),O.setAttribute("aL",new wn(g,1));let H=new Ns(O,new Ht(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Dn)));return H.renderOrder=13,H})();sa.add(rh,eo,to),vn.add(sa);let aa=new _n,ah=new Float32Array((G+1)*2*3),oh=new Float32Array((G+1)*2*3),lh=new Float32Array((G+1)*2),xl=new Ot;{let c=[];for(let g=0;g<G;g++){let y=g*2;c.push(y,y+1,y+2,y+1,y+3,y+2)}aa.setIndex(c);for(let g=0;g<=G;g++)m((g-.5)/(G-1),xl).lerp(L,.35),oh.set([1,.97,.92],g*6),oh.set([xl.r,xl.g,xl.b],g*6+3),lh[g*2]=0,lh[g*2+1]=1}aa.setAttribute("position",new St(ah,3).setUsage(Xi)),aa.setAttribute("color",new St(oh,3)),aa.setAttribute("aD",new St(lh,1));let no=new ln(aa,new Ht(Object.assign({side:Jn,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Je.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Dn)));no.frustumCulled=!1,no.renderOrder=10,vn.add(no);function Dd(c){for(let y=0;y<=G;y++){let _=c[Math.min(y,G-1)],P=c[Math.max(y-1,0)],O=(y/G-.5)*2*.07;ah.set([_.ein[1]+O,-_.ein[0],0],y*6);let H=(_.aus[1]+P.aus[1])/2,D=-(_.aus[0]+P.aus[0])/2,W=y===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:y===G?P.aus[1]+(P.aus[1]-c[G-2].aus[1])*.5:H,J=y===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:y===G?-P.aus[0]-(P.aus[0]-c[G-2].aus[0])*.5:D;ah.set([W,J,0],y*6+3)}aa.attributes.position.needsUpdate=!0}Dd(xe),_r.uniforms.uEin.value.set(xe[0].ein[1],-xe[0].ein[0],0);let Hs=h((xe[0].aus[1]+xe[G-1].aus[1])/2,-(xe[0].aus[0]+xe[G-1].aus[0])/2,0),_s=new ln(new Ai(15,15),new Ht(Object.assign({uniforms:{uZeit:Je.uZeit,uSp:Je.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:li+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Dn)));_s.position.copy(Hs),_s.frustumCulled=!1,_s.renderOrder=14,vn.add(_s);let is=new ln(new Ai(56,56),new Ht(Object.assign({side:Jn,uniforms:{uSp:Je.uSp,uZeit:Je.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:li+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Dn)));is.position.copy(Hs),is.frustumCulled=!1,is.renderOrder=14,vn.add(is);let Ud=[eo,_s,is];function Pg(c){let g=[];for(let y=0;y<G;y++)g.push(q(c,A(Xt(y)))||xe[y]);zn(g,et),vi.needsUpdate=!0,Ci.needsUpdate=!0,Dd(g)}let Ig=new nl;function ch(c){let g=Ig.load(c);return g.colorSpace=ai,g.anisotropy=4,g}let _l=new Oa(new Uint8Array([6,7,10,255]),1,1);_l.needsUpdate=!0,Oe.forEach(function(c){let g=new ps;g.position.set(Fe,-c.s,0),vn.add(g);let y=new ln(new Ai(c.b,c.h),new Ht({transparent:!0,depthWrite:!1,depthTest:!1,blending:Yc,blendSrc:Kc,blendDst:Ua,uniforms:{uBild:{value:_l},uBild2:{value:_l},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Je.uZeit,uSp:Je.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:li+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));y.renderOrder=15,y.frustumCulled=!1;let _=new ln(new Ai(c.b+5,c.h+5),new Ht(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Ae(c.b/(c.b+5),c.h/(c.h+5))},uZeit:Je.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Dn)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,g.add(_,y);let P=new ln(is.geometry,is.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,g.add(P),c.ring=P,c.moment=-99,c.gruppe=g,c.flaeche=y.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Fd=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),oa=[],yl=0,Ml=0,Lg=ch(Fd[0]);Oe[0].flaeche.uBild.value=Lg;let Dg=ch("/assets/img/ref-golf-film.webp");Oe[1].flaeche.uBild.value=Dg;let _i=null,io=null;function Ug(){_i||(_i=document.createElement("video"),_i.muted=!0,_i.loop=!0,_i.playsInline=!0,_i.setAttribute("playsinline",""),_i.preload="auto",_i.src="/assets/img/ref-golf-film.mp4",_i.addEventListener("playing",function(){io||(io=new Vo(_i),io.colorSpace=ai,Oe[1].flaeche.uBild2.value=io)}))}let Fg=new $n(4,4,{type:bi,samples:l?0:4}),yr=new Qu(Ln,Fg);yr.addPass(new ju(vn,Rt));let Li=new Ja(new Ae(256,256),.5,.6,.78);yr.addPass(Li),(function(){let c=[1.36,2.45,3.53,4.6,5.7];Li.separableBlurMaterials.forEach(g=>g.dispose()),Li.separableBlurMaterials=c.map(function(g){let y=Math.ceil(g*3)+1,_=Li.getSeperableBlurMaterial(y),P=[];for(let O=0;O<y;O++)P.push(Math.exp(-.5*O*O/(g*g)));return _.uniforms.gaussianCoefficients.value=P,_}),Li.threshold=.6,Li.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=Li.compositeMaterial;Li.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ae(1,1))};let g=(P,O)=>`bik(blurTexture${P}, vUv, uTexel[${O}])`,y=P=>`texture2D(blurTexture${P}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${y(1)} + bloomFactors[1] * ${l?y(2):g(2,1)} + bloomFactors[2] * ${g(3,2)}
        + bloomFactors[3] * ${g(4,3)} + bloomFactors[4] * ${g(5,4)}); }`,c.needsUpdate=!0;let _=Li.setSize.bind(Li);Li.setSize=function(P,O){_(Math.max(8,Math.round(P*Qr)),Math.max(8,Math.round(O*Qr))),Li.renderTargetsVertical.forEach((H,D)=>{c.uniforms.uTexel.value[D].set(1/H.width,1/H.height)})}})(),Ln.toneMapping=Ga,Ln.toneMappingExposure=1,yr.addPass(new eh);let uh=new $a({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});yr.addPass(uh);function Ng(c){let g=c==="p",y=g?4:8,_=null,P,O,H,D,W,J,j,ce,re,pe,Ne,Ze=[],ct=!1,Ye=!1,Ct=!1,Qe=0,gt=0;try{ct=sessionStorage.getItem("lw-ton")==="aus"}catch{}let bt=g?.8:.75,tn=()=>ct||Ct?0:bt*(1-.8*Qe)*(1-.85*gt),en=ie=>440*Math.pow(2,(ie-69)/12),Ke=0,dt=0,qt=0,ve=0,Ie=0,nt=0,ye=0,Be=0,Te=0;function tt(ie,fe){let me=Math.floor(_.sampleRate*ie),je=_.createBuffer(2,me,_.sampleRate);for(let Tt=0;Tt<2;Tt++){let It=je.getChannelData(Tt);for(let nn=0;nn<me;nn++)It[nn]=(Math.random()*2-1)*(fe?Math.pow(1-nn/me,fe):1)}return je}let it={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Nt=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Yt=["F","C","Dm","Bb"],mn={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Fn=[50,53,55,57,60,62,65,67,69,72,74,77,79,81,84],Zn=60/76/4,Mi=0,Ts=0,As="Dm",Qs=!0,js=0,Tr=0,va=0,hs=[],zt=[38,45,50,52,57,62,64,69],Rn=[38,45,50,54,57,62,64,69],Mn=[38,45,50,54,57,62,66,69],ii=[33,45,52,57,61,64,69,73],xn=[Mn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],ii],ne=[50,52,54,57,59,62,64,66,69,71,74,76,78,81,83],Pt=0,Nn=0,fn=0,ci=2.5,Yn=g?it.Dm.pad:zt;function ui(){let ie=window.AudioContext||window.webkitAudioContext;if(!ie)return!1;_=new ie,P=_.createGain(),P.gain.value=0;let fe=_.createDynamicsCompressor();fe.threshold.value=-16,fe.ratio.value=4,fe.attack.value=.01,fe.release.value=.3,H=_.createAnalyser(),H.fftSize=1024,P.connect(fe),fe.connect(H),H.connect(_.destination),O=_.createConvolver(),O.buffer=tt(4.2,2.4);let me=_.createGain();me.gain.value=.55,O.connect(me),me.connect(P),W=_.createBiquadFilter(),W.type="lowpass",W.frequency.value=220,W.Q.value=.4,W.connect(P),W.connect(O),D=_.createGain(),D.gain.value=1,D.connect(W),J=_.createOscillator(),J.frequency.value=5,j=_.createGain(),j.gain.value=0,J.connect(j),j.connect(D.gain),J.start();for(let It=0;It<y;It++){let nn=_.createGain();nn.gain.value=0,nn.connect(D);let On=[-6,7].map(function(wi){let bn=_.createOscillator();return bn.type="sawtooth",bn.frequency.value=en(Yn[It]),bn.detune.value=wi+(It-y/2)*1.3,bn.connect(nn),bn.start(),bn}),Kn=_.createOscillator(),si=_.createGain();Kn.frequency.value=.05+It*.021,si.gain.value=.008,Kn.connect(si),si.connect(nn.gain),Kn.start(),Ze.push({g:nn,os:On})}Ne=tt(2,0);let je=_.createBufferSource();je.buffer=Ne,je.loop=!0,re=_.createBiquadFilter(),re.type="bandpass",re.frequency.value=500,re.Q.value=.7,ce=_.createGain(),ce.gain.value=0,je.connect(re),re.connect(ce),ce.connect(P),ce.connect(O);let Tt=_.createBiquadFilter();return Tt.type="highpass",Tt.frequency.value=4200,pe=_.createGain(),pe.gain.value=0,je.connect(Tt),Tt.connect(pe),pe.connect(P),pe.connect(O),je.start(),!0}function Ji(ie,fe,me){Yn=ie,Ze.forEach((je,Tt)=>je.os.forEach(It=>It.frequency.setTargetAtTime(en(ie[Tt]),me,fe)))}function fs(ie,fe,me){Ze.forEach((je,Tt)=>je.g.gain.setTargetAtTime(ie[Tt]||0,me,fe))}function vt(ie,fe,me,je,Tt,It,nn){if(!Ye||ct||!(fe>0))return;let On=Math.max(_.currentTime,me||0),Kn=en(ie),si=je||1.6,wi=Tt||.006,bn=_.createGain();bn.gain.setValueAtTime(1e-4,On),bn.gain.exponentialRampToValueAtTime(fe,On+wi),bn.gain.exponentialRampToValueAtTime(1e-4,On+wi+si);let xa=_.createBiquadFilter();xa.type="lowpass",xa.frequency.value=Math.min(9e3,Kn*(It||4)),xa.Q.value=.3,xa.connect(bn);let Mo=_.createOscillator();Mo.type=nn||"triangle",Mo.frequency.value=Kn,Mo.connect(xa);let bo=_.createOscillator(),ef=_.createGain();bo.type="sine",bo.frequency.value=Kn*2,ef.gain.value=.16,bo.connect(ef),ef.connect(xa);let tf=bn;if(_.createStereoPanner){let sf=_.createStereoPanner();sf.pan.value=Math.random()-.5,bn.connect(sf),tf=sf}let nf=_.createGain();nf.gain.value=.55,tf.connect(nf),nf.connect(P),tf.connect(O),Mo.start(On),bo.start(On),Mo.stop(On+wi+si+.1),bo.stop(On+wi+si+.1)}function cn(ie,fe,me,je){if(!Ye||ct||!(fe>0))return;let Tt=Math.max(_.currentTime,me||0),It=_.createOscillator(),nn=_.createGain();It.type="sine",It.frequency.value=en(ie),nn.gain.setValueAtTime(1e-4,Tt),nn.gain.exponentialRampToValueAtTime(fe,Tt+.012),nn.gain.exponentialRampToValueAtTime(1e-4,Tt+je),It.connect(nn),nn.connect(P),It.start(Tt),It.stop(Tt+je+.1)}function Qt(ie,fe,me,je,Tt,It,nn){if(!Ye||ct||!(ie>0))return;let On=Math.max(_.currentTime,fe||0),Kn=nn||.01,si=_.createBufferSource(),wi=_.createBiquadFilter(),bn=_.createGain();si.buffer=Ne,si.loop=!0,wi.type=je,wi.frequency.value=Tt,wi.Q.value=It||.7,bn.gain.setValueAtTime(1e-4,On),bn.gain.exponentialRampToValueAtTime(ie,On+Kn),bn.gain.exponentialRampToValueAtTime(1e-4,On+Kn+me),si.connect(wi),wi.connect(bn),bn.connect(P),bn.connect(O),si.start(On),si.stop(On+Kn+me+.1)}function Bn(){if(ct||!_&&!ui())return!1;if(_.state==="suspended"&&_.resume(),!Ye){Ye=!0,P.gain.setTargetAtTime(tn(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Ut(){return Ke<=1?"Dm":Ke===2?"As":Ke===3?Nt[qt]:Ke===4?"Cs":Yt[Math.floor(Math.max(0,va-1)/2)%4]}function Q(ie){let fe=Ts%16;fe===0&&Ke===5&&va++;let me=Ut();(me!==As||Qs)&&(As=me,Qs=!1,Ji(it[As].pad,.12,ie));let je=it[As],Tt=1-nt;if(hs.length){let It=hs.shift();vt(It[0],It[1],ie,It[2]),It[3]&&vt(It[3],It[1]*.5,ie+Zn,It[2])}else if(js>0&&Ke<=2){js--;let It=d(Math.floor(dt*Fn.length)+[0,1,0,2][Tr++%4]-1,0,Fn.length-1);vt(Fn[It],.05+.04*dt,ie,1.1)}if(Ke===0)fe%8===0&&Math.random()<.5&&vt(je.toene[Math.floor(Math.random()*4)],.04,ie,2.6);else if(Ke===1)fe%8===0&&!js&&Math.random()<.5&&vt(je.toene[Math.floor(Math.random()*3)]-12,.04,ie,2.4);else if(Ke===2)fe%4===0&&vt(fe%8?69:57,.03+.05*Ie,ie,.9),fe%8===0&&cn(33,.08+.1*Ie,ie,.8);else if(Ke===3||Ke===4){(fe===0||fe===8)&&cn(je.pad[0]<34?je.pad[0]+12:je.pad[0],.12+.012*qt,ie,1.4);let It=Ke===4&&ve>.5&&ye>.2;if(ye>.06?It||fe%2===0:fe%4===0&&Math.random()<.6){let nn=Tr++;vt(je.toene[[0,1,2,3,2,1][nn%6]]+(Ke===4&&nn%12>5?12:0),(.028+.03*ye)*(1+.5*ve),ie,1)}Ke===4&&fe%4===0&&cn(36,.05+.12*ve,ie,.5)}else{(fe===0||fe===8||fe===14)&&cn(je.pad[0]+12,(fe===14?.1:.16)*(.4+.6*Tt),ie,1.3),(fe===0||fe===8)&&ye>.05&&cn(31,.16*Math.min(1,ye*2)*Tt,ie,.22);let It=Tr++;if((ye>.06?fe%2===0:fe%4===0)&&vt(je.toene[[0,2,1,3,2,1,3,2][It%8]]+(It%16>7?12:0),(.022+.03*ye)*(.3+.7*Tt),ie,1.1),fe===0||fe===8){let nn=mn[As];nn&&vt(nn[Math.max(0,va-1)%2*2+(fe?1:0)],.05*(.5+.5*Tt),ie,2.6,.03,3)}}Ts++}function Ue(ie,fe){if(Be+=ie,Be>.15){Be=0;let me=Ke===0?240:Ke===1?240+420*dt:Ke===2?700+500*Ie:Ke===3?900+150*qt:Ke===4?2100+1500*ve:500+2900*(1-.75*nt),je=Ke<=1?.6+.3*dt:Ke===2?.95:Ke===3?.8+.04*qt:Ke===4?1.1+.2*ve:1.15-.45*nt;W.frequency.setTargetAtTime(me+2400*Te,fe,.4),fs([.1,.085,.075,.065].map(Tt=>Tt*je),.6,fe)}for(Mi<fe-.5&&(Mi=fe+.02);Mi<fe+.14;)Q(Mi),Mi+=Zn}function lt(ie,fe){let me=Ke===4?f(.93,1,ve):0;Ke===5&&(Nn+=ie,Nn>9&&(Nn=0,Pt=(Pt+1)%xn.length));let je=Ke<=2?zt:Ke===3?qt>=5?Mn:qt>=2?Rn:zt:Ke===4?ii:xn[Pt];if(je!==Yn&&Ji(je,Ke===5?.8:.5,fe),Be+=ie,Be>.12){Be=0;let Tt=[.085,.075,.07,.06,.055,.05,.045,.04],It=Tt.map(function(On,Kn){let si=Ke===0?Kn<2?.5:0:Ke===1?Kn<2?.5+.3*dt:d(dt*7-(Kn-2),0,1)*.9:Ke===2?1+.15*Ie:Ke===3?1+.05*qt:Ke===4?(1.25+.35*ve)*(1-.75*me):(1.2-.6*nt)*(Kn>5?.8:1);return On*si});fs(It,Ke===4?.25:.7,fe);let nn=Ke===0?200:Ke===1?200+700*dt:Ke===2?950+400*Ie:Ke===3?1100+170*qt:Ke===4?(2400+2200*ve)*(1-.6*me):600+2200*(1-.7*nt);W.frequency.setTargetAtTime(nn+3200*Te,fe,Ke===4?.2:.5),j.gain.setTargetAtTime(Ke===4?.3*ve*(1-me):0,fe,.2),J.frequency.setTargetAtTime(5+5*ve,fe,.3),pe.gain.setTargetAtTime(Ke===4?.05*ve*(1-me):Ke===5?.012*(1-nt):0,fe,.3)}Ke===4&&(fn-=ie,fn<=0&&(fn=.62-.36*ve,cn(33,(.06+.16*ve)*(1-me),fe,.28))),ci-=ie,ci<=0&&Ke!==4&&Ke!==2&&(ci=Ke===5?2+Math.random()*3:3.5+Math.random()*4,vt(Yn[3+Math.floor(Math.random()*5)]+12,(Ke===5?.028:.018)*(1-.5*nt),fe,3.2,.12,3))}return{start:Bn,laeuft:()=>Ye&&!ct,aus:()=>ct,schalte(){ct=!ct;try{sessionStorage.setItem("lw-ton",ct?"aus":"an")}catch{}return ct?(_&&P.gain.setTargetAtTime(0,_.currentTime,.15),Ye=!1):Bn(),!ct},takt(ie,fe,me,je,Tt){if(!Ye||ct)return;let It=_.currentTime;Math.abs((Tt||0)-Qe)>.02&&(Qe=Tt||0,Ct||P.gain.setTargetAtTime(tn(),It,2.2)),Ke=je?5:fe<I.ideen[0]?0:fe<I.ring[0]?1:fe<I.zuend?2:fe<I.linie?3:4,fe<I.loesungen-.02?qt=0:fe>=I.linie&&(qt=8),fe<I.ideen[0]?dt=0:fe>=I.ring[0]&&(dt=1),ve=f(I.linie,$,fe),Ie=f(I.ring[0],I.zuend,fe),nt=f(.84,.97,fe);let nn=Math.min(1,Math.abs(me)*9);ye+=(nn-ye)*(1-Math.exp(-ie*4)),Te*=Math.exp(-ie*.55),ce.gain.setTargetAtTime(nn*(g?.06:.1),It,.12),re.frequency.setTargetAtTime(350+nn*1500,It,.2),g?Ue(ie,It):lt(ie,It)},ereignis(ie,fe){if(!Ye||ct)return;let me=_.currentTime;if(g)if(ie==="idee")dt=d(fe,0,1),js=Math.min(3,js+1);else if(ie==="wunsch"){let je=d(Math.floor(dt*Fn.length),0,Fn.length-1);hs.length<3&&hs.push([Fn[je],.07,2.2,Fn[je]+7])}else if(ie==="ring")Qs=!0,vt(69,.07,me,3,.05),vt(76,.04,me+.1,2.8,.05);else if(ie==="enger")Qt(.035,me,1,"bandpass",1400,.8,2.2);else if(ie==="zuenden2")Ke=3,qt=0,Ts=0,Mi=me+.03,Qs=!0,cn(34,.42,me,2.4),cn(46,.2,me,2),Qt(.1,me,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((je,Tt)=>vt(je,.07,me+.035*Tt,3.4)),Te=.4;else if(ie==="muendung"){qt=Math.max(qt,Math.min(8,fe+1)),Qs=!0;let je=it[Nt[qt]];vt(je.toene[3]+12,.055,me,2.6,.02),cn(je.pad[0]<34?je.pad[0]+12:je.pad[0],.14,me,1.6)}else if(ie==="bruch")Ke=5,va=0,Ts=0,Mi=me+.03,Qs=!0,Tr=0,cn(29,.5,me,3.2),cn(41,.3,me,2.8),Qt(.12,me,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((je,Tt)=>vt(je,.075,me+.03*Tt,4.2)),Te=1;else if(ie==="bahn")hs.length<4&&hs.push([[65,67,69,72,74,77,81][fe%7],.06,2.2]);else if(ie==="werk"){let je=it[As];cn(je.pad[0]+12,.25,me,2.2),Qt(.05,me,2,"highpass",2500,.5,.25),je.toene.concat([je.toene[0]+12,je.toene[2]+12]).forEach((Tt,It)=>vt(Tt+12,.055,me+.04*It,3.6)),Te=.5}else ie==="welle"?hs.length<3&&hs.push([it[As].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):ie==="zuenden"?(vt(74,.09,me,2.6),vt(81,.05,me+.12,2.4)):ie==="funke"?(vt(62,.08,me,2.6),vt(69,.06,me+.14,2.6),vt(74,.05,me+.28,2.8)):ie==="feld"?(vt(77,.04,me,2.4),vt(81,.03,me+.12,2.4)):ie==="tipp"&&vt([72,74,77,79,81,84][fe%6],.018,me,.7);else if(ie==="idee")dt=d(fe,0,1),Qt(.02+.025*dt,me,.22,"bandpass",500+2200*dt,1.4,.04),vt(ne[d(Math.floor(dt*ne.length),0,ne.length-1)],.022+.02*dt,me,1.4,.05,2.5),D.gain.setTargetAtTime(1.18,me,.03),D.gain.setTargetAtTime(1,me+.09,.22);else if(ie==="wunsch"){let je=ne[d(Math.floor(dt*ne.length),0,ne.length-1)];vt(je,.04,me,2.6,.08,2.5),vt(je+7,.02,me+.08,2.4,.08,2.5)}else ie==="ring"?(vt(69,.05,me,3.6,.45,2.5,"sawtooth"),vt(76,.03,me+.1,3.4,.5,2.5,"sawtooth")):ie==="enger"?Qt(.05,me,1,"bandpass",1400,.8,2.2):ie==="zuenden2"?(cn(26,.5,me,2.6),cn(38,.3,me,2.2),Qt(.14,me,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((je,Tt)=>vt(je,.05,me+.02*Tt,4,.15,2.5,"sawtooth")),Te=.5):ie==="muendung"?(qt=Math.max(qt,Math.min(8,fe+1)),vt([62,64,66,69,71,74,76,78][fe%8],.055,me,3.2,.18,2.5,"sawtooth"),cn(38,.1,me,1.6)):ie==="bruch"?(Ke=5,Pt=0,Nn=0,cn(26,.6,me,3.6),cn(38,.35,me,3.2),Qt(.16,me,3.2,"highpass",1800,.5,.01),[50,57,62,66,69,74].forEach((je,Tt)=>vt(je,.05,me+.015*Tt,5,.06,3,"sawtooth")),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(je=>vt(je[0],.075,me+je[1],je[2],.07,3.5,"sawtooth")),Te=1):ie==="bahn"?vt([62,66,69,74,78,81,86][fe%7],.045,me,2.8,.1,2.5):ie==="werk"?(cn(38,.22,me,2.2),Qt(.06,me,2.2,"highpass",2500,.5,.3),Yn.slice(3).forEach((je,Tt)=>vt(je+12,.035,me+.05*Tt,4,.2,2.5,"sawtooth")),Te=.5):ie==="welle"?vt(Yn[4+Math.floor(Math.random()*4)]+12,.035,me,2.6,.06,2.5):ie==="zuenden"?(vt(74,.06,me,2.8,.02,3),vt(81,.03,me+.1,2.6,.02,3)):ie==="funke"?(vt(62,.05,me,3,.05,3),vt(69,.04,me+.15,3,.05,3),vt(74,.035,me+.3,3,.05,3)):ie==="feld"?(vt(74,.03,me,2.4,.03,3),vt(81,.02,me+.12,2.4,.03,3)):ie==="tipp"&&vt([74,76,78,81,83,86][fe%6],.014,me,.7,.02,2.5)},ducke(ie){Ct=ie,_&&Ye&&P.gain.setTargetAtTime(tn(),_.currentTime,ie?.25:.8)},pegel(){if(!H)return 0;let ie=new Float32Array(H.fftSize);H.getFloatTimeDomainData(ie);let fe=0;for(let me=0;me<ie.length;me++)fe+=ie[me]*ie[me];return Math.sqrt(fe/ie.length)},zustand(){return _?_.state:"keiner"},leiser(){return Qe},stille(ie){Math.abs(ie-gt)<.01||(gt=ie,_&&Ye&&!Ct&&P.gain.setTargetAtTime(tn(),_.currentTime,.6))},stilleWert(){return gt}}}let Wt=r!=="o"?Ng(r):(function(){let c=null,g,y,_,P,O=[],H,D,W=!1,J=!1,j=!1,ce=0,re=0,pe=0,Ne=0,Ze=1.5;try{W=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ct=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ye=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Ct=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Qe=0,gt=.55,bt=0,tn=()=>W||j?0:gt*(1-.8*ce)*(1-.85*bt);function en(Ie,nt){let ye=Math.floor(c.sampleRate*Ie),Be=c.createBuffer(2,ye,c.sampleRate);for(let Te=0;Te<2;Te++){let tt=Be.getChannelData(Te);for(let it=0;it<ye;it++)tt[it]=(Math.random()*2-1)*(nt?Math.pow(1-it/ye,nt):1)}return Be}function Ke(){let Ie=window.AudioContext||window.webkitAudioContext;if(!Ie)return!1;c=new Ie,g=c.createGain(),g.gain.value=0;let nt=c.createDynamicsCompressor();nt.threshold.value=-16,nt.ratio.value=4,nt.attack.value=.01,nt.release.value=.3,P=c.createAnalyser(),P.fftSize=1024,g.connect(nt),nt.connect(P),P.connect(c.destination),_=c.createConvolver(),_.buffer=en(3.8,2.6);let ye=c.createGain();ye.gain.value=.6,_.connect(ye),ye.connect(g),y=c.createBiquadFilter(),y.type="lowpass",y.frequency.value=230,y.Q.value=.5,y.connect(g),y.connect(_),ct[0].forEach(function(Te,tt){let it=c.createGain();it.gain.value=0,it.connect(y);let Nt=[-7,6].map(function(Fn){let Zn=c.createOscillator();return Zn.type="sawtooth",Zn.frequency.value=Te,Zn.detune.value=Fn+(tt-2)*1.5,Zn.connect(it),Zn.start(),Zn}),Yt=c.createOscillator(),mn=c.createGain();Yt.frequency.value=.05+tt*.023,mn.gain.value=.012,Yt.connect(mn),mn.connect(it.gain),Yt.start(),O.push({g:it,os:Nt})});let Be=c.createBufferSource();return Be.buffer=en(2,0),Be.loop=!0,D=c.createBiquadFilter(),D.type="bandpass",D.frequency.value=500,D.Q.value=.7,H=c.createGain(),H.gain.value=0,Be.connect(D),D.connect(H),H.connect(g),H.connect(_),Be.start(),!0}function dt(Ie,nt,ye,Be){if(!J||W)return;let Te=c.currentTime+(ye||0),tt=Be||2.4,it=c.createGain();it.gain.setValueAtTime(0,Te),it.gain.linearRampToValueAtTime(nt,Te+.008),it.gain.exponentialRampToValueAtTime(1e-4,Te+tt);let Nt=c.createOscillator();Nt.type="sine",Nt.frequency.value=Ie,Nt.connect(it);let Yt=c.createOscillator(),mn=c.createGain();Yt.type="sine",Yt.frequency.value=Ie*2.76,mn.gain.value=.22,Yt.connect(mn),mn.connect(it);let Fn=it;if(c.createStereoPanner){let Mi=c.createStereoPanner();Mi.pan.value=Math.random()*1.4-.7,it.connect(Mi),Fn=Mi}let Zn=c.createGain();Zn.gain.value=.45,Fn.connect(Zn),Zn.connect(g),Fn.connect(_),Nt.start(Te),Yt.start(Te),Nt.stop(Te+tt+.1),Yt.stop(Te+tt+.1)}function qt(){if(!c)return;let Ie=c.currentTime,nt=[.17,.13,.1*re,.085*re,.07*re];O.forEach((ye,Be)=>{ye.g.gain.setTargetAtTime(nt[Be],Ie,1.4)}),y.frequency.setTargetAtTime(230+2500*Math.pow(re,1.4),Ie,1)}function ve(){if(W||!c&&!Ke())return!1;if(c.state==="suspended"&&c.resume(),!J){J=!0,g.gain.setTargetAtTime(tn(),c.currentTime,.9),qt();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:ve,laeuft:()=>J&&!W,aus:()=>W,schalte(){W=!W;try{sessionStorage.setItem("lw-ton",W?"aus":"an")}catch{}return W?(c&&g.gain.setTargetAtTime(0,c.currentTime,.15),J=!1):ve(),!W},takt(Ie,nt,ye,Be,Te){if(!J||W)return;let tt=c.currentTime;Math.abs((Te||0)-ce)>.02&&(ce=Te||0,j||g.gain.setTargetAtTime(tn(),tt,2.2));let it=Be?(.35+.65*f($+.005,.62,nt))*(1-.72*f(.84,.97,nt)):0;Math.abs(it-re)>.02&&(re=it,qt());let Nt=Math.min(1,Math.abs(ye)*9);if(H.gain.setTargetAtTime(Nt*.16,tt,.12),D.frequency.setTargetAtTime(350+Nt*1500,tt,.2),Ne+=Ie,Ne>13&&(Ne=0,pe=(pe+1)%ct.length,O.forEach((Yt,mn)=>Yt.os.forEach(Fn=>Fn.frequency.setTargetAtTime(ct[pe][mn],tt,1.3)))),Ze-=Ie*(1+Nt*2),Ze<=0){Ze=((Be?.7:1.8)+Math.random()*(Be?1.9:3.2))*(1+2.5*ce);let Yt=Be?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);dt(Ye[Yt]*(pe===1?.943874:1),(Be?.05:.035)*(1-.5*ce),0,3)}},ereignis(Ie,nt){if(!J||W)return;let ye=c.currentTime;if(Ie==="bruch"){let Be=c.createOscillator(),Te=c.createGain();Be.type="sine",Be.frequency.setValueAtTime(96,ye),Be.frequency.exponentialRampToValueAtTime(30,ye+1.5),Te.gain.setValueAtTime(.9,ye),Te.gain.exponentialRampToValueAtTime(1e-4,ye+2),Be.connect(Te),Te.connect(g),Be.start(ye),Be.stop(ye+2.1);let tt=c.createBufferSource(),it=c.createBiquadFilter(),Nt=c.createGain();tt.buffer=en(1.6,1.5),it.type="lowpass",it.frequency.setValueAtTime(8e3,ye),it.frequency.exponentialRampToValueAtTime(160,ye+1.4),Nt.gain.value=.4,tt.connect(it),it.connect(Nt),Nt.connect(g),Nt.connect(_),tt.start(ye),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Yt,mn)=>dt(Yt,.11,.03+mn*.07,4.5)),re=.5,qt()}else if(Ie==="werk"){let Be=c.createOscillator(),Te=c.createGain();Be.type="sine",Be.frequency.setValueAtTime(110,ye),Be.frequency.exponentialRampToValueAtTime(41,ye+1.2),Te.gain.setValueAtTime(.55,ye),Te.gain.exponentialRampToValueAtTime(1e-4,ye+1.6),Be.connect(Te),Te.connect(g),Be.start(ye),Be.stop(ye+1.7);let tt=c.createBufferSource(),it=c.createBiquadFilter(),Nt=c.createGain();tt.buffer=en(1.3,1.8),it.type="lowpass",it.frequency.setValueAtTime(400,ye),it.frequency.exponentialRampToValueAtTime(5200,ye+.5),Nt.gain.value=.16,tt.connect(it),it.connect(Nt),Nt.connect(g),Nt.connect(_),tt.start(ye),(nt?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Yt,mn)=>dt(Yt,.1-mn*.012,.04+mn*.09,4.2))}else if(Ie==="ring"){dt(1174.66,.075,0,3.6),dt(2349.32,.04,.02,3),dt(1760,.035,.09,3.2);let Be=c.createBufferSource(),Te=c.createBiquadFilter(),tt=c.createGain();Be.buffer=en(1.1,1.6),Te.type="bandpass",Te.Q.value=3,Te.frequency.setValueAtTime(700,ye),Te.frequency.exponentialRampToValueAtTime(2600,ye+.7),tt.gain.setValueAtTime(1e-4,ye),tt.gain.exponentialRampToValueAtTime(.04,ye+.12),tt.gain.exponentialRampToValueAtTime(1e-4,ye+1),Be.connect(Te),Te.connect(tt),tt.connect(g),tt.connect(_),Be.start(ye)}else if(Ie==="enger"){let Be=c.createBufferSource(),Te=c.createBiquadFilter(),tt=c.createGain();Be.buffer=en(3.2,.6),Te.type="bandpass",Te.Q.value=7,Te.frequency.setValueAtTime(420,ye),Te.frequency.exponentialRampToValueAtTime(1900,ye+3),tt.gain.setValueAtTime(1e-4,ye),tt.gain.exponentialRampToValueAtTime(.06,ye+1.6),tt.gain.exponentialRampToValueAtTime(1e-4,ye+3.2),Be.connect(Te),Te.connect(tt),tt.connect(g),tt.connect(_),Be.start(ye),[587.33,880].forEach((it,Nt)=>dt(it,.028,.3+Nt*.5,3.6)),[[293.66,.034],[440,.014]].forEach(function(it){let Nt=c.createOscillator(),Yt=c.createGain();Nt.type="sine",Nt.frequency.setValueAtTime(it[0],ye),Nt.frequency.exponentialRampToValueAtTime(it[0]*4,ye+2.9),Yt.gain.setValueAtTime(1e-4,ye),Yt.gain.exponentialRampToValueAtTime(it[1],ye+2.2),Yt.gain.exponentialRampToValueAtTime(1e-4,ye+3.1),Nt.connect(Yt),Yt.connect(g),Yt.connect(_),Nt.start(ye),Nt.stop(ye+3.2)})}else if(Ie==="zuenden2"){let Be=c.createOscillator(),Te=c.createOscillator(),tt=c.createGain();Be.type="sine",Te.type="triangle",Be.frequency.setValueAtTime(98,ye),Be.frequency.exponentialRampToValueAtTime(65.41,ye+1.2),Te.frequency.setValueAtTime(196,ye),Te.frequency.exponentialRampToValueAtTime(130.81,ye+1.2);let it=c.createGain();it.gain.value=.25,Te.connect(it),it.connect(tt),tt.gain.setValueAtTime(1e-4,ye),tt.gain.exponentialRampToValueAtTime(.38,ye+.03),tt.gain.exponentialRampToValueAtTime(1e-4,ye+1.5),Be.connect(tt),tt.connect(g),tt.connect(_),Be.start(ye),Te.start(ye),Be.stop(ye+1.6),Te.stop(ye+1.6);let Nt=c.createBufferSource(),Yt=c.createBiquadFilter(),mn=c.createGain();Nt.buffer=en(.9,2.4),Yt.type="lowpass",Yt.frequency.setValueAtTime(5200,ye),Yt.frequency.exponentialRampToValueAtTime(260,ye+.8),mn.gain.value=.13,Nt.connect(Yt),Yt.connect(mn),mn.connect(g),mn.connect(_),Nt.start(ye),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Fn,Zn)=>dt(Fn[0],Fn[1],.02+Zn*.045,4.2))}else if(Ie==="muendung"){let Be=Ye[2+nt%8];dt(Be,.05,0,3.4),dt(Be*1.5,.018,.06,2.6);let Te=c.createOscillator(),tt=c.createGain();Te.type="sine",Te.frequency.value=Be/4,tt.gain.setValueAtTime(1e-4,ye),tt.gain.exponentialRampToValueAtTime(.07,ye+.12),tt.gain.exponentialRampToValueAtTime(1e-4,ye+1.6),Te.connect(tt),tt.connect(g),Te.start(ye),Te.stop(ye+1.7)}else if(Ie==="zuenden")dt(1174.66,.11,0,3.6),dt(2349.32,.035,.015,2.2),dt(1760,.045,.11,3.2);else if(Ie==="welle")dt(Ye[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Ie==="tipp")dt(Ye[4+nt%9],.016,0,.8);else if(Ie==="funke")dt(1174.66,.09,0,3),dt(1760,.06,.12,3.4);else if(Ie==="feld")dt(1174.66,.045,0,2.6),dt(1760,.03,.12,2.8);else if(Ie==="bahn")dt(Ye[2+nt%7],.04,0,2.2);else if(Ie==="idee")Qe=d(nt,0,1),dt(Ct[Math.min(Ct.length-1,Math.floor(Qe*Ct.length))],.03+.03*Qe,0,1.2);else if(Ie==="wunsch"){let Be=Ct[Math.min(Ct.length-1,Math.floor(Qe*Ct.length))];dt(Be,.05,0,2.6),dt(Be*1.5,.02,.07,2.2)}},ducke(Ie){j=Ie,c&&J&&g.gain.setTargetAtTime(tn(),c.currentTime,Ie?.25:.8)},pegel(){if(!P)return 0;let Ie=new Float32Array(P.fftSize);P.getFloatTimeDomainData(Ie);let nt=0;for(let ye=0;ye<Ie.length;ye++)nt+=Ie[ye]*Ie[ye];return Math.sqrt(nt/Ie.length)},zustand(){return c?c.state:"keiner"},leiser(){return ce},stille(Ie){Math.abs(Ie-bt)<.01||(bt=Ie,c&&J&&!j&&g.gain.setTargetAtTime(tn(),c.currentTime,.6))},stilleWert(){return bt}}})();function ys(c){let g=c.length,y=[];for(let _=0;_<g;_++){let P=c[Math.max(0,_-1)],O=c[Math.min(g-1,_+1)],H=(O[1]-P[1])/(O[0]-P[0]);if(_>0&&_<g-1){let D=(c[_][1]-P[1])/(c[_][0]-P[0]),W=(O[1]-c[_][1])/(O[0]-c[_][0]);H=D*W<=0?0:Math.sign(D)*Math.min(Math.abs(H),3*Math.abs(D),3*Math.abs(W))}y.push(H)}return function(_){let P=0;for(;P<g-2&&_>c[P+1][0];)P++;let O=c[P],H=c[P+1],D=H[0]-O[0],W=d((_-O[0])/D,0,1),J=W*W,j=J*W;return(2*j-3*J+1)*O[1]+(j-2*J+W)*D*y[P]+(-2*j+3*J)*H[1]+(j-J)*D*y[P+1]}}let Bg=1.35,Nd=.25,hh=[5,5],fh=null,so=null,Bd=null,Od=null,zd=null,kd=null,Hd=null,Vd=null,Gd=null,la=45,Og=112;function zg(){let c=Rt.aspect,g=Math.tan(la*Math.PI/360),y=c<.8;hh=Oe.map(Ne=>Math.max(Ne.b/((y?.94:.7)*2*g*c),Ne.h/(.62*2*g)));let[_,P]=Oe,O=hh,H=De,D=I,W=y?1.25:1;so=ys([[0,K],[D.auftakt,K+.1],[D.ideen[0],Me],[.106,Me+(st-Me)*.205],[.13,Me+(st-Me)*.494],[.152,Me+(st-Me)*.759],[D.ideen[1],st],[D.zuend,pt],[D.schuss,pt+wt],[D.loesungen,pt+wt+.55],[D.linie,_e(At-1)+.35],[.32,-2.3],[.347,-1.15],[D.eintritt,ze-.05],[D.bruch,0],[.378,3.4],[.392,5.2],[D.faecher,7.6],[D.lenken[0],T],[D.lenken[1],X],[D.bahnen,X+2.2],[.62,_.oben_s-2.8],[D.werk1[0],_.oben_s],[D.werk1[1],_.unten_s+.4],[D.werk1[2],_.unten_s+1.3],[D.andere,_.unten_s+4.8],[.762,P.oben_s-3.85],[D.werk2[0],P.oben_s],[D.werk2[1],P.unten_s+.4],[D.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,H-2.5],[D.schluss,H],[.945,H+1.5],[1,H+3]]);let J=y?.74:1,j=[[0,.05,4.4],[D.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[D.ideen[1],.03,6.4],[.1815,-.02,5.95],[D.zuend,-.06,5],[D.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ne=>[Ne[0],so(Ne[0])-Ne[1]*2*Ne[2]*J*g,Ne[2]*J]),ce=Ne=>[Ne,so(Ne)-Bg];fh=ys(j.map(Ne=>[Ne[0],Ne[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ce(.408),ce(D.faecher),ce(D.lenken[0]),ce(D.lenken[1]),ce(D.bahnen),ce(.62),[.638,_.s-2.9],[D.werk1[1],_.s-.12],[D.werk1[2],_.s+.45],ce(D.andere),ce(.762),[.779,P.s-3],[D.werk2[1],P.s-.12],[D.werk2[2],P.s+.45],ce(.875),[.915,H-3.2],[.935,H-.1],[1,H]]));let re=y?(6*Re+1.6)/(2*g*c):Math.max(d(innerHeight/(224*g)*.93,6.4,9.2),4.9/(g*c)),pe=6.2;Og=y?0:112,Bd=ys(j.map(Ne=>[Ne[1],Ne[2]]).concat([[-3.3,6.3*J],[-1.6,(y?5.3:6)*W],[-.4,(y?5.35:5.45)*W],[1.5,5.6*W],[4.2,re*.94],[6.5,re],[_.s-6.2,re],[_.s-1.6,O[0]],[_.s+.8,O[0]],[_.s+5.5,re],[P.s-6.5,re],[P.s-1.6,O[1]],[P.s+.8,O[1]],[H-2,pe],[H,pe]])),Od=ys([[K-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[H,0]]),zd=ys([[K-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[H-6,.5],[H-1,0],[H,0]]),kd=ys([[K-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[H-6,1.5],[H-1,0],[H,0]]),zl=Dp(),Hd=ys([[K-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Fe],[H,Fe]]),Vd=ys([[K-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Fe],[H,Fe]]),Gd=ys([[K-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[H-3,.4],[H-.5,.17],[H,.17]]),Nd=.04*2*4.5*J*g*c,Je.uRadK.value=y?.85:1,En(y),Jg()}let zi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let g=c.getAttribute("data-lw-st").split(",");return{el:c,von:+g[0],bis:+g[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(y=>({el:y,ab:+y.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Wd=zi.find(c=>c.ort==="anfrage"),bl=Wd?Wd.von:.935;function qd(c){let g=zi.length?zi[0].ort:"";return zi.forEach(y=>{y.ort&&c>=y.von-.004&&(g=y.ort)}),g}let Xd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Sl=e.querySelector(".lw-weg");function Zd(){return Math.max(1,(Sl?Sl.offsetHeight:i.scrollHeight)-innerHeight)}function kg(c,g){let y=innerHeight;zi.forEach((_,P)=>{let O=1/Mh(_.von),H=1/Mh(_.bis),D=_.von<=0?1:f(_.von-.004*O,_.von+.012*O,c),W=_.bis>=1?1:1-f(_.bis-.012*H,_.bis+.004*H,c),J=Math.min(D,W);if(J<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let j=J;if(_.bleibt){let re=1-f(_.bis+.03*H,_.bis+.044*H,c),pe=Math.min(D,re);j=Math.max(J,pe);let Ne=j>.001?J/j:0;_.el.style.setProperty("--lw-rest",Ne.toFixed(3)),_.el.style.setProperty("--lw-glanz",d((pe-J)*1.4,0,1).toFixed(3))}_.sicht=j,_.el.style.opacity=j.toFixed(3);let ce=P===0?-f(0,I.auftakt*1.12,c)*.12*y:(W-D)*.07*y+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-g*9).toFixed(1)+"px,"+ce.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",J>.6),_.spaet.forEach(re=>{re.el.style.opacity=(f(re.ab,re.ab+.014/Mh(re.ab),c)*(_.bleibt&&j>.001?J/j:1)).toFixed(3)})}),Xd.forEach(_=>{let P=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-P)<.06?"true":"false")})}function wl(c,g){window.scrollTo({top:bh(c)*Zd(),behavior:g?"auto":"smooth"})}zi.forEach((c,g)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||wl(g===0?0:(c.von+c.bis)/2,!0)})}),Xd.forEach(c=>{c.addEventListener("click",function(){wl(+c.getAttribute("data-lw-sprung"))})});let Yd=document.querySelector("#menue [data-kontakt]");Yd&&Yd.addEventListener("click",function(c){c.preventDefault(),wl(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let g=qd(Math.max(0,Lt));g==="loesungen"&&!/\/[opq]\/?$/.test(c.getAttribute("href").split("#")[0])&&(g="linie"),c.href=c.getAttribute("href").split("#")[0]+(g&&g!=="anfang"?"#zu="+g:"")})});let ro=e.querySelector(".lw-weiter"),dh=ro?ro.querySelector("span"):null,Kd=performance.now(),ph=!1,mh=0,j1=e.querySelector(".lw-start"),ss=null;function Vs(){let c=Wt.laeuft();i.classList.toggle("lw-ton-an",c),ss&&(ss.setAttribute("aria-pressed",c?"true":"false"),ss.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),ss.title=c?"Musik aus":"Musik an")}function gh(){i.classList.add("lw-gewaehlt"),mh=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(ss=document.createElement("button"),ss.type="button",ss.className="rund lw-ton",ss.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(ss,c.firstChild),ss.addEventListener("click",function(){Wt.laeuft()||Wt.aus()?Wt.schalte():Wt.start(),Vs(),gh()}));let g=e.querySelector("[data-lw-los]"),y=e.querySelector("[data-lw-leise]");g&&g.addEventListener("click",function(){Wt.aus()?Wt.schalte():Wt.start(),Vs(),gh(),Wt.ereignis("funke"),Je.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),y&&y.addEventListener("click",function(){Wt.aus()||Wt.schalte(),Vs(),gh()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){Wt.start();let P=function(){Wt.start(),Vs(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}Vs()})();let vh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Wn=e.querySelector(".lw-live"),xh=Wn?Wn.querySelector("iframe"):null,Hg=Wn?Wn.querySelector("[data-lw-live-name]"):null,Vg=Wn?Wn.querySelector("[data-lw-live-neu]"):null,ki=!1;function $d(c){let g=Oe[c],y=vh[c];if(!Wn||ki)return;let _=y.getBoundingClientRect();Wn.style.setProperty("--x",_.left+"px"),Wn.style.setProperty("--y",_.top+"px"),Wn.style.setProperty("--w",_.width+"px"),Wn.style.setProperty("--h",_.height+"px"),Hg.textContent=g.name,Vg.href=g.url.split("?")[0],xh.title="Website "+g.name,xh.src=g.url,Wn.hidden=!1,Wn.offsetWidth,Wn.classList.add("lw-auf"),i.classList.add("lw-fest"),ki=!0,Wt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+g.name);let P=Wn.querySelector("[data-lw-live-zu]");P&&P.focus()}function El(c){if(ki){if(ki=!1,Wn.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Wt.ducke(!1),setTimeout(function(){ki||(Wn.hidden=!0,xh.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Gh.getDelta(),mh=performance.now()+7e3}}if(vh.forEach((c,g)=>{c.addEventListener("click",function(){Wt.start(),Vs(),$d(g)})}),Wn){let c=Wn.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){El(!1)})}window.addEventListener("popstate",function(){El(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&ki&&El(!1)});let Gs=e.querySelector("form"),ca=0,Gg=0;function Wg(){if(!Gs)return;let c=y=>{let _=Gs.querySelector('[name="'+y+'"]');return _&&_.value.trim()?1:0},g=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");g>ca&&Wt.ereignis("feld"),ca=g,Gs.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Gs&&(Gs.addEventListener("input",function(){Je.uPuls.value=Math.min(1,Je.uPuls.value+.5),Wt.ereignis("tipp",Gg++),Wg()}),Gs.addEventListener("focusin",function(){Je.uPuls.value=Math.max(Je.uPuls.value,.6),Wt.start(),Vs()}));let _h=!1,Ws=0,Lt=-1,ao=0,qn=0,qs=0,Xs=0,Ms=0,Zs=0,Ys=!1,rs=null,Jd=0,Mr=0,Ks=0,oo=0;window.addEventListener("wheel",function(c){!ki&&c.deltaX&&(Ks=d(Ks+c.deltaX*.0018,-1,1)),!ki&&Lt>.985&&c.deltaY&&(as=d(as+c.deltaY*.0011,0,1))},{passive:!0});let as=0,Tl=null;window.addEventListener("touchstart",function(c){Tl=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Tl===null||!c.touches[0]||Lt<.985)return;let g=c.touches[0].clientY;as=d(as+(Tl-g)*.0025,0,1),Tl=g},{passive:!0}),document.addEventListener("keydown",function(c){Lt<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?as=d(as+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(as=d(as-.15,0,1)))}),document.addEventListener("keydown",function(c){ki||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Ks=d(Ks-.55,-1,1):c.key==="ArrowRight"&&(Ks=d(Ks+.55,-1,1)))});let Qd=1839,jd=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[1,0]],qg=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[1,0]],ep=c=>g=>{let y=0;for(;y<c.length-2&&g>c[y+1][0];)y++;let _=c[y],P=c[y+1];return _[1]+(P[1]-_[1])*f(_[0],P[0],g)},yh=ep(l?qg:jd),os={r:Qd/1400},bs=4e3,ls=new Float64Array(bs+1);{let c=1/bs,g=P=>{let O=0,H=P(0);for(let D=1;D<=bs;D++){let W=P(D*c);O+=(H+W)*c/2,H=W}return O};os.f=1+(os.r-1)/g(ep(jd));let y=0,_=yh(0);for(let P=1;P<=bs;P++){let O=yh(P*c);y+=(_+O)*c/2,_=O,ls[P]=y}if(l){os.r=1+(os.f-1)*y;let P=os.r*1400-Qd;if(Sl&&P>.5){let O=document.createElement("div");O.style.height=P.toFixed(1)+"vh",Sl.appendChild(O)}}for(let P=0;P<=bs;P++)ls[P]=P*c+(os.f-1)*ls[P]}function Mh(c){return 1+(os.f-1)*yh(c)}function bh(c){let g=d(c,0,1)*bs,y=Math.min(bs-1,Math.floor(g));return d((ls[y]+(ls[y+1]-ls[y])*(g-y))/os.r,0,1)}function Xg(c){let g=d(c,0,1)*os.r,y=0,_=bs;for(;_-y>1;){let P=y+_>>1;ls[P]<=g?y=P:_=P}return d((y+(g-ls[y])/Math.max(1e-12,ls[_]-ls[y]))/bs,0,1)}function Al(){Ws=rs!==null?rs:Xg(d((window.scrollY||i.scrollTop)/Zd(),0,1))}window.addEventListener("scroll",function(){Al(),Kd=performance.now(),(window.scrollY||0)>30&&(ph=!0,Ws>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Ss=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let g=c.clientX/innerWidth*2-1,y=c.clientY/innerHeight*2-1;if(Jd+=Math.hypot(g-qs,y-Xs),qs=g,Xs=y,Ys=!0,_h=c.pointerType==="mouse",Ss&&c.pointerType==="mouse"){Ss.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Ss.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Ss.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),Ss.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Ys=!1,Ss&&Ss.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Ys=!1)});let Rl=new il,eM=h(),Ki=h(),tp=new Vi,ua=h();function Zg(c,g,y){return Rl.setFromCamera({x:c,y:-g},Rt),Rt.getWorldDirection(Ki),tp.setFromNormalAndCoplanarPoint(Ki,ua),Rl.ray.intersectPlane(tp,y)}window.addEventListener("pointerdown",function(c){if(ki)return;let g=c.target;if(g&&g.closest&&g.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let y=Zg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());y&&(Je.uWelle1.value.set(y.x,y.y,y.z,Je.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Wt.aus()&&(Wt.start(),Vs()),Wt.ereignis("welle"))});let np=e.querySelector(".lw-buehne");function Sh(){let c=np.clientWidth||innerWidth,g=np.clientHeight||innerHeight,y=c/g;Ln.setSize(c,g,!1),yr.setPixelRatio(Ln.getPixelRatio()),yr.setSize(c,g);let _=Ln.getPixelRatio();sh.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(g*_*(l?.5:.75)))),_r.uniforms.uAufl.value.set(c*_,g*_),Rt.aspect=y,la=y>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/y)*180/Math.PI,45,92),Rt.fov=la,Rt.updateProjectionMatrix();let P=g*_;Je.uSeit.value=y,Je.uTanH.value=Math.tan(la*Math.PI/360),Je.uBildPx.value=P,Je.leereGroesse.value=P*.012,Je.staubGroesse.value=P*.014,Je.ideenGroesse.value=P*.028,Je.flussGroesse.value=P*.01,zg(),Lt=-1,ha.forEach(O=>{O.breit=0})}let ip=e.querySelector(".lw-schilder"),ha=[],lo=h();function Cl(c,g){let y=document.createElement("span");y.className="lw-schild"+(g?" "+g:""),y.innerHTML=c,ip&&ip.appendChild(y);let _={el:y,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,O,H){let D=d(P||0,0,1),W=1;if(_.k=1,D>.004){lo.copy(_.ort).applyMatrix4(Rt.matrixWorldInverse);let J=-lo.z;if(J<.3)D=0;else{D*=f(_.nah*.5,_.nah,J)*(1-f(_.fern*.7,_.fern,J)),W=_.fest?1:d(5.5/J,_.kMin||.55,_.kMax||1.3),_.zug&&(W*=1-.3*_.zug),_.k=W,lo.applyMatrix4(Rt.projectionMatrix),_.breit||(_.breit=Math.max(y.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let j=_.breit*W/2;_.x=_.randX?_.randX>0?innerWidth-16-j:16+j:d((lo.x*.5+.5)*innerWidth+(O||0)+_.seite*(j+_.luft),j+10,innerWidth-j-10),_.y=(-lo.y*.5+.5)*innerHeight+(H||0)+_.hoch,D*=f(l?112:64,l?150:104,_.y)}}if(D<=.004){_.da&&(_.da=!1,y.style.opacity="0",y.style.visibility="hidden");return}_.da||(_.da=!0,y.style.visibility="visible"),y.style.opacity=D.toFixed(3),y.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+W.toFixed(3)+")"}};return ha.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){ha.forEach(c=>{c.breit=0})});let Pl=e.querySelector(".lw-satzpunkt"),fa=zi.length?zi[0].el:null,Pn=h(),co=h(),tM=h(),ti=h(),br=0,nM=0,iM=0,sM=0,Yg=-1,Sr=0,rM=0,sp=0,rp=0,ap=0,$s=h(),op=h(),aM=h(),Si=h(),lp=h(),da=new Hn,cp=new Hn;function oM(c,g){if(br<.3)return-1;let y=-1,_=l?38:26;for(let P=0;P<Tn;P++){let O=Se[P];if(O.sx<-900)continue;let H=Math.hypot(O.sx-c,O.sy-g);H<_&&(_=H,y=P)}return y}let Kg=null,lM=6,Il=-9,wh=.5,Eh=2.2,Ll=-1,up=0,Th=!1,hp=0,fp=0,cM=null,pa=-9,Ah=-99,Rh=0,dp=.8,$g=.02,pp=.095,ni=0,$i=0,wr=0,Dl=Xe,Er=null,cs=-99,Ch=-99,Ph=null,mp=new Hn,gp=new Hn,Ih=h(),vp=new Hn,uo=0,ma=0,Lh=-9,xp=!1,ho=h(0,-pt,0),fo=0,po=0;function _p(c,g){let y=f(K+.05,K+.7,c)*(1-f(Me+.9,st-.45,c));return g.set(Math.sin((c-K)*1.9)*Nd*y,-c,0)}function uM(c,g,y){Rl.setFromCamera({x:c/innerWidth*2-1,y:-(g/innerHeight*2-1)},Rt);let _=Rl.ray;return Math.abs(_.direction.z)<1e-5?null:y.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Jg(){Se.forEach(function(c){_p(Me+(st-Me)*c.g,c.heim).add(c.ab)})}let mo=Cl(he.funke,l?"lw-marke lw-mittig":"lw-marke");l?mo.hoch=30:(mo.seite=1,mo.luft=20),mo.wo=function(){return mo.ort.copy(Pn),f(I.funke[0]+.001,I.funke[0]+.012,Lt)*(1-f(I.funke[1]-.01,I.funke[1]+.001,Lt))};function Ul(c,g){let y=Cl(c,"lw-wunsch");return y.kMin=.98,l?(y.seite=g?1:-1,y.luft=-22,y.hoch=-19,y.kMax=1):(y.seite=g?1:-1,y.luft=13,y.el.classList.add(g?"lw-nach-rechts":"lw-nach-links")),y}let yp=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',Qg=he.fest.slice(),Fl=[];function jg(){let c=Qg.shift();if(!c){let g=he.versteckt.filter(y=>Fl.indexOf(y)<0);c=g[Math.floor(Math.random()*g.length)]||he.versteckt[0]}return Fl.push(c),Fl.length>10&&Fl.shift(),c}let e0=[];for(let c=0;c<6;c++){let g=Ul("",!0);g.el.classList.add("lw-versteckt"),g.pt=-1,g.a=0,g.ziel=0,g.rechts=null,g.wo=function(){if(g.pt<0||g.a<.004)return 0;let y=Se[g.pt];g.ort.copy(y.ort);let _=y.sx>=innerWidth/2;return _!==g.rechts&&(g.rechts=_,g.seite=_?1:-1,g.breit=0,l||(g.el.classList.toggle("lw-nach-rechts",_),g.el.classList.toggle("lw-nach-links",!_))),g.a},e0.push(g)}let Xn=Se.map((c,g)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,g)),Dh=(function(){let c=he.versteckt.slice();for(let g=c.length-1;g>0;g--){let y=Math.floor(x()*(g+1)),_=c[g];c[g]=c[y],c[y]=_}return he.fest.concat(c).map(function(g){let y=Ul(yp(g),!0);y.el.classList.add("lw-versteckt"),y.text=g,y.id=null,y.hoch0=y.hoch;let _=null;return y.wo=function(){let P=y.id;return!P||P.lbl<.004?(_=null,y.zug=0,0):(y.ort.copy(P.ort),_===null&&(_=P.sx>=yi||P.sx<-900,y.seite=l?0:_?1:-1,y.breit=0,l||(y.el.classList.toggle("lw-nach-rechts",_),y.el.classList.toggle("lw-nach-links",!_)),y.el.classList.remove("lw-plopp"),y.el.offsetWidth,y.el.classList.add("lw-plopp")),y.hoch=y.hoch0+(P.schieb||0),y.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(Di-8,Di-34,P.sy+y.hoch+12))},y})})(),Nl=()=>Dh.find(c=>!c.id)||Dh.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Dh.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,g)=>(c.id.seit||0)-(g.id.seit||0))[0];function t0(c){if(c.schild)return!0;let g=Nl();return g?(g.id&&(g.id.schild=null,g.id.spruch=null),g.id=c,c.schild=g,c.spruch=g.text,!0):!1}Se.forEach(function(c){if(!c.text)return;let g=Ul(c.text,c.ab.x>0);if(!c.versteckt){g.wo=function(){return g.ort.copy(c.ort),c.sicht};return}g.el.classList.add("lw-versteckt");let y=null,_=!1;g.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,g.el.innerHTML=yp(jg()),g.breit=0),g.ort.copy(c.ort);let P=c.sx>=innerWidth/2;return P!==y&&(y=P,g.seite=P?1:-1,g.breit=0,l||(g.el.classList.toggle("lw-nach-rechts",P),g.el.classList.toggle("lw-nach-links",!P))),c.sicht}});let yi=0,ws=0,Uh=zi.find(c=>c.ort==="ideen")||null,Mp=Uh?Uh.el.querySelector("h2"):null,Di=600,n0=["funke","linie","loesungen"].map(c=>zi.find(g=>g.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function i0(){let c=Mp?Mp.getBoundingClientRect().top-(Uh.sicht<.5?innerHeight*.075:0):innerHeight*.74;n0.forEach(g=>{g.s.sicht>.03&&(c=Math.min(c,g.h2.getBoundingClientRect().top))}),Di=c}function Fh(c,g){let y=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let P=c.schild||Nl(),O=(P&&(P.breit||P.el.offsetWidth)||230)*d(5.5/Math.max(.5,Je.uFokus.value-c.nah),.98,1.3);if(l)return(g?c.vz<.3||c.nah<.35||c.sy<172||c.sy>Di-60:c.vz<.1||c.sy<120||c.sy>Di-26)?!1:!(Math.abs(c.sy-19-ws)<32&&Math.abs(d(c.sx,O/2+10,y-O/2-10)-yi)<O/2+22);if(g){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,Di-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>Di-30||c.sx<8||c.sx>y-8)return!1;let H=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=yi;if((H?y-c.sx:c.sx)<13+O+(g?18:0))return!1;let D=H?c.sx:c.sx-13-O,W=H?c.sx+13+O:c.sx;return!(Math.abs(c.sy-ws)<34&&yi>D-26&&yi<W+26)}function s0(c){let g=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=Di-26&&c.sx>20&&c.sx<g-20;if(c.sy<80||c.sy>Di-30||c.sx<8||c.sx>g-8)return!1;let y=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?g-c.sx:c.sx)>=13+y*.9}let bp=new Hn,Nh=h(),Sp=h(),go=h();function r0(c){let g=Sr;if(g<.05)return 1.5;Sp.set(Si.x/g,Si.y/g,0),Nh.copy(c.weit).applyQuaternion(da);let y=innerHeight/(2*Math.tan(Rt.fov*Math.PI/360)),_=Je.uFokus.value,P=Math.max(.01,Nh.length()),O=0;for(let H=1;H<=6;H++){let D=H*.25;bp.setFromAxisAngle(Sp,g*D),go.copy(Nh).applyQuaternion(bp);let W=y/Math.max(1,_-go.z),J=yi+go.x*W,j=ws-go.y*W;if(go.z/P<.06||j<96||j>Di-36||J<40||J>innerWidth-40)break;O=D}return O}function a0(c){let g=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>Di-56)return!1;if(l)return!0;let y=c.schild||Nl(),_=(y&&(y.breit||y.el.offsetWidth)||230)*1.06,P=c.sx>=yi;if((P?g-c.sx:c.sx)<13+_+10)return!1;let O=P?c.sx:c.sx-13-_,H=P?c.sx+13+_:c.sx;return!(Math.abs(c.sy-ws)<34&&yi>O-26&&yi<H+26)}function o0(c){let g=c.schild||Nl(),y=(g&&g.breit||230)*1.1,_=c.sx>=yi,P=l?d(c.sx,y/2+10,innerWidth-y/2-10)-y/2:_?c.sx:c.sx-15-y,O=P+y+(l?0:15),H=c.sy+(l?-19:0);for(let D=0;D<Xn.length;D++){let W=Se[Xn[D]];if(W===c||!(W.zeigen&&W.t===0||W.lbl>.02)||W.sx<-900)continue;if(Math.abs(W.sy-c.sy)<26&&Math.abs(W.sx-c.sx)<70)return!1;let J=W.schild;if(!J)continue;let j=(J.breit||230)*(J.k||1)/2,ce=J.da?J.x:W.sx+(J.seite||0)*(j+13),re=J.da?J.y:W.sy;if(Math.abs(re-H)<42&&P<ce+j+16&&O>ce-j-16)return!1}return!0}function wp(c){let g=c.schild;if(!g||c.sx<-900)return 0;let y=(g.breit||230)*(g.k||1)/2,_=(g.seite||0)*(y+(g.luft||13));for(let P=0;P<Xn.length;P++){let O=Se[Xn[P]];if(O===c||!(O.lbl>.03)||!O.schild||!O.schild.da)continue;let H=O.schild,D=H.breit*(H.k||1)/2;for(let W=1;W<=5;W++){let J=W/6,j=c.sx+(yi-c.sx)*J+_,ce=c.sy+(ws-c.sy)*J+(g.hoch||0);if(Math.abs(j-H.x)<y+D+10&&Math.abs(ce-H.y)<30)return 0}}return 1}Gt.forEach(function(c,g){let y=Ul(c.text,c.seite>0),_=_e(g),P=g===0,O=g===At-1;y.el.classList.add("lw-antwort","lw-zufluss"),c.schild=y,l?(y.randX=c.seite,y.hoch=-34,y.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(y.luft=6,y.hoch=2),y.wo=function(){let H=Je.uFront.value,D=H-_;return!(Lt>I.zuend)||D<-be-de||D>1.6?0:(y.ort.copy(c.p[0]),l?(P?f(-be+.05,-be+.3,D):f(-de-.02,-de+.08,D))*(1-(O?f(.25,.5,D):f(-.08,.02,D))):f(-be,-be+.28,D)*(1-f(.9,1.3,D)))}});let l0=1.9,Ep=.14,c0=.96,u0=2.2,Tp=.995,Bh=c=>Tp-pp-c*$g,Ap=-9,Rp=0;function h0(c,g,y){let _=Math.tan(Rt.fov*Math.PI/360),P=d(y,K,ze);_p(P,co),Rt.getWorldDirection(Ki);let O=2*Math.max(.5,ti.copy(co).sub(Rt.position).dot(Ki))*_/innerHeight,H=1-f(Me+.9,st-.45,P);co.x+=Ms*20*O*H*Mr,co.y-=Zs*12*O*H*Mr,Pn.copy(co),In.copy(Pn).project(Rt),yi=(In.x*.5+.5)*innerWidth,ws=(-In.y*.5+.5)*innerHeight;let D=ia.material.uniforms,W=1,J=0,j=2.4,ce=g*.045/I.auftakt,re=Math.exp(-Math.pow((ce-.036)/.0055,2));fp<.034&&ce>=.034&&ce<.05&&qn>0&&(Wt.ereignis("zuenden"),Il=ot,wh=ot*7.31%1),fp=ce,ce<.05?(W=f(.031,.037,ce),J=0,j=2.4,Pl&&(Pl.style.opacity=(1-f(.016,.025,ce)).toFixed(3)),fa&&(fa.style.setProperty("--lw-weg",f(.004,.026,ce).toFixed(3)),fa.style.setProperty("--lw-fort",f(.002,.012,ce).toFixed(3))),Th=!1):Th||(Th=!0,Pl&&(Pl.style.opacity="0"),fa&&(fa.style.setProperty("--lw-weg","1"),fa.style.setProperty("--lw-fort","1")));let pe=(y-Me)/(st-Me),Ne=oe(g),Ze=Ne>0&&g<ee;Rh=pe;let ct=!Ze&&g>=ee?Tn:0,Ye=0,Ct=0,Qe=!1;{let zt=d((g-I.ring[0])/(I.ring[1]-I.ring[0]),0,1);wr=1-(1-zt)*(1-zt)*(1-zt)}{let zt=d((g-I.eng[0])/(I.zuend-I.eng[0]),0,1);ni=zt*zt*(.55+.45*zt)}if($i=f(I.zuend-.003,I.zuend+.0015,g),Dl=(at+(Xe-at)*Math.pow(1-ni,1.25))*(.1+.9*wr),Ze){let zt=Je.uZug.value*.18/(st-Me),Rn=f(.03,.4,Math.abs(Je.uZug.value)),Mn=f(.3,1,Ne)*(1-f(ee-.0035,ee-4e-4,g));br=f(ei[0],ei[1],pe)*(1-f(ei[2],ei[3],pe));{let xn=Ys?qs-sp:0,ne=Ys?Xs-rp:0;sp=qs,rp=Xs;let Pt=Math.abs(xn)<.4&&Math.abs(ne)<.4?1:0,Nn=1-Math.exp(-c*5),fn=Math.max(c,.008),ci=1-Math.exp(-c*9);fo+=(qs-fo)*ci,po+=(Xs-po)*ci;let Yn=Math.max(Math.abs(fo),Math.abs(po)),ui=Math.hypot(fo,po)||1,Ji=l0*Math.pow(d((Yn-Ep)/(c0-Ep),0,1),u0)*Mr*(_h?1:0),fs=(-(xn/fn)*1.35*Pt-fo/ui*Ji-oo*1+(l?.3:.03))*Mn,vt=(-(ne/fn)*1.35*Pt-po/ui*Ji-d(qn*22,-.5,.5)*Mn*(1-f(.45,.62,pe)))*Mn;Si.x+=(vt-Si.x)*Nn,Si.y+=(fs-Si.y)*Nn;{let Qt=Math.hypot(Si.x,Si.y);Qt>3.4&&Si.multiplyScalar(3.4/Qt)}let cn=Math.hypot(Si.x,Si.y);cn>1e-5&&(lp.set(Si.x/cn,Si.y/cn,0),cp.setFromAxisAngle(lp,cn*c),da.premultiply(cp).normalize(),ap+=cn*c),Sr=cn}Rt.getWorldDirection(Ki),op.copy(Rt.position).sub(Pn).normalize(),Ih.set(0,-y,0),mp.copy(vp).invert().premultiply(Js),vp.copy(Js);let ii=$t;for(let xn=0;xn<Tn;xn++){let ne=Se[xn],Pt=d((pe-(ne.g-ne.reise))/ne.reise,0,1);Pt>0&&!ne.los&&(ne.flugMit=!!(ne.zeigen&&ne.schild));let Nn=Pt>0&&ne.flugMit,fn=Nn?Pt*(.55+.45*Pt):Pt*Pt*(.3+.7*Pt);if(ne.eFlug=fn,Pt>0&&Pt<1){(ne.eAlt===null||ne.eAlt===void 0)&&(ne.eAlt=fn,ne.ev=0,ne.bew=0);let Qt=(fn-ne.eAlt)/Math.max(c,.001),Bn=Math.sign(ne.ev)*f(.05,.25,Math.abs(ne.ev));ne.eAlt=fn,ne.ev+=(Qt-ne.ev)*(1-Math.exp(-c*6)),ne.bew+=(Bn-ne.bew)*(1-Math.exp(-c*(Bn*ne.bew>=0&&Math.abs(Bn)>Math.abs(ne.bew)?7:4.5)))}else ne.eAlt=null,ne.ev=0,ne.bew=0;let ci=f(ne.geb,ne.geb+.26,Ne);ne.eb=ci;let Yn=.8+.2*Math.sin(ot*(.45+ne.k%.9)+ne.k)+.55*Math.pow(Math.max(0,Math.sin(ot*(.11+ne.k*7.7%.09)+ne.k*3.1)),60),ui=ci*(1-f(.88,1,Pt)),Ji=.024*(1-fn);if($s.copy(ne.heim),!ne.text||ne.versteckt){In.copy(Pn).addScaledVector(ne.weit,1+.6*(1-ci)*(1-ci)),$s.lerp(In,br);let Qt=ne.weit.dot(op),Bn=Qt/Math.max(.01,ne.weit.length());ne.dvz=(ne.dvz||0)+((Bn-(ne.vz||0))/Math.max(c,.001)-(ne.dvz||0))*(1-Math.exp(-c*4)),ne.vz=Bn,ne.nah=Qt}if(Pt>0){if(ne.los||(ne.los=h().copy($s),ne.tVor=Pt,ne.tBew=ot,Pt<.7&&(ne.flugMit||ne.hell>1.2)&&(ne.schweif=Ii())),Pt>ne.tVor+1e-6&&(ne.tBew=ot),Nn){let Qt=f(0,.4,Pt)*d((Pt-ne.tVor)/Math.max(c,.001)/.25,0,1);Qt>.001&&(gp.identity().slerp(mp,Qt),ne.los.sub(Ih).applyQuaternion(gp).add(Ih))}ne.tVor=Pt,$s.copy(ne.los)}else ne.los=null,ne.flugMit=!1;if((Pt<=0||Pt>=1)&&ne.schweif>=0){let Qt=ne.schweif*(hn+1)*2;for(let Bn=0;Bn<(hn+1)*2;Bn++)ii.aa[Qt+Bn]=0;xs(ne)}ne.t=Pt;let fs=Math.exp(-Math.max(0,ot-ne.klick)*1.6),vt=d(Pt-zt/ne.reise,0,1);ne.ort.set($s.x+Math.sin(ot*.33+ne.k)*Ji,$s.y+Math.sin(ot*.29+ne.k*1.7)*Ji,$s.z).lerp(Pn,fn);{let Qt=Nn?vt*(.55+.45*vt):vt*vt*(.3+.7*vt);ti.copy($s).lerp(Pn,Qt)}if(ne.schweif>=0&&ne.los){let Qt=Math.abs(ne.bew||0),Bn=(ne.bew||0)<0,Ut=(Nn?.24:.17)*f(0,.7,Qt),Q=ui*f(0,.09,Pt)*(1-f(.8,.97,Pt))*(Nn?.62:.2*Math.min(1.5,ne.hell))*f(0,.45,Qt),Ue=(Nn?7.5:4.2)*(l?.8:1);Es.copy(Pn).sub(ne.los).normalize();for(let lt=0;lt<=hn;lt++){let ie=(ne.schweif*(hn+1)+lt)*2,fe=lt*Ut/hn,me=Bn?Math.min(1,fn+fe):Math.max(0,fn-fe);In.copy(ne.los).lerp(Pn,me),ii.pos.set([In.x,In.y,In.z,In.x,In.y,In.z],ie*3),ii.tan.set([Es.x,Es.y,Es.z,Es.x,Es.y,Es.z],ie*3),ii.aa[ie]=ii.aa[ie+1]=(Bn?fn+fe<1:fn>fe)?Q:0,ii.bb[ie]=ii.bb[ie+1]=Ue*(1-.82*lt/hn)}Qe=!0}ui>.05?(In.copy(ne.ort).project(Rt),ne.sx=(In.x*.5+.5)*innerWidth,ne.sy=(-In.y*.5+.5)*innerHeight):ne.sx=-999,ne.hov=ne.lbl,xi.set([ne.ort.x,ne.ort.y,ne.ort.z,ti.x,ti.y,ti.z],xn*6);let cn=ne.schweif>=0&&Pt>0?f(0,.12,Pt)*f(0,.5,Math.abs(ne.bew||0)):0;Vn[xn*2]=ui*ne.hell*(Yn+1.3*fn)*(1+1.4*ne.hov+2.2*fs+(Nn?.9:.5)*cn),Vn[xn*2+1]=ui*ne.hell*(Pt>0&&Pt<1?1:0)*Rn*(ne.schweif>=0?.35:1),Gn[xn*2]=ne.gr*(1+.6*ne.hov+.9*fs+(Nn?.35:.15)*cn),Yi[xn*2]=Yi[xn*2+1]=Math.min(1,ne.hov*1.6+(Nn?1:0)),ne.sicht=ne.versteckt?ne.hov*ui:f(ne.auf,ne.auf+.07,pe)*(1-f(.55,.92,Pt)),ct+=f(0,.028,pe-ne.g);{let Qt=(pe-ne.g)/.06;Qt>0&&Qt<1&&(Ye+=Math.sin(Qt*Math.PI)*(1-Qt))}pe>=ne.g&&Ct++}Ye=Math.min(Ye,1.1),ma+=(Ye-ma)*(1-Math.exp(-c*5)),Ye=ma;{let xn=l?2:6,ne=1-Math.exp(-c*7),Pt=pe>dp,Nn=innerWidth,fn=Sr<.5,ci=fn?1.5:.7;i0(),pe<dp-.02&&Se.forEach(Ut=>{Ut.fin=!1}),Xn.forEach(Ut=>{let Q=Se[Ut];Q.t>=.985?Q.zeigen&&(Q.zeigen=!1,Q.sperre=ot+2):Q.t>0&&Q.t<.9&&qn<0&&Q.flugMit&&!Q.zeigen&&Q.schild&&Q.schild.id===Q?(Q.zeigen=!0,Q.seit=ot,Q.dimm=1):Q.zeigen&&Q.t===0&&!(Pt&&Q.fin?Q.sx>0&&Q.sx<Nn&&Q.sy>60&&Q.sy<Di-24&&Q.vz>-.3:ot-Q.seit<ci?s0(Q):Fh(Q,!1))&&(Q.zeigen=!1,Q.fin=!1,Q.sperre=ot+1.2)}),pe<pa-.02&&(pa=-9);let Yn=-1,ui=9;for(let Ut=0;Ut<Tn;Ut++){let Q=Se[Ut],Ue=Q.g-Q.reise;Q.t===0&&Ue>pe&&Ue<ui&&(ui=Ue,Yn=Ut)}let Ji=(Ut,Q)=>wp(Se[Q])-wp(Se[Ut])||Se[Ut].seit-Se[Q].seit,fs=Ut=>!Xn.some(Q=>Se[Q].fin&&Se[Q].finPlatz===Ut&&(Se[Q].zeigen||Se[Q].t>0&&Se[Q].t<1));if(Pt){let Ut=Xn.filter(Q=>{let Ue=Se[Q];return Ue.zeigen&&Ue.t===0&&!Ue.fin}).sort(Ji);for(let Q=Ut.length-1;Q>=0;Q--){let Ue=Se[Ut[Q]],lt=0;for(;lt<xn&&!(fs(lt)&&Bh(lt)>=pe+.003);)lt++;let ie=lt<xn?Bh(lt):pe+.003,fe=Math.min(pp,Tp-ie);if(fe<.03){Ue.zeigen=!1;continue}Ue.g=ie+fe,Ue.reise=fe,Ue.fin=!0,Ue.finPlatz=lt<xn?lt:-1}}else if(Yn>=0&&!Se[Yn].zeigen&&ui-pe<.03&&qn>0&&ui-pa>.055){let Ut=Xn.filter(Ue=>Se[Ue].t>0&&Se[Ue].t<.985&&Se[Ue].flugMit&&Se[Ue].schild).map(Ue=>Se[Ue].schild.seite),Q=Xn.filter(Ue=>{let lt=Se[Ue];return lt.zeigen&&lt.t===0&&lt.lbl>.5&&ot-lt.seit>.9&&(l?!Ut.length:Ut.indexOf(lt.schild.seite)<0)}).sort(Ji)[0];if(Q!==void 0){let Ue=Se[Yn],lt=Se[Q];[Ue.g,lt.g]=[lt.g,Ue.g],[Ue.reise,lt.reise]=[lt.reise,Ue.reise],lt.reise=.17,lt.g=ui+.17,pa=ui}}let vt=Xn.filter(Ut=>{let Q=Se[Ut];return Q.zeigen&&Q.t===0||Q.lbl>.02&&(!l||Q.t===0)}).length,cn=fn?Ne<.95?.4:.22:.14,Qt=!Pt;if(Pt)for(let Ut=0;Ut<xn;Ut++)fs(Ut)&&Bh(Ut)>=pe+.03&&(Qt=!0);let Bn=Pt&&!Qt&&vt<2;if(Bn&&(Qt=!0),vt<xn&&Qt&&Ne>.2&&ot-Lh>cn){let Ut=Xn.filter(Q=>{let Ue=Se[Q];return!Ue.zeigen&&Ue.t===0&&Ue.eb>.55&&!(Ue.sperre>ot)&&(Pt&&!Bn||Ue.g-Ue.reise-pe>(Bn?.015:.035))&&(fn?Fh(Ue,!0):a0(Ue)&&(Ue.dauer=r0(Ue))>=(vt<2?.5:.75))}).sort((Q,Ue)=>fn?Se[Ue].nah-Se[Q].nah:Se[Ue].dauer-Se[Q].dauer||Se[Ue].nah-Se[Q].nah);for(let Q=0;Q<Ut.length&&vt<xn&&ot-Lh>cn;Q++){let Ue=Se[Ut[Q]];if(o0(Ue)&&t0(Ue)&&(Ue.zeigen=!0,Ue.seit=ot,Ue.schieb=0,Ue.dimm=1,Ue.fin=Bn,Ue.finPlatz=-1,Ue.vzMin=fn?.1:-.02,vt++,Lh=ot,Sr>.2&&ot-Ap>.28&&(Ap=ot,Wt.ereignis("tipp",Ut[Q])),!Pt)){let lt=null;for(let ie=0;ie<Tn;ie++){let fe=Se[ie];!fe.zeigen&&fe.t===0&&(!lt||fe.g-fe.reise>lt.g-lt.reise)&&(lt=fe)}lt&&lt.g-lt.reise>Ue.g-Ue.reise&&([Ue.g,lt.g]=[lt.g,Ue.g],[Ue.reise,lt.reise]=[lt.reise,Ue.reise])}}}Se.forEach(Ut=>{Ut.vorn=0}),Xn.forEach(Ut=>{let Q=Se[Ut];Q.dimmZ=1,Q.schiebZ=0});{let Ut=Xn.filter(Q=>Se[Q].lbl>.03&&Se[Q].schild&&Se[Q].schild.da);Ut.forEach(Q=>{let Ue=Se[Q],lt=Ue.schild,ie=lt.breit*(lt.k||1)/2+14,fe=11*(lt.k||1)+14;Math.abs(yi-lt.x)<ie&&Math.abs(ws-lt.y)<fe&&(Ue.dimmZ=0,Ue.t>0&&(Ue.wegF=!0))});for(let Q=0;Q<Ut.length;Q++)for(let Ue=Q+1;Ue<Ut.length;Ue++){let lt=Se[Ut[Q]],ie=Se[Ut[Ue]],fe=lt.schild,me=ie.schild,je=fe.y-(lt.schieb||0),Tt=me.y-(ie.schieb||0),It=lt.t>0&&ot-(lt.tBew||-9)<.4,nn=ie.t>0&&ot-(ie.tBew||-9)<.4,On=It||nn;if(Math.abs(fe.x-me.x)>(fe.breit*(fe.k||1)+me.breit*(me.k||1))/2+(On?34:12)||Math.abs(je-Tt)>=(On?62:44))continue;if(On){(It&&nn?lt.t>ie.t?lt:ie:It?ie:lt).dimmZ=0;continue}let Kn=(44-Math.abs(je-Tt))/2,si=je<=Tt?lt:ie,wi=si===lt?ie:lt;if(si.schiebZ-=Kn,wi.schiebZ+=Kn,Math.abs(fe.y-me.y)<(fn?21:34)&&Math.abs(fe.x-me.x)<(fe.breit*(fe.k||1)+me.breit*(me.k||1))/2+(fn?-4:10)){let bn=lt.seit>ie.seit?lt:ie;bn.dimmZ=0,fn||(bn.dimm=Math.min(bn.dimm===void 0?1:bn.dimm,.5))}}Xn.forEach(Q=>{let Ue=Se[Q];Ue.t>0&&Ue.wegF?Ue.dimmZ=0:Ue.t===0&&(Ue.wegF=!1)})}uo=0,Xn.forEach(Ut=>{let Q=Se[Ut];Q.dimm=(Q.dimm===void 0?1:Q.dimm)+(Q.dimmZ-(Q.dimm===void 0?1:Q.dimm))*(1-Math.exp(-c*(Q.dimmZ<Q.dimm?15:9))),Q.schieb=(Q.schieb||0)+(Q.schiebZ-(Q.schieb||0))*(1-Math.exp(-c*5));let Ue=Q.zeigen?(Q.t>0?1:Q.fin?f(-.35,-.05,Q.vz):f(Q.vzMin===void 0?.1:Q.vzMin,(Q.vzMin===void 0?.1:Q.vzMin)+.2,Q.vz))*f(.3,.7,br):0;if(Q.lbl+=(Ue-Q.lbl)*ne,Q.t>0){let lt=Q.sx>-900?Math.hypot(Q.sx-yi,Q.sy-ws):0;(Q.d0===null||Q.d0===void 0)&&(Q.d0=Math.max(lt,40));let ie=Math.min(f(.08,.26,lt/Q.d0),f(22,58,lt))*(1-f(.9,.975,Q.t));ie*=1-f(.15,.5,ti.copy(Q.ort).distanceTo(Rt.position)-Pn.distanceTo(Rt.position)),Q.lbl=Math.min(Q.lbl,ie),Q.zug=1-ie}else Q.d0=null,Q.zug=0;Q.vorn=Q.lbl,Q.zeigen&&Q.t>0&&(Q.mit=!0),Q.mit&&Q.t<.985&&(uo=Math.max(uo,f(.8,.985,Q.t))),Q.mit&&Q.t>=.985?(Q.mit=!1,qn>0&&(Ah=ot,Wt.ereignis("wunsch",Ut))):Q.t===0&&(Q.mit=!1)})}yn.attributes.position.needsUpdate=!0,yn.attributes.aA.needsUpdate=!0,yn.attributes.aG.needsUpdate=!0,yn.attributes.aS.needsUpdate=!0,th.striche.material.uniforms.uStrich.value=Rn,(Qe||ii.m.visible)&&["position","aTan","aA","aB"].forEach(xn=>{ii.g.attributes[xn].needsUpdate=!0}),ii.m.visible=Qe,Ct>Ll&&Ll>=0&&qn>0&&ot-up>.11&&(up=ot,Wt.ereignis("idee",Ct/Tn)),Ll=Ct}else Ll=pe<=-.02?0:Tn,br=0,Yg=-1,pa=-9,uo=0,Sr=0,Si.set(0,0,0),ma*=Math.exp(-c*1.6),g<ee&&(ma=0),Ye=ma,$t.m.visible&&($t.m.visible=!1,$t.aa.fill(0),Se.forEach(xs)),Xn.forEach(zt=>{let Rn=Se[zt];Rn.zeigen=!1,Rn.lbl=0,Rn.mit=!1,Rn.zug=0});th.punkte.visible=th.striche.visible=Ze;{let zt=Ze&&br>.5&&!l;zt!==xp&&(xp=zt,i.classList.toggle("lw-o-wolke",zt))}Er!==null&&Er<I.ring[0]&&g>=I.ring[0]&&g<I.eng[0]&&qn>0&&(Ch=ot,Wt.ereignis("ring")),Er!==null&&Er<I.eng[0]+.003&&g>=I.eng[0]+.003&&qn>0&&Wt.ereignis("enger"),Er!==null&&Er<I.zuend&&g>=I.zuend&&qn>0&&(cs=ot,Je.uWelle0.value.set(ho.x,ho.y,ho.z,ot),Wt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Er=g;let gt=ot-cs,bt=cs>0&&gt>=0&&gt<4,tn=bt?(1-Math.exp(-gt*30))*Math.exp(-gt*3):0,en=ot-Ch,Ke=Ch>0&&en>=0&&en<3&&g<I.zuend?(1-Math.exp(-en*20))*Math.exp(-en*2.4):0,dt=xt.material.uniforms;xt.visible=wr>.002&&$i<1&&g<I.zuend+.004,xt.visible&&(xt.position.copy(Pn),dt.uR.value=Dl,dt.uB.value=(l?.019:.0165)*(1-.4*ni)+.005,dt.uA.value=f(0,.22,wr)*(.8+2*ni*ni+.55*Ke)*(1-$i),dt.uEng.value=ni,dt.uInnen.value=.1*wr+1.25*Math.pow(ni,1.5));let qt=yt.material.uniforms;if(yt.visible=bt||ni>.02&&$i<1,yt.visible){let zt=bt?ho:Pn,Rn=2*Math.max(.5,ti.copy(zt).sub(Rt.position).dot(Ki))*_/innerHeight;yt.position.copy(zt),qt.uPx.value=l?620:900,yt.scale.setScalar(qt.uPx.value*Rn),qt.uA.value=bt?gt:-1,qt.uEng.value=ni*ni*(1-$i)}if(ht.visible=bt&&gt<1,ht.visible){let zt=ht.material.uniforms;ht.position.copy(ho),zt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-gt*4.5)),zt.uB.value=.012+.03*gt,zt.uA.value=Math.exp(-gt*5.5)*.55*(1-Math.exp(-gt*40))}let ve=Y.material.uniforms,Ie=g>I.zuend,nt=0,ye=-1,Be=0,Te=0;if(Gt.forEach(function(zt,Rn){let Mn=_e(Rn),ii=Ie?d((y-(Mn-be))/be,0,1):0;zt.z.set(ii*ii*(3-2*ii)*.55+ii*.45,f(Mn+.05,Mn+1.05,y),f(Mn-be+.3,Mn-.2,y)*(1-f(Mn+.9,Mn+2.7,y)),Ie?f(Mn-be,Mn-be+.32,y):0);let xn=Ie?f(Mn,Mn+.32,y):0;nt+=xn,Ph!==null&&Ph<Mn&&y>=Mn&&qn>0&&Ie?(zt.blitzZeit=ot,zt.tAn=-99,Wt.ereignis("muendung",Rn)):y<Mn-.05&&(zt.blitzZeit=-99,zt.tAn=-99);let ne=ot-zt.blitzZeit,Pt=zt.blitzZeit>0&&ne>=0&&ne<4,Nn=Pt?Math.exp(-ne*2.1)*(1-Math.exp(-ne*16)):0,fn=Mn-C,ci=Pt?fn+ne*2.6:99;if(zt.blitz=Ie?.45*Math.exp(-Math.pow((y-Mn)/.38,2))+.9*Nn:0,Pt&&ci>=y-.05&&zt.tAn<0&&(zt.tAn=ot),ve.uKom.value[Rn].set(fn,xn,ci,Pt?Math.exp(-ne*.9)*(1-Math.exp(-ne*25))*(1-f(y-.1,y+.3,ci))*1.1:0),zt.tAn>0){let Yn=ot-zt.tAn;Yn<2.5&&(Te=Math.max(Te,(1-Math.exp(-Yn*14))*Math.exp(-Yn*2.4)))}zt.blitz>Be&&(Be=zt.blitz,ye=Rn)}),Ph=y,on.visible=Ie&&y>_e(0)-be-.05&&y<_e(At-1)+2.8,Kt.visible=Be>.01,Kt.visible){let zt=Gt[ye],Rn=Kt.material.uniforms,Mn=2*Math.max(.5,ti.copy(zt.p[3]).sub(Rt.position).dot(Ki))*_/innerHeight;Rn.uStark.value=Math.min(.9,.75*Be),Rn.uUnruhe.value=.15,Rn.uGlimm.value=0,Rn.uSplit.value.set(9,0),Rn.uBunt.value=0,Rn.uWeich.value=1,ih(Kt,zt.p[3],1.4+1.4*Be,(15+26*Be)*(l?.7:1),Mn)}let tt=2*Math.max(.5,Math.hypot(Rt.position.x,Rt.position.z))*_/innerHeight;Y.visible=g>=I.zuend-.001&&y>pt+.005&&y<30,Y.visible&&(ve.uKern.value=(l?1.3:1.55)*tt,ve.uEnde.value=y,ve.uAn.value=1,ve.uZuend.value=bt?Math.exp(-gt*5)*.6:0,ve.uBreit.value=Math.min(1.8,((ve.uKern.value*(1+At*ve.uSchritt.value)*2.7+2*tt)*2+4*tt)*2.8*3.4));let it=ct/Tn,Nt=f(pt,Bt,y),Yt=1-f(.5,.9,it),mn=Math.abs(qn);Eh-=c,(Eh<=0||mn>.02&&hp<=.02&&ot-Il>.7)&&Yt>0&&W>.9&&(Il=ot,wh=ot*7.31%1,Eh=3+ot*3.7%1*1.4),hp=mn;let Fn=ot-Il;D.uSplit.value.set(Yt>0?Fn:9,wh);let Zn=ot-Ah,Mi=Math.max(uo,Zn>=0&&Zn<3.5?Math.exp(-Zn*2.3):0)*1.45;D.uGlimm.value=(Math.exp(-Fn*5)*.55+Math.min(.6,mn*7))*(.35+.65*Yt)+Ye*.7+Je.uPuls.value*.5+re*1.4+Mi*1.05+Ke*.9+ni*ni*(1-$i)*.8+tn*1.2+Te*.9,D.uGlimm.value+=.7*f(.92,1,it)*(1-$i),D.uUnruhe.value=(1-.62*it)*(1-.5*Nt)+ni*(1-$i)*.5,D.uFlach.value=J,D.uStark.value=W*(1-f(-.2,4,y)*.85);let Ts=f(I.zuend-.0015,I.zuend+.0025,g),As=1-.5*Math.pow(ni,1.4),Qs=f(.92,1,it)*(1-Ts),js=(ce<.05?j:2.4+4.6*it+.6*Nt+Ye*.9)*(1+.9*re+.36*Mi+.3*Ke+.25*Te),Tr=(13+37*it+14*Nt)*(1+Ye*.12+1.5*re+.42*Mi+.3*Ke+.18*Te)*(l?.65:1)*As*(1+.3*Qs),va=(2.2+.22*nt)*(1+.35*Te)*(l?.85:1),hs=(13+1.6*nt)*(1+.45*Te+.35*tn)*(l?.75:1);ih(ia,Pn,js+(va-js)*Ts,Tr+(hs-Tr)*Ts,O),ia.visible=D.uStark.value>.002,D.uWarm.value=f(0,.3,it)*(1-Ts)*(1-.6*ni),Je.uFunkeL.value.set(Pn.x,Pn.y,Pn.z,D.uStark.value*(.6+.9*it+.5*Ke+.5*ni*(1-$i)+1.6*tn+.6*Te)),Je.uRingL.value.set(Pn.x,Pn.y,Pn.z,Dl),Je.uRingHell.value=xt.visible?f(0,.5,wr)*(.35+2*ni)*(1-$i):0,Je.uStrahlL.value.set(pt,y,Y.visible?(.42+.085*nt)*(1+1.5*tn):0,ve.uKern.value*(1+ve.uSchritt.value*nt)*2.7+2*tt),Rp=nt}Oe.forEach(function(c){let g=c.b/2+.04,y=c.h/2+.04,_=[],P=[];[[0,y,g,y,0,.25],[g,y,g,-y,.25,.7],[g,-y,0,-y,.7,1]].forEach(D=>{[1,-1].forEach(W=>{_.push(D[0]*W,D[1],0,D[2]*W,D[3],0),P.push(D[4],D[5])})});let O=new _n;O.setAttribute("position",new wn(_,3)),O.setAttribute("aL",new wn(P,1));let H=new Ns(O,to.material.clone());H.renderOrder=16,H.frustumCulled=!1,c.gruppe.add(H),c.rahmen=H.material.uniforms});let Cp=he.farben.map(function(c,g){let y=Cl("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");y.fest=!0,y.platz=y.el.querySelector("i"),y.platzA=-1,y.sicht=0;let _={};return m(Xt(g)).getRGB(_,ai),y.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),y.wo=function(){return y.sicht},y}),ga=[],Oh=[],Pp=new Float32Array(G),zh=new Float32Array(G),kh=h(),Bl=h(),In=h(),Es=h();for(let c=0;c<G;c++)ga.push(h()),Oh.push({x:0,y:0,w:0});let vo=new _n,Ip=new Float32Array(G*6),Hh=new Float32Array(G*2);vo.setAttribute("position",new St(Ip,3).setUsage(Xi)),vo.setAttribute("aA",new St(Hh,1).setUsage(Xi));let Ol=new Ns(vo,new Ht(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Dn)));Ol.frustumCulled=!1,Ol.renderOrder=5,vn.add(Ol);let Vh=-1,Lp=0,zl=1.4,kl=null;function Dp(){let c=Math.tan(la*Math.PI/360),g=Rt.aspect<.8;!kl&&Gs&&(kl=Gs.closest(".lw-text"));let y=kl?kl.offsetTop:0;return(y>20?1-2*Math.max(g?120:96,y-(g?26:58))/innerHeight:g?.7:.53)*6.2*c}function f0(c,g){let y=Math.tan(Rt.fov*Math.PI/360),[_,P]=Oe;if(g>4.7&&g<P.oben_s-3){Rt.getWorldDirection(Ki),kh.setFromMatrixColumn(Rt.matrixWorld,0),Bl.setFromMatrixColumn(Rt.matrixWorld,1);let J=0;for(let re=0;re<G;re++){let pe=Oh[re];te(re,g,gn,ga[re],Es),pe.w=2*Math.max(.5,ti.copy(ga[re]).sub(Rt.position).dot(Ki))*y/innerHeight,ti.copy(ga[re]).project(Rt),pe.x=(ti.x*.5+.5)*innerWidth,pe.y=(-ti.y*.5+.5)*innerHeight,J=Math.max(J,pe.y),te(re,g+.85,gn,In,Es),In.project(Rt),Pp[re]=(In.x*.5+.5)*innerWidth}let j=J+(l?46:70);for(let re=0;re<G;re++)zh[re]=d(Pp[re],70,innerWidth-70);let ce=1-f(X+2.6,X+4.2,g);for(let re=0;re<G;re++){let pe=Cp[re],Ne=Oh[re],Ze=ut(re),ct=l?4.9+.5*re:5+.29*re,Ye,Ct;if(l)Ye=f(ct-.1,ct+.05,g)*(1-f(ct+.27,ct+.39,g))+f(Ze-.83,Ze-.63,g)*(re<G-1?1-f(Ze-.05,Ze+.13,g):1-f(Ze+.35,Ze+.7,g)),Ct=f(Ze-.83,Ze-.63,g);else{Ye=f(Ze-.95,Ze-.45,g)*ce,Ct=f(Ze-.4,Ze-.15,g)*(re<G-1?1-f(Ze+M-.65,Ze+M-.42,g):1)*(1-f(X+1.6,X+2.6,g));let bt=d(Math.round((g-T)/M),0,G-1),tn=f(T-1.2,T-.7,g)*(1-f(X+.4,X+1.2,g));re!==bt&&(Ye*=1-.55*tn)}let Qe=re===_.leit?f($e+.05,$e+1.05,g)*(1-f(_.oben_s-3.9,_.oben_s-2.7,g)):re===P.leit?f(_.unten_s+5.2,_.unten_s+6.2,g)*(1-f(P.oben_s-3.9,P.oben_s-2.7,g)):0;Ye=Math.max(Ye,Qe),Ct=Math.max(Ct,f(.5,1,Qe));{let bt=Qe>.02?re===_.leit?_.leitText:P.leitText:he.farben[re][1];pe.platz.textContent!==bt&&(pe.el.classList.toggle("lw-leit",Qe>.02),pe.platz.textContent=bt,pe.breit=Math.max(pe.el.offsetWidth,pe.platz.offsetWidth)+8||0)}pe.sicht=Ye,pe.ort.copy(ga[re]).addScaledVector(kh,(zh[re]-Ne.x)*Ne.w).addScaledVector(Bl,(Ne.y-j)*Ne.w),Math.abs(Ct-pe.platzA)>.004&&(pe.platzA=Ct,pe.platz.style.opacity=Ct.toFixed(3));let gt=(j-15-Ne.y-10)/Math.max(1,j-Ne.y);ti.copy(ga[re]).addScaledVector(Bl,-10*Ne.w),In.copy(ti).addScaledVector(kh,(zh[re]-Ne.x)*Ne.w*gt).addScaledVector(Bl,-(j-15-Ne.y-10)*Ne.w),Ip.set([ti.x,ti.y,ti.z,In.x,In.y,In.z],re*6),Hh[re*2]=Ye*.22,Hh[re*2+1]=Ye*.8}vo.attributes.position.needsUpdate=!0,vo.attributes.aA.needsUpdate=!0}else for(let J=0;J<G;J++)Cp[J].sicht=0;Ol.visible=!1;let H=d(Math.floor((g-T)/M)+1,0,G);H>Vh&&Vh>=0&&qn>0&&ot-Lp>.09&&(Lp=ot,Wt.ereignis("bahn",H-1)),Vh=H;let D=f(De-1.5,De+1.2,g),W=vl.material.uniforms;if(vl.visible=D>.001,vl.visible){Rt.getWorldDirection(Ki);let J=2*Math.max(.5,ti.copy(Cd).sub(Rt.position).dot(Ki))*y/innerHeight;zl+=(Dp()-zl)*(1-Math.exp(-c*5)),W.uStark.value=D,W.uGlimm.value=Je.uPuls.value*.7,W.uUnruhe.value=.8-.1*ca,W.uBunt.value=.6+.1*ca,ih(vl,Cd,3.2+ca*1.5+Je.uPuls.value*1.2,(24+ca*13)*(l?.7:1),J)}}window.addEventListener("resize",Sh),Sh(),Al();let Gh=new Hr,xo=R,Wh=!0,qh=!document.hidden,ot=0,_o=null,Hl=-99,Xh=null,Vl=0,Up=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){qh=!document.hidden,qh&&(Gh.getDelta(),Jh(1500),Dt.letzt=0,requestAnimationFrame($h))}),window.addEventListener("resize",function(){Jh(1500)});let Zh=h(),us=h(),yo=h(),Yh=h(),Js=new Hn,d0=new Hn,p0=new Hn,m0=new Gi,Kh=h(),g0=new Hn;function v0(c,g){let y=1-f(-1.5,1.5,c),_=g&&Lt<I.zuend?1-f(ee+.0015,I.zuend-.005,Lt):0,P=g?1-_:1;ta.a.material.uniforms.uDa.value=P,ta.b.visible=_>.002,ta.b.material.uniforms.uDa.value=_,ja.a.visible=y*P>.001,ja.a.material.uniforms.uHell.value=y*P,ja.b.visible=y*_>.002,ja.b.material.uniforms.uHell.value=y*_,_>.002&&(Kh.set(0,-c,0),[ta.b,ja.b].forEach(function(O){O.quaternion.copy(da),O.position.copy(Kh).applyQuaternion(da).negate().add(Kh)})),na.quaternion.copy(g?da:g0)}function $h(){if(!qh)return;requestAnimationFrame($h);let c=Math.min(Gh.getDelta(),.05);if(ki)return;ot+=c,Lt<0?(Lt=Ws,ao=Lt):Lt+=(Ws-Lt)*(1-Math.exp(-c*6.5)),Math.abs(Ws-Lt)<2e-5&&(Lt=Ws),qn+=((Lt-ao)/Math.max(c,.001)-qn)*(1-Math.exp(-c*8)),ao=Lt;let g=fh(Lt),y=so(Lt);pl(y,Wh?9:c),Vl+=((y-(Xh===null?y:Xh))/Math.max(c,.001)-Vl)*(1-Math.exp(-c*10)),Xh=y,Je.uZug.value=d(Vl*.11,-1.3,1.3),Je.uFront.value=y,Je.uZeit.value=ot,uh.uniforms.uZeit.value=ot%10,Je.uPuls.value*=Math.exp(-c*2.2),Je.uFluss.value+=c*(.85+1.25*Math.max(0,Vl)),Je.uNebel.value=1-f(-3,2,y),na.visible=Je.uNebel.value>.001,Ms+=(qs-Ms)*(1-Math.exp(-c*3.5)),Zs+=(Xs-Zs)*(1-Math.exp(-c*3.5)),Mr+=((Ys?1:0)-Mr)*(1-Math.exp(-c*5)),Je.uMausAn.value=Mr,Ys&&Je.uMaus.value.set(qs,-Xs),Ks*=Math.exp(-c*1.4),oo+=(Ks-oo)*(1-Math.exp(-c*5));let _=d(Ms+oo,-1.4,1.4);kg(Lt,_),_o===null?y>=0&&i.classList.add("lw-gebrochen"):_o<0&&y>=0?(Hl=ot,i.classList.add("lw-gebrochen"),Je.uWelle0.value.set(Hs.x,Hs.y,Hs.z,ot),Wt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):y<-.3&&_o>=-.3&&i.classList.remove("lw-gebrochen"),_o=y,Up!==null&&(Hl=ot-Up,Je.uWelle0.value.set(Hs.x,Hs.y,Hs.z,Hl));let P=ot-Hl,O=P<6?Math.exp(-P*1.7):0,H=P<2?Math.exp(-P*11):0,D=P<3?Math.exp(-P*2.4)*(1-Math.exp(-P*22)):0,W=f(-2,-1.3,y),J=f(-1.5,-1,y)*(1-f(14,22,y)),j=.44*(1-f(-1.6,-.9,y)),ce=Math.exp(-Math.pow((y+.86)/.1,2));to.material.uniforms.uZeichne.value=W,to.material.uniforms.uAn.value=1-f(12,20,y)*.9+ce*1.5,to.visible=W>0&&y<24,_r.uniforms.uLicht.value=J,Ld.uniforms.uLicht.value=J,_r.uniforms.uBruch.value=O,_r.uniforms.uGlut.value=f(ze-2.5,ze+.1,y)*(1-f(10,20,y)*.7)+O*1.2,_r.uniforms.uFarbig.value=f(-.1,.3,y),eo.visible=rh.visible=J>.002,no.material.uniforms.uInnen.value=d((y-ze)/-ze,0,1)*1.15,no.visible=y>ze&&y<26;let re=f(-2,-1.3,y)*(1-f(.6,3.5,y)),pe=R+(Math.sin(ot*.5)*.012+Ms*.13)*re;Math.abs(pe-xo)>1e-5&&(xo+=(pe-xo)*(1-Math.exp(-c*7)),Pg(xo)),sa.rotation.z=xo-R+j,sa.rotation.x=Zs*.1*re,sa.rotation.y=Math.sin(ot*.3)*.03+Ms*.06*re,_s.material.uniforms.uBruch.value=O,_s.material.uniforms.uGrell.value=H,_s.material.uniforms.uRest.value=f(-.05,.4,y)*(1-f(3,7,y)),_s.visible=y>-.1&&y<8,is.material.uniforms.uR.value=P*.16,is.material.uniforms.uA.value=P<5?Math.exp(-P*1.1)*1.4:0,is.visible=P<5,Je.bandHell.value=1+O*.9;let Ne=-1,Ze=-1,ct=0,Ye=0;if(Oe.forEach((ve,Ie)=>{let nt=d((y-ve.oben_s)/(ve.unten_s+.4-ve.oben_s),0,1),ye=f(ve.s+1,ve.s+2.6,g),Be=f(ve.oben_s-2.2,ve.oben_s-.3,y);ve.auf=nt,ve.fern=ye,ve.flaeche.uAuf.value=nt,ve.schein.uAn.value=f(.1,1,nt),ve.rahmen.uZeichne.value=Be,ve.rahmen.uAn.value=1-.8*f(.05,.9,nt),ve.gruppe.visible=Be>0&&g<ve.s+9,nt>.985&&ye<.03&&(Ne=Ie),nt>.3&&ye<.6&&(Ze=Ie),nt>.985&&!ve.fertig?(ve.fertig=!0,_o!==null&&qn>1e-5&&(ve.moment=ot,Je.uWelle0.value.set(Fe,-ve.s,0,ot),Je.uWelle1.value.set(Fe,-ve.s,0,ot),Wt.ereignis("werk",Ie))):nt<.5&&(ve.fertig=!1);let Te=ot-ve.moment,tt=Te<3?Math.exp(-Te*3.2)*(1-Math.exp(-Te*30)):0;ve.flaeche.uBlitz.value=tt,ve.schein.uAn.value*=1+2.6*tt,ve.ring.visible=Te<4.5,ve.ring.visible&&(ve.ring.material.uniforms.uR.value=Te*.2+.12,ve.ring.material.uniforms.uA.value=Math.exp(-Te*1.2)*1.1),ct=Math.max(ct,tt),Ye=Math.max(Ye,Te<3?Math.exp(-Te*2.6)*(1-Math.exp(-Te*22)):0);let it=Ne===Ie?1:0;ve.gruppe.rotation.y+=(Ms*.09*it-ve.gruppe.rotation.y)*(1-Math.exp(-c*4)),ve.gruppe.rotation.x+=(Zs*.06*it-ve.gruppe.rotation.x)*(1-Math.exp(-c*4))}),y>Le[0]-9&&!oa.length&&(oa=Fd.map(ch)),Ne===0&&oa.length){Ml+=c;let ve=Oe[0].flaeche;Ml>4.2?(ve.uBild.value=oa[yl],yl=(yl+1)%oa.length,ve.uBild2.value=oa[yl],ve.uMisch.value=0,Ml=0):ve.uBild2.value!==_l&&(ve.uMisch.value=f(3,4.2,Ml))}if(y>Le[1]-12&&Ug(),_i){let ve=Oe[1].auf>.5&&Oe[1].fern<.6;if(ve&&_i.paused){let nt=_i.play();nt&&nt.catch&&nt.catch(function(){})}else!ve&&!_i.paused&&_i.pause();let Ie=Oe[1].flaeche;Ie.uMisch.value+=((io&&ve?1:0)-Ie.uMisch.value)*(1-Math.exp(-c*3))}let Ct=cs>0&&ot-cs>=0&&ot-cs<2?Math.exp(-(ot-cs)*9)*.6:0;Li.strength=.5+.22*f(.3,1,Lt)+H*.9+O*.2+ct*.45+Ct*.5,uh.uniforms.uSaum.value=7e-4*f(-.5,.5,y)+O*.012+Math.min(.004,Math.abs(qn)*.02)*f(-.6,.4,y);let Qe=Gd(g),gt=ot-cs,bt=cs>0&&gt>=0&&gt<3?Math.exp(-gt*2.6)*(1-Math.exp(-gt*22)):0,tn=Bd(g)+D*1.3+Ye*.55+bt*.45,en=Od(g)+_*.3*Qe+Math.sin(ot*.17)*.015*Qe,Ke=zd(g)-Zs*.5*Qe+Math.sin(ot*.23)*.03*Qe;if(us.set(Vd(g)+Math.sin(en)*tn,-g+Ke,Math.cos(en)*tn),ua.set(Hd(g)+_*.42*Qe,-g-kd(g)-f(De-6,De-1,g)*zl-Zs*.2*Qe,0),D>.001&&(us.x+=Math.sin(P*41)*.05*D,us.y+=Math.cos(P*53)*.05*D),bt>.001&&(us.x+=Math.sin(gt*37)*.025*bt,us.y+=Math.cos(gt*47)*.03*bt),l){let ve=Oe[0],Ie=f($e-.2,$e+1.3,y)*(1-f(ve.oben_s-7,ve.oben_s-3.2,y))*1.05;us.x-=Ie,ua.x-=Ie}{let ve=f(.15,.85,oe(Lt)),Ie=Lt>=ee,nt=ve*Mr*(1-f(I.eng[0],I.zuend-.002,Lt));Js.identity(),Yh.set(0,1,0),ve>.001&&Lt<I.zuend&&(yo.set(0,-y,0),Ie||Js.slerp(d0.copy(da).invert(),ve),Js.multiply(p0.setFromEuler(m0.set(Zs*.05*nt,Ms*.07*nt,0))),us.sub(yo).applyQuaternion(Js).add(yo),ua.sub(yo).applyQuaternion(Js).add(yo),Yh.applyQuaternion(Js)),v0(y,Ie)}Rt.position.copy(us),Rt.up.copy(Yh),Rt.lookAt(ua),na.position.copy(us),Je.uFokus.value=us.distanceTo(ua);let dt=f(I.zuend-.004,I.zuend+.004,Lt)*(1-f($-.01,$+.02,Lt));Rt.rotateZ(d(qn*1.4,-.07,.07)*(1-.7*f(1,6,g))*(1-dt)-_*.055*Qe*(1-.6*dt));let qt=la+d(Math.abs(qn)*70,0,7)+D*6+Ye*3.5+bt*2.5;Math.abs(Rt.fov-qt)>.01&&(Rt.fov+=(qt-Rt.fov)*(1-Math.exp(-c*6)),Rt.updateProjectionMatrix()),Rt.updateMatrixWorld(),h0(c,Lt,y),f0(c,y);for(let ve=0;ve<ha.length;ve++){let Ie=ha[ve];Ie.wo&&Ie.zeige(Ie.wo())}if(vh.forEach((ve,Ie)=>{let nt=Oe[Ie],ye=Ze===Ie;if(ye){nt.gruppe.updateMatrixWorld();let Be=1e9,Te=1e9,tt=-1e9,it=-1e9;for(let Nt=0;Nt<4;Nt++){Zh.set((Nt%2?.5:-.5)*nt.b,(Nt<2?.5:-.5)*nt.h,0).applyMatrix4(nt.gruppe.matrixWorld).project(Rt);let Yt=(Zh.x*.5+.5)*innerWidth,mn=(-Zh.y*.5+.5)*innerHeight;Be=Math.min(Be,Yt),Te=Math.min(Te,mn),tt=Math.max(tt,Yt),it=Math.max(it,mn)}ve.style.left=Be+"px",ve.style.top=Te+"px",ve.style.width=tt-Be+"px",ve.style.height=it-Te+"px"}ve.hidden===ye&&(ve.hidden=!ye,!ye&&Ss&&Ss.classList.remove("lw-tauchen"))}),ro){let ve=performance.now(),Ie=ve-Kd,nt=!ph&&Lt<.02,ye=ve<mh&&Ie>250,Be=br>.5&&Lt<ee,Te=(nt||ye||Ie>(Be?900:1800)&&Lt<bl-.04)&&!ki&&Lt<bl-.005;if(ro.classList.toggle("lw-an",Te),ro.classList.toggle("lw-gross",nt||ye||Be&&Ie>2600),dh){let tt=nt?"Nach unten scrollen":Ze>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";dh.textContent!==tt&&(dh.textContent=tt)}}Lt<bl-.01&&(as*=Math.exp(-c*.8)),Wt.stille(as),Wt.takt(c,Lt,qn,y>=0,f(.86,bl+.02,Lt)),eo.visible&&(Ud.forEach(ve=>{ve.userData.s=ve.visible,ve.visible=!1}),Ln.setRenderTarget(sh),Ln.clear(),Ln.render(vn,Rt),Ln.setRenderTarget(null),Ud.forEach(ve=>{ve.visible=ve.userData.s})),yr.render(c),Wh&&(Wh=!1,i.classList.add("lw-bereit")),x0()}let Dt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function Jh(c){Dt.ruhBis=Math.max(Dt.ruhBis,performance.now()+c),Dt.t=0,Dt.n=0}function Qh(c){let g=Dt.stufe,y=Pi[g],_=Pi[c],P=performance.now();if(c>g&&P-Dt.hochZeit<2e4&&(Dt.gesperrt[g]=!0),c<g&&(Dt.hochZeit=P),Dt.stufe=c,Dt.gut=0,Dt.schlecht=0,Dt.wechsel++,i.setAttribute("data-lw-stufe",c),Je.uMenge.value=_.menge,_.pr!==y.pr||_.schein!==y.schein){Qr=_.schein,Ln.setPixelRatio(_.pr);let O=Lt;Sh(),Lt=O,ao=O}Jh(1500)}function x0(){let c=performance.now(),g=Dt.letzt?(c-Dt.letzt)/1e3:0;if(Dt.letzt=c,!g||c<Dt.ruhBis){Dt.t=0,Dt.n=0;return}if(g>.2){Dt.t=0,Dt.n=0;return}if(Dt.t+=g,Dt.n++,Dt.t<2)return;let y=Dt.n/Dt.t;Dt.bps=y,Dt.t=0,Dt.n=0,y<30?(Dt.gut=0,++Dt.schlecht>=3&&Dt.stufe<Pi.length-1&&Qh(Dt.stufe+1)):y>50?(Dt.schlecht=0,++Dt.gut>=(l?8:5)&&Dt.stufe>0&&!Dt.gesperrt[Dt.stufe-1]&&Qh(Dt.stufe-1)):(Dt.schlecht=0,Dt.gut=0)}n.has("p")&&(rs=d(parseFloat(n.get("p"))||0,0,1),Ws=rs);let jh=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),_0={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(jh&&rs===null){let c=zi.find(g=>g.ort===jh[1])||zi.find(g=>g.ort===_0[jh[1]]);c&&c.von>0&&(wl((c.von+c.bis)/2,!0),Al(),ph=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Lt,ort:qd(Math.max(0,Lt)),tau:fh(Math.max(0,Lt)),front:Je.uFront.value,leicht:l,abstand:hh,ton:Wt.zustand(),pegel:Wt.pegel(),tonAn:Wt.laeuft(),leiser:Wt.leiser(),neigung:Ms+oo,sEin:ze,funke:[Pn.x,Pn.y,Pn.z],punktOk:Kg}},wolke:function(){return Se.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Xn.map(c=>[+Se[c].vz.toFixed(2),+(Se[c].g-Se[c].reise).toFixed(3),+Se[c].t.toFixed(2),Math.round(Se[c].sx),Math.round(Se[c].sy),Se[c].zeigen?1:0,+Se[c].lbl.toFixed(2),+(Se[c].nah||0).toFixed(2),(Se[c].spruch||"").replace(/<[^>]+>/g,""),+(Se[c].bew||0).toFixed(2),Se[c].schweif])},wolkeStand:function(){return{g:(so(Math.max(0,Lt))-Me)/(st-Me),geburt:oe(Math.max(0,Lt)),wunschLetzt:pa,wunschAb:Ah,zeit:ot,roh:bh(Math.max(0,Lt)),dehnF:os.f}},roh:function(c){return bh(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Sr.toFixed(2)};return Xn.forEach(g=>{let y=Se[g];if(y.zeigen){c.zeigen++;return}if(y.t>0){c.fliegt++;return}if(y.sperre>ot){c.sperre++;return}if(!(y.g-y.reise-Rh>.035)){c.baldLos++;return}if(!Fh(y,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Xn.forEach(g=>{let y=Se[g],_=y.schild;if(!_||!_.da)return;let P=+_.el.style.opacity;if(!(P>.05))return;let O=_.el.getBoundingClientRect();c.push({text:(y.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(O.left),y0:Math.round(O.top),x1:Math.round(O.right),y1:Math.round(O.bottom),t:+y.t.toFixed(2),vz:+y.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(Di),funke:[Math.round(yi),Math.round(ws)],tempo:+Sr.toFixed(3),g:+Rh.toFixed(3),winkel:+ap.toFixed(3),punkte:Se.filter(g=>g.sx>-900).length}},zuendung:function(){return{ringDa:+wr.toFixed(3),kEng:+ni.toFixed(3),koll:+$i.toFixed(3),rRing:+Dl.toFixed(3),ring:xt.visible,front:+Je.uFront.value.toFixed(3),sZuend:pt,zuendZeit:cs,strahl:Y.visible,eingemuendet:+Rp.toFixed(2),funke:[ia.visible,+ia.material.uniforms.uStark.value.toFixed(3),+ia.scale.x.toFixed(4)],zufluesse:Gt.map(c=>[+_e(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:Y.material.uniforms.uKom.value.map(c=>c.toArray().map(g=>+g.toFixed(2))),hand:Lt>=ee,umweltGedreht:ta.b.visible?+ta.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=Pi[Dt.stufe];return{stufe:Dt.stufe,von:Pi.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Dt.bps),wechsel:Dt.wechsel,gesperrt:Object.keys(Dt.gesperrt).join(",")}},stufe:function(c){return Qh(d(c|0,0,Pi.length-1)),Pi[Dt.stufe]},szene:vn,oeffne:$d,zu:El,klang:Wt,schild:Cl,schilder:ha,kamera:Rt,zeiger:function(c,g){qs=c,Xs=g,Ys=!0,_h=!0,Jd+=.05},setze:function(c,g){if(c===null){rs=null,Al();return}rs=d(+c||0,0,1),Ws=rs,g&&(Lt=rs,ao=rs)}},requestAnimationFrame($h)})();
