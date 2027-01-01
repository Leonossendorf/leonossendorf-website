/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var C2=0,Am=1,P2=2;var Rm=1,Cm=2,wa=3,Ns=0,tr=1,gi=2,oa=0,Sl=1,Rs=2,Pm=3,Lm=4,Ta=5,Zo=100,L2=101,I2=102,D2=103,z2=104,F2=200,Aa=201,U2=202,B2=203,Xh=204,ks=205,N2=206,k2=207,O2=208,H2=209,V2=210,G2=211,W2=212,q2=213,X2=214,bf=0,Mf=1,Sf=2,El=3,Ef=4,wf=5,Tf=6,Af=7,Im=0,Z2=1,$2=2,la=0,Rf=1,Cf=2,Pf=3,Lf=4,K2=5,If=6,Vc=7;var Dm=300,Dl=301,zl=302,Df=303,zf=304,p0=306,$o=1e3,Xo=1001,Pc=1002,Vr=1003,Y2=1004;var m0=1005;var Zi=1006,Ff=1007;var ms=1008;var Ra=1009,zm=1010,Fm=1011,Gc=1012,Uf=1013,el=1014,Hs=1015,Mr=1016,Bf=1017,Nf=1018,Fl=1020,Um=35902,Bm=1021,Nm=1022,gs=1023,km=1024,Om=1025,Ml=1026,wl=1027,Hm=1028,kf=1029,Vm=1030,Of=1031;var Hf=1033,g0=33776,v0=33777,x0=33778,y0=33779,Vf=35840,Gf=35841,Wf=35842,qf=35843,Xf=36196,Zf=37492,$f=37496,Kf=37808,Yf=37809,Jf=37810,jf=37811,Qf=37812,ed=37813,td=37814,nd=37815,id=37816,rd=37817,sd=37818,ad=37819,od=37820,ld=37821,_0=36492,cd=36494,ud=36495,Gm=36283,hd=36284,fd=36285,dd=36286;var Vu=2300,Zh=2301,qh=2302,gm=2400,vm=2401,xm=2402;var J2=3200,j2=3201;var Q2=0,ev=1,co="",Ti="srgb",Tl="srgb-linear",Gu="linear",mi="srgb";var bl=7680;var ym=519,tv=512,nv=513,iv=514,Wm=515,rv=516,sv=517,av=518,ov=519,_m=35044,Vs=35048;var qm="300 es",Sa=2e3,Wu=2001,so=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wp=Math.PI/180,$h=180/Math.PI;function Wc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kr[i&255]+kr[i>>8&255]+kr[i>>16&255]+kr[i>>24&255]+"-"+kr[e&255]+kr[e>>8&255]+"-"+kr[e>>16&15|64]+kr[e>>24&255]+"-"+kr[t&63|128]+kr[t>>8&255]+"-"+kr[t>>16&255]+kr[t>>24&255]+kr[n&255]+kr[n>>8&255]+kr[n>>16&255]+kr[n>>24&255]).toLowerCase()}function Qn(i,e,t){return Math.max(e,Math.min(t,i))}function hy(i,e){return(i%e+e)%e}function qp(i,e,t){return(1-t)*i+t*e}function zu(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class i{constructor(e,t,n,r,s,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h)}set(e,t,n,r,s,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],v=n[7],x=n[2],_=n[5],S=n[8],A=r[0],y=r[3],p=r[6],k=r[1],F=r[4],C=r[7],K=r[2],X=r[5],j=r[8];return s[0]=a*A+o*k+l*K,s[3]=a*y+o*F+l*X,s[6]=a*p+o*C+l*j,s[1]=h*A+u*k+v*K,s[4]=h*y+u*F+v*X,s[7]=h*p+u*C+v*j,s[2]=x*A+_*k+S*K,s[5]=x*y+_*F+S*X,s[8]=x*p+_*C+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*s*u+n*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],v=u*a-o*h,x=o*l-u*s,_=h*s-a*l,S=t*v+n*x+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(r*h-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*l)*A,e[5]=(r*s-o*t)*A,e[6]=_*A,e[7]=(n*l-h*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xp.makeScale(e,t)),this}rotate(e){return this.premultiply(Xp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xp=new qn;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lv(){let i=Lc("canvas");return i.style.display="block",i}var Qg={};function Ul(i){i in Qg||(Qg[i]=!0,console.warn(i))}function cv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function uv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var e2=new qn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t2=new qn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fy(){let i={enabled:!0,workingColorSpace:Tl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mi&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mi&&(r.r=Rc(r.r),r.g=Rc(r.g),r.b=Rc(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===co?Gu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tl]:{primaries:e,whitePoint:n,transfer:Gu,toXYZ:e2,fromXYZ:t2,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:n,transfer:mi,toXYZ:e2,fromXYZ:t2,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),i}var ti=fy();function ro(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mc,Kh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mc===void 0&&(mc=Lc("canvas")),mc.width=e.width,mc.height=e.height;let n=mc.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mc}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ro(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ro(t[n]/255)*255):t[n]=ro(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dy=0,qu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Wc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zp(r[a].image)):s.push(Zp(r[a]))}else s=Zp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var py=0,Hi=class i extends so{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xo,r=Xo,s=Zi,a=ms,o=gs,l=Ra,h=i.DEFAULT_ANISOTROPY,u=co){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Wc(),this.name="",this.source=new qu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $o:e.x=e.x-Math.floor(e.x);break;case Xo:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $o:e.y=e.y-Math.floor(e.y);break;case Xo:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=Dm;Hi.DEFAULT_ANISOTROPY=1;var ni=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,h=l[0],u=l[4],v=l[8],x=l[1],_=l[5],S=l[9],A=l[2],y=l[6],p=l[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(S-y)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(S+y)<.1&&Math.abs(h+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(h+1)/2,C=(_+1)/2,K=(p+1)/2,X=(u+x)/4,j=(v+A)/4,ee=(S+y)/4;return F>C&&F>K?F<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(F),r=X/n,s=j/n):C>K?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=X/r,s=ee/r):K<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(K),n=j/s,r=ee/s),this.set(n,r,s,t),this}let k=Math.sqrt((y-S)*(y-S)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(k)<.001&&(k=1),this.x=(y-S)/k,this.y=(v-A)/k,this.z=(x-u)/k,this.w=Math.acos((h+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this.z=Qn(this.z,e.z,t.z),this.w=Qn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this.z=Qn(this.z,e,t),this.w=Qn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends so{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ni(0,0,e,t),this.scissorTest=!1,this.viewport=new ni(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Hi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ji=class extends Yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xu=class extends Hi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vr,this.minFilter=Vr,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends Hi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vr,this.minFilter=Vr,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],h=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],_=s[a+1],S=s[a+2],A=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=_,e[t+2]=S,e[t+3]=A;return}if(v!==A||l!==x||h!==_||u!==S){let y=1-o,p=l*x+h*_+u*S+v*A,k=p>=0?1:-1,F=1-p*p;if(F>Number.EPSILON){let K=Math.sqrt(F),X=Math.atan2(K,p*k);y=Math.sin(y*X)/K,o=Math.sin(o*X)/K}let C=o*k;if(l=l*y+x*C,h=h*y+_*C,u=u*y+S*C,v=v*y+A*C,y===1-o){let K=1/Math.sqrt(l*l+h*h+u*u+v*v);l*=K,h*=K,u*=K,v*=K}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],h=n[r+2],u=n[r+3],v=s[a],x=s[a+1],_=s[a+2],S=s[a+3];return e[t]=o*S+u*v+l*_-h*x,e[t+1]=l*S+u*x+h*v-o*_,e[t+2]=h*S+u*_+o*x-l*v,e[t+3]=u*S-o*v-l*x-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(r/2),v=o(s/2),x=l(n/2),_=l(r/2),S=l(s/2);switch(a){case"XYZ":this._x=x*u*v+h*_*S,this._y=h*_*v-x*u*S,this._z=h*u*S+x*_*v,this._w=h*u*v-x*_*S;break;case"YXZ":this._x=x*u*v+h*_*S,this._y=h*_*v-x*u*S,this._z=h*u*S-x*_*v,this._w=h*u*v+x*_*S;break;case"ZXY":this._x=x*u*v-h*_*S,this._y=h*_*v+x*u*S,this._z=h*u*S+x*_*v,this._w=h*u*v-x*_*S;break;case"ZYX":this._x=x*u*v-h*_*S,this._y=h*_*v+x*u*S,this._z=h*u*S-x*_*v,this._w=h*u*v+x*_*S;break;case"YZX":this._x=x*u*v+h*_*S,this._y=h*_*v+x*u*S,this._z=h*u*S-x*_*v,this._w=h*u*v-x*_*S;break;case"XZY":this._x=x*u*v-h*_*S,this._y=h*_*v-x*u*S,this._z=h*u*S+x*_*v,this._w=h*u*v+x*_*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(u-l)*_,this._y=(s-h)*_,this._z=(a-r)*_}else if(n>o&&n>v){let _=2*Math.sqrt(1+n-o-v);this._w=(u-l)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(s+h)/_}else if(o>v){let _=2*Math.sqrt(1+o-n-v);this._w=(s-h)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+v-n-o);this._w=(a-r)/_,this._x=(s+h)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+r*h-s*l,this._y=r*u+a*l+s*o-n*h,this._z=s*u+a*h+n*l-r*o,this._w=a*u-n*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let _=1-t;return this._w=_*a+t*this._w,this._x=_*n+t*this._x,this._y=_*r+t*this._y,this._z=_*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),v=Math.sin((1-t)*u)/h,x=Math.sin(t*u)/h;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(n2.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(n2.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+l*h+a*v-o*u,this.y=n+l*u+o*h-s*v,this.z=r+l*v+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qn(this.x,e.x,t.x),this.y=Qn(this.y,e.y,t.y),this.z=Qn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qn(this.x,e,t),this.y=Qn(this.y,e,t),this.z=Qn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $p.copy(this).projectOnVector(e),this.sub($p)}reflect(e){return this.sub($p.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$p=new ne,n2=new Ui,Ko=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ia.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ia.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ia.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ia):ia.fromBufferAttribute(s,a),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_h.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_h.copy(n.boundingBox)),_h.applyMatrix4(e.matrixWorld),this.union(_h)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fu),bh.subVectors(this.max,Fu),gc.subVectors(e.a,Fu),vc.subVectors(e.b,Fu),xc.subVectors(e.c,Fu),ko.subVectors(vc,gc),Oo.subVectors(xc,vc),vl.subVectors(gc,xc);let t=[0,-ko.z,ko.y,0,-Oo.z,Oo.y,0,-vl.z,vl.y,ko.z,0,-ko.x,Oo.z,0,-Oo.x,vl.z,0,-vl.x,-ko.y,ko.x,0,-Oo.y,Oo.x,0,-vl.y,vl.x,0];return!Kp(t,gc,vc,xc,bh)||(t=[1,0,0,0,1,0,0,0,1],!Kp(t,gc,vc,xc,bh))?!1:(Mh.crossVectors(ko,Oo),t=[Mh.x,Mh.y,Mh.z],Kp(t,gc,vc,xc,bh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qa=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],ia=new ne,_h=new Ko,gc=new ne,vc=new ne,xc=new ne,ko=new ne,Oo=new ne,vl=new ne,Fu=new ne,bh=new ne,Mh=new ne,xl=new ne;function Kp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){xl.fromArray(i,s);let o=r.x*Math.abs(xl.x)+r.y*Math.abs(xl.y)+r.z*Math.abs(xl.z),l=e.dot(xl),h=t.dot(xl),u=n.dot(xl);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var my=new Ko,Uu=new ne,Yp=new ne,Yo=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):my.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uu.subVectors(e,this.center);let t=Uu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Uu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uu.copy(e.center).add(Yp)),this.expandByPoint(Uu.copy(e.center).sub(Yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},eo=new ne,Jp=new ne,Sh=new ne,Ho=new ne,jp=new ne,Eh=new ne,Qp=new ne,Al=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eo.copy(this.origin).addScaledVector(this.direction,t),eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jp.copy(e).add(t).multiplyScalar(.5),Sh.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(Jp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Sh),o=Ho.dot(this.direction),l=-Ho.dot(Sh),h=Ho.lengthSq(),u=Math.abs(1-a*a),v,x,_,S;if(u>0)if(v=a*l-o,x=a*o-l,S=s*u,v>=0)if(x>=-S)if(x<=S){let A=1/u;v*=A,x*=A,_=v*(v+a*x+2*o)+x*(a*v+x+2*l)+h}else x=s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*l)+h;else x=-s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*l)+h;else x<=-S?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-l),s),_=-v*v+x*(x+2*l)+h):x<=S?(v=0,x=Math.min(Math.max(-s,-l),s),_=x*(x+2*l)+h):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-l),s),_=-v*v+x*(x+2*l)+h);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Jp).addScaledVector(Sh,x),_}intersectSphere(e,t){eo.subVectors(e.center,this.origin);let n=eo.dot(this.direction),r=eo.dot(eo)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,h=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return h>=0?(n=(e.min.x-x.x)*h,r=(e.max.x-x.x)*h):(n=(e.max.x-x.x)*h,r=(e.min.x-x.x)*h),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,l=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,l=(e.min.z-x.z)*v),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eo)!==null}intersectTriangle(e,t,n,r,s){jp.subVectors(t,e),Eh.subVectors(n,e),Qp.crossVectors(jp,Eh);let a=this.direction.dot(Qp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ho.subVectors(this.origin,e);let l=o*this.direction.dot(Eh.crossVectors(Ho,Eh));if(l<0)return null;let h=o*this.direction.dot(jp.cross(Ho));if(h<0||l+h>a)return null;let u=-o*Ho.dot(Qp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class i{constructor(e,t,n,r,s,a,o,l,h,u,v,x,_,S,A,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h,u,v,x,_,S,A,y)}set(e,t,n,r,s,a,o,l,h,u,v,x,_,S,A,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=v,p[14]=x,p[3]=_,p[7]=S,p[11]=A,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/yc.setFromMatrixColumn(e,0).length(),s=1/yc.setFromMatrixColumn(e,1).length(),a=1/yc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),h=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,_=a*v,S=o*u,A=o*v;t[0]=l*u,t[4]=-l*v,t[8]=h,t[1]=_+S*h,t[5]=x-A*h,t[9]=-o*l,t[2]=A-x*h,t[6]=S+_*h,t[10]=a*l}else if(e.order==="YXZ"){let x=l*u,_=l*v,S=h*u,A=h*v;t[0]=x+A*o,t[4]=S*o-_,t[8]=a*h,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=_*o-S,t[6]=A+x*o,t[10]=a*l}else if(e.order==="ZXY"){let x=l*u,_=l*v,S=h*u,A=h*v;t[0]=x-A*o,t[4]=-a*v,t[8]=S+_*o,t[1]=_+S*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let x=a*u,_=a*v,S=o*u,A=o*v;t[0]=l*u,t[4]=S*h-_,t[8]=x*h+A,t[1]=l*v,t[5]=A*h+x,t[9]=_*h-S,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let x=a*l,_=a*h,S=o*l,A=o*h;t[0]=l*u,t[4]=A-x*v,t[8]=S*v+_,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=_*v+S,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*l,_=a*h,S=o*l,A=o*h;t[0]=l*u,t[4]=-v,t[8]=h*u,t[1]=x*v+A,t[5]=a*u,t[9]=_*v-S,t[2]=S*v-_,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gy,e,vy)}lookAt(e,t,n){let r=this.elements;return Es.subVectors(e,t),Es.lengthSq()===0&&(Es.z=1),Es.normalize(),Vo.crossVectors(n,Es),Vo.lengthSq()===0&&(Math.abs(n.z)===1?Es.x+=1e-4:Es.z+=1e-4,Es.normalize(),Vo.crossVectors(n,Es)),Vo.normalize(),wh.crossVectors(Es,Vo),r[0]=Vo.x,r[4]=wh.x,r[8]=Es.x,r[1]=Vo.y,r[5]=wh.y,r[9]=Es.y,r[2]=Vo.z,r[6]=wh.z,r[10]=Es.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],v=n[5],x=n[9],_=n[13],S=n[2],A=n[6],y=n[10],p=n[14],k=n[3],F=n[7],C=n[11],K=n[15],X=r[0],j=r[4],ee=r[8],z=r[12],I=r[1],Z=r[5],we=r[9],he=r[13],Me=r[2],q=r[6],Se=r[10],He=r[14],_e=r[3],et=r[7],ut=r[11],Be=r[15];return s[0]=a*X+o*I+l*Me+h*_e,s[4]=a*j+o*Z+l*q+h*et,s[8]=a*ee+o*we+l*Se+h*ut,s[12]=a*z+o*he+l*He+h*Be,s[1]=u*X+v*I+x*Me+_*_e,s[5]=u*j+v*Z+x*q+_*et,s[9]=u*ee+v*we+x*Se+_*ut,s[13]=u*z+v*he+x*He+_*Be,s[2]=S*X+A*I+y*Me+p*_e,s[6]=S*j+A*Z+y*q+p*et,s[10]=S*ee+A*we+y*Se+p*ut,s[14]=S*z+A*he+y*He+p*Be,s[3]=k*X+F*I+C*Me+K*_e,s[7]=k*j+F*Z+C*q+K*et,s[11]=k*ee+F*we+C*Se+K*ut,s[15]=k*z+F*he+C*He+K*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],v=e[6],x=e[10],_=e[14],S=e[3],A=e[7],y=e[11],p=e[15];return S*(+s*l*v-r*h*v-s*o*x+n*h*x+r*o*_-n*l*_)+A*(+t*l*_-t*h*x+s*a*x-r*a*_+r*h*u-s*l*u)+y*(+t*h*v-t*o*_-s*a*v+n*a*_+s*o*u-n*h*u)+p*(-r*o*u-t*l*v+t*o*x+r*a*v-n*a*x+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],v=e[9],x=e[10],_=e[11],S=e[12],A=e[13],y=e[14],p=e[15],k=v*y*h-A*x*h+A*l*_-o*y*_-v*l*p+o*x*p,F=S*x*h-u*y*h-S*l*_+a*y*_+u*l*p-a*x*p,C=u*A*h-S*v*h+S*o*_-a*A*_-u*o*p+a*v*p,K=S*v*l-u*A*l-S*o*x+a*A*x+u*o*y-a*v*y,X=t*k+n*F+r*C+s*K;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/X;return e[0]=k*j,e[1]=(A*x*s-v*y*s-A*r*_+n*y*_+v*r*p-n*x*p)*j,e[2]=(o*y*s-A*l*s+A*r*h-n*y*h-o*r*p+n*l*p)*j,e[3]=(v*l*s-o*x*s-v*r*h+n*x*h+o*r*_-n*l*_)*j,e[4]=F*j,e[5]=(u*y*s-S*x*s+S*r*_-t*y*_-u*r*p+t*x*p)*j,e[6]=(S*l*s-a*y*s-S*r*h+t*y*h+a*r*p-t*l*p)*j,e[7]=(a*x*s-u*l*s+u*r*h-t*x*h-a*r*_+t*l*_)*j,e[8]=C*j,e[9]=(S*v*s-u*A*s-S*n*_+t*A*_+u*n*p-t*v*p)*j,e[10]=(a*A*s-S*o*s+S*n*h-t*A*h-a*n*p+t*o*p)*j,e[11]=(u*o*s-a*v*s-u*n*h+t*v*h+a*n*_-t*o*_)*j,e[12]=K*j,e[13]=(u*A*r-S*v*r+S*n*x-t*A*x-u*n*y+t*v*y)*j,e[14]=(S*o*r-a*A*r-S*n*l+t*A*l+a*n*y-t*o*y)*j,e[15]=(a*v*r-u*o*r+u*n*l-t*v*l-a*n*x+t*o*x)*j,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+n,h*o-r*l,h*l+r*o,0,h*o+r*l,u*o+n,u*l-r*a,0,h*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,v=o+o,x=s*h,_=s*u,S=s*v,A=a*u,y=a*v,p=o*v,k=l*h,F=l*u,C=l*v,K=n.x,X=n.y,j=n.z;return r[0]=(1-(A+p))*K,r[1]=(_+C)*K,r[2]=(S-F)*K,r[3]=0,r[4]=(_-C)*X,r[5]=(1-(x+p))*X,r[6]=(y+k)*X,r[7]=0,r[8]=(S+F)*j,r[9]=(y-k)*j,r[10]=(1-(x+A))*j,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=yc.set(r[0],r[1],r[2]).length(),a=yc.set(r[4],r[5],r[6]).length(),o=yc.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ra.copy(this);let h=1/s,u=1/a,v=1/o;return ra.elements[0]*=h,ra.elements[1]*=h,ra.elements[2]*=h,ra.elements[4]*=u,ra.elements[5]*=u,ra.elements[6]*=u,ra.elements[8]*=v,ra.elements[9]*=v,ra.elements[10]*=v,t.setFromRotationMatrix(ra),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Sa){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),_,S;if(o===Sa)_=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Wu)_=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=v,l[12]=0,l[1]=0,l[5]=u,l[9]=x,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Sa){let l=this.elements,h=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*h,_=(n+r)*u,S,A;if(o===Sa)S=(a+s)*v,A=-2*v;else if(o===Wu)S=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-x,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=A,l[14]=-S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yc=new ne,ra=new li,gy=new ne(0,0,0),vy=new ne(1,1,1),Vo=new ne,wh=new ne,Es=new ne,i2=new li,r2=new Ui,Ts=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],u=r[9],v=r[2],x=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(Qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return i2.makeRotationFromQuaternion(e),this.setFromRotationMatrix(i2,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return r2.setFromEuler(this),this.setFromQuaternion(r2,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var Ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xy=0,s2=new ne,_c=new Ui,to=new li,Th=new ne,Bu=new ne,yy=new ne,_y=new Ui,a2=new ne(1,0,0),o2=new ne(0,1,0),l2=new ne(0,0,1),c2={type:"added"},by={type:"removed"},bc={type:"childadded",child:null},em={type:"childremoved",child:null},ds=class i extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Wc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new Ts,n=new Ui,r=new ne(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new li},normalMatrix:{value:new qn}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _c.setFromAxisAngle(e,t),this.quaternion.multiply(_c),this}rotateOnWorldAxis(e,t){return _c.setFromAxisAngle(e,t),this.quaternion.premultiply(_c),this}rotateX(e){return this.rotateOnAxis(a2,e)}rotateY(e){return this.rotateOnAxis(o2,e)}rotateZ(e){return this.rotateOnAxis(l2,e)}translateOnAxis(e,t){return s2.copy(e).applyQuaternion(this.quaternion),this.position.add(s2.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(a2,e)}translateY(e){return this.translateOnAxis(o2,e)}translateZ(e){return this.translateOnAxis(l2,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(to.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Th.copy(e):Th.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?to.lookAt(Bu,Th,this.up):to.lookAt(Th,Bu,this.up),this.quaternion.setFromRotationMatrix(to),r&&(to.extractRotation(r.matrixWorld),_c.setFromRotationMatrix(to),this.quaternion.premultiply(_c.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c2),bc.child=e,this.dispatchEvent(bc),bc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(by),em.child=e,this.dispatchEvent(em),em.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),to.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),to.multiply(e.parent.matrixWorld)),e.applyMatrix4(to),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c2),bc.child=e,this.dispatchEvent(bc),bc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bu,e,yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bu,_y,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let v=l[h];s(e.shapes,v)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),_=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=r,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ds.DEFAULT_UP=new ne(0,1,0);ds.DEFAULT_MATRIX_AUTO_UPDATE=!0;ds.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sa=new ne,no=new ne,tm=new ne,io=new ne,Mc=new ne,Sc=new ne,u2=new ne,nm=new ne,im=new ne,rm=new ne,sm=new ni,am=new ni,om=new ni,qo=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){sa.subVectors(r,t),no.subVectors(n,t),tm.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(no),l=sa.dot(tm),h=no.dot(no),u=no.dot(tm),v=a*h-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,_=(h*l-o*u)*x,S=(a*u-o*l)*x;return s.set(1-_-S,S,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)===null?!1:io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,io)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,io.x),l.addScaledVector(a,io.y),l.addScaledVector(o,io.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return sm.setScalar(0),am.setScalar(0),om.setScalar(0),sm.fromBufferAttribute(e,t),am.fromBufferAttribute(e,n),om.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sm,s.x),a.addScaledVector(am,s.y),a.addScaledVector(om,s.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),no.subVectors(e,t),sa.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),no.subVectors(this.a,this.b),sa.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Mc.subVectors(r,n),Sc.subVectors(s,n),nm.subVectors(e,n);let l=Mc.dot(nm),h=Sc.dot(nm);if(l<=0&&h<=0)return t.copy(n);im.subVectors(e,r);let u=Mc.dot(im),v=Sc.dot(im);if(u>=0&&v<=u)return t.copy(r);let x=l*v-u*h;if(x<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Mc,a);rm.subVectors(e,s);let _=Mc.dot(rm),S=Sc.dot(rm);if(S>=0&&_<=S)return t.copy(s);let A=_*h-l*S;if(A<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(Sc,o);let y=u*S-_*v;if(y<=0&&v-u>=0&&_-S>=0)return u2.subVectors(s,r),o=(v-u)/(v-u+(_-S)),t.copy(r).addScaledVector(u2,o);let p=1/(y+A+x);return a=A*p,o=x*p,t.copy(n).addScaledVector(Mc,a).addScaledVector(Sc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Go={h:0,s:0,l:0},Ah={h:0,s:0,l:0};function lm(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Un=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ti.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,ti.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ti.workingColorSpace){if(e=hy(e,1),t=Qn(t,0,1),n=Qn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lm(a,s,e+1/3),this.g=lm(a,s,e),this.b=lm(a,s,e-1/3)}return ti.toWorkingColorSpace(this,r),this}setStyle(e,t=Ti){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ti){let n=fv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}copyLinearToSRGB(e){return this.r=Rc(e.r),this.g=Rc(e.g),this.b=Rc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return ti.fromWorkingColorSpace(Or.copy(this),e),Math.round(Qn(Or.r*255,0,255))*65536+Math.round(Qn(Or.g*255,0,255))*256+Math.round(Qn(Or.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ti.workingColorSpace){ti.fromWorkingColorSpace(Or.copy(this),t);let n=Or.r,r=Or.g,s=Or.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let v=a-o;switch(h=u<=.5?v/(a+o):v/(2-a-o),a){case n:l=(r-s)/v+(r<s?6:0);break;case r:l=(s-n)/v+2;break;case s:l=(n-r)/v+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=ti.workingColorSpace){return ti.fromWorkingColorSpace(Or.copy(this),t),e.r=Or.r,e.g=Or.g,e.b=Or.b,e}getStyle(e=Ti){ti.fromWorkingColorSpace(Or.copy(this),e);let t=Or.r,n=Or.g,r=Or.b;return e!==Ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Go),this.setHSL(Go.h+e,Go.s+t,Go.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Go),e.getHSL(Ah);let n=qp(Go.h,Ah.h,t),r=qp(Go.s,Ah.s,t),s=qp(Go.l,Ah.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Or=new Un;Un.NAMES=fv;var My=0,ao=class extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Wc(),this.name="",this.type="Material",this.blending=Sl,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=ks,this.blendEquation=Zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Un(0,0,0),this.blendAlpha=0,this.depthFunc=El,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sl&&(n.blending=this.blending),this.side!==Ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xh&&(n.blendSrc=this.blendSrc),this.blendDst!==ks&&(n.blendDst=this.blendDst),this.blendEquation!==Zo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==El&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bl&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bl&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bl&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jo=class extends ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var er=new ne,Rh=new lt,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_m,this.updateRanges=[],this.gpuType=Hs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rh.fromBufferAttribute(this,t),Rh.applyMatrix3(e),this.setXY(t,Rh.x,Rh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix4(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyNormalMatrix(e),this.setXYZ(t,er.x,er.y,er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.transformDirection(e),this.setXYZ(t,er.x,er.y,er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zu(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zu(t,this.array)),t}setX(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zu(t,this.array)),t}setY(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zu(t,this.array)),t}setW(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array),s=fs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_m&&(e.usage=this.usage),e}};var Zu=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $u=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ci=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sy=0,Us=new li,cm=new ds,Ec=new ne,ws=new Ko,Nu=new Ko,br=new ne,On=class i extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Wc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?$u:Zu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Us.makeRotationFromQuaternion(e),this.applyMatrix4(Us),this}rotateX(e){return Us.makeRotationX(e),this.applyMatrix4(Us),this}rotateY(e){return Us.makeRotationY(e),this.applyMatrix4(Us),this}rotateZ(e){return Us.makeRotationZ(e),this.applyMatrix4(Us),this}translate(e,t,n){return Us.makeTranslation(e,t,n),this.applyMatrix4(Us),this}scale(e,t,n){return Us.makeScale(e,t,n),this.applyMatrix4(Us),this}lookAt(e){return cm.lookAt(e),cm.updateMatrix(),this.applyMatrix4(cm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ec).negate(),this.translate(Ec.x,Ec.y,Ec.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ci(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ko);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ws.setFromBufferAttribute(s),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,ws.min),this.boundingBox.expandByPoint(br),br.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Nu.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(ws.min,Nu.min),ws.expandByPoint(br),br.addVectors(ws.max,Nu.max),ws.expandByPoint(br)):(ws.expandByPoint(Nu.min),ws.expandByPoint(Nu.max))}ws.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)br.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(br));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)br.fromBufferAttribute(o,h),l&&(Ec.fromBufferAttribute(e,h),br.add(Ec)),r=Math.max(r,n.distanceToSquared(br))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let ee=0;ee<n.count;ee++)o[ee]=new ne,l[ee]=new ne;let h=new ne,u=new ne,v=new ne,x=new lt,_=new lt,S=new lt,A=new ne,y=new ne;function p(ee,z,I){h.fromBufferAttribute(n,ee),u.fromBufferAttribute(n,z),v.fromBufferAttribute(n,I),x.fromBufferAttribute(s,ee),_.fromBufferAttribute(s,z),S.fromBufferAttribute(s,I),u.sub(h),v.sub(h),_.sub(x),S.sub(x);let Z=1/(_.x*S.y-S.x*_.y);isFinite(Z)&&(A.copy(u).multiplyScalar(S.y).addScaledVector(v,-_.y).multiplyScalar(Z),y.copy(v).multiplyScalar(_.x).addScaledVector(u,-S.x).multiplyScalar(Z),o[ee].add(A),o[z].add(A),o[I].add(A),l[ee].add(y),l[z].add(y),l[I].add(y))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let ee=0,z=k.length;ee<z;++ee){let I=k[ee],Z=I.start,we=I.count;for(let he=Z,Me=Z+we;he<Me;he+=3)p(e.getX(he+0),e.getX(he+1),e.getX(he+2))}let F=new ne,C=new ne,K=new ne,X=new ne;function j(ee){K.fromBufferAttribute(r,ee),X.copy(K);let z=o[ee];F.copy(z),F.sub(K.multiplyScalar(K.dot(z))).normalize(),C.crossVectors(X,z);let Z=C.dot(l[ee])<0?-1:1;a.setXYZW(ee,F.x,F.y,F.z,Z)}for(let ee=0,z=k.length;ee<z;++ee){let I=k[ee],Z=I.start,we=I.count;for(let he=Z,Me=Z+we;he<Me;he+=3)j(e.getX(he+0)),j(e.getX(he+1)),j(e.getX(he+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,_=n.count;x<_;x++)n.setXYZ(x,0,0,0);let r=new ne,s=new ne,a=new ne,o=new ne,l=new ne,h=new ne,u=new ne,v=new ne;if(e)for(let x=0,_=e.count;x<_;x+=3){let S=e.getX(x+0),A=e.getX(x+1),y=e.getX(x+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,y),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),o.add(u),l.add(u),h.add(u),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let x=0,_=t.count;x<_;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)br.fromBufferAttribute(e,t),br.normalize(),e.setXYZ(t,br.x,br.y,br.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,v=o.normalized,x=new h.constructor(l.length*u),_=0,S=0;for(let A=0,y=l.length;A<y;A++){o.isInterleavedBufferAttribute?_=l[A]*o.data.stride+o.offset:_=l[A]*u;for(let p=0;p<u;p++)x[S++]=h[_++]}return new Pt(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let u=0,v=h.length;u<v;u++){let x=h[u],_=e(x,n);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let v=0,x=h.length;v<x;v++){let _=h[v];u.push(_.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(t))}let s=e.morphAttributes;for(let h in s){let u=[],v=s[h];for(let x=0,_=v.length;x<_;x++)u.push(v[x].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let v=a[h];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},h2=new li,yl=new Al,Ch=new Yo,f2=new ne,Ph=new ne,Lh=new ne,Ih=new ne,um=new ne,Dh=new ne,d2=new ne,zh=new ne,Rn=class extends ds{constructor(e=new On,t=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Dh.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let u=o[l],v=s[l];u!==0&&(um.fromBufferAttribute(v,e),a?Dh.addScaledVector(um,u):Dh.addScaledVector(um.sub(t),u))}t.add(Dh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(s),yl.copy(e.ray).recast(e.near),!(Ch.containsPoint(yl.origin)===!1&&(yl.intersectSphere(Ch,f2)===null||yl.origin.distanceToSquared(f2)>(e.far-e.near)**2))&&(h2.copy(s).invert(),yl.copy(e.ray).applyMatrix4(h2),!(n.boundingBox!==null&&yl.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,_=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let y=x[S],p=a[y.materialIndex],k=Math.max(y.start,_.start),F=Math.min(o.count,Math.min(y.start+y.count,_.start+_.count));for(let C=k,K=F;C<K;C+=3){let X=o.getX(C),j=o.getX(C+1),ee=o.getX(C+2);r=Fh(this,p,e,n,h,u,v,X,j,ee),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,_.start),A=Math.min(o.count,_.start+_.count);for(let y=S,p=A;y<p;y+=3){let k=o.getX(y),F=o.getX(y+1),C=o.getX(y+2);r=Fh(this,a,e,n,h,u,v,k,F,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let y=x[S],p=a[y.materialIndex],k=Math.max(y.start,_.start),F=Math.min(l.count,Math.min(y.start+y.count,_.start+_.count));for(let C=k,K=F;C<K;C+=3){let X=C,j=C+1,ee=C+2;r=Fh(this,p,e,n,h,u,v,X,j,ee),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,_.start),A=Math.min(l.count,_.start+_.count);for(let y=S,p=A;y<p;y+=3){let k=y,F=y+1,C=y+2;r=Fh(this,a,e,n,h,u,v,k,F,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function Ey(i,e,t,n,r,s,a,o){let l;if(e.side===tr?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ns,o),l===null)return null;zh.copy(o),zh.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(zh);return h<t.near||h>t.far?null:{distance:h,point:zh.clone(),object:i}}function Fh(i,e,t,n,r,s,a,o,l,h){i.getVertexPosition(o,Ph),i.getVertexPosition(l,Lh),i.getVertexPosition(h,Ih);let u=Ey(i,e,t,n,Ph,Lh,Ih,d2);if(u){let v=new ne;qo.getBarycoord(d2,Ph,Lh,Ih,v),r&&(u.uv=qo.getInterpolatedAttribute(r,o,l,h,v,new lt)),s&&(u.uv1=qo.getInterpolatedAttribute(s,o,l,h,v,new lt)),a&&(u.normal=qo.getInterpolatedAttribute(a,o,l,h,v,new ne),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:l,c:h,normal:new ne,materialIndex:0};qo.getNormal(Ph,Lh,Ih,x.normal),u.face=x,u.barycoord=v}return u}var ps=class i extends On{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],u=[],v=[],x=0,_=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,r,a,2),S("x","z","y",1,-1,e,n,-t,r,a,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ci(h,3)),this.setAttribute("normal",new ci(u,3)),this.setAttribute("uv",new ci(v,2));function S(A,y,p,k,F,C,K,X,j,ee,z){let I=C/j,Z=K/ee,we=C/2,he=K/2,Me=X/2,q=j+1,Se=ee+1,He=0,_e=0,et=new ne;for(let ut=0;ut<Se;ut++){let Be=ut*Z-he;for(let oe=0;oe<q;oe++){let at=oe*I-we;et[A]=at*k,et[y]=Be*F,et[p]=Me,h.push(et.x,et.y,et.z),et[A]=0,et[y]=0,et[p]=X>0?1:-1,u.push(et.x,et.y,et.z),v.push(oe/j),v.push(1-ut/ee),He+=1}}for(let ut=0;ut<ee;ut++)for(let Be=0;Be<j;Be++){let oe=x+Be+q*ut,at=x+Be+q*(ut+1),de=x+(Be+1)+q*(ut+1),Ce=x+(Be+1)+q*ut;l.push(oe,at,Ce),l.push(at,de,Ce),_e+=6}o.addGroup(_,_e,z),_+=_e,x+=He}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gr(i){let e={};for(let t=0;t<i.length;t++){let n=Bl(i[t]);for(let r in n)e[r]=n[r]}return e}function wy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ti.workingColorSpace}var uo={clone:Bl,merge:Gr},Ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ay=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ty,this.fragmentShader=Ay,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bl(e.uniforms),this.uniformsGroups=wy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ku=class extends ds{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=Sa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wo=new ne,p2=new lt,m2=new lt,Hr=class extends Ku{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$h*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $h*2*Math.atan(Math.tan(Wp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wo.x,Wo.y).multiplyScalar(-e/Wo.z),Wo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wo.x,Wo.y).multiplyScalar(-e/Wo.z)}getViewSize(e,t){return this.getViewBounds(e,p2,m2),t.subVectors(m2,p2)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/h,r*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wc=-90,Tc=1,Dc=class extends ds{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hr(wc,Tc,e,t);r.layers=this.layers,this.add(r);let s=new Hr(wc,Tc,e,t);s.layers=this.layers,this.add(s);let a=new Hr(wc,Tc,e,t);a.layers=this.layers,this.add(a);let o=new Hr(wc,Tc,e,t);o.layers=this.layers,this.add(o);let l=new Hr(wc,Tc,e,t);l.layers=this.layers,this.add(l);let h=new Hr(wc,Tc,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===Sa)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,_),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Yu=class extends Hi{constructor(e,t,n,r,s,a,o,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Dl,super(e,t,n,r,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends Ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ps(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:Bl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tr,blending:oa});s.uniforms.tEquirect.value=t;let a=new Rn(r,s),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=Zi),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Rl=class extends ds{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fc=class extends Hi{constructor(e=null,t=1,n=1,r,s,a,o,l,h=Vr,u=Vr,v,x){super(null,a,o,l,h,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hm=new ne,Ry=new ne,Cy=new qn,Bs=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hm.subVectors(n,t).cross(Ry.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hm),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cy.getNormalMatrix(e),r=this.coplanarPoint(hm).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_l=new Yo,Uh=new ne,Ju=class{constructor(e=new Bs,t=new Bs,n=new Bs,r=new Bs,s=new Bs,a=new Bs){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sa){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],u=r[5],v=r[6],x=r[7],_=r[8],S=r[9],A=r[10],y=r[11],p=r[12],k=r[13],F=r[14],C=r[15];if(n[0].setComponents(l-s,x-h,y-_,C-p).normalize(),n[1].setComponents(l+s,x+h,y+_,C+p).normalize(),n[2].setComponents(l+a,x+u,y+S,C+k).normalize(),n[3].setComponents(l-a,x-u,y-S,C-k).normalize(),n[4].setComponents(l-o,x-v,y-A,C-F).normalize(),t===Sa)n[5].setComponents(l+o,x+v,y+A,C+F).normalize();else if(t===Wu)n[5].setComponents(o,v,A,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){return _l.center.set(0,0,0),_l.radius=.7071067811865476,_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Uh.x=r.normal.x>0?e.max.x:e.min.x,Uh.y=r.normal.y>0?e.max.y:e.min.y,Uh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jh=class extends ao{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qh=new ne,ef=new ne,g2=new li,ku=new Al,Bh=new Yo,fm=new ne,v2=new ne,tf=class extends ds{constructor(e=new On,t=new jh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Qh.fromBufferAttribute(t,r-1),ef.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Qh.distanceTo(ef);e.setAttribute("lineDistance",new ci(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(r),Bh.radius+=s,e.ray.intersectsSphere(Bh)===!1)return;g2.copy(r).invert(),ku.copy(e.ray).applyMatrix4(g2);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let _=Math.max(0,a.start),S=Math.min(u.count,a.start+a.count);for(let A=_,y=S-1;A<y;A+=h){let p=u.getX(A),k=u.getX(A+1),F=Nh(this,e,ku,l,p,k);F&&t.push(F)}if(this.isLineLoop){let A=u.getX(S-1),y=u.getX(_),p=Nh(this,e,ku,l,A,y);p&&t.push(p)}}else{let _=Math.max(0,a.start),S=Math.min(x.count,a.start+a.count);for(let A=_,y=S-1;A<y;A+=h){let p=Nh(this,e,ku,l,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=Nh(this,e,ku,l,S-1,_);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Nh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Qh.fromBufferAttribute(a,r),ef.fromBufferAttribute(a,s),t.distanceSqToSegment(Qh,ef,fm,v2)>n)return;fm.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fm);if(!(l<e.near||l>e.far))return{distance:l,point:v2.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var x2=new ne,y2=new ne,oo=class extends tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)x2.fromBufferAttribute(t,r),y2.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+x2.distanceTo(y2);e.setAttribute("lineDistance",new ci(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nf=class extends ao{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Un(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_2=new li,bm=new Al,kh=new Yo,Oh=new ne,Ea=class extends ds{constructor(e=new On,t=new nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kh.copy(n.boundingSphere),kh.applyMatrix4(r),kh.radius+=s,e.ray.intersectsSphere(kh)===!1)return;_2.copy(r).invert(),bm.copy(e.ray).applyMatrix4(_2);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,v=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=x,A=_;S<A;S++){let y=h.getX(S);Oh.fromBufferAttribute(v,y),b2(Oh,y,l,r,e,t,this)}}else{let x=Math.max(0,a.start),_=Math.min(v.count,a.start+a.count);for(let S=x,A=_;S<A;S++)Oh.fromBufferAttribute(v,S),b2(Oh,S,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function b2(i,e,t,n,r,s,a){let o=bm.distanceSqToPoint(i);if(o<t){let l=new ne;bm.closestPointToPoint(i,l),l.applyMatrix4(n);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ar=class extends ds{constructor(){super(),this.isGroup=!0,this.type="Group"}},ju=class extends Hi{constructor(e,t,n,r,s,a,o,l,h){super(e,t,n,r,s,a,o,l,h),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Zi,this.magFilter=s!==void 0?s:Zi,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Qu=class extends Hi{constructor(e,t,n,r,s,a,o,l,h){super(e,t,n,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},e0=class extends Hi{constructor(e,t,n,r,s,a,o,l,h,u=Ml){if(u!==Ml&&u!==wl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ml&&(n=el),n===void 0&&u===wl&&(n=Fl),super(null,r,s,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vr,this.minFilter=l!==void 0?l:Vr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},As=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=n[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,_=(a-u)/x;return(r+_)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new lt:new ne);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ne,r=[],s=[],a=[],o=new ne,l=new li;for(let _=0;_<=e;_++){let S=_/e;r[_]=this.getTangentAt(S,new ne)}s[0]=new ne,a[0]=new ne;let h=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=h&&(h=u,n.set(1,0,0)),v<=h&&(h=v,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let _=1;_<=e;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),o.crossVectors(r[_-1],r[_]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Qn(r[_-1].dot(r[_]),-1,1));s[_].applyMatrix4(l.makeRotationAxis(o,S))}a[_].crossVectors(r[_],s[_])}if(t===!0){let _=Math.acos(Qn(s[0].dot(s[e]),-1,1));_/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(_=-_);for(let S=1;S<=e;S++)s[S].applyMatrix4(l.makeRotationAxis(r[S],_*S)),a[S].crossVectors(r[S],s[S])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Uc=class extends As{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new lt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=l-this.aX,_=h-this.aY;l=x*u-_*v+this.aX,h=x*v+_*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rf=class extends Uc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $m(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,u,v){let x=(a-s)/h-(o-s)/(h+u)+(o-a)/u,_=(o-a)/u-(l-a)/(u+v)+(l-o)/v;x*=u,_*=u,r(a,o,x,_)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Hh=new ne,dm=new $m,pm=new $m,mm=new $m,lo=class extends As{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ne){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,u;this.closed||o>0?h=r[(o-1)%s]:(Hh.subVectors(r[0],r[1]).add(r[0]),h=Hh);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Hh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(v),_),A=Math.pow(v.distanceToSquared(x),_),y=Math.pow(x.distanceToSquared(u),_);A<1e-4&&(A=1),S<1e-4&&(S=A),y<1e-4&&(y=A),dm.initNonuniformCatmullRom(h.x,v.x,x.x,u.x,S,A,y),pm.initNonuniformCatmullRom(h.y,v.y,x.y,u.y,S,A,y),mm.initNonuniformCatmullRom(h.z,v.z,x.z,u.z,S,A,y)}else this.curveType==="catmullrom"&&(dm.initCatmullRom(h.x,v.x,x.x,u.x,this.tension),pm.initCatmullRom(h.y,v.y,x.y,u.y,this.tension),mm.initCatmullRom(h.z,v.z,x.z,u.z,this.tension));return n.set(dm.calc(l),pm.calc(l),mm.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function M2(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Py(i,e){let t=1-i;return t*t*e}function Ly(i,e){return 2*(1-i)*i*e}function Iy(i,e){return i*i*e}function Ou(i,e,t,n){return Py(i,e)+Ly(i,t)+Iy(i,n)}function Dy(i,e){let t=1-i;return t*t*t*e}function zy(i,e){let t=1-i;return 3*t*t*i*e}function Fy(i,e){return 3*(1-i)*i*i*e}function Uy(i,e){return i*i*i*e}function Hu(i,e,t,n,r){return Dy(i,e)+zy(i,t)+Fy(i,n)+Uy(i,r)}var t0=class extends As{constructor(e=new lt,t=new lt,n=new lt,r=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hu(e,r.x,s.x,a.x,o.x),Hu(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sf=class extends As{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hu(e,r.x,s.x,a.x,o.x),Hu(e,r.y,s.y,a.y,o.y),Hu(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},n0=class extends As{constructor(e=new lt,t=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new lt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new lt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},af=class extends As{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},i0=class extends As{constructor(e=new lt,t=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ou(e,r.x,s.x,a.x),Ou(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r0=class extends As{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ou(e,r.x,s.x,a.x),Ou(e,r.y,s.y,a.y),Ou(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},s0=class extends As{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new lt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],h=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(M2(o,l.x,h.x,u.x,v.x),M2(o,l.y,h.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new lt().fromArray(r))}return this}},of=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:lo,CubicBezierCurve:t0,CubicBezierCurve3:sf,EllipseCurve:Uc,LineCurve:n0,LineCurve3:af,QuadraticBezierCurve:i0,QuadraticBezierCurve3:r0,SplineCurve:s0}),lf=class extends As{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new of[r.type]().fromJSON(r))}return this}},a0=class extends lf{constructor(e){super(),this.type="Path",this.currentPoint=new lt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new n0(this.currentPoint.clone(),new lt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new i0(this.currentPoint.clone(),new lt(e,t),new lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new t0(this.currentPoint.clone(),new lt(e,t),new lt(n,r),new lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new s0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let h=new Uc(e,t,n,r,s,a,o,l);if(this.curves.length>0){let v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var aa=class i extends On{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let u=[],v=[],x=[],_=[],S=0,A=[],y=n/2,p=0;k(),a===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(u),this.setAttribute("position",new ci(v,3)),this.setAttribute("normal",new ci(x,3)),this.setAttribute("uv",new ci(_,2));function k(){let C=new ne,K=new ne,X=0,j=(t-e)/n;for(let ee=0;ee<=s;ee++){let z=[],I=ee/s,Z=I*(t-e)+e;for(let we=0;we<=r;we++){let he=we/r,Me=he*l+o,q=Math.sin(Me),Se=Math.cos(Me);K.x=Z*q,K.y=-I*n+y,K.z=Z*Se,v.push(K.x,K.y,K.z),C.set(q,j,Se).normalize(),x.push(C.x,C.y,C.z),_.push(he,1-I),z.push(S++)}A.push(z)}for(let ee=0;ee<r;ee++)for(let z=0;z<s;z++){let I=A[z][ee],Z=A[z+1][ee],we=A[z+1][ee+1],he=A[z][ee+1];(e>0||z!==0)&&(u.push(I,Z,he),X+=3),(t>0||z!==s-1)&&(u.push(Z,we,he),X+=3)}h.addGroup(p,X,0),p+=X}function F(C){let K=S,X=new lt,j=new ne,ee=0,z=C===!0?e:t,I=C===!0?1:-1;for(let we=1;we<=r;we++)v.push(0,y*I,0),x.push(0,I,0),_.push(.5,.5),S++;let Z=S;for(let we=0;we<=r;we++){let Me=we/r*l+o,q=Math.cos(Me),Se=Math.sin(Me);j.x=z*Se,j.y=y*I,j.z=z*q,v.push(j.x,j.y,j.z),x.push(0,I,0),X.x=q*.5+.5,X.y=Se*.5*I+.5,_.push(X.x,X.y),S++}for(let we=0;we<r;we++){let he=K+we,Me=Z+we;C===!0?u.push(Me,Me+1,he):u.push(Me+1,Me,he),ee+=3}h.addGroup(p,ee,C===!0?1:2),p+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cl=class extends a0{constructor(e){super(e),this.uuid=Wc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new a0().fromJSON(r))}return this}},By={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=dv(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,u,v,x,_;if(n&&(s=Vy(i,e,s,t)),i.length>80*t){o=h=i[0],l=u=i[1];for(let S=t;S<r;S+=t)v=i[S],x=i[S+1],v<o&&(o=v),x<l&&(l=x),v>h&&(h=v),x>u&&(u=x);_=Math.max(h-o,u-l),_=_!==0?32767/_:0}return o0(s,a,t,o,l,_,0),a}};function dv(i,e,t,n,r){let s,a;if(r===Qy(i,e,t,n)>0)for(s=e;s<t;s+=n)a=S2(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=S2(s,i[s],i[s+1],a);return a&&pd(a,a.next)&&(c0(a),a=a.next),a}function Pl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pd(t,t.next)||Oi(t.prev,t,t.next)===0)){if(c0(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function o0(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Zy(i,n,r,s);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,s?ky(i,n,r,s):Ny(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),c0(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Oy(Pl(i),e,t),o0(i,e,t,n,r,s,2)):a===2&&Hy(i,e,t,n,r,s):o0(Pl(i),e,t,n,r,s,1);break}}}function Ny(i){let e=i.prev,t=i,n=i.next;if(Oi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,h=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<l?o<h?o:h:l<h?l:h,x=r>s?r>a?r:a:s>a?s:a,_=o>l?o>h?o:h:l>h?l:h,S=n.next;for(;S!==e;){if(S.x>=u&&S.x<=x&&S.y>=v&&S.y<=_&&Ac(r,o,s,l,a,h,S.x,S.y)&&Oi(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function ky(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Oi(r,s,a)>=0)return!1;let o=r.x,l=s.x,h=a.x,u=r.y,v=s.y,x=a.y,_=o<l?o<h?o:h:l<h?l:h,S=u<v?u<x?u:x:v<x?v:x,A=o>l?o>h?o:h:l>h?l:h,y=u>v?u>x?u:x:v>x?v:x,p=Mm(_,S,e,t,n),k=Mm(A,y,e,t,n),F=i.prevZ,C=i.nextZ;for(;F&&F.z>=p&&C&&C.z<=k;){if(F.x>=_&&F.x<=A&&F.y>=S&&F.y<=y&&F!==r&&F!==a&&Ac(o,u,l,v,h,x,F.x,F.y)&&Oi(F.prev,F,F.next)>=0||(F=F.prevZ,C.x>=_&&C.x<=A&&C.y>=S&&C.y<=y&&C!==r&&C!==a&&Ac(o,u,l,v,h,x,C.x,C.y)&&Oi(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;F&&F.z>=p;){if(F.x>=_&&F.x<=A&&F.y>=S&&F.y<=y&&F!==r&&F!==a&&Ac(o,u,l,v,h,x,F.x,F.y)&&Oi(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;C&&C.z<=k;){if(C.x>=_&&C.x<=A&&C.y>=S&&C.y<=y&&C!==r&&C!==a&&Ac(o,u,l,v,h,x,C.x,C.y)&&Oi(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Oy(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!pd(r,s)&&pv(r,n,n.next,s)&&l0(r,s)&&l0(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),c0(n),c0(n.next),n=i=s),n=n.next}while(n!==i);return Pl(n)}function Hy(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yy(a,o)){let l=mv(a,o);a=Pl(a,a.next),l=Pl(l,l.next),o0(a,e,t,n,r,s,0),o0(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Vy(i,e,t,n){let r=[],s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,h=dv(i,o,l,n,!1),h===h.next&&(h.steiner=!0),r.push(Ky(h));for(r.sort(Gy),s=0;s<r.length;s++)t=Wy(r[s],t);return t}function Gy(i,e){return i.x-e.x}function Wy(i,e){let t=qy(i,e);if(!t)return e;let n=mv(t,i);return Pl(n,n.next),Pl(t,t.next)}function qy(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Ac(a<h?s:n,a,l,h,a<h?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),l0(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&Xy(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function Xy(i,e){return Oi(i.prev,i,e.prev)<0&&Oi(e.next,i,i.next)<0}function Zy(i,e,t,n){let r=i;do r.z===0&&(r.z=Mm(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,$y(r)}function $y(i){let e,t,n,r,s,a,o,l,h=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,h*=2}while(a>1);return i}function Mm(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ky(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ac(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Yy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jy(i,e)&&(l0(i,e)&&l0(e,i)&&jy(i,e)&&(Oi(i.prev,i,e.prev)||Oi(i,e.prev,e))||pd(i,e)&&Oi(i.prev,i,i.next)>0&&Oi(e.prev,e,e.next)>0)}function Oi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pd(i,e){return i.x===e.x&&i.y===e.y}function pv(i,e,t,n){let r=Gh(Oi(i,e,t)),s=Gh(Oi(i,e,n)),a=Gh(Oi(t,n,i)),o=Gh(Oi(t,n,e));return!!(r!==s&&a!==o||r===0&&Vh(i,t,e)||s===0&&Vh(i,n,e)||a===0&&Vh(t,i,n)||o===0&&Vh(t,e,n))}function Vh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gh(i){return i>0?1:i<0?-1:0}function Jy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function l0(i,e){return Oi(i.prev,i,i.next)<0?Oi(i,e,i.next)>=0&&Oi(i,i.prev,e)>=0:Oi(i,e,i.prev)<0||Oi(i,i.next,e)<0}function jy(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mv(i,e){let t=new Sm(i.i,i.x,i.y),n=new Sm(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function S2(i,e,t,n){let r=new Sm(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function c0(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sm(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qy(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Cc=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];E2(e),w2(n,e);let a=e.length;t.forEach(E2);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,w2(n,t[l]);let o=By.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function E2(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function w2(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bc=class i extends On{constructor(e=new Cl([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new ci(r,3)),this.setAttribute("uv",new ci(s,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:_-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:e_,F,C=!1,K,X,j,ee;p&&(F=p.getSpacedPoints(u),C=!0,x=!1,K=p.computeFrenetFrames(u,!1),X=new ne,j=new ne,ee=new ne),x||(y=0,_=0,S=0,A=0);let z=o.extractPoints(h),I=z.shape,Z=z.holes;if(!Cc.isClockWise(I)){I=I.reverse();for(let Ne=0,vt=Z.length;Ne<vt;Ne++){let O=Z[Ne];Cc.isClockWise(O)&&(Z[Ne]=O.reverse())}}let he=Cc.triangulateShape(I,Z),Me=I;for(let Ne=0,vt=Z.length;Ne<vt;Ne++){let O=Z[Ne];I=I.concat(O)}function q(Ne,vt,O){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ne.clone().addScaledVector(vt,O)}let Se=I.length,He=he.length;function _e(Ne,vt,O){let At,Qe,Lt,ot=Ne.x-vt.x,xn=Ne.y-vt.y,St=O.x-Ne.x,B=O.y-Ne.y,P=ot*ot+xn*xn,me=ot*B-xn*St;if(Math.abs(me)>Number.EPSILON){let De=Math.sqrt(P),Ye=Math.sqrt(St*St+B*B),Fe=vt.x-xn/De,Et=vt.y+ot/De,Rt=O.x-B/Ye,wt=O.y+St/Ye,Cn=((Rt-Fe)*B-(wt-Et)*St)/(ot*B-xn*St);At=Fe+ot*Cn-Ne.x,Qe=Et+xn*Cn-Ne.y;let ft=At*At+Qe*Qe;if(ft<=2)return new lt(At,Qe);Lt=Math.sqrt(ft/2)}else{let De=!1;ot>Number.EPSILON?St>Number.EPSILON&&(De=!0):ot<-Number.EPSILON?St<-Number.EPSILON&&(De=!0):Math.sign(xn)===Math.sign(B)&&(De=!0),De?(At=-xn,Qe=ot,Lt=Math.sqrt(P)):(At=ot,Qe=xn,Lt=Math.sqrt(P/2))}return new lt(At/Lt,Qe/Lt)}let et=[];for(let Ne=0,vt=Me.length,O=vt-1,At=Ne+1;Ne<vt;Ne++,O++,At++)O===vt&&(O=0),At===vt&&(At=0),et[Ne]=_e(Me[Ne],Me[O],Me[At]);let ut=[],Be,oe=et.concat();for(let Ne=0,vt=Z.length;Ne<vt;Ne++){let O=Z[Ne];Be=[];for(let At=0,Qe=O.length,Lt=Qe-1,ot=At+1;At<Qe;At++,Lt++,ot++)Lt===Qe&&(Lt=0),ot===Qe&&(ot=0),Be[At]=_e(O[At],O[Lt],O[ot]);ut.push(Be),oe=oe.concat(Be)}for(let Ne=0;Ne<y;Ne++){let vt=Ne/y,O=_*Math.cos(vt*Math.PI/2),At=S*Math.sin(vt*Math.PI/2)+A;for(let Qe=0,Lt=Me.length;Qe<Lt;Qe++){let ot=q(Me[Qe],et[Qe],At);We(ot.x,ot.y,-O)}for(let Qe=0,Lt=Z.length;Qe<Lt;Qe++){let ot=Z[Qe];Be=ut[Qe];for(let xn=0,St=ot.length;xn<St;xn++){let B=q(ot[xn],Be[xn],At);We(B.x,B.y,-O)}}}let at=S+A;for(let Ne=0;Ne<Se;Ne++){let vt=x?q(I[Ne],oe[Ne],at):I[Ne];C?(j.copy(K.normals[0]).multiplyScalar(vt.x),X.copy(K.binormals[0]).multiplyScalar(vt.y),ee.copy(F[0]).add(j).add(X),We(ee.x,ee.y,ee.z)):We(vt.x,vt.y,0)}for(let Ne=1;Ne<=u;Ne++)for(let vt=0;vt<Se;vt++){let O=x?q(I[vt],oe[vt],at):I[vt];C?(j.copy(K.normals[Ne]).multiplyScalar(O.x),X.copy(K.binormals[Ne]).multiplyScalar(O.y),ee.copy(F[Ne]).add(j).add(X),We(ee.x,ee.y,ee.z)):We(O.x,O.y,v/u*Ne)}for(let Ne=y-1;Ne>=0;Ne--){let vt=Ne/y,O=_*Math.cos(vt*Math.PI/2),At=S*Math.sin(vt*Math.PI/2)+A;for(let Qe=0,Lt=Me.length;Qe<Lt;Qe++){let ot=q(Me[Qe],et[Qe],At);We(ot.x,ot.y,v+O)}for(let Qe=0,Lt=Z.length;Qe<Lt;Qe++){let ot=Z[Qe];Be=ut[Qe];for(let xn=0,St=ot.length;xn<St;xn++){let B=q(ot[xn],Be[xn],At);C?We(B.x,B.y+F[u-1].y,F[u-1].x+O):We(B.x,B.y,v+O)}}}de(),Ce();function de(){let Ne=r.length/3;if(x){let vt=0,O=Se*vt;for(let At=0;At<He;At++){let Qe=he[At];Ft(Qe[2]+O,Qe[1]+O,Qe[0]+O)}vt=u+y*2,O=Se*vt;for(let At=0;At<He;At++){let Qe=he[At];Ft(Qe[0]+O,Qe[1]+O,Qe[2]+O)}}else{for(let vt=0;vt<He;vt++){let O=he[vt];Ft(O[2],O[1],O[0])}for(let vt=0;vt<He;vt++){let O=he[vt];Ft(O[0]+Se*u,O[1]+Se*u,O[2]+Se*u)}}n.addGroup(Ne,r.length/3-Ne,0)}function Ce(){let Ne=r.length/3,vt=0;Je(Me,vt),vt+=Me.length;for(let O=0,At=Z.length;O<At;O++){let Qe=Z[O];Je(Qe,vt),vt+=Qe.length}n.addGroup(Ne,r.length/3-Ne,1)}function Je(Ne,vt){let O=Ne.length;for(;--O>=0;){let At=O,Qe=O-1;Qe<0&&(Qe=Ne.length-1);for(let Lt=0,ot=u+y*2;Lt<ot;Lt++){let xn=Se*Lt,St=Se*(Lt+1),B=vt+At+xn,P=vt+Qe+xn,me=vt+Qe+St,De=vt+At+St;Ht(B,P,me,De)}}}function We(Ne,vt,O){l.push(Ne),l.push(vt),l.push(O)}function Ft(Ne,vt,O){Yt(Ne),Yt(vt),Yt(O);let At=r.length/3,Qe=k.generateTopUV(n,r,At-3,At-2,At-1);In(Qe[0]),In(Qe[1]),In(Qe[2])}function Ht(Ne,vt,O,At){Yt(Ne),Yt(vt),Yt(At),Yt(vt),Yt(O),Yt(At);let Qe=r.length/3,Lt=k.generateSideWallUV(n,r,Qe-6,Qe-3,Qe-2,Qe-1);In(Lt[0]),In(Lt[1]),In(Lt[3]),In(Lt[1]),In(Lt[2]),In(Lt[3])}function Yt(Ne){r.push(l[Ne*3+0]),r.push(l[Ne*3+1]),r.push(l[Ne*3+2])}function In(Ne){s.push(Ne.x),s.push(Ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return t_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new of[r.type]().fromJSON(r)),new i(n,e.options)}},e_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[r*3],u=e[r*3+1];return[new lt(s,a),new lt(o,l),new lt(h,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],_=e[r*3+1],S=e[r*3+2],A=e[s*3],y=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new lt(a,1-l),new lt(h,1-v),new lt(x,1-S),new lt(A,1-p)]:[new lt(o,1-l),new lt(u,1-v),new lt(_,1-S),new lt(y,1-p)]}};function t_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ai=class i extends On{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),h=o+1,u=l+1,v=e/o,x=t/l,_=[],S=[],A=[],y=[];for(let p=0;p<u;p++){let k=p*x-a;for(let F=0;F<h;F++){let C=F*v-s;S.push(C,-k,0),A.push(0,0,1),y.push(F/o),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let k=0;k<o;k++){let F=k+h*p,C=k+h*(p+1),K=k+1+h*(p+1),X=k+1+h*p;_.push(F,C,X),_.push(C,K,X)}this.setIndex(_),this.setAttribute("position",new ci(S,3)),this.setAttribute("normal",new ci(A,3)),this.setAttribute("uv",new ci(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nc=class i extends On{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],v=new ne,x=new ne,_=[],S=[],A=[],y=[];for(let p=0;p<=n;p++){let k=[],F=p/n,C=0;p===0&&a===0?C=.5/t:p===n&&l===Math.PI&&(C=-.5/t);for(let K=0;K<=t;K++){let X=K/t;v.x=-e*Math.cos(r+X*s)*Math.sin(a+F*o),v.y=e*Math.cos(a+F*o),v.z=e*Math.sin(r+X*s)*Math.sin(a+F*o),S.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),y.push(X+C,1-F),k.push(h++)}u.push(k)}for(let p=0;p<n;p++)for(let k=0;k<t;k++){let F=u[p][k+1],C=u[p][k],K=u[p+1][k],X=u[p+1][k+1];(p!==0||a>0)&&_.push(F,C,X),(p!==n-1||l<Math.PI)&&_.push(C,K,X)}this.setIndex(_),this.setAttribute("position",new ci(S,3)),this.setAttribute("normal",new ci(A,3)),this.setAttribute("uv",new ci(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kc=class i extends On{constructor(e=new r0(new ne(-1,-1,0),new ne(-1,1,0),new ne(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new ne,l=new ne,h=new lt,u=new ne,v=[],x=[],_=[],S=[];A(),this.setIndex(S),this.setAttribute("position",new ci(v,3)),this.setAttribute("normal",new ci(x,3)),this.setAttribute("uv",new ci(_,2));function A(){for(let F=0;F<t;F++)y(F);y(s===!1?t:0),k(),p()}function y(F){u=e.getPointAt(F/t,u);let C=a.normals[F],K=a.binormals[F];for(let X=0;X<=r;X++){let j=X/r*Math.PI*2,ee=Math.sin(j),z=-Math.cos(j);l.x=z*C.x+ee*K.x,l.y=z*C.y+ee*K.y,l.z=z*C.z+ee*K.z,l.normalize(),x.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,v.push(o.x,o.y,o.z)}}function p(){for(let F=1;F<=t;F++)for(let C=1;C<=r;C++){let K=(r+1)*(F-1)+(C-1),X=(r+1)*F+(C-1),j=(r+1)*F+C,ee=(r+1)*(F-1)+C;S.push(K,X,ee),S.push(X,j,ee)}}function k(){for(let F=0;F<=t;F++)for(let C=0;C<=r;C++)h.x=F/t,h.y=C/r,_.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new of[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var u0=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cf=class extends ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uf=class extends ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function n_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ll=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hf=class extends Ll{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gm,endingEnd:gm}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vm:s=e,o=2*t-n;break;case xm:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vm:a=e,l=2*n-t;break;case xm:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,_=this._weightNext,S=(n-t)/(r-t),A=S*S,y=A*S,p=-x*y+2*x*A-x*S,k=(1+x)*y+(-1.5-2*x)*A+(-.5+x)*S+1,F=(-1-_)*y+(1.5+_)*A+.5*S,C=_*y-_*A;for(let K=0;K!==o;++K)s[K]=p*a[u+K]+k*a[h+K]+F*a[l+K]+C*a[v+K];return s}},ff=class extends Ll{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[h+x]*v+a[l+x]*u;return s}},df=class extends Ll{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Os=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wh(t,this.TimeBufferType),this.values=Wh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wh(e.times,Array),values:Wh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vu:t=this.InterpolantFactoryMethodDiscrete;break;case Zh:t=this.InterpolantFactoryMethodLinear;break;case qh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vu;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&n_(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(r)l=!0;else{let v=o*n,x=v-n,_=v+n;for(let S=0;S!==n;++S){let A=t[v+S];if(A!==t[x+S]||A!==t[_+S]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let _=0;_!==n;++_)t[x+_]=t[v+_]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Os.prototype.TimeBufferType=Float32Array;Os.prototype.ValueBufferType=Float32Array;Os.prototype.DefaultInterpolation=Zh;var jo=class extends Os{constructor(e,t,n){super(e,t,n)}};jo.prototype.ValueTypeName="bool";jo.prototype.ValueBufferType=Array;jo.prototype.DefaultInterpolation=Vu;jo.prototype.InterpolantFactoryMethodLinear=void 0;jo.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends Os{};pf.prototype.ValueTypeName="color";var mf=class extends Os{};mf.prototype.ValueTypeName="number";var gf=class extends Ll{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),h=e*o;for(let u=h+o;h!==u;h+=4)Ui.slerpFlat(s,0,a,h-o,a,h,l);return s}},h0=class extends Os{InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};h0.prototype.ValueTypeName="quaternion";h0.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Os{constructor(e,t,n){super(e,t,n)}};Qo.prototype.ValueTypeName="string";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=Vu;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends Os{};vf.prototype.ValueTypeName="vector";var Em={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,v){return h.push(u,v),this},this.removeHandler=function(u){let v=h.indexOf(u);return v!==-1&&h.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=h.length;v<x;v+=2){let _=h[v],S=h[v+1];if(_.global&&(_.lastIndex=0),_.test(u))return S}return null}}},gv=new xf,Oc=class{constructor(e){this.manager=e!==void 0?e:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yf=class extends Oc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Em.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Lc("img");function l(){u(),Em.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var f0=class extends Oc{constructor(e){super(e)}load(e,t,n,r){let s=new Hi,a=new yf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var Hc=class extends Ku{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _f=class extends Hr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Il=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=T2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=T2();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function T2(){return performance.now()}var Km="\\[\\]\\.:\\/",i_=new RegExp("["+Km+"]","g"),Ym="[^"+Km+"]",r_="[^"+Km.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",Ym),a_=/(WCOD+)?/.source.replace("WCOD",r_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ym),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ym),c_=new RegExp("^"+s_+a_+o_+l_+"$"),u_=["material","materials","bones","map"],wm=class{constructor(e,t,n){let r=n||Fi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Fi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);u_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fi.Composite=wm;Fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fi.prototype.GetterByBindingType=[Fi.prototype._getValue_direct,Fi.prototype._getValue_array,Fi.prototype._getValue_arrayElement,Fi.prototype._getValue_toArray];Fi.prototype.SetterByBindingTypeAndVersioning=[[Fi.prototype._setValue_direct,Fi.prototype._setValue_direct_setNeedsUpdate,Fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fi.prototype._setValue_array,Fi.prototype._setValue_array_setNeedsUpdate,Fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fi.prototype._setValue_arrayElement,Fi.prototype._setValue_arrayElement_setNeedsUpdate,Fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fi.prototype._setValue_fromArray,Fi.prototype._setValue_fromArray_setNeedsUpdate,Fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BE=new Float32Array(1);var A2=new li,d0=class{constructor(e,t,n=0,r=1/0){this.ray=new Al(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return A2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A2),this}intersectObject(e,t=!0,n=[]){return Tm(e,this,n,t),n.sort(R2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Tm(e[r],this,n,t);return n.sort(R2),n}};function R2(i,e){return i.distance-e.distance}function Tm(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Tm(s[a],e,t,!0)}}function Jm(i,e,t,n){let r=h_(n);switch(t){case Bm:return i*e;case km:return i*e;case Om:return i*e*2;case Hm:return i*e/r.components*r.byteLength;case kf:return i*e/r.components*r.byteLength;case Vm:return i*e*2/r.components*r.byteLength;case Of:return i*e*2/r.components*r.byteLength;case Nm:return i*e*3/r.components*r.byteLength;case gs:return i*e*4/r.components*r.byteLength;case Hf:return i*e*4/r.components*r.byteLength;case g0:case v0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case x0:case y0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gf:case qf:return Math.max(i,16)*Math.max(e,8)/4;case Vf:case Wf:return Math.max(i,8)*Math.max(e,8)/2;case Xf:case Zf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ed:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case id:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ad:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ld:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _0:case cd:case ud:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gm:case hd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fd:case dd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(i){switch(i){case Ra:case zm:return{byteLength:1,components:1};case Gc:case Fm:case Mr:return{byteLength:2,components:1};case Bf:case Nf:return{byteLength:2,components:4};case el:case Uf:case Hs:return{byteLength:4,components:1};case Um:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Hv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function E_(i){let e=new WeakMap;function t(o,l){let h=o.array,u=o.usage,v=h.byteLength,x=i.createBuffer();i.bindBuffer(l,x),i.bufferData(l,h,u),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,l,h){let u=l.array,v=l.updateRanges;if(i.bindBuffer(h,o),v.length===0)i.bufferSubData(h,0,u);else{v.sort((_,S)=>_.start-S.start);let x=0;for(let _=1;_<v.length;_++){let S=v[x],A=v[_];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++x,v[x]=A)}v.length=x+1;for(let _=0,S=v.length;_<S;_++){let A=v[_];i.bufferSubData(h,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N_=`#ifdef USE_IRIDESCENCE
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
#endif`,k_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,K_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y_=`vec3 transformedNormal = objectNormal;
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
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t5="gl_FragColor = linearToOutputTexel( gl_FragColor );",n5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i5=`#ifdef USE_ENVMAP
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
#endif`,r5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s5=`#ifdef USE_ENVMAP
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
#endif`,a5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o5=`#ifdef USE_ENVMAP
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
#endif`,l5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f5=`#ifdef USE_GRADIENTMAP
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
}`,d5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g5=`uniform bool receiveShadow;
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
#endif`,v5=`#ifdef USE_ENVMAP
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
#endif`,x5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M5=`PhysicalMaterial material;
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
#endif`,S5=`struct PhysicalMaterial {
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
}`,E5=`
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
#endif`,w5=`#if defined( RE_IndirectDiffuse )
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
#endif`,T5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A5=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R5=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C5=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P5=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z5=`#if defined( USE_POINTS_UV )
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
#endif`,F5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O5=`#ifdef USE_MORPHTARGETS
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
#endif`,H5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z5=`#ifdef USE_NORMALMAP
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
#endif`,$5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cb=`float getShadowMask() {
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
}`,ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wb=`uniform sampler2D t2D;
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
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
}`,Lb=`#if DEPTH_PACKING == 3200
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
}`,Ib=`#define DISTANCE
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
}`,Db=`#define DISTANCE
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`uniform float scale;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,kb=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,Hb=`#define LAMBERT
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
}`,Vb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,qb=`#define NORMAL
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
}`,Xb=`#define PHONG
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
}`,Zb=`#define PHONG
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
}`,$b=`#define STANDARD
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
}`,Kb=`#define STANDARD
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
}`,Yb=`#define TOON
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
}`,Jb=`#define TOON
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
}`,jb=`uniform float size;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,tM=`uniform vec3 color;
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
}`,nM=`uniform float rotation;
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
}`,iM=`uniform vec3 diffuse;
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
}`,$n={alphahash_fragment:w_,alphahash_pars_fragment:T_,alphamap_fragment:A_,alphamap_pars_fragment:R_,alphatest_fragment:C_,alphatest_pars_fragment:P_,aomap_fragment:L_,aomap_pars_fragment:I_,batching_pars_vertex:D_,batching_vertex:z_,begin_vertex:F_,beginnormal_vertex:U_,bsdfs:B_,iridescence_fragment:N_,bumpmap_pars_fragment:k_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:H_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:G_,color_fragment:W_,color_pars_fragment:q_,color_pars_vertex:X_,color_vertex:Z_,common:$_,cube_uv_reflection_fragment:K_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:J_,displacementmap_vertex:j_,emissivemap_fragment:Q_,emissivemap_pars_fragment:e5,colorspace_fragment:t5,colorspace_pars_fragment:n5,envmap_fragment:i5,envmap_common_pars_fragment:r5,envmap_pars_fragment:s5,envmap_pars_vertex:a5,envmap_physical_pars_fragment:v5,envmap_vertex:o5,fog_vertex:l5,fog_pars_vertex:c5,fog_fragment:u5,fog_pars_fragment:h5,gradientmap_pars_fragment:f5,lightmap_pars_fragment:d5,lights_lambert_fragment:p5,lights_lambert_pars_fragment:m5,lights_pars_begin:g5,lights_toon_fragment:x5,lights_toon_pars_fragment:y5,lights_phong_fragment:_5,lights_phong_pars_fragment:b5,lights_physical_fragment:M5,lights_physical_pars_fragment:S5,lights_fragment_begin:E5,lights_fragment_maps:w5,lights_fragment_end:T5,logdepthbuf_fragment:A5,logdepthbuf_pars_fragment:R5,logdepthbuf_pars_vertex:C5,logdepthbuf_vertex:P5,map_fragment:L5,map_pars_fragment:I5,map_particle_fragment:D5,map_particle_pars_fragment:z5,metalnessmap_fragment:F5,metalnessmap_pars_fragment:U5,morphinstance_vertex:B5,morphcolor_vertex:N5,morphnormal_vertex:k5,morphtarget_pars_vertex:O5,morphtarget_vertex:H5,normal_fragment_begin:V5,normal_fragment_maps:G5,normal_pars_fragment:W5,normal_pars_vertex:q5,normal_vertex:X5,normalmap_pars_fragment:Z5,clearcoat_normal_fragment_begin:$5,clearcoat_normal_fragment_maps:K5,clearcoat_pars_fragment:Y5,iridescence_pars_fragment:J5,opaque_fragment:j5,packing:Q5,premultiplied_alpha_fragment:eb,project_vertex:tb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:rb,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:ob,shadowmap_vertex:lb,shadowmask_pars_fragment:cb,skinbase_vertex:ub,skinning_pars_vertex:hb,skinning_vertex:fb,skinnormal_vertex:db,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:vb,transmission_fragment:xb,transmission_pars_fragment:yb,uv_pars_fragment:_b,uv_pars_vertex:bb,uv_vertex:Mb,worldpos_vertex:Sb,background_vert:Eb,background_frag:wb,backgroundCube_vert:Tb,backgroundCube_frag:Ab,cube_vert:Rb,cube_frag:Cb,depth_vert:Pb,depth_frag:Lb,distanceRGBA_vert:Ib,distanceRGBA_frag:Db,equirect_vert:zb,equirect_frag:Fb,linedashed_vert:Ub,linedashed_frag:Bb,meshbasic_vert:Nb,meshbasic_frag:kb,meshlambert_vert:Ob,meshlambert_frag:Hb,meshmatcap_vert:Vb,meshmatcap_frag:Gb,meshnormal_vert:Wb,meshnormal_frag:qb,meshphong_vert:Xb,meshphong_frag:Zb,meshphysical_vert:$b,meshphysical_frag:Kb,meshtoon_vert:Yb,meshtoon_frag:Jb,points_vert:jb,points_frag:Qb,shadow_vert:eM,shadow_frag:tM,sprite_vert:nM,sprite_frag:iM},Ot={common:{diffuse:{value:new Un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qn},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qn}},envmap:{envMap:{value:null},envMapRotation:{value:new qn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qn},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0},uvTransform:{value:new qn}},sprite:{diffuse:{value:new Un(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qn},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0}}},Ca={basic:{uniforms:Gr([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:$n.meshbasic_vert,fragmentShader:$n.meshbasic_frag},lambert:{uniforms:Gr([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Un(0)}}]),vertexShader:$n.meshlambert_vert,fragmentShader:$n.meshlambert_frag},phong:{uniforms:Gr([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Un(0)},specular:{value:new Un(1118481)},shininess:{value:30}}]),vertexShader:$n.meshphong_vert,fragmentShader:$n.meshphong_frag},standard:{uniforms:Gr([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$n.meshphysical_vert,fragmentShader:$n.meshphysical_frag},toon:{uniforms:Gr([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Un(0)}}]),vertexShader:$n.meshtoon_vert,fragmentShader:$n.meshtoon_frag},matcap:{uniforms:Gr([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:$n.meshmatcap_vert,fragmentShader:$n.meshmatcap_frag},points:{uniforms:Gr([Ot.points,Ot.fog]),vertexShader:$n.points_vert,fragmentShader:$n.points_frag},dashed:{uniforms:Gr([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$n.linedashed_vert,fragmentShader:$n.linedashed_frag},depth:{uniforms:Gr([Ot.common,Ot.displacementmap]),vertexShader:$n.depth_vert,fragmentShader:$n.depth_frag},normal:{uniforms:Gr([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:$n.meshnormal_vert,fragmentShader:$n.meshnormal_frag},sprite:{uniforms:Gr([Ot.sprite,Ot.fog]),vertexShader:$n.sprite_vert,fragmentShader:$n.sprite_frag},background:{uniforms:{uvTransform:{value:new qn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$n.background_vert,fragmentShader:$n.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qn}},vertexShader:$n.backgroundCube_vert,fragmentShader:$n.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$n.cube_vert,fragmentShader:$n.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$n.equirect_vert,fragmentShader:$n.equirect_frag},distanceRGBA:{uniforms:Gr([Ot.common,Ot.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$n.distanceRGBA_vert,fragmentShader:$n.distanceRGBA_frag},shadow:{uniforms:Gr([Ot.lights,Ot.fog,{color:{value:new Un(0)},opacity:{value:1}}]),vertexShader:$n.shadow_vert,fragmentShader:$n.shadow_frag}};Ca.physical={uniforms:Gr([Ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qn},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qn},sheen:{value:0},sheenColor:{value:new Un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qn},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qn},attenuationDistance:{value:0},attenuationColor:{value:new Un(0)},specularColor:{value:new Un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qn},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qn}}]),vertexShader:$n.meshphysical_vert,fragmentShader:$n.meshphysical_frag};var md={r:0,b:0,g:0},Nl=new Ts,rM=new li;function sM(i,e,t,n,r,s,a){let o=new Un(0),l=s===!0?0:1,h,u,v=null,x=0,_=null;function S(F){let C=F.isScene===!0?F.background:null;return C&&C.isTexture&&(C=(F.backgroundBlurriness>0?t:e).get(C)),C}function A(F){let C=!1,K=S(F);K===null?p(o,l):K&&K.isColor&&(p(K,1),C=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(F,C){let K=S(C);K&&(K.isCubeTexture||K.mapping===p0)?(u===void 0&&(u=new Rn(new ps(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Bl(Ca.backgroundCube.uniforms),vertexShader:Ca.backgroundCube.vertexShader,fragmentShader:Ca.backgroundCube.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(X,j,ee){this.matrixWorld.copyPosition(ee.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Nl.copy(C.backgroundRotation),Nl.x*=-1,Nl.y*=-1,Nl.z*=-1,K.isCubeTexture&&K.isRenderTargetTexture===!1&&(Nl.y*=-1,Nl.z*=-1),u.material.uniforms.envMap.value=K,u.material.uniforms.flipEnvMap.value=K.isCubeTexture&&K.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(Nl)),u.material.toneMapped=ti.getTransfer(K.colorSpace)!==mi,(v!==K||x!==K.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,v=K,x=K.version,_=i.toneMapping),u.layers.enableAll(),F.unshift(u,u.geometry,u.material,0,0,null)):K&&K.isTexture&&(h===void 0&&(h=new Rn(new Ai(2,2),new nn({name:"BackgroundMaterial",uniforms:Bl(Ca.background.uniforms),vertexShader:Ca.background.vertexShader,fragmentShader:Ca.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=K,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=ti.getTransfer(K.colorSpace)!==mi,K.matrixAutoUpdate===!0&&K.updateMatrix(),h.material.uniforms.uvTransform.value.copy(K.matrix),(v!==K||x!==K.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,v=K,x=K.version,_=i.toneMapping),h.layers.enableAll(),F.unshift(h,h.geometry,h.material,0,0,null))}function p(F,C){F.getRGB(md,Zm(i)),n.buffers.color.setClear(md.r,md.g,md.b,C,a)}function k(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(F,C=1){o.set(F),l=C,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(F){l=F,p(o,l)},render:A,addToRenderList:y,dispose:k}}function aM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(I,Z,we,he,Me){let q=!1,Se=v(he,we,Z);s!==Se&&(s=Se,h(s.object)),q=_(I,he,we,Me),q&&S(I,he,we,Me),Me!==null&&e.update(Me,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,C(I,Z,we,he),Me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Me).buffer))}function l(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function v(I,Z,we){let he=we.wireframe===!0,Me=n[I.id];Me===void 0&&(Me={},n[I.id]=Me);let q=Me[Z.id];q===void 0&&(q={},Me[Z.id]=q);let Se=q[he];return Se===void 0&&(Se=x(l()),q[he]=Se),Se}function x(I){let Z=[],we=[],he=[];for(let Me=0;Me<t;Me++)Z[Me]=0,we[Me]=0,he[Me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:we,attributeDivisors:he,object:I,attributes:{},index:null}}function _(I,Z,we,he){let Me=s.attributes,q=Z.attributes,Se=0,He=we.getAttributes();for(let _e in He)if(He[_e].location>=0){let ut=Me[_e],Be=q[_e];if(Be===void 0&&(_e==="instanceMatrix"&&I.instanceMatrix&&(Be=I.instanceMatrix),_e==="instanceColor"&&I.instanceColor&&(Be=I.instanceColor)),ut===void 0||ut.attribute!==Be||Be&&ut.data!==Be.data)return!0;Se++}return s.attributesNum!==Se||s.index!==he}function S(I,Z,we,he){let Me={},q=Z.attributes,Se=0,He=we.getAttributes();for(let _e in He)if(He[_e].location>=0){let ut=q[_e];ut===void 0&&(_e==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),_e==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let Be={};Be.attribute=ut,ut&&ut.data&&(Be.data=ut.data),Me[_e]=Be,Se++}s.attributes=Me,s.attributesNum=Se,s.index=he}function A(){let I=s.newAttributes;for(let Z=0,we=I.length;Z<we;Z++)I[Z]=0}function y(I){p(I,0)}function p(I,Z){let we=s.newAttributes,he=s.enabledAttributes,Me=s.attributeDivisors;we[I]=1,he[I]===0&&(i.enableVertexAttribArray(I),he[I]=1),Me[I]!==Z&&(i.vertexAttribDivisor(I,Z),Me[I]=Z)}function k(){let I=s.newAttributes,Z=s.enabledAttributes;for(let we=0,he=Z.length;we<he;we++)Z[we]!==I[we]&&(i.disableVertexAttribArray(we),Z[we]=0)}function F(I,Z,we,he,Me,q,Se){Se===!0?i.vertexAttribIPointer(I,Z,we,Me,q):i.vertexAttribPointer(I,Z,we,he,Me,q)}function C(I,Z,we,he){A();let Me=he.attributes,q=we.getAttributes(),Se=Z.defaultAttributeValues;for(let He in q){let _e=q[He];if(_e.location>=0){let et=Me[He];if(et===void 0&&(He==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),He==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){let ut=et.normalized,Be=et.itemSize,oe=e.get(et);if(oe===void 0)continue;let at=oe.buffer,de=oe.type,Ce=oe.bytesPerElement,Je=de===i.INT||de===i.UNSIGNED_INT||et.gpuType===Uf;if(et.isInterleavedBufferAttribute){let We=et.data,Ft=We.stride,Ht=et.offset;if(We.isInstancedInterleavedBuffer){for(let Yt=0;Yt<_e.locationSize;Yt++)p(_e.location+Yt,We.meshPerAttribute);I.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let Yt=0;Yt<_e.locationSize;Yt++)y(_e.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Yt=0;Yt<_e.locationSize;Yt++)F(_e.location+Yt,Be/_e.locationSize,de,ut,Ft*Ce,(Ht+Be/_e.locationSize*Yt)*Ce,Je)}else{if(et.isInstancedBufferAttribute){for(let We=0;We<_e.locationSize;We++)p(_e.location+We,et.meshPerAttribute);I.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let We=0;We<_e.locationSize;We++)y(_e.location+We);i.bindBuffer(i.ARRAY_BUFFER,at);for(let We=0;We<_e.locationSize;We++)F(_e.location+We,Be/_e.locationSize,de,ut,Be*Ce,Be/_e.locationSize*We*Ce,Je)}}else if(Se!==void 0){let ut=Se[He];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(_e.location,ut);break;case 3:i.vertexAttrib3fv(_e.location,ut);break;case 4:i.vertexAttrib4fv(_e.location,ut);break;default:i.vertexAttrib1fv(_e.location,ut)}}}}k()}function K(){ee();for(let I in n){let Z=n[I];for(let we in Z){let he=Z[we];for(let Me in he)u(he[Me].object),delete he[Me];delete Z[we]}delete n[I]}}function X(I){if(n[I.id]===void 0)return;let Z=n[I.id];for(let we in Z){let he=Z[we];for(let Me in he)u(he[Me].object),delete he[Me];delete Z[we]}delete n[I.id]}function j(I){for(let Z in n){let we=n[Z];if(we[I.id]===void 0)continue;let he=we[I.id];for(let Me in he)u(he[Me].object),delete he[Me];delete we[I.id]}}function ee(){z(),a=!0,s!==r&&(s=r,h(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:ee,resetDefaultState:z,dispose:K,releaseStatesOfGeometry:X,releaseStatesOfProgram:j,initAttributes:A,enableAttribute:y,disableUnusedAttributes:k}}function oM(i,e,t){let n;function r(h){n=h}function s(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,v){v!==0&&(i.drawArraysInstanced(n,h,u,v),t.update(u,n,v))}function o(h,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,v);let _=0;for(let S=0;S<v;S++)_+=u[S];t.update(_,n,1)}function l(h,u,v,x){if(v===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let S=0;S<h.length;S++)a(h[S],u[S],x[S]);else{_.multiDrawArraysInstancedWEBGL(n,h,0,u,0,x,0,v);let S=0;for(let A=0;A<v;A++)S+=u[A]*x[A];t.update(S,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(j){return!(j!==gs&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(j){let ee=j===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==Ra&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==Hs&&!ee)}function l(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),K=S>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:_,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:k,maxVaryings:F,maxFragmentUniforms:C,vertexTextures:K,maxSamples:X}}function cM(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Bs,o=new qn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let _=v.length!==0||x||n!==0||r;return r=x,n=v.length,_},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,_){let S=v.clippingPlanes,A=v.clipIntersection,y=v.clipShadows,p=i.get(v);if(!r||S===null||S.length===0||s&&!y)s?u(null):h();else{let k=s?0:n,F=k*4,C=p.clippingState||null;l.value=C,C=u(S,x,F,_);for(let K=0;K!==F;++K)C[K]=t[K];p.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=k}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,_,S){let A=v!==null?v.length:0,y=null;if(A!==0){if(y=l.value,S!==!0||y===null){let p=_+A*4,k=x.matrixWorldInverse;o.getNormalMatrix(k),(y===null||y.length<p)&&(y=new Float32Array(p));for(let F=0,C=_;F!==A;++F,C+=4)a.copy(v[F]).applyMatrix4(k,o),a.normal.toArray(y,C),y[C+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function uM(i){let e=new WeakMap;function t(a,o){return o===Df?a.mapping=Dl:o===zf&&(a.mapping=zl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Df||o===zf)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new zc(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xc=4,vv=[.125,.215,.35,.446,.526,.582],Hl=20,jm=new Hc,xv=new Un,Qm=null,e1=0,t1=0,n1=!1,Ol=(1+Math.sqrt(5))/2,qc=1/Ol,yv=[new ne(-Ol,qc,0),new ne(Ol,qc,0),new ne(-qc,0,Ol),new ne(qc,0,Ol),new ne(0,Ol,-qc),new ne(0,Ol,qc),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],S0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Qm=this._renderer.getRenderTarget(),e1=this._renderer.getActiveCubeFace(),t1=this._renderer.getActiveMipmapLevel(),n1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qm,e1,t1),this._renderer.xr.enabled=n1,e.scissorTest=!1,gd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dl||e.mapping===zl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qm=this._renderer.getRenderTarget(),e1=this._renderer.getActiveCubeFace(),t1=this._renderer.getActiveMipmapLevel(),n1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Mr,format:gs,colorSpace:Tl,depthBuffer:!1},r=_v(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_v(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(s)),this._blurMaterial=fM(s,e,t)}return r}_compileMaterial(e){let t=new Rn(this._lodPlanes[0],e);this._renderer.compile(t,jm)}_sceneToCubeUV(e,t,n,r){let o=new Hr(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(xv),u.toneMapping=la,u.autoClear=!1;let _=new Jo({name:"PMREM.Background",side:tr,depthWrite:!1,depthTest:!1}),S=new Rn(new ps,_),A=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,A=!0):(_.color.copy(xv),A=!0);for(let p=0;p<6;p++){let k=p%3;k===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):k===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let F=this._cubeSize;gd(r,k*F,p>2?F:0,F,F),u.setRenderTarget(r),A&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Dl||e.mapping===zl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;gd(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,jm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yv[(r-s-1)%yv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new Rn(this._lodPlanes[r],h),x=h.uniforms,_=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*Hl-1),A=s/S,y=isFinite(s)?1+Math.floor(u*A):Hl;y>Hl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hl}`);let p=[],k=0;for(let j=0;j<Hl;++j){let ee=j/A,z=Math.exp(-ee*ee/2);p.push(z),j===0?k+=z:j<y&&(k+=2*z)}for(let j=0;j<p.length;j++)p[j]=p[j]/k;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=p,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:F}=this;x.dTheta.value=S,x.mipInt.value=F-n;let C=this._sizeLods[r],K=3*C*(r>F-Xc?r-F+Xc:0),X=4*(this._cubeSize-C);gd(t,K,X,3*C,2*C),l.setRenderTarget(t),l.render(v,jm)}};function hM(i){let e=[],t=[],n=[],r=i,s=i-Xc+1+vv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Xc?l=vv[a-i+Xc-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,v=1+h,x=[u,u,v,u,v,v,u,u,v,v,u,v],_=6,S=6,A=3,y=2,p=1,k=new Float32Array(A*S*_),F=new Float32Array(y*S*_),C=new Float32Array(p*S*_);for(let X=0;X<_;X++){let j=X%3*2/3-1,ee=X>2?0:-1,z=[j,ee,0,j+2/3,ee,0,j+2/3,ee+1,0,j,ee,0,j+2/3,ee+1,0,j,ee+1,0];k.set(z,A*S*X),F.set(x,y*S*X);let I=[X,X,X,X,X,X];C.set(I,p*S*X)}let K=new On;K.setAttribute("position",new Pt(k,A)),K.setAttribute("uv",new Pt(F,y)),K.setAttribute("faceIndex",new Pt(C,p)),e.push(K),r>Xc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _v(i,e,t){let n=new Ji(i,e,t);return n.texture.mapping=p0,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fM(i,e,t){let n=new Float32Array(Hl),r=new ne(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Hl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:f1(),fragmentShader:`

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
		`,blending:oa,depthTest:!1,depthWrite:!1})}function bv(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:f1(),fragmentShader:`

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
		`,blending:oa,depthTest:!1,depthWrite:!1})}function Mv(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:f1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oa,depthTest:!1,depthWrite:!1})}function f1(){return`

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
	`}function dM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Df||l===zf,u=l===Dl||l===zl;if(h||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new S0(i)),v=h?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let _=o.image;return h&&_&&_.height>0||u&&_&&r(_)?(t===null&&(t=new S0(i)),v=h?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ul("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mM(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let S in x.attributes)e.remove(x.attributes[S]);x.removeEventListener("dispose",a),delete r[x.id];let _=s.get(x);_&&(e.remove(_),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function l(v){let x=v.attributes;for(let _ in x)e.update(x[_],i.ARRAY_BUFFER)}function h(v){let x=[],_=v.index,S=v.attributes.position,A=0;if(_!==null){let k=_.array;A=_.version;for(let F=0,C=k.length;F<C;F+=3){let K=k[F+0],X=k[F+1],j=k[F+2];x.push(K,X,X,j,j,K)}}else if(S!==void 0){let k=S.array;A=S.version;for(let F=0,C=k.length/3-1;F<C;F+=3){let K=F+0,X=F+1,j=F+2;x.push(K,X,X,j,j,K)}}else return;let y=new(Xm(x)?$u:Zu)(x,1);y.version=A;let p=s.get(v);p&&e.remove(p),s.set(v,y)}function u(v){let x=s.get(v);if(x){let _=v.index;_!==null&&x.version<_.version&&h(v)}else h(v);return s.get(v)}return{get:o,update:l,getWireframeAttribute:u}}function gM(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function l(x,_){i.drawElements(n,_,s,x*a),t.update(_,n,1)}function h(x,_,S){S!==0&&(i.drawElementsInstanced(n,_,s,x*a,S),t.update(_,n,S))}function u(x,_,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,x,0,S);let y=0;for(let p=0;p<S;p++)y+=_[p];t.update(y,n,1)}function v(x,_,S,A){if(S===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<x.length;p++)h(x[p]/a,_[p],A[p]);else{y.multiDrawElementsInstancedWEBGL(n,_,0,s,x,0,A,0,S);let p=0;for(let k=0;k<S;k++)p+=_[k]*A[k];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function vM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function xM(i,e,t){let n=new WeakMap,r=new ni;function s(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let z=function(){j.dispose(),n.delete(o),o.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();let _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],F=0;_===!0&&(F=1),S===!0&&(F=2),A===!0&&(F=3);let C=o.attributes.position.count*F,K=1;C>e.maxTextureSize&&(K=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let X=new Float32Array(C*K*4*v),j=new Xu(X,C,K,v);j.type=Hs,j.needsUpdate=!0;let ee=F*4;for(let I=0;I<v;I++){let Z=y[I],we=p[I],he=k[I],Me=C*K*4*I;for(let q=0;q<Z.count;q++){let Se=q*ee;_===!0&&(r.fromBufferAttribute(Z,q),X[Me+Se+0]=r.x,X[Me+Se+1]=r.y,X[Me+Se+2]=r.z,X[Me+Se+3]=0),S===!0&&(r.fromBufferAttribute(we,q),X[Me+Se+4]=r.x,X[Me+Se+5]=r.y,X[Me+Se+6]=r.z,X[Me+Se+7]=0),A===!0&&(r.fromBufferAttribute(he,q),X[Me+Se+8]=r.x,X[Me+Se+9]=r.y,X[Me+Se+10]=r.z,X[Me+Se+11]=he.itemSize===4?r.w:1)}}x={count:v,texture:j,size:new lt(C,K)},n.set(o,x),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let A=0;A<h.length;A++)_+=h[A];let S=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function yM(i,e,t,n){let r=new WeakMap;function s(l){let h=n.render.frame,u=l.geometry,v=e.get(l,u);if(r.get(v)!==h&&(e.update(v),r.set(v,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let x=l.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return v}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Vv=new Hi,Sv=new e0(1,1),Gv=new Xu,Wv=new Jh,qv=new Yu,Ev=[],wv=[],Tv=new Float32Array(16),Av=new Float32Array(9),Rv=new Float32Array(4);function $c(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ev[r];if(s===void 0&&(s=new Float32Array(r),Ev[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ur(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yd(i,e){let t=wv[e];t===void 0&&(t=new Int32Array(e),wv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2fv(this.addr,e),ur(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cr(t,e))return;i.uniform3fv(this.addr,e),ur(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4fv(this.addr,e),ur(t,e)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;Rv.set(n),i.uniformMatrix2fv(this.addr,!1,Rv),ur(t,n)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;Av.set(n),i.uniformMatrix3fv(this.addr,!1,Av),ur(t,n)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;Tv.set(n),i.uniformMatrix4fv(this.addr,!1,Tv),ur(t,n)}}function AM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2iv(this.addr,e),ur(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cr(t,e))return;i.uniform3iv(this.addr,e),ur(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4iv(this.addr,e),ur(t,e)}}function LM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2uiv(this.addr,e),ur(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cr(t,e))return;i.uniform3uiv(this.addr,e),ur(t,e)}}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4uiv(this.addr,e),ur(t,e)}}function FM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Sv.compareFunction=Wm,s=Sv):s=Vv,t.setTexture2D(e||s,r)}function UM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wv,r)}function BM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qv,r)}function NM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gv,r)}function kM(i){switch(i){case 5126:return _M;case 35664:return bM;case 35665:return MM;case 35666:return SM;case 35674:return EM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return LM;case 36294:return IM;case 36295:return DM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return NM}}function OM(i,e){i.uniform1fv(this.addr,e)}function HM(i,e){let t=$c(e,this.size,2);i.uniform2fv(this.addr,t)}function VM(i,e){let t=$c(e,this.size,3);i.uniform3fv(this.addr,t)}function GM(i,e){let t=$c(e,this.size,4);i.uniform4fv(this.addr,t)}function WM(i,e){let t=$c(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qM(i,e){let t=$c(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XM(i,e){let t=$c(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ZM(i,e){i.uniform1iv(this.addr,e)}function $M(i,e){i.uniform2iv(this.addr,e)}function KM(i,e){i.uniform3iv(this.addr,e)}function YM(i,e){i.uniform4iv(this.addr,e)}function JM(i,e){i.uniform1uiv(this.addr,e)}function jM(i,e){i.uniform2uiv(this.addr,e)}function QM(i,e){i.uniform3uiv(this.addr,e)}function eS(i,e){i.uniform4uiv(this.addr,e)}function tS(i,e,t){let n=this.cache,r=e.length,s=yd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Vv,s[a])}function nS(i,e,t){let n=this.cache,r=e.length,s=yd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wv,s[a])}function iS(i,e,t){let n=this.cache,r=e.length,s=yd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qv,s[a])}function rS(i,e,t){let n=this.cache,r=e.length,s=yd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Gv,s[a])}function sS(i){switch(i){case 5126:return OM;case 35664:return HM;case 35665:return VM;case 35666:return GM;case 35674:return WM;case 35675:return qM;case 35676:return XM;case 5124:case 35670:return ZM;case 35667:case 35671:return $M;case 35668:case 35672:return KM;case 35669:case 35673:return YM;case 5125:return JM;case 36294:return jM;case 36295:return QM;case 36296:return eS;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return rS}}var r1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kM(t.type)}},s1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sS(t.type)}},a1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},i1=/(\w+)(\])?(\[|\.)?/g;function Cv(i,e){i.seq.push(e),i.map[e.id]=e}function aS(i,e,t){let n=i.name,r=n.length;for(i1.lastIndex=0;;){let s=i1.exec(n),a=i1.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Cv(t,h===void 0?new r1(o,i,e):new s1(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new a1(o),Cv(t,v)),t=v}}}var Zc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);aS(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Pv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oS=37297,lS=0;function cS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Lv=new qn;function uS(i){ti._getMatrix(Lv,ti.workingColorSpace,i);let e=`mat3( ${Lv.elements.map(t=>t.toFixed(4))} )`;switch(ti.getTransfer(i)){case Gu:return[e,"LinearTransferOETF"];case mi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Iv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+cS(i.getShaderSource(e),a)}else return r}function hS(i,e){let t=uS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fS(i,e){let t;switch(e){case Rf:t="Linear";break;case Cf:t="Reinhard";break;case Pf:t="Cineon";break;case Lf:t="ACESFilmic";break;case If:t="AgX";break;case Vc:t="Neutral";break;case K2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vd=new ne;function dS(){ti.getLuminanceCoefficients(vd);let i=vd.x.toFixed(4),e=vd.y.toFixed(4),t=vd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(b0).join(`
`)}function mS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function b0(i){return i!==""}function Dv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function o1(i){return i.replace(vS,yS)}var xS=new Map;function yS(i,e){let t=$n[e];if(t===void 0){let n=xS.get(e);if(n!==void 0)t=$n[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return o1(t)}var _S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(i){return i.replace(_S,bS)}function bS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function MS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wa&&(e="SHADOWMAP_TYPE_VSM"),e}function SS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dl:case zl:e="ENVMAP_TYPE_CUBE";break;case p0:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ES(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zl&&(e="ENVMAP_MODE_REFRACTION"),e}function wS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Im:e="ENVMAP_BLENDING_MULTIPLY";break;case Z2:e="ENVMAP_BLENDING_MIX";break;case $2:e="ENVMAP_BLENDING_ADD";break}return e}function TS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function AS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=MS(t),h=SS(t),u=ES(t),v=wS(t),x=TS(t),_=pS(t),S=mS(s),A=r.createProgram(),y,p,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(b0).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(b0).join(`
`),p.length>0&&(p+=`
`)):(y=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(b0).join(`
`),p=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==la?"#define TONE_MAPPING":"",t.toneMapping!==la?$n.tonemapping_pars_fragment:"",t.toneMapping!==la?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$n.colorspace_pars_fragment,hS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(b0).join(`
`)),a=o1(a),a=Dv(a,t),a=zv(a,t),o=o1(o),o=Dv(o,t),o=zv(o,t),a=Fv(a),o=Fv(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let F=k+y+a,C=k+p+o,K=Pv(r,r.VERTEX_SHADER,F),X=Pv(r,r.FRAGMENT_SHADER,C);r.attachShader(A,K),r.attachShader(A,X),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function j(Z){if(i.debug.checkShaderErrors){let we=r.getProgramInfoLog(A).trim(),he=r.getShaderInfoLog(K).trim(),Me=r.getShaderInfoLog(X).trim(),q=!0,Se=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,K,X);else{let He=Iv(r,K,"vertex"),_e=Iv(r,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+we+`
`+He+`
`+_e)}else we!==""?console.warn("THREE.WebGLProgram: Program Info Log:",we):(he===""||Me==="")&&(Se=!1);Se&&(Z.diagnostics={runnable:q,programLog:we,vertexShader:{log:he,prefix:y},fragmentShader:{log:Me,prefix:p}})}r.deleteShader(K),r.deleteShader(X),ee=new Zc(r,A),z=gS(r,A)}let ee;this.getUniforms=function(){return ee===void 0&&j(this),ee};let z;this.getAttributes=function(){return z===void 0&&j(this),z};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(A,oS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=K,this.fragmentShader=X,this}var RS=0,l1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c1(e),t.set(e,n)),n}},c1=class{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}};function CS(i,e,t,n,r,s,a){let o=new Ic,l=new l1,h=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,_=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(z){return h.add(z),z===0?"uv":`uv${z}`}function y(z,I,Z,we,he){let Me=we.fog,q=he.geometry,Se=z.isMeshStandardMaterial?we.environment:null,He=(z.isMeshStandardMaterial?t:e).get(z.envMap||Se),_e=He&&He.mapping===p0?He.image.height:null,et=S[z.type];z.precision!==null&&(_=r.getMaxPrecision(z.precision),_!==z.precision&&console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",_,"instead."));let ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Be=ut!==void 0?ut.length:0,oe=0;q.morphAttributes.position!==void 0&&(oe=1),q.morphAttributes.normal!==void 0&&(oe=2),q.morphAttributes.color!==void 0&&(oe=3);let at,de,Ce,Je;if(et){let Sn=Ca[et];at=Sn.vertexShader,de=Sn.fragmentShader}else at=z.vertexShader,de=z.fragmentShader,l.update(z),Ce=l.getVertexShaderID(z),Je=l.getFragmentShaderID(z);let We=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Ht=he.isInstancedMesh===!0,Yt=he.isBatchedMesh===!0,In=!!z.map,Ne=!!z.matcap,vt=!!He,O=!!z.aoMap,At=!!z.lightMap,Qe=!!z.bumpMap,Lt=!!z.normalMap,ot=!!z.displacementMap,xn=!!z.emissiveMap,St=!!z.metalnessMap,B=!!z.roughnessMap,P=z.anisotropy>0,me=z.clearcoat>0,De=z.dispersion>0,Ye=z.iridescence>0,Fe=z.sheen>0,Et=z.transmission>0,Rt=P&&!!z.anisotropyMap,wt=me&&!!z.clearcoatMap,Cn=me&&!!z.clearcoatNormalMap,ft=me&&!!z.clearcoatRoughnessMap,Nt=Ye&&!!z.iridescenceMap,Jt=Ye&&!!z.iridescenceThicknessMap,on=Fe&&!!z.sheenColorMap,Vt=Fe&&!!z.sheenRoughnessMap,Gn=!!z.specularMap,cn=!!z.specularColorMap,Kn=!!z.specularIntensityMap,H=Et&&!!z.transmissionMap,je=Et&&!!z.thicknessMap,le=!!z.gradientMap,Te=!!z.alphaMap,rt=z.alphaTest>0,tt=!!z.alphaHash,ln=!!z.extensions,Xn=la;z.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(Xn=i.toneMapping);let kn={shaderID:et,shaderType:z.type,shaderName:z.name,vertexShader:at,fragmentShader:de,defines:z.defines,customVertexShaderID:Ce,customFragmentShaderID:Je,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:_,batching:Yt,batchingColor:Yt&&he._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&he.instanceColor!==null,instancingMorph:Ht&&he.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Tl,alphaToCoverage:!!z.alphaToCoverage,map:In,matcap:Ne,envMap:vt,envMapMode:vt&&He.mapping,envMapCubeUVHeight:_e,aoMap:O,lightMap:At,bumpMap:Qe,normalMap:Lt,displacementMap:x&&ot,emissiveMap:xn,normalMapObjectSpace:Lt&&z.normalMapType===ev,normalMapTangentSpace:Lt&&z.normalMapType===Q2,metalnessMap:St,roughnessMap:B,anisotropy:P,anisotropyMap:Rt,clearcoat:me,clearcoatMap:wt,clearcoatNormalMap:Cn,clearcoatRoughnessMap:ft,dispersion:De,iridescence:Ye,iridescenceMap:Nt,iridescenceThicknessMap:Jt,sheen:Fe,sheenColorMap:on,sheenRoughnessMap:Vt,specularMap:Gn,specularColorMap:cn,specularIntensityMap:Kn,transmission:Et,transmissionMap:H,thicknessMap:je,gradientMap:le,opaque:z.transparent===!1&&z.blending===Sl&&z.alphaToCoverage===!1,alphaMap:Te,alphaTest:rt,alphaHash:tt,combine:z.combine,mapUv:In&&A(z.map.channel),aoMapUv:O&&A(z.aoMap.channel),lightMapUv:At&&A(z.lightMap.channel),bumpMapUv:Qe&&A(z.bumpMap.channel),normalMapUv:Lt&&A(z.normalMap.channel),displacementMapUv:ot&&A(z.displacementMap.channel),emissiveMapUv:xn&&A(z.emissiveMap.channel),metalnessMapUv:St&&A(z.metalnessMap.channel),roughnessMapUv:B&&A(z.roughnessMap.channel),anisotropyMapUv:Rt&&A(z.anisotropyMap.channel),clearcoatMapUv:wt&&A(z.clearcoatMap.channel),clearcoatNormalMapUv:Cn&&A(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&A(z.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&A(z.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&A(z.iridescenceThicknessMap.channel),sheenColorMapUv:on&&A(z.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&A(z.sheenRoughnessMap.channel),specularMapUv:Gn&&A(z.specularMap.channel),specularColorMapUv:cn&&A(z.specularColorMap.channel),specularIntensityMapUv:Kn&&A(z.specularIntensityMap.channel),transmissionMapUv:H&&A(z.transmissionMap.channel),thicknessMapUv:je&&A(z.thicknessMap.channel),alphaMapUv:Te&&A(z.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Lt||P),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:he.isPoints===!0&&!!q.attributes.uv&&(In||Te),fog:!!Me,useFog:z.fog===!0,fogExp2:!!Me&&Me.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ft,skinning:he.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:oe,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:z.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xn,decodeVideoTexture:In&&z.map.isVideoTexture===!0&&ti.getTransfer(z.map.colorSpace)===mi,decodeVideoTextureEmissive:xn&&z.emissiveMap.isVideoTexture===!0&&ti.getTransfer(z.emissiveMap.colorSpace)===mi,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===gi,flipSided:z.side===tr,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:ln&&z.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&z.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return kn.vertexUv1s=h.has(1),kn.vertexUv2s=h.has(2),kn.vertexUv3s=h.has(3),h.clear(),kn}function p(z){let I=[];if(z.shaderID?I.push(z.shaderID):(I.push(z.customVertexShaderID),I.push(z.customFragmentShaderID)),z.defines!==void 0)for(let Z in z.defines)I.push(Z),I.push(z.defines[Z]);return z.isRawShaderMaterial===!1&&(k(I,z),F(I,z),I.push(i.outputColorSpace)),I.push(z.customProgramCacheKey),I.join()}function k(z,I){z.push(I.precision),z.push(I.outputColorSpace),z.push(I.envMapMode),z.push(I.envMapCubeUVHeight),z.push(I.mapUv),z.push(I.alphaMapUv),z.push(I.lightMapUv),z.push(I.aoMapUv),z.push(I.bumpMapUv),z.push(I.normalMapUv),z.push(I.displacementMapUv),z.push(I.emissiveMapUv),z.push(I.metalnessMapUv),z.push(I.roughnessMapUv),z.push(I.anisotropyMapUv),z.push(I.clearcoatMapUv),z.push(I.clearcoatNormalMapUv),z.push(I.clearcoatRoughnessMapUv),z.push(I.iridescenceMapUv),z.push(I.iridescenceThicknessMapUv),z.push(I.sheenColorMapUv),z.push(I.sheenRoughnessMapUv),z.push(I.specularMapUv),z.push(I.specularColorMapUv),z.push(I.specularIntensityMapUv),z.push(I.transmissionMapUv),z.push(I.thicknessMapUv),z.push(I.combine),z.push(I.fogExp2),z.push(I.sizeAttenuation),z.push(I.morphTargetsCount),z.push(I.morphAttributeCount),z.push(I.numDirLights),z.push(I.numPointLights),z.push(I.numSpotLights),z.push(I.numSpotLightMaps),z.push(I.numHemiLights),z.push(I.numRectAreaLights),z.push(I.numDirLightShadows),z.push(I.numPointLightShadows),z.push(I.numSpotLightShadows),z.push(I.numSpotLightShadowsWithMaps),z.push(I.numLightProbes),z.push(I.shadowMapType),z.push(I.toneMapping),z.push(I.numClippingPlanes),z.push(I.numClipIntersection),z.push(I.depthPacking)}function F(z,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),z.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reverseDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),z.push(o.mask)}function C(z){let I=S[z.type],Z;if(I){let we=Ca[I];Z=uo.clone(we.uniforms)}else Z=z.uniforms;return Z}function K(z,I){let Z;for(let we=0,he=u.length;we<he;we++){let Me=u[we];if(Me.cacheKey===I){Z=Me,++Z.usedTimes;break}}return Z===void 0&&(Z=new AS(i,I,z,s),u.push(Z)),Z}function X(z){if(--z.usedTimes===0){let I=u.indexOf(z);u[I]=u[u.length-1],u.pop(),z.destroy()}}function j(z){l.remove(z)}function ee(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:C,acquireProgram:K,releaseProgram:X,releaseShaderCache:j,programs:u,dispose:ee}}function PS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function LS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,_,S,A,y){let p=i[e];return p===void 0?(p={id:v.id,object:v,geometry:x,material:_,groupOrder:S,renderOrder:v.renderOrder,z:A,group:y},i[e]=p):(p.id=v.id,p.object=v,p.geometry=x,p.material=_,p.groupOrder=S,p.renderOrder=v.renderOrder,p.z=A,p.group=y),e++,p}function o(v,x,_,S,A,y){let p=a(v,x,_,S,A,y);_.transmission>0?n.push(p):_.transparent===!0?r.push(p):t.push(p)}function l(v,x,_,S,A,y){let p=a(v,x,_,S,A,y);_.transmission>0?n.unshift(p):_.transparent===!0?r.unshift(p):t.unshift(p)}function h(v,x){t.length>1&&t.sort(v||LS),n.length>1&&n.sort(x||Bv),r.length>1&&r.sort(x||Bv)}function u(){for(let v=e,x=i.length;v<x;v++){let _=i[v];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:h}}function IS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Nv,i.set(n,[a])):r>=s.length?(a=new Nv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function DS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new Un};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Un,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Un,groundColor:new Un};break;case"RectAreaLight":t={color:new Un,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function zS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FS=0;function US(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function BS(i){let e=new DS,t=zS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ne);let r=new ne,s=new li,a=new li;function o(h){let u=0,v=0,x=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let _=0,S=0,A=0,y=0,p=0,k=0,F=0,C=0,K=0,X=0,j=0;h.sort(US);for(let z=0,I=h.length;z<I;z++){let Z=h[z],we=Z.color,he=Z.intensity,Me=Z.distance,q=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)u+=we.r*he,v+=we.g*he,x+=we.b*he;else if(Z.isLightProbe){for(let Se=0;Se<9;Se++)n.probe[Se].addScaledVector(Z.sh.coefficients[Se],he);j++}else if(Z.isDirectionalLight){let Se=e.get(Z);if(Se.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let He=Z.shadow,_e=t.get(Z);_e.shadowIntensity=He.intensity,_e.shadowBias=He.bias,_e.shadowNormalBias=He.normalBias,_e.shadowRadius=He.radius,_e.shadowMapSize=He.mapSize,n.directionalShadow[_]=_e,n.directionalShadowMap[_]=q,n.directionalShadowMatrix[_]=Z.shadow.matrix,k++}n.directional[_]=Se,_++}else if(Z.isSpotLight){let Se=e.get(Z);Se.position.setFromMatrixPosition(Z.matrixWorld),Se.color.copy(we).multiplyScalar(he),Se.distance=Me,Se.coneCos=Math.cos(Z.angle),Se.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),Se.decay=Z.decay,n.spot[A]=Se;let He=Z.shadow;if(Z.map&&(n.spotLightMap[K]=Z.map,K++,He.updateMatrices(Z),Z.castShadow&&X++),n.spotLightMatrix[A]=He.matrix,Z.castShadow){let _e=t.get(Z);_e.shadowIntensity=He.intensity,_e.shadowBias=He.bias,_e.shadowNormalBias=He.normalBias,_e.shadowRadius=He.radius,_e.shadowMapSize=He.mapSize,n.spotShadow[A]=_e,n.spotShadowMap[A]=q,C++}A++}else if(Z.isRectAreaLight){let Se=e.get(Z);Se.color.copy(we).multiplyScalar(he),Se.halfWidth.set(Z.width*.5,0,0),Se.halfHeight.set(0,Z.height*.5,0),n.rectArea[y]=Se,y++}else if(Z.isPointLight){let Se=e.get(Z);if(Se.color.copy(Z.color).multiplyScalar(Z.intensity),Se.distance=Z.distance,Se.decay=Z.decay,Z.castShadow){let He=Z.shadow,_e=t.get(Z);_e.shadowIntensity=He.intensity,_e.shadowBias=He.bias,_e.shadowNormalBias=He.normalBias,_e.shadowRadius=He.radius,_e.shadowMapSize=He.mapSize,_e.shadowCameraNear=He.camera.near,_e.shadowCameraFar=He.camera.far,n.pointShadow[S]=_e,n.pointShadowMap[S]=q,n.pointShadowMatrix[S]=Z.shadow.matrix,F++}n.point[S]=Se,S++}else if(Z.isHemisphereLight){let Se=e.get(Z);Se.skyColor.copy(Z.color).multiplyScalar(he),Se.groundColor.copy(Z.groundColor).multiplyScalar(he),n.hemi[p]=Se,p++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let ee=n.hash;(ee.directionalLength!==_||ee.pointLength!==S||ee.spotLength!==A||ee.rectAreaLength!==y||ee.hemiLength!==p||ee.numDirectionalShadows!==k||ee.numPointShadows!==F||ee.numSpotShadows!==C||ee.numSpotMaps!==K||ee.numLightProbes!==j)&&(n.directional.length=_,n.spot.length=A,n.rectArea.length=y,n.point.length=S,n.hemi.length=p,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=F,n.pointShadowMap.length=F,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=F,n.spotLightMatrix.length=C+K-X,n.spotLightMap.length=K,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=j,ee.directionalLength=_,ee.pointLength=S,ee.spotLength=A,ee.rectAreaLength=y,ee.hemiLength=p,ee.numDirectionalShadows=k,ee.numPointShadows=F,ee.numSpotShadows=C,ee.numSpotMaps=K,ee.numLightProbes=j,n.version=FS++)}function l(h,u){let v=0,x=0,_=0,S=0,A=0,y=u.matrixWorldInverse;for(let p=0,k=h.length;p<k;p++){let F=h[p];if(F.isDirectionalLight){let C=n.directional[v];C.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(y),v++}else if(F.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(F.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(y),_++}else if(F.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(F.matrixWorld),C.position.applyMatrix4(y),a.identity(),s.copy(F.matrixWorld),s.premultiply(y),a.extractRotation(s),C.halfWidth.set(F.width*.5,0,0),C.halfHeight.set(0,F.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(F.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(F.matrixWorld),C.position.applyMatrix4(y),x++}else if(F.isHemisphereLight){let C=n.hemi[A];C.direction.setFromMatrixPosition(F.matrixWorld),C.direction.transformDirection(y),A++}}}return{setup:o,setupView:l,state:n}}function kv(i){let e=new BS(i),t=[],n=[];function r(u){h.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function NS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new kv(i),e.set(r,[o])):s>=a.length?(o=new kv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;function HS(i,e,t){let n=new Ju,r=new lt,s=new lt,a=new ni,o=new cf({depthPacking:j2}),l=new uf,h={},u=t.maxTextureSize,v={[Ns]:tr,[tr]:Ns,[gi]:gi},x=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:kS,fragmentShader:OS}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let S=new On;S.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Rn(S,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rm;let p=this.type;this.render=function(X,j,ee){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||X.length===0)return;let z=i.getRenderTarget(),I=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),we=i.state;we.setBlending(oa),we.buffers.color.setClear(1,1,1,1),we.buffers.depth.setTest(!0),we.setScissorTest(!1);let he=p!==wa&&this.type===wa,Me=p===wa&&this.type!==wa;for(let q=0,Se=X.length;q<Se;q++){let He=X[q],_e=He.shadow;if(_e===void 0){console.warn("THREE.WebGLShadowMap:",He,"has no shadow.");continue}if(_e.autoUpdate===!1&&_e.needsUpdate===!1)continue;r.copy(_e.mapSize);let et=_e.getFrameExtents();if(r.multiply(et),s.copy(_e.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,_e.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,_e.mapSize.y=s.y)),_e.map===null||he===!0||Me===!0){let Be=this.type!==wa?{minFilter:Vr,magFilter:Vr}:{};_e.map!==null&&_e.map.dispose(),_e.map=new Ji(r.x,r.y,Be),_e.map.texture.name=He.name+".shadowMap",_e.camera.updateProjectionMatrix()}i.setRenderTarget(_e.map),i.clear();let ut=_e.getViewportCount();for(let Be=0;Be<ut;Be++){let oe=_e.getViewport(Be);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),we.viewport(a),_e.updateMatrices(He,Be),n=_e.getFrustum(),C(j,ee,_e.camera,He,this.type)}_e.isPointLightShadow!==!0&&this.type===wa&&k(_e,ee),_e.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(z,I,Z)};function k(X,j){let ee=e.update(A);x.defines.VSM_SAMPLES!==X.blurSamples&&(x.defines.VSM_SAMPLES=X.blurSamples,_.defines.VSM_SAMPLES=X.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new Ji(r.x,r.y)),x.uniforms.shadow_pass.value=X.map.texture,x.uniforms.resolution.value=X.mapSize,x.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(j,null,ee,x,A,null),_.uniforms.shadow_pass.value=X.mapPass.texture,_.uniforms.resolution.value=X.mapSize,_.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(j,null,ee,_,A,null)}function F(X,j,ee,z){let I=null,Z=ee.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(Z!==void 0)I=Z;else if(I=ee.isPointLight===!0?l:o,i.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0){let we=I.uuid,he=j.uuid,Me=h[we];Me===void 0&&(Me={},h[we]=Me);let q=Me[he];q===void 0&&(q=I.clone(),Me[he]=q,j.addEventListener("dispose",K)),I=q}if(I.visible=j.visible,I.wireframe=j.wireframe,z===wa?I.side=j.shadowSide!==null?j.shadowSide:j.side:I.side=j.shadowSide!==null?j.shadowSide:v[j.side],I.alphaMap=j.alphaMap,I.alphaTest=j.alphaTest,I.map=j.map,I.clipShadows=j.clipShadows,I.clippingPlanes=j.clippingPlanes,I.clipIntersection=j.clipIntersection,I.displacementMap=j.displacementMap,I.displacementScale=j.displacementScale,I.displacementBias=j.displacementBias,I.wireframeLinewidth=j.wireframeLinewidth,I.linewidth=j.linewidth,ee.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let we=i.properties.get(I);we.light=ee}return I}function C(X,j,ee,z,I){if(X.visible===!1)return;if(X.layers.test(j.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&I===wa)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,X.matrixWorld);let he=e.update(X),Me=X.material;if(Array.isArray(Me)){let q=he.groups;for(let Se=0,He=q.length;Se<He;Se++){let _e=q[Se],et=Me[_e.materialIndex];if(et&&et.visible){let ut=F(X,et,z,I);X.onBeforeShadow(i,X,j,ee,he,ut,_e),i.renderBufferDirect(ee,null,he,ut,X,_e),X.onAfterShadow(i,X,j,ee,he,ut,_e)}}}else if(Me.visible){let q=F(X,Me,z,I);X.onBeforeShadow(i,X,j,ee,he,q,null),i.renderBufferDirect(ee,null,he,q,X,null),X.onAfterShadow(i,X,j,ee,he,q,null)}}let we=X.children;for(let he=0,Me=we.length;he<Me;he++)C(we[he],j,ee,z,I)}function K(X){X.target.removeEventListener("dispose",K);for(let ee in h){let z=h[ee],I=X.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}var VS={[bf]:Mf,[Sf]:Tf,[Ef]:Af,[El]:wf,[Mf]:bf,[Tf]:Sf,[Af]:Ef,[wf]:El};function GS(i,e){function t(){let H=!1,je=new ni,le=null,Te=new ni(0,0,0,0);return{setMask:function(rt){le!==rt&&!H&&(i.colorMask(rt,rt,rt,rt),le=rt)},setLocked:function(rt){H=rt},setClear:function(rt,tt,ln,Xn,kn){kn===!0&&(rt*=Xn,tt*=Xn,ln*=Xn),je.set(rt,tt,ln,Xn),Te.equals(je)===!1&&(i.clearColor(rt,tt,ln,Xn),Te.copy(je))},reset:function(){H=!1,le=null,Te.set(-1,0,0,0)}}}function n(){let H=!1,je=!1,le=null,Te=null,rt=null;return{setReversed:function(tt){if(je!==tt){let ln=e.get("EXT_clip_control");je?ln.clipControlEXT(ln.LOWER_LEFT_EXT,ln.ZERO_TO_ONE_EXT):ln.clipControlEXT(ln.LOWER_LEFT_EXT,ln.NEGATIVE_ONE_TO_ONE_EXT);let Xn=rt;rt=null,this.setClear(Xn)}je=tt},getReversed:function(){return je},setTest:function(tt){tt?We(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(tt){le!==tt&&!H&&(i.depthMask(tt),le=tt)},setFunc:function(tt){if(je&&(tt=VS[tt]),Te!==tt){switch(tt){case bf:i.depthFunc(i.NEVER);break;case Mf:i.depthFunc(i.ALWAYS);break;case Sf:i.depthFunc(i.LESS);break;case El:i.depthFunc(i.LEQUAL);break;case Ef:i.depthFunc(i.EQUAL);break;case wf:i.depthFunc(i.GEQUAL);break;case Tf:i.depthFunc(i.GREATER);break;case Af:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=tt}},setLocked:function(tt){H=tt},setClear:function(tt){rt!==tt&&(je&&(tt=1-tt),i.clearDepth(tt),rt=tt)},reset:function(){H=!1,le=null,Te=null,rt=null,je=!1}}}function r(){let H=!1,je=null,le=null,Te=null,rt=null,tt=null,ln=null,Xn=null,kn=null;return{setTest:function(Sn){H||(Sn?We(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Sn){je!==Sn&&!H&&(i.stencilMask(Sn),je=Sn)},setFunc:function(Sn,En,Ii){(le!==Sn||Te!==En||rt!==Ii)&&(i.stencilFunc(Sn,En,Ii),le=Sn,Te=En,rt=Ii)},setOp:function(Sn,En,Ii){(tt!==Sn||ln!==En||Xn!==Ii)&&(i.stencilOp(Sn,En,Ii),tt=Sn,ln=En,Xn=Ii)},setLocked:function(Sn){H=Sn},setClear:function(Sn){kn!==Sn&&(i.clearStencil(Sn),kn=Sn)},reset:function(){H=!1,je=null,le=null,Te=null,rt=null,tt=null,ln=null,Xn=null,kn=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,h=new WeakMap,u={},v={},x=new WeakMap,_=[],S=null,A=!1,y=null,p=null,k=null,F=null,C=null,K=null,X=null,j=new Un(0,0,0),ee=0,z=!1,I=null,Z=null,we=null,he=null,Me=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Se=!1,He=0,_e=i.getParameter(i.VERSION);_e.indexOf("WebGL")!==-1?(He=parseFloat(/^WebGL (\d)/.exec(_e)[1]),Se=He>=1):_e.indexOf("OpenGL ES")!==-1&&(He=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),Se=He>=2);let et=null,ut={},Be=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),at=new ni().fromArray(Be),de=new ni().fromArray(oe);function Ce(H,je,le,Te){let rt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(H,tt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ln=0;ln<le;ln++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(je,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(je+ln,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return tt}let Je={};Je[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Je[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Je[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),We(i.DEPTH_TEST),a.setFunc(El),Qe(!1),Lt(Am),We(i.CULL_FACE),O(oa);function We(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Ft(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ht(H,je){return v[H]!==je?(i.bindFramebuffer(H,je),v[H]=je,H===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=je),H===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=je),!0):!1}function Yt(H,je){let le=_,Te=!1;if(H){le=x.get(je),le===void 0&&(le=[],x.set(je,le));let rt=H.textures;if(le.length!==rt.length||le[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,ln=rt.length;tt<ln;tt++)le[tt]=i.COLOR_ATTACHMENT0+tt;le.length=rt.length,Te=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Te=!0);Te&&i.drawBuffers(le)}function In(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let Ne={[Zo]:i.FUNC_ADD,[L2]:i.FUNC_SUBTRACT,[I2]:i.FUNC_REVERSE_SUBTRACT};Ne[D2]=i.MIN,Ne[z2]=i.MAX;let vt={[F2]:i.ZERO,[Aa]:i.ONE,[U2]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[V2]:i.SRC_ALPHA_SATURATE,[O2]:i.DST_COLOR,[N2]:i.DST_ALPHA,[B2]:i.ONE_MINUS_SRC_COLOR,[ks]:i.ONE_MINUS_SRC_ALPHA,[H2]:i.ONE_MINUS_DST_COLOR,[k2]:i.ONE_MINUS_DST_ALPHA,[G2]:i.CONSTANT_COLOR,[W2]:i.ONE_MINUS_CONSTANT_COLOR,[q2]:i.CONSTANT_ALPHA,[X2]:i.ONE_MINUS_CONSTANT_ALPHA};function O(H,je,le,Te,rt,tt,ln,Xn,kn,Sn){if(H===oa){A===!0&&(Ft(i.BLEND),A=!1);return}if(A===!1&&(We(i.BLEND),A=!0),H!==Ta){if(H!==y||Sn!==z){if((p!==Zo||C!==Zo)&&(i.blendEquation(i.FUNC_ADD),p=Zo,C=Zo),Sn)switch(H){case Sl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case Pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}k=null,F=null,K=null,X=null,j.set(0,0,0),ee=0,y=H,z=Sn}return}rt=rt||je,tt=tt||le,ln=ln||Te,(je!==p||rt!==C)&&(i.blendEquationSeparate(Ne[je],Ne[rt]),p=je,C=rt),(le!==k||Te!==F||tt!==K||ln!==X)&&(i.blendFuncSeparate(vt[le],vt[Te],vt[tt],vt[ln]),k=le,F=Te,K=tt,X=ln),(Xn.equals(j)===!1||kn!==ee)&&(i.blendColor(Xn.r,Xn.g,Xn.b,kn),j.copy(Xn),ee=kn),y=H,z=!1}function At(H,je){H.side===gi?Ft(i.CULL_FACE):We(i.CULL_FACE);let le=H.side===tr;je&&(le=!le),Qe(le),H.blending===Sl&&H.transparent===!1?O(oa):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let Te=H.stencilWrite;o.setTest(Te),Te&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?We(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function Lt(H){H!==C2?(We(i.CULL_FACE),H!==Z&&(H===Am?i.cullFace(i.BACK):H===P2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),Z=H}function ot(H){H!==we&&(Se&&i.lineWidth(H),we=H)}function xn(H,je,le){H?(We(i.POLYGON_OFFSET_FILL),(he!==je||Me!==le)&&(i.polygonOffset(je,le),he=je,Me=le)):Ft(i.POLYGON_OFFSET_FILL)}function St(H){H?We(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function B(H){H===void 0&&(H=i.TEXTURE0+q-1),et!==H&&(i.activeTexture(H),et=H)}function P(H,je,le){le===void 0&&(et===null?le=i.TEXTURE0+q-1:le=et);let Te=ut[le];Te===void 0&&(Te={type:void 0,texture:void 0},ut[le]=Te),(Te.type!==H||Te.texture!==je)&&(et!==le&&(i.activeTexture(le),et=le),i.bindTexture(H,je||Je[H]),Te.type=H,Te.texture=je)}function me(){let H=ut[et];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function De(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Cn(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function on(H){at.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),at.copy(H))}function Vt(H){de.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),de.copy(H))}function Gn(H,je){let le=h.get(je);le===void 0&&(le=new WeakMap,h.set(je,le));let Te=le.get(H);Te===void 0&&(Te=i.getUniformBlockIndex(je,H.name),le.set(H,Te))}function cn(H,je){let Te=h.get(je).get(H);l.get(je)!==Te&&(i.uniformBlockBinding(je,Te,H.__bindingPointIndex),l.set(je,Te))}function Kn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,ut={},v={},x=new WeakMap,_=[],S=null,A=!1,y=null,p=null,k=null,F=null,C=null,K=null,X=null,j=new Un(0,0,0),ee=0,z=!1,I=null,Z=null,we=null,he=null,Me=null,at.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:We,disable:Ft,bindFramebuffer:Ht,drawBuffers:Yt,useProgram:In,setBlending:O,setMaterial:At,setFlipSided:Qe,setCullFace:Lt,setLineWidth:ot,setPolygonOffset:xn,setScissorTest:St,activeTexture:B,bindTexture:P,unbindTexture:me,compressedTexImage2D:De,compressedTexImage3D:Ye,texImage2D:Nt,texImage3D:Jt,updateUBOMapping:Gn,uniformBlockBinding:cn,texStorage2D:Cn,texStorage3D:ft,texSubImage2D:Fe,texSubImage3D:Et,compressedTexSubImage2D:Rt,compressedTexSubImage3D:wt,scissor:on,viewport:Vt,reset:Kn}}function WS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,u=new WeakMap,v,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(B,P){return _?new OffscreenCanvas(B,P):Lc("canvas")}function A(B,P,me){let De=1,Ye=St(B);if((Ye.width>me||Ye.height>me)&&(De=me/Math.max(Ye.width,Ye.height)),De<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Fe=Math.floor(De*Ye.width),Et=Math.floor(De*Ye.height);v===void 0&&(v=S(Fe,Et));let Rt=P?S(Fe,Et):v;return Rt.width=Fe,Rt.height=Et,Rt.getContext("2d").drawImage(B,0,0,Fe,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ye.width+"x"+Ye.height+") to ("+Fe+"x"+Et+")."),Rt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ye.width+"x"+Ye.height+")."),B;return B}function y(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function k(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(B,P,me,De,Ye=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Fe=P;if(P===i.RED&&(me===i.FLOAT&&(Fe=i.R32F),me===i.HALF_FLOAT&&(Fe=i.R16F),me===i.UNSIGNED_BYTE&&(Fe=i.R8)),P===i.RED_INTEGER&&(me===i.UNSIGNED_BYTE&&(Fe=i.R8UI),me===i.UNSIGNED_SHORT&&(Fe=i.R16UI),me===i.UNSIGNED_INT&&(Fe=i.R32UI),me===i.BYTE&&(Fe=i.R8I),me===i.SHORT&&(Fe=i.R16I),me===i.INT&&(Fe=i.R32I)),P===i.RG&&(me===i.FLOAT&&(Fe=i.RG32F),me===i.HALF_FLOAT&&(Fe=i.RG16F),me===i.UNSIGNED_BYTE&&(Fe=i.RG8)),P===i.RG_INTEGER&&(me===i.UNSIGNED_BYTE&&(Fe=i.RG8UI),me===i.UNSIGNED_SHORT&&(Fe=i.RG16UI),me===i.UNSIGNED_INT&&(Fe=i.RG32UI),me===i.BYTE&&(Fe=i.RG8I),me===i.SHORT&&(Fe=i.RG16I),me===i.INT&&(Fe=i.RG32I)),P===i.RGB_INTEGER&&(me===i.UNSIGNED_BYTE&&(Fe=i.RGB8UI),me===i.UNSIGNED_SHORT&&(Fe=i.RGB16UI),me===i.UNSIGNED_INT&&(Fe=i.RGB32UI),me===i.BYTE&&(Fe=i.RGB8I),me===i.SHORT&&(Fe=i.RGB16I),me===i.INT&&(Fe=i.RGB32I)),P===i.RGBA_INTEGER&&(me===i.UNSIGNED_BYTE&&(Fe=i.RGBA8UI),me===i.UNSIGNED_SHORT&&(Fe=i.RGBA16UI),me===i.UNSIGNED_INT&&(Fe=i.RGBA32UI),me===i.BYTE&&(Fe=i.RGBA8I),me===i.SHORT&&(Fe=i.RGBA16I),me===i.INT&&(Fe=i.RGBA32I)),P===i.RGB&&me===i.UNSIGNED_INT_5_9_9_9_REV&&(Fe=i.RGB9_E5),P===i.RGBA){let Et=Ye?Gu:ti.getTransfer(De);me===i.FLOAT&&(Fe=i.RGBA32F),me===i.HALF_FLOAT&&(Fe=i.RGBA16F),me===i.UNSIGNED_BYTE&&(Fe=Et===mi?i.SRGB8_ALPHA8:i.RGBA8),me===i.UNSIGNED_SHORT_4_4_4_4&&(Fe=i.RGBA4),me===i.UNSIGNED_SHORT_5_5_5_1&&(Fe=i.RGB5_A1)}return(Fe===i.R16F||Fe===i.R32F||Fe===i.RG16F||Fe===i.RG32F||Fe===i.RGBA16F||Fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Fe}function C(B,P){let me;return B?P===null||P===el||P===Fl?me=i.DEPTH24_STENCIL8:P===Hs?me=i.DEPTH32F_STENCIL8:P===Gc&&(me=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===el||P===Fl?me=i.DEPTH_COMPONENT24:P===Hs?me=i.DEPTH_COMPONENT32F:P===Gc&&(me=i.DEPTH_COMPONENT16),me}function K(B,P){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==Vr&&B.minFilter!==Zi?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function X(B){let P=B.target;P.removeEventListener("dispose",X),ee(P),P.isVideoTexture&&u.delete(P)}function j(B){let P=B.target;P.removeEventListener("dispose",j),I(P)}function ee(B){let P=n.get(B);if(P.__webglInit===void 0)return;let me=B.source,De=x.get(me);if(De){let Ye=De[P.__cacheKey];Ye.usedTimes--,Ye.usedTimes===0&&z(B),Object.keys(De).length===0&&x.delete(me)}n.remove(B)}function z(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let me=B.source,De=x.get(me);delete De[P.__cacheKey],a.memory.textures--}function I(B){let P=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let De=0;De<6;De++){if(Array.isArray(P.__webglFramebuffer[De]))for(let Ye=0;Ye<P.__webglFramebuffer[De].length;Ye++)i.deleteFramebuffer(P.__webglFramebuffer[De][Ye]);else i.deleteFramebuffer(P.__webglFramebuffer[De]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[De])}else{if(Array.isArray(P.__webglFramebuffer))for(let De=0;De<P.__webglFramebuffer.length;De++)i.deleteFramebuffer(P.__webglFramebuffer[De]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let De=0;De<P.__webglColorRenderbuffer.length;De++)P.__webglColorRenderbuffer[De]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[De]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let me=B.textures;for(let De=0,Ye=me.length;De<Ye;De++){let Fe=n.get(me[De]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(me[De])}n.remove(B)}let Z=0;function we(){Z=0}function he(){let B=Z;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),Z+=1,B}function Me(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function q(B,P){let me=n.get(B);if(B.isVideoTexture&&ot(B),B.isRenderTargetTexture===!1&&B.version>0&&me.__version!==B.version){let De=B.image;if(De===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(De.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(me,B,P);return}}t.bindTexture(i.TEXTURE_2D,me.__webglTexture,i.TEXTURE0+P)}function Se(B,P){let me=n.get(B);if(B.version>0&&me.__version!==B.version){de(me,B,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,me.__webglTexture,i.TEXTURE0+P)}function He(B,P){let me=n.get(B);if(B.version>0&&me.__version!==B.version){de(me,B,P);return}t.bindTexture(i.TEXTURE_3D,me.__webglTexture,i.TEXTURE0+P)}function _e(B,P){let me=n.get(B);if(B.version>0&&me.__version!==B.version){Ce(me,B,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture,i.TEXTURE0+P)}let et={[$o]:i.REPEAT,[Xo]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},ut={[Vr]:i.NEAREST,[Y2]:i.NEAREST_MIPMAP_NEAREST,[m0]:i.NEAREST_MIPMAP_LINEAR,[Zi]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Be={[tv]:i.NEVER,[ov]:i.ALWAYS,[nv]:i.LESS,[Wm]:i.LEQUAL,[iv]:i.EQUAL,[av]:i.GEQUAL,[rv]:i.GREATER,[sv]:i.NOTEQUAL};function oe(B,P){if(P.type===Hs&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Zi||P.magFilter===Ff||P.magFilter===m0||P.magFilter===ms||P.minFilter===Zi||P.minFilter===Ff||P.minFilter===m0||P.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,et[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,et[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,et[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ut[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ut[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Be[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Vr||P.minFilter!==m0&&P.minFilter!==ms||P.type===Hs&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function at(B,P){let me=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",X));let De=P.source,Ye=x.get(De);Ye===void 0&&(Ye={},x.set(De,Ye));let Fe=Me(P);if(Fe!==B.__cacheKey){Ye[Fe]===void 0&&(Ye[Fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,me=!0),Ye[Fe].usedTimes++;let Et=Ye[B.__cacheKey];Et!==void 0&&(Ye[B.__cacheKey].usedTimes--,Et.usedTimes===0&&z(P)),B.__cacheKey=Fe,B.__webglTexture=Ye[Fe].texture}return me}function de(B,P,me){let De=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(De=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(De=i.TEXTURE_3D);let Ye=at(B,P),Fe=P.source;t.bindTexture(De,B.__webglTexture,i.TEXTURE0+me);let Et=n.get(Fe);if(Fe.version!==Et.__version||Ye===!0){t.activeTexture(i.TEXTURE0+me);let Rt=ti.getPrimaries(ti.workingColorSpace),wt=P.colorSpace===co?null:ti.getPrimaries(P.colorSpace),Cn=P.colorSpace===co||Rt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Cn);let ft=A(P.image,!1,r.maxTextureSize);ft=xn(P,ft);let Nt=s.convert(P.format,P.colorSpace),Jt=s.convert(P.type),on=F(P.internalFormat,Nt,Jt,P.colorSpace,P.isVideoTexture);oe(De,P);let Vt,Gn=P.mipmaps,cn=P.isVideoTexture!==!0,Kn=Et.__version===void 0||Ye===!0,H=Fe.dataReady,je=K(P,ft);if(P.isDepthTexture)on=C(P.format===wl,P.type),Kn&&(cn?t.texStorage2D(i.TEXTURE_2D,1,on,ft.width,ft.height):t.texImage2D(i.TEXTURE_2D,0,on,ft.width,ft.height,0,Nt,Jt,null));else if(P.isDataTexture)if(Gn.length>0){cn&&Kn&&t.texStorage2D(i.TEXTURE_2D,je,on,Gn[0].width,Gn[0].height);for(let le=0,Te=Gn.length;le<Te;le++)Vt=Gn[le],cn?H&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Vt.width,Vt.height,Nt,Jt,Vt.data):t.texImage2D(i.TEXTURE_2D,le,on,Vt.width,Vt.height,0,Nt,Jt,Vt.data);P.generateMipmaps=!1}else cn?(Kn&&t.texStorage2D(i.TEXTURE_2D,je,on,ft.width,ft.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Nt,Jt,ft.data)):t.texImage2D(i.TEXTURE_2D,0,on,ft.width,ft.height,0,Nt,Jt,ft.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){cn&&Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,on,Gn[0].width,Gn[0].height,ft.depth);for(let le=0,Te=Gn.length;le<Te;le++)if(Vt=Gn[le],P.format!==gs)if(Nt!==null)if(cn){if(H)if(P.layerUpdates.size>0){let rt=Jm(Vt.width,Vt.height,P.format,P.type);for(let tt of P.layerUpdates){let ln=Vt.data.subarray(tt*rt/Vt.data.BYTES_PER_ELEMENT,(tt+1)*rt/Vt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,tt,Vt.width,Vt.height,1,Nt,ln)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Vt.width,Vt.height,ft.depth,Nt,Vt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,on,Vt.width,Vt.height,ft.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else cn?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Vt.width,Vt.height,ft.depth,Nt,Jt,Vt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,on,Vt.width,Vt.height,ft.depth,0,Nt,Jt,Vt.data)}else{cn&&Kn&&t.texStorage2D(i.TEXTURE_2D,je,on,Gn[0].width,Gn[0].height);for(let le=0,Te=Gn.length;le<Te;le++)Vt=Gn[le],P.format!==gs?Nt!==null?cn?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Vt.width,Vt.height,Nt,Vt.data):t.compressedTexImage2D(i.TEXTURE_2D,le,on,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):cn?H&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Vt.width,Vt.height,Nt,Jt,Vt.data):t.texImage2D(i.TEXTURE_2D,le,on,Vt.width,Vt.height,0,Nt,Jt,Vt.data)}else if(P.isDataArrayTexture)if(cn){if(Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,on,ft.width,ft.height,ft.depth),H)if(P.layerUpdates.size>0){let le=Jm(ft.width,ft.height,P.format,P.type);for(let Te of P.layerUpdates){let rt=ft.data.subarray(Te*le/ft.data.BYTES_PER_ELEMENT,(Te+1)*le/ft.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,ft.width,ft.height,1,Nt,Jt,rt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Jt,ft.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,on,ft.width,ft.height,ft.depth,0,Nt,Jt,ft.data);else if(P.isData3DTexture)cn?(Kn&&t.texStorage3D(i.TEXTURE_3D,je,on,ft.width,ft.height,ft.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Jt,ft.data)):t.texImage3D(i.TEXTURE_3D,0,on,ft.width,ft.height,ft.depth,0,Nt,Jt,ft.data);else if(P.isFramebufferTexture){if(Kn)if(cn)t.texStorage2D(i.TEXTURE_2D,je,on,ft.width,ft.height);else{let le=ft.width,Te=ft.height;for(let rt=0;rt<je;rt++)t.texImage2D(i.TEXTURE_2D,rt,on,le,Te,0,Nt,Jt,null),le>>=1,Te>>=1}}else if(Gn.length>0){if(cn&&Kn){let le=St(Gn[0]);t.texStorage2D(i.TEXTURE_2D,je,on,le.width,le.height)}for(let le=0,Te=Gn.length;le<Te;le++)Vt=Gn[le],cn?H&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Nt,Jt,Vt):t.texImage2D(i.TEXTURE_2D,le,on,Nt,Jt,Vt);P.generateMipmaps=!1}else if(cn){if(Kn){let le=St(ft);t.texStorage2D(i.TEXTURE_2D,je,on,le.width,le.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Jt,ft)}else t.texImage2D(i.TEXTURE_2D,0,on,Nt,Jt,ft);y(P)&&p(De),Et.__version=Fe.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Ce(B,P,me){if(P.image.length!==6)return;let De=at(B,P),Ye=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+me);let Fe=n.get(Ye);if(Ye.version!==Fe.__version||De===!0){t.activeTexture(i.TEXTURE0+me);let Et=ti.getPrimaries(ti.workingColorSpace),Rt=P.colorSpace===co?null:ti.getPrimaries(P.colorSpace),wt=P.colorSpace===co||Et===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Cn=P.isCompressedTexture||P.image[0].isCompressedTexture,ft=P.image[0]&&P.image[0].isDataTexture,Nt=[];for(let Te=0;Te<6;Te++)!Cn&&!ft?Nt[Te]=A(P.image[Te],!0,r.maxCubemapSize):Nt[Te]=ft?P.image[Te].image:P.image[Te],Nt[Te]=xn(P,Nt[Te]);let Jt=Nt[0],on=s.convert(P.format,P.colorSpace),Vt=s.convert(P.type),Gn=F(P.internalFormat,on,Vt,P.colorSpace),cn=P.isVideoTexture!==!0,Kn=Fe.__version===void 0||De===!0,H=Ye.dataReady,je=K(P,Jt);oe(i.TEXTURE_CUBE_MAP,P);let le;if(Cn){cn&&Kn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Gn,Jt.width,Jt.height);for(let Te=0;Te<6;Te++){le=Nt[Te].mipmaps;for(let rt=0;rt<le.length;rt++){let tt=le[rt];P.format!==gs?on!==null?cn?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,tt.width,tt.height,on,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Gn,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):cn?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,tt.width,tt.height,on,Vt,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Gn,tt.width,tt.height,0,on,Vt,tt.data)}}}else{if(le=P.mipmaps,cn&&Kn){le.length>0&&je++;let Te=St(Nt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Gn,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ft){cn?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Nt[Te].width,Nt[Te].height,on,Vt,Nt[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Gn,Nt[Te].width,Nt[Te].height,0,on,Vt,Nt[Te].data);for(let rt=0;rt<le.length;rt++){let ln=le[rt].image[Te].image;cn?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,ln.width,ln.height,on,Vt,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Gn,ln.width,ln.height,0,on,Vt,ln.data)}}else{cn?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,on,Vt,Nt[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Gn,on,Vt,Nt[Te]);for(let rt=0;rt<le.length;rt++){let tt=le[rt];cn?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,on,Vt,tt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Gn,on,Vt,tt.image[Te])}}}y(P)&&p(i.TEXTURE_CUBE_MAP),Fe.__version=Ye.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Je(B,P,me,De,Ye,Fe){let Et=s.convert(me.format,me.colorSpace),Rt=s.convert(me.type),wt=F(me.internalFormat,Et,Rt,me.colorSpace),Cn=n.get(P),ft=n.get(me);if(ft.__renderTarget=P,!Cn.__hasExternalTextures){let Nt=Math.max(1,P.width>>Fe),Jt=Math.max(1,P.height>>Fe);Ye===i.TEXTURE_3D||Ye===i.TEXTURE_2D_ARRAY?t.texImage3D(Ye,Fe,wt,Nt,Jt,P.depth,0,Et,Rt,null):t.texImage2D(Ye,Fe,wt,Nt,Jt,0,Et,Rt,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Lt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,Ye,ft.__webglTexture,0,Qe(P)):(Ye===i.TEXTURE_2D||Ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,De,Ye,ft.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(B,P,me){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let De=P.depthTexture,Ye=De&&De.isDepthTexture?De.type:null,Fe=C(P.stencilBuffer,Ye),Et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=Qe(P);Lt(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Fe,P.width,P.height):me?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Fe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,B)}else{let De=P.textures;for(let Ye=0;Ye<De.length;Ye++){let Fe=De[Ye],Et=s.convert(Fe.format,Fe.colorSpace),Rt=s.convert(Fe.type),wt=F(Fe.internalFormat,Et,Rt,Fe.colorSpace),Cn=Qe(P);me&&Lt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Cn,wt,P.width,P.height):Lt(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Cn,wt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,wt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let De=n.get(P.depthTexture);De.__renderTarget=P,(!De.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);let Ye=De.__webglTexture,Fe=Qe(P);if(P.depthTexture.format===Ml)Lt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ye,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ye,0);else if(P.depthTexture.format===wl)Lt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ye,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ye,0);else throw new Error("Unknown depthTexture format")}function Ht(B){let P=n.get(B),me=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let De=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),De){let Ye=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,De.removeEventListener("dispose",Ye)};De.addEventListener("dispose",Ye),P.__depthDisposeCallback=Ye}P.__boundDepthTexture=De}if(B.depthTexture&&!P.__autoAllocateDepthBuffer){if(me)throw new Error("target.depthTexture not supported in Cube render targets");Ft(P.__webglFramebuffer,B)}else if(me){P.__webglDepthbuffer=[];for(let De=0;De<6;De++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[De]),P.__webglDepthbuffer[De]===void 0)P.__webglDepthbuffer[De]=i.createRenderbuffer(),We(P.__webglDepthbuffer[De],B,!1);else{let Ye=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=P.__webglDepthbuffer[De];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,Fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),We(P.__webglDepthbuffer,B,!1);else{let De=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,Ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(B,P,me){let De=n.get(B);P!==void 0&&Je(De.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),me!==void 0&&Ht(B)}function In(B){let P=B.texture,me=n.get(B),De=n.get(P);B.addEventListener("dispose",j);let Ye=B.textures,Fe=B.isWebGLCubeRenderTarget===!0,Et=Ye.length>1;if(Et||(De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture()),De.__version=P.version,a.memory.textures++),Fe){me.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(P.mipmaps&&P.mipmaps.length>0){me.__webglFramebuffer[Rt]=[];for(let wt=0;wt<P.mipmaps.length;wt++)me.__webglFramebuffer[Rt][wt]=i.createFramebuffer()}else me.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){me.__webglFramebuffer=[];for(let Rt=0;Rt<P.mipmaps.length;Rt++)me.__webglFramebuffer[Rt]=i.createFramebuffer()}else me.__webglFramebuffer=i.createFramebuffer();if(Et)for(let Rt=0,wt=Ye.length;Rt<wt;Rt++){let Cn=n.get(Ye[Rt]);Cn.__webglTexture===void 0&&(Cn.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Lt(B)===!1){me.__webglMultisampledFramebuffer=i.createFramebuffer(),me.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer);for(let Rt=0;Rt<Ye.length;Rt++){let wt=Ye[Rt];me.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,me.__webglColorRenderbuffer[Rt]);let Cn=s.convert(wt.format,wt.colorSpace),ft=s.convert(wt.type),Nt=F(wt.internalFormat,Cn,ft,wt.colorSpace,B.isXRRenderTarget===!0),Jt=Qe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Nt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,me.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(me.__webglDepthRenderbuffer=i.createRenderbuffer(),We(me.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,De.__webglTexture),oe(i.TEXTURE_CUBE_MAP,P);for(let Rt=0;Rt<6;Rt++)if(P.mipmaps&&P.mipmaps.length>0)for(let wt=0;wt<P.mipmaps.length;wt++)Je(me.__webglFramebuffer[Rt][wt],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,wt);else Je(me.__webglFramebuffer[Rt],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);y(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Et){for(let Rt=0,wt=Ye.length;Rt<wt;Rt++){let Cn=Ye[Rt],ft=n.get(Cn);t.bindTexture(i.TEXTURE_2D,ft.__webglTexture),oe(i.TEXTURE_2D,Cn),Je(me.__webglFramebuffer,B,Cn,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),y(Cn)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Rt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Rt,De.__webglTexture),oe(Rt,P),P.mipmaps&&P.mipmaps.length>0)for(let wt=0;wt<P.mipmaps.length;wt++)Je(me.__webglFramebuffer[wt],B,P,i.COLOR_ATTACHMENT0,Rt,wt);else Je(me.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,Rt,0);y(P)&&p(Rt),t.unbindTexture()}B.depthBuffer&&Ht(B)}function Ne(B){let P=B.textures;for(let me=0,De=P.length;me<De;me++){let Ye=P[me];if(y(Ye)){let Fe=k(B),Et=n.get(Ye).__webglTexture;t.bindTexture(Fe,Et),p(Fe),t.unbindTexture()}}}let vt=[],O=[];function At(B){if(B.samples>0){if(Lt(B)===!1){let P=B.textures,me=B.width,De=B.height,Ye=i.COLOR_BUFFER_BIT,Fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(B),Rt=P.length>1;if(Rt)for(let wt=0;wt<P.length;wt++)t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<P.length;wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Ye|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Ye|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Cn=n.get(P[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Cn,0)}i.blitFramebuffer(0,0,me,De,0,0,me,De,Ye,i.NEAREST),l===!0&&(vt.length=0,O.length=0,vt.push(i.COLOR_ATTACHMENT0+wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(vt.push(Fe),O.push(Fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let wt=0;wt<P.length;wt++){t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Cn=n.get(P[wt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Cn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Qe(B){return Math.min(r.maxSamples,B.samples)}function Lt(B){let P=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ot(B){let P=a.render.frame;u.get(B)!==P&&(u.set(B,P),B.update())}function xn(B,P){let me=B.colorSpace,De=B.format,Ye=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||me!==Tl&&me!==co&&(ti.getTransfer(me)===mi?(De!==gs||Ye!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",me)),P}function St(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=he,this.resetTextureUnits=we,this.setTexture2D=q,this.setTexture2DArray=Se,this.setTexture3D=He,this.setTextureCube=_e,this.rebindTextures=Yt,this.setupRenderTarget=In,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Lt}function qS(i,e){function t(n,r=co){let s,a=ti.getTransfer(r);if(n===Ra)return i.UNSIGNED_BYTE;if(n===Bf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Um)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zm)return i.BYTE;if(n===Fm)return i.SHORT;if(n===Gc)return i.UNSIGNED_SHORT;if(n===Uf)return i.INT;if(n===el)return i.UNSIGNED_INT;if(n===Hs)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===Bm)return i.ALPHA;if(n===Nm)return i.RGB;if(n===gs)return i.RGBA;if(n===km)return i.LUMINANCE;if(n===Om)return i.LUMINANCE_ALPHA;if(n===Ml)return i.DEPTH_COMPONENT;if(n===wl)return i.DEPTH_STENCIL;if(n===Hm)return i.RED;if(n===kf)return i.RED_INTEGER;if(n===Vm)return i.RG;if(n===Of)return i.RG_INTEGER;if(n===Hf)return i.RGBA_INTEGER;if(n===g0||n===v0||n===x0||n===y0)if(a===mi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===g0)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===v0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===x0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===y0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===g0)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===v0)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===x0)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===y0)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vf||n===Gf||n===Wf||n===qf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xf||n===Zf||n===$f)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xf||n===Zf)return a===mi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$f)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kf||n===Yf||n===Jf||n===jf||n===Qf||n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===ad||n===od||n===ld)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Kf)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yf)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jf)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jf)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qf)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ed)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===td)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===id)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ad)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===od)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ld)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_0||n===cd||n===ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_0)return a===mi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gm||n===hd||n===fd||n===dd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_0)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XS={type:"move"},M0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let A of e.hand.values()){let y=t.getJointPose(A,n),p=this._getHandJoint(h,A);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let u=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],x=u.position.distanceTo(v.position),_=.02,S=.005;h.inputState.pinching&&x>_+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&x<=_-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(XS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ar;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$S=`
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

}`,u1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Hi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:ZS,fragmentShader:$S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rn(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h1=class extends so{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,v=null,x=null,_=null,S=null,A=new u1,y=t.getContextAttributes(),p=null,k=null,F=[],C=[],K=new lt,X=null,j=new Hr;j.viewport=new ni;let ee=new Hr;ee.viewport=new ni;let z=[j,ee],I=new _f,Z=null,we=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ce=F[de];return Ce===void 0&&(Ce=new M0,F[de]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(de){let Ce=F[de];return Ce===void 0&&(Ce=new M0,F[de]=Ce),Ce.getGripSpace()},this.getHand=function(de){let Ce=F[de];return Ce===void 0&&(Ce=new M0,F[de]=Ce),Ce.getHandSpace()};function he(de){let Ce=C.indexOf(de.inputSource);if(Ce===-1)return;let Je=F[Ce];Je!==void 0&&(Je.update(de.inputSource,de.frame,h||a),Je.dispatchEvent({type:de.type,data:de.inputSource}))}function Me(){r.removeEventListener("select",he),r.removeEventListener("selectstart",he),r.removeEventListener("selectend",he),r.removeEventListener("squeeze",he),r.removeEventListener("squeezestart",he),r.removeEventListener("squeezeend",he),r.removeEventListener("end",Me),r.removeEventListener("inputsourceschange",q);for(let de=0;de<F.length;de++){let Ce=C[de];Ce!==null&&(C[de]=null,F[de].disconnect(Ce))}Z=null,we=null,A.reset(),e.setRenderTarget(p),_=null,x=null,v=null,r=null,k=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(K.width,K.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){s=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(de){h=de},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return v},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(de){if(r=de,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",he),r.addEventListener("selectstart",he),r.addEventListener("selectend",he),r.addEventListener("squeeze",he),r.addEventListener("squeezestart",he),r.addEventListener("squeezeend",he),r.addEventListener("end",Me),r.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(K),r.renderState.layers===void 0){let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),k=new Ji(_.framebufferWidth,_.framebufferHeight,{format:gs,type:Ra,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Ce=null,Je=null,We=null;y.depth&&(We=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?wl:Ml,Je=y.stencil?Fl:el);let Ft={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(Ft),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),k=new Ji(x.textureWidth,x.textureHeight,{format:gs,type:Ra,depthTexture:new e0(x.textureWidth,x.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function q(de){for(let Ce=0;Ce<de.removed.length;Ce++){let Je=de.removed[Ce],We=C.indexOf(Je);We>=0&&(C[We]=null,F[We].disconnect(Je))}for(let Ce=0;Ce<de.added.length;Ce++){let Je=de.added[Ce],We=C.indexOf(Je);if(We===-1){for(let Ht=0;Ht<F.length;Ht++)if(Ht>=C.length){C.push(Je),We=Ht;break}else if(C[Ht]===null){C[Ht]=Je,We=Ht;break}if(We===-1)break}let Ft=F[We];Ft&&Ft.connect(Je)}}let Se=new ne,He=new ne;function _e(de,Ce,Je){Se.setFromMatrixPosition(Ce.matrixWorld),He.setFromMatrixPosition(Je.matrixWorld);let We=Se.distanceTo(He),Ft=Ce.projectionMatrix.elements,Ht=Je.projectionMatrix.elements,Yt=Ft[14]/(Ft[10]-1),In=Ft[14]/(Ft[10]+1),Ne=(Ft[9]+1)/Ft[5],vt=(Ft[9]-1)/Ft[5],O=(Ft[8]-1)/Ft[0],At=(Ht[8]+1)/Ht[0],Qe=Yt*O,Lt=Yt*At,ot=We/(-O+At),xn=ot*-O;if(Ce.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(xn),de.translateZ(ot),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),Ft[10]===-1)de.projectionMatrix.copy(Ce.projectionMatrix),de.projectionMatrixInverse.copy(Ce.projectionMatrixInverse);else{let St=Yt+ot,B=In+ot,P=Qe-xn,me=Lt+(We-xn),De=Ne*In/B*St,Ye=vt*In/B*St;de.projectionMatrix.makePerspective(P,me,De,Ye,St,B),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function et(de,Ce){Ce===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ce.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(r===null)return;let Ce=de.near,Je=de.far;A.texture!==null&&(A.depthNear>0&&(Ce=A.depthNear),A.depthFar>0&&(Je=A.depthFar)),I.near=ee.near=j.near=Ce,I.far=ee.far=j.far=Je,(Z!==I.near||we!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),Z=I.near,we=I.far),j.layers.mask=de.layers.mask|2,ee.layers.mask=de.layers.mask|4,I.layers.mask=j.layers.mask|ee.layers.mask;let We=de.parent,Ft=I.cameras;et(I,We);for(let Ht=0;Ht<Ft.length;Ht++)et(Ft[Ht],We);Ft.length===2?_e(I,j,ee):I.projectionMatrix.copy(j.projectionMatrix),ut(de,I,We)};function ut(de,Ce,Je){Je===null?de.matrix.copy(Ce.matrixWorld):(de.matrix.copy(Je.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ce.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ce.projectionMatrix),de.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=$h*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(x===null&&_===null))return l},this.setFoveation=function(de){l=de,x!==null&&(x.fixedFoveation=de),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=de)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)};let Be=null;function oe(de,Ce){if(u=Ce.getViewerPose(h||a),S=Ce,u!==null){let Je=u.views;_!==null&&(e.setRenderTargetFramebuffer(k,_.framebuffer),e.setRenderTarget(k));let We=!1;Je.length!==I.cameras.length&&(I.cameras.length=0,We=!0);for(let Ht=0;Ht<Je.length;Ht++){let Yt=Je[Ht],In=null;if(_!==null)In=_.getViewport(Yt);else{let vt=v.getViewSubImage(x,Yt);In=vt.viewport,Ht===0&&(e.setRenderTargetTextures(k,vt.colorTexture,x.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(k))}let Ne=z[Ht];Ne===void 0&&(Ne=new Hr,Ne.layers.enable(Ht),Ne.viewport=new ni,z[Ht]=Ne),Ne.matrix.fromArray(Yt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Yt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(In.x,In.y,In.width,In.height),Ht===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),We===!0&&I.cameras.push(Ne)}let Ft=r.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Ht=v.getDepthInformation(Je[0]);Ht&&Ht.isValid&&Ht.texture&&A.init(e,Ht,r.renderState)}}for(let Je=0;Je<F.length;Je++){let We=C[Je],Ft=F[Je];We!==null&&Ft!==void 0&&Ft.update(We,Ce,h||a)}Be&&Be(de,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),S=null}let at=new Hv;at.setAnimationLoop(oe),this.setAnimationLoop=function(de){Be=de},this.dispose=function(){}}},kl=new Ts,KS=new li;function YS(i,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,Zm(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function r(y,p,k,F,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(y,p):p.isMeshToonMaterial?(s(y,p),v(y,p)):p.isMeshPhongMaterial?(s(y,p),u(y,p)):p.isMeshStandardMaterial?(s(y,p),x(y,p),p.isMeshPhysicalMaterial&&_(y,p,C)):p.isMeshMatcapMaterial?(s(y,p),S(y,p)):p.isMeshDepthMaterial?s(y,p):p.isMeshDistanceMaterial?(s(y,p),A(y,p)):p.isMeshNormalMaterial?s(y,p):p.isLineBasicMaterial?(a(y,p),p.isLineDashedMaterial&&o(y,p)):p.isPointsMaterial?l(y,p,k,F):p.isSpriteMaterial?h(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===tr&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===tr&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let k=e.get(p),F=k.envMap,C=k.envMapRotation;F&&(y.envMap.value=F,kl.copy(C),kl.x*=-1,kl.y*=-1,kl.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(kl.y*=-1,kl.z*=-1),y.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(kl)),y.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function a(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function o(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,k,F){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*k,y.scale.value=F*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function v(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function x(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function _(y,p,k){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tr&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=k.texture,y.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,p){p.matcap&&(y.matcap.value=p.matcap)}function A(y,p){let k=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(k.matrixWorld),y.nearDistance.value=k.shadow.camera.near,y.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function JS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(k,F){let C=F.program;n.uniformBlockBinding(k,C)}function h(k,F){let C=r[k.id];C===void 0&&(S(k),C=u(k),r[k.id]=C,k.addEventListener("dispose",y));let K=F.program;n.updateUBOMapping(k,K);let X=e.render.frame;s[k.id]!==X&&(x(k),s[k.id]=X)}function u(k){let F=v();k.__bindingPointIndex=F;let C=i.createBuffer(),K=k.__size,X=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,K,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,F,C),C}function v(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(k){let F=r[k.id],C=k.uniforms,K=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let X=0,j=C.length;X<j;X++){let ee=Array.isArray(C[X])?C[X]:[C[X]];for(let z=0,I=ee.length;z<I;z++){let Z=ee[z];if(_(Z,X,z,K)===!0){let we=Z.__offset,he=Array.isArray(Z.value)?Z.value:[Z.value],Me=0;for(let q=0;q<he.length;q++){let Se=he[q],He=A(Se);typeof Se=="number"||typeof Se=="boolean"?(Z.__data[0]=Se,i.bufferSubData(i.UNIFORM_BUFFER,we+Me,Z.__data)):Se.isMatrix3?(Z.__data[0]=Se.elements[0],Z.__data[1]=Se.elements[1],Z.__data[2]=Se.elements[2],Z.__data[3]=0,Z.__data[4]=Se.elements[3],Z.__data[5]=Se.elements[4],Z.__data[6]=Se.elements[5],Z.__data[7]=0,Z.__data[8]=Se.elements[6],Z.__data[9]=Se.elements[7],Z.__data[10]=Se.elements[8],Z.__data[11]=0):(Se.toArray(Z.__data,Me),Me+=He.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,we,Z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(k,F,C,K){let X=k.value,j=F+"_"+C;if(K[j]===void 0)return typeof X=="number"||typeof X=="boolean"?K[j]=X:K[j]=X.clone(),!0;{let ee=K[j];if(typeof X=="number"||typeof X=="boolean"){if(ee!==X)return K[j]=X,!0}else if(ee.equals(X)===!1)return ee.copy(X),!0}return!1}function S(k){let F=k.uniforms,C=0,K=16;for(let j=0,ee=F.length;j<ee;j++){let z=Array.isArray(F[j])?F[j]:[F[j]];for(let I=0,Z=z.length;I<Z;I++){let we=z[I],he=Array.isArray(we.value)?we.value:[we.value];for(let Me=0,q=he.length;Me<q;Me++){let Se=he[Me],He=A(Se),_e=C%K,et=_e%He.boundary,ut=_e+et;C+=et,ut!==0&&K-ut<He.storage&&(C+=K-ut),we.__data=new Float32Array(He.storage/Float32Array.BYTES_PER_ELEMENT),we.__offset=C,C+=He.storage}}}let X=C%K;return X>0&&(C+=K-X),k.__size=C,k.__cache={},this}function A(k){let F={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(F.boundary=4,F.storage=4):k.isVector2?(F.boundary=8,F.storage=8):k.isVector3||k.isColor?(F.boundary=16,F.storage=12):k.isVector4?(F.boundary=16,F.storage=16):k.isMatrix3?(F.boundary=48,F.storage=48):k.isMatrix4?(F.boundary=64,F.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),F}function y(k){let F=k.target;F.removeEventListener("dispose",y);let C=a.indexOf(F.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(r[F.id]),delete r[F.id],delete s[F.id]}function p(){for(let k in r)i.deleteBuffer(r[k]);a=[],r={},s={}}return{bind:l,update:h,dispose:p}}var xd=class{constructor(e={}){let{canvas:t=lv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=new Uint32Array(4),A=new Int32Array(4),y=null,p=null,k=[],F=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ti,this.toneMapping=la,this.toneMappingExposure=1;let C=this,K=!1,X=0,j=0,ee=null,z=-1,I=null,Z=new ni,we=new ni,he=null,Me=new Un(0),q=0,Se=t.width,He=t.height,_e=1,et=null,ut=null,Be=new ni(0,0,Se,He),oe=new ni(0,0,Se,He),at=!1,de=new Ju,Ce=!1,Je=!1,We=new li,Ft=new li,Ht=new ne,Yt=new ni,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function vt(){return ee===null?_e:1}let O=n;function At(D,ce){return t.getContext(D,ce)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",tt,!1),O===null){let ce="webgl2";if(O=At(ce,D),O===null)throw At(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Qe,Lt,ot,xn,St,B,P,me,De,Ye,Fe,Et,Rt,wt,Cn,ft,Nt,Jt,on,Vt,Gn,cn,Kn,H;function je(){Qe=new pM(O),Qe.init(),cn=new qS(O,Qe),Lt=new lM(O,Qe,e,cn),ot=new GS(O,Qe),Lt.reverseDepthBuffer&&x&&ot.buffers.depth.setReversed(!0),xn=new vM(O),St=new PS,B=new WS(O,Qe,ot,St,Lt,cn,xn),P=new uM(C),me=new dM(C),De=new E_(O),Kn=new aM(O,De),Ye=new mM(O,De,xn,Kn),Fe=new yM(O,Ye,De,xn),on=new xM(O,Lt,B),ft=new cM(St),Et=new CS(C,P,me,Qe,Lt,Kn,ft),Rt=new YS(C,St),wt=new IS,Cn=new NS(Qe),Jt=new sM(C,P,me,ot,Fe,_,l),Nt=new HS(C,Fe,Lt),H=new JS(O,xn,Lt,ot),Vt=new oM(O,Qe,xn),Gn=new gM(O,Qe,xn),xn.programs=Et.programs,C.capabilities=Lt,C.extensions=Qe,C.properties=St,C.renderLists=wt,C.shadowMap=Nt,C.state=ot,C.info=xn}je();let le=new h1(C,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Qe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Qe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(D){D!==void 0&&(_e=D,this.setSize(Se,He,!1))},this.getSize=function(D){return D.set(Se,He)},this.setSize=function(D,ce,Ae=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Se=D,He=ce,t.width=Math.floor(D*_e),t.height=Math.floor(ce*_e),Ae===!0&&(t.style.width=D+"px",t.style.height=ce+"px"),this.setViewport(0,0,D,ce)},this.getDrawingBufferSize=function(D){return D.set(Se*_e,He*_e).floor()},this.setDrawingBufferSize=function(D,ce,Ae){Se=D,He=ce,_e=Ae,t.width=Math.floor(D*Ae),t.height=Math.floor(ce*Ae),this.setViewport(0,0,D,ce)},this.getCurrentViewport=function(D){return D.copy(Z)},this.getViewport=function(D){return D.copy(Be)},this.setViewport=function(D,ce,Ae,Le){D.isVector4?Be.set(D.x,D.y,D.z,D.w):Be.set(D,ce,Ae,Le),ot.viewport(Z.copy(Be).multiplyScalar(_e).round())},this.getScissor=function(D){return D.copy(oe)},this.setScissor=function(D,ce,Ae,Le){D.isVector4?oe.set(D.x,D.y,D.z,D.w):oe.set(D,ce,Ae,Le),ot.scissor(we.copy(oe).multiplyScalar(_e).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(D){ot.setScissorTest(at=D)},this.setOpaqueSort=function(D){et=D},this.setTransparentSort=function(D){ut=D},this.getClearColor=function(D){return D.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(D=!0,ce=!0,Ae=!0){let Le=0;if(D){let pe=!1;if(ee!==null){let Ve=ee.texture.format;pe=Ve===Hf||Ve===Of||Ve===kf}if(pe){let Ve=ee.texture.type,It=Ve===Ra||Ve===el||Ve===Gc||Ve===Fl||Ve===Bf||Ve===Nf,qt=Jt.getClearColor(),Kt=Jt.getClearAlpha(),jt=qt.r,vn=qt.g,ue=qt.b;It?(S[0]=jt,S[1]=vn,S[2]=ue,S[3]=Kt,O.clearBufferuiv(O.COLOR,0,S)):(A[0]=jt,A[1]=vn,A[2]=ue,A[3]=Kt,O.clearBufferiv(O.COLOR,0,A))}else Le|=O.COLOR_BUFFER_BIT}ce&&(Le|=O.DEPTH_BUFFER_BIT),Ae&&(Le|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",tt,!1),Jt.dispose(),wt.dispose(),Cn.dispose(),St.dispose(),P.dispose(),me.dispose(),Fe.dispose(),Kn.dispose(),H.dispose(),Et.dispose(),le.dispose(),le.removeEventListener("sessionstart",Er),le.removeEventListener("sessionend",hr),Ci.stop()};function Te(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),K=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),K=!1;let D=xn.autoReset,ce=Nt.enabled,Ae=Nt.autoUpdate,Le=Nt.needsUpdate,pe=Nt.type;je(),xn.autoReset=D,Nt.enabled=ce,Nt.autoUpdate=Ae,Nt.needsUpdate=Le,Nt.type=pe}function tt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ln(D){let ce=D.target;ce.removeEventListener("dispose",ln),Xn(ce)}function Xn(D){kn(D),St.remove(D)}function kn(D){let ce=St.get(D).programs;ce!==void 0&&(ce.forEach(function(Ae){Et.releaseProgram(Ae)}),D.isShaderMaterial&&Et.releaseShaderCache(D))}this.renderBufferDirect=function(D,ce,Ae,Le,pe,Ve){ce===null&&(ce=In);let It=pe.isMesh&&pe.matrixWorld.determinant()<0,qt=zs(D,ce,Ae,Le,pe);ot.setMaterial(Le,It);let Kt=Ae.index,jt=1;if(Le.wireframe===!0){if(Kt=Ye.getWireframeAttribute(Ae),Kt===void 0)return;jt=2}let vn=Ae.drawRange,ue=Ae.attributes.position,ie=vn.start*jt,Ge=(vn.start+vn.count)*jt;Ve!==null&&(ie=Math.max(ie,Ve.start*jt),Ge=Math.min(Ge,(Ve.start+Ve.count)*jt)),Kt!==null?(ie=Math.max(ie,0),Ge=Math.min(Ge,Kt.count)):ue!=null&&(ie=Math.max(ie,0),Ge=Math.min(Ge,ue.count));let Ze=Ge-ie;if(Ze<0||Ze===1/0)return;Kn.setup(pe,Le,qt,Ae,Kt);let Re,xt=Vt;if(Kt!==null&&(Re=De.get(Kt),xt=Gn,xt.setIndex(Re)),pe.isMesh)Le.wireframe===!0?(ot.setLineWidth(Le.wireframeLinewidth*vt()),xt.setMode(O.LINES)):xt.setMode(O.TRIANGLES);else if(pe.isLine){let ht=Le.linewidth;ht===void 0&&(ht=1),ot.setLineWidth(ht*vt()),pe.isLineSegments?xt.setMode(O.LINES):pe.isLineLoop?xt.setMode(O.LINE_LOOP):xt.setMode(O.LINE_STRIP)}else pe.isPoints?xt.setMode(O.POINTS):pe.isSprite&&xt.setMode(O.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)xt.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))xt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let ht=pe._multiDrawStarts,Qt=pe._multiDrawCounts,kt=pe._multiDrawCount,Yn=Kt?De.get(Kt).bytesPerElement:1,vi=St.get(Le).currentProgram.getUniforms();for(let ei=0;ei<kt;ei++)vi.setValue(O,"_gl_DrawID",ei),xt.render(ht[ei]/Yn,Qt[ei])}else if(pe.isInstancedMesh)xt.renderInstances(ie,Ze,pe.count);else if(Ae.isInstancedBufferGeometry){let ht=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,Qt=Math.min(Ae.instanceCount,ht);xt.renderInstances(ie,Ze,Qt)}else xt.render(ie,Ze)};function Sn(D,ce,Ae){D.transparent===!0&&D.side===gi&&D.forceSinglePass===!1?(D.side=tr,D.needsUpdate=!0,nr(D,ce,Ae),D.side=Ns,D.needsUpdate=!0,nr(D,ce,Ae),D.side=gi):nr(D,ce,Ae)}this.compile=function(D,ce,Ae=null){Ae===null&&(Ae=D),p=Cn.get(Ae),p.init(ce),F.push(p),Ae.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(p.pushLight(pe),pe.castShadow&&p.pushShadow(pe))}),D!==Ae&&D.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(p.pushLight(pe),pe.castShadow&&p.pushShadow(pe))}),p.setupLights();let Le=new Set;return D.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ve=pe.material;if(Ve)if(Array.isArray(Ve))for(let It=0;It<Ve.length;It++){let qt=Ve[It];Sn(qt,Ae,pe),Le.add(qt)}else Sn(Ve,Ae,pe),Le.add(Ve)}),F.pop(),p=null,Le},this.compileAsync=function(D,ce,Ae=null){let Le=this.compile(D,ce,Ae);return new Promise(pe=>{function Ve(){if(Le.forEach(function(It){St.get(It).currentProgram.isReady()&&Le.delete(It)}),Le.size===0){pe(D);return}setTimeout(Ve,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let En=null;function Ii(D){En&&En(D)}function Er(){Ci.stop()}function hr(){Ci.start()}let Ci=new Hv;Ci.setAnimationLoop(Ii),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(D){En=D,le.setAnimationLoop(D),D===null?Ci.stop():Ci.start()},le.addEventListener("sessionstart",Er),le.addEventListener("sessionend",hr),this.render=function(D,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ce),ce=le.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,ce,ee),p=Cn.get(D,F.length),p.init(ce),F.push(p),Ft.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),de.setFromProjectionMatrix(Ft),Je=this.localClippingEnabled,Ce=ft.init(this.clippingPlanes,Je),y=wt.get(D,k.length),y.init(),k.push(y),le.enabled===!0&&le.isPresenting===!0){let Ve=C.xr.getDepthSensingMesh();Ve!==null&&wr(Ve,ce,-1/0,C.sortObjects)}wr(D,ce,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(et,ut),Ne=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ne&&Jt.addToRenderList(y,D),this.info.render.frame++,Ce===!0&&ft.beginShadows();let Ae=p.state.shadowsArray;Nt.render(Ae,D,ce),Ce===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let Le=y.opaque,pe=y.transmissive;if(p.setupLights(),ce.isArrayCamera){let Ve=ce.cameras;if(pe.length>0)for(let It=0,qt=Ve.length;It<qt;It++){let Kt=Ve[It];fa(Le,pe,D,Kt)}Ne&&Jt.render(D);for(let It=0,qt=Ve.length;It<qt;It++){let Kt=Ve[It];ha(y,D,Kt,Kt.viewport)}}else pe.length>0&&fa(Le,pe,D,ce),Ne&&Jt.render(D),ha(y,D,ce);ee!==null&&(B.updateMultisampleRenderTarget(ee),B.updateRenderTargetMipmap(ee)),D.isScene===!0&&D.onAfterRender(C,D,ce),Kn.resetDefaultState(),z=-1,I=null,F.pop(),F.length>0?(p=F[F.length-1],Ce===!0&&ft.setGlobalState(C.clippingPlanes,p.state.camera)):p=null,k.pop(),k.length>0?y=k[k.length-1]:y=null};function wr(D,ce,Ae,Le){if(D.visible===!1)return;if(D.layers.test(ce.layers)){if(D.isGroup)Ae=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ce);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||de.intersectsSprite(D)){Le&&Yt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ft);let It=Fe.update(D),qt=D.material;qt.visible&&y.push(D,It,qt,Ae,Yt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||de.intersectsObject(D))){let It=Fe.update(D),qt=D.material;if(Le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Yt.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Yt.copy(It.boundingSphere.center)),Yt.applyMatrix4(D.matrixWorld).applyMatrix4(Ft)),Array.isArray(qt)){let Kt=It.groups;for(let jt=0,vn=Kt.length;jt<vn;jt++){let ue=Kt[jt],ie=qt[ue.materialIndex];ie&&ie.visible&&y.push(D,It,ie,Ae,Yt.z,ue)}}else qt.visible&&y.push(D,It,qt,Ae,Yt.z,null)}}let Ve=D.children;for(let It=0,qt=Ve.length;It<qt;It++)wr(Ve[It],ce,Ae,Le)}function ha(D,ce,Ae,Le){let pe=D.opaque,Ve=D.transmissive,It=D.transparent;p.setupLightsView(Ae),Ce===!0&&ft.setGlobalState(C.clippingPlanes,Ae),Le&&ot.viewport(Z.copy(Le)),pe.length>0&&fr(pe,ce,Ae),Ve.length>0&&fr(Ve,ce,Ae),It.length>0&&fr(It,ce,Ae),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function fa(D,ce,Ae,Le){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Le.id]===void 0&&(p.state.transmissionRenderTarget[Le.id]=new Ji(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Mr:Ra,minFilter:ms,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ti.workingColorSpace}));let Ve=p.state.transmissionRenderTarget[Le.id],It=Le.viewport||Z;Ve.setSize(It.z,It.w);let qt=C.getRenderTarget();C.setRenderTarget(Ve),C.getClearColor(Me),q=C.getClearAlpha(),q<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&Jt.render(Ae);let Kt=C.toneMapping;C.toneMapping=la;let jt=Le.viewport;if(Le.viewport!==void 0&&(Le.viewport=void 0),p.setupLightsView(Le),Ce===!0&&ft.setGlobalState(C.clippingPlanes,Le),fr(D,Ae,Le),B.updateMultisampleRenderTarget(Ve),B.updateRenderTargetMipmap(Ve),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let vn=!1;for(let ue=0,ie=ce.length;ue<ie;ue++){let Ge=ce[ue],Ze=Ge.object,Re=Ge.geometry,xt=Ge.material,ht=Ge.group;if(xt.side===gi&&Ze.layers.test(Le.layers)){let Qt=xt.side;xt.side=tr,xt.needsUpdate=!0,mt(Ze,Ae,Le,Re,xt,ht),xt.side=Qt,xt.needsUpdate=!0,vn=!0}}vn===!0&&(B.updateMultisampleRenderTarget(Ve),B.updateRenderTargetMipmap(Ve))}C.setRenderTarget(qt),C.setClearColor(Me,q),jt!==void 0&&(Le.viewport=jt),C.toneMapping=Kt}function fr(D,ce,Ae){let Le=ce.isScene===!0?ce.overrideMaterial:null;for(let pe=0,Ve=D.length;pe<Ve;pe++){let It=D[pe],qt=It.object,Kt=It.geometry,jt=Le===null?It.material:Le,vn=It.group;qt.layers.test(Ae.layers)&&mt(qt,ce,Ae,Kt,jt,vn)}}function mt(D,ce,Ae,Le,pe,Ve){D.onBeforeRender(C,ce,Ae,Le,pe,Ve),D.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),pe.onBeforeRender(C,ce,Ae,Le,D,Ve),pe.transparent===!0&&pe.side===gi&&pe.forceSinglePass===!1?(pe.side=tr,pe.needsUpdate=!0,C.renderBufferDirect(Ae,ce,Le,pe,D,Ve),pe.side=Ns,pe.needsUpdate=!0,C.renderBufferDirect(Ae,ce,Le,pe,D,Ve),pe.side=gi):C.renderBufferDirect(Ae,ce,Le,pe,D,Ve),D.onAfterRender(C,ce,Ae,Le,pe,Ve)}function nr(D,ce,Ae){ce.isScene!==!0&&(ce=In);let Le=St.get(D),pe=p.state.lights,Ve=p.state.shadowsArray,It=pe.state.version,qt=Et.getParameters(D,pe.state,Ve,ce,Ae),Kt=Et.getProgramCacheKey(qt),jt=Le.programs;Le.environment=D.isMeshStandardMaterial?ce.environment:null,Le.fog=ce.fog,Le.envMap=(D.isMeshStandardMaterial?me:P).get(D.envMap||Le.environment),Le.envMapRotation=Le.environment!==null&&D.envMap===null?ce.environmentRotation:D.envMapRotation,jt===void 0&&(D.addEventListener("dispose",ln),jt=new Map,Le.programs=jt);let vn=jt.get(Kt);if(vn!==void 0){if(Le.currentProgram===vn&&Le.lightsStateVersion===It)return ir(D,qt),vn}else qt.uniforms=Et.getUniforms(D),D.onBeforeCompile(qt,C),vn=Et.acquireProgram(qt,Kt),jt.set(Kt,vn),Le.uniforms=qt.uniforms;let ue=Le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ue.clippingPlanes=ft.uniform),ir(D,qt),Le.needsLights=Ua(D),Le.lightsStateVersion=It,Le.needsLights&&(ue.ambientLightColor.value=pe.state.ambient,ue.lightProbe.value=pe.state.probe,ue.directionalLights.value=pe.state.directional,ue.directionalLightShadows.value=pe.state.directionalShadow,ue.spotLights.value=pe.state.spot,ue.spotLightShadows.value=pe.state.spotShadow,ue.rectAreaLights.value=pe.state.rectArea,ue.ltc_1.value=pe.state.rectAreaLTC1,ue.ltc_2.value=pe.state.rectAreaLTC2,ue.pointLights.value=pe.state.point,ue.pointLightShadows.value=pe.state.pointShadow,ue.hemisphereLights.value=pe.state.hemi,ue.directionalShadowMap.value=pe.state.directionalShadowMap,ue.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,ue.spotShadowMap.value=pe.state.spotShadowMap,ue.spotLightMatrix.value=pe.state.spotLightMatrix,ue.spotLightMap.value=pe.state.spotLightMap,ue.pointShadowMap.value=pe.state.pointShadowMap,ue.pointShadowMatrix.value=pe.state.pointShadowMatrix),Le.currentProgram=vn,Le.uniformsList=null,vn}function Zs(D){if(D.uniformsList===null){let ce=D.currentProgram.getUniforms();D.uniformsList=Zc.seqWithValue(ce.seq,D.uniforms)}return D.uniformsList}function ir(D,ce){let Ae=St.get(D);Ae.outputColorSpace=ce.outputColorSpace,Ae.batching=ce.batching,Ae.batchingColor=ce.batchingColor,Ae.instancing=ce.instancing,Ae.instancingColor=ce.instancingColor,Ae.instancingMorph=ce.instancingMorph,Ae.skinning=ce.skinning,Ae.morphTargets=ce.morphTargets,Ae.morphNormals=ce.morphNormals,Ae.morphColors=ce.morphColors,Ae.morphTargetsCount=ce.morphTargetsCount,Ae.numClippingPlanes=ce.numClippingPlanes,Ae.numIntersection=ce.numClipIntersection,Ae.vertexAlphas=ce.vertexAlphas,Ae.vertexTangents=ce.vertexTangents,Ae.toneMapping=ce.toneMapping}function zs(D,ce,Ae,Le,pe){ce.isScene!==!0&&(ce=In),B.resetTextureUnits();let Ve=ce.fog,It=Le.isMeshStandardMaterial?ce.environment:null,qt=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Tl,Kt=(Le.isMeshStandardMaterial?me:P).get(Le.envMap||It),jt=Le.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,vn=!!Ae.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),ue=!!Ae.morphAttributes.position,ie=!!Ae.morphAttributes.normal,Ge=!!Ae.morphAttributes.color,Ze=la;Le.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ze=C.toneMapping);let Re=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,xt=Re!==void 0?Re.length:0,ht=St.get(Le),Qt=p.state.lights;if(Ce===!0&&(Je===!0||D!==I)){let bi=D===I&&Le.id===z;ft.setState(Le,D,bi)}let kt=!1;Le.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Qt.state.version||ht.outputColorSpace!==qt||pe.isBatchedMesh&&ht.batching===!1||!pe.isBatchedMesh&&ht.batching===!0||pe.isBatchedMesh&&ht.batchingColor===!0&&pe.colorTexture===null||pe.isBatchedMesh&&ht.batchingColor===!1&&pe.colorTexture!==null||pe.isInstancedMesh&&ht.instancing===!1||!pe.isInstancedMesh&&ht.instancing===!0||pe.isSkinnedMesh&&ht.skinning===!1||!pe.isSkinnedMesh&&ht.skinning===!0||pe.isInstancedMesh&&ht.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&ht.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&ht.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&ht.instancingMorph===!1&&pe.morphTexture!==null||ht.envMap!==Kt||Le.fog===!0&&ht.fog!==Ve||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==ft.numPlanes||ht.numIntersection!==ft.numIntersection)||ht.vertexAlphas!==jt||ht.vertexTangents!==vn||ht.morphTargets!==ue||ht.morphNormals!==ie||ht.morphColors!==Ge||ht.toneMapping!==Ze||ht.morphTargetsCount!==xt)&&(kt=!0):(kt=!0,ht.__version=Le.version);let Yn=ht.currentProgram;kt===!0&&(Yn=nr(Le,ce,pe));let vi=!1,ei=!1,yi=!1,Bn=Yn.getUniforms(),Gi=ht.uniforms;if(ot.useProgram(Yn.program)&&(vi=!0,ei=!0,yi=!0),Le.id!==z&&(z=Le.id,ei=!0),vi||I!==D){ot.buffers.depth.getReversed()?(We.copy(D.projectionMatrix),uv(We),hv(We),Bn.setValue(O,"projectionMatrix",We)):Bn.setValue(O,"projectionMatrix",D.projectionMatrix),Bn.setValue(O,"viewMatrix",D.matrixWorldInverse);let xi=Bn.map.cameraPosition;xi!==void 0&&xi.setValue(O,Ht.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Bn.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&Bn.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),I!==D&&(I=D,ei=!0,yi=!0)}if(pe.isSkinnedMesh){Bn.setOptional(O,pe,"bindMatrix"),Bn.setOptional(O,pe,"bindMatrixInverse");let bi=pe.skeleton;bi&&(bi.boneTexture===null&&bi.computeBoneTexture(),Bn.setValue(O,"boneTexture",bi.boneTexture,B))}pe.isBatchedMesh&&(Bn.setOptional(O,pe,"batchingTexture"),Bn.setValue(O,"batchingTexture",pe._matricesTexture,B),Bn.setOptional(O,pe,"batchingIdTexture"),Bn.setValue(O,"batchingIdTexture",pe._indirectTexture,B),Bn.setOptional(O,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Bn.setValue(O,"batchingColorTexture",pe._colorsTexture,B));let $i=Ae.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&on.update(pe,Ae,Yn),(ei||ht.receiveShadow!==pe.receiveShadow)&&(ht.receiveShadow=pe.receiveShadow,Bn.setValue(O,"receiveShadow",pe.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(Gi.envMap.value=Kt,Gi.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&ce.environment!==null&&(Gi.envMapIntensity.value=ce.environmentIntensity),ei&&(Bn.setValue(O,"toneMappingExposure",C.toneMappingExposure),ht.needsLights&&go(Gi,yi),Ve&&Le.fog===!0&&Rt.refreshFogUniforms(Gi,Ve),Rt.refreshMaterialUniforms(Gi,Le,_e,He,p.state.transmissionRenderTarget[D.id]),Zc.upload(O,Zs(ht),Gi,B)),Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(Zc.upload(O,Zs(ht),Gi,B),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&Bn.setValue(O,"center",pe.center),Bn.setValue(O,"modelViewMatrix",pe.modelViewMatrix),Bn.setValue(O,"normalMatrix",pe.normalMatrix),Bn.setValue(O,"modelMatrix",pe.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let bi=Le.uniformsGroups;for(let xi=0,dr=bi.length;xi<dr;xi++){let ai=bi[xi];H.update(ai,Yn),H.bind(ai,Yn)}}return Yn}function go(D,ce){D.ambientLightColor.needsUpdate=ce,D.lightProbe.needsUpdate=ce,D.directionalLights.needsUpdate=ce,D.directionalLightShadows.needsUpdate=ce,D.pointLights.needsUpdate=ce,D.pointLightShadows.needsUpdate=ce,D.spotLights.needsUpdate=ce,D.spotLightShadows.needsUpdate=ce,D.rectAreaLights.needsUpdate=ce,D.hemisphereLights.needsUpdate=ce}function Ua(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(D,ce,Ae){St.get(D.texture).__webglTexture=ce,St.get(D.depthTexture).__webglTexture=Ae;let Le=St.get(D);Le.__hasExternalTextures=!0,Le.__autoAllocateDepthBuffer=Ae===void 0,Le.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ce){let Ae=St.get(D);Ae.__webglFramebuffer=ce,Ae.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(D,ce=0,Ae=0){ee=D,X=ce,j=Ae;let Le=!0,pe=null,Ve=!1,It=!1;if(D){let Kt=St.get(D);if(Kt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(O.FRAMEBUFFER,null),Le=!1;else if(Kt.__webglFramebuffer===void 0)B.setupRenderTarget(D);else if(Kt.__hasExternalTextures)B.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ue=D.depthTexture;if(Kt.__boundDepthTexture!==ue){if(ue!==null&&St.has(ue)&&(D.width!==ue.image.width||D.height!==ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(D)}}let jt=D.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);let vn=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(vn[ce])?pe=vn[ce][Ae]:pe=vn[ce],Ve=!0):D.samples>0&&B.useMultisampledRTT(D)===!1?pe=St.get(D).__webglMultisampledFramebuffer:Array.isArray(vn)?pe=vn[Ae]:pe=vn,Z.copy(D.viewport),we.copy(D.scissor),he=D.scissorTest}else Z.copy(Be).multiplyScalar(_e).floor(),we.copy(oe).multiplyScalar(_e).floor(),he=at;if(ot.bindFramebuffer(O.FRAMEBUFFER,pe)&&Le&&ot.drawBuffers(D,pe),ot.viewport(Z),ot.scissor(we),ot.setScissorTest(he),Ve){let Kt=St.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Kt.__webglTexture,Ae)}else if(It){let Kt=St.get(D.texture),jt=ce||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,Ae||0,jt)}z=-1},this.readRenderTargetPixels=function(D,ce,Ae,Le,pe,Ve,It){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(qt=qt[It]),qt){ot.bindFramebuffer(O.FRAMEBUFFER,qt);try{let Kt=D.texture,jt=Kt.format,vn=Kt.type;if(!Lt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(vn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=D.width-Le&&Ae>=0&&Ae<=D.height-pe&&O.readPixels(ce,Ae,Le,pe,cn.convert(jt),cn.convert(vn),Ve)}finally{let Kt=ee!==null?St.get(ee).__webglFramebuffer:null;ot.bindFramebuffer(O.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,ce,Ae,Le,pe,Ve,It){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(qt=qt[It]),qt){let Kt=D.texture,jt=Kt.format,vn=Kt.type;if(!Lt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(vn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=D.width-Le&&Ae>=0&&Ae<=D.height-pe){ot.bindFramebuffer(O.FRAMEBUFFER,qt);let ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.bufferData(O.PIXEL_PACK_BUFFER,Ve.byteLength,O.STREAM_READ),O.readPixels(ce,Ae,Le,pe,cn.convert(jt),cn.convert(vn),0);let ie=ee!==null?St.get(ee).__webglFramebuffer:null;ot.bindFramebuffer(O.FRAMEBUFFER,ie);let Ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await cv(O,Ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ve),O.deleteBuffer(ue),O.deleteSync(Ge),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ce=null,Ae=0){D.isTexture!==!0&&(Ul("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,D=arguments[1]);let Le=Math.pow(2,-Ae),pe=Math.floor(D.image.width*Le),Ve=Math.floor(D.image.height*Le),It=ce!==null?ce.x:0,qt=ce!==null?ce.y:0;B.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,Ae,0,0,It,qt,pe,Ve),ot.unbindTexture()};let Ba=O.createFramebuffer(),vo=O.createFramebuffer();this.copyTextureToTexture=function(D,ce,Ae=null,Le=null,pe=0,Ve=null){D.isTexture!==!0&&(Ul("WebGLRenderer: copyTextureToTexture function signature has changed."),Le=arguments[0]||null,D=arguments[1],ce=arguments[2],Ve=arguments[3]||0,Ae=null),Ve===null&&(pe!==0?(Ul("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=pe,pe=0):Ve=0);let It,qt,Kt,jt,vn,ue,ie,Ge,Ze,Re=D.isCompressedTexture?D.mipmaps[Ve]:D.image;if(Ae!==null)It=Ae.max.x-Ae.min.x,qt=Ae.max.y-Ae.min.y,Kt=Ae.isBox3?Ae.max.z-Ae.min.z:1,jt=Ae.min.x,vn=Ae.min.y,ue=Ae.isBox3?Ae.min.z:0;else{let $i=Math.pow(2,-pe);It=Math.floor(Re.width*$i),qt=Math.floor(Re.height*$i),D.isDataArrayTexture?Kt=Re.depth:D.isData3DTexture?Kt=Math.floor(Re.depth*$i):Kt=1,jt=0,vn=0,ue=0}Le!==null?(ie=Le.x,Ge=Le.y,Ze=Le.z):(ie=0,Ge=0,Ze=0);let xt=cn.convert(ce.format),ht=cn.convert(ce.type),Qt;ce.isData3DTexture?(B.setTexture3D(ce,0),Qt=O.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(B.setTexture2DArray(ce,0),Qt=O.TEXTURE_2D_ARRAY):(B.setTexture2D(ce,0),Qt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,ce.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,ce.unpackAlignment);let kt=O.getParameter(O.UNPACK_ROW_LENGTH),Yn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),vi=O.getParameter(O.UNPACK_SKIP_PIXELS),ei=O.getParameter(O.UNPACK_SKIP_ROWS),yi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,vn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ue);let Bn=D.isDataArrayTexture||D.isData3DTexture,Gi=ce.isDataArrayTexture||ce.isData3DTexture;if(D.isDepthTexture){let $i=St.get(D),bi=St.get(ce),xi=St.get($i.__renderTarget),dr=St.get(bi.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,xi.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let ai=0;ai<Kt;ai++)Bn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(D).__webglTexture,pe,ue+ai),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(ce).__webglTexture,Ve,Ze+ai)),O.blitFramebuffer(jt,vn,It,qt,ie,Ge,It,qt,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(pe!==0||D.isRenderTargetTexture||St.has(D)){let $i=St.get(D),bi=St.get(ce);ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ba),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,vo);for(let xi=0;xi<Kt;xi++)Bn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$i.__webglTexture,pe,ue+xi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$i.__webglTexture,pe),Gi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bi.__webglTexture,Ve,Ze+xi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bi.__webglTexture,Ve),pe!==0?O.blitFramebuffer(jt,vn,It,qt,ie,Ge,It,qt,O.COLOR_BUFFER_BIT,O.NEAREST):Gi?O.copyTexSubImage3D(Qt,Ve,ie,Ge,Ze+xi,jt,vn,It,qt):O.copyTexSubImage2D(Qt,Ve,ie,Ge,jt,vn,It,qt);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gi?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Qt,Ve,ie,Ge,Ze,It,qt,Kt,xt,ht,Re.data):ce.isCompressedArrayTexture?O.compressedTexSubImage3D(Qt,Ve,ie,Ge,Ze,It,qt,Kt,xt,Re.data):O.texSubImage3D(Qt,Ve,ie,Ge,Ze,It,qt,Kt,xt,ht,Re):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ve,ie,Ge,It,qt,xt,ht,Re.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ve,ie,Ge,Re.width,Re.height,xt,Re.data):O.texSubImage2D(O.TEXTURE_2D,Ve,ie,Ge,It,qt,xt,ht,Re);O.pixelStorei(O.UNPACK_ROW_LENGTH,kt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Yn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vi),O.pixelStorei(O.UNPACK_SKIP_ROWS,ei),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yi),Ve===0&&ce.generateMipmaps&&O.generateMipmap(Qt),ot.unbindTexture()},this.copyTextureToTexture3D=function(D,ce,Ae=null,Le=null,pe=0){return D.isTexture!==!0&&(Ul("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ae=arguments[0]||null,Le=arguments[1]||null,D=arguments[2],ce=arguments[3],pe=arguments[4]||0),Ul('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ce,Ae,Le,pe)},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&B.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?B.setTextureCube(D,0):D.isData3DTexture?B.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?B.setTexture2DArray(D,0):B.setTexture2D(D,0),ot.unbindTexture()},this.resetState=function(){X=0,j=0,ee=null,ot.reset(),Kn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=ti._getUnpackColorSpace()}};var _d={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jS=new Hc(-1,1,1,-1,0,1),d1=class extends On{constructor(){super(),this.setAttribute("position",new ci([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ci([0,2,0,0,2,0],2))}},QS=new d1,Pa=class{constructor(e){this._mesh=new Rn(QS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kc=class extends Cs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=uo.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var E0=class extends Cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},bd=class extends Cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Md=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new lt);this._width=n.width,this._height=n.height,t=new Ji(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kc(_d),this.copyPass.material.blending=oa,this.clock=new Il}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}E0!==void 0&&(a instanceof E0?n=!0:a instanceof bd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sd=class extends Cs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Un}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Xv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Un(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yc=class i extends Cs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new Un(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ji(s,a,{type:Mr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new Ji(s,a,{type:Mr});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let _=new Ji(s,a,{type:Mr});_.texture.name="UnrealBloomPass.v"+v,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),s=Math.round(s/2),a=Math.round(a/2)}let o=Xv;this.highPassUniforms=uo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new lt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=_d;this.copyUniforms=uo.clone(u.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Un,this.oldClearAlpha=1,this.basic=new Jo,this.fsQuad=new Pa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Yc.BlurDirectionX=new lt(1,0);Yc.BlurDirectionY=new lt(0,1);var Zv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ed=class extends Cs{constructor(){super();let e=Zv;this.uniforms=uo.clone(e.uniforms),this.material=new u0({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ti.getTransfer(this._outputColorSpace)===mi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===If?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Sr={name:"Middendorf",ort:"M\xFCnster",pfad:"middendorf-c",spektrum:{"0":["#e30613",.5]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Handwerk</em> hei\xDFt.","Die <em>Treppe</em> gro\xDF ins Bild.","Das <em>Holz</em> fast f\xFChlen k\xF6nnen.","Alle <em>Treppenarten</em> klar sortiert.","Selbst etwas <em>ausprobieren</em>.","<em>T\xFCren</em>, die sich \xF6ffnen.","Die <em>Ausstellung</em> schon mal betreten.","Die <em>Geschichte</em> des Betriebs.","Neue <em>Leute</em> f\xFCr die Werkstatt.","Schnell <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auf dem <em>Handy</em> genauso stark."],versteckt:["Aus <em>Alt</em> mach Neu.","<em>Glas</em> und St\xE4be zeigen.","Die <em>Werkstatt</em> von innen zeigen.","Stolz auf <em>M\xFCnster</em>.","Den <em>Innenausbau</em> nicht vergessen.","Das <em>Rot</em> soll leuchten.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Vorher und <em>nachher</em> zeigen.","<em>Bolzentreppen</em> erkl\xE4ren.","<em>Vertrauen</em> auf den ersten Blick.","Die <em>Maserung</em> sehen k\xF6nnen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Treppen in 3D, von allen Seiten.","Eure Treppen bei Tag und am Abend.","Treppenart antippen, Bilder dazu sehen.","Etwas zum Ausprobieren, mit Maus und Finger.","T\xFCren zum \xD6ffnen, mit Klang.","Ein Rundgang durch die Ausstellung.","Von der Gr\xFCndung bis heute, als Weg.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Folgt dem Licht",schild:"F\xFCr Middendorf inszeniert",leitText:"aus Licht wird eure Treppe"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var w0=new ne;function Gs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;w0.copy(e),w0[n]=0,w0.normalize();let h=.5*a/(a+o),u=1-w0.angleTo(i)/l;return Math.sign(w0[t])===1?u*h:o/(a+o)+h+h*(1-u)}var Jc=class extends ps{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new ne,l=new ne,h=new ne(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,v=this.attributes.normal.array,x=this.attributes.uv.array,_=u.length/6,S=new ne,A=.5/r;for(let y=0,p=0;y<u.length;y+=3,p+=2)switch(o.fromArray(u,y),l.copy(o),l.x-=Math.sign(l.x)*A,l.y-=Math.sign(l.y)*A,l.z-=Math.sign(l.z)*A,l.normalize(),u[y+0]=h.x*Math.sign(o.x)+l.x*s,u[y+1]=h.y*Math.sign(o.y)+l.y*s,u[y+2]=h.z*Math.sign(o.z)+l.z*s,v[y+0]=l.x,v[y+1]=l.y,v[y+2]=l.z,Math.floor(y/_)){case 0:S.set(1,0,0),x[p+0]=Gs(S,l,"z","y",s,n),x[p+1]=1-Gs(S,l,"y","z",s,t);break;case 1:S.set(-1,0,0),x[p+0]=1-Gs(S,l,"z","y",s,n),x[p+1]=1-Gs(S,l,"y","z",s,t);break;case 2:S.set(0,1,0),x[p+0]=1-Gs(S,l,"x","z",s,e),x[p+1]=Gs(S,l,"z","x",s,n);break;case 3:S.set(0,-1,0),x[p+0]=1-Gs(S,l,"x","z",s,e),x[p+1]=1-Gs(S,l,"z","x",s,n);break;case 4:S.set(0,0,1),x[p+0]=1-Gs(S,l,"x","y",s,e),x[p+1]=1-Gs(S,l,"y","x",s,t);break;case 5:S.set(0,0,-1),x[p+0]=Gs(S,l,"x","y",s,e),x[p+1]=1-Gs(S,l,"y","x",s,t);break}}};function Ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new On,h=0;for(let u=0;u<i.length;++u){let v=i[u],x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in v.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(v.attributes[_]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in v.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[_]===void 0&&(a[_]=[]),a[_].push(v.morphAttributes[_])}if(e){let _;if(t)_=v.index.count;else if(v.attributes.position!==void 0)_=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,_,u),h+=_}}if(t){let u=0,v=[];for(let x=0;x<i.length;++x){let _=i[x].index;for(let S=0;S<_.count;++S)v.push(_.getX(S)+u);u+=i[x].attributes.position.count}l.setIndex(v)}for(let u in s){let v=$v(s[u]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,v)}for(let u in a){let v=a[u][0].length;if(v===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let x=0;x<v;++x){let _=[];for(let A=0;A<a[u].length;++A)_.push(a[u][A][x]);let S=$v(_);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(S)}}return l}function $v(i){let e,t,n,r=-1,s=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Pt(a,t,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let v=l/t;for(let x=0,_=u.count;x<_;x++)for(let S=0;S<t;S++){let A=u.getComponent(x,S);o.setComponent(x+v,S,A)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var Rr=Math.PI/180;var ts=-.06,es=(i,e,t)=>Math.min(t,Math.max(e,i)),hi=(i,e,t)=>i+(e-i)*t,p1=i=>i*i*(3-2*i),ui=(i,e,t)=>p1(es((t-i)/(e-i),0,1)),Vi=(i,e,t)=>new ne(i,e,t);function jc(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let l=0;for(;o>n[l+1];)l++;let h=n[l+1]-n[l],u=(o-n[l])/h,v=u*u,x=v*u;return(2*x-3*v+1)*r[l]+(x-2*v+u)*h*a[l]+(-2*x+3*v)*r[l+1]+(x-v)*h*a[l+1]}}function La(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function Kv(i,{bahn:e,S0:t,an:n,raus:r,folgtBis:s,folgtAb:a,schmal:o=1}){let{kamera:l,BAHN_X:h}=i,u=[1,2,3,4,5,6].map(C=>jc(e.map(K=>K.map(X=>X===null?0:X)),C)),v=Vi(0,0,0),x=Vi(0,0,0),_=Vi(0,0,1),S=Vi(0,0,0),A=new Ui,y=new Ui,p=new li,k=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null,F=1.6;return{groesse(C){F=C},hoehe:C=>u[0](C),flach(C){let K=es((C-n[0])/(n[1]-n[0]),0,1),X=es((C-r[0])/(r[1]-r[0]),0,1);return ui(72,52,u[0](C))*K*(1-X)},abstand(C,K=.7){return C/(K*2*Math.tan(l.fov*Rr/2)*l.aspect)},setze(C,K){let X=K.front-t,j=p1(es((C-n[0])/(n[1]-n[0]),0,1))*(1-p1(es((C-r[0])/(r[1]-r[0]),0,1)));if(j<=0)return 0;let ee=(u[0](C)+(K.kipp||0))*Rr,z=(u[1](C)+(K.dreh||0))*Rr,I=u[2](C)*(F<1?hi(1,o,ui(100,70,ee/Rr)):1)*(1+(K.weiter||0)),Z=-Math.sin(z),we=Math.cos(z),he=1-ui(80,95,ee/Rr),Me=es(1-ui(s[0],s[1],C)+ui(a[0],a[1],C),0,1);x.set(h+u[3](C),-t-hi(u[4](C),X+.16,Me),u[5](C)+(K.hoeher||0)),v.set(x.x+I*Z*Math.cos(ee)+K.zx*.2*he,x.y-I*we*Math.cos(ee),x.z+I*Math.sin(ee)-K.zy*.1*he),_.set(-Z*Math.sin(ee),we*Math.sin(ee),Math.cos(ee));let q=k||globalThis.__ak;return q&&(v.set(h+q[0],-t-q[1],q[2]),x.set(h+q[3],-t-q[4],q[5]),_.set(0,0,1)),p.lookAt(v,x,_),y.setFromRotationMatrix(p),S.copy(l.position),A.copy(l.quaternion),l.position.copy(S).lerp(v,j),l.quaternion.copy(A).slerp(y,j),j}}}function Yv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}function wd(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Qu(r);return n&&(s.colorSpace=Ti),s.anisotropy=8,s}var tE=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Jv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:l=1,leit:h=-1,tiefe:u=!0,koerner:v=9,gleich:x=[1e6,1000001,2e6,2000001],deckt:_=0,rund:S=0,stuetzen:A=null,nah:y=[.3,2.8],kopf:p=.6,treppe:k=null}){let F=A||Array.from({length:r},(Be,oe)=>hi(t,n,oe/(r-1)));r=F.length;let K=s+1,X=7*r*K,j=new Float32Array(X*3),ee=new Float32Array(X*3),z=new Float32Array(X*3),I=[],Z=Vi(0,0,0),we=Vi(0,0,0),he=Vi(0,0,0),Me=A?.004:(n-t)/r*.2,q=0;for(let Be=0;Be<7;Be++)for(let oe=0;oe<r;oe++)for(let at=0;at<K;at++,q++){let de=F[oe],Ce=at/s*2-1,Je=oe<r-1&&F[oe+1]===de,We=Je||oe===r-1;e(Be,de,Ce,Z,We?-1:1),j.set([Z.x,Z.y,Z.z],q*3),z.set([de,Ce,Be],q*3),e(Be,de+(We?-Me:Me),Ce,we,We?-1:1),e(Be,de,Ce+(Ce>.5?-.02:.02),he,We?-1:1),we.sub(Z),he.sub(Z),Ce>.5&&he.negate(),We&&we.negate(),we.cross(he),we.lengthSq()<1e-16&&we.set(0,0,1),we.normalize(),ee.set([we.x,we.y,we.z],q*3),oe<r-1&&at<s&&!Je&&I.push(q,q+1,q+K,q+1,q+K+1,q+K)}let Se=new On;Se.setAttribute("position",new Pt(j,3)),Se.setAttribute("normal",new Pt(ee,3)),Se.setAttribute("aW",new Pt(z,3)),Se.setIndex(I);let He={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:l},gleich:{value:new ni(...x)},deckt:{value:_},setz:{value:0},tritt:{value:0},welle:{value:Vi(-99,0,1)},satt:{value:0},auslauf:{value:.3}},_e=k||[1e6,1,.5,1000001],et=_>0||!!k,ut=new Rn(Se,new nn({side:gi,transparent:!0,depthWrite:_>0,depthTest:u,...et?{blending:Ta,blendSrc:Aa,blendDst:ks}:{blending:Rs},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:h},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:He.vorn,uHinten:He.hinten,uHell:He.hell,uSchub:He.schub,uFrei:He.frei,uGleich:He.gleich,uDeckt:He.deckt,uSetz:He.setz,uTritt:He.tritt,uWelle:He.welle,uSatt:He.satt,uAuslauf:He.auslauf,uTr:{value:new ni(..._e)}},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vec3 nv = normalMatrix * normal, bv = -mv.xyz; vNdv = abs(dot(nv / max(length(nv), 1e-6), bv / max(length(bv), 1e-6))); gl_Position = projectionMatrix * mv; }`,fragmentShader:tE+`
      uniform float uZeit, uVorn, uHinten, uHell, uSchub, uFrei, uDeckt, uSetz, uTritt, uSatt, uAuslauf; uniform vec4 uGleich, uTr; uniform vec3 uWelle; varying vec3 vW; varying float vWeit; varying float vNdv;
      /* Schleier, F\xE4den und Lichtk\xF6rner (feine Striche mit hellem Kopf, die mitflie\xDFen) an der Stelle u quer, sF l\xE4ngs */
      vec3 muster(float u, float sF, float saat, float nr, float dick) { float lauf = sF * .5 - uZeit * .75, puls = .62 + .38 * sin(sF * 1.1 - uZeit * 2.6 + saat);
        float faden = smoothstep(.58, .9, rausch_(vec2(u * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch_(vec2(u * 15.0 - saat, lauf * .33 + 9.0)));
        float x = (u * .5 + .5) * ${v.toFixed(1)}, spur = floor(x), quer = fract(x) - .5, z1 = h_(vec2(spur + nr * 31.7, 3.1)), z2 = h_(vec2(spur * 1.7 + 5.3, nr * 7.7 + 1.9)), tempo = 1.6 + z1 * 3.4;
        float hinter = mod(uZeit * tempo + z2 * 60.0 - sF, 4.0 + 5.0 * z2), lang = .25 + tempo * .2;
        return vec3(fbm_(vec2(u * 1.5 + saat, lauf)), faden * puls, step(hinter, lang) * (1.0 - hinter / lang) * smoothstep(dick, 0.0, abs(quer + (z1 - .5) * .7)) * (.35 + .65 * z1) * .9); }
      void main() { float s = vW.x, u = clamp(vW.y, -1.0, 1.0), da = smoothstep(uVorn + .05, uVorn - ${p.toFixed(3)}, s) * smoothstep(uHinten - .05, uHinten + uAuslauf, s); if (da * uHell <= 0.0) discard;
        int i = int(clamp(vW.z + .5, 0.0, 6.0)); vec3 farbe = uSp[i]; float vI = vW.z / 6.0, dick = max(fwidth(u) * ${(v/2).toFixed(2)}, .035), u4 = u * u * u * u, kante = mix(1.0, pow(max(1e-5, 1.0 - u4), 1.6), uFrei);
        vec3 bild = muster(u, s - uSchub, vI * 23.7, vW.z, dick); ${S?`float naht = smoothstep(${(S-1.5).toFixed(4)}, ${S.toFixed(4)}, s); if (naht > 0.0) bild = mix(bild, muster(u, s - uSchub - ${S.toFixed(4)}, vI * 23.7, vW.z, dick), naht);`:""}
        float schleier = bild.x, faden = bild.y, kopf = exp(-max(uVorn - s, 0.0) * mix(1.2, 2.0, uFrei)) * step(s, uVorn + .05);
        float streif = mix(2.1, mix(.55, 1.3, uFrei), smoothstep(0.0, .75, vNdv)), stark = kante * (.14 + .2 * uFrei + .6 * schleier * schleier + 1.15 * faden) * streif * (1.0 + 1.3 * kopf * uFrei);
        /* satt: gleichm\xE4\xDFiger, farbiger Grund unter Schleiern und F\xE4den (auf einer hellen Wand w\xE4ren die B\xE4nder sonst nur d\xFCnne F\xE4den) */
        stark = mix(stark, kante * (.62 + .30 * schleier + .55 * faden), uSatt);
        vec3 c = farbe * stark + vec3(1.0, .98, .95) * kante * (faden * .16 + kopf * mix(.35, .2, uFrei)) * (1.0 - .6 * uSatt);
        c *= mix(leitHell(vW.z), 1.0, smoothstep(uGleich.x, uGleich.y, s) * (1.0 - smoothstep(uGleich.z, uGleich.w, s)));
        c += mix(farbe, vec3(1.0), .55) * bild.z;
        { float wq = (s - uWelle.x) / max(uWelle.z, .01), kamm = exp(-wq * wq) * uWelle.y; c *= 1.0 + 1.6 * kamm; c += mix(farbe, vec3(1.0), .6) * kante * kamm * .55; }      /* der Kamm */
        float sicht = da * uHell * smoothstep(${y[0].toFixed(3)}, ${y[1].toFixed(3)}, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); c *= sicht;
        float zu = uDeckt; if (s > uTr.x && s < uTr.w) zu = max(zu, mod(s - uTr.x, uTr.y) < uTr.z ? uSetz : uTritt);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${et?"clamp(zu * kante * sicht, 0.0, 1.0)":"1.0"}); }`}));return ut.name="Lichtbahnen",ut.frustumCulled=!1,ut.renderOrder=o,(a||i.szene).add(ut),{netz:ut,wert:He}}function jv(i,{ab:e,laenge:t=2.4}){let{szene:n,BAHN_X:r}=i,s=-(e+.3),a=s-t,o=-.03,l=new On;l.setAttribute("position",new Pt(new Float32Array([-200,a,o,200,a,o,-200,s,o,200,s,o,-200,s,160,200,s,160]),3)),l.setAttribute("dicht",new Pt(new Float32Array([0,0,1,1,1,1]),1)),l.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let h=new Rn(l,new nn({transparent:!0,depthTest:!1,depthWrite:!1,side:gi,uniforms:{uAn:{value:0}},vertexShader:"attribute float dicht; varying float vD; void main() { vD = dicht; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; varying float vD; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.0, 1.0, vD) * uAn); }"}));return h.name="Vorhang",h.position.x=r,h.renderOrder=29,h.frustumCulled=!1,h.visible=!1,n.add(h),{setze(u){let v=es(u,0,1);h.visible=v>.001,h.material.uniforms.uAn.value=v}}}function Qv(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=es(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var m1=[[.034,52.386,66.674,9.552],[16.702,35.086,50.006,9.549],[33.368,17.782,33.34,9.552],[50.039,.48,16.669,9.552]],ex=[[[0,51.505],[66.683,51.505],[66.683,45.528],[16.7,45.528]],[[16.638,34.187],[66.667,34.187],[66.667,28.21],[33.338,28.21]],[[33.339,16.899],[66.708,16.899],[66.708,10.922],[50.039,10.922]]],tx=["M77.511,0h7.887l7.891,16.65L101.178,0h7.888v38.057h-9.017v-16.65l-6.761,14.267l-6.763-14.267v16.65 h-9.015V0z","M113.824,0h9.515v38.144h-9.515V0z","M128.094,0h16.651c1.983,0,3.667,0.696,5.053,2.081c1.391,1.389,2.085,3.074,2.085,5.055v23.784 c0,1.982-0.695,3.666-2.085,5.053c-1.385,1.388-3.07,2.085-5.053,2.085h-16.651V0z M142.368,7.135h-4.76v23.784h4.76V7.135z","M156.637,0h16.652c1.983,0,3.665,0.696,5.053,2.081c1.385,1.389,2.08,3.074,2.08,5.055v23.784 c0,1.982-0.695,3.666-2.08,5.053c-1.388,1.388-3.07,2.085-5.053,2.085h-16.652V0z M170.909,7.135h-4.757v23.784h4.757V7.135z","M185.181,0h21.405v7.135h-11.892v7.134h11.892v7.137h-11.892v9.512h11.892v7.138h-21.405V0z","M210.011,0h8.322l8.326,16.65V0h9.514v38.057h-8.326l-8.324-16.65v16.65h-9.512V0z","M240.93,0h16.649c1.981,0,3.668,0.696,5.053,2.081c1.388,1.389,2.081,3.074,2.081,5.055v23.784 c0,1.982-0.693,3.666-2.081,5.053c-1.385,1.388-3.071,2.085-5.053,2.085H240.93V0z M255.202,7.135h-4.76v23.784h4.76V7.135z","M269.471,7.135c0-1.981,0.692-3.666,2.082-5.055C272.941,0.696,274.626,0,276.608,0h9.513 c1.983,0,3.666,0.696,5.054,2.081c1.387,1.389,2.082,3.074,2.082,5.055v23.784c0,1.982-0.695,3.666-2.082,5.053 c-1.388,1.388-3.07,2.085-5.054,2.085h-9.513c-1.982,0-3.667-0.697-5.056-2.085c-1.39-1.387-2.082-3.07-2.082-5.053V7.135z M283.743,7.135h-4.758v23.784h4.758V7.135z","M298.014,0h16.649c1.979,0,3.667,0.696,5.055,2.081c1.388,1.389,2.079,3.074,2.079,5.055v11.893 c0,1.288-0.47,2.404-1.411,3.346c-0.944,0.938-2.056,1.41-3.344,1.41l7.155,14.245h-9.517l-7.152-14.245v14.272h-9.515V0z M312.283,7.135h-4.755v9.515h4.755V7.135z","M326.558,0h19.026v7.135h-9.514v9.515h9.514v7.134h-9.514v14.272h-9.513V0z"],nx=["M85,51.574h-3v10.391h-1.568V51.574h-2.938v-1.196H85V51.574z","M87.8,50.136v1.345h-1.52v-1.345H87.8z M87.8,61.965h-1.52v-8.53h1.52V61.965z","M96.364,59.6c0,0.499-0.055,0.908-0.163,1.227c-0.107,0.318-0.286,0.57-0.537,0.757c-0.249,0.188-0.553,0.316-0.91,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.319,0-0.574-0.003-0.767-0.008c-0.194-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.454-0.053-0.603-0.097s-0.309-0.104-0.482-0.179c-0.172-0.075-0.307-0.172-0.404-0.287 c-0.099-0.117-0.191-0.256-0.279-0.417c-0.086-0.161-0.148-0.352-0.185-0.571c-0.035-0.22-0.053-0.471-0.053-0.751l1.196-0.311 c0.045,0.591,0.099,0.964,0.162,1.119c0.092,0.213,0.285,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.396,0.069 c0.427,0,0.744-0.02,0.953-0.059c0.209-0.038,0.349-0.112,0.42-0.221c0.206-0.172,0.31-0.754,0.31-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.062-0.107-0.137-0.188-0.224-0.242c-0.088-0.054-0.209-0.101-0.366-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.206-0.022-0.37-0.039-0.494-0.056 c-0.375-0.042-0.683-0.081-0.917-0.121c-0.237-0.037-0.476-0.097-0.719-0.174c-0.241-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.261-0.263-0.375-0.443c-0.113-0.183-0.192-0.401-0.238-0.653c-0.047-0.254-0.069-0.558-0.069-0.909 c0-0.375,0.038-0.691,0.116-0.949c0.078-0.26,0.19-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.613-0.401 c0.26-0.096,0.552-0.163,0.875-0.202c0.324-0.039,0.719-0.059,1.188-0.059c0.294,0,0.534,0.004,0.722,0.012 c0.188,0.008,0.394,0.026,0.618,0.055c0.223,0.028,0.404,0.068,0.543,0.12c0.14,0.053,0.279,0.125,0.421,0.218 c0.14,0.093,0.25,0.209,0.327,0.347c0.077,0.137,0.14,0.306,0.19,0.501c0.047,0.198,0.071,0.423,0.071,0.678l-1.032,0.318 c-0.021-0.202-0.04-0.362-0.058-0.479c-0.018-0.116-0.058-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.193-0.21 s-0.181-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.657,0-1.103,0.065-1.337,0.197c-0.234,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.304,0.648 c0.204,0.091,0.748,0.194,1.633,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.354,0.042,0.636,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.66,0.143c0.231,0.061,0.408,0.13,0.528,0.21c0.121,0.08,0.243,0.184,0.363,0.309 c0.12,0.124,0.208,0.277,0.262,0.458c0.055,0.182,0.098,0.392,0.132,0.63S96.364,59.274,96.364,59.6z","M104.68,55.892l-1.249,0.21l-0.163-1.081c-0.042-0.25-0.091-0.408-0.146-0.476c-0.134-0.154-0.503-0.243-1.111-0.263 c-0.145-0.007-0.303-0.008-0.479-0.008c-0.7,0-1.158,0.038-1.374,0.116c-0.237,0.042-0.408,0.278-0.517,0.708 c-0.108,0.43-0.162,0.956-0.162,1.578l0.008,1.345c0,0.188,0,0.443,0,0.771c0,0.426,0,0.725,0,0.898 c0,0.173,0.023,0.371,0.07,0.591c0.046,0.22,0.098,0.357,0.158,0.412c0.06,0.054,0.17,0.117,0.335,0.19 c0.165,0.072,0.341,0.111,0.529,0.116c0.187,0.006,0.459,0.008,0.814,0.008c0.277,0,0.518-0.01,0.721-0.031 c0.204-0.021,0.375-0.045,0.517-0.073c0.141-0.028,0.258-0.077,0.347-0.147c0.091-0.071,0.161-0.134,0.209-0.191 c0.048-0.057,0.085-0.146,0.111-0.267c0.027-0.124,0.043-0.229,0.051-0.315c0.008-0.089,0.017-0.223,0.028-0.401 c0.01-0.18,0.022-0.33,0.039-0.455l1.264,0.218c-0.03,0.404-0.066,0.729-0.103,0.973c-0.039,0.243-0.104,0.479-0.193,0.707 c-0.091,0.229-0.204,0.4-0.339,0.518c-0.137,0.117-0.325,0.222-0.564,0.314c-0.24,0.094-0.517,0.154-0.833,0.183 c-0.316,0.03-0.71,0.043-1.185,0.043c-0.338,0-0.644-0.011-0.913-0.031c-0.271-0.021-0.516-0.063-0.737-0.128 c-0.221-0.063-0.415-0.128-0.579-0.188c-0.165-0.059-0.311-0.164-0.435-0.314c-0.127-0.15-0.232-0.279-0.318-0.388 c-0.084-0.109-0.154-0.286-0.211-0.529c-0.057-0.244-0.101-0.451-0.132-0.622c-0.03-0.172-0.053-0.432-0.069-0.782 c-0.016-0.35-0.025-0.646-0.027-0.89c-0.003-0.244-0.004-0.597-0.004-1.058c0-0.416,0.008-0.774,0.022-1.077 c0.016-0.304,0.047-0.595,0.093-0.871c0.046-0.278,0.107-0.509,0.181-0.692s0.174-0.356,0.301-0.518 c0.126-0.161,0.269-0.288,0.432-0.381c0.162-0.093,0.362-0.174,0.602-0.242c0.239-0.066,0.501-0.111,0.786-0.138 s0.619-0.04,1-0.04c0.488,0,0.897,0.024,1.229,0.073c0.332,0.05,0.625,0.132,0.884,0.245c0.256,0.114,0.46,0.276,0.609,0.486 c0.148,0.21,0.264,0.467,0.347,0.771C104.609,55.07,104.659,55.444,104.68,55.892z","M113.459,61.965h-1.521v-5.18c0-0.186,0.004-0.422,0.012-0.707s0.012-0.475,0.012-0.568c0-0.26-0.02-0.458-0.059-0.598 c-0.038-0.142-0.126-0.267-0.266-0.375c-0.139-0.108-0.334-0.18-0.586-0.218c-0.251-0.035-0.597-0.054-1.034-0.054 c-0.205,0-0.4,0.013-0.582,0.035c-0.183,0.023-0.356,0.062-0.521,0.116c-0.166,0.055-0.299,0.131-0.401,0.229 c-0.102,0.1-0.159,0.217-0.169,0.352c-0.073,0.933-0.109,1.772-0.109,2.52v4.448h-1.527V50.408l1.527-0.125v3.795 c0.37-0.591,1.138-0.886,2.299-0.886c0.303,0.007,0.578,0.024,0.822,0.059c0.244,0.034,0.462,0.074,0.652,0.119 c0.191,0.049,0.357,0.114,0.502,0.196c0.144,0.082,0.267,0.168,0.37,0.256c0.103,0.089,0.19,0.198,0.262,0.331 c0.072,0.132,0.128,0.26,0.169,0.384c0.042,0.125,0.074,0.277,0.096,0.46c0.024,0.181,0.04,0.351,0.047,0.509 c0.008,0.158,0.012,0.352,0.012,0.58c0,0.099-0.001,0.258-0.004,0.478c-0.002,0.221-0.004,0.391-0.004,0.51V61.965z","M117.394,61.965h-1.521V50.408l1.521-0.125V61.965z","M126.444,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.025,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.442,0.688c0.271,0.112,0.795,0.167,1.579,0.167c0.293,0,0.545-0.012,0.756-0.036 c0.21-0.022,0.382-0.063,0.513-0.123s0.234-0.116,0.309-0.172c0.074-0.054,0.128-0.139,0.166-0.256 c0.036-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.031-0.364c0.01-0.165,0.024-0.298,0.038-0.401l1.182,0.218 c-0.012,0.363-0.038,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.098,0.192-0.213,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.541,0.276s-0.476,0.121-0.748,0.144c-0.273,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.963-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.976-0.223c-0.271-0.089-0.492-0.231-0.667-0.432 c-0.175-0.2-0.313-0.391-0.414-0.572c-0.1-0.181-0.173-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.026-1.672c0.019-0.398,0.07-0.8,0.151-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.396,0,0.738,0.012,1.025,0.036c0.288,0.022,0.554,0.071,0.794,0.142 c0.243,0.074,0.441,0.157,0.599,0.25c0.157,0.094,0.295,0.231,0.416,0.412c0.121,0.183,0.214,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C126.438,56.676,126.444,57.087,126.444,57.579z M121.097,56.87h3.827c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.154-0.528-0.404-0.635 c-0.25-0.105-0.706-0.158-1.37-0.158c-0.735,0-1.201,0.041-1.395,0.125c-0.088,0.025-0.165,0.07-0.229,0.135 s-0.116,0.157-0.157,0.276s-0.075,0.229-0.097,0.335c-0.023,0.103-0.041,0.247-0.054,0.431c-0.013,0.184-0.021,0.326-0.027,0.428 c-0.005,0.101-0.009,0.256-0.011,0.462C121.098,56.659,121.097,56.798,121.097,56.87z","M132.276,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.557-0.037c-0.365,0-0.66,0.035-0.886,0.107 c-0.226,0.072-0.397,0.197-0.513,0.373c-0.117,0.177-0.192,0.378-0.231,0.604c-0.039,0.225-0.059,0.528-0.059,0.906 c0,0.212,0.01,0.523,0.028,0.934c0.018,0.409,0.027,0.702,0.027,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.711-0.308,1.166-0.308C132.042,53.216,132.157,53.225,132.276,53.238z","M140.531,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.443,0.688c0.27,0.112,0.795,0.167,1.578,0.167c0.293,0,0.544-0.012,0.756-0.036 c0.211-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.309-0.172c0.075-0.054,0.129-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.009-0.079,0.019-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.18,0.218 c-0.01,0.363-0.036,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.207,0.663c-0.098,0.192-0.214,0.344-0.348,0.455 c-0.133,0.112-0.314,0.204-0.54,0.276c-0.226,0.072-0.475,0.121-0.749,0.144c-0.272,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.961-0.028-1.342-0.088s-0.706-0.135-0.976-0.223c-0.27-0.089-0.492-0.231-0.667-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.172-0.448-0.218-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.027-1.672c0.019-0.398,0.069-0.8,0.15-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.344-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.966-0.299 c0.369-0.044,0.84-0.066,1.411-0.066c0.396,0,0.738,0.012,1.026,0.036c0.288,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.599,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.12,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C140.525,56.676,140.531,57.087,140.531,57.579z M135.185,56.87h3.826c-0.011-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.157-0.528-0.406-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 s-0.117,0.157-0.159,0.276c-0.042,0.119-0.073,0.229-0.095,0.335c-0.023,0.103-0.042,0.247-0.054,0.431 c-0.013,0.184-0.022,0.326-0.028,0.428c-0.005,0.101-0.009,0.256-0.011,0.462C135.185,56.659,135.185,56.798,135.185,56.87z","M144.18,50.136v1.345h-1.521v-1.345H144.18z M144.18,61.965h-1.521v-8.53h1.521V61.965z","M160.643,61.965h-1.567V50.378h1.567V61.965z","M169.846,61.965h-1.52v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.059-0.202-0.113-0.304c-0.053-0.102-0.11-0.17-0.166-0.207 c-0.056-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.217-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.432-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.5,0.104-0.674,0.184c-0.175,0.079-0.311,0.188-0.405,0.327 c-0.095,0.139-0.161,0.292-0.198,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.022,0.604,0.022,0.812v4.55h-1.52v-8.53h1.39l0.146,0.956c0.134-0.426,0.429-0.732,0.887-0.919 s1.003-0.279,1.636-0.279c0.299,0,0.562,0.018,0.794,0.055c0.232,0.037,0.438,0.097,0.617,0.183 c0.18,0.086,0.335,0.183,0.467,0.291c0.131,0.109,0.241,0.253,0.332,0.433c0.089,0.178,0.164,0.361,0.22,0.549 c0.057,0.187,0.101,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836s0.016,0.608,0.016,0.993V61.965z","M178.879,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798s-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.058-0.202-0.112-0.304c-0.054-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.216-0.053-0.324-0.057c-0.108-0.006-0.252-0.009-0.432-0.009 c-0.391,0-0.725,0.022-0.999,0.065c-0.275,0.045-0.501,0.104-0.675,0.184s-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.055,0.364-0.055,0.604c0,0.135,0.008,0.369,0.024,0.704 c0.015,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.133-0.426,0.429-0.732,0.886-0.919 c0.458-0.187,1.003-0.279,1.635-0.279c0.3,0,0.563,0.018,0.796,0.055c0.231,0.037,0.437,0.097,0.616,0.183 c0.181,0.086,0.338,0.183,0.467,0.291c0.132,0.109,0.243,0.253,0.333,0.433c0.089,0.178,0.162,0.361,0.22,0.549 c0.055,0.187,0.099,0.42,0.13,0.698c0.031,0.281,0.051,0.559,0.062,0.836c0.01,0.277,0.014,0.608,0.014,0.993V61.965z","M187.86,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.204c0.005,0.752,0.026,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.443,0.688c0.271,0.112,0.796,0.167,1.578,0.167c0.293,0,0.545-0.012,0.755-0.036 c0.21-0.022,0.381-0.063,0.514-0.123c0.131-0.06,0.234-0.116,0.309-0.172c0.073-0.054,0.129-0.139,0.166-0.256 c0.035-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.181,0.218 c-0.011,0.363-0.038,0.67-0.078,0.923c-0.042,0.251-0.11,0.472-0.209,0.663c-0.097,0.192-0.211,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.54,0.276c-0.227,0.072-0.475,0.121-0.75,0.144c-0.272,0.023-0.608,0.035-1.009,0.035 c-0.515,0-0.961-0.028-1.344-0.088c-0.379-0.06-0.704-0.135-0.976-0.223c-0.269-0.089-0.493-0.231-0.666-0.432 c-0.175-0.2-0.313-0.391-0.413-0.572c-0.102-0.181-0.174-0.448-0.22-0.801c-0.047-0.353-0.077-0.673-0.089-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.069-0.8,0.151-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.395,0,0.738,0.012,1.026,0.036c0.287,0.022,0.552,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.598,0.25c0.157,0.094,0.295,0.231,0.417,0.412c0.121,0.183,0.213,0.369,0.277,0.564 c0.063,0.193,0.117,0.452,0.158,0.774c0.042,0.321,0.067,0.646,0.078,0.975C187.854,56.676,187.86,57.087,187.86,57.579z M182.515,56.87h3.826c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.155-0.528-0.404-0.635 c-0.249-0.105-0.706-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.087,0.025-0.165,0.07-0.229,0.135 c-0.062,0.064-0.116,0.157-0.158,0.276c-0.041,0.119-0.073,0.229-0.096,0.335c-0.024,0.103-0.042,0.247-0.055,0.431 c-0.012,0.184-0.022,0.326-0.027,0.428c-0.004,0.101-0.008,0.256-0.01,0.462C182.515,56.659,182.515,56.798,182.515,56.87z","M196.609,61.965h-1.521v-5.163c0-0.333-0.002-0.599-0.003-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.038-0.354-0.058-0.454c-0.02-0.102-0.058-0.202-0.112-0.304c-0.053-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.14-0.07-0.247-0.104c-0.109-0.033-0.216-0.053-0.324-0.057c-0.109-0.006-0.252-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.274,0.045-0.5,0.104-0.675,0.184c-0.174,0.079-0.31,0.188-0.404,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.147,0.956c0.133-0.426,0.428-0.732,0.886-0.919 c0.459-0.187,1.003-0.279,1.637-0.279c0.298,0,0.562,0.018,0.795,0.055c0.23,0.037,0.436,0.097,0.616,0.183 c0.18,0.086,0.337,0.183,0.467,0.291c0.131,0.109,0.243,0.253,0.333,0.433c0.09,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.1,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M205.172,61.965h-1.203l-0.248-1.221c-0.155,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.993,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.786-0.509c-0.196-0.237-0.331-0.529-0.405-0.874 c-0.075-0.345-0.112-0.79-0.112-1.334c0-0.243,0.042-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489 c0.146-0.135,0.341-0.252,0.586-0.351c0.244-0.098,0.497-0.177,0.76-0.232c0.262-0.059,0.58-0.103,0.953-0.137 c0.374-0.033,0.737-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311c0-0.263-0.123-0.446-0.37-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031c-0.221,0.02-0.39,0.081-0.505,0.182 c-0.116,0.102-0.183,0.2-0.201,0.299c-0.019,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.012-0.083-0.017-0.204-0.017-0.365c0-0.348,0.051-0.642,0.15-0.883c0.1-0.241,0.23-0.43,0.391-0.567 c0.158-0.138,0.377-0.246,0.654-0.324c0.279-0.076,0.553-0.126,0.826-0.146c0.272-0.022,0.611-0.032,1.02-0.032 c0.616,0,1.118,0.048,1.503,0.145c0.386,0.096,0.702,0.268,0.949,0.518c0.248,0.248,0.417,0.565,0.513,0.952 c0.095,0.387,0.143,0.889,0.143,1.513V61.965z M203.652,59.523v-1.33c-1.014,0-1.792,0.038-2.338,0.116 c-0.544,0.078-0.908,0.185-1.091,0.322c-0.183,0.138-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.127,0.191,0.521,0.287,1.179,0.287c0.561,0,1.016-0.067,1.366-0.202 c0.35-0.135,0.592-0.306,0.729-0.516C203.553,60.088,203.632,59.829,203.652,59.523z","M214.198,61.973h-1.403l-0.14-1.098c-0.133,0.41-0.426,0.714-0.876,0.911c-0.449,0.196-0.999,0.295-1.646,0.295 c-0.442,0-0.815-0.043-1.119-0.132c-0.303-0.087-0.558-0.216-0.761-0.385c-0.202-0.168-0.359-0.404-0.47-0.708 c-0.11-0.304-0.188-0.643-0.23-1.019c-0.045-0.377-0.067-0.844-0.067-1.403v-5h1.52v4.953c0,0.114,0,0.267-0.003,0.463 c-0.003,0.194-0.004,0.329-0.004,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.038,0.308,0.08,0.458 c0.045,0.15,0.104,0.262,0.174,0.331c0.072,0.069,0.18,0.133,0.325,0.19c0.143,0.057,0.31,0.093,0.497,0.108 c0.187,0.016,0.428,0.023,0.721,0.023c0.33,0,0.61-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.069-0.129,0.115-0.256,0.135-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.003-0.246-0.003-0.318v-5.552h1.535V61.973z","M222.685,59.6c0,0.499-0.053,0.908-0.162,1.227c-0.107,0.318-0.287,0.57-0.535,0.757c-0.25,0.188-0.554,0.316-0.912,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.32,0-0.574-0.003-0.767-0.008c-0.193-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.453-0.053-0.603-0.097c-0.149-0.044-0.309-0.104-0.482-0.179c-0.172-0.075-0.308-0.172-0.404-0.287 c-0.098-0.117-0.191-0.256-0.278-0.417s-0.149-0.352-0.185-0.571c-0.036-0.22-0.054-0.471-0.054-0.751l1.195-0.311 c0.045,0.591,0.1,0.964,0.162,1.119c0.092,0.213,0.284,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.397,0.069 c0.426,0,0.743-0.02,0.952-0.059c0.208-0.038,0.349-0.112,0.421-0.221c0.205-0.172,0.308-0.754,0.308-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.06-0.107-0.135-0.188-0.223-0.242c-0.088-0.054-0.209-0.101-0.367-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.207-0.022-0.371-0.039-0.495-0.056 c-0.375-0.042-0.682-0.081-0.917-0.121c-0.237-0.037-0.477-0.097-0.719-0.174c-0.24-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.262-0.263-0.375-0.443c-0.113-0.183-0.193-0.401-0.238-0.653c-0.046-0.254-0.07-0.558-0.07-0.909 c0-0.375,0.039-0.691,0.115-0.949c0.078-0.26,0.191-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.612-0.401 c0.26-0.096,0.552-0.163,0.876-0.202c0.324-0.039,0.72-0.059,1.188-0.059c0.293,0,0.535,0.004,0.721,0.012 c0.188,0.008,0.394,0.026,0.617,0.055c0.225,0.028,0.405,0.068,0.545,0.12c0.139,0.053,0.278,0.125,0.42,0.218 c0.14,0.093,0.25,0.209,0.328,0.347c0.079,0.137,0.14,0.306,0.189,0.501c0.048,0.198,0.073,0.423,0.073,0.678l-1.033,0.318 c-0.021-0.202-0.042-0.362-0.058-0.479c-0.019-0.116-0.059-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.194-0.21 c-0.067-0.041-0.182-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.658,0-1.104,0.065-1.338,0.197c-0.233,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.305,0.648 c0.203,0.091,0.747,0.194,1.632,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.355,0.042,0.638,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.659,0.143c0.232,0.061,0.408,0.13,0.528,0.21c0.122,0.08,0.243,0.184,0.362,0.309 c0.122,0.124,0.209,0.277,0.264,0.458c0.053,0.182,0.097,0.392,0.131,0.63S222.685,59.274,222.685,59.6z","M231.556,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.016,0.541-0.031,0.848 c-0.017,0.306-0.039,0.556-0.069,0.75c-0.031,0.195-0.073,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.193,0.532 c-0.077,0.135-0.169,0.271-0.279,0.412c-0.106,0.14-0.232,0.248-0.378,0.327c-0.145,0.077-0.308,0.149-0.495,0.217 c-0.184,0.067-0.392,0.114-0.623,0.14c-0.231,0.026-0.489,0.039-0.772,0.039c-1.348,0-2.167-0.396-2.46-1.189l-0.139,1.073h-1.39 V50.152l1.52-0.125v4.348c0.171-0.404,0.442-0.703,0.819-0.896c0.375-0.191,0.883-0.287,1.526-0.287 c0.349,0,0.664,0.022,0.946,0.066c0.28,0.045,0.523,0.116,0.732,0.213c0.208,0.099,0.39,0.21,0.544,0.331 c0.153,0.122,0.283,0.277,0.386,0.467c0.102,0.189,0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.15,0.696 c0.037,0.271,0.06,0.532,0.07,0.781C231.551,56.568,231.556,56.866,231.556,57.214z M230.036,56.047c0-0.223,0-0.391-0.003-0.502 s-0.014-0.242-0.032-0.393s-0.042-0.257-0.073-0.319c-0.03-0.062-0.078-0.135-0.143-0.222c-0.063-0.085-0.142-0.143-0.23-0.176 c-0.09-0.029-0.206-0.062-0.348-0.096c-0.141-0.034-0.3-0.055-0.474-0.062c-0.175-0.009-0.385-0.013-0.633-0.013 c-0.519,0-0.925,0.038-1.214,0.113c-0.292,0.075-0.501,0.2-0.629,0.376c-0.094,0.177-0.14,0.577-0.14,1.199v3.919 c0,0.425,0.15,0.721,0.448,0.89s0.813,0.253,1.543,0.253c0.725,0,1.224-0.064,1.497-0.193c0.292-0.104,0.438-0.628,0.438-1.571 L230.036,56.047z","M239.812,61.965h-1.204l-0.247-1.221c-0.154,0.533-0.433,0.89-0.837,1.069c-0.404,0.18-0.992,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.787-0.509c-0.195-0.237-0.33-0.529-0.405-0.874 c-0.074-0.345-0.111-0.79-0.111-1.334c0-0.243,0.043-0.462,0.126-0.653c0.085-0.191,0.202-0.354,0.348-0.489 s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232c0.261-0.059,0.581-0.103,0.953-0.137 c0.373-0.033,0.737-0.057,1.092-0.066s0.768-0.016,1.242-0.016v-2.311c0-0.263-0.125-0.446-0.371-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.997,0.031c-0.22,0.02-0.389,0.081-0.503,0.182 c-0.117,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.011-0.083-0.016-0.204-0.016-0.365c0-0.348,0.049-0.642,0.149-0.883c0.101-0.241,0.23-0.43,0.391-0.567 c0.159-0.138,0.377-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.825-0.146c0.273-0.022,0.612-0.032,1.019-0.032 c0.617,0,1.119,0.048,1.504,0.145c0.385,0.096,0.703,0.268,0.948,0.518c0.249,0.248,0.418,0.565,0.513,0.952 s0.144,0.889,0.144,1.513V61.965z M238.292,59.523v-1.33c-1.015,0-1.792,0.038-2.339,0.116c-0.544,0.078-0.908,0.185-1.091,0.322 c-0.184,0.138-0.274,0.331-0.274,0.58c0,0.01,0,0.026,0,0.046c0,0.789,0.065,1.278,0.192,1.471 c0.129,0.191,0.522,0.287,1.18,0.287c0.562,0,1.017-0.067,1.366-0.202s0.592-0.306,0.729-0.516 C238.192,60.088,238.271,59.829,238.292,59.523z","M248.838,61.973h-1.404l-0.14-1.098c-0.133,0.41-0.426,0.714-0.875,0.911c-0.45,0.196-0.999,0.295-1.647,0.295 c-0.442,0-0.814-0.043-1.117-0.132c-0.305-0.087-0.558-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.472-0.708 c-0.108-0.304-0.186-0.643-0.229-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.002,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.08,0.458 c0.044,0.15,0.102,0.262,0.173,0.331c0.072,0.069,0.181,0.133,0.325,0.19c0.144,0.057,0.31,0.093,0.496,0.108 c0.188,0.016,0.43,0.023,0.723,0.023c0.328,0,0.609-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.134-0.074,0.236-0.177,0.306-0.308c0.068-0.129,0.113-0.256,0.134-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.002-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.535V61.973z","M269.858,51.574h-3v10.391h-1.567V51.574h-2.938v-1.196h7.505V51.574z","M274.843,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.555-0.037c-0.366,0-0.662,0.035-0.888,0.107 c-0.227,0.072-0.397,0.197-0.514,0.373c-0.115,0.177-0.192,0.378-0.231,0.604c-0.037,0.225-0.057,0.528-0.057,0.906 c0,0.212,0.008,0.523,0.027,0.934c0.018,0.409,0.025,0.702,0.025,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.714-0.308,1.165-0.308C274.607,53.216,274.725,53.225,274.843,53.238z","M283.099,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.204c0.005,0.752,0.025,1.576,0.062,2.473 c0.026,0.348,0.173,0.576,0.443,0.688c0.27,0.112,0.796,0.167,1.577,0.167c0.294,0,0.545-0.012,0.757-0.036 c0.21-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.167-0.256 c0.035-0.115,0.059-0.215,0.07-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.022-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.213,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.272,0.023-0.609,0.035-1.01,0.035 c-0.515,0-0.962-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.975-0.223c-0.271-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.413-0.572c-0.101-0.181-0.172-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.068-0.8,0.15-1.201 s0.192-0.692,0.331-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.594-0.254,0.965-0.299 c0.371-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.026,0.036c0.286,0.022,0.552,0.071,0.793,0.142 c0.242,0.074,0.442,0.157,0.599,0.25c0.156,0.094,0.296,0.231,0.417,0.412c0.119,0.183,0.213,0.369,0.278,0.564 c0.063,0.193,0.116,0.452,0.158,0.774c0.04,0.321,0.066,0.646,0.077,0.975C283.093,56.676,283.099,57.087,283.099,57.579z M277.752,56.87h3.826c-0.012-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.155-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.2,0.041-1.397,0.125c-0.087,0.025-0.163,0.07-0.228,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.095,0.335c-0.024,0.103-0.042,0.247-0.055,0.431s-0.021,0.326-0.027,0.428 c-0.005,0.101-0.01,0.256-0.011,0.462C277.752,56.659,277.752,56.798,277.752,56.87z","M292.093,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.053,0.662-0.102,0.988 c-0.048,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.22,0.403-0.371,0.588c-0.151,0.184-0.339,0.324-0.56,0.423 c-0.221,0.098-0.481,0.174-0.779,0.23c-0.298,0.053-0.645,0.08-1.042,0.08c-1.356,0-2.134-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.381l0.146,0.94c0.315-0.788,1.139-1.183,2.47-1.183c0.272,0,0.521,0.012,0.745,0.036 c0.224,0.022,0.426,0.065,0.608,0.128s0.344,0.129,0.485,0.201c0.143,0.072,0.269,0.173,0.379,0.301 c0.109,0.126,0.205,0.256,0.282,0.384c0.077,0.13,0.143,0.295,0.196,0.494c0.055,0.199,0.098,0.396,0.132,0.588 c0.032,0.191,0.059,0.425,0.076,0.702c0.019,0.277,0.03,0.545,0.035,0.801C292.09,57.084,292.093,57.395,292.093,57.758z M290.573,57.252c-0.011-1.041-0.026-1.732-0.047-2.068c-0.021-0.363-0.155-0.606-0.404-0.731s-0.742-0.187-1.478-0.187 c-0.932,0-1.527,0.151-1.79,0.451c-0.145,0.213-0.216,0.833-0.216,1.858c0,0.208,0.004,0.517,0.012,0.925 c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699c-0.013,0.286-0.02,0.482-0.02,0.592 c0,0.315,0.049,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.601,0.432c0.301,0.106,0.725,0.159,1.27,0.159 c0.751,0,1.257-0.062,1.52-0.187c0.283-0.135,0.425-0.832,0.425-2.092c0-0.191-0.003-0.457-0.009-0.793 C290.576,57.607,290.573,57.377,290.573,57.252z","M301.173,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.051,0.662-0.101,0.988 c-0.049,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.221,0.403-0.372,0.588c-0.151,0.184-0.338,0.324-0.559,0.423 c-0.222,0.098-0.479,0.174-0.78,0.23c-0.298,0.053-0.646,0.08-1.041,0.08c-1.357,0-2.135-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.382l0.146,0.94c0.315-0.788,1.138-1.183,2.47-1.183c0.271,0,0.521,0.012,0.743,0.036 c0.225,0.022,0.429,0.065,0.61,0.128c0.183,0.062,0.344,0.129,0.486,0.201c0.142,0.072,0.267,0.173,0.377,0.301 c0.11,0.126,0.205,0.256,0.283,0.384c0.076,0.13,0.143,0.295,0.196,0.494s0.098,0.396,0.131,0.588 c0.034,0.191,0.058,0.425,0.077,0.702c0.018,0.277,0.029,0.545,0.034,0.801C301.17,57.084,301.173,57.395,301.173,57.758z M299.653,57.252c-0.011-1.041-0.025-1.732-0.047-2.068c-0.02-0.363-0.155-0.606-0.403-0.731 c-0.251-0.125-0.743-0.187-1.478-0.187c-0.932,0-1.528,0.151-1.79,0.451c-0.146,0.213-0.217,0.833-0.217,1.858 c0,0.208,0.004,0.517,0.012,0.925c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699 c-0.013,0.286-0.02,0.482-0.02,0.592c0,0.315,0.051,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.602,0.432 c0.301,0.106,0.723,0.159,1.27,0.159c0.749,0,1.256-0.062,1.52-0.187c0.282-0.135,0.424-0.832,0.424-2.092 c0-0.191-0.003-0.457-0.008-0.793C299.656,57.607,299.653,57.377,299.653,57.252z","M309.954,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.442,0.688s0.797,0.167,1.579,0.167c0.293,0,0.544-0.012,0.755-0.036 c0.212-0.022,0.382-0.063,0.514-0.123c0.129-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.01-0.079,0.021-0.202,0.031-0.364c0.01-0.165,0.021-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.042,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.214,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.271,0.023-0.608,0.035-1.011,0.035 c-0.515,0-0.961-0.028-1.343-0.088c-0.38-0.06-0.704-0.135-0.975-0.223c-0.27-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.171-0.448-0.218-0.801s-0.077-0.673-0.09-0.961 c-0.012-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.025-1.672c0.02-0.398,0.069-0.8,0.15-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.14-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.594-0.254,0.965-0.299 c0.37-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.025,0.036c0.287,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.442,0.157,0.6,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.119,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.117,0.452,0.159,0.774c0.04,0.321,0.066,0.646,0.076,0.975C309.947,56.676,309.954,57.087,309.954,57.579z M304.607,56.87h3.825c-0.011-0.663-0.036-1.27-0.076-1.818c-0.021-0.316-0.156-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.201,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.096,0.335c-0.023,0.103-0.041,0.247-0.054,0.431 c-0.014,0.184-0.021,0.326-0.027,0.428c-0.005,0.101-0.01,0.256-0.012,0.462C304.607,56.659,304.607,56.798,304.607,56.87z","M318.701,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.004-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.037-0.354-0.058-0.454c-0.021-0.102-0.058-0.202-0.111-0.304c-0.055-0.102-0.111-0.17-0.166-0.207 c-0.058-0.035-0.139-0.07-0.246-0.104c-0.109-0.033-0.218-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.499,0.104-0.674,0.184c-0.176,0.079-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.198,0.454c-0.034,0.163-0.053,0.364-0.053,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.021,0.604,0.021,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.135-0.426,0.43-0.732,0.888-0.919 c0.457-0.187,1.003-0.279,1.636-0.279c0.298,0,0.563,0.018,0.796,0.055c0.23,0.037,0.436,0.097,0.616,0.183 s0.336,0.183,0.467,0.291c0.132,0.109,0.24,0.253,0.332,0.433c0.089,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.101,0.42,0.132,0.698c0.03,0.281,0.05,0.559,0.061,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M328.013,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.017,0.541-0.032,0.848 c-0.015,0.306-0.037,0.556-0.067,0.75c-0.032,0.195-0.074,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.192,0.532 c-0.078,0.135-0.17,0.271-0.279,0.412c-0.106,0.14-0.233,0.248-0.377,0.327c-0.146,0.077-0.31,0.149-0.494,0.217 s-0.394,0.114-0.625,0.14c-0.23,0.026-0.488,0.039-0.771,0.039c-1.348,0-2.168-0.396-2.461-1.189l-0.138,1.073h-1.391V50.152 l1.521-0.125v4.348c0.17-0.404,0.441-0.703,0.818-0.896c0.375-0.191,0.885-0.287,1.527-0.287c0.35,0,0.664,0.022,0.944,0.066 c0.28,0.045,0.524,0.116,0.733,0.213c0.207,0.099,0.389,0.21,0.544,0.331c0.155,0.122,0.283,0.277,0.386,0.467 s0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.151,0.696c0.035,0.271,0.059,0.532,0.068,0.781 C328.008,56.568,328.013,56.866,328.013,57.214z M326.492,56.047c0-0.223-0.001-0.391-0.003-0.502 c-0.003-0.111-0.014-0.242-0.031-0.393c-0.017-0.15-0.042-0.257-0.073-0.319c-0.03-0.062-0.076-0.135-0.142-0.222 c-0.064-0.085-0.142-0.143-0.231-0.176c-0.09-0.029-0.205-0.062-0.348-0.096c-0.142-0.034-0.3-0.055-0.475-0.062 c-0.175-0.009-0.385-0.013-0.633-0.013c-0.52,0-0.924,0.038-1.214,0.113c-0.291,0.075-0.501,0.2-0.63,0.376 c-0.093,0.177-0.139,0.577-0.139,1.199v3.919c0,0.425,0.149,0.721,0.447,0.89s0.813,0.253,1.543,0.253 c0.726,0,1.225-0.064,1.497-0.193c0.293-0.104,0.438-0.628,0.438-1.571L326.492,56.047z","M336.268,61.965h-1.202l-0.248-1.221c-0.154,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.994,0.268-1.771,0.268 c-0.514,0-0.936-0.052-1.265-0.152s-0.591-0.271-0.788-0.509c-0.194-0.237-0.329-0.529-0.404-0.874s-0.111-0.79-0.111-1.334 c0-0.243,0.043-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232 c0.263-0.059,0.581-0.103,0.953-0.137c0.373-0.033,0.736-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311 c0-0.263-0.124-0.446-0.37-0.548c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031 c-0.222,0.02-0.391,0.081-0.505,0.182c-0.115,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.029,0.284-0.034,0.554 c-0.005,0.098-0.008,0.176-0.008,0.233l-1.18-0.048c-0.01-0.083-0.016-0.204-0.016-0.365c0-0.348,0.05-0.642,0.15-0.883 c0.1-0.241,0.229-0.43,0.39-0.567c0.159-0.138,0.378-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.824-0.146 c0.275-0.022,0.614-0.032,1.02-0.032c0.617,0,1.119,0.048,1.505,0.145c0.386,0.096,0.702,0.268,0.948,0.518 c0.249,0.248,0.419,0.565,0.513,0.952c0.097,0.387,0.144,0.889,0.144,1.513V61.965z M334.748,59.523v-1.33 c-1.013,0-1.793,0.038-2.337,0.116c-0.546,0.078-0.91,0.185-1.093,0.322s-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.128,0.191,0.522,0.287,1.181,0.287c0.56,0,1.015-0.067,1.364-0.202s0.593-0.306,0.729-0.516 C334.648,60.088,334.729,59.829,334.748,59.523z","M345.295,61.973h-1.405l-0.14-1.098c-0.133,0.41-0.424,0.714-0.875,0.911c-0.449,0.196-0.998,0.295-1.646,0.295 c-0.443,0-0.815-0.043-1.118-0.132c-0.304-0.087-0.557-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.47-0.708 s-0.188-0.643-0.231-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.001,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.081,0.458 c0.043,0.15,0.102,0.262,0.174,0.331c0.071,0.069,0.18,0.133,0.324,0.19c0.143,0.057,0.309,0.093,0.497,0.108 c0.188,0.016,0.428,0.023,0.721,0.023c0.328,0,0.61-0.023,0.84-0.069c0.233-0.047,0.416-0.108,0.55-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.068-0.129,0.113-0.256,0.135-0.38c0.02-0.125,0.03-0.28,0.03-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.536V61.973z"];var Si={l:1.065,t:.288,d:.1,lam:6,lb:.048},Vn=.5,Cr=.1875,Ps=.258,Ls=18,Hn=4,ix=Ls*Cr,tl=Cr/Ps,ca=i=>Hn+(i-1)*Ps,Is=i=>-.08+i*Cr,Ri=i=>-.08+Cr+(i-Hn)*tl,Ia=Vn-Si.l,an={u0:Hn+.067,u1:Hn+4.9,unten:.77,oben:.93,x0:Vn-.05,x1:Vn-.096},Qc=Vn-.04,T0=an.unten+.012,Ni={x:Ia-.055,d:.0135,u0:Hn+.268,unten:-.29,oben:.93,fuss:-.08+.262,stoss:[Hn+1.655,Hn+2.95],ende:Hn+4.3},rx=[[2,.205],[3,.052],[4,.205],[5,.052],[6,.205],[7,.045],[7,.205],[8,.045],[9,.205],[10,.045],[11,.205],[12,.045],[12,.215],[13,.045],[14,.205],[15,.045],[16,.205],[17,.045]],Gl=-.08+2.9,A0=Vn-1.16,sx=Hn+1,Ds=Hn+4.375,ax=9,nl={r:2.221,u:Hn-1.617,z:-.08+1.628,seit:-30.46,tief:-8.82,kipp:-4.21,fov:60.06};function ox(){let i=[],e=n=>Math.round(n*1e3)/10,t=2*Cr+Ps;return(Cr<.17||Cr>.19)&&i.push("Steigung "+e(Cr)+" cm"),(Ps<.25||Ps>.29)&&i.push("Auftritt "+e(Ps)+" cm"),Math.abs(t-.63)>.0201&&i.push("Schrittma\xDF "+e(t)+" cm"),(Si.l<.9||Si.l>1.1)&&i.push("Laufbreite "+e(Si.l)+" cm"),Math.abs(Si.lam*Si.lb-Si.t)>1e-6&&i.push("Lamellen ergeben nicht die Stufentiefe"),(Si.t-Ps<.03-1e-9||Si.t-Ps>.04)&&i.push("Unterschneidung "+e(Si.t-Ps)+" cm"),Cr-Si.d>.12&&i.push("\xD6ffnung zwischen den Stufen "+e(Cr-Si.d)+" cm"),(an.oben<.9||Ni.oben<.9)&&i.push("Gel\xE4nder zu niedrig"),i}var nE=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function Td(i){let e=[1,3,5].map(r=>nE(parseInt(i.slice(r,r+2),16)/255)),t=r=>{let s=Math.min(...r),a=s<.08?s-6.25*s*s:.04;r=r.map(u=>u-a);let o=Math.max(...r);if(o<.76)return r;let l=1-.0576/(o+.24-.76);r=r.map(u=>u*l/o);let h=1-1/(.15*(o-l)+1);return r.map(u=>hi(u,l,h))},n=e.slice();for(let r=0;r<80;r++){let s=t(n);n=n.map((a,o)=>Math.max(0,a+(e[o]-s[o])*.7))}return Vi(n[0],n[1],n[2])}function g1(i,e,{u:t,z:n,breite:r,order:s=62}){let a=r/345.584,o=8,l=wd(Math.round(345.584*o)+16,Math.round(64.975*o)+16,A=>{A.translate(8,8),A.scale(o,o),A.globalCompositeOperation="lighter",A.fillStyle="#ff0000",m1.forEach(y=>A.fillRect(...y)),nx.forEach(y=>A.fill(new Path2D(y))),A.fillStyle="#00ff00",ex.forEach(y=>{A.beginPath(),y.forEach((p,k)=>k?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1])),A.closePath(),A.fill()}),A.fillStyle="#0000ff",tx.forEach(y=>A.fill(new Path2D(y)))},!1);l.generateMipmaps=!0,l.minFilter=ms,l.anisotropy=8;let h=A=>({value:A}),u={stufen:h(0),tritt:h(0),wort:h(0),unter:h(0),hell:h(0),da:h(0),sonne:h(0),kantig:h(0),licht:h(0)},v=new Ar;v.name="Tafel",v.matrixAutoUpdate=!1,v.visible=!1,i.szene.add(v);let x={tL:{value:l},uStufen:u.stufen,uTritt:u.tritt,uWort:u.wort,uUnter:u.unter,uHellW:u.hell,uDa:u.da,uKanteU:{value:-99},uDicke:{value:0},uKante:{value:1},cRot:{value:Td("#E30613")},cGrau:{value:Td("#EDEDED")},uSoL:u.sonne,uKS:u.kantig,uLichtB:u.licht},_=e.fuerTafel(),S=new Rn(new Ai(9,9,1,1),new nn({name:"Tafel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{..._.uni,...x},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_.glsl+`
      uniform sampler2D tL; uniform float uStufen, uTritt, uWort, uUnter, uHellW, uDa, uKanteU, uDicke, uKante, uSoL, uKS, uLichtB; uniform vec3 cRot, cGrau; varying vec2 p;
      const float BU[11] = float[11](76.0, 111.4, 125.7, 154.2, 182.8, 208.3, 238.2, 267.0, 295.6, 324.2, 400.0);      /* linke R\xE4nder der zehn Buchstaben */
      void main() { float px = max(fwidth(p.x), fwidth(p.y)); vec3 P = vec3(${Vn.toFixed(4)}, ${(-t).toFixed(4)} - p.x, ${n.toFixed(4)} + p.y), N = vec3(-1.0, 0.0, 0.0);
        float kante = p.y - uKanteU, dickE = uDicke;
        /* Die Wand steht hinten auf einer Eichenstufe: Trittfl\xE4che (schr\xE4g von oben gesehen, darum schmal), runde Vorderkante mit Glanz, Stirn, darunter Schatten und warmes Licht wie auf der Treppe */
        float auft = dickE * .62, unter = dickE * 1.9;
        if (kante < auft && dickE > 0.0) { if (kante < -dickE - unter) discard;
          if (kante < -dickE) { float d = (-dickE - kante) / unter, quer = .80 + .20 * smoothstep(5.0, 1.0, abs(p.x)), leiste = exp(-qd((d - .035) / .022)), d1 = clamp(1.0 - d, 0.0, 1.0), schein = d1 * d1 * d1 * .62; gl_FragColor = vec4(vec3(1.0, .70, .38) * (leiste * 2.4 + schein * .85) * quer * uKante, uDa * clamp(leiste + schein * 1.1, 0.0, 1.0)); return; }
          bool auf_ = kante >= 0.0; float t = auf_ ? kante / auft : -kante / dickE; float kS = auf_ ? 7.0 : 3.0; vec2 q = vec2(p.x * .06 / dickE, t * (auf_ ? .13 : .06));      /* Meter auf der Stufe: Die Kante ist 6 cm stark */
          /* Dieselbe Eiche wie die Stufen: enge, fast gerade Jahrringe (2 bis 4 mm), Faserb\xFCndel, kurze dunkle Poren, graubeige. Alles rechnet in Bildpunkten mit: Was feiner w\xE4re, wird blasser statt zu flimmern */
          float y = q.y + .010 * pn(vec3(q.x * 1.1, q.y * 5.0, kS)) + .0016 * pn(vec3(q.x * 9.0, q.y * 40.0, kS)), r = y / .0031, fr = max(fwidth(r), 1e-4), rf = fract(r), ringe = (smoothstep(0.0, .62, rf) * (1.0 - smoothstep(.86, 1.0, rf)) - .45) * (1.0 - smoothstep(.30, .75, fr));
          float buendel = pn(vec3(q.x * 2.4, y * 150.0, kS + 2.0)) - .5, breit_ = pn(vec3(q.x * .8, y * 46.0, kS + 5.0)) - .5, faser = (pn(vec3(q.x * 14.0, y * 620.0, kS + 9.0)) - .5) * (1.0 - smoothstep(.0006, .0018, fwidth(q.y)));
          vec3 h = mix(vec3(.45, .33, .21), vec3(.69, .55, .38), clamp(.52 + .30 * ringe + .44 * buendel + .36 * breit_ + .34 * faser, 0.0, 1.0));
          { vec2 z = vec2(q.x / .017, y / .0026), pf = max(fwidth(z), vec2(1e-4)); float sp = floor(z.y), v = ph(vec3(sp, 3.0, kS)), x = z.x + v * 7.0, k = floor(x), zz = ph(vec3(sp, k, kS + 1.0)), dy = abs(fract(z.y) - .25 - .5 * v), b = max(.13, pf.y * .55), por = smoothstep(b * 1.3, b * .5, dy) * min(1.0, .13 / b) * (.55 + .9 * clamp(breit_ + .5, 0.0, 1.0)) * smoothstep(0.0, .06, fract(x)) * (1.0 - smoothstep(.25 + .5 * zz, .35 + .6 * zz, fract(x))) * step(.55, zz); h *= 1.0 - vec3(.30, .33, .36) * por; }
          if (auf_) h *= (1.16 - .10 * t) * (1.0 - .62 * smoothstep(.55, 1.0, t) * smoothstep(.55, 1.0, t)) ;      /* hinten liegt der Schatten der Wand */
          else { float rund = smoothstep(0.0, .11, t), un = smoothstep(.86, 1.0, t); h *= mix(1.42, .70, rund) * (1.0 - .16 * t) * (1.0 - .55 * un); h += vec3(1.0, .93, .82) * .20 * exp(-qd((t - .035) / .035)); }
          gl_FragColor = vec4(h * uKante, uDa); return; }
        /* genau das Wei\xDF der echten Wand (licht.js, wandWeiss) */
        vec3 wa = wandWeiss(P, uTon, px); float kw = kante - auft, unten = smoothstep(.0, .5, kw); wa *= mix(1.0, mix(.84, 1.0, unten * .6 + .4 * smoothstep(0.0, .05, kw)), uKS);      /* dunkler zur Kante hin */
        vec2 q = vec2(p.x / ${a.toFixed(6)} + ${(345.584/2).toFixed(3)}, ${(64.975/2).toFixed(3)} - p.y / ${a.toFixed(6)});
        /* Der Name kommt Buchstabe f\xFCr Buchstabe, die Zeile darunter Wort f\xFCr Wort: Jeder sinkt ein kleines St\xFCck und sitzt */
        float bild = step(q.x, 70.0), nr = 0.0, oben = step(q.y, 44.0); if (bild < .5) { if (oben > .5) { for (int i = 1; i < 10; i++) nr += step(BU[i], q.x); } else nr = step(152.0, q.x) + step(256.0, q.x); }
        float zeit = bild > .5 ? 1.0 : oben > .5 ? (uWort * 11.6 - nr) / 1.6 : (uUnter * 3.9 - nr) / 1.4, kommt = smoothstep(0.0, .55, zeit), sinkt = 1.0 - smoothstep(0.0, 1.0, zeit), klick = exp(-qd((zeit - .95) / .22)) * step(uWort, .9999);
        vec2 qs = q + vec2(0.0, 5.0 * sinkt * sinkt); 
        #define BILD(z) texture2D(tL, vec2((z.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (z.y + 1.0) / ${(64.975+2).toFixed(3)}))
        vec2 uv = (qs + 1.0) / vec2(${(345.584+2).toFixed(3)}, ${(64.975+2).toFixed(3)}); float drin = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); vec3 m = BILD(qs).rgb * drin;
        /* kleiner Schatten, solange ein Buchstabe noch vor der Wand schwebt */
        if (bild < .5 && sinkt > .002 && kommt > .002) { vec2 qd = qs - vec2(0.0, 3.0 + 7.0 * sinkt); vec3 sd = texture2D(tL, vec2((qd.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (qd.y + 1.0) / ${(64.975+2).toFixed(3)}), 3.0).rgb; wa *= 1.0 - .34 * kommt * sinkt * (sd.b + sd.r) * drin; }
        /* Solange die vier Balken noch Eiche sind, liegen sie als Holz vor der Wand und werfen einen weichen Schatten; schwarz sind sie dann Teil der Wand */
        if (bild > .5 && uLichtB > .002) { vec2 qd = q + vec2(-1.0, -2.4); float sd = texture2D(tL, vec2((qd.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (qd.y + 1.0) / ${(64.975+2).toFixed(3)}), 2.4).r; wa *= 1.0 - .26 * sd * uLichtB * (1.0 - uStufen); }
        float a = m.r * mix(kommt, uStufen, bild), g = m.g * uTritt, r = m.b * kommt; vec3 c = mix(wa, vec3(0.0), a); c = mix(c, cGrau, g); c = mix(c, cRot * (1.0 + .5 * klick * bild), r);
        /* Zum Schluss zieht einmal Sonnenlicht dar\xFCber: Vor dem Streif liegt die Wand einen Hauch im Schatten, dahinter bleibt sie hell. Nur die Wand: Die Farben des Logos bleiben immer genau, wie sie sind */
        float so = (p.x + p.y * .55) / ${(345.584*a).toFixed(4)} + .5, vorn = mix(-.75, 1.75, uSoL), hin = smoothstep(vorn + .05, vorn - .05, so), frei = 1.0 - max(a, max(g, r)); c *= mix(1.0, mix(.90, 1.0, hin), smoothstep(0.0, .15, uSoL) * frei);
        float streif = (exp(-qd((so - vorn + .16) / .075)) + .6 * exp(-qd((so - vorn + .36) / .05))); c += vec3(1.0, .90, .70) * streif * .10 * frei;
        /* Vier Stufen aus Eiche: Jeder der vier Balken ist erst eine Stufe von vorn (ge\xF6lte Eiche, Faser l\xE4ngs), dann wird er schwarz wie im Logo */
        float li = m.r * bild * uLichtB; if (li > .002) { float kb = q.y < 14.0 ? 3.0 : q.y < 31.0 ? 2.0 : q.y < 48.5 ? 1.0 : 0.0, y0 = kb < .5 ? 52.386 : kb < 1.5 ? 35.086 : kb < 2.5 ? 17.782 : .48;
          vec3 lf = eichenBalken(tHolz, vec2((q.x - .034 - kb * 16.668) * ${a.toFixed(6)}, (y0 + 9.552 - q.y) * ${a.toFixed(6)}), kb); c = mix(c, lf * (1.0 - a), li); }      /* Aus dem Holz wird ohne Umweg \xFCber Wei\xDF das Schwarz der Balken */
        gl_FragColor = vec4(min(c, vec3(6.0)), max(uDa, max(max(a, li), max(g, r)))); }`}));return S.name="Tafel",S.renderOrder=s,S.frustumCulled=!1,v.add(S),{tafel:v,wand:S,wert:u,s:a,U:x,uL:t,zL:n,balken:A=>{let[y,p,k,F]=m1[A];return[t+(y+k/2-345.584/2)*a,n+(64.975/2-p-F/2)*a,k*a,F*a]}}}var v1=(i,e,t)=>new ne(i,e,t),Mt=i=>(Math.round(i*1e5)/1e5).toFixed(5),fo=Math.hypot(1,tl),R0=`
  float qd(float a) { return a * a; }
  vec3 nz(vec3 a) { return a / max(length(a), 1e-5); }      /* wie normalize, aber nie durch Null */
  float ph(vec3 p) { p = fract(p * vec3(.1031, .1130, .1370)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float pn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(ph(i), ph(i + vec3(1., 0., 0.)), f.x), mix(ph(i + vec3(0., 1., 0.)), ph(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(ph(i + vec3(0., 0., 1.)), ph(i + vec3(1., 0., 1.)), f.x), mix(ph(i + vec3(0., 1., 1.)), ph(i + vec3(1.)), f.x), f.y), f.z); }
  float kasten(float d, float halb, float rand) { rand = max(rand, 1e-4); return 1.0 - smoothstep(halb - rand, halb + rand, abs(d)); }      /* weich begrenzter Streifen: 1 innen, 0 au\xDFen */
  vec3 wandWeiss(vec3 P, vec3 ton, float px) { return ton * (.985 + .030 * (pn(P * 2.3) - .5) + .034 * (pn(P * 9.0) - .5) + .10 * (pn(P * 160.0) - .5) * (1.0 - smoothstep(.0025, .010, px))); }
`,Ad=`
  const vec3 HOLZ_M = vec3(.492, .333, .182);
  vec3 eicheTon(vec3 a) { return max((HOLZ_M + (a - HOLZ_M) * .50) * vec3(1.06, .90, 1.00), vec3(.01)); }
`,x1=Ad+`uniform float uFotoDa; vec3 eichenBalken(sampler2D t, vec2 m, float k) { vec3 a = eicheTon(mix(HOLZ_M, texture2D(t, vec2(m.x + k * .37 + .11, .31 + k * .13 + m.y * 4.0)).rgb, uFotoDa)); return a * (.84 + .22 * smoothstep(0.0, .06, m.y)); }
`,y1=`
  uniform float uTag, uLed, uWiderschein, uGrund, uWeiss; uniform vec2 uLicht; uniform vec3 uOrt, uTon; uniform vec4 uPunkt; uniform float uDunkel; uniform float uSitz[${Ls}];
  ${R0} ${Ad}
  /* Auf Wunsch dunkles Holz: Die Zeichnung bleibt, der Ton wird der von \u201EKragarmtreppe 13 mit Edelstahl\u201C */
  vec3 holzWahl(vec3 a) { float k = dot(a, vec3(.3, .55, .15)) / .357; return mix(a, vec3(.165, .070, .036) * mix(1.0, k * k, .8), uDunkel); }
  const vec3 LA = vec3(0.0, ${Mt(1/fo)}, ${Mt(tl/fo)}), LUNTEN = vec3(0.0, ${Mt(tl/fo)}, ${Mt(-1/fo)});      /* Richtung des Bandes; rechtwinklig dazu nach unten */
  const vec3 WARM1 = vec3(1.0, .56, .27), WARM2 = vec3(1.0, .52, .27);
  float linieZ(float u) { return ${Mt(-.08+Cr)} + (u - ${Mt(Hn)}) * ${Mt(tl)}; }      /* Linie der Vorderkanten */
  /* Licht einer leuchtenden Strecke auf eine Fl\xE4che (n = Normale): genaue L\xF6sung. S0 = Ort bei u = HL.u0, weich = kleinster Abstand zum Quadrat */
  float strecke(vec3 q, vec3 n, vec3 S0, float weich, out vec3 zu) { vec3 w = S0 - q; float ta = dot(w, LA); vec3 wp = w - ta * LA; float d2 = dot(wp, wp) + weich; zu = wp / sqrt(d2);
    float t1 = ta + (uLicht.x - ${Mt(an.u0)}) * ${Mt(fo)}, t2 = ta + (uLicht.y - ${Mt(an.u0)}) * ${Mt(fo)}; if (t2 <= t1) return 0.0; float r1 = sqrt(d2 + t1 * t1), r2 = sqrt(d2 + t2 * t2), a = dot(n, wp) / d2, b = dot(n, LA);
    return max((a * t2 - b * (d2 + 0.0) / d2) / r2 - (a * t1 - b) / r1, 0.0); }
  /* Das Lichtband (strahlt nach unten, das Brett davor h\xE4lt es vom Raum ab) und der Widerschein der hellen Ziegel darunter */
  vec3 ledLicht(vec3 q, vec3 n, float nah) { vec3 zu; float e1 = strecke(q, n, vec3(${Mt(Qc)}, ${Mt(an.u0)}, ${Mt(Ri(an.u0)+T0)}), .00025, zu); e1 *= smoothstep(-.02, .42, dot(-zu, LUNTEN)) * nah;
    float e2 = strecke(q, n, vec3(${Mt(Vn-.01)}, ${Mt(an.u0)}, ${Mt(Ri(an.u0)+T0-.2)}), .035, zu);
    vec3 pl = uPunkt.xyz - q; float pd = dot(pl, pl) + .0016, pk = uPunkt.w * max(dot(n, pl) / sqrt(pd) + .05, 0.0) * .011 / pd;      /* das Licht der Linie, bevor sie im Handlauf ist */
    return WARM1 * min(pk, 3.0) + uLed * (WARM1 * .135 * e1 + WARM2 * (.062 * e2 + .010 * uWiderschein * (1.0 + .5 * n.z))); }
  const vec3 FENSTER = vec3(-.4774, -.7957, .3713), TUERM = vec3(${Mt(Vn-2)}, ${Mt(Ds)}, ${Mt(-.08+1.4)});
  /* Tageslicht: weiches Licht des Raums, ein gro\xDFes Fenster hinter uns, die hellen Glast\xFCren hinten */
  vec3 tagLicht(vec3 q, vec3 n) { vec3 l = TUERM - q; float d2 = dot(l, l), k = max(.22 + .78 * dot(n, FENSTER), 0.0);
    return mix(vec3(.37, .345, .32), vec3(.52, .515, .505), n.z * .5 + .5) + vec3(1.0, .965, .90) * .62 * k * k + vec3(.97, 1.0, .94) * 1.35 * max((dot(n, l) / sqrt(d2) + .12) / 1.12, 0.0) / (1.0 + .42 * d2); }
  vec3 nachtGrund(vec3 n) { return vec3(.046, .047, .052) * (.8 + .4 * n.z) * uGrund * (1.0 - uTag); }
  /* Was sich spiegelt: hinten die hellen T\xFCren, sonst der ruhige Raum. r = Rauheit */
  vec3 spiegelBild(vec3 q, vec3 R, float r) { vec3 c = mix(vec3(.24, .20, .16), vec3(.44, .44, .43), smoothstep(-.35 - r, .35 + r, R.z)) * uTag + vec3(.10, .060, .034) * uWiderschein * uLed * (1.0 - .7 * uTag);
    if (R.y > .02) { float t = (${Mt(Ds)} - q.y) / R.y; vec2 h = q.xz + R.xz * t; float w = .03 + r * min(t, 4.0) * .8; c = mix(c, vec3(1.0, 1.02, .95) * 1.15 * uTag + vec3(.016, .019, .024) * uGrund, kasten(h.x - ${Mt(Vn-2.3)}, 2.3, w) * kasten(h.y - ${Mt(-.08+1.38)}, 1.38, w) * smoothstep(.02, .10, R.y)); }
    { float k = max(dot(R, FENSTER), 0.0); c += vec3(1.0, .97, .92) * .9 * uTag * smoothstep(.72 - r * .5, .86 + r * .1, k) / (1.0 + 3.0 * r); }
    return c; }
  /* Wie viel eine raue Fl\xE4che im flachen Blick spiegelt (N\xE4herung von Karis): x = Anteil am Grundglanz, y = Zugabe */
  vec2 glanzAnteil(float r, float ndv) { vec4 c0 = vec4(-1.0, -.0275, -.572, .022), c1 = vec4(1.0, .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * ndv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
`;function lx(i){let e={value:0},t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy?i.renderer.capabilities.getMaxAnisotropy():1),n=0,r=h=>{let u=new Hi;return u.wrapS=u.wrapT=$o,u.anisotropy=t,u.generateMipmaps=!0,u.minFilter=ms,u.magFilter=Zi,h&&(u.colorSpace=Ti),u},s=r(!0),a=r(!1),o=(h,u)=>{let v=new Image;v.onload=()=>{h.image=v,h.needsUpdate=!0,++n===2&&(e.value=1)},v.src=u},l=document.createElement("script");return l.src="bilder/ziegel-fotos.js",l.async=!0,l.onload=()=>{let h=window.__miZiegel;h&&(o(s,h.farbe),o(a,h.relief))},document.head.appendChild(l),{farbe:{value:s},relief:{value:a},da:e}}function cx(i,e,t,n){let r=H=>({value:H}),s={tag:r(0),led:r(1),licht:r(new lt(an.u0,an.u0)),widerschein:r(0),grund:r(0),weiss:r(0),schale:r(1),raumDa:r(0),handAn:r(1),hand:r(1),glas:r(1),stahl:r(0),dunkel:r(0),punkt:r(new ni(0,0,0,0)),ort:r(e.position),ton:r(Td("#FCFBF9")),sitz:r(new Array(Ls).fill(1))},a={uTag:s.tag,uLed:s.led,uLicht:s.licht,uWiderschein:s.widerschein,uGrund:s.grund,uWeiss:s.weiss,uPunkt:s.punkt,uDunkel:s.dunkel,uSchale:s.schale,uRaumDa:s.raumDa,uOrt:s.ort,uTon:s.ton,uSitz:s.sitz},o="uniform vec3 uOrt; varying vec3 vP; varying vec3 vW; varying vec3 vN; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * q; }",l=`uniform float uRaumDa, uSchale; varying vec3 vP; varying vec3 vW; varying vec3 vN;
`,h=(H,je,le={},Te={})=>new nn({name:H,transparent:!0,uniforms:{...a,...le},vertexShader:Te.vs||o,fragmentShader:y1+(Te.vs?"":l)+je,...Te.material||{}}),u=(H,je,le,Te)=>{let rt=new Rn(je,le);return rt.name=H,rt.renderOrder=Te,rt.frustumCulled=!1,e.add(rt),rt},v=Si.t,x=Si.d,_=Si.l,S=new Ai(26,26);S.translate(0,-Hn,-.08);let A=u("Boden",S,h("Boden",`
    uniform sampler2D tFarbe; uniform float uFotoDa;
    void main() { vec3 q = vec3(vP.x, -vP.y, vP.z); float weit = length(cameraPosition - vW), a = 1.0 - smoothstep(7.0, 11.5, length(q.xy - vec2(0.0, ${Mt(Hn+1)}))); if (a < .004) discard; float px = max(fwidth(q.x), .00005), pu = max(fwidth(q.y), .00005);
      float b = (q.x - .061) / .200, nr = floor(b), fq = fract(b), h1 = ph(vec3(nr, 3.0, 7.0)), len = 1.9, l = (q.y + h1 * 7.0) / len, ln = floor(l), fl = fract(l), h2 = ph(vec3(nr, ln, 5.0)), h3 = ph(vec3(nr, ln, 9.0));
      vec2 uv = vec2(q.y * .8 + h2 * 5.0, h3 + fq * .7); vec3 A = mix(HOLZ_M, texture2D(tFarbe, uv).rgb, uFotoDa); A = HOLZ_M + (A - HOLZ_M) * .36; A = mix(A, vec3(dot(A, vec3(.30, .55, .15))), .34) * vec3(.90, .87, .86) * (.88 + .24 * h2) * (vec3(1.0) + vec3(.03, 0.0, -.04) * (h3 - .5));
      float fuge = (1.0 - smoothstep(.0008, .0008 + px * 1.2, min(fq, 1.0 - fq) * .200)) * min(1.0, .0026 / px) + (1.0 - smoothstep(.0008, .0008 + pu * 1.2, min(fl, 1.0 - fl) * len)) * min(1.0, .0026 / pu); A *= 1.0 - .20 * min(fuge, 1.0);
      float sch = 1.0, schL = 1.0;
      for (int j = 0; j < 9; j++) { float fj = float(j), hz = fj * ${Mt(Cr)} + ${Mt(Cr-x)}, rd = .05 + hz * .42, uc = ${Mt(Hn+v/2)} + fj * ${Mt(Ps)}, d = uSitz[j] * kasten(q.x - ${Mt(Vn-_/2)}, ${Mt(_/2)}, rd) * kasten(q.y - uc, ${Mt(v/2)}, rd); sch *= 1.0 - d * .46 / (1.0 + 2.1 * hz); schL *= 1.0 - .42 * d; }
      sch *= 1.0 - .22 * exp(-max(${Mt(Vn)} - q.x, 0.0) / .22);
      float leiste = 1.0 - smoothstep(.007, .007 + px * 1.5, ${Mt(Vn)} - q.x);      /* dunkle Fuge an der Wand */
      vec3 n = vec3(0.0, 0.0, 1.0), licht = tagLicht(q, n) * uTag * sch + ledLicht(q, n, .55) * schL + nachtGrund(n) * sch, c = A * licht * (1.0 - .8 * leiste);
      vec3 V = nz(cameraPosition - vW); V.y = -V.y; vec3 R = reflect(-V, n); vec2 ab = glanzAnteil(.42, max(V.z, 0.0)); c += spiegelBild(q, R, .34) * (.04 * ab.x + ab.y) * mix(1.0, sch, .7);
      c = mix(c, uTon * .46 * sch, uWeiss * .55);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a * uRaumDa); }`,{tFarbe:t.farbe,uFotoDa:t.da}),40),y=Hn-6,p=Hn+9,k=-.08+11,F=new On;F.setAttribute("position",new Pt(new Float32Array([Vn,-y,k,Vn,-p,k,Vn,-y,-.08,Vn,-p,-.08]),3)),F.setAttribute("normal",new Pt(new Float32Array([-1,0,0,-1,0,0,-1,0,0,-1,0,0]),3)),F.setIndex([0,2,1,2,3,1]);let C=u("Ziegelwand",F,h("Ziegelwand",`
    uniform sampler2D tZF, tZR; uniform float uZDa, uHandAn;
    void main() { vec3 q = vec3(vP.x, -vP.y, vP.z); float u = q.y, z = q.z, px = max(fwidth(u), fwidth(z));
      float a = smoothstep(${Mt(y)}, ${Mt(y+2)}, u) * (1.0 - smoothstep(${Mt(p-3)}, ${Mt(p)}, u)) * (1.0 - smoothstep(${Mt(k-2.5)}, ${Mt(k)}, z)) * uRaumDa; if (a < .004) discard;
      vec2 uv = vec2(u - ${Mt(Hn)} + .83, z - ${Mt(-.08)}) / 3.0; vec3 A = mix(vec3(.47, .41, .345), texture2D(tZF, uv).rgb, uZDa), r = mix(vec3(.5, .5, 1.0), texture2D(tZR, uv).rgb, uZDa);
      A = mix(vec3(.56, .475, .41), A, .68) * (.93 + .14 * pn(vec3(u * .9, z * .9, 4.0))) * vec3(1.03, 1.0, .985);      /* gro\xDFe, ruhige Unterschiede \xFCber die ganze Wand: Die Kachel (3 m) wiederholt sich nicht sichtbar */
      vec2 ne = (r.rg - .502) * 2.4; vec3 n = nz(vec3(-1.0, -ne.x, -ne.y)), n0 = vec3(-1.0, 0.0, 0.0); float hohl = r.b;
      /* Schatten der Stufen: eng an der Stufe und weich darunter */
      float sch = 1.0, j0 = floor((u - ${Mt(Hn)}) / ${Mt(Ps)}) - 2.0;
      for (int k = 0; k < 5; k++) { int j = int(j0) + k; if (j < 0 || j >= ${Ls}) continue; float s = uSitz[j]; if (s <= .001) continue; float fj = float(j), uc = ${Mt(Hn+v/2)} + fj * ${Mt(Ps)}, zu = ${Mt(-.08+Cr-x)} + fj * ${Mt(Cr)}, unter = zu - z, kern = kasten(u - uc, ${Mt(v/2+.003)}, .004) * kasten(unter + ${Mt(x/2)}, ${Mt(x/2+.003)}, .004);
        sch *= 1.0 - s * .75 * kern; sch *= 1.0 - s * .46 * kasten(u - uc - .02, ${Mt(v/2)}, .05 + .12 * max(unter, 0.0)) * smoothstep(-.02, .008, unter) * exp(-max(unter, 0.0) / .13); sch *= 1.0 - s * .16 * kasten(u - uc, ${Mt(v/2)}, .05) * smoothstep(${Mt(-x-.05)}, ${Mt(-x)}, unter) * (1.0 - smoothstep(${Mt(-x)}, ${Mt(-x+.01)}, unter)); }
      float zl = linieZ(u), frei = smoothstep(${Mt(Hn-.2)}, ${Mt(Hn+.5)}, u); sch *= 1.0 - .20 * frei * smoothstep(0.0, .5, zl - .1 - z);                    /* unter der Treppe kommt weniger Licht an die Wand */
      float kehle = (1.0 - .20 * exp(-(z - ${Mt(-.08)}) / .16)) * (1.0 - .18 * exp(-max(${Mt(Ds)} - u, 0.0) / .25) * step(u, ${Mt(Ds)}) * step(z, ${Mt(Gl)}));
      float ueberH = z - (zl + ${Mt(an.oben)}), hlDa = smoothstep(${Mt(an.u0-.06)}, ${Mt(an.u0+.03)}, u) * uHandAn; sch *= 1.0 - .30 * hlDa * smoothstep(-.10, 0.0, ueberH) * exp(-max(ueberH, 0.0) / .035);      /* hinter dem Handlauf */
      /* Tageslicht im Relief: einmal f\xFCr die ebene Wand, das Relief kommt als Verh\xE4ltnis dazu (kr\xE4ftiger, als das weiche Licht es zeichnen w\xFCrde) */
      vec3 tl = tagLicht(q, n0); float rel = 1.0 + .46 * dot(vec3(0.0, -ne.x, -ne.y), nz(vec3(0.0, .55, .80))); rel = clamp(rel, .5, 1.4);
      vec3 E = tl * uTag * rel * sch * kehle * mix(.84, 1.12, smoothstep(${Mt(Hn-3.2)}, ${Mt(Hn+2)}, u)) * mix(.72, 1.0, hohl);
      float ledSch = mix(1.0, .45, frei * smoothstep(.02, .20, zl - .08 - z));      /* die Stufen stehen dem Lichtband im Weg */
      E += ledLicht(q, nz(mix(n0, n, .72)), 1.0) * mix(.5, 1.0, hohl) * ledSch * mix(1.0, sch, .6) + nachtGrund(n) * hohl;
      vec3 c = A * E;
      if (uWeiss > .001) { vec3 wb = wandWeiss(vP, uTon, px); vec3 lit = wb * sch * mix(.93, 1.0, smoothstep(.2, 2.8, z)); c = mix(c, lit, uWeiss); }
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{tZF:n.farbe,tZR:n.relief,uZDa:n.da,uHandAn:s.handAn}),41),K=Vn-9,X=new On;X.setAttribute("position",new Pt(new Float32Array([Vn,-Ds,Gl,K,-Ds,Gl,Vn,-Ds,-.08,K,-Ds,-.08]),3)),X.setAttribute("normal",new Pt(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),X.setIndex([0,2,1,2,3,1]);let j=u("Glast\xFCren",X,h("Glast\xFCren",`
    void main() { vec3 q = vec3(vP.x, -vP.y, vP.z); float r = ${Mt(Vn)} - q.x, z = q.z - ${Mt(-.08)}, px = max(fwidth(r), fwidth(z)), a = uRaumDa * uSchale * (1.0 - smoothstep(7.0, 8.8, r)); if (a < .004) discard; vec3 n = vec3(0.0, -1.0, 0.0);
      float k = .5 * sin(r * 1.35 + 2.1) + .5, wolke = pn(vec3(r * .9, z * .8, 2.0)) * .6 + pn(vec3(r * 2.1, z * 1.7, 8.0)) * .4;
      /* durch das satinierte Glas: weich verschwommener Garten, unten grauer, zur Wand hin gelbgr\xFCn */
      vec3 tag = mix(vec3(.60, .645, .60), vec3(1.0, 1.0, .97), smoothstep(.25, 1.25, z + .5 * wolke)); tag = mix(tag, vec3(.88, .94, .70), .55 * exp(-qd((r - .75 - .35 * (wolke - .5)) / .42)) * smoothstep(.5, 1.3, z) * (1.0 - smoothstep(2.0, 2.7, z))); tag *= .88 + .16 * smoothstep(.1, 1.5, r); tag = mix(tag, vec3(.80, .82, .80), smoothstep(2.1, 2.76, z) * .35);
      float fl = mod(r + .02, 1.19), st = kasten(fl - .045, .045, .002 + px) * step(.5, r); tag = mix(tag, vec3(.86, .89, .88), .42 * st); tag *= 1.0 - .28 * (1.0 - smoothstep(0.0, .003 + px, abs(fl - .09))) * step(.5, r) * min(1.0, .006 / px);
      vec3 nacht = vec3(.019, .022, .022) * uGrund + ledLicht(q, n, .5) * .30 + vec3(.10, .070, .042) * uWiderschein * uLed * .10 * (.4 + wolke);
      vec3 c = tag * .97 * uTag + nacht * (1.0 - uTag);
      float schiene = kasten(z - 2.795, .035, px), leiste = 1.0 - smoothstep(.006, .006 + px, z), licht_ = .5 + .5 * smoothstep(2.76, 2.83, z); vec3 hell = tagLicht(q, n) * uTag + ledLicht(q, n, .4) + nachtGrund(n);
      c = mix(c, vec3(.40, .40, .40) * hell * licht_, schiene); c = mix(c, vec3(.78, .77, .75) * hell * .8, step(2.83, z)); c = mix(c, vec3(.012), leiste); c *= 1.0 - .5 * exp(-qd((z - 2.758) / .004)) * min(1.0, .006 / px);
      c *= 1.0 - .30 * exp(-r / .05);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`),41),ee=(H,je,le,Te,rt,tt)=>{let ln=new ps(je-H,Te-le,tt-rt);return ln.translate((H+je)/2,-(le+Te)/2,(rt+tt)/2),ln},z=-.08+ix-.012,I=u("Decke",Ws([ee(Vn-9,A0,Hn-6,Hn+8,Gl,z),ee(A0,Vn,Hn-6,sx,Gl,z),ee(A0,Vn,Ds+.05,Hn+8,Gl,z),ee(Vn-9,Vn,Hn+7.9,Hn+8,z,z+3.2)]),h("Decke",`
    void main() { vec3 q = vec3(vP.x, -vP.y, vP.z), n = nz(vN); n.y = -n.y; float a = uRaumDa * uSchale * (1.0 - smoothstep(4.5, 6.5, ${Mt(Hn)} - q.y + .6)); if (a < .004) discard; float px = max(fwidth(q.x), max(fwidth(q.y), fwidth(q.z)));
      vec3 A = vec3(.70, .69, .67) * (.99 + .03 * (pn(q * 3.0) - .5)); float sch = 1.0; if (n.z < -.5) sch = mix(.72, 1.10, smoothstep(${Mt(Hn-2)}, ${Mt(Ds)}, q.y)) * (1.0 - .16 * exp(-max(${Mt(Ds)} - q.y, 0.0) / .25));
      if (q.z > ${Mt(z+.01)}) sch = .80; if (n.z > .5) A = vec3(.46, .34, .22); if (n.y < -.5 && q.y > ${Mt(Ds)} && q.x > ${Mt(A0)}) sch *= .42;      /* Stirn der Geschossdecke, im Schatten der Austrittsstufe */
      vec3 c = A * (tagLicht(q, n) * uTag * sch + ledLicht(q, n, .25) + nachtGrund(n));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`),42),Z=(H,je,le,Te,rt,tt=28)=>{let ln=new aa(H,H,je,tt,1);return ln.rotateZ(Math.PI/2),ln.translate(le,-Te,rt),ln},we=(H,je,le,Te,rt,tt,ln=28)=>{let Xn=new aa(je,H,le,ln,1);return Xn.rotateZ(Math.PI/2),Xn.translate(Te,-rt,tt),Xn},he=`void main() { float a = uRaumDa * uSchaleS; if (a < .004) discard; vec3 q = vec3(vP.x, -vP.y, vP.z), n = nz(vN), V = nz(cameraPosition - vW); n.y = -n.y; V.y = -V.y; vec3 R = reflect(-V, n); float ndv = max(dot(n, V), 0.0);
      bool teller = abs(n.x) > .8; float strich = .94 + .14 * (pn(teller ? vec3(vP * 420.0) : vec3(vP.x * 1400.0, vP.y * 20.0, vP.z * 20.0)) - .5);
      /* flache Seiten: fein geb\xFCrstet, der Glanz zieht sich in die L\xE4nge */
      vec3 s = spiegelBild(q, R, teller ? .30 : .16), F = vec3(.52, .515, .50); F += (1.0 - F) * pow(1.0 - ndv, 5.0);
      /* Rundes Metall: oben hell, in der Mitte eine dunkle Zone, unten ein schmaler Glanz vom Boden */
      vec3 c = s * F * strich * (teller ? .78 : mix(.10, 1.25, qd(smoothstep(-.55, .75, n.z)) + .55 * exp(-qd((n.z + .35) / .16)))) + ledLicht(q, n, .5) * .30 + tagLicht(q, n) * uTag * .05; if (q.x < uGummi.x && q.x > uGummi.y) c = mix(c, vec3(.05, .13, .18) * (.2 * uGrund + .8 * uTag), .85);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,Me=.36,q=[];for(let H=1;H<Ls;H++)[.075,v-.075].forEach(je=>q.push(Z(.011,Me,Vn-Me/2,ca(H)+je,Is(H)-x/2,18)));let Se=r(1),He=u("Anker",Ws(q),h("Stahl","uniform float uSchaleS; uniform vec2 uGummi;"+he,{uSchaleS:Se,uGummi:r(new lt(-99,-99))}),42),_e=Ni.x,et=Ni.d,ut=[],Be=[];rx.forEach(([H,je])=>{let le=ca(H)+je,Te=Is(H)-x/2;ut.push(Z(.024,Ia-_e-.003,(Ia+_e+.003)/2,le,Te,36),Z(.023,et+.006,_e-et/2,le,Te,36)),Be.push(Z(.024,.009,_e-et-.0075,le,Te,36),we(.024,.022,.002,_e-et-.013,le,Te,36))});let oe=r(new lt(_e+.003,_e-et-.003)),at=u("Halter",Ws(ut),h("Stahl","uniform float uSchaleS; uniform vec2 uGummi;"+he,{uSchaleS:s.glas,uGummi:oe}),45),de=u("Teller",Ws(Be),h("Stahl","uniform float uSchaleS; uniform vec2 uGummi;"+he,{uSchaleS:s.glas,uGummi:oe}),48),Ce=[];for(let H=an.u0+.28;H<an.u1;H+=.95)Ce.push(Z(.008,Vn-an.x0,(Vn+an.x0)/2,H,Ri(H)+(an.unten+an.oben)/2,14));let Je=u("Handlaufhalter",Ws(Ce),h("Stahl","uniform float uSchaleS; uniform vec2 uGummi;"+he,{uSchaleS:s.hand,uGummi:r(new lt(-99,-99))}),42),We=new ps(an.x0-an.x1,an.u1-an.u0,an.oben-an.unten,1,1,1);{let H=We.attributes.position;for(let je=0;je<H.count;je++){let le=(an.u0+an.u1)/2-H.getY(je);H.setXYZ(je,(an.x0+an.x1)/2+H.getX(je),-le,Ri(le)+(an.unten+an.oben)/2+H.getZ(je))}We.computeVertexNormals()}let Ft=u("Handlauf",We,h("Handlauf",`
    uniform sampler2D tFarbe, tRelief; uniform float uFotoDa; uniform vec3 uVersatz;
    void main() { float a = uRaumDa * uSchale; if (a < .004) discard; vec3 q = vec3(vP.x, -vP.y, vP.z), n = nz(vN), V = nz(cameraPosition - vW); n.y = -n.y; V.y = -V.y; vec3 o = q - vec3(uVersatz.x, -uVersatz.y, uVersatz.z);
      float ndv = max(dot(n, V), 0.0), h = o.z - linieZ(o.y) - ${Mt(an.unten)}, laengs = (o.y * ${Mt(1/fo)} + o.z * ${Mt(tl/fo)}), tief = o.x - ${Mt(an.x1)}, px = fwidth(h) + fwidth(tief), hh = ${Mt(an.oben-an.unten)}; bool stirn = n.y < -.75 && abs(n.z) < .3, seite = abs(n.x) > .5;
      float quer = (seite ? h : h + tief) * ${Mt(1/fo)}; vec3 A;
      if (stirn) { vec2 m = vec2(tief - .02, h - .30); float r = length(m) / .0032 + pn(vec3(m * 90.0, 2.0)) * .8, fr = fwidth(r); A = HOLZ_M * vec3(1.08, 1.04, 1.1) * (1.0 - .12 * (smoothstep(.5, .9, fract(r)) - .4) * (1.0 - smoothstep(.3, .9, fr))) * (.95 + .1 * pn(vec3(m * 30.0, 5.0))); }
      else { A = eicheTon(mix(HOLZ_M, texture2D(tFarbe, vec2(laengs * .8 + .37, quer * 3.6 + .21)).rgb, uFotoDa)); }
      /* ein Holzstopfen je Halter: So sieht man ihn auf dem Foto */
      if (seite && n.x < 0.0) { float k = (o.y - ${Mt(an.u0+.28)}) / .95, ku = (fract(k + .5) - .5) * .95, rr = length(vec2(ku, h - hh * .5 - ku * 0.0)); A *= 1.0 - .30 * (1.0 - smoothstep(0.0, .0011 + px, abs(rr - .0075))) * min(1.0, .002 / max(px, 1e-5)) * step(-.3, k); A *= mix(1.0, .93, step(rr, .0075)); }
      A = holzWahl(A);
      /* feine Fase an den langen Kanten */
      if (seite) { float e1 = h, e2 = hh - h; n = nz(n + vec3(0.0, 0.0, 1.0) * qd(clamp(1.0 - e2 / .004, 0.0, 1.0)) - vec3(0.0, 0.0, 1.0) * qd(clamp(1.0 - e1 / .004, 0.0, 1.0))); }
      float ao = seite && n.x > 0.0 ? .55 : 1.0; if (n.z < -.5) ao = .62;
      vec3 led = ledLicht(q, n, 0.0); if (n.z < -.5) led += uLed * WARM1 * .55 * smoothstep(.55, 1.0, tief / ${Mt(an.x0-an.x1)}) * step(uLicht.x - .02, q.y) * (1.0 - smoothstep(uLicht.y - .12, uLicht.y + .02, q.y));
      vec2 ab = glanzAnteil(.50, ndv); vec3 c = A * (tagLicht(q, n) * uTag * ao * .78 + led + nachtGrund(n)) + spiegelBild(q, reflect(-V, n), .48) * (.04 * ab.x + ab.y) * .8 * ao;
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{tFarbe:t.farbe,tRelief:t.relief,uFotoDa:t.da,uVersatz:r(new ne),uSchale:s.hand}),43),Ht=new On,Yt=an.unten+.002,In=an.x0+.002,Ne=an.x0+.014;Ht.setAttribute("position",new Pt(new Float32Array([In,-an.u0-.04,Ri(an.u0+.04)+Yt,Ne,-an.u0-.04,Ri(an.u0+.04)+Yt,In,-an.u1,Ri(an.u1)+Yt,Ne,-an.u1,Ri(an.u1)+Yt]),3)),Ht.setAttribute("normal",new Pt(new Float32Array(12),3)),Ht.setIndex([0,1,2,2,1,3]);let vt=u("Lichtband",Ht,h("Lichtband",`void main() { float u = -vP.y, an = smoothstep(uLicht.x - .01, uLicht.x + .03, u) * (1.0 - smoothstep(uLicht.y - .10, uLicht.y, u)), a = uRaumDa * uSchale; if (a < .004) discard; float kopf = exp(-max(uLicht.y - u, 0.0) / .16) * (1.0 - step(${Mt(an.u1-.05)}, uLicht.y));
      gl_FragColor = vec4(clamp(vec3(.10) * uTag + vec3(1.0, .78, .50) * an * min(uLed, 1.6) * (1.7 + 2.2 * kopf), 0.0, 20.0), a); }`,{uSchale:s.hand},{material:{side:gi}}),42.5),O=H=>Math.max(Ri(H)+Ni.unten,Ni.fuss),At=Hn+(Ni.fuss-Ni.unten- -.08-Cr)/tl,[Qe,Lt]=Ni.stoss,ot=.004,xn=[[[Ni.u0,Ni.fuss],[At,Ni.fuss],[Qe-ot,O(Qe-ot)],[Qe-ot,Ri(Qe-ot)+Ni.oben],[Ni.u0,Ri(Ni.u0)+Ni.oben]],[[Qe+ot,O(Qe+ot)],[Lt-ot,O(Lt-ot)],[Lt-ot,Ri(Lt-ot)+Ni.oben],[Qe+ot,Ri(Qe+ot)+Ni.oben]],[[Lt+ot,O(Lt+ot)],[Ni.ende,O(Ni.ende)],[Ni.ende,Ri(Ni.ende)+Ni.oben],[Lt+ot,Ri(Lt+ot)+Ni.oben]]],St=[],B=[];xn.forEach((H,je)=>{let le=[],Te=[];H.forEach(([En,Ii])=>le.push(_e-et/2,-En,Ii));for(let En=1;En<H.length-1;En++)Te.push(0,En,En+1);let rt=new On;rt.setAttribute("position",new Pt(new Float32Array(le),3)),rt.setAttribute("normal",new Pt(new Float32Array(le.length).map((En,Ii)=>Ii%3===0?-1:0),3)),rt.setIndex(Te),St.push(rt);let tt=[],ln=[],Xn=[],kn=[];H.forEach(([En,Ii],Er)=>{let[hr,Ci]=H[(Er+1)%H.length],wr=Math.hypot(hr-En,Ci-Ii),ha=(Ci-Ii)/wr,fa=-(hr-En)/wr,fr=Math.abs(hr-En)<1e-6,mt=fr?je===0&&En<Qe-.1?0:2:fa>0?1:3,nr=tt.length/3;[[En,Ii,-1],[En,Ii,1],[hr,Ci,-1],[hr,Ci,1]].forEach(([Zs,ir,zs])=>{tt.push(_e-et/2+zs*et/2,-Zs,ir),ln.push(0,-ha,fa),Xn.push(zs,mt)}),kn.push(nr,nr+1,nr+2,nr+2,nr+1,nr+3)});let Sn=new On;Sn.setAttribute("position",new Pt(new Float32Array(tt),3)),Sn.setAttribute("normal",new Pt(new Float32Array(ln),3)),Sn.setAttribute("aK",new Pt(new Float32Array(Xn),2)),Sn.setIndex(kn),B.push(Sn)});let P=u("Glas",Ws(St),h("Glas",`
    void main() { float a0 = uRaumDa * uSchale; if (a0 < .004) discard; vec3 q = vec3(vP.x, -vP.y, vP.z), V = nz(cameraPosition - vW); V.y = -V.y; vec3 n = vec3(V.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0), R = reflect(-V, n); float ndv = abs(V.x), fr = .045 + .955 * pow(1.0 - ndv, 5.0); fr = min(fr * 1.6, 1.0);
      /* In der Scheibe spiegelt sich der helle Raum: weiche, hohe Bahnen (Vorhang, Fenster), dazu die T\xFCren */
      float s = (q.y + R.y / max(abs(R.x), .2) * 1.6) * 1.9, bahn = .5 * exp(-qd((fract(s * .33) - .42) / .030)) + .35 * exp(-qd((fract(s * .33) - .55) / .012)) + .20 * smoothstep(.45, .8, pn(vec3(s * 1.7, 3.0, 1.0))); bahn *= smoothstep(-.9, .2, q.z - linieZ(q.y) + .1);
      vec3 sp = spiegelBild(q, R, .08) * fr + vec3(1.0, .98, .94) * bahn * (.022 + .22 * fr) * uTag + vec3(1.0, .66, .38) * fr * .03 * uWiderschein * uLed * (1.0 - uTag);
      float deckt = .22 + .10 * fr + .08 * (1.0 - ndv); vec3 gruen = mix(vec3(.012, .016, .015) * uGrund, vec3(.095, .155, .130), uTag) * deckt;
      gl_FragColor = vec4(clamp(gruen + sp, 0.0, 20.0) * a0, clamp(deckt + fr * .6, 0.0, 1.0) * a0); }`,{uSchale:s.glas},{material:{side:gi,depthWrite:!1,blending:Ta,blendSrc:Aa,blendDst:ks}}),46),me=u("Glaskanten",Ws(B),h("Glaskanten",`
    uniform float uRaumDa, uSchale; varying vec3 vP; varying vec3 vW; varying vec3 vN; varying vec2 vK;
    void main() { float a = uRaumDa * uSchale; if (a < .004) discard; vec3 q = vec3(vP.x, -vP.y, vP.z), n = nz(vN), V = nz(cameraPosition - vW); n.y = -n.y; V.y = -V.y; if (dot(n, V) < 0.0) n = -n; float ndv = max(dot(n, V), 0.0), art = floor(vK.y + .5);
      float folie = exp(-qd(vK.x / .10)), rand = smoothstep(.72, 1.0, abs(vK.x));
      /* polierte Kante: fast schwarzes Gr\xFCn. Vorn unten f\xE4llt Licht durch die lange Scheibe: Dort leuchtet sie gr\xFCn */
      float leucht = art < .5 ? 1.0 - smoothstep(${Mt(-.08+.45)}, ${Mt(-.08+.8)}, q.z + .06 * sin(q.z * 9.0)) : 0.0; vec3 kern = mix(vec3(.008, .030, .024), vec3(.05, .30, .215), leucht * .85); kern = mix(kern, kern * .35, folie); kern += vec3(.10, .19, .165) * rand * (art < .5 ? .5 : .12);
      vec3 c = kern * (.25 * uGrund + .95 * uTag) + spiegelBild(q, reflect(-V, n), .10) * (.05 + .6 * pow(1.0 - ndv, 5.0)) * .8 + vec3(1.0, .6, .32) * .012 * uWiderschein * uLed;
      if (art > 2.5) a *= .75 * (1.0 - smoothstep(-.70, -.45, vK.x));      /* die untere Kante sieht man nur durch das Glas */
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{uSchale:s.glas},{vs:"uniform vec3 uOrt; attribute vec2 aK; varying vec3 vP; varying vec3 vW; varying vec3 vN; varying vec2 vK; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vN = mat3(modelMatrix) * normal; vK = aK; gl_Position = projectionMatrix * viewMatrix * q; }",material:{side:gi}}),47),De=Ia-.004,Ye=.01,Fe=.036,Et=.016,Rt=.93,wt=[1,9,17],Cn=H=>ca(H)+v*.5,ft=[],Nt=[],Jt=(H,je,le,Te,rt,tt)=>{let ln=new ps(tt-rt,je-H,Te),Xn=ln.attributes.position;for(let kn=0;kn<Xn.count;kn++){let Sn=(H+je)/2-Xn.getY(kn);Xn.setXYZ(kn,(rt+tt)/2+Xn.getX(kn),-Sn,Ri(Sn)+le+Xn.getZ(kn))}return ln.computeVertexNormals(),ln};wt.forEach(H=>{let je=Cn(H),le=Is(H)-x-.012,Te=rt=>Ri(rt)+Rt-.02;[-1,1].forEach(rt=>{let tt=je+rt*(Et+Fe)/2;ft.push(ee(De-.045,De-.045+Ye,tt-Fe/2,tt+Fe/2,le,Te(tt))),ft.push(ee(De-.045,De+.002,tt-Fe/2,tt+Fe/2,le,le+Ye)),ft.push(ee(De-.045,De+.002,tt-Fe/2,tt+Fe/2,Is(H)+.001,Is(H)+.001+Ye))}),[.17,.35,.53,.71].forEach(rt=>[-1,1].forEach(tt=>ft.push(Z(.007,.012,De-.049,je+tt*(Et+Fe)/2,Ri(je+tt*(Et+Fe)/2)+rt,14))))}),ft.push(Jt(Cn(1)-Et/2-Fe,Cn(17)+Et/2+Fe,Rt,.05,De-.052,De-.028)),[.17,.35,.53,.71].forEach(H=>{let je=Cn(1),le=Cn(17),Te=Math.hypot(le-je,Ri(le)-Ri(je)),rt=new aa(.003,.003,Te,8,1);rt.rotateX(Math.PI/2);let tt=new li().lookAt(v1(0,-je,Ri(je)),v1(0,-le,Ri(le)),v1(0,0,1));rt.applyMatrix4(tt),rt.translate(De-.046,-(je+le)/2,(Ri(je)+Ri(le))/2+H),Nt.push(rt)});let on=u("Edelstahlgel\xE4nder",Ws([...ft,...Nt]),h("Stahl","uniform float uSchaleS; uniform vec2 uGummi;"+he,{uSchaleS:s.stahl,uGummi:r(new lt(-99,-99))}),46),Vt=[j,I],Gn=[A,C,He],cn=[at,de,P,me],Kn=[Ft,Je,vt];return{wert:s,uni:a,fuerTafel:()=>({uni:{uTon:s.ton,uSp:i.U.uSp,tHolz:t.farbe,uFotoDa:t.da},glsl:`uniform vec3 uTon; uniform vec3 uSp[7]; uniform sampler2D tHolz;
`+R0+x1}),zeig(H){Gn.forEach(Te=>{Te.visible=H});let je=H&&s.schale.value>.003;Vt.forEach(Te=>{Te.visible=je});let le=(Te,rt)=>Te.forEach(tt=>{tt.visible=H&&rt>.003});le(Kn,s.hand.value),le(cn,s.glas.value),le([on],s.stahl.value)},glasOrt(H,je=0){cn.forEach(le=>{le.position.x=H,le.position.z=je}),oe.value.set(_e+.003+H,_e-et-.003+H)},handOrt(H,je=0){Kn.forEach(le=>{le.position.x=H,le.position.z=je}),Ft.material.uniforms.uVersatz.value.set(H,0,je)}}}var po=i=>(Math.round(i*1e5)/1e5).toFixed(5);function ux(i){let e={value:0},t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy?i.renderer.capabilities.getMaxAnisotropy():1),n=0,r=h=>{let u=new Hi;return u.wrapS=$o,u.wrapT=Pc,u.anisotropy=t,u.generateMipmaps=!0,u.minFilter=ms,u.magFilter=Zi,h&&(u.colorSpace=Ti),u},s=r(!0),a=r(!1),o=(h,u)=>{let v=new Image;v.onload=()=>{h.image=v,h.needsUpdate=!0,++n===2&&(e.value=1)},v.src=u},l=document.createElement("script");return l.src="bilder/eiche-fotos.js",l.async=!0,l.onload=()=>{let h=window.__miEiche;h&&(o(s,h.farbe),o(a,h.relief))},document.head.appendChild(l),{farbe:{value:s},relief:{value:a},da:e}}function hx(){let{l:i,d:e,t}=Si,n=new Jc(i,t,e,2,.0028);return n.translate(0,0,-e/2),n}function fx(i,e,t){let{l:n,t:r,d:s,lb:a,lam:o}=Si,l=`uniform vec3 uOrt; varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC;
    void main() { vL = position; vNl = normal; mat3 m = mat3(modelMatrix); vT = m[0]; vB = m[1]; vC = m[2]; vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; gl_Position = projectionMatrix * viewMatrix * q; }`,h=y1+`
    uniform sampler2D tFarbe, tRelief; uniform float uFotoDa, uSaat, uDa, uTreppe;
    varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC;
    const float L = ${po(n)}, T = ${po(r)}, D = ${po(s)}, LB = ${po(a)};
    void main() { if (uDa < .004) discard; vec3 nl = nz(vNl), an = abs(nl); float aL = vL.x; bool stirn = an.x > an.y && an.x > an.z, flanke = !stirn && an.y > an.z, oben = !stirn && !flanke && nl.z > 0.0, unten = !stirn && !flanke && nl.z < 0.0;
      float lam = flanke ? (nl.y > 0.0 ? ${po(o-1)} : 0.0) : clamp(floor(vL.y / LB + ${po(o/2)}), 0.0, ${po(o-1)}), bl = vL.y - (lam - ${po((o-1)/2)}) * LB, z1 = ph(vec3(lam, uSaat, 1.7)), z2 = ph(vec3(lam, uSaat, 5.3)), z3 = ph(vec3(lam, uSaat, 9.1)), dreh = z3 < .5 ? 1.0 : -1.0;
      vec3 A; float rel = 1.0; vec2 gN = vec2(0.0);
      if (!stirn) { float quer = flanke ? -vL.z : unten ? bl + .11 : bl;
        vec2 uv = vec2(aL * .92 * dreh + z1 * 7.0 + uSaat * .37, .30 + (z2 - .5) * .44 + quer * dreh * (flanke ? 3.3 : 3.7)); vec3 foto = texture2D(tFarbe, uv).rgb; float r0 = texture2D(tRelief, uv).r, rx = texture2D(tRelief, uv + vec2(.0008, 0.0)).r, ry = texture2D(tRelief, uv + vec2(0.0, .0015)).r;
        A = eicheTon(mix(HOLZ_M, foto, uFotoDa)); rel = mix(1.0, r0, uFotoDa); gN = vec2(r0 - rx, r0 - ry) * uFotoDa; A *= mix(1.0, .80 + .20 * rel, 1.0);
        float pxq = fwidth(quer); A *= 1.0 + .10 * (pn(vec3(aL * 40.0, quer * 1900.0, lam + uSaat)) - .5) * (1.0 - smoothstep(.00012, .0006, pxq));
      } else { vec2 q = vec2(bl, vL.z + D * .5), mark = vec2((z1 - .5) * .10, (z2 < .5 ? -1.0 : 1.0) * (.06 + .12 * z3)), d = q - mark; float r = length(d) + .0016 * (pn(vec3(q * 70.0, lam + uSaat)) - .5) + .0006 * (pn(vec3(q * 260.0, lam)) - .5), rr = r / .0030 + z1 * 3.0, fr = fwidth(rr), rf = fract(rr), pxq = fwidth(q.x);
        float spaet = smoothstep(.55, .88, rf) * (1.0 - smoothstep(.94, 1.0, rf)) * (1.0 - smoothstep(.35, .9, fr)), por = smoothstep(.62, .9, pn(vec3(q * 2400.0, lam))) * (1.0 - smoothstep(0.0, .35, rf)) * (1.0 - smoothstep(.00012, .0005, pxq));
        float strahl = smoothstep(.72, .95, pn(vec3(atan(d.y, d.x) * 150.0, r * 25.0, lam + 3.0))) * (1.0 - smoothstep(.0002, .0010, pxq)), rb = r / .0125 + z2 * 5.0 + .35 * pn(vec3(q * 22.0, lam + uSaat)), band = (smoothstep(.10, .50, fract(rb)) * (1.0 - smoothstep(.62, .98, fract(rb))) - .45) * (1.0 - smoothstep(.45, 1.1, fwidth(rb)));
        A = HOLZ_M * vec3(.96, .88, .98) * (1.0 - .17 * spaet + .12 * strahl - .28 * por - .11 * band) * (.95 + .10 * pn(vec3(q * 34.0, lam + 7.0))); rel = 1.0 - .7 * por; }
      A = holzWahl(A);
      A *= (1.0 + (z1 - .5) * (flanke ? .09 : .15)) * vec3(1.0 + (z2 - .5) * .05, 1.0, 1.0 - (z2 - .5) * .08);      /* jede Lamelle, jede Stufe ein wenig anders im Ton */
      if (!flanke) { float fb = max(fwidth(bl) * 1.3, .00022), innen = bl > 0.0 ? step(lam, ${po(o-1.5)}) : step(.5, lam); A *= 1.0 - .36 * (1.0 - smoothstep(0.0, fb, LB * .5 - abs(bl))) * innen * min(1.0, .0005 / fb); }      /* Leimfuge, haarfein */
      vec3 n = nl; if (!stirn) { vec3 tB = oben ? vec3(0.0, 1.0, 0.0) : flanke ? vec3(0.0, 0.0, -sign(nl.y)) : vec3(0.0, 1.0, 0.0); n = nz(n + (vec3(gN.x, 0.0, 0.0) + tB * gN.y) * dreh * 1.1); }
      vec3 N = nz(vT * n.x + vB * n.y + vC * n.z), V = nz(cameraPosition - vW), q = vec3(vP.x, -vP.y, vP.z); N.y = -N.y; V.y = -V.y; float ndv = max(dot(N, V), 0.0);
      /* Schatten: hinten unter der n\xE4chsten Stufe, an der Unterseite, in der Fuge zur Wand */
      float ao = .80 + .20 * rel, hinten = vL.y + T * .5; if (oben) ao *= mix(1.0, .50 + .50 * smoothstep(-.01, .16, hinten), uTreppe); if (unten) ao *= mix(1.0, .66, uTreppe); if (flanke && nl.y > 0.0) ao *= mix(1.0, .86 + .14 * smoothstep(0.0, .05, -vL.z), uTreppe);
      ao *= mix(1.0, .25 + .75 * smoothstep(.000, .012, L * .5 - aL), uTreppe); ao *= mix(1.0, .84 + .16 * smoothstep(0.0, .25, L * .5 - aL), uTreppe);
      float rau = stirn ? .72 : .46; vec2 ab = glanzAnteil(rau, ndv);
      vec3 E = tagLicht(q, N) * uTag * ao * (oben ? .88 : 1.05) + vec3(1.0, 1.06, 1.22) * ledLicht(q, N, oben ? 1.0 : .8) * mix(1.0, ao, .6) + nachtGrund(N) * ao, c = A * E + spiegelBild(q, reflect(-V, N), rau) * (.04 * ab.x + ab.y) * mix(.6, 1.0, rel) * mix(.5, 1.0, ao) * .85;
      c = mix(c, A * uTon * vec3(.86, .88, .90) * (oben ? 1.0 : flanke ? .90 : stirn ? .74 : .50) * ao, uWeiss);      /* vor der wei\xDFen Wand: gleichm\xE4\xDFiges, helles Licht */
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), uDa); }`;return function(v){let x=A=>({value:A}),_={saat:x(v),da:x(1),treppe:x(1)};return{mat:new nn({name:"Eiche",transparent:!0,vertexShader:l,fragmentShader:h,uniforms:{...e.uni,tFarbe:t.farbe,tRelief:t.relief,uFotoDa:t.da,uSaat:_.saat,uDa:_.da,uTreppe:_.treppe}}),wert:_}}}var Rd=i=>(Math.round(i*1e5)/1e5).toFixed(5),Cd=Si.l,dx=Si.d,RA=Si.t,px=.014,_1=[.7,.71,.69],mx=[.06,.3,.05],mo=[.03,.034,.042],Da=[.014,.014,.016],Pd=[.085,.09,.098],Lr=[.46,.47,.48],iE=[.8,.68,.44];function gx(i,e,t){let n=new Ar;n.name="Werkstatt",n.visible=!1,e.add(n);let r=oe=>({value:oe}),s={da:r(0),roh:r(0),fraeser:r(0),laeuft:r(0),zeit:i.U.uZeit||r(0)},a=(oe,at,de=.5,Ce=0,Je=0)=>{oe=oe.index?oe.toNonIndexed():oe;let We=oe.attributes.position.count,Ft=new Float32Array(We*3),Ht=new Float32Array(We*3);for(let Yt=0;Yt<We;Yt++)Ft.set(at,Yt*3),Ht.set([de,Ce,Je],Yt*3);return oe.setAttribute("aF",new Pt(Ft,3)),oe.setAttribute("aA",new Pt(Ht,3)),oe},o=(oe,at,de,Ce,Je,We,Ft=.006)=>{let Ht=new Jc(at-oe,Ce-de,We-Je,3,Math.min(Ft,(at-oe)*.49,(Ce-de)*.49,(We-Je)*.49));return Ht.translate((oe+at)/2,-(de+Ce)/2,(Je+We)/2),Ht},l=(oe,at,de,Ce,Je,We=oe,Ft=40)=>{let Ht=new aa(We,oe,de-at,Ft,1);return Ht.rotateX(Math.PI/2),Ht.translate(Ce,-Je,(at+de)/2),Ht},h=(oe,at,de,Ce,Je,We=28)=>{let Ft=new aa(oe,oe,de-at,We,1);return Ft.rotateZ(Math.PI/2),Ft.translate((at+de)/2,-Ce,Je),Ft},u=(oe,at,de,Ce,Je,We=20)=>{let Ft=new aa(oe,oe,de-at,We,1);return Ft.translate(Ce,-(at+de)/2,Je),Ft},v=[];v.push(a(o(-3.6,3.6,-.6,-.5,-.86,-.34,.02),_1,.42),a(o(-3.6,3.6,-.585,-.52,-.335,-.285,.008),mo,.5),a(o(-3.6,3.6,-.5,1.5,-.84,-.5,.01),[.2,.195,.185],.7),a(o(-3.6,3.6,-.47,-.43,-.335,-.262,.004),Lr,.3,1),a(o(-3.6,3.6,.58,.62,-.335,-.262,.004),Lr,.3,1)),[-1.62,-.98,-.34,.34,.98,1.62].forEach((oe,at)=>{v.push(a(o(oe-.075,oe+.075,-.49,1.05,-.265,-.16,.006),mo,.45),a(o(oe-.058,oe-.046,-.47,1.03,-.16,-.15,.002),Lr,.28,1),a(o(oe+.046,oe+.058,-.47,1.03,-.16,-.15,.002),Lr,.28,1),a(o(oe-.05,oe+.05,-.515,-.485,-.25,-.175,.004),Da,.5),a(u(.01,-.53,-.5,oe,-.212),[.55,.05,.03],.4));let de=Math.abs(oe)<.5,Ce=de?[.085,.205+0]:[.06,.46];(de?[.145,.62]:Ce).forEach(Je=>{v.push(a(o(oe-.07,oe+.07,Je-.072,Je+.072,-.15,-.06,.008),Pd,.5),a(l(.064,-.06,-.026,oe,Je,.062),mo,.45),a(l(.066,-.026,-.001,oe,Je,.06),Da,.75),a(o(oe+.06,oe+.096,Je-.016,Je+.016,-.13,-.1,.004),Lr,.3,1))})});let x=Ws(v),_=[],S=.01,A=-.37,y=2.35;_.push(a(o(A,y,.66,1.35,.3,.86,.022),_1,.34),a(o(A+.004,y-.62,.6575,.7,.375,.545,.002),mx,.36),a(o(y-.6,y-.5,.6575,.7,.375,.545,.002),mx,.36)),_.push(a(o(A+.01,.12,.61,.74,.205,.292,.034),mo,.62),a(o(.135,y-.01,.61,.74,.205,.292,.034),mo,.62),a(o(A+.02,y-.02,.7,.712,0,.21,.002),[.42,.45,.46],.4,0,2),a(o(A-.1,A,.66,1.35,-.34,.86,.02),mo,.5),a(o(y,y+.1,.66,1.35,-.34,.86,.02),mo,.5));let p=(oe,at,de,Ce=Lr,Je=.26,We=1)=>a(l(oe,at,de,0,-S,oe,56),Ce,Je,We),k=(oe,at,de)=>a(u(.0062,at-.004,at,oe,de,12),Lr,.3,1);_.push(a(o(-.155,.155,.56,.665,.33,.84,.006),mo,.5)),[-.125,.125].forEach(oe=>_.push(a(o(oe-.012,oe+.012,.535,.565,.34,.83,.003),Lr,.25,1))),_.push(a(o(-.14,.14,.17,.54,.5,.8,.03),_1,.34),a(o(-.142,.142,.2,.52,.565,.569,5e-4),Da,.6),a(o(-.09,.09,.164,.172,.6,.76,.003),[.55,.56,.55],.4)),[[-.078,.612],[.078,.612],[-.078,.748],[.078,.748]].forEach(([oe,at])=>_.push(k(oe,.165,at))),_.push(p(.072,.405,.7,Pd,.42,0));for(let oe=0;oe<17;oe++)_.push(p(.08,.42+oe*.0155,.4275+oe*.0155,Pd,.4,0));_.push(p(.078,.7,.724,mo,.45,0),p(.06,.724,.748,Da,.5,0)),_.push(a(o(-.066,.066,.03,.22,.43,.68,.01),Pd,.45),p(.086,.388,.407,Lr,.24),p(.064,.3,.388,Lr,.22),p(.066,.318,.324,Da,.5,0),a(l(.046,.262,.3,0,-S,.064,56),Lr,.22,1),p(.04,.246,.262,Da,.4,0));for(let oe=0;oe<6;oe++){let at=oe*Math.PI/3+.3;_.push(a(l(.0055,.3805,.3885,Math.cos(at)*.075,-S+Math.sin(at)*.075,.0055,10),Da,.4))}_.push(p(.0315,.19,.246,Lr,.2),p(.0325,.205,.213,Lr,.35),a(l(.022,.166,.19,0,-S,.0305,48),Lr,.18,1),p(.0125,.118,.166,Lr,.16),a(l(S,-.014,.12,0,-S,S,32),Lr,.18,1,4)),[[.098,.3,[.06,.2,.48]],[.116,.28,Da]].forEach(([oe,at,de],Ce)=>{let Je=new lo([[oe,.18,.52+Ce*.03],[oe+.05,.06-Ce*.02,.47],[oe-.01,-.03,.41],[.058,-.01,.375]].map(We=>Vi(We[0],-We[1],We[2])));_.push(a(new kc(Je,40,.0062,10,!1),de,.35))});for(let oe=0;oe<62;oe++)_.push(a(o(A+.12+oe*.034,A+.15+oe*.034,.78,.86,.862,.905,.004),Da,.55));_.push(a(o(A+.02,y-.02,.6585,.664,.6,.603,5e-4),[.28,.29,.28],.5),a(o(.8,.802,.6585,.664,.31,.85,5e-4),[.28,.29,.28],.5));let F=new lo([[0,.3,.78],[0,.3,.96],[.1,.32,1.14],[.38,.4,1.22],[.66,.52,1.1],[.92,.66,1.05],[1.2,.8,1.3],[1.26,.84,1.9]].map(oe=>Vi(oe[0],-oe[1],oe[2]))),K=new kc(F,160,.078,26,!1).toNonIndexed();a(K,iE,.46,0,1);let X=K;{let oe=X.attributes.uv,at=F.getLength(),de=new Float32Array(oe.count);for(let Ce=0;Ce<oe.count;Ce++)de[Ce]=oe.getX(Ce)*at;X.setAttribute("aS",new Pt(de,1))}_.push(a(l(.086,.79,.84,0,.3,.084),Lr,.35,1),a(l(.084,.822,.832,0,.3,.088),Da,.4));let j=oe=>(oe.setAttribute("aS",new Pt(new Float32Array(oe.attributes.position.count),1)),oe),ee=Ws([..._.map(j),X]);j(x);let z=new nn({name:"Werkstatt",transparent:!0,uniforms:{uDa:s.da,uZeit:s.zeit,uLaeuft:s.laeuft,uKnick:r(0)},vertexShader:"attribute vec3 aF, aA; attribute float aS; varying vec3 vF, vA, vN, vW, vL; varying float vS; void main() { vF = aF; vA = aA; vS = aS; vL = position; vN = mat3(modelMatrix) * normal; vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`uniform float uDa, uZeit, uLaeuft; varying vec3 vF, vA, vN, vW, vL; varying float vS; ${R0}
      const vec3 FEN = vec3(-.45, .62, .64), LAMPE = vec3(.30, .25, .92);
      vec3 halle(vec3 R, float r) { vec3 c = mix(vec3(.16, .135, .11), vec3(.46, .47, .48), smoothstep(-.3 - r, .3 + r, R.z)); c += vec3(1.0, .98, .94) * 1.5 * smoothstep(.80 - r * .7, .95, dot(R, nz(FEN))) / (1.0 + 2.5 * r); c += vec3(1.0, .99, .96) * 1.1 * kasten(R.x * .8 + .1, .16, .05 + r * .4) * smoothstep(.45 - r, .7, R.z) / (1.0 + 2.0 * r); return c; }
      void main() { if (uDa < .004) discard; vec3 n = nz(vN), V = nz(cameraPosition - vW), A = vF; float rau = vA.x, m = vA.y; if (dot(n, V) < 0.0) n = -n; float ndv = max(dot(n, V), 0.0);
        if (abs(vA.z - 1.0) < .5) { float ph_ = vS / .0165, wl = cos(ph_ * 6.2832), fl = clamp(fwidth(ph_), 0.0, 1.0); A *= .74 + .26 * mix(wl, 0.0, smoothstep(.4, .9, fl)); A = mix(A, A * vec3(1.06, .96, .82), .5 * pn(vW * 6.0)); }
        if (abs(vA.z - 2.0) < .5) { float b = fract(vL.x / .034); A *= .66 + .46 * smoothstep(0.0, .22, b) * smoothstep(1.0, .8, b); }
        if (abs(vA.z - 4.0) < .5) { float a = atan(-vL.y + ${Rd(-S)} * 1.0, vL.x) + vL.z * 130.0 - uZeit * 34.0 * uLaeuft; A *= .55 + .65 * smoothstep(-.3, .5, sin(a * 2.0)) * mix(1.0, .5, uLaeuft); }
        vec3 licht = mix(vec3(.30, .285, .26), vec3(.58, .585, .58), n.z * .5 + .5) + vec3(1.0, .98, .94) * .78 * max(dot(n, nz(FEN)), 0.0) + vec3(1.0, .98, .95) * .20 * max(dot(n, nz(LAMPE)), 0.0);
        /* unter dem Portal und unter den Konsolen ist es dunkler */
        float z = vW.z - uOrtZ.z, v = -(vW.y - uOrtZ.y); float ao = mix(1.0, .42, smoothstep(.25, .75, v) * smoothstep(.34, .05, z)) * mix(1.0, .62, smoothstep(-.16, -.30, z) * step(-.50, v)) * mix(.62, 1.0, smoothstep(-.86, -.45, z)); ao *= mix(1.0, .55, (1.0 - step(-.001, z)) * smoothstep(-.30, 0.0, z) * kasten(v - .144, .17, .08) * kasten(vW.x - uOrtZ.x, ${Rd(Cd/2)}, .05));
        float f0 = mix(.04, 1.0, m), fr = (1.0 - f0) * pow(1.0 - ndv, 5.0) * (1.0 - rau * .7); vec3 s = halle(reflect(-V, n), rau), c = A * licht * ao * (1.0 - m) + s * ao * mix(vec3(f0 + fr), A * (1.1 + fr), m);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), uDa); }`.replace("uniform float uDa,","uniform vec3 uOrtZ; uniform float uDa,")});z.uniforms.uOrtZ=r(Vi(0,0,0)),delete z.uniforms.uKnick;let I=(oe,at,de)=>{let Ce=new Rn(oe,z);return Ce.name=at,Ce.renderOrder=de,Ce.frustumCulled=!1,n.add(Ce),Ce},Z=I(x,"Maschinenbett",43),we=I(ee,"Portal",43.2),he=wd(1024,512,oe=>{let at=(()=>{let Je=11;return()=>(Je=Je*16807%2147483647)/2147483647})();oe.fillStyle="#cfccc4",oe.fillRect(0,0,1024,512);let de=oe.createLinearGradient(0,0,0,512);de.addColorStop(0,"#8f8d88"),de.addColorStop(.22,"#c9c7c0"),de.addColorStop(.62,"#d9d6ce"),de.addColorStop(.63,"#a39a8c"),de.addColorStop(1,"#8c8172"),oe.fillStyle=de,oe.fillRect(0,0,1024,512),oe.filter="blur(7px)",oe.fillStyle="#3c4148",oe.fillRect(-20,56,1064,20);for(let Je=0;Je<6;Je++)oe.fillRect(60+Je*190,0,13,66);oe.fillRect(655,60,15,270);let Ce=(Je,We)=>{for(let Ft=0;Ft<4;Ft++){let Ht=150+Ft*46;oe.fillStyle="#474c54",oe.fillRect(Je,Ht+34,We,7);let Yt=Je+4;for(;Yt<Je+We-20;){let In=30+at()*90,Ne=8+at()*22;oe.fillStyle=["#c79a63","#b98752","#d8b07c","#a87646","#e0c195","#8f6238"][Math.floor(at()*6)],oe.fillRect(Yt,Ht+34-Ne,Math.min(In,Je+We-Yt),Ne),Yt+=In+3}}oe.fillStyle="#3c4148",oe.fillRect(Je-5,140,8,195),oe.fillRect(Je+We-3,140,8,195)};Ce(700,260),Ce(40,210),oe.filter="blur(10px)",oe.fillStyle="#fffdf5",[[330,105],[520,98],[840,108]].forEach(([Je,We])=>{oe.beginPath(),oe.ellipse(Je,We,22,7,0,0,7),oe.fill()}),oe.fillStyle="rgba(190,164,124,.30)",oe.beginPath(),oe.ellipse(420,430,260,42,0,0,7),oe.fill()}),Me=new Rn(new Ai(15,7.5),new nn({name:"Halle",side:gi,transparent:!0,depthWrite:!1,uniforms:{uDa:s.da,tB:r(he)},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tB; uniform float uDa; varying vec2 v; void main() { vec3 c = texture2D(tB, v).rgb; gl_FragColor = vec4(c * .86, uDa); }"}));Me.name="Halle",Me.renderOrder=42.6,Me.frustumCulled=!1,Me.rotation.x=Math.PI/2,Me.position.set(0,-5.2,1.35),n.add(Me);let q=new ps(Cd+.012,px,dx-5e-4);q.translate(0,px/2,dx/2);let Se=new Rn(q,new nn({name:"Rohkante",transparent:!0,uniforms:{uDa:s.roh,uX:s.fraeser,tH:t.farbe,uFotoDa:t.da},vertexShader:"varying vec3 vL, vN; void main() { vL = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tH; uniform float uDa, uX, uFotoDa; varying vec3 vL, vN; ${R0} ${Ad} void main() { float d = length(vec2(vL.x - uX, vL.y - ${Rd(S)})); if (vL.x > uX || d < ${Rd(S)} || uDa < .004) discard; vec3 a = eicheTon(mix(HOLZ_M, texture2D(tH, vec2(vL.x * .9 + .2, .3 + vL.z * 3.0)).rgb, uFotoDa)); float saege = .5 + .5 * sin(vL.x * 1500.0 + 3.0 * pn(vL * 90.0)); a *= (.80 + .10 * saege) * (.86 + .24 * pn(vL * vec3(60.0, 1.0, 240.0))) * vec3(.94, .92, .90); float l = vN.z > .5 ? 1.02 : vN.y > .5 ? .80 : .62; gl_FragColor = vec4(a * l, uDa); }`}));Se.name="Rohkante",Se.renderOrder=61.2,Se.frustumCulled=!1,n.add(Se);let He=220,_e=new Float32Array(He*3),et=new Float32Array(He*4);{let oe=77,at=()=>(oe=oe*16807%2147483647)/2147483647;for(let de=0;de<He;de++)et.set([at(),at(),at(),at()],de*4)}let ut=new On;ut.setAttribute("position",new Pt(_e,3)),ut.setAttribute("aZ",new Pt(et,4));let Be=new Ea(ut,new nn({name:"Sp\xE4ne",transparent:!0,depthWrite:!1,uniforms:{uDa:s.da,uX:s.fraeser,uZeit:s.zeit,uLaeuft:s.laeuft,uH:r(900)},vertexShader:"attribute vec4 aZ; uniform float uX, uZeit, uLaeuft, uH; varying float vA; varying vec2 vR; void main() { float t = fract(uZeit * (1.1 + aZ.x * .9) + aZ.y * 7.0), s = .9 + 1.3 * aZ.z; vec3 p = vec3(uX + .012 - t * s * .05 + (aZ.w - .5) * .03, .012 + t * s * (.05 + .17 * aZ.x), .02 + .07 * aZ.w + t * .06 * aZ.y - t * t * (.13 + .10 * aZ.z)); vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp((.0022 + .0034 * aZ.w) * uH / max(-mv.z, .1), 1.0, 9.0); vA = uLaeuft * smoothstep(0.0, .06, t) * (1.0 - smoothstep(.65, 1.0, t)); vR = vec2(sin(aZ.x * 40.0 + t * 9.0), cos(aZ.x * 40.0 + t * 9.0)); }",fragmentShader:"uniform float uDa; varying float vA; varying vec2 vR; void main() { vec2 q = gl_PointCoord - .5; q = vec2(dot(q, vR), dot(q, vec2(-vR.y, vR.x))); float a = (1.0 - smoothstep(.30, .46, abs(q.x))) * (1.0 - smoothstep(.10, .20, abs(q.y + .25 * q.x * q.x))) * vA * uDa; if (a < .01) discard; gl_FragColor = vec4(vec3(.70, .52, .32), a * .9); }"}));return Be.name="Sp\xE4ne",Be.renderOrder=61.4,Be.frustumCulled=!1,n.add(Be),{g:n,wert:s,ort(oe,at,de){n.position.set(oe,-at,de),n.updateMatrixWorld(!0),z.uniforms.uOrtZ.value.setFromMatrixPosition(n.matrixWorld)},setze(oe,at,de){if(n.visible=oe,!oe)return;let Ce=Cd/2+.1-(Cd+.2)*at;s.fraeser.value=Ce,we.position.x=Ce,s.laeuft.value=de,Be.visible=de>.01,Be.material.uniforms.uH.value=i.renderer.domElement.height/(2*Math.tan(i.kamera.fov*Math.PI/360))}}}var rE=-2.5,$t=i=>i+rE,Fd=18,vx=Fd-.01,ql=i=>i/Fd,Kl=11.4,T1=[10,34],A1=2.4,b1=40.5,D0=1,M1=2.3,Ld=Si.t,C0=Si.d,eu=Vn-.003-Si.l/2,Xs=[3.75,4.8],sE=[5,5.6],za=6,Xl=-.75,Id=[7.02,7.28],P0=[7.48,7.74],L0=[7.8,8.76],xx=[8.8,9.04],aE=[9.16,9.42],oE=[9.44,9.66],S1=[9.58,10.1],E1=[10,10.28],lE=[10.18,10.5],qs=[10.72,12.28],yx=[11.74,11.86],_x=[11.84,12],cE=[[10.98,11.14],[11.22,11.38],[11.46,11.66]],tu=[12.36,14.04],ua=[12.34,12.62],uE=[13.7,14],bx=[$t(16.54),$t(17.32)],Mx=.07,Dd=[$t(17.64),$t(17.72)],hE=[$t(17.74),$t(17.86)],fE=[$t(17.9),$t(18.02)],dE=[$t(18),$t(18.6)],pE=[$t(18.56),$t(18.8)],Sx=[$t(17.88),$t(17.97)],Ex=$t(18.78),mE=[$t(18.76),$t(19.22)],wx=[$t(18.16),$t(19.44)],Tx=$t(19.45),gE=i=>e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return hi(e[n-1][1],e[n][1],i(e[n-1][0],e[n][0],t));return e[e.length-1][1]},vE=gE(ui),Zl=([i,e],t)=>es((t-i)/(e-i),0,1),Pn=(i,e)=>ui(i[0],i[1],e),xE=([i,e],t,n)=>[[0,0],[.2,.125],[.4,.375],[.6,.625],[.8,.875],[1,1]].map(([r,s])=>[hi(i,e,r),...t.map((a,o)=>hi(a,n[o],s))]),$l=([i,e],t,n,r=14,s=.06)=>{let a=1/(1-s),o=l=>l<s?a*l*l/(2*s):l>1-s?1-a*(1-l)*(1-l)/(2*s):a*(l-s/2);return Array.from({length:r+1},(l,h)=>[hi(i,e,h/r),...t.map((u,v)=>hi(u,n[v],o(h/r)))])},vs=(i,e,t)=>{let n=i[0]-e[0],r=i[1]-e[1],s=i[2]-e[2],a=Math.hypot(n,r,s),o=Math.asin(s/a)/Rr,l=Math.atan2(-n,r)/Rr;return l+=360*Math.round((t-l)/360),[o,l,a,e[0],e[1],e[2]]},I0=T1[0]-Kl+.05,Jl=-1,Ax=1.15,w1=1.75,zd=Yv(D0);function yE(i,e,t,n){let r=ui(Jl,Ax,e);n.set(hi(((zd[i][0]+zd[i][1])/2-.5)*A1,(i-3)*.0016,r)+t*hi((zd[i][1]-zd[i][0])/2*A1,.011,r),-e,hi(ts,ts+.004,ui(Jl,Jl+1.3,e)))}var z0=i=>Ri(i)+T0,Rx=new lo([[0,-.2,ts+.004],[0,.6,ts+.004],[.01,1.3,ts+.004],[.1,2,ts+.004],[.3,2.65,ts+.006],[Vn-.045,3.12,ts+.05],[Vn-.035,3.44,.22],[Vn-.035,3.74,.6],[Qc,an.u0,z0(an.u0)],[Qc,an.u0+.35,z0(an.u0+.35)],[Qc,an.u0+.8,z0(an.u0+.8)]].map(i=>Vi(i[0],-i[1],i[2])),!1,"centripetal"),Fa=240,Yl=Rx.getSpacedPoints(Fa),F0=Rx.getLength(),nu=F0-.8*Math.hypot(1,z0(1)-z0(0)),_E=jc([[2.2,0],[2.6,1.3],[3.05,2.75],[3.5,nu-.02],[Xs[0],nu+.02],[Xs[0]+.1,F0],[30,F0+.01]]),bE=jc([[2.75,-.6],[3.15,1],[3.55,nu-.62],[Xs[0]+.02,nu-.1],[Xs[0]+.18,nu+.55],[30,nu+.56]]),ME=(i,e)=>{let t=es(i/F0,0,1)*Fa,n=Math.min(Fa-1,Math.floor(t));return e.copy(Yl[n]).lerp(Yl[n+1],t-n)},Ud={weg:Fd,laenge:b1,zone:T1,breite:A1,leit:D0,licht:[[0,0],[ql(1),2.4],[ql(1.75),6.2],[ql(M1),Kl+Jl],[ql(2.7),Kl+.6],[ql($t(17.8)),Kl+.7],[ql($t(18.1)),38.4],[ql($t(20.1)),38.8],[1,b1]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s}=i,a=t+Kl,o=i.KUNDE.station||{};{let ue=ox();ue.length&&console.error("Middendorf, Ma\xDFe der Treppe: "+ue.join(" \xB7 "))}let l=new Ar;l.name="Station Middendorf",l.position.set(n,-a,0),l.visible=!1,e.add(l);let h=jv(i,{ab:t+T1[0],laenge:1.4}),u=i.korn&&i.korn.uniforms.uRand||{value:.85},v=ux(i),x=lx(i),_=cx(i,l,v,x),S=_.wert,A=fx(i,_,v),y=hx(),p=gx(i,l,v),k=(ue,ie,Ge)=>{let Ze=A(ue*1.37+.5),Re=new Rn(y,Ze.mat);return Re.name=ie,Re.renderOrder=Ge,Re.frustumCulled=!1,Re.visible=!1,Re.position.set(eu,-(ca(ue+1)+Ld/2),Is(ue+1)),l.add(Re),{m:Re,w:Ze.wert}},F=Array.from({length:Ls},(ue,ie)=>k(ie,"Stufe "+(ie+1),43)),C=k(za,"Stufe auf der Maschine",61);p.ort(Xl,ca(za+1),Is(za+1)-C0);let K=Jv(i,{ort:yE,von:I0,bis:w1,reihen:170,quer:4,eltern:l,order:45,frei:.25,leit:D0,koerner:7,gleich:[Jl,Ax,1e5,1e6],nah:[.05,.22],kopf:.5});K.netz.name="B\xE4nder",K.wert.schub.value=-a;let X=(()=>{let ue=new Float32Array((Fa+1)*6),ie=new Float32Array((Fa+1)*6),Ge=new Float32Array((Fa+1)*4),Ze=[],Re=Vi(0,0,0);for(let kt=0;kt<=Fa;kt++){Re.copy(Yl[Math.min(Fa,kt+1)]).sub(Yl[Math.max(0,kt-1)]).normalize();for(let Yn=0;Yn<2;Yn++){let vi=kt*2+Yn;ue.set([Yl[kt].x,Yl[kt].y,Yl[kt].z],vi*3),ie.set([Re.x,Re.y,Re.z],vi*3),Ge.set([kt/Fa*F0,Yn*2-1],vi*2)}kt<Fa&&Ze.push(kt*2,kt*2+1,kt*2+2,kt*2+1,kt*2+3,kt*2+2)}let xt=new On;xt.setAttribute("position",new Pt(ue,3)),xt.setAttribute("aT",new Pt(ie,3)),xt.setAttribute("aL",new Pt(Ge,2)),xt.setIndex(Ze);let ht={uKopf:{value:0},uEnde:{value:0},uHell:{value:0},uBreit:{value:.16}},Qt=new Rn(xt,new nn({name:"Linie",transparent:!0,depthTest:!1,depthWrite:!1,side:gi,blending:Rs,uniforms:ht,vertexShader:"attribute vec3 aT; attribute vec2 aL; uniform float uBreit; varying vec2 v; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vec3 s = cross(aT, cameraPosition - q.xyz); s /= max(length(s), 1e-4); q.xyz += s * aL.y * uBreit; v = aL; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`uniform float uKopf, uEnde, uHell; varying vec2 v; void main() { float vorn = uKopf - v.x, da = smoothstep(-.01, .05, vorn) * smoothstep(uEnde, uEnde + .7, v.x), y = abs(v.y), px = max(fwidth(v.y), 1e-4); if (da * uHell < .002) discard;
          float kern = 1.0 - smoothstep(.030, .030 + max(px * 1.5, .03), y), schein = exp(-y * y * 34.0) * .20 + exp(-y * y * 6.5) * .055, kopf = exp(-max(vorn, 0.0) / .22); schein *= 1.0 - smoothstep(.8, 1.0, y);
          gl_FragColor = vec4((vec3(1.0, .86, .66) * kern * (1.15 + 1.3 * kopf) + vec3(1.0, .62, .32) * schein * (1.0 + 1.6 * kopf)) * da * uHell, 1.0); }`}));return Qt.name="Linie",Qt.renderOrder=45.5,Qt.frustumCulled=!1,Qt.visible=!1,l.add(Qt),{m:Qt,u:ht}})(),j=new Rn(new Ai(7,4.2),new nn({name:"Abdeckung",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vU; void main() { vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float vU; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(${(I0-.05).toFixed(3)}, ${(I0+.3).toFixed(3)}, vU)); }`}));j.geometry.translate(0,-(I0-.05+2.1),0),j.name="Abdeckung",j.position.set(n,-a,ts),j.renderOrder=28,j.frustumCulled=!1,j.visible=!1,e.add(j);let ee=new Rn(new Ai(2,2),new nn({name:"Dunkel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uAn); }"}));ee.name="Dunkel",ee.renderOrder=29.5,ee.frustumCulled=!1,ee.visible=!1,e.add(ee);let z=new Rn(new Ai(2,2),new nn({name:"Heller Raum",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; varying vec2 v; void main() { float y = v.y * .5 + .5, r = length(v * vec2(.8, 1.0)); vec3 c = mix(vec3(.70, .685, .655), vec3(.86, .85, .83), smoothstep(0.05, .95, y)) * (1.0 - .07 * r * r); gl_FragColor = vec4(c, uAn); }"}));z.name="Heller Raum",z.renderOrder=29.6,z.frustumCulled=!1,z.visible=!1,e.add(z);let I=new Rn(new Ai(2,2),new nn({name:"Schleier",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; varying vec2 v; void main() { float y = v.y * .5 + .5; gl_FragColor = vec4(mix(vec3(.74, .715, .675), vec3(.88, .865, .84), smoothstep(.05, .95, y)), uAn); }"}));I.name="Schleier",I.renderOrder=60,I.frustumCulled=!1,I.visible=!1,e.add(I);let Z=null,we=()=>{if(Z||e.traverse(xt=>{let ht=xt.material&&xt.material.uniforms;ht&&ht.tC&&!Z&&(Z=ht.tC.value)}),!Z)return;let ue=Z.image.data,ie=Z.image.width,Ge=r?.4:.25,Ze=Math.ceil((a+4)/Ge),Re=(xt,ht)=>ue[(xt*ie+ht)*4+3];if(!(Math.abs(Re(D0,Ze)/Re(0,Ze)-1)<.001)){for(let xt=Ze;xt<ie;xt++){let ht=Re(D0,xt)/Re(0,xt),Qt=6+ht;if(ht<1.001)continue;let kt=(ue[xt*4]-n)/(.5/Qt-.5),Yn=Re(0,xt)*Qt/7;for(let vi=0;vi<7;vi++){let ei=(vi*ie+xt)*4;ue[ei]=n+((vi+.5)/7-.5)*kt,ue[ei+3]=Yn}}Z.needsUpdate=!0}},he=Hn+2.7,Me=4.4,q={3:g1(i,_,{u:he,z:Me,breite:3}),1.45:g1(i,_,{u:he,z:Me,breite:1.45})},Se=Me,He=q[3],_e=1.55,et=0,ut=1.45,Be=3,oe=45,at=new li,de=new li,Ce=new li().makeBasis(Vi(0,-1,0),Vi(0,0,1),Vi(-1,0,0)),Je=new Ui().setFromRotationMatrix(Ce),We=ax,Ft=-1.1,Ht=Array.from({length:4},(ue,ie)=>{let Ge=new Rn(new Ai(1,1),new nn({name:"Lichtstufe",transparent:!0,depthWrite:!1,side:gi,blending:Ta,blendSrc:Aa,blendDst:ks,uniforms:{tH:v.farbe,uFotoDa:v.da,uA:{value:0},uFest:{value:0},uGl:{value:0},uHell:{value:1},uK:{value:ie},uM:{value:new lt(1,1)}},vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:x1+`uniform sampler2D tH; uniform float uA, uFest, uGl, uHell, uK; uniform vec2 uM; varying vec2 vU; void main() { float lq = fract(clamp(vU.x, 0.0, .9999) * 7.0), naht = smoothstep(0.0, .07, lq) * (1.0 - smoothstep(.93, 1.0, lq));
        vec3 c = mix(eichenBalken(tH, vU * uM, uK) * uHell, vec3(1.0, .84, .60) * (.98 + .20 * naht), uGl);
        float rx = min(vU.x, 1.0 - vU.x), ry = min(vU.y, 1.0 - vU.y), kante = smoothstep(0.0, max(fwidth(vU.x) * 1.5, mix(.03, .001, uFest)), rx) * smoothstep(0.0, max(fwidth(vU.y) * 1.5, mix(.14, .001, uFest)), ry), a = kante * uA; gl_FragColor = vec4(c * a, a); }`}));return Ge.name="Lichtstufe "+(ie+1),Ge.renderOrder=63,Ge.frustumCulled=!1,Ge.visible=!1,Ge.matrixAutoUpdate=!1,l.add(Ge),Ge}),Yt=Vi(0,0,0),In=Vi(1,1,1),Ne=(ue,ie)=>{let Ge=Ht[ue],Ze=We+ue,Re=F[Ze-1],xt=Zl([bx[0]+Mx*(3-ue),bx[1]+Mx*(3-ue)],ie),ht=Pn([Dd[1],Dd[1]+.05],ie),[Qt,kt,Yn,vi]=He.balken(ue),ei=kt-He.zL+Se,yi=ui(.4,.52,xt),Bn=ui(.56,.93,xt),Gi=ui(.5,.93,xt),$i=hi(ca(Ze)+Ld/2,Qt,ui(.22,.9,xt)),bi=hi(Is(Ze)-C0/2,ei,ui(.12,.88,xt));xt>0&&(S.sitz.value[Ze-1]=1-ui(0,.2,xt)),Re.w.treppe.value=1-ui(0,.16,xt),Re.m.position.y=-$i,Re.m.position.z=bi+C0/2,Re.m.rotation.z=ui(.16,.42,xt)*Math.PI/2,xt>0&&(Re.m.position.x=eu+Ft*ui(0,.22,xt),Re.w.da.value*=1-yi,Re.m.visible=Re.m.visible&&yi<.998);let xi=yi*(1-ht);if(Ge.visible=xi>.002,!!Ge.visible){Yt.set(hi(eu+Ft-Ld/2-.003,Vn-.012,Bn),-$i,bi),In.set(hi(Si.l,Yn,Gi),hi(C0,vi,Gi),1),Ge.matrix.compose(Yt,Je,In),Ge.matrixWorldNeedsUpdate=!0;{let dr=Ge.material.uniforms;dr.uA.value=xi,dr.uFest.value=1,dr.uGl.value=0,dr.uHell.value=hi(.66,1,ui(.52,.92,xt)),dr.uM.value.set(In.x,In.y)}}},vt=(ue,ie,Ge,Ze,Re=3)=>{let xt=(nl.seit+ue)*Rr,ht=(nl.tief+ie)*Rr,Qt=[Math.sin(-xt)*Math.cos(ht),Math.cos(xt)*Math.cos(ht),Math.sin(ht)],kt=[Vn-nl.r-Qt[0]*Ge,nl.u-Qt[1]*Ge,nl.z-Qt[2]*Ge];return vs(kt,[kt[0]+Qt[0]*Re,kt[1]+Qt[1]*Re,kt[2]+Qt[2]*Re],Ze)},O=ue=>{let ie=ue,Ge=(sr,xs,$s,iu)=>[sr,...vs(xs,$s,iu)],Ze=Se-et,Re=ie?-.6:11,xt=ie?3:1,ht=[104,0,8.41,0,-.6,-.045],Qt=sr=>vt(Re,xt,sr,150),kt=Qt(0),Yn=kt[1],vi=sr=>{let xs=ca(1)+(sr-1)*.258,$s=Is(1)+(sr-1)*.1875;return ie?vs([Ia-.6,xs-1.1,$s+.46],[Ia+.04,xs+.3,$s+.36],Yn):vs([Ia-.52,xs-.86,$s+.36],[Ia-.2,xs+.5,$s+.16],Yn)},ei=ca(za+1),yi=Is(za+1)-C0,Bn=ie?[vs([-1.16,ei-1.6,yi+.86],[Xl-.02,ei+.2,yi+.47],Yn),vs([-1,ei-1.3,yi+.62],[Xl-.02,ei+.15,yi+.43],Yn)]:[vs([-1.44,ei-1.78,yi+.78],[Xl-.34,ei+.2,yi+.33],Yn),vs([-1.68,ei-1.38,yi+.58],[Xl-.88,ei+.15,yi+.28],Yn)],Gi=ie?[vs([-4.2,Hn-1.75,1.95],[-.35,Hn+1.95,1.95],Yn),vs([-4.1,Hn-1.55,1.9],[-.35,Hn+1.95,1.9],Yn)]:[vs([-4.55,Hn-.95,1.75],[-.3,Hn+1.55,1.55],Yn),vs([-4.45,Hn-.7,1.72],[-.3,Hn+1.62,1.52],Yn)],$i=[0,90,_e,Vn,he,Ze],bi=ie?1.36:1.7,xi=[0,90,bi,Vn,he+Be*(ie?-.385:-.335),Se-(ie?.24:.06)*bi],dr=ie?[0,90,1,Vn,he+Be*-.4,Se-.1]:xi,ai=_e*ut,rr=21.6-Kl,Ir=ie?vs([-3.2,he-.25,3.1],[Vn,he-.25,2.95],90):vs([-4.7,he-.2,3.2],[Vn,he-.2,3.05],90);return{uF:rr,tiefG:ai,dHalt:Yn,bahn:[...$l([1.62,3.66],ht,Qt(.3),16,.14),[4.85,...Qt(.04)],[5.46,...kt],...$l([5.98,7.02],vi(3.1),vi(ie?6.4:6.8),10,.16),...$l([7.6,8.7],Bn[0],Bn[1],10,.12),...$l([9.5,10.22],Gi[0],Gi[1],6,.2),[qs[0]+.06,...kt],...$l([ua[1],ua[1]+1.2],kt,Ir,10,.2),...$l([$t(17.05),$t(ie?17.72:17.62)],Ir,ie?dr:xi,10,.2),[$t(17.74),...dr],...xE([$t(17.78),$t(18.15)],dr,$i),...$l(wx,$i,[90,0,ai,0,rr,ts]),[Tx,90,0,ai,0,rr,ts],[$t(19.7),90,0,ai,0,rr+1.9*ai/5.2,ts],[$t(20),90,0,ai*1.05,0,rr+5.2*ai/5.2,ts],[$t(20.25),92,0,7.2,0,rr+8.2,-.05],[vx,104,0,8.41,0,b1-Kl+.16,-.045]].sort((sr,xs)=>sr[0]-xs[0])}},At=!1,Qe=null,Lt=null,ot=()=>45,xn=jc([[3,0],[3.5,1],[5.5,1],[5.9,0],[10.3,0],[qs[0],1],[ua[1],1],[ua[1]+.3,0],[30,0]]),St=document.querySelector("main.lw")||document.body,B=document.documentElement,P=Qv("mi-schild",`<i></i>${o.schild||"F\xFCr Middendorf inszeniert"}`),me=document.querySelector('[data-lw-ort="treppauf"]'),De=me&&me.querySelector("h2 em"),Ye=!0,Fe=0,Et=1,Rt=-1,wt=(()=>{let ue={};return(ie,Ge)=>{ue[ie]!==Ge&&(ue[ie]=Ge,B.classList.toggle(ie,Ge))}})(),Cn=St.querySelector(".lw-schluss"),ft=ue=>{Cn?Cn.before(ue):St.appendChild(ue)},Nt=null,Jt=ue=>{ue!==Nt&&Cn&&(Nt=ue,Cn.inert=ue)},on=document.createElement("aside");on.className="mi-ref",on.inert=!0,on.setAttribute("aria-label","Referenz: der Carport-Planer auf der Website der Zimmerei Schophuis"),on.innerHTML=`<p class="mi-ref-schild"><i></i>Referenz \xB7 von mir gebaut</p><div class="mi-ref-fenster"><div class="mi-ref-leiste"><i></i><i></i><i></i><span>schophuis-dach.de</span></div><div class="mi-ref-bild"><video muted playsinline loop preload="none" tabindex="-1" poster="bilder/ref-sh-planer.webp" aria-label="Aufnahme: Im Planer auf der Website von Schophuis w\xE4chst ein Carport aus Holz, daneben stehen die Ma\xDFe"></video></div>
      <div class="mi-ref-fuss"><b>Zimmerei Schophuis <small>Neuenkirchen</small></b><a class="mi-ref-knopf" href="https://schophuis-dach.de/lohnabbund/privat/#planer" target="_blank" rel="noopener" aria-label="Live ansehen: Der Planer \xF6ffnet auf schophuis-dach.de in einem neuen Fenster">Live ansehen \u2197</a></div></div>`,ft(on);let Vt=on.querySelector("video");Vt.muted=!0;let Gn=!1,cn=!1,Kn=!1,H=(ue,ie)=>{let Ge=ue>.5;on.style.opacity=ue.toFixed(3),on.style.visibility=ue>.002?"visible":"hidden",Ge!==Kn&&(Kn=Ge,on.inert=!Ge),!Gn&&ie>tu[0]-1.6&&ie<tu[1]+1.2&&(Gn=!0,Vt.src="bilder/ref-sh-planer.mp4",Vt.load());let Ze=Gn&&ue>.05;if(Ze!==cn)if(cn=Ze,Ze){let Re=Vt.play();Re&&Re.catch&&Re.catch(()=>{})}else Vt.pause()},je=[["Holz","hell","dunkel"],["Gel\xE4nder","Glas","Edelstahl"],["Licht","Tag","Abend"]],le=document.createElement("div");le.className="mi-wahl",le.inert=!0,le.setAttribute("role","group"),le.setAttribute("aria-label","Treppe zusammenstellen"),le.innerHTML=je.map(([ue,ie,Ge],Ze)=>`<div role="group" aria-label="${ue}"><b>${ue}</b><span><button type="button" data-g="${Ze}" data-w="0" aria-pressed="true">${ie}</button><button type="button" data-g="${Ze}" data-w="1" aria-pressed="false">${Ge}</button></span></div>`).join("")+'<p aria-hidden="true">Ziehen dreht den Blick</p>',ft(le);let Te=document.createElement("div");Te.className="mi-karte",Te.setAttribute("aria-hidden","true"),Te.innerHTML="<small><i></i>Neue Anfrage \xB7 Beispiel</small><b>Kragarmtreppe</b><ul><li></li><li></li><li></li></ul>",St.appendChild(Te);let rt=[0,1,2].map(ue=>[...le.querySelectorAll(`[data-g="${ue}"]`)]),tt=[...Te.querySelectorAll("li")],ln=le.querySelector("p"),Xn=[["Eiche hell","Holz dunkel"],["Gel\xE4nder aus Glas","Gel\xE4nder aus Edelstahl mit Seilen"],["Licht im Handlauf","Licht im Handlauf"]],kn=[0,0,0],Sn=[-1,-1,-1],En=[La(4.2),La(4.2),La(4.2)],Ii=La(7),Er=La(7),hr=La(5),Ci=!1,wr=!1,ha=-1;le.addEventListener("click",ue=>{let ie=ue.target.closest&&ue.target.closest("button");ie&&(Ci=!0,kn[+ie.dataset.g]=+ie.dataset.w)});let fa=ue=>!!(ue&&ue.closest&&ue.closest("a,button,input,textarea,select,header,.mi-ref,.mi-wahl,.kopf")),fr=[qs[0]+.06,qs[1]],mt={an:!1,dreh:0,kipp:0,vd:0,vk:0,zieht:!1,sicher:!1,id:null,x:0,y:0,x0:0,y0:0,t:0,getan:!1},nr=[-4,10],Zs=La(3.2),ir=[0,0],zs=13,go=ue=>{let ie=((ue-90)%360+540)%360-180;ir[0]=-12-ie,ir[1]=70-ie},Ua=ue=>{let ie=ue>0?mt.dreh-ir[1]:ir[0]-mt.dreh;return ie>0?ue*Math.max(0,1-ie/zs):ue},Ba=()=>60/Math.max(320,Math.min(innerWidth,1100))+.12;addEventListener("pointerdown",ue=>{!mt.an||fa(ue.target)||ue.pointerType==="mouse"&&ue.button!==0||(mt.id=ue.pointerId,mt.zieht=!0,mt.sicher=ue.pointerType!=="touch",mt.x=mt.x0=ue.clientX,mt.y=mt.y0=ue.clientY,mt.t=performance.now(),mt.vd=mt.vk=0,mt.sicher&&St.classList.add("mi-zieht"))},{passive:!0}),addEventListener("pointermove",ue=>{if(!mt.zieht||ue.pointerId!==mt.id)return;let ie=ue.clientX-mt.x,Ge=ue.clientY-mt.y;if(!mt.sicher){let Qt=Math.abs(ue.clientX-mt.x0),kt=Math.abs(ue.clientY-mt.y0);if(kt>1.3*Qt&&kt>8){mt.zieht=!1;return}if(Qt<7)return;mt.sicher=!0,mt.x=ue.clientX,mt.y=ue.clientY,St.classList.add("mi-zieht");return}let Ze=performance.now(),Re=Math.max(.008,(Ze-mt.t)/1e3),xt=Ba(),ht=ue.pointerType!=="touch";mt.t=Ze,mt.x=ue.clientX,mt.y=ue.clientY;{let Qt=Ua(ie*xt);mt.dreh+=Qt,mt.vd+=(Qt/Re-mt.vd)*.45}if(Math.abs(mt.dreh)>4&&(mt.getan=!0),ht){let Qt=es(mt.kipp+Ge*xt*.55,nr[0],nr[1]);mt.vk+=((Qt-mt.kipp)/Re-mt.vk)*.45,mt.kipp=Qt}},{passive:!0});let vo=ue=>{ue.pointerId===mt.id&&(mt.zieht=!1,mt.id=null,St.classList.remove("mi-zieht"),(ue.type==="pointercancel"||performance.now()-mt.t>120)&&(mt.vd=mt.vk=0))};addEventListener("pointerup",vo,{passive:!0}),addEventListener("pointercancel",vo,{passive:!0});let D=(ue,ie)=>{if(!mt.zieht){mt.dreh+=Ua(mt.vd*ue);{let Re=mt.dreh>ir[1]?ir[1]:mt.dreh<ir[0]?ir[0]:null;Re!==null&&(mt.dreh+=(Re-mt.dreh)*(1-Math.exp(-ue*7)),mt.vd*=Math.exp(-ue*16))}mt.kipp=es(mt.kipp+mt.vk*ue,nr[0],nr[1]);let Ze=Math.exp(-ue*3.6);mt.vd*=Ze,mt.vk*=Ze,Math.abs(mt.vd)<.05&&(mt.vd=0),Math.abs(mt.vk)<.05&&(mt.vk=0)}let Ge=Zs(ie,ue);return Ge<.002&&!ie?mt.dreh=mt.kipp=mt.vd=mt.vk=0:!ie&&!mt.zieht&&(mt.dreh-=360*Math.round(mt.dreh/360),mt.vd=mt.vk=0),Ge},ce=[[1.9,"ruhe"],[2.78,"wirbel"],[3.66,"stopp"],[Xs[0],"finale"]],Ae="aus",Le=-1,pe=0,Ve=(ue,ie)=>{if(!ue.ton||!ue.ton.ereignis)return;let Ge="aus";ce.forEach(([Re,xt])=>{ie>=Re&&(Ge=xt)});let Ze=Math.round(Zl([ce[1][0],ce[2][0]],ie)*16)/16;Ze!==Le&&(Le=Ze,ue.ton.ereignis("station-wirbel",Ze)),Ge!==Ae&&(Ae=Ge,ue.ton.ereignis("station",Ge)),pe<Ex&&ie>=Ex&&ie-pe<.5&&Ge==="finale"&&ue.ton.ereignis("station-akzent"),pe=ie},It=La(7),qt=La(6),Kt=Vi(0,0,0);function jt(){return-He.U.uKanteU.value*ut}function vn(ue){let ie=ue>Dd[0]-.02&&ue<$t(20.1),Ge=He.wert;if(Object.values(q).forEach(Re=>{Re.tafel.visible=ie&&Re===He}),!ie)return;Ge.licht.value=Pn(Dd,ue),Ge.stufen.value=Pn(hE,ue),Ge.da.value=Pn(Sx,ue),Ge.tritt.value=Pn(fE,ue),Ge.wort.value=Zl(dE,ue),Ge.unter.value=Zl(pE,ue),Ge.sonne.value=Zl(mE,ue),Ge.kantig.value=Pn([$t(18.4),$t(18.9)],ue),Ge.hell.value=1;let Ze=Math.tan(oe*Rr/2)*_e;He.U.uDicke.value=.34/ut*(At?.8:1),He.U.uKanteU.value=-et-Ze*1.03-He.U.uDicke.value*.62,He.U.uKante.value=1,ue<=wx[0]?at.copy(Ce).setPosition(n+Vn,-a-he,Se):ue<=Tx?(s.updateMatrixWorld(!0),at.copy(s.matrixWorld).multiply(de.makeTranslation(0,et,-_e))):at.makeScale(ut,ut,ut).setPosition(n,-a-Lt.uF+et*ut,ts),He.tafel.matrix.copy(at),He.tafel.matrixWorldNeedsUpdate=!0}return{groesse(ue){At=ue<1,oe=ue>=1.25?45:es(2*Math.atan(Math.tan(27*Rr)/ue)/Rr,45,92);let ie=Math.tan(oe*Rr/2),Ge=2*ie*Math.max(ue,.3);Be=At?1.45:3,_e=At?Be/(.86*Ge):Math.max(3,Be/(.62*Ge)),et=At?.3*ie*_e:.22*ie*_e,Se=(At?3.95:4.15)+et,ut=(At?3.95:5.3)/_e,He=q[Be],Lt=O(At),Qe=Kv(i,{bahn:Lt.bahn,S0:a,an:[1.45,1.66],raus:[$t(20),vx-.005],folgtBis:[2,2.7],folgtAb:[40,41],schmal:1}),Qe.groesse(ue),go(Lt.dHalt);let Ze=At?es(2*Math.atan(Math.tan(23.4*Rr)/ue)/Rr,60,88):nl.fov,Re=At?56:36,xt=At?62:42,ht=At?66:42;ot=jc([[1.9,oe],[2.95,hi(oe,Ze,.5)],[3.5,Ze],[5.46,Ze],[5.98,Re],[7.02,Re],[7.6,xt],[8.76,xt],[9.34,ht],[10.3,ht],[qs[0]+.06,Ze],[ua[1],Ze],[ua[1]+.45,At?50:40],[$t(17.05),At?50:40],[$t(17.6),oe],[30,oe]])},bild(ue){let ie=ue.t*Fd,Ge=ue.dt,Ze=It(ie,Ge);Ve(ue,ie);let Re=ie>1.4&&ie<Sx[1]+.02;l.visible=Re,(ie<qs[0]-.3||ie>ua[1])&&(Ci=!1);let xt=ie>ua[1],ht=cE.map((yn,ii)=>{let Pi=Ci?kn[ii]*Pn([qs[0]-.3,qs[0]],ie):xt?0:Pn(yn,ie);Ci||(kn[ii]=Pi>.5?1:0);let ys=kn[ii];return ys!==Sn[ii]&&!xt&&(Sn[ii]=ys,rt[ii].forEach((bo,Mo)=>bo.setAttribute("aria-pressed",Mo===ys)),tt[ii].textContent=Xn[ii][ys]),En[ii](Pi,xt?1:Ge)}),Qt=ht[2],kt=Pn(sE,ie)*(1-Qt),Yn=Pn([$t(18.3),$t(18.6)],ie),vi=Pn([2.45,2.95],ie)*(1-Yn),ei=Pn(At?[$t(20.31),$t(20.46)]:[$t(19.97),$t(20.12)],ie),yi=Pn(ua,ie),Bn=Math.max(kt,yi);ee.material.uniforms.uAn.value=vi,ee.visible=vi>.001,j.visible=ie>1.4&&ie<$t(17.9),vi>.001&&(i.U.bandHell.value*=1-vi),i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Pn([2.9,3.3],ie)*(1-ei)),i.leuchten&&(i.leuchten.strength*=hi(hi(1,.5,Pn([3,3.6],ie)),.07,Bn*(1-ei))*(1-Pn([$t(17.1),$t(17.5)],ie)*(1-ei))),u.value=hi(.85,.05,Bn*(1-ei)),ie>$t(18.24)&&we(),ie>$t(18.3)&&(i.U.uFront.value=a+Lt.uF+et*-ut+jt()+vE([[$t(19.38),-.2],[$t(19.48),1.2],[$t(19.65),6],[$t(19.9),14],[$t(20.2),30]])(ie));let Gi=Math.round((1-ui(.15,.7,Bn)+Pn(At?[$t(20.12),$t(20.34)]:[$t(19.96),$t(20.16)],ie))*50)/50;Gi!==Et&&(Et=Gi,St.style.setProperty("--lw-oben",Et>=1?"":String(+(Et*.85).toFixed(3))),St.style.setProperty("--ak-oben-zeit","0s"));{let yn=Math.round(ui(.3,.62,Bn)*25)/25;yn!==Rt&&(Rt=yn,St.style.setProperty("--mi-hell",yn))}let $i=ie<$t(At?20.24:19.94);if(wt("mi-tag",Bn>.45&&$i),wt("mi-hell",Bn>.55&&ie<$t(20.2)),wt("mi-geht",ie>$t(19.46)&&ie<$t(At?20.36:20.02)),P.zeig(Pn([.25,.5],ie)*(1-Pn(At?[1.8,2]:[3.3,3.6],ie))),Math.abs(ie-Fe)>.02){let yn=ie>Fe;yn!==Ye&&(Ye=yn,De&&(De.textContent=yn?"auf.":"ab.")),Fe=ie}Jt(ie<$t(19.85)),H(Pn([tu[0]+.12,tu[0]+.55],ie)*(1-Pn([tu[1]-.48,tu[1]-.05],ie)),ie);let bi=ie>fr[0]&&ie<fr[1];bi!==mt.an&&(mt.an=bi,St.classList.toggle("mi-drehbar",bi),bi||(mt.zieht=!1,mt.id=null,St.classList.remove("mi-zieht"))),wt("lw-selbst",bi),(ie<fr[0]-.5||ie>fr[1]+1.2)&&(mt.getan=!1);let xi=(yn,ii)=>{yn.style.opacity=ii.toFixed(3),yn.style.visibility=ii>.002?"visible":"hidden"};{let yn=Ii(ie>qs[0]-.02&&ie<yx[1]?1:0,Ge)*Pn([qs[0]-.02,qs[0]+.18],ie)*(1-Pn(yx,ie));xi(le,yn),yn>.5!==wr&&(wr=yn>.5,le.inert=!wr);let ii=Math.round(hr(mt.getan?0:1,Ge)*50)/50;ii!==ha&&(ha=ii,ln.style.opacity=ii);let Pi=Er(ie>_x[0]&&ie<ua[0]+.1?1:0,Ge)*Pn(_x,ie)*(1-Pn([qs[1]-.04,ua[0]+.08],ie));xi(Te,Pi),Te.style.transform=`translateY(${((1-Pi)*14).toFixed(1)}px)`}let dr=.28*(1-Pn([5.5,6],ie)*.6)*(1-Pn([$t(16.8),$t(17.4)],ie)*(1-Pn([$t(19.8),$t(20)],ie))),ai=D(Ge,mt.an?1:0)*Pn([fr[0]-.05,fr[0]+.1],ie)*(1-Pn([fr[1]-.04,fr[1]+.34],ie)),rr=dr*(1-Math.min(1,ai*3)),Ir=Qe.setze(ie,{...ue,zx:ue.zx*rr,zy:ue.zy*rr,dreh:mt.dreh*ai,kipp:mt.kipp*ai});if(h.setze(ie>$t(17.5)?0:Qe.flach(ie)),Ir>0){let yn=Math.min(1,Math.abs(mt.dreh*ai)/40),ii=ot(ie)+(At?4:0)*yn,Pi=hi(s.fov,ii,Ir);Math.abs(Pi-s.fov)>.005&&(s.fov=Pi,s.updateProjectionMatrix()),s.rotateZ(nl.kipp*(At?1:.7)*Rr*xn(ie)*(1-yn)*Ir)}{let yn=Math.max(kt,yi)*(1-Pn([$t(17.7),$t(17.9)],ie));z.visible=yn>.002,z.material.uniforms.uAn.value=yn}let sr=Pn(Id,ie)*(1-Pn(P0,ie)),xs=Pn(xx,ie)*(1-Pn(aE,ie)),$s=yi*(1-Pn(uE,ie));{let yn=Math.max(sr,xs,$s);I.visible=yn>.002,I.material.uniforms.uAn.value=yn}if(vn(ie),!Re){K.netz.visible=X.m.visible=!1,Ht.forEach(yn=>{yn.visible=!1});return}let iu=ie<M1?Math.min(ue.front-a,Jl):hi(Jl,w1,ui(M1-.1,2.68,ie)),xo=1-Pn([2.95,3.3],ie);K.netz.visible=xo>.002,K.wert.vorn.value=iu,K.wert.hinten.value=hi(I0,w1,Pn([2.8,3.3],ie)),K.wert.auslauf.value=hi(.3,1.6,Pn([2.45,2.85],ie)),K.wert.hell.value=xo;let yo=_E(ie),ns=bE(ie),Ks=Pn([2.42,2.75],ie)*(1-Pn([Xs[0]+.08,Xs[0]+.3],ie));X.m.visible=Ks>.002,X.u.uKopf.value=yo,X.u.uEnde.value=Math.min(ns,yo-.12),X.u.uHell.value=Ks,ME(yo,Kt),S.punkt.value.set(Math.min(Kt.x,Vn-.05),-Kt.y,Kt.z,Ks*Pn([2.9,3.2],ie));let da=ie>Id[1]+.01&&ie<xx[1]+.01,ru=da&&ie>P0[0],is=ie<=Id[1]+.01,ji=Zl(L0,Ze);p.wert.da.value=1,p.wert.roh.value=Pn([P0[0],P0[0]+.16],ie),p.setze(ru,ji,Pn([L0[0],L0[0]+.08],Ze)*(1-Pn([L0[1]-.08,L0[1]],Ze)));let Bt=Zl(Xs,ie),Wr=.25*Bt+.75*Bt*Bt*(3-2*Bt),_o=xt?0:1,il=is?1:ui(...E1,Ze),rl=is?1:ui(...lE,Ze),U0=qt(is?1:da?0:Pn([E1[1]-.04,E1[1]+.16],ie),Ge);S.licht.value.set(an.u0+.05,an.u0+.05+(an.u1-an.u0-.05)*Wr),S.led.value=hi(2.6,1,kt)*U0*Pn([Xs[0]-.02,Xs[0]+.06],ie),S.widerschein.value=Wr,S.grund.value=Pn([Xs[0]+.2,Xs[1]+.2],ie),S.tag.value=xt?1:kt,S.dunkel.value=ht[0],S.stahl.value=_o*ht[1],S.schale.value=_o,S.hand.value=_o*ui(0,.35,il),S.glas.value=_o*ui(0,.35,rl)*(1-ht[1]),S.handAn.value=_o*il,S.weiss.value=xt?1:0,S.raumDa.value=Pn([2.5,3],ie),_.zeig(ie>2.4&&!da),_.glasOrt(-1.15*(1-rl)),_.handOrt(-.62*(1-il));let jl=.22,su=(S1[1]-S1[0]-jl)/(Ls-2);for(let yn=0;yn<Ls;yn++){let ii=F[yn],Pi=S1[0]+Math.min(yn,Ls-2)*su,ys=is||xt||yn===Ls-1?1:yn===za?ui(...oE,Ze):ui(Pi,Pi+jl,Ze),bo=is||yn===za||yn===Ls-1?1:ui(0,.4,ys);ii.m.visible=ie>2.4&&!da&&bo>.003,ii.w.da.value=S.raumDa.value*bo,ii.w.treppe.value=hi(.15,1,ys),ii.m.position.set(hi(yn===za?Xl:eu-.5,eu,ys),-(ca(yn+1)+Ld/2),Is(yn+1)),ii.m.rotation.z=0,S.sitz.value[yn]=ui(.45,1,ys)}{let yn=da?1:ui(0,.55,is?sr:xs),ii=is||da&&ie<8?Pn([Id[1]+.01,P0[0]-.01],ie):1,Pi=is||da?hi(eu,Xl,ii):F[za].m.position.x;C.m.visible=yn>.002,C.m.material.depthTest=ru,C.w.da.value=yn,C.m.position.x=Pi,C.w.treppe.value=is||da?1-.85*ii:F[za].w.treppe.value}for(let yn=0;yn<4;yn++)Ne(yn,ie)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){o("ruhig");return}let l=null;try{l=document.createElement("canvas").getContext("webgl2")}catch{}if(!l){o("kein-webgl2");return}i.classList.add("lw-3d");let h="";try{let c=l.getExtension("WEBGL_debug_renderer_info");c&&(h=String(l.getParameter(c.UNMASKED_RENDERER_WEBGL)||""));let M=l.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}l=null,n.has("grafik")&&(h=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),_=ne,S=(c,M,w)=>new _(c,M,w),A=Math.PI*2,y=(c,M,w)=>Math.min(w,Math.max(M,c)),p=(c,M,w)=>{let d=y((w-c)/(M-c),0,1);return d*d*(3-2*d)},k=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),F=()=>{let c=0;for(let M=0;M<4;M++)c+=k();return(c-2)*.87},C=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Un().setRGB(c[0],c[1],c[2],Ti));function K(c,M){c=y(c,0,1)*6;let w=Math.min(5,Math.floor(c));return(M||new Un).copy(C[w]).lerp(C[w+1],c-w)}Object.keys(Sr.spektrum||{}).forEach(function(c){let M=Sr.spektrum[c],w=new Un().setStyle(M[0],Ti),d={};w.getRGB(d,Ti);let L=Math.max(d.r,d.g,d.b,.001);w.setRGB(d.r/L,d.g/L,d.b/L,Ti),C[+c]&&C[+c].lerp(w,y(+M[1],0,1))});let X=new Un(1,.97,.92),j=c=>1.47+.15*c,ee=1.05,z={x:0,z:.34};function I(c){let M=[];for(let w=0;w<3;w++){let d=c+w*A/3;M.push([z.x+ee*Math.cos(d),z.z+ee*Math.sin(d)])}return M}function Z(c,M,w,d,L,W){let $=-(c*w+M*d),J=L/W,Y=1-J*J*(1-$*$);if(Y<0)return null;let xe=J*$-Math.sqrt(Y);return[J*c+xe*w,J*M+xe*d]}function we(c,M){let w=I(c),d=-50,L=0,W=1,$=0,J=!1,Y=[];for(let xe=0;xe<6;xe++){let fe=null;for(let ve=0;ve<3;ve++){let ke=w[ve],qe=w[(ve+1)%3],st=qe[0]-ke[0],it=qe[1]-ke[1],ge=W*it-$*st;if(Math.abs(ge)<1e-9)continue;let dt=((ke[0]-d)*it-(ke[1]-L)*st)/ge,pn=((ke[0]-d)*$-(ke[1]-L)*W)/ge;if(dt>1e-6&&pn>=0&&pn<=1&&(!fe||dt<fe.t)){let Ut=it,Oe=-st,Ke=Math.hypot(Ut,Oe);Ut/=Ke,Oe/=Ke;let Tt=(ke[0]+qe[0])/2-z.x,pt=(ke[1]+qe[1])/2-z.z;Ut*Tt+Oe*pt<0&&(Ut=-Ut,Oe=-Oe),fe={t:dt,nx:Ut,nz:Oe,s:pn,k:ve}}}if(!fe)return null;if(d+=W*fe.t,L+=$*fe.t,Y.push([d,L,fe.s,fe.k]),J){let ve=Z(W,$,-fe.nx,-fe.nz,M,1);if(ve)return{ein:Y[0],aus:[d,L],d:ve};let ke=W*fe.nx+$*fe.nz;W-=2*ke*fe.nx,$-=2*ke*fe.nz}else{let ve=Z(W,$,fe.nx,fe.nz,1,M);if(!ve)return null;W=ve[0],$=ve[1],J=!0}}return null}let he=0,Me=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let M=we(c,j(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<Me&&M.ein[2]>.3&&M.ein[2]<.7&&(Me=w,he=c)}let q={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Sr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Se=c=>y((c-q.geburt[0])/(q.geburt[1]-q.geburt[0]),0,1),He=q.bruch,_e=q.ideen[1]+8e-4,et={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Sr.worte){let c=Sr.worte;c.funke&&(et.funke=c.funke),c.fest&&c.fest.length&&(et.fest=c.fest),c.linie&&c.linie.length===8&&(et.linie=c.linie),c.versteckt&&c.versteckt.length&&(et.versteckt=c.versteckt.concat(et.versteckt.slice(0,c.allgemeineDazu||0)))}let ut=Sr.konzept&&Sr.konzept.length===7?Sr.konzept:null,Be=7,oe=u?.4:.25,at=Ud&&Ud.baue?Ud:null,de=!!at&&!n.has("ganz"),Ce=.875,Je=at?at.weg*100/1400:0,We=1+Je,Ft=c=>c>Ce?c+Je:c,Ht=c=>c<=Ce?c:c<=Ce+Je?Ce:c-Je,Yt=c=>Je?y((c-Ce)/Je,0,1):0,In=c=>/^s3:/.test(c)?Ce+parseFloat(c.slice(3))*Je:Ft(+c),Ne=-22,vt=[28,45],O=60,At=at?at.laenge:0,Qe=O+At,Lt=-18.5,ot=-4.6,xn=-8.6,St=3.6,B=1.1,P=c=>St*(1-.93*p(xn,ot,c)),me=Ne+.8,De=Lt-.75,Ye=De+.3,Fe=2.6,Et=8,Rt=1.26,wt=u?1.4:1.9,Cn=.55,ft=Ye+Fe+2.45,Nt=c=>ft+c*Rt,Jt=8.6,on=1,Vt=.35,Gn=1.5,cn=9.4,Kn=1,H=cn+(Be-1)*Kn,je=c=>Jt+(c-3)*on,le=c=>Gn*(c-3)*(c-3)/9,Te=c=>2*Gn*(c-3)/(9*on),rt=c=>cn+c*Kn,tt=Math.ceil(Qe/oe)+1,ln=Math.ceil((H+2)/oe)+1,Xn=c=>c/(Be-1),kn=[];for(let c=0;c<Be;c++)kn.push(we(he,j(Xn(c))));let Sn=kn[0].ein[0],En=[{s:vt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Sr.leit&&Sr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:Sr.werkNamen&&Sr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:vt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Sr.leit&&Sr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];En.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=K(c.u)});let Ii=En[1].unten_s+5,Er=En.slice(),hr=at?{s:Ii+(at.zone[0]+at.zone[1])/2,b:at.breite,h:at.zone[1]-at.zone[0],oben_s:Ii+at.zone[0],unten_s:Ii+at.zone[1],leit:at.leit,leitText:Sr.station&&Sr.station.leitText||""}:null;hr&&Er.push(hr);let Ci=new Float32Array(Be),wr=u?H+1.05:H+(ut?2.3:.15);function ha(c,M,w){let d=Er[c];return M!==d.leit?0:c===Er.length-1?1-p(d.unten_s+.6,d.unten_s+3,w):1}let fa=S(),fr=S(),mt=[0,0,0,0];function nr(c,M,w){let d=M.d[1]/M.d[0],L=M.aus[1],W=M.aus[0],$=je(c),J=rt(c),Y=2*(W+($-L)/d)-J,xe=Math.max(J-Y,.5),fe=y((w-Y)/xe,0,1);return w<=Y?(mt[0]=L+d*(w-W),mt[1]=d):w>=J?(mt[0]=$,mt[1]=0):(mt[0]=L+d*(Y-W)+d*(w-Y-xe*fe*fe*fe*(1-.5*fe)),mt[1]=d*(1-fe*fe*(3-2*fe))),mt[2]=fe,mt[3]=le(c)*p(Y,J+1.5,w),mt}function Zs(c,M,w,d,L){let W=w[c],$=p(1.5,6,M),J=(W.aus[0]+W.d[0]*M)*(1-$)+M*$,Y=nr(c,W,J),xe=Y[0],fe=Y[1],ve=Y[2],ke=Y[3],qe=c===3?0:ke/le(c);d.set(xe,-J,ke),L.set(1,fe,Te(c)*qe+.42*Math.sin(Math.PI*ve)).normalize();let st=c<Be-1?c+1:c-1;Y=nr(st,w[st],J);let it=Math.max(.012,Math.hypot(Y[0]-xe,Y[3]-ke)/Math.sqrt(1+fe*fe)*.52),ge=Math.min(it,Vt)*(1+(c===En[0].leit?.78:.55)*Ci[c]*p(cn-1.2,cn-.2,M)),dt=1-p(.8,1.15,it/Vt);for(let Oe=0;Oe<Er.length;Oe++){let Ke=Er[Oe],Tt=Oe===Er.length-1;if(M<Ke.oben_s-7||!Tt&&M>Ke.unten_s+6.4)continue;let pt=p(Ke.oben_s-7,Ke.oben_s-.8,M)*(Tt?1:1-p(Ke.unten_s+.8,Ke.unten_s+6.4,M)),Ee=0,un=0;for(let Nn=0;Nn<Be;Nn++){let nt=1+1.4*ha(Oe,Nn,M);Ee+=nt,Nn<c&&(un+=nt)}let zt=1+1.4*ha(Oe,c,M);fa.set(Jt+((un+zt/2)/Ee-.5)*Ke.b,-M,-.06),d.lerp(fa,pt),fr.set(1,0,0),L.lerp(fr,pt).normalize(),ge+=(zt/Ee*Ke.b/2*1.02-ge)*pt,dt=Math.max(dt,pt)}let pn=Er[Er.length-1].unten_s+.8,Ut=y((M-pn)/(Qe-.15-pn),0,1);return Ut>0&&(d.x+=(Jt-d.x)*Ut,d.z*=1-Ut,ge=Math.max(.012,ge*(1-Ut)*(1+1.8*Ut))),[ge,dt]}let ir=new Float32Array(tt*Be*4),zs=new Float32Array(tt*Be*4),go=S(),Ua=S(),Ba=kn;function vo(c,M){Ba=c;for(let w=0;w<Be;w++)for(let d=0;d<M;d++){let L=Zs(w,d*oe,c,go,Ua),W=(w*tt+d)*4;ir[W]=go.x,ir[W+1]=go.y,ir[W+2]=go.z,ir[W+3]=L[0],zs[W]=Ua.x,zs[W+1]=Ua.y,zs[W+2]=Ua.z,zs[W+3]=L[1]}}vo(kn,tt);function D(c){let M=new Fc(c,tt,Be,gs,Hs);return M.minFilter=M.magFilter=Vr,M.needsUpdate=!0,M}let ce=D(ir),Ae=D(zs),Le=!1;function pe(c,M){let[w,d]=En,L=hr,W=1-Math.exp(-M*7),$=[p(wr,wr+.6,c)*(1-p(w.unten_s+2,w.unten_s+4,c)),p(w.unten_s+5.15,w.unten_s+5.75,c)*(1-p(d.unten_s+2,d.unten_s+4,c))];L&&$.push(p(d.unten_s+5.15,d.unten_s+5.75,c)*(1-p(L.unten_s+2,L.unten_s+4,c)));let J=!1,Y=new Float32Array(Be);Er.forEach((xe,fe)=>{Y[xe.leit]=Math.max(Y[xe.leit],$[fe])}),Er.map(xe=>xe.leit).filter((xe,fe,ve)=>ve.indexOf(xe)===fe).forEach(xe=>{let fe=Ci[xe]+(Y[xe]-Ci[xe])*W;Math.abs(Y[xe]-fe)<.002&&(fe=Y[xe]),fe!==Ci[xe]&&(Ci[xe]=fe,J=!0)}),Re.uLeitA.value=Ci[w.leit],Re.uLeitB.value=Ci[d.leit],Re.uLeitC.value=L&&L.leit!==w.leit&&L.leit!==d.leit?Ci[L.leit]:0,(J||!Le)&&(Le=!0,vo(Ba,tt),ce.needsUpdate=!0,Ae.needsUpdate=!0)}let Ve=new xd({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),It=window.devicePixelRatio||1,qt=Math.min(It,u?1.5:2),Kt=Math.min(It,u?1:1.25),jt=v?(function(){let c=(d,L,W)=>({pr:Math.min(It,d),schein:1,menge:L,ms:W});if(u){let d=[1.5,1.25,1].filter(L=>L<=It+.01);return d.length||d.push(It),d.map(L=>c(L,1,0)).concat([c(.85,.55,0),c(.7,.4,0)])}let M=Math.min(It,2),w=[M];return[1.5,1.25,1].forEach(d=>{d<w[w.length-1]-.01&&w.push(d)}),w.map(d=>c(d,1,4)).concat([c(1,1,0),c(.8,.8,0),c(.65,.55,0),c(.5,.4,0)])})():(function(){let c=[qt];[1.5,1.25,1].forEach(d=>{d<c[c.length-1]-.01&&d>=Kt-.01&&c.push(d)});let M=c.map(d=>({pr:d,schein:1,menge:1})),w=c[c.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),vn=1,ue=n.has("fest")?Math.max(0,Math.min(jt.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(h)?jt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(h)?jt.findIndex(c=>!c.ms):0,ie=u||v&&!jt[ue].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!jt[ue].ms),Ve.setPixelRatio(jt[ue].pr),Ve.setClearColor(0,1);let Ge=new Rl,Ze=new Hr(45,1,.05,300),Re={uFront:{value:Ne},uZeit:{value:0},uMaus:{value:new lt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:C},tC:{value:ce},tB:{value:Ae},uWelle0:{value:new ni(0,0,0,-99)},uWelle1:{value:new ni(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ni(0,22,0,0)},uStrahlL:{value:new ni(0,0,0,0)},uRingL:{value:new ni(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},xt=(c,M)=>{let w={};return c.forEach(d=>{w[d]=Re[d]}),Object.assign(w,M||{})},ht={blending:Rs,depthWrite:!1,depthTest:!1,transparent:!0},Qt=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,kt=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Yn=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,vi=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,ei=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${tt}.0; const float NB = ${Be}.0; const float DS = ${oe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${En[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${En[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${hr?hr.leit:99}.0))) * uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }`;(function(){let c=Be*tt*2,M=new Float32Array(c),w=new Float32Array(c),d=new Float32Array(c),L=[];for(let Ut=0,Oe=0;Ut<Be;Ut++)for(let Ke=0;Ke<tt;Ke++)for(let Tt=0;Tt<2;Tt++,Oe++)M[Oe]=Ke*oe,w[Oe]=Tt?1:-1,d[Oe]=Ut;for(let Ut=0;Ut<Be;Ut++)for(let Oe=0;Oe<tt-1;Oe++){let Ke=(Ut*tt+Oe)*2;L.push(Ke,Ke+1,Ke+2,Ke+1,Ke+3,Ke+2)}let W=new On;W.setAttribute("position",new Pt(new Float32Array(c*3),3)),W.setAttribute("aS",new Pt(M,1)),W.setAttribute("aU",new Pt(w,1)),W.setAttribute("aI",new Pt(d,1)),W.setIndex(L);let $=new Rn(W,new nn(Object.assign({side:gi,uniforms:xt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Qt+kt+ei+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Qt+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},ht)));$.frustumCulled=!1,$.renderOrder=3,Ge.add($),Re.bandHell=$.material.uniforms.uHell;let J=u?900:2600,Y=J*2,xe=new Float32Array(Y),fe=new Float32Array(Y),ve=new Float32Array(Y),ke=new Float32Array(Y),qe=new Float32Array(Y),st=new Float32Array(Y);for(let Ut=0;Ut<J;Ut++){let Oe=Math.floor(k()*Be),Ke=k()*Qe,Tt=(k()*2-1)*.95,pt=1.6+k()*3.4,Ee=k()*100;for(let un=0;un<2;un++){let zt=Ut*2+un;xe[zt]=Oe,fe[zt]=Ke,ve[zt]=Tt,ke[zt]=pt,qe[zt]=Ee,st[zt]=un}}let it=new On;it.setAttribute("position",new Pt(new Float32Array(Y*3),3)),[["aI",xe],["aS0",fe],["aU",ve],["aV",ke],["aK",qe],["aEnde",st]].forEach(Ut=>it.setAttribute(Ut[0],new Pt(Ut[1],1)));let ge=Ut=>new nn(Object.assign({uniforms:xt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Qt+kt+ei+Yn+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Qe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ut?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ut?vi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},ht)),dt=new oo(it,ge(!1)),pn=new Ea(it,ge(!0));dt.frustumCulled=pn.frustumCulled=!1,dt.renderOrder=pn.renderOrder=4,Ge.add(dt,pn),Re.flussGroesse=pn.material.uniforms.uGroesse})();let yi=(function(){let c=u?240:420,M=c*2,w=new Float32Array(M),d=new Float32Array(M),L=[],W=Ye-.3,$=Sn+.02;for(let fe=0;fe<c;fe++)for(let ve=0;ve<2;ve++)w[fe*2+ve]=W+($-W)*fe/(c-1),d[fe*2+ve]=ve?1:-1;for(let fe=0;fe<c-1;fe++){let ve=fe*2;L.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let J=new On;J.setAttribute("position",new Pt(new Float32Array(M*3),3)),J.setAttribute("aS",new Pt(w,1)),J.setAttribute("aSeite",new Pt(d,1)),J.setIndex(L);let Y=[];for(let fe=0;fe<Et;fe++)Y.push(new ni(99,0,99,0));let xe=new Rn(J,new nn(Object.assign({side:gi,uniforms:xt(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:Y}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Qt+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Et}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Et}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Ye-.06).toFixed(3)}, ${(Ye+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ht)));return xe.frustumCulled=!1,xe.renderOrder=6,xe.visible=!1,Ge.add(xe),xe})(),Bn=.46,Gi=S(1,0,0),$i=S(0,Math.sin(Bn),-Math.cos(Bn)),bi=S(0,Math.cos(Bn),Math.sin(Bn)),xi=u?.7:1.02,dr=.085,ai=new Rn(new Ai(2*xi+1.8,2*xi+1.8),new nn(Object.assign({side:gi,uniforms:{uZeit:Re.uZeit,uR:{value:xi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:xi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Qt+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ht)));ai.rotation.x=-Math.PI/2+Bn,ai.renderOrder=5,ai.frustumCulled=!1,ai.visible=!1,Ge.add(ai);let rr=new Rn(new Ai(1,1),new nn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ht)));rr.renderOrder=11,rr.frustumCulled=!1,rr.visible=!1,Ge.add(rr);let Ir=new Rn(new Ai(16,16),new nn(Object.assign({side:gi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ht)));Ir.rotation.x=-Math.PI/2+Bn,Ir.renderOrder=8,Ir.frustumCulled=!1,Ir.visible=!1,Ge.add(Ir);let sr=et.linie.map((c,M)=>({text:c,j:M,seite:M%2?-1:1,p:[S(),S(),S(),S()],z:new ni,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),xs=(function(){let c=u?56:90,M=Et*c*2,w=new Float32Array(M),d=new Float32Array(M),L=new Float32Array(M),W=[];for(let xe=0,fe=0;xe<Et;xe++)for(let ve=0;ve<c;ve++)for(let ke=0;ke<2;ke++,fe++)w[fe]=xe,d[fe]=ve/(c-1),L[fe]=ke?1:-1;for(let xe=0;xe<Et;xe++)for(let fe=0;fe<c-1;fe++){let ve=(xe*c+fe)*2;W.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let $=new On;$.setAttribute("position",new Pt(new Float32Array(M*3),3)),$.setAttribute("aJ",new Pt(w,1)),$.setAttribute("aT",new Pt(d,1)),$.setAttribute("aSeite",new Pt(L,1)),$.setIndex(W);let J=xe=>sr.map(fe=>fe.p[xe]),Y=new Rn($,new nn(Object.assign({side:gi,uniforms:xt(["uFront","uZeit"],{uP0:{value:J(0)},uP1:{value:J(1)},uP2:{value:J(2)},uP3:{value:J(3)},uZ:{value:sr.map(xe=>xe.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Et}]; uniform vec3 uP1[${Et}]; uniform vec3 uP2[${Et}]; uniform vec3 uP3[${Et}]; uniform vec4 uZ[${Et}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Qt+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ht)));return Y.frustumCulled=!1,Y.renderOrder=6,Y.visible=!1,Ge.add(Y),Y})();function $s(c,M,w){let d=1-M,[L,W,$,J]=c.p;return w.set(d*d*d*L.x+3*d*d*M*W.x+3*d*M*M*$.x+M*M*M*J.x,d*d*d*L.y+3*d*d*M*W.y+3*d*M*M*$.y+M*M*M*J.y,d*d*d*L.z+3*d*d*M*W.z+3*d*M*M*$.z+M*M*M*J.z)}function iu(c){sr.forEach(function(M,w){let d=Nt(w),L=(c?.98:1.5)+(c?.1:.2)*(w*7%3)/2,W=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(c?.45:1),$=(c?1.75:2.05)+.14*(w*5%3),[J,Y,xe,fe]=M.p;if(fe.set(0,-(d-Cn),0),J.set(M.seite*L,fe.y+$,W),Y.set(J.x*.42,J.y-.22,J.z*.42),xe.copy(fe),xe.y+=.95,a){let ve=new ne,ke=0,qe=1;for(let ge=0;ge<22;ge++){let dt=(ke+qe)/2;$s(M,dt,ve),Math.hypot(ve.x,ve.z)>.09?ke=dt:qe=dt}$s(M,qe,ve),M.pT=(M.pT||new ne).copy(ve);let st=0,it=1;for(let ge=0;ge<22;ge++){let dt=(st+it)/2;dt*dt*(3-2*dt)*.55+dt*.45<qe?st=dt:it=dt}M.vor=(1-it)*wt}})}let xo=ys();xo.visible=!1;let yo=u?8:16,ns=14,Ks=(function(){let c=yo*(ns+1)*2,M=new Float32Array(c*3),w=new Float32Array(c*3),d=new Float32Array(c),L=new Float32Array(c),W=new Float32Array(c),$=new Float32Array(c),J=[];for(let ve=0;ve<yo;ve++)for(let ke=0;ke<=ns;ke++)for(let qe=0;qe<2;qe++){let st=(ve*(ns+1)+ke)*2+qe;d[st]=qe?1:-1,L[st]=ke/ns}for(let ve=0;ve<yo;ve++)for(let ke=0;ke<ns;ke++){let qe=(ve*(ns+1)+ke)*2;J.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}let Y=new On;Y.setAttribute("position",new Pt(M,3).setUsage(Vs)),Y.setAttribute("aTan",new Pt(w,3).setUsage(Vs)),Y.setAttribute("aSeite",new Pt(d,1)),Y.setAttribute("aK",new Pt(L,1)),Y.setAttribute("aA",new Pt(W,1).setUsage(Vs)),Y.setAttribute("aB",new Pt($,1).setUsage(Vs)),Y.setIndex(J);let xe=new Rn(Y,new nn(Object.assign({side:gi,uniforms:xt(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ht)));xe.frustumCulled=!1,xe.renderOrder=7,xe.visible=!1,Ge.add(xe);let fe=[];for(let ve=yo-1;ve>=0;ve--)fe.push(ve);return{m:xe,g:Y,pos:M,tan:w,aa:W,bb:$,frei:fe}})();function da(){return Ks.frei.length?Ks.frei.pop():-1}function ru(c){c.schweif>=0&&(Ks.frei.push(c.schweif),c.schweif=-1)}let is=[-1,-.9,1.5,1.6],ji=u?88:156,Bt=[],Wr=new On,_o=new Float32Array(ji*6),il=new Float32Array(ji*2),rl=new Float32Array(ji*2),U0=new Float32Array(ji*2),jl=new Float32Array(ji*2);(function(){let c=et.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],d=0,L=0;for(let $=0;$<ji;$++){let J=($+k()*.8)/ji,Y=!1,xe=J<.55?.26+.58*J/.55:.84+.145*(J-.55)/.45,fe,ve,ke;if(Y)fe=M[$][0],ve=M[$][1],ke=M[$][2];else{let un=k()*A,zt=(.55+.45*k())*(.85+.75*xe);fe=Math.cos(un)*zt*(u?1:1.3),ve=Math.sin(un)*zt*(u?1.5:1),ve<.12&&(ve=.12+(.12-ve)*.7),ke=F()*1}let qe=xe-.25*k()*k(),st=k()*A,it=Math.acos(k()*2-1),ge=(u?1.3:1.75)+Math.pow(k(),.8)*(u?1.25:2.15),dt=S(Math.sin(it)*Math.cos(st)*ge*(u?.85:1.25),Math.cos(it)*ge,Math.sin(it)*Math.sin(st)*ge);dt.y<0?dt.y*=.4:u&&(dt.y*=1.4);let pn="",Ut=xe>.84?.1+.04*k():.14+.04*k(),Oe=k()*100,Ke=k(),Tt=Math.pow(k(),2.6),pt=.62+.45*Ke+1*Tt,Ee=.42+1.9*Tt;Bt.push({g:xe,auf:Math.max(0,xe-qe),reise:Ut,ab:S(fe,ve,ke),heim:S(),weit:dt,k:Oe,gr:pt,hell:Ee,text:pn,versteckt:!Y,sicht:0,ort:S(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),U0[$*2+1]=1}Bt.forEach(function($){let J=$.k*.6180339%1;$.geb=y(Math.min(.74*J,.06+1.5*($.g-$.reise)-.1),0,.74)}),Wr.setAttribute("position",new Pt(_o,3).setUsage(Vs)),Wr.setAttribute("aA",new Pt(il,1).setUsage(Vs)),Wr.setAttribute("aG",new Pt(rl,1)),Wr.setAttribute("aEnde",new Pt(U0,1)),Wr.setAttribute("aS",new Pt(jl,1).setUsage(Vs));for(let $=0;$<ji;$++)rl[$*2]=rl[$*2+1]=Bt[$].gr;let W=new Float32Array(ji*2);for(let $=0;$<ji;$++)W[$*2]=W[$*2+1]=Bt[$].k;Wr.setAttribute("aK",new Pt(W,1))})();let su=(function(){let c=d=>new nn(Object.assign({uniforms:xt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Qt+kt+Yn+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${d?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${d?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:d?vi+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ht)),M=new Ea(Wr,c(!0)),w=new oo(Wr,c(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,Ge.add(M,w),Re.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),yn=(function(){let c=u?3200:8200,M=new Float32Array(c*3),w=new Float32Array(c),d=new Float32Array(c),L=new Float32Array(c);for(let fe=0;fe<c;fe++){let ve=Ne-12+k()*(Qe-Ne+26),ke=ve<3,qe=(ke?5.2:5)+Math.pow(k(),.65)*17,st=k()*A;ke&&Math.sin(st)*qe>1.2&&(st=-st),M.set([Math.cos(st)*qe+Jt*p(1,9,ve),-ve,Math.sin(st)*qe],fe*3),w[fe]=k()*100,d[fe]=(.2+k()*.42)*(1+1.6*p(0,Qe,ve)),L[fe]=ve<0?0:p(0,20,ve)*(k()<.55?1:0)}let W=new On;W.setAttribute("position",new Pt(M,3)),W.setAttribute("aK",new Pt(w,1)),W.setAttribute("aH",new Pt(d,1)),W.setAttribute("aF",new Pt(L,1));let $={value:1},J=()=>{let fe=new Ea(W,new nn(Object.assign({uniforms:xt(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:$,uDa:{value:1}}),vertexShader:Qt+kt+Yn+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:vi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},ht)));return fe.frustumCulled=!1,fe.renderOrder=1,Ge.add(fe),fe},Y=J(),xe=J();return xe.visible=!1,Re.leereGroesse=$,{a:Y,b:xe}})(),ii=(function(){let c=u?1300:3400,M=u?8:20,w=u?260:620,d=c+M+w,L=new Float32Array(d*3),W=new Float32Array(d),$=new Float32Array(d),J=new Float32Array(d);for(let qe=0;qe<c;qe++){let st=k()<.2,it=st?Ne-5+k()*(Ye+5-Ne+5):Ne-3+k()*(Sn+.5-Ne+3),ge=st?3.8+k()*5.4:.3+3.3*k(),dt=k()*A,pn=Math.cos(dt)*ge,Ut=Math.sin(dt)*ge;Ut>.8&&Math.abs(pn)<2.4&&(Ut=-Ut),L.set([pn,-it,Ut],qe*3),W[qe]=k()*100,$[qe]=.35+.9*Math.pow(k(),2.2)}{let qe=(it,ge)=>{let dt=Math.sin(it*12.9898+ge*78.233)*43758.5453;return dt-Math.floor(dt)},st=(me+De)/2;for(let it=0;it<M;it++){let ge=c+it,dt=qe(it,1)*2-1,pn=qe(it,2)*A,Ut=Math.sqrt(1-dt*dt),Oe=4.3+1.2*qe(it,3),Ke=Ut*Math.cos(pn),Tt=Ut*Math.sin(pn)*.8,pt=dt;pt>.55&&(pt=-pt),L.set([Ke*Oe,-st+Tt*Oe,pt*Oe],ge*3),W[ge]=qe(it,4)*100,$[ge]=4+3*qe(it,5)}for(let it=0;it<w;it++){let ge=c+M+it,dt=qe(it,6)*A,pn=(qe(it,7)<.7?.17:.5)*Math.sqrt(qe(it,8)),Ut=Ye+.2+qe(it,9)*(Sn+.1-Ye-.2);L.set([Math.cos(dt)*pn,-Ut,Math.sin(dt)*pn],ge*3),W[ge]=qe(it,10)*100,$[ge]=1,J[ge]=1}}let Y=new On;Y.setAttribute("position",new Pt(L,3)),Y.setAttribute("aK",new Pt(W,1)),Y.setAttribute("aH",new Pt($,1)),Y.setAttribute("aT",new Pt(J,1));let xe={value:1},fe=()=>{let qe=new Ea(Y,new nn(Object.assign({uniforms:xt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:xe,uHell:{value:1}}),vertexShader:Qt+kt+Yn+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Bn).toFixed(4)}, ${Math.sin(Bn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:vi+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ht)));return qe.frustumCulled=!1,qe.renderOrder=2,Ge.add(qe),qe},ve=fe(),ke=fe();return ke.visible=!1,Re.staubGroesse=xe,{a:ve,b:ke}})(),Pi=new Rn(new Nc(150,40,20),new nn({side:tr,depthWrite:!1,depthTest:!1,blending:Rs,transparent:!0,uniforms:xt(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Qt+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(Pi.renderOrder=0,Pi.frustumCulled=!1,Ge.add(Pi),v&&x.indexOf("nebelbild")<0)try{let c=new zc(u?256:512,{type:Mr,generateMipmaps:!1,minFilter:Zi,magFilter:Zi}),M=new Rl,w=Pi.material;M.add(Pi),new Dc(1,400,c).update(Ve,M),Ge.add(Pi),Pi.material=new nn({side:tr,depthWrite:!1,depthTest:!1,blending:Rs,transparent:!0,uniforms:{tN:{value:c.texture},uNebel:Re.uNebel},vertexShader:w.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),w.dispose()}catch{Pi.parent!==Ge&&Ge.add(Pi)}function ys(){let c=new Rn(new Ai(1,1),new nn(Object.assign({uniforms:{uZeit:Re.uZeit,uSp:Re.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new lt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Qt+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ht)));return c.frustumCulled=!1,c.renderOrder=9,Ge.add(c),c}function bo(c,M,w,d,L){let W=c.material.uniforms,$=2*(d*3.2+36);W.uKern.value=w,W.uHof.value=d,W.uPx.value=$,c.position.copy(M),c.scale.setScalar($*L)}let Mo=ys(),B0=ys(),R1=S(Jt,-Qe,0),So=1,Ql=new Ar;Ql.position.set(z.z,-z.x,0);let ec=I(he).map(c=>new lt(c[1]-z.z,-(c[0]-z.x))),C1=(function(){let c=new Cl(ec),M=new Bc(c,{depth:2*So-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-So+.07),M.computeVertexNormals(),M})(),P1=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Bd=new Ji(4,4,{type:Mr,depthBuffer:!1}),sl=new nn({transparent:!0,depthWrite:!1,depthTest:!1,side:Ns,uniforms:{tHinter:{value:Bd.texture},uAufl:{value:new lt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ne},uZeit:Re.uZeit,uSp:Re.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Qt+P1+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),L1=new nn(Object.assign({side:tr,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:P1+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ht)),au=new Rn(C1,sl),Nd=new Rn(C1,L1);au.renderOrder=12,Nd.renderOrder=8;let ou=(function(){let c=[],M=[],w=[];for(let J=0;J<3;J++){let Y=ec[J],xe=ec[(J+1)%3];w.push([Y.x,Y.y,So,xe.x,xe.y,So])}for(let J=0;J<3;J++){let Y=ec[J];w.push([Y.x,Y.y,So,Y.x,Y.y,-So])}for(let J=0;J<3;J++){let Y=ec[J],xe=ec[(J+1)%3];w.push([Y.x,Y.y,-So,xe.x,xe.y,-So])}let d=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((J,Y)=>{let xe=Y<3?d[Y]:Y<6?.54:[.7,.8,.9][Y-6],fe=Y<3?L[Y]:Y<6?.7:[.8,.9,1][Y-6];c.push(...J),M.push(xe,fe)});let W=new On;W.setAttribute("position",new ci(c,3)),W.setAttribute("aL",new ci(M,1));let $=new oo(W,new nn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ht)));return $.renderOrder=13,$})();Ql.add(Nd,au,ou),Ge.add(Ql);let tc=new On,kd=new Float32Array((Be+1)*2*3),Od=new Float32Array((Be+1)*2*3),Hd=new Float32Array((Be+1)*2),N0=new Un;{let c=[];for(let M=0;M<Be;M++){let w=M*2;c.push(w,w+1,w+2,w+1,w+3,w+2)}tc.setIndex(c);for(let M=0;M<=Be;M++)K((M-.5)/(Be-1),N0).lerp(X,.35),Od.set([1,.97,.92],M*6),Od.set([N0.r,N0.g,N0.b],M*6+3),Hd[M*2]=0,Hd[M*2+1]=1}tc.setAttribute("position",new Pt(kd,3).setUsage(Vs)),tc.setAttribute("color",new Pt(Od,3)),tc.setAttribute("aD",new Pt(Hd,1));let lu=new Rn(tc,new nn(Object.assign({side:gi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Re.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ht)));lu.frustumCulled=!1,lu.renderOrder=10,Ge.add(lu);function I1(c){for(let w=0;w<=Be;w++){let d=c[Math.min(w,Be-1)],L=c[Math.max(w-1,0)],W=(w/Be-.5)*2*.07;kd.set([d.ein[1]+W,-d.ein[0],0],w*6);let $=(d.aus[1]+L.aus[1])/2,J=-(d.aus[0]+L.aus[0])/2,Y=w===0?d.aus[1]-(c[1].aus[1]-d.aus[1])*.5:w===Be?L.aus[1]+(L.aus[1]-c[Be-2].aus[1])*.5:$,xe=w===0?-d.aus[0]+(c[1].aus[0]-d.aus[0])*.5:w===Be?-L.aus[0]-(L.aus[0]-c[Be-2].aus[0])*.5:J;kd.set([Y,xe,0],w*6+3)}tc.attributes.position.needsUpdate=!0}I1(kn),sl.uniforms.uEin.value.set(kn[0].ein[1],-kn[0].ein[0],0);let Eo=S((kn[0].aus[1]+kn[Be-1].aus[1])/2,-(kn[0].aus[0]+kn[Be-1].aus[0])/2,0),Na=new Rn(new Ai(15,15),new nn(Object.assign({uniforms:{uZeit:Re.uZeit,uSp:Re.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Qt+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ht)));Na.position.copy(Eo),Na.frustumCulled=!1,Na.renderOrder=14,Ge.add(Na);let pa=new Rn(new Ai(56,56),new nn(Object.assign({side:gi,uniforms:{uSp:Re.uSp,uZeit:Re.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Qt+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ht)));pa.position.copy(Eo),pa.frustumCulled=!1,pa.renderOrder=14,Ge.add(pa);let D1=[au,Na,pa];function Cx(c){let M=[];for(let w=0;w<Be;w++)M.push(we(c,j(Xn(w)))||kn[w]);vo(M,ln),ce.needsUpdate=!0,Ae.needsUpdate=!0,I1(M)}let Px=new f0,k0=null;function Lx(){return k0||(k0=new Promise(function(c){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),d=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&d<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let W=document.createElement("canvas");W.width=1,W.height=2;let $=W.getContext("2d");$.drawImage(L,0,0);let J=$.getImageData(0,0,1,1).data;c(J[2]>200&&J[0]<50)},function(){c(!1)})}catch{c(!1)}}),k0)}function O0(c,M){let w=new Hi;w.colorSpace=Ti,w.anisotropy=4;let d=function(){let $=function(){try{Ve.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback($,{timeout:1500}):setTimeout($,60)},L=function(){Px.load(c,function($){w.image=$.image,w.flipY=!0,w.needsUpdate=!0,d()})},W=function(){Lx().then(function($){if(!$){L();return}fetch(c).then(function(J){if(!J.ok)throw new Error(J.status);return J.blob()}).then(function(J){return createImageBitmap(J,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(J){w.image=J,w.flipY=!1,w.needsUpdate=!0,d()}).catch(L)})};return M>0?setTimeout(W,M):W(),w}let nc=new Fc(new Uint8Array([6,7,10,255]),1,1);nc.needsUpdate=!0,En.forEach(function(c){let M=new Ar;M.position.set(Jt,-c.s,0),Ge.add(M);let w=new Rn(new Ai(c.b,c.h),new nn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ta,blendSrc:Aa,blendDst:ks,uniforms:{uBild:{value:nc},uBild2:{value:nc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Re.uZeit,uSp:Re.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Qt+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let d=new Rn(new Ai(c.b+5,c.h+5),new nn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new lt(c.b/(c.b+5),c.h/(c.h+5))},uZeit:Re.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ht)));d.position.z=-.08,d.renderOrder=2,d.frustumCulled=!1,M.add(d,w);let L=new Rn(pa.geometry,pa.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),c.ring=L,c.moment=-99,c.gruppe=M,c.flaeche=w.material.uniforms,c.schein=d.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Vd=["hero",1,2,4,5].map(c=>"bilder/ref-eh-"+c+".webp"),wo=[],H0=0,V0=0,Ix=de?nc:O0(Vd[0]);En[0].flaeche.uBild.value=Ix;let Dx=de?nc:O0("bilder/ref-golf-film.webp");En[1].flaeche.uBild.value=Dx;let qr=null,cu=null;function zx(){qr||(qr=document.createElement("video"),qr.muted=!0,qr.loop=!0,qr.playsInline=!0,qr.setAttribute("playsinline",""),qr.preload="auto",qr.src="bilder/ref-golf-film.mp4",qr.addEventListener("playing",function(){cu||(cu=new ju(qr),cu.colorSpace=Ti,En[1].flaeche.uBild2.value=cu)}))}let Xr,pr,al;if(v){Ve.toneMapping=la;let c=new Pa,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w=(ge,dt)=>new nn({uniforms:ge,vertexShader:M,fragmentShader:dt,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=ge=>new Ji(4,4,{type:Mr,depthBuffer:ge,minFilter:Zi,magFilter:Zi,generateMipmaps:!1}),L=d(!0);L.samples=jt[ue].ms||0;let W=7,$=[.33,.8,.56,.32,.35,.11,.21],J=1.04,Y=[],xe=[],fe=jt[ue].ms?0:1;for(let ge=0;ge<W;ge++)Y.push(d(!1)),ge<W-1&&xe.push(d(!1));let ve=w({tBild:{value:L.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new lt}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),ke=w({tBild:{value:null},uT:{value:new lt}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),qe=w({tKlein:{value:null},tEbene:{value:null},uT:{value:new lt},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),st=w({tBild:{value:L.texture},tSchein:{value:xe[fe].texture},uTS:{value:new lt(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 bik(sampler2D t, vec2 uv, vec2 tx) { vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w3 = f3 / 6.0, s0 = w0 + w1, s1 = 1.0 - s0, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0).rgb + s1.x * texture2D(t, vec2(h1.x, h0.y)).rgb) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)).rgb + s1.x * texture2D(t, h1).rgb); }
      vec3 neutral(vec3 color) { float x = min(color.r, min(color.g, color.b)), offset = x < .08 ? x - 6.25 * x * x : .04; color -= offset;
        float peak = max(color.r, max(color.g, color.b)); if (peak < .76) return color;
        float d = .24, newPeak = 1.0 - d * d / (peak + d - .76); color *= newPeak / peak;
        float g = 1.0 - 1.0 / (.15 * (peak - newPeak) + 1.0); return mix(color, vec3(newPeak), g); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = texture2D(tBild, vUv).rgb;
        if (uSaum > .000001) { c.r = texture2D(tBild, vUv - v).r; c.b = texture2D(tBild, vUv + v).b; }      /* Farbsaum wie im Korn-Durchgang; vor dem Brechen ist er 0 */
        c = max(neutral(heil(c) + uStaerke * heil(bik(tSchein, vUv, uTS))), 0.0);
        c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);pr={strength:.5},al={uniforms:st.uniforms};let it=1;Xr={setPixelRatio(ge){it=ge},glaettung(ge){L.samples!==ge&&(L.samples=ge,L.dispose()),fe=ge?0:1},setSize(ge,dt){let pn=Math.max(2,Math.round(ge*it)),Ut=Math.max(2,Math.round(dt*it));L.setSize(pn,Ut),ve.uniforms.uT.value.set(1/pn,1/Ut),Xr.w=pn,Xr.h=Ut;for(let Oe=0;Oe<W;Oe++){let Ke=Math.max(2,Math.round(pn*vn/(2<<Oe))),Tt=Math.max(2,Math.round(Ut*vn/(2<<Oe)));Y[Oe].setSize(Ke,Tt),xe[Oe]&&xe[Oe].setSize(Ke,Tt)}},render(){if(Ve.setRenderTarget(L),Ve.render(Ge,Ze),x.indexOf("schein")<0){c.material=ve,ve.uniforms.uT.value.set(fe/Xr.w,fe/Xr.h),Ve.setRenderTarget(Y[fe]),c.render(Ve),c.material=ke;for(let ge=fe+1;ge<W;ge++)ke.uniforms.tBild.value=Y[ge-1].texture,ke.uniforms.uT.value.set(1/Y[ge-1].width,1/Y[ge-1].height),Ve.setRenderTarget(Y[ge]),c.render(Ve);c.material=qe;for(let ge=W-2;ge>=fe;ge--){let dt=ge===W-2?Y[W-1]:xe[ge+1],pn=qe.uniforms;pn.tKlein.value=dt.texture,pn.tEbene.value=Y[ge].texture,pn.uT.value.set(.5/dt.width,.5/dt.height),pn.uGew.value=fe&&ge===1?J:$[ge],pn.uGewKlein.value=ge===W-2?$[W-1]:1,Ve.setRenderTarget(xe[ge]),c.render(Ve)}st.uniforms.uStaerke.value=pr.strength,st.uniforms.tSchein.value=xe[fe].texture,st.uniforms.uTS.value.set(1/xe[fe].width,1/xe[fe].height)}else st.uniforms.uStaerke.value=0;c.material=st,Ve.setRenderTarget(null),c.render(Ve)}}}else{let c=new Ji(4,4,{type:Mr,samples:u?0:4});Xr=new Md(Ve,c),Xr.addPass(new Sd(Ge,Ze)),pr=new Yc(new lt(256,256),.5,.6,.78),Xr.addPass(pr),(function(){let M=[1.36,2.45,3.53,4.6,5.7];pr.separableBlurMaterials.forEach(w=>w.dispose()),pr.separableBlurMaterials=M.map(function(w){let d=Math.ceil(w*3)+1,L=pr.getSeperableBlurMaterial(d),W=[];for(let $=0;$<d;$++)W.push(Math.exp(-.5*$*$/(w*w)));return L.uniforms.gaussianCoefficients.value=W,L}),pr.threshold=.6,pr.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=pr.compositeMaterial;pr.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new lt(1,1))};let w=(W,$)=>`bik(blurTexture${W}, vUv, uTexel[${$}])`,d=W=>`texture2D(blurTexture${W}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${d(1)} + bloomFactors[1] * ${u?d(2):w(2,1)} + bloomFactors[2] * ${w(3,2)}
        + bloomFactors[3] * ${w(4,3)} + bloomFactors[4] * ${w(5,4)}); }`,M.needsUpdate=!0;let L=pr.setSize.bind(pr);pr.setSize=function(W,$){L(Math.max(8,Math.round(W*vn)),Math.max(8,Math.round($*vn))),pr.renderTargetsVertical.forEach((J,Y)=>{M.uniforms.uTexel.value[Y].set(1/J.width,1/J.height)})}})(),Ve.toneMapping=Vc,Ve.toneMappingExposure=1,Xr.addPass(new Ed),al=new Kc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Xr.addPass(al),x.indexOf("schein")>=0&&(pr.enabled=!1),x.indexOf("korn")>=0&&(al.enabled=!1)}function Fx(c){let M=c==="p",w=M?4:8,d=null,L,W,$,J,Y,xe,fe,ve,ke,qe,st,it=[],ge=!1,dt=!1,pn=!1,Ut=0,Oe=0;try{ge=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ke=M?.8:.5,Tt=()=>ge||pn?0:Ke*(1-.8*Ut)*(1-.85*Oe),pt=Ie=>440*Math.pow(2,(Ie-69)/12),Ee=0,un=0,zt=0,Nn=0,nt=0,wn=0,_n=0,ri=0,Tn=0;function bn(Ie,ye){let be=Math.floor(d.sampleRate*Ie),gt=d.createBuffer(2,be,d.sampleRate);for(let Zt=0;Zt<2;Zt++){let Wt=gt.getChannelData(Zt);for(let dn=0;dn<be;dn++)Wt[dn]=(Math.random()*2-1)*(ye?Math.pow(1-dn/be,ye):1)}return gt}let _i={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Di=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Kr=["F","C","Dm","Bb"],Yr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Mi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],as=60/76/4,vr=0,mn=0,os="Dm",Ms=!0,qa=0,Qs=0,ea=0,Bi=[],Xa=[38,45,50,52,57,62,64,69],en=[38,45,50,54,57,62,64,69],ki=[38,45,50,54,57,62,66,69],Ct=[33,45,52,57,61,64,69,73],Li=[ki,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Ct],Xt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ze=0,yt=0,Ei=0,fi=2.5,N=-1,Xe=0,ct=0,Wn=0,Mn=0,Yi=0,rn=0,zn=M?_i.Dm.pad:Xa;function zi(){let Ie=window.AudioContext||window.webkitAudioContext;if(!Ie)return!1;d=(function(){try{return new Ie(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Ie}})(),L=d.createGain(),L.gain.value=0;let ye=d.createDynamicsCompressor();ye.threshold.value=-16,ye.ratio.value=4,ye.attack.value=.01,ye.release.value=.3,$=d.createAnalyser(),$.fftSize=1024,L.connect(ye),ye.connect($),$.connect(d.destination),W=d.createConvolver(),W.buffer=bn(4.2,2.4);let be=d.createGain();be.gain.value=.55,W.connect(be),be.connect(L),Y=d.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=220,Y.Q.value=.4,Y.connect(L),Y.connect(W),J=d.createGain(),J.gain.value=1,J.connect(Y),xe=d.createOscillator(),xe.frequency.value=5,fe=d.createGain(),fe.gain.value=0,xe.connect(fe),fe.connect(J.gain),xe.start();for(let Wt=0;Wt<w;Wt++){let dn=d.createGain();dn.gain.value=0,dn.connect(J);let Dn=[-6,7].map(function(Zn){let Xi=d.createOscillator();return Xi.type="sawtooth",Xi.frequency.value=pt(zn[Wt]),Xi.detune.value=Zn+(Wt-w/2)*1.3,Xi.connect(dn),Xi.start(),Xi}),sn=d.createOscillator(),ae=d.createGain();sn.frequency.value=.05+Wt*.021,ae.gain.value=.008,sn.connect(ae),ae.connect(dn.gain),sn.start(),it.push({g:dn,os:Dn})}st=bn(2,0);let gt=d.createBufferSource();gt.buffer=st,gt.loop=!0,ke=d.createBiquadFilter(),ke.type="bandpass",ke.frequency.value=500,ke.Q.value=.7,ve=d.createGain(),ve.gain.value=0,gt.connect(ke),ke.connect(ve),ve.connect(L),ve.connect(W);let Zt=d.createBiquadFilter();return Zt.type="highpass",Zt.frequency.value=4200,qe=d.createGain(),qe.gain.value=0,gt.connect(Zt),Zt.connect(qe),qe.connect(L),qe.connect(W),gt.start(),!0}function An(Ie,ye,be){zn=Ie,it.forEach((gt,Zt)=>gt.os.forEach(Wt=>Wt.frequency.setTargetAtTime(pt(Ie[Zt]),be,ye)))}function Pe(Ie,ye,be){it.forEach((gt,Zt)=>gt.g.gain.setTargetAtTime(Ie[Zt]||0,be,ye))}function Ue(Ie,ye,be,gt,Zt,Wt,dn){if(!dt||ge||!(ye>0))return;let Dn=Math.max(d.currentTime,be||0),sn=pt(Ie),ae=gt||1.6,Zn=Zt||.006,Xi=d.createGain();Xi.gain.setValueAtTime(1e-4,Dn),Xi.gain.exponentialRampToValueAtTime(ye,Dn+Zn),Xi.gain.exponentialRampToValueAtTime(1e-4,Dn+Zn+ae);let Ss=d.createBiquadFilter();Ss.type="lowpass",Ss.frequency.value=Math.min(9e3,sn*(Wt||4)),Ss.Q.value=.3,Ss.connect(Xi);let Fo=d.createOscillator();Fo.type=dn||"triangle",Fo.frequency.value=sn,Fo.connect(Ss);let Ma=d.createOscillator(),Jr=d.createGain();Ma.type="sine",Ma.frequency.value=sn*2,Jr.gain.value=.16,Ma.connect(Jr),Jr.connect(Ss);let oi=Xi;if(d.createStereoPanner){let te=d.createStereoPanner();te.pan.value=Math.random()-.5,Xi.connect(te),oi=te}let pl=d.createGain();pl.gain.value=.55,oi.connect(pl),pl.connect(L),oi.connect(W),Fo.start(Dn),Ma.start(Dn),Fo.stop(Dn+Zn+ae+.1),Ma.stop(Dn+Zn+ae+.1)}function _t(Ie,ye,be,gt){if(!dt||ge||!(ye>0))return;let Zt=Math.max(d.currentTime,be||0),Wt=d.createOscillator(),dn=d.createGain();Wt.type="sine",Wt.frequency.value=pt(Ie),dn.gain.setValueAtTime(1e-4,Zt),dn.gain.exponentialRampToValueAtTime(ye,Zt+.012),dn.gain.exponentialRampToValueAtTime(1e-4,Zt+gt),Wt.connect(dn),dn.connect(L),Wt.start(Zt),Wt.stop(Zt+gt+.1)}function Ln(Ie,ye,be,gt,Zt,Wt,dn){if(!dt||ge||!(Ie>0))return;let Dn=Math.max(d.currentTime,ye||0),sn=dn||.01,ae=d.createBufferSource(),Zn=d.createBiquadFilter(),Xi=d.createGain();ae.buffer=st,ae.loop=!0,Zn.type=gt,Zn.frequency.value=Zt,Zn.Q.value=Wt||.7,Xi.gain.setValueAtTime(1e-4,Dn),Xi.gain.exponentialRampToValueAtTime(Ie,Dn+sn),Xi.gain.exponentialRampToValueAtTime(1e-4,Dn+sn+be),ae.connect(Zn),Zn.connect(Xi),Xi.connect(L),Xi.connect(W),ae.start(Dn),ae.stop(Dn+sn+be+.1)}function di(){if(ge||!d&&!zi())return!1;if(d.state==="suspended"&&d.resume(),!dt){dt=!0,L.gain.setTargetAtTime(Tt(),d.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function fn(){return Ee<=1?"Dm":Ee===2?"As":Ee===3?Di[zt]:Ee===4?"Cs":Kr[Math.floor(Math.max(0,ea-1)/2)%4]}function Za(Ie){let ye=mn%16;ye===0&&Ee===5&&ea++;let be=fn();(be!==os||Ms)&&(os=be,Ms=!1,An(_i[os].pad,.012,Ie));let gt=_i[os],Zt=1-wn;if(Bi.length){let Wt=Bi.shift();Ue(Wt[0],Wt[1],Ie,Wt[2]),Wt[3]&&Ue(Wt[3],Wt[1]*.5,Ie+as,Wt[2])}else if(qa>0&&Ee<=2){qa--;let Wt=y(Math.floor(un*Mi.length)+[0,1,0,2][Qs++%4]-1,0,Mi.length-1);Ue(Mi[Wt],.05+.04*un,Ie,1.1)}if(Ee===0)ye%8===0&&Math.random()<.5&&Ue(gt.toene[Math.floor(Math.random()*4)],.04,Ie,2.6);else if(Ee===1)ye%8===0&&!qa&&Math.random()<.5&&Ue(gt.toene[Math.floor(Math.random()*3)]-12,.04,Ie,2.4);else if(Ee===2)ye%4===0&&Ue(ye%8?69:57,.03+.05*nt,Ie,.9),ye%8===0&&_t(33,.08+.1*nt,Ie,.8);else if(Ee===3||Ee===4){(ye===0||ye===8)&&_t(gt.pad[0]<34?gt.pad[0]+12:gt.pad[0],.12+.012*zt,Ie,1.4);let Wt=Ee===4&&Nn>.5&&_n>.2;if(_n>.06?Wt||ye%2===0:ye%4===0&&Math.random()<.6){let dn=Qs++;Ue(gt.toene[[0,1,2,3,2,1][dn%6]]+(Ee===4&&dn%12>5?12:0),(.028+.03*_n)*(1+.5*Nn),Ie,1)}Ee===4&&ye%4===0&&_t(36,.05+.12*Nn,Ie,.5)}else{(ye===0||ye===8||ye===14)&&_t(gt.pad[0]+12,(ye===14?.1:.16)*(.4+.6*Zt),Ie,1.3),(ye===0||ye===8)&&_n>.05&&_t(31,.16*Math.min(1,_n*2)*Zt,Ie,.22);let Wt=Qs++;if((_n>.06?ye%2===0:ye%4===0)&&Ue(gt.toene[[0,2,1,3,2,1,3,2][Wt%8]]+(Wt%16>7?12:0),(.022+.03*_n)*(.3+.7*Zt),Ie,1.1),ye===0||ye===8){let dn=Yr[os];dn&&Ue(dn[Math.max(0,ea-1)%2*2+(ye?1:0)],.05*(.5+.5*Zt),Ie,2.6,.03,3)}}mn++}function $a(Ie,ye){if(ri+=Ie,ri>.15){ri=0;let be=Ee===0?240:Ee===1?240+420*un:Ee===2?700+500*nt:Ee===3?900+150*zt:Ee===4?2100+1500*Nn:500+2900*(1-.75*wn),gt=Ee<=1?.6+.3*un:Ee===2?.95:Ee===3?.8+.04*zt:Ee===4?1.1+.2*Nn:1.15-.45*wn;Y.frequency.setTargetAtTime(be+2400*Tn,ye,.4),Pe([.1,.085,.075,.065].map(Zt=>Zt*gt),.6,ye)}for(vr<ye-.5&&(vr=ye+.02);vr<ye+.14;)Za(vr),vr+=as}function ta(Ie,ye){let be=Ee===4?p(.93,1,Nn):0;if(rn-=Ie,Ee===5){if(Wn+=ct,Wn>1e3&&rn<=0){Wn=0,ze=(ze+1)%Li.length;let Zt=1-.7*wn;_t(Li[ze][0]+12,.12*Zt,ye,1.8),Ue(Li[ze][7]+12,.04*Zt,ye,3,.08,3),Tn=Math.max(Tn,.25*Zt)}}else Wn=0;Ee===5||Ee===3?(Mn+=ct,Mn>130&&(Mn=0,Ue(zn[2+[0,2,1,3,2,4,3,5][Yi++%8]]+12,(.018+.03*_n)*(1-.6*wn)*(Ee===3?.7:1),ye,1.8,.02,3))):Mn=0;let gt=Ee<=2?Xa:Ee===3?zt>=5?ki:zt>=2?en:Xa:Ee===4?Ct:Li[ze];if(gt!==zn&&An(gt,.015,ye),ri+=Ie,ri>.12){ri=0;let Zt=Ee===2||Ee===4?1:.72+.6*_n,Wt=[.085,.075,.07,.06,.055,.05,.045,.04],dn=Wt.map(function(sn,ae){let Zn=Ee===0?ae<2?.5:0:Ee===1?ae<2?.5+.3*un:y(un*7-(ae-2),0,1)*.9:Ee===2?1+.15*nt:Ee===3?1+.05*zt:Ee===4?(1.25+.35*Nn)*(1-.75*be):(1.2-.6*wn)*(ae>5?.8:1);return sn*Zn*Zt});Pe(dn,Ee===4?.25:.4,ye);let Dn=Ee===0?200:Ee===1?200+700*un:Ee===2?950+400*nt:Ee===3?1100+170*zt:Ee===4?(2400+2200*Nn)*(1-.6*be):600+2200*(1-.7*wn);Y.frequency.setTargetAtTime(Dn*.6*(.8+.55*_n)+1300*Tn,ye,Ee===4?.2:.35),fe.gain.setTargetAtTime(Ee===4?.3*Nn*(1-be):0,ye,.2),xe.frequency.setTargetAtTime(5+5*Nn,ye,.3),qe.gain.setTargetAtTime(Ee===4?.02*Nn*(1-be):Ee===5?.005*(1-wn):0,ye,.3)}Ee===4&&(Ei-=Ie,Ei<=0&&(Ei=.62-.36*Nn,_t(33,(.06+.16*Nn)*(1-be),ye,.28))),fi-=Ie,fi<=0&&Ee!==4&&Ee!==2&&(fi=Ee===5?2+Math.random()*3:3.5+Math.random()*4,Ue(zn[3+Math.floor(Math.random()*5)]+12,(Ee===5?.028:.018)*(1-.5*wn),ye,3.2,.12,3))}return{start:di,laeuft:()=>dt&&!ge,aus:()=>ge,schalte(){ge=!ge;try{sessionStorage.setItem("lw-ton",ge?"aus":"an")}catch{}return ge?(d&&L.gain.setTargetAtTime(0,d.currentTime,.15),dt=!1):di(),!ge},takt(Ie,ye,be,gt,Zt){if(!dt||ge)return;let Wt=d.currentTime;Math.abs((Zt||0)-Ut)>.02&&(Ut=Zt||0,pn||L.gain.setTargetAtTime(Tt(),Wt,2.2)),Ee=gt?5:ye<q.ideen[0]?0:ye<q.ring[0]?1:ye<q.zuend?2:ye<q.linie?3:4,ye<q.loesungen-.02?zt=0:ye>=q.linie&&(zt=8),ye<q.ideen[0]?un=0:ye>=q.ring[0]&&(un=1),Nn=p(q.linie,He,ye),nt=p(q.ring[0],q.zuend,ye),wn=p(.84,.97,ye);let dn=Math.min(1,Math.abs(be)*9);if(_n+=(dn-_n)*(1-Math.exp(-Ie*4)),Tn*=Math.exp(-Ie*.55),ve.gain.setTargetAtTime(dn*(M?.06:.1),Wt,.12),ke.frequency.setTargetAtTime(350+dn*1500,Wt,.2),!Xe){let Dn=document.querySelector(".lw-weg");Xe=Math.max(4e3,(Dn?Dn.offsetHeight:0)-innerHeight)}ct=N<0?0:Math.abs(ye-N)*Xe,N=ye,M?$a(Ie,Wt):ta(Ie,Wt)},ereignis(Ie,ye){if(!dt||ge)return;let be=d.currentTime;if(M)if(Ie==="idee")un=y(ye,0,1);else if(Ie==="wunsch"){let gt=y(Math.floor(un*Mi.length),0,Mi.length-1);Ln(.05,be,.035,"bandpass",2600,1,.003),Ue(Mi[gt],.095,be,2.2,.004),Ue(Mi[gt]+7,.045,be+.09,2.2)}else if(Ie==="ring")Ms=!0,Ue(69,.07,be,3,.05),Ue(76,.04,be+.1,2.8,.05);else if(Ie==="enger")Ln(.035,be,1,"bandpass",1400,.8,2.2);else if(Ie==="zuenden2")Ee=3,zt=0,mn=0,vr=be+.03,Ms=!0,_t(34,.42,be,2.4),_t(46,.2,be,2),Ln(.1,be,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((gt,Zt)=>Ue(gt,.07,be+.035*Zt,3.4)),Tn=.4;else if(Ie==="muendung"){zt=Math.max(zt,Math.min(8,ye+1)),Ms=!0;let gt=_i[Di[zt]];Ue(gt.toene[3]+12,.055,be,2.6,.02),_t(gt.pad[0]<34?gt.pad[0]+12:gt.pad[0],.14,be,1.6)}else if(Ie==="bruch")Ee=5,ea=0,mn=0,vr=be+.03,Ms=!0,Qs=0,_t(29,.5,be,3.2),_t(41,.3,be,2.8),Ln(.12,be,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((gt,Zt)=>Ue(gt,.075,be+.03*Zt,4.2)),Tn=1;else if(Ie==="bahn")Bi.length<4&&Bi.push([[65,67,69,72,74,77,81][ye%7],.06,2.2]);else if(Ie==="werk"){let gt=_i[os];_t(gt.pad[0]+12,.25,be,2.2),Ln(.05,be,2,"highpass",2500,.5,.25),gt.toene.concat([gt.toene[0]+12,gt.toene[2]+12]).forEach((Zt,Wt)=>Ue(Zt+12,.055,be+.04*Wt,3.6)),Tn=.5}else Ie==="welle"?Bi.length<3&&Bi.push([_i[os].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ie==="zuenden"?(Ue(74,.09,be,2.6),Ue(81,.05,be+.12,2.4)):Ie==="funke"?(Ue(62,.08,be,2.6),Ue(69,.06,be+.14,2.6),Ue(74,.05,be+.28,2.8)):Ie==="feld"?(Ue(77,.04,be,2.4),Ue(81,.03,be+.12,2.4)):Ie==="tipp"&&Ue([72,74,77,79,81,84][ye%6],.018,be,.7);else if(Ie==="idee")un=y(ye,0,1);else if(Ie==="wunsch"){let gt=Xt[y(Math.floor(un*Xt.length),0,Xt.length-1)];Ln(.05,be,.035,"bandpass",2600,1,.003),Ue(gt,.09,be,2.6,.006,3),Ue(gt+7,.04,be+.08,2.4,.01,3),J.gain.setTargetAtTime(1.18,be,.03),J.gain.setTargetAtTime(1,be+.09,.22)}else Ie==="ring"?(Ue(69,.05,be,3.6,.45,2.5),Ue(76,.03,be+.1,3.4,.5,2.5)):Ie==="enger"?Ln(.05,be,1,"bandpass",1400,.8,2.2):Ie==="zuenden2"?(_t(26,.5,be,2.6),_t(38,.3,be,2.2),Ln(.14,be,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((gt,Zt)=>Ue(gt,.05,be+.02*Zt,4,.15,2.5)),Tn=.5):Ie==="muendung"?(zt=Math.max(zt,Math.min(8,ye+1)),Ue([62,64,66,69,71,74,76,78][ye%8],.055,be,3.2,.18,2.5),_t(38,.1,be,1.6)):Ie==="bruch"?(Ee=5,ze=0,yt=0,_t(26,.6,be,3.6),_t(38,.35,be,3.2),Ln(.07,be,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((gt,Zt)=>Ue(gt,.05,be+.015*Zt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(gt=>Ue(gt[0],.075,be+gt[1],gt[2],.07,3.5)),Tn=1):Ie==="bahn"?(ze=[0,2,1,3,0,2,3][ye%7],rn=2.5,Wn=0,_t(Li[ze][0]+12,.16,be,2),Ln(.03,be,1.2,"highpass",2200,.5,.15),Ue([62,66,69,74,78,81,86][ye%7],.06,be,2.8,.05,3),Ue(Li[ze][5]+12,.035,be+.12,2.6,.05,3),Tn=Math.max(Tn,.4)):Ie==="werk"?(ze=0,rn=4,Wn=0,_t(26,.42,be,3),_t(38,.3,be,2.6),Ln(.05,be,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((gt,Zt)=>Ue(gt,.045,be+.015*Zt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(gt=>Ue(gt[0],.06,be+gt[1],gt[2],.07,3.5)),Tn=.8):Ie==="welle"?Ue(zn[4+Math.floor(Math.random()*4)]+12,.035,be,2.6,.06,2.5):Ie==="zuenden"?(Ue(74,.06,be,2.8,.02,3),Ue(81,.03,be+.1,2.6,.02,3)):Ie==="funke"?(Ue(62,.05,be,3,.05,3),Ue(69,.04,be+.15,3,.05,3),Ue(74,.035,be+.3,3,.05,3)):Ie==="feld"?(Ue(74,.03,be,2.4,.03,3),Ue(81,.02,be+.12,2.4,.03,3)):Ie==="tipp"&&Ue([74,76,78,81,83,86][ye%6],.014,be,.7,.02,2.5)},ducke(Ie){pn=Ie,d&&dt&&L.gain.setTargetAtTime(Tt(),d.currentTime,Ie?.25:.8)},pegel(){if(!$)return 0;let Ie=new Float32Array($.fftSize);$.getFloatTimeDomainData(Ie);let ye=0;for(let be=0;be<Ie.length;be++)ye+=Ie[be]*Ie[be];return Math.sqrt(ye/Ie.length)},zustand(){return d?d.state:"keiner"},leiser(){return Ut},stille(Ie){Math.abs(Ie-Oe)<.01||(Oe=Ie,d&&dt&&!pn&&L.gain.setTargetAtTime(Tt(),d.currentTime,.6))},stilleWert(){return Oe}}}let gn=s==="p"||s==="q"?Fx(s):(function(c){let M=/^s[2-5]$/.test(c)?+c[1]:0,w=M>=2;w&&(c="s");let d=null,L,W,$,J,Y=[],xe,fe,ve=!1,ke=!1,qe=!1,st=0,it=0,ge=0,dt=0,pn=1.5;try{ve=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ut=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Oe=c==="x"||c==="y",Ke=c==="v"||c==="w"||Oe,Tt=c==="z"||c==="zz",pt=c==="zz",Ee=/^z[1-4]$/.test(c),un=Ee?+c[1]:0,zt=c==="x"||Tt?"t":c==="y"?"w":Ee?["t","u","w","v"][un-1]:c,Nn=c==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:c==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:zt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:zt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:zt==="t"?[Ut[2],Ut[3],Ut[0],Ut[1]]:zt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Ut,nt=zt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:zt==="u"||zt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],wn=zt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:zt==="u"||zt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],_n=zt==="t"?41:zt==="w"?40:38,ri=zt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:zt==="u"||zt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Tn=1,bn=0,_i=null,Di=-1,Kr=null,Yr=null,Mi=0,as=c==="s"||c==="t"||c==="u"||Ke||Tt||Ee,vr=c==="r"||as,mn=1,os=.55,Ms=0,qa=0,Qs=-1,ea=[],Bi=()=>ve||qe?0:os*(1-.8*st)*(1-.85*Ms)*(1-.75*Mi)*(1-.65*qa),Xa={};function en(f,m){let g=f+"/"+(m||0);if(Xa[g])return Xa[g];let b=Math.floor(d.sampleRate*f),E=Xa[g]=d.createBuffer(2,b,d.sampleRate);for(let T=0;T<2;T++){let R=E.getChannelData(T);for(let U=0;U<b;U++)R[U]=(Math.random()*2-1)*(m?Math.pow(1-U/b,m):1)}return E}function ki(){let f=window.AudioContext||window.webkitAudioContext;if(!f)return!1;d=(function(){try{return new f(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new f}})(),L=d.createGain(),L.gain.value=0;let m=d.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,J=d.createAnalyser(),J.fftSize=1024,L.connect(m),m.connect(J),J.connect(d.destination),$=d.createConvolver(),$.buffer=en(u?2.4:3.8,2.6);let g=d.createGain();g.gain.value=.6,$.connect(g),g.connect(L),W=d.createBiquadFilter(),W.type="lowpass",W.frequency.value=230,W.Q.value=.5,W.connect(L),W.connect($),Nn[0].forEach(function(E,T){let R=d.createGain();R.gain.value=0,R.connect(W);let U=[-7,6].map(function(re){let se=d.createOscillator();return se.type="sawtooth",se.frequency.value=E,se.detune.value=re+(T-2)*1.5,se.connect(R),se.start(),se}),G=d.createOscillator(),Q=d.createGain();G.frequency.value=.05+T*.023,Q.gain.value=.012,G.connect(Q),Q.connect(R.gain),G.start(),Y.push({g:R,os:U})});let b=d.createBufferSource();return b.buffer=en(2,0),b.loop=!0,fe=d.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,xe=d.createGain(),xe.gain.value=0,b.connect(fe),fe.connect(xe),xe.connect(L),xe.connect($),b.start(),_i=en(.05,1.5),vr&&(Kr=en(.3,2),Yr=en(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(E=>en(E[0],E[1])),!0}function Ct(f,m,g,b,E){if(!ke||ve)return;let T=d.currentTime+(g||0),R=b||2.4;f*=mn;let U=d.createGain();U.gain.setValueAtTime(0,T),U.gain.linearRampToValueAtTime(m,T+.008),U.gain.exponentialRampToValueAtTime(1e-4,T+R);let G=d.createOscillator();G.type="sine",G.frequency.value=f,G.connect(U);let Q=d.createOscillator(),re=d.createGain();Q.type="sine",Q.frequency.value=f*2.76,re.gain.value=.22,Q.connect(re),re.connect(U);let se=U;E&&(se=d.createGain(),U.connect(se),E.push({g:se,von:T,bis:T+R}));let V=se;if(d.createStereoPanner){let bt=d.createStereoPanner();bt.pan.value=Math.random()*1.4-.7,se.connect(bt),V=bt}let $e=d.createGain();$e.gain.value=.45,V.connect($e),$e.connect(L),V.connect($),G.start(T),Q.start(T),G.stop(T+R+.1),Q.stop(T+R+.1)}function Li(f,m){if(!ke||ve)return;let g=d.currentTime;Ct(f,m,0,1.1),f<900&&Ct(f*2,m*.5,0,.8);let b=d.createBufferSource(),E=d.createBiquadFilter(),T=d.createGain();b.buffer=_i,E.type="bandpass",E.frequency.value=2600,E.Q.value=1,T.gain.setValueAtTime(m*1.1,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.04),b.connect(E),E.connect(T),T.connect(L),b.start(g)}let Xt=f=>440*Math.pow(2,(f-69)/12)*mn,ze=f=>Math.max(d.currentTime,f||0),yt=Ee?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][un-1]:zt==="v"?[43,40,36,38]:zt==="w"?[45,49,50,52]:zt==="t"?[41,36,38,34]:zt==="u"?[38,36,43,45]:[38,34,41,36],Ei=[38,41,43,45],fi=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],N=60/(Ee?[92,100,112,76][un-1]:zt==="u"?104:zt==="w"?80:92)/2,Xe=0,ct=0,Wn=0,Mn=0,Yi=0,rn=0,zn=0,zi=-1,An=0,Pe=0,Ue=0,_t=0,Ln=0,di=-1,fn=-1,Za=0,$a=0,ta=0,Ie=0,ye=0,be=0,gt=0,Zt=0,Wt=0,dn=[],Dn=!1;function sn(f,m){ge=f;let g=ze(m);Y.forEach((b,E)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(g),T.frequency.setTargetAtTime(Nn[f][E]*mn,g,.04)}))}function ae(f,m,g,b,E,T){if(dn.length>40){let bt=d?d.currentTime:0;dn=dn.filter(hn=>hn.bis>bt)}if(!ke||ve||!(m>0))return;m*=2.8;let R=ze(g),U=Xt(f),G=E||.07,Q=Math.max(.2,b||1.2),re=d.createGain();re.gain.setValueAtTime(1e-4,R),re.gain.linearRampToValueAtTime(m,R+G),re.gain.setTargetAtTime(m*.7,R+G,.35),re.gain.setTargetAtTime(1e-4,R+Q,.18);let se=d.createBiquadFilter();se.type="lowpass",se.Q.value=.4,se.frequency.value=Math.min(T?3200:2400,U*(T||3.2)),se.connect(re),[[U,"sawtooth",.5],[U,"triangle",.6],[U/2,"triangle",.45]].forEach(function(bt){let hn=d.createOscillator(),Fn=d.createGain();hn.type=bt[1],hn.frequency.value=bt[0],Fn.gain.value=bt[2],hn.connect(Fn),Fn.connect(se),hn.start(R),hn.stop(R+Q+1.3)});let V=d.createGain();re.connect(V),dn.push({g:V,von:R,bis:R+Q+1.4});let $e=d.createGain();$e.gain.value=.5,V.connect($e),$e.connect(L),V.connect($)}function Zn(f){dn.forEach(m=>{m.bis>f&&m.g.gain.setTargetAtTime(0,f,.045)}),dn=[]}let Xi=u?.45:.25,Ss=[],Fo=0,Ma=-9;function Jr(f,m,g){if(!(m<d.currentTime+.03)&&(Ss.push({g:f,von:m,bis:g}),Ss.length>120)){let b=d.currentTime;Ss=Ss.filter(E=>E.von>b)}}function oi(f){Ss.forEach(function(m){m.von>f+.012&&(m.g.gain.cancelScheduledValues(f),m.g.gain.setValueAtTime(0,f))}),Ss=[],dn=dn.filter(function(m){return m.von>f+.012?(m.g.gain.cancelScheduledValues(f),m.g.gain.setValueAtTime(0,f),!1):!0})}function pl(f){for(Ie<f-.5&&(Ie=f+.02);Ie<f-.06;)ye%8===0&&(ye>>3)%4===0&&be++,ye++,Ie+=N;for(;Ie<f+Xi;)(Ee?Y3:Tt?V3:Oe?k3:Ke?U3:c==="t"?L3:c==="u"?D3:w?iy:R3)(Ie),Ie+=N}function te(f,m,g){if(!ke||ve||!(m>0))return;m*=1.3;let b=ze(g),E=Xt(f),T=d.createOscillator(),R=d.createOscillator(),U=d.createGain(),G=d.createGain();T.type="sine",T.frequency.value=E,R.type="sine",R.frequency.value=E*2,U.gain.value=.5,R.connect(U),U.connect(G),T.connect(G),G.gain.setValueAtTime(1e-4,b),G.gain.exponentialRampToValueAtTime(m,b+.005),G.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let Q=d.createGain();Q.gain.value=.4,G.connect(L),G.connect(Q),Q.connect($),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let re=d.createBufferSource(),se=d.createBiquadFilter(),V=d.createGain();re.buffer=Kr,se.type="lowpass",se.frequency.value=260,se.Q.value=.7,V.gain.setValueAtTime(m*1.2,b),V.gain.exponentialRampToValueAtTime(1e-4,b+.22),re.connect(se),se.connect(V),V.connect(L),re.start(b),Jr(G,b,b+1.2),Jr(V,b,b+.3)}function Dt(f,m,g){if(!ke||ve||!(m>0))return;m*=2.6;let b=ze(g),E=Xt(f),T=d.createGain(),R=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[E,.6],[E*2,.3]].forEach(function(G){let Q=d.createOscillator(),re=d.createGain();Q.type="sawtooth",Q.frequency.value=G[0],re.gain.value=G[1],Q.connect(re),re.connect(R),Q.start(b),Q.stop(b+.3)});let U=d.createGain();U.gain.value=.6,T.connect(U),U.connect(L),T.connect($),Jr(T,b,b+.3)}function si(f,m){if(!ke||ve||!(f>0))return;let g=ze(m),b=d.createBufferSource(),E=d.createBiquadFilter(),T=d.createGain();b.buffer=_i,E.type="bandpass",E.frequency.value=1500,E.Q.value=.6,T.gain.setValueAtTime(f,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.045),b.connect(E),E.connect(T),T.connect(L),T.connect($),b.start(g),Jr(T,g,g+.1)}function Ka(f,m,g){if(!ke||ve)return;let b=ze(m),E=d.createBufferSource(),T=d.createBiquadFilter(),R=d.createGain();E.buffer=Yr,E.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(f,b+g),R.gain.exponentialRampToValueAtTime(1e-4,b+g+.08),E.connect(T),T.connect(R),R.connect(L),R.connect($),E.start(b),E.stop(b+g+.2)}function xr(f,m,g,b,E,T,R){(R||fi)[f].forEach(function(U){ae(U[0],b,m+U[1]*g,U[2]*g*.95),T&&ae(U[0]-12,b*.55,m+U[1]*g,U[2]*g*.95,.06,4.2),E&&Ct(Xt(U[0]+12)/mn,b*.5,Math.max(0,m+U[1]*g-d.currentTime),2.2,dn)})}function M3(f,m,g,b,E,T){if(!An){let se=document.querySelector(".lw-weg");An=Math.max(4e3,(se?se.offsetHeight:0)-innerHeight)}let R=zi<0?0:m-zi,U=Math.abs(R)*An,G=R>0;zi=m,zn=m,Xe=b?5:m<q.ideen[0]?0:m<q.ring[0]?1:m<q.zuend?2:m<q.linie?3:4,m<q.loesungen-.02?ct=0:m>=q.linie&&(ct=8),m<q.ideen[0]?bn=0:m>=q.ring[0]&&(bn=1),Wn=Xe===4?y((m-q.linie)/(He-q.linie),0,1):0,Mn=p(.84,.97,m),Yi+=(T-Yi)*(1-Math.exp(-f*4));let Q=Math.min(1,Yi*1.6);rn+=(Q-rn)*(1-Math.exp(-f*(Q>rn?5:.7))),as&&E<gt&&(rn=Math.max(rn,.7));let re=Xe===4&&!as?p(.93,.985,Wn):0;(Math.abs(re-Mi)>.03||re===0!=(Mi===0))&&(Mi=re,qe||L.gain.setTargetAtTime(Bi(),E,.08)),w&&ty(f,E,T),c==="r"?S3(U,G,E):pl(E)}function S3(f,m,g){if(Xe===0||Xe===2)ge!==0&&g>$a&&sn(0),Za=0;else if(Xe===1){let E=Math.min(3,Math.floor(bn*4));E!==Za&&(Za=E,sn(E),m&&(ae(yt[E]+12,.05,0,2.8,.25),te(yt[E],.12)))}let b=-1;if(Xe===4&&Wn<.93&&(b=Math.min(31,Math.floor(Wn/.93*32))),b!==di){if(b>=0&&m&&g-Ln>.05){Ln=g;let E=b>>3;E!==fn&&(fn=E,sn([0,2,1,0][E]),ae([69,72,74,76][E],.06+.012*E,0,2.4,.12),te(Ei[E],.22+.06*E)),Dt(Ei[E]+(b%2?12:0),(.05+.05*Wn)*(b%4===0?1.3:1)),b%4===2&&te(Ei[E],.08+.12*Wn),b===26&&Ka(.05,0,1.2)}di=b}if(Xe!==4&&(fn=-1),(Xe===3||Xe===5)&&g>$a){Pe+=f;let E=Xe===3?115:95*(1+1.5*Mn);if(Pe>=E&&(Pe=0,g-Ln>.07)){Ln=g;let T=Ue%16,R=1-.65*Mn;Xe===5&&T===0&&Ue>0&&(_t=(_t+1)%4,sn(_t),te(yt[_t],.2*R),Mn<.3&&g-ta>1.7&&(ta=g,xr(_t,g+.02,.36,.06,!1))),Dt(yt[ge]+[0,12,7,12][T%4],Xe===3?.03+.03*Yi:(.035+.045*Yi)*R),Ue++}}else Pe=0}let Fr="aus",ph=0,Lp=1;function Og(f){if(!ke||ve)return;let m=ze(f),g=d.createBufferSource(),b=d.createBiquadFilter(),E=d.createGain();g.buffer=_i,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,E.gain.setValueAtTime(.42,m),E.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(b),b.connect(E),E.connect(L),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=d.createOscillator(),U=d.createGain();R.type="triangle",R.frequency.value=T[0],U.gain.setValueAtTime(T[1],m),U.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(U),U.connect(L),R.start(m),R.stop(m+.1)})}function E3(f){let m=0;for(let g=Ie-N;g>f+.012;g-=N)m++;for(let g=1;g<=m;g++)(ye-g)%32===0&&be--;ye=Math.max(0,ye-m),Ie-=m*N}function Hg(f,m,g,b){if(b===void 0&&(b=1),Fr==="ruhe")return m===0&&ge!==0&&sn(0,f),(m===0||m===4)&&te(38,(m?.035:.06)*b,f),m===0&&g%2===0&&(ae(57,.02*b,f,N*11,.5),ae(62,.014*b,f,N*11,.5)),!0;if(Fr==="wirbel"){let E=ph;m===0&&ge!==3&&sn(3,f),m===0||m===4||E>.5&&(m===3||m===6)?te(36,((m===0?.18:.11)+.14*E)*b,f):E>.7&&te(36,(.05+.5*(E-.7))*b,f),E>.84&&te(36,(.04+.42*(E-.7))*b,f+N/2),Dt(36+(m%2?12:0),(.04+.05*E)*b,f),E>.25&&(si((.012+.035*E)*b,f),si((.008+.025*E)*b,f+N/2));let T=Math.min(3,Math.floor(E*4));return fn=T,T>Qs&&(Qs=T,Wt=f,ae([67,69,70,72][T],(.055+.04*E)*b,f,N*7.5,.1),T===3&&(ae(60,.045*b,f,N*7.5,.12),ae(55,.045*b,f,N*7.5,.12))),!0}if(Fr==="stopp")return m===0&&te(36,.035*b,f),!0;if(Fr==="finale"){let E=[2,3,0,1][g],T=yt[E],R=1.2*b,U=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&E!==ge&&sn(E,f),U&&Math.abs(f-Ma)>.05&&te(T,U*R,f),m===0&&te(T-12,.16*R,f),Dt(T+(m%2?12:0),.075*R,f),m===0&&b>.45&&(xr(E,f,N*2,.1*b,!0,!0),[T+12,T+19,T+24].forEach(function(G){ae(G,.04*b,f,N*7.6,.08,4)})),!0}return!1}function UE(f,m,g){if(Fr==="ruhe")return m===0&&ge!==0&&sn(0,f),(m===0||m===4)&&te(38,m?.035:.06,f),m===0&&g%2===0&&(ae(57,.02,f,N*11,.5),ae(62,.014,f,N*11,.5)),!0;if(Fr==="wirbel"){let b=ph;m===0&&ge!==3&&sn(3,f),m===0||m===4||b>.5&&(m===3||m===6)?te(36,(m===0?.18:.11)+.14*b,f):b>.7&&te(36,.05+.5*(b-.7),f),b>.84&&te(36,.04+.42*(b-.7),f+N/2),Dt(36+(m%2?12:0),.04+.05*b,f),b>.25&&(si(.012+.035*b,f),si(.008+.025*b,f+N/2));let E=Math.min(3,Math.floor(b*4));if(E!==fn||m===0&&f-Wt>N*3.5){let T=E!==fn;fn=E,Wt=f,ae([67,69,70,72][E],.055+.04*b,f,N*(T&&m?5:7.5),.1),E===3&&(ae(60,.045,f,N*7.5,.12),ae(55,.045,f,N*7.5,.12))}return!0}if(Fr==="stopp")return m===0&&te(36,.035,f),!0;if(Fr==="finale"){let b=[2,3,0,1][g],E=yt[b],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==ge&&sn(b,f),R&&Math.abs(f-Ma)>.05&&te(E,R*T,f),m===0&&te(E-12,.16*T,f),Dt(E+(m%2?12:0),.075*T,f),m===0&&(xr(b,f,N*2,.1,!0,!0),[E+12,E+19,E+24].forEach(function(U){ae(U,.04,f,N*7.6,.08,4)})),!0}return!1}function w3(f,m){if(Fr!=="finale"||!ke||ve)return;{let E=zn*(An||4e3);if(ea.some(function(T){return Math.abs(T-E)<innerHeight*1.2}))return;ea.push(E)}let g=Ie;for(;g-N>m+.03;)g-=N;let b=yt[ge];te(b,.3,g),te(b-12,.16,g),[[b+12,.04],[b+19,.034],[b+24,.036],[b+31,.028]].forEach(function(E){ae(E[0],E[1],g,N*6.5,.05,3.6)}),f==="klick"&&Og(m+.015)}function T3(f,m){Fr==="finale"&&(f==="stopp"||f==="wirbel")||((f==="ruhe"||f==="aus")&&(ea=[],Qs=-1),A3(f,m))}function A3(f,m){let g=Fr;if(f!==g){Fr=f,fn=-1;{let b=f==="aus"?1:.16;b!==Lp&&(Lp=b,Nr())}if(f==="finale"&&(g==="stopp"||g==="wirbel")){let b=N*2,E=m+2*b;oi(m),Zn(m),ye=0,be=0,Dn=!1,Ie=E,rn=Math.max(rn,.8),gt=E+8*b,sn(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ae(T[0],T[1],m+.015,b*2.3,.045,T[2])}),te(41,.42,m+.015),te(29,.22,m+.015),Og(m+.015),te(41,.15,m+b),Dt(41,.07,m+b),te(36,.2,m+1.5*b),Dt(36,.08,m+1.5*b),te(36,.25,m+1.75*b),Dt(48,.09,m+1.75*b)}else oi(m),(f!=="aus"||g!=="finale")&&Zn(m),E3(m)}}function R3(f){let m=ye%8,g=(ye>>3)%4;if(m===0&&g===0&&be++,Fr!=="aus"&&Xe===5&&Hg(f,m,g)){ye++;return}let b=Xe===0||Xe===2||Xe===4&&Wn>.55,E=b?0:g,T=yt[E],R=rn,U=1-.7*Mn;if(m===0&&E!==ge&&sn(E,f),Xe===0)m===0&&te(38,.04,f);else if(Xe===1)m===0&&(te(T,.07+.1*R,f),ae(T+12,.023+.016*bn,f,N*7,.3)),R>.12&&Dt(T+(m%2?12:0),.02+.035*R,f);else if(Xe===2){let G=p(q.ring[0],q.zuend,zn);m%2===0&&te(m%4?45:38,.06+.2*G,f),Dt(38+(m%2?12:0),.03+.05*G,f),m===0&&ae(57,.04+.03*G,f,N*7,.2)}else if(Xe===3)m===0?te(T,.16+.1*R,f):m===4&&te(T,.07+.06*R,f),Dt(T+(m%2?12:0),.03+.04*R,f),m===0&&ct>=[1,3,5,7][g]&&xr(g,f,N*2,.05+.03*R+.004*ct,ct>=7);else if(Xe===4){let G=Wn;if(Mi<.5){m===0||m===4||G>.5&&(m===3||m===6)?te(T,(m===0?.2:.12)+.14*G,f):G>.72&&te(38,.05+.5*(G-.72),f),G>.84&&te(38,.04+.45*(G-.72),f+N/2),Dt(T+(m%2?12:0),.045+.05*G,f),G>.3&&(si(.012+.035*G,f),si(.008+.025*G,f+N/2));let Q=Math.min(3,Math.floor(G*4));if(Q!==fn||m===0&&f-Wt>N*3.5){let re=Q!==fn;fn=Q,Wt=f,ae([69,72,74,76][Q],.06+.04*G,f,N*(re&&m?5:7.5),.1),Q===3&&(ae(64,.05,f,N*7.5,.12),ae(57,.05,f,N*7.5,.12))}}}else{let G=(.25+.75*R)*U,Q=[.4,0,0,.16,.28,0,.2,0][m],re=be===1&&Dn,se=Math.abs(f-Ma)>.05;Q&&se&&(Mn<.6||m===0)&&te(T,Q*G,f),re&&m===0&&te(T-12,.19*G,f),Mn<.6&&se&&Dt(T+(m%2?12:0),(.03+.05*R)*U,f),m===0&&(be%2===1&&Mn<.5?xr(g,f,N*2,(.05+.05*R)*U,!0,re):ae(T+24,(.035+.02*R)*U,f,N*7.5,.25)),be%2===0&&(m===2||m===5)&&Mn<.6&&Ct(nt[4+ye*3%6],.03*G,Math.max(0,f-d.currentTime),2)}Xe!==4&&(fn=-1),ye++}let Ya=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],dc=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],C3=[69,67,74,76],P3=[[66,67,71,74],[69,72,74,76]],mh=[0,7,12,0,7,12,0,7],Ip=[1.4,.8,.85,1.25,.8,.85,1.25,.8],gh=0;function Dp(f){let m=Math.max(f,Ie);for(;m-N>f+.01;)m-=N;if(m-Zt>N*.9){Zt=m;let g=yt[ge]||yt[0];te(g>46?g-12:g,.14,m),Dt(g+12,.07,m)}}function ls(f,m){let g=d.createBufferSource(),b=d.createBiquadFilter(),E=d.createGain();g.buffer=en(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,E.gain.setValueAtTime(1e-4,f),E.gain.exponentialRampToValueAtTime(m,f+.03),E.gain.exponentialRampToValueAtTime(1e-4,f+1.25),g.connect(b),b.connect(E),E.connect(L),E.connect($),g.start(f)}function L3(f){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++,mn!==1&&Xe!==5&&m===0&&(mn=1,ge=-1);let b=Xe===0||Xe===2?0:Xe===4&&Wn>.55?1:g,E=yt[b],T=rn,R=1-.7*Mn;if(m===0&&b!==ge&&sn(b,f),Xe===0)m===0&&te(41,.04,f);else if(Xe===1)m===0&&(te(E,.07+.1*T,f),ae(E+12,.023+.016*bn,f,N*7,.3),ae(E+19,.011+.01*bn,f,N*7,.4)),T>.12&&Dt(E+(m%2?12:0),.02+.035*T,f);else if(Xe===2){let U=p(q.ring[0],q.zuend,zn);m%2===0&&te(m%4?36:41,.06+.2*U,f),Dt(41+(m%2?12:0),.03+.05*U,f),m===0&&ae(60,.04+.03*U,f,N*7,.2)}else if(Xe===3)m===0?te(E,.16+.1*T,f):m===4&&te(E,.07+.06*T,f),Dt(E+[0,12,7,12][m%4],.03+.04*T,f),m===0&&ct>=[1,3,5,7][g]&&xr(g,f,N*2,.05+.03*T+.004*ct,ct>=7,!1,Ya);else if(Xe===4){let U=Wn;m===0||m===4||U>.5&&(m===3||m===6)?te(E,(m===0?.2:.12)+.14*U,f):U>.72&&te(36,.05+.5*(U-.72),f),U>.84&&te(36,.04+.45*(U-.72),f+N/2),Dt(E+(m%2?12:0),.045+.05*U,f),U>.3&&(si(.012+.035*U,f),si(.008+.025*U,f+N/2));let G=Math.min(3,Math.floor(U*4));if(G!==fn||m===0&&f-Wt>N*3.5){let Q=G!==fn;fn=G,Wt=f,ae([67,72,74,76][G],.06+.04*U,f,N*(Q&&m?5:7.5),.1),G===3&&(ae(72,.042,f,N*7.5,.12),ae(67,.042,f,N*7.5,.12),ae(60,.036,f,N*7.5,.12))}}else{let U=(.25+.75*T)*R,G=[.42,0,0,.14,.28,0,.2,.1][m],Q=be===1&&Dn,re=be%2===1;G&&(Mn<.6||m===0)&&te(E,G*U,f),Q&&m===0&&te(E-12,.19*U,f),Mn<.6&&Dt(E+[0,12,7,12][m%4],(.03+.05*T)*R,f),m===0&&(Mn<.5?(ae(E+12,(.026+.02*T)*R,f,N*7.5,.2,4.5),xr(g,f,N*2,(.05+.05*T)*R,re||Q,!re||Q,re?Ya:dc)):ae(E+24,(.035+.02*T)*R,f,N*7.5,.25))}Xe!==4&&(fn=-1),ye++}function I3(f,m,g){let b=N*2;if(f==="ring")ae(48,.05,0,3.2,.3),ae(55,.04,0,3.2,.3),te(48,.22);else if(f==="muendung")ct=Math.max(ct,Math.min(8,m+1)),Dp(g);else if(f==="zuenden2")mn=1,oi(g),ct=0,Xe=3,ye=0,Ie=g+.03,te(29,.28),xr(0,g+.04,b,.08,!0,!1,Ya);else if(f==="bruch"){let E=g+2*b;mn=1,oi(g),Zn(g),Xe=5,ye=0,be=0,Dn=!0,Ie=E,rn=Math.max(rn,.8),gt=E+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,b*2.3,.045,T[2])),te(41,.3,g+.015),te(41,.15,g+b),Dt(41,.07,g+b),te(48,.2,g+1.5*b),Dt(48,.08,g+1.5*b),te(48,.25,g+1.75*b),Dt(53,.09,g+1.75*b),Ka(.035,g+.9*b,1.05*b)}else if(f==="werk"){let E=g+2*b;oi(g),Zn(g),mn=m?Math.pow(2,2/12):1,ye=0,be=0,Dn=!0,Ie=E,rn=Math.max(rn,.7),gt=E+8*b,sn(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ae(T[0],T[1],g+.012,b*2.2,.04,T[2])),te(41,.4,g+.012),te(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Ct(Xt(T[0])/mn,T[1],.015,4.5)),ls(g,.06),te(36,.14,g+b),te(36,.19,g+1.5*b),Dt(48,.07,g+1.5*b),te(36,.25,g+1.75*b),Dt(48,.09,g+1.75*b),Ka(.03,g+.9*b,1.05*b)}}function D3(f){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++;let b=Xe===0||Xe===2||Xe===4&&Wn>.55,E=b?0:g,T=yt[E],R=rn,U=1-.7*Mn,G=m===0||m===3||m===6;if(m===0&&E!==ge&&sn(E,f),Xe===0)m===0&&te(38,.04,f);else if(Xe===1)m===0&&(te(T,.07+.1*R,f),ae(T+12,.022+.015*bn,f,N*7,.3),ae(T+19,.013+.012*bn,f,N*7,.4)),R>.12&&Bo(T,.018+.03*R,f,m);else if(Xe===2){let Q=p(q.ring[0],q.zuend,zn);G&&te(38,.06+.2*Q,f),Bo(38,.03+.045*Q,f,m),m===0&&(ae(57,.04+.03*Q,f,N*7,.2),ae(50,.03+.02*Q,f,N*7,.2))}else if(Xe===3){if(m===0?te(T,.16+.1*R,f):G&&te(T,.06+.06*R,f),Bo(T,.028+.038*R,f,m,ct>=5),m===0&&ct>=[1,3,5,7][g]){let Q=C3[g];ae(Q,.045+.03*R+.004*ct,f,N*7.5,.2,4),ae(Q-12,.03+.015*R,f,N*7.5,.25,4),ct>=7&&Ct(Xt(Q+12)/mn,.03,Math.max(0,f-d.currentTime),2.6,dn)}}else if(Xe===4){let Q=Wn;G?te(T,(m===0?.2:.11)+.14*Q,f):Q>.72&&te(38,.05+.5*(Q-.72),f),Q>.84&&te(38,.04+.45*(Q-.72),f+N/2),Bo(T,.04+.045*Q,f,m,Q>.4),Q>.3&&(si(.012+.035*Q,f),si(.008+.025*Q,f+N/2));let re=Math.min(3,Math.floor(Q*4));if(re!==fn||m===0&&f-Wt>N*3.5){let se=re!==fn;fn=re,Wt=f,ae([69,71,74,76][re],.06+.04*Q,f,N*(se&&m?5:7.5),.1),re===3&&(ae(69,.05,f,N*7.5,.12),ae(62,.05,f,N*7.5,.12))}}else{let Q=(.25+.75*R)*U,re=[.44,0,0,.24,0,0,.3,0][m],se=be===1&&Dn,V=se||gh>0;if(re&&(Mn<.6||m===0)&&te(T,re*Q,f),m===0&&(se||R>.5)&&te(T-12,.17*Q,f),Mn<.6&&(Bo(T,(.03+.045*R)*U,f,m,V||R>.35),R>.3&&m%2&&si(.008+.02*R,f)),m===0){let $e=P3[(be+1)%2][g],bt=(.05+.045*R)*U;Mn<.5?(ae($e,bt,f,N*7.6,.16,4),ae($e-12,bt*.6,f,N*7.6,.2,4.2),ae(T+12,bt*.5,f,N*7.6,.25,4.5),(V||be%2===0)&&Ct(Xt($e+12)/mn,bt*.5,Math.max(0,f-d.currentTime),3,dn)):ae(T+24,(.035+.02*R)*U,f,N*7.5,.25)}}Xe!==4&&(fn=-1),ye++}function z3(f,m,g){let b=N*2;if(f==="ring")ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),te(45,.22);else if(f==="muendung")ct=Math.max(ct,Math.min(8,m+1)),Dp(g);else if(f==="zuenden2")oi(g),ct=0,Xe=3,ye=0,Ie=g+.03,gh=0,te(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(E=>ae(E[0],E[1],g+.04,b*3.4,.08,4));else if(f==="bruch"){let E=g+2*b;oi(g),Zn(g),Xe=5,ye=0,be=0,Dn=!0,gh=0,Ie=E,rn=Math.max(rn,.8),gt=E+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,b*2.3,.045,T[2])),te(38,.3,g+.015),Dt(50,.06,g+b),Dt(57,.075,g+1.5*b),Dt(62,.09,g+1.75*b),si(.03,g+1.5*b),si(.04,g+1.75*b),Ka(.035,g+.9*b,1.05*b)}else if(f==="werk"){let E=g+2*b;oi(g),Zn(g),ye=0,be=0,Dn=!0,gh=m?1:0,Ie=E,rn=Math.max(rn,.7),gt=E+8*b,sn(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ae(T[0],T[1],g+.012,b*2.6,.03,T[2])),te(38,.42,g+.012),te(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Ct(Xt(T[0])/mn,T[1],.015,5)),ls(g,.055),si(.025,g+1.5*b),si(.035,g+1.75*b),Ka(.03,g+.8*b,1.15*b)}}let wi=Ke?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;wi&&!wi.episch&&(wi.episch=wi.sanft);let zp=q.werk1[0]+.68*(q.werk1[1]-q.werk1[0]),Fp=q.werk2[0]+.68*(q.werk2[1]-q.werk2[0]),jn=0,or=f=>f>46?f-12:f,F3=f=>f.map(m=>[m[0]-12,m[1],m[2]]);function Up(){let f=zn;if(f<q.werk1[0]-.01?jn=0:f>q.werk2[1]+.012?jn=2:f>q.werk1[1]+.012?jn=f<q.werk2[0]-.01?1:Math.max(1,jn):jn=Math.min(1,jn),Xe<2)return{m:Xe,e:0};if(Xe<4)return{m:2,e:0};if(Xe===4)return{m:3,e:Wn,halt:Wn>.86};if(jn===0){let m=y((f-He)/(zp-He),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(jn===1){let m=y((f-q.werk1[2])/(Fp-q.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function jr(f,m,g,b){if(dn.length>60){let se=d?d.currentTime:0;dn=dn.filter(V=>V.bis>se)}if(!ke||ve||!(m>0))return;m*=2.2;let E=ze(g),T=Xt(f),R=Math.max(.3,b||1.2),U=d.createGain(),G=d.createBiquadFilter();U.gain.setValueAtTime(1e-4,E),U.gain.linearRampToValueAtTime(m,E+.014),U.gain.setTargetAtTime(m*.28,E+.014,.32),U.gain.setTargetAtTime(1e-4,E+R,.22),G.type="lowpass",G.Q.value=.3,G.frequency.value=Math.min(1900,T*3.6),G.connect(U),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(se){let V=d.createOscillator(),$e=d.createGain();V.type=se[1],V.frequency.value=se[0],$e.gain.value=se[2],V.connect($e),$e.connect(G),V.start(E),V.stop(E+R+1.4)});let Q=d.createGain();U.connect(Q),dn.push({g:Q,von:E,bis:E+R+1.4});let re=d.createGain();re.gain.value=.55,Q.connect(re),re.connect(L),Q.connect($)}function cs(f,m,g,b,E,T,R){let U=N*2;f.forEach(function(G){let Q=m+G[1]*U,re=G[2]*U*.95;b===1?jr(G[0],g,Q,re+.4):ae(G[0],g,Q,re,.07,R),E&&ae(G[0]-12,g*E,Q,re,.06,4.2),T&&Ct(Xt(G[0]+12)/mn,g*T,Math.max(0,Q-d.currentTime),2.2,dn)})}function U3(f){let m=ye%8,g=(ye>>3)%8,b=g%4;m===0&&g===0&&be++;let E=Up(),T=rn,R=1-.7*Mn,U=c==="v",G=Xe===5?wi.hub:1;mn!==G&&m===0&&(mn=G,ge=-1);let Q=E.m<2?0:E.halt?wi.dom:(E.m===4||E.m===3&&E.e>.6?wi.epischF:wi.sanftF)[b],re=yt[Q],se=or(re);if(m===0&&Q!==ge&&sn(Q,f),m===0){let V=E.m<2?1:E.m===2?.85:E.m===3?.9+.25*E.e:E.m===4?.6+.55*E.e:.42;Math.abs(V-Tn)>.04&&(Tn=V,Nr(E.m===5?.5:1.1))}if(E.m===0)m===0&&te(se,.04,f);else if(E.m===1)m===0&&(te(se,.06+.08*T,f),ae(re+12,.02+.014*bn,f,N*7,.3),ae(re+19,.01+.01*bn,f,N*7,.4));else if(E.m===2||E.m===5){let V=E.m===2&&Xe===3,$e=E.m===5?.5*R:Xe===2?1.1:.74+.035*ct,bt=(.5+.5*T)*$e;m===0&&(ae(re+12,.022*bt,f,N*7.6,.3,3.6),V&&te(se,(.05+.07*T)*$e,f),U?cs(wi.sanft[g],f,(.044+.03*T)*$e,0,0,V&&ct>=4?.4:0,3.2):cs(wi.sanft[g],f,(.052+.03*T)*$e,1,0,0)),U?(T>.1||V)&&Dt(re+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*$e,f):(m%2===0&&wi.tasten[Q].forEach(hn=>jr(hn,(.014+.012*T)*$e*(m===0?1.2:.85),f,N*1.8)),V&&ct>=4&&T>.1&&Dt(re+(m%2?12:0),(.008+.02*T)*$e,f))}else if(E.m===3){let V=E.e,$e=(.5+.5*T)*(1.15+.5*V),bt=1-p(.15,.55,V);m===0||m===4||V>.6&&(m===3||m===6)?te(se,((m===0?.1:.06)+.16*V)*$e,f):E.halt&&te(se,(.05+.5*(V-.72))*$e,f),V>.93&&te(se,(.04+.45*(V-.72))*$e,f+N/2),Dt(re+(m%2?12:0),(.028+.06*V)*$e,f),V>.5&&(si((.008+.03*V)*$e,f),V>.8&&si((.006+.02*V)*$e,f+N/2)),!U&&m%2===0&&!E.halt&&wi.tasten[Q].forEach(hn=>jr(hn,.02*$e*(m===0?1.2:.85),f,N*1.8)),m===0&&(ae(re+12,(.03+.03*V)*$e,f,N*7.6,.25,4),E.halt?wi.halt.forEach((hn,Fn)=>ae(hn,(.045+.04*V)*$e*(Fn===2?1:.8),f,N*7.6,.1)):U?(bt>.05&&cs(wi.sanft[g],f,(.04+.025*T)*bt,0,0,0,3.2),V>.6?cs(wi.episch[b],f,(.03+.05*V)*$e,0,.5,0):V>.3?cs(F3(wi.episch[b%2]),f,(.036+.04*V)*$e,0,0,0,4):b%2===0&&cs([[50,0,1],[55,1,3]],f,(.034+.03*V)*$e,0,0,0,4)):(cs(wi.sanft[g],f,.056*$e,1,0,0),V>.45?cs(wi.sanft[g],f,(.02+.05*V)*$e,0,V>.7?.5:0,0):V>.12&&cs([[wi.sanft[g][0][0]-12,0,2]],f,(.03+.03*V)*$e,0,0,0,4)))}else{let V=E.e,$e=be===1&&Dn,bt=(.3+.7*T)*(.6+V),hn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][m];E.halt?(te(se,(m===0?.2:.06+.3*(V-.5))*bt,f),V>.93&&te(se,(.05+.3*(V-.5))*bt,f+N/2)):hn&&te(se,.34*hn*bt,f),m===0&&($e||V>.7)&&se-12>=28&&te(se-12,.16*bt,f),Dt(re+(m%2?12:0),(.03+.05*V)*bt,f),V>.55&&Dt(re+12+[0,7,12,7][m%4],(.018+.03*V)*bt,f),V>.8&&Dt(re+(m%2?0:12),(.02+.03*V)*bt,f+N/2),V>.6&&(m%2&&si((.01+.03*V)*bt,f),V>.85&&si((.008+.02*V)*bt,f+N/2)),!U&&m%2===0&&wi.tasten[Q].forEach(Fn=>jr(Fn,.02*bt,f,N*1.8)),m===0&&(ae(re+12,(.026+.02*V)*bt,f,N*7.6,.2,4.5),E.halt?wi.halt.forEach((Fn,lr)=>{ae(Fn,(.045+.035*V)*bt,f,N*7.6,.1),lr===2&&ae(Fn+12,(.03+.03*V)*bt,f,N*7.6,.1)}):cs(wi.episch[g],f,(.05+.05*V)*bt,0,$e||V>.5?.55:0,$e||V>.66?.5:0))}ye++}function B3(f,m,g){let b=N*2,E=wi.klang,T=or(yt[0]);f==="ring"?(oi(g),Zn(g),ye=0,be=0,Ie=g+.03,sn(0,g),wi.tasten&&E.slice(0,6).forEach((R,U)=>jr(R,.034,g+.03+U*.09,3)),E.slice(0,6).forEach((R,U)=>ae(R,(.06-.004*U)*(wi.tasten?.6:1),g+.02+U*.06,b*4.5,.35,3.8)),te(T,.28,g+.02)):f==="muendung"?(ct=Math.max(ct,Math.min(8,m+1)),Dp(g)):f==="zuenden2"?(mn=1,oi(g),Zn(g),ct=0,Xe=3,ye=0,be=0,Ie=g+.03,sn(0,g),te(T,.24,g+.02),ae(E[0],.042,g+.02,b*4,.12,4),ae(E[1],.03,g+.02,b*4,.12,4)):f==="bruch"?(oi(g),Zn(g),mn=wi.hub,Xe=5,jn=0,ye=0,be=0,Dn=!0,Ie=g+.02,rn=Math.max(rn,.8),gt=g+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),[[E[0],.034,5.5],[E[1],.024,5],[E[2],.032,5],[E[3],.026,4.5],[E[4],.024,4]].forEach(R=>ae(R[0],R[1],g+.015,b*3.2,.045,R[2])),T-12>=28&&te(T-12,.2,g+.015),ls(g,.04)):f==="werk"&&(oi(g),Zn(g),jn=m+1,ye=0,be=0,Dn=!1,Ie=g+4*b,gt=0,Tn=.42,Nr(.45),sn(0,g),E.forEach((R,U)=>ae(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][U],g+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][U])),te(T,.46,g+.012),T-12>=28&&te(T-12,.26,g+.012),wi.glocken.forEach((R,U)=>Ct(Xt(R)/mn,[.09,.075,.065,.05][U],.015,5)),ls(g,.065))}let pi=!Oe&&!Tt?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ya.concat(dc)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Bp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Uo=-99;function Np(f,m,g,b,E){let T=pi.tasten[f],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],U=g*(m===0?1.25:m===4?1.1:.8);jr(R,U,b,N*2.4),E>0&&jr(R+12,U*E*.7,b,N*2)}function Vg(f,m,g,b,E){let T=Bp[m%4][g];if(T<0||!(b>0))return;let R=pi.tasten[f],U=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];Ct(Xt(U)/mn,b,Math.max(0,E-d.currentTime),2.6,dn),jr(U-12,b*(g%4===0?.55:.4),E,N*3)}function N3(f,m){let g=Math.max(m,Ie);for(;g-N>m+.01;)g-=N;if(g<Zt+N*.9&&(g=Zt+N),g>m+N*6)return;Zt=g;let b=pi.lsg[Math.max(0,Math.min(7,f))],E=Math.max(0,g-d.currentTime);jr(b,.09,g,1.7),jr(b-12,.04,g,1.5),Ct(Xt(b+12)/mn,.075,E,3.2),Ct(Xt(b+19)/mn,.028,E+N,2.4),f>=7&&Ct(Xt(b+24)/mn,.03,E+2*N,3.2),te(or(yt[ge]||yt[0]),.06,g)}function k3(f){let m=ye%8,g=(ye>>3)%8,b=g%4;m===0&&g===0&&be++;let E=Up(),T=rn,R=1-.7*Mn,U=Xe===5?pi.hub:1;mn!==U&&m===0&&(mn=U,ge=-1);let G=E.m===3&&E.e>.55,Q=E.m<2?0:E.halt||G?pi.dom:pi.folge[b],re=yt[Q],se=or(re);if(m===0&&Q!==ge&&sn(Q,f),m===0){let V=E.m<2?.5:E.m===2?.3:E.m===3?.3+.25*E.e:E.m===4?.32+.28*E.e:.1;Math.abs(V-Tn)>.03&&(Tn=V,Nr(E.m===5?.5:1.1))}if(E.m===0)m===0&&te(se,.04,f);else if(E.m===1)m===0&&(te(se,.05+.07*T,f),ae(re+12,.018+.012*bn,f,N*7,.3,3.4)),m%2===0&&bn>.3&&jr(pi.tasten[0][(m>>1)%3],.01+.014*bn,f,N*2.4);else if(E.m===2){let V=Xe===3,$e=V?.82+.04*ct:.9,bt=(.6+.4*T)*$e;Np(Q,m,(.02+.012*T)*$e,f,0),m===0&&(ae(re+12,.02*bt,f,N*7.6,.3,3.4),V&&te(se,(.05+.06*T)*$e,f),cs(pi.mel[g],f,(.056+.028*T)*$e,pi.wie,pi.wie?V&&ct>=4?.35:0:V&&ct>=6?.4:0,pi.wie||V&&ct>=3?.4:.22,3.2)),V&&ct>=2&&Dt(re+(m%2?12:0),(.006+.004*ct+.016*T)*$e,f),V&&ct>=5&&m===4&&te(se,.045*$e,f)}else if(E.m===3){let V=E.e,$e=(.55+.45*T)*(1.15+.75*V)*(pi.wie?1.35:1);if(m===0||m===4||V>.5&&(m===3||m===6)?te(se,((m===0?.12:.07)+.16*V)*$e,f):V>.72&&te(se,(.04+.5*(V-.72))*$e,f),V>.86&&te(se,(.04+.45*(V-.72))*$e,f+N/2),Dt(re+(m%2?12:0),(.03+.06*V)*$e,f),V>.4&&Dt(re+12+[0,7,12,7][m%4],(.012+.035*V)*$e,f),V>.82&&Dt(re+(m%2?0:12),(.02+.03*V)*$e,f+N/2),V>.3&&(si((.01+.03*V)*$e,f),V>.6&&si((.006+.022*V)*$e,f+N/2)),Np(Q,m,(.022+.014*V)*$e,f,V>.3?V:0),!G)m===0&&(ae(re+12,(.03+.03*V)*$e,f,N*7.6,.25,3.8),cs(pi.mel[g],f,(.06+.04*V)*$e,pi.wie,pi.wie?0:.3+.5*V,.4,3.4),pi.wie&&V>.15&&cs(pi.mel[g],f,(.02+.07*V)*$e,0,V>.35?.5:0,0,3.4));else{let bt=Math.min(3,Math.floor((V-.55)/.45*4));if(bt!==fn||m===0&&f-Wt>N*3.5){let hn=bt!==fn,Fn=N*(hn&&m?5:7.5),lr=pi.steig[bt];fn=bt,Wt=f,ae(lr,(.065+.045*V)*$e,f,Fn,.1),ae(lr-12,(.04+.03*V)*$e,f,Fn,.1,4.2),hn&&Ct(Xt(lr+12)/mn,.04,Math.max(0,f-d.currentTime),2.4,dn),bt>=2&&ae(pi.halt[0]-12,.04*$e,f,Fn,.12,4),bt===3&&pi.halt.forEach(uy=>ae(uy,.044*$e,f,Fn,.12))}}}else if(E.m===4){let V=E.e,$e=be===1&&Dn,bt=(.3+.7*T)*(.75+1.25*V),hn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][m];E.halt?(te(se,(m===0?.2:.06+.3*(V-.5))*bt,f),V>.93&&te(se,(.05+.3*(V-.5))*bt,f+N/2)):hn&&te(se,.34*hn*bt,f),m===0&&($e||V>.7)&&se-12>=28&&te(se-12,.16*bt,f),Dt(re+(m%2?12:0),(.03+.05*V)*bt,f),V>.55&&Dt(re+12+[0,7,12,7][m%4],(.018+.03*V)*bt,f),V>.8&&Dt(re+(m%2?0:12),(.02+.03*V)*bt,f+N/2),V>.6&&(m%2&&si((.01+.03*V)*bt,f),V>.85&&si((.008+.02*V)*bt,f+N/2)),E.halt||Np(Q,m,.026*bt,f,.7),m===0&&(ae(re+12,(.02+.014*V)*bt,f,N*7.6,.2,3.6),E.halt?pi.halt.forEach((Fn,lr)=>{ae(Fn,(.045+.035*V)*bt,f,N*7.6,.1),lr===2&&ae(Fn+12,(.03+.03*V)*bt,f,N*7.6,.1)}):cs(pi.mel[g],f,(.052+.05*V)*bt,0,$e||V>.5?.55:.25,$e||V>.66?.5:.28))}else{let V=p(0,8*N,f-Uo),$e=(.62+.38*T)*R*(.4+.6*V);Vg(Q,g,m,.085*$e,f),m===0&&(ae(re+12,.019*$e,f,N*7.6,.4,3.2),jr(pi.tasten[Q][0],.032*$e,f,N*6),jr(pi.tasten[Q][2],.022*$e,f,N*6))}G||(fn=-1),ye++}function O3(f,m,g){let b=N*2,E=pi.klang,T=or(yt[0]);f==="ring"?(oi(g),Zn(g),ye=0,be=0,Ie=g+2*b,sn(0,g),E.slice(1,8).forEach((R,U)=>jr(R,(pi.wie?.05:.04)+.003*U,g+.03+U*.085,3.2)),Ct(Xt(E[8])/mn,.055,.03+7*.085,3.4),E.slice(0,5).forEach((R,U)=>ae(R,.034-.003*U,g+.02+U*.06,b*4,.35,3.6)),te(T,.26,g+.02)):f==="muendung"?(ct=Math.max(ct,Math.min(8,m+1)),N3(m,g)):f==="zuenden2"?(mn=1,oi(g),Zn(g),ct=0,Xe=3,ye=0,be=0,Ie=g+.03,sn(0,g),te(T,.22,g+.02),ae(E[0],.036,g+.02,b*4,.12,3.8),ae(E[1],.026,g+.02,b*4,.12,3.8)):f==="bruch"?(oi(g),Zn(g),mn=pi.hub,Xe=5,jn=0,ye=0,be=0,Dn=!0,Ie=g+.02,rn=Math.max(rn,.8),gt=g+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),[[E[0],.034,5],[E[1],.024,4.6],[E[2],.032,4.6],[E[3],.026,4.2],[E[4],.024,4]].forEach(R=>ae(R[0],R[1],g+.015,b*3.2,.045,R[2])),T-12>=28&&te(T-12,.2,g+.015),ls(g,.04)):f==="werk"&&(oi(g),Zn(g),jn=m+1,ye=0,be=0,Dn=!1,Ie=g+2*b,gt=0,Uo=g,Tn=.1,Nr(.45),sn(0,g),E.forEach((R,U)=>ae(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][U],g+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][U])),te(T,.46,g+.012),T-12>=28&&te(T-12,.26,g+.012),pi.glocken.forEach((R,U)=>Ct(Xt(R)/mn,[.09,.075,.065,.05][U],.015,5)),ls(g,.065))}let Gg=Math.pow(2,2/12);function H3(f,m){let g=Math.max(m,Ie);for(;g-N>m+.01;)g-=N;if(g<Zt+N*.9&&(g=Zt+N),g>m+N*6)return;Zt=g;let b=pi.lsg[Math.max(0,Math.min(7,f))],E=Math.max(0,g-d.currentTime);ae(b,.062,g,.9,.025,5),ae(b-12,.03,g,.8,.03,4.4),Ct(Xt(b+12)/mn,.07,E,2.8),f>=7&&Ct(Xt(b+19)/mn,.03,E+N,2.6),te(or(yt[ge]||yt[0]),.09,g)}function V3(f){let m=ye%8,g=(ye>>3)%8,b=g%4;m===0&&g===0&&be++;let E=Up(),T=rn,R=1-.7*Mn,U=Xe===5&&jn>=2?Gg:1;mn!==U&&m===0&&(mn=U,ge=-1);let G=Xe===4&&Wn>.55,Q=Xe===5&&E.m===4&&E.halt,re=Xe===0||Xe===2?0:G||Q?1:b,se=yt[re];if(m===0&&re!==ge&&sn(re,f),m===0){let V=Xe<4?.45:Xe===4?.4+.22*Wn:E.m===4?.34+(pt?.32:.22)*E.e:.12;Math.abs(V-Tn)>.03&&(Tn=V,Nr(E.m===5?.5:1.1))}if(Xe===0)m===0&&te(41,.04,f);else if(Xe===1)m===0&&(te(se,.07+.1*T,f),ae(se+12,.023+.016*bn,f,N*7,.3),ae(se+19,.011+.01*bn,f,N*7,.4)),T>.12&&Dt(se+(m%2?12:0),.02+.035*T,f);else if(Xe===2){let V=p(q.ring[0],q.zuend,zn);m%2===0&&te(m%4?36:41,.06+.2*V,f),Dt(41+(m%2?12:0),.03+.05*V,f),m===0&&ae(60,.04+.03*V,f,N*7,.2)}else if(Xe===3){let V=.86+.035*ct;m===0?te(se,(.14+.1*T)*V,f):m===4&&te(se,(.06+.06*T)*V,f),Dt(se+[0,12,7,12][m%4],(.028+.04*T)*V,f),m===0&&(ae(se+12,.02*V,f,N*7.5,.25,3.6),xr(b,f,N*2,(.056+.03*T)*V,g===0||ct>=3,pt&&ct>=6,Ya))}else if(Xe===4){let V=Wn,$e=pt?1.08+.32*V:1;m===0||m===4||V>.5&&(m===3||m===6)?te(se,((m===0?.2:.12)+.14*V)*$e,f):V>.72&&te(36,(.05+.5*(V-.72))*$e,f),V>.84&&te(36,(.04+.45*(V-.72))*$e,f+N/2),Dt(se+(m%2?12:0),(.045+.05*V)*$e,f),V>.3&&(si(.012+.035*V,f),si(.008+.025*V,f+N/2)),pt&&V>.4&&Dt(se+12+[0,7,12,7][m%4],(.018+.04*V)*$e,f+N/2);let bt=Math.min(3,Math.floor(V*4));if(bt!==fn||m===0&&f-Wt>N*3.5){let hn=bt!==fn,Fn=N*(hn&&m?5:7.5),lr=[67,72,74,76][bt];fn=bt,Wt=f,ae(lr,(.06+.04*V)*$e,f,Fn,.1),pt&&(ae(lr-12,(.04+.03*V)*$e,f,Fn,.1,4.4),bt>=1&&ae(48,.04*$e,f,Fn,.12,4.6),hn&&te(36,.3*$e,f)),bt===3&&(ae(72,.042*$e,f,Fn,.12),ae(67,.042*$e,f,Fn,.12),ae(60,.036*$e,f,Fn,.12),pt&&ae(79,.03*$e,f,Fn,.12))}}else if(E.m===4){let V=E.e,$e=be===1&&Dn&&g<4,bt=g<4,hn=(.3+.7*T)*R*(pt?.82+.78*V:.72+.62*V),Fn=[.42,0,0,V>.5?.22:.14,.28,0,.2,V>.7?.24:.1][m];Q?(te(36,(m===0?.22:.06+.34*(V-.5))*hn,f),(V>.93||pt)&&te(36,(.04+.3*(V-.5))*hn,f+N/2)):Fn&&te(se,Fn*1.1*hn,f),m===0&&!Q&&($e||V>.7||pt)&&te(se-12,.17*hn,f),Dt(se+[0,12,7,12][m%4],(.03+.05*V)*hn,f),V>(pt?.5:.62)&&Dt(se+12+[0,7,12,7][m%4],(.016+.03*V)*hn,f+N/2),V>.6&&(m%2&&si((.01+.03*V)*hn,f),V>.85&&si((.008+.02*V)*hn,f+N/2)),m===0&&(ae(se+12,(.026+.02*V)*hn,f,N*7.5,.2,4.5),pt&&ae(se+19,(.014+.014*V)*hn,f,N*7.5,.25,4.2),Q?([60,64,67].forEach(lr=>ae(lr,(.045+.035*V)*hn,f,N*7.5,.1)),ae(76,(.03+.03*V)*hn,f,N*7.5,.1),pt&&ae(79,(.024+.02*V)*hn,f,N*7.5,.1)):xr(b,f,N*2,(.05+.042*V)*hn,bt||$e,!bt||$e||pt&&V>.5,bt?Ya:dc))}else{let V=p(0,8*N,f-Uo),$e=(.62+.38*T)*R*(.4+.6*V);Vg(re,g,m,(pt?.078:.068)*$e,f),m===0&&(ae(se+12,.021*$e,f,N*7.6,.4,3.2),ae(se+24,.011*$e,f,N*7.6,.5,3.2))}Xe!==4&&(fn=-1),ye++}function G3(f,m,g){let b=N*2;if(f==="ring")pi.klang.slice(0,6).forEach((E,T)=>jr(E,.034,g+.03+T*.09,3)),pi.klang.slice(0,6).forEach((E,T)=>ae(E,(.05-.004*T)*.7,g+.02+T*.06,b*4,.35,3.8)),te(41,.26,g+.02);else if(f==="muendung")ct=Math.max(ct,Math.min(8,m+1)),H3(m,g);else if(f==="zuenden2")mn=1,oi(g),Zn(g),ct=0,Xe=3,ye=0,be=0,Ie=g+.03,rn=Math.max(rn,.7),gt=g+4*b,te(29,.28,g+.02);else if(f==="bruch"){let E=g+(pt?4:2)*b;if(mn=1,oi(g),Zn(g),Xe=5,jn=0,ye=0,be=0,Dn=!0,Ie=E,rn=Math.max(rn,pt?.85:.8),gt=E+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),!pt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,b*2.3,.045,T[2])),te(41,.3,g+.015),te(41,.15,g+b),Dt(41,.07,g+b),te(48,.2,g+1.5*b),Dt(48,.08,g+1.5*b),te(48,.25,g+1.75*b),Dt(53,.09,g+1.75*b),Ka(.035,g+.9*b,1.05*b);else{Tn=.66,Nr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ae(R[0],R[1],g+.015,b*1.8,.045,R[2])),te(41,.34,g+.015),te(29,.22,g+.015),ls(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let U=g+R[1]*b;ae(R[0],R[3],U,R[2]*b*.95,.04,4.6),ae(R[0]-12,R[3]*.6,U,R[2]*b*.95,.05,4.6),te(R[0]===60?36:41,.2+.06*R[1],U),Dt(R[0]-24,.07,U)}),ae(53,.04,g+2*b,b*.95,.05,5),ae(41,.04,g+2*b,b*.95,.05,5.5);let T=g+3*b;sn(1,T),ae(72,.09,T,b*.98,.04,4.4),ae(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>ae(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)te(36,.14+.07*R,T+R*N/2),Dt(36+(R%2?12:0),.06+.012*R,T+R*N/2);Ka(.04,T+.05,b*.9)}}else f==="werk"&&(oi(g),Zn(g),jn=m+1,mn=m?Gg:1,ye=0,be=0,Dn=!1,Ie=g+2*b,gt=0,Uo=g,Tn=.12,Nr(.45),sn(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(E=>ae(E[0],E[1]*(pt?1.12:1),g+.012,b*2.6,.04,E[2])),te(41,.42,g+.012),te(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(E=>Ct(Xt(E[0])/mn,E[1],.015,4.5)),ls(g,.06))}let yr=Ee?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ya.concat(dc)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][un-1]:null;function Ur(f,m,g){let b=yr.pc[f],E=[];for(let T=m;T<=g;T++)b.indexOf((T%12+12)%12)>=0&&E.push(T);return E}function Wg(f,m,g,b){let E=yr.pc[f];return Ur(f,m,g).filter(T=>T>=50||(T%12+12)%12===E[0]||(T%12+12)%12===E[2]).slice(0,b)}function us(f,m,g,b,E){if(dn.length>80){let hn=d?d.currentTime:0;dn=dn.filter(Fn=>Fn.bis>hn)}if(!ke||ve||!(m>0))return;m*=1.5;let T=ze(g),R=Xt(f),U=E||.25,G=Math.max(.4,b||2),Q=d.createGain();Q.gain.setValueAtTime(1e-4,T),Q.gain.linearRampToValueAtTime(m,T+U),Q.gain.setTargetAtTime(1e-4,T+G,.4);let re=d.createBiquadFilter();re.type="lowpass",re.frequency.value=Math.min(2800,R*5),re.Q.value=.3;let se=d.createBiquadFilter();se.type="peaking",se.frequency.value=780,se.Q.value=1.4,se.gain.value=7;let V=d.createBiquadFilter();V.type="peaking",V.frequency.value=1180,V.Q.value=1.8,V.gain.value=5,re.connect(se),se.connect(V),V.connect(Q),(u?[-7,7]:[-10,0,10]).forEach(function(hn){let Fn=d.createOscillator(),lr=d.createGain();Fn.type="sawtooth",Fn.frequency.value=R,Fn.detune.value=hn,lr.gain.value=u?.5:.36,Fn.connect(lr),lr.connect(re),Fn.start(T),Fn.stop(T+G+1.8)});let $e=d.createGain();Q.connect($e),dn.push({g:$e,von:T,bis:T+G+1.8});let bt=d.createGain();bt.gain.value=.45,$e.connect(bt),bt.connect(L),$e.connect($)}function _r(f,m){if(!ke||ve||!(f>0))return;f*=1.5;let g=ze(m),b=d.createOscillator(),E=d.createGain();b.type="sine",b.frequency.value=Xt(yr?yr.tr:29),E.gain.setValueAtTime(1e-4,g),E.gain.exponentialRampToValueAtTime(f,g+.006),E.gain.exponentialRampToValueAtTime(1e-4,g+.95);let T=d.createGain();T.gain.value=.3,b.connect(E),E.connect(L),E.connect(T),T.connect($),b.start(g),b.stop(g+1);let R=d.createBufferSource(),U=d.createBiquadFilter(),G=d.createGain();R.buffer=Kr,U.type="lowpass",U.frequency.value=520,U.Q.value=.6,G.gain.setValueAtTime(f*.9,g),G.gain.exponentialRampToValueAtTime(1e-4,g+.28),R.connect(U),U.connect(G),G.connect(L),G.connect(T),R.start(g),Jr(E,g,g+1),Jr(G,g,g+.3)}function Qr(f,m,g,b){if(!ke||ve||!(f>0))return;let E=ze(m),T=g||2.6,R=d.createBufferSource(),U=d.createBiquadFilter(),G=d.createBiquadFilter(),Q=d.createGain();R.buffer=Yr,R.loop=!0,U.type="highpass",U.frequency.value=3e3,G.type="lowpass",G.frequency.value=8e3,Q.gain.setValueAtTime(1e-4,E),b?(Q.gain.exponentialRampToValueAtTime(f,E+b),Q.gain.exponentialRampToValueAtTime(1e-4,E+b+.08)):(Q.gain.exponentialRampToValueAtTime(f,E+.012),Q.gain.exponentialRampToValueAtTime(1e-4,E+T)),R.connect(U),U.connect(G),G.connect(Q),Q.connect(L),Q.connect($),R.start(E),R.stop(E+(b?b+.2:T+.1)),Jr(Q,E,E+(b||T))}function Ja(f,m,g,b){if(!ke||ve||!(m>0))return;m*=2;let E=ze(g),T=Xt(f),R=d.createGain(),U=d.createBiquadFilter();R.gain.setValueAtTime(1e-4,E),R.gain.exponentialRampToValueAtTime(m,E+.006),R.gain.exponentialRampToValueAtTime(m*.25,E+.11),R.gain.exponentialRampToValueAtTime(1e-4,E+N*.9),U.type="lowpass",U.Q.value=2,U.frequency.value=Math.min(3e3,500+2400*(b||.3)),U.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(re){let se=d.createOscillator(),V=d.createGain();se.type=re[0],se.frequency.value=T,se.detune.value=re[1],V.gain.value=re[2],se.connect(V),V.connect(U),se.start(E),se.stop(E+N+.1)});let G=d.createGain();G.gain.value=.5,R.connect(G),G.connect(L);let Q=d.createGain();Q.gain.value=.5,R.connect(Q),Q.connect($),Jr(R,E,E+N)}function qg(f,m,g){let b=d.createBufferSource(),E=d.createBiquadFilter(),T=d.createGain();b.buffer=Yr,b.loop=!0,E.type="bandpass",E.frequency.value=1500,E.Q.value=.5,T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(g,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(E),E.connect(T),T.connect(L),T.connect($),b.start(f),b.stop(m+.15)}function W3(f,m){let g=Ie;for(;g-N>m+.14;)g-=N;for(;g<m+.14;)g+=N;if(g<Zt+2*N&&(g=Zt+2*N),g>m+6*N)return;Zt=g;let b=Math.max(0,ye+Math.round((g-Ie)/N)),E=Xe===3?(b>>3)%4:ge>=0&&ge<4?ge:0,T=Ur(E,55,86),R=T[Math.min(T.length-1,f)],U=yt[E],G=yr.stil;qg(m,g,.028+.004*f),te(or(U),.1+.01*f,g),G!=="weite"&&_r(.08+.012*f,g),us(R,.05+.004*f,g,N*6,.03),us(R-12,.024,g,N*6,.05),ae(R,.03+.003*f,g,N*3,.05,3),G==="trailer"&&ae(or(U)+12,.05,g,N*2.5,.03,3.4),G==="puls"&&(Ja(R,.05,g,.6),Ja(R-12,.035,g+N,.4)),ls(g,.012+.002*f)}function Bo(f,m,g,b,E,T){let R=yr.stil;if(R==="trailer")Dt(b+12+mh[m],E*Ip[m],f),T&&Dt(b+12+mh[m],E*.5,f+N/2);else if(R==="puls"){let U=Ur(g,57,76),G=.25+Math.min(.45,E*8);Ja(U[[0,1,2,1,3,2,1,2][m]%U.length],E*(m%4===0?1.25:1),f,G),T&&Ja(U[[2,3,1,3,4,3,2,0][m]%U.length],E*.7,f+N/2,G)}else R==="weite"?(Dt(b+[12,19,24,19][m%4],E*.9,f),T&&m%2===0&&Dt(b+24,E*.4,f+N/2)):(Dt(b+[0,12,7,12][m%4],E,f),T&&Dt(b+12+[0,7,12,7][m%4],E*.55,f+N/2))}function Xg(f,m,g,b,E){let T=N*2;yr.mel[f%8].forEach(function(R){let U=m+R[1]*T,G=R[2]*T*.95,Q=R[0]+yr.okt;ae(Q,g,U,G,.06,yr.hf),b&&ae(Q-12,g*b,U,G,.06,4.2),E&&ae(Q+12,g*E,U,G,.08,3),yr.stil==="puls"&&E&&Ja(R[0],g*.5,U,.5)})}function q3(f,m,g,b,E,T){let R=.8+.03*ct,U=or(E);if(m===0?te(U,(.12+.08*T)*R,f):m===4&&ct>=2&&te(U,(.05+.05*T)*R,f),ct>=4&&m===0&&_r(.08*R,f),ct>=6&&m===4&&_r(.05*R,f),Bo(f,m,b,E,(.012+.0035*ct+.014*T)*R,ct>=5),ct>=6&&m%2&&si(.008+.002*ct,f),m===0){let G=Ur(b,55,86),Q=Math.min(ct,u?3:6);for(let re=Math.max(0,ct-Q);re<ct;re++)us(G[Math.min(G.length-1,re)],.012+.0015*ct,f,N*7.6,.2);ae(E+12,.018*R,f,N*7.5,.25,3.4),Xg(g,f,(.042+.022*T)*R,ct>=7?.4:0,0)}}function X3(f,m,g){let b=yr.dom,E=yt[b],T=or(E),R=1+.7*g,U=yr.stil;if((m%2===0||g>.35)&&te(T,((m===0?.16:m%2?.05:.09)+.14*g)*R,f),g>.62&&te(T,(.03+.3*(g-.62))*R,f+N/2),g>.86&&(te(T,(.03+.3*(g-.62))*R,f+N/4),te(T,(.03+.3*(g-.62))*R,f+3*N/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&_r((.1+.14*g)*R,f),Dt(E+(m%2?12:0),(.03+.05*g)*R,f),g>.3&&Dt(E+12+[0,7,12,7][m%4],(.014+.035*g)*R,f+N/2),U==="puls"){let Q=Ur(b,57,76);Ja(Q[m%Q.length],(.02+.04*g)*R,f,.3+.6*g),g>.4&&Ja(Q[(m+2)%Q.length],(.015+.03*g)*R,f+N/2,.3+.6*g)}g>.25&&(si((.008+.03*g)*R,f),g>.55&&si((.006+.022*g)*R,f+N/2));let G=Math.min(3,Math.floor(g*4));if(G!==fn||m===0&&f-Wt>N*3.5){let Q=G!==fn,re=N*(Q&&m?5:7.5),se=yr.steig[G];fn=G,Wt=f,ae(se,(.055+.04*g)*R,f,re,.08,3.6),ae(se-12,(.035+.03*g)*R,f,re,.08,4),Q&&(te(T,.22*R,f),_r(.16*R,f))}m===0&&(Ur(b,55,84).slice(0,u?3:6).forEach((Q,re)=>us(Q,(.014+.03*g)*(1-.06*re),f,N*7.8,.15)),ae(E,(.03+.03*g)*R,f,N*7.6,.1,4.2),g>.5&&Qr(.008+.045*(g-.5),f,0,N*7.9))}function Z3(f,m,g,b,E,T){let R=yt[b],U=or(R),G=yr.stil,Q=(.6+.4*rn)*(1.05+.6*E)*(T?1.2:1),re=G==="puls"?[1,0,.75,0,1,0,.75,0]:G==="trailer"?[1,0,0,.6,0,0,.8,0]:G==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];re[m]&&_r(.16*re[m]*Q,f),G==="trailer"&&E>.7&&m===7&&(_r(.07*Q,f),_r(.1*Q,f+N/2));let se=[.32,0,0,.12,.22,0,.16,.1][m];G==="puls"?m%4===2&&te(U,.12*Q,f):se&&te(U,se*Q,f),m===0&&U-12>=28&&te(U-12,(T?.2:.12)*Q,f),Bo(f,m,b,R,(.03+.03*E)*Q,!0),(G==="puls"||E>.6)&&m%2&&si((.01+.02*E)*Q,f),m===0&&(Ur(b,55,84).slice(0,u?3:6).forEach((V,$e)=>us(V,(.018+.022*E)*Q*(1-.06*$e),f,N*7.8,.12)),ae(R,(.035+.02*E)*Q,f,N*7.6,.1,4.4),ae(R+7,(.02+.012*E)*Q,f,N*7.6,.12,4),G==="trailer"&&g%2===0&&ae(U,.05*Q,f,N*3,.03,3.2),Xg(g,f,(.055+.035*E)*Q,.55,E>.55||T?.3:0),g%4===0&&Qr((T&&g===0?.045:.02)*Q,f,2.4)),m===6&&g%4===3&&Qr(.012+.02*E,f,0,N*1.9)}function $3(f,m,g,b,E){let T=p(0,8*N,f-Uo),R=(.62+.38*rn)*(1-.7*Mn)*(.4+.6*T),U=Bp[g%4][m];if(U>=0){let G=Ur(b,74,92);Ct(Xt(G[U%G.length])/mn,.055*R,Math.max(0,f-d.currentTime),2.6,dn)}m===0&&(ae(E+12,.018*R,f,N*7.6,.4,3.2),Ur(b,60,72).slice(0,3).forEach(G=>us(G,.011*R,f,N*7.6,.5))),yr.stil==="puls"&&m%2===0&&Ja(Ur(b,57,70)[(m>>1)%3],.012*R,f,.2)}function K3(){let f=zn;if(f<q.werk1[0]-.01?jn=0:f>q.werk2[1]+.012?jn=2:f>q.werk1[1]+.012?jn=f<q.werk2[0]-.01?1:Math.max(1,jn):jn=Math.min(1,jn),Xe<4)return{m:Xe,e:0,bau:-1};if(Xe===4)return{m:3,e:Wn,bau:Wn};if(jn===0){let m=y((f-He)/(zp-He),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(jn===1&&f>q.werk1[2]){let m=y((f-q.werk1[2])/(Fp-q.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let kp=-1;function Y3(f){let m=K3();ye%8===0&&m.m===6&&kp===5&&(ye=0,be=0,_r(.2,f),te(or(yt[0]),.2,f),Qr(.03,f,2.4)),kp=m.m;let g=ye%8,b=(ye>>3)%8,E=b%4,T=rn;g===0&&b===0&&be++,mn!==1&&g===0&&(mn=1,ge=-1);let R=Xe===0||Xe===2?0:m.bau>=0?yr.dom:E,U=yt[R];if(g===0){let G=Xe<3?.4:Xe===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(G-Tn)>.03&&(Tn=G,Nr(m.m===5?.5:1.1))}if(g===0&&R!==ge&&sn(R,f),Xe===0)g===0&&te(or(yt[0]),.04,f);else if(Xe===1)g===0&&(te(or(U),.06+.08*T,f),ae(U+12,.02+.014*bn,f,N*7,.3,3.2),us(U+24,.008+.01*bn,f,N*7.6,.5)),T>.12&&g%2===0&&Dt(U+12,.015+.025*T,f);else if(Xe===2){let G=p(q.ring[0],q.zuend,zn),Q=yt[yr.dom];g%2===0&&te(or(g%4?Q:U),.06+.18*G,f),Dt(U+(g%2?12:0),.025+.045*G,f),g===0&&(ae(U+19,.035+.03*G,f,N*7,.2,3.2),us(U+24,.012+.015*G,f,N*7.6,.4))}else Xe===3?q3(f,g,b,R,U,T):m.bau>=0?X3(f,g,m.bau):m.m===4||m.m===6?Z3(f,g,b,R,m.e,be===1&&Dn&&b<4):$3(f,g,b,R,U);m.bau<0&&(fn=-1),ye++}function J3(f,m,g){let b=N*2,E=yr.stil,T=yt[0],R=or(T),U=R-12>=28?R-12:R;if(f==="ring")Ur(0,T+12,T+36).slice(0,6).forEach((G,Q)=>{ae(G,.032-.003*Q,g+.02+Q*.07,b*3.5,.3,3.4),us(G+12,.022,g+.05+Q*.09,b*3.5,.4)}),te(R,.24,g+.02),ls(g+.02,.02);else if(f==="muendung")ct=Math.max(ct,Math.min(8,m+1)),W3(Math.min(7,m),g);else if(f==="zuenden2")mn=1,oi(g),Zn(g),ct=0,Xe=3,ye=0,be=0,Ie=g+.03,rn=Math.max(rn,.7),gt=g+4*b,te(U,.28,g+.02),_r(.16,g+.02);else if(f==="bruch"){let G=E==="puls"?1:E==="trailer"?2:4,Q=g+G*b,re=g+.015;if(mn=1,oi(g),Zn(g),Xe=5,jn=0,ye=0,be=0,Dn=!0,Ie=Q,rn=Math.max(rn,.85),gt=Q+8*b,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),Tn=.6,Nr(.25),Wg(0,U,T+40,u?7:10).forEach((se,V)=>ae(se,V<2?.042:.03,re,b*Math.max(1.6,G*.95),.04,se<50?5:4)),Ur(0,T+12,T+40).slice(0,u?4:7).forEach(se=>us(se,.03,re,b*Math.max(1.5,G*.95),.04)),_r(.5,re),te(R,.36,re),U!==R&&te(U,.24,re),Qr(.07,re,3.4),ls(g,.05),E==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(V){let $e=g+V[1]*b;ae(V[0],V[3],$e,V[2]*b*.95,.04,4.6),ae(V[0]-12,V[3]*.6,$e,V[2]*b*.95,.05,4.6),te(V[0]===60?36:41,.2+.06*V[1],$e),_r(.12+.04*V[1],$e)});let se=g+3*b;sn(1,se),ae(72,.09,se,b*.98,.04,4.4),ae(60,.05,se,b*.98,.05,4.6),[36,48,55,64].forEach(V=>ae(V,.04,se,b*.98,.05,5)),Ur(1,55,79).forEach(V=>us(V,.022,se,b*.98,.06));for(let V=0;V<4;V++)te(36,.14+.07*V,se+V*N/2),Dt(36+(V%2?12:0),.06+.012*V,se+V*N/2);Qr(.05,se+.02,0,b*.95)}else if(E==="trailer"){[R,R+7,R+12].forEach(se=>ae(se,.06,re,b*1.9,.05,3));for(let se=0;se<4;se++)_r(.1+.05*se,g+b+se*N/2),te(R,.1+.05*se,g+b+se*N/2);Qr(.05,g+b,0,b*.97)}else if(E==="puls")Ur(0,57,76).slice(0,2).forEach((se,V)=>Ja(se,.05,g+b/2+V*N/2,.7)),_r(.14,g+b/2),Qr(.035,g+.1,0,b*.85);else{for(let se=0;se<18;se++)te(R,.05+.016*se,g+b+se*N/3);ae(T+12,.05,g+b,b*3,.3,4),ae(T+19,.04,g+b,b*3,.3,4),Qr(.06,g+b,0,b*2.97)}}else if(f==="werk"){oi(g),Zn(g),jn=m+1,mn=1,ye=0,be=0,Dn=!1,Ie=g+2*b,gt=0,Uo=g,Tn=.12,Nr(.45),fn=-1,kp=5,sn(0,g);let G=g+.012;Wg(0,T,T+40,u?7:10).forEach(Q=>ae(Q,.03,G,b*2.6,.04,Q<50?5:3.8)),Ur(0,T+12,T+36).slice(0,u?3:5).forEach(Q=>us(Q,.022,G,b*2.2,.04)),_r(.42,G),te(R,.36,G),U!==R&&te(U,.2,G),Qr(.05,G,3),Ur(0,76,92).slice(0,4).forEach((Q,re)=>Ct(Xt(Q)/mn,[.08,.066,.056,.045][re],.015,4.5)),ls(g,.06)}}let Br=1,Du=0,na=null,Op=0,vh=null,xh=null,Hp=0,Vp=0,Zg=0,hs=0,No=0,ml=-1,gl=0,j3=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],$g=.585,Q3=2,Kg=.5,yh=.65;function Gp(f,m,g){let b=j3[f],E=[];for(let T=m;T<=g;T++)b.indexOf(T%12)>=0&&E.push(T);return E}function ey(){let f=d.createBufferSource(),m=d.createBiquadFilter(),g=d.createBiquadFilter(),b=d.createGain();na=d.createGain(),na.gain.value=0,f.buffer=Yr,f.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,f.connect(m),m.connect(g),g.connect(na);let E=d.createBiquadFilter(),T=d.createGain();E.type="bandpass",E.frequency.value=520,E.Q.value=.5,T.gain.value=.22,f.connect(E),E.connect(T),T.connect(na),b.gain.value=.3,na.connect(L),na.connect(b),b.connect($),f.start();let R=U=>{let G=d.createGain(),Q=d.createBiquadFilter(),re=d.createGain();return G.gain.value=0,Q.type="lowpass",Q.frequency.value=420,Q.Q.value=.4,Q.connect(G),U.forEach((se,V)=>(u?[0]:[-6,6]).forEach($e=>{let bt=d.createOscillator(),hn=d.createGain();bt.type="sawtooth",bt.frequency.value=se,bt.detune.value=$e,hn.gain.value=[.5,.42,.3][V]*(u?1.6:1),bt.connect(hn),hn.connect(Q),bt.start()})),re.gain.value=.5,G.connect(re),re.connect(L),G.connect($),G.tp=Q,G};vh=R([73.42,110,146.83]),xh=R([65.41,98,130.81])}function ty(f,m,g){g>.03&&(g>.25||performance.now()-Xd<260)?Du=0:Du+=f;let b=Du<.45||m<gt?1:0;Br+=(b-Br)*(1-Math.exp(-f*(b>Br?14:2.6))),!b&&Br<.02&&(Br=0);{let U=Br<.5?1:0;U!==qa&&(qa=U,!qe&&ke&&L.gain.setTargetAtTime(Bi(),m,U?.9:.22))}let E=zn;E<q.werk1[0]-.01?jn=0:E>q.werk2[1]+.012?jn=2:E>q.werk1[1]+.012?jn=E<q.werk2[0]-.01?1:Math.max(1,jn):jn=Math.min(1,jn);let T=0;if(hs=0,No=0,Xe===3?T=ct>=6?.1*(ct-5):0:Xe===4?T=.3+.7*Wn:Xe===5&&(jn===0?(No=y((E-$g)/(zp-$g),0,1),No>0&&(hs=1)):jn===1?E<=q.werk1[2]?hs=2:(hs=1,No=y((E-q.werk1[2])/(Fp-q.werk1[2]),0,1)):hs=2,hs===1&&(T=.8*No)),Zg=T,!na&&Yr&&ey(),na){let U=Math.pow(T,1.4)*Br;Math.abs(U-Op)>.006&&(Op=U,na.gain.setTargetAtTime(Q3*U*(M>=3?.35:1),m,.1));let G=M>=3?0:1,Q=Xe===4?Math.pow(y((Wn-.15)/.85,0,1),1.2)*Br*G:0,re=hs===1?Math.pow(No,1.3)*Br*G:0;Math.abs(Q-Hp)>.006&&(Hp=Q,vh.gain.setTargetAtTime(Kg*Q,m,.09),vh.tp.frequency.setTargetAtTime(420+830*Q,m,.09)),Math.abs(re-Vp)>.006&&(Vp=re,xh.gain.setTargetAtTime(Kg*.85*re,m,.09),xh.tp.frequency.setTargetAtTime(420+700*re,m,.09))}let R=hs===2?.5:.4+.6*Br;Math.abs(R-Tn)>.04&&(Tn=R,Nr(.8))}function ny(f,m,g){let b=N/2;Ie<g-.5&&pl(g);let E=Ie+Math.round((g+m-Ie)/b)*b;for(;E<g+.004;)E+=b;E<Zt+N&&(E=Zt+N),Zt=E,ct=Math.max(ct,Math.min(8,f+1));let T=Math.max(0,ye+Math.round((E-Ie)/N)),R=Xe===3?(T>>3)%4:ge>=0&&ge<4?ge:0,U=Gp(R,55,86),G=U[Math.min(U.length-1,f)],Q=yt[R];return E-g>.07&&qg(g,E,.02+.003*f),te(or(Q),.1+.01*f,E),_r(.08+.012*f,E),us(G,.05+.004*f,E,N*6,.03),us(G-12,.024,E,N*6,.05),ae(G,.03+.003*f,E,N*3,.05,3),ls(E,.012+.002*f),E-g}function iy(f){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++;let b=f<gt?1:Br;if(Fr!=="aus"&&Xe===5&&(b<=.08||Hg(f,m,g,b))){ye++;return}if(Xe===5&&hs){ry(f,m,b),ye++;return}ml=-1,gl=0;let E=Wn,T=Xe===0||Xe===2||Xe===4&&E>.2,R=T?0:g,U=yt[R],G=rn,Q=1-.7*Mn;if(b<.03){Xe!==4&&(fn=-1),ye++;return}if(m===0&&R!==ge&&sn(R,f),Xe===0)m===0&&te(38,.04*b,f);else if(Xe===1)m===0&&(te(U,(.07+.1*G)*b,f),ae(U+12,(.023+.016*bn)*b,f,N*7,.3)),G>.12&&Dt(U+(m%2?12:0),(.02+.035*G)*b,f);else if(Xe===2){let re=p(q.ring[0],q.zuend,zn);m%2===0&&te(m%4?45:38,(.06+.2*re)*b,f),Dt(38+(m%2?12:0),(.03+.05*re)*b,f),m===0&&ae(57,(.04+.03*re)*b,f,N*7,.2)}else if(Xe===3)m===0?te(U,(.16+.1*G)*b,f):m===4?te(U,(.07+.06*G)*b,f):(ct>=6&&m===6||ct>=7&&m===3||ct>=8&&(m===2||m===7))&&te(U,(.045+.012*(ct-5)+.04*G)*b,f),Dt(U+(m%2?12:0),(.03+.04*G)*b,f),m===0&&ct>=3&&ae(U+12,(.01+.002*ct)*b,f,N*7.5,.3),m===0&&ct>=[1,3,5,7][g]&&xr(g,f,N*2,(.05+.03*G+.004*ct)*b,ct>=7);else if(Xe===4){let re=(.9+.7*E)*b;m===0||m===4||E>.15&&(m===3||m===6)?te(U,((m===0?.2:.12)+.14*E)*re,f):E>.3&&te(38,yh*(.05+.3*(E-.3))*re,f),E>.55&&te(38,yh*(.04+.4*(E-.55))*re,f+N/2),Dt(U+(m%2?12:0),(.045+.05*E)*re,f),E>.45&&Dt(U+12+(m%2?0:7),(.012+.03*E)*re,f+N/2),M>=3&&(Jg(E>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(E,1.2))*b,f),M===5&&E>.45&&ja(50,(.03+.3*(E-.45))*b,f+N/2)),E>.3&&(si((.008+.02*E)*b,f),si((.005+.015*E)*b,f+N/2));let se=Math.min(3,Math.floor(E*4));if(se!==fn||m===0&&f-Wt>N*3.5){let V=se!==fn;fn=se,Wt=f,ae([69,72,74,76][se],(.06+.04*E)*re,f,N*(V&&m?5:7.5),.1),ae([57,60,62,64][se],(.03+.025*E)*re,f,N*(V&&m?5:7.5),.1,4),se===3&&(ae(64,.05*re,f,N*7.5,.12),ae(57,.05*re,f,N*7.5,.12))}}else if(M>=3)ly(f,m,g,b);else{let re=(.25+.75*G)*Q*b,se=[.4,0,0,.16,.28,0,.2,0][m],V=be===1&&Dn;se&&(Mn<.6||m===0)&&te(U,se*re,f),V&&m===0&&te(U-12,.19*re,f),Mn<.6&&Dt(U+(m%2?12:0),(.03+.05*G)*Q*b,f),m===0&&(be%2===1&&Mn<.5?xr(g,f,N*2,(.05+.05*G)*Q*b,!0,V):ae(U+24,(.035+.02*G)*Q*b,f,N*7.5,.25)),be%2===0&&(m===2||m===5)&&Mn<.6&&Ct(nt[4+ye*3%6],.03*re,Math.max(0,f-d.currentTime),2)}Xe!==4&&(fn=-1),ye++}function ry(f,m,g){let b=ye>>3,E=rn;if(hs===1){if(gl=0,g<.03)return;let se=No;g*=.85+.75*se,ml<0&&(Zn(f),sn(3,f)),m%4===0?te(36,((m===0?.15:.09)+.13*se)*g,f):(m%2===0?se>.15:se>.4)&&te(36,yh*(.035+.15*se)*g,f),se>.55&&te(36,yh*(.035+.4*(se-.55))*g,f+N/2),Dt(36+(m%2?12:0),(.035+.05*se)*g,f),se>.35&&Dt(48+(m%2?0:7),(.012+.03*se)*g,f+N/2),M>=3&&(Jg(se>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(se,1.2))*g,f),M===5&&se>.45&&ja(50,(.03+.25*(se-.45))*g,f+N/2));let V=jn?[67,69,70,72]:[62,64,65,67],$e=Math.min(3,Math.floor(se*4));if($e!==ml||m===0&&f-Wt>N*3.5){let bt=$e!==ml,hn=N*(bt&&m?5:7.5);ml=$e,Wt=f,ae(V[$e],(.05+.035*se)*g,f,hn,.1),ae(V[$e]-12,(.03+.02*se)*g,f,hn,.1,4),ae(48,(.03+.02*se)*g,f,hn,.15,4)}return}ml=-1,m===0&&(Br<.5&&f>=gt?gl++:gl=0);let T=Math.max(g,1-p(8,16,gl)),R=p(0,8*N,f-Uo),U=1.35*(.7+.3*E)*(1-.6*Mn)*(.45+.55*R)*T;if(U<.02)return;let G=[2,3,0,1][b%4],Q=yt[G],re=(b>>2)%4;if(m===0&&(G!==ge&&sn(G,f),ae(Q+12,.02*U,f,N*7.6,.4,3.2),ae(Q+19,.011*U,f,N*7.6,.5,3),b%2===0&&te(or(Q),.045*U,f)),re%2===0){let se=Bp[(b+re)%4][m];if(se>=0){let V=Gp(G,74,92);Ct(Xt(V[se%V.length])/mn,.05*U,Math.max(0,f-d.currentTime),2.6,dn)}}else m===0&&(re===1?Ya:dc)[b%4].forEach(se=>Ct(Xt(se[0]+12)/mn,.055*U,Math.max(0,f+se[1]*N*2-d.currentTime),3,dn))}function sy(f,m,g){if((f==="bruch"||f==="werk")&&(na&&([na,vh,xh].forEach(R=>{R.gain.cancelScheduledValues(g),R.gain.setTargetAtTime(0,g,.025)}),Op=Hp=Vp=0),ml=-1,Du=0),f==="muendung")return ct=Math.max(ct,Math.min(8,m+1)),!0;if(f==="bruch"&&M>=3){let R=N*2,U=g+2*R,G=g+.015,Q=M===4;if(oi(g),Zn(g),Xe=5,ye=0,be=0,Dn=!0,Ie=U,rn=Math.max(rn,.8),gt=U+8*R,fn=-1,Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(Q?2:0,g),(Q?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((re,se)=>ae(re,.052-.003*se,G,R*1.3,.03,3.6)),te(Q?41:38,.34,G),_r(.4,G),Qr(.05,G,3),M===3)[62,64,65,67,69,70,72,74].forEach((re,se)=>Dt(re,.045+.006*se,g+R+se*N/4)),te(45,.2,g+1.5*R),te(45,.25,g+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(re=>{ae(re[0],.06,g+re[1]*R,N*.9,.03,3.4),ja(48,.12+.05*re[1],g+re[1]*R)});else for(let re=0;re<8;re++)ja(re<4?43:50,.07+.025*re,g+R+re*N/4);return Ka(.03,g+.9*R,1.05*R),!0}if(f!=="werk")return!1;let b=N*2,E=g+.012,T=m?.95:.87;return oi(g),Zn(g),jn=m+1,hs=2,ye=0,be=0,Dn=!1,Ie=g+2*b,rn=Math.max(rn,.6),gt=g+6*b,Uo=g,gl=0,sn(2,g),Tn=.5,Nr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ae(R[0],R[1]*T,E,b*(M>=3?1.5:2.6),.04,R[2])),te(41,.4*T,E),M<3&&te(29,.22*T,E),_r(.4*T,E),M>=3&&Qr(.04*T,E,2.6),[77,81,84,89].forEach((R,U)=>Ct(Xt(R)/mn,[.085,.07,.06,.045][U]*T,.015,4.5)),ls(g,.055),!0}function ja(f,m,g){if(!ke||ve||!(m>0))return;m*=1.4;let b=ze(g),E=Xt(f),T=d.createOscillator(),R=d.createGain();T.type="sine",T.frequency.value=E,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let U=d.createGain();U.gain.value=.35,T.connect(R),R.connect(L),R.connect(U),U.connect($),T.start(b),T.stop(b+.45);let G=d.createBufferSource(),Q=d.createBiquadFilter(),re=d.createGain();G.buffer=Kr,Q.type="bandpass",Q.frequency.value=Math.min(1400,E*4),Q.Q.value=.8,re.gain.setValueAtTime(m*.8,b),re.gain.exponentialRampToValueAtTime(1e-4,b+.12),G.connect(Q),Q.connect(re),re.connect(L),re.connect(U),G.start(b),Jr(R,b,b+.45),Jr(re,b,b+.15)}function pc(f,m,g){if(!ke||ve||!(m>0))return;m*=3;let b=ze(g),E=Xt(f),T=d.createGain(),R=d.createBiquadFilter(),U=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,E*9),R.Q.value=.7,U.type="highpass",U.frequency.value=140,R.connect(U),U.connect(T),[[E,.55,-4],[E,.4,5],[E*2,.25,0]].forEach(function(re){let se=d.createOscillator(),V=d.createGain();se.type="sawtooth",se.frequency.value=re[0],se.detune.value=re[2],V.gain.value=re[1],se.connect(V),V.connect(R),se.start(b),se.stop(b+.22)});let G=d.createGain();G.gain.value=.6,T.connect(G),G.connect(L);let Q=d.createGain();Q.gain.value=.5,T.connect(Q),Q.connect($),Jr(T,b,b+.22)}function Yg(f,m,g){f.forEach((b,E)=>ae(b,m*(1-.08*E),g,N*.9,.02,3.4))}function Jg(f,m,g){m>.002&&f.forEach(b=>{pc(b,m,g),pc(b,m*.85,g+N/2)})}let ay=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],oy={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function ly(f,m,g,b){let E=rn,T=1.25*(1-.7*Mn),R=1.4*(.4+.6*E)*T*b,U=be===1&&Dn,G=U?1.2:1;if(R<.02)return;let Q=M===4?[2,3,0,1][g]:g,re=yt[Q],se=or(re),V=Gp(Q,re+12,re+26);if(m===0&&Q!==ge&&sn(Q,f),M===3){let $e=[re+12,re+12,re+24,re+12,re+19,re+12,re+24,re+19];Mn<.7&&(pc($e[2*m%8],(.03+.03*E)*T*b*(m%4===0?1.3:1),f),pc($e[(2*m+1)%8],(.022+.024*E)*T*b,f+N/2)),(m===0||m===3||m===6)&&ja(m===0?se+7:se+12,(m===0?.2:.13)*R*G,f),m===0?te(se,.28*R*G,f):m===4&&te(se,.12*R,f),be%2===1&&Mn<.5?m===0&&xr(g,f,N*2,(.05+.045*E)*T*b*G,!0):((m===0||m===3)&&Mn<.6&&Yg(V.slice(0,3),(.04+.03*E)*R,f),m===0&&ae(re+24,(.03+.02*E)*T*b,f,N*7.5,.25)),g===3&&m===4&&Mn<.6&&Qr(.012+.02*E,f,0,N*3.9)}else if(M===4){if(Mn<.7&&(Dt(re+12+(m%2?12:0),(.028+.03*E)*T*b,f),pc(re+24+(m%2?7:0),(.014+.022*E)*T*b,f+N/2)),m===0?te(se,.26*R*G,f):m===4?te(se,.14*R,f):(m===2||m===6)&&ja(43,.07*R,f),g%2===1&&m>=6&&Mn<.6&&(ja(m===6?43:47,.12*R,f),ja(m===6?45:50,.14*R,f+N/2)),m===0&&g===0&&Qr((U?.035:.02)*R,f,2.4),m===0){let $e=be%2?Ya:dc,bt=(.05+.04*E)*T*b*G;$e[g].forEach(hn=>{let Fn=f+hn[1]*N*2,lr=hn[2]*N*2*.95;ae(hn[0],bt,Fn,lr,.05,3.4),ae(hn[0]+12,bt*.3,Fn,lr,.07,2.6),be%2&&Ct(Xt(hn[0]+12)/mn,bt*.4,Math.max(0,Fn-d.currentTime),2,dn)}),ae(re+19,(.016+.01*E)*T*b,f,N*7.5,.3,3)}}else{let $e=ay[g];[$e[2*m],$e[2*m+1]].forEach((bt,hn)=>{let Fn=oy[bt];Fn&&(Mn<.6||bt==="X")&&ja(Fn[0],Fn[1]*R*G,f+hn*N/2)}),m===0&&te(se,.2*R*G,f),Mn<.7&&(Dt(re+12+(m%2?7:0),(.03+.03*E)*T*b,f),pc(re+24,(.014+.02*E)*T*b,f+N/2)),be%2===1&&Mn<.5?m===0&&xr(g,f,N*2,(.05+.04*E)*T*b*G,!0):Mn<.6&&g%2===0&&m<2&&Yg([re+(m?31:24),re+(m?24:19)],(.05+.03*E)*R,f),m===0&&g===0&&be%2===1&&Qr(.025*R,f,2.4)}}function cy(f,m,g){if(f==="station-wirbel"){ph=+m||0;return}if(f==="station-akzent"){c==="s"&&w3(m,g);return}if(f==="station"){c==="s"&&(T3(m,g),w&&m!=="aus"&&(hs=0));return}if(Ee){J3(f,m,g);return}if(Tt){G3(f,m,g);return}if(Oe){O3(f,m,g);return}if(Ke){B3(f,m,g);return}if(c==="t"){I3(f,m,g);return}if(c==="u"){z3(f,m,g);return}if(!(w&&sy(f,m,g))){if(f==="ring"?(ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),te(45,.22)):f==="muendung"&&(ct=Math.max(ct,Math.min(8,m+1))),f==="werk"&&c==="r"&&(te(38,.45),te(26,.25),m===0?(sn(3),[48,55,64].forEach(b=>ae(b,.06,0,3,.1))):(sn(0),[50,57,62].forEach(b=>ae(b,.06,0,3,.1))),_t=ge,Ue=1,ta=g),c==="r"){if(f==="zuenden2")ct=0,sn(0),te(38,.45),te(26,.28),xr(0,g+.06,.3,.085,!0),ta=g;else if(f==="muendung"){let b=m%4;sn(b),te(yt[b],m>=4?.3:.16),xr(b,g+.03,.27,m>=4?.08:.06,m>=4),ta=g,Ue=0}else if(f==="bruch"){Xe=5,Ue=0,_t=0,Pe=0;let b=.7,E=4*b,T=g+.3;$a=T+4*E+2.5;for(let U=0;U<4;U++){let G=T+U*E;sn(U,G),xr(U,G,b,.1,!0),te(yt[U],.42,G),te(yt[U],.2,G+2*b),te(yt[U],.14,G+3.5*b);for(let Q=0;Q<8;Q++)Dt(yt[U]+(Q%2?12:0),.05,G+Q*b/2)}let R=T+4*E;sn(0,R),ae(74,.11,R,3.2),ae(62,.08,R,3.2),te(38,.5,R),te(26,.3,R),Ct(Xt(86),.06,R-d.currentTime,4)}}else if(f==="zuenden2")oi(g),ct=0,Xe=3,ye=0,Ie=g+.03,te(26,.28),xr(0,g+.04,N*2,.08,!0);else if(f==="muendung"){let b=Math.max(g,Ie);for(;b-N>g+.01;)b-=N;b-Zt>N*.9&&(Zt=b,te(yt[ge],.14,b),Dt(yt[ge]+12,.07,b))}else if(f==="bruch"){let b=N*2,E=g+2*b;oi(g),Xe=5,ye=0,be=0,Dn=!0,Ie=E,rn=Math.max(rn,.8),gt=E+8*b,fn=-1,Zn(g),Mi=0,qe||L.gain.setTargetAtTime(Bi(),g,.015),sn(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ae(T[0],T[1],g+.015,b*2.3,.045,T[2])),te(38,.3,g+.015),te(38,.15,g+b),Dt(38,.07,g+b),te(45,.2,g+1.5*b),Dt(45,.08,g+1.5*b),te(45,.25,g+1.75*b),Dt(50,.09,g+1.75*b),Ka(.035,g+.9*b,1.05*b)}else if(f==="werk"){let b=N*2,E=yt[ge]||38,T=0;for(let R=Ie-N;R>g+.012;R-=N)T++;oi(g),Zn(g);for(let R=1;R<=T;R++)(ye-R)%32===0&&be--;ye=Math.max(0,ye-T),Ie=g+.012,Ma=Ie,Dn=!1,rn=Math.max(rn,.6),gt=g+4*b,[[E,.05,5.5],[E+12,.06,5],[E+19,.05,5],[E+24,.06,4],[E+31,.045,3.4],[E+36,.05,3.2]].forEach(R=>ae(R[0],R[1],g+.012,b*2.1,.04,R[2])),te(E,.4,g+.012),te(E-12,.2,g+.012),[[E+36,.085],[E+43,.07],[E+48,.055]].forEach((R,U)=>Ct(Xt(R[0]),R[1],.015+U*.012,4.2));{let R=d.createBufferSource(),U=d.createBiquadFilter(),G=d.createGain();R.buffer=en(1.3,1.8),U.type="highpass",U.frequency.value=2600,U.Q.value=.5,G.gain.setValueAtTime(1e-4,g),G.gain.exponentialRampToValueAtTime(.055,g+.03),G.gain.exponentialRampToValueAtTime(1e-4,g+1.2),R.connect(U),U.connect(G),G.connect(L),G.connect($),R.start(g)}}}}function Nr(f){if(!d)return;let m=d.currentTime,g=M>=3?1-.5*y(it/.5,0,1):1,b=[.17*g,.13*g,.1*it,.085*it,.07*it];Y.forEach((E,T)=>{E.g.gain.setTargetAtTime(b[T]*Tn*Lp,m,f||1.4)}),W.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(it,1.4),m,1)}function jg(){if(ve||!d&&!ki())return!1;if(d.state==="suspended"&&d.resume(),!ke){ke=!0,L.gain.setTargetAtTime(Bi(),d.currentTime,.9),Nr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return as&&!Fo&&(Fo=setInterval(function(){ke&&!ve&&!qe&&!document.hidden&&d.state==="running"&&zi>=0&&pl(d.currentTime)},90)),!0}return{start:jg,laeuft:()=>ke&&!ve,aus:()=>ve,voraus:()=>d&&as?+(Ie-d.currentTime).toFixed(3):null,schalte(){ve=!ve;try{sessionStorage.setItem("lw-ton",ve?"aus":"an")}catch{}return ve?(d&&L.gain.setTargetAtTime(0,d.currentTime,.15),ke=!1):jg(),!ve},takt(f,m,g,b,E){if(!ke||ve)return;let T=d.currentTime;Math.abs((E||0)-st)>.02&&(st=E||0,qe||L.gain.setTargetAtTime(Bi(),T,2.2));let R=(Oe?.55:Tt||Ee?.62:1)*(b?(.35+.65*p(He+.005,.62,m))*(1-.72*p(.84,.97,m))*((Ke||Tt||Ee)&&jn?.5:1):Ke&&m>=q.ring[0]?.2+.12*p(q.linie,He,m):0);Math.abs(R-it)>.02&&(it=R,Nr());let U=Math.min(1,Math.abs(g)*9);xe.gain.setTargetAtTime(U*.16,T,.12),fe.frequency.setTargetAtTime(350+U*1500,T,.2),vr&&M3(f,m,g,b,T,U);{let G=m>=q.eng[0]&&m<q.zuend?Math.floor((m-q.eng[0])/(q.zuend-q.eng[0])*6):-1;G>Di&&G>=0&&g>0&&(Ct(wn[G],.03+.006*G,0,1.3),vr&&te(G%2?_n+7:_n,.1+.035*G)),Di=G}if(dt+=f,!vr&&dt>13&&(dt=0,ge=(ge+1)%Nn.length,Y.forEach((G,Q)=>G.os.forEach(re=>re.frequency.setTargetAtTime(Nn[ge][Q],T,1.3)))),pn-=f*(1+U*2)*(w?.35+.65*Br:1),pn<=0){pn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*st);let G=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Ke||Tt||Ee)&&m>=q.ring[0])&&!(w&&hs===2)&&!(w&&(Fr!=="aus"||Br<.3))&&Ct(nt[G]*(ge===1&&!vr?.943874:1),(b?.05:.035)*(1-.5*st)*(w?.6+.4*Br:1),0,3)}},ereignis(f,m){if(!ke||ve)return;let g=d.currentTime;if(vr&&cy(f,m,g),f==="bruch"){let b=d.createOscillator(),E=d.createGain();b.type="sine",b.frequency.setValueAtTime(96,g),b.frequency.exponentialRampToValueAtTime(30,g+1.5);let T=Ke||Ee?.36:as?M>=3?.42:.6:1;E.gain.setValueAtTime(.9*T,g),E.gain.exponentialRampToValueAtTime(1e-4,g+2),b.connect(E),E.connect(L),b.start(g),b.stop(g+2.1);let R=d.createBufferSource(),U=d.createBiquadFilter(),G=d.createGain();R.buffer=en(1.6,1.5),U.type="lowpass",U.frequency.setValueAtTime(8e3,g),U.frequency.exponentialRampToValueAtTime(160,g+1.4),G.gain.value=.4*T,R.connect(U),U.connect(G),G.connect(L),G.connect($),R.start(g),(zt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:zt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"||c==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Q,re)=>Ct(Q,(Ke?.07:.11)*(T<1?.7:1),.03+re*.07,4.5)),it=.5,Nr()}else if(f==="werk"&&!as){let b=d.createOscillator(),E=d.createGain();b.type="sine",b.frequency.setValueAtTime(110,g),b.frequency.exponentialRampToValueAtTime(41,g+1.2),E.gain.setValueAtTime(.55,g),E.gain.exponentialRampToValueAtTime(1e-4,g+1.6),b.connect(E),E.connect(L),b.start(g),b.stop(g+1.7);let T=d.createBufferSource(),R=d.createBiquadFilter(),U=d.createGain();T.buffer=en(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,g),R.frequency.exponentialRampToValueAtTime(5200,g+.5),U.gain.value=.16,T.connect(R),R.connect(U),U.connect(L),U.connect($),T.start(g),(c==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((G,Q)=>Ct(G,.1-Q*.012,.04+Q*.09,4.2))}else if(f==="ring"){zt==="w"?(Ct(1318.51,.075,0,3.6),Ct(2637.02,.03,.02,3),Ct(1760,.035,.09,3.2)):(Ct(1174.66,.075,0,3.6),Ct(2349.32,.04,.02,3),Ct(1760,.035,.09,3.2));let b=d.createBufferSource(),E=d.createBiquadFilter(),T=d.createGain();b.buffer=en(1.1,1.6),E.type="bandpass",E.Q.value=1.1,E.frequency.value=1500,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.04,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1),b.connect(E),E.connect(T),T.connect(L),T.connect($),b.start(g)}else if(f==="enger")Ct(zt==="w"?659.25:587.33,.03,.1,2);else if(f==="zuenden2"){let b=d.createOscillator(),E=d.createOscillator(),T=d.createGain();b.type="sine",E.type="sine",b.frequency.value=zt==="v"?98:zt==="w"?110:c==="z2"?73.42:65.41,E.frequency.value=b.frequency.value*2;let R=d.createGain();R.gain.value=.3,E.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.4,g+.02),T.gain.exponentialRampToValueAtTime(1e-4,g+1.4),b.connect(T),T.connect(L),T.connect($),b.start(g),E.start(g),b.stop(g+1.5),E.stop(g+1.5);let U=d.createBufferSource(),G=d.createBiquadFilter(),Q=d.createGain();U.buffer=en(.7,3),G.type="lowpass",G.frequency.value=1500,G.Q.value=.5,Q.gain.value=.13,U.connect(G),G.connect(Q),Q.connect(L),Q.connect($),U.start(g),(zt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((re,se)=>Ct(re[0],re[1],.02+se*.045,4.2))}else if(f==="muendung"&&!Oe&&!Tt&&!Ee&&!w){let b=nt[2+m%8];Ct(b,.05,0,3.4),Ct(b*1.5,.018,.06,2.6);let E=d.createOscillator(),T=d.createGain();E.type="sine",E.frequency.value=b/4,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.07,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1.6),E.connect(T),T.connect(L),E.start(g),E.stop(g+1.7)}else if(f==="zuenden")Ct(1174.66,.11,0,3.6),Ct(2349.32,.035,.015,2.2),Ct(1760,.045,.11,3.2);else if(f==="welle")Ct(nt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(f==="tipp")Ct(nt[4+m%9],.016,0,.8);else if(f==="funke")Ct(1174.66,.09,0,3),Ct(1760,.06,.12,3.4);else if(f==="feld")Ct(1174.66,.045,0,2.6),Ct(1760,.03,.12,2.8);else if(f==="bahn")Ct(nt[2+m%7],.04,0,2.2);else if(f==="idee")bn=y(m,0,1);else if(f==="wunsch"){let b=ri[Math.min(ri.length-1,Math.floor(bn*ri.length))];Li(b,.13),Ct(b*1.5,.04,.07,2.2)}},ducke(f){qe=f,d&&ke&&L.gain.setTargetAtTime(Bi(),d.currentTime,f?as?.7:.25:.8)},pegel(){if(!J)return 0;let f=new Float32Array(J.fftSize);J.getFloatTimeDomainData(f);let m=0;for(let g=0;g<f.length;g++)m+=f[g]*f[g];return Math.sqrt(m/f.length)},muendung(f,m){return w&&ke&&!ve&&d?ny(f,m,d.currentTime):null},sicht(f){if(!d)return;let m=d.currentTime;if(!f)L.gain.cancelScheduledValues(m),L.gain.setTargetAtTime(0,m,.06),oi(m),Zn(m),setTimeout(function(){document.hidden&&d.state==="running"&&d.suspend()},320);else if(ke&&!ve){let g=function(){let b=d.currentTime;Ie=0,L.gain.cancelScheduledValues(b),L.gain.setTargetAtTime(Bi(),b,.7)};d.state==="suspended"?d.resume().then(g,g):g()}},s2(){return w?{wach:+Br.toFixed(2),mod:hs,bau:+No.toFixed(2),spann:+Zg.toFixed(2),zu:ct,teil:Xe,nachWerk:jn,steh:+Du.toFixed(1),ruhTakte:gl,st:Fr,stAn:+ph.toFixed(2)}:null},zustand(){return d?d.state:"keiner"},rate(){return d?Math.round(d.sampleRate/1e3)+" kHz":"aus"},messer(){return J},leiser(){return st},stille(f){Math.abs(f-Ms)<.01||(Ms=f,d&&ke&&!qe&&L.gain.setTargetAtTime(Bi(),d.currentTime,.6))},stilleWert(){return Ms}}})(s);function Ys(c){let M=c.length,w=[];for(let d=0;d<M;d++){let L=c[Math.max(0,d-1)],W=c[Math.min(M-1,d+1)],$=(W[1]-L[1])/(W[0]-L[0]);if(d>0&&d<M-1){let J=(c[d][1]-L[1])/(c[d][0]-L[0]),Y=(W[1]-c[d][1])/(W[0]-c[d][0]);$=J*Y<=0?0:Math.sign(J)*Math.min(Math.abs($),3*Math.abs(J),3*Math.abs(Y))}w.push($)}return function(d){let L=0;for(;L<M-2&&d>c[L+1][0];)L++;let W=c[L],$=c[L+1],J=$[0]-W[0],Y=y((d-W[0])/J,0,1),xe=Y*Y,fe=xe*Y;return(2*fe-3*xe+1)*W[1]+(fe-2*xe+Y)*J*w[L]+(-2*fe+3*xe)*$[1]+(fe-xe)*J*w[L+1]}}let Ux=1.35,z1=.25,Gd=[5,5],Wd=null,uu=null,F1=null,U1=null,B1=null,N1=null,k1=null,O1=null,H1=null,ic=45,Bx=112;function Nx(){let c=Ze.aspect,M=Math.tan(ic*Math.PI/360),w=c<.8;Gd=En.map(it=>Math.max(it.b/((w?.94:.7)*2*M*c),it.h/(.62*2*M)));let[d,L]=En,W=Gd,$=Qe,J=O,Y=q,xe=w?1.25:1;uu=Ys([[0,Ne],[Y.auftakt,Ne+.1],[Y.ideen[0],me],[.106,me+(De-me)*.205],[.13,me+(De-me)*.494],[.152,me+(De-me)*.759],[Y.ideen[1],De],[Y.zuend,Ye],[Y.schuss,Ye+Fe],[Y.loesungen,Ye+Fe+.55],[Y.linie,Nt(Et-1)+.35],[.32,-2.3],[.347,-1.15],[Y.eintritt,Sn-.05],[Y.bruch,0],[.378,3.4],[.392,5.2],[Y.faecher,7.6],[Y.lenken[0],cn],[Y.lenken[1],H],[Y.bahnen,H+2.2],[.62,d.oben_s-2.8],[Y.werk1[0],d.oben_s],[Y.werk1[1],d.unten_s+.4],[Y.werk1[2],d.unten_s+1.3],[Y.andere,d.unten_s+4.8],[.762,L.oben_s-3.85],[Y.werk2[0],L.oben_s],[Y.werk2[1],L.unten_s+.4],[Y.werk2[2],L.unten_s+1.3],[.875,L.unten_s+5],[.915,J-2.5],[Y.schluss,J],[.945,J+1.5],[1,J+3]]);let fe=w?.74:1,ve=[[0,.05,4.4],[Y.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[Y.ideen[1],.03,6.4],[.1815,-.02,5.95],[Y.zuend,-.06,5],[Y.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(it=>[it[0],uu(it[0])-it[1]*2*it[2]*fe*M,it[2]*fe]),ke=it=>[it,uu(it)-Ux];Wd=Ys(ve.map(it=>[it[0],it[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ke(.408),ke(Y.faecher),ke(Y.lenken[0]),ke(Y.lenken[1]),ke(Y.bahnen),ke(.62),[.638,d.s-2.9],[Y.werk1[1],d.s-.12],[Y.werk1[2],d.s+.45],ke(Y.andere),ke(.762),[.779,L.s-3],[Y.werk2[1],L.s-.12],[Y.werk2[2],L.s+.45],ke(.875),[.915,J-3.2],[.935,J-.1],[1,J]]));let qe=w?(6*on+1.6)/(2*M*c):Math.max(y(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*c)),st=6.2;Bx=w?0:112,F1=Ys(ve.map(it=>[it[1],it[2]]).concat([[-3.3,6.3*fe],[-1.6,(w?5.3:6)*xe],[-.4,(w?5.35:5.45)*xe],[1.5,5.6*xe],[4.2,qe*.94],[6.5,qe],[d.s-6.2,qe],[d.s-1.6,W[0]],[d.s+.8,W[0]],[d.s+5.5,qe],[L.s-6.5,qe],[L.s-1.6,W[1]],[L.s+.8,W[1]]].concat(at?[[L.s+5.5,qe],[$-14,qe]]:[]).concat([[$-2,st],[$,st]]))),U1=Ys([[Ne-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[$,0]]),B1=Ys([[Ne-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[d.s-5.5,.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[$-6,.5],[$-1,0],[$,0]]),N1=Ys([[Ne-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[d.s-5.5,1.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[$-6,1.5],[$-1,0],[$,0]]),oh=Ug(),k1=Ys([[Ne-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Jt],[$,Jt]]),O1=Ys([[Ne-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Jt],[$,Jt]]),H1=Ys([[Ne-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[d.s-4,.42],[d.s-1.2,.24],[d.s+.8,.24],[d.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[$-3,.4],[$-.5,.17],[$,.17]]),z1=.04*2*4.5*fe*M*c,Re.uRadK.value=w?.85:1,iu(w),Qx()}let Dr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let M=c.hasAttribute("data-lw-st3"),w=c.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),d=L=>M?Ce+L*Je:Ft(L);return{el:c,von:d(+w[0]),bis:d(+w[1]),vonP:+w[0],d3:M,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(L=>({el:L,ab:d(+L.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),V1=Dr.find(c=>c.ort==="anfrage"),G0=V1?V1.vonP:.935;function G1(c){let M=Dr.length?Dr[0].ort:"";return Dr.forEach(w=>{w.ort&&c>=w.von-.004&&(M=w.ort)}),M}u&&Dr.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let W1=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),ol=e.querySelector(".lw-weg"),ll=0;function q1(){return ll||(ll=Math.max(1,(ol?ol.offsetHeight:i.scrollHeight)-innerHeight)),ll}window.addEventListener("resize",function(){ll=0}),window.addEventListener("load",function(){ll=0});let hu=1,kx=0;function Ox(){if(hu>Dr.length||kx++%3)return;let c=hu>1?Dr[hu-1]:null,M=Dr[hu]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",u&&(c.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),hu++}let X1=-9,Z1=-9,$1=0;function Hx(c,M){let w=innerHeight;Math.abs(c-X1)<1e-6&&Math.abs(M-Z1)<.004&&w===$1||(X1=c,Z1=M,$1=w,Dr.forEach((d,L)=>{let W=d.dv||(d.dv=1/Qd(Ht(d.von))),$=d.db||(d.db=1/Qd(Ht(d.bis))),J=d.von<=0?1:p(d.von-.004*W,d.von+.012*W,c),Y=d.bis>=We-1e-6?1:1-p(d.bis-.012*$,d.bis+.004*$,c),xe=Math.min(J,Y);if(xe<=0&&d.sicht===0&&!(d.bleibt&&c>d.bis&&c<d.bis+.06))return;let fe=xe;if(d.bleibt){let ke=1-p(d.bis+.03*$,d.bis+.044*$,c),qe=Math.min(J,ke);fe=Math.max(xe,qe);let st=fe>.001?xe/fe:0;d.el.style.setProperty("--lw-rest",st.toFixed(3)),d.el.style.setProperty("--lw-glanz",y((qe-xe)*1.4,0,1).toFixed(3))}if(d.sicht=fe,d.el.style.opacity=fe.toFixed(3),u){let ke=fe>.001;ke!==d.daV&&(d.daV=ke,d.el.style.visibility=ke?"":"hidden")}let ve=L===0?-p(0,q.auftakt*1.12,c)*.12*w:(Y-J)*.07*w+((d.von+d.bis)/2-c)*60;d.el.style.transform="translate3d("+(d.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ve.toFixed(1)+"px,0)",d.el.classList.toggle("lw-da",xe>.6),d.spaet.forEach(ke=>{ke.el.style.opacity=(p(ke.ab,ke.ab+.014/Qd(Ht(ke.ab)),c)*(d.bleibt&&fe>.001?xe/fe:1)).toFixed(3)})}),W1.forEach(d=>{let L=In(d.getAttribute("data-lw-sprung"));d.setAttribute("aria-current",Math.abs(c-L)<.06?"true":"false")}))}function W0(c,M){window.scrollTo({top:ng(c)*q1(),behavior:M?"auto":"smooth"})}Dr.forEach((c,M)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||W0(M===0?0:(c.von+c.bis)/2,!0)})}),W1.forEach(c=>{c.addEventListener("click",function(){W0(In(c.getAttribute("data-lw-sprung")))})});let K1=document.querySelector("#menue [data-kontakt]");K1&&K1.addEventListener("click",function(c){c.preventDefault(),W0(We)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let M=G1(Math.max(0,zr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(M="linie"),c.href=c.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let fu=e.querySelector(".lw-weiter"),qd=fu?fu.querySelector("span"):null,Xd=performance.now(),Zd=!1,$d=0,SE=e.querySelector(".lw-start"),ma=null;function ka(){let c=gn.laeuft();i.classList.toggle("lw-ton-an",c),ma&&(ma.setAttribute("aria-pressed",c?"true":"false"),ma.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),ma.title=c?"Musik aus":"Musik an")}function q0(){i.classList.add("lw-gewaehlt"),$d=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(ma=document.createElement("button"),ma.type="button",ma.className="rund lw-ton",ma.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(ma,c.firstChild),ma.addEventListener("click",function(){gn.laeuft()||gn.aus()?gn.schalte():gn.start(),ka(),q0()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){gn.aus()?gn.schalte():gn.start(),ka(),q0(),gn.ereignis("funke"),Re.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){gn.aus()||gn.schalte(),ka(),q0()});let d=J=>!!(J&&J.target&&J.target.closest&&J.target.closest(".lw-ton")),L="";try{L=sessionStorage.getItem("lw-ton")||""}catch{}if(L&&i.classList.add("lw-gewaehlt"),L==="an"){gn.start();let J=function(Y){d(Y)||(gn.start(),ka(),window.removeEventListener("pointerdown",J,!0),window.removeEventListener("keydown",J,!0))};window.addEventListener("pointerdown",J,!0),window.addEventListener("keydown",J,!0)}let W=["pointerdown","pointerup","touchend","keydown","click"],$=function(J){if(d(J)||gn.aus())return;let Y=gn.laeuft();gn.start(),ka(),!Y&&gn.laeuft()&&q0(),gn.zustand()==="running"&&W.forEach(xe=>window.removeEventListener(xe,$,!0))};W.forEach(J=>window.addEventListener(J,$,!0)),ka()})();let Kd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Qi=e.querySelector(".lw-live"),Yd=Qi?Qi.querySelector("iframe"):null,Vx=Qi?Qi.querySelector("[data-lw-live-name]"):null,Gx=Qi?Qi.querySelector("[data-lw-live-neu]"):null,_s=!1;function Y1(c){let M=En[c],w=Kd[c];if(!Qi||_s)return;let d=w.getBoundingClientRect();Qi.style.setProperty("--x",d.left+"px"),Qi.style.setProperty("--y",d.top+"px"),Qi.style.setProperty("--w",d.width+"px"),Qi.style.setProperty("--h",d.height+"px"),Vx.textContent=M.name,Gx.href=M.url.split("?")[0],Yd.title="Website "+M.name,Yd.src=M.url,Qi.hidden=!1,Qi.offsetWidth,Qi.classList.add("lw-auf"),i.classList.add("lw-fest"),_s=!0,gn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=Qi.querySelector("[data-lw-live-zu]");L&&L.focus()}function X0(c){if(_s){if(_s=!1,Qi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),gn.ducke(!1),setTimeout(function(){_s||(Qi.hidden=!0,Yd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Mp.getDelta(),$d=performance.now()+7e3}}if(Kd.forEach((c,M)=>{c.addEventListener("click",function(){gn.start(),ka(),Y1(M)})}),Qi){let c=Qi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){X0(!1)})}window.addEventListener("popstate",function(){X0(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&_s&&X0(!1)});let To=e.querySelector("form"),rc=0,Wx=0;function qx(){if(!To)return;let c=w=>{let d=To.querySelector('[name="'+w+'"]');return d&&d.value.trim()?1:0},M=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");M>rc&&gn.ereignis("feld"),rc=M,To.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}To&&(To.addEventListener("input",function(){Re.uPuls.value=Math.min(1,Re.uPuls.value+.5),gn.ereignis("tipp",Wx++),qx()}),To.addEventListener("focusin",function(){Re.uPuls.value=Math.max(Re.uPuls.value,.6),gn.start(),ka()}));let Jd=!1,Ao=0,zr=0,Z0=0,du=0,Jn=-1,pu=0,Ki=0,Ro=0,Co=0,ga=0,Oa=0,Po=!1,Fs=null,J1=0,cl=0,Lo=0,mu=0;window.addEventListener("wheel",function(c){!_s&&c.deltaX&&(Lo=y(Lo+c.deltaX*.0018,-1,1)),!_s&&Jn>.985&&c.deltaY&&(va=y(va+c.deltaY*.0011,0,1))},{passive:!0});let va=0,$0=null;window.addEventListener("touchstart",function(c){$0=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if($0===null||!c.touches[0]||Jn<.985)return;let M=c.touches[0].clientY;va=y(va+($0-M)*.0025,0,1),$0=M},{passive:!0}),document.addEventListener("keydown",function(c){Jn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?va=y(va+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(va=y(va-.15,0,1)))}),document.addEventListener("keydown",function(c){_s||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Lo=y(Lo-.55,-1,1):c.key==="ArrowRight"&&(Lo=y(Lo+.55,-1,1)))});let j1=1960,Q1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Xx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],eg=c=>M=>{let w=0;for(;w<c.length-2&&M>c[w+1][0];)w++;let d=c[w],L=c[w+1];return d[1]+(L[1]-d[1])*p(d[0],L[0],M)},K0=ut?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],jd=eg((c=>{if(!K0)return c;let M=c.findIndex(w=>w[0]>=K0[0][0]);return c.slice(0,M).concat(K0,c.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(u?Xx:Q1)),xa={r:j1/1400},Ha=4e3,ya=new Float64Array(Ha+1);{let c=1/Ha,M=L=>{let W=0,$=L(0);for(let J=1;J<=Ha;J++){let Y=L(J*c);W+=($+Y)*c/2,$=Y}return W};xa.f=1+(xa.r-1)/M(eg(Q1));let w=0,d=jd(0);for(let L=1;L<=Ha;L++){let W=jd(L*c);w+=(d+W)*c/2,d=W,ya[L]=w}if(u||K0||Je){xa.r=1+(xa.f-1)*w;let L=(xa.r+Je)*1400-j1;if(ol&&L>.5){let W=document.createElement("div");W.style.height=L.toFixed(1)+"vh",ol.appendChild(W),ll=0}}for(let L=0;L<=Ha;L++)ya[L]=L*c+(xa.f-1)*ya[L]}function Qd(c){return 1+(xa.f-1)*jd(c)}function ep(c){let M=y(c,0,1)*Ha,w=Math.min(Ha-1,Math.floor(M));return ya[w]+(ya[w+1]-ya[w])*(M-w)}function tg(c){c=y(c,0,xa.r);let M=0,w=Ha;for(;w-M>1;){let d=M+w>>1;ya[d]<=c?M=d:w=d}return y((M+(c-ya[M])/Math.max(1e-12,ya[w]-ya[M]))/Ha,0,1)}let Zx=.87,gu=xa.r+Je,vu=de?ep(Zx):0;if(de&&ol){let c=document.createElement("div");c.style.height=(100+(gu*1400-100)*(gu-vu)/gu).toFixed(1)+"vh",ol.textContent="",ol.appendChild(c),ll=0,i.classList.add("lw-gewaehlt")}function ng(c){return c=y(c,0,We),y((ep(Ht(c))+(c>Ce?Math.min(c-Ce,Je):0)-vu)/(gu-vu),0,1)}function $x(c){let M=vu+y(c,0,1)*(gu-vu),w=ep(Ce);return M<=w?tg(M):M<=w+Je?Ce+(M-w):tg(M-Je)+Je}function ig(c){return ng(Ft(c))}function Y0(){Ao=Fs!==null?Fs:$x(y((window.scrollY||i.scrollTop)/q1(),0,1)),du=Ht(Ao)}window.addEventListener("scroll",function(){Y0(),Xd=performance.now(),(window.scrollY||0)>30&&(Zd=!0,du>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let M=778.4,w=Math.log(.78)/Math.log(.9),d="",L=-1,W=-1,$=0,J=0,Y=0,xe=[],fe=0,ve=null,ke=null,qe=0,st=function(){return Math.max(0,i.scrollHeight-innerHeight)},it=function(){fe&&(cancelAnimationFrame(fe),fe=0)},ge=function(Oe){for(let Ke=Oe;Ke&&Ke.nodeType===1;Ke=Ke.parentElement){let Tt=getComputedStyle(Ke).touchAction;if(Tt==="none"||Tt==="pan-x"||Tt==="pinch-zoom")return!1}return!0},dt=function(Oe){for(let Ke=Oe;Ke&&Ke!==document.body&&Ke!==i&&Ke.nodeType===1;Ke=Ke.parentElement)if(Ke.scrollHeight>Ke.clientHeight+2&&/auto|scroll/.test(getComputedStyle(Ke).overflowY))return Ke;return null},pn=function(Oe){if(ve){let pt=ve.scrollTop;if(ve.scrollTop=pt+Oe,Oe-=ve.scrollTop-pt,Math.abs(Oe)<.5)return!0}let Ke=y(qe+Oe,0,st()),Tt=Math.abs(Ke-qe)>.01;return qe=Ke,window.scrollTo(0,qe),Tt};window.addEventListener("pointerdown",function(Oe){Oe.pointerType==="touch"&&(W=Oe.pointerId)},!0),window.addEventListener("touchstart",function(Oe){if(it(),Oe.touches.length>1){d="viel";return}let Ke=Oe.touches[0];L=Ke.identifier,$=Ke.clientX,J=Y=Ke.clientY,xe=[[Oe.timeStamp,Ke.clientY]],ke=Oe.target,qe=window.scrollY||i.scrollTop||0,d=/^(TEXTAREA|INPUT|SELECT)$/.test(ke.tagName)&&document.activeElement===ke||!ge(ke)?"fremd":"offen",ve=dt(ke)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(Oe){if(d==="viel"){Oe.cancelable&&Oe.preventDefault();return}if(d==="fremd"||d==="")return;if(!Oe.cancelable){d="";return}let Ke=null;for(let pt=0;pt<Oe.touches.length;pt++)Oe.touches[pt].identifier===L&&(Ke=Oe.touches[pt]);if(!Ke)return;if(Oe.preventDefault(),d==="offen"){let pt=Math.abs(Ke.clientX-$),Ee=Math.abs(Ke.clientY-J);if(pt<4&&Ee<4)return;if(Ee>=pt){d="mein",Y=J;try{ke.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:W,pointerType:"touch",isPrimary:!0}))}catch{}}else{d="quer";return}}if(d!=="mein")return;let Tt=Oe.timeStamp;for(pn(Y-Ke.clientY),Y=Ke.clientY,xe.push([Tt,Ke.clientY]);xe.length>2&&Tt-xe[0][0]>110;)xe.shift()},{passive:!1,capture:!0});let Ut=function(Oe){if(Oe.touches.length){if(d==="viel")return;d="";return}let Ke=d;if(d="",Ke!=="mein"||xe.length<2)return;let Tt=xe[0],pt=xe[xe.length-1],Ee=pt[0]-Tt[0];if(Ee<8||Oe.timeStamp-pt[0]>90)return;let un=y((Tt[1]-pt[1])/Ee*1e3,-8e3,8e3);if(Math.abs(un)<60)return;let zt=Math.log(.35*Math.abs(un)/M),Nn=1e3*Math.exp(zt/(w-1)),nt=M*Math.exp(w/(w-1)*zt)*Math.sign(un),wn=performance.now(),_n=0,ri=function(){let Tn=Math.min(1,(performance.now()-wn)/Nn),bn=nt*(1-Math.pow(1-Tn,w)),_i=pn(bn-_n);_n=bn,fe=Tn<1&&_i?requestAnimationFrame(ri):0};fe=requestAnimationFrame(ri)};window.addEventListener("touchend",Ut,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){d=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(Oe){Oe.preventDefault()},{passive:!1})})();let Va=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let M=c.clientX/innerWidth*2-1,w=c.clientY/innerHeight*2-1;if(J1+=Math.hypot(M-Ro,w-Co),Ro=M,Co=w,Po=!0,Jd=c.pointerType==="mouse",Va&&c.pointerType==="mouse"){Va.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Va.classList.add("lw-an");let d=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Va.classList.toggle("lw-tauchen",!!(d&&d.hasAttribute("data-lw-tauch"))),Va.classList.toggle("lw-klick",!!(d&&!d.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Po=!1,Va&&Va.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Po=!1)});let J0=new d0,wE=S(),Js=S(),rg=new Bs,sc=S();function Kx(c,M,w){return J0.setFromCamera({x:c,y:-M},Ze),Ze.getWorldDirection(Js),rg.setFromNormalAndCoplanarPoint(Js,sc),J0.ray.intersectPlane(rg,w)}window.addEventListener("pointerdown",function(c){if(_s)return;let M=c.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Kx(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,S());w&&(Re.uWelle1.value.set(w.x,w.y,w.z,Re.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!gn.aus()&&(gn.start(),ka()),gn.ereignis("welle"))});let sg=e.querySelector(".lw-buehne"),rs={w:0,h:0,pr:0,sch:0};function tp(){let c=sg.clientWidth||innerWidth,M=sg.clientHeight||innerHeight,w=c/M,d=Ve.getPixelRatio(),L=M;u&&rs.w===c&&rs.pr===d&&rs.sch===vn&&Math.abs(M-rs.h)<rs.h*.22&&(L=rs.h),(rs.w!==c||rs.h!==L||rs.pr!==d||rs.sch!==vn)&&(rs.w=c,rs.h=L,rs.pr=d,rs.sch=vn,Ve.setSize(c,L,!1),Xr.setPixelRatio(d),Xr.setSize(c,L),Bd.setSize(Math.max(2,Math.round(c*d*ie)),Math.max(2,Math.round(L*d*ie)))),sl.uniforms.uAufl.value.set(c*d,L*d),Ze.aspect=w,ic=w>=1.25?45:y(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Ze.fov=ic,Ze.updateProjectionMatrix();let W=L*d;Re.uSeit.value=w,Re.uTanH.value=Math.tan(ic*Math.PI/360),Re.uBildPx.value=W,Re.leereGroesse.value=W*.012,Re.staubGroesse.value=W*.014,Re.ideenGroesse.value=W*.028,Re.flussGroesse.value=W*.01,Nx(),Jn=-1,ac.forEach($=>{$.breit=0}),typeof fc<"u"&&fc&&fc.groesse&&fc.groesse(w)}let ag=e.querySelector(".lw-schilder"),ac=[],xu=S();function yu(c,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=c,ag&&ag.appendChild(w);let d={el:w,ort:S(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,W,$){let J=y(L||0,0,1),Y=1;if(d.k=1,J>.004){xu.copy(d.ort).applyMatrix4(Ze.matrixWorldInverse);let xe=-xu.z;if(xe<.3)J=0;else{J*=p(d.nah*.5,d.nah,xe)*(1-p(d.fern*.7,d.fern,xe)),Y=d.fest?1:y(5.5/xe,d.kMin||.55,d.kMax||1.3),d.zug&&(Y*=1-.3*d.zug),d.k=Y,xu.applyMatrix4(Ze.projectionMatrix),d.breit||(d.breit=Math.max(w.offsetWidth,d.platz?d.platz.offsetWidth:0)||1);let fe=d.breit*Y/2;d.x=d.randX?d.randX>0?innerWidth-16-fe:16+fe:y((xu.x*.5+.5)*innerWidth+(W||0)+d.seite*(fe+d.luft),fe+10,innerWidth-fe-10),d.y=(-xu.y*.5+.5)*innerHeight+($||0)+d.hoch,J*=p(u?112:64,u?150:104,d.y)}}if(J<=.004){d.da&&(d.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}d.da||(d.da=!0,w.style.visibility="visible"),w.style.opacity=J.toFixed(3),w.style.transform="translate3d("+d.x.toFixed(1)+"px,"+d.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+Y.toFixed(3)+")"}};return ac.push(d),d}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){ac.forEach(c=>{c.breit=0})});let j0=e.querySelector(".lw-satzpunkt"),oc=Dr.length?Dr[0].el:null,Wi=S(),_u=S(),TE=S(),mr=S(),ul=0,AE=0,RE=0,CE=0,Yx=-1,hl=0,PE=0,og=0,lg=0,cg=0,Io=S(),ug=S(),LE=S(),ss=S(),hg=S(),lc=new Ui,fg=new Ui;function IE(c,M){if(ul<.3)return-1;let w=-1,d=u?38:26;for(let L=0;L<ji;L++){let W=Bt[L];if(W.sx<-900)continue;let $=Math.hypot(W.sx-c,W.sy-M);$<d&&(d=$,w=L)}return w}let Jx=null,DE=6,Q0=-9,np=.5,ip=2.2,eh=-1,dg=0,rp=!1,pg=0,mg=0,zE=null,cc=-9,sp=-99,ap=0,gg=.8,jx=.02,vg=.095,gr=0,js=0,fl=0,th=xi,dl=null,_a=-99,op=-99,Do=null,lp=0,xg=new Ui,yg=new Ui,cp=S(),_g=new Ui,bu=0,uc=0,up=-9,bg=!1,Mu=S(0,-Ye,0),Su=0,Eu=0;function Mg(c,M){let w=p(Ne+.05,Ne+.7,c)*(1-p(me+.9,De-.45,c));return M.set(Math.sin((c-Ne)*1.9)*z1*w,-c,0)}function FE(c,M,w){J0.setFromCamera({x:c/innerWidth*2-1,y:-(M/innerHeight*2-1)},Ze);let d=J0.ray;return Math.abs(d.direction.z)<1e-5?null:w.copy(d.direction).multiplyScalar(-d.origin.z/d.direction.z).add(d.origin)}function Qx(){Bt.forEach(function(c){Mg(me+(De-me)*c.g,c.heim).add(c.ab)})}let wu=yu(et.funke,u?"lw-marke lw-mittig":"lw-marke");u?wu.hoch=30:(wu.seite=1,wu.luft=20),wu.wo=function(){return wu.ort.copy(Wi),p(q.funke[0]+.001,q.funke[0]+.012,Jn)*(1-p(q.funke[1]-.01,q.funke[1]+.001,Jn))};function nh(c,M){let w=yu(c,"lw-wunsch");return w.kMin=.98,u?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let Sg=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',e3=et.fest.slice(),ih=[];function t3(){let c=e3.shift();if(!c){let M=et.versteckt.filter(w=>ih.indexOf(w)<0);c=M[Math.floor(Math.random()*M.length)]||et.versteckt[0]}return ih.push(c),ih.length>10&&ih.shift(),c}let n3=[];for(let c=0;c<6;c++){let M=nh("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=Bt[M.pt];M.ort.copy(w.ort);let d=w.sx>=innerWidth/2;return d!==M.rechts&&(M.rechts=d,M.seite=d?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",d),M.el.classList.toggle("lw-nach-links",!d))),M.a},n3.push(M)}let ar=Bt.map((c,M)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,M)),hp=(function(){let c=et.versteckt.slice();for(let M=c.length-1;M>0;M--){let w=Math.floor(k()*(M+1)),d=c[M];c[M]=c[w],c[w]=d}return et.fest.concat(c).map(function(M){let w=nh(Sg(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let d=null;return w.wo=function(){let L=w.id;return!L||L.lbl<.004?(d=null,w.zug=0,0):(w.ort.copy(L.ort),d===null&&(d=L.sx>=Zr||L.sx<-900,w.seite=u?0:d?1:-1,w.breit=0,u||(w.el.classList.toggle("lw-nach-rechts",d),w.el.classList.toggle("lw-nach-links",!d)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(L.schieb||0),w.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*p(bs-8,bs-34,L.sy+w.hoch+12))},w})})(),rh=()=>hp.find(c=>!c.id)||hp.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||hp.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,M)=>(c.id.seit||0)-(M.id.seit||0))[0];function i3(c){if(c.schild)return!0;let M=rh();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=c,c.schild=M,c.spruch=M.text,!0):!1}Bt.forEach(function(c){if(!c.text)return;let M=nh(c.text,c.ab.x>0);if(!c.versteckt){M.wo=function(){return M.ort.copy(c.ort),c.sicht};return}M.el.classList.add("lw-versteckt");let w=null,d=!1;M.wo=function(){if(c.sicht<.004)return d=!1,0;d||(d=!0,M.el.innerHTML=Sg(t3()),M.breit=0),M.ort.copy(c.ort);let L=c.sx>=innerWidth/2;return L!==w&&(w=L,M.seite=L?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),c.sicht}});let Zr=0,Ga=0,fp=Dr.find(c=>c.ort==="ideen")||null,Eg=fp?fp.el.querySelector("h2"):null,bs=600,r3=["funke","linie","loesungen"].map(c=>Dr.find(M=>M.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function s3(){let c=Eg?Eg.getBoundingClientRect().top-(fp.sicht<.5?innerHeight*.075:0):innerHeight*.74;r3.forEach(M=>{M.s.sicht>.03&&(c=Math.min(c,M.h2.getBoundingClientRect().top))}),bs=c}function dp(c,M){let w=innerWidth,d=innerHeight;if(c.sx<-900)return!1;let L=c.schild||rh(),W=(L&&(L.breit||L.el.offsetWidth)||230)*y(5.5/Math.max(.5,Re.uFokus.value-c.nah),.98,1.3);if(u)return(M?c.vz<.3||c.nah<.35||c.sy<172||c.sy>bs-60:c.vz<.1||c.sy<120||c.sy>bs-26)?!1:!(Math.abs(c.sy-19-Ga)<32&&Math.abs(y(c.sx,W/2+10,w-W/2-10)-Zr)<W/2+22);if(M){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(d*.69,bs-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>bs-30||c.sx<8||c.sx>w-8)return!1;let $=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Zr;if(($?w-c.sx:c.sx)<13+W+(M?18:0))return!1;let J=$?c.sx:c.sx-13-W,Y=$?c.sx+13+W:c.sx;return!(Math.abs(c.sy-Ga)<34&&Zr>J-26&&Zr<Y+26)}function a3(c){let M=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(u)return c.sy>=110&&c.sy<=bs-26&&c.sx>20&&c.sx<M-20;if(c.sy<80||c.sy>bs-30||c.sx<8||c.sx>M-8)return!1;let w=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?M-c.sx:c.sx)>=13+w*.9}let wg=new Ui,pp=S(),Tg=S(),Tu=S();function o3(c){let M=hl;if(M<.05)return 1.5;Tg.set(ss.x/M,ss.y/M,0),pp.copy(c.weit).applyQuaternion(lc);let w=innerHeight/(2*Math.tan(Ze.fov*Math.PI/360)),d=Re.uFokus.value,L=Math.max(.01,pp.length()),W=0;for(let $=1;$<=6;$++){let J=$*.25;wg.setFromAxisAngle(Tg,M*J),Tu.copy(pp).applyQuaternion(wg);let Y=w/Math.max(1,d-Tu.z),xe=Zr+Tu.x*Y,fe=Ga-Tu.y*Y;if(Tu.z/L<.06||fe<96||fe>bs-36||xe<40||xe>innerWidth-40)break;W=J}return W}function l3(c){let M=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>bs-56)return!1;if(u)return!0;let w=c.schild||rh(),d=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,L=c.sx>=Zr;if((L?M-c.sx:c.sx)<13+d+10)return!1;let W=L?c.sx:c.sx-13-d,$=L?c.sx+13+d:c.sx;return!(Math.abs(c.sy-Ga)<34&&Zr>W-26&&Zr<$+26)}function c3(c){let M=c.schild||rh(),w=(M&&M.breit||230)*1.1,d=c.sx>=Zr,L=u?y(c.sx,w/2+10,innerWidth-w/2-10)-w/2:d?c.sx:c.sx-15-w,W=L+w+(u?0:15),$=c.sy+(u?-19:0);for(let J=0;J<ar.length;J++){let Y=Bt[ar[J]];if(Y===c||!(Y.zeigen&&Y.t===0||Y.lbl>.02)||Y.sx<-900)continue;if(Math.abs(Y.sy-c.sy)<26&&Math.abs(Y.sx-c.sx)<70)return!1;let xe=Y.schild;if(!xe)continue;let fe=(xe.breit||230)*(xe.k||1)/2,ve=xe.da?xe.x:Y.sx+(xe.seite||0)*(fe+13),ke=xe.da?xe.y:Y.sy;if(Math.abs(ke-$)<42&&L<ve+fe+16&&W>ve-fe-16)return!1}return!0}function Ag(c){let M=c.schild;if(!M||c.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,d=(M.seite||0)*(w+(M.luft||13));for(let L=0;L<ar.length;L++){let W=Bt[ar[L]];if(W===c||!(W.lbl>.03)||!W.schild||!W.schild.da)continue;let $=W.schild,J=$.breit*($.k||1)/2;for(let Y=1;Y<=5;Y++){let xe=Y/6,fe=c.sx+(Zr-c.sx)*xe+d,ve=c.sy+(Ga-c.sy)*xe+(M.hoch||0);if(Math.abs(fe-$.x)<w+J+10&&Math.abs(ve-$.y)<30)return 0}}return 1}sr.forEach(function(c,M){let w=nh(c.text,c.seite>0),d=Nt(M),L=M===0,W=M===Et-1;w.el.classList.add("lw-antwort","lw-zufluss"),c.schild=w,u?(w.randX=c.seite,w.hoch=-34,w.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let $=Re.uFront.value,J=$-d;return!(Jn>q.zuend)||J<-wt-Rt||J>1.6?0:(w.ort.copy(c.p[0]),u?(L?p(-wt+.05,-wt+.3,J):p(-Rt-.02,-Rt+.08,J))*(1-(W?p(.25,.5,J):p(-.08,.02,J))):p(-wt,-wt+.28,J)*(1-p(.9,1.3,J)))}});let u3=1.9,Rg=.14,h3=.96,f3=2.2,Cg=.995,mp=c=>Cg-vg-c*jx,Pg=-9,Lg=0;function d3(c,M,w){let d=Math.tan(Ze.fov*Math.PI/360),L=y(w,Ne,Sn);Mg(L,_u),Ze.getWorldDirection(Js);let W=2*Math.max(.5,mr.copy(_u).sub(Ze.position).dot(Js))*d/innerHeight,$=1-p(me+.9,De-.45,L);_u.x+=ga*20*W*$*cl,_u.y-=Oa*12*W*$*cl,Wi.copy(_u),qi.copy(Wi).project(Ze),Zr=(qi.x*.5+.5)*innerWidth,Ga=(-qi.y*.5+.5)*innerHeight;let J=Mo.material.uniforms,Y=1,xe=0,fe=2.4,ve=M*.045/q.auftakt,ke=Math.exp(-Math.pow((ve-.036)/.0055,2));mg<.034&&ve>=.034&&ve<.05&&Ki>0&&(gn.ereignis("zuenden"),Q0=tn,np=tn*7.31%1),mg=ve,ve<.05?(Y=p(.031,.037,ve),xe=0,fe=2.4,j0&&(j0.style.opacity=(1-p(.016,.025,ve)).toFixed(3)),oc&&(oc.style.setProperty("--lw-weg",p(.004,.026,ve).toFixed(3)),oc.style.setProperty("--lw-fort",p(.002,.012,ve).toFixed(3))),rp=!1):rp||(rp=!0,j0&&(j0.style.opacity="0"),oc&&(oc.style.setProperty("--lw-weg","1"),oc.style.setProperty("--lw-fort","1")));let qe=(w-me)/(De-me),st=Se(M),it=st>0&&M<_e;ap=qe;let ge=!it&&M>=_e?ji:0,dt=0,pn=0,Ut=0,Oe=!1;{let en=y((M-q.ring[0])/(q.ring[1]-q.ring[0]),0,1);fl=1-(1-en)*(1-en)*(1-en)}{let en=y((M-q.eng[0])/(q.zuend-q.eng[0]),0,1);gr=en*en*(.55+.45*en)}if(js=p(q.zuend-.003,q.zuend+.0015,M),th=(dr+(xi-dr)*Math.pow(1-gr,1.25))*(.1+.9*fl),it){let en=Re.uZug.value*.18/(De-me),ki=p(.03,.4,Math.abs(Re.uZug.value)),Ct=p(.3,1,st)*(1-p(_e-.0035,_e-4e-4,M));ul=p(is[0],is[1],qe)*(1-p(is[2],is[3],qe));{let Xt=Po?Ro-og:0,ze=Po?Co-lg:0;og=Ro,lg=Co;let yt=Math.abs(Xt)<.4&&Math.abs(ze)<.4?1:0,Ei=1-Math.exp(-c*5),fi=Math.max(c,.008),N=1-Math.exp(-c*9);Su+=(Ro-Su)*N,Eu+=(Co-Eu)*N;let Xe=Math.max(Math.abs(Su),Math.abs(Eu)),ct=Math.hypot(Su,Eu)||1,Wn=u3*Math.pow(y((Xe-Rg)/(h3-Rg),0,1),f3)*cl*(Jd?1:0),Mn=(-(Xt/fi)*1.35*yt-Su/ct*Wn-mu*1+(u?.3:.03))*Ct,Yi=(-(ze/fi)*1.35*yt-Eu/ct*Wn-y(Ki*22,-.5,.5)*Ct*(1-p(.45,.62,qe)))*Ct;ss.x+=(Yi-ss.x)*Ei,ss.y+=(Mn-ss.y)*Ei;{let zn=Math.hypot(ss.x,ss.y);zn>3.4&&ss.multiplyScalar(3.4/zn)}let rn=Math.hypot(ss.x,ss.y);rn>1e-5&&(hg.set(ss.x/rn,ss.y/rn,0),fg.setFromAxisAngle(hg,rn*c),lc.premultiply(fg).normalize(),cg+=rn*c),hl=rn}Ze.getWorldDirection(Js),ug.copy(Ze.position).sub(Wi).normalize(),cp.set(0,-w,0),xg.copy(_g).invert().premultiply(zo),_g.copy(zo);let Li=Ks;for(let Xt=0;Xt<ji;Xt++){let ze=Bt[Xt],yt=y((qe-(ze.g-ze.reise))/ze.reise,0,1);yt>0&&!ze.los&&(ze.flugMit=!!(ze.zeigen&&ze.schild));let Ei=yt>0&&ze.flugMit,fi=Ei?yt*(.55+.45*yt):yt*yt*(.3+.7*yt);if(ze.eFlug=fi,yt>0&&yt<1){(ze.eAlt===null||ze.eAlt===void 0)&&(ze.eAlt=fi,ze.ev=0,ze.bew=0);let zn=(fi-ze.eAlt)/Math.max(c,.001),zi=Math.sign(ze.ev)*p(.05,.25,Math.abs(ze.ev));ze.eAlt=fi,ze.ev+=(zn-ze.ev)*(1-Math.exp(-c*6)),ze.bew+=(zi-ze.bew)*(1-Math.exp(-c*(zi*ze.bew>=0&&Math.abs(zi)>Math.abs(ze.bew)?7:4.5)))}else ze.eAlt=null,ze.ev=0,ze.bew=0;let N=p(ze.geb,ze.geb+.26,st);ze.eb=N;let Xe=.8+.2*Math.sin(tn*(.45+ze.k%.9)+ze.k)+.55*Math.pow(Math.max(0,Math.sin(tn*(.11+ze.k*7.7%.09)+ze.k*3.1)),60),ct=N*(1-p(.88,1,yt)),Wn=.024*(1-fi);if(Io.copy(ze.heim),!ze.text||ze.versteckt){qi.copy(Wi).addScaledVector(ze.weit,1+.6*(1-N)*(1-N)),Io.lerp(qi,ul);let zn=ze.weit.dot(ug),zi=zn/Math.max(.01,ze.weit.length());ze.dvz=(ze.dvz||0)+((zi-(ze.vz||0))/Math.max(c,.001)-(ze.dvz||0))*(1-Math.exp(-c*4)),ze.vz=zi,ze.nah=zn}if(yt>0){if(ze.los||(ze.los=S().copy(Io),ze.tVor=yt,ze.tBew=tn,yt<.7&&(ze.flugMit||ze.hell>1.2)&&(ze.schweif=da())),yt>ze.tVor+1e-6&&(ze.tBew=tn),Ei){let zn=p(0,.4,yt)*y((yt-ze.tVor)/Math.max(c,.001)/.25,0,1);zn>.001&&(yg.identity().slerp(xg,zn),ze.los.sub(cp).applyQuaternion(yg).add(cp))}ze.tVor=yt,Io.copy(ze.los)}else ze.los=null,ze.flugMit=!1;if((yt<=0||yt>=1)&&ze.schweif>=0){let zn=ze.schweif*(ns+1)*2;for(let zi=0;zi<(ns+1)*2;zi++)Li.aa[zn+zi]=0;ru(ze)}ze.t=yt;let Mn=Math.exp(-Math.max(0,tn-ze.klick)*1.6),Yi=y(yt-en/ze.reise,0,1);ze.ort.set(Io.x+Math.sin(tn*.33+ze.k)*Wn,Io.y+Math.sin(tn*.29+ze.k*1.7)*Wn,Io.z).lerp(Wi,fi);{let zn=Ei?Yi*(.55+.45*Yi):Yi*Yi*(.3+.7*Yi);mr.copy(Io).lerp(Wi,zn)}if(ze.schweif>=0&&ze.los){let zn=Math.abs(ze.bew||0),zi=(ze.bew||0)<0,An=(Ei?.24:.17)*p(0,.7,zn),Pe=ct*p(0,.09,yt)*(1-p(.8,.97,yt))*(Ei?.62:.2*Math.min(1.5,ze.hell))*p(0,.45,zn),Ue=(Ei?7.5:4.2)*(u?.8:1);Wa.copy(Wi).sub(ze.los).normalize();for(let _t=0;_t<=ns;_t++){let Ln=(ze.schweif*(ns+1)+_t)*2,di=_t*An/ns,fn=zi?Math.min(1,fi+di):Math.max(0,fi-di);qi.copy(ze.los).lerp(Wi,fn),Li.pos.set([qi.x,qi.y,qi.z,qi.x,qi.y,qi.z],Ln*3),Li.tan.set([Wa.x,Wa.y,Wa.z,Wa.x,Wa.y,Wa.z],Ln*3),Li.aa[Ln]=Li.aa[Ln+1]=(zi?fi+di<1:fi>di)?Pe:0,Li.bb[Ln]=Li.bb[Ln+1]=Ue*(1-.82*_t/ns)}Oe=!0}ct>.05?(qi.copy(ze.ort).project(Ze),ze.sx=(qi.x*.5+.5)*innerWidth,ze.sy=(-qi.y*.5+.5)*innerHeight):ze.sx=-999,ze.hov=ze.lbl,_o.set([ze.ort.x,ze.ort.y,ze.ort.z,mr.x,mr.y,mr.z],Xt*6);let rn=ze.schweif>=0&&yt>0?p(0,.12,yt)*p(0,.5,Math.abs(ze.bew||0)):0;il[Xt*2]=ct*ze.hell*(Xe+1.3*fi)*(1+1.4*ze.hov+2.2*Mn+(Ei?.9:.5)*rn),il[Xt*2+1]=ct*ze.hell*(yt>0&&yt<1?1:0)*ki*(ze.schweif>=0?.35:1),rl[Xt*2]=ze.gr*(1+.6*ze.hov+.9*Mn+(Ei?.35:.15)*rn),jl[Xt*2]=jl[Xt*2+1]=Math.min(1,ze.hov*1.6+(Ei?1:0)),ze.sicht=ze.versteckt?ze.hov*ct:p(ze.auf,ze.auf+.07,qe)*(1-p(.55,.92,yt)),ge+=p(0,.028,qe-ze.g);{let zn=(qe-ze.g)/.06;zn>0&&zn<1&&(dt+=Math.sin(zn*Math.PI)*(1-zn))}qe>=ze.g&&pn++,yt>=.94&&Ut++}dt=Math.min(dt,1.1),uc+=(dt-uc)*(1-Math.exp(-c*5)),dt=uc;{let Xt=u?2:6,ze=1-Math.exp(-c*7),yt=qe>gg,Ei=innerWidth,fi=hl<.5,N=fi?1.5:.7;s3(),qe<gg-.02&&Bt.forEach(An=>{An.fin=!1}),ar.forEach(An=>{let Pe=Bt[An];Pe.t>=.985?Pe.zeigen&&(Pe.zeigen=!1,Pe.sperre=tn+2):Pe.t>0&&Pe.t<.9&&Ki<0&&Pe.flugMit&&!Pe.zeigen&&Pe.schild&&Pe.schild.id===Pe?(Pe.zeigen=!0,Pe.seit=tn,Pe.dimm=1):Pe.zeigen&&Pe.t===0&&!(yt&&Pe.fin?Pe.sx>0&&Pe.sx<Ei&&Pe.sy>60&&Pe.sy<bs-24&&Pe.vz>-.3:tn-Pe.seit<N?a3(Pe):dp(Pe,!1))&&(Pe.zeigen=!1,Pe.fin=!1,Pe.sperre=tn+1.2)}),qe<cc-.02&&(cc=-9);let Xe=-1,ct=9;for(let An=0;An<ji;An++){let Pe=Bt[An],Ue=Pe.g-Pe.reise;Pe.t===0&&Ue>qe&&Ue<ct&&(ct=Ue,Xe=An)}let Wn=(An,Pe)=>Ag(Bt[Pe])-Ag(Bt[An])||Bt[An].seit-Bt[Pe].seit,Mn=An=>!ar.some(Pe=>Bt[Pe].fin&&Bt[Pe].finPlatz===An&&(Bt[Pe].zeigen||Bt[Pe].t>0&&Bt[Pe].t<1));if(yt){let An=ar.filter(Pe=>{let Ue=Bt[Pe];return Ue.zeigen&&Ue.t===0&&!Ue.fin}).sort(Wn);for(let Pe=An.length-1;Pe>=0;Pe--){let Ue=Bt[An[Pe]],_t=0;for(;_t<Xt&&!(Mn(_t)&&mp(_t)>=qe+.003);)_t++;let Ln=_t<Xt?mp(_t):qe+.003,di=Math.min(vg,Cg-Ln);if(di<.03){Ue.zeigen=!1;continue}Ue.g=Ln+di,Ue.reise=di,Ue.fin=!0,Ue.finPlatz=_t<Xt?_t:-1}}else if(Xe>=0&&!Bt[Xe].zeigen&&ct-qe<.03&&Ki>0&&ct-cc>.055){let An=ar.filter(Ue=>Bt[Ue].t>0&&Bt[Ue].t<.985&&Bt[Ue].flugMit&&Bt[Ue].schild).map(Ue=>Bt[Ue].schild.seite),Pe=ar.filter(Ue=>{let _t=Bt[Ue];return _t.zeigen&&_t.t===0&&_t.lbl>.5&&tn-_t.seit>.9&&(u?!An.length:An.indexOf(_t.schild.seite)<0)}).sort(Wn)[0];if(Pe!==void 0){let Ue=Bt[Xe],_t=Bt[Pe];[Ue.g,_t.g]=[_t.g,Ue.g],[Ue.reise,_t.reise]=[_t.reise,Ue.reise],_t.reise=.17,_t.g=ct+.17,cc=ct}}let Yi=ar.filter(An=>{let Pe=Bt[An];return Pe.zeigen&&Pe.t===0||Pe.lbl>.02&&(!u||Pe.t===0)}).length,rn=fi?st<.95?.4:.22:.14,zn=!yt;if(yt)for(let An=0;An<Xt;An++)Mn(An)&&mp(An)>=qe+.03&&(zn=!0);let zi=yt&&!zn&&Yi<2;if(zi&&(zn=!0),Yi<Xt&&zn&&st>.2&&tn-up>rn){let An=ar.filter(Pe=>{let Ue=Bt[Pe];return!Ue.zeigen&&Ue.t===0&&Ue.eb>.55&&!(Ue.sperre>tn)&&(yt&&!zi||Ue.g-Ue.reise-qe>(zi?.015:.035))&&(fi?dp(Ue,!0):l3(Ue)&&(Ue.dauer=o3(Ue))>=(Yi<2?.5:.75))}).sort((Pe,Ue)=>fi?Bt[Ue].nah-Bt[Pe].nah:Bt[Ue].dauer-Bt[Pe].dauer||Bt[Ue].nah-Bt[Pe].nah);for(let Pe=0;Pe<An.length&&Yi<Xt&&tn-up>rn;Pe++){let Ue=Bt[An[Pe]];if(c3(Ue)&&i3(Ue)&&(Ue.zeigen=!0,Ue.seit=tn,Ue.schieb=0,Ue.dimm=1,Ue.fin=zi,Ue.finPlatz=-1,Ue.vzMin=fi?.1:-.02,Yi++,up=tn,hl>.2&&tn-Pg>.28&&(Pg=tn,gn.ereignis("tipp",An[Pe])),!yt)){let _t=null;for(let Ln=0;Ln<ji;Ln++){let di=Bt[Ln];!di.zeigen&&di.t===0&&(!_t||di.g-di.reise>_t.g-_t.reise)&&(_t=di)}_t&&_t.g-_t.reise>Ue.g-Ue.reise&&([Ue.g,_t.g]=[_t.g,Ue.g],[Ue.reise,_t.reise]=[_t.reise,Ue.reise])}}}Bt.forEach(An=>{An.vorn=0}),ar.forEach(An=>{let Pe=Bt[An];Pe.dimmZ=1,Pe.schiebZ=0});{let An=ar.filter(Pe=>Bt[Pe].lbl>.03&&Bt[Pe].schild&&Bt[Pe].schild.da);An.forEach(Pe=>{let Ue=Bt[Pe],_t=Ue.schild,Ln=_t.breit*(_t.k||1)/2+14,di=11*(_t.k||1)+14;Math.abs(Zr-_t.x)<Ln&&Math.abs(Ga-_t.y)<di&&(Ue.dimmZ=0,Ue.t>0&&(Ue.wegF=!0))});for(let Pe=0;Pe<An.length;Pe++)for(let Ue=Pe+1;Ue<An.length;Ue++){let _t=Bt[An[Pe]],Ln=Bt[An[Ue]],di=_t.schild,fn=Ln.schild,Za=di.y-(_t.schieb||0),$a=fn.y-(Ln.schieb||0),ta=_t.t>0&&tn-(_t.tBew||-9)<.4,Ie=Ln.t>0&&tn-(Ln.tBew||-9)<.4,ye=ta||Ie;if(Math.abs(di.x-fn.x)>(di.breit*(di.k||1)+fn.breit*(fn.k||1))/2+(ye?34:12)||Math.abs(Za-$a)>=(ye?62:44))continue;if(ye){(ta&&Ie?_t.t>Ln.t?_t:Ln:ta?Ln:_t).dimmZ=0;continue}let be=(44-Math.abs(Za-$a))/2,gt=Za<=$a?_t:Ln,Zt=gt===_t?Ln:_t;if(gt.schiebZ-=be,Zt.schiebZ+=be,Math.abs(di.y-fn.y)<(fi?21:34)&&Math.abs(di.x-fn.x)<(di.breit*(di.k||1)+fn.breit*(fn.k||1))/2+(fi?-4:10)){let Wt=_t.seit>Ln.seit?_t:Ln;Wt.dimmZ=0,fi||(Wt.dimm=Math.min(Wt.dimm===void 0?1:Wt.dimm,.5))}}ar.forEach(Pe=>{let Ue=Bt[Pe];Ue.t>0&&Ue.wegF?Ue.dimmZ=0:Ue.t===0&&(Ue.wegF=!1)})}bu=0,ar.forEach(An=>{let Pe=Bt[An];Pe.dimm=(Pe.dimm===void 0?1:Pe.dimm)+(Pe.dimmZ-(Pe.dimm===void 0?1:Pe.dimm))*(1-Math.exp(-c*(Pe.dimmZ<Pe.dimm?15:9))),Pe.schieb=(Pe.schieb||0)+(Pe.schiebZ-(Pe.schieb||0))*(1-Math.exp(-c*5));let Ue=Pe.zeigen?(Pe.t>0?1:Pe.fin?p(-.35,-.05,Pe.vz):p(Pe.vzMin===void 0?.1:Pe.vzMin,(Pe.vzMin===void 0?.1:Pe.vzMin)+.2,Pe.vz))*p(.3,.7,ul):0;if(Pe.lbl+=(Ue-Pe.lbl)*ze,Pe.t>0){let _t=Pe.sx>-900?Math.hypot(Pe.sx-Zr,Pe.sy-Ga):0;(Pe.d0===null||Pe.d0===void 0)&&(Pe.d0=Math.max(_t,40));let Ln=Math.min(p(.08,.26,_t/Pe.d0),p(22,58,_t))*(1-p(.9,.975,Pe.t));Ln*=1-p(.15,.5,mr.copy(Pe.ort).distanceTo(Ze.position)-Wi.distanceTo(Ze.position)),Pe.lbl=Math.min(Pe.lbl,Ln),Pe.zug=1-Ln}else Pe.d0=null,Pe.zug=0;Pe.vorn=Pe.lbl,Pe.zeigen&&Pe.t>0&&(Pe.mit=!0),Pe.mit&&Pe.t<.985&&(bu=Math.max(bu,p(.8,.985,Pe.t))),Pe.mit&&Pe.t>=.95?(Pe.mit=!1,Ki>0&&!Pe.wTon&&(Pe.wTon=!0,sp=tn,gn.ereignis("wunsch",An))):Pe.t===0&&(Pe.mit=!1,Pe.wTon=!1)})}Wr.attributes.position.needsUpdate=!0,Wr.attributes.aA.needsUpdate=!0,Wr.attributes.aG.needsUpdate=!0,Wr.attributes.aS.needsUpdate=!0,su.striche.material.uniforms.uStrich.value=ki,(Oe||Li.m.visible)&&["position","aTan","aA","aB"].forEach(Xt=>{Li.g.attributes[Xt].needsUpdate=!0}),Li.m.visible=Oe,Ut>eh&&eh>=0&&Ki>0&&tn-dg>.075&&(dg=tn,gn.ereignis("idee",Ut/ji)),eh=Ut}else eh=qe<=-.02?0:ji,ul=0,Yx=-1,cc=-9,bu=0,hl=0,ss.set(0,0,0),uc*=Math.exp(-c*1.6),M<_e&&(uc=0),dt=uc,Ks.m.visible&&(Ks.m.visible=!1,Ks.aa.fill(0),Bt.forEach(ru)),ar.forEach(en=>{let ki=Bt[en];ki.zeigen=!1,ki.lbl=0,ki.mit=!1,ki.zug=0});su.punkte.visible=su.striche.visible=it;{let en=it&&ul>.5&&!u;en!==bg&&(bg=en,i.classList.toggle("lw-o-wolke",en))}dl!==null&&dl<q.ring[0]&&M>=q.ring[0]&&M<q.eng[0]&&Ki>0&&(op=tn,gn.ereignis("ring")),dl!==null&&dl<q.eng[0]+.003&&M>=q.eng[0]+.003&&Ki>0&&gn.ereignis("enger"),dl!==null&&dl<q.zuend&&M>=q.zuend&&Ki>0&&(_a=tn,Re.uWelle0.value.set(Mu.x,Mu.y,Mu.z,tn),gn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),dl=M;let Ke=tn-_a,Tt=_a>0&&Ke>=0&&Ke<4,pt=Tt?(1-Math.exp(-Ke*30))*Math.exp(-Ke*3):0,Ee=tn-op,un=op>0&&Ee>=0&&Ee<3&&M<q.zuend?(1-Math.exp(-Ee*20))*Math.exp(-Ee*2.4):0,zt=ai.material.uniforms;ai.visible=fl>.002&&js<1&&M<q.zuend+.004,ai.visible&&(ai.position.copy(Wi),zt.uR.value=th,zt.uB.value=(u?.019:.0165)*(1-.4*gr)+.005,zt.uA.value=p(0,.22,fl)*(.8+2*gr*gr+.55*un)*(1-js),zt.uEng.value=gr,zt.uInnen.value=.1*fl+1.25*Math.pow(gr,1.5));let Nn=rr.material.uniforms;if(rr.visible=Tt||gr>.02&&js<1,rr.visible){let en=Tt?Mu:Wi,ki=2*Math.max(.5,mr.copy(en).sub(Ze.position).dot(Js))*d/innerHeight;rr.position.copy(en),Nn.uPx.value=u?620:900,rr.scale.setScalar(Nn.uPx.value*ki),Nn.uA.value=Tt?Ke:-1,Nn.uEng.value=gr*gr*(1-js)}if(Ir.visible=Tt&&Ke<1,Ir.visible){let en=Ir.material.uniforms;Ir.position.copy(Mu),en.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-Ke*4.5)),en.uB.value=.012+.03*Ke,en.uA.value=Math.exp(-Ke*5.5)*.55*(1-Math.exp(-Ke*40))}let nt=yi.material.uniforms,wn=M>q.zuend,_n=0,ri=-1,Tn=0,bn=0;if(a&&(lp+=((Do===null?0:(w-Do)/Math.max(c,.004))-lp)*(1-Math.exp(-c*9))),sr.forEach(function(en,ki){let Ct=Nt(ki),Li=wn?y((w-(Ct-wt))/wt,0,1):0;en.z.set(Li*Li*(3-2*Li)*.55+Li*.45,p(Ct+.05,Ct+1.05,w),p(Ct-wt+.3,Ct-.2,w)*(1-p(Ct+.9,Ct+2.7,w)),wn?p(Ct-wt,Ct-wt+.32,w):0);let Xt=a?Ct-(en.vor||0):Ct,ze=wn?p(Xt,Xt+.32,w):0;if(_n+=ze,a){if(w<Xt-.3||!wn)en.tonDa=!1,en.blitzZeit=-99,en.tAn=-99;else if(!en.tonDa)if(Do!==null&&Do<Xt&&Ki>0){let ct=Math.min(lp,(w-Do)/Math.max(c,.004)*1.5),Wn=w>=Xt?0:ct>1e-4?(Xt-w)/ct:9;if(Wn<.11){let Mn=gn.muendung?gn.muendung(ki,Wn):null;(Mn!==null||Wn===0)&&(en.tonDa=!0,en.blitzZeit=tn+(Mn||0),en.tAn=-99)}}else w>=Xt&&(en.tonDa=!0)}else Do!==null&&Do<Ct&&w>=Ct&&Ki>0&&wn?(en.blitzZeit=tn,en.tAn=-99,gn.ereignis("muendung",ki)):w<Ct-.05&&(en.blitzZeit=-99,en.tAn=-99);let yt=tn-en.blitzZeit,Ei=en.blitzZeit>0&&yt>=0&&yt<4,fi=Ei?Math.exp(-yt*2.1)*(1-Math.exp(-yt*16)):0,N=a&&en.pT?-en.pT.y:Ct-Cn,Xe=Ei?N+yt*2.6:99;if(en.blitz=wn?.45*Math.exp(-Math.pow((w-Xt)/.38,2))+.9*fi:0,Ei&&Xe>=w-.05&&en.tAn<0&&(en.tAn=tn),nt.uKom.value[ki].set(N,ze,Xe,Ei?Math.exp(-yt*.9)*(1-Math.exp(-yt*25))*(1-p(w-.1,w+.3,Xe))*1.1:0),en.tAn>0){let ct=tn-en.tAn;ct<2.5&&(bn=Math.max(bn,(1-Math.exp(-ct*14))*Math.exp(-ct*2.4)))}en.blitz>Tn&&(Tn=en.blitz,ri=ki)}),Do=w,xs.visible=wn&&w>Nt(0)-wt-.05&&w<Nt(Et-1)+2.8,xo.visible=Tn>.01,xo.visible){let en=sr[ri],ki=a&&en.pT?en.pT:en.p[3],Ct=xo.material.uniforms,Li=2*Math.max(.5,mr.copy(ki).sub(Ze.position).dot(Js))*d/innerHeight;Ct.uStark.value=Math.min(.9,.75*Tn),Ct.uUnruhe.value=.15,Ct.uGlimm.value=0,Ct.uSplit.value.set(9,0),Ct.uBunt.value=0,Ct.uWeich.value=1,bo(xo,ki,1.4+1.4*Tn,(15+26*Tn)*(u?.7:1),Li)}let _i=2*Math.max(.5,Math.hypot(Ze.position.x,Ze.position.z))*d/innerHeight;yi.visible=M>=q.zuend-.001&&w>Ye+.005&&w<30,yi.visible&&(nt.uKern.value=(u?1.3:1.55)*_i,nt.uEnde.value=w,nt.uAn.value=1,nt.uZuend.value=Tt?Math.exp(-Ke*5)*.6:0,nt.uBreit.value=Math.min(1.8,((nt.uKern.value*(1+Et*nt.uSchritt.value)*2.7+2*_i)*2+4*_i)*2.8*3.4));let Di=ge/ji,Kr=p(Ye,ot,w),Yr=1-p(.5,.9,Di),Mi=Math.abs(Ki);ip-=c,(ip<=0||Mi>.02&&pg<=.02&&tn-Q0>.7)&&Yr>0&&Y>.9&&(Q0=tn,np=tn*7.31%1,ip=3+tn*3.7%1*1.4),pg=Mi;let as=tn-Q0;J.uSplit.value.set(Yr>0?as:9,np);let vr=tn-sp,mn=Math.max(bu,vr>=0&&vr<3.5?Math.exp(-vr*2.3):0)*1.45;J.uGlimm.value=(Math.exp(-as*5)*.55+Math.min(.6,Mi*7))*(.35+.65*Yr)+dt*.7+Re.uPuls.value*.5+ke*1.4+mn*1.05+un*.9+gr*gr*(1-js)*.8+pt*1.2+bn*.9,J.uGlimm.value+=.7*p(.92,1,Di)*(1-js),J.uUnruhe.value=(1-.62*Di)*(1-.5*Kr)+gr*(1-js)*.5,J.uFlach.value=xe,J.uStark.value=Y*(1-p(-.2,4,w)*.85);let os=p(q.zuend-.0015,q.zuend+.0025,M),Ms=1-.5*Math.pow(gr,1.4),qa=p(.92,1,Di)*(1-os),Qs=(ve<.05?fe:2.4+4.6*Di+.6*Kr+dt*.9)*(1+.9*ke+.36*mn+.3*un+.25*bn),ea=(13+37*Di+14*Kr)*(1+dt*.12+1.5*ke+.42*mn+.3*un+.18*bn)*(u?.65:1)*Ms*(1+.3*qa),Bi=(2.2+.22*_n)*(1+.35*bn)*(u?.85:1),Xa=(13+1.6*_n)*(1+.45*bn+.35*pt)*(u?.75:1);bo(Mo,Wi,Qs+(Bi-Qs)*os,ea+(Xa-ea)*os,W),Mo.visible=J.uStark.value>.002,J.uWarm.value=p(0,.3,Di)*(1-os)*(1-.6*gr),Re.uFunkeL.value.set(Wi.x,Wi.y,Wi.z,J.uStark.value*(.6+.9*Di+.5*un+.5*gr*(1-js)+1.6*pt+.6*bn)),Re.uRingL.value.set(Wi.x,Wi.y,Wi.z,th),Re.uRingHell.value=ai.visible?p(0,.5,fl)*(.35+2*gr)*(1-js):0,Re.uStrahlL.value.set(Ye,w,yi.visible?(.42+.085*_n)*(1+1.5*pt):0,nt.uKern.value*(1+nt.uSchritt.value*_n)*2.7+2*_i),Lg=_n}En.forEach(function(c){let M=c.b/2+.04,w=c.h/2+.04,d=[],L=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(J=>{[1,-1].forEach(Y=>{d.push(J[0]*Y,J[1],0,J[2]*Y,J[3],0),L.push(J[4],J[5])})});let W=new On;W.setAttribute("position",new ci(d,3)),W.setAttribute("aL",new ci(L,1));let $=new oo(W,ou.material.clone());$.renderOrder=16,$.frustumCulled=!1,c.gruppe.add($),c.rahmen=$.material.uniforms});let Ig=et.farben.map(function(c,M){let w=yu("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let d={};return K(Xn(M)).getRGB(d,Ti),w.el.style.setProperty("--lw-f","rgb("+[d.r,d.g,d.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),hc=[],gp=[],Dg=new Float32Array(Be),vp=new Float32Array(Be),xp=S(),sh=S(),qi=S(),Wa=S();for(let c=0;c<Be;c++)hc.push(S()),gp.push({x:0,y:0,w:0});let Au=new On,zg=new Float32Array(Be*6),yp=new Float32Array(Be*2);Au.setAttribute("position",new Pt(zg,3).setUsage(Vs)),Au.setAttribute("aA",new Pt(yp,1).setUsage(Vs));let ah=new oo(Au,new nn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ht)));ah.frustumCulled=!1,ah.renderOrder=5,Ge.add(ah);let _p=-1,Fg=0,oh=1.4,lh=null;function Ug(){let c=Math.tan(ic*Math.PI/360),M=Ze.aspect<.8;!lh&&To&&(lh=To.closest(".lw-text"));let w=lh?lh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*c}function p3(c,M){let w=Math.tan(Ze.fov*Math.PI/360),[d,L]=En,W=hr,$=M>4.7&&M<L.oben_s-3||!!W&&M>L.unten_s+4.6&&M<W.oben_s-2.4,J=ut&&!u?p(H+.62,H+.9,M)*(1-p(H+1.9,H+2.3,M)):0;if($){Ze.getWorldDirection(Js),xp.setFromMatrixColumn(Ze.matrixWorld,0),sh.setFromMatrixColumn(Ze.matrixWorld,1);let ve=0;for(let st=0;st<Be;st++){let it=gp[st];Zs(st,M,Ba,hc[st],Wa),it.w=2*Math.max(.5,mr.copy(hc[st]).sub(Ze.position).dot(Js))*w/innerHeight,mr.copy(hc[st]).project(Ze),it.x=(mr.x*.5+.5)*innerWidth,it.y=(-mr.y*.5+.5)*innerHeight,ve=Math.max(ve,it.y),Zs(st,M+.85,Ba,qi,Wa),qi.project(Ze),Dg[st]=(qi.x*.5+.5)*innerWidth}let ke=ve+(u?46:70);for(let st=0;st<Be;st++)vp[st]=y(Dg[st],70,innerWidth-70);let qe=1-p(H+2.6,H+4.2,M);for(let st=0;st<Be;st++){let it=Ig[st],ge=gp[st],dt=rt(st),pn=u?4.9+.5*st:5+.29*st,Ut,Oe;if(u)Ut=p(dt-.83,dt-.63,M)*(st<Be-1?1-p(dt-.05,dt+.13,M):1-p(dt+.35,dt+.7,M)),Oe=p(dt-.83,dt-.63,M);else{Ut=p(dt-.95,dt-.45,M)*qe,Oe=p(dt-.4,dt-.15,M)*(st<Be-1?1-p(dt+Kn-.65,dt+Kn-.42,M):ut?1-p(H+.3,H+.5,M):1)*(1-p(H+1.6,H+2.6,M)),Oe=Math.max(Oe,J);let Ee=y(Math.round((M-cn)/Kn),0,Be-1),un=p(cn-1.2,cn-.7,M)*(1-p(H+(ut?.3:.4),H+(ut?.7:1.2),M));st!==Ee&&(Ut*=1-.55*un)}let Ke=st===d.leit?d:L,Tt=st===d.leit?p(wr+.05,wr+1.05,M)*(1-p(d.oben_s-3.9,d.oben_s-2.7,M)):st===L.leit?p(d.unten_s+5.2,d.unten_s+6.2,M)*(1-p(L.oben_s-3.9,L.oben_s-2.7,M)):0;if(W&&st===W.leit){let Ee=p(L.unten_s+5.2,L.unten_s+6.2,M)*(1-p(W.oben_s-3.9,W.oben_s-2.7,M));Ee>Tt&&(Tt=Ee,Ke=W)}Ut=Math.max(Ut,Tt),Oe=Math.max(Oe,p(.5,1,Tt));{let Ee=Tt>.02?Ke.leitText:ut&&(u||M>H+.56)?ut[st]:et.farben[st][1];it.platz.textContent!==Ee&&(it.el.classList.toggle("lw-leit",Tt>.02),it.el.classList.toggle("lw-konz",!!ut&&Ee===ut[st]),it.platz.textContent=Ee,it.breit=Math.max(it.el.offsetWidth,it.platz.offsetWidth)+8||0)}it.sicht=Ut,it.ort.copy(hc[st]).addScaledVector(xp,(vp[st]-ge.x)*ge.w).addScaledVector(sh,(ge.y-ke)*ge.w),Math.abs(Oe-it.platzA)>.004&&(it.platzA=Oe,it.platz.style.opacity=Oe.toFixed(3));let pt=(ke-15-ge.y-10)/Math.max(1,ke-ge.y);mr.copy(hc[st]).addScaledVector(sh,-10*ge.w),qi.copy(mr).addScaledVector(xp,(vp[st]-ge.x)*ge.w*pt).addScaledVector(sh,-(ke-15-ge.y-10)*ge.w),zg.set([mr.x,mr.y,mr.z,qi.x,qi.y,qi.z],st*6),yp[st*2]=Ut*.22,yp[st*2+1]=Ut*.8}Au.attributes.position.needsUpdate=!0,Au.attributes.aA.needsUpdate=!0}else for(let ve=0;ve<Be;ve++)Ig[ve].sicht=0;ah.visible=!1;let Y=y(Math.floor((M-cn)/Kn)+1,0,Be);Y>_p&&_p>=0&&Ki>0&&tn-Fg>.09&&(Fg=tn,gn.ereignis("bahn",Y-1)),_p=Y;let xe=p(Qe-1.5,Qe+1.2,M),fe=B0.material.uniforms;if(B0.visible=xe>.001,B0.visible){Ze.getWorldDirection(Js);let ve=2*Math.max(.5,mr.copy(R1).sub(Ze.position).dot(Js))*w/innerHeight;oh+=(Ug()-oh)*(1-Math.exp(-c*5)),fe.uStark.value=xe,fe.uGlimm.value=Re.uPuls.value*.7,fe.uUnruhe.value=.8-.1*rc,fe.uBunt.value=.6+.1*rc,bo(B0,R1,3.2+rc*1.5+Re.uPuls.value*1.2,(24+rc*13)*(u?.7:1),ve)}}let Bg=at?Ys(at.licht):null,$r={t:0},fc=at?at.baue({szene:Ge,kamera:Ze,renderer:Ve,U:Re,KUNDE:Sr,LEICHT:u,ADD:ht,weich:p,klemme:y,tafel:Ys,v3:S,spektrum:K,zuf:k,BAHN_X:Jt,S_ST:Ii,ZONE:hr,L3:At,wurzel:e,html:i,Klang:gn,schild:yu,leuchten:pr,korn:al,param:n,bandOrt:(c,M,w,d)=>Zs(c,M,Ba,w,d)}):null;window.addEventListener("resize",tp),tp(),Y0();let Ru=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Cu=null,ch=-1,bp=Ru?(function(){let c=document.createElement("canvas"),M=c.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",c);let d=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=d.map(function(Oe){let Ke=document.createElement("canvas"),Tt=96,pt=Tt/2,Ee=Ke.getContext("2d");Ke.width=Ke.height=Tt;let un=function(zt,Nn,nt,wn,_n){let ri=Ee.createRadialGradient(0,0,0,0,0,nt);ri.addColorStop(0,wn),ri.addColorStop(.3,_n),ri.addColorStop(1,"rgba(0,0,0,0)"),Ee.save(),Ee.translate(pt,pt),Ee.scale(zt,Nn),Ee.fillStyle=ri,Ee.beginPath(),Ee.arc(0,0,nt,0,6.2832),Ee.fill(),Ee.restore()};return Ee.globalCompositeOperation="lighter",un(1,1,pt*.5,"#ffffff",Oe),un(1,.085,pt,"#ffffff",Oe),un(.085,1,pt,"#ffffff",Oe),Ke}),W=[],$=1,J=0,Y=0,xe=!0,fe=0,ve=Math.random(),ke=0,qe=0,st=0,it=function(){$=Math.min(u?1.25:1.5,window.devicePixelRatio||1),J=innerWidth,Y=innerHeight,c.width=Math.round(J*$),c.height=Math.round(Y*$),xe=!0};it(),window.addEventListener("resize",it);let ge=(Oe,Ke)=>Oe+(Ke-Oe)*Math.random(),dt=(Ru===2?120:64)*(u?.6:1),pn=Ru===2?1.3:1;function Ut(Oe,Ke){let Tt=Oe[2]-Oe[0],pt=Oe[3]-Oe[1],Ee=Ke%1*2*(Tt+pt);return Ee<Tt?[Ee-Tt/2,-pt/2]:Ee<Tt+pt?[Tt/2,Ee-Tt-pt/2]:Ee<2*Tt+pt?[Tt/2-(Ee-Tt-pt),pt/2]:[-Tt/2,pt/2-(Ee-2*Tt-pt)]}return{stoss(Oe){let Ke=Oe[2]-Oe[0],Tt=Oe[3]-Oe[1],pt=Math.hypot(Ke,Tt)/2;qe=(Oe[0]+Oe[2])/2,st=(Oe[1]+Oe[3])/2;for(let Ee=0;Ee<dt;Ee++){let un=Math.random()*6.2832,zt=ge(.42,1.12)*pt*(Math.random()<.2?1.2:1),Nn=ge(1.7,2.6);W.push({x:Math.cos(un)*Ke*.04,y:Math.sin(un)*Tt*.04,vx:Math.cos(un)*zt*Nn,vy:Math.sin(un)*zt*Nn*.8-ge(0,30),zug:Nn,fall:ge(18,46)*pn,r:ge(8,17)*(Math.random()<.14?1.6:1)*pn*(u?.8:1),alt:-ge(0,.12),leben:ge(1.3,2.5),f:Ee%d.length,ph:Math.random()*6.28,fl:ge(7,15),a:ge(.65,1)})}},bild(Oe,Ke,Tt){if(Ke&&(qe=(Ke[0]+Ke[2])/2,st=(Ke[1]+Ke[3])/2),Ke&&Tt){if(fe-=Oe,fe<=0){fe=(Ru===2?.1:.2)*ge(.5,1.5);let pt;if(Math.random()<.45){let Ee=Math.random()*6.2832,un=u?12.5:14.4,zt=Math.min(Ke[2]-Ke[0],un*22)/2+ge(6,22),Nn=un*1.25+ge(6,16);pt=[Math.cos(Ee)*zt,(Ke[3]-Ke[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-un*1.25+Math.sin(Ee)*Nn]}else pt=Ut(Ke,Math.random());W.push({x:pt[0],y:pt[1],vx:pt[0]*.012,vy:pt[1]*.012-4,zug:1,fall:0,r:ge(8,15)*pn*(u?.8:1),alt:0,leben:ge(1,1.7),f:Math.floor(Math.random()*d.length),ph:Math.random()*6.28,fl:ge(5,9),a:ge(.6,.95)})}if(Ru===2&&(ve=(ve+Oe/4.4)%1,ke-=Oe,ke<=0)){ke=.014;let pt=Ut(Ke,ve);W.push({x:pt[0],y:pt[1],vx:0,vy:0,zug:1,fall:0,r:ge(9,15),alt:0,leben:ge(.4,.7),f:Math.random()<.5?7:Math.floor(ve*7),ph:0,fl:0,a:.85})}}if(!W.length){xe||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,c.width,c.height),xe=!0);return}xe=!1,M.setTransform($,0,0,$,0,0),M.clearRect(0,0,J,Y),M.globalCompositeOperation="lighter",W.length>320&&W.splice(0,W.length-320);for(let pt=W.length-1;pt>=0;pt--){let Ee=W[pt];if(Ee.alt+=Oe,Ee.alt>=Ee.leben){W.splice(pt,1);continue}if(Ee.alt<0)continue;let un=Math.exp(-Oe*Ee.zug);Ee.vx*=un,Ee.vy=Ee.vy*un+Ee.fall*Oe,Ee.x+=Ee.vx*Oe,Ee.y+=Ee.vy*Oe;let zt=Ee.alt/Ee.leben,Nn=Ee.a*Math.min(1,Ee.alt*14)*(zt>.55?1-(zt-.55)/.45:1)*(Ee.fl?.62+.38*Math.sin(Ee.ph+Ee.alt*Ee.fl):1),nt=Ee.r*(1-.35*zt);Nn<=.01||(M.globalAlpha=Nn,M.drawImage(L[Ee.f],qe+Ee.x-nt,st+Ee.y-nt,nt*2,nt*2))}M.globalAlpha=1}}})():null,Mp=new Il,Pu=he,Sp=!0,uh=!document.hidden,tn=0,Lu=null,hh=-99,Ep=null,fh=0,Ng=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){uh=!document.hidden,gn.sicht&&gn.sicht(uh),uh&&(Mp.getDelta(),dh(1500),Gt.letzt=0,requestAnimationFrame(Rp))}),window.addEventListener("resize",function(){dh(1500)});let wp=S(),ba=S(),Iu=S(),Tp=S(),zo=new Ui,m3=new Ui,g3=new Ui,v3=new Ts,Ap=S(),x3=new Ui;function y3(c,M){let w=1-p(-1.5,1.5,c),d=M&&Jn<q.zuend?1-p(_e+.0015,q.zuend-.005,Jn):0,L=M?1-d:1;yn.a.material.uniforms.uDa.value=L,yn.b.visible=d>.002,yn.b.material.uniforms.uDa.value=d,ii.a.visible=w*L>.001,ii.a.material.uniforms.uHell.value=w*L,ii.b.visible=w*d>.002,ii.b.material.uniforms.uHell.value=w*d,d>.002&&(Ap.set(0,-c,0),[yn.b,ii.b].forEach(function(W){W.quaternion.copy(lc),W.position.copy(Ap).applyQuaternion(lc).negate().add(Ap)})),Pi.quaternion.copy(M?lc:x3)}function Rp(){if(!uh)return;requestAnimationFrame(Rp);let c=Math.min(Mp.getDelta(),.05);if(_s)return;tn+=c,Jn<0?(zr=Ao,pu=zr):zr+=(Ao-zr)*(1-Math.exp(-c*6.5)),Math.abs(Ao-zr)<2e-5&&(zr=Ao),Jn=Ht(zr),Z0=Yt(zr),Ki+=((zr-pu)/Math.max(c,.001)-Ki)*(1-Math.exp(-c*8)),pu=zr;let M=Bg?Bg(Z0):0,w=Wd(Jn)+M,d=uu(Jn)+M;pe(d,Sp?9:c),fh+=((d-(Ep===null?d:Ep))/Math.max(c,.001)-fh)*(1-Math.exp(-c*10)),Ep=d,Re.uZug.value=y(fh*.11,-1.3,1.3),Re.uFront.value=d,Re.uZeit.value=tn,al.uniforms.uZeit.value=tn%10,Re.uPuls.value*=Math.exp(-c*2.2),Re.uFluss.value+=c*(.85+1.25*Math.max(0,fh)),Re.uNebel.value=1-p(-3,2,d),Pi.visible=Re.uNebel.value>.001&&x.indexOf("nebel")<0,ga+=(Ro-ga)*(1-Math.exp(-c*3.5)),Oa+=(Co-Oa)*(1-Math.exp(-c*3.5)),cl+=((Po?1:0)-cl)*(1-Math.exp(-c*5)),Re.uMausAn.value=cl,Po&&Re.uMaus.value.set(Ro,-Co),Lo*=Math.exp(-c*1.4),mu+=(Lo-mu)*(1-Math.exp(-c*5));let L=y(ga+mu,-1.4,1.4);Hx(zr,L),Ox(),Lu===null?d>=0&&i.classList.add("lw-gebrochen"):Lu<0&&d>=0?(hh=tn,i.classList.add("lw-gebrochen"),Re.uWelle0.value.set(Eo.x,Eo.y,Eo.z,tn),gn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):d<-.3&&Lu>=-.3&&i.classList.remove("lw-gebrochen"),Lu=d,Ng!==null&&(hh=tn-Ng,Re.uWelle0.value.set(Eo.x,Eo.y,Eo.z,hh));let W=tn-hh,$=W<6?Math.exp(-W*1.7):0,J=W<2?Math.exp(-W*11):0,Y=W<3?Math.exp(-W*2.4)*(1-Math.exp(-W*22)):0,xe=p(-2,-1.3,d),fe=p(-1.5,-1,d)*(1-p(14,22,d)),ve=.44*(1-p(-1.6,-.9,d)),ke=Math.exp(-Math.pow((d+.86)/.1,2));ou.material.uniforms.uZeichne.value=xe,ou.material.uniforms.uAn.value=1-p(12,20,d)*.9+ke*1.5,ou.visible=xe>0&&d<24,sl.uniforms.uLicht.value=fe,L1.uniforms.uLicht.value=fe,sl.uniforms.uBruch.value=$,sl.uniforms.uGlut.value=p(Sn-2.5,Sn+.1,d)*(1-p(10,20,d)*.7)+$*1.2,sl.uniforms.uFarbig.value=p(-.1,.3,d),au.visible=Nd.visible=fe>.002,lu.material.uniforms.uInnen.value=y((d-Sn)/-Sn,0,1)*1.15,lu.visible=d>Sn&&d<26;let qe=p(-2,-1.3,d)*(1-p(.6,3.5,d)),st=he+(Math.sin(tn*.5)*.012+ga*.13)*qe;Math.abs(st-Pu)>1e-5&&(Pu+=(st-Pu)*(1-Math.exp(-c*7)),Cx(Pu)),Ql.rotation.z=Pu-he+ve,Ql.rotation.x=Oa*.1*qe,Ql.rotation.y=Math.sin(tn*.3)*.03+ga*.06*qe,Na.material.uniforms.uBruch.value=$,Na.material.uniforms.uGrell.value=J,Na.material.uniforms.uRest.value=p(-.05,.4,d)*(1-p(3,7,d)),Na.visible=d>-.1&&d<8,pa.material.uniforms.uR.value=W*.16,pa.material.uniforms.uA.value=W<5?Math.exp(-W*1.1)*1.4:0,pa.visible=W<5,Re.bandHell.value=1+$*.9;let it=-1,ge=-1,dt=0,pn=0;if(En.forEach((nt,wn)=>{let _n=y((d-nt.oben_s)/(nt.unten_s+.4-nt.oben_s),0,1),ri=p(nt.s+1,nt.s+2.6,w),Tn=p(nt.oben_s-2.2,nt.oben_s-.3,d);nt.auf=_n,nt.fern=ri,nt.flaeche.uAuf.value=_n,nt.schein.uAn.value=p(.1,1,_n),nt.rahmen.uZeichne.value=Tn,nt.rahmen.uAn.value=1-.8*p(.05,.9,_n),nt.gruppe.visible=!de&&Tn>0&&w<nt.s+9,_n>.985&&ri<.03&&(it=wn),!de&&_n>.3&&ri<.6&&(ge=wn),_n>.805&&!nt.fertig?(nt.fertig=!0,Lu!==null&&Ki>1e-5&&(nt.moment=tn,Re.uWelle0.value.set(Jt,-nt.s,0,tn),Re.uWelle1.value.set(Jt,-nt.s,0,tn),gn.ereignis("werk",wn),ch=wn)):_n<.5&&(nt.fertig=!1);let bn=tn-nt.moment,_i=bn<3?Math.exp(-bn*3.2)*(1-Math.exp(-bn*30)):0;nt.flaeche.uBlitz.value=_i,nt.schein.uAn.value*=1+2.6*_i,nt.ring.visible=bn<4.5,nt.ring.visible&&(nt.ring.material.uniforms.uR.value=bn*.2+.12,nt.ring.material.uniforms.uA.value=Math.exp(-bn*1.2)*1.1),dt=Math.max(dt,_i),pn=Math.max(pn,bn<3?Math.exp(-bn*2.6)*(1-Math.exp(-bn*22)):0);let Di=it===wn?1:0;nt.gruppe.rotation.y+=(ga*.09*Di-nt.gruppe.rotation.y)*(1-Math.exp(-c*4)),nt.gruppe.rotation.x+=(Oa*.06*Di-nt.gruppe.rotation.x)*(1-Math.exp(-c*4))}),!de&&d>vt[0]-9&&!wo.length&&(wo=Vd.map(nt=>O0(nt,0))),it===0&&wo.length){V0+=c;let nt=En[0].flaeche;V0>4.2?(nt.uBild.value=wo[H0],H0=(H0+1)%wo.length,nt.uBild2.value=wo[H0],nt.uMisch.value=0,V0=0):nt.uBild2.value!==nc&&(nt.uMisch.value=p(3,4.2,V0))}if(!de&&d>vt[1]-12&&zx(),qr){let nt=En[1].auf>.5&&En[1].fern<.6;if(nt&&qr.paused){let _n=qr.play();_n&&_n.catch&&_n.catch(function(){})}else!nt&&!qr.paused&&qr.pause();let wn=En[1].flaeche;wn.uMisch.value+=((cu&&nt?1:0)-wn.uMisch.value)*(1-Math.exp(-c*3))}let Ut=_a>0&&tn-_a>=0&&tn-_a<2?Math.exp(-(tn-_a)*9)*.6:0;pr.strength=.5+.22*p(.3,1,Jn)+J*.9+$*.2+dt*.45+Ut*.5,al.uniforms.uSaum.value=7e-4*p(-.5,.5,d)+$*.012+Math.min(.004,Math.abs(Ki)*.02)*p(-.6,.4,d);let Oe=H1(w),Ke=tn-_a,Tt=_a>0&&Ke>=0&&Ke<3?Math.exp(-Ke*2.6)*(1-Math.exp(-Ke*22)):0,pt=F1(w)+Y*1.3+pn*.55+Tt*.45,Ee=U1(w)+L*.3*Oe+Math.sin(tn*.17)*.015*Oe,un=B1(w)-Oa*.5*Oe+Math.sin(tn*.23)*.03*Oe;if(ba.set(O1(w)+Math.sin(Ee)*pt,-w+un,Math.cos(Ee)*pt),sc.set(k1(w)+L*.42*Oe,-w-N1(w)-p(Qe-6,Qe-1,w)*oh-Oa*.2*Oe,0),Y>.001&&(ba.x+=Math.sin(W*41)*.05*Y,ba.y+=Math.cos(W*53)*.05*Y),Tt>.001&&(ba.x+=Math.sin(Ke*37)*.025*Tt,ba.y+=Math.cos(Ke*47)*.03*Tt),u){let nt=En[0],wn=p(wr-.2,wr+1.3,d)*(1-p(nt.oben_s-7,nt.oben_s-3.2,d))*1.05;ba.x-=wn,sc.x-=wn}{let nt=p(.15,.85,Se(Jn)),wn=Jn>=_e,_n=nt*cl*(1-p(q.eng[0],q.zuend-.002,Jn));zo.identity(),Tp.set(0,1,0),nt>.001&&Jn<q.zuend&&(Iu.set(0,-d,0),wn||zo.slerp(m3.copy(lc).invert(),nt),zo.multiply(g3.setFromEuler(v3.set(Oa*.05*_n,ga*.07*_n,0))),ba.sub(Iu).applyQuaternion(zo).add(Iu),sc.sub(Iu).applyQuaternion(zo).add(Iu),Tp.applyQuaternion(zo)),y3(d,wn)}Ze.position.copy(ba),Ze.up.copy(Tp),Ze.lookAt(sc),Pi.position.copy(ba),Re.uFokus.value=ba.distanceTo(sc);let zt=p(q.zuend-.004,q.zuend+.004,Jn)*(1-p(He-.01,He+.02,Jn));Ze.rotateZ(y(Ki*1.4,-.07,.07)*(1-.7*p(1,6,w))*(1-zt)-L*.055*Oe*(1-.6*zt));let Nn=ic+y(Math.abs(Ki)*70,0,7)+Y*6+pn*3.5+Tt*2.5;Math.abs(Ze.fov-Nn)>.01&&(Ze.fov+=(Nn-Ze.fov)*(1-Math.exp(-c*6)),Ze.updateProjectionMatrix()),fc&&($r.t=Z0,$r.dt=c,$r.zeit=tn,$r.front=d,$r.tau=w,$r.neig=L,$r.zx=ga,$r.zy=Oa,$r.tempo=Ki,$r.pp=zr,$r.p=Jn,$r.hoch=Ze.aspect<.8,$r.seit=Ze.aspect,$r.ton=gn,fc.bild($r)),Ze.updateMatrixWorld(),d3(c,Jn,d),p3(c,d);for(let nt=0;nt<ac.length;nt++){let wn=ac[nt];wn.wo&&wn.zeige(wn.wo())}if(Cu=null,Kd.forEach((nt,wn)=>{let _n=En[wn],ri=ge===wn;if(ri){_n.gruppe.updateMatrixWorld();let Tn=1e9,bn=1e9,_i=-1e9,Di=-1e9;for(let Kr=0;Kr<4;Kr++){wp.set((Kr%2?.5:-.5)*_n.b,(Kr<2?.5:-.5)*_n.h,0).applyMatrix4(_n.gruppe.matrixWorld).project(Ze);let Yr=(wp.x*.5+.5)*innerWidth,Mi=(-wp.y*.5+.5)*innerHeight;Tn=Math.min(Tn,Yr),bn=Math.min(bn,Mi),_i=Math.max(_i,Yr),Di=Math.max(Di,Mi)}nt.style.left=Tn+"px",nt.style.top=bn+"px",nt.style.width=_i-Tn+"px",nt.style.height=Di-bn+"px",Cu=[Tn,bn,_i,Di]}nt.hidden===ri&&(nt.hidden=!ri,!ri&&Va&&Va.classList.remove("lw-tauchen"))}),bp&&(ch>=0&&(Cu&&ge===ch&&bp.stoss(Cu),ch=-1),bp.bild(c,Cu,ge>=0&&En[ge].fertig&&!_s)),fu){let nt=performance.now(),wn=nt-Xd,_n=!Zd&&(de?Jn<Ce-.002:Jn<.02),ri=nt<$d&&wn>250,Tn=ul>.5&&Jn<_e,bn=i.classList.contains("lw-selbst"),_i=(_n||ri||wn>700&&Jn<G0-.04)&&!_s&&Jn<G0-.005;if(fu.classList.toggle("lw-an",_i),fu.classList.toggle("lw-gross",_n||ri||Tn&&wn>2600||!bn&&wn>3200),qd){let Di=_n?"Nach unten scrollen":ge>=0&&Qi?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":bn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";qd.textContent!==Di&&(qd.textContent=Di)}}Jn<G0-.01&&(va*=Math.exp(-c*.8)),gn.stille(va),gn.takt(c,Jn,Ki,d>=0,p(.86,G0+.02,Jn)),au.visible&&(D1.forEach(nt=>{nt.userData.s=nt.visible,nt.visible=!1}),Ve.setRenderTarget(Bd),Ve.clear(),Ve.render(Ge,Ze),Ve.setRenderTarget(null),D1.forEach(nt=>{nt.visible=nt.userData.s})),x.indexOf("komp")>=0&&!v?Ve.render(Ge,Ze):Xr.render(c),Sp&&(Sp=!1,i.classList.add("lw-bereit"),v?(Re.uMenge.value=jt[Gt.stufe].menge,Gt.ruhBis=performance.now()+900,Gt.einmessBis=performance.now()+13e3,Gt.t=0,Gt.n=0):dh(u?5e3:3500),de||setTimeout(function(){wo.length||(wo=Vd.map((wn,_n)=>O0(wn,_n*450)))},3200)),_3()}let Gt={einmessBis:0,stufe:ue,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function dh(c){Gt.ruhBis=Math.max(Gt.ruhBis,performance.now()+c),Gt.t=0,Gt.n=0}function Cp(c){let M=Gt.stufe,w=jt[M],d=jt[c],L=performance.now();if(c>M&&L-Gt.hochZeit<2e4&&(Gt.gesperrt[M]=!0),c<M&&(Gt.hochZeit=L),Gt.stufe=c,Gt.gut=0,Gt.schlecht=0,Gt.wechsel++,i.setAttribute("data-lw-stufe",c),Re.uMenge.value=d.menge,Xr.glaettung&&Xr.glaettung(d.ms||0),v&&!u&&(ie=d.ms?.75:.5,i.toggleAttribute("data-lw-spar",!d.ms)),d.pr!==w.pr||d.schein!==w.schein){vn=d.schein,Ve.setPixelRatio(d.pr);let W=Jn;tp(),Jn=W,pu=W}v&&L<Gt.einmessBis?(Gt.ruhBis=L+450,Gt.t=0,Gt.n=0):dh(1500)}let kg=n.has("mess")?(function(){let c=document.createElement("div");return c.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(c),c})():null,Tr={t:0,n:0,mx:0,tief:999,hg:0};function _3(){if(n.has("fest"))return;let c=performance.now(),M=Gt.letzt?(c-Gt.letzt)/1e3:0;if(Gt.letzt=c,kg&&M&&(Tr.t+=M,Tr.n++,M>Tr.mx&&(Tr.mx=M),M>.1&&Tr.hg++,Tr.t>=.5)){let L=Tr.n/Tr.t,W=jt[Gt.stufe];c>Gt.ruhBis+2e3&&L<Tr.tief&&(Tr.tief=L),kg.textContent=Math.round(L)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(Tr.mx*1e3)+` ms
Stufe `+(Gt.stufe+1)+"/"+jt.length+" \xB7 Dichte "+W.pr+" von "+Math.round(It*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(Tr.tief<999?Math.round(Tr.tief):"\u2013")+" \xB7 H\xE4nger "+Tr.hg+" \xB7 Ton "+(gn.rate?gn.rate():"\u2013")+`
`+h.replace(/^ANGLE \(|\)$/g,"").slice(0,44),Tr.t=0,Tr.n=0,Tr.mx=0}if(!M||c<Gt.ruhBis){Gt.t=0,Gt.n=0;return}if(v?M>1.5:M>.2){Gt.t=0,Gt.n=0;return}Gt.t+=M,Gt.n||(Gt.liste.length=0),Gt.n++,Gt.liste.push(M);let w=v&&c<Gt.einmessBis;if(Gt.t<(v?w?.6:1:2)||v&&Gt.n<3)return;let d=v?1/Gt.liste.sort((L,W)=>L-W)[Gt.liste.length>>1]:Gt.n/Gt.t;if(Gt.bps=d,Gt.t=0,Gt.n=0,Gt.pruef&&(d<Gt.pruef*1.1&&!(v&&d<26)&&(Gt.fest=!0),Gt.pruef=0),d<(w?48:u||v?42:30)){if(Gt.gut=0,++Gt.schlecht>=(w||v&&d<22?1:u||v?2:3)&&Gt.stufe<jt.length-1&&!Gt.fest){let L=v?d<12?3:d<24?2:1:1;Cp(Math.min(jt.length-1,Gt.stufe+L)),Gt.pruef=d}}else d>50?(Gt.schlecht=0,++Gt.gut>=(u?8:5)&&Gt.stufe>0&&!Gt.gesperrt[Gt.stufe-1]&&(Gt.fest=!1,Cp(Gt.stufe-1))):(Gt.schlecht=0,Gt.gut=0)}n.has("p")&&(Fs=y(parseFloat(n.get("p"))||0,0,We),Ao=Fs,du=Ht(Fs));let Pp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),b3={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Pp&&Fs===null){let c=Dr.find(M=>M.ort===Pp[1])||Dr.find(M=>M.ort===b3[Pp[1]]);c&&c.von>0&&(W0((c.von+c.bis)/2,!0),Y0(),Zd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Jn,pp:zr,t3:Z0,ppMax:We,pS:Ce,ort:G1(Math.max(0,zr)),tau:Wd(Math.max(0,Jn)),front:Re.uFront.value,leicht:u,abstand:Gd,ton:gn.zustand(),pegel:gn.pegel(),voraus:gn.voraus?gn.voraus():null,tonAn:gn.laeuft(),leiser:gn.leiser(),neigung:ga+mu,sEin:Sn,funke:[Wi.x,Wi.y,Wi.z],punktOk:Jx}},wolke:function(){return Bt.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ar.map(c=>[+Bt[c].vz.toFixed(2),+(Bt[c].g-Bt[c].reise).toFixed(3),+Bt[c].t.toFixed(2),Math.round(Bt[c].sx),Math.round(Bt[c].sy),Bt[c].zeigen?1:0,+Bt[c].lbl.toFixed(2),+(Bt[c].nah||0).toFixed(2),(Bt[c].spruch||"").replace(/<[^>]+>/g,""),+(Bt[c].bew||0).toFixed(2),Bt[c].schweif])},wolkeStand:function(){return{g:(uu(Math.max(0,Jn))-me)/(De-me),geburt:Se(Math.max(0,Jn)),wunschLetzt:cc,wunschAb:sp,zeit:tn,roh:ig(Math.max(0,Jn)),dehnF:xa.f}},roh:function(c){return ig(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+hl.toFixed(2)};return ar.forEach(M=>{let w=Bt[M];if(w.zeigen){c.zeigen++;return}if(w.t>0){c.fliegt++;return}if(w.sperre>tn){c.sperre++;return}if(!(w.g-w.reise-ap>.035)){c.baldLos++;return}if(!dp(w,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return ar.forEach(M=>{let w=Bt[M],d=w.schild;if(!d||!d.da)return;let L=+d.el.style.opacity;if(!(L>.05))return;let W=d.el.getBoundingClientRect();c.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(W.left),y0:Math.round(W.top),x1:Math.round(W.right),y1:Math.round(W.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(bs),funke:[Math.round(Zr),Math.round(Ga)],tempo:+hl.toFixed(3),g:+ap.toFixed(3),winkel:+cg.toFixed(3),punkte:Bt.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+fl.toFixed(3),kEng:+gr.toFixed(3),koll:+js.toFixed(3),rRing:+th.toFixed(3),ring:ai.visible,front:+Re.uFront.value.toFixed(3),sZuend:Ye,zuendZeit:_a,strahl:yi.visible,eingemuendet:+Lg.toFixed(2),funke:[Mo.visible,+Mo.material.uniforms.uStark.value.toFixed(3),+Mo.scale.x.toFixed(4)],zufluesse:sr.map(c=>[+Nt(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:yi.material.uniforms.uKom.value.map(c=>c.toArray().map(M=>+M.toFixed(2))),hand:Jn>=_e,umweltGedreht:yn.b.visible?+yn.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=jt[Gt.stufe];return{stufe:Gt.stufe,von:jt.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Gt.bps),wechsel:Gt.wechsel,gesperrt:Object.keys(Gt.gesperrt).join(",")}},stufe:function(c){return Cp(y(c|0,0,jt.length-1)),jt[Gt.stufe]},szene:Ge,oeffne:Y1,zu:X0,klang:gn,schild:yu,schilder:ac,kamera:Ze,zeiger:function(c,M){Ro=c,Co=M,Po=!0,Jd=!0,J1+=.05},setze:function(c,M){if(c===null){Fs=null,Y0();return}Fs=y(+c||0,0,We),Ao=Fs,du=Ht(Fs),M&&(zr=Fs,Jn=du,pu=Fs)}},(function(){let M=[],w=[],d=null,L=!1,W=function(J){try{i.style.setProperty("--lw-lade",J.toFixed(3)),i.classList.add("lw-lade-js");let Y=document.querySelector(".lw-lade b");Y&&(Y.textContent=Math.round(J*100)+" %")}catch{}},$=function(){if(!L){L=!0;try{Ve.setRenderTarget(d),Ve.render(Ge,Ze)}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J)}try{Ve.setRenderTarget(null),d&&d.dispose()}catch{}M.forEach(function(J){J.visible=!1}),w.forEach(function(J){J.frustumCulled=!0}),W(1),requestAnimationFrame(Rp)}};try{if(Ge.traverse(function(J){J.visible||(M.push(J),J.visible=!0),J.frustumCulled&&(w.push(J),J.frustumCulled=!1)}),d=new Ji(32,32,{type:Mr}),W(.3),Ve.compileAsync&&Ve.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){Ve.setRenderTarget(d);let J=Ve.compileAsync(Ge,Ze);Ve.setRenderTarget(null);let Y=function(){clearInterval(xe),$()},xe=setInterval(function(){let fe=Ve.info.programs||[],ve=0;fe.forEach(function(ke){(!ke.isReady||ke.isReady())&&ve++}),W(.3+.65*(fe.length?ve/fe.length:1)),ve>=fe.length&&Y()},120);J.then(Y,Y),setTimeout(Y,4e4)}else $()}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J),$()}})()})();})();
