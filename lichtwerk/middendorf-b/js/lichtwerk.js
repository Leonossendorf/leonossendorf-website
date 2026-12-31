/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var p2=0,om=1,m2=2;var lm=1,cm=2,ea=3,_s=0,Gi=1,xi=2,Ns=0,Qo=1,ks=2,um=3,hm=4,ta=5,go=100,g2=101,v2=102,x2=103,y2=104,_2=200,na=201,b2=202,M2=203,vh=204,bs=205,S2=206,w2=207,E2=208,T2=209,A2=210,R2=211,C2=212,P2=213,L2=214,Xh=0,Zh=1,$h=2,jo=3,Yh=4,Kh=5,Jh=6,Qh=7,fm=0,I2=1,z2=2,Os=0,jh=1,ef=2,tf=3,nf=4,F2=5,rf=6,gc=7;var dm=300,cl=301,ul=302,sf=303,af=304,Hu=306,ic=1e3,mo=1001,rc=1002,wr=1003,D2=1004;var Vu=1005;var Bi=1006,of=1007;var Ss=1008;var ia=1009,pm=1010,mm=1011,vc=1012,lf=1013,So=1014,ws=1015,Wi=1016,cf=1017,uf=1018,hl=1020,gm=35902,vm=1021,xm=1022,Qr=1023,ym=1024,_m=1025,Jo=1026,el=1027,bm=1028,hf=1029,Mm=1030,ff=1031;var df=1033,Gu=33776,Wu=33777,qu=33778,Xu=33779,pf=35840,mf=35841,gf=35842,vf=35843,xf=36196,yf=37492,_f=37496,bf=37808,Mf=37809,Sf=37810,wf=37811,Ef=37812,Tf=37813,Af=37814,Rf=37815,Cf=37816,Pf=37817,Lf=37818,If=37819,zf=37820,Ff=37821,Zu=36492,Df=36494,Uf=36495,Sm=36283,Bf=36284,Nf=36285,kf=36286;var xu=2300,xh=2301,gh=2302,Yp=2400,Kp=2401,Jp=2402;var U2=3200,B2=3201;var N2=0,k2=1,Ha="",wi="srgb",tl="srgb-linear",yu="linear",ai="srgb";var Ko=7680;var Qp=519,O2=512,H2=513,V2=514,wm=515,G2=516,W2=517,q2=518,X2=519,jp=35044,Es=35048;var Em="300 es",js=2e3,_u=2001,Ba=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},br=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sp=Math.PI/180,yh=180/Math.PI;function xc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(br[i&255]+br[i>>8&255]+br[i>>16&255]+br[i>>24&255]+"-"+br[e&255]+br[e>>8&255]+"-"+br[e>>16&15|64]+br[e>>24&255]+"-"+br[t&63|128]+br[t>>8&255]+"-"+br[t>>16&255]+br[t>>24&255]+br[n&255]+br[n>>8&255]+br[n>>16&255]+br[n>>24&255]).toLowerCase()}function Zn(i,e,t){return Math.max(e,Math.min(t,i))}function O3(i,e){return(i%e+e)%e}function wp(i,e,t){return(1-t)*i+t*e}function uu(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class i{constructor(e,t,n,r,s,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d)}set(e,t,n,r,s,a,o,c,d){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],v=n[7],x=n[2],y=n[5],w=n[8],A=r[0],_=r[3],p=r[6],H=r[1],U=r[4],C=r[7],Q=r[2],$=r[5],te=r[8];return s[0]=a*A+o*H+c*Q,s[3]=a*_+o*U+c*$,s[6]=a*p+o*C+c*te,s[1]=d*A+u*H+v*Q,s[4]=d*_+u*U+v*$,s[7]=d*p+u*C+v*te,s[2]=x*A+y*H+w*Q,s[5]=x*_+y*U+w*$,s[8]=x*p+y*C+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*s*u+n*o*c+r*s*d-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=u*a-o*d,x=o*c-u*s,y=d*s-a*c,w=t*v+n*x+r*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=v*A,e[1]=(r*d-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-o*t)*A,e[6]=y*A,e[7]=(n*c-d*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-r*d,r*c,-r*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ep.makeScale(e,t)),this}rotate(e){return this.premultiply(Ep.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ep.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ep=new kn;function Tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z2(){let i=sc("canvas");return i.style.display="block",i}var Ng={};function fl(i){i in Ng||(Ng[i]=!0,console.warn(i))}function $2(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Y2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function K2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var kg=new kn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Og=new kn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H3(){let i={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ai&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ai&&(r.r=tc(r.r),r.g=tc(r.g),r.b=tc(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ha?yu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tl]:{primaries:e,whitePoint:n,transfer:yu,toXYZ:kg,fromXYZ:Og,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:n,transfer:ai,toXYZ:kg,fromXYZ:Og,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),i}var Yn=H3();function Ua(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vl,_h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vl===void 0&&(Vl=sc("canvas")),Vl.width=e.width,Vl.height=e.height;let n=Vl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ua(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ua(t[n]/255)*255):t[n]=Ua(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V3=0,bu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V3++}),this.uuid=xc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Tp(r[a].image)):s.push(Tp(r[a]))}else s=Tp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Tp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G3=0,Oi=class i extends Ba{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mo,r=mo,s=Bi,a=Ss,o=Qr,c=ia,d=i.DEFAULT_ANISOTROPY,u=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G3++}),this.uuid=xc(),this.name="",this.source=new bu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ic:e.x=e.x-Math.floor(e.x);break;case mo:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ic:e.y=e.y-Math.floor(e.y);break;case mo:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=dm;Oi.DEFAULT_ANISOTROPY=1;var On=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,d=c[0],u=c[4],v=c[8],x=c[1],y=c[5],w=c[9],A=c[2],_=c[6],p=c[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(w-_)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(w+_)<.1&&Math.abs(d+y+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(d+1)/2,C=(y+1)/2,Q=(p+1)/2,$=(u+x)/4,te=(v+A)/4,se=(w+_)/4;return U>C&&U>Q?U<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(U),r=$/n,s=te/n):C>Q?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=$/r,s=se/r):Q<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(Q),n=te/s,r=se/s),this.set(n,r,s,t),this}let H=Math.sqrt((_-w)*(_-w)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(H)<.001&&(H=1),this.x=(_-w)/H,this.y=(v-A)/H,this.z=(x-u)/H,this.w=Math.acos((d+y+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this.z=Zn(this.z,e.z,t.z),this.w=Zn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this.z=Zn(this.z,e,t),this.w=Zn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends Ba{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new On(0,0,e,t),this.scissorTest=!1,this.viewport=new On(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Oi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends bh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mu=class extends Oi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wr,this.minFilter=wr,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends Oi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wr,this.minFilter=wr,this.wrapR=mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],d=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],y=s[a+1],w=s[a+2],A=s[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=y,e[t+2]=w,e[t+3]=A;return}if(v!==A||c!==x||d!==y||u!==w){let _=1-o,p=c*x+d*y+u*w+v*A,H=p>=0?1:-1,U=1-p*p;if(U>Number.EPSILON){let Q=Math.sqrt(U),$=Math.atan2(Q,p*H);_=Math.sin(_*$)/Q,o=Math.sin(o*$)/Q}let C=o*H;if(c=c*_+x*C,d=d*_+y*C,u=u*_+w*C,v=v*_+A*C,_===1-o){let Q=1/Math.sqrt(c*c+d*d+u*u+v*v);c*=Q,d*=Q,u*=Q,v*=Q}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],d=n[r+2],u=n[r+3],v=s[a],x=s[a+1],y=s[a+2],w=s[a+3];return e[t]=o*w+u*v+c*y-d*x,e[t+1]=c*w+u*x+d*v-o*y,e[t+2]=d*w+u*y+o*x-c*v,e[t+3]=u*w-o*v-c*x-d*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(r/2),v=o(s/2),x=c(n/2),y=c(r/2),w=c(s/2);switch(a){case"XYZ":this._x=x*u*v+d*y*w,this._y=d*y*v-x*u*w,this._z=d*u*w+x*y*v,this._w=d*u*v-x*y*w;break;case"YXZ":this._x=x*u*v+d*y*w,this._y=d*y*v-x*u*w,this._z=d*u*w-x*y*v,this._w=d*u*v+x*y*w;break;case"ZXY":this._x=x*u*v-d*y*w,this._y=d*y*v+x*u*w,this._z=d*u*w+x*y*v,this._w=d*u*v-x*y*w;break;case"ZYX":this._x=x*u*v-d*y*w,this._y=d*y*v+x*u*w,this._z=d*u*w-x*y*v,this._w=d*u*v+x*y*w;break;case"YZX":this._x=x*u*v+d*y*w,this._y=d*y*v+x*u*w,this._z=d*u*w-x*y*v,this._w=d*u*v-x*y*w;break;case"XZY":this._x=x*u*v-d*y*w,this._y=d*y*v-x*u*w,this._z=d*u*w+x*y*v,this._w=d*u*v+x*y*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],d=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(u-c)*y,this._y=(s-d)*y,this._z=(a-r)*y}else if(n>o&&n>v){let y=2*Math.sqrt(1+n-o-v);this._w=(u-c)/y,this._x=.25*y,this._y=(r+a)/y,this._z=(s+d)/y}else if(o>v){let y=2*Math.sqrt(1+o-n-v);this._w=(s-d)/y,this._x=(r+a)/y,this._y=.25*y,this._z=(c+u)/y}else{let y=2*Math.sqrt(1+v-n-o);this._w=(a-r)/y,this._x=(s+d)/y,this._y=(c+u)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+r*d-s*c,this._y=r*u+a*c+s*o-n*d,this._z=s*u+a*d+n*c-r*o,this._w=a*u-n*o-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let y=1-t;return this._w=y*a+t*this._w,this._x=y*n+t*this._x,this._y=y*r+t*this._y,this._z=y*s+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),v=Math.sin((1-t)*u)/d,x=Math.sin(t*u)/d;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*d+a*v-o*u,this.y=n+c*u+o*d-s*v,this.z=r+c*v+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this.z=Zn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this.z=Zn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ap.copy(this).projectOnVector(e),this.sub(Ap)}reflect(e){return this.sub(Ap.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ap=new oe,Hg=new Ei,vo=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fs):Fs.fromBufferAttribute(s,a),Fs.applyMatrix4(e.matrixWorld),this.expandByPoint(Fs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),q0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),q0.copy(n.boundingBox)),q0.applyMatrix4(e.matrixWorld),this.union(q0)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fs),Fs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hu),X0.subVectors(this.max,hu),Gl.subVectors(e.a,hu),Wl.subVectors(e.b,hu),ql.subVectors(e.c,hu),oo.subVectors(Wl,Gl),lo.subVectors(ql,Wl),Xo.subVectors(Gl,ql);let t=[0,-oo.z,oo.y,0,-lo.z,lo.y,0,-Xo.z,Xo.y,oo.z,0,-oo.x,lo.z,0,-lo.x,Xo.z,0,-Xo.x,-oo.y,oo.x,0,-lo.y,lo.x,0,-Xo.y,Xo.x,0];return!Rp(t,Gl,Wl,ql,X0)||(t=[1,0,0,0,1,0,0,0,1],!Rp(t,Gl,Wl,ql,X0))?!1:(Z0.crossVectors(oo,lo),t=[Z0.x,Z0.y,Z0.z],Rp(t,Gl,Wl,ql,X0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},La=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Fs=new oe,q0=new vo,Gl=new oe,Wl=new oe,ql=new oe,oo=new oe,lo=new oe,Xo=new oe,hu=new oe,X0=new oe,Z0=new oe,Zo=new oe;function Rp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zo.fromArray(i,s);let o=r.x*Math.abs(Zo.x)+r.y*Math.abs(Zo.y)+r.z*Math.abs(Zo.z),c=e.dot(Zo),d=t.dot(Zo),u=n.dot(Zo);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var W3=new vo,fu=new oe,Cp=new oe,xo=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W3.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fu.subVectors(e,this.center);let t=fu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fu.copy(e.center).add(Cp)),this.expandByPoint(fu.copy(e.center).sub(Cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ia=new oe,Pp=new oe,$0=new oe,co=new oe,Lp=new oe,Y0=new oe,Ip=new oe,nl=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ia.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,t),Ia.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Pp.copy(e).add(t).multiplyScalar(.5),$0.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Pp);let s=e.distanceTo(t)*.5,a=-this.direction.dot($0),o=co.dot(this.direction),c=-co.dot($0),d=co.lengthSq(),u=Math.abs(1-a*a),v,x,y,w;if(u>0)if(v=a*c-o,x=a*o-c,w=s*u,v>=0)if(x>=-w)if(x<=w){let A=1/u;v*=A,x*=A,y=v*(v+a*x+2*o)+x*(a*v+x+2*c)+d}else x=s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;else x=-s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;else x<=-w?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+d):x<=w?(v=0,x=Math.min(Math.max(-s,-c),s),y=x*(x+2*c)+d):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+d);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Pp).addScaledVector($0,x),y}intersectSphere(e,t){Ia.subVectors(e.center,this.origin);let n=Ia.dot(this.direction),r=Ia.dot(Ia)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,d=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return d>=0?(n=(e.min.x-x.x)*d,r=(e.max.x-x.x)*d):(n=(e.max.x-x.x)*d,r=(e.min.x-x.x)*d),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,c=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,c=(e.min.z-x.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,t,n,r,s){Lp.subVectors(t,e),Y0.subVectors(n,e),Ip.crossVectors(Lp,Y0);let a=this.direction.dot(Ip),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;co.subVectors(this.origin,e);let c=o*this.direction.dot(Y0.crossVectors(co,Y0));if(c<0)return null;let d=o*this.direction.dot(Lp.cross(co));if(d<0||c+d>a)return null;let u=-o*co.dot(Ip);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class i{constructor(e,t,n,r,s,a,o,c,d,u,v,x,y,w,A,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d,u,v,x,y,w,A,_)}set(e,t,n,r,s,a,o,c,d,u,v,x,y,w,A,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=d,p[6]=u,p[10]=v,p[14]=x,p[3]=y,p[7]=w,p[11]=A,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Xl.setFromMatrixColumn(e,0).length(),s=1/Xl.setFromMatrixColumn(e,1).length(),a=1/Xl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,y=a*v,w=o*u,A=o*v;t[0]=c*u,t[4]=-c*v,t[8]=d,t[1]=y+w*d,t[5]=x-A*d,t[9]=-o*c,t[2]=A-x*d,t[6]=w+y*d,t[10]=a*c}else if(e.order==="YXZ"){let x=c*u,y=c*v,w=d*u,A=d*v;t[0]=x+A*o,t[4]=w*o-y,t[8]=a*d,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=y*o-w,t[6]=A+x*o,t[10]=a*c}else if(e.order==="ZXY"){let x=c*u,y=c*v,w=d*u,A=d*v;t[0]=x-A*o,t[4]=-a*v,t[8]=w+y*o,t[1]=y+w*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let x=a*u,y=a*v,w=o*u,A=o*v;t[0]=c*u,t[4]=w*d-y,t[8]=x*d+A,t[1]=c*v,t[5]=A*d+x,t[9]=y*d-w,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let x=a*c,y=a*d,w=o*c,A=o*d;t[0]=c*u,t[4]=A-x*v,t[8]=w*v+y,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=y*v+w,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*c,y=a*d,w=o*c,A=o*d;t[0]=c*u,t[4]=-v,t[8]=d*u,t[1]=x*v+A,t[5]=a*u,t[9]=y*v-w,t[2]=w*v-y,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q3,e,X3)}lookAt(e,t,n){let r=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),uo.crossVectors(n,ss),uo.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),uo.crossVectors(n,ss)),uo.normalize(),K0.crossVectors(ss,uo),r[0]=uo.x,r[4]=K0.x,r[8]=ss.x,r[1]=uo.y,r[5]=K0.y,r[9]=ss.y,r[2]=uo.z,r[6]=K0.z,r[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],v=n[5],x=n[9],y=n[13],w=n[2],A=n[6],_=n[10],p=n[14],H=n[3],U=n[7],C=n[11],Q=n[15],$=r[0],te=r[4],se=r[8],D=r[12],I=r[1],K=r[5],ye=r[9],fe=r[13],_e=r[2],X=r[6],Se=r[10],Ne=r[14],Me=r[3],nt=r[7],pt=r[11],We=r[15];return s[0]=a*$+o*I+c*_e+d*Me,s[4]=a*te+o*K+c*X+d*nt,s[8]=a*se+o*ye+c*Se+d*pt,s[12]=a*D+o*fe+c*Ne+d*We,s[1]=u*$+v*I+x*_e+y*Me,s[5]=u*te+v*K+x*X+y*nt,s[9]=u*se+v*ye+x*Se+y*pt,s[13]=u*D+v*fe+x*Ne+y*We,s[2]=w*$+A*I+_*_e+p*Me,s[6]=w*te+A*K+_*X+p*nt,s[10]=w*se+A*ye+_*Se+p*pt,s[14]=w*D+A*fe+_*Ne+p*We,s[3]=H*$+U*I+C*_e+Q*Me,s[7]=H*te+U*K+C*X+Q*nt,s[11]=H*se+U*ye+C*Se+Q*pt,s[15]=H*D+U*fe+C*Ne+Q*We,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],d=e[13],u=e[2],v=e[6],x=e[10],y=e[14],w=e[3],A=e[7],_=e[11],p=e[15];return w*(+s*c*v-r*d*v-s*o*x+n*d*x+r*o*y-n*c*y)+A*(+t*c*y-t*d*x+s*a*x-r*a*y+r*d*u-s*c*u)+_*(+t*d*v-t*o*y-s*a*v+n*a*y+s*o*u-n*d*u)+p*(-r*o*u-t*c*v+t*o*x+r*a*v-n*a*x+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=e[9],x=e[10],y=e[11],w=e[12],A=e[13],_=e[14],p=e[15],H=v*_*d-A*x*d+A*c*y-o*_*y-v*c*p+o*x*p,U=w*x*d-u*_*d-w*c*y+a*_*y+u*c*p-a*x*p,C=u*A*d-w*v*d+w*o*y-a*A*y-u*o*p+a*v*p,Q=w*v*c-u*A*c-w*o*x+a*A*x+u*o*_-a*v*_,$=t*H+n*U+r*C+s*Q;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/$;return e[0]=H*te,e[1]=(A*x*s-v*_*s-A*r*y+n*_*y+v*r*p-n*x*p)*te,e[2]=(o*_*s-A*c*s+A*r*d-n*_*d-o*r*p+n*c*p)*te,e[3]=(v*c*s-o*x*s-v*r*d+n*x*d+o*r*y-n*c*y)*te,e[4]=U*te,e[5]=(u*_*s-w*x*s+w*r*y-t*_*y-u*r*p+t*x*p)*te,e[6]=(w*c*s-a*_*s-w*r*d+t*_*d+a*r*p-t*c*p)*te,e[7]=(a*x*s-u*c*s+u*r*d-t*x*d-a*r*y+t*c*y)*te,e[8]=C*te,e[9]=(w*v*s-u*A*s-w*n*y+t*A*y+u*n*p-t*v*p)*te,e[10]=(a*A*s-w*o*s+w*n*d-t*A*d-a*n*p+t*o*p)*te,e[11]=(u*o*s-a*v*s-u*n*d+t*v*d+a*n*y-t*o*y)*te,e[12]=Q*te,e[13]=(u*A*r-w*v*r+w*n*x-t*A*x-u*n*_+t*v*_)*te,e[14]=(w*o*r-a*A*r-w*n*c+t*A*c+a*n*_-t*o*_)*te,e[15]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*x+t*o*x)*te,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*c,d*c+r*o,0,d*o+r*c,u*o+n,u*c-r*a,0,d*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,d=s+s,u=a+a,v=o+o,x=s*d,y=s*u,w=s*v,A=a*u,_=a*v,p=o*v,H=c*d,U=c*u,C=c*v,Q=n.x,$=n.y,te=n.z;return r[0]=(1-(A+p))*Q,r[1]=(y+C)*Q,r[2]=(w-U)*Q,r[3]=0,r[4]=(y-C)*$,r[5]=(1-(x+p))*$,r[6]=(_+H)*$,r[7]=0,r[8]=(w+U)*te,r[9]=(_-H)*te,r[10]=(1-(x+A))*te,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Xl.set(r[0],r[1],r[2]).length(),a=Xl.set(r[4],r[5],r[6]).length(),o=Xl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ds.copy(this);let d=1/s,u=1/a,v=1/o;return Ds.elements[0]*=d,Ds.elements[1]*=d,Ds.elements[2]*=d,Ds.elements[4]*=u,Ds.elements[5]*=u,Ds.elements[6]*=u,Ds.elements[8]*=v,Ds.elements[9]*=v,Ds.elements[10]*=v,t.setFromRotationMatrix(Ds),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=js){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),y,w;if(o===js)y=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===_u)y=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=js){let c=this.elements,d=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*d,y=(n+r)*u,w,A;if(o===js)w=(a+s)*v,A=-2*v;else if(o===_u)w=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-y,c[2]=0,c[6]=0,c[10]=A,c[14]=-w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xl=new oe,Ds=new oi,q3=new oe(0,0,0),X3=new oe(1,1,1),uo=new oe,K0=new oe,ss=new oe,Vg=new oi,Gg=new Ei,os=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],d=r[5],u=r[9],v=r[2],x=r[6],y=r[10];switch(t){case"XYZ":this._y=Math.asin(Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,y),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,y));break;case"XZY":this._z=Math.asin(-Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gg.setFromEuler(this),this.setFromQuaternion(Gg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var ac=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z3=0,Wg=new oe,Zl=new Ei,za=new oi,J0=new oe,du=new oe,$3=new oe,Y3=new Ei,qg=new oe(1,0,0),Xg=new oe(0,1,0),Zg=new oe(0,0,1),$g={type:"added"},K3={type:"removed"},$l={type:"childadded",child:null},zp={type:"childremoved",child:null},Jr=class i extends Ba{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z3++}),this.uuid=xc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new os,n=new Ei,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oi},normalMatrix:{value:new kn}}),this.matrix=new oi,this.matrixWorld=new oi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zl.setFromAxisAngle(e,t),this.quaternion.multiply(Zl),this}rotateOnWorldAxis(e,t){return Zl.setFromAxisAngle(e,t),this.quaternion.premultiply(Zl),this}rotateX(e){return this.rotateOnAxis(qg,e)}rotateY(e){return this.rotateOnAxis(Xg,e)}rotateZ(e){return this.rotateOnAxis(Zg,e)}translateOnAxis(e,t){return Wg.copy(e).applyQuaternion(this.quaternion),this.position.add(Wg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qg,e)}translateY(e){return this.translateOnAxis(Xg,e)}translateZ(e){return this.translateOnAxis(Zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(za.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?J0.copy(e):J0.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),du.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?za.lookAt(du,J0,this.up):za.lookAt(J0,du,this.up),this.quaternion.setFromRotationMatrix(za),r&&(za.extractRotation(r.matrixWorld),Zl.setFromRotationMatrix(za),this.quaternion.premultiply(Zl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($g),$l.child=e,this.dispatchEvent($l),$l.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K3),zp.child=e,this.dispatchEvent(zp),zp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),za.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),za.multiply(e.parent.matrixWorld)),e.applyMatrix4(za),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($g),$l.child=e,this.dispatchEvent($l),$l.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(du,e,$3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(du,Y3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let v=c[d];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),y=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),y.length>0&&(n.animations=y),w.length>0&&(n.nodes=w)}return n.object=r,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Jr.DEFAULT_UP=new oe(0,1,0);Jr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Us=new oe,Fa=new oe,Fp=new oe,Da=new oe,Yl=new oe,Kl=new oe,Yg=new oe,Dp=new oe,Up=new oe,Bp=new oe,Np=new On,kp=new On,Op=new On,po=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Us.subVectors(e,t),r.cross(Us);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Us.subVectors(r,t),Fa.subVectors(n,t),Fp.subVectors(e,t);let a=Us.dot(Us),o=Us.dot(Fa),c=Us.dot(Fp),d=Fa.dot(Fa),u=Fa.dot(Fp),v=a*d-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,y=(d*c-o*u)*x,w=(a*u-o*c)*x;return s.set(1-y-w,w,y)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Da)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Da.x),c.addScaledVector(a,Da.y),c.addScaledVector(o,Da.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Np.setScalar(0),kp.setScalar(0),Op.setScalar(0),Np.fromBufferAttribute(e,t),kp.fromBufferAttribute(e,n),Op.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Np,s.x),a.addScaledVector(kp,s.y),a.addScaledVector(Op,s.z),a}static isFrontFacing(e,t,n,r){return Us.subVectors(n,t),Fa.subVectors(e,t),Us.cross(Fa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Us.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),Us.cross(Fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Yl.subVectors(r,n),Kl.subVectors(s,n),Dp.subVectors(e,n);let c=Yl.dot(Dp),d=Kl.dot(Dp);if(c<=0&&d<=0)return t.copy(n);Up.subVectors(e,r);let u=Yl.dot(Up),v=Kl.dot(Up);if(u>=0&&v<=u)return t.copy(r);let x=c*v-u*d;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Yl,a);Bp.subVectors(e,s);let y=Yl.dot(Bp),w=Kl.dot(Bp);if(w>=0&&y<=w)return t.copy(s);let A=y*d-c*w;if(A<=0&&d>=0&&w<=0)return o=d/(d-w),t.copy(n).addScaledVector(Kl,o);let _=u*w-y*v;if(_<=0&&v-u>=0&&y-w>=0)return Yg.subVectors(s,r),o=(v-u)/(v-u+(y-w)),t.copy(r).addScaledVector(Yg,o);let p=1/(_+A+x);return a=A*p,o=x*p,t.copy(n).addScaledVector(Yl,a).addScaledVector(Kl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ho={h:0,s:0,l:0},Q0={h:0,s:0,l:0};function Hp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ln=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Yn.workingColorSpace){if(e=O3(e,1),t=Zn(t,0,1),n=Zn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Hp(a,s,e+1/3),this.g=Hp(a,s,e),this.b=Hp(a,s,e-1/3)}return Yn.toWorkingColorSpace(this,r),this}setStyle(e,t=wi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let n=J2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=tc(e.r),this.g=tc(e.g),this.b=tc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return Yn.fromWorkingColorSpace(Mr.copy(this),e),Math.round(Zn(Mr.r*255,0,255))*65536+Math.round(Zn(Mr.g*255,0,255))*256+Math.round(Zn(Mr.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yn.workingColorSpace){Yn.fromWorkingColorSpace(Mr.copy(this),t);let n=Mr.r,r=Mr.g,s=Mr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Yn.workingColorSpace){return Yn.fromWorkingColorSpace(Mr.copy(this),t),e.r=Mr.r,e.g=Mr.g,e.b=Mr.b,e}getStyle(e=wi){Yn.fromWorkingColorSpace(Mr.copy(this),e);let t=Mr.r,n=Mr.g,r=Mr.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(Q0);let n=wp(ho.h,Q0.h,t),r=wp(ho.s,Q0.s,t),s=wp(ho.l,Q0.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mr=new Ln;Ln.NAMES=J2;var J3=0,Na=class extends Ba{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J3++}),this.uuid=xc(),this.name="",this.type="Material",this.blending=Qo,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=bs,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ln(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qo&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vh&&(n.blendSrc=this.blendSrc),this.blendDst!==bs&&(n.blendDst=this.blendDst),this.blendEquation!==go&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ko&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ko&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ko&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yo=class extends Na{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ln(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=fm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vi=new oe,j0=new at,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jp,this.updateRanges=[],this.gpuType=ws,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)j0.fromBufferAttribute(this,t),j0.applyMatrix3(e),this.setXY(t,j0.x,j0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix3(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix4(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyNormalMatrix(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.transformDirection(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=uu(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=uu(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=uu(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=uu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=uu(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array),r=Yr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array),r=Yr(r,this.array),s=Yr(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jp&&(e.usage=this.usage),e}};var Su=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wu=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ui=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Q3=0,ys=new oi,Vp=new Jr,Jl=new oe,as=new vo,pu=new vo,lr=new oe,$n=class i extends Ba{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q3++}),this.uuid=xc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?wu:Su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ys.makeRotationFromQuaternion(e),this.applyMatrix4(ys),this}rotateX(e){return ys.makeRotationX(e),this.applyMatrix4(ys),this}rotateY(e){return ys.makeRotationY(e),this.applyMatrix4(ys),this}rotateZ(e){return ys.makeRotationZ(e),this.applyMatrix4(ys),this}translate(e,t,n){return ys.makeTranslation(e,t,n),this.applyMatrix4(ys),this}scale(e,t,n){return ys.makeScale(e,t,n),this.applyMatrix4(ys),this}lookAt(e){return Vp.lookAt(e),Vp.updateMatrix(),this.applyMatrix4(Vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jl).negate(),this.translate(Jl.x,Jl.y,Jl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ui(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];as.setFromBufferAttribute(s),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(lr),lr.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(as.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];pu.setFromBufferAttribute(o),this.morphTargetsRelative?(lr.addVectors(as.min,pu.min),as.expandByPoint(lr),lr.addVectors(as.max,pu.max),as.expandByPoint(lr)):(as.expandByPoint(pu.min),as.expandByPoint(pu.max))}as.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)lr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(lr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)lr.fromBufferAttribute(o,d),c&&(Jl.fromBufferAttribute(e,d),lr.add(Jl)),r=Math.max(r,n.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let se=0;se<n.count;se++)o[se]=new oe,c[se]=new oe;let d=new oe,u=new oe,v=new oe,x=new at,y=new at,w=new at,A=new oe,_=new oe;function p(se,D,I){d.fromBufferAttribute(n,se),u.fromBufferAttribute(n,D),v.fromBufferAttribute(n,I),x.fromBufferAttribute(s,se),y.fromBufferAttribute(s,D),w.fromBufferAttribute(s,I),u.sub(d),v.sub(d),y.sub(x),w.sub(x);let K=1/(y.x*w.y-w.x*y.y);isFinite(K)&&(A.copy(u).multiplyScalar(w.y).addScaledVector(v,-y.y).multiplyScalar(K),_.copy(v).multiplyScalar(y.x).addScaledVector(u,-w.x).multiplyScalar(K),o[se].add(A),o[D].add(A),o[I].add(A),c[se].add(_),c[D].add(_),c[I].add(_))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let se=0,D=H.length;se<D;++se){let I=H[se],K=I.start,ye=I.count;for(let fe=K,_e=K+ye;fe<_e;fe+=3)p(e.getX(fe+0),e.getX(fe+1),e.getX(fe+2))}let U=new oe,C=new oe,Q=new oe,$=new oe;function te(se){Q.fromBufferAttribute(r,se),$.copy(Q);let D=o[se];U.copy(D),U.sub(Q.multiplyScalar(Q.dot(D))).normalize(),C.crossVectors($,D);let K=C.dot(c[se])<0?-1:1;a.setXYZW(se,U.x,U.y,U.z,K)}for(let se=0,D=H.length;se<D;++se){let I=H[se],K=I.start,ye=I.count;for(let fe=K,_e=K+ye;fe<_e;fe+=3)te(e.getX(fe+0)),te(e.getX(fe+1)),te(e.getX(fe+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,y=n.count;x<y;x++)n.setXYZ(x,0,0,0);let r=new oe,s=new oe,a=new oe,o=new oe,c=new oe,d=new oe,u=new oe,v=new oe;if(e)for(let x=0,y=e.count;x<y;x+=3){let w=e.getX(x+0),A=e.getX(x+1),_=e.getX(x+2);r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,_),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,_),o.add(u),c.add(u),d.add(u),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(_,d.x,d.y,d.z)}else for(let x=0,y=t.count;x<y;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function e(o,c){let d=o.array,u=o.itemSize,v=o.normalized,x=new d.constructor(c.length*u),y=0,w=0;for(let A=0,_=c.length;A<_;A++){o.isInterleavedBufferAttribute?y=c[A]*o.data.stride+o.offset:y=c[A]*u;for(let p=0;p<u;p++)x[w++]=d[y++]}return new Wt(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],d=e(c,n);t.setAttribute(o,d)}let s=this.morphAttributes;for(let o in s){let c=[],d=s[o];for(let u=0,v=d.length;u<v;u++){let x=d[u],y=e(x,n);c.push(y)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let v=0,x=d.length;v<x;v++){let y=d[v];u.push(y.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(t))}let s=e.morphAttributes;for(let d in s){let u=[],v=s[d];for(let x=0,y=v.length;x<y;x++)u.push(v[x].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,u=a.length;d<u;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kg=new oi,$o=new nl,eh=new xo,Jg=new oe,th=new oe,nh=new oe,ih=new oe,Gp=new oe,rh=new oe,Qg=new oe,sh=new oe,An=class extends Jr{constructor(e=new $n,t=new yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){rh.set(0,0,0);for(let c=0,d=s.length;c<d;c++){let u=o[c],v=s[c];u!==0&&(Gp.fromBufferAttribute(v,e),a?rh.addScaledVector(Gp,u):rh.addScaledVector(Gp.sub(t),u))}t.add(rh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(s),$o.copy(e.ray).recast(e.near),!(eh.containsPoint($o.origin)===!1&&($o.intersectSphere(eh,Jg)===null||$o.origin.distanceToSquared(Jg)>(e.far-e.near)**2))&&(Kg.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Kg),!(n.boundingBox!==null&&$o.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$o)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,y=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,A=x.length;w<A;w++){let _=x[w],p=a[_.materialIndex],H=Math.max(_.start,y.start),U=Math.min(o.count,Math.min(_.start+_.count,y.start+y.count));for(let C=H,Q=U;C<Q;C+=3){let $=o.getX(C),te=o.getX(C+1),se=o.getX(C+2);r=ah(this,p,e,n,d,u,v,$,te,se),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let w=Math.max(0,y.start),A=Math.min(o.count,y.start+y.count);for(let _=w,p=A;_<p;_+=3){let H=o.getX(_),U=o.getX(_+1),C=o.getX(_+2);r=ah(this,a,e,n,d,u,v,H,U,C),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,A=x.length;w<A;w++){let _=x[w],p=a[_.materialIndex],H=Math.max(_.start,y.start),U=Math.min(c.count,Math.min(_.start+_.count,y.start+y.count));for(let C=H,Q=U;C<Q;C+=3){let $=C,te=C+1,se=C+2;r=ah(this,p,e,n,d,u,v,$,te,se),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let w=Math.max(0,y.start),A=Math.min(c.count,y.start+y.count);for(let _=w,p=A;_<p;_+=3){let H=_,U=_+1,C=_+2;r=ah(this,a,e,n,d,u,v,H,U,C),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function j3(i,e,t,n,r,s,a,o){let c;if(e.side===Gi?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===_s,o),c===null)return null;sh.copy(o),sh.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(sh);return d<t.near||d>t.far?null:{distance:d,point:sh.clone(),object:i}}function ah(i,e,t,n,r,s,a,o,c,d){i.getVertexPosition(o,th),i.getVertexPosition(c,nh),i.getVertexPosition(d,ih);let u=j3(i,e,t,n,th,nh,ih,Qg);if(u){let v=new oe;po.getBarycoord(Qg,th,nh,ih,v),r&&(u.uv=po.getInterpolatedAttribute(r,o,c,d,v,new at)),s&&(u.uv1=po.getInterpolatedAttribute(s,o,c,d,v,new at)),a&&(u.normal=po.getInterpolatedAttribute(a,o,c,d,v,new oe),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:c,c:d,normal:new oe,materialIndex:0};po.getNormal(th,nh,ih,x.normal),u.face=x,u.barycoord=v}return u}var Bs=class i extends $n{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],d=[],u=[],v=[],x=0,y=0;w("z","y","x",-1,-1,n,t,e,a,s,0),w("z","y","x",1,-1,n,t,-e,a,s,1),w("x","z","y",1,1,e,n,t,r,a,2),w("x","z","y",1,-1,e,n,-t,r,a,3),w("x","y","z",1,-1,e,t,n,r,s,4),w("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ui(d,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(v,2));function w(A,_,p,H,U,C,Q,$,te,se,D){let I=C/te,K=Q/se,ye=C/2,fe=Q/2,_e=$/2,X=te+1,Se=se+1,Ne=0,Me=0,nt=new oe;for(let pt=0;pt<Se;pt++){let We=pt*K-fe;for(let Kt=0;Kt<X;Kt++){let sn=Kt*I-ye;nt[A]=sn*H,nt[_]=We*U,nt[p]=_e,d.push(nt.x,nt.y,nt.z),nt[A]=0,nt[_]=0,nt[p]=$>0?1:-1,u.push(nt.x,nt.y,nt.z),v.push(Kt/te),v.push(1-pt/se),Ne+=1}}for(let pt=0;pt<se;pt++)for(let We=0;We<te;We++){let Kt=x+We+X*pt,sn=x+We+X*(pt+1),Ae=x+(We+1)+X*(pt+1),Ze=x+(We+1)+X*pt;c.push(Kt,sn,Ze),c.push(sn,Ae,Ze),Me+=6}o.addGroup(y,Me,D),y+=Me,x+=Ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Er(i){let e={};for(let t=0;t<i.length;t++){let n=dl(i[t]);for(let r in n)e[r]=n[r]}return e}function ey(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Am(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yn.workingColorSpace}var Va={clone:dl,merge:Er},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Na{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dl(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},il=class extends Jr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oi,this.projectionMatrix=new oi,this.projectionMatrixInverse=new oi,this.coordinateSystem=js}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fo=new oe,jg=new at,e2=new at,Sr=class extends il{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yh*2*Math.atan(Math.tan(Sp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fo.x,fo.y).multiplyScalar(-e/fo.z),fo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fo.x,fo.y).multiplyScalar(-e/fo.z)}getViewSize(e,t){return this.getViewBounds(e,jg,e2),t.subVectors(e2,jg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ql=-90,jl=1,oc=class extends Jr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sr(Ql,jl,e,t);r.layers=this.layers,this.add(r);let s=new Sr(Ql,jl,e,t);s.layers=this.layers,this.add(s);let a=new Sr(Ql,jl,e,t);a.layers=this.layers,this.add(a);let o=new Sr(Ql,jl,e,t);o.layers=this.layers,this.add(o);let c=new Sr(Ql,jl,e,t);c.layers=this.layers,this.add(c);let d=new Sr(Ql,jl,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let d of t)this.remove(d);if(e===js)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_u)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,d,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,y),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Eu=class extends Oi{constructor(e,t,n,r,s,a,o,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:cl,super(e,t,n,r,s,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bs(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:dl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gi,blending:Ns});s.uniforms.tEquirect.value=t;let a=new An(r,s),o=t.minFilter;return t.minFilter===Ss&&(t.minFilter=Bi),new oc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var ka=class extends Jr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cc=class extends Oi{constructor(e=null,t=1,n=1,r,s,a,o,c,d=wr,u=wr,v,x){super(null,a,o,c,d,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wp=new oe,iy=new oe,ry=new kn,Kr=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Wp.subVectors(n,t).cross(iy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ry.getNormalMatrix(e),r=this.coplanarPoint(Wp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yo=new xo,oh=new oe,Tu=class{constructor(e=new Kr,t=new Kr,n=new Kr,r=new Kr,s=new Kr,a=new Kr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=js){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],d=r[4],u=r[5],v=r[6],x=r[7],y=r[8],w=r[9],A=r[10],_=r[11],p=r[12],H=r[13],U=r[14],C=r[15];if(n[0].setComponents(c-s,x-d,_-y,C-p).normalize(),n[1].setComponents(c+s,x+d,_+y,C+p).normalize(),n[2].setComponents(c+a,x+u,_+w,C+H).normalize(),n[3].setComponents(c-a,x-u,_-w,C-H).normalize(),n[4].setComponents(c-o,x-v,_-A,C-U).normalize(),t===js)n[5].setComponents(c+o,x+v,_+A,C+U).normalize();else if(t===_u)n[5].setComponents(o,v,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yo)}intersectsSprite(e){return Yo.center.set(0,0,0),Yo.radius=.7071067811865476,Yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oh.x=r.normal.x>0?e.max.x:e.min.x,oh.y=r.normal.y>0?e.max.y:e.min.y,oh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sh=class extends Na{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ln(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wh=new oe,Eh=new oe,t2=new oi,mu=new nl,lh=new xo,qp=new oe,n2=new oe,Th=class extends Jr{constructor(e=new $n,t=new Sh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)wh.fromBufferAttribute(t,r-1),Eh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=wh.distanceTo(Eh);e.setAttribute("lineDistance",new ui(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(r),lh.radius+=s,e.ray.intersectsSphere(lh)===!1)return;t2.copy(r).invert(),mu.copy(e.ray).applyMatrix4(t2);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let y=Math.max(0,a.start),w=Math.min(u.count,a.start+a.count);for(let A=y,_=w-1;A<_;A+=d){let p=u.getX(A),H=u.getX(A+1),U=ch(this,e,mu,c,p,H);U&&t.push(U)}if(this.isLineLoop){let A=u.getX(w-1),_=u.getX(y),p=ch(this,e,mu,c,A,_);p&&t.push(p)}}else{let y=Math.max(0,a.start),w=Math.min(x.count,a.start+a.count);for(let A=y,_=w-1;A<_;A+=d){let p=ch(this,e,mu,c,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=ch(this,e,mu,c,w-1,y);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ch(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(wh.fromBufferAttribute(a,r),Eh.fromBufferAttribute(a,s),t.distanceSqToSegment(wh,Eh,qp,n2)>n)return;qp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qp);if(!(c<e.near||c>e.far))return{distance:c,point:n2.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var i2=new oe,r2=new oe,Oa=class extends Th{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)i2.fromBufferAttribute(t,r),r2.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+i2.distanceTo(r2);e.setAttribute("lineDistance",new ui(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ah=class extends Na{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ln(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},s2=new oi,em=new nl,uh=new xo,hh=new oe,_o=class extends Jr{constructor(e=new $n,t=new Ah){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(r),uh.radius+=s,e.ray.intersectsSphere(uh)===!1)return;s2.copy(r).invert(),em.copy(e.ray).applyMatrix4(s2);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let x=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let w=x,A=y;w<A;w++){let _=d.getX(w);hh.fromBufferAttribute(v,_),a2(hh,_,c,r,e,t,this)}}else{let x=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count);for(let w=x,A=y;w<A;w++)hh.fromBufferAttribute(v,w),a2(hh,w,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function a2(i,e,t,n,r,s,a){let o=em.distanceSqToPoint(i);if(o<t){let c=new oe;em.closestPointToPoint(i,c),c.applyMatrix4(n);let d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends Jr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au=class extends Oi{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Bi,this.magFilter=s!==void 0?s:Bi,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Ru=class extends Oi{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cu=class extends Oi{constructor(e,t,n,r,s,a,o,c,d,u=Jo){if(u!==Jo&&u!==el)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Jo&&(n=So),n===void 0&&u===el&&(n=hl),super(null,r,s,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wr,this.minFilter=c!==void 0?c:wr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,d;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),d=n[r]-a,d<0)o=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,y=(a-u)/x;return(r+y)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new at:new oe);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new oe,r=[],s=[],a=[],o=new oe,c=new oi;for(let y=0;y<=e;y++){let w=y/e;r[y]=this.getTangentAt(w,new oe)}s[0]=new oe,a[0]=new oe;let d=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=d&&(d=u,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),x<=d&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let y=1;y<=e;y++){if(s[y]=s[y-1].clone(),a[y]=a[y-1].clone(),o.crossVectors(r[y-1],r[y]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(Zn(r[y-1].dot(r[y]),-1,1));s[y].applyMatrix4(c.makeRotationAxis(o,w))}a[y].crossVectors(r[y],s[y])}if(t===!0){let y=Math.acos(Zn(s[0].dot(s[e]),-1,1));y/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(y=-y);for(let w=1;w<=e;w++)s[w].applyMatrix4(c.makeRotationAxis(r[w],y*w)),a[w].crossVectors(r[w],s[w])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uc=class extends ls{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new at){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,y=d-this.aY;c=x*u-y*v+this.aX,d=x*v+y*u+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rh=class extends uc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rm(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,d){r(a,o,d*(o-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,d,u,v){let x=(a-s)/d-(o-s)/(d+u)+(o-a)/u,y=(o-a)/u-(c-a)/(u+v)+(c-o)/v;x*=u,y*=u,r(a,o,x,y)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var fh=new oe,Xp=new Rm,Zp=new Rm,$p=new Rm,Ch=class extends ls{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let d,u;this.closed||o>0?d=r[(o-1)%s]:(fh.subVectors(r[0],r[1]).add(r[0]),d=fh);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(fh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fh),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,w=Math.pow(d.distanceToSquared(v),y),A=Math.pow(v.distanceToSquared(x),y),_=Math.pow(x.distanceToSquared(u),y);A<1e-4&&(A=1),w<1e-4&&(w=A),_<1e-4&&(_=A),Xp.initNonuniformCatmullRom(d.x,v.x,x.x,u.x,w,A,_),Zp.initNonuniformCatmullRom(d.y,v.y,x.y,u.y,w,A,_),$p.initNonuniformCatmullRom(d.z,v.z,x.z,u.z,w,A,_)}else this.curveType==="catmullrom"&&(Xp.initCatmullRom(d.x,v.x,x.x,u.x,this.tension),Zp.initCatmullRom(d.y,v.y,x.y,u.y,this.tension),$p.initCatmullRom(d.z,v.z,x.z,u.z,this.tension));return n.set(Xp.calc(c),Zp.calc(c),$p.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o2(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function sy(i,e){let t=1-i;return t*t*e}function ay(i,e){return 2*(1-i)*i*e}function oy(i,e){return i*i*e}function gu(i,e,t,n){return sy(i,e)+ay(i,t)+oy(i,n)}function ly(i,e){let t=1-i;return t*t*t*e}function cy(i,e){let t=1-i;return 3*t*t*i*e}function uy(i,e){return 3*(1-i)*i*i*e}function hy(i,e){return i*i*i*e}function vu(i,e,t,n,r){return ly(i,e)+cy(i,t)+uy(i,n)+hy(i,r)}var Pu=class extends ls{constructor(e=new at,t=new at,n=new at,r=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new at){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vu(e,r.x,s.x,a.x,o.x),vu(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ph=class extends ls{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vu(e,r.x,s.x,a.x,o.x),vu(e,r.y,s.y,a.y,o.y),vu(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lu=class extends ls{constructor(e=new at,t=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new at){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new at){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends ls{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends ls{constructor(e=new at,t=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new at){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(gu(e,r.x,s.x,a.x),gu(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ih=class extends ls{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(gu(e,r.x,s.x,a.x),gu(e,r.y,s.y,a.y),gu(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zu=class extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new at){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(o2(o,c.x,d.x,u.x,v.x),o2(o,c.y,d.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new at().fromArray(r))}return this}},tm=Object.freeze({__proto__:null,ArcCurve:Rh,CatmullRomCurve3:Ch,CubicBezierCurve:Pu,CubicBezierCurve3:Ph,EllipseCurve:uc,LineCurve:Lu,LineCurve3:Lh,QuadraticBezierCurve:Iu,QuadraticBezierCurve3:Ih,SplineCurve:zu}),zh=class extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new tm[r.type]().fromJSON(r))}return this}},Fu=class extends zh{constructor(e){super(),this.type="Path",this.currentPoint=new at,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lu(this.currentPoint.clone(),new at(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Iu(this.currentPoint.clone(),new at(e,t),new at(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Pu(this.currentPoint.clone(),new at(e,t),new at(n,r),new at(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let d=new uc(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var hc=class i extends $n{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let d=this;r=Math.floor(r),s=Math.floor(s);let u=[],v=[],x=[],y=[],w=0,A=[],_=n/2,p=0;H(),a===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(u),this.setAttribute("position",new ui(v,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(y,2));function H(){let C=new oe,Q=new oe,$=0,te=(t-e)/n;for(let se=0;se<=s;se++){let D=[],I=se/s,K=I*(t-e)+e;for(let ye=0;ye<=r;ye++){let fe=ye/r,_e=fe*c+o,X=Math.sin(_e),Se=Math.cos(_e);Q.x=K*X,Q.y=-I*n+_,Q.z=K*Se,v.push(Q.x,Q.y,Q.z),C.set(X,te,Se).normalize(),x.push(C.x,C.y,C.z),y.push(fe,1-I),D.push(w++)}A.push(D)}for(let se=0;se<r;se++)for(let D=0;D<s;D++){let I=A[D][se],K=A[D+1][se],ye=A[D+1][se+1],fe=A[D][se+1];(e>0||D!==0)&&(u.push(I,K,fe),$+=3),(t>0||D!==s-1)&&(u.push(K,ye,fe),$+=3)}d.addGroup(p,$,0),p+=$}function U(C){let Q=w,$=new at,te=new oe,se=0,D=C===!0?e:t,I=C===!0?1:-1;for(let ye=1;ye<=r;ye++)v.push(0,_*I,0),x.push(0,I,0),y.push(.5,.5),w++;let K=w;for(let ye=0;ye<=r;ye++){let _e=ye/r*c+o,X=Math.cos(_e),Se=Math.sin(_e);te.x=D*Se,te.y=_*I,te.z=D*X,v.push(te.x,te.y,te.z),x.push(0,I,0),$.x=X*.5+.5,$.y=Se*.5*I+.5,y.push($.x,$.y),w++}for(let ye=0;ye<r;ye++){let fe=Q+ye,_e=K+ye;C===!0?u.push(_e,_e+1,fe):u.push(_e+1,_e,fe),se+=3}d.addGroup(p,se,C===!0?1:2),p+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rl=class extends Fu{constructor(e){super(e),this.uuid=xc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Fu().fromJSON(r))}return this}},fy={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Q2(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,d,u,v,x,y;if(n&&(s=vy(i,e,s,t)),i.length>80*t){o=d=i[0],c=u=i[1];for(let w=t;w<r;w+=t)v=i[w],x=i[w+1],v<o&&(o=v),x<c&&(c=x),v>d&&(d=v),x>u&&(u=x);y=Math.max(d-o,u-c),y=y!==0?32767/y:0}return Du(s,a,t,o,c,y,0),a}};function Q2(i,e,t,n,r){let s,a;if(r===Ry(i,e,t,n)>0)for(s=e;s<t;s+=n)a=l2(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=l2(s,i[s],i[s+1],a);return a&&Of(a,a.next)&&(Bu(a),a=a.next),a}function sl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Of(t,t.next)||Pi(t.prev,t,t.next)===0)){if(Bu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Du(i,e,t,n,r,s,a){if(!i)return;!a&&s&&My(i,n,r,s);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,s?py(i,n,r,s):dy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),Bu(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=my(sl(i),e,t),Du(i,e,t,n,r,s,2)):a===2&&gy(i,e,t,n,r,s):Du(sl(i),e,t,n,r,s,1);break}}}function dy(i){let e=i.prev,t=i,n=i.next;if(Pi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,d=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<c?o<d?o:d:c<d?c:d,x=r>s?r>a?r:a:s>a?s:a,y=o>c?o>d?o:d:c>d?c:d,w=n.next;for(;w!==e;){if(w.x>=u&&w.x<=x&&w.y>=v&&w.y<=y&&ec(r,o,s,c,a,d,w.x,w.y)&&Pi(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function py(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Pi(r,s,a)>=0)return!1;let o=r.x,c=s.x,d=a.x,u=r.y,v=s.y,x=a.y,y=o<c?o<d?o:d:c<d?c:d,w=u<v?u<x?u:x:v<x?v:x,A=o>c?o>d?o:d:c>d?c:d,_=u>v?u>x?u:x:v>x?v:x,p=nm(y,w,e,t,n),H=nm(A,_,e,t,n),U=i.prevZ,C=i.nextZ;for(;U&&U.z>=p&&C&&C.z<=H;){if(U.x>=y&&U.x<=A&&U.y>=w&&U.y<=_&&U!==r&&U!==a&&ec(o,u,c,v,d,x,U.x,U.y)&&Pi(U.prev,U,U.next)>=0||(U=U.prevZ,C.x>=y&&C.x<=A&&C.y>=w&&C.y<=_&&C!==r&&C!==a&&ec(o,u,c,v,d,x,C.x,C.y)&&Pi(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;U&&U.z>=p;){if(U.x>=y&&U.x<=A&&U.y>=w&&U.y<=_&&U!==r&&U!==a&&ec(o,u,c,v,d,x,U.x,U.y)&&Pi(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;C&&C.z<=H;){if(C.x>=y&&C.x<=A&&C.y>=w&&C.y<=_&&C!==r&&C!==a&&ec(o,u,c,v,d,x,C.x,C.y)&&Pi(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function my(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Of(r,s)&&j2(r,n,n.next,s)&&Uu(r,s)&&Uu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Bu(n),Bu(n.next),n=i=s),n=n.next}while(n!==i);return sl(n)}function gy(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ey(a,o)){let c=ev(a,o);a=sl(a,a.next),c=sl(c,c.next),Du(a,e,t,n,r,s,0),Du(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function vy(i,e,t,n){let r=[],s,a,o,c,d;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,d=Q2(i,o,c,n,!1),d===d.next&&(d.steiner=!0),r.push(wy(d));for(r.sort(xy),s=0;s<r.length;s++)t=yy(r[s],t);return t}function xy(i,e){return i.x-e.x}function yy(i,e){let t=_y(i,e);if(!t)return e;let n=ev(t,i);return sl(n,n.next),sl(t,t.next)}function _y(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,d=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&ec(a<d?s:n,a,c,d,a<d?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Uu(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&by(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function by(i,e){return Pi(i.prev,i,e.prev)<0&&Pi(e.next,i,i.next)<0}function My(i,e,t,n){let r=i;do r.z===0&&(r.z=nm(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Sy(r)}function Sy(i){let e,t,n,r,s,a,o,c,d=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,d*=2}while(a>1);return i}function nm(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ec(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ey(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ty(i,e)&&(Uu(i,e)&&Uu(e,i)&&Ay(i,e)&&(Pi(i.prev,i,e.prev)||Pi(i,e.prev,e))||Of(i,e)&&Pi(i.prev,i,i.next)>0&&Pi(e.prev,e,e.next)>0)}function Pi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Of(i,e){return i.x===e.x&&i.y===e.y}function j2(i,e,t,n){let r=ph(Pi(i,e,t)),s=ph(Pi(i,e,n)),a=ph(Pi(t,n,i)),o=ph(Pi(t,n,e));return!!(r!==s&&a!==o||r===0&&dh(i,t,e)||s===0&&dh(i,n,e)||a===0&&dh(t,i,n)||o===0&&dh(t,e,n))}function dh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ph(i){return i>0?1:i<0?-1:0}function Ty(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&j2(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uu(i,e){return Pi(i.prev,i,i.next)<0?Pi(i,e,i.next)>=0&&Pi(i,i.prev,e)>=0:Pi(i,e,i.prev)<0||Pi(i,i.next,e)<0}function Ay(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ev(i,e){let t=new im(i.i,i.x,i.y),n=new im(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function l2(i,e,t,n){let r=new im(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Bu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function im(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var nc=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];c2(e),u2(n,e);let a=e.length;t.forEach(c2);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,u2(n,t[c]);let o=fy.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function c2(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function u2(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fc=class i extends $n{constructor(e=new rl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new ui(r,3)),this.setAttribute("uv",new ui(s,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:y-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,H=t.UVGenerator!==void 0?t.UVGenerator:Cy,U,C=!1,Q,$,te,se;p&&(U=p.getSpacedPoints(u),C=!0,x=!1,Q=p.computeFrenetFrames(u,!1),$=new oe,te=new oe,se=new oe),x||(_=0,y=0,w=0,A=0);let D=o.extractPoints(d),I=D.shape,K=D.holes;if(!nc.isClockWise(I)){I=I.reverse();for(let Ie=0,ot=K.length;Ie<ot;Ie++){let V=K[Ie];nc.isClockWise(V)&&(K[Ie]=V.reverse())}}let fe=nc.triangulateShape(I,K),_e=I;for(let Ie=0,ot=K.length;Ie<ot;Ie++){let V=K[Ie];I=I.concat(V)}function X(Ie,ot,V){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ie.clone().addScaledVector(ot,V)}let Se=I.length,Ne=fe.length;function Me(Ie,ot,V){let $t,qe,Ot,dt=Ie.x-ot.x,fn=Ie.y-ot.y,Lt=V.x-Ie.x,N=V.y-Ie.y,P=dt*dt+fn*fn,he=dt*N-fn*Lt;if(Math.abs(he)>Number.EPSILON){let Ce=Math.sqrt(P),Ge=Math.sqrt(Lt*Lt+N*N),Ue=ot.x-fn/Ce,vt=ot.y+dt/Ce,bt=V.x-N/Ge,Mt=V.y+Lt/Ge,Bn=((bt-Ue)*N-(Mt-vt)*Lt)/(dt*N-fn*Lt);$t=Ue+dt*Bn-Ie.x,qe=vt+fn*Bn-Ie.y;let ve=$t*$t+qe*qe;if(ve<=2)return new at($t,qe);Ot=Math.sqrt(ve/2)}else{let Ce=!1;dt>Number.EPSILON?Lt>Number.EPSILON&&(Ce=!0):dt<-Number.EPSILON?Lt<-Number.EPSILON&&(Ce=!0):Math.sign(fn)===Math.sign(N)&&(Ce=!0),Ce?($t=-fn,qe=dt,Ot=Math.sqrt(P)):($t=dt,qe=fn,Ot=Math.sqrt(P/2))}return new at($t/Ot,qe/Ot)}let nt=[];for(let Ie=0,ot=_e.length,V=ot-1,$t=Ie+1;Ie<ot;Ie++,V++,$t++)V===ot&&(V=0),$t===ot&&($t=0),nt[Ie]=Me(_e[Ie],_e[V],_e[$t]);let pt=[],We,Kt=nt.concat();for(let Ie=0,ot=K.length;Ie<ot;Ie++){let V=K[Ie];We=[];for(let $t=0,qe=V.length,Ot=qe-1,dt=$t+1;$t<qe;$t++,Ot++,dt++)Ot===qe&&(Ot=0),dt===qe&&(dt=0),We[$t]=Me(V[$t],V[Ot],V[dt]);pt.push(We),Kt=Kt.concat(We)}for(let Ie=0;Ie<_;Ie++){let ot=Ie/_,V=y*Math.cos(ot*Math.PI/2),$t=w*Math.sin(ot*Math.PI/2)+A;for(let qe=0,Ot=_e.length;qe<Ot;qe++){let dt=X(_e[qe],nt[qe],$t);it(dt.x,dt.y,-V)}for(let qe=0,Ot=K.length;qe<Ot;qe++){let dt=K[qe];We=pt[qe];for(let fn=0,Lt=dt.length;fn<Lt;fn++){let N=X(dt[fn],We[fn],$t);it(N.x,N.y,-V)}}}let sn=w+A;for(let Ie=0;Ie<Se;Ie++){let ot=x?X(I[Ie],Kt[Ie],sn):I[Ie];C?(te.copy(Q.normals[0]).multiplyScalar(ot.x),$.copy(Q.binormals[0]).multiplyScalar(ot.y),se.copy(U[0]).add(te).add($),it(se.x,se.y,se.z)):it(ot.x,ot.y,0)}for(let Ie=1;Ie<=u;Ie++)for(let ot=0;ot<Se;ot++){let V=x?X(I[ot],Kt[ot],sn):I[ot];C?(te.copy(Q.normals[Ie]).multiplyScalar(V.x),$.copy(Q.binormals[Ie]).multiplyScalar(V.y),se.copy(U[Ie]).add(te).add($),it(se.x,se.y,se.z)):it(V.x,V.y,v/u*Ie)}for(let Ie=_-1;Ie>=0;Ie--){let ot=Ie/_,V=y*Math.cos(ot*Math.PI/2),$t=w*Math.sin(ot*Math.PI/2)+A;for(let qe=0,Ot=_e.length;qe<Ot;qe++){let dt=X(_e[qe],nt[qe],$t);it(dt.x,dt.y,v+V)}for(let qe=0,Ot=K.length;qe<Ot;qe++){let dt=K[qe];We=pt[qe];for(let fn=0,Lt=dt.length;fn<Lt;fn++){let N=X(dt[fn],We[fn],$t);C?it(N.x,N.y+U[u-1].y,U[u-1].x+V):it(N.x,N.y,v+V)}}}Ae(),Ze();function Ae(){let Ie=r.length/3;if(x){let ot=0,V=Se*ot;for(let $t=0;$t<Ne;$t++){let qe=fe[$t];en(qe[2]+V,qe[1]+V,qe[0]+V)}ot=u+_*2,V=Se*ot;for(let $t=0;$t<Ne;$t++){let qe=fe[$t];en(qe[0]+V,qe[1]+V,qe[2]+V)}}else{for(let ot=0;ot<Ne;ot++){let V=fe[ot];en(V[2],V[1],V[0])}for(let ot=0;ot<Ne;ot++){let V=fe[ot];en(V[0]+Se*u,V[1]+Se*u,V[2]+Se*u)}}n.addGroup(Ie,r.length/3-Ie,0)}function Ze(){let Ie=r.length/3,ot=0;xt(_e,ot),ot+=_e.length;for(let V=0,$t=K.length;V<$t;V++){let qe=K[V];xt(qe,ot),ot+=qe.length}n.addGroup(Ie,r.length/3-Ie,1)}function xt(Ie,ot){let V=Ie.length;for(;--V>=0;){let $t=V,qe=V-1;qe<0&&(qe=Ie.length-1);for(let Ot=0,dt=u+_*2;Ot<dt;Ot++){let fn=Se*Ot,Lt=Se*(Ot+1),N=ot+$t+fn,P=ot+qe+fn,he=ot+qe+Lt,Ce=ot+$t+Lt;an(N,P,he,Ce)}}}function it(Ie,ot,V){c.push(Ie),c.push(ot),c.push(V)}function en(Ie,ot,V){Vt(Ie),Vt(ot),Vt(V);let $t=r.length/3,qe=H.generateTopUV(n,r,$t-3,$t-2,$t-1);Un(qe[0]),Un(qe[1]),Un(qe[2])}function an(Ie,ot,V,$t){Vt(Ie),Vt(ot),Vt($t),Vt(ot),Vt(V),Vt($t);let qe=r.length/3,Ot=H.generateSideWallUV(n,r,qe-6,qe-3,qe-2,qe-1);Un(Ot[0]),Un(Ot[1]),Un(Ot[3]),Un(Ot[1]),Un(Ot[2]),Un(Ot[3])}function Vt(Ie){r.push(c[Ie*3+0]),r.push(c[Ie*3+1]),r.push(c[Ie*3+2])}function Un(Ie){s.push(Ie.x),s.push(Ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Py(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tm[r.type]().fromJSON(r)),new i(n,e.options)}},Cy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[r*3],u=e[r*3+1];return[new at(s,a),new at(o,c),new at(d,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],y=e[r*3+1],w=e[r*3+2],A=e[s*3],_=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new at(a,1-c),new at(d,1-v),new at(x,1-w),new at(A,1-p)]:[new at(o,1-c),new at(u,1-v),new at(y,1-w),new at(_,1-p)]}};function Py(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class i extends $n{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),d=o+1,u=c+1,v=e/o,x=t/c,y=[],w=[],A=[],_=[];for(let p=0;p<u;p++){let H=p*x-a;for(let U=0;U<d;U++){let C=U*v-s;w.push(C,-H,0),A.push(0,0,1),_.push(U/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let H=0;H<o;H++){let U=H+d*p,C=H+d*(p+1),Q=H+1+d*(p+1),$=H+1+d*p;y.push(U,C,$),y.push(C,Q,$)}this.setIndex(y),this.setAttribute("position",new ui(w,3)),this.setAttribute("normal",new ui(A,3)),this.setAttribute("uv",new ui(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var dc=class i extends $n{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],v=new oe,x=new oe,y=[],w=[],A=[],_=[];for(let p=0;p<=n;p++){let H=[],U=p/n,C=0;p===0&&a===0?C=.5/t:p===n&&c===Math.PI&&(C=-.5/t);for(let Q=0;Q<=t;Q++){let $=Q/t;v.x=-e*Math.cos(r+$*s)*Math.sin(a+U*o),v.y=e*Math.cos(a+U*o),v.z=e*Math.sin(r+$*s)*Math.sin(a+U*o),w.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),_.push($+C,1-U),H.push(d++)}u.push(H)}for(let p=0;p<n;p++)for(let H=0;H<t;H++){let U=u[p][H+1],C=u[p][H],Q=u[p+1][H],$=u[p+1][H+1];(p!==0||a>0)&&y.push(U,C,$),(p!==n-1||c<Math.PI)&&y.push(C,Q,$)}this.setIndex(y),this.setAttribute("position",new ui(w,3)),this.setAttribute("normal",new ui(A,3)),this.setAttribute("uv",new ui(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nu=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fh=class extends Na{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dh=class extends Na{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ly(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var al=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uh=class extends al{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yp,endingEnd:Yp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kp:s=e,o=2*t-n;break;case Jp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kp:a=e,c=2*n-t;break;case Jp:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let d=(n-t)*.5,u=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,y=this._weightNext,w=(n-t)/(r-t),A=w*w,_=A*w,p=-x*_+2*x*A-x*w,H=(1+x)*_+(-1.5-2*x)*A+(-.5+x)*w+1,U=(-1-y)*_+(1.5+y)*A+.5*w,C=y*_-y*A;for(let Q=0;Q!==o;++Q)s[Q]=p*a[u+Q]+H*a[d+Q]+U*a[c+Q]+C*a[v+Q];return s}},Bh=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[d+x]*v+a[c+x]*u;return s}},Nh=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ms=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mh(t,this.TimeBufferType),this.values=mh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mh(e.times,Array),values:mh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xu:t=this.InterpolantFactoryMethodDiscrete;break;case xh:t=this.InterpolantFactoryMethodLinear;break;case gh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xu;case this.InterpolantFactoryMethodLinear:return xh;case this.InterpolantFactoryMethodSmooth:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Ly(r))for(let o=0,c=r.length;o!==c;++o){let d=r[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gh,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(r)c=!0;else{let v=o*n,x=v-n,y=v+n;for(let w=0;w!==n;++w){let A=t[v+w];if(A!==t[x+w]||A!==t[y+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let y=0;y!==n;++y)t[x+y]=t[v+y]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ms.prototype.TimeBufferType=Float32Array;Ms.prototype.ValueBufferType=Float32Array;Ms.prototype.DefaultInterpolation=xh;var bo=class extends Ms{constructor(e,t,n){super(e,t,n)}};bo.prototype.ValueTypeName="bool";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=xu;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Ms{};kh.prototype.ValueTypeName="color";var Oh=class extends Ms{};Oh.prototype.ValueTypeName="number";var Hh=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),d=e*o;for(let u=d+o;d!==u;d+=4)Ei.slerpFlat(s,0,a,d-o,a,d,c);return s}},ku=class extends Ms{InterpolantFactoryMethodLinear(e){return new Hh(this.times,this.values,this.getValueSize(),e)}};ku.prototype.ValueTypeName="quaternion";ku.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Ms{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName="string";Mo.prototype.ValueBufferType=Array;Mo.prototype.DefaultInterpolation=xu;Mo.prototype.InterpolantFactoryMethodLinear=void 0;Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Ms{};Vh.prototype.ValueTypeName="vector";var rm={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gh=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return d.push(u,v),this},this.removeHandler=function(u){let v=d.indexOf(u);return v!==-1&&d.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=d.length;v<x;v+=2){let y=d[v],w=d[v+1];if(y.global&&(y.lastIndex=0),y.test(u))return w}return null}}},tv=new Gh,pc=class{constructor(e){this.manager=e!==void 0?e:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wh=class extends pc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=rm.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=sc("img");function c(){u(),rm.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ou=class extends pc{constructor(e){super(e)}load(e,t,n,r){let s=new Oi,a=new Wh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var mc=class extends il{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qh=class extends Sr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ol=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=h2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=h2();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function h2(){return performance.now()}var Cm="\\[\\]\\.:\\/",Iy=new RegExp("["+Cm+"]","g"),Pm="[^"+Cm+"]",zy="[^"+Cm.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",Pm),Dy=/(WCOD+)?/.source.replace("WCOD",zy),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pm),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pm),Ny=new RegExp("^"+Fy+Dy+Uy+By+"$"),ky=["material","materials","bones","map"],sm=class{constructor(e,t,n){let r=n||Si.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Si=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ky.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Si.Composite=sm;Si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Si.prototype.GetterByBindingType=[Si.prototype._getValue_direct,Si.prototype._getValue_array,Si.prototype._getValue_arrayElement,Si.prototype._getValue_toArray];Si.prototype.SetterByBindingTypeAndVersioning=[[Si.prototype._setValue_direct,Si.prototype._setValue_direct_setNeedsUpdate,Si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_array,Si.prototype._setValue_array_setNeedsUpdate,Si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_arrayElement,Si.prototype._setValue_arrayElement_setNeedsUpdate,Si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_fromArray,Si.prototype._setValue_fromArray_setNeedsUpdate,Si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lw=new Float32Array(1);var f2=new oi,ll=class{constructor(e,t,n=0,r=1/0){this.ray=new nl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return f2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(f2),this}intersectObject(e,t=!0,n=[]){return am(e,this,n,t),n.sort(d2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)am(e[r],this,n,t);return n.sort(d2),n}};function d2(i,e){return i.distance-e.distance}function am(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)am(s[a],e,t,!0)}}function Lm(i,e,t,n){let r=Oy(n);switch(t){case vm:return i*e;case ym:return i*e;case _m:return i*e*2;case bm:return i*e/r.components*r.byteLength;case hf:return i*e/r.components*r.byteLength;case Mm:return i*e*2/r.components*r.byteLength;case ff:return i*e*2/r.components*r.byteLength;case xm:return i*e*3/r.components*r.byteLength;case Qr:return i*e*4/r.components*r.byteLength;case df:return i*e*4/r.components*r.byteLength;case Gu:case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qu:case Xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mf:case vf:return Math.max(i,16)*Math.max(e,8)/4;case pf:case gf:return Math.max(i,8)*Math.max(e,8)/2;case xf:case yf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Af:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case If:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ff:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zu:case Df:case Uf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sm:case Bf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nf:case kf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(i){switch(i){case ia:case pm:return{byteLength:1,components:1};case vc:case mm:case Wi:return{byteLength:2,components:1};case cf:case uf:return{byteLength:2,components:4};case So:case lf:case ws:return{byteLength:4,components:1};case gm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Tv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function jy(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,v=d.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,d,u),o.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let u=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,u);else{v.sort((y,w)=>y.start-w.start);let x=0;for(let y=1;y<v.length;y++){let w=v[x],A=v[y];A.start<=w.start+w.count+1?w.count=Math.max(w.count,A.start+A.count-w.start):(++x,v[x]=A)}v.length=x+1;for(let y=0,w=v.length;y<w;y++){let A=v[y];i.bufferSubData(d,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:s,update:a}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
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
#endif`,o_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S_=`#define PI 3.141592653589793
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
} // validated`,w_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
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
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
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
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,Q_=`struct PhysicalMaterial {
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
}`,j_=`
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
#endif`,e5=`#if defined( RE_IndirectDiffuse )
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
#endif`,t5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n5=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i5=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r5=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s5=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c5=`#if defined( USE_POINTS_UV )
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
#endif`,u5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m5=`#ifdef USE_MORPHTARGETS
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
#endif`,g5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M5=`#ifdef USE_NORMALMAP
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
#endif`,S5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N5=`float getShadowMask() {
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
}`,k5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O5=`#ifdef USE_SKINNING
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
#endif`,H5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V5=`#ifdef USE_SKINNING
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
#endif`,G5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z5=`#ifdef USE_TRANSMISSION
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
#endif`,$5=`#ifdef USE_TRANSMISSION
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
#endif`,Y5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eb=`uniform sampler2D t2D;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,ab=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,lb=`#define DISTANCE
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#define LAMBERT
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
}`,gb=`#define LAMBERT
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
}`,vb=`#define MATCAP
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
}`,xb=`#define MATCAP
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
}`,yb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,bb=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,Sb=`#define STANDARD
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
}`,wb=`#define STANDARD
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
}`,Eb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,Lb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Wn={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:r_,alphatest_pars_fragment:s_,aomap_fragment:a_,aomap_pars_fragment:o_,batching_pars_vertex:l_,batching_vertex:c_,begin_vertex:u_,beginnormal_vertex:h_,bsdfs:f_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:v_,clipping_planes_vertex:x_,color_fragment:y_,color_pars_fragment:__,color_pars_vertex:b_,color_vertex:M_,common:S_,cube_uv_reflection_fragment:w_,defaultnormal_vertex:E_,displacementmap_pars_vertex:T_,displacementmap_vertex:A_,emissivemap_fragment:R_,emissivemap_pars_fragment:C_,colorspace_fragment:P_,colorspace_pars_fragment:L_,envmap_fragment:I_,envmap_common_pars_fragment:z_,envmap_pars_fragment:F_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:X_,envmap_vertex:U_,fog_vertex:B_,fog_pars_vertex:N_,fog_fragment:k_,fog_pars_fragment:O_,gradientmap_pars_fragment:H_,lightmap_pars_fragment:V_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:W_,lights_pars_begin:q_,lights_toon_fragment:Z_,lights_toon_pars_fragment:$_,lights_phong_fragment:Y_,lights_phong_pars_fragment:K_,lights_physical_fragment:J_,lights_physical_pars_fragment:Q_,lights_fragment_begin:j_,lights_fragment_maps:e5,lights_fragment_end:t5,logdepthbuf_fragment:n5,logdepthbuf_pars_fragment:i5,logdepthbuf_pars_vertex:r5,logdepthbuf_vertex:s5,map_fragment:a5,map_pars_fragment:o5,map_particle_fragment:l5,map_particle_pars_fragment:c5,metalnessmap_fragment:u5,metalnessmap_pars_fragment:h5,morphinstance_vertex:f5,morphcolor_vertex:d5,morphnormal_vertex:p5,morphtarget_pars_vertex:m5,morphtarget_vertex:g5,normal_fragment_begin:v5,normal_fragment_maps:x5,normal_pars_fragment:y5,normal_pars_vertex:_5,normal_vertex:b5,normalmap_pars_fragment:M5,clearcoat_normal_fragment_begin:S5,clearcoat_normal_fragment_maps:w5,clearcoat_pars_fragment:E5,iridescence_pars_fragment:T5,opaque_fragment:A5,packing:R5,premultiplied_alpha_fragment:C5,project_vertex:P5,dithering_fragment:L5,dithering_pars_fragment:I5,roughnessmap_fragment:z5,roughnessmap_pars_fragment:F5,shadowmap_pars_fragment:D5,shadowmap_pars_vertex:U5,shadowmap_vertex:B5,shadowmask_pars_fragment:N5,skinbase_vertex:k5,skinning_pars_vertex:O5,skinning_vertex:H5,skinnormal_vertex:V5,specularmap_fragment:G5,specularmap_pars_fragment:W5,tonemapping_fragment:q5,tonemapping_pars_fragment:X5,transmission_fragment:Z5,transmission_pars_fragment:$5,uv_pars_fragment:Y5,uv_pars_vertex:K5,uv_vertex:J5,worldpos_vertex:Q5,background_vert:j5,background_frag:eb,backgroundCube_vert:tb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:rb,depth_vert:sb,depth_frag:ab,distanceRGBA_vert:ob,distanceRGBA_frag:lb,equirect_vert:cb,equirect_frag:ub,linedashed_vert:hb,linedashed_frag:fb,meshbasic_vert:db,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:xb,meshnormal_vert:yb,meshnormal_frag:_b,meshphong_vert:bb,meshphong_frag:Mb,meshphysical_vert:Sb,meshphysical_frag:wb,meshtoon_vert:Eb,meshtoon_frag:Tb,points_vert:Ab,points_frag:Rb,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:Lb,sprite_frag:Ib},Ut={common:{diffuse:{value:new Ln(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kn}},envmap:{envMap:{value:null},envMapRotation:{value:new kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kn},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ln(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ln(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0},uvTransform:{value:new kn}},sprite:{diffuse:{value:new Ln(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}}},ra={basic:{uniforms:Er([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Wn.meshbasic_vert,fragmentShader:Wn.meshbasic_frag},lambert:{uniforms:Er([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ln(0)}}]),vertexShader:Wn.meshlambert_vert,fragmentShader:Wn.meshlambert_frag},phong:{uniforms:Er([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ln(0)},specular:{value:new Ln(1118481)},shininess:{value:30}}]),vertexShader:Wn.meshphong_vert,fragmentShader:Wn.meshphong_frag},standard:{uniforms:Er([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ln(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wn.meshphysical_vert,fragmentShader:Wn.meshphysical_frag},toon:{uniforms:Er([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ln(0)}}]),vertexShader:Wn.meshtoon_vert,fragmentShader:Wn.meshtoon_frag},matcap:{uniforms:Er([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Wn.meshmatcap_vert,fragmentShader:Wn.meshmatcap_frag},points:{uniforms:Er([Ut.points,Ut.fog]),vertexShader:Wn.points_vert,fragmentShader:Wn.points_frag},dashed:{uniforms:Er([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wn.linedashed_vert,fragmentShader:Wn.linedashed_frag},depth:{uniforms:Er([Ut.common,Ut.displacementmap]),vertexShader:Wn.depth_vert,fragmentShader:Wn.depth_frag},normal:{uniforms:Er([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wn.meshnormal_vert,fragmentShader:Wn.meshnormal_frag},sprite:{uniforms:Er([Ut.sprite,Ut.fog]),vertexShader:Wn.sprite_vert,fragmentShader:Wn.sprite_frag},background:{uniforms:{uvTransform:{value:new kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wn.background_vert,fragmentShader:Wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kn}},vertexShader:Wn.backgroundCube_vert,fragmentShader:Wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wn.cube_vert,fragmentShader:Wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wn.equirect_vert,fragmentShader:Wn.equirect_frag},distanceRGBA:{uniforms:Er([Ut.common,Ut.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wn.distanceRGBA_vert,fragmentShader:Wn.distanceRGBA_frag},shadow:{uniforms:Er([Ut.lights,Ut.fog,{color:{value:new Ln(0)},opacity:{value:1}}]),vertexShader:Wn.shadow_vert,fragmentShader:Wn.shadow_frag}};ra.physical={uniforms:Er([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kn},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kn},sheen:{value:0},sheenColor:{value:new Ln(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kn},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kn},attenuationDistance:{value:0},attenuationColor:{value:new Ln(0)},specularColor:{value:new Ln(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kn},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kn}}]),vertexShader:Wn.meshphysical_vert,fragmentShader:Wn.meshphysical_frag};var Hf={r:0,b:0,g:0},pl=new os,zb=new oi;function Fb(i,e,t,n,r,s,a){let o=new Ln(0),c=s===!0?0:1,d,u,v=null,x=0,y=null;function w(U){let C=U.isScene===!0?U.background:null;return C&&C.isTexture&&(C=(U.backgroundBlurriness>0?t:e).get(C)),C}function A(U){let C=!1,Q=w(U);Q===null?p(o,c):Q&&Q.isColor&&(p(Q,1),C=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(U,C){let Q=w(C);Q&&(Q.isCubeTexture||Q.mapping===Hu)?(u===void 0&&(u=new An(new Bs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:dl(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function($,te,se){this.matrixWorld.copyPosition(se.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pl.copy(C.backgroundRotation),pl.x*=-1,pl.y*=-1,pl.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(pl.y*=-1,pl.z*=-1),u.material.uniforms.envMap.value=Q,u.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(pl)),u.material.toneMapped=Yn.getTransfer(Q.colorSpace)!==ai,(v!==Q||x!==Q.version||y!==i.toneMapping)&&(u.material.needsUpdate=!0,v=Q,x=Q.version,y=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null)):Q&&Q.isTexture&&(d===void 0&&(d=new An(new vi(2,2),new rn({name:"BackgroundMaterial",uniforms:dl(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=Q,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=Yn.getTransfer(Q.colorSpace)!==ai,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),d.material.uniforms.uvTransform.value.copy(Q.matrix),(v!==Q||x!==Q.version||y!==i.toneMapping)&&(d.material.needsUpdate=!0,v=Q,x=Q.version,y=i.toneMapping),d.layers.enableAll(),U.unshift(d,d.geometry,d.material,0,0,null))}function p(U,C){U.getRGB(Hf,Am(i)),n.buffers.color.setClear(Hf.r,Hf.g,Hf.b,C,a)}function H(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,C=1){o.set(U),c=C,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,p(o,c)},render:A,addToRenderList:_,dispose:H}}function Db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(I,K,ye,fe,_e){let X=!1,Se=v(fe,ye,K);s!==Se&&(s=Se,d(s.object)),X=y(I,fe,ye,_e),X&&w(I,fe,ye,_e),_e!==null&&e.update(_e,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,C(I,K,ye,fe),_e!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_e).buffer))}function c(){return i.createVertexArray()}function d(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function v(I,K,ye){let fe=ye.wireframe===!0,_e=n[I.id];_e===void 0&&(_e={},n[I.id]=_e);let X=_e[K.id];X===void 0&&(X={},_e[K.id]=X);let Se=X[fe];return Se===void 0&&(Se=x(c()),X[fe]=Se),Se}function x(I){let K=[],ye=[],fe=[];for(let _e=0;_e<t;_e++)K[_e]=0,ye[_e]=0,fe[_e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ye,attributeDivisors:fe,object:I,attributes:{},index:null}}function y(I,K,ye,fe){let _e=s.attributes,X=K.attributes,Se=0,Ne=ye.getAttributes();for(let Me in Ne)if(Ne[Me].location>=0){let pt=_e[Me],We=X[Me];if(We===void 0&&(Me==="instanceMatrix"&&I.instanceMatrix&&(We=I.instanceMatrix),Me==="instanceColor"&&I.instanceColor&&(We=I.instanceColor)),pt===void 0||pt.attribute!==We||We&&pt.data!==We.data)return!0;Se++}return s.attributesNum!==Se||s.index!==fe}function w(I,K,ye,fe){let _e={},X=K.attributes,Se=0,Ne=ye.getAttributes();for(let Me in Ne)if(Ne[Me].location>=0){let pt=X[Me];pt===void 0&&(Me==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),Me==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor));let We={};We.attribute=pt,pt&&pt.data&&(We.data=pt.data),_e[Me]=We,Se++}s.attributes=_e,s.attributesNum=Se,s.index=fe}function A(){let I=s.newAttributes;for(let K=0,ye=I.length;K<ye;K++)I[K]=0}function _(I){p(I,0)}function p(I,K){let ye=s.newAttributes,fe=s.enabledAttributes,_e=s.attributeDivisors;ye[I]=1,fe[I]===0&&(i.enableVertexAttribArray(I),fe[I]=1),_e[I]!==K&&(i.vertexAttribDivisor(I,K),_e[I]=K)}function H(){let I=s.newAttributes,K=s.enabledAttributes;for(let ye=0,fe=K.length;ye<fe;ye++)K[ye]!==I[ye]&&(i.disableVertexAttribArray(ye),K[ye]=0)}function U(I,K,ye,fe,_e,X,Se){Se===!0?i.vertexAttribIPointer(I,K,ye,_e,X):i.vertexAttribPointer(I,K,ye,fe,_e,X)}function C(I,K,ye,fe){A();let _e=fe.attributes,X=ye.getAttributes(),Se=K.defaultAttributeValues;for(let Ne in X){let Me=X[Ne];if(Me.location>=0){let nt=_e[Ne];if(nt===void 0&&(Ne==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),Ne==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){let pt=nt.normalized,We=nt.itemSize,Kt=e.get(nt);if(Kt===void 0)continue;let sn=Kt.buffer,Ae=Kt.type,Ze=Kt.bytesPerElement,xt=Ae===i.INT||Ae===i.UNSIGNED_INT||nt.gpuType===lf;if(nt.isInterleavedBufferAttribute){let it=nt.data,en=it.stride,an=nt.offset;if(it.isInstancedInterleavedBuffer){for(let Vt=0;Vt<Me.locationSize;Vt++)p(Me.location+Vt,it.meshPerAttribute);I.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Vt=0;Vt<Me.locationSize;Vt++)_(Me.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,sn);for(let Vt=0;Vt<Me.locationSize;Vt++)U(Me.location+Vt,We/Me.locationSize,Ae,pt,en*Ze,(an+We/Me.locationSize*Vt)*Ze,xt)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<Me.locationSize;it++)p(Me.location+it,nt.meshPerAttribute);I.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<Me.locationSize;it++)_(Me.location+it);i.bindBuffer(i.ARRAY_BUFFER,sn);for(let it=0;it<Me.locationSize;it++)U(Me.location+it,We/Me.locationSize,Ae,pt,We*Ze,We/Me.locationSize*it*Ze,xt)}}else if(Se!==void 0){let pt=Se[Ne];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Me.location,pt);break;case 3:i.vertexAttrib3fv(Me.location,pt);break;case 4:i.vertexAttrib4fv(Me.location,pt);break;default:i.vertexAttrib1fv(Me.location,pt)}}}}H()}function Q(){se();for(let I in n){let K=n[I];for(let ye in K){let fe=K[ye];for(let _e in fe)u(fe[_e].object),delete fe[_e];delete K[ye]}delete n[I]}}function $(I){if(n[I.id]===void 0)return;let K=n[I.id];for(let ye in K){let fe=K[ye];for(let _e in fe)u(fe[_e].object),delete fe[_e];delete K[ye]}delete n[I.id]}function te(I){for(let K in n){let ye=n[K];if(ye[I.id]===void 0)continue;let fe=ye[I.id];for(let _e in fe)u(fe[_e].object),delete fe[_e];delete ye[I.id]}}function se(){D(),a=!0,s!==r&&(s=r,d(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:se,resetDefaultState:D,dispose:Q,releaseStatesOfGeometry:$,releaseStatesOfProgram:te,initAttributes:A,enableAttribute:_,disableUnusedAttributes:H}}function Ub(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,v){v!==0&&(i.drawArraysInstanced(n,d,u,v),t.update(u,n,v))}function o(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,v);let y=0;for(let w=0;w<v;w++)y+=u[w];t.update(y,n,1)}function c(d,u,v,x){if(v===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let w=0;w<d.length;w++)a(d[w],u[w],x[w]);else{y.multiDrawArraysInstancedWEBGL(n,d,0,u,0,x,0,v);let w=0;for(let A=0;A<v;A++)w+=u[A]*x[A];t.update(w,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(te.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(te){return!(te!==Qr&&n.convert(te)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(te){let se=te===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(te!==ia&&n.convert(te)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&te!==ws&&!se)}function c(te){if(te==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";te="mediump"}return te==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),H=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Q=w>0,$=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:H,maxVaryings:U,maxFragmentUniforms:C,vertexTextures:Q,maxSamples:$}}function Nb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Kr,o=new kn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let y=v.length!==0||x||n!==0||r;return r=x,n=v.length,y},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,y){let w=v.clippingPlanes,A=v.clipIntersection,_=v.clipShadows,p=i.get(v);if(!r||w===null||w.length===0||s&&!_)s?u(null):d();else{let H=s?0:n,U=H*4,C=p.clippingState||null;c.value=C,C=u(w,x,U,y);for(let Q=0;Q!==U;++Q)C[Q]=t[Q];p.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=H}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,y,w){let A=v!==null?v.length:0,_=null;if(A!==0){if(_=c.value,w!==!0||_===null){let p=y+A*4,H=x.matrixWorldInverse;o.getNormalMatrix(H),(_===null||_.length<p)&&(_=new Float32Array(p));for(let U=0,C=y;U!==A;++U,C+=4)a.copy(v[U]).applyMatrix4(H,o),a.normal.toArray(_,C),_[C+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,_}}function kb(i){let e=new WeakMap;function t(a,o){return o===sf?a.mapping=cl:o===af&&(a.mapping=ul),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sf||o===af)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new lc(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var _c=4,nv=[.125,.215,.35,.446,.526,.582],vl=20,Im=new mc,iv=new Ln,zm=null,Fm=0,Dm=0,Um=!1,gl=(1+Math.sqrt(5))/2,yc=1/gl,rv=[new oe(-gl,yc,0),new oe(gl,yc,0),new oe(-yc,0,gl),new oe(yc,0,gl),new oe(0,gl,-yc),new oe(0,gl,yc),new oe(-1,1,-1),new oe(1,1,-1),new oe(-1,1,1),new oe(1,1,1)],Ku=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){zm=this._renderer.getRenderTarget(),Fm=this._renderer.getActiveCubeFace(),Dm=this._renderer.getActiveMipmapLevel(),Um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ov(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=av(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zm,Fm,Dm),this._renderer.xr.enabled=Um,e.scissorTest=!1,Vf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cl||e.mapping===ul?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zm=this._renderer.getRenderTarget(),Fm=this._renderer.getActiveCubeFace(),Dm=this._renderer.getActiveMipmapLevel(),Um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Wi,format:Qr,colorSpace:tl,depthBuffer:!1},r=sv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(s)),this._blurMaterial=Hb(s,e,t)}return r}_compileMaterial(e){let t=new An(this._lodPlanes[0],e);this._renderer.compile(t,Im)}_sceneToCubeUV(e,t,n,r){let o=new Sr(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(iv),u.toneMapping=Os,u.autoClear=!1;let y=new yo({name:"PMREM.Background",side:Gi,depthWrite:!1,depthTest:!1}),w=new An(new Bs,y),A=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,A=!0):(y.color.copy(iv),A=!0);for(let p=0;p<6;p++){let H=p%3;H===0?(o.up.set(0,c[p],0),o.lookAt(d[p],0,0)):H===1?(o.up.set(0,0,c[p]),o.lookAt(0,d[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,d[p]));let U=this._cubeSize;Vf(r,H*U,p>2?U:0,U,U),u.setRenderTarget(r),A&&u.render(w,o),u.render(e,o)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cl||e.mapping===ul;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ov()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=av());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new An(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Vf(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Im)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=rv[(r-s-1)%rv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new An(this._lodPlanes[r],d),x=d.uniforms,y=this._sizeLods[n]-1,w=isFinite(s)?Math.PI/(2*y):2*Math.PI/(2*vl-1),A=s/w,_=isFinite(s)?1+Math.floor(u*A):vl;_>vl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${vl}`);let p=[],H=0;for(let te=0;te<vl;++te){let se=te/A,D=Math.exp(-se*se/2);p.push(D),te===0?H+=D:te<_&&(H+=2*D)}for(let te=0;te<p.length;te++)p[te]=p[te]/H;x.envMap.value=e.texture,x.samples.value=_,x.weights.value=p,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:U}=this;x.dTheta.value=w,x.mipInt.value=U-n;let C=this._sizeLods[r],Q=3*C*(r>U-_c?r-U+_c:0),$=4*(this._cubeSize-C);Vf(t,Q,$,3*C,2*C),c.setRenderTarget(t),c.render(v,Im)}};function Ob(i){let e=[],t=[],n=[],r=i,s=i-_c+1+nv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-_c?c=nv[a-i+_c-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,v=1+d,x=[u,u,v,u,v,v,u,u,v,v,u,v],y=6,w=6,A=3,_=2,p=1,H=new Float32Array(A*w*y),U=new Float32Array(_*w*y),C=new Float32Array(p*w*y);for(let $=0;$<y;$++){let te=$%3*2/3-1,se=$>2?0:-1,D=[te,se,0,te+2/3,se,0,te+2/3,se+1,0,te,se,0,te+2/3,se+1,0,te,se+1,0];H.set(D,A*w*$),U.set(x,_*w*$);let I=[$,$,$,$,$,$];C.set(I,p*w*$)}let Q=new $n;Q.setAttribute("position",new Wt(H,A)),Q.setAttribute("uv",new Wt(U,_)),Q.setAttribute("faceIndex",new Wt(C,p)),e.push(Q),r>_c&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sv(i,e,t){let n=new Li(i,e,t);return n.texture.mapping=Hu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vf(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Hb(i,e,t){let n=new Float32Array(vl),r=new oe(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:vl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xm(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function av(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xm(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function ov(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function Xm(){return`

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
	`}function Vb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===sf||c===af,u=c===cl||c===ul;if(d||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new Ku(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return d&&y&&y.height>0||u&&y&&r(y)?(t===null&&(t=new Ku(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function s(o){let c=o.target;c.removeEventListener("dispose",s);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Wb(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let w in x.attributes)e.remove(x.attributes[w]);x.removeEventListener("dispose",a),delete r[x.id];let y=s.get(x);y&&(e.remove(y),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function c(v){let x=v.attributes;for(let y in x)e.update(x[y],i.ARRAY_BUFFER)}function d(v){let x=[],y=v.index,w=v.attributes.position,A=0;if(y!==null){let H=y.array;A=y.version;for(let U=0,C=H.length;U<C;U+=3){let Q=H[U+0],$=H[U+1],te=H[U+2];x.push(Q,$,$,te,te,Q)}}else if(w!==void 0){let H=w.array;A=w.version;for(let U=0,C=H.length/3-1;U<C;U+=3){let Q=U+0,$=U+1,te=U+2;x.push(Q,$,$,te,te,Q)}}else return;let _=new(Tm(x)?wu:Su)(x,1);_.version=A;let p=s.get(v);p&&e.remove(p),s.set(v,_)}function u(v){let x=s.get(v);if(x){let y=v.index;y!==null&&x.version<y.version&&d(v)}else d(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function qb(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function c(x,y){i.drawElements(n,y,s,x*a),t.update(y,n,1)}function d(x,y,w){w!==0&&(i.drawElementsInstanced(n,y,s,x*a,w),t.update(y,n,w))}function u(x,y,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,y,0,s,x,0,w);let _=0;for(let p=0;p<w;p++)_+=y[p];t.update(_,n,1)}function v(x,y,w,A){if(w===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<x.length;p++)d(x[p]/a,y[p],A[p]);else{_.multiDrawElementsInstancedWEBGL(n,y,0,s,x,0,A,0,w);let p=0;for(let H=0;H<w;H++)p+=y[H]*A[H];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function Xb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Zb(i,e,t){let n=new WeakMap,r=new On;function s(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let D=function(){te.dispose(),n.delete(o),o.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let y=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],H=o.morphAttributes.color||[],U=0;y===!0&&(U=1),w===!0&&(U=2),A===!0&&(U=3);let C=o.attributes.position.count*U,Q=1;C>e.maxTextureSize&&(Q=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let $=new Float32Array(C*Q*4*v),te=new Mu($,C,Q,v);te.type=ws,te.needsUpdate=!0;let se=U*4;for(let I=0;I<v;I++){let K=_[I],ye=p[I],fe=H[I],_e=C*Q*4*I;for(let X=0;X<K.count;X++){let Se=X*se;y===!0&&(r.fromBufferAttribute(K,X),$[_e+Se+0]=r.x,$[_e+Se+1]=r.y,$[_e+Se+2]=r.z,$[_e+Se+3]=0),w===!0&&(r.fromBufferAttribute(ye,X),$[_e+Se+4]=r.x,$[_e+Se+5]=r.y,$[_e+Se+6]=r.z,$[_e+Se+7]=0),A===!0&&(r.fromBufferAttribute(fe,X),$[_e+Se+8]=r.x,$[_e+Se+9]=r.y,$[_e+Se+10]=r.z,$[_e+Se+11]=fe.itemSize===4?r.w:1)}}x={count:v,texture:te,size:new at(C,Q)},n.set(o,x),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let y=0;for(let A=0;A<d.length;A++)y+=d[A];let w=o.morphTargetsRelative?1:1-y;c.getUniforms().setValue(i,"morphTargetBaseInfluence",w),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function $b(i,e,t,n){let r=new WeakMap;function s(c){let d=n.render.frame,u=c.geometry,v=e.get(c,u);if(r.get(v)!==d&&(e.update(v),r.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return v}function a(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}var Av=new Oi,lv=new Cu(1,1),Rv=new Mu,Cv=new Mh,Pv=new Eu,cv=[],uv=[],hv=new Float32Array(16),fv=new Float32Array(9),dv=new Float32Array(4);function Mc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=cv[r];if(s===void 0&&(s=new Float32Array(r),cv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ji(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qf(i,e){let t=uv[e];t===void 0&&(t=new Int32Array(e),uv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2fv(this.addr,e),Qi(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ji(t,e))return;i.uniform3fv(this.addr,e),Qi(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4fv(this.addr,e),Qi(t,e)}}function jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;dv.set(n),i.uniformMatrix2fv(this.addr,!1,dv),Qi(t,n)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;fv.set(n),i.uniformMatrix3fv(this.addr,!1,fv),Qi(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;hv.set(n),i.uniformMatrix4fv(this.addr,!1,hv),Qi(t,n)}}function nM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2iv(this.addr,e),Qi(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ji(t,e))return;i.uniform3iv(this.addr,e),Qi(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4iv(this.addr,e),Qi(t,e)}}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2uiv(this.addr,e),Qi(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ji(t,e))return;i.uniform3uiv(this.addr,e),Qi(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4uiv(this.addr,e),Qi(t,e)}}function uM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(lv.compareFunction=wm,s=lv):s=Av,t.setTexture2D(e||s,r)}function hM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cv,r)}function fM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pv,r)}function dM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rv,r)}function pM(i){switch(i){case 5126:return Yb;case 35664:return Kb;case 35665:return Jb;case 35666:return Qb;case 35674:return jb;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return aM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}function mM(i,e){i.uniform1fv(this.addr,e)}function gM(i,e){let t=Mc(e,this.size,2);i.uniform2fv(this.addr,t)}function vM(i,e){let t=Mc(e,this.size,3);i.uniform3fv(this.addr,t)}function xM(i,e){let t=Mc(e,this.size,4);i.uniform4fv(this.addr,t)}function yM(i,e){let t=Mc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _M(i,e){let t=Mc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bM(i,e){let t=Mc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function MM(i,e){i.uniform1iv(this.addr,e)}function SM(i,e){i.uniform2iv(this.addr,e)}function wM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function TM(i,e){i.uniform1uiv(this.addr,e)}function AM(i,e){i.uniform2uiv(this.addr,e)}function RM(i,e){i.uniform3uiv(this.addr,e)}function CM(i,e){i.uniform4uiv(this.addr,e)}function PM(i,e,t){let n=this.cache,r=e.length,s=qf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Av,s[a])}function LM(i,e,t){let n=this.cache,r=e.length,s=qf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cv,s[a])}function IM(i,e,t){let n=this.cache,r=e.length,s=qf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Pv,s[a])}function zM(i,e,t){let n=this.cache,r=e.length,s=qf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Rv,s[a])}function FM(i){switch(i){case 5126:return mM;case 35664:return gM;case 35665:return vM;case 35666:return xM;case 35674:return yM;case 35675:return _M;case 35676:return bM;case 5124:case 35670:return MM;case 35667:case 35671:return SM;case 35668:case 35672:return wM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return zM}}var Nm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pM(t.type)}},km=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},Om=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Bm=/(\w+)(\])?(\[|\.)?/g;function pv(i,e){i.seq.push(e),i.map[e.id]=e}function DM(i,e,t){let n=i.name,r=n.length;for(Bm.lastIndex=0;;){let s=Bm.exec(n),a=Bm.lastIndex,o=s[1],c=s[2]==="]",d=s[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===r){pv(t,d===void 0?new Nm(o,i,e):new km(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Om(o),pv(t,v)),t=v}}}var bc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);DM(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function mv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var UM=37297,BM=0;function NM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gv=new kn;function kM(i){Yn._getMatrix(gv,Yn.workingColorSpace,i);let e=`mat3( ${gv.elements.map(t=>t.toFixed(4))} )`;switch(Yn.getTransfer(i)){case yu:return[e,"LinearTransferOETF"];case ai:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+NM(i.getShaderSource(e),a)}else return r}function OM(i,e){let t=kM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function HM(i,e){let t;switch(e){case jh:t="Linear";break;case ef:t="Reinhard";break;case tf:t="Cineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case gc:t="Neutral";break;case F2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gf=new oe;function VM(){Yn.getLuminanceCoefficients(Gf);let i=Gf.x.toFixed(4),e=Gf.y.toFixed(4),t=Gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($u).join(`
`)}function WM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $u(i){return i!==""}function xv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hm(i){return i.replace(XM,$M)}var ZM=new Map;function $M(i,e){let t=Wn[e];if(t===void 0){let n=ZM.get(e);if(n!==void 0)t=Wn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hm(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _v(i){return i.replace(YM,KM)}function KM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function JM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ea&&(e="SHADOWMAP_TYPE_VSM"),e}function QM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cl:case ul:e="ENVMAP_TYPE_CUBE";break;case Hu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ul&&(e="ENVMAP_MODE_REFRACTION"),e}function eS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fm:e="ENVMAP_BLENDING_MULTIPLY";break;case I2:e="ENVMAP_BLENDING_MIX";break;case z2:e="ENVMAP_BLENDING_ADD";break}return e}function tS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=JM(t),d=QM(t),u=jM(t),v=eS(t),x=tS(t),y=GM(t),w=WM(s),A=r.createProgram(),_,p,H=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter($u).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter($u).join(`
`),p.length>0&&(p+=`
`)):(_=[bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($u).join(`
`),p=[bv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?Wn.tonemapping_pars_fragment:"",t.toneMapping!==Os?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Wn.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),VM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($u).join(`
`)),a=Hm(a),a=xv(a,t),a=yv(a,t),o=Hm(o),o=xv(o,t),o=yv(o,t),a=_v(a),o=_v(o),t.isRawShaderMaterial!==!0&&(H=`#version 300 es
`,_=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Em?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let U=H+_+a,C=H+p+o,Q=mv(r,r.VERTEX_SHADER,U),$=mv(r,r.FRAGMENT_SHADER,C);r.attachShader(A,Q),r.attachShader(A,$),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function te(K){if(i.debug.checkShaderErrors){let ye=r.getProgramInfoLog(A).trim(),fe=r.getShaderInfoLog(Q).trim(),_e=r.getShaderInfoLog($).trim(),X=!0,Se=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,Q,$);else{let Ne=vv(r,Q,"vertex"),Me=vv(r,$,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+ye+`
`+Ne+`
`+Me)}else ye!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ye):(fe===""||_e==="")&&(Se=!1);Se&&(K.diagnostics={runnable:X,programLog:ye,vertexShader:{log:fe,prefix:_},fragmentShader:{log:_e,prefix:p}})}r.deleteShader(Q),r.deleteShader($),se=new bc(r,A),D=qM(r,A)}let se;this.getUniforms=function(){return se===void 0&&te(this),se};let D;this.getAttributes=function(){return D===void 0&&te(this),D};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(A,UM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Q,this.fragmentShader=$,this}var iS=0,Vm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gm(e),t.set(e,n)),n}},Gm=class{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}};function rS(i,e,t,n,r,s,a){let o=new ac,c=new Vm,d=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,y=r.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return d.add(D),D===0?"uv":`uv${D}`}function _(D,I,K,ye,fe){let _e=ye.fog,X=fe.geometry,Se=D.isMeshStandardMaterial?ye.environment:null,Ne=(D.isMeshStandardMaterial?t:e).get(D.envMap||Se),Me=Ne&&Ne.mapping===Hu?Ne.image.height:null,nt=w[D.type];D.precision!==null&&(y=r.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));let pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,We=pt!==void 0?pt.length:0,Kt=0;X.morphAttributes.position!==void 0&&(Kt=1),X.morphAttributes.normal!==void 0&&(Kt=2),X.morphAttributes.color!==void 0&&(Kt=3);let sn,Ae,Ze,xt;if(nt){let _n=ra[nt];sn=_n.vertexShader,Ae=_n.fragmentShader}else sn=D.vertexShader,Ae=D.fragmentShader,c.update(D),Ze=c.getVertexShaderID(D),xt=c.getFragmentShaderID(D);let it=i.getRenderTarget(),en=i.state.buffers.depth.getReversed(),an=fe.isInstancedMesh===!0,Vt=fe.isBatchedMesh===!0,Un=!!D.map,Ie=!!D.matcap,ot=!!Ne,V=!!D.aoMap,$t=!!D.lightMap,qe=!!D.bumpMap,Ot=!!D.normalMap,dt=!!D.displacementMap,fn=!!D.emissiveMap,Lt=!!D.metalnessMap,N=!!D.roughnessMap,P=D.anisotropy>0,he=D.clearcoat>0,Ce=D.dispersion>0,Ge=D.iridescence>0,Ue=D.sheen>0,vt=D.transmission>0,bt=P&&!!D.anisotropyMap,Mt=he&&!!D.clearcoatMap,Bn=he&&!!D.clearcoatNormalMap,ve=he&&!!D.clearcoatRoughnessMap,Be=Ge&&!!D.iridescenceMap,ut=Ge&&!!D.iridescenceThicknessMap,Qt=Ue&&!!D.sheenColorMap,At=Ue&&!!D.sheenRoughnessMap,zn=!!D.specularMap,je=!!D.specularColorMap,Mn=!!D.specularIntensityMap,ne=vt&&!!D.transmissionMap,It=vt&&!!D.thicknessMap,De=!!D.gradientMap,$e=!!D.alphaMap,zt=D.alphaTest>0,St=!!D.alphaHash,Sn=!!D.extensions,li=Os;D.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(li=i.toneMapping);let ni={shaderID:nt,shaderType:D.type,shaderName:D.name,vertexShader:sn,fragmentShader:Ae,defines:D.defines,customVertexShaderID:Ze,customFragmentShaderID:xt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:Vt,batchingColor:Vt&&fe._colorsTexture!==null,instancing:an,instancingColor:an&&fe.instanceColor!==null,instancingMorph:an&&fe.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:tl,alphaToCoverage:!!D.alphaToCoverage,map:Un,matcap:Ie,envMap:ot,envMapMode:ot&&Ne.mapping,envMapCubeUVHeight:Me,aoMap:V,lightMap:$t,bumpMap:qe,normalMap:Ot,displacementMap:x&&dt,emissiveMap:fn,normalMapObjectSpace:Ot&&D.normalMapType===k2,normalMapTangentSpace:Ot&&D.normalMapType===N2,metalnessMap:Lt,roughnessMap:N,anisotropy:P,anisotropyMap:bt,clearcoat:he,clearcoatMap:Mt,clearcoatNormalMap:Bn,clearcoatRoughnessMap:ve,dispersion:Ce,iridescence:Ge,iridescenceMap:Be,iridescenceThicknessMap:ut,sheen:Ue,sheenColorMap:Qt,sheenRoughnessMap:At,specularMap:zn,specularColorMap:je,specularIntensityMap:Mn,transmission:vt,transmissionMap:ne,thicknessMap:It,gradientMap:De,opaque:D.transparent===!1&&D.blending===Qo&&D.alphaToCoverage===!1,alphaMap:$e,alphaTest:zt,alphaHash:St,combine:D.combine,mapUv:Un&&A(D.map.channel),aoMapUv:V&&A(D.aoMap.channel),lightMapUv:$t&&A(D.lightMap.channel),bumpMapUv:qe&&A(D.bumpMap.channel),normalMapUv:Ot&&A(D.normalMap.channel),displacementMapUv:dt&&A(D.displacementMap.channel),emissiveMapUv:fn&&A(D.emissiveMap.channel),metalnessMapUv:Lt&&A(D.metalnessMap.channel),roughnessMapUv:N&&A(D.roughnessMap.channel),anisotropyMapUv:bt&&A(D.anisotropyMap.channel),clearcoatMapUv:Mt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:Bn&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:At&&A(D.sheenRoughnessMap.channel),specularMapUv:zn&&A(D.specularMap.channel),specularColorMapUv:je&&A(D.specularColorMap.channel),specularIntensityMapUv:Mn&&A(D.specularIntensityMap.channel),transmissionMapUv:ne&&A(D.transmissionMap.channel),thicknessMapUv:It&&A(D.thicknessMap.channel),alphaMapUv:$e&&A(D.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ot||P),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:fe.isPoints===!0&&!!X.attributes.uv&&(Un||$e),fog:!!_e,useFog:D.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:en,skinning:fe.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:Kt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:li,decodeVideoTexture:Un&&D.map.isVideoTexture===!0&&Yn.getTransfer(D.map.colorSpace)===ai,decodeVideoTextureEmissive:fn&&D.emissiveMap.isVideoTexture===!0&&Yn.getTransfer(D.emissiveMap.colorSpace)===ai,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===xi,flipSided:D.side===Gi,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Sn&&D.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Sn&&D.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return ni.vertexUv1s=d.has(1),ni.vertexUv2s=d.has(2),ni.vertexUv3s=d.has(3),d.clear(),ni}function p(D){let I=[];if(D.shaderID?I.push(D.shaderID):(I.push(D.customVertexShaderID),I.push(D.customFragmentShaderID)),D.defines!==void 0)for(let K in D.defines)I.push(K),I.push(D.defines[K]);return D.isRawShaderMaterial===!1&&(H(I,D),U(I,D),I.push(i.outputColorSpace)),I.push(D.customProgramCacheKey),I.join()}function H(D,I){D.push(I.precision),D.push(I.outputColorSpace),D.push(I.envMapMode),D.push(I.envMapCubeUVHeight),D.push(I.mapUv),D.push(I.alphaMapUv),D.push(I.lightMapUv),D.push(I.aoMapUv),D.push(I.bumpMapUv),D.push(I.normalMapUv),D.push(I.displacementMapUv),D.push(I.emissiveMapUv),D.push(I.metalnessMapUv),D.push(I.roughnessMapUv),D.push(I.anisotropyMapUv),D.push(I.clearcoatMapUv),D.push(I.clearcoatNormalMapUv),D.push(I.clearcoatRoughnessMapUv),D.push(I.iridescenceMapUv),D.push(I.iridescenceThicknessMapUv),D.push(I.sheenColorMapUv),D.push(I.sheenRoughnessMapUv),D.push(I.specularMapUv),D.push(I.specularColorMapUv),D.push(I.specularIntensityMapUv),D.push(I.transmissionMapUv),D.push(I.thicknessMapUv),D.push(I.combine),D.push(I.fogExp2),D.push(I.sizeAttenuation),D.push(I.morphTargetsCount),D.push(I.morphAttributeCount),D.push(I.numDirLights),D.push(I.numPointLights),D.push(I.numSpotLights),D.push(I.numSpotLightMaps),D.push(I.numHemiLights),D.push(I.numRectAreaLights),D.push(I.numDirLightShadows),D.push(I.numPointLightShadows),D.push(I.numSpotLightShadows),D.push(I.numSpotLightShadowsWithMaps),D.push(I.numLightProbes),D.push(I.shadowMapType),D.push(I.toneMapping),D.push(I.numClippingPlanes),D.push(I.numClipIntersection),D.push(I.depthPacking)}function U(D,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),D.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reverseDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),D.push(o.mask)}function C(D){let I=w[D.type],K;if(I){let ye=ra[I];K=Va.clone(ye.uniforms)}else K=D.uniforms;return K}function Q(D,I){let K;for(let ye=0,fe=u.length;ye<fe;ye++){let _e=u[ye];if(_e.cacheKey===I){K=_e,++K.usedTimes;break}}return K===void 0&&(K=new nS(i,I,D,s),u.push(K)),K}function $(D){if(--D.usedTimes===0){let I=u.indexOf(D);u[I]=u[u.length-1],u.pop(),D.destroy()}}function te(D){c.remove(D)}function se(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:C,acquireProgram:Q,releaseProgram:$,releaseShaderCache:te,programs:u,dispose:se}}function sS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function aS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,y,w,A,_){let p=i[e];return p===void 0?(p={id:v.id,object:v,geometry:x,material:y,groupOrder:w,renderOrder:v.renderOrder,z:A,group:_},i[e]=p):(p.id=v.id,p.object=v,p.geometry=x,p.material=y,p.groupOrder=w,p.renderOrder=v.renderOrder,p.z=A,p.group=_),e++,p}function o(v,x,y,w,A,_){let p=a(v,x,y,w,A,_);y.transmission>0?n.push(p):y.transparent===!0?r.push(p):t.push(p)}function c(v,x,y,w,A,_){let p=a(v,x,y,w,A,_);y.transmission>0?n.unshift(p):y.transparent===!0?r.unshift(p):t.unshift(p)}function d(v,x){t.length>1&&t.sort(v||aS),n.length>1&&n.sort(x||Mv),r.length>1&&r.sort(x||Mv)}function u(){for(let v=e,x=i.length;v<x;v++){let y=i[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:d}}function oS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Sv,i.set(n,[a])):r>=s.length?(a=new Sv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new oe,color:new Ln};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Ln,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Ln,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Ln,groundColor:new Ln};break;case"RectAreaLight":t={color:new Ln,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function cS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uS=0;function hS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fS(i){let e=new lS,t=cS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new oe);let r=new oe,s=new oi,a=new oi;function o(d){let u=0,v=0,x=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let y=0,w=0,A=0,_=0,p=0,H=0,U=0,C=0,Q=0,$=0,te=0;d.sort(hS);for(let D=0,I=d.length;D<I;D++){let K=d[D],ye=K.color,fe=K.intensity,_e=K.distance,X=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)u+=ye.r*fe,v+=ye.g*fe,x+=ye.b*fe;else if(K.isLightProbe){for(let Se=0;Se<9;Se++)n.probe[Se].addScaledVector(K.sh.coefficients[Se],fe);te++}else if(K.isDirectionalLight){let Se=e.get(K);if(Se.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Ne=K.shadow,Me=t.get(K);Me.shadowIntensity=Ne.intensity,Me.shadowBias=Ne.bias,Me.shadowNormalBias=Ne.normalBias,Me.shadowRadius=Ne.radius,Me.shadowMapSize=Ne.mapSize,n.directionalShadow[y]=Me,n.directionalShadowMap[y]=X,n.directionalShadowMatrix[y]=K.shadow.matrix,H++}n.directional[y]=Se,y++}else if(K.isSpotLight){let Se=e.get(K);Se.position.setFromMatrixPosition(K.matrixWorld),Se.color.copy(ye).multiplyScalar(fe),Se.distance=_e,Se.coneCos=Math.cos(K.angle),Se.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),Se.decay=K.decay,n.spot[A]=Se;let Ne=K.shadow;if(K.map&&(n.spotLightMap[Q]=K.map,Q++,Ne.updateMatrices(K),K.castShadow&&$++),n.spotLightMatrix[A]=Ne.matrix,K.castShadow){let Me=t.get(K);Me.shadowIntensity=Ne.intensity,Me.shadowBias=Ne.bias,Me.shadowNormalBias=Ne.normalBias,Me.shadowRadius=Ne.radius,Me.shadowMapSize=Ne.mapSize,n.spotShadow[A]=Me,n.spotShadowMap[A]=X,C++}A++}else if(K.isRectAreaLight){let Se=e.get(K);Se.color.copy(ye).multiplyScalar(fe),Se.halfWidth.set(K.width*.5,0,0),Se.halfHeight.set(0,K.height*.5,0),n.rectArea[_]=Se,_++}else if(K.isPointLight){let Se=e.get(K);if(Se.color.copy(K.color).multiplyScalar(K.intensity),Se.distance=K.distance,Se.decay=K.decay,K.castShadow){let Ne=K.shadow,Me=t.get(K);Me.shadowIntensity=Ne.intensity,Me.shadowBias=Ne.bias,Me.shadowNormalBias=Ne.normalBias,Me.shadowRadius=Ne.radius,Me.shadowMapSize=Ne.mapSize,Me.shadowCameraNear=Ne.camera.near,Me.shadowCameraFar=Ne.camera.far,n.pointShadow[w]=Me,n.pointShadowMap[w]=X,n.pointShadowMatrix[w]=K.shadow.matrix,U++}n.point[w]=Se,w++}else if(K.isHemisphereLight){let Se=e.get(K);Se.skyColor.copy(K.color).multiplyScalar(fe),Se.groundColor.copy(K.groundColor).multiplyScalar(fe),n.hemi[p]=Se,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let se=n.hash;(se.directionalLength!==y||se.pointLength!==w||se.spotLength!==A||se.rectAreaLength!==_||se.hemiLength!==p||se.numDirectionalShadows!==H||se.numPointShadows!==U||se.numSpotShadows!==C||se.numSpotMaps!==Q||se.numLightProbes!==te)&&(n.directional.length=y,n.spot.length=A,n.rectArea.length=_,n.point.length=w,n.hemi.length=p,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=H,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=C+Q-$,n.spotLightMap.length=Q,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=te,se.directionalLength=y,se.pointLength=w,se.spotLength=A,se.rectAreaLength=_,se.hemiLength=p,se.numDirectionalShadows=H,se.numPointShadows=U,se.numSpotShadows=C,se.numSpotMaps=Q,se.numLightProbes=te,n.version=uS++)}function c(d,u){let v=0,x=0,y=0,w=0,A=0,_=u.matrixWorldInverse;for(let p=0,H=d.length;p<H;p++){let U=d[p];if(U.isDirectionalLight){let C=n.directional[v];C.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(_),v++}else if(U.isSpotLight){let C=n.spot[y];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(_),y++}else if(U.isRectAreaLight){let C=n.rectArea[w];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(_),a.identity(),s.copy(U.matrixWorld),s.premultiply(_),a.extractRotation(s),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),w++}else if(U.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(_),x++}else if(U.isHemisphereLight){let C=n.hemi[A];C.direction.setFromMatrixPosition(U.matrixWorld),C.direction.transformDirection(_),A++}}}return{setup:o,setupView:c,state:n}}function wv(i){let e=new fS(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function dS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new wv(i),e.set(r,[o])):s>=a.length?(o=new wv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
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
}`;function gS(i,e,t){let n=new Tu,r=new at,s=new at,a=new On,o=new Fh({depthPacking:B2}),c=new Dh,d={},u=t.maxTextureSize,v={[_s]:Gi,[Gi]:_s,[xi]:xi},x=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),y=x.clone();y.defines.HORIZONTAL_PASS=1;let w=new $n;w.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new An(w,x),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lm;let p=this.type;this.render=function($,te,se){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||$.length===0)return;let D=i.getRenderTarget(),I=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),ye=i.state;ye.setBlending(Ns),ye.buffers.color.setClear(1,1,1,1),ye.buffers.depth.setTest(!0),ye.setScissorTest(!1);let fe=p!==ea&&this.type===ea,_e=p===ea&&this.type!==ea;for(let X=0,Se=$.length;X<Se;X++){let Ne=$[X],Me=Ne.shadow;if(Me===void 0){console.warn("THREE.WebGLShadowMap:",Ne,"has no shadow.");continue}if(Me.autoUpdate===!1&&Me.needsUpdate===!1)continue;r.copy(Me.mapSize);let nt=Me.getFrameExtents();if(r.multiply(nt),s.copy(Me.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,Me.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,Me.mapSize.y=s.y)),Me.map===null||fe===!0||_e===!0){let We=this.type!==ea?{minFilter:wr,magFilter:wr}:{};Me.map!==null&&Me.map.dispose(),Me.map=new Li(r.x,r.y,We),Me.map.texture.name=Ne.name+".shadowMap",Me.camera.updateProjectionMatrix()}i.setRenderTarget(Me.map),i.clear();let pt=Me.getViewportCount();for(let We=0;We<pt;We++){let Kt=Me.getViewport(We);a.set(s.x*Kt.x,s.y*Kt.y,s.x*Kt.z,s.y*Kt.w),ye.viewport(a),Me.updateMatrices(Ne,We),n=Me.getFrustum(),C(te,se,Me.camera,Ne,this.type)}Me.isPointLightShadow!==!0&&this.type===ea&&H(Me,se),Me.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(D,I,K)};function H($,te){let se=e.update(A);x.defines.VSM_SAMPLES!==$.blurSamples&&(x.defines.VSM_SAMPLES=$.blurSamples,y.defines.VSM_SAMPLES=$.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),$.mapPass===null&&($.mapPass=new Li(r.x,r.y)),x.uniforms.shadow_pass.value=$.map.texture,x.uniforms.resolution.value=$.mapSize,x.uniforms.radius.value=$.radius,i.setRenderTarget($.mapPass),i.clear(),i.renderBufferDirect(te,null,se,x,A,null),y.uniforms.shadow_pass.value=$.mapPass.texture,y.uniforms.resolution.value=$.mapSize,y.uniforms.radius.value=$.radius,i.setRenderTarget($.map),i.clear(),i.renderBufferDirect(te,null,se,y,A,null)}function U($,te,se,D){let I=null,K=se.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(K!==void 0)I=K;else if(I=se.isPointLight===!0?c:o,i.localClippingEnabled&&te.clipShadows===!0&&Array.isArray(te.clippingPlanes)&&te.clippingPlanes.length!==0||te.displacementMap&&te.displacementScale!==0||te.alphaMap&&te.alphaTest>0||te.map&&te.alphaTest>0){let ye=I.uuid,fe=te.uuid,_e=d[ye];_e===void 0&&(_e={},d[ye]=_e);let X=_e[fe];X===void 0&&(X=I.clone(),_e[fe]=X,te.addEventListener("dispose",Q)),I=X}if(I.visible=te.visible,I.wireframe=te.wireframe,D===ea?I.side=te.shadowSide!==null?te.shadowSide:te.side:I.side=te.shadowSide!==null?te.shadowSide:v[te.side],I.alphaMap=te.alphaMap,I.alphaTest=te.alphaTest,I.map=te.map,I.clipShadows=te.clipShadows,I.clippingPlanes=te.clippingPlanes,I.clipIntersection=te.clipIntersection,I.displacementMap=te.displacementMap,I.displacementScale=te.displacementScale,I.displacementBias=te.displacementBias,I.wireframeLinewidth=te.wireframeLinewidth,I.linewidth=te.linewidth,se.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let ye=i.properties.get(I);ye.light=se}return I}function C($,te,se,D,I){if($.visible===!1)return;if($.layers.test(te.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&I===ea)&&(!$.frustumCulled||n.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,$.matrixWorld);let fe=e.update($),_e=$.material;if(Array.isArray(_e)){let X=fe.groups;for(let Se=0,Ne=X.length;Se<Ne;Se++){let Me=X[Se],nt=_e[Me.materialIndex];if(nt&&nt.visible){let pt=U($,nt,D,I);$.onBeforeShadow(i,$,te,se,fe,pt,Me),i.renderBufferDirect(se,null,fe,pt,$,Me),$.onAfterShadow(i,$,te,se,fe,pt,Me)}}}else if(_e.visible){let X=U($,_e,D,I);$.onBeforeShadow(i,$,te,se,fe,X,null),i.renderBufferDirect(se,null,fe,X,$,null),$.onAfterShadow(i,$,te,se,fe,X,null)}}let ye=$.children;for(let fe=0,_e=ye.length;fe<_e;fe++)C(ye[fe],te,se,D,I)}function Q($){$.target.removeEventListener("dispose",Q);for(let se in d){let D=d[se],I=$.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}var vS={[Xh]:Zh,[$h]:Jh,[Yh]:Qh,[jo]:Kh,[Zh]:Xh,[Jh]:$h,[Qh]:Yh,[Kh]:jo};function xS(i,e){function t(){let ne=!1,It=new On,De=null,$e=new On(0,0,0,0);return{setMask:function(zt){De!==zt&&!ne&&(i.colorMask(zt,zt,zt,zt),De=zt)},setLocked:function(zt){ne=zt},setClear:function(zt,St,Sn,li,ni){ni===!0&&(zt*=li,St*=li,Sn*=li),It.set(zt,St,Sn,li),$e.equals(It)===!1&&(i.clearColor(zt,St,Sn,li),$e.copy(It))},reset:function(){ne=!1,De=null,$e.set(-1,0,0,0)}}}function n(){let ne=!1,It=!1,De=null,$e=null,zt=null;return{setReversed:function(St){if(It!==St){let Sn=e.get("EXT_clip_control");It?Sn.clipControlEXT(Sn.LOWER_LEFT_EXT,Sn.ZERO_TO_ONE_EXT):Sn.clipControlEXT(Sn.LOWER_LEFT_EXT,Sn.NEGATIVE_ONE_TO_ONE_EXT);let li=zt;zt=null,this.setClear(li)}It=St},getReversed:function(){return It},setTest:function(St){St?it(i.DEPTH_TEST):en(i.DEPTH_TEST)},setMask:function(St){De!==St&&!ne&&(i.depthMask(St),De=St)},setFunc:function(St){if(It&&(St=vS[St]),$e!==St){switch(St){case Xh:i.depthFunc(i.NEVER);break;case Zh:i.depthFunc(i.ALWAYS);break;case $h:i.depthFunc(i.LESS);break;case jo:i.depthFunc(i.LEQUAL);break;case Yh:i.depthFunc(i.EQUAL);break;case Kh:i.depthFunc(i.GEQUAL);break;case Jh:i.depthFunc(i.GREATER);break;case Qh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$e=St}},setLocked:function(St){ne=St},setClear:function(St){zt!==St&&(It&&(St=1-St),i.clearDepth(St),zt=St)},reset:function(){ne=!1,De=null,$e=null,zt=null,It=!1}}}function r(){let ne=!1,It=null,De=null,$e=null,zt=null,St=null,Sn=null,li=null,ni=null;return{setTest:function(_n){ne||(_n?it(i.STENCIL_TEST):en(i.STENCIL_TEST))},setMask:function(_n){It!==_n&&!ne&&(i.stencilMask(_n),It=_n)},setFunc:function(_n,Xe,Xi){(De!==_n||$e!==Xe||zt!==Xi)&&(i.stencilFunc(_n,Xe,Xi),De=_n,$e=Xe,zt=Xi)},setOp:function(_n,Xe,Xi){(St!==_n||Sn!==Xe||li!==Xi)&&(i.stencilOp(_n,Xe,Xi),St=_n,Sn=Xe,li=Xi)},setLocked:function(_n){ne=_n},setClear:function(_n){ni!==_n&&(i.clearStencil(_n),ni=_n)},reset:function(){ne=!1,It=null,De=null,$e=null,zt=null,St=null,Sn=null,li=null,ni=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,d=new WeakMap,u={},v={},x=new WeakMap,y=[],w=null,A=!1,_=null,p=null,H=null,U=null,C=null,Q=null,$=null,te=new Ln(0,0,0),se=0,D=!1,I=null,K=null,ye=null,fe=null,_e=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Se=!1,Ne=0,Me=i.getParameter(i.VERSION);Me.indexOf("WebGL")!==-1?(Ne=parseFloat(/^WebGL (\d)/.exec(Me)[1]),Se=Ne>=1):Me.indexOf("OpenGL ES")!==-1&&(Ne=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),Se=Ne>=2);let nt=null,pt={},We=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),sn=new On().fromArray(We),Ae=new On().fromArray(Kt);function Ze(ne,It,De,$e){let zt=new Uint8Array(4),St=i.createTexture();i.bindTexture(ne,St),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Sn=0;Sn<De;Sn++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,$e,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(It+Sn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return St}let xt={};xt[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(jo),qe(!1),Ot(om),it(i.CULL_FACE),V(Ns);function it(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function en(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function an(ne,It){return v[ne]!==It?(i.bindFramebuffer(ne,It),v[ne]=It,ne===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=It),ne===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=It),!0):!1}function Vt(ne,It){let De=y,$e=!1;if(ne){De=x.get(It),De===void 0&&(De=[],x.set(It,De));let zt=ne.textures;if(De.length!==zt.length||De[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Sn=zt.length;St<Sn;St++)De[St]=i.COLOR_ATTACHMENT0+St;De.length=zt.length,$e=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,$e=!0);$e&&i.drawBuffers(De)}function Un(ne){return w!==ne?(i.useProgram(ne),w=ne,!0):!1}let Ie={[go]:i.FUNC_ADD,[g2]:i.FUNC_SUBTRACT,[v2]:i.FUNC_REVERSE_SUBTRACT};Ie[x2]=i.MIN,Ie[y2]=i.MAX;let ot={[_2]:i.ZERO,[na]:i.ONE,[b2]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[A2]:i.SRC_ALPHA_SATURATE,[E2]:i.DST_COLOR,[S2]:i.DST_ALPHA,[M2]:i.ONE_MINUS_SRC_COLOR,[bs]:i.ONE_MINUS_SRC_ALPHA,[T2]:i.ONE_MINUS_DST_COLOR,[w2]:i.ONE_MINUS_DST_ALPHA,[R2]:i.CONSTANT_COLOR,[C2]:i.ONE_MINUS_CONSTANT_COLOR,[P2]:i.CONSTANT_ALPHA,[L2]:i.ONE_MINUS_CONSTANT_ALPHA};function V(ne,It,De,$e,zt,St,Sn,li,ni,_n){if(ne===Ns){A===!0&&(en(i.BLEND),A=!1);return}if(A===!1&&(it(i.BLEND),A=!0),ne!==ta){if(ne!==_||_n!==D){if((p!==go||C!==go)&&(i.blendEquation(i.FUNC_ADD),p=go,C=go),_n)switch(ne){case Qo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.ONE,i.ONE);break;case um:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case um:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}H=null,U=null,Q=null,$=null,te.set(0,0,0),se=0,_=ne,D=_n}return}zt=zt||It,St=St||De,Sn=Sn||$e,(It!==p||zt!==C)&&(i.blendEquationSeparate(Ie[It],Ie[zt]),p=It,C=zt),(De!==H||$e!==U||St!==Q||Sn!==$)&&(i.blendFuncSeparate(ot[De],ot[$e],ot[St],ot[Sn]),H=De,U=$e,Q=St,$=Sn),(li.equals(te)===!1||ni!==se)&&(i.blendColor(li.r,li.g,li.b,ni),te.copy(li),se=ni),_=ne,D=!1}function $t(ne,It){ne.side===xi?en(i.CULL_FACE):it(i.CULL_FACE);let De=ne.side===Gi;It&&(De=!De),qe(De),ne.blending===Qo&&ne.transparent===!1?V(Ns):V(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),a.setFunc(ne.depthFunc),a.setTest(ne.depthTest),a.setMask(ne.depthWrite),s.setMask(ne.colorWrite);let $e=ne.stencilWrite;o.setTest($e),$e&&(o.setMask(ne.stencilWriteMask),o.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),o.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),fn(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):en(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(ne){I!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),I=ne)}function Ot(ne){ne!==p2?(it(i.CULL_FACE),ne!==K&&(ne===om?i.cullFace(i.BACK):ne===m2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):en(i.CULL_FACE),K=ne}function dt(ne){ne!==ye&&(Se&&i.lineWidth(ne),ye=ne)}function fn(ne,It,De){ne?(it(i.POLYGON_OFFSET_FILL),(fe!==It||_e!==De)&&(i.polygonOffset(It,De),fe=It,_e=De)):en(i.POLYGON_OFFSET_FILL)}function Lt(ne){ne?it(i.SCISSOR_TEST):en(i.SCISSOR_TEST)}function N(ne){ne===void 0&&(ne=i.TEXTURE0+X-1),nt!==ne&&(i.activeTexture(ne),nt=ne)}function P(ne,It,De){De===void 0&&(nt===null?De=i.TEXTURE0+X-1:De=nt);let $e=pt[De];$e===void 0&&($e={type:void 0,texture:void 0},pt[De]=$e),($e.type!==ne||$e.texture!==It)&&(nt!==De&&(i.activeTexture(De),nt=De),i.bindTexture(ne,It||xt[ne]),$e.type=ne,$e.texture=It)}function he(){let ne=pt[nt];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function Ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ue(){try{i.texSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Bn(){try{i.texStorage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Be(){try{i.texImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ut(){try{i.texImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Qt(ne){sn.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),sn.copy(ne))}function At(ne){Ae.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),Ae.copy(ne))}function zn(ne,It){let De=d.get(It);De===void 0&&(De=new WeakMap,d.set(It,De));let $e=De.get(ne);$e===void 0&&($e=i.getUniformBlockIndex(It,ne.name),De.set(ne,$e))}function je(ne,It){let $e=d.get(It).get(ne);c.get(It)!==$e&&(i.uniformBlockBinding(It,$e,ne.__bindingPointIndex),c.set(It,$e))}function Mn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,pt={},v={},x=new WeakMap,y=[],w=null,A=!1,_=null,p=null,H=null,U=null,C=null,Q=null,$=null,te=new Ln(0,0,0),se=0,D=!1,I=null,K=null,ye=null,fe=null,_e=null,sn.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:en,bindFramebuffer:an,drawBuffers:Vt,useProgram:Un,setBlending:V,setMaterial:$t,setFlipSided:qe,setCullFace:Ot,setLineWidth:dt,setPolygonOffset:fn,setScissorTest:Lt,activeTexture:N,bindTexture:P,unbindTexture:he,compressedTexImage2D:Ce,compressedTexImage3D:Ge,texImage2D:Be,texImage3D:ut,updateUBOMapping:zn,uniformBlockBinding:je,texStorage2D:Bn,texStorage3D:ve,texSubImage2D:Ue,texSubImage3D:vt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Mt,scissor:Qt,viewport:At,reset:Mn}}function yS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new at,u=new WeakMap,v,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(N,P){return y?new OffscreenCanvas(N,P):sc("canvas")}function A(N,P,he){let Ce=1,Ge=Lt(N);if((Ge.width>he||Ge.height>he)&&(Ce=he/Math.max(Ge.width,Ge.height)),Ce<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ue=Math.floor(Ce*Ge.width),vt=Math.floor(Ce*Ge.height);v===void 0&&(v=w(Ue,vt));let bt=P?w(Ue,vt):v;return bt.width=Ue,bt.height=vt,bt.getContext("2d").drawImage(N,0,0,Ue,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ge.width+"x"+Ge.height+") to ("+Ue+"x"+vt+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ge.width+"x"+Ge.height+")."),N;return N}function _(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function H(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(N,P,he,Ce,Ge=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ue=P;if(P===i.RED&&(he===i.FLOAT&&(Ue=i.R32F),he===i.HALF_FLOAT&&(Ue=i.R16F),he===i.UNSIGNED_BYTE&&(Ue=i.R8)),P===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ue=i.R8UI),he===i.UNSIGNED_SHORT&&(Ue=i.R16UI),he===i.UNSIGNED_INT&&(Ue=i.R32UI),he===i.BYTE&&(Ue=i.R8I),he===i.SHORT&&(Ue=i.R16I),he===i.INT&&(Ue=i.R32I)),P===i.RG&&(he===i.FLOAT&&(Ue=i.RG32F),he===i.HALF_FLOAT&&(Ue=i.RG16F),he===i.UNSIGNED_BYTE&&(Ue=i.RG8)),P===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ue=i.RG8UI),he===i.UNSIGNED_SHORT&&(Ue=i.RG16UI),he===i.UNSIGNED_INT&&(Ue=i.RG32UI),he===i.BYTE&&(Ue=i.RG8I),he===i.SHORT&&(Ue=i.RG16I),he===i.INT&&(Ue=i.RG32I)),P===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ue=i.RGB8UI),he===i.UNSIGNED_SHORT&&(Ue=i.RGB16UI),he===i.UNSIGNED_INT&&(Ue=i.RGB32UI),he===i.BYTE&&(Ue=i.RGB8I),he===i.SHORT&&(Ue=i.RGB16I),he===i.INT&&(Ue=i.RGB32I)),P===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ue=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(Ue=i.RGBA16UI),he===i.UNSIGNED_INT&&(Ue=i.RGBA32UI),he===i.BYTE&&(Ue=i.RGBA8I),he===i.SHORT&&(Ue=i.RGBA16I),he===i.INT&&(Ue=i.RGBA32I)),P===i.RGB&&he===i.UNSIGNED_INT_5_9_9_9_REV&&(Ue=i.RGB9_E5),P===i.RGBA){let vt=Ge?yu:Yn.getTransfer(Ce);he===i.FLOAT&&(Ue=i.RGBA32F),he===i.HALF_FLOAT&&(Ue=i.RGBA16F),he===i.UNSIGNED_BYTE&&(Ue=vt===ai?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(Ue=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(Ue=i.RGB5_A1)}return(Ue===i.R16F||Ue===i.R32F||Ue===i.RG16F||Ue===i.RG32F||Ue===i.RGBA16F||Ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ue}function C(N,P){let he;return N?P===null||P===So||P===hl?he=i.DEPTH24_STENCIL8:P===ws?he=i.DEPTH32F_STENCIL8:P===vc&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===So||P===hl?he=i.DEPTH_COMPONENT24:P===ws?he=i.DEPTH_COMPONENT32F:P===vc&&(he=i.DEPTH_COMPONENT16),he}function Q(N,P){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==wr&&N.minFilter!==Bi?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function $(N){let P=N.target;P.removeEventListener("dispose",$),se(P),P.isVideoTexture&&u.delete(P)}function te(N){let P=N.target;P.removeEventListener("dispose",te),I(P)}function se(N){let P=n.get(N);if(P.__webglInit===void 0)return;let he=N.source,Ce=x.get(he);if(Ce){let Ge=Ce[P.__cacheKey];Ge.usedTimes--,Ge.usedTimes===0&&D(N),Object.keys(Ce).length===0&&x.delete(he)}n.remove(N)}function D(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let he=N.source,Ce=x.get(he);delete Ce[P.__cacheKey],a.memory.textures--}function I(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(P.__webglFramebuffer[Ce]))for(let Ge=0;Ge<P.__webglFramebuffer[Ce].length;Ge++)i.deleteFramebuffer(P.__webglFramebuffer[Ce][Ge]);else i.deleteFramebuffer(P.__webglFramebuffer[Ce]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Ce])}else{if(Array.isArray(P.__webglFramebuffer))for(let Ce=0;Ce<P.__webglFramebuffer.length;Ce++)i.deleteFramebuffer(P.__webglFramebuffer[Ce]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Ce=0;Ce<P.__webglColorRenderbuffer.length;Ce++)P.__webglColorRenderbuffer[Ce]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Ce]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let he=N.textures;for(let Ce=0,Ge=he.length;Ce<Ge;Ce++){let Ue=n.get(he[Ce]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(he[Ce])}n.remove(N)}let K=0;function ye(){K=0}function fe(){let N=K;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),K+=1,N}function _e(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function X(N,P){let he=n.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.version>0&&he.__version!==N.version){let Ce=N.image;if(Ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(he,N,P);return}}t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+P)}function Se(N,P){let he=n.get(N);if(N.version>0&&he.__version!==N.version){Ae(he,N,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+P)}function Ne(N,P){let he=n.get(N);if(N.version>0&&he.__version!==N.version){Ae(he,N,P);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+P)}function Me(N,P){let he=n.get(N);if(N.version>0&&he.__version!==N.version){Ze(he,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+P)}let nt={[ic]:i.REPEAT,[mo]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},pt={[wr]:i.NEAREST,[D2]:i.NEAREST_MIPMAP_NEAREST,[Vu]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[of]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},We={[O2]:i.NEVER,[X2]:i.ALWAYS,[H2]:i.LESS,[wm]:i.LEQUAL,[V2]:i.EQUAL,[q2]:i.GEQUAL,[G2]:i.GREATER,[W2]:i.NOTEQUAL};function Kt(N,P){if(P.type===ws&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Bi||P.magFilter===of||P.magFilter===Vu||P.magFilter===Ss||P.minFilter===Bi||P.minFilter===of||P.minFilter===Vu||P.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,nt[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,nt[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,nt[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,pt[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,pt[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,We[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===wr||P.minFilter!==Vu&&P.minFilter!==Ss||P.type===ws&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function sn(N,P){let he=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",$));let Ce=P.source,Ge=x.get(Ce);Ge===void 0&&(Ge={},x.set(Ce,Ge));let Ue=_e(P);if(Ue!==N.__cacheKey){Ge[Ue]===void 0&&(Ge[Ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,he=!0),Ge[Ue].usedTimes++;let vt=Ge[N.__cacheKey];vt!==void 0&&(Ge[N.__cacheKey].usedTimes--,vt.usedTimes===0&&D(P)),N.__cacheKey=Ue,N.__webglTexture=Ge[Ue].texture}return he}function Ae(N,P,he){let Ce=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ce=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Ce=i.TEXTURE_3D);let Ge=sn(N,P),Ue=P.source;t.bindTexture(Ce,N.__webglTexture,i.TEXTURE0+he);let vt=n.get(Ue);if(Ue.version!==vt.__version||Ge===!0){t.activeTexture(i.TEXTURE0+he);let bt=Yn.getPrimaries(Yn.workingColorSpace),Mt=P.colorSpace===Ha?null:Yn.getPrimaries(P.colorSpace),Bn=P.colorSpace===Ha||bt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bn);let ve=A(P.image,!1,r.maxTextureSize);ve=fn(P,ve);let Be=s.convert(P.format,P.colorSpace),ut=s.convert(P.type),Qt=U(P.internalFormat,Be,ut,P.colorSpace,P.isVideoTexture);Kt(Ce,P);let At,zn=P.mipmaps,je=P.isVideoTexture!==!0,Mn=vt.__version===void 0||Ge===!0,ne=Ue.dataReady,It=Q(P,ve);if(P.isDepthTexture)Qt=C(P.format===el,P.type),Mn&&(je?t.texStorage2D(i.TEXTURE_2D,1,Qt,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Qt,ve.width,ve.height,0,Be,ut,null));else if(P.isDataTexture)if(zn.length>0){je&&Mn&&t.texStorage2D(i.TEXTURE_2D,It,Qt,zn[0].width,zn[0].height);for(let De=0,$e=zn.length;De<$e;De++)At=zn[De],je?ne&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,At.width,At.height,Be,ut,At.data):t.texImage2D(i.TEXTURE_2D,De,Qt,At.width,At.height,0,Be,ut,At.data);P.generateMipmaps=!1}else je?(Mn&&t.texStorage2D(i.TEXTURE_2D,It,Qt,ve.width,ve.height),ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,Be,ut,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Qt,ve.width,ve.height,0,Be,ut,ve.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){je&&Mn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,Qt,zn[0].width,zn[0].height,ve.depth);for(let De=0,$e=zn.length;De<$e;De++)if(At=zn[De],P.format!==Qr)if(Be!==null)if(je){if(ne)if(P.layerUpdates.size>0){let zt=Lm(At.width,At.height,P.format,P.type);for(let St of P.layerUpdates){let Sn=At.data.subarray(St*zt/At.data.BYTES_PER_ELEMENT,(St+1)*zt/At.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,St,At.width,At.height,1,Be,Sn)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,At.width,At.height,ve.depth,Be,At.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,Qt,At.width,At.height,ve.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,At.width,At.height,ve.depth,Be,ut,At.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,Qt,At.width,At.height,ve.depth,0,Be,ut,At.data)}else{je&&Mn&&t.texStorage2D(i.TEXTURE_2D,It,Qt,zn[0].width,zn[0].height);for(let De=0,$e=zn.length;De<$e;De++)At=zn[De],P.format!==Qr?Be!==null?je?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,At.width,At.height,Be,At.data):t.compressedTexImage2D(i.TEXTURE_2D,De,Qt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?ne&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,At.width,At.height,Be,ut,At.data):t.texImage2D(i.TEXTURE_2D,De,Qt,At.width,At.height,0,Be,ut,At.data)}else if(P.isDataArrayTexture)if(je){if(Mn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,Qt,ve.width,ve.height,ve.depth),ne)if(P.layerUpdates.size>0){let De=Lm(ve.width,ve.height,P.format,P.type);for(let $e of P.layerUpdates){let zt=ve.data.subarray($e*De/ve.data.BYTES_PER_ELEMENT,($e+1)*De/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ve.width,ve.height,1,Be,ut,zt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Be,ut,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,ve.width,ve.height,ve.depth,0,Be,ut,ve.data);else if(P.isData3DTexture)je?(Mn&&t.texStorage3D(i.TEXTURE_3D,It,Qt,ve.width,ve.height,ve.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Be,ut,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Qt,ve.width,ve.height,ve.depth,0,Be,ut,ve.data);else if(P.isFramebufferTexture){if(Mn)if(je)t.texStorage2D(i.TEXTURE_2D,It,Qt,ve.width,ve.height);else{let De=ve.width,$e=ve.height;for(let zt=0;zt<It;zt++)t.texImage2D(i.TEXTURE_2D,zt,Qt,De,$e,0,Be,ut,null),De>>=1,$e>>=1}}else if(zn.length>0){if(je&&Mn){let De=Lt(zn[0]);t.texStorage2D(i.TEXTURE_2D,It,Qt,De.width,De.height)}for(let De=0,$e=zn.length;De<$e;De++)At=zn[De],je?ne&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Be,ut,At):t.texImage2D(i.TEXTURE_2D,De,Qt,Be,ut,At);P.generateMipmaps=!1}else if(je){if(Mn){let De=Lt(ve);t.texStorage2D(i.TEXTURE_2D,It,Qt,De.width,De.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,ut,ve)}else t.texImage2D(i.TEXTURE_2D,0,Qt,Be,ut,ve);_(P)&&p(Ce),vt.__version=Ue.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Ze(N,P,he){if(P.image.length!==6)return;let Ce=sn(N,P),Ge=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+he);let Ue=n.get(Ge);if(Ge.version!==Ue.__version||Ce===!0){t.activeTexture(i.TEXTURE0+he);let vt=Yn.getPrimaries(Yn.workingColorSpace),bt=P.colorSpace===Ha?null:Yn.getPrimaries(P.colorSpace),Mt=P.colorSpace===Ha||vt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Bn=P.isCompressedTexture||P.image[0].isCompressedTexture,ve=P.image[0]&&P.image[0].isDataTexture,Be=[];for(let $e=0;$e<6;$e++)!Bn&&!ve?Be[$e]=A(P.image[$e],!0,r.maxCubemapSize):Be[$e]=ve?P.image[$e].image:P.image[$e],Be[$e]=fn(P,Be[$e]);let ut=Be[0],Qt=s.convert(P.format,P.colorSpace),At=s.convert(P.type),zn=U(P.internalFormat,Qt,At,P.colorSpace),je=P.isVideoTexture!==!0,Mn=Ue.__version===void 0||Ce===!0,ne=Ge.dataReady,It=Q(P,ut);Kt(i.TEXTURE_CUBE_MAP,P);let De;if(Bn){je&&Mn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,zn,ut.width,ut.height);for(let $e=0;$e<6;$e++){De=Be[$e].mipmaps;for(let zt=0;zt<De.length;zt++){let St=De[zt];P.format!==Qr?Qt!==null?je?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt,0,0,St.width,St.height,Qt,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt,zn,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt,0,0,St.width,St.height,Qt,At,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt,zn,St.width,St.height,0,Qt,At,St.data)}}}else{if(De=P.mipmaps,je&&Mn){De.length>0&&It++;let $e=Lt(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,zn,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(ve){je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Be[$e].width,Be[$e].height,Qt,At,Be[$e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,zn,Be[$e].width,Be[$e].height,0,Qt,At,Be[$e].data);for(let zt=0;zt<De.length;zt++){let Sn=De[zt].image[$e].image;je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt+1,0,0,Sn.width,Sn.height,Qt,At,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt+1,zn,Sn.width,Sn.height,0,Qt,At,Sn.data)}}else{je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Qt,At,Be[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,zn,Qt,At,Be[$e]);for(let zt=0;zt<De.length;zt++){let St=De[zt];je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt+1,0,0,Qt,At,St.image[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,zt+1,zn,Qt,At,St.image[$e])}}}_(P)&&p(i.TEXTURE_CUBE_MAP),Ue.__version=Ge.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function xt(N,P,he,Ce,Ge,Ue){let vt=s.convert(he.format,he.colorSpace),bt=s.convert(he.type),Mt=U(he.internalFormat,vt,bt,he.colorSpace),Bn=n.get(P),ve=n.get(he);if(ve.__renderTarget=P,!Bn.__hasExternalTextures){let Be=Math.max(1,P.width>>Ue),ut=Math.max(1,P.height>>Ue);Ge===i.TEXTURE_3D||Ge===i.TEXTURE_2D_ARRAY?t.texImage3D(Ge,Ue,Mt,Be,ut,P.depth,0,vt,bt,null):t.texImage2D(Ge,Ue,Mt,Be,ut,0,vt,bt,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ot(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,Ge,ve.__webglTexture,0,qe(P)):(Ge===i.TEXTURE_2D||Ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ce,Ge,ve.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(N,P,he){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let Ce=P.depthTexture,Ge=Ce&&Ce.isDepthTexture?Ce.type:null,Ue=C(P.stencilBuffer,Ge),vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=qe(P);Ot(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Ue,P.width,P.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ue,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,N)}else{let Ce=P.textures;for(let Ge=0;Ge<Ce.length;Ge++){let Ue=Ce[Ge],vt=s.convert(Ue.format,Ue.colorSpace),bt=s.convert(Ue.type),Mt=U(Ue.internalFormat,vt,bt,Ue.colorSpace),Bn=qe(P);he&&Ot(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bn,Mt,P.width,P.height):Ot(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bn,Mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Ce=n.get(P.depthTexture);Ce.__renderTarget=P,(!Ce.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),X(P.depthTexture,0);let Ge=Ce.__webglTexture,Ue=qe(P);if(P.depthTexture.format===Jo)Ot(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0);else if(P.depthTexture.format===el)Ot(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0);else throw new Error("Unknown depthTexture format")}function an(N){let P=n.get(N),he=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let Ce=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Ce){let Ge=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Ce.removeEventListener("dispose",Ge)};Ce.addEventListener("dispose",Ge),P.__depthDisposeCallback=Ge}P.__boundDepthTexture=Ce}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");en(P.__webglFramebuffer,N)}else if(he){P.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Ce]),P.__webglDepthbuffer[Ce]===void 0)P.__webglDepthbuffer[Ce]=i.createRenderbuffer(),it(P.__webglDepthbuffer[Ce],N,!1);else{let Ge=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=P.__webglDepthbuffer[Ce];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,Ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),it(P.__webglDepthbuffer,N,!1);else{let Ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,Ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(N,P,he){let Ce=n.get(N);P!==void 0&&xt(Ce.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&an(N)}function Un(N){let P=N.texture,he=n.get(N),Ce=n.get(P);N.addEventListener("dispose",te);let Ge=N.textures,Ue=N.isWebGLCubeRenderTarget===!0,vt=Ge.length>1;if(vt||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture()),Ce.__version=P.version,a.memory.textures++),Ue){he.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0){he.__webglFramebuffer[bt]=[];for(let Mt=0;Mt<P.mipmaps.length;Mt++)he.__webglFramebuffer[bt][Mt]=i.createFramebuffer()}else he.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){he.__webglFramebuffer=[];for(let bt=0;bt<P.mipmaps.length;bt++)he.__webglFramebuffer[bt]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(vt)for(let bt=0,Mt=Ge.length;bt<Mt;bt++){let Bn=n.get(Ge[bt]);Bn.__webglTexture===void 0&&(Bn.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ot(N)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let bt=0;bt<Ge.length;bt++){let Mt=Ge[bt];he.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[bt]);let Bn=s.convert(Mt.format,Mt.colorSpace),ve=s.convert(Mt.type),Be=U(Mt.internalFormat,Bn,ve,Mt.colorSpace,N.isXRRenderTarget===!0),ut=qe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Be,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,he.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),it(he.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,Ce.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,P);for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)xt(he.__webglFramebuffer[bt][Mt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Mt);else xt(he.__webglFramebuffer[bt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);_(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(vt){for(let bt=0,Mt=Ge.length;bt<Mt;bt++){let Bn=Ge[bt],ve=n.get(Bn);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),Kt(i.TEXTURE_2D,Bn),xt(he.__webglFramebuffer,N,Bn,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),_(Bn)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let bt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(bt,Ce.__webglTexture),Kt(bt,P),P.mipmaps&&P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)xt(he.__webglFramebuffer[Mt],N,P,i.COLOR_ATTACHMENT0,bt,Mt);else xt(he.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,bt,0);_(P)&&p(bt),t.unbindTexture()}N.depthBuffer&&an(N)}function Ie(N){let P=N.textures;for(let he=0,Ce=P.length;he<Ce;he++){let Ge=P[he];if(_(Ge)){let Ue=H(N),vt=n.get(Ge).__webglTexture;t.bindTexture(Ue,vt),p(Ue),t.unbindTexture()}}}let ot=[],V=[];function $t(N){if(N.samples>0){if(Ot(N)===!1){let P=N.textures,he=N.width,Ce=N.height,Ge=i.COLOR_BUFFER_BIT,Ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(N),bt=P.length>1;if(bt)for(let Mt=0;Mt<P.length;Mt++)t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Mt=0;Mt<P.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Ge|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Ge|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Bn=n.get(P[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bn,0)}i.blitFramebuffer(0,0,he,Ce,0,0,he,Ce,Ge,i.NEAREST),c===!0&&(ot.length=0,V.length=0,ot.push(i.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ot.push(Ue),V.push(Ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Mt=0;Mt<P.length;Mt++){t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Bn=n.get(P[Mt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Bn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function qe(N){return Math.min(r.maxSamples,N.samples)}function Ot(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function dt(N){let P=a.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function fn(N,P){let he=N.colorSpace,Ce=N.format,Ge=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||he!==tl&&he!==Ha&&(Yn.getTransfer(he)===ai?(Ce!==Qr||Ge!==ia)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),P}function Lt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=fe,this.resetTextureUnits=ye,this.setTexture2D=X,this.setTexture2DArray=Se,this.setTexture3D=Ne,this.setTextureCube=Me,this.rebindTextures=Vt,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ot}function _S(i,e){function t(n,r=Ha){let s,a=Yn.getTransfer(r);if(n===ia)return i.UNSIGNED_BYTE;if(n===cf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pm)return i.BYTE;if(n===mm)return i.SHORT;if(n===vc)return i.UNSIGNED_SHORT;if(n===lf)return i.INT;if(n===So)return i.UNSIGNED_INT;if(n===ws)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===vm)return i.ALPHA;if(n===xm)return i.RGB;if(n===Qr)return i.RGBA;if(n===ym)return i.LUMINANCE;if(n===_m)return i.LUMINANCE_ALPHA;if(n===Jo)return i.DEPTH_COMPONENT;if(n===el)return i.DEPTH_STENCIL;if(n===bm)return i.RED;if(n===hf)return i.RED_INTEGER;if(n===Mm)return i.RG;if(n===ff)return i.RG_INTEGER;if(n===df)return i.RGBA_INTEGER;if(n===Gu||n===Wu||n===qu||n===Xu)if(a===ai)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pf||n===mf||n===gf||n===vf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xf||n===yf||n===_f)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xf||n===yf)return a===ai?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_f)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bf||n===Mf||n===Sf||n===wf||n===Ef||n===Tf||n===Af||n===Rf||n===Cf||n===Pf||n===Lf||n===If||n===zf||n===Ff)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ef)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Af)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===If)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zf)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ff)return a===ai?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zu||n===Df||n===Uf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zu)return a===ai?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Df)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sm||n===Bf||n===Nf||n===kf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bS={type:"move"},Yu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let A of e.hand.values()){let _=t.getJointPose(A,n),p=this._getHandJoint(d,A);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let u=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],x=u.position.distanceTo(v.position),y=.02,w=.005;d.inputState.pinching&&x>y+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=y-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Br;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,Wm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Oi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:MS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new An(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends Ba{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,d=null,u=null,v=null,x=null,y=null,w=null,A=new Wm,_=t.getContextAttributes(),p=null,H=null,U=[],C=[],Q=new at,$=null,te=new Sr;te.viewport=new On;let se=new Sr;se.viewport=new On;let D=[te,se],I=new qh,K=null,ye=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ae){let Ze=U[Ae];return Ze===void 0&&(Ze=new Yu,U[Ae]=Ze),Ze.getTargetRaySpace()},this.getControllerGrip=function(Ae){let Ze=U[Ae];return Ze===void 0&&(Ze=new Yu,U[Ae]=Ze),Ze.getGripSpace()},this.getHand=function(Ae){let Ze=U[Ae];return Ze===void 0&&(Ze=new Yu,U[Ae]=Ze),Ze.getHandSpace()};function fe(Ae){let Ze=C.indexOf(Ae.inputSource);if(Ze===-1)return;let xt=U[Ze];xt!==void 0&&(xt.update(Ae.inputSource,Ae.frame,d||a),xt.dispatchEvent({type:Ae.type,data:Ae.inputSource}))}function _e(){r.removeEventListener("select",fe),r.removeEventListener("selectstart",fe),r.removeEventListener("selectend",fe),r.removeEventListener("squeeze",fe),r.removeEventListener("squeezestart",fe),r.removeEventListener("squeezeend",fe),r.removeEventListener("end",_e),r.removeEventListener("inputsourceschange",X);for(let Ae=0;Ae<U.length;Ae++){let Ze=C[Ae];Ze!==null&&(C[Ae]=null,U[Ae].disconnect(Ze))}K=null,ye=null,A.reset(),e.setRenderTarget(p),y=null,x=null,v=null,r=null,H=null,sn.stop(),n.isPresenting=!1,e.setPixelRatio($),e.setSize(Q.width,Q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ae){s=Ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ae){o=Ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Ae){d=Ae},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(Ae){if(r=Ae,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",fe),r.addEventListener("selectstart",fe),r.addEventListener("selectend",fe),r.addEventListener("squeeze",fe),r.addEventListener("squeezestart",fe),r.addEventListener("squeezeend",fe),r.addEventListener("end",_e),r.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),$=e.getPixelRatio(),e.getSize(Q),r.renderState.layers===void 0){let Ze={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(r,t,Ze),r.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),H=new Li(y.framebufferWidth,y.framebufferHeight,{format:Qr,type:ia,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Ze=null,xt=null,it=null;_.depth&&(it=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ze=_.stencil?el:Jo,xt=_.stencil?hl:So);let en={colorFormat:t.RGBA8,depthFormat:it,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(en),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),H=new Li(x.textureWidth,x.textureHeight,{format:Qr,type:ia,depthTexture:new Cu(x.textureWidth,x.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Ze),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(o),sn.setContext(r),sn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function X(Ae){for(let Ze=0;Ze<Ae.removed.length;Ze++){let xt=Ae.removed[Ze],it=C.indexOf(xt);it>=0&&(C[it]=null,U[it].disconnect(xt))}for(let Ze=0;Ze<Ae.added.length;Ze++){let xt=Ae.added[Ze],it=C.indexOf(xt);if(it===-1){for(let an=0;an<U.length;an++)if(an>=C.length){C.push(xt),it=an;break}else if(C[an]===null){C[an]=xt,it=an;break}if(it===-1)break}let en=U[it];en&&en.connect(xt)}}let Se=new oe,Ne=new oe;function Me(Ae,Ze,xt){Se.setFromMatrixPosition(Ze.matrixWorld),Ne.setFromMatrixPosition(xt.matrixWorld);let it=Se.distanceTo(Ne),en=Ze.projectionMatrix.elements,an=xt.projectionMatrix.elements,Vt=en[14]/(en[10]-1),Un=en[14]/(en[10]+1),Ie=(en[9]+1)/en[5],ot=(en[9]-1)/en[5],V=(en[8]-1)/en[0],$t=(an[8]+1)/an[0],qe=Vt*V,Ot=Vt*$t,dt=it/(-V+$t),fn=dt*-V;if(Ze.matrixWorld.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.translateX(fn),Ae.translateZ(dt),Ae.matrixWorld.compose(Ae.position,Ae.quaternion,Ae.scale),Ae.matrixWorldInverse.copy(Ae.matrixWorld).invert(),en[10]===-1)Ae.projectionMatrix.copy(Ze.projectionMatrix),Ae.projectionMatrixInverse.copy(Ze.projectionMatrixInverse);else{let Lt=Vt+dt,N=Un+dt,P=qe-fn,he=Ot+(it-fn),Ce=Ie*Un/N*Lt,Ge=ot*Un/N*Lt;Ae.projectionMatrix.makePerspective(P,he,Ce,Ge,Lt,N),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert()}}function nt(Ae,Ze){Ze===null?Ae.matrixWorld.copy(Ae.matrix):Ae.matrixWorld.multiplyMatrices(Ze.matrixWorld,Ae.matrix),Ae.matrixWorldInverse.copy(Ae.matrixWorld).invert()}this.updateCamera=function(Ae){if(r===null)return;let Ze=Ae.near,xt=Ae.far;A.texture!==null&&(A.depthNear>0&&(Ze=A.depthNear),A.depthFar>0&&(xt=A.depthFar)),I.near=se.near=te.near=Ze,I.far=se.far=te.far=xt,(K!==I.near||ye!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),K=I.near,ye=I.far),te.layers.mask=Ae.layers.mask|2,se.layers.mask=Ae.layers.mask|4,I.layers.mask=te.layers.mask|se.layers.mask;let it=Ae.parent,en=I.cameras;nt(I,it);for(let an=0;an<en.length;an++)nt(en[an],it);en.length===2?Me(I,te,se):I.projectionMatrix.copy(te.projectionMatrix),pt(Ae,I,it)};function pt(Ae,Ze,xt){xt===null?Ae.matrix.copy(Ze.matrixWorld):(Ae.matrix.copy(xt.matrixWorld),Ae.matrix.invert(),Ae.matrix.multiply(Ze.matrixWorld)),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.updateMatrixWorld(!0),Ae.projectionMatrix.copy(Ze.projectionMatrix),Ae.projectionMatrixInverse.copy(Ze.projectionMatrixInverse),Ae.isPerspectiveCamera&&(Ae.fov=yh*2*Math.atan(1/Ae.projectionMatrix.elements[5]),Ae.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(x===null&&y===null))return c},this.setFoveation=function(Ae){c=Ae,x!==null&&(x.fixedFoveation=Ae),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Ae)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)};let We=null;function Kt(Ae,Ze){if(u=Ze.getViewerPose(d||a),w=Ze,u!==null){let xt=u.views;y!==null&&(e.setRenderTargetFramebuffer(H,y.framebuffer),e.setRenderTarget(H));let it=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let an=0;an<xt.length;an++){let Vt=xt[an],Un=null;if(y!==null)Un=y.getViewport(Vt);else{let ot=v.getViewSubImage(x,Vt);Un=ot.viewport,an===0&&(e.setRenderTargetTextures(H,ot.colorTexture,x.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(H))}let Ie=D[an];Ie===void 0&&(Ie=new Sr,Ie.layers.enable(an),Ie.viewport=new On,D[an]=Ie),Ie.matrix.fromArray(Vt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Vt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Un.x,Un.y,Un.width,Un.height),an===0&&(I.matrix.copy(Ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(Ie)}let en=r.enabledFeatures;if(en&&en.includes("depth-sensing")){let an=v.getDepthInformation(xt[0]);an&&an.isValid&&an.texture&&A.init(e,an,r.renderState)}}for(let xt=0;xt<U.length;xt++){let it=C[xt],en=U[xt];it!==null&&en!==void 0&&en.update(it,Ze,d||a)}We&&We(Ae,Ze),Ze.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ze}),w=null}let sn=new Tv;sn.setAnimationLoop(Kt),this.setAnimationLoop=function(Ae){We=Ae},this.dispose=function(){}}},ml=new os,wS=new oi;function ES(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Am(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,H,U,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),v(_,p)):p.isMeshPhongMaterial?(s(_,p),u(_,p)):p.isMeshStandardMaterial?(s(_,p),x(_,p),p.isMeshPhysicalMaterial&&y(_,p,C)):p.isMeshMatcapMaterial?(s(_,p),w(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),A(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,H,U):p.isSpriteMaterial?d(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Gi&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Gi&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let H=e.get(p),U=H.envMap,C=H.envMapRotation;U&&(_.envMap.value=U,ml.copy(C),ml.x*=-1,ml.y*=-1,ml.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ml.y*=-1,ml.z*=-1),_.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(ml)),_.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,H,U){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*H,_.scale.value=U*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function d(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function v(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function x(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function y(_,p,H){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gi&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=H.texture,_.transmissionSamplerSize.value.set(H.width,H.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,p){p.matcap&&(_.matcap.value=p.matcap)}function A(_,p){let H=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(H.matrixWorld),_.nearDistance.value=H.shadow.camera.near,_.farDistance.value=H.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function TS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(H,U){let C=U.program;n.uniformBlockBinding(H,C)}function d(H,U){let C=r[H.id];C===void 0&&(w(H),C=u(H),r[H.id]=C,H.addEventListener("dispose",_));let Q=U.program;n.updateUBOMapping(H,Q);let $=e.render.frame;s[H.id]!==$&&(x(H),s[H.id]=$)}function u(H){let U=v();H.__bindingPointIndex=U;let C=i.createBuffer(),Q=H.__size,$=H.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,Q,$),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,C),C}function v(){for(let H=0;H<o;H++)if(a.indexOf(H)===-1)return a.push(H),H;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(H){let U=r[H.id],C=H.uniforms,Q=H.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let $=0,te=C.length;$<te;$++){let se=Array.isArray(C[$])?C[$]:[C[$]];for(let D=0,I=se.length;D<I;D++){let K=se[D];if(y(K,$,D,Q)===!0){let ye=K.__offset,fe=Array.isArray(K.value)?K.value:[K.value],_e=0;for(let X=0;X<fe.length;X++){let Se=fe[X],Ne=A(Se);typeof Se=="number"||typeof Se=="boolean"?(K.__data[0]=Se,i.bufferSubData(i.UNIFORM_BUFFER,ye+_e,K.__data)):Se.isMatrix3?(K.__data[0]=Se.elements[0],K.__data[1]=Se.elements[1],K.__data[2]=Se.elements[2],K.__data[3]=0,K.__data[4]=Se.elements[3],K.__data[5]=Se.elements[4],K.__data[6]=Se.elements[5],K.__data[7]=0,K.__data[8]=Se.elements[6],K.__data[9]=Se.elements[7],K.__data[10]=Se.elements[8],K.__data[11]=0):(Se.toArray(K.__data,_e),_e+=Ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ye,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(H,U,C,Q){let $=H.value,te=U+"_"+C;if(Q[te]===void 0)return typeof $=="number"||typeof $=="boolean"?Q[te]=$:Q[te]=$.clone(),!0;{let se=Q[te];if(typeof $=="number"||typeof $=="boolean"){if(se!==$)return Q[te]=$,!0}else if(se.equals($)===!1)return se.copy($),!0}return!1}function w(H){let U=H.uniforms,C=0,Q=16;for(let te=0,se=U.length;te<se;te++){let D=Array.isArray(U[te])?U[te]:[U[te]];for(let I=0,K=D.length;I<K;I++){let ye=D[I],fe=Array.isArray(ye.value)?ye.value:[ye.value];for(let _e=0,X=fe.length;_e<X;_e++){let Se=fe[_e],Ne=A(Se),Me=C%Q,nt=Me%Ne.boundary,pt=Me+nt;C+=nt,pt!==0&&Q-pt<Ne.storage&&(C+=Q-pt),ye.__data=new Float32Array(Ne.storage/Float32Array.BYTES_PER_ELEMENT),ye.__offset=C,C+=Ne.storage}}}let $=C%Q;return $>0&&(C+=Q-$),H.__size=C,H.__cache={},this}function A(H){let U={boundary:0,storage:0};return typeof H=="number"||typeof H=="boolean"?(U.boundary=4,U.storage=4):H.isVector2?(U.boundary=8,U.storage=8):H.isVector3||H.isColor?(U.boundary=16,U.storage=12):H.isVector4?(U.boundary=16,U.storage=16):H.isMatrix3?(U.boundary=48,U.storage=48):H.isMatrix4?(U.boundary=64,U.storage=64):H.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",H),U}function _(H){let U=H.target;U.removeEventListener("dispose",_);let C=a.indexOf(U.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function p(){for(let H in r)i.deleteBuffer(r[H]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}var Wf=class{constructor(e={}){let{canvas:t=Z2(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let w=new Uint32Array(4),A=new Int32Array(4),_=null,p=null,H=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wi,this.toneMapping=Os,this.toneMappingExposure=1;let C=this,Q=!1,$=0,te=0,se=null,D=-1,I=null,K=new On,ye=new On,fe=null,_e=new Ln(0),X=0,Se=t.width,Ne=t.height,Me=1,nt=null,pt=null,We=new On(0,0,Se,Ne),Kt=new On(0,0,Se,Ne),sn=!1,Ae=new Tu,Ze=!1,xt=!1,it=new oi,en=new oi,an=new oe,Vt=new On,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ot(){return se===null?Me:1}let V=n;function $t(z,ce){return t.getContext(z,ce)}try{let z={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",zt,!1),t.addEventListener("webglcontextcreationerror",St,!1),V===null){let ce="webgl2";if(V=$t(ce,z),V===null)throw $t(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let qe,Ot,dt,fn,Lt,N,P,he,Ce,Ge,Ue,vt,bt,Mt,Bn,ve,Be,ut,Qt,At,zn,je,Mn,ne;function It(){qe=new Gb(V),qe.init(),je=new _S(V,qe),Ot=new Bb(V,qe,e,je),dt=new xS(V,qe),Ot.reverseDepthBuffer&&x&&dt.buffers.depth.setReversed(!0),fn=new Xb(V),Lt=new sS,N=new yS(V,qe,dt,Lt,Ot,je,fn),P=new kb(C),he=new Vb(C),Ce=new jy(V),Mn=new Db(V,Ce),Ge=new Wb(V,Ce,fn,Mn),Ue=new $b(V,Ge,Ce,fn),Qt=new Zb(V,Ot,N),ve=new Nb(Lt),vt=new rS(C,P,he,qe,Ot,Mn,ve),bt=new ES(C,Lt),Mt=new oS,Bn=new dS(qe),ut=new Fb(C,P,he,dt,Ue,y,c),Be=new gS(C,Ue,Ot),ne=new TS(V,fn,Ot,dt),At=new Ub(V,qe,fn),zn=new qb(V,qe,fn),fn.programs=vt.programs,C.capabilities=Ot,C.extensions=qe,C.properties=Lt,C.renderLists=Mt,C.shadowMap=Be,C.state=dt,C.info=fn}It();let De=new qm(C,V);this.xr=De,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let z=qe.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=qe.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(z){z!==void 0&&(Me=z,this.setSize(Se,Ne,!1))},this.getSize=function(z){return z.set(Se,Ne)},this.setSize=function(z,ce,we=!0){if(De.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Se=z,Ne=ce,t.width=Math.floor(z*Me),t.height=Math.floor(ce*Me),we===!0&&(t.style.width=z+"px",t.style.height=ce+"px"),this.setViewport(0,0,z,ce)},this.getDrawingBufferSize=function(z){return z.set(Se*Me,Ne*Me).floor()},this.setDrawingBufferSize=function(z,ce,we){Se=z,Ne=ce,Me=we,t.width=Math.floor(z*we),t.height=Math.floor(ce*we),this.setViewport(0,0,z,ce)},this.getCurrentViewport=function(z){return z.copy(K)},this.getViewport=function(z){return z.copy(We)},this.setViewport=function(z,ce,we,O){z.isVector4?We.set(z.x,z.y,z.z,z.w):We.set(z,ce,we,O),dt.viewport(K.copy(We).multiplyScalar(Me).round())},this.getScissor=function(z){return z.copy(Kt)},this.setScissor=function(z,ce,we,O){z.isVector4?Kt.set(z.x,z.y,z.z,z.w):Kt.set(z,ce,we,O),dt.scissor(ye.copy(Kt).multiplyScalar(Me).round())},this.getScissorTest=function(){return sn},this.setScissorTest=function(z){dt.setScissorTest(sn=z)},this.setOpaqueSort=function(z){nt=z},this.setTransparentSort=function(z){pt=z},this.getClearColor=function(z){return z.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(z=!0,ce=!0,we=!0){let O=0;if(z){let F=!1;if(se!==null){let j=se.texture.format;F=j===df||j===ff||j===hf}if(F){let j=se.texture.type,Pe=j===ia||j===So||j===vc||j===hl||j===cf||j===uf,et=ut.getClearColor(),rt=ut.getClearAlpha(),yt=et.r,Ft=et.g,Dt=et.b;Pe?(w[0]=yt,w[1]=Ft,w[2]=Dt,w[3]=rt,V.clearBufferuiv(V.COLOR,0,w)):(A[0]=yt,A[1]=Ft,A[2]=Dt,A[3]=rt,V.clearBufferiv(V.COLOR,0,A))}else O|=V.COLOR_BUFFER_BIT}ce&&(O|=V.DEPTH_BUFFER_BIT),we&&(O|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",zt,!1),t.removeEventListener("webglcontextcreationerror",St,!1),ut.dispose(),Mt.dispose(),Bn.dispose(),Lt.dispose(),P.dispose(),he.dispose(),Ue.dispose(),Mn.dispose(),ne.dispose(),vt.dispose(),De.dispose(),De.removeEventListener("sessionstart",Ar),De.removeEventListener("sessionend",hs),yi.stop()};function $e(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;let z=fn.autoReset,ce=Be.enabled,we=Be.autoUpdate,O=Be.needsUpdate,F=Be.type;It(),fn.autoReset=z,Be.enabled=ce,Be.autoUpdate=we,Be.needsUpdate=O,Be.type=F}function St(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Sn(z){let ce=z.target;ce.removeEventListener("dispose",Sn),li(ce)}function li(z){ni(z),Lt.remove(z)}function ni(z){let ce=Lt.get(z).programs;ce!==void 0&&(ce.forEach(function(we){vt.releaseProgram(we)}),z.isShaderMaterial&&vt.releaseShaderCache(z))}this.renderBufferDirect=function(z,ce,we,O,F,j){ce===null&&(ce=Un);let Pe=F.isMesh&&F.matrixWorld.determinant()<0,et=Vs(z,ce,we,O,F);dt.setMaterial(O,Pe);let rt=we.index,yt=1;if(O.wireframe===!0){if(rt=Ge.getWireframeAttribute(we),rt===void 0)return;yt=2}let Ft=we.drawRange,Dt=we.attributes.position,wn=Ft.start*yt,Bt=(Ft.start+Ft.count)*yt;j!==null&&(wn=Math.max(wn,j.start*yt),Bt=Math.min(Bt,(j.start+j.count)*yt)),rt!==null?(wn=Math.max(wn,0),Bt=Math.min(Bt,rt.count)):Dt!=null&&(wn=Math.max(wn,0),Bt=Math.min(Bt,Dt.count));let mt=Bt-wn;if(mt<0||mt===1/0)return;Mn.setup(F,O,et,we,rt);let Ke,dn=At;if(rt!==null&&(Ke=Ce.get(rt),dn=zn,dn.setIndex(Ke)),F.isMesh)O.wireframe===!0?(dt.setLineWidth(O.wireframeLinewidth*ot()),dn.setMode(V.LINES)):dn.setMode(V.TRIANGLES);else if(F.isLine){let wt=O.linewidth;wt===void 0&&(wt=1),dt.setLineWidth(wt*ot()),F.isLineSegments?dn.setMode(V.LINES):F.isLineLoop?dn.setMode(V.LINE_LOOP):dn.setMode(V.LINE_STRIP)}else F.isPoints?dn.setMode(V.POINTS):F.isSprite&&dn.setMode(V.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dn.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))dn.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let wt=F._multiDrawStarts,Dn=F._multiDrawCounts,Rn=F._multiDrawCount,mi=rt?Ce.get(rt).bytesPerElement:1,_i=Lt.get(O).currentProgram.getUniforms();for(let Ii=0;Ii<Rn;Ii++)_i.setValue(V,"_gl_DrawID",Ii),dn.render(wt[Ii]/mi,Dn[Ii])}else if(F.isInstancedMesh)dn.renderInstances(wn,mt,F.count);else if(we.isInstancedBufferGeometry){let wt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Dn=Math.min(we.instanceCount,wt);dn.renderInstances(wn,mt,Dn)}else dn.render(wn,mt)};function _n(z,ce,we){z.transparent===!0&&z.side===xi&&z.forceSinglePass===!1?(z.side=Gi,z.needsUpdate=!0,Hs(z,ce,we),z.side=_s,z.needsUpdate=!0,Hs(z,ce,we),z.side=xi):Hs(z,ce,we)}this.compile=function(z,ce,we=null){we===null&&(we=z),p=Bn.get(we),p.init(ce),U.push(p),we.traverseVisible(function(F){F.isLight&&F.layers.test(ce.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),z!==we&&z.traverseVisible(function(F){F.isLight&&F.layers.test(ce.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let O=new Set;return z.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let j=F.material;if(j)if(Array.isArray(j))for(let Pe=0;Pe<j.length;Pe++){let et=j[Pe];_n(et,we,F),O.add(et)}else _n(j,we,F),O.add(j)}),U.pop(),p=null,O},this.compileAsync=function(z,ce,we=null){let O=this.compile(z,ce,we);return new Promise(F=>{function j(){if(O.forEach(function(Pe){Lt.get(Pe).currentProgram.isReady()&&O.delete(Pe)}),O.size===0){F(z);return}setTimeout(j,10)}qe.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Xe=null;function Xi(z){Xe&&Xe(z)}function Ar(){yi.stop()}function hs(){yi.start()}let yi=new Tv;yi.setAnimationLoop(Xi),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(z){Xe=z,De.setAnimationLoop(z),z===null?yi.stop():yi.start()},De.addEventListener("sessionstart",Ar),De.addEventListener("sessionend",hs),this.render=function(z,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(ce),ce=De.getCamera()),z.isScene===!0&&z.onBeforeRender(C,z,ce,se),p=Bn.get(z,U.length),p.init(ce),U.push(p),en.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),Ae.setFromProjectionMatrix(en),xt=this.localClippingEnabled,Ze=ve.init(this.clippingPlanes,xt),_=Mt.get(z,H.length),_.init(),H.push(_),De.enabled===!0&&De.isPresenting===!0){let j=C.xr.getDepthSensingMesh();j!==null&&fs(j,ce,-1/0,C.sortObjects)}fs(z,ce,0,C.sortObjects),_.finish(),C.sortObjects===!0&&_.sort(nt,pt),Ie=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,Ie&&ut.addToRenderList(_,z),this.info.render.frame++,Ze===!0&&ve.beginShadows();let we=p.state.shadowsArray;Be.render(we,z,ce),Ze===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=_.opaque,F=_.transmissive;if(p.setupLights(),ce.isArrayCamera){let j=ce.cameras;if(F.length>0)for(let Pe=0,et=j.length;Pe<et;Pe++){let rt=j[Pe];Wa(O,F,z,rt)}Ie&&ut.render(z);for(let Pe=0,et=j.length;Pe<et;Pe++){let rt=j[Pe];Lo(_,z,rt,rt.viewport)}}else F.length>0&&Wa(O,F,z,ce),Ie&&ut.render(z),Lo(_,z,ce);se!==null&&(N.updateMultisampleRenderTarget(se),N.updateRenderTargetMipmap(se)),z.isScene===!0&&z.onAfterRender(C,z,ce),Mn.resetDefaultState(),D=-1,I=null,U.pop(),U.length>0?(p=U[U.length-1],Ze===!0&&ve.setGlobalState(C.clippingPlanes,p.state.camera)):p=null,H.pop(),H.length>0?_=H[H.length-1]:_=null};function fs(z,ce,we,O){if(z.visible===!1)return;if(z.layers.test(ce.layers)){if(z.isGroup)we=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ce);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Ae.intersectsSprite(z)){O&&Vt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(en);let Pe=Ue.update(z),et=z.material;et.visible&&_.push(z,Pe,et,we,Vt.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Ae.intersectsObject(z))){let Pe=Ue.update(z),et=z.material;if(O&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Vt.copy(z.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Vt.copy(Pe.boundingSphere.center)),Vt.applyMatrix4(z.matrixWorld).applyMatrix4(en)),Array.isArray(et)){let rt=Pe.groups;for(let yt=0,Ft=rt.length;yt<Ft;yt++){let Dt=rt[yt],wn=et[Dt.materialIndex];wn&&wn.visible&&_.push(z,Pe,wn,we,Vt.z,Dt)}}else et.visible&&_.push(z,Pe,et,we,Vt.z,null)}}let j=z.children;for(let Pe=0,et=j.length;Pe<et;Pe++)fs(j[Pe],ce,we,O)}function Lo(z,ce,we,O){let F=z.opaque,j=z.transmissive,Pe=z.transparent;p.setupLightsView(we),Ze===!0&&ve.setGlobalState(C.clippingPlanes,we),O&&dt.viewport(K.copy(O)),F.length>0&&ca(F,ce,we),j.length>0&&ca(j,ce,we),Pe.length>0&&ca(Pe,ce,we),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Wa(z,ce,we,O){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new Li(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Wi:ia,minFilter:Ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yn.workingColorSpace}));let j=p.state.transmissionRenderTarget[O.id],Pe=O.viewport||K;j.setSize(Pe.z,Pe.w);let et=C.getRenderTarget();C.setRenderTarget(j),C.getClearColor(_e),X=C.getClearAlpha(),X<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&ut.render(we);let rt=C.toneMapping;C.toneMapping=Os;let yt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),Ze===!0&&ve.setGlobalState(C.clippingPlanes,O),ca(z,we,O),N.updateMultisampleRenderTarget(j),N.updateRenderTargetMipmap(j),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Dt=0,wn=ce.length;Dt<wn;Dt++){let Bt=ce[Dt],mt=Bt.object,Ke=Bt.geometry,dn=Bt.material,wt=Bt.group;if(dn.side===xi&&mt.layers.test(O.layers)){let Dn=dn.side;dn.side=Gi,dn.needsUpdate=!0,Or(mt,we,O,Ke,dn,wt),dn.side=Dn,dn.needsUpdate=!0,Ft=!0}}Ft===!0&&(N.updateMultisampleRenderTarget(j),N.updateRenderTargetMipmap(j))}C.setRenderTarget(et),C.setClearColor(_e,X),yt!==void 0&&(O.viewport=yt),C.toneMapping=rt}function ca(z,ce,we){let O=ce.isScene===!0?ce.overrideMaterial:null;for(let F=0,j=z.length;F<j;F++){let Pe=z[F],et=Pe.object,rt=Pe.geometry,yt=O===null?Pe.material:O,Ft=Pe.group;et.layers.test(we.layers)&&Or(et,ce,we,rt,yt,Ft)}}function Or(z,ce,we,O,F,j){z.onBeforeRender(C,ce,we,O,F,j),z.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),F.onBeforeRender(C,ce,we,O,z,j),F.transparent===!0&&F.side===xi&&F.forceSinglePass===!1?(F.side=Gi,F.needsUpdate=!0,C.renderBufferDirect(we,ce,O,F,z,j),F.side=_s,F.needsUpdate=!0,C.renderBufferDirect(we,ce,O,F,z,j),F.side=xi):C.renderBufferDirect(we,ce,O,F,z,j),z.onAfterRender(C,ce,we,O,F,j)}function Hs(z,ce,we){ce.isScene!==!0&&(ce=Un);let O=Lt.get(z),F=p.state.lights,j=p.state.shadowsArray,Pe=F.state.version,et=vt.getParameters(z,F.state,j,ce,we),rt=vt.getProgramCacheKey(et),yt=O.programs;O.environment=z.isMeshStandardMaterial?ce.environment:null,O.fog=ce.fog,O.envMap=(z.isMeshStandardMaterial?he:P).get(z.envMap||O.environment),O.envMapRotation=O.environment!==null&&z.envMap===null?ce.environmentRotation:z.envMapRotation,yt===void 0&&(z.addEventListener("dispose",Sn),yt=new Map,O.programs=yt);let Ft=yt.get(rt);if(Ft!==void 0){if(O.currentProgram===Ft&&O.lightsStateVersion===Pe)return ds(z,et),Ft}else et.uniforms=vt.getUniforms(z),z.onBeforeCompile(et,C),Ft=vt.acquireProgram(et,rt),yt.set(rt,Ft),O.uniforms=et.uniforms;let Dt=O.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Dt.clippingPlanes=ve.uniform),ds(z,et),O.needsLights=Gs(z),O.lightsStateVersion=Pe,O.needsLights&&(Dt.ambientLightColor.value=F.state.ambient,Dt.lightProbe.value=F.state.probe,Dt.directionalLights.value=F.state.directional,Dt.directionalLightShadows.value=F.state.directionalShadow,Dt.spotLights.value=F.state.spot,Dt.spotLightShadows.value=F.state.spotShadow,Dt.rectAreaLights.value=F.state.rectArea,Dt.ltc_1.value=F.state.rectAreaLTC1,Dt.ltc_2.value=F.state.rectAreaLTC2,Dt.pointLights.value=F.state.point,Dt.pointLightShadows.value=F.state.pointShadow,Dt.hemisphereLights.value=F.state.hemi,Dt.directionalShadowMap.value=F.state.directionalShadowMap,Dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Dt.spotShadowMap.value=F.state.spotShadowMap,Dt.spotLightMatrix.value=F.state.spotLightMatrix,Dt.spotLightMap.value=F.state.spotLightMap,Dt.pointShadowMap.value=F.state.pointShadowMap,Dt.pointShadowMatrix.value=F.state.pointShadowMatrix),O.currentProgram=Ft,O.uniformsList=null,Ft}function ua(z){if(z.uniformsList===null){let ce=z.currentProgram.getUniforms();z.uniformsList=bc.seqWithValue(ce.seq,z.uniforms)}return z.uniformsList}function ds(z,ce){let we=Lt.get(z);we.outputColorSpace=ce.outputColorSpace,we.batching=ce.batching,we.batchingColor=ce.batchingColor,we.instancing=ce.instancing,we.instancingColor=ce.instancingColor,we.instancingMorph=ce.instancingMorph,we.skinning=ce.skinning,we.morphTargets=ce.morphTargets,we.morphNormals=ce.morphNormals,we.morphColors=ce.morphColors,we.morphTargetsCount=ce.morphTargetsCount,we.numClippingPlanes=ce.numClippingPlanes,we.numIntersection=ce.numClipIntersection,we.vertexAlphas=ce.vertexAlphas,we.vertexTangents=ce.vertexTangents,we.toneMapping=ce.toneMapping}function Vs(z,ce,we,O,F){ce.isScene!==!0&&(ce=Un),N.resetTextureUnits();let j=ce.fog,Pe=O.isMeshStandardMaterial?ce.environment:null,et=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:tl,rt=(O.isMeshStandardMaterial?he:P).get(O.envMap||Pe),yt=O.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,Ft=!!we.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Dt=!!we.morphAttributes.position,wn=!!we.morphAttributes.normal,Bt=!!we.morphAttributes.color,mt=Os;O.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(mt=C.toneMapping);let Ke=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,dn=Ke!==void 0?Ke.length:0,wt=Lt.get(O),Dn=p.state.lights;if(Ze===!0&&(xt===!0||z!==I)){let Zi=z===I&&O.id===D;ve.setState(O,z,Zi)}let Rn=!1;O.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Dn.state.version||wt.outputColorSpace!==et||F.isBatchedMesh&&wt.batching===!1||!F.isBatchedMesh&&wt.batching===!0||F.isBatchedMesh&&wt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&wt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&wt.instancing===!1||!F.isInstancedMesh&&wt.instancing===!0||F.isSkinnedMesh&&wt.skinning===!1||!F.isSkinnedMesh&&wt.skinning===!0||F.isInstancedMesh&&wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&wt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&wt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&wt.instancingMorph===!1&&F.morphTexture!==null||wt.envMap!==rt||O.fog===!0&&wt.fog!==j||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==ve.numPlanes||wt.numIntersection!==ve.numIntersection)||wt.vertexAlphas!==yt||wt.vertexTangents!==Ft||wt.morphTargets!==Dt||wt.morphNormals!==wn||wt.morphColors!==Bt||wt.toneMapping!==mt||wt.morphTargetsCount!==dn)&&(Rn=!0):(Rn=!0,wt.__version=O.version);let mi=wt.currentProgram;Rn===!0&&(mi=Hs(O,ce,F));let _i=!1,Ii=!1,fr=!1,Vn=mi.getUniforms(),En=wt.uniforms;if(dt.useProgram(mi.program)&&(_i=!0,Ii=!0,fr=!0),O.id!==D&&(D=O.id,Ii=!0),_i||I!==z){dt.buffers.depth.getReversed()?(it.copy(z.projectionMatrix),Y2(it),K2(it),Vn.setValue(V,"projectionMatrix",it)):Vn.setValue(V,"projectionMatrix",z.projectionMatrix),Vn.setValue(V,"viewMatrix",z.matrixWorldInverse);let Ti=Vn.map.cameraPosition;Ti!==void 0&&Ti.setValue(V,an.setFromMatrixPosition(z.matrixWorld)),Ot.logarithmicDepthBuffer&&Vn.setValue(V,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Vn.setValue(V,"isOrthographic",z.isOrthographicCamera===!0),I!==z&&(I=z,Ii=!0,fr=!0)}if(F.isSkinnedMesh){Vn.setOptional(V,F,"bindMatrix"),Vn.setOptional(V,F,"bindMatrixInverse");let Zi=F.skeleton;Zi&&(Zi.boneTexture===null&&Zi.computeBoneTexture(),Vn.setValue(V,"boneTexture",Zi.boneTexture,N))}F.isBatchedMesh&&(Vn.setOptional(V,F,"batchingTexture"),Vn.setValue(V,"batchingTexture",F._matricesTexture,N),Vn.setOptional(V,F,"batchingIdTexture"),Vn.setValue(V,"batchingIdTexture",F._indirectTexture,N),Vn.setOptional(V,F,"batchingColorTexture"),F._colorsTexture!==null&&Vn.setValue(V,"batchingColorTexture",F._colorsTexture,N));let zi=we.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Qt.update(F,we,mi),(Ii||wt.receiveShadow!==F.receiveShadow)&&(wt.receiveShadow=F.receiveShadow,Vn.setValue(V,"receiveShadow",F.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(En.envMap.value=rt,En.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&ce.environment!==null&&(En.envMapIntensity.value=ce.environmentIntensity),Ii&&(Vn.setValue(V,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&ha(En,fr),j&&O.fog===!0&&bt.refreshFogUniforms(En,j),bt.refreshMaterialUniforms(En,O,Me,Ne,p.state.transmissionRenderTarget[z.id]),bc.upload(V,ua(wt),En,N)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(bc.upload(V,ua(wt),En,N),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Vn.setValue(V,"center",F.center),Vn.setValue(V,"modelViewMatrix",F.modelViewMatrix),Vn.setValue(V,"normalMatrix",F.normalMatrix),Vn.setValue(V,"modelMatrix",F.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Zi=O.uniformsGroups;for(let Ti=0,da=Zi.length;Ti<da;Ti++){let Ri=Zi[Ti];ne.update(Ri,mi),ne.bind(Ri,mi)}}return mi}function ha(z,ce){z.ambientLightColor.needsUpdate=ce,z.lightProbe.needsUpdate=ce,z.directionalLights.needsUpdate=ce,z.directionalLightShadows.needsUpdate=ce,z.pointLights.needsUpdate=ce,z.pointLightShadows.needsUpdate=ce,z.spotLights.needsUpdate=ce,z.spotLightShadows.needsUpdate=ce,z.rectAreaLights.needsUpdate=ce,z.hemisphereLights.needsUpdate=ce}function Gs(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(z,ce,we){Lt.get(z.texture).__webglTexture=ce,Lt.get(z.depthTexture).__webglTexture=we;let O=Lt.get(z);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=we===void 0,O.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,ce){let we=Lt.get(z);we.__webglFramebuffer=ce,we.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(z,ce=0,we=0){se=z,$=ce,te=we;let O=!0,F=null,j=!1,Pe=!1;if(z){let rt=Lt.get(z);if(rt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(V.FRAMEBUFFER,null),O=!1;else if(rt.__webglFramebuffer===void 0)N.setupRenderTarget(z);else if(rt.__hasExternalTextures)N.rebindTextures(z,Lt.get(z.texture).__webglTexture,Lt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Dt=z.depthTexture;if(rt.__boundDepthTexture!==Dt){if(Dt!==null&&Lt.has(Dt)&&(z.width!==Dt.image.width||z.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(z)}}let yt=z.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(Pe=!0);let Ft=Lt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Ft[ce])?F=Ft[ce][we]:F=Ft[ce],j=!0):z.samples>0&&N.useMultisampledRTT(z)===!1?F=Lt.get(z).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[we]:F=Ft,K.copy(z.viewport),ye.copy(z.scissor),fe=z.scissorTest}else K.copy(We).multiplyScalar(Me).floor(),ye.copy(Kt).multiplyScalar(Me).floor(),fe=sn;if(dt.bindFramebuffer(V.FRAMEBUFFER,F)&&O&&dt.drawBuffers(z,F),dt.viewport(K),dt.scissor(ye),dt.setScissorTest(fe),j){let rt=Lt.get(z.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ce,rt.__webglTexture,we)}else if(Pe){let rt=Lt.get(z.texture),yt=ce||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.__webglTexture,we||0,yt)}D=-1},this.readRenderTargetPixels=function(z,ce,we,O,F,j,Pe){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Lt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(et=et[Pe]),et){dt.bindFramebuffer(V.FRAMEBUFFER,et);try{let rt=z.texture,yt=rt.format,Ft=rt.type;if(!Ot.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=z.width-O&&we>=0&&we<=z.height-F&&V.readPixels(ce,we,O,F,je.convert(yt),je.convert(Ft),j)}finally{let rt=se!==null?Lt.get(se).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(z,ce,we,O,F,j,Pe){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Lt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(et=et[Pe]),et){let rt=z.texture,yt=rt.format,Ft=rt.type;if(!Ot.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=z.width-O&&we>=0&&we<=z.height-F){dt.bindFramebuffer(V.FRAMEBUFFER,et);let Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,j.byteLength,V.STREAM_READ),V.readPixels(ce,we,O,F,je.convert(yt),je.convert(Ft),0);let wn=se!==null?Lt.get(se).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,wn);let Bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await $2(V,Bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,j),V.deleteBuffer(Dt),V.deleteSync(Bt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,ce=null,we=0){z.isTexture!==!0&&(fl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,z=arguments[1]);let O=Math.pow(2,-we),F=Math.floor(z.image.width*O),j=Math.floor(z.image.height*O),Pe=ce!==null?ce.x:0,et=ce!==null?ce.y:0;N.setTexture2D(z,0),V.copyTexSubImage2D(V.TEXTURE_2D,we,0,0,Pe,et,F,j),dt.unbindTexture()};let fa=V.createFramebuffer(),Io=V.createFramebuffer();this.copyTextureToTexture=function(z,ce,we=null,O=null,F=0,j=null){z.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,z=arguments[1],ce=arguments[2],j=arguments[3]||0,we=null),j===null&&(F!==0?(fl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=F,F=0):j=0);let Pe,et,rt,yt,Ft,Dt,wn,Bt,mt,Ke=z.isCompressedTexture?z.mipmaps[j]:z.image;if(we!==null)Pe=we.max.x-we.min.x,et=we.max.y-we.min.y,rt=we.isBox3?we.max.z-we.min.z:1,yt=we.min.x,Ft=we.min.y,Dt=we.isBox3?we.min.z:0;else{let zi=Math.pow(2,-F);Pe=Math.floor(Ke.width*zi),et=Math.floor(Ke.height*zi),z.isDataArrayTexture?rt=Ke.depth:z.isData3DTexture?rt=Math.floor(Ke.depth*zi):rt=1,yt=0,Ft=0,Dt=0}O!==null?(wn=O.x,Bt=O.y,mt=O.z):(wn=0,Bt=0,mt=0);let dn=je.convert(ce.format),wt=je.convert(ce.type),Dn;ce.isData3DTexture?(N.setTexture3D(ce,0),Dn=V.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(N.setTexture2DArray(ce,0),Dn=V.TEXTURE_2D_ARRAY):(N.setTexture2D(ce,0),Dn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ce.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ce.unpackAlignment);let Rn=V.getParameter(V.UNPACK_ROW_LENGTH),mi=V.getParameter(V.UNPACK_IMAGE_HEIGHT),_i=V.getParameter(V.UNPACK_SKIP_PIXELS),Ii=V.getParameter(V.UNPACK_SKIP_ROWS),fr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ke.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ke.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,yt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ft),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Dt);let Vn=z.isDataArrayTexture||z.isData3DTexture,En=ce.isDataArrayTexture||ce.isData3DTexture;if(z.isDepthTexture){let zi=Lt.get(z),Zi=Lt.get(ce),Ti=Lt.get(zi.__renderTarget),da=Lt.get(Zi.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ti.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,da.__webglFramebuffer);for(let Ri=0;Ri<rt;Ri++)Vn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(z).__webglTexture,F,Dt+Ri),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(ce).__webglTexture,j,mt+Ri)),V.blitFramebuffer(yt,Ft,Pe,et,wn,Bt,Pe,et,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(F!==0||z.isRenderTargetTexture||Lt.has(z)){let zi=Lt.get(z),Zi=Lt.get(ce);dt.bindFramebuffer(V.READ_FRAMEBUFFER,fa),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Io);for(let Ti=0;Ti<rt;Ti++)Vn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zi.__webglTexture,F,Dt+Ti):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zi.__webglTexture,F),En?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zi.__webglTexture,j,mt+Ti):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Zi.__webglTexture,j),F!==0?V.blitFramebuffer(yt,Ft,Pe,et,wn,Bt,Pe,et,V.COLOR_BUFFER_BIT,V.NEAREST):En?V.copyTexSubImage3D(Dn,j,wn,Bt,mt+Ti,yt,Ft,Pe,et):V.copyTexSubImage2D(Dn,j,wn,Bt,yt,Ft,Pe,et);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else En?z.isDataTexture||z.isData3DTexture?V.texSubImage3D(Dn,j,wn,Bt,mt,Pe,et,rt,dn,wt,Ke.data):ce.isCompressedArrayTexture?V.compressedTexSubImage3D(Dn,j,wn,Bt,mt,Pe,et,rt,dn,Ke.data):V.texSubImage3D(Dn,j,wn,Bt,mt,Pe,et,rt,dn,wt,Ke):z.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,j,wn,Bt,Pe,et,dn,wt,Ke.data):z.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,j,wn,Bt,Ke.width,Ke.height,dn,Ke.data):V.texSubImage2D(V.TEXTURE_2D,j,wn,Bt,Pe,et,dn,wt,Ke);V.pixelStorei(V.UNPACK_ROW_LENGTH,Rn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mi),V.pixelStorei(V.UNPACK_SKIP_PIXELS,_i),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ii),V.pixelStorei(V.UNPACK_SKIP_IMAGES,fr),j===0&&ce.generateMipmaps&&V.generateMipmap(Dn),dt.unbindTexture()},this.copyTextureToTexture3D=function(z,ce,we=null,O=null,F=0){return z.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,O=arguments[1]||null,z=arguments[2],ce=arguments[3],F=arguments[4]||0),fl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,ce,we,O,F)},this.initRenderTarget=function(z){Lt.get(z).__webglFramebuffer===void 0&&N.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?N.setTextureCube(z,0):z.isData3DTexture?N.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?N.setTexture2DArray(z,0):N.setTexture2D(z,0),dt.unbindTexture()},this.resetState=function(){$=0,te=0,se=null,dt.reset(),Mn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return js}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yn._getUnpackColorSpace()}};var Xf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},AS=new mc(-1,1,1,-1,0,1),Zm=class extends $n{constructor(){super(),this.setAttribute("position",new ui([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ui([0,2,0,0,2,0],2))}},RS=new Zm,sa=class{constructor(e){this._mesh=new An(RS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,AS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wc=class extends cs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Va.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new sa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ju=class extends cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Zf=class extends cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $f=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new at);this._width=n.width,this._height=n.height,t=new Li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wc(Xf),this.copyPass.material.blending=Ns,this.clock=new ol}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ju!==void 0&&(a instanceof Ju?n=!0:a instanceof Zf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yf=class extends cs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ln}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Lv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ln(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ec=class i extends cs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new at(e.x,e.y):new at(256,256),this.clearColor=new Ln(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Li(s,a,{type:Wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new Li(s,a,{type:Wi});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let y=new Li(s,a,{type:Wi});y.texture.name="UnrealBloomPass.v"+v,y.texture.generateMipmaps=!1,this.renderTargetsVertical.push(y),s=Math.round(s/2),a=Math.round(a/2)}let o=Lv;this.highPassUniforms=Va.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new at(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Xf;this.copyUniforms=Va.clone(u.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ks,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ln,this.oldClearAlpha=1,this.basic=new yo,this.fsQuad=new sa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new at(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ec.BlurDirectionX=new at(1,0);Ec.BlurDirectionY=new at(0,1);var Iv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kf=class extends cs{constructor(){super();let e=Iv;this.uniforms=Va.clone(e.uniforms),this.material=new Nu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yn.getTransfer(this._outputColorSpace)===ai&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cr={name:"Middendorf",ort:"M\xFCnster",pfad:"middendorf-b",spektrum:{"0":["#e30613",.5]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Handwerk</em> hei\xDFt.","Die <em>Treppe</em> gro\xDF ins Bild.","Das <em>Holz</em> fast f\xFChlen k\xF6nnen.","Alle <em>Treppenarten</em> klar sortiert.","Selbst etwas <em>ausprobieren</em>.","<em>T\xFCren</em>, die sich \xF6ffnen.","Die <em>Ausstellung</em> schon mal betreten.","Die <em>Geschichte</em> des Betriebs.","Neue <em>Leute</em> f\xFCr die Werkstatt.","Schnell <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auf dem <em>Handy</em> genauso stark."],versteckt:["Aus <em>Alt</em> mach Neu.","<em>Glas</em> und St\xE4be zeigen.","Die <em>Werkstatt</em> von innen zeigen.","Stolz auf <em>M\xFCnster</em>.","Den <em>Innenausbau</em> nicht vergessen.","Das <em>Rot</em> soll leuchten.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Vorher und <em>nachher</em> zeigen.","<em>Bolzentreppen</em> erkl\xE4ren.","<em>Vertrauen</em> auf den ersten Blick.","Die <em>Maserung</em> sehen k\xF6nnen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Treppen in 3D, von allen Seiten.","Eiche ganz nah: roh, geschliffen, ge\xF6lt.","Treppenart antippen, Bilder dazu sehen.","Etwas zum Ausprobieren, mit Maus und Finger.","T\xFCren zum \xD6ffnen, mit Klang.","Ein Rundgang durch die Ausstellung.","Von der Gr\xFCndung bis heute, als Weg.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Aus Licht wird eine Stufe",schild:"F\xFCr Middendorf inszeniert",leitText:"aus Licht wird Eiche"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};function wo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new $n,d=0;for(let u=0;u<i.length;++u){let v=i[u],x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in v.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;s[y]===void 0&&(s[y]=[]),s[y].push(v.attributes[y]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in v.morphAttributes){if(!r.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[y]===void 0&&(a[y]=[]),a[y].push(v.morphAttributes[y])}if(e){let y;if(t)y=v.index.count;else if(v.attributes.position!==void 0)y=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,y,u),d+=y}}if(t){let u=0,v=[];for(let x=0;x<i.length;++x){let y=i[x].index;for(let w=0;w<y.count;++w)v.push(y.getX(w)+u);u+=i[x].attributes.position.count}c.setIndex(v)}for(let u in s){let v=zv(s[u]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,v)}for(let u in a){let v=a[u][0].length;if(v===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let x=0;x<v;++x){let y=[];for(let A=0;A<a[u].length;++A)y.push(a[u][A][x]);let w=zv(y);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(w)}}return c}function zv(i){let e,t,n,r=-1,s=0;for(let d=0;d<i.length;++d){let u=i[d];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Wt(a,t,n),c=0;for(let d=0;d<i.length;++d){let u=i[d];if(u.isInterleavedBufferAttribute){let v=c/t;for(let x=0,y=u.count;x<y;x++)for(let w=0;w<t;w++){let A=u.getComponent(x,w);o.setComponent(x+v,w,A)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var us=Math.PI/180;var Eo=-.06,jr=(i,e,t)=>Math.min(t,Math.max(e,i)),Qn=(i,e,t)=>i+(e-i)*t,$m=i=>i*i*(3-2*i),hi=(i,e,t)=>$m(jr((t-i)/(e-i),0,1)),ur=(i,e,t)=>new oe(i,e,t);function To(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let c=0;for(;o>n[c+1];)c++;let d=n[c+1]-n[c],u=(o-n[c])/d,v=u*u,x=v*u;return(2*x-3*v+1)*r[c]+(x-2*v+u)*d*a[c]+(-2*x+3*v)*r[c+1]+(x-v)*d*a[c+1]}}function Tc(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function Fv(i,{bahn:e,S0:t,an:n,raus:r,folgtBis:s,folgtAb:a,schmal:o=1}){let{kamera:c,BAHN_X:d}=i,u=[1,2,3,4,5,6].map(C=>To(e.map(Q=>Q.map($=>$===null?0:$)),C)),v=ur(0,0,0),x=ur(0,0,0),y=ur(0,0,1),w=ur(0,0,0),A=new Ei,_=new Ei,p=new oi,H=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null,U=1.6;return{groesse(C){U=C},hoehe:C=>u[0](C),flach(C){let Q=jr((C-n[0])/(n[1]-n[0]),0,1),$=jr((C-r[0])/(r[1]-r[0]),0,1);return hi(72,52,u[0](C))*Q*(1-$)},abstand(C,Q=.7){return C/(Q*2*Math.tan(c.fov*us/2)*c.aspect)},setze(C,Q){let $=Q.front-t,te=$m(jr((C-n[0])/(n[1]-n[0]),0,1))*(1-$m(jr((C-r[0])/(r[1]-r[0]),0,1)));if(te<=0)return 0;let se=(u[0](C)+(Q.kipp||0))*us,D=(u[1](C)+(Q.dreh||0))*us,I=u[2](C)*(U<1?Qn(1,o,hi(100,70,se/us)):1)*(1+(Q.weiter||0)),K=-Math.sin(D),ye=Math.cos(D),fe=1-hi(80,95,se/us),_e=jr(1-hi(s[0],s[1],C)+hi(a[0],a[1],C),0,1);x.set(d+u[3](C),-t-Qn(u[4](C),$+.16,_e),u[5](C)+(Q.hoeher||0)),v.set(x.x+I*K*Math.cos(se)+Q.zx*.2*fe,x.y-I*ye*Math.cos(se),x.z+I*Math.sin(se)-Q.zy*.1*fe),y.set(-K*Math.sin(se),ye*Math.sin(se),Math.cos(se));let X=H||globalThis.__ak;return X&&(v.set(d+X[0],-t-X[1],X[2]),x.set(d+X[3],-t-X[4],X[5]),y.set(0,0,1)),p.lookAt(v,x,y),_.setFromRotationMatrix(p),w.copy(c.position),A.copy(c.quaternion),c.position.copy(w).lerp(v,te),c.quaternion.copy(A).slerp(_,te),te}}}function Dv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}function Uv(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Ru(r);return n&&(s.colorSpace=wi),s.anisotropy=8,s}var PS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Bv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:c=1,leit:d=-1,tiefe:u=!0,koerner:v=9,gleich:x=[1e6,1000001,2e6,2000001],deckt:y=0,rund:w=0,stuetzen:A=null,nah:_=[.3,2.8],kopf:p=.6,treppe:H=null}){let U=A||Array.from({length:r},(We,Kt)=>Qn(t,n,Kt/(r-1)));r=U.length;let Q=s+1,$=7*r*Q,te=new Float32Array($*3),se=new Float32Array($*3),D=new Float32Array($*3),I=[],K=ur(0,0,0),ye=ur(0,0,0),fe=ur(0,0,0),_e=A?.004:(n-t)/r*.2,X=0;for(let We=0;We<7;We++)for(let Kt=0;Kt<r;Kt++)for(let sn=0;sn<Q;sn++,X++){let Ae=U[Kt],Ze=sn/s*2-1,xt=Kt<r-1&&U[Kt+1]===Ae,it=xt||Kt===r-1;e(We,Ae,Ze,K,it?-1:1),te.set([K.x,K.y,K.z],X*3),D.set([Ae,Ze,We],X*3),e(We,Ae+(it?-_e:_e),Ze,ye,it?-1:1),e(We,Ae,Ze+(Ze>.5?-.02:.02),fe,it?-1:1),ye.sub(K),fe.sub(K),Ze>.5&&fe.negate(),it&&ye.negate(),ye.cross(fe),ye.lengthSq()<1e-16&&ye.set(0,0,1),ye.normalize(),se.set([ye.x,ye.y,ye.z],X*3),Kt<r-1&&sn<s&&!xt&&I.push(X,X+1,X+Q,X+1,X+Q+1,X+Q)}let Se=new $n;Se.setAttribute("position",new Wt(te,3)),Se.setAttribute("normal",new Wt(se,3)),Se.setAttribute("aW",new Wt(D,3)),Se.setIndex(I);let Ne={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:c},gleich:{value:new On(...x)},deckt:{value:y},setz:{value:0},tritt:{value:0},welle:{value:ur(-99,0,1)},satt:{value:0},auslauf:{value:.3}},Me=H||[1e6,1,.5,1000001],nt=y>0||!!H,pt=new An(Se,new rn({side:xi,transparent:!0,depthWrite:y>0,depthTest:u,...nt?{blending:ta,blendSrc:na,blendDst:bs}:{blending:ks},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:d},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:Ne.vorn,uHinten:Ne.hinten,uHell:Ne.hell,uSchub:Ne.schub,uFrei:Ne.frei,uGleich:Ne.gleich,uDeckt:Ne.deckt,uSetz:Ne.setz,uTritt:Ne.tritt,uWelle:Ne.welle,uSatt:Ne.satt,uAuslauf:Ne.auslauf,uTr:{value:new On(...Me)}},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vec3 nv = normalMatrix * normal, bv = -mv.xyz; vNdv = abs(dot(nv / max(length(nv), 1e-6), bv / max(length(bv), 1e-6))); gl_Position = projectionMatrix * mv; }`,fragmentShader:PS+`
      uniform float uZeit, uVorn, uHinten, uHell, uSchub, uFrei, uDeckt, uSetz, uTritt, uSatt, uAuslauf; uniform vec4 uGleich, uTr; uniform vec3 uWelle; varying vec3 vW; varying float vWeit; varying float vNdv;
      /* Schleier, F\xE4den und Lichtk\xF6rner (feine Striche mit hellem Kopf, die mitflie\xDFen) an der Stelle u quer, sF l\xE4ngs */
      vec3 muster(float u, float sF, float saat, float nr, float dick) { float lauf = sF * .5 - uZeit * .75, puls = .62 + .38 * sin(sF * 1.1 - uZeit * 2.6 + saat);
        float faden = smoothstep(.58, .9, rausch_(vec2(u * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch_(vec2(u * 15.0 - saat, lauf * .33 + 9.0)));
        float x = (u * .5 + .5) * ${v.toFixed(1)}, spur = floor(x), quer = fract(x) - .5, z1 = h_(vec2(spur + nr * 31.7, 3.1)), z2 = h_(vec2(spur * 1.7 + 5.3, nr * 7.7 + 1.9)), tempo = 1.6 + z1 * 3.4;
        float hinter = mod(uZeit * tempo + z2 * 60.0 - sF, 4.0 + 5.0 * z2), lang = .25 + tempo * .2;
        return vec3(fbm_(vec2(u * 1.5 + saat, lauf)), faden * puls, step(hinter, lang) * (1.0 - hinter / lang) * smoothstep(dick, 0.0, abs(quer + (z1 - .5) * .7)) * (.35 + .65 * z1) * .9); }
      void main() { float s = vW.x, u = clamp(vW.y, -1.0, 1.0), da = smoothstep(uVorn + .05, uVorn - ${p.toFixed(3)}, s) * smoothstep(uHinten - .05, uHinten + uAuslauf, s); if (da * uHell <= 0.0) discard;
        int i = int(clamp(vW.z + .5, 0.0, 6.0)); vec3 farbe = uSp[i]; float vI = vW.z / 6.0, dick = max(fwidth(u) * ${(v/2).toFixed(2)}, .035), u4 = u * u * u * u, kante = mix(1.0, pow(max(1e-5, 1.0 - u4), 1.6), uFrei);
        vec3 bild = muster(u, s - uSchub, vI * 23.7, vW.z, dick); ${w?`float naht = smoothstep(${(w-1.5).toFixed(4)}, ${w.toFixed(4)}, s); if (naht > 0.0) bild = mix(bild, muster(u, s - uSchub - ${w.toFixed(4)}, vI * 23.7, vW.z, dick), naht);`:""}
        float schleier = bild.x, faden = bild.y, kopf = exp(-max(uVorn - s, 0.0) * mix(1.2, 2.0, uFrei)) * step(s, uVorn + .05);
        float streif = mix(2.1, mix(.55, 1.3, uFrei), smoothstep(0.0, .75, vNdv)), stark = kante * (.14 + .2 * uFrei + .6 * schleier * schleier + 1.15 * faden) * streif * (1.0 + 1.3 * kopf * uFrei);
        /* satt: gleichm\xE4\xDFiger, farbiger Grund unter Schleiern und F\xE4den (auf einer hellen Wand w\xE4ren die B\xE4nder sonst nur d\xFCnne F\xE4den) */
        stark = mix(stark, kante * (.62 + .30 * schleier + .55 * faden), uSatt);
        vec3 c = farbe * stark + vec3(1.0, .98, .95) * kante * (faden * .16 + kopf * mix(.35, .2, uFrei)) * (1.0 - .6 * uSatt);
        c *= mix(leitHell(vW.z), 1.0, smoothstep(uGleich.x, uGleich.y, s) * (1.0 - smoothstep(uGleich.z, uGleich.w, s)));
        c += mix(farbe, vec3(1.0), .55) * bild.z;
        { float wq = (s - uWelle.x) / max(uWelle.z, .01), kamm = exp(-wq * wq) * uWelle.y; c *= 1.0 + 1.6 * kamm; c += mix(farbe, vec3(1.0), .6) * kante * kamm * .55; }      /* der Kamm */
        float sicht = da * uHell * smoothstep(${_[0].toFixed(3)}, ${_[1].toFixed(3)}, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); c *= sicht;
        float zu = uDeckt; if (s > uTr.x && s < uTr.w) zu = max(zu, mod(s - uTr.x, uTr.y) < uTr.z ? uSetz : uTritt);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${nt?"clamp(zu * kante * sicht, 0.0, 1.0)":"1.0"}); }`}));return pt.name="Lichtbahnen",pt.frustumCulled=!1,pt.renderOrder=o,(a||i.szene).add(pt),{netz:pt,wert:Ne}}function Nv(i,{ab:e,laenge:t=2.4}){let{szene:n,BAHN_X:r}=i,s=-(e+.3),a=s-t,o=-.03,c=new $n;c.setAttribute("position",new Wt(new Float32Array([-200,a,o,200,a,o,-200,s,o,200,s,o,-200,s,160,200,s,160]),3)),c.setAttribute("dicht",new Wt(new Float32Array([0,0,1,1,1,1]),1)),c.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let d=new An(c,new rn({transparent:!0,depthTest:!1,depthWrite:!1,side:xi,uniforms:{uAn:{value:0}},vertexShader:"attribute float dicht; varying float vD; void main() { vD = dicht; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; varying float vD; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.0, 1.0, vD) * uAn); }"}));return d.name="Vorhang",d.position.x=r,d.renderOrder=29,d.frustumCulled=!1,d.visible=!1,n.add(d),{setze(u){let v=jr(u,0,1);d.visible=v>.001,d.material.uniforms.uAn.value=v}}}function Jf(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=jr(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var Ym=[[.034,52.386,66.674,9.552],[16.702,35.086,50.006,9.549],[33.368,17.782,33.34,9.552],[50.039,.48,16.669,9.552]],kv=[[[0,51.505],[66.683,51.505],[66.683,45.528],[16.7,45.528]],[[16.638,34.187],[66.667,34.187],[66.667,28.21],[33.338,28.21]],[[33.339,16.899],[66.708,16.899],[66.708,10.922],[50.039,10.922]]],Ov=["M77.511,0h7.887l7.891,16.65L101.178,0h7.888v38.057h-9.017v-16.65l-6.761,14.267l-6.763-14.267v16.65 h-9.015V0z","M113.824,0h9.515v38.144h-9.515V0z","M128.094,0h16.651c1.983,0,3.667,0.696,5.053,2.081c1.391,1.389,2.085,3.074,2.085,5.055v23.784 c0,1.982-0.695,3.666-2.085,5.053c-1.385,1.388-3.07,2.085-5.053,2.085h-16.651V0z M142.368,7.135h-4.76v23.784h4.76V7.135z","M156.637,0h16.652c1.983,0,3.665,0.696,5.053,2.081c1.385,1.389,2.08,3.074,2.08,5.055v23.784 c0,1.982-0.695,3.666-2.08,5.053c-1.388,1.388-3.07,2.085-5.053,2.085h-16.652V0z M170.909,7.135h-4.757v23.784h4.757V7.135z","M185.181,0h21.405v7.135h-11.892v7.134h11.892v7.137h-11.892v9.512h11.892v7.138h-21.405V0z","M210.011,0h8.322l8.326,16.65V0h9.514v38.057h-8.326l-8.324-16.65v16.65h-9.512V0z","M240.93,0h16.649c1.981,0,3.668,0.696,5.053,2.081c1.388,1.389,2.081,3.074,2.081,5.055v23.784 c0,1.982-0.693,3.666-2.081,5.053c-1.385,1.388-3.071,2.085-5.053,2.085H240.93V0z M255.202,7.135h-4.76v23.784h4.76V7.135z","M269.471,7.135c0-1.981,0.692-3.666,2.082-5.055C272.941,0.696,274.626,0,276.608,0h9.513 c1.983,0,3.666,0.696,5.054,2.081c1.387,1.389,2.082,3.074,2.082,5.055v23.784c0,1.982-0.695,3.666-2.082,5.053 c-1.388,1.388-3.07,2.085-5.054,2.085h-9.513c-1.982,0-3.667-0.697-5.056-2.085c-1.39-1.387-2.082-3.07-2.082-5.053V7.135z M283.743,7.135h-4.758v23.784h4.758V7.135z","M298.014,0h16.649c1.979,0,3.667,0.696,5.055,2.081c1.388,1.389,2.079,3.074,2.079,5.055v11.893 c0,1.288-0.47,2.404-1.411,3.346c-0.944,0.938-2.056,1.41-3.344,1.41l7.155,14.245h-9.517l-7.152-14.245v14.272h-9.515V0z M312.283,7.135h-4.755v9.515h4.755V7.135z","M326.558,0h19.026v7.135h-9.514v9.515h9.514v7.134h-9.514v14.272h-9.513V0z"],Hv=["M85,51.574h-3v10.391h-1.568V51.574h-2.938v-1.196H85V51.574z","M87.8,50.136v1.345h-1.52v-1.345H87.8z M87.8,61.965h-1.52v-8.53h1.52V61.965z","M96.364,59.6c0,0.499-0.055,0.908-0.163,1.227c-0.107,0.318-0.286,0.57-0.537,0.757c-0.249,0.188-0.553,0.316-0.91,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.319,0-0.574-0.003-0.767-0.008c-0.194-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.454-0.053-0.603-0.097s-0.309-0.104-0.482-0.179c-0.172-0.075-0.307-0.172-0.404-0.287 c-0.099-0.117-0.191-0.256-0.279-0.417c-0.086-0.161-0.148-0.352-0.185-0.571c-0.035-0.22-0.053-0.471-0.053-0.751l1.196-0.311 c0.045,0.591,0.099,0.964,0.162,1.119c0.092,0.213,0.285,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.396,0.069 c0.427,0,0.744-0.02,0.953-0.059c0.209-0.038,0.349-0.112,0.42-0.221c0.206-0.172,0.31-0.754,0.31-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.062-0.107-0.137-0.188-0.224-0.242c-0.088-0.054-0.209-0.101-0.366-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.206-0.022-0.37-0.039-0.494-0.056 c-0.375-0.042-0.683-0.081-0.917-0.121c-0.237-0.037-0.476-0.097-0.719-0.174c-0.241-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.261-0.263-0.375-0.443c-0.113-0.183-0.192-0.401-0.238-0.653c-0.047-0.254-0.069-0.558-0.069-0.909 c0-0.375,0.038-0.691,0.116-0.949c0.078-0.26,0.19-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.613-0.401 c0.26-0.096,0.552-0.163,0.875-0.202c0.324-0.039,0.719-0.059,1.188-0.059c0.294,0,0.534,0.004,0.722,0.012 c0.188,0.008,0.394,0.026,0.618,0.055c0.223,0.028,0.404,0.068,0.543,0.12c0.14,0.053,0.279,0.125,0.421,0.218 c0.14,0.093,0.25,0.209,0.327,0.347c0.077,0.137,0.14,0.306,0.19,0.501c0.047,0.198,0.071,0.423,0.071,0.678l-1.032,0.318 c-0.021-0.202-0.04-0.362-0.058-0.479c-0.018-0.116-0.058-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.193-0.21 s-0.181-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.657,0-1.103,0.065-1.337,0.197c-0.234,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.304,0.648 c0.204,0.091,0.748,0.194,1.633,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.354,0.042,0.636,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.66,0.143c0.231,0.061,0.408,0.13,0.528,0.21c0.121,0.08,0.243,0.184,0.363,0.309 c0.12,0.124,0.208,0.277,0.262,0.458c0.055,0.182,0.098,0.392,0.132,0.63S96.364,59.274,96.364,59.6z","M104.68,55.892l-1.249,0.21l-0.163-1.081c-0.042-0.25-0.091-0.408-0.146-0.476c-0.134-0.154-0.503-0.243-1.111-0.263 c-0.145-0.007-0.303-0.008-0.479-0.008c-0.7,0-1.158,0.038-1.374,0.116c-0.237,0.042-0.408,0.278-0.517,0.708 c-0.108,0.43-0.162,0.956-0.162,1.578l0.008,1.345c0,0.188,0,0.443,0,0.771c0,0.426,0,0.725,0,0.898 c0,0.173,0.023,0.371,0.07,0.591c0.046,0.22,0.098,0.357,0.158,0.412c0.06,0.054,0.17,0.117,0.335,0.19 c0.165,0.072,0.341,0.111,0.529,0.116c0.187,0.006,0.459,0.008,0.814,0.008c0.277,0,0.518-0.01,0.721-0.031 c0.204-0.021,0.375-0.045,0.517-0.073c0.141-0.028,0.258-0.077,0.347-0.147c0.091-0.071,0.161-0.134,0.209-0.191 c0.048-0.057,0.085-0.146,0.111-0.267c0.027-0.124,0.043-0.229,0.051-0.315c0.008-0.089,0.017-0.223,0.028-0.401 c0.01-0.18,0.022-0.33,0.039-0.455l1.264,0.218c-0.03,0.404-0.066,0.729-0.103,0.973c-0.039,0.243-0.104,0.479-0.193,0.707 c-0.091,0.229-0.204,0.4-0.339,0.518c-0.137,0.117-0.325,0.222-0.564,0.314c-0.24,0.094-0.517,0.154-0.833,0.183 c-0.316,0.03-0.71,0.043-1.185,0.043c-0.338,0-0.644-0.011-0.913-0.031c-0.271-0.021-0.516-0.063-0.737-0.128 c-0.221-0.063-0.415-0.128-0.579-0.188c-0.165-0.059-0.311-0.164-0.435-0.314c-0.127-0.15-0.232-0.279-0.318-0.388 c-0.084-0.109-0.154-0.286-0.211-0.529c-0.057-0.244-0.101-0.451-0.132-0.622c-0.03-0.172-0.053-0.432-0.069-0.782 c-0.016-0.35-0.025-0.646-0.027-0.89c-0.003-0.244-0.004-0.597-0.004-1.058c0-0.416,0.008-0.774,0.022-1.077 c0.016-0.304,0.047-0.595,0.093-0.871c0.046-0.278,0.107-0.509,0.181-0.692s0.174-0.356,0.301-0.518 c0.126-0.161,0.269-0.288,0.432-0.381c0.162-0.093,0.362-0.174,0.602-0.242c0.239-0.066,0.501-0.111,0.786-0.138 s0.619-0.04,1-0.04c0.488,0,0.897,0.024,1.229,0.073c0.332,0.05,0.625,0.132,0.884,0.245c0.256,0.114,0.46,0.276,0.609,0.486 c0.148,0.21,0.264,0.467,0.347,0.771C104.609,55.07,104.659,55.444,104.68,55.892z","M113.459,61.965h-1.521v-5.18c0-0.186,0.004-0.422,0.012-0.707s0.012-0.475,0.012-0.568c0-0.26-0.02-0.458-0.059-0.598 c-0.038-0.142-0.126-0.267-0.266-0.375c-0.139-0.108-0.334-0.18-0.586-0.218c-0.251-0.035-0.597-0.054-1.034-0.054 c-0.205,0-0.4,0.013-0.582,0.035c-0.183,0.023-0.356,0.062-0.521,0.116c-0.166,0.055-0.299,0.131-0.401,0.229 c-0.102,0.1-0.159,0.217-0.169,0.352c-0.073,0.933-0.109,1.772-0.109,2.52v4.448h-1.527V50.408l1.527-0.125v3.795 c0.37-0.591,1.138-0.886,2.299-0.886c0.303,0.007,0.578,0.024,0.822,0.059c0.244,0.034,0.462,0.074,0.652,0.119 c0.191,0.049,0.357,0.114,0.502,0.196c0.144,0.082,0.267,0.168,0.37,0.256c0.103,0.089,0.19,0.198,0.262,0.331 c0.072,0.132,0.128,0.26,0.169,0.384c0.042,0.125,0.074,0.277,0.096,0.46c0.024,0.181,0.04,0.351,0.047,0.509 c0.008,0.158,0.012,0.352,0.012,0.58c0,0.099-0.001,0.258-0.004,0.478c-0.002,0.221-0.004,0.391-0.004,0.51V61.965z","M117.394,61.965h-1.521V50.408l1.521-0.125V61.965z","M126.444,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.025,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.442,0.688c0.271,0.112,0.795,0.167,1.579,0.167c0.293,0,0.545-0.012,0.756-0.036 c0.21-0.022,0.382-0.063,0.513-0.123s0.234-0.116,0.309-0.172c0.074-0.054,0.128-0.139,0.166-0.256 c0.036-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.031-0.364c0.01-0.165,0.024-0.298,0.038-0.401l1.182,0.218 c-0.012,0.363-0.038,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.098,0.192-0.213,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.541,0.276s-0.476,0.121-0.748,0.144c-0.273,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.963-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.976-0.223c-0.271-0.089-0.492-0.231-0.667-0.432 c-0.175-0.2-0.313-0.391-0.414-0.572c-0.1-0.181-0.173-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.026-1.672c0.019-0.398,0.07-0.8,0.151-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.396,0,0.738,0.012,1.025,0.036c0.288,0.022,0.554,0.071,0.794,0.142 c0.243,0.074,0.441,0.157,0.599,0.25c0.157,0.094,0.295,0.231,0.416,0.412c0.121,0.183,0.214,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C126.438,56.676,126.444,57.087,126.444,57.579z M121.097,56.87h3.827c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.154-0.528-0.404-0.635 c-0.25-0.105-0.706-0.158-1.37-0.158c-0.735,0-1.201,0.041-1.395,0.125c-0.088,0.025-0.165,0.07-0.229,0.135 s-0.116,0.157-0.157,0.276s-0.075,0.229-0.097,0.335c-0.023,0.103-0.041,0.247-0.054,0.431c-0.013,0.184-0.021,0.326-0.027,0.428 c-0.005,0.101-0.009,0.256-0.011,0.462C121.098,56.659,121.097,56.798,121.097,56.87z","M132.276,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.557-0.037c-0.365,0-0.66,0.035-0.886,0.107 c-0.226,0.072-0.397,0.197-0.513,0.373c-0.117,0.177-0.192,0.378-0.231,0.604c-0.039,0.225-0.059,0.528-0.059,0.906 c0,0.212,0.01,0.523,0.028,0.934c0.018,0.409,0.027,0.702,0.027,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.711-0.308,1.166-0.308C132.042,53.216,132.157,53.225,132.276,53.238z","M140.531,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.443,0.688c0.27,0.112,0.795,0.167,1.578,0.167c0.293,0,0.544-0.012,0.756-0.036 c0.211-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.309-0.172c0.075-0.054,0.129-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.009-0.079,0.019-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.18,0.218 c-0.01,0.363-0.036,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.207,0.663c-0.098,0.192-0.214,0.344-0.348,0.455 c-0.133,0.112-0.314,0.204-0.54,0.276c-0.226,0.072-0.475,0.121-0.749,0.144c-0.272,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.961-0.028-1.342-0.088s-0.706-0.135-0.976-0.223c-0.27-0.089-0.492-0.231-0.667-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.172-0.448-0.218-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.027-1.672c0.019-0.398,0.069-0.8,0.15-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.344-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.966-0.299 c0.369-0.044,0.84-0.066,1.411-0.066c0.396,0,0.738,0.012,1.026,0.036c0.288,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.599,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.12,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C140.525,56.676,140.531,57.087,140.531,57.579z M135.185,56.87h3.826c-0.011-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.157-0.528-0.406-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 s-0.117,0.157-0.159,0.276c-0.042,0.119-0.073,0.229-0.095,0.335c-0.023,0.103-0.042,0.247-0.054,0.431 c-0.013,0.184-0.022,0.326-0.028,0.428c-0.005,0.101-0.009,0.256-0.011,0.462C135.185,56.659,135.185,56.798,135.185,56.87z","M144.18,50.136v1.345h-1.521v-1.345H144.18z M144.18,61.965h-1.521v-8.53h1.521V61.965z","M160.643,61.965h-1.567V50.378h1.567V61.965z","M169.846,61.965h-1.52v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.059-0.202-0.113-0.304c-0.053-0.102-0.11-0.17-0.166-0.207 c-0.056-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.217-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.432-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.5,0.104-0.674,0.184c-0.175,0.079-0.311,0.188-0.405,0.327 c-0.095,0.139-0.161,0.292-0.198,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.022,0.604,0.022,0.812v4.55h-1.52v-8.53h1.39l0.146,0.956c0.134-0.426,0.429-0.732,0.887-0.919 s1.003-0.279,1.636-0.279c0.299,0,0.562,0.018,0.794,0.055c0.232,0.037,0.438,0.097,0.617,0.183 c0.18,0.086,0.335,0.183,0.467,0.291c0.131,0.109,0.241,0.253,0.332,0.433c0.089,0.178,0.164,0.361,0.22,0.549 c0.057,0.187,0.101,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836s0.016,0.608,0.016,0.993V61.965z","M178.879,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798s-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.058-0.202-0.112-0.304c-0.054-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.216-0.053-0.324-0.057c-0.108-0.006-0.252-0.009-0.432-0.009 c-0.391,0-0.725,0.022-0.999,0.065c-0.275,0.045-0.501,0.104-0.675,0.184s-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.055,0.364-0.055,0.604c0,0.135,0.008,0.369,0.024,0.704 c0.015,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.133-0.426,0.429-0.732,0.886-0.919 c0.458-0.187,1.003-0.279,1.635-0.279c0.3,0,0.563,0.018,0.796,0.055c0.231,0.037,0.437,0.097,0.616,0.183 c0.181,0.086,0.338,0.183,0.467,0.291c0.132,0.109,0.243,0.253,0.333,0.433c0.089,0.178,0.162,0.361,0.22,0.549 c0.055,0.187,0.099,0.42,0.13,0.698c0.031,0.281,0.051,0.559,0.062,0.836c0.01,0.277,0.014,0.608,0.014,0.993V61.965z","M187.86,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.204c0.005,0.752,0.026,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.443,0.688c0.271,0.112,0.796,0.167,1.578,0.167c0.293,0,0.545-0.012,0.755-0.036 c0.21-0.022,0.381-0.063,0.514-0.123c0.131-0.06,0.234-0.116,0.309-0.172c0.073-0.054,0.129-0.139,0.166-0.256 c0.035-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.181,0.218 c-0.011,0.363-0.038,0.67-0.078,0.923c-0.042,0.251-0.11,0.472-0.209,0.663c-0.097,0.192-0.211,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.54,0.276c-0.227,0.072-0.475,0.121-0.75,0.144c-0.272,0.023-0.608,0.035-1.009,0.035 c-0.515,0-0.961-0.028-1.344-0.088c-0.379-0.06-0.704-0.135-0.976-0.223c-0.269-0.089-0.493-0.231-0.666-0.432 c-0.175-0.2-0.313-0.391-0.413-0.572c-0.102-0.181-0.174-0.448-0.22-0.801c-0.047-0.353-0.077-0.673-0.089-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.069-0.8,0.151-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.395,0,0.738,0.012,1.026,0.036c0.287,0.022,0.552,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.598,0.25c0.157,0.094,0.295,0.231,0.417,0.412c0.121,0.183,0.213,0.369,0.277,0.564 c0.063,0.193,0.117,0.452,0.158,0.774c0.042,0.321,0.067,0.646,0.078,0.975C187.854,56.676,187.86,57.087,187.86,57.579z M182.515,56.87h3.826c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.155-0.528-0.404-0.635 c-0.249-0.105-0.706-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.087,0.025-0.165,0.07-0.229,0.135 c-0.062,0.064-0.116,0.157-0.158,0.276c-0.041,0.119-0.073,0.229-0.096,0.335c-0.024,0.103-0.042,0.247-0.055,0.431 c-0.012,0.184-0.022,0.326-0.027,0.428c-0.004,0.101-0.008,0.256-0.01,0.462C182.515,56.659,182.515,56.798,182.515,56.87z","M196.609,61.965h-1.521v-5.163c0-0.333-0.002-0.599-0.003-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.038-0.354-0.058-0.454c-0.02-0.102-0.058-0.202-0.112-0.304c-0.053-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.14-0.07-0.247-0.104c-0.109-0.033-0.216-0.053-0.324-0.057c-0.109-0.006-0.252-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.274,0.045-0.5,0.104-0.675,0.184c-0.174,0.079-0.31,0.188-0.404,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.147,0.956c0.133-0.426,0.428-0.732,0.886-0.919 c0.459-0.187,1.003-0.279,1.637-0.279c0.298,0,0.562,0.018,0.795,0.055c0.23,0.037,0.436,0.097,0.616,0.183 c0.18,0.086,0.337,0.183,0.467,0.291c0.131,0.109,0.243,0.253,0.333,0.433c0.09,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.1,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M205.172,61.965h-1.203l-0.248-1.221c-0.155,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.993,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.786-0.509c-0.196-0.237-0.331-0.529-0.405-0.874 c-0.075-0.345-0.112-0.79-0.112-1.334c0-0.243,0.042-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489 c0.146-0.135,0.341-0.252,0.586-0.351c0.244-0.098,0.497-0.177,0.76-0.232c0.262-0.059,0.58-0.103,0.953-0.137 c0.374-0.033,0.737-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311c0-0.263-0.123-0.446-0.37-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031c-0.221,0.02-0.39,0.081-0.505,0.182 c-0.116,0.102-0.183,0.2-0.201,0.299c-0.019,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.012-0.083-0.017-0.204-0.017-0.365c0-0.348,0.051-0.642,0.15-0.883c0.1-0.241,0.23-0.43,0.391-0.567 c0.158-0.138,0.377-0.246,0.654-0.324c0.279-0.076,0.553-0.126,0.826-0.146c0.272-0.022,0.611-0.032,1.02-0.032 c0.616,0,1.118,0.048,1.503,0.145c0.386,0.096,0.702,0.268,0.949,0.518c0.248,0.248,0.417,0.565,0.513,0.952 c0.095,0.387,0.143,0.889,0.143,1.513V61.965z M203.652,59.523v-1.33c-1.014,0-1.792,0.038-2.338,0.116 c-0.544,0.078-0.908,0.185-1.091,0.322c-0.183,0.138-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.127,0.191,0.521,0.287,1.179,0.287c0.561,0,1.016-0.067,1.366-0.202 c0.35-0.135,0.592-0.306,0.729-0.516C203.553,60.088,203.632,59.829,203.652,59.523z","M214.198,61.973h-1.403l-0.14-1.098c-0.133,0.41-0.426,0.714-0.876,0.911c-0.449,0.196-0.999,0.295-1.646,0.295 c-0.442,0-0.815-0.043-1.119-0.132c-0.303-0.087-0.558-0.216-0.761-0.385c-0.202-0.168-0.359-0.404-0.47-0.708 c-0.11-0.304-0.188-0.643-0.23-1.019c-0.045-0.377-0.067-0.844-0.067-1.403v-5h1.52v4.953c0,0.114,0,0.267-0.003,0.463 c-0.003,0.194-0.004,0.329-0.004,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.038,0.308,0.08,0.458 c0.045,0.15,0.104,0.262,0.174,0.331c0.072,0.069,0.18,0.133,0.325,0.19c0.143,0.057,0.31,0.093,0.497,0.108 c0.187,0.016,0.428,0.023,0.721,0.023c0.33,0,0.61-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.069-0.129,0.115-0.256,0.135-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.003-0.246-0.003-0.318v-5.552h1.535V61.973z","M222.685,59.6c0,0.499-0.053,0.908-0.162,1.227c-0.107,0.318-0.287,0.57-0.535,0.757c-0.25,0.188-0.554,0.316-0.912,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.32,0-0.574-0.003-0.767-0.008c-0.193-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.453-0.053-0.603-0.097c-0.149-0.044-0.309-0.104-0.482-0.179c-0.172-0.075-0.308-0.172-0.404-0.287 c-0.098-0.117-0.191-0.256-0.278-0.417s-0.149-0.352-0.185-0.571c-0.036-0.22-0.054-0.471-0.054-0.751l1.195-0.311 c0.045,0.591,0.1,0.964,0.162,1.119c0.092,0.213,0.284,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.397,0.069 c0.426,0,0.743-0.02,0.952-0.059c0.208-0.038,0.349-0.112,0.421-0.221c0.205-0.172,0.308-0.754,0.308-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.06-0.107-0.135-0.188-0.223-0.242c-0.088-0.054-0.209-0.101-0.367-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.207-0.022-0.371-0.039-0.495-0.056 c-0.375-0.042-0.682-0.081-0.917-0.121c-0.237-0.037-0.477-0.097-0.719-0.174c-0.24-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.262-0.263-0.375-0.443c-0.113-0.183-0.193-0.401-0.238-0.653c-0.046-0.254-0.07-0.558-0.07-0.909 c0-0.375,0.039-0.691,0.115-0.949c0.078-0.26,0.191-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.612-0.401 c0.26-0.096,0.552-0.163,0.876-0.202c0.324-0.039,0.72-0.059,1.188-0.059c0.293,0,0.535,0.004,0.721,0.012 c0.188,0.008,0.394,0.026,0.617,0.055c0.225,0.028,0.405,0.068,0.545,0.12c0.139,0.053,0.278,0.125,0.42,0.218 c0.14,0.093,0.25,0.209,0.328,0.347c0.079,0.137,0.14,0.306,0.189,0.501c0.048,0.198,0.073,0.423,0.073,0.678l-1.033,0.318 c-0.021-0.202-0.042-0.362-0.058-0.479c-0.019-0.116-0.059-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.194-0.21 c-0.067-0.041-0.182-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.658,0-1.104,0.065-1.338,0.197c-0.233,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.305,0.648 c0.203,0.091,0.747,0.194,1.632,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.355,0.042,0.638,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.659,0.143c0.232,0.061,0.408,0.13,0.528,0.21c0.122,0.08,0.243,0.184,0.362,0.309 c0.122,0.124,0.209,0.277,0.264,0.458c0.053,0.182,0.097,0.392,0.131,0.63S222.685,59.274,222.685,59.6z","M231.556,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.016,0.541-0.031,0.848 c-0.017,0.306-0.039,0.556-0.069,0.75c-0.031,0.195-0.073,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.193,0.532 c-0.077,0.135-0.169,0.271-0.279,0.412c-0.106,0.14-0.232,0.248-0.378,0.327c-0.145,0.077-0.308,0.149-0.495,0.217 c-0.184,0.067-0.392,0.114-0.623,0.14c-0.231,0.026-0.489,0.039-0.772,0.039c-1.348,0-2.167-0.396-2.46-1.189l-0.139,1.073h-1.39 V50.152l1.52-0.125v4.348c0.171-0.404,0.442-0.703,0.819-0.896c0.375-0.191,0.883-0.287,1.526-0.287 c0.349,0,0.664,0.022,0.946,0.066c0.28,0.045,0.523,0.116,0.732,0.213c0.208,0.099,0.39,0.21,0.544,0.331 c0.153,0.122,0.283,0.277,0.386,0.467c0.102,0.189,0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.15,0.696 c0.037,0.271,0.06,0.532,0.07,0.781C231.551,56.568,231.556,56.866,231.556,57.214z M230.036,56.047c0-0.223,0-0.391-0.003-0.502 s-0.014-0.242-0.032-0.393s-0.042-0.257-0.073-0.319c-0.03-0.062-0.078-0.135-0.143-0.222c-0.063-0.085-0.142-0.143-0.23-0.176 c-0.09-0.029-0.206-0.062-0.348-0.096c-0.141-0.034-0.3-0.055-0.474-0.062c-0.175-0.009-0.385-0.013-0.633-0.013 c-0.519,0-0.925,0.038-1.214,0.113c-0.292,0.075-0.501,0.2-0.629,0.376c-0.094,0.177-0.14,0.577-0.14,1.199v3.919 c0,0.425,0.15,0.721,0.448,0.89s0.813,0.253,1.543,0.253c0.725,0,1.224-0.064,1.497-0.193c0.292-0.104,0.438-0.628,0.438-1.571 L230.036,56.047z","M239.812,61.965h-1.204l-0.247-1.221c-0.154,0.533-0.433,0.89-0.837,1.069c-0.404,0.18-0.992,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.787-0.509c-0.195-0.237-0.33-0.529-0.405-0.874 c-0.074-0.345-0.111-0.79-0.111-1.334c0-0.243,0.043-0.462,0.126-0.653c0.085-0.191,0.202-0.354,0.348-0.489 s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232c0.261-0.059,0.581-0.103,0.953-0.137 c0.373-0.033,0.737-0.057,1.092-0.066s0.768-0.016,1.242-0.016v-2.311c0-0.263-0.125-0.446-0.371-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.997,0.031c-0.22,0.02-0.389,0.081-0.503,0.182 c-0.117,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.011-0.083-0.016-0.204-0.016-0.365c0-0.348,0.049-0.642,0.149-0.883c0.101-0.241,0.23-0.43,0.391-0.567 c0.159-0.138,0.377-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.825-0.146c0.273-0.022,0.612-0.032,1.019-0.032 c0.617,0,1.119,0.048,1.504,0.145c0.385,0.096,0.703,0.268,0.948,0.518c0.249,0.248,0.418,0.565,0.513,0.952 s0.144,0.889,0.144,1.513V61.965z M238.292,59.523v-1.33c-1.015,0-1.792,0.038-2.339,0.116c-0.544,0.078-0.908,0.185-1.091,0.322 c-0.184,0.138-0.274,0.331-0.274,0.58c0,0.01,0,0.026,0,0.046c0,0.789,0.065,1.278,0.192,1.471 c0.129,0.191,0.522,0.287,1.18,0.287c0.562,0,1.017-0.067,1.366-0.202s0.592-0.306,0.729-0.516 C238.192,60.088,238.271,59.829,238.292,59.523z","M248.838,61.973h-1.404l-0.14-1.098c-0.133,0.41-0.426,0.714-0.875,0.911c-0.45,0.196-0.999,0.295-1.647,0.295 c-0.442,0-0.814-0.043-1.117-0.132c-0.305-0.087-0.558-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.472-0.708 c-0.108-0.304-0.186-0.643-0.229-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.002,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.08,0.458 c0.044,0.15,0.102,0.262,0.173,0.331c0.072,0.069,0.181,0.133,0.325,0.19c0.144,0.057,0.31,0.093,0.496,0.108 c0.188,0.016,0.43,0.023,0.723,0.023c0.328,0,0.609-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.134-0.074,0.236-0.177,0.306-0.308c0.068-0.129,0.113-0.256,0.134-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.002-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.535V61.973z","M269.858,51.574h-3v10.391h-1.567V51.574h-2.938v-1.196h7.505V51.574z","M274.843,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.555-0.037c-0.366,0-0.662,0.035-0.888,0.107 c-0.227,0.072-0.397,0.197-0.514,0.373c-0.115,0.177-0.192,0.378-0.231,0.604c-0.037,0.225-0.057,0.528-0.057,0.906 c0,0.212,0.008,0.523,0.027,0.934c0.018,0.409,0.025,0.702,0.025,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.714-0.308,1.165-0.308C274.607,53.216,274.725,53.225,274.843,53.238z","M283.099,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.204c0.005,0.752,0.025,1.576,0.062,2.473 c0.026,0.348,0.173,0.576,0.443,0.688c0.27,0.112,0.796,0.167,1.577,0.167c0.294,0,0.545-0.012,0.757-0.036 c0.21-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.167-0.256 c0.035-0.115,0.059-0.215,0.07-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.022-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.213,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.272,0.023-0.609,0.035-1.01,0.035 c-0.515,0-0.962-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.975-0.223c-0.271-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.413-0.572c-0.101-0.181-0.172-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.068-0.8,0.15-1.201 s0.192-0.692,0.331-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.594-0.254,0.965-0.299 c0.371-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.026,0.036c0.286,0.022,0.552,0.071,0.793,0.142 c0.242,0.074,0.442,0.157,0.599,0.25c0.156,0.094,0.296,0.231,0.417,0.412c0.119,0.183,0.213,0.369,0.278,0.564 c0.063,0.193,0.116,0.452,0.158,0.774c0.04,0.321,0.066,0.646,0.077,0.975C283.093,56.676,283.099,57.087,283.099,57.579z M277.752,56.87h3.826c-0.012-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.155-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.2,0.041-1.397,0.125c-0.087,0.025-0.163,0.07-0.228,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.095,0.335c-0.024,0.103-0.042,0.247-0.055,0.431s-0.021,0.326-0.027,0.428 c-0.005,0.101-0.01,0.256-0.011,0.462C277.752,56.659,277.752,56.798,277.752,56.87z","M292.093,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.053,0.662-0.102,0.988 c-0.048,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.22,0.403-0.371,0.588c-0.151,0.184-0.339,0.324-0.56,0.423 c-0.221,0.098-0.481,0.174-0.779,0.23c-0.298,0.053-0.645,0.08-1.042,0.08c-1.356,0-2.134-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.381l0.146,0.94c0.315-0.788,1.139-1.183,2.47-1.183c0.272,0,0.521,0.012,0.745,0.036 c0.224,0.022,0.426,0.065,0.608,0.128s0.344,0.129,0.485,0.201c0.143,0.072,0.269,0.173,0.379,0.301 c0.109,0.126,0.205,0.256,0.282,0.384c0.077,0.13,0.143,0.295,0.196,0.494c0.055,0.199,0.098,0.396,0.132,0.588 c0.032,0.191,0.059,0.425,0.076,0.702c0.019,0.277,0.03,0.545,0.035,0.801C292.09,57.084,292.093,57.395,292.093,57.758z M290.573,57.252c-0.011-1.041-0.026-1.732-0.047-2.068c-0.021-0.363-0.155-0.606-0.404-0.731s-0.742-0.187-1.478-0.187 c-0.932,0-1.527,0.151-1.79,0.451c-0.145,0.213-0.216,0.833-0.216,1.858c0,0.208,0.004,0.517,0.012,0.925 c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699c-0.013,0.286-0.02,0.482-0.02,0.592 c0,0.315,0.049,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.601,0.432c0.301,0.106,0.725,0.159,1.27,0.159 c0.751,0,1.257-0.062,1.52-0.187c0.283-0.135,0.425-0.832,0.425-2.092c0-0.191-0.003-0.457-0.009-0.793 C290.576,57.607,290.573,57.377,290.573,57.252z","M301.173,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.051,0.662-0.101,0.988 c-0.049,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.221,0.403-0.372,0.588c-0.151,0.184-0.338,0.324-0.559,0.423 c-0.222,0.098-0.479,0.174-0.78,0.23c-0.298,0.053-0.646,0.08-1.041,0.08c-1.357,0-2.135-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.382l0.146,0.94c0.315-0.788,1.138-1.183,2.47-1.183c0.271,0,0.521,0.012,0.743,0.036 c0.225,0.022,0.429,0.065,0.61,0.128c0.183,0.062,0.344,0.129,0.486,0.201c0.142,0.072,0.267,0.173,0.377,0.301 c0.11,0.126,0.205,0.256,0.283,0.384c0.076,0.13,0.143,0.295,0.196,0.494s0.098,0.396,0.131,0.588 c0.034,0.191,0.058,0.425,0.077,0.702c0.018,0.277,0.029,0.545,0.034,0.801C301.17,57.084,301.173,57.395,301.173,57.758z M299.653,57.252c-0.011-1.041-0.025-1.732-0.047-2.068c-0.02-0.363-0.155-0.606-0.403-0.731 c-0.251-0.125-0.743-0.187-1.478-0.187c-0.932,0-1.528,0.151-1.79,0.451c-0.146,0.213-0.217,0.833-0.217,1.858 c0,0.208,0.004,0.517,0.012,0.925c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699 c-0.013,0.286-0.02,0.482-0.02,0.592c0,0.315,0.051,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.602,0.432 c0.301,0.106,0.723,0.159,1.27,0.159c0.749,0,1.256-0.062,1.52-0.187c0.282-0.135,0.424-0.832,0.424-2.092 c0-0.191-0.003-0.457-0.008-0.793C299.656,57.607,299.653,57.377,299.653,57.252z","M309.954,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.442,0.688s0.797,0.167,1.579,0.167c0.293,0,0.544-0.012,0.755-0.036 c0.212-0.022,0.382-0.063,0.514-0.123c0.129-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.01-0.079,0.021-0.202,0.031-0.364c0.01-0.165,0.021-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.042,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.214,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.271,0.023-0.608,0.035-1.011,0.035 c-0.515,0-0.961-0.028-1.343-0.088c-0.38-0.06-0.704-0.135-0.975-0.223c-0.27-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.171-0.448-0.218-0.801s-0.077-0.673-0.09-0.961 c-0.012-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.025-1.672c0.02-0.398,0.069-0.8,0.15-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.14-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.594-0.254,0.965-0.299 c0.37-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.025,0.036c0.287,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.442,0.157,0.6,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.119,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.117,0.452,0.159,0.774c0.04,0.321,0.066,0.646,0.076,0.975C309.947,56.676,309.954,57.087,309.954,57.579z M304.607,56.87h3.825c-0.011-0.663-0.036-1.27-0.076-1.818c-0.021-0.316-0.156-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.201,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.096,0.335c-0.023,0.103-0.041,0.247-0.054,0.431 c-0.014,0.184-0.021,0.326-0.027,0.428c-0.005,0.101-0.01,0.256-0.012,0.462C304.607,56.659,304.607,56.798,304.607,56.87z","M318.701,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.004-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.037-0.354-0.058-0.454c-0.021-0.102-0.058-0.202-0.111-0.304c-0.055-0.102-0.111-0.17-0.166-0.207 c-0.058-0.035-0.139-0.07-0.246-0.104c-0.109-0.033-0.218-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.499,0.104-0.674,0.184c-0.176,0.079-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.198,0.454c-0.034,0.163-0.053,0.364-0.053,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.021,0.604,0.021,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.135-0.426,0.43-0.732,0.888-0.919 c0.457-0.187,1.003-0.279,1.636-0.279c0.298,0,0.563,0.018,0.796,0.055c0.23,0.037,0.436,0.097,0.616,0.183 s0.336,0.183,0.467,0.291c0.132,0.109,0.24,0.253,0.332,0.433c0.089,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.101,0.42,0.132,0.698c0.03,0.281,0.05,0.559,0.061,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M328.013,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.017,0.541-0.032,0.848 c-0.015,0.306-0.037,0.556-0.067,0.75c-0.032,0.195-0.074,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.192,0.532 c-0.078,0.135-0.17,0.271-0.279,0.412c-0.106,0.14-0.233,0.248-0.377,0.327c-0.146,0.077-0.31,0.149-0.494,0.217 s-0.394,0.114-0.625,0.14c-0.23,0.026-0.488,0.039-0.771,0.039c-1.348,0-2.168-0.396-2.461-1.189l-0.138,1.073h-1.391V50.152 l1.521-0.125v4.348c0.17-0.404,0.441-0.703,0.818-0.896c0.375-0.191,0.885-0.287,1.527-0.287c0.35,0,0.664,0.022,0.944,0.066 c0.28,0.045,0.524,0.116,0.733,0.213c0.207,0.099,0.389,0.21,0.544,0.331c0.155,0.122,0.283,0.277,0.386,0.467 s0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.151,0.696c0.035,0.271,0.059,0.532,0.068,0.781 C328.008,56.568,328.013,56.866,328.013,57.214z M326.492,56.047c0-0.223-0.001-0.391-0.003-0.502 c-0.003-0.111-0.014-0.242-0.031-0.393c-0.017-0.15-0.042-0.257-0.073-0.319c-0.03-0.062-0.076-0.135-0.142-0.222 c-0.064-0.085-0.142-0.143-0.231-0.176c-0.09-0.029-0.205-0.062-0.348-0.096c-0.142-0.034-0.3-0.055-0.475-0.062 c-0.175-0.009-0.385-0.013-0.633-0.013c-0.52,0-0.924,0.038-1.214,0.113c-0.291,0.075-0.501,0.2-0.63,0.376 c-0.093,0.177-0.139,0.577-0.139,1.199v3.919c0,0.425,0.149,0.721,0.447,0.89s0.813,0.253,1.543,0.253 c0.726,0,1.225-0.064,1.497-0.193c0.293-0.104,0.438-0.628,0.438-1.571L326.492,56.047z","M336.268,61.965h-1.202l-0.248-1.221c-0.154,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.994,0.268-1.771,0.268 c-0.514,0-0.936-0.052-1.265-0.152s-0.591-0.271-0.788-0.509c-0.194-0.237-0.329-0.529-0.404-0.874s-0.111-0.79-0.111-1.334 c0-0.243,0.043-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232 c0.263-0.059,0.581-0.103,0.953-0.137c0.373-0.033,0.736-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311 c0-0.263-0.124-0.446-0.37-0.548c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031 c-0.222,0.02-0.391,0.081-0.505,0.182c-0.115,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.029,0.284-0.034,0.554 c-0.005,0.098-0.008,0.176-0.008,0.233l-1.18-0.048c-0.01-0.083-0.016-0.204-0.016-0.365c0-0.348,0.05-0.642,0.15-0.883 c0.1-0.241,0.229-0.43,0.39-0.567c0.159-0.138,0.378-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.824-0.146 c0.275-0.022,0.614-0.032,1.02-0.032c0.617,0,1.119,0.048,1.505,0.145c0.386,0.096,0.702,0.268,0.948,0.518 c0.249,0.248,0.419,0.565,0.513,0.952c0.097,0.387,0.144,0.889,0.144,1.513V61.965z M334.748,59.523v-1.33 c-1.013,0-1.793,0.038-2.337,0.116c-0.546,0.078-0.91,0.185-1.093,0.322s-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.128,0.191,0.522,0.287,1.181,0.287c0.56,0,1.015-0.067,1.364-0.202s0.593-0.306,0.729-0.516 C334.648,60.088,334.729,59.829,334.748,59.523z","M345.295,61.973h-1.405l-0.14-1.098c-0.133,0.41-0.424,0.714-0.875,0.911c-0.449,0.196-0.998,0.295-1.646,0.295 c-0.443,0-0.815-0.043-1.118-0.132c-0.304-0.087-0.557-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.47-0.708 s-0.188-0.643-0.231-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.001,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.081,0.458 c0.043,0.15,0.102,0.262,0.174,0.331c0.071,0.069,0.18,0.133,0.324,0.19c0.143,0.057,0.309,0.093,0.497,0.108 c0.188,0.016,0.428,0.023,0.721,0.023c0.328,0,0.61-0.023,0.84-0.069c0.233-0.047,0.416-0.108,0.55-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.068-0.129,0.113-0.256,0.135-0.38c0.02-0.125,0.03-0.28,0.03-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.536V61.973z"];var jn={l:1,t:.301,d:.08,lam:7,lb:.043},ei=.5,Tr=.18,Ts=.27,qi=15,In=6.4,Qf=qi*Tr,Qu=Tr/Ts,jf=.9,Ao=.95,ju=-.3,Nr=i=>In+(i-1)*Ts,Ro=i=>-.08+i*Tr,e0=ei-jn.l,aa=Nr(qi)+jn.t,ed=.28,hr=aa+1.2,Ac=9;function Vv(){let i=[],e=n=>Math.round(n*1e3)/10,t=2*Tr+Ts;return(Tr<.17-1e-9||Tr>.19+1e-9)&&i.push("Steigung "+e(Tr)+" cm"),(Ts<.25-1e-9||Ts>.29+1e-9)&&i.push("Auftritt "+e(Ts)+" cm"),Math.abs(t-.63)>.0201&&i.push("Schrittma\xDF "+e(t)+" cm"),(jn.l<.9-1e-9||jn.l>1+1e-9)&&i.push("Laufbreite "+e(jn.l)+" cm"),Math.abs(jn.lam*jn.lb-jn.t)>1e-6&&i.push("Lamellen ergeben nicht die Stufentiefe"),(jn.t-Ts<.03-1e-9||jn.t-Ts>.04)&&i.push("Unterschneidung "+e(jn.t-Ts)+" cm"),Tr-jn.d>.12+1e-9&&i.push("\xD6ffnung zwischen den Stufen "+e(Tr-jn.d)+" cm"),(jf<.9-1e-9||Ao<.9)&&i.push("Gel\xE4nder zu niedrig"),Math.abs(Qf-2.7)>.11&&i.push("Geschossh\xF6he "+Qf.toFixed(2)+" m"),i}var LS=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function td(i){let e=[1,3,5].map(r=>LS(parseInt(i.slice(r,r+2),16)/255)),t=r=>{let s=Math.min(...r),a=s<.08?s-6.25*s*s:.04;r=r.map(u=>u-a);let o=Math.max(...r);if(o<.76)return r;let c=1-.0576/(o+.24-.76);r=r.map(u=>u*c/o);let d=1-1/(.15*(o-c)+1);return r.map(u=>Qn(u,c,d))},n=e.slice();for(let r=0;r<80;r++){let s=t(n);n=n.map((a,o)=>Math.max(0,a+(e[o]-s[o])*.7))}return ur(n[0],n[1],n[2])}function Km(i,e,{u:t,z:n,breite:r,order:s=62}){let a=r/345.584,o=8,c=Uv(Math.round(345.584*o)+16,Math.round(64.975*o)+16,A=>{A.translate(8,8),A.scale(o,o),A.globalCompositeOperation="lighter",A.fillStyle="#ff0000",Ym.forEach(_=>A.fillRect(..._)),Hv.forEach(_=>A.fill(new Path2D(_))),A.fillStyle="#00ff00",kv.forEach(_=>{A.beginPath(),_.forEach((p,H)=>H?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1])),A.closePath(),A.fill()}),A.fillStyle="#0000ff",Ov.forEach(_=>A.fill(new Path2D(_)))},!1);c.generateMipmaps=!0,c.minFilter=Ss,c.anisotropy=8;let d=A=>({value:A}),u={stufen:d(0),tritt:d(0),wort:d(0),unter:d(0),hell:d(0),da:d(0),sonne:d(0),kantig:d(0),licht:d(0)},v=new Br;v.name="Tafel",v.matrixAutoUpdate=!1,v.visible=!1,i.szene.add(v);let x={tL:{value:c},uStufen:u.stufen,uTritt:u.tritt,uWort:u.wort,uUnter:u.unter,uHellW:u.hell,uDa:u.da,uKanteU:{value:-99},uDicke:{value:0},uKante:{value:1},cRot:{value:td("#E30613")},cGrau:{value:td("#EDEDED")},uSoL:u.sonne,uKS:u.kantig,uLichtB:u.licht},y=e.fuerTafel(),w=new An(new vi(9,9,1,1),new rn({name:"Tafel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...y.uni,...x},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:y.glsl+`
      uniform sampler2D tL; uniform float uStufen, uTritt, uWort, uUnter, uHellW, uDa, uKanteU, uDicke, uKante, uSoL, uKS, uLichtB; uniform vec3 cRot, cGrau; varying vec2 p;
      const float BU[11] = float[11](76.0, 111.4, 125.7, 154.2, 182.8, 208.3, 238.2, 267.0, 295.6, 324.2, 400.0);      /* linke R\xE4nder der zehn Buchstaben */
      void main() { float px = max(fwidth(p.x), fwidth(p.y)); vec3 P = vec3(${ei.toFixed(4)}, ${(-t).toFixed(4)} - p.x, ${n.toFixed(4)} + p.y), N = vec3(-1.0, 0.0, 0.0);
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
        gl_FragColor = vec4(min(c, vec3(6.0)), max(uDa, max(max(a, li), max(g, r)))); }`}));return w.name="Tafel",w.renderOrder=s,w.frustumCulled=!1,v.add(w),{tafel:v,wand:w,wert:u,s:a,U:x,uL:t,zL:n,balken:A=>{let[_,p,H,U]=Ym[A];return[t+(_+H/2-345.584/2)*a,n+(64.975/2-p-U/2)*a,H*a,U*a]}}}var Tt=i=>(Math.round(i*1e5)/1e5).toFixed(5),Gv=`
  float qd(float a) { return a * a; }
  vec3 nz(vec3 a) { return a / max(length(a), 1e-5); }      /* wie normalize, aber nie durch Null */
  float ph(vec3 p) { p = fract(p * vec3(.1031, .1130, .1370)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float pn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(ph(i), ph(i + vec3(1., 0., 0.)), f.x), mix(ph(i + vec3(0., 1., 0.)), ph(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(ph(i + vec3(0., 0., 1.)), ph(i + vec3(1., 0., 1.)), f.x), mix(ph(i + vec3(0., 1., 1.)), ph(i + vec3(1.)), f.x), f.y), f.z); }
  /* weich begrenzter Streifen: 1 innen, 0 au\xDFen */
  float kasten(float d, float halb, float rand) { rand = max(rand, 1e-4); return 1.0 - smoothstep(halb - rand, halb + rand, abs(d)); }
  vec3 wandWeiss(vec3 P, vec3 ton, float px) { return ton * (.985 + .030 * (pn(P * 2.3) - .5) + .034 * (pn(P * 9.0) - .5) + .10 * (pn(P * 160.0) - .5) * (1.0 - smoothstep(.0025, .010, px))); }
`,Qm=[1.26,1.46,1.86],jm=[1.05,.97,.89],Jm=`vec3(${Qm.map(i=>i.toFixed(3)).join(", ")})) * vec3(${jm.map(i=>i.toFixed(3)).join(", ")})`,e1=`uniform float uFotoDa; vec3 eichenBalken(sampler2D t, vec2 m, float k) { vec3 a = mix(vec3(.49, .33, .19), texture2D(t, vec2(m.x + k * .37 + .11, .31 + k * .13 + m.y * 4.0)).rgb, uFotoDa); a = pow(max(a, vec3(1e-4)), ${Jm}; return a * (.84 + .22 * smoothstep(0.0, .06, m.y)); }
`,t1=`
  uniform float uTag, uSpot, uFokus, uBlende, uSitzt, uFarbig, uWeiss, uLed;
  uniform vec3 uOrt, uTon; uniform vec3 uSp[7]; uniform vec3 uSpek[7]; uniform float uGlut[7]; uniform vec4 uStreif, uHeld, uHeldF;
  ${Gv}
  const vec3 FENSTER = vec3(.1150, .8523, .5103), OBERLICHT = vec3(.5741, .0957, .8132), TAGD = vec3(-.2999, .5499, .7798), LAMPE = vec3(-.4479, -.2488, .8581), KANTENLICHT = vec3(.4480, .7783, .4390);
  /* Der helle Raum, wie er sich spiegelt: d = Richtung, r = Rauheit (0 = blank). Unten der Boden, oben der Raum, ringsum ein heller Horizont,
     gegen\xFCber ein breites Fensterband mit Sprossen und \xFCber dem Werkst\xFCck ein Oberlicht. Beide sieht man nie selbst, nur ihren Glanz auf dem Holz */
  vec3 umgebung(vec3 d, float r) {
    float w = .05 + r * .85, kw = .03 + r * .7; vec3 c = mix(vec3(.46, .44, .41), vec3(.80, .81, .83), smoothstep(-w, w, d.z));
    c += vec3(.50, .49, .47) * smoothstep(-.02 - w * .5, .10 + w * .2, d.z) * (1.0 - smoothstep(.30, .52 + w, d.z)) / (1.0 + 2.0 * r);
    vec3 t1 = nz(cross(vec3(0.0, 0.0, 1.0), FENSTER)), t2 = cross(FENSTER, t1); float vorn = dot(d, FENSTER); vec2 q = vec2(dot(d, t1), dot(d, t2)) / max(vorn, .05);
    float fe = kasten(q.x, 1.05, kw) * kasten(q.y - .04, .30, kw) * smoothstep(0.0, .25, vorn);
    float spr = max(kasten((fract(q.x / .35 + .5) - .5) * .35, .010, .005), kasten(q.y - .04, .008, .004)); fe *= 1.0 - .8 * spr * (1.0 - smoothstep(0.0, .22, r));
    c += vec3(1.0, .97, .92) * fe * 5.2 / (1.0 + 14.0 * r * r);
    vec3 o1 = nz(cross(vec3(0.0, 1.0, 0.0), OBERLICHT)), o2 = cross(OBERLICHT, o1); float ov = dot(d, OBERLICHT); vec2 oq = vec2(dot(d, o1), dot(d, o2)) / max(ov, .05);
    c += vec3(1.0, .985, .96) * kasten(oq.x, .34, kw + .04) * kasten(oq.y + .10, .17, kw + .04) * smoothstep(0.0, .25, ov) * 4.6 / (1.0 + 10.0 * r * r);
    return c; }
  /* Nur die Licht\xF6ffnungen, scharf und mit Sprossen: Das spiegelt ein nasser, glatter Film */
  vec3 glanzlichter(vec3 d, float r) { float kw = .010 + r * .7, ks = .005 + r * .30;
    vec3 t1 = nz(cross(vec3(0.0, 0.0, 1.0), FENSTER)), t2 = cross(FENSTER, t1); float vorn = dot(d, FENSTER); vec2 q = vec2(dot(d, t1), dot(d, t2)) / max(vorn, .05);
    float fe = kasten(q.x, 1.05, kw) * kasten(q.y - .04, .30, kw) * smoothstep(0.0, .25, vorn) * (1.0 - max(kasten((fract(q.x / .35 + .5) - .5) * .35, .014, ks), kasten(q.y - .04, .011, ks)));
    vec3 o1 = nz(cross(vec3(0.0, 1.0, 0.0), OBERLICHT)), o2 = cross(OBERLICHT, o1); float ov = dot(d, OBERLICHT); vec2 oq = vec2(dot(d, o1), dot(d, o2)) / max(ov, .05);
    float ol = kasten(oq.x, .34, kw) * kasten(oq.y + .10, .17, kw) * smoothstep(0.0, .25, ov) * (1.0 - max(kasten((fract(oq.x / .17 + .5) - .5) * .17, .016, ks), kasten(oq.y + .10, .013, ks)));
    return vec3(1.0, .97, .92) * fe * 5.2 + vec3(1.0, .985, .96) * ol * 4.6; }
  /* Im Dunkeln: eine warme Leuchte von vorn oben und ein k\xFChles Streiflicht von hinten, das die Kanten zeichnet */
  vec3 lampe(vec3 d, float r) { float w = .012 + r * r * .7; return (vec3(1.0, .80, .58) * 2.6 * exp(-max(1.0 - dot(d, LAMPE), 0.0) / w) + vec3(.72, .84, 1.0) * 3.4 * exp(-max(1.0 - dot(d, KANTENLICHT), 0.0) / (w * .8))) / (1.0 + 9.0 * r * r); }
  vec3 taglicht(vec3 N) { float k = clamp((dot(N, TAGD) + .30) / 1.30, 0.0, 1.0); return mix(vec3(.46, .44, .41), vec3(.80, .81, .83), N.z * .5 + .5) * .80 + vec3(1.0, .95, .87) * .46 * k * k; }
  vec3 spotlicht(vec3 P, vec3 N) { float k = clamp((dot(N, LAMPE) + .25) / 1.25, 0.0, 1.0); vec2 d = (P.xy - vec2(uStreif.x, -(uStreif.z + uStreif.w) * .5)) / vec2(.60, 1.05);
    return (vec3(1.0, .80, .58) * 1.5 * k + vec3(.72, .84, 1.0) * .30 * max(dot(N, KANTENLICHT), 0.0)) * exp(-dot(d, d)); }
  vec3 lichtDiff(vec3 P, vec3 N) { return taglicht(N) * uTag + spotlicht(P, N) * uSpot * (1.0 - uTag); }
  vec3 lichtSpiegel(vec3 R, float r) { return umgebung(R, r) * uTag + lampe(R, r) * uSpot * (1.0 - uTag); }
  /* Wie viel eine raue Fl\xE4che im flachen Blick spiegelt (N\xE4herung von Karis): x = Anteil am Grundglanz, y = Zugabe */
  vec2 glanzAnteil(float r, float ndv) { vec4 c0 = vec4(-1.0, -.0275, -.572, .022), c1 = vec4(1.0, .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * ndv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
  /* Unsch\xE4rfe in Bildpunkten: scharf liegt, was uFokus weit weg ist */
  float unschaerfe(float weit) { return uBlende * abs(weit - uFokus) / max(weit, .05); }
`;function Wv(i,e,t){let n=ve=>({value:ve}),r=(ve,Be,ut)=>new oe(ve,Be,ut),s=i.U.uSp.value,a=ve=>{let Be=s[ve];return Be.isVector3?[Be.x,Be.y,Be.z]:Be.isColor?[Be.r,Be.g,Be.b]:Be},o={tag:n(0),spot:n(0),fokus:n(1),blende:n(0),sitzt:n(0),farbig:n(0),weiss:n(0),led:n(1),ort:n(e.position),ton:n(td("#FCFBF9")),glut:n([0,0,0,0,0,0,0]),streif:n(new On(0,.049,1.6,2.6)),held:n(new On(0,2.1,0,0)),heldF:n(new On(.5,.147,0,0)),spek:n([0,1,2,3,4,5,6].map(ve=>{let Be=a(ve),ut=Math.max(Be[0],Be[1],Be[2],.001);return r(Be[0]/ut,Be[1]/ut,Be[2]/ut)})),glasBis:n(-99),handBis:n(-99),ankerBis:n(1e3),raumDa:n(0),vonU:n(-1.2),fehlt:n([0,0,0,0])},c={uTag:o.tag,uSpot:o.spot,uFokus:o.fokus,uBlende:o.blende,uSitzt:o.sitzt,uFarbig:o.farbig,uWeiss:o.weiss,uLed:o.led,uOrt:o.ort,uTon:o.ton,uSp:i.U.uSp,uSpek:o.spek,uGlut:o.glut,uStreif:o.streif,uHeld:o.held,uHeldF:o.heldF},d="uniform vec3 uOrt; varying vec3 vP; varying vec3 vW; varying vec3 vN; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * q; }",u=(ve,Be,ut={},Qt={})=>new rn({name:ve,transparent:!0,uniforms:{...c,...ut},vertexShader:Qt.vs||d,fragmentShader:t1+Be,...Qt.material||{}}),v=(ve,Be,ut,Qt)=>{let At=new An(Be,ut);return At.name=ve,At.renderOrder=Qt,At.frustumCulled=!1,e.add(At),At},x=jn.t,y=jn.d,w=ve=>-.08+Tr+(ve-In)*Qu,A=.45/.7,_=.55/.7,p=.7/.55,H=.45/.55,U=-.08+Qf,C=U-ed,Q=-3.6,$=`
    /* uTon ist das Wei\xDF der Logo-Tafel: Es liegt ganz oben im Tonumfang des Bildes, dort verschwindet jeder Schatten (wei\xDF auf wei\xDF). PUTZ holt die Wand im Tageslicht herunter auf ein helles, warmes Wei\xDF,
       auf dem Schatten und Verlauf zu sehen sind. Zum Logo hin steigt sie wieder auf das reine Wei\xDF (uWeiss) */
    const vec3 WARM = vec3(1.0, .968, .918); const float PUTZ = .47;
    float hellW(float u, float z) { return PUTZ * (.835 + .080 * smoothstep(${Tt(-.08)}, ${Tt(-.08+3.2)}, z) + .090 * exp(-qd((u - ${Tt(In+.9)}) / 2.6) - qd((z - 2.5) / 1.9)) - .055 * smoothstep(${Tt(In+2.6)}, ${Tt(hr)}, u) * (1.0 - smoothstep(1.5, 3.6, z))); }
  `,te=new vi(90,90);te.translate(0,-8,-.08);let se=v("Boden",te,u("Boden",`
    uniform float uVonU; varying vec3 vP; varying vec3 vW;
    void main() { vec3 P = vP; float weit = length(cameraPosition - vW), px = max(fwidth(P.x), fwidth(P.y)), co = unschaerfe(weit), u = -P.y;
      float a = (1.0 - smoothstep(6.0, 14.0, weit) * uTag) * mix(smoothstep(uVonU, uVonU + 1.0, u), 1.0, uTag); if (a < .004) discard;
      float wolke = pn(vec3(P.xy * 1.3, 2.0)) * .6 + pn(vec3(P.xy * 5.0, 7.0)) * .4, korn = (pn(vec3(P.xy * 700.0, 1.0)) - .5) * (1.0 - smoothstep(.0006, .0035, px * (1.0 + co)));
      vec3 alb = mix(vec3(.085, .078, .070), vec3(.76, .745, .715), uTag) * (.95 + .07 * (wolke - .5) + .09 * korn);
      float sch = 1.0;
      { vec2 d = P.xy - vec2(uHeld.x, -uHeld.y); float c = cos(uHeld.z), s = sin(uHeld.z); d = vec2(c * d.x + s * d.y, -s * d.x + c * d.y); float hz = max(uHeld.w, 0.0), rd = .012 + hz * .55;
        sch *= 1.0 - uHeldF.z * .72 / (1.0 + 7.0 * hz) * kasten(d.x, uHeldF.x + hz * .04, rd) * kasten(d.y, uHeldF.y + hz * .04, rd);
        { vec2 e = P.xy - vec2(uHeld.x, -uHeld.y) - vec2(.385, -.705) * (hz + .045); e = vec2(c * e.x + s * e.y, -s * e.x + c * e.y); float re = .030 + hz * .45; sch *= 1.0 - uHeldF.z * uTag * .34 / (1.0 + 3.0 * hz) * kasten(e.x, uHeldF.x, re) * kasten(e.y, uHeldF.y, re); }
        sch *= 1.0 - uHeldF.z * .55 * (1.0 - smoothstep(0.0, .012, hz)) * kasten(d.x, uHeldF.x + .002, .005) * kasten(d.y, uHeldF.y + .002, .005); }
      for (int j = 0; j < ${qi}; j++) { float da = clamp(uSitzt - float(j), 0.0, 1.0); if (da <= 0.0) break; float hz = float(j) * ${Tt(Tr)} + ${Tt(Tr-y)}, rd = .06 + hz * .30, uc = ${Tt(In+x/2)} + float(j) * ${Tt(Ts)};
        sch *= 1.0 - da * .22 / (1.0 + 2.6 * hz) * kasten(P.x - ${Tt(ei-.5)}, .5, rd) * kasten(u - uc, ${Tt(x/2)}, rd);      /* weiches Dunkel unter der Stufe: Sie h\xE4lt das Licht des Raums ab */
        if (j < 6) { float hm = hz + ${Tt(y/2)}, re = .014 + hz * .15;      /* Schlagschatten der untersten Stufen: Er wandert zur Wand und nach rechts. Ab der sechsten f\xE4llt er ganz auf die Wand */
          sch *= 1.0 - da * .34 * kasten(P.x - ${Tt(ei-.5)} - ${Tt(p)} * hm, .59, re) * kasten(u - uc - ${Tt(H)} * hm, ${Tt(x/2+.06)}, re) * step(P.x, ${Tt(ei)}); } }
      sch *= 1.0 - .16 * uTag * exp(-abs(${Tt(ei)} - P.x) / .30) * smoothstep(${Tt(In-2.8)}, ${Tt(In-.4)}, u);                    /* Kehle an der Wand */
      sch *= 1.0 - .14 * uTag * exp(-max(${Tt(hr)} - u, 0.0) / .30) * smoothstep(${Tt(Q+.4)}, ${Tt(Q+1.8)}, P.x) * step(u, ${Tt(hr)});      /* Kehle an der Querwand */
      sch *= 1.0 - .22 * uTag * kasten(P.x - ${Tt(ei-.5)}, .5, .5) * smoothstep(${Tt(aa-.3)}, ${Tt(aa+.9)}, u);            /* unter der Decke */
      vec3 c = alb * lichtDiff(P, vec3(0.0, 0.0, 1.0)) * sch;
      { float laengs = kasten(u - (uStreif.z + uStreif.w) * .5, (uStreif.w - uStreif.z) * .5, .10);
        for (int i = 0; i < 7; i++) { float dx = abs(P.x - (uStreif.x + (float(i) - 3.0) * uStreif.y)); c += uSp[i] * uGlut[i] * uHeldF.w * laengs * (.07 * exp(-dx / .03) + .016 * exp(-dx / .15)) * (1.0 - uTag); } }
      vec3 Vv = nz(cameraPosition - vW); vec2 ab = glanzAnteil(.5, max(Vv.z, 0.0)); c += lichtSpiegel(reflect(-Vv, vec3(0.0, 0.0, 1.0)), .5) * (.04 * ab.x + ab.y) * sch * mix(.35, .60, uTag);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{uVonU:o.vonU}),40),D=In-3.2,I=In+13,K=-.08+13,ye=new $n;ye.setAttribute("position",new Wt(new Float32Array([ei,-D,K,ei,-I,K,ei,-D,-.08,ei,-I,-.08]),3)),ye.setAttribute("normal",new Wt(new Float32Array([-1,0,0,-1,0,0,-1,0,0,-1,0,0]),3)),ye.setIndex([0,2,1,2,3,1]);let fe=v("Wand",ye,u("Wand",$+`
    uniform float uRaumDa, uHandBis; uniform float uFehlt[4]; varying vec3 vP; varying vec3 vW;
    void main() { vec3 P = vP; float u = -P.y, z = P.z, px = max(fwidth(P.y), fwidth(P.z));
      float a = smoothstep(${Tt(D)}, ${Tt(D+3)}, u) * (1.0 - smoothstep(${Tt(I-4)}, ${Tt(I)}, u)) * (1.0 - smoothstep(${Tt(K-2.5)}, ${Tt(K)}, z)) * uRaumDa * smoothstep(0.0, .6, uTag); if (a < .004) discard;
      vec3 c = wandWeiss(P, uTon, px), led = vec3(0.0); float sch = 1.0, letzte = 1.0;
      for (int j = 0; j < ${qi}; j++) { float da = clamp(uSitzt - float(j), 0.0, 1.0); if (da <= 0.0) break;
        if (j >= ${Ac-1} && j < ${Ac+3}) da *= 1.0 - uFehlt[j - ${Ac-1}];      /* Vier Stufen l\xF6sen sich am Ende von der Wand und werden zum Logo: Ihr Schatten geht mit */
        float uc = ${Tt(In+x/2)} + float(j) * ${Tt(Ts)}, zu = ${Tt(-.08+Tr-y)} + float(j) * ${Tt(Tr)}, unter = zu - z, tief = max(unter, 0.0);
        /* Schlagschatten: s = wie weit vorn an der Stufe (0 = an der Wand, 1 = am freien Kopf) das St\xFCck sitzt, das diesen Punkt der Wand verschattet */
        float s0 = tief / ${Tt(_)}, s1 = min((unter + ${Tt(y)}) / ${Tt(_)}, 1.0), sm = (s0 + s1) * .5;
        float wurf = 1.0 - da * mix(.42, .20, s0) * kasten(u - uc - ${Tt(A)} * sm, ${Tt(x/2)} + ${Tt(A/2)} * max(s1 - s0, 0.0), .008 + .085 * sm) * smoothstep(-.012, .004, unter) * (1.0 - smoothstep(.78, 1.05, s0));
        if (j == ${qi-1}) letzte = wurf; else sch *= wurf;      /* Die Austrittsstufe und die Decke werfen zusammen einen Schatten (siehe unten) */
        sch *= 1.0 - da * .10 * kasten(u - uc, ${Tt(x/2+.004)}, .006) * kasten(unter + ${Tt(y/2)}, ${Tt(y/2+.004)}, .006);                    /* feine Fuge rund um die Stufe */
        float lin = kasten(u - uc, ${Tt(x/2-.014)}, .006) * exp(-qd((unter - .005) / .004)), hof = kasten(u - uc, ${Tt(x/2+.02)}, .07) * smoothstep(-.004, .004, unter) * exp(-tief / .075);
        float bunt = j < 7 ? clamp(float(j) + 1.0 - uFarbig, 0.0, 1.0) : 0.0; vec3 fa = mix(vec3(1.0, .80, .52), uSpek[j < 7 ? j : 6] * 1.1, bunt);
        led += fa * da * (lin * mix(1.5, 2.2, bunt) + hof * mix(.16, .42, bunt)); }
      { float unter = ${Tt(C)} - z, tief = max(unter, 0.0), s0 = tief / ${Tt(_)}, vorn = ${Tt(aa)} + ${Tt(A)} * s0;      /* Schatten der Geschossdecke: wie bei den Stufen, nur l\xE4uft er bis in die Ecke */
        sch *= min(letzte, 1.0 - mix(.42, .22, s0) * smoothstep(vorn - .010 - .09 * s0, vorn + .010 + .09 * s0, u) * step(u, ${Tt(hr)}) * smoothstep(-.012, .004, unter) * (1.0 - smoothstep(.78, 1.05, s0))); }
      { float zh = ${Tt(-.08+Tr+jf-.0225-In*Qu)} + u * ${Tt(Qu)}, unter = zh - .091 - z;      /* Schatten des Handlaufs */
        sch *= 1.0 - .30 * exp(-qd(unter / .028)) * smoothstep(${Tt(In-.11)}, ${Tt(In-.03)}, u) * (1.0 - smoothstep(${Tt(Nr(qi)+.31)}, ${Tt(Nr(qi)+.39)}, u)) * (1.0 - smoothstep(uHandBis - .2, uHandBis + .05, u)); }
      float kehle = (1.0 - .13 * exp(-(z - ${Tt(-.08)}) / .22)) * (1.0 - .11 * exp(-max(${Tt(hr)} - u, 0.0) / .32) * step(u, ${Tt(hr)}));      /* am Boden und in der Ecke zur Querwand */
      vec3 lit = c * WARM * hellW(u, z) * sch * kehle * uTag + led * uLed * uTag;
      lit = mix(lit, c, uWeiss * smoothstep(2.9, 3.4, z));
      gl_FragColor = vec4(clamp(lit, 0.0, 20.0), a); }`,{uRaumDa:o.raumDa,uHandBis:o.handBis,uFehlt:o.fehlt}),41),_e=-.08+9,X=new $n;X.setAttribute("position",new Wt(new Float32Array([Q,-hr,_e,ei,-hr,_e,Q,-hr,-.08,ei,-hr,-.08]),3)),X.setAttribute("normal",new Wt(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),X.setIndex([1,3,2,1,2,0]);let Se=v("Querwand",X,u("Querwand",$+`
    uniform float uRaumDa; varying vec3 vP; varying vec3 vW;
    void main() { vec3 P = vP; float x = P.x, z = P.z, px = max(fwidth(P.x), fwidth(P.z));
      float a = smoothstep(${Tt(Q)}, ${Tt(Q+1.8)}, x) * (1.0 - smoothstep(${Tt(_e-2.5)}, ${Tt(_e)}, z)) * uRaumDa * smoothstep(0.0, .6, uTag); if (a < .004) discard;
      vec3 c = wandWeiss(P, uTon, px); float sch = 1.0, vor = x - ${Tt(e0)};
      { float unter = ${Tt(C)} - z, weit = ${Tt(_)} * max(vor, 0.0), pen = .012 + .10 * max(unter, 0.0);      /* Schatten der Decke: Er l\xE4uft von der gro\xDFen Wand her schr\xE4g aus */
        sch *= 1.0 - .40 * smoothstep(-.012, .004, unter) * (1.0 - smoothstep(weit - pen, weit + pen, unter)) * smoothstep(-.02, .03, vor); }
      float kehle = (1.0 - .13 * exp(-(z - ${Tt(-.08)}) / .22)) * (1.0 - .12 * exp(-max(${Tt(ei)} - x, 0.0) / .32));
      /* Die Querwand steht schr\xE4ger zum Licht als die gro\xDFe Wand: ein wenig dunkler, zur offenen Seite hin heller */
      float hell = hellW(${Tt(hr)}, z) * mix(.87, .95, smoothstep(${Tt(ei)}, ${Tt(ei-3)}, x));
      gl_FragColor = vec4(clamp(c * WARM * hell * sch * kehle * uTag, 0.0, 20.0), a); }`,{uRaumDa:o.raumDa}),41),Ne=(ve,Be,ut,Qt,At,zn=20)=>{let je=new hc(ve,ve,Be,zn,1);return je.rotateZ(Math.PI/2),je.translate(ut,-Qt,At),je},Me=.4,nt=.014,pt=[.085,x-.085],We=[];for(let ve=1;ve<=qi;ve++)pt.forEach(Be=>We.push(Ne(nt,Me,ei-Me/2,Nr(ve)+Be,Ro(ve)-y/2)));let Kt=(ve,Be="")=>`uniform float uRaumDa; ${Be} varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float a = uRaumDa * uTag * ${ve}; if (a < .004) discard; vec3 N = nz(vN), Vv = nz(cameraPosition - vW), R = reflect(-Vv, N); float ndv = max(dot(N, Vv), 0.0), fr = pow(1.0 - ndv, 5.0);
      float strich = .92 + .16 * (pn(vec3(vP.x * 6.0, vP.y * 900.0, vP.z * 900.0)) - .5);
      vec3 c = lichtSpiegel(R, .34) * mix(vec3(.60, .61, .63), vec3(1.0), fr) * strich + lichtDiff(vP, N) * vec3(.10, .10, .105);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,sn=v("Anker",wo(We),u("Stahl",Kt("(1.0 - smoothstep(uAnkerBis - .15, uAnkerBis + .15, -vP.y))","uniform float uAnkerBis;"),{uRaumDa:o.raumDa,uAnkerBis:o.ankerBis}),42),Ae=e0-.034,Ze=[],xt=[],it=(ve,Be)=>{Ze.push(Ne(.016,.036,e0-.016,ve,Be,20)),xt.push(Ne(.027,.009,Ae-.0125,ve,Be,36),Ne(.011,.004,Ae-.019,ve,Be,20))};for(let ve=1;ve<=qi;ve++)it(Nr(ve)+x/2,Ro(ve)-y/2);let en=Nr(qi)+.007,an=hr-.012;[en+.24,(en+an)/2,an-.24].forEach(ve=>[.075,.205].forEach(Be=>{ve>aa+.05&&it(ve,U-Be)}));let Vt="(1.0 - smoothstep(uGlasBis - .25, uGlasBis + .05, -vP.y))",Un=v("Halter",wo(Ze),u("Stahl",Kt(Vt,"uniform float uGlasBis;"),{uRaumDa:o.raumDa,uGlasBis:o.glasBis}),44),Ie=v("Teller",wo(xt),u("Stahl",Kt(Vt,"uniform float uGlasBis;"),{uRaumDa:o.raumDa,uGlasBis:o.glasBis}),47),ot=ei-.075,V=In-.12,$t=Nr(qi)+.3,qe=ve=>w(ve)+jf-.0225,Ot=(ve,Be,ut,Qt,At,zn=14)=>{let je=new hc(ve,ve,Be,zn,1);return je.rotateX(Math.PI/2),je.translate(ut,-Qt,At),je},dt=[];for(let ve=V+.22;ve<$t;ve+=.92){let Be=qe(ve)-.0225,ut=Be-.04;dt.push(Ne(.024,.006,ei-.003,ve,ut,20),Ne(.007,.082,ei-.041,ve,ut,14),Ot(.007,.052,ot,ve,ut-.007+.026,14))}let fn=v("Handlaufhalter",wo(dt),u("Stahl",Kt("(1.0 - smoothstep(uHandBis - .2, uHandBis + .05, -vP.y))","uniform float uHandBis;"),{uRaumDa:o.raumDa,uHandBis:o.handBis}),42),Lt=new Bs(.045,$t-V,.045,1,1,1);{let ve=Lt.attributes.position;for(let Be=0;Be<ve.count;Be++){let ut=(V+$t)/2-ve.getY(Be);ve.setXYZ(Be,ot+ve.getX(Be),-ut,qe(ut)+ve.getZ(Be))}ve.needsUpdate=!0}let N=v("Handlauf",Lt,u("Handlauf",`
    uniform sampler2D tFarbe; uniform float uFotoDa, uRaumDa, uHandBis; varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float u = -vP.y, a = uRaumDa * uTag * (1.0 - smoothstep(uHandBis - .2, uHandBis + .05, u)); if (a < .004) discard;
      vec3 N = nz(vN), Vv = nz(cameraPosition - vW); float ndv = max(dot(N, Vv), 0.0), quer = abs(N.z) > .5 ? vP.x : vP.z - u * ${Tt(Qu)};
      vec3 A = mix(vec3(.49, .33, .19), texture2D(tFarbe, vec2(u * .5 + .37, quer * 4.0 + .21)).rgb, uFotoDa); A = pow(A, ${Jm};
      vec2 ab = glanzAnteil(.38, ndv); vec3 c = A * lichtDiff(vP, N) * (.90 + .10 * N.z) + lichtSpiegel(reflect(-Vv, N), .38) * (.04 * ab.x + ab.y);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{tFarbe:t.farbe,uFotoDa:t.da,uRaumDa:o.raumDa,uHandBis:o.handBis}),42),P=new Bs(jn.l,hr-aa,ed);P.translate(ei-jn.l/2,-(aa+hr)/2,U-ed/2);let he=v("Decke",P,u("Decke",$+`
    uniform sampler2D tFarbe; uniform float uFotoDa, uRaumDa; varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float u = -vP.y, x = vP.x, z = vP.z, a = uRaumDa * uTag; if (a < .004) discard; vec3 N = nz(vN), Vv = nz(cameraPosition - vW); float px = max(fwidth(vP.y), max(fwidth(vP.x), fwidth(vP.z)));
      vec3 c;
      if (N.z > .5) {      /* oben: Dielen aus ge\xF6lter Eiche, l\xE4ngs zum Lauf */
        float diele = x / .14, nr = floor(diele), fq = fract(diele), fuge = 1.0 - smoothstep(.0, .016, min(fq, 1.0 - fq));
        vec3 A = mix(vec3(.49, .33, .19), texture2D(tFarbe, vec2(u * .45 + nr * .37, fract(diele) * .30 + nr * .23)).rgb, uFotoDa); A = pow(max(A, vec3(1e-4)), ${Jm} * (.94 + .12 * ph(vec3(nr, 3.0, 7.0)));
        vec2 ab = glanzAnteil(.36, max(Vv.z, 0.0)); c = A * taglicht(N) * (1.0 - .45 * fuge) + umgebung(reflect(-Vv, N), .36) * (.04 * ab.x + ab.y); }
      else { c = wandWeiss(vP, uTon, px) * WARM;
        if (N.z < -.5) c *= PUTZ * .62 * (1.0 - .16 * exp(-max(${Tt(ei)} - x, 0.0) / .28)) * (1.0 - .14 * exp(-max(${Tt(hr)} - u, 0.0) / .28)) * (.90 + .10 * smoothstep(${Tt(ei)}, ${Tt(e0)}, x));      /* unten: nur das Licht des Raums, in den Ecken dunkler */
        else if (N.x < -.5) c *= hellW(u, z) * .985;                                                               /* Kante zur offenen Seite: im selben Licht wie die Wand */
        else if (N.y > .5) c *= hellW(u, z) * .90 * (1.0 - .34 * exp(-max(${Tt(Ro(qi)-y)} - z, 0.0) / .07));      /* Stirn: dar\xFCber sitzt die Austrittsstufe und wirft ihren Schatten */
        else c *= PUTZ * .80; }
      gl_FragColor = vec4(clamp(c * uTag, 0.0, 20.0), a); }`,{uRaumDa:o.raumDa,tFarbe:t.farbe,uFotoDa:t.da}),42),Ce=[],Ge=(ve,Be,ut,Qt,At,zn)=>{let je=new $n,Mn=Be-ve,ne=At-ut;je.setAttribute("position",new Wt(new Float32Array([Ae,-ve,ut,Ae,-Be,Qt,Ae,-ve,At,Ae,-Be,zn]),3)),je.setAttribute("aQ",new Wt(new Float32Array([0,0,Mn,0,0,ne,Mn,ne]),2)),je.setAttribute("aG",new Wt(new Float32Array([Mn,ne,Mn,ne,Mn,ne,Mn,ne]),2)),je.setIndex([0,1,2,2,1,3]),Ce.push(je)},Ue=In-.03,vt=Nr(8)+.135,bt=Nr(qi)-.008;Ge(Ue,vt-.0075,w(Ue)+ju,w(vt)+ju,w(Ue)+Ao,w(vt)+Ao),Ge(vt+.0075,bt,w(vt)+ju,w(bt)+ju,w(vt)+Ao,w(bt)+Ao),Ge(en,an,U-.255,U-.255,U+Ao,U+Ao);let Mt=v("Glas",wo(Ce),u("Glas",`
    uniform float uRaumDa, uGlasBis; varying vec3 vP; varying vec3 vW; varying vec2 vQ; varying vec2 vG;
    void main() { float u = -vP.y, a0 = uRaumDa * uTag * (1.0 - smoothstep(uGlasBis - .35, uGlasBis + .05, u)); if (a0 < .004) discard;
      vec3 Vv = nz(cameraPosition - vW), N = vec3(Vv.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0), R = reflect(-Vv, N); float ndv = abs(Vv.x), fr = .04 + .96 * pow(1.0 - ndv, 5.0);
      if (vP.z < ${Tt(-.08+.03)}) discard;      /* Die erste Scheibe endet waagerecht \xFCber dem Boden */
      float rand = min(min(min(vQ.x, vG.x - vQ.x), min(vQ.y, vG.y - vQ.y) * .83), vP.z - ${Tt(-.08+.03)}), kante = 1.0 - smoothstep(.004, .015, rand), saum = 1.0 - smoothstep(.0, .09, rand);
      /* Lichtschein: schr\xE4ge, weiche Bahnen quer \xFCber die Scheibe (ein breites Fenster und sein schmaler Nachbar). Sie liegen auf dem Glas und wandern mit dem Blick; nie ein Schleier \xFCber der ganzen Scheibe */
      float q = (u - ${Tt(In)}) * .60 - vP.z * .36 + 1.25 * (R.z - .55 * R.y), qp = fract(q / 2.3) * 2.3, schein = exp(-qd((qp - .70) / .12)) + .55 * exp(-qd((qp - 1.06) / .038));
      vec3 spiegel = umgebung(R, .06) * fr * (.30 + .70 * schein) + vec3(1.0, .985, .955) * schein * (.17 + .30 * fr);
      float decke = .055 + .035 * saum + .62 * kante;      /* So viel nimmt das Glas vom Bild dahinter weg: fast nichts in der Fl\xE4che, viel an der gr\xFCnen Kante */
      vec3 pre = vec3(.62, .84, .76) * (.050 + .030 * saum) + vec3(.30, .63, .51) * .60 * kante + spiegel * (1.0 - .5 * kante);
      gl_FragColor = vec4(clamp(pre, 0.0, 20.0) * a0, clamp(decke + fr * .5 + schein * .02, 0.0, 1.0) * a0); }`,{uRaumDa:o.raumDa,uGlasBis:o.glasBis},{vs:"uniform vec3 uOrt; attribute vec2 aQ; attribute vec2 aG; varying vec3 vP; varying vec3 vW; varying vec2 vQ; varying vec2 vG; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vQ = aQ; vG = aG; gl_Position = projectionMatrix * viewMatrix * q; }",material:{side:xi,depthWrite:!1,blending:ta,blendSrc:na,blendDst:bs}}),46),Bn=[fe,Se,sn,Un,Ie,fn,N,he,Mt];return{wert:o,uni:c,linie:w,ANKER_L:Me,fuerTafel:()=>({uni:{uTon:o.ton,uSp:i.U.uSp,tHolz:t.farbe,uFotoDa:t.da},glsl:`uniform vec3 uTon; uniform vec3 uSp[7]; uniform sampler2D tHolz;
`+Gv+e1}),zeig(ve,Be){se.visible=ve,Bn.forEach(ut=>{ut.visible=Be})}}}var Rc=i=>(Math.round(i*1e5)/1e5).toFixed(5);function qv(i){let e={value:0},t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy?i.renderer.capabilities.getMaxAnisotropy():1),n=0,r=d=>{let u=new Oi;return u.wrapS=ic,u.wrapT=rc,u.anisotropy=t,u.generateMipmaps=!0,u.minFilter=Ss,u.magFilter=Bi,d&&(u.colorSpace=wi),u},s=r(!0),a=r(!1),o=(d,u)=>{let v=new Image;v.onload=()=>{d.image=v,d.needsUpdate=!0,++n===2&&(e.value=1)},v.src=u},c=document.createElement("script");return c.src="bilder/eiche-fotos.js",c.async=!0,c.onload=()=>{let d=window.__miEiche;d&&(o(s,d.farbe),o(a,d.relief))},document.head.appendChild(c),{farbe:{value:s},relief:{value:a},da:e}}function Xv(){let{l:i,d:e,lb:t,lam:n}=jn,r=[];for(let o=0;o<n;o++){let c=new Bs(i,t,e);c.translate(0,(o-(n-1)/2)*t,-e/2),c.setAttribute("aLam",new Wt(new Float32Array(c.attributes.position.count).fill(o),1)),r.push(c)}let s=wo(r),a=s.attributes.position;for(let o=0;o<a.count;o++)a.setY(o,(Math.round(a.getY(o)/t+n/2)-n/2)*t);return s}function Zv(i){let r=i.renderer,s=()=>new Li(768,256,{type:Wi,depthBuffer:!1,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),a=s(),o=s(),c={value:a.texture},d=Array.from({length:10},()=>new On(99,99,1,1)),u=new rn({name:"\xD6lmaske",depthTest:!1,depthWrite:!1,uniforms:{tAlt:{value:null},uSt:{value:d},uTrocknet:{value:0},uLeer:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tAlt; uniform vec4 uSt[10]; uniform float uTrocknet, uLeer; varying vec2 v;
      float h_(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float n_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1.0, 0.0)), f.x), mix(h_(i + vec2(0.0, 1.0)), h_(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main() { vec2 alt = clamp(texture2D(tAlt, v).rg, 0.0, 1.0) * (1.0 - uLeer), P = vec2((v.x - .5) * ${Rc(jn.l)}, (v.y - .5) * ${Rc(jn.t)}); float neu = 0.0;
        /* ein Lappen, keine Spr\xFChdose: Jede Faser nimmt das \xD6l ein St\xFCck weiter mit als ihre Nachbarin. So l\xE4uft der Strich l\xE4ngs der Faser in feinen Zungen aus, quer dazu ist sein Rand weich */
        float zieht = .62 + .95 * n_(vec2(3.7, P.y * 300.0)) * n_(vec2(11.3, P.y * 95.0) + 5.0);
        for (int i = 0; i < 10; i++) { vec2 d = (P - uSt[i].xy) / max(uSt[i].zw, vec2(1e-3)); d.x /= zieht; neu = max(neu, exp(-dot(d, d))); }
        float fas = .80 + .40 * n_(vec2(P.x * 7.0, P.y * 230.0)); neu = smoothstep(.07, .60, neu * fas) * (1.0 - uLeer);
        gl_FragColor = vec4(max(alt.r, neu), max(alt.g - uTrocknet, neu), 0.0, 1.0); }`}),v=new ka,x=new il,y=new An(new vi(2,2),u);y.frustumCulled=!1,v.add(y);let w=!0,A=0,_=(p,H)=>{let U=r.getRenderTarget();u.uniforms.tAlt.value=a.texture,u.uniforms.uTrocknet.value=p,u.uniforms.uLeer.value=H?1:0,r.setRenderTarget(o),r.render(v,x),r.setRenderTarget(U);let C=a;a=o,o=C,c.value=a.texture};return _(0,!0),_(0,!0),{tex:c,N:10,B:768,H:256,male(p,H){let U=Math.min(10,p.length);if(!(!U&&A<=0)){for(let C=0;C<10;C++)C<U?d[C].set(p[C][0],p[C][1],p[C][2],p[C][3]):d[C].set(99,99,1,1);U?(A=2.6,w=!1):A-=H,_(Math.min(.2,H/1.25),!1)}},leere(){w||(w=!0,A=0,_(0,!0),_(0,!0))},get leer(){return w}}}function $v(i,e,t,n){let{l:r,t:s,d:a,lb:o}=jn,c=`attribute float aLam; uniform vec3 uOrt; uniform float uFuge; varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC; varying float vLam;
    void main() { vec3 p = position; p.y += (aLam - 3.0) * uFuge; vL = position; vNl = normal; vLam = aLam; mat3 m = mat3(modelMatrix); vT = m[0]; vB = m[1]; vC = m[2];
      vec4 q = modelMatrix * vec4(p, 1.0); vW = q.xyz; vP = q.xyz - uOrt; gl_Position = projectionMatrix * viewMatrix * q; }`,d=t1+`
    uniform sampler2D tFarbe, tRelief, tMaske; uniform float uFotoDa, uSaat, uFuge, uDa, uVerleimt, uTreppe, uAmBoden, uMaskeAn, uZeit; uniform vec4 uSchliff, uOel, uGlutTon; uniform vec3 uOelPot, uOelTon;
    varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC; varying float vLam;
    const float L = ${Rc(r)}, T = ${Rc(s)}, D = ${Rc(a)}, LB = ${Rc(o)};
    /* Poren der Eiche: kurze, dunkle Rillen l\xE4ngs der Faser, dicht in den Streifen aus Fr\xFChholz. p = (l\xE4ngs, quer) in Metern. Zur\xFCck: (Pore, Gef\xE4lle quer) */
    vec2 poren(vec2 p, float saat, float dichte, float px) { vec2 g = vec2(p.x / .0052, p.y / .00046); float zeile = floor(g.y); g.x += ph(vec3(zeile, saat, 3.0)) * 9.0;
      vec2 i = vec2(floor(g.x), zeile), fr = fract(g) - .5; float z = ph(vec3(i, saat + 1.0)), lang = .22 + .26 * ph(vec3(i.yx, saat + 5.0));
      float m = step(1.0 - dichte, z) * (1.0 - smoothstep(lang - .10, lang, abs(fr.x))) * (1.0 - smoothstep(.16, .46, abs(fr.y))) * (1.0 - smoothstep(.00012, .00050, px));
      return vec2(m, m * clamp(fr.y * 4.0, -1.0, 1.0)); }
    vec3 rund(vec3 n, vec3 zu, float e, float r) { float t = clamp(1.0 - e / max(r, 1e-5), 0.0, 1.0); return nz(n + zu * t * t * .95); }
    void main() { if (uDa < .004) discard;
      float lam = floor(vLam + .5); int li = int(clamp(lam, 0.0, 6.0)); vec3 nl = vNl; float aL = vL.x, bl = vL.y - (lam - 3.0) * LB;
      float weit = length(cameraPosition - vW), co = unschaerfe(weit), gr = 1.0 + co;
      float z1 = ph(vec3(lam, uSaat, 1.7)), z2 = ph(vec3(lam, uSaat, 5.3)), z3 = ph(vec3(lam, uSaat, 9.1)), dreh = z3 < .5 ? 1.0 : -1.0;
      bool stirn = abs(nl.x) > .5, flanke = abs(nl.y) > .5, oben = nl.z > .5, unten = nl.z < -.5, aussen = flanke && ((nl.y > 0.0 && lam > 5.5) || (nl.y < 0.0 && lam < .5));
      if (flanke && !aussen && uVerleimt > .5) discard;      /* Verleimt gibt es zwischen den Lamellen keine Fl\xE4che mehr: Sonst blitzt sie an der Fuge als helle Punkte durch */
      /* ----- Zustand an dieser Stelle ----- */
      float dS = (aL - uSchliff.x) * uSchliff.y, schliff = max(uSchliff.w, 1.0 - smoothstep(-.010, .010, dS)), roh = 1.0 - schliff;
      vec2 mk = texture2D(tMaske, vec2(clamp(aL / L + .5, .004, .996), clamp(vL.y / T + .5, .02, .98))).rg * uMaskeAn;
      float dO = (aL - uOel.x) * uOel.y, kO = 1.0 - smoothstep(-.014, .014, dO), oel = max(uOel.w, max(mk.r, kO)), nass = max(mk.g, kO * (1.0 - smoothstep(0.0, .30, -dO))) * (1.0 - uOel.w);
      /* ----- Holz ----- */
      vec3 A; float rel = 1.0, hirn = 0.0, quer = bl; vec2 gN = vec2(0.0);
      float sw = (stirn ? (vL.z * .8 + bl) : (aL + bl * .22)) / .0026 + 1.6 * pn(vec3(aL * 14.0, bl * 40.0, lam + uSaat)), swDa = roh * (1.0 - smoothstep(.25, .8, fwidth(sw) * gr)) * (.55 + .9 * pn(vec3(aL * 60.0, bl * 9.0, lam + 2.0))), saege = sin(sw * 6.2832) * swDa;
      float sg = sw / 3.6 + .8 * pn(vec3(aL * 5.0, bl * 14.0, lam + uSaat + 11.0)), sgDa = roh * (1.0 - smoothstep(.25, .8, fwidth(sg) * gr)), grob = sin(sg * 6.2832) * sgDa;
      if (!stirn) {
        quer = oben ? bl : flanke ? sign(nl.y) * (LB * .5 - vL.z) : -bl + (z1 < .5 ? -1.0 : 1.0) * (LB + 2.0 * D);
        vec2 uv = vec2(aL * dreh + z1 * 7.0 + uSaat * .37, .30 + (z2 - .5) * .36 + quer * dreh * 4.0), dx = dFdx(uv) * gr, dy = dFdy(uv) * gr;
        vec3 foto = textureGrad(tFarbe, uv, dx, dy).rgb; float r0 = textureGrad(tRelief, uv, dx, dy).r, rx = textureGrad(tRelief, uv + vec2(.0008, 0.0), dx, dy).r, ry = textureGrad(tRelief, uv + vec2(0.0, .0015), dx, dy).r;
        vec3 weichF = textureGrad(tFarbe, uv, dx * 6.0, dy * 6.0).rgb; foto = max(foto + (foto - weichF) * .65 / gr * (1.0 - smoothstep(.0005, .0022, fwidth(quer))), vec3(.02));      /* die Zeichnung etwas sch\xE4rfer als im Foto */
        A = mix(vec3(.49, .33, .19), foto, uFotoDa); rel = mix(1.0, r0, uFotoDa); gN = vec2(r0 - rx, r0 - ry) * uFotoDa;
        float pxq = fwidth(quer) * gr, fein = pn(vec3(aL * 55.0 * dreh + z1 * 9.0, quer * 2600.0, lam + uSaat)) - .5 + .6 * (pn(vec3(aL * 21.0 * dreh, quer * 900.0, lam + uSaat + 3.0)) - .5); A *= 1.0 + .11 * fein * (1.0 - smoothstep(.00010, .00045, pxq));
        vec2 po = poren(vec2(aL * dreh + z1 * 7.0, quer), lam + uSaat, clamp(.20 + 2.4 * (.33 - dot(foto, vec3(.30, .52, .18))), .05, .62), pxq);
        A *= 1.0 - po.x * mix(mix(.12, .30, schliff), .44, oel); rel = min(rel, 1.0 - .75 * po.x); gN.y += po.y * .22;
      } else {
        vec2 q = vec2(bl, vL.z + D * .5), mark = vec2((z1 - .5) * .10, (z2 < .5 ? -1.0 : 1.0) * (.055 + .12 * z3)), d = q - mark;
        float r = length(d) + .0016 * (pn(vec3(q * 70.0, lam + uSaat)) - .5) + .0006 * (pn(vec3(q * 260.0, lam)) - .5), rr = r / .0030 + z1 * 3.0, fr = fwidth(rr) * gr, rf = fract(rr), pxq = fwidth(q.x) * gr;
        float spaet = smoothstep(.55, .88, rf) * (1.0 - smoothstep(.94, 1.0, rf)) * (1.0 - smoothstep(.35, .9, fr));
        float strahl = smoothstep(.72, .95, pn(vec3(atan(d.y, d.x) * 150.0, r * 25.0, lam + 3.0))) * (1.0 - smoothstep(.0002, .0010, pxq));
        float por = smoothstep(.62, .9, pn(vec3(q * 2400.0, lam))) * (1.0 - smoothstep(0.0, .35, rf)) * (1.0 - smoothstep(.00012, .0005, pxq));
        float frueh = 1.0 - smoothstep(.0, .34, rf);
        /* Aus der Ferne verschwinden die einzelnen Jahrringe. Was bleibt: breite B\xE4nder (mal enger, mal weiter gewachsen) in B\xF6gen um das Mark, je Lamelle anders. Daran erkennt man Hirnholz */
        float rb = r / .0125 + z2 * 5.0 + .35 * pn(vec3(q * 22.0, lam + uSaat)), band = (smoothstep(.10, .50, fract(rb)) * (1.0 - smoothstep(.62, .98, fract(rb))) - .45) * (1.0 - smoothstep(.45, 1.1, fwidth(rb) * gr));
        A = vec3(.47, .325, .185) * (1.0 - .20 * spaet - .12 * frueh * (1.0 - smoothstep(.35, .9, fr)) + .18 * strahl - .34 * por - .20 * band) * (.94 + .12 * pn(vec3(q * 34.0, lam + 7.0))) * (.90 + .22 * z3); rel = 1.0 - .8 * por; hirn = 1.0;
      }
      A *= (1.0 + (z1 - .5) * .16) * vec3(1.0 + (z2 - .5) * .05, 1.0, 1.0 - (z2 - .5) * .08);                       /* jede Lamelle ein wenig anders im Ton */
      float innen = bl > 0.0 ? step(lam, 5.5) : step(.5, lam), fb = max(fwidth(bl) * 1.3, .00022);
      float fuge = (flanke ? 0.0 : (1.0 - smoothstep(0.0, fb, LB * .5 - abs(bl))) * innen * uVerleimt * min(1.0, .0005 / fb));    /* Leimfuge: haarfein */
      /* roh: blass, etwas grau, stumpf, mit der Spur der S\xE4ge \xB7 geschliffen: die Zeichnung klar, das Licht bleibt als Schimmer liegen \xB7 ge\xF6lt: angefeuert, satt und dunkler, die Zeichnung kr\xE4ftig \xB7 nass: noch eine Spur dunkler */
      vec3 Aroh = mix(A, vec3(dot(A, vec3(.30, .52, .18))), .46) * .78 + vec3(.165, .150, .124);
      Aroh *= 1.0 + .15 * saege + .10 * grob + .07 * (pn(vec3(aL * 900.0, bl * 900.0, vL.z * 900.0)) - .5) * (1.0 - smoothstep(.0004, .0016, fwidth(aL) * gr));
      vec3 Aoel = pow(max(A, vec3(1e-4)), uOelPot) * uOelTon * (1.0 - .22 * nass) * (1.0 - .10 * hirn), alb = mix(mix(Aroh, A, schliff), Aoel, oel) * (1.0 - .42 * fuge);
      float rau = mix(mix(.97, .40, schliff), mix(.36, .10, nass), oel); rau = mix(rau, min(rau + .22, .97), hirn);
      /* ----- Normale: Poren, S\xE4gespur, gerundete Au\xDFenkanten ----- */
      vec3 n = nl, tB = oben ? vec3(0.0, 1.0, 0.0) : flanke ? vec3(0.0, 0.0, -sign(nl.y)) : vec3(0.0, -1.0, 0.0); float relS = mix(.55, 1.0, schliff) / (1.0 + .5 * co) * (1.0 - .75 * nass);      /* nasses \xD6l steht glatt \xFCber den Poren */
      if (!stirn) n = nz(n + (vec3(gN.x, 0.0, 0.0) + tB * gN.y) * dreh * 2.4 * relS + vec3(cos(sw * 6.2832) * .36 * swDa + cos(sg * 6.2832) * .20 * sgDa, 0.0, 0.0));
      float rk = mix(.0005, .0036, schliff), eY = T * .5 - abs(vL.y), eX = L * .5 - abs(aL), eO = -vL.z, eU = vL.z + D; vec3 zY = vec3(0.0, vL.y < 0.0 ? -1.0 : 1.0, 0.0), zX = vec3(aL < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
      if (uVerleimt > .5) {
        if (oben || unten) { n = rund(n, zY, eY, rk); n = rund(n, zX, eX, rk); }
        else if (aussen) { n = rund(n, vec3(0.0, 0.0, 1.0), eO, rk); n = rund(n, vec3(0.0, 0.0, -1.0), eU, rk); n = rund(n, zX, eX, rk); }
        else if (stirn) { n = rund(n, vec3(0.0, 0.0, 1.0), eO, rk); n = rund(n, vec3(0.0, 0.0, -1.0), eU, rk); n = rund(n, zY, eY, rk); }
      } else if (oben) n = rund(n, vec3(0.0, bl < 0.0 ? -1.0 : 1.0, 0.0), LB * .5 - abs(bl), .0005);
      vec3 N = nz(vT * n.x + vB * n.y + vC * n.z), Vv = nz(cameraPosition - vW), R = reflect(-Vv, N); float ndv = max(dot(N, Vv), 0.0);
      /* ----- Schatten: Poren, Spalt zwischen einzelnen Lamellen, Boden, die Stufe dar\xFCber ----- */
      float ao = .62 + .38 * rel;
      if (flanke && !aussen) ao *= .10 + .90 * exp(vL.z / max(uFuge * 1.8, .0005));
      if (!oben) ao *= mix(1.0, .45 + .55 * smoothstep(0.0, .07, vL.z + D), uAmBoden);
      if (oben) ao *= mix(1.0, .60 + .40 * smoothstep(-.02, .10, vL.y + T * .5), uTreppe);
      vec3 c = alb * lichtDiff(vP, N) * ao; vec2 ab = glanzAnteil(rau, ndv); vec3 sp = lichtSpiegel(R, rau) * (.04 * ab.x + ab.y) * mix(1.0, rel, .75 * (1.0 - nass)) * mix(1.0, ao, .6) * mix(.55, 1.35, schliff) * mix(1.0, .62, uTreppe);      /* an der Treppe steht die Kamera weit weg und flach: Dort soll man das Holz sehen, nicht den Raum, der sich darin spiegelt */
      if (nass > .01) {
        /* Nasses \xD6l ist ein glatter, klarer Film \xFCber den Poren. Er spiegelt Fenster und Oberlicht scharf, mit ihren Sprossen, und sonst fast nichts: ein Glanzlicht, kein milchiger Schleier */
        vec3 Ng = nz(vT * nl.x + vB * nl.y + vC * nl.z), Nf = nz(mix(N, Ng, .93)), Rf = reflect(-Vv, Nf); float nf = max(dot(Nf, Vv), 0.0); vec2 af = glanzAnteil(.03, nf);
        float weit = min(length(fwidth(Rf)) * 1.1, .10);      /* Wo die Spiegelung von Bildpunkt zu Bildpunkt springt (kleines Bild, flacher Blick), wird ihr Rand weich statt k\xF6rnig */
        vec3 film = glanzlichter(Rf, .012 + weit) * (.04 * af.x + af.y) * 2.6 * uTag;
        sp = mix(sp, sp * .30 + film, nass);
        /* Am Rand, wo der Film d\xFCnn ausl\xE4uft, schimmert er fein in den Farben des Lichts (wie \xD6l auf Wasser): nur als schmaler Saum, nie in der Fl\xE4che */
        float saum = smoothstep(.006, .05, fwidth(nass) * (1.0 + co)) * nass * (1.0 - nass) * 4.0, dicke = nass * 2.3 + pn(vec3(aL * 9.0, bl * 40.0, 3.0)) * .5;
        sp += (.5 + .5 * cos(6.2832 * (dicke + vec3(0.0, .33, .67)))) * saum * (.10 + .9 * dot(film, vec3(.33))) * .55; }
      c += sp;
      if (unten) c += vec3(1.0, .80, .52) * .20 * uTreppe * uLed * uTag * exp(-(L * .5 - aL) / .10);                 /* Schein der Lichtlinie an der Wand */
      /* ----- die Lichtkante: Sie ist das Werkzeug. Warm, mit feinem Saum in den sieben Farben ----- */
      { float k = dS / .0085; vec3 spk = vec3(0.0); for (int i = 0; i < 7; i++) { float q = (dS - (float(i) - 3.0) * .0046) / .0036; spk += uSpek[i] * exp(-q * q); }
        c += (vec3(1.0, .93, .80) * exp(-k * k) * 1.25 + spk * .34 + vec3(1.0, .92, .78) * .11 * exp(-max(-dS, 0.0) / .22) * step(dS, 0.0)) * uSchliff.z * (stirn ? .35 : 1.0); }
      { float k = dO / .0095; vec3 spk = vec3(0.0); for (int i = 0; i < 7; i++) { float q = (dO - (float(i) - 3.0) * .0046) / .0036; spk += uSpek[i] * exp(-q * q); } c += (vec3(1.0, .90, .70) * exp(-k * k) * 1.05 + spk * .32) * uOel.z * (stirn ? .35 : 1.0); }
      /* ----- noch Licht: Die Lamelle ist ein Streifen in ihrer Farbe und k\xFChlt von einem Ende her zu Holz ab; die Farbe glimmt in Poren und Kanten nach ----- */
      float g = uGlut[li];
      if (g > .001) { float fr_ = mix(.74, -.74, g), gl = smoothstep(fr_ - .09, fr_ + .09, aL), hinter = max(fr_ - aL, 0.0);
        float fas = .55 * pn(vec3(aL * 5.0 - uZeit * .35, bl * 240.0, lam)) + .45 * pn(vec3(aL * 22.0 - uZeit * .6, bl * 90.0, lam + 4.0)), kante = exp(-(LB * .5 - abs(bl)) / .0028);
        vec3 fa = mix(uSp[li], uGlutTon.rgb, uGlutTon.a), fs_ = mix(uSpek[li], uGlutTon.rgb, uGlutTon.a), kern = mix(fa, vec3(1.0), .10 + .30 * fas * fas), licht;
        if (oben) licht = kern * (mix(.62, .86, uGlutTon.a) + mix(1.15, .40, uGlutTon.a) * fas + .45 * kante); else if (stirn) licht = kern * (mix(.40, 1.0, uGlutTon.a) + 1.2 * exp(-length(vec2(bl, vL.z + D * .35)) / .022)); else licht = fa * mix(.07 + .60 * exp(vL.z / .016), .95 + .5 * exp(vL.z / .016), uGlutTon.a);
        c = mix(c, licht, gl);
        /* an der Grenze gl\xFCht die Farbe hell auf, dahinter glimmt sie in Poren und Kanten nach */
        c += fs_ * (1.6 * exp(-qd((aL - fr_) / .035)) * (oben ? 1.0 : .45) + 1.5 * exp(-hinter / .20) * step(aL, fr_) * ((1.0 - rel) * 1.6 + (oben ? .35 * kante : 0.0) + .05)) * smoothstep(0.0, .06, g) * (1.0 - smoothstep(.94, 1.0, g)); }
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), uDa); }`;return function(v){let x=A=>({value:A}),y={glut:x([0,0,0,0,0,0,0]),glutTon:x(new On(1,.84,.6,0)),saat:x(v),fuge:x(0),da:x(1),verleimt:x(1),treppe:x(0),amBoden:x(0),maskeAn:x(0),schliff:x(new On(-9,-1,0,1)),oel:x(new On(-9,1,0,1))};return{mat:new rn({name:"Eiche",transparent:!0,vertexShader:c,fragmentShader:d,uniforms:{...e.uni,uGlut:y.glut,uGlutTon:y.glutTon,tFarbe:t.farbe,tRelief:t.relief,tMaske:n.tex,uFotoDa:t.da,uZeit:i.U.uZeit,uSaat:y.saat,uFuge:y.fuge,uDa:y.da,uVerleimt:y.verleimt,uTreppe:y.treppe,uAmBoden:y.amBoden,uMaskeAn:y.maskeAn,uSchliff:y.schliff,uOel:y.oel,uOelPot:x(new oe(...Qm)),uOelTon:x(new oe(...jm))}}),wert:y}}}var kr=.45,IS=-2.64,Ht=i=>i+IS,cd=17.86,Yv=cd-.01,yl=i=>i/cd,_l=11.4,s1=[10,34],a1=2.4,n1=40.5,n0=1,o1=2.3,Po=1.6,r0=Po+jn.l,l1=(Po+r0)/2,nx=.007,bl=jn.t,nd=jn.d,zS=[3.16,3.42],Cc=[3.42,.5,.085],i1=[4.45,4.95],FS=[4.72,5.35],Pc=[5.55,6.9],t0=[7.28,8.58],Lc=[8.5,9.12],c1=[9.15,10.42],oa=[10.42,11.72],Co=[11.95+kr,13.4+kr],id=[Ht(16.54),Ht(17.32)],Kv=.07,rd=[Ht(17.64),Ht(17.72)],DS=[Ht(17.74),Ht(17.86)],US=[Ht(17.9),Ht(18.02)],BS=[Ht(18),Ht(18.6)],NS=[Ht(18.56),Ht(18.8)],Jv=[Ht(17.88),Ht(17.97)],Qv=Ht(18.78),kS=[Ht(18.76),Ht(19.22)],jv=[Ht(18.16),Ht(19.44)],ex=Ht(19.45),OS=i=>e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return Qn(e[n-1][1],e[n][1],i(e[n-1][0],e[n][0],t));return e[e.length-1][1]},HS=OS(hi),la=([i,e],t)=>jr((t-i)/(e-i),0,1),Hn=(i,e)=>hi(i[0],i[1],e),VS=([i,e],t,n)=>[[0,0],[.2,.125],[.4,.375],[.6,.625],[.8,.875],[1,1]].map(([r,s])=>[Qn(i,e,r),...t.map((a,o)=>Qn(a,n[o],s))]),sd=([i,e],t,n,r=14,s=.06)=>{let a=1/(1-s),o=c=>c<s?a*c*c/(2*s):c>1-s?1-a*(1-c)*(1-c)/(2*s):a*(c-s/2);return Array.from({length:r+1},(c,d)=>[Qn(i,e,d/r),...t.map((u,v)=>Qn(u,n[v],o(d/r)))])},Ic=(i,e,t)=>{let n=i[0]-e[0],r=i[1]-e[1],s=i[2]-e[2],a=Math.hypot(n,r,s),o=Math.asin(s/a)/us,c=Math.atan2(-n,r)/us;return c+=360*Math.round((t-c)/360),[o,c,a,e[0],e[1],e[2]]},i0=s1[0]-_l+.05,Ml=-1,ix=1.25,ad=Dv(n0),GS=(i,e)=>(i-3)*(jn.lb+e);function WS(i,e,t,n){let r=hi(Ml,ix,e);n.set(Qn(((ad[i][0]+ad[i][1])/2-.5)*a1,GS(i,nx),r)+t*Qn((ad[i][1]-ad[i][0])/2*a1,jn.lb/2,r),-e,Qn(Eo,.0015,hi(Ml,Ml+1.3,e)))}var qS=To([[1.75,-5.2],[o1,Ml],[2.6,1.3],[3.04,r0+.02],[30,r0+.021]]),XS=To([[2.86,i0],[3.36,Po+.02],[30,Po+.021]]),od=Nr(1)+bl/2,r1=Ro(1),tx=-.52,ZS=[[c1[0],0,l1,0,-90],[9.42,0,l1+.25,.33,-90],[9.95,tx+.04,od-.35,.42,-10],[10.14,tx,od,r1,0],[c1[1],0,od,r1,0],[30,0,od,r1,0]],ld=[1,2,3,4].map(i=>To(ZS,i)),ud={weg:cd,laenge:n1,zone:s1,breite:a1,leit:n0,licht:[[0,0],[yl(1),2.4],[yl(1.75),6.2],[yl(o1),_l+Ml],[yl(2.7),_l+.6],[yl(Ht(17.8)),_l+.7],[yl(Ht(18.1)),38.4],[yl(Ht(20.1)),38.8],[1,n1]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s}=i,a=t+_l,o=i.KUNDE.station||{};{let O=Vv();O.length&&console.error("Middendorf, Ma\xDFe der Treppe: "+O.join(" \xB7 "))}let c=new Br;c.name="Station Middendorf",c.position.set(n,-a,0),c.visible=!1,e.add(c);let d=Nv(i,{ab:t+s1[0],laenge:1.4}),u=i.korn&&i.korn.uniforms.uRand||{value:.85},v=qv(i),x=Wv(i,c,v),y=x.wert,w=Zv(i),A=$v(i,x,v,w),_=Xv(),p=Array.from({length:qi},(O,F)=>{let j=A(F*1.37+.5),Pe=new An(_,j.mat);return Pe.name="Stufe "+(F+1),Pe.renderOrder=43,Pe.frustumCulled=!1,Pe.visible=!1,Pe.position.set(0,-(Nr(F+1)+bl/2),Ro(F+1)),c.add(Pe),{m:Pe,w:j.wert}}),H=p[0];H.w.maskeAn.value=1;for(let O=1;O<qi;O++)p[O].w.treppe.value=1,p[O].w.glutTon.value.set(1,.8,.5,.93),p[O].w.oel.value.w=1;let U=Bv(i,{ort:WS,von:i0,bis:r0+.03,reihen:170,quer:4,eltern:c,order:45,frei:.25,leit:n0,koerner:7,gleich:[Ml,ix,1e5,1e6],nah:[.05,.22],kopf:.5});U.netz.name="Streifen",U.wert.schub.value=-a;let C=new An(new vi(7,4.2),new rn({name:"Abdeckung",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vU; void main() { vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float vU; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(${(i0-.05).toFixed(3)}, ${(i0+.3).toFixed(3)}, vU)); }`}));C.geometry.translate(0,-(i0-.05+2.1),0),C.name="Abdeckung",C.position.set(n,-a,Eo),C.renderOrder=28,C.frustumCulled=!1,C.visible=!1,e.add(C);let Q=new An(new vi(2,2),new rn({name:"Dunkel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uAn); }"}));Q.name="Dunkel",Q.renderOrder=29.5,Q.frustumCulled=!1,Q.visible=!1,e.add(Q);let $=new An(new vi(2,2),new rn({name:"Heller Raum",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; varying vec2 v; void main() { float y = v.y * .5 + .5, r = length(v * vec2(.8, 1.0)); vec3 c = mix(vec3(.70, .685, .655), vec3(.86, .85, .83), smoothstep(0.05, .95, y)) * (1.0 - .07 * r * r); gl_FragColor = vec4(c, uAn); }"}));$.name="Heller Raum",$.renderOrder=29.6,$.frustumCulled=!1,$.visible=!1,e.add($);let te=null,se=()=>{if(te||e.traverse(rt=>{let yt=rt.material&&rt.material.uniforms;yt&&yt.tC&&!te&&(te=yt.tC.value)}),!te)return;let O=te.image.data,F=te.image.width,j=r?.4:.25,Pe=Math.ceil((a+4)/j),et=(rt,yt)=>O[(rt*F+yt)*4+3];if(!(Math.abs(et(n0,Pe)/et(0,Pe)-1)<.001)){for(let rt=Pe;rt<F;rt++){let yt=et(n0,rt)/et(0,rt),Ft=6+yt;if(yt<1.001)continue;let Dt=(O[rt*4]-n)/(.5/Ft-.5),wn=et(0,rt)*Ft/7;for(let Bt=0;Bt<7;Bt++){let mt=(Bt*F+rt)*4;O[mt]=n+((Bt+.5)/7-.5)*Dt,O[mt+3]=wn}}te.needsUpdate=!0}},D=In+2.7,I=4.4,K={3:Km(i,x,{u:D,z:I,breite:3}),1.45:Km(i,x,{u:D,z:I,breite:1.45})},ye=I,fe=K[3],_e=1.55,X=0,Se=1.45,Ne=3,Me=45,nt=new oi,pt=new oi,We=new oi().makeBasis(ur(0,-1,0),ur(0,0,1),ur(-1,0,0)),Kt=new Ei().setFromRotationMatrix(We),sn=Ac,Ae=-1.1,Ze=Array.from({length:4},(O,F)=>{let j=new An(new vi(1,1),new rn({name:"Lichtstufe",transparent:!0,depthWrite:!1,side:xi,blending:ta,blendSrc:na,blendDst:bs,uniforms:{tH:v.farbe,uFotoDa:v.da,uA:{value:0},uFest:{value:0},uGl:{value:0},uHell:{value:1},uK:{value:F},uM:{value:new at(1,1)}},vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:e1+`uniform sampler2D tH; uniform float uA, uFest, uGl, uHell, uK; uniform vec2 uM; varying vec2 vU; void main() { float lq = fract(clamp(vU.x, 0.0, .9999) * 7.0), naht = smoothstep(0.0, .07, lq) * (1.0 - smoothstep(.93, 1.0, lq));
        vec3 c = mix(eichenBalken(tH, vU * uM, uK) * uHell, vec3(1.0, .84, .60) * (.98 + .20 * naht), uGl);
        float rx = min(vU.x, 1.0 - vU.x), ry = min(vU.y, 1.0 - vU.y), kante = smoothstep(0.0, max(fwidth(vU.x) * 1.5, mix(.03, .001, uFest)), rx) * smoothstep(0.0, max(fwidth(vU.y) * 1.5, mix(.14, .001, uFest)), ry), a = kante * uA; gl_FragColor = vec4(c * a, a); }`}));return j.name="Lichtstufe "+(F+1),j.renderOrder=63,j.frustumCulled=!1,j.visible=!1,j.matrixAutoUpdate=!1,c.add(j),j}),xt=ur(0,0,0),it=ur(1,1,1),en=(O,F)=>{let j=Ze[O],Pe=sn+O,et=p[Pe-1],rt=la([id[0]+Kv*(3-O),id[1]+Kv*(3-O)],F),yt=Hn([rd[1],rd[1]+.05],F),[Ft,Dt,wn,Bt]=fe.balken(O),mt=Dt-fe.zL+ye,Ke=hi(.4,.52,rt),dn=hi(.56,.93,rt),wt=hi(.5,.93,rt),Dn=Qn(Nr(Pe)+bl/2,Ft,hi(.22,.9,rt)),Rn=Qn(Ro(Pe)-nd/2,mt,hi(.12,.88,rt));y.fehlt.value[O]=hi(0,.2,rt),et.w.treppe.value=1-hi(0,.16,rt),et.m.position.y=-Dn,et.m.position.z=Rn+nd/2,et.m.rotation.z=hi(.16,.42,rt)*Math.PI/2,rt>0&&(et.m.position.x=Ae*hi(0,.22,rt),et.w.da.value*=1-Ke,et.m.visible=et.m.visible&&Ke<.998);let mi=Ke*(1-yt);if(j.visible=mi>.002,!!j.visible){xt.set(Qn(Ae-bl/2-.003,ei-.012,dn),-Dn,Rn),it.set(Qn(jn.l,wn,wt),Qn(nd,Bt,wt),1),j.matrix.compose(xt,Kt,it),j.matrixWorldNeedsUpdate=!0;{let _i=j.material.uniforms;_i.uA.value=mi,_i.uFest.value=1,_i.uGl.value=0,_i.uHell.value=Qn(.66,1,hi(.52,.92,rt)),_i.uM.value.set(it.x,it.y)}}},an=O=>{let F=O,j=(Rn,mi,_i,Ii)=>[Rn,...Ic(mi,_i,Ii)],Pe=ye-X,et=Ic([-.306,2.085,.881],[.05,2.085,0],90),rt=F?[[2.45,71,5,4.6,0,2,0],j(3.15,[-.324,3.524,1.134],[0,2.12,0],10),j(3.4,[-.324,3.396,1.08],[0,2.1,0],10),j(4.42,[-.324,3.311,1.037],[0,2.08,0],10),j(5.25,[-.36,3.36,1.06],[0,2.06,0],10),j(5.62,[-.26,3.12,.4],[0,2.2,0],15),...sd([6.5,7.5],Ic([-.26,2.76,.4],[0,1.84,0],15),et,12,.14),j(8.96,[-.306,2.105,.881],[.05,2.105,0],90)]:[[2.45,61,8,4.5,0,2.1,0],j(3.15,[-.44,3.58,.4],[0,2.32,0],10),j(3.4,[-.38,3.32,.31],[0,2.32,0],10),j(4.42,[-.31,3.25,.28],[0,2.36,0],10),j(5.25,[-.54,3.38,.47],[0,2.1,0],20),j(5.62,[-.28,3.04,.17],[.02,2.6,0],30),j(6.55,[-.28,2.62,.17],[.02,2.18,0],30),j(7.4,[-1.02,2.1,1.1],[0,2.1,.07],90),j(8.96,[-1,2.12,1.07],[0,2.11,.07],90),j(9.15,[-1,2.12,1.07],[0,2.11,.07],90)],yt=F?[j(9.5,[-1.55,2.36,1.75],[0,2.5,.25],95),j(9.95,[-2.09,In-.99,1.6],[0,In-.15,.3],112),j(10.14,[-2.2,In-1.34,1.25],[0,In+.2,.15],125),j(10.45,[-2.25,In-1.3,1.3],[.05,In+.3,.2],125),j(11.72,[-2.95,In-2.95,1.55],[.05,In+1.75,1.68],150),j(11.72+kr,[-2.62,In-2.62,1.5],[0,In+1.75,1.38],150)]:[j(9.42,[-1.33,2.29,1.3],[0,2.45,.25],100),j(9.95,[-2.4,In-1.5,1.2],[0,In-.15,.3],119),j(10.14,[-2.3,In-1.2,1.05],[0,In+.2,.15],120),j(10.45,[-2.35,In-1.2,1.1],[.05,In+.3,.2],120),j(11.72,[-5.2,In-.5,1.62],[.1,In+2.15,1.42],118),j(11.72+kr,[-5.1,In-.36,1.61],[.1,In+2.25,1.44],118)],Ft=F?[[-3.5,In-2.7,4.7],[.1,In+2.1,4.7]]:[[-6.9,In-.1,1.95],[.1,In+2.95,1.8]],Dt=Ic(...Ft,120),wn=[0,90,_e,ei,D,Pe],Bt=F?1.36:1.7,mt=[0,90,Bt,ei,D+Ne*(F?-.385:-.335),ye-(F?.24:.06)*Bt],Ke=F?[0,90,1,ei,D+Ne*-.4,ye-.1]:mt,dn=_e*Se,wt=21.6-_l,Dn=F?Ic([-3.2,D-.25,3.1],[ei,D-.25,2.95],90):Ic([-4.7,D-.2,3.2],[ei,D-.2,3.05],90);return{uF:wt,tiefG:dn,bahn:[[1.75,104,0,8.41,0,null,-.045],...rt,...yt,j(Co[0]+.22,...Ft,120),[13.16+kr,...Dt],...sd([13.2+kr,13.95+kr],Dt,Dn,10,.2),...sd([Ht(17.05),Ht(F?17.72:17.62)],Dn,F?Ke:mt,10,.2),[Ht(17.74),...Ke],...VS([Ht(17.78),Ht(18.15)],Ke,wn),...sd(jv,wn,[90,0,dn,0,wt,Eo]),[ex,90,0,dn,0,wt,Eo],[Ht(19.7),90,0,dn,0,wt+1.9*dn/5.2,Eo],[Ht(20),90,0,dn*1.05,0,wt+5.2*dn/5.2,Eo],[Ht(20.25),92,0,7.2,0,wt+8.2,-.05],[Yv,104,0,8.41,0,n1-_l+.16,-.045]].sort((Rn,mi)=>Rn[0]-mi[0])}},Vt=!1,Un=null,Ie=null,ot=()=>1,V=()=>45,$t=To([[2.3,0],[3.1,4],[5.3,5],[5.7,7],[6.9,7],[7.3,2],[9,2],[9.6,.5],[10.2,0],[30,0]]),qe=document.querySelector("main.lw")||document.body,Ot=document.documentElement,dt=Jf("mi-schild",`<i></i>${o.schild||"F\xFCr Middendorf inszeniert"}`),fn=Jf("mi-wisch","<i></i><span>\xDCber das Holz wischen</span>"),Lt=document.querySelector('[data-lw-ort="treppauf"]'),N=Lt&&Lt.querySelector("h2 em"),P=!0,he=0,Ce=1,Ge=-1,Ue=(()=>{let O={};return(F,j)=>{O[F]!==j&&(O[F]=j,Ot.classList.toggle(F,j))}})(),vt=qe.querySelector(".lw-schluss"),bt=O=>{vt?vt.before(O):qe.appendChild(O)},Mt=null,Bn=O=>{O!==Mt&&vt&&(Mt=O,vt.inert=O)},ve=document.createElement("aside");ve.className="mi-ref",ve.inert=!0,ve.setAttribute("aria-label","Referenz: der Carport-Planer auf der Website der Zimmerei Schophuis"),ve.innerHTML=`<p class="mi-ref-schild"><i></i>Referenz \xB7 von mir gebaut</p><div class="mi-ref-fenster"><div class="mi-ref-leiste"><i></i><i></i><i></i><span>schophuis-dach.de</span></div><div class="mi-ref-bild"><video muted playsinline loop preload="none" tabindex="-1" poster="bilder/ref-sh-planer.webp" aria-label="Aufnahme: Im Planer auf der Website von Schophuis w\xE4chst ein Carport aus Holz, daneben stehen die Ma\xDFe"></video></div>
      <div class="mi-ref-fuss"><b>Zimmerei Schophuis <small>Neuenkirchen</small></b><a class="mi-ref-knopf" href="https://schophuis-dach.de/lohnabbund/privat/#planer" target="_blank" rel="noopener" aria-label="Live ansehen: Der Planer \xF6ffnet auf schophuis-dach.de in einem neuen Fenster">Live ansehen \u2197</a></div></div>`,bt(ve);let Be=ve.querySelector("video");Be.muted=!0;let ut=!1,Qt=!1,At=!1,zn=(O,F)=>{let j=O>.5;ve.style.opacity=O.toFixed(3),ve.style.visibility=O>.002?"visible":"hidden",j!==At&&(At=j,ve.inert=!j),!ut&&F>Co[0]-1.6&&F<Co[1]+1.2&&(ut=!0,Be.src="bilder/ref-sh-planer.mp4",Be.load());let Pe=ut&&O>.05;if(Pe!==Qt)if(Qt=Pe,Pe){let et=Be.play();et&&et.catch&&et.catch(()=>{})}else Be.pause()},je={an:!1,id:null,sicher:!1,x0:0,y0:0,a:0,b:0,da:!1,getan:!1,zahl:0},Mn=[],ne=new ll,It=new at,De=new Kr(ur(0,0,1),0),$e=ur(0,0,0),zt=O=>!!(O&&O.closest&&O.closest("a,button,input,textarea,select,header,.mi-ref,.kopf")),St=O=>{let F=i.renderer.domElement.getBoundingClientRect();if(!F.width||!F.height||(It.set((O.clientX-F.left)/F.width*2-1,1-(O.clientY-F.top)/F.height*2),ne.setFromCamera(It,s),!ne.ray.intersectPlane(De,$e)))return null;let j=-($e.y-c.position.y)-l1,Pe=$e.x-c.position.x;return Math.abs(j)<jn.l/2+.05&&Math.abs(Pe)<bl/2+.035?[j,Pe]:null},Sn=O=>{let F=St(O);if(!F){je.da=!1;return}let j=.115,Pe=.056;if(je.da){let et=Math.min(6,Math.max(1,Math.ceil(Math.max(Math.abs(F[0]-je.a)/.09,Math.abs(F[1]-je.b)/.045))));for(let rt=1;rt<=et&&Mn.length<w.N;rt++)Mn.push([Qn(je.a,F[0],rt/et),Qn(je.b,F[1],rt/et),j,Pe])}else Mn.length<w.N&&Mn.push([F[0],F[1],j,Pe]);je.a=F[0],je.b=F[1],je.da=!0,je.zahl++,je.zahl>2&&(je.getan=!0)};addEventListener("pointerdown",O=>{if(!(!je.an||zt(O.target))){if(O.pointerType==="mouse"){Sn(O);return}je.id=O.pointerId,je.sicher=!1,je.da=!1,je.x0=O.clientX,je.y0=O.clientY}},{passive:!0}),addEventListener("pointermove",O=>{if(je.an){if(O.pointerType==="mouse"){zt(O.target)||Sn(O);return}if(O.pointerId===je.id){if(!je.sicher){let F=Math.abs(O.clientX-je.x0),j=Math.abs(O.clientY-je.y0);if(j>1.3*F&&j>8){je.id=null;return}if(F<6)return;je.sicher=!0}Sn(O)}}},{passive:!0});let li=O=>{O.pointerType!=="mouse"&&O.pointerId===je.id&&(je.id=null,je.da=!1)};addEventListener("pointerup",li,{passive:!0}),addEventListener("pointercancel",li,{passive:!0}),Ot.addEventListener("pointerleave",()=>{je.da=!1},{passive:!0});let ni=Tc(5),_n=[oa[1]-.08,Co[0]-.03],Xe={an:!1,dreh:0,kipp:0,vd:0,vk:0,zieht:!1,sicher:!1,id:null,x:0,y:0,x0:0,y0:0,t:0,getan:!1},Xi=[-1.5,30],Ar=Tc(3.2),hs=Tc(5),yi=[0,0],fs=13,Lo=O=>{let F=O?59.05:26.65;yi[0]=-(45+F),yi[1]=73-F},Wa=O=>{let F=O>0?Xe.dreh-yi[1]:yi[0]-Xe.dreh;return F>0?O*Math.max(0,1-F/fs):O},ca=Jf("mi-wisch mi-dreh","<i></i><span>Ziehen dreht die Treppe</span>"),Or=()=>60/Math.max(320,Math.min(innerWidth,1100))+.12;addEventListener("pointerdown",O=>{!Xe.an||zt(O.target)||O.pointerType==="mouse"&&O.button!==0||(Xe.id=O.pointerId,Xe.zieht=!0,Xe.sicher=O.pointerType!=="touch",Xe.x=Xe.x0=O.clientX,Xe.y=Xe.y0=O.clientY,Xe.t=performance.now(),Xe.vd=Xe.vk=0,Xe.sicher&&qe.classList.add("mi-zieht"))},{passive:!0}),addEventListener("pointermove",O=>{if(!Xe.zieht||O.pointerId!==Xe.id)return;let F=O.clientX-Xe.x,j=O.clientY-Xe.y;if(!Xe.sicher){let Ft=Math.abs(O.clientX-Xe.x0),Dt=Math.abs(O.clientY-Xe.y0);if(Dt>1.3*Ft&&Dt>8){Xe.zieht=!1;return}if(Ft<7)return;Xe.sicher=!0,Xe.x=O.clientX,Xe.y=O.clientY,qe.classList.add("mi-zieht");return}let Pe=performance.now(),et=Math.max(.008,(Pe-Xe.t)/1e3),rt=Or(),yt=O.pointerType!=="touch";Xe.t=Pe,Xe.x=O.clientX,Xe.y=O.clientY;{let Ft=Wa(F*rt);Xe.dreh+=Ft,Xe.vd+=(Ft/et-Xe.vd)*.45}if(Math.abs(Xe.dreh)>4&&(Xe.getan=!0),yt){let Ft=jr(Xe.kipp+j*rt*.55,Xi[0],Xi[1]);Xe.vk+=((Ft-Xe.kipp)/et-Xe.vk)*.45,Xe.kipp=Ft}},{passive:!0});let Hs=O=>{O.pointerId===Xe.id&&(Xe.zieht=!1,Xe.id=null,qe.classList.remove("mi-zieht"),(O.type==="pointercancel"||performance.now()-Xe.t>120)&&(Xe.vd=Xe.vk=0))};addEventListener("pointerup",Hs,{passive:!0}),addEventListener("pointercancel",Hs,{passive:!0});let ua=(O,F)=>{if(!Xe.zieht){Xe.dreh+=Wa(Xe.vd*O);{let et=Xe.dreh>yi[1]?yi[1]:Xe.dreh<yi[0]?yi[0]:null;et!==null&&(Xe.dreh+=(et-Xe.dreh)*(1-Math.exp(-O*7)),Xe.vd*=Math.exp(-O*16))}Xe.kipp=jr(Xe.kipp+Xe.vk*O,Xi[0],Xi[1]);let Pe=Math.exp(-O*3.6);Xe.vd*=Pe,Xe.vk*=Pe,Math.abs(Xe.vd)<.05&&(Xe.vd=0),Math.abs(Xe.vk)<.05&&(Xe.vk=0)}let j=Ar(F,O);return j<.002&&!F?Xe.dreh=Xe.kipp=Xe.vd=Xe.vk=0:!F&&!Xe.zieht&&(Xe.dreh-=360*Math.round(Xe.dreh/360),Xe.vd=Xe.vk=0),j},ds=[[1.9,"ruhe"],[Cc[0],"wirbel"],[i1[0],"stopp"],[4.75,"finale"]],Vs="aus",ha=-1,Gs=0,fa=(O,F)=>{if(!O.ton||!O.ton.ereignis)return;let j="aus";ds.forEach(([et,rt])=>{F>=et&&(j=rt)});let Pe=Math.round(la([ds[1][0],ds[2][0]],F)*16)/16;Pe!==ha&&(ha=Pe,O.ton.ereignis("station-wirbel",Pe)),j!==Vs&&(Vs=j,O.ton.ereignis("station",j)),Gs<Qv&&F>=Qv&&F-Gs<.5&&j==="finale"&&O.ton.ereignis("station-akzent"),Gs=F},Io=Tc(7),z=Tc(6);function ce(){return-fe.U.uKanteU.value*Se}function we(O){let F=O>rd[0]-.02&&O<Ht(20.1),j=fe.wert;if(Object.values(K).forEach(et=>{et.tafel.visible=F&&et===fe}),!F)return;j.licht.value=Hn(rd,O),j.stufen.value=Hn(DS,O),j.da.value=Hn(Jv,O),j.tritt.value=Hn(US,O),j.wort.value=la(BS,O),j.unter.value=la(NS,O),j.sonne.value=la(kS,O),j.kantig.value=Hn([Ht(18.4),Ht(18.9)],O),j.hell.value=1;let Pe=Math.tan(Me*us/2)*_e;fe.U.uDicke.value=.34/Se*(Vt?.8:1),fe.U.uKanteU.value=-X-Pe*1.03-fe.U.uDicke.value*.62,fe.U.uKante.value=1,O<=jv[0]?nt.copy(We).setPosition(n+ei,-a-D,ye):O<=ex?(s.updateMatrixWorld(!0),nt.copy(s.matrixWorld).multiply(pt.makeTranslation(0,X,-_e))):nt.makeScale(Se,Se,Se).setPosition(n,-a-Ie.uF+X*Se,Eo),fe.tafel.matrix.copy(nt),fe.tafel.matrixWorldNeedsUpdate=!0}return{groesse(O){Vt=O<1,Me=O>=1.25?45:jr(2*Math.atan(Math.tan(27*us)/O)/us,45,92);let F=Math.tan(Me*us/2),j=2*F*Math.max(O,.3);Ne=Vt?1.45:3,_e=Vt?Ne/(.86*j):Math.max(3,Ne/(.62*j)),X=Vt?.3*F*_e:.22*F*_e,ye=(Vt?3.95:4.15)+X,Se=(Vt?3.95:5.3)/_e,fe=K[Ne],Ie=an(Vt),Lo(Vt),Un=Fv(i,{bahn:Ie.bahn,S0:a,an:[1.75,2.7],raus:[Ht(20),Yv-.005],folgtBis:[2,2.7],folgtAb:[40,41],schmal:1}),Un.groesse(O),ot=To(Ie.bahn.map(Pe=>[Pe[0],Pe[3]])),V=To(Vt?[[1.9,Me],[3.15,44],[5.3,44],[5.7,44],[6.6,44],[7.4,56],[9.1,56],[9.9,62],[11.7,68],[11.72+kr,68],[12.17+kr,50],[13.3+kr,50],[13.8+kr,Me],[30,Me]]:[[1.9,Me],[3.15,30],[5.3,30],[5.7,27],[6.6,27],[7.4,30],[9.1,30],[9.9,36],[11.7,40],[11.72+kr,40],[12.17+kr,40],[13.3+kr,40],[13.8+kr,Me],[30,Me]])},bild(O){let F=O.t*cd,j=O.dt,Pe=Io(F,j);fa(O,F);let et=F>1.4&&F<Jv[1]+.02;c.visible=et;let rt=Hn([Ht(18.3),Ht(18.6)],F),yt=Hn([2.6,3.1],F)*(1-rt),Ft=Hn(Vt?[Ht(20.31),Ht(20.46)]:[Ht(19.97),Ht(20.12)],F),Dt=Hn(FS,F);Q.material.uniforms.uAn.value=yt,Q.visible=yt>.001,C.visible=F>1.4&&F<Ht(17.9),yt>.001&&(i.U.bandHell.value*=1-yt),i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Hn([3,3.4],F)*(1-Ft)),i.leuchten&&(i.leuchten.strength*=Qn(1,.07,Dt*(1-Ft))*(1-Hn([Ht(17.1),Ht(17.5)],F)*(1-Ft))),u.value=Qn(.85,.05,Hn([4.8,5.5],F)*(1-Ft)),F>Ht(18.24)&&se(),F>Ht(18.3)&&(i.U.uFront.value=a+Ie.uF+X*-Se+ce()+HS([[Ht(19.38),-.2],[Ht(19.48),1.2],[Ht(19.65),6],[Ht(19.9),14],[Ht(20.2),30]])(F));let wn=Math.round((1-Hn([4.78,5.15],F)+Hn(Vt?[Ht(20.12),Ht(20.34)]:[Ht(19.96),Ht(20.16)],F))*50)/50;wn!==Ce&&(Ce=wn,qe.style.setProperty("--lw-oben",Ce>=1?"":String(+(Ce*.85).toFixed(3))),qe.style.setProperty("--ak-oben-zeit","0s"));{let En=Math.round(Hn([4.84,5.06],F)*25)/25;En!==Ge&&(Ge=En,qe.style.setProperty("--mi-hell",En))}let Bt=F>4.95&&F<Ht(Vt?20.24:19.94);if(Ue("mi-tag",Bt),Ue("mi-hell",F>5.1&&F<Ht(20.2)),Ue("mi-geht",F>Ht(19.46)&&F<Ht(Vt?20.36:20.02)),dt.zeig(Hn([.25,.5],F)*(1-Hn(Vt?[1.8,2]:[3.5,3.9],F))),Math.abs(F-he)>.02){let En=F>he;En!==P&&(P=En,N&&(N.textContent=En?"auf.":"ab.")),he=F}Bn(F<Ht(19.85)),zn(Hn([Co[0]+.05,Co[0]+.5],F)*(1-Hn([Co[1]-.45,Co[1]],F)),F);let mt=F>t0[0]&&F<t0[1],Ke=F>_n[0]&&F<_n[1];mt!==je.an&&(je.an=mt,je.da=!1,je.id=null,qe.classList.toggle("mi-wischbar",mt)),Ke!==Xe.an&&(Xe.an=Ke,qe.classList.toggle("mi-drehbar",Ke),Ke||(Xe.zieht=!1,Xe.id=null,qe.classList.remove("mi-zieht"))),Ue("lw-selbst",mt||Ke),(F<_n[0]-.5||F>_n[1]+1.2)&&(Xe.getan=!1),ca.zeig(hs(Ke&&!Xe.getan?1:0,j)*Hn([oa[1]+.04,oa[1]+.16],F)*(1-Hn([_n[1]-.3,_n[1]-.08],F))),F<t0[0]-.3&&!w.leer&&(w.leere(),je.getan=!1,je.zahl=0),fn.zeig(ni(mt&&!je.getan?1:0,j)*(1-Hn([t0[1]-.06,t0[1]+.16],F))),Ue("mi-gewischt",je.getan);let dn=1-Hn([Ht(16.8),Ht(17.4)],F)*(1-Hn([Ht(19.8),Ht(20)],F)),wt=Qn(.1,.45,Hn([9.3,10.4],F))*(1-Hn([7,7.3],F)*(1-Hn([9,9.3],F)))*dn,Dn=ua(j,Xe.an?1:0)*Hn([_n[0]-.3,_n[0]+.14],F)*(1-Hn([_n[1]-.04,_n[1]+.34],F)),Rn=wt*(1-Math.min(1,Dn*3)),mi=Un.setze(F,{...O,zx:O.zx*Rn,zy:O.zy*Rn,dreh:Xe.dreh*Dn,kipp:Xe.kipp*Dn});if(d.setze(F>Ht(17.5)?0:Un.flach(F)),mi>0){let En=V(F)+(Vt?18*hi(4,60,-Xe.dreh*Dn):0),zi=Qn(s.fov,En,mi);Math.abs(zi-s.fov)>.005&&(s.fov=zi,s.updateProjectionMatrix())}{let En=Dt*(1-Hn([Ht(17.7),Ht(17.9)],F));$.visible=En>.002,$.material.uniforms.uAn.value=En}if(we(F),!et){U.netz.visible=!1,Ze.forEach(En=>{En.visible=!1});return}y.tag.value=Dt,y.spot.value=.12+.88*Hn([3.3,4.4],F),y.fokus.value=ot(F),y.blende.value=$t(F)*innerHeight/900*i.renderer.getPixelRatio(),y.weiss.value=Hn([Ht(16.4),Ht(17.7)],F),x.zeig(F>2.2,Dt>.001),y.raumDa.value=1,y.led.value=1-.6*Hn([Ht(16.9),Ht(17.5)],F);let _i=Hn(zS,F),Ii=F<o1?Math.min(O.front-a,Ml):qS(F);U.netz.visible=_i<.999,U.wert.vorn.value=Ii,U.wert.hinten.value=XS(F),U.wert.auslauf.value=Qn(.3,2.2,Hn([2.45,2.85],F))*Qn(1,.06,Hn([2.9,3.36],F)),U.wert.hell.value=1-_i;for(let En=0;En<7;En++)H.w.glut.value[En]=y.glut.value[En]=1-hi(Cc[0]+En*Cc[2],Cc[0]+En*Cc[2]+Cc[1],F);let fr=z(nx*(1-hi(i1[0],i1[1],F)),j),Vn=H.w;Vn.fuge.value=fr,Vn.verleimt.value=fr<1e-5?1:0,Vn.da.value=_i,H.m.visible=_i>.004,y.streif.value.set(0,jn.lb+fr,Po,jr(Ii,Po+.02,r0)),Vn.schliff.value.set(Qn(.58,-.58,la(Pc,Pe)),-1,Hn([Pc[0],Pc[0]+.12],Pe)*(1-Hn([Pc[1]-.12,Pc[1]],Pe)),Pe>=Pc[1]?1:0);{let En=la(Lc,Pe),zi=1;Vn.oel.value.set(zi*Qn(-.62,.95,En),zi,Hn([Lc[0],Lc[0]+.1],Pe)*(1-Hn([Lc[1]-.14,Lc[1]-.02],Pe)),Pe>=Lc[1]?1:0)}w.male(Mn,j),Mn.length=0;{let En=F,zi=ld[0](En),Zi=ld[1](En),Ti=ld[2](En),da=ld[3](En)*us,Ri=hi(10.14,c1[1],En);H.m.position.set(zi,-Zi,Ti),H.m.rotation.z=da;let ps=Ti-nd- -.08;Vn.amBoden.value=1-hi(0,.05,ps),Vn.treppe.value=Ri,y.held.value.set(zi,Zi,da,ps),y.heldF.value.set(jn.l/2,bl/2+3*fr,_i*(.25+.75*Math.max(Dt,y.spot.value*.6))*(1-Ri),hi(Po-.1,Po+.35,Ii));let ms=.36,pa=(oa[1]-oa[0]-ms)/(qi-2),zc=Ri;for(let zo=1;zo<qi;zo++){let s0=oa[0]+(zo-1)*pa,es=la([s0,s0+ms],Pe),Sl=1-(1-es)*(1-es)*(1-es),dr=p[zo],ma=1-hi(.16,1,es);dr.m.visible=es>.004,dr.w.da.value=hi(0,.16,es),dr.m.position.x=-.1*(1-Sl);for(let Fc=0;Fc<7;Fc++)dr.w.glut.value[Fc]=ma;zc+=hi(.3,.9,es)}y.sitzt.value=zc,y.farbig.value=7.01,y.ankerBis.value=Vt?Nr(Math.min(qi,Math.floor(zc+3.3)))+bl+.2:1e3}y.glasBis.value=Qn(Qn(In-.6,hr+.5,la([oa[0]+.55,oa[1]+.05],Pe)),In-.6,Hn([id[0]-.46,id[0]-.06],F)),y.handBis.value=Qn(In-.4,aa+.4,la([oa[1]-.28,oa[1]+.14],Pe));for(let En=0;En<4;En++)en(En,F)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let M=c.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}c=null,n.has("grafik")&&(d=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),y=oe,w=(l,M,E)=>new y(l,M,E),A=Math.PI*2,_=(l,M,E)=>Math.min(E,Math.max(M,l)),p=(l,M,E)=>{let f=_((E-l)/(M-l),0,1);return f*f*(3-2*f)},H=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),U=()=>{let l=0;for(let M=0;M<4;M++)l+=H();return(l-2)*.87},C=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new Ln().setRGB(l[0],l[1],l[2],wi));function Q(l,M){l=_(l,0,1)*6;let E=Math.min(5,Math.floor(l));return(M||new Ln).copy(C[E]).lerp(C[E+1],l-E)}Object.keys(cr.spektrum||{}).forEach(function(l){let M=cr.spektrum[l],E=new Ln().setStyle(M[0],wi),f={};E.getRGB(f,wi);let L=Math.max(f.r,f.g,f.b,.001);E.setRGB(f.r/L,f.g/L,f.b/L,wi),C[+l]&&C[+l].lerp(E,_(+M[1],0,1))});let $=new Ln(1,.97,.92),te=l=>1.47+.15*l,se=1.05,D={x:0,z:.34};function I(l){let M=[];for(let E=0;E<3;E++){let f=l+E*A/3;M.push([D.x+se*Math.cos(f),D.z+se*Math.sin(f)])}return M}function K(l,M,E,f,L,q){let Z=-(l*E+M*f),J=L/q,Y=1-J*J*(1-Z*Z);if(Y<0)return null;let me=J*Z-Math.sqrt(Y);return[J*l+me*E,J*M+me*f]}function ye(l,M){let E=I(l),f=-50,L=0,q=1,Z=0,J=!1,Y=[];for(let me=0;me<6;me++){let ue=null;for(let pe=0;pe<3;pe++){let ze=E[pe],ke=E[(pe+1)%3],Qe=ke[0]-ze[0],Je=ke[1]-ze[1],de=q*Je-Z*Qe;if(Math.abs(de)<1e-9)continue;let st=((ze[0]-f)*Je-(ze[1]-L)*Qe)/de,cn=((ze[0]-f)*Z-(ze[1]-L)*q)/de;if(st>1e-6&&cn>=0&&cn<=1&&(!ue||st<ue.t)){let Pt=Je,Fe=-Qe,Ve=Math.hypot(Pt,Fe);Pt/=Ve,Fe/=Ve;let _t=(ze[0]+ke[0])/2-D.x,lt=(ze[1]+ke[1])/2-D.z;Pt*_t+Fe*lt<0&&(Pt=-Pt,Fe=-Fe),ue={t:st,nx:Pt,nz:Fe,s:cn,k:pe}}}if(!ue)return null;if(f+=q*ue.t,L+=Z*ue.t,Y.push([f,L,ue.s,ue.k]),J){let pe=K(q,Z,-ue.nx,-ue.nz,M,1);if(pe)return{ein:Y[0],aus:[f,L],d:pe};let ze=q*ue.nx+Z*ue.nz;q-=2*ze*ue.nx,Z-=2*ze*ue.nz}else{let pe=K(q,Z,ue.nx,ue.nz,1,M);if(!pe)return null;q=pe[0],Z=pe[1],J=!0}}return null}let fe=0,_e=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=ye(l,te(.5));if(!M)continue;let E=Math.atan2(M.d[1],M.d[0]);E>.2&&E<_e&&M.ein[2]>.3&&M.ein[2]<.7&&(_e=E,fe=l)}let X={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:cr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Se=l=>_((l-X.geburt[0])/(X.geburt[1]-X.geburt[0]),0,1),Ne=X.bruch,Me=X.ideen[1]+8e-4,nt={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(cr.worte){let l=cr.worte;l.funke&&(nt.funke=l.funke),l.fest&&l.fest.length&&(nt.fest=l.fest),l.linie&&l.linie.length===8&&(nt.linie=l.linie),l.versteckt&&l.versteckt.length&&(nt.versteckt=l.versteckt.concat(nt.versteckt.slice(0,l.allgemeineDazu||0)))}let pt=cr.konzept&&cr.konzept.length===7?cr.konzept:null,We=7,Kt=u?.4:.25,sn=ud&&ud.baue?ud:null,Ae=!!sn&&!n.has("ganz"),Ze=.875,xt=sn?sn.weg*100/1400:0,it=1+xt,en=l=>l>Ze?l+xt:l,an=l=>l<=Ze?l:l<=Ze+xt?Ze:l-xt,Vt=l=>xt?_((l-Ze)/xt,0,1):0,Un=l=>/^s3:/.test(l)?Ze+parseFloat(l.slice(3))*xt:en(+l),Ie=-22,ot=[28,45],V=60,$t=sn?sn.laenge:0,qe=V+$t,Ot=-18.5,dt=-4.6,fn=-8.6,Lt=3.6,N=1.1,P=l=>Lt*(1-.93*p(fn,dt,l)),he=Ie+.8,Ce=Ot-.75,Ge=Ce+.3,Ue=2.6,vt=8,bt=1.26,Mt=u?1.4:1.9,Bn=.55,ve=Ge+Ue+2.45,Be=l=>ve+l*bt,ut=8.6,Qt=1,At=.35,zn=1.5,je=9.4,Mn=1,ne=je+(We-1)*Mn,It=l=>ut+(l-3)*Qt,De=l=>zn*(l-3)*(l-3)/9,$e=l=>2*zn*(l-3)/(9*Qt),zt=l=>je+l*Mn,St=Math.ceil(qe/Kt)+1,Sn=Math.ceil((ne+2)/Kt)+1,li=l=>l/(We-1),ni=[];for(let l=0;l<We;l++)ni.push(ye(fe,te(li(l))));let _n=ni[0].ein[0],Xe=[{s:ot[0],b:5.2,h:3.25,u:.05,leit:0,leitText:cr.leit&&cr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:cr.werkNamen&&cr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ot[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:cr.leit&&cr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Xe.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=Q(l.u)});let Xi=Xe[1].unten_s+5,Ar=Xe.slice(),hs=sn?{s:Xi+(sn.zone[0]+sn.zone[1])/2,b:sn.breite,h:sn.zone[1]-sn.zone[0],oben_s:Xi+sn.zone[0],unten_s:Xi+sn.zone[1],leit:sn.leit,leitText:cr.station&&cr.station.leitText||""}:null;hs&&Ar.push(hs);let yi=new Float32Array(We),fs=u?ne+1.05:ne+(pt?2.3:.15);function Lo(l,M,E){let f=Ar[l];return M!==f.leit?0:l===Ar.length-1?1-p(f.unten_s+.6,f.unten_s+3,E):1}let Wa=w(),ca=w(),Or=[0,0,0,0];function Hs(l,M,E){let f=M.d[1]/M.d[0],L=M.aus[1],q=M.aus[0],Z=It(l),J=zt(l),Y=2*(q+(Z-L)/f)-J,me=Math.max(J-Y,.5),ue=_((E-Y)/me,0,1);return E<=Y?(Or[0]=L+f*(E-q),Or[1]=f):E>=J?(Or[0]=Z,Or[1]=0):(Or[0]=L+f*(Y-q)+f*(E-Y-me*ue*ue*ue*(1-.5*ue)),Or[1]=f*(1-ue*ue*(3-2*ue))),Or[2]=ue,Or[3]=De(l)*p(Y,J+1.5,E),Or}function ua(l,M,E,f,L){let q=E[l],Z=p(1.5,6,M),J=(q.aus[0]+q.d[0]*M)*(1-Z)+M*Z,Y=Hs(l,q,J),me=Y[0],ue=Y[1],pe=Y[2],ze=Y[3],ke=l===3?0:ze/De(l);f.set(me,-J,ze),L.set(1,ue,$e(l)*ke+.42*Math.sin(Math.PI*pe)).normalize();let Qe=l<We-1?l+1:l-1;Y=Hs(Qe,E[Qe],J);let Je=Math.max(.012,Math.hypot(Y[0]-me,Y[3]-ze)/Math.sqrt(1+ue*ue)*.52),de=Math.min(Je,At)*(1+(l===Xe[0].leit?.78:.55)*yi[l]*p(je-1.2,je-.2,M)),st=1-p(.8,1.15,Je/At);for(let Fe=0;Fe<Ar.length;Fe++){let Ve=Ar[Fe],_t=Fe===Ar.length-1;if(M<Ve.oben_s-7||!_t&&M>Ve.unten_s+6.4)continue;let lt=p(Ve.oben_s-7,Ve.oben_s-.8,M)*(_t?1:1-p(Ve.unten_s+.8,Ve.unten_s+6.4,M)),be=0,tn=0;for(let Fn=0;Fn<We;Fn++){let Ye=1+1.4*Lo(Fe,Fn,M);be+=Ye,Fn<l&&(tn+=Ye)}let Ct=1+1.4*Lo(Fe,l,M);Wa.set(ut+((tn+Ct/2)/be-.5)*Ve.b,-M,-.06),f.lerp(Wa,lt),ca.set(1,0,0),L.lerp(ca,lt).normalize(),de+=(Ct/be*Ve.b/2*1.02-de)*lt,st=Math.max(st,lt)}let cn=Ar[Ar.length-1].unten_s+.8,Pt=_((M-cn)/(qe-.15-cn),0,1);return Pt>0&&(f.x+=(ut-f.x)*Pt,f.z*=1-Pt,de=Math.max(.012,de*(1-Pt)*(1+1.8*Pt))),[de,st]}let ds=new Float32Array(St*We*4),Vs=new Float32Array(St*We*4),ha=w(),Gs=w(),fa=ni;function Io(l,M){fa=l;for(let E=0;E<We;E++)for(let f=0;f<M;f++){let L=ua(E,f*Kt,l,ha,Gs),q=(E*St+f)*4;ds[q]=ha.x,ds[q+1]=ha.y,ds[q+2]=ha.z,ds[q+3]=L[0],Vs[q]=Gs.x,Vs[q+1]=Gs.y,Vs[q+2]=Gs.z,Vs[q+3]=L[1]}}Io(ni,St);function z(l){let M=new cc(l,St,We,Qr,ws);return M.minFilter=M.magFilter=wr,M.needsUpdate=!0,M}let ce=z(ds),we=z(Vs),O=!1;function F(l,M){let[E,f]=Xe,L=hs,q=1-Math.exp(-M*7),Z=[p(fs,fs+.6,l)*(1-p(E.unten_s+2,E.unten_s+4,l)),p(E.unten_s+5.15,E.unten_s+5.75,l)*(1-p(f.unten_s+2,f.unten_s+4,l))];L&&Z.push(p(f.unten_s+5.15,f.unten_s+5.75,l)*(1-p(L.unten_s+2,L.unten_s+4,l)));let J=!1,Y=new Float32Array(We);Ar.forEach((me,ue)=>{Y[me.leit]=Math.max(Y[me.leit],Z[ue])}),Ar.map(me=>me.leit).filter((me,ue,pe)=>pe.indexOf(me)===ue).forEach(me=>{let ue=yi[me]+(Y[me]-yi[me])*q;Math.abs(Y[me]-ue)<.002&&(ue=Y[me]),ue!==yi[me]&&(yi[me]=ue,J=!0)}),Ke.uLeitA.value=yi[E.leit],Ke.uLeitB.value=yi[f.leit],Ke.uLeitC.value=L&&L.leit!==E.leit&&L.leit!==f.leit?yi[L.leit]:0,(J||!O)&&(O=!0,Io(fa,St),ce.needsUpdate=!0,we.needsUpdate=!0)}let j=new Wf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Pe=window.devicePixelRatio||1,et=Math.min(Pe,u?1.5:2),rt=Math.min(Pe,u?1:1.25),yt=v?(function(){let l=(f,L,q)=>({pr:Math.min(Pe,f),schein:1,menge:L,ms:q});if(u){let f=[1.5,1.25,1].filter(L=>L<=Pe+.01);return f.length||f.push(Pe),f.map(L=>l(L,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let M=Math.min(Pe,2),E=[M];return[1.5,1.25,1].forEach(f=>{f<E[E.length-1]-.01&&E.push(f)}),E.map(f=>l(f,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[et];[1.5,1.25,1].forEach(f=>{f<l[l.length-1]-.01&&f>=rt-.01&&l.push(f)});let M=l.map(f=>({pr:f,schein:1,menge:1})),E=l[l.length-1];return M.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),M})(),Ft=1,Dt=n.has("fest")?Math.max(0,Math.min(yt.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(d)?yt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(d)?yt.findIndex(l=>!l.ms):0,wn=u||v&&!yt[Dt].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!yt[Dt].ms),j.setPixelRatio(yt[Dt].pr),j.setClearColor(0,1);let Bt=new ka,mt=new Sr(45,1,.05,300),Ke={uFront:{value:Ie},uZeit:{value:0},uMaus:{value:new at(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:C},tC:{value:ce},tB:{value:we},uWelle0:{value:new On(0,0,0,-99)},uWelle1:{value:new On(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new On(0,22,0,0)},uStrahlL:{value:new On(0,0,0,0)},uRingL:{value:new On(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},dn=(l,M)=>{let E={};return l.forEach(f=>{E[f]=Ke[f]}),Object.assign(E,M||{})},wt={blending:ks,depthWrite:!1,depthTest:!1,transparent:!0},Dn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Rn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,mi=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,_i=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Ii=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${St}.0; const float NB = ${We}.0; const float DS = ${Kt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Xe[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Xe[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${hs?hs.leit:99}.0))) * uLeitC) * smoothstep(${(je-1.2).toFixed(2)}, ${(je-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(je-1.2).toFixed(2)}, ${(je-.2).toFixed(2)}, s); }`;(function(){let l=We*St*2,M=new Float32Array(l),E=new Float32Array(l),f=new Float32Array(l),L=[];for(let Pt=0,Fe=0;Pt<We;Pt++)for(let Ve=0;Ve<St;Ve++)for(let _t=0;_t<2;_t++,Fe++)M[Fe]=Ve*Kt,E[Fe]=_t?1:-1,f[Fe]=Pt;for(let Pt=0;Pt<We;Pt++)for(let Fe=0;Fe<St-1;Fe++){let Ve=(Pt*St+Fe)*2;L.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}let q=new $n;q.setAttribute("position",new Wt(new Float32Array(l*3),3)),q.setAttribute("aS",new Wt(M,1)),q.setAttribute("aU",new Wt(E,1)),q.setAttribute("aI",new Wt(f,1)),q.setIndex(L);let Z=new An(q,new rn(Object.assign({side:xi,uniforms:dn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Dn+Rn+Ii+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Dn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},wt)));Z.frustumCulled=!1,Z.renderOrder=3,Bt.add(Z),Ke.bandHell=Z.material.uniforms.uHell;let J=u?900:2600,Y=J*2,me=new Float32Array(Y),ue=new Float32Array(Y),pe=new Float32Array(Y),ze=new Float32Array(Y),ke=new Float32Array(Y),Qe=new Float32Array(Y);for(let Pt=0;Pt<J;Pt++){let Fe=Math.floor(H()*We),Ve=H()*qe,_t=(H()*2-1)*.95,lt=1.6+H()*3.4,be=H()*100;for(let tn=0;tn<2;tn++){let Ct=Pt*2+tn;me[Ct]=Fe,ue[Ct]=Ve,pe[Ct]=_t,ze[Ct]=lt,ke[Ct]=be,Qe[Ct]=tn}}let Je=new $n;Je.setAttribute("position",new Wt(new Float32Array(Y*3),3)),[["aI",me],["aS0",ue],["aU",pe],["aV",ze],["aK",ke],["aEnde",Qe]].forEach(Pt=>Je.setAttribute(Pt[0],new Wt(Pt[1],1)));let de=Pt=>new rn(Object.assign({uniforms:dn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Dn+Rn+Ii+mi+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${qe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Pt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Pt?_i+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},wt)),st=new Oa(Je,de(!1)),cn=new _o(Je,de(!0));st.frustumCulled=cn.frustumCulled=!1,st.renderOrder=cn.renderOrder=4,Bt.add(st,cn),Ke.flussGroesse=cn.material.uniforms.uGroesse})();let fr=(function(){let l=u?240:420,M=l*2,E=new Float32Array(M),f=new Float32Array(M),L=[],q=Ge-.3,Z=_n+.02;for(let ue=0;ue<l;ue++)for(let pe=0;pe<2;pe++)E[ue*2+pe]=q+(Z-q)*ue/(l-1),f[ue*2+pe]=pe?1:-1;for(let ue=0;ue<l-1;ue++){let pe=ue*2;L.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let J=new $n;J.setAttribute("position",new Wt(new Float32Array(M*3),3)),J.setAttribute("aS",new Wt(E,1)),J.setAttribute("aSeite",new Wt(f,1)),J.setIndex(L);let Y=[];for(let ue=0;ue<vt;ue++)Y.push(new On(99,0,99,0));let me=new An(J,new rn(Object.assign({side:xi,uniforms:dn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:Y}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Dn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${vt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${vt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Ge-.06).toFixed(3)}, ${(Ge+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},wt)));return me.frustumCulled=!1,me.renderOrder=6,me.visible=!1,Bt.add(me),me})(),Vn=.46,En=w(1,0,0),zi=w(0,Math.sin(Vn),-Math.cos(Vn)),Zi=w(0,Math.cos(Vn),Math.sin(Vn)),Ti=u?.7:1.02,da=.085,Ri=new An(new vi(2*Ti+1.8,2*Ti+1.8),new rn(Object.assign({side:xi,uniforms:{uZeit:Ke.uZeit,uR:{value:Ti},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ti+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Dn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},wt)));Ri.rotation.x=-Math.PI/2+Vn,Ri.renderOrder=5,Ri.frustumCulled=!1,Ri.visible=!1,Bt.add(Ri);let ps=new An(new vi(1,1),new rn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},wt)));ps.renderOrder=11,ps.frustumCulled=!1,ps.visible=!1,Bt.add(ps);let ms=new An(new vi(16,16),new rn(Object.assign({side:xi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},wt)));ms.rotation.x=-Math.PI/2+Vn,ms.renderOrder=8,ms.frustumCulled=!1,ms.visible=!1,Bt.add(ms);let pa=nt.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[w(),w(),w(),w()],z:new On,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),zc=(function(){let l=u?56:90,M=vt*l*2,E=new Float32Array(M),f=new Float32Array(M),L=new Float32Array(M),q=[];for(let me=0,ue=0;me<vt;me++)for(let pe=0;pe<l;pe++)for(let ze=0;ze<2;ze++,ue++)E[ue]=me,f[ue]=pe/(l-1),L[ue]=ze?1:-1;for(let me=0;me<vt;me++)for(let ue=0;ue<l-1;ue++){let pe=(me*l+ue)*2;q.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let Z=new $n;Z.setAttribute("position",new Wt(new Float32Array(M*3),3)),Z.setAttribute("aJ",new Wt(E,1)),Z.setAttribute("aT",new Wt(f,1)),Z.setAttribute("aSeite",new Wt(L,1)),Z.setIndex(q);let J=me=>pa.map(ue=>ue.p[me]),Y=new An(Z,new rn(Object.assign({side:xi,uniforms:dn(["uFront","uZeit"],{uP0:{value:J(0)},uP1:{value:J(1)},uP2:{value:J(2)},uP3:{value:J(3)},uZ:{value:pa.map(me=>me.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${vt}]; uniform vec3 uP1[${vt}]; uniform vec3 uP2[${vt}]; uniform vec3 uP3[${vt}]; uniform vec4 uZ[${vt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Dn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},wt)));return Y.frustumCulled=!1,Y.renderOrder=6,Y.visible=!1,Bt.add(Y),Y})();function zo(l,M,E){let f=1-M,[L,q,Z,J]=l.p;return E.set(f*f*f*L.x+3*f*f*M*q.x+3*f*M*M*Z.x+M*M*M*J.x,f*f*f*L.y+3*f*f*M*q.y+3*f*M*M*Z.y+M*M*M*J.y,f*f*f*L.z+3*f*f*M*q.z+3*f*M*M*Z.z+M*M*M*J.z)}function s0(l){pa.forEach(function(M,E){let f=Be(E),L=(l?.98:1.5)+(l?.1:.2)*(E*7%3)/2,q=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(l?.45:1),Z=(l?1.75:2.05)+.14*(E*5%3),[J,Y,me,ue]=M.p;if(ue.set(0,-(f-Bn),0),J.set(M.seite*L,ue.y+Z,q),Y.set(J.x*.42,J.y-.22,J.z*.42),me.copy(ue),me.y+=.95,a){let pe=new oe,ze=0,ke=1;for(let de=0;de<22;de++){let st=(ze+ke)/2;zo(M,st,pe),Math.hypot(pe.x,pe.z)>.09?ze=st:ke=st}zo(M,ke,pe),M.pT=(M.pT||new oe).copy(pe);let Qe=0,Je=1;for(let de=0;de<22;de++){let st=(Qe+Je)/2;st*st*(3-2*st)*.55+st*.45<ke?Qe=st:Je=st}M.vor=(1-Je)*Mt}})}let es=pd();es.visible=!1;let Sl=u?8:16,dr=14,ma=(function(){let l=Sl*(dr+1)*2,M=new Float32Array(l*3),E=new Float32Array(l*3),f=new Float32Array(l),L=new Float32Array(l),q=new Float32Array(l),Z=new Float32Array(l),J=[];for(let pe=0;pe<Sl;pe++)for(let ze=0;ze<=dr;ze++)for(let ke=0;ke<2;ke++){let Qe=(pe*(dr+1)+ze)*2+ke;f[Qe]=ke?1:-1,L[Qe]=ze/dr}for(let pe=0;pe<Sl;pe++)for(let ze=0;ze<dr;ze++){let ke=(pe*(dr+1)+ze)*2;J.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}let Y=new $n;Y.setAttribute("position",new Wt(M,3).setUsage(Es)),Y.setAttribute("aTan",new Wt(E,3).setUsage(Es)),Y.setAttribute("aSeite",new Wt(f,1)),Y.setAttribute("aK",new Wt(L,1)),Y.setAttribute("aA",new Wt(q,1).setUsage(Es)),Y.setAttribute("aB",new Wt(Z,1).setUsage(Es)),Y.setIndex(J);let me=new An(Y,new rn(Object.assign({side:xi,uniforms:dn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},wt)));me.frustumCulled=!1,me.renderOrder=7,me.visible=!1,Bt.add(me);let ue=[];for(let pe=Sl-1;pe>=0;pe--)ue.push(pe);return{m:me,g:Y,pos:M,tan:E,aa:q,bb:Z,frei:ue}})();function Fc(){return ma.frei.length?ma.frei.pop():-1}function u1(l){l.schweif>=0&&(ma.frei.push(l.schweif),l.schweif=-1)}let a0=[-1,-.9,1.5,1.6],er=u?88:156,Nt=[],gs=new $n,h1=new Float32Array(er*6),hd=new Float32Array(er*2),o0=new Float32Array(er*2),f1=new Float32Array(er*2),fd=new Float32Array(er*2);(function(){let l=nt.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],f=0,L=0;for(let Z=0;Z<er;Z++){let J=(Z+H()*.8)/er,Y=!1,me=J<.55?.26+.58*J/.55:.84+.145*(J-.55)/.45,ue,pe,ze;if(Y)ue=M[Z][0],pe=M[Z][1],ze=M[Z][2];else{let tn=H()*A,Ct=(.55+.45*H())*(.85+.75*me);ue=Math.cos(tn)*Ct*(u?1:1.3),pe=Math.sin(tn)*Ct*(u?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),ze=U()*1}let ke=me-.25*H()*H(),Qe=H()*A,Je=Math.acos(H()*2-1),de=(u?1.3:1.75)+Math.pow(H(),.8)*(u?1.25:2.15),st=w(Math.sin(Je)*Math.cos(Qe)*de*(u?.85:1.25),Math.cos(Je)*de,Math.sin(Je)*Math.sin(Qe)*de);st.y<0?st.y*=.4:u&&(st.y*=1.4);let cn="",Pt=me>.84?.1+.04*H():.14+.04*H(),Fe=H()*100,Ve=H(),_t=Math.pow(H(),2.6),lt=.62+.45*Ve+1*_t,be=.42+1.9*_t;Nt.push({g:me,auf:Math.max(0,me-ke),reise:Pt,ab:w(ue,pe,ze),heim:w(),weit:st,k:Fe,gr:lt,hell:be,text:cn,versteckt:!Y,sicht:0,ort:w(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),f1[Z*2+1]=1}Nt.forEach(function(Z){let J=Z.k*.6180339%1;Z.geb=_(Math.min(.74*J,.06+1.5*(Z.g-Z.reise)-.1),0,.74)}),gs.setAttribute("position",new Wt(h1,3).setUsage(Es)),gs.setAttribute("aA",new Wt(hd,1).setUsage(Es)),gs.setAttribute("aG",new Wt(o0,1)),gs.setAttribute("aEnde",new Wt(f1,1)),gs.setAttribute("aS",new Wt(fd,1).setUsage(Es));for(let Z=0;Z<er;Z++)o0[Z*2]=o0[Z*2+1]=Nt[Z].gr;let q=new Float32Array(er*2);for(let Z=0;Z<er;Z++)q[Z*2]=q[Z*2+1]=Nt[Z].k;gs.setAttribute("aK",new Wt(q,1))})();let dd=(function(){let l=f=>new rn(Object.assign({uniforms:dn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Dn+Rn+mi+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?_i+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},wt)),M=new _o(gs,l(!0)),E=new Oa(gs,l(!1));return M.frustumCulled=E.frustumCulled=!1,M.renderOrder=E.renderOrder=7,Bt.add(M,E),Ke.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:E}})(),wl=(function(){let l=u?3200:8200,M=new Float32Array(l*3),E=new Float32Array(l),f=new Float32Array(l),L=new Float32Array(l);for(let ue=0;ue<l;ue++){let pe=Ie-12+H()*(qe-Ie+26),ze=pe<3,ke=(ze?5.2:5)+Math.pow(H(),.65)*17,Qe=H()*A;ze&&Math.sin(Qe)*ke>1.2&&(Qe=-Qe),M.set([Math.cos(Qe)*ke+ut*p(1,9,pe),-pe,Math.sin(Qe)*ke],ue*3),E[ue]=H()*100,f[ue]=(.2+H()*.42)*(1+1.6*p(0,qe,pe)),L[ue]=pe<0?0:p(0,20,pe)*(H()<.55?1:0)}let q=new $n;q.setAttribute("position",new Wt(M,3)),q.setAttribute("aK",new Wt(E,1)),q.setAttribute("aH",new Wt(f,1)),q.setAttribute("aF",new Wt(L,1));let Z={value:1},J=()=>{let ue=new _o(q,new rn(Object.assign({uniforms:dn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Z,uDa:{value:1}}),vertexShader:Dn+Rn+mi+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:_i+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},wt)));return ue.frustumCulled=!1,ue.renderOrder=1,Bt.add(ue),ue},Y=J(),me=J();return me.visible=!1,Ke.leereGroesse=Z,{a:Y,b:me}})(),Dc=(function(){let l=u?1300:3400,M=u?8:20,E=u?260:620,f=l+M+E,L=new Float32Array(f*3),q=new Float32Array(f),Z=new Float32Array(f),J=new Float32Array(f);for(let ke=0;ke<l;ke++){let Qe=H()<.2,Je=Qe?Ie-5+H()*(Ge+5-Ie+5):Ie-3+H()*(_n+.5-Ie+3),de=Qe?3.8+H()*5.4:.3+3.3*H(),st=H()*A,cn=Math.cos(st)*de,Pt=Math.sin(st)*de;Pt>.8&&Math.abs(cn)<2.4&&(Pt=-Pt),L.set([cn,-Je,Pt],ke*3),q[ke]=H()*100,Z[ke]=.35+.9*Math.pow(H(),2.2)}{let ke=(Je,de)=>{let st=Math.sin(Je*12.9898+de*78.233)*43758.5453;return st-Math.floor(st)},Qe=(he+Ce)/2;for(let Je=0;Je<M;Je++){let de=l+Je,st=ke(Je,1)*2-1,cn=ke(Je,2)*A,Pt=Math.sqrt(1-st*st),Fe=4.3+1.2*ke(Je,3),Ve=Pt*Math.cos(cn),_t=Pt*Math.sin(cn)*.8,lt=st;lt>.55&&(lt=-lt),L.set([Ve*Fe,-Qe+_t*Fe,lt*Fe],de*3),q[de]=ke(Je,4)*100,Z[de]=4+3*ke(Je,5)}for(let Je=0;Je<E;Je++){let de=l+M+Je,st=ke(Je,6)*A,cn=(ke(Je,7)<.7?.17:.5)*Math.sqrt(ke(Je,8)),Pt=Ge+.2+ke(Je,9)*(_n+.1-Ge-.2);L.set([Math.cos(st)*cn,-Pt,Math.sin(st)*cn],de*3),q[de]=ke(Je,10)*100,Z[de]=1,J[de]=1}}let Y=new $n;Y.setAttribute("position",new Wt(L,3)),Y.setAttribute("aK",new Wt(q,1)),Y.setAttribute("aH",new Wt(Z,1)),Y.setAttribute("aT",new Wt(J,1));let me={value:1},ue=()=>{let ke=new _o(Y,new rn(Object.assign({uniforms:dn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:me,uHell:{value:1}}),vertexShader:Dn+Rn+mi+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Vn).toFixed(4)}, ${Math.sin(Vn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:_i+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},wt)));return ke.frustumCulled=!1,ke.renderOrder=2,Bt.add(ke),ke},pe=ue(),ze=ue();return ze.visible=!1,Ke.staubGroesse=me,{a:pe,b:ze}})(),vs=new An(new dc(150,40,20),new rn({side:Gi,depthWrite:!1,depthTest:!1,blending:ks,transparent:!0,uniforms:dn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Dn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(vs.renderOrder=0,vs.frustumCulled=!1,Bt.add(vs),v&&x.indexOf("nebelbild")<0)try{let l=new lc(u?256:512,{type:Wi,generateMipmaps:!1,minFilter:Bi,magFilter:Bi}),M=new ka,E=vs.material;M.add(vs),new oc(1,400,l).update(j,M),Bt.add(vs),vs.material=new rn({side:Gi,depthWrite:!1,depthTest:!1,blending:ks,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:Ke.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{vs.parent!==Bt&&Bt.add(vs)}function pd(){let l=new An(new vi(1,1),new rn(Object.assign({uniforms:{uZeit:Ke.uZeit,uSp:Ke.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new at(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Dn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},wt)));return l.frustumCulled=!1,l.renderOrder=9,Bt.add(l),l}function md(l,M,E,f,L){let q=l.material.uniforms,Z=2*(f*3.2+36);q.uKern.value=E,q.uHof.value=f,q.uPx.value=Z,l.position.copy(M),l.scale.setScalar(Z*L)}let El=pd(),l0=pd(),d1=w(ut,-qe,0),qa=1,Tl=new Br;Tl.position.set(D.z,-D.x,0);let Al=I(fe).map(l=>new at(l[1]-D.z,-(l[0]-D.x))),p1=(function(){let l=new rl(Al),M=new fc(l,{depth:2*qa-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-qa+.07),M.computeVertexNormals(),M})(),m1=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,gd=new Li(4,4,{type:Wi,depthBuffer:!1}),Fo=new rn({transparent:!0,depthWrite:!1,depthTest:!1,side:_s,uniforms:{tHinter:{value:gd.texture},uAufl:{value:new at(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new oe},uZeit:Ke.uZeit,uSp:Ke.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Dn+m1+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),g1=new rn(Object.assign({side:Gi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:m1+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},wt)),Uc=new An(p1,Fo),vd=new An(p1,g1);Uc.renderOrder=12,vd.renderOrder=8;let Bc=(function(){let l=[],M=[],E=[];for(let J=0;J<3;J++){let Y=Al[J],me=Al[(J+1)%3];E.push([Y.x,Y.y,qa,me.x,me.y,qa])}for(let J=0;J<3;J++){let Y=Al[J];E.push([Y.x,Y.y,qa,Y.x,Y.y,-qa])}for(let J=0;J<3;J++){let Y=Al[J],me=Al[(J+1)%3];E.push([Y.x,Y.y,-qa,me.x,me.y,-qa])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((J,Y)=>{let me=Y<3?f[Y]:Y<6?.54:[.7,.8,.9][Y-6],ue=Y<3?L[Y]:Y<6?.7:[.8,.9,1][Y-6];l.push(...J),M.push(me,ue)});let q=new $n;q.setAttribute("position",new ui(l,3)),q.setAttribute("aL",new ui(M,1));let Z=new Oa(q,new rn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},wt)));return Z.renderOrder=13,Z})();Tl.add(vd,Uc,Bc),Bt.add(Tl);let Rl=new $n,xd=new Float32Array((We+1)*2*3),yd=new Float32Array((We+1)*2*3),_d=new Float32Array((We+1)*2),c0=new Ln;{let l=[];for(let M=0;M<We;M++){let E=M*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}Rl.setIndex(l);for(let M=0;M<=We;M++)Q((M-.5)/(We-1),c0).lerp($,.35),yd.set([1,.97,.92],M*6),yd.set([c0.r,c0.g,c0.b],M*6+3),_d[M*2]=0,_d[M*2+1]=1}Rl.setAttribute("position",new Wt(xd,3).setUsage(Es)),Rl.setAttribute("color",new Wt(yd,3)),Rl.setAttribute("aD",new Wt(_d,1));let Nc=new An(Rl,new rn(Object.assign({side:xi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Ke.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},wt)));Nc.frustumCulled=!1,Nc.renderOrder=10,Bt.add(Nc);function v1(l){for(let E=0;E<=We;E++){let f=l[Math.min(E,We-1)],L=l[Math.max(E-1,0)],q=(E/We-.5)*2*.07;xd.set([f.ein[1]+q,-f.ein[0],0],E*6);let Z=(f.aus[1]+L.aus[1])/2,J=-(f.aus[0]+L.aus[0])/2,Y=E===0?f.aus[1]-(l[1].aus[1]-f.aus[1])*.5:E===We?L.aus[1]+(L.aus[1]-l[We-2].aus[1])*.5:Z,me=E===0?-f.aus[0]+(l[1].aus[0]-f.aus[0])*.5:E===We?-L.aus[0]-(L.aus[0]-l[We-2].aus[0])*.5:J;xd.set([Y,me,0],E*6+3)}Rl.attributes.position.needsUpdate=!0}v1(ni),Fo.uniforms.uEin.value.set(ni[0].ein[1],-ni[0].ein[0],0);let Xa=w((ni[0].aus[1]+ni[We-1].aus[1])/2,-(ni[0].aus[0]+ni[We-1].aus[0])/2,0),ga=new An(new vi(15,15),new rn(Object.assign({uniforms:{uZeit:Ke.uZeit,uSp:Ke.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Dn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},wt)));ga.position.copy(Xa),ga.frustumCulled=!1,ga.renderOrder=14,Bt.add(ga);let Ws=new An(new vi(56,56),new rn(Object.assign({side:xi,uniforms:{uSp:Ke.uSp,uZeit:Ke.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Dn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},wt)));Ws.position.copy(Xa),Ws.frustumCulled=!1,Ws.renderOrder=14,Bt.add(Ws);let x1=[Uc,ga,Ws];function rx(l){let M=[];for(let E=0;E<We;E++)M.push(ye(l,te(li(E)))||ni[E]);Io(M,Sn),ce.needsUpdate=!0,we.needsUpdate=!0,v1(M)}let sx=new Ou,u0=null;function ax(){return u0||(u0=new Promise(function(l){try{let M=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(M),f=E?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&f<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let q=document.createElement("canvas");q.width=1,q.height=2;let Z=q.getContext("2d");Z.drawImage(L,0,0);let J=Z.getImageData(0,0,1,1).data;l(J[2]>200&&J[0]<50)},function(){l(!1)})}catch{l(!1)}}),u0)}function h0(l,M){let E=new Oi;E.colorSpace=wi,E.anisotropy=4;let f=function(){let Z=function(){try{j.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(Z,{timeout:1500}):setTimeout(Z,60)},L=function(){sx.load(l,function(Z){E.image=Z.image,E.flipY=!0,E.needsUpdate=!0,f()})},q=function(){ax().then(function(Z){if(!Z){L();return}fetch(l).then(function(J){if(!J.ok)throw new Error(J.status);return J.blob()}).then(function(J){return createImageBitmap(J,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(J){E.image=J,E.flipY=!1,E.needsUpdate=!0,f()}).catch(L)})};return M>0?setTimeout(q,M):q(),E}let Cl=new cc(new Uint8Array([6,7,10,255]),1,1);Cl.needsUpdate=!0,Xe.forEach(function(l){let M=new Br;M.position.set(ut,-l.s,0),Bt.add(M);let E=new An(new vi(l.b,l.h),new rn({transparent:!0,depthWrite:!1,depthTest:!1,blending:ta,blendSrc:na,blendDst:bs,uniforms:{uBild:{value:Cl},uBild2:{value:Cl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Ke.uZeit,uSp:Ke.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Dn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let f=new An(new vi(l.b+5,l.h+5),new rn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new at(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Ke.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},wt)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,E);let L=new An(Ws.geometry,Ws.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),l.ring=L,l.moment=-99,l.gruppe=M,l.flaeche=E.material.uniforms,l.schein=f.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let bd=["hero",1,2,4,5].map(l=>"bilder/ref-eh-"+l+".webp"),Za=[],f0=0,d0=0,ox=Ae?Cl:h0(bd[0]);Xe[0].flaeche.uBild.value=ox;let lx=Ae?Cl:h0("bilder/ref-golf-film.webp");Xe[1].flaeche.uBild.value=lx;let Rr=null,kc=null;function cx(){Rr||(Rr=document.createElement("video"),Rr.muted=!0,Rr.loop=!0,Rr.playsInline=!0,Rr.setAttribute("playsinline",""),Rr.preload="auto",Rr.src="bilder/ref-golf-film.mp4",Rr.addEventListener("playing",function(){kc||(kc=new Au(Rr),kc.colorSpace=wi,Xe[1].flaeche.uBild2.value=kc)}))}let Cr,tr,Do;if(v){j.toneMapping=Os;let l=new sa,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(de,st)=>new rn({uniforms:de,vertexShader:M,fragmentShader:st,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=de=>new Li(4,4,{type:Wi,depthBuffer:de,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),L=f(!0);L.samples=yt[Dt].ms||0;let q=7,Z=[.33,.8,.56,.32,.35,.11,.21],J=1.04,Y=[],me=[],ue=yt[Dt].ms?0:1;for(let de=0;de<q;de++)Y.push(f(!1)),de<q-1&&me.push(f(!1));let pe=E({tBild:{value:L.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new at}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),ze=E({tBild:{value:null},uT:{value:new at}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),ke=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new at},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Qe=E({tBild:{value:L.texture},tSchein:{value:me[ue].texture},uTS:{value:new at(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);tr={strength:.5},Do={uniforms:Qe.uniforms};let Je=1;Cr={setPixelRatio(de){Je=de},glaettung(de){L.samples!==de&&(L.samples=de,L.dispose()),ue=de?0:1},setSize(de,st){let cn=Math.max(2,Math.round(de*Je)),Pt=Math.max(2,Math.round(st*Je));L.setSize(cn,Pt),pe.uniforms.uT.value.set(1/cn,1/Pt),Cr.w=cn,Cr.h=Pt;for(let Fe=0;Fe<q;Fe++){let Ve=Math.max(2,Math.round(cn*Ft/(2<<Fe))),_t=Math.max(2,Math.round(Pt*Ft/(2<<Fe)));Y[Fe].setSize(Ve,_t),me[Fe]&&me[Fe].setSize(Ve,_t)}},render(){if(j.setRenderTarget(L),j.render(Bt,mt),x.indexOf("schein")<0){l.material=pe,pe.uniforms.uT.value.set(ue/Cr.w,ue/Cr.h),j.setRenderTarget(Y[ue]),l.render(j),l.material=ze;for(let de=ue+1;de<q;de++)ze.uniforms.tBild.value=Y[de-1].texture,ze.uniforms.uT.value.set(1/Y[de-1].width,1/Y[de-1].height),j.setRenderTarget(Y[de]),l.render(j);l.material=ke;for(let de=q-2;de>=ue;de--){let st=de===q-2?Y[q-1]:me[de+1],cn=ke.uniforms;cn.tKlein.value=st.texture,cn.tEbene.value=Y[de].texture,cn.uT.value.set(.5/st.width,.5/st.height),cn.uGew.value=ue&&de===1?J:Z[de],cn.uGewKlein.value=de===q-2?Z[q-1]:1,j.setRenderTarget(me[de]),l.render(j)}Qe.uniforms.uStaerke.value=tr.strength,Qe.uniforms.tSchein.value=me[ue].texture,Qe.uniforms.uTS.value.set(1/me[ue].width,1/me[ue].height)}else Qe.uniforms.uStaerke.value=0;l.material=Qe,j.setRenderTarget(null),l.render(j)}}}else{let l=new Li(4,4,{type:Wi,samples:u?0:4});Cr=new $f(j,l),Cr.addPass(new Yf(Bt,mt)),tr=new Ec(new at(256,256),.5,.6,.78),Cr.addPass(tr),(function(){let M=[1.36,2.45,3.53,4.6,5.7];tr.separableBlurMaterials.forEach(E=>E.dispose()),tr.separableBlurMaterials=M.map(function(E){let f=Math.ceil(E*3)+1,L=tr.getSeperableBlurMaterial(f),q=[];for(let Z=0;Z<f;Z++)q.push(Math.exp(-.5*Z*Z/(E*E)));return L.uniforms.gaussianCoefficients.value=q,L}),tr.threshold=.6,tr.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=tr.compositeMaterial;tr.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new at(1,1))};let E=(q,Z)=>`bik(blurTexture${q}, vUv, uTexel[${Z}])`,f=q=>`texture2D(blurTexture${q}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${f(1)} + bloomFactors[1] * ${u?f(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,M.needsUpdate=!0;let L=tr.setSize.bind(tr);tr.setSize=function(q,Z){L(Math.max(8,Math.round(q*Ft)),Math.max(8,Math.round(Z*Ft))),tr.renderTargetsVertical.forEach((J,Y)=>{M.uniforms.uTexel.value[Y].set(1/J.width,1/J.height)})}})(),j.toneMapping=gc,j.toneMappingExposure=1,Cr.addPass(new Kf),Do=new wc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Cr.addPass(Do),x.indexOf("schein")>=0&&(tr.enabled=!1),x.indexOf("korn")>=0&&(Do.enabled=!1)}function ux(l){let M=l==="p",E=M?4:8,f=null,L,q,Z,J,Y,me,ue,pe,ze,ke,Qe,Je=[],de=!1,st=!1,cn=!1,Pt=0,Fe=0;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ve=M?.8:.5,_t=()=>de||cn?0:Ve*(1-.8*Pt)*(1-.85*Fe),lt=Te=>440*Math.pow(2,(Te-69)/12),be=0,tn=0,Ct=0,Fn=0,Ye=0,vn=0,pn=0,Kn=0,xn=0;function mn(Te,ge){let xe=Math.floor(f.sampleRate*Te),ct=f.createBuffer(2,xe,f.sampleRate);for(let Xt=0;Xt<2;Xt++){let Gt=ct.getChannelData(Xt);for(let ln=0;ln<xe;ln++)Gt[ln]=(Math.random()*2-1)*(ge?Math.pow(1-ln/xe,ge):1)}return ct}let ci={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},bi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Ir=["F","C","Dm","Bb"],zr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},fi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Gr=60/76/4,rr=0,un=0,Wr="Dm",is=!0,Sa=0,Ps=0,Ls=0,Ai=[],wa=[38,45,50,52,57,62,64,69],Zt=[38,45,50,54,57,62,64,69],Ci=[38,45,50,54,57,62,66,69],Et=[33,45,52,57,61,64,69,73],gi=[Ci,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Et],qt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Re=0,ht=0,di=0,ii=2.5,k=-1,Oe=0,tt=0,Nn=0,gn=0,ki=0,Jt=0,Cn=M?ci.Dm.pad:wa;function Mi(){let Te=window.AudioContext||window.webkitAudioContext;if(!Te)return!1;f=(function(){try{return new Te(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Te}})(),L=f.createGain(),L.gain.value=0;let ge=f.createDynamicsCompressor();ge.threshold.value=-16,ge.ratio.value=4,ge.attack.value=.01,ge.release.value=.3,Z=f.createAnalyser(),Z.fftSize=1024,L.connect(ge),ge.connect(Z),Z.connect(f.destination),q=f.createConvolver(),q.buffer=mn(4.2,2.4);let xe=f.createGain();xe.gain.value=.55,q.connect(xe),xe.connect(L),Y=f.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=220,Y.Q.value=.4,Y.connect(L),Y.connect(q),J=f.createGain(),J.gain.value=1,J.connect(Y),me=f.createOscillator(),me.frequency.value=5,ue=f.createGain(),ue.gain.value=0,me.connect(ue),ue.connect(J.gain),me.start();for(let Gt=0;Gt<E;Gt++){let ln=f.createGain();ln.gain.value=0,ln.connect(J);let Tn=[-6,7].map(function(Gn){let Ui=f.createOscillator();return Ui.type="sawtooth",Ui.frequency.value=lt(Cn[Gt]),Ui.detune.value=Gn+(Gt-E/2)*1.3,Ui.connect(ln),Ui.start(),Ui}),jt=f.createOscillator(),le=f.createGain();jt.frequency.value=.05+Gt*.021,le.gain.value=.008,jt.connect(le),le.connect(ln.gain),jt.start(),Je.push({g:ln,os:Tn})}Qe=mn(2,0);let ct=f.createBufferSource();ct.buffer=Qe,ct.loop=!0,ze=f.createBiquadFilter(),ze.type="bandpass",ze.frequency.value=500,ze.Q.value=.7,pe=f.createGain(),pe.gain.value=0,ct.connect(ze),ze.connect(pe),pe.connect(L),pe.connect(q);let Xt=f.createBiquadFilter();return Xt.type="highpass",Xt.frequency.value=4200,ke=f.createGain(),ke.gain.value=0,ct.connect(Xt),Xt.connect(ke),ke.connect(L),ke.connect(q),ct.start(),!0}function yn(Te,ge,xe){Cn=Te,Je.forEach((ct,Xt)=>ct.os.forEach(Gt=>Gt.frequency.setTargetAtTime(lt(Te[Xt]),xe,ge)))}function Ee(Te,ge,xe){Je.forEach((ct,Xt)=>ct.g.gain.setTargetAtTime(Te[Xt]||0,xe,ge))}function Le(Te,ge,xe,ct,Xt,Gt,ln){if(!st||de||!(ge>0))return;let Tn=Math.max(f.currentTime,xe||0),jt=lt(Te),le=ct||1.6,Gn=Xt||.006,Ui=f.createGain();Ui.gain.setValueAtTime(1e-4,Tn),Ui.gain.exponentialRampToValueAtTime(ge,Tn+Gn),Ui.gain.exponentialRampToValueAtTime(1e-4,Tn+Gn+le);let rs=f.createBiquadFilter();rs.type="lowpass",rs.frequency.value=Math.min(9e3,jt*(Gt||4)),rs.Q.value=.3,rs.connect(Ui);let io=f.createOscillator();io.type=ln||"triangle",io.frequency.value=jt,io.connect(rs);let Qs=f.createOscillator(),Fr=f.createGain();Qs.type="sine",Qs.frequency.value=jt*2,Fr.gain.value=.16,Qs.connect(Fr),Fr.connect(rs);let ti=Ui;if(f.createStereoPanner){let ie=f.createStereoPanner();ie.pan.value=Math.random()-.5,Ui.connect(ie),ti=ie}let Go=f.createGain();Go.gain.value=.55,ti.connect(Go),Go.connect(L),ti.connect(q),io.start(Tn),Qs.start(Tn),io.stop(Tn+Gn+le+.1),Qs.stop(Tn+Gn+le+.1)}function ft(Te,ge,xe,ct){if(!st||de||!(ge>0))return;let Xt=Math.max(f.currentTime,xe||0),Gt=f.createOscillator(),ln=f.createGain();Gt.type="sine",Gt.frequency.value=lt(Te),ln.gain.setValueAtTime(1e-4,Xt),ln.gain.exponentialRampToValueAtTime(ge,Xt+.012),ln.gain.exponentialRampToValueAtTime(1e-4,Xt+ct),Gt.connect(ln),ln.connect(L),Gt.start(Xt),Gt.stop(Xt+ct+.1)}function bn(Te,ge,xe,ct,Xt,Gt,ln){if(!st||de||!(Te>0))return;let Tn=Math.max(f.currentTime,ge||0),jt=ln||.01,le=f.createBufferSource(),Gn=f.createBiquadFilter(),Ui=f.createGain();le.buffer=Qe,le.loop=!0,Gn.type=ct,Gn.frequency.value=Xt,Gn.Q.value=Gt||.7,Ui.gain.setValueAtTime(1e-4,Tn),Ui.gain.exponentialRampToValueAtTime(Te,Tn+jt),Ui.gain.exponentialRampToValueAtTime(1e-4,Tn+jt+xe),le.connect(Gn),Gn.connect(Ui),Ui.connect(L),Ui.connect(q),le.start(Tn),le.stop(Tn+jt+xe+.1)}function ri(){if(de||!f&&!Mi())return!1;if(f.state==="suspended"&&f.resume(),!st){st=!0,L.gain.setTargetAtTime(_t(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function on(){return be<=1?"Dm":be===2?"As":be===3?bi[Ct]:be===4?"Cs":Ir[Math.floor(Math.max(0,Ls-1)/2)%4]}function Ea(Te){let ge=un%16;ge===0&&be===5&&Ls++;let xe=on();(xe!==Wr||is)&&(Wr=xe,is=!1,yn(ci[Wr].pad,.012,Te));let ct=ci[Wr],Xt=1-vn;if(Ai.length){let Gt=Ai.shift();Le(Gt[0],Gt[1],Te,Gt[2]),Gt[3]&&Le(Gt[3],Gt[1]*.5,Te+Gr,Gt[2])}else if(Sa>0&&be<=2){Sa--;let Gt=_(Math.floor(tn*fi.length)+[0,1,0,2][Ps++%4]-1,0,fi.length-1);Le(fi[Gt],.05+.04*tn,Te,1.1)}if(be===0)ge%8===0&&Math.random()<.5&&Le(ct.toene[Math.floor(Math.random()*4)],.04,Te,2.6);else if(be===1)ge%8===0&&!Sa&&Math.random()<.5&&Le(ct.toene[Math.floor(Math.random()*3)]-12,.04,Te,2.4);else if(be===2)ge%4===0&&Le(ge%8?69:57,.03+.05*Ye,Te,.9),ge%8===0&&ft(33,.08+.1*Ye,Te,.8);else if(be===3||be===4){(ge===0||ge===8)&&ft(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.12+.012*Ct,Te,1.4);let Gt=be===4&&Fn>.5&&pn>.2;if(pn>.06?Gt||ge%2===0:ge%4===0&&Math.random()<.6){let ln=Ps++;Le(ct.toene[[0,1,2,3,2,1][ln%6]]+(be===4&&ln%12>5?12:0),(.028+.03*pn)*(1+.5*Fn),Te,1)}be===4&&ge%4===0&&ft(36,.05+.12*Fn,Te,.5)}else{(ge===0||ge===8||ge===14)&&ft(ct.pad[0]+12,(ge===14?.1:.16)*(.4+.6*Xt),Te,1.3),(ge===0||ge===8)&&pn>.05&&ft(31,.16*Math.min(1,pn*2)*Xt,Te,.22);let Gt=Ps++;if((pn>.06?ge%2===0:ge%4===0)&&Le(ct.toene[[0,2,1,3,2,1,3,2][Gt%8]]+(Gt%16>7?12:0),(.022+.03*pn)*(.3+.7*Xt),Te,1.1),ge===0||ge===8){let ln=zr[Wr];ln&&Le(ln[Math.max(0,Ls-1)%2*2+(ge?1:0)],.05*(.5+.5*Xt),Te,2.6,.03,3)}}un++}function Ta(Te,ge){if(Kn+=Te,Kn>.15){Kn=0;let xe=be===0?240:be===1?240+420*tn:be===2?700+500*Ye:be===3?900+150*Ct:be===4?2100+1500*Fn:500+2900*(1-.75*vn),ct=be<=1?.6+.3*tn:be===2?.95:be===3?.8+.04*Ct:be===4?1.1+.2*Fn:1.15-.45*vn;Y.frequency.setTargetAtTime(xe+2400*xn,ge,.4),Ee([.1,.085,.075,.065].map(Xt=>Xt*ct),.6,ge)}for(rr<ge-.5&&(rr=ge+.02);rr<ge+.14;)Ea(rr),rr+=Gr}function Is(Te,ge){let xe=be===4?p(.93,1,Fn):0;if(Jt-=Te,be===5){if(Nn+=tt,Nn>1e3&&Jt<=0){Nn=0,Re=(Re+1)%gi.length;let Xt=1-.7*vn;ft(gi[Re][0]+12,.12*Xt,ge,1.8),Le(gi[Re][7]+12,.04*Xt,ge,3,.08,3),xn=Math.max(xn,.25*Xt)}}else Nn=0;be===5||be===3?(gn+=tt,gn>130&&(gn=0,Le(Cn[2+[0,2,1,3,2,4,3,5][ki++%8]]+12,(.018+.03*pn)*(1-.6*vn)*(be===3?.7:1),ge,1.8,.02,3))):gn=0;let ct=be<=2?wa:be===3?Ct>=5?Ci:Ct>=2?Zt:wa:be===4?Et:gi[Re];if(ct!==Cn&&yn(ct,.015,ge),Kn+=Te,Kn>.12){Kn=0;let Xt=be===2||be===4?1:.72+.6*pn,Gt=[.085,.075,.07,.06,.055,.05,.045,.04],ln=Gt.map(function(jt,le){let Gn=be===0?le<2?.5:0:be===1?le<2?.5+.3*tn:_(tn*7-(le-2),0,1)*.9:be===2?1+.15*Ye:be===3?1+.05*Ct:be===4?(1.25+.35*Fn)*(1-.75*xe):(1.2-.6*vn)*(le>5?.8:1);return jt*Gn*Xt});Ee(ln,be===4?.25:.4,ge);let Tn=be===0?200:be===1?200+700*tn:be===2?950+400*Ye:be===3?1100+170*Ct:be===4?(2400+2200*Fn)*(1-.6*xe):600+2200*(1-.7*vn);Y.frequency.setTargetAtTime(Tn*.6*(.8+.55*pn)+1300*xn,ge,be===4?.2:.35),ue.gain.setTargetAtTime(be===4?.3*Fn*(1-xe):0,ge,.2),me.frequency.setTargetAtTime(5+5*Fn,ge,.3),ke.gain.setTargetAtTime(be===4?.02*Fn*(1-xe):be===5?.005*(1-vn):0,ge,.3)}be===4&&(di-=Te,di<=0&&(di=.62-.36*Fn,ft(33,(.06+.16*Fn)*(1-xe),ge,.28))),ii-=Te,ii<=0&&be!==4&&be!==2&&(ii=be===5?2+Math.random()*3:3.5+Math.random()*4,Le(Cn[3+Math.floor(Math.random()*5)]+12,(be===5?.028:.018)*(1-.5*vn),ge,3.2,.12,3))}return{start:ri,laeuft:()=>st&&!de,aus:()=>de,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),st=!1):ri(),!de},takt(Te,ge,xe,ct,Xt){if(!st||de)return;let Gt=f.currentTime;Math.abs((Xt||0)-Pt)>.02&&(Pt=Xt||0,cn||L.gain.setTargetAtTime(_t(),Gt,2.2)),be=ct?5:ge<X.ideen[0]?0:ge<X.ring[0]?1:ge<X.zuend?2:ge<X.linie?3:4,ge<X.loesungen-.02?Ct=0:ge>=X.linie&&(Ct=8),ge<X.ideen[0]?tn=0:ge>=X.ring[0]&&(tn=1),Fn=p(X.linie,Ne,ge),Ye=p(X.ring[0],X.zuend,ge),vn=p(.84,.97,ge);let ln=Math.min(1,Math.abs(xe)*9);if(pn+=(ln-pn)*(1-Math.exp(-Te*4)),xn*=Math.exp(-Te*.55),pe.gain.setTargetAtTime(ln*(M?.06:.1),Gt,.12),ze.frequency.setTargetAtTime(350+ln*1500,Gt,.2),!Oe){let Tn=document.querySelector(".lw-weg");Oe=Math.max(4e3,(Tn?Tn.offsetHeight:0)-innerHeight)}tt=k<0?0:Math.abs(ge-k)*Oe,k=ge,M?Ta(Te,Gt):Is(Te,Gt)},ereignis(Te,ge){if(!st||de)return;let xe=f.currentTime;if(M)if(Te==="idee")tn=_(ge,0,1);else if(Te==="wunsch"){let ct=_(Math.floor(tn*fi.length),0,fi.length-1);bn(.05,xe,.035,"bandpass",2600,1,.003),Le(fi[ct],.095,xe,2.2,.004),Le(fi[ct]+7,.045,xe+.09,2.2)}else if(Te==="ring")is=!0,Le(69,.07,xe,3,.05),Le(76,.04,xe+.1,2.8,.05);else if(Te==="enger")bn(.035,xe,1,"bandpass",1400,.8,2.2);else if(Te==="zuenden2")be=3,Ct=0,un=0,rr=xe+.03,is=!0,ft(34,.42,xe,2.4),ft(46,.2,xe,2),bn(.1,xe,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((ct,Xt)=>Le(ct,.07,xe+.035*Xt,3.4)),xn=.4;else if(Te==="muendung"){Ct=Math.max(Ct,Math.min(8,ge+1)),is=!0;let ct=ci[bi[Ct]];Le(ct.toene[3]+12,.055,xe,2.6,.02),ft(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.14,xe,1.6)}else if(Te==="bruch")be=5,Ls=0,un=0,rr=xe+.03,is=!0,Ps=0,ft(29,.5,xe,3.2),ft(41,.3,xe,2.8),bn(.12,xe,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((ct,Xt)=>Le(ct,.075,xe+.03*Xt,4.2)),xn=1;else if(Te==="bahn")Ai.length<4&&Ai.push([[65,67,69,72,74,77,81][ge%7],.06,2.2]);else if(Te==="werk"){let ct=ci[Wr];ft(ct.pad[0]+12,.25,xe,2.2),bn(.05,xe,2,"highpass",2500,.5,.25),ct.toene.concat([ct.toene[0]+12,ct.toene[2]+12]).forEach((Xt,Gt)=>Le(Xt+12,.055,xe+.04*Gt,3.6)),xn=.5}else Te==="welle"?Ai.length<3&&Ai.push([ci[Wr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Te==="zuenden"?(Le(74,.09,xe,2.6),Le(81,.05,xe+.12,2.4)):Te==="funke"?(Le(62,.08,xe,2.6),Le(69,.06,xe+.14,2.6),Le(74,.05,xe+.28,2.8)):Te==="feld"?(Le(77,.04,xe,2.4),Le(81,.03,xe+.12,2.4)):Te==="tipp"&&Le([72,74,77,79,81,84][ge%6],.018,xe,.7);else if(Te==="idee")tn=_(ge,0,1);else if(Te==="wunsch"){let ct=qt[_(Math.floor(tn*qt.length),0,qt.length-1)];bn(.05,xe,.035,"bandpass",2600,1,.003),Le(ct,.09,xe,2.6,.006,3),Le(ct+7,.04,xe+.08,2.4,.01,3),J.gain.setTargetAtTime(1.18,xe,.03),J.gain.setTargetAtTime(1,xe+.09,.22)}else Te==="ring"?(Le(69,.05,xe,3.6,.45,2.5),Le(76,.03,xe+.1,3.4,.5,2.5)):Te==="enger"?bn(.05,xe,1,"bandpass",1400,.8,2.2):Te==="zuenden2"?(ft(26,.5,xe,2.6),ft(38,.3,xe,2.2),bn(.14,xe,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((ct,Xt)=>Le(ct,.05,xe+.02*Xt,4,.15,2.5)),xn=.5):Te==="muendung"?(Ct=Math.max(Ct,Math.min(8,ge+1)),Le([62,64,66,69,71,74,76,78][ge%8],.055,xe,3.2,.18,2.5),ft(38,.1,xe,1.6)):Te==="bruch"?(be=5,Re=0,ht=0,ft(26,.6,xe,3.6),ft(38,.35,xe,3.2),bn(.07,xe,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Xt)=>Le(ct,.05,xe+.015*Xt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(ct=>Le(ct[0],.075,xe+ct[1],ct[2],.07,3.5)),xn=1):Te==="bahn"?(Re=[0,2,1,3,0,2,3][ge%7],Jt=2.5,Nn=0,ft(gi[Re][0]+12,.16,xe,2),bn(.03,xe,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][ge%7],.06,xe,2.8,.05,3),Le(gi[Re][5]+12,.035,xe+.12,2.6,.05,3),xn=Math.max(xn,.4)):Te==="werk"?(Re=0,Jt=4,Nn=0,ft(26,.42,xe,3),ft(38,.3,xe,2.6),bn(.05,xe,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Xt)=>Le(ct,.045,xe+.015*Xt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(ct=>Le(ct[0],.06,xe+ct[1],ct[2],.07,3.5)),xn=.8):Te==="welle"?Le(Cn[4+Math.floor(Math.random()*4)]+12,.035,xe,2.6,.06,2.5):Te==="zuenden"?(Le(74,.06,xe,2.8,.02,3),Le(81,.03,xe+.1,2.6,.02,3)):Te==="funke"?(Le(62,.05,xe,3,.05,3),Le(69,.04,xe+.15,3,.05,3),Le(74,.035,xe+.3,3,.05,3)):Te==="feld"?(Le(74,.03,xe,2.4,.03,3),Le(81,.02,xe+.12,2.4,.03,3)):Te==="tipp"&&Le([74,76,78,81,83,86][ge%6],.014,xe,.7,.02,2.5)},ducke(Te){cn=Te,f&&st&&L.gain.setTargetAtTime(_t(),f.currentTime,Te?.25:.8)},pegel(){if(!Z)return 0;let Te=new Float32Array(Z.fftSize);Z.getFloatTimeDomainData(Te);let ge=0;for(let xe=0;xe<Te.length;xe++)ge+=Te[xe]*Te[xe];return Math.sqrt(ge/Te.length)},zustand(){return f?f.state:"keiner"},leiser(){return Pt},stille(Te){Math.abs(Te-Fe)<.01||(Fe=Te,f&&st&&!cn&&L.gain.setTargetAtTime(_t(),f.currentTime,.6))},stilleWert(){return Fe}}}let hn=s==="p"||s==="q"?ux(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,E=M>=2;E&&(l="s");let f=null,L,q,Z,J,Y=[],me,ue,pe=!1,ze=!1,ke=!1,Qe=0,Je=0,de=0,st=0,cn=1.5;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Pt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Fe=l==="x"||l==="y",Ve=l==="v"||l==="w"||Fe,_t=l==="z"||l==="zz",lt=l==="zz",be=/^z[1-4]$/.test(l),tn=be?+l[1]:0,Ct=l==="x"||_t?"t":l==="y"?"w":be?["t","u","w","v"][tn-1]:l,Fn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Ct==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Ct==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Ct==="t"?[Pt[2],Pt[3],Pt[0],Pt[1]]:Ct==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Pt,Ye=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],vn=Ct==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Ct==="u"||Ct==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],pn=Ct==="t"?41:Ct==="w"?40:38,Kn=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],xn=1,mn=0,ci=null,bi=-1,Ir=null,zr=null,fi=0,Gr=l==="s"||l==="t"||l==="u"||Ve||_t||be,rr=l==="r"||Gr,un=1,Wr=.55,is=0,Sa=0,Ps=-1,Ls=[],Ai=()=>pe||ke?0:Wr*(1-.8*Qe)*(1-.85*is)*(1-.75*fi)*(1-.65*Sa),wa={};function Zt(h,m){let g=h+"/"+(m||0);if(wa[g])return wa[g];let b=Math.floor(f.sampleRate*h),S=wa[g]=f.createBuffer(2,b,f.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let B=0;B<b;B++)R[B]=(Math.random()*2-1)*(m?Math.pow(1-B/b,m):1)}return S}function Ci(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),L=f.createGain(),L.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,J=f.createAnalyser(),J.fftSize=1024,L.connect(m),m.connect(J),J.connect(f.destination),Z=f.createConvolver(),Z.buffer=Zt(u?2.4:3.8,2.6);let g=f.createGain();g.gain.value=.6,Z.connect(g),g.connect(L),q=f.createBiquadFilter(),q.type="lowpass",q.frequency.value=230,q.Q.value=.5,q.connect(L),q.connect(Z),Fn[0].forEach(function(S,T){let R=f.createGain();R.gain.value=0,R.connect(q);let B=[-7,6].map(function(re){let ae=f.createOscillator();return ae.type="sawtooth",ae.frequency.value=S,ae.detune.value=re+(T-2)*1.5,ae.connect(R),ae.start(),ae}),W=f.createOscillator(),ee=f.createGain();W.frequency.value=.05+T*.023,ee.gain.value=.012,W.connect(ee),ee.connect(R.gain),W.start(),Y.push({g:R,os:B})});let b=f.createBufferSource();return b.buffer=Zt(2,0),b.loop=!0,ue=f.createBiquadFilter(),ue.type="bandpass",ue.frequency.value=500,ue.Q.value=.7,me=f.createGain(),me.gain.value=0,b.connect(ue),ue.connect(me),me.connect(L),me.connect(Z),b.start(),ci=Zt(.05,1.5),rr&&(Ir=Zt(.3,2),zr=Zt(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Zt(S[0],S[1])),!0}function Et(h,m,g,b,S){if(!ze||pe)return;let T=f.currentTime+(g||0),R=b||2.4;h*=un;let B=f.createGain();B.gain.setValueAtTime(0,T),B.gain.linearRampToValueAtTime(m,T+.008),B.gain.exponentialRampToValueAtTime(1e-4,T+R);let W=f.createOscillator();W.type="sine",W.frequency.value=h,W.connect(B);let ee=f.createOscillator(),re=f.createGain();ee.type="sine",ee.frequency.value=h*2.76,re.gain.value=.22,ee.connect(re),re.connect(B);let ae=B;S&&(ae=f.createGain(),B.connect(ae),S.push({g:ae,von:T,bis:T+R}));let G=ae;if(f.createStereoPanner){let gt=f.createStereoPanner();gt.pan.value=Math.random()*1.4-.7,ae.connect(gt),G=gt}let He=f.createGain();He.gain.value=.45,G.connect(He),He.connect(L),G.connect(Z),W.start(T),ee.start(T),W.stop(T+R+.1),ee.stop(T+R+.1)}function gi(h,m){if(!ze||pe)return;let g=f.currentTime;Et(h,m,0,1.1),h<900&&Et(h*2,m*.5,0,.8);let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=ci,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.04),b.connect(S),S.connect(T),T.connect(L),b.start(g)}let qt=h=>440*Math.pow(2,(h-69)/12)*un,Re=h=>Math.max(f.currentTime,h||0),ht=be?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][tn-1]:Ct==="v"?[43,40,36,38]:Ct==="w"?[45,49,50,52]:Ct==="t"?[41,36,38,34]:Ct==="u"?[38,36,43,45]:[38,34,41,36],di=[38,41,43,45],ii=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],k=60/(be?[92,100,112,76][tn-1]:Ct==="u"?104:Ct==="w"?80:92)/2,Oe=0,tt=0,Nn=0,gn=0,ki=0,Jt=0,Cn=0,Mi=-1,yn=0,Ee=0,Le=0,ft=0,bn=0,ri=-1,on=-1,Ea=0,Ta=0,Is=0,Te=0,ge=0,xe=0,ct=0,Xt=0,Gt=0,ln=[],Tn=!1;function jt(h,m){de=h;let g=Re(m);Y.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(g),T.frequency.setTargetAtTime(Fn[h][S]*un,g,.04)}))}function le(h,m,g,b,S,T){if(ln.length>40){let gt=f?f.currentTime:0;ln=ln.filter(nn=>nn.bis>gt)}if(!ze||pe||!(m>0))return;m*=2.8;let R=Re(g),B=qt(h),W=S||.07,ee=Math.max(.2,b||1.2),re=f.createGain();re.gain.setValueAtTime(1e-4,R),re.gain.linearRampToValueAtTime(m,R+W),re.gain.setTargetAtTime(m*.7,R+W,.35),re.gain.setTargetAtTime(1e-4,R+ee,.18);let ae=f.createBiquadFilter();ae.type="lowpass",ae.Q.value=.4,ae.frequency.value=Math.min(T?3200:2400,B*(T||3.2)),ae.connect(re),[[B,"sawtooth",.5],[B,"triangle",.6],[B/2,"triangle",.45]].forEach(function(gt){let nn=f.createOscillator(),Pn=f.createGain();nn.type=gt[1],nn.frequency.value=gt[0],Pn.gain.value=gt[2],nn.connect(Pn),Pn.connect(ae),nn.start(R),nn.stop(R+ee+1.3)});let G=f.createGain();re.connect(G),ln.push({g:G,von:R,bis:R+ee+1.4});let He=f.createGain();He.gain.value=.5,G.connect(He),He.connect(L),G.connect(Z)}function Gn(h){ln.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),ln=[]}let Ui=u?.45:.25,rs=[],io=0,Qs=-9;function Fr(h,m,g){if(!(m<f.currentTime+.03)&&(rs.push({g:h,von:m,bis:g}),rs.length>120)){let b=f.currentTime;rs=rs.filter(S=>S.von>b)}}function ti(h){rs.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),rs=[],ln=ln.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Go(h){for(Te<h-.5&&(Te=h+.02);Te<h-.06;)ge%8===0&&(ge>>3)%4===0&&xe++,ge++,Te+=k;for(;Te<h+Ui;)(be?E3:_t?v3:Fe?p3:Ve?h3:l==="t"?a3:l==="u"?l3:E?I3:i3)(Te),Te+=k}function ie(h,m,g){if(!ze||pe||!(m>0))return;m*=1.3;let b=Re(g),S=qt(h),T=f.createOscillator(),R=f.createOscillator(),B=f.createGain(),W=f.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,B.gain.value=.5,R.connect(B),B.connect(W),T.connect(W),W.gain.setValueAtTime(1e-4,b),W.gain.exponentialRampToValueAtTime(m,b+.005),W.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let ee=f.createGain();ee.gain.value=.4,W.connect(L),W.connect(ee),ee.connect(Z),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let re=f.createBufferSource(),ae=f.createBiquadFilter(),G=f.createGain();re.buffer=Ir,ae.type="lowpass",ae.frequency.value=260,ae.Q.value=.7,G.gain.setValueAtTime(m*1.2,b),G.gain.exponentialRampToValueAtTime(1e-4,b+.22),re.connect(ae),ae.connect(G),G.connect(L),re.start(b),Fr(W,b,b+1.2),Fr(G,b,b+.3)}function Rt(h,m,g){if(!ze||pe||!(m>0))return;m*=2.6;let b=Re(g),S=qt(h),T=f.createGain(),R=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(W){let ee=f.createOscillator(),re=f.createGain();ee.type="sawtooth",ee.frequency.value=W[0],re.gain.value=W[1],ee.connect(re),re.connect(R),ee.start(b),ee.stop(b+.3)});let B=f.createGain();B.gain.value=.6,T.connect(B),B.connect(L),T.connect(Z),Fr(T,b,b+.3)}function Jn(h,m){if(!ze||pe||!(h>0))return;let g=Re(m),b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=ci,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.045),b.connect(S),S.connect(T),T.connect(L),T.connect(Z),b.start(g),Fr(T,g,g+.1)}function Aa(h,m,g){if(!ze||pe)return;let b=Re(m),S=f.createBufferSource(),T=f.createBiquadFilter(),R=f.createGain();S.buffer=zr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+g),R.gain.exponentialRampToValueAtTime(1e-4,b+g+.08),S.connect(T),T.connect(R),R.connect(L),R.connect(Z),S.start(b),S.stop(b+g+.2)}function sr(h,m,g,b,S,T,R){(R||ii)[h].forEach(function(B){le(B[0],b,m+B[1]*g,B[2]*g*.95),T&&le(B[0]-12,b*.55,m+B[1]*g,B[2]*g*.95,.06,4.2),S&&Et(qt(B[0]+12)/un,b*.5,Math.max(0,m+B[1]*g-f.currentTime),2.2,ln)})}function Jx(h,m,g,b,S,T){if(!yn){let ae=document.querySelector(".lw-weg");yn=Math.max(4e3,(ae?ae.offsetHeight:0)-innerHeight)}let R=Mi<0?0:m-Mi,B=Math.abs(R)*yn,W=R>0;Mi=m,Cn=m,Oe=b?5:m<X.ideen[0]?0:m<X.ring[0]?1:m<X.zuend?2:m<X.linie?3:4,m<X.loesungen-.02?tt=0:m>=X.linie&&(tt=8),m<X.ideen[0]?mn=0:m>=X.ring[0]&&(mn=1),Nn=Oe===4?_((m-X.linie)/(Ne-X.linie),0,1):0,gn=p(.84,.97,m),ki+=(T-ki)*(1-Math.exp(-h*4));let ee=Math.min(1,ki*1.6);Jt+=(ee-Jt)*(1-Math.exp(-h*(ee>Jt?5:.7))),Gr&&S<ct&&(Jt=Math.max(Jt,.7));let re=Oe===4&&!Gr?p(.93,.985,Nn):0;(Math.abs(re-fi)>.03||re===0!=(fi===0))&&(fi=re,ke||L.gain.setTargetAtTime(Ai(),S,.08)),E&&P3(h,S,T),l==="r"?Qx(B,W,S):Go(S)}function Qx(h,m,g){if(Oe===0||Oe===2)de!==0&&g>Ta&&jt(0),Ea=0;else if(Oe===1){let S=Math.min(3,Math.floor(mn*4));S!==Ea&&(Ea=S,jt(S),m&&(le(ht[S]+12,.05,0,2.8,.25),ie(ht[S],.12)))}let b=-1;if(Oe===4&&Nn<.93&&(b=Math.min(31,Math.floor(Nn/.93*32))),b!==ri){if(b>=0&&m&&g-bn>.05){bn=g;let S=b>>3;S!==on&&(on=S,jt([0,2,1,0][S]),le([69,72,74,76][S],.06+.012*S,0,2.4,.12),ie(di[S],.22+.06*S)),Rt(di[S]+(b%2?12:0),(.05+.05*Nn)*(b%4===0?1.3:1)),b%4===2&&ie(di[S],.08+.12*Nn),b===26&&Aa(.05,0,1.2)}ri=b}if(Oe!==4&&(on=-1),(Oe===3||Oe===5)&&g>Ta){Ee+=h;let S=Oe===3?115:95*(1+1.5*gn);if(Ee>=S&&(Ee=0,g-bn>.07)){bn=g;let T=Le%16,R=1-.65*gn;Oe===5&&T===0&&Le>0&&(ft=(ft+1)%4,jt(ft),ie(ht[ft],.2*R),gn<.3&&g-Is>1.7&&(Is=g,sr(ft,g+.02,.36,.06,!1))),Rt(ht[de]+[0,12,7,12][T%4],Oe===3?.03+.03*ki:(.035+.045*ki)*R),Le++}}else Ee=0}let vr="aus",k0=0,up=1;function Eg(h){if(!ze||pe)return;let m=Re(h),g=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();g.buffer=ci,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(b),b.connect(S),S.connect(L),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=f.createOscillator(),B=f.createGain();R.type="triangle",R.frequency.value=T[0],B.gain.setValueAtTime(T[1],m),B.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(B),B.connect(L),R.start(m),R.stop(m+.1)})}function jx(h){let m=0;for(let g=Te-k;g>h+.012;g-=k)m++;for(let g=1;g<=m;g++)(ge-g)%32===0&&xe--;ge=Math.max(0,ge-m),Te-=m*k}function Tg(h,m,g,b){if(b===void 0&&(b=1),vr==="ruhe")return m===0&&de!==0&&jt(0,h),(m===0||m===4)&&ie(38,(m?.035:.06)*b,h),m===0&&g%2===0&&(le(57,.02*b,h,k*11,.5),le(62,.014*b,h,k*11,.5)),!0;if(vr==="wirbel"){let S=k0;m===0&&de!==3&&jt(3,h),m===0||m===4||S>.5&&(m===3||m===6)?ie(36,((m===0?.18:.11)+.14*S)*b,h):S>.7&&ie(36,(.05+.5*(S-.7))*b,h),S>.84&&ie(36,(.04+.42*(S-.7))*b,h+k/2),Rt(36+(m%2?12:0),(.04+.05*S)*b,h),S>.25&&(Jn((.012+.035*S)*b,h),Jn((.008+.025*S)*b,h+k/2));let T=Math.min(3,Math.floor(S*4));return on=T,T>Ps&&(Ps=T,Gt=h,le([67,69,70,72][T],(.055+.04*S)*b,h,k*7.5,.1),T===3&&(le(60,.045*b,h,k*7.5,.12),le(55,.045*b,h,k*7.5,.12))),!0}if(vr==="stopp")return m===0&&ie(36,.035*b,h),!0;if(vr==="finale"){let S=[2,3,0,1][g],T=ht[S],R=1.2*b,B=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&S!==de&&jt(S,h),B&&Math.abs(h-Qs)>.05&&ie(T,B*R,h),m===0&&ie(T-12,.16*R,h),Rt(T+(m%2?12:0),.075*R,h),m===0&&b>.45&&(sr(S,h,k*2,.1*b,!0,!0),[T+12,T+19,T+24].forEach(function(W){le(W,.04*b,h,k*7.6,.08,4)})),!0}return!1}function ow(h,m,g){if(vr==="ruhe")return m===0&&de!==0&&jt(0,h),(m===0||m===4)&&ie(38,m?.035:.06,h),m===0&&g%2===0&&(le(57,.02,h,k*11,.5),le(62,.014,h,k*11,.5)),!0;if(vr==="wirbel"){let b=k0;m===0&&de!==3&&jt(3,h),m===0||m===4||b>.5&&(m===3||m===6)?ie(36,(m===0?.18:.11)+.14*b,h):b>.7&&ie(36,.05+.5*(b-.7),h),b>.84&&ie(36,.04+.42*(b-.7),h+k/2),Rt(36+(m%2?12:0),.04+.05*b,h),b>.25&&(Jn(.012+.035*b,h),Jn(.008+.025*b,h+k/2));let S=Math.min(3,Math.floor(b*4));if(S!==on||m===0&&h-Gt>k*3.5){let T=S!==on;on=S,Gt=h,le([67,69,70,72][S],.055+.04*b,h,k*(T&&m?5:7.5),.1),S===3&&(le(60,.045,h,k*7.5,.12),le(55,.045,h,k*7.5,.12))}return!0}if(vr==="stopp")return m===0&&ie(36,.035,h),!0;if(vr==="finale"){let b=[2,3,0,1][g],S=ht[b],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==de&&jt(b,h),R&&Math.abs(h-Qs)>.05&&ie(S,R*T,h),m===0&&ie(S-12,.16*T,h),Rt(S+(m%2?12:0),.075*T,h),m===0&&(sr(b,h,k*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(B){le(B,.04,h,k*7.6,.08,4)})),!0}return!1}function e3(h,m){if(vr!=="finale"||!ze||pe)return;{let S=Cn*(yn||4e3);if(Ls.some(function(T){return Math.abs(T-S)<innerHeight*1.2}))return;Ls.push(S)}let g=Te;for(;g-k>m+.03;)g-=k;let b=ht[de];ie(b,.3,g),ie(b-12,.16,g),[[b+12,.04],[b+19,.034],[b+24,.036],[b+31,.028]].forEach(function(S){le(S[0],S[1],g,k*6.5,.05,3.6)}),h==="klick"&&Eg(m+.015)}function t3(h,m){vr==="finale"&&(h==="stopp"||h==="wirbel")||((h==="ruhe"||h==="aus")&&(Ls=[],Ps=-1),n3(h,m))}function n3(h,m){let g=vr;if(h!==g){vr=h,on=-1;{let b=h==="aus"?1:.16;b!==up&&(up=b,_r())}if(h==="finale"&&(g==="stopp"||g==="wirbel")){let b=k*2,S=m+2*b;ti(m),Gn(m),ge=0,xe=0,Tn=!1,Te=S,Jt=Math.max(Jt,.8),ct=S+8*b,jt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){le(T[0],T[1],m+.015,b*2.3,.045,T[2])}),ie(41,.42,m+.015),ie(29,.22,m+.015),Eg(m+.015),ie(41,.15,m+b),Rt(41,.07,m+b),ie(36,.2,m+1.5*b),Rt(36,.08,m+1.5*b),ie(36,.25,m+1.75*b),Rt(48,.09,m+1.75*b)}else ti(m),(h!=="aus"||g!=="finale")&&Gn(m),jx(m)}}function i3(h){let m=ge%8,g=(ge>>3)%4;if(m===0&&g===0&&xe++,vr!=="aus"&&Oe===5&&Tg(h,m,g)){ge++;return}let b=Oe===0||Oe===2||Oe===4&&Nn>.55,S=b?0:g,T=ht[S],R=Jt,B=1-.7*gn;if(m===0&&S!==de&&jt(S,h),Oe===0)m===0&&ie(38,.04,h);else if(Oe===1)m===0&&(ie(T,.07+.1*R,h),le(T+12,.023+.016*mn,h,k*7,.3)),R>.12&&Rt(T+(m%2?12:0),.02+.035*R,h);else if(Oe===2){let W=p(X.ring[0],X.zuend,Cn);m%2===0&&ie(m%4?45:38,.06+.2*W,h),Rt(38+(m%2?12:0),.03+.05*W,h),m===0&&le(57,.04+.03*W,h,k*7,.2)}else if(Oe===3)m===0?ie(T,.16+.1*R,h):m===4&&ie(T,.07+.06*R,h),Rt(T+(m%2?12:0),.03+.04*R,h),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,.05+.03*R+.004*tt,tt>=7);else if(Oe===4){let W=Nn;if(fi<.5){m===0||m===4||W>.5&&(m===3||m===6)?ie(T,(m===0?.2:.12)+.14*W,h):W>.72&&ie(38,.05+.5*(W-.72),h),W>.84&&ie(38,.04+.45*(W-.72),h+k/2),Rt(T+(m%2?12:0),.045+.05*W,h),W>.3&&(Jn(.012+.035*W,h),Jn(.008+.025*W,h+k/2));let ee=Math.min(3,Math.floor(W*4));if(ee!==on||m===0&&h-Gt>k*3.5){let re=ee!==on;on=ee,Gt=h,le([69,72,74,76][ee],.06+.04*W,h,k*(re&&m?5:7.5),.1),ee===3&&(le(64,.05,h,k*7.5,.12),le(57,.05,h,k*7.5,.12))}}}else{let W=(.25+.75*R)*B,ee=[.4,0,0,.16,.28,0,.2,0][m],re=xe===1&&Tn,ae=Math.abs(h-Qs)>.05;ee&&ae&&(gn<.6||m===0)&&ie(T,ee*W,h),re&&m===0&&ie(T-12,.19*W,h),gn<.6&&ae&&Rt(T+(m%2?12:0),(.03+.05*R)*B,h),m===0&&(xe%2===1&&gn<.5?sr(g,h,k*2,(.05+.05*R)*B,!0,re):le(T+24,(.035+.02*R)*B,h,k*7.5,.25)),xe%2===0&&(m===2||m===5)&&gn<.6&&Et(Ye[4+ge*3%6],.03*W,Math.max(0,h-f.currentTime),2)}Oe!==4&&(on=-1),ge++}let Ra=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Ol=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],r3=[69,67,74,76],s3=[[66,67,71,74],[69,72,74,76]],O0=[0,7,12,0,7,12,0,7],hp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],H0=0;function fp(h){let m=Math.max(h,Te);for(;m-k>h+.01;)m-=k;if(m-Xt>k*.9){Xt=m;let g=ht[de]||ht[0];ie(g>46?g-12:g,.14,m),Rt(g+12,.07,m)}}function qr(h,m){let g=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();g.buffer=Zt(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),g.connect(b),b.connect(S),S.connect(L),S.connect(Z),g.start(h)}function a3(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++,un!==1&&Oe!==5&&m===0&&(un=1,de=-1);let b=Oe===0||Oe===2?0:Oe===4&&Nn>.55?1:g,S=ht[b],T=Jt,R=1-.7*gn;if(m===0&&b!==de&&jt(b,h),Oe===0)m===0&&ie(41,.04,h);else if(Oe===1)m===0&&(ie(S,.07+.1*T,h),le(S+12,.023+.016*mn,h,k*7,.3),le(S+19,.011+.01*mn,h,k*7,.4)),T>.12&&Rt(S+(m%2?12:0),.02+.035*T,h);else if(Oe===2){let B=p(X.ring[0],X.zuend,Cn);m%2===0&&ie(m%4?36:41,.06+.2*B,h),Rt(41+(m%2?12:0),.03+.05*B,h),m===0&&le(60,.04+.03*B,h,k*7,.2)}else if(Oe===3)m===0?ie(S,.16+.1*T,h):m===4&&ie(S,.07+.06*T,h),Rt(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,.05+.03*T+.004*tt,tt>=7,!1,Ra);else if(Oe===4){let B=Nn;m===0||m===4||B>.5&&(m===3||m===6)?ie(S,(m===0?.2:.12)+.14*B,h):B>.72&&ie(36,.05+.5*(B-.72),h),B>.84&&ie(36,.04+.45*(B-.72),h+k/2),Rt(S+(m%2?12:0),.045+.05*B,h),B>.3&&(Jn(.012+.035*B,h),Jn(.008+.025*B,h+k/2));let W=Math.min(3,Math.floor(B*4));if(W!==on||m===0&&h-Gt>k*3.5){let ee=W!==on;on=W,Gt=h,le([67,72,74,76][W],.06+.04*B,h,k*(ee&&m?5:7.5),.1),W===3&&(le(72,.042,h,k*7.5,.12),le(67,.042,h,k*7.5,.12),le(60,.036,h,k*7.5,.12))}}else{let B=(.25+.75*T)*R,W=[.42,0,0,.14,.28,0,.2,.1][m],ee=xe===1&&Tn,re=xe%2===1;W&&(gn<.6||m===0)&&ie(S,W*B,h),ee&&m===0&&ie(S-12,.19*B,h),gn<.6&&Rt(S+[0,12,7,12][m%4],(.03+.05*T)*R,h),m===0&&(gn<.5?(le(S+12,(.026+.02*T)*R,h,k*7.5,.2,4.5),sr(g,h,k*2,(.05+.05*T)*R,re||ee,!re||ee,re?Ra:Ol)):le(S+24,(.035+.02*T)*R,h,k*7.5,.25))}Oe!==4&&(on=-1),ge++}function o3(h,m,g){let b=k*2;if(h==="ring")le(48,.05,0,3.2,.3),le(55,.04,0,3.2,.3),ie(48,.22);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),fp(g);else if(h==="zuenden2")un=1,ti(g),tt=0,Oe=3,ge=0,Te=g+.03,ie(29,.28),sr(0,g+.04,b,.08,!0,!1,Ra);else if(h==="bruch"){let S=g+2*b;un=1,ti(g),Gn(g),Oe=5,ge=0,xe=0,Tn=!0,Te=S,Jt=Math.max(Jt,.8),ct=S+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>le(T[0],T[1],g+.015,b*2.3,.045,T[2])),ie(41,.3,g+.015),ie(41,.15,g+b),Rt(41,.07,g+b),ie(48,.2,g+1.5*b),Rt(48,.08,g+1.5*b),ie(48,.25,g+1.75*b),Rt(53,.09,g+1.75*b),Aa(.035,g+.9*b,1.05*b)}else if(h==="werk"){let S=g+2*b;ti(g),Gn(g),un=m?Math.pow(2,2/12):1,ge=0,xe=0,Tn=!0,Te=S,Jt=Math.max(Jt,.7),ct=S+8*b,jt(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>le(T[0],T[1],g+.012,b*2.2,.04,T[2])),ie(41,.4,g+.012),ie(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Et(qt(T[0])/un,T[1],.015,4.5)),qr(g,.06),ie(36,.14,g+b),ie(36,.19,g+1.5*b),Rt(48,.07,g+1.5*b),ie(36,.25,g+1.75*b),Rt(48,.09,g+1.75*b),Aa(.03,g+.9*b,1.05*b)}}function l3(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++;let b=Oe===0||Oe===2||Oe===4&&Nn>.55,S=b?0:g,T=ht[S],R=Jt,B=1-.7*gn,W=m===0||m===3||m===6;if(m===0&&S!==de&&jt(S,h),Oe===0)m===0&&ie(38,.04,h);else if(Oe===1)m===0&&(ie(T,.07+.1*R,h),le(T+12,.022+.015*mn,h,k*7,.3),le(T+19,.013+.012*mn,h,k*7,.4)),R>.12&&so(T,.018+.03*R,h,m);else if(Oe===2){let ee=p(X.ring[0],X.zuend,Cn);W&&ie(38,.06+.2*ee,h),so(38,.03+.045*ee,h,m),m===0&&(le(57,.04+.03*ee,h,k*7,.2),le(50,.03+.02*ee,h,k*7,.2))}else if(Oe===3){if(m===0?ie(T,.16+.1*R,h):W&&ie(T,.06+.06*R,h),so(T,.028+.038*R,h,m,tt>=5),m===0&&tt>=[1,3,5,7][g]){let ee=r3[g];le(ee,.045+.03*R+.004*tt,h,k*7.5,.2,4),le(ee-12,.03+.015*R,h,k*7.5,.25,4),tt>=7&&Et(qt(ee+12)/un,.03,Math.max(0,h-f.currentTime),2.6,ln)}}else if(Oe===4){let ee=Nn;W?ie(T,(m===0?.2:.11)+.14*ee,h):ee>.72&&ie(38,.05+.5*(ee-.72),h),ee>.84&&ie(38,.04+.45*(ee-.72),h+k/2),so(T,.04+.045*ee,h,m,ee>.4),ee>.3&&(Jn(.012+.035*ee,h),Jn(.008+.025*ee,h+k/2));let re=Math.min(3,Math.floor(ee*4));if(re!==on||m===0&&h-Gt>k*3.5){let ae=re!==on;on=re,Gt=h,le([69,71,74,76][re],.06+.04*ee,h,k*(ae&&m?5:7.5),.1),re===3&&(le(69,.05,h,k*7.5,.12),le(62,.05,h,k*7.5,.12))}}else{let ee=(.25+.75*R)*B,re=[.44,0,0,.24,0,0,.3,0][m],ae=xe===1&&Tn,G=ae||H0>0;if(re&&(gn<.6||m===0)&&ie(T,re*ee,h),m===0&&(ae||R>.5)&&ie(T-12,.17*ee,h),gn<.6&&(so(T,(.03+.045*R)*B,h,m,G||R>.35),R>.3&&m%2&&Jn(.008+.02*R,h)),m===0){let He=s3[(xe+1)%2][g],gt=(.05+.045*R)*B;gn<.5?(le(He,gt,h,k*7.6,.16,4),le(He-12,gt*.6,h,k*7.6,.2,4.2),le(T+12,gt*.5,h,k*7.6,.25,4.5),(G||xe%2===0)&&Et(qt(He+12)/un,gt*.5,Math.max(0,h-f.currentTime),3,ln)):le(T+24,(.035+.02*R)*B,h,k*7.5,.25)}}Oe!==4&&(on=-1),ge++}function c3(h,m,g){let b=k*2;if(h==="ring")le(45,.05,0,3.2,.3),le(52,.04,0,3.2,.3),ie(45,.22);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),fp(g);else if(h==="zuenden2")ti(g),tt=0,Oe=3,ge=0,Te=g+.03,H0=0,ie(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>le(S[0],S[1],g+.04,b*3.4,.08,4));else if(h==="bruch"){let S=g+2*b;ti(g),Gn(g),Oe=5,ge=0,xe=0,Tn=!0,H0=0,Te=S,Jt=Math.max(Jt,.8),ct=S+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>le(T[0],T[1],g+.015,b*2.3,.045,T[2])),ie(38,.3,g+.015),Rt(50,.06,g+b),Rt(57,.075,g+1.5*b),Rt(62,.09,g+1.75*b),Jn(.03,g+1.5*b),Jn(.04,g+1.75*b),Aa(.035,g+.9*b,1.05*b)}else if(h==="werk"){let S=g+2*b;ti(g),Gn(g),ge=0,xe=0,Tn=!0,H0=m?1:0,Te=S,Jt=Math.max(Jt,.7),ct=S+8*b,jt(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>le(T[0],T[1],g+.012,b*2.6,.03,T[2])),ie(38,.42,g+.012),ie(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Et(qt(T[0])/un,T[1],.015,5)),qr(g,.055),Jn(.025,g+1.5*b),Jn(.035,g+1.75*b),Aa(.03,g+.8*b,1.15*b)}}let pi=Ve?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;pi&&!pi.episch&&(pi.episch=pi.sanft);let dp=X.werk1[0]+.68*(X.werk1[1]-X.werk1[0]),pp=X.werk2[0]+.68*(X.werk2[1]-X.werk2[0]),Xn=0,Yi=h=>h>46?h-12:h,u3=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function mp(){let h=Cn;if(h<X.werk1[0]-.01?Xn=0:h>X.werk2[1]+.012?Xn=2:h>X.werk1[1]+.012?Xn=h<X.werk2[0]-.01?1:Math.max(1,Xn):Xn=Math.min(1,Xn),Oe<2)return{m:Oe,e:0};if(Oe<4)return{m:2,e:0};if(Oe===4)return{m:3,e:Nn,halt:Nn>.86};if(Xn===0){let m=_((h-Ne)/(dp-Ne),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(Xn===1){let m=_((h-X.werk1[2])/(pp-X.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Dr(h,m,g,b){if(ln.length>60){let ae=f?f.currentTime:0;ln=ln.filter(G=>G.bis>ae)}if(!ze||pe||!(m>0))return;m*=2.2;let S=Re(g),T=qt(h),R=Math.max(.3,b||1.2),B=f.createGain(),W=f.createBiquadFilter();B.gain.setValueAtTime(1e-4,S),B.gain.linearRampToValueAtTime(m,S+.014),B.gain.setTargetAtTime(m*.28,S+.014,.32),B.gain.setTargetAtTime(1e-4,S+R,.22),W.type="lowpass",W.Q.value=.3,W.frequency.value=Math.min(1900,T*3.6),W.connect(B),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(ae){let G=f.createOscillator(),He=f.createGain();G.type=ae[1],G.frequency.value=ae[0],He.gain.value=ae[2],G.connect(He),He.connect(W),G.start(S),G.stop(S+R+1.4)});let ee=f.createGain();B.connect(ee),ln.push({g:ee,von:S,bis:S+R+1.4});let re=f.createGain();re.gain.value=.55,ee.connect(re),re.connect(L),ee.connect(Z)}function Xr(h,m,g,b,S,T,R){let B=k*2;h.forEach(function(W){let ee=m+W[1]*B,re=W[2]*B*.95;b===1?Dr(W[0],g,ee,re+.4):le(W[0],g,ee,re,.07,R),S&&le(W[0]-12,g*S,ee,re,.06,4.2),T&&Et(qt(W[0]+12)/un,g*T,Math.max(0,ee-f.currentTime),2.2,ln)})}function h3(h){let m=ge%8,g=(ge>>3)%8,b=g%4;m===0&&g===0&&xe++;let S=mp(),T=Jt,R=1-.7*gn,B=l==="v",W=Oe===5?pi.hub:1;un!==W&&m===0&&(un=W,de=-1);let ee=S.m<2?0:S.halt?pi.dom:(S.m===4||S.m===3&&S.e>.6?pi.epischF:pi.sanftF)[b],re=ht[ee],ae=Yi(re);if(m===0&&ee!==de&&jt(ee,h),m===0){let G=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(G-xn)>.04&&(xn=G,_r(S.m===5?.5:1.1))}if(S.m===0)m===0&&ie(ae,.04,h);else if(S.m===1)m===0&&(ie(ae,.06+.08*T,h),le(re+12,.02+.014*mn,h,k*7,.3),le(re+19,.01+.01*mn,h,k*7,.4));else if(S.m===2||S.m===5){let G=S.m===2&&Oe===3,He=S.m===5?.5*R:Oe===2?1.1:.74+.035*tt,gt=(.5+.5*T)*He;m===0&&(le(re+12,.022*gt,h,k*7.6,.3,3.6),G&&ie(ae,(.05+.07*T)*He,h),B?Xr(pi.sanft[g],h,(.044+.03*T)*He,0,0,G&&tt>=4?.4:0,3.2):Xr(pi.sanft[g],h,(.052+.03*T)*He,1,0,0)),B?(T>.1||G)&&Rt(re+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*He,h):(m%2===0&&pi.tasten[ee].forEach(nn=>Dr(nn,(.014+.012*T)*He*(m===0?1.2:.85),h,k*1.8)),G&&tt>=4&&T>.1&&Rt(re+(m%2?12:0),(.008+.02*T)*He,h))}else if(S.m===3){let G=S.e,He=(.5+.5*T)*(1.15+.5*G),gt=1-p(.15,.55,G);m===0||m===4||G>.6&&(m===3||m===6)?ie(ae,((m===0?.1:.06)+.16*G)*He,h):S.halt&&ie(ae,(.05+.5*(G-.72))*He,h),G>.93&&ie(ae,(.04+.45*(G-.72))*He,h+k/2),Rt(re+(m%2?12:0),(.028+.06*G)*He,h),G>.5&&(Jn((.008+.03*G)*He,h),G>.8&&Jn((.006+.02*G)*He,h+k/2)),!B&&m%2===0&&!S.halt&&pi.tasten[ee].forEach(nn=>Dr(nn,.02*He*(m===0?1.2:.85),h,k*1.8)),m===0&&(le(re+12,(.03+.03*G)*He,h,k*7.6,.25,4),S.halt?pi.halt.forEach((nn,Pn)=>le(nn,(.045+.04*G)*He*(Pn===2?1:.8),h,k*7.6,.1)):B?(gt>.05&&Xr(pi.sanft[g],h,(.04+.025*T)*gt,0,0,0,3.2),G>.6?Xr(pi.episch[b],h,(.03+.05*G)*He,0,.5,0):G>.3?Xr(u3(pi.episch[b%2]),h,(.036+.04*G)*He,0,0,0,4):b%2===0&&Xr([[50,0,1],[55,1,3]],h,(.034+.03*G)*He,0,0,0,4)):(Xr(pi.sanft[g],h,.056*He,1,0,0),G>.45?Xr(pi.sanft[g],h,(.02+.05*G)*He,0,G>.7?.5:0,0):G>.12&&Xr([[pi.sanft[g][0][0]-12,0,2]],h,(.03+.03*G)*He,0,0,0,4)))}else{let G=S.e,He=xe===1&&Tn,gt=(.3+.7*T)*(.6+G),nn=[1,0,0,G>.45?.45:0,.6,0,G>.45?.5:0,G>.7?.3:0][m];S.halt?(ie(ae,(m===0?.2:.06+.3*(G-.5))*gt,h),G>.93&&ie(ae,(.05+.3*(G-.5))*gt,h+k/2)):nn&&ie(ae,.34*nn*gt,h),m===0&&(He||G>.7)&&ae-12>=28&&ie(ae-12,.16*gt,h),Rt(re+(m%2?12:0),(.03+.05*G)*gt,h),G>.55&&Rt(re+12+[0,7,12,7][m%4],(.018+.03*G)*gt,h),G>.8&&Rt(re+(m%2?0:12),(.02+.03*G)*gt,h+k/2),G>.6&&(m%2&&Jn((.01+.03*G)*gt,h),G>.85&&Jn((.008+.02*G)*gt,h+k/2)),!B&&m%2===0&&pi.tasten[ee].forEach(Pn=>Dr(Pn,.02*gt,h,k*1.8)),m===0&&(le(re+12,(.026+.02*G)*gt,h,k*7.6,.2,4.5),S.halt?pi.halt.forEach((Pn,Ki)=>{le(Pn,(.045+.035*G)*gt,h,k*7.6,.1),Ki===2&&le(Pn+12,(.03+.03*G)*gt,h,k*7.6,.1)}):Xr(pi.episch[g],h,(.05+.05*G)*gt,0,He||G>.5?.55:0,He||G>.66?.5:0))}ge++}function f3(h,m,g){let b=k*2,S=pi.klang,T=Yi(ht[0]);h==="ring"?(ti(g),Gn(g),ge=0,xe=0,Te=g+.03,jt(0,g),pi.tasten&&S.slice(0,6).forEach((R,B)=>Dr(R,.034,g+.03+B*.09,3)),S.slice(0,6).forEach((R,B)=>le(R,(.06-.004*B)*(pi.tasten?.6:1),g+.02+B*.06,b*4.5,.35,3.8)),ie(T,.28,g+.02)):h==="muendung"?(tt=Math.max(tt,Math.min(8,m+1)),fp(g)):h==="zuenden2"?(un=1,ti(g),Gn(g),tt=0,Oe=3,ge=0,xe=0,Te=g+.03,jt(0,g),ie(T,.24,g+.02),le(S[0],.042,g+.02,b*4,.12,4),le(S[1],.03,g+.02,b*4,.12,4)):h==="bruch"?(ti(g),Gn(g),un=pi.hub,Oe=5,Xn=0,ge=0,xe=0,Tn=!0,Te=g+.02,Jt=Math.max(Jt,.8),ct=g+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>le(R[0],R[1],g+.015,b*3.2,.045,R[2])),T-12>=28&&ie(T-12,.2,g+.015),qr(g,.04)):h==="werk"&&(ti(g),Gn(g),Xn=m+1,ge=0,xe=0,Tn=!1,Te=g+4*b,ct=0,xn=.42,_r(.45),jt(0,g),S.forEach((R,B)=>le(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][B],g+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][B])),ie(T,.46,g+.012),T-12>=28&&ie(T-12,.26,g+.012),pi.glocken.forEach((R,B)=>Et(qt(R)/un,[.09,.075,.065,.05][B],.015,5)),qr(g,.065))}let si=!Fe&&!_t?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ra.concat(Ol)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},gp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],ro=-99;function vp(h,m,g,b,S){let T=si.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],B=g*(m===0?1.25:m===4?1.1:.8);Dr(R,B,b,k*2.4),S>0&&Dr(R+12,B*S*.7,b,k*2)}function Ag(h,m,g,b,S){let T=gp[m%4][g];if(T<0||!(b>0))return;let R=si.tasten[h],B=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];Et(qt(B)/un,b,Math.max(0,S-f.currentTime),2.6,ln),Dr(B-12,b*(g%4===0?.55:.4),S,k*3)}function d3(h,m){let g=Math.max(m,Te);for(;g-k>m+.01;)g-=k;if(g<Xt+k*.9&&(g=Xt+k),g>m+k*6)return;Xt=g;let b=si.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,g-f.currentTime);Dr(b,.09,g,1.7),Dr(b-12,.04,g,1.5),Et(qt(b+12)/un,.075,S,3.2),Et(qt(b+19)/un,.028,S+k,2.4),h>=7&&Et(qt(b+24)/un,.03,S+2*k,3.2),ie(Yi(ht[de]||ht[0]),.06,g)}function p3(h){let m=ge%8,g=(ge>>3)%8,b=g%4;m===0&&g===0&&xe++;let S=mp(),T=Jt,R=1-.7*gn,B=Oe===5?si.hub:1;un!==B&&m===0&&(un=B,de=-1);let W=S.m===3&&S.e>.55,ee=S.m<2?0:S.halt||W?si.dom:si.folge[b],re=ht[ee],ae=Yi(re);if(m===0&&ee!==de&&jt(ee,h),m===0){let G=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(G-xn)>.03&&(xn=G,_r(S.m===5?.5:1.1))}if(S.m===0)m===0&&ie(ae,.04,h);else if(S.m===1)m===0&&(ie(ae,.05+.07*T,h),le(re+12,.018+.012*mn,h,k*7,.3,3.4)),m%2===0&&mn>.3&&Dr(si.tasten[0][(m>>1)%3],.01+.014*mn,h,k*2.4);else if(S.m===2){let G=Oe===3,He=G?.82+.04*tt:.9,gt=(.6+.4*T)*He;vp(ee,m,(.02+.012*T)*He,h,0),m===0&&(le(re+12,.02*gt,h,k*7.6,.3,3.4),G&&ie(ae,(.05+.06*T)*He,h),Xr(si.mel[g],h,(.056+.028*T)*He,si.wie,si.wie?G&&tt>=4?.35:0:G&&tt>=6?.4:0,si.wie||G&&tt>=3?.4:.22,3.2)),G&&tt>=2&&Rt(re+(m%2?12:0),(.006+.004*tt+.016*T)*He,h),G&&tt>=5&&m===4&&ie(ae,.045*He,h)}else if(S.m===3){let G=S.e,He=(.55+.45*T)*(1.15+.75*G)*(si.wie?1.35:1);if(m===0||m===4||G>.5&&(m===3||m===6)?ie(ae,((m===0?.12:.07)+.16*G)*He,h):G>.72&&ie(ae,(.04+.5*(G-.72))*He,h),G>.86&&ie(ae,(.04+.45*(G-.72))*He,h+k/2),Rt(re+(m%2?12:0),(.03+.06*G)*He,h),G>.4&&Rt(re+12+[0,7,12,7][m%4],(.012+.035*G)*He,h),G>.82&&Rt(re+(m%2?0:12),(.02+.03*G)*He,h+k/2),G>.3&&(Jn((.01+.03*G)*He,h),G>.6&&Jn((.006+.022*G)*He,h+k/2)),vp(ee,m,(.022+.014*G)*He,h,G>.3?G:0),!W)m===0&&(le(re+12,(.03+.03*G)*He,h,k*7.6,.25,3.8),Xr(si.mel[g],h,(.06+.04*G)*He,si.wie,si.wie?0:.3+.5*G,.4,3.4),si.wie&&G>.15&&Xr(si.mel[g],h,(.02+.07*G)*He,0,G>.35?.5:0,0,3.4));else{let gt=Math.min(3,Math.floor((G-.55)/.45*4));if(gt!==on||m===0&&h-Gt>k*3.5){let nn=gt!==on,Pn=k*(nn&&m?5:7.5),Ki=si.steig[gt];on=gt,Gt=h,le(Ki,(.065+.045*G)*He,h,Pn,.1),le(Ki-12,(.04+.03*G)*He,h,Pn,.1,4.2),nn&&Et(qt(Ki+12)/un,.04,Math.max(0,h-f.currentTime),2.4,ln),gt>=2&&le(si.halt[0]-12,.04*He,h,Pn,.12,4),gt===3&&si.halt.forEach(k3=>le(k3,.044*He,h,Pn,.12))}}}else if(S.m===4){let G=S.e,He=xe===1&&Tn,gt=(.3+.7*T)*(.75+1.25*G),nn=[1,0,0,G>.45?.45:0,.6,0,G>.45?.5:0,G>.7?.3:0][m];S.halt?(ie(ae,(m===0?.2:.06+.3*(G-.5))*gt,h),G>.93&&ie(ae,(.05+.3*(G-.5))*gt,h+k/2)):nn&&ie(ae,.34*nn*gt,h),m===0&&(He||G>.7)&&ae-12>=28&&ie(ae-12,.16*gt,h),Rt(re+(m%2?12:0),(.03+.05*G)*gt,h),G>.55&&Rt(re+12+[0,7,12,7][m%4],(.018+.03*G)*gt,h),G>.8&&Rt(re+(m%2?0:12),(.02+.03*G)*gt,h+k/2),G>.6&&(m%2&&Jn((.01+.03*G)*gt,h),G>.85&&Jn((.008+.02*G)*gt,h+k/2)),S.halt||vp(ee,m,.026*gt,h,.7),m===0&&(le(re+12,(.02+.014*G)*gt,h,k*7.6,.2,3.6),S.halt?si.halt.forEach((Pn,Ki)=>{le(Pn,(.045+.035*G)*gt,h,k*7.6,.1),Ki===2&&le(Pn+12,(.03+.03*G)*gt,h,k*7.6,.1)}):Xr(si.mel[g],h,(.052+.05*G)*gt,0,He||G>.5?.55:.25,He||G>.66?.5:.28))}else{let G=p(0,8*k,h-ro),He=(.62+.38*T)*R*(.4+.6*G);Ag(ee,g,m,.085*He,h),m===0&&(le(re+12,.019*He,h,k*7.6,.4,3.2),Dr(si.tasten[ee][0],.032*He,h,k*6),Dr(si.tasten[ee][2],.022*He,h,k*6))}W||(on=-1),ge++}function m3(h,m,g){let b=k*2,S=si.klang,T=Yi(ht[0]);h==="ring"?(ti(g),Gn(g),ge=0,xe=0,Te=g+2*b,jt(0,g),S.slice(1,8).forEach((R,B)=>Dr(R,(si.wie?.05:.04)+.003*B,g+.03+B*.085,3.2)),Et(qt(S[8])/un,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,B)=>le(R,.034-.003*B,g+.02+B*.06,b*4,.35,3.6)),ie(T,.26,g+.02)):h==="muendung"?(tt=Math.max(tt,Math.min(8,m+1)),d3(m,g)):h==="zuenden2"?(un=1,ti(g),Gn(g),tt=0,Oe=3,ge=0,xe=0,Te=g+.03,jt(0,g),ie(T,.22,g+.02),le(S[0],.036,g+.02,b*4,.12,3.8),le(S[1],.026,g+.02,b*4,.12,3.8)):h==="bruch"?(ti(g),Gn(g),un=si.hub,Oe=5,Xn=0,ge=0,xe=0,Tn=!0,Te=g+.02,Jt=Math.max(Jt,.8),ct=g+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>le(R[0],R[1],g+.015,b*3.2,.045,R[2])),T-12>=28&&ie(T-12,.2,g+.015),qr(g,.04)):h==="werk"&&(ti(g),Gn(g),Xn=m+1,ge=0,xe=0,Tn=!1,Te=g+2*b,ct=0,ro=g,xn=.1,_r(.45),jt(0,g),S.forEach((R,B)=>le(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][B],g+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][B])),ie(T,.46,g+.012),T-12>=28&&ie(T-12,.26,g+.012),si.glocken.forEach((R,B)=>Et(qt(R)/un,[.09,.075,.065,.05][B],.015,5)),qr(g,.065))}let Rg=Math.pow(2,2/12);function g3(h,m){let g=Math.max(m,Te);for(;g-k>m+.01;)g-=k;if(g<Xt+k*.9&&(g=Xt+k),g>m+k*6)return;Xt=g;let b=si.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,g-f.currentTime);le(b,.062,g,.9,.025,5),le(b-12,.03,g,.8,.03,4.4),Et(qt(b+12)/un,.07,S,2.8),h>=7&&Et(qt(b+19)/un,.03,S+k,2.6),ie(Yi(ht[de]||ht[0]),.09,g)}function v3(h){let m=ge%8,g=(ge>>3)%8,b=g%4;m===0&&g===0&&xe++;let S=mp(),T=Jt,R=1-.7*gn,B=Oe===5&&Xn>=2?Rg:1;un!==B&&m===0&&(un=B,de=-1);let W=Oe===4&&Nn>.55,ee=Oe===5&&S.m===4&&S.halt,re=Oe===0||Oe===2?0:W||ee?1:b,ae=ht[re];if(m===0&&re!==de&&jt(re,h),m===0){let G=Oe<4?.45:Oe===4?.4+.22*Nn:S.m===4?.34+(lt?.32:.22)*S.e:.12;Math.abs(G-xn)>.03&&(xn=G,_r(S.m===5?.5:1.1))}if(Oe===0)m===0&&ie(41,.04,h);else if(Oe===1)m===0&&(ie(ae,.07+.1*T,h),le(ae+12,.023+.016*mn,h,k*7,.3),le(ae+19,.011+.01*mn,h,k*7,.4)),T>.12&&Rt(ae+(m%2?12:0),.02+.035*T,h);else if(Oe===2){let G=p(X.ring[0],X.zuend,Cn);m%2===0&&ie(m%4?36:41,.06+.2*G,h),Rt(41+(m%2?12:0),.03+.05*G,h),m===0&&le(60,.04+.03*G,h,k*7,.2)}else if(Oe===3){let G=.86+.035*tt;m===0?ie(ae,(.14+.1*T)*G,h):m===4&&ie(ae,(.06+.06*T)*G,h),Rt(ae+[0,12,7,12][m%4],(.028+.04*T)*G,h),m===0&&(le(ae+12,.02*G,h,k*7.5,.25,3.6),sr(b,h,k*2,(.056+.03*T)*G,g===0||tt>=3,lt&&tt>=6,Ra))}else if(Oe===4){let G=Nn,He=lt?1.08+.32*G:1;m===0||m===4||G>.5&&(m===3||m===6)?ie(ae,((m===0?.2:.12)+.14*G)*He,h):G>.72&&ie(36,(.05+.5*(G-.72))*He,h),G>.84&&ie(36,(.04+.45*(G-.72))*He,h+k/2),Rt(ae+(m%2?12:0),(.045+.05*G)*He,h),G>.3&&(Jn(.012+.035*G,h),Jn(.008+.025*G,h+k/2)),lt&&G>.4&&Rt(ae+12+[0,7,12,7][m%4],(.018+.04*G)*He,h+k/2);let gt=Math.min(3,Math.floor(G*4));if(gt!==on||m===0&&h-Gt>k*3.5){let nn=gt!==on,Pn=k*(nn&&m?5:7.5),Ki=[67,72,74,76][gt];on=gt,Gt=h,le(Ki,(.06+.04*G)*He,h,Pn,.1),lt&&(le(Ki-12,(.04+.03*G)*He,h,Pn,.1,4.4),gt>=1&&le(48,.04*He,h,Pn,.12,4.6),nn&&ie(36,.3*He,h)),gt===3&&(le(72,.042*He,h,Pn,.12),le(67,.042*He,h,Pn,.12),le(60,.036*He,h,Pn,.12),lt&&le(79,.03*He,h,Pn,.12))}}else if(S.m===4){let G=S.e,He=xe===1&&Tn&&g<4,gt=g<4,nn=(.3+.7*T)*R*(lt?.82+.78*G:.72+.62*G),Pn=[.42,0,0,G>.5?.22:.14,.28,0,.2,G>.7?.24:.1][m];ee?(ie(36,(m===0?.22:.06+.34*(G-.5))*nn,h),(G>.93||lt)&&ie(36,(.04+.3*(G-.5))*nn,h+k/2)):Pn&&ie(ae,Pn*1.1*nn,h),m===0&&!ee&&(He||G>.7||lt)&&ie(ae-12,.17*nn,h),Rt(ae+[0,12,7,12][m%4],(.03+.05*G)*nn,h),G>(lt?.5:.62)&&Rt(ae+12+[0,7,12,7][m%4],(.016+.03*G)*nn,h+k/2),G>.6&&(m%2&&Jn((.01+.03*G)*nn,h),G>.85&&Jn((.008+.02*G)*nn,h+k/2)),m===0&&(le(ae+12,(.026+.02*G)*nn,h,k*7.5,.2,4.5),lt&&le(ae+19,(.014+.014*G)*nn,h,k*7.5,.25,4.2),ee?([60,64,67].forEach(Ki=>le(Ki,(.045+.035*G)*nn,h,k*7.5,.1)),le(76,(.03+.03*G)*nn,h,k*7.5,.1),lt&&le(79,(.024+.02*G)*nn,h,k*7.5,.1)):sr(b,h,k*2,(.05+.042*G)*nn,gt||He,!gt||He||lt&&G>.5,gt?Ra:Ol))}else{let G=p(0,8*k,h-ro),He=(.62+.38*T)*R*(.4+.6*G);Ag(re,g,m,(lt?.078:.068)*He,h),m===0&&(le(ae+12,.021*He,h,k*7.6,.4,3.2),le(ae+24,.011*He,h,k*7.6,.5,3.2))}Oe!==4&&(on=-1),ge++}function x3(h,m,g){let b=k*2;if(h==="ring")si.klang.slice(0,6).forEach((S,T)=>Dr(S,.034,g+.03+T*.09,3)),si.klang.slice(0,6).forEach((S,T)=>le(S,(.05-.004*T)*.7,g+.02+T*.06,b*4,.35,3.8)),ie(41,.26,g+.02);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),g3(m,g);else if(h==="zuenden2")un=1,ti(g),Gn(g),tt=0,Oe=3,ge=0,xe=0,Te=g+.03,Jt=Math.max(Jt,.7),ct=g+4*b,ie(29,.28,g+.02);else if(h==="bruch"){let S=g+(lt?4:2)*b;if(un=1,ti(g),Gn(g),Oe=5,Xn=0,ge=0,xe=0,Tn=!0,Te=S,Jt=Math.max(Jt,lt?.85:.8),ct=S+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),!lt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>le(T[0],T[1],g+.015,b*2.3,.045,T[2])),ie(41,.3,g+.015),ie(41,.15,g+b),Rt(41,.07,g+b),ie(48,.2,g+1.5*b),Rt(48,.08,g+1.5*b),ie(48,.25,g+1.75*b),Rt(53,.09,g+1.75*b),Aa(.035,g+.9*b,1.05*b);else{xn=.66,_r(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>le(R[0],R[1],g+.015,b*1.8,.045,R[2])),ie(41,.34,g+.015),ie(29,.22,g+.015),qr(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let B=g+R[1]*b;le(R[0],R[3],B,R[2]*b*.95,.04,4.6),le(R[0]-12,R[3]*.6,B,R[2]*b*.95,.05,4.6),ie(R[0]===60?36:41,.2+.06*R[1],B),Rt(R[0]-24,.07,B)}),le(53,.04,g+2*b,b*.95,.05,5),le(41,.04,g+2*b,b*.95,.05,5.5);let T=g+3*b;jt(1,T),le(72,.09,T,b*.98,.04,4.4),le(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>le(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ie(36,.14+.07*R,T+R*k/2),Rt(36+(R%2?12:0),.06+.012*R,T+R*k/2);Aa(.04,T+.05,b*.9)}}else h==="werk"&&(ti(g),Gn(g),Xn=m+1,un=m?Rg:1,ge=0,xe=0,Tn=!1,Te=g+2*b,ct=0,ro=g,xn=.12,_r(.45),jt(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>le(S[0],S[1]*(lt?1.12:1),g+.012,b*2.6,.04,S[2])),ie(41,.42,g+.012),ie(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>Et(qt(S[0])/un,S[1],.015,4.5)),qr(g,.06))}let ar=be?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ra.concat(Ol)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][tn-1]:null;function xr(h,m,g){let b=ar.pc[h],S=[];for(let T=m;T<=g;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function Cg(h,m,g,b){let S=ar.pc[h];return xr(h,m,g).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function Zr(h,m,g,b,S){if(ln.length>80){let nn=f?f.currentTime:0;ln=ln.filter(Pn=>Pn.bis>nn)}if(!ze||pe||!(m>0))return;m*=1.5;let T=Re(g),R=qt(h),B=S||.25,W=Math.max(.4,b||2),ee=f.createGain();ee.gain.setValueAtTime(1e-4,T),ee.gain.linearRampToValueAtTime(m,T+B),ee.gain.setTargetAtTime(1e-4,T+W,.4);let re=f.createBiquadFilter();re.type="lowpass",re.frequency.value=Math.min(2800,R*5),re.Q.value=.3;let ae=f.createBiquadFilter();ae.type="peaking",ae.frequency.value=780,ae.Q.value=1.4,ae.gain.value=7;let G=f.createBiquadFilter();G.type="peaking",G.frequency.value=1180,G.Q.value=1.8,G.gain.value=5,re.connect(ae),ae.connect(G),G.connect(ee),(u?[-7,7]:[-10,0,10]).forEach(function(nn){let Pn=f.createOscillator(),Ki=f.createGain();Pn.type="sawtooth",Pn.frequency.value=R,Pn.detune.value=nn,Ki.gain.value=u?.5:.36,Pn.connect(Ki),Ki.connect(re),Pn.start(T),Pn.stop(T+W+1.8)});let He=f.createGain();ee.connect(He),ln.push({g:He,von:T,bis:T+W+1.8});let gt=f.createGain();gt.gain.value=.45,He.connect(gt),gt.connect(L),He.connect(Z)}function or(h,m){if(!ze||pe||!(h>0))return;h*=1.5;let g=Re(m),b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.value=qt(ar?ar.tr:29),S.gain.setValueAtTime(1e-4,g),S.gain.exponentialRampToValueAtTime(h,g+.006),S.gain.exponentialRampToValueAtTime(1e-4,g+.95);let T=f.createGain();T.gain.value=.3,b.connect(S),S.connect(L),S.connect(T),T.connect(Z),b.start(g),b.stop(g+1);let R=f.createBufferSource(),B=f.createBiquadFilter(),W=f.createGain();R.buffer=Ir,B.type="lowpass",B.frequency.value=520,B.Q.value=.6,W.gain.setValueAtTime(h*.9,g),W.gain.exponentialRampToValueAtTime(1e-4,g+.28),R.connect(B),B.connect(W),W.connect(L),W.connect(T),R.start(g),Fr(S,g,g+1),Fr(W,g,g+.3)}function Ur(h,m,g,b){if(!ze||pe||!(h>0))return;let S=Re(m),T=g||2.6,R=f.createBufferSource(),B=f.createBiquadFilter(),W=f.createBiquadFilter(),ee=f.createGain();R.buffer=zr,R.loop=!0,B.type="highpass",B.frequency.value=3e3,W.type="lowpass",W.frequency.value=8e3,ee.gain.setValueAtTime(1e-4,S),b?(ee.gain.exponentialRampToValueAtTime(h,S+b),ee.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(ee.gain.exponentialRampToValueAtTime(h,S+.012),ee.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(B),B.connect(W),W.connect(ee),ee.connect(L),ee.connect(Z),R.start(S),R.stop(S+(b?b+.2:T+.1)),Fr(ee,S,S+(b||T))}function Ca(h,m,g,b){if(!ze||pe||!(m>0))return;m*=2;let S=Re(g),T=qt(h),R=f.createGain(),B=f.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(m,S+.006),R.gain.exponentialRampToValueAtTime(m*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+k*.9),B.type="lowpass",B.Q.value=2,B.frequency.value=Math.min(3e3,500+2400*(b||.3)),B.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(re){let ae=f.createOscillator(),G=f.createGain();ae.type=re[0],ae.frequency.value=T,ae.detune.value=re[1],G.gain.value=re[2],ae.connect(G),G.connect(B),ae.start(S),ae.stop(S+k+.1)});let W=f.createGain();W.gain.value=.5,R.connect(W),W.connect(L);let ee=f.createGain();ee.gain.value=.5,R.connect(ee),ee.connect(Z),Fr(R,S,S+k)}function Pg(h,m,g){let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=zr,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(g,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(S),S.connect(T),T.connect(L),T.connect(Z),b.start(h),b.stop(m+.15)}function y3(h,m){let g=Te;for(;g-k>m+.14;)g-=k;for(;g<m+.14;)g+=k;if(g<Xt+2*k&&(g=Xt+2*k),g>m+6*k)return;Xt=g;let b=Math.max(0,ge+Math.round((g-Te)/k)),S=Oe===3?(b>>3)%4:de>=0&&de<4?de:0,T=xr(S,55,86),R=T[Math.min(T.length-1,h)],B=ht[S],W=ar.stil;Pg(m,g,.028+.004*h),ie(Yi(B),.1+.01*h,g),W!=="weite"&&or(.08+.012*h,g),Zr(R,.05+.004*h,g,k*6,.03),Zr(R-12,.024,g,k*6,.05),le(R,.03+.003*h,g,k*3,.05,3),W==="trailer"&&le(Yi(B)+12,.05,g,k*2.5,.03,3.4),W==="puls"&&(Ca(R,.05,g,.6),Ca(R-12,.035,g+k,.4)),qr(g,.012+.002*h)}function so(h,m,g,b,S,T){let R=ar.stil;if(R==="trailer")Rt(b+12+O0[m],S*hp[m],h),T&&Rt(b+12+O0[m],S*.5,h+k/2);else if(R==="puls"){let B=xr(g,57,76),W=.25+Math.min(.45,S*8);Ca(B[[0,1,2,1,3,2,1,2][m]%B.length],S*(m%4===0?1.25:1),h,W),T&&Ca(B[[2,3,1,3,4,3,2,0][m]%B.length],S*.7,h+k/2,W)}else R==="weite"?(Rt(b+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&Rt(b+24,S*.4,h+k/2)):(Rt(b+[0,12,7,12][m%4],S,h),T&&Rt(b+12+[0,7,12,7][m%4],S*.55,h+k/2))}function Lg(h,m,g,b,S){let T=k*2;ar.mel[h%8].forEach(function(R){let B=m+R[1]*T,W=R[2]*T*.95,ee=R[0]+ar.okt;le(ee,g,B,W,.06,ar.hf),b&&le(ee-12,g*b,B,W,.06,4.2),S&&le(ee+12,g*S,B,W,.08,3),ar.stil==="puls"&&S&&Ca(R[0],g*.5,B,.5)})}function _3(h,m,g,b,S,T){let R=.8+.03*tt,B=Yi(S);if(m===0?ie(B,(.12+.08*T)*R,h):m===4&&tt>=2&&ie(B,(.05+.05*T)*R,h),tt>=4&&m===0&&or(.08*R,h),tt>=6&&m===4&&or(.05*R,h),so(h,m,b,S,(.012+.0035*tt+.014*T)*R,tt>=5),tt>=6&&m%2&&Jn(.008+.002*tt,h),m===0){let W=xr(b,55,86),ee=Math.min(tt,u?3:6);for(let re=Math.max(0,tt-ee);re<tt;re++)Zr(W[Math.min(W.length-1,re)],.012+.0015*tt,h,k*7.6,.2);le(S+12,.018*R,h,k*7.5,.25,3.4),Lg(g,h,(.042+.022*T)*R,tt>=7?.4:0,0)}}function b3(h,m,g){let b=ar.dom,S=ht[b],T=Yi(S),R=1+.7*g,B=ar.stil;if((m%2===0||g>.35)&&ie(T,((m===0?.16:m%2?.05:.09)+.14*g)*R,h),g>.62&&ie(T,(.03+.3*(g-.62))*R,h+k/2),g>.86&&(ie(T,(.03+.3*(g-.62))*R,h+k/4),ie(T,(.03+.3*(g-.62))*R,h+3*k/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&or((.1+.14*g)*R,h),Rt(S+(m%2?12:0),(.03+.05*g)*R,h),g>.3&&Rt(S+12+[0,7,12,7][m%4],(.014+.035*g)*R,h+k/2),B==="puls"){let ee=xr(b,57,76);Ca(ee[m%ee.length],(.02+.04*g)*R,h,.3+.6*g),g>.4&&Ca(ee[(m+2)%ee.length],(.015+.03*g)*R,h+k/2,.3+.6*g)}g>.25&&(Jn((.008+.03*g)*R,h),g>.55&&Jn((.006+.022*g)*R,h+k/2));let W=Math.min(3,Math.floor(g*4));if(W!==on||m===0&&h-Gt>k*3.5){let ee=W!==on,re=k*(ee&&m?5:7.5),ae=ar.steig[W];on=W,Gt=h,le(ae,(.055+.04*g)*R,h,re,.08,3.6),le(ae-12,(.035+.03*g)*R,h,re,.08,4),ee&&(ie(T,.22*R,h),or(.16*R,h))}m===0&&(xr(b,55,84).slice(0,u?3:6).forEach((ee,re)=>Zr(ee,(.014+.03*g)*(1-.06*re),h,k*7.8,.15)),le(S,(.03+.03*g)*R,h,k*7.6,.1,4.2),g>.5&&Ur(.008+.045*(g-.5),h,0,k*7.9))}function M3(h,m,g,b,S,T){let R=ht[b],B=Yi(R),W=ar.stil,ee=(.6+.4*Jt)*(1.05+.6*S)*(T?1.2:1),re=W==="puls"?[1,0,.75,0,1,0,.75,0]:W==="trailer"?[1,0,0,.6,0,0,.8,0]:W==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];re[m]&&or(.16*re[m]*ee,h),W==="trailer"&&S>.7&&m===7&&(or(.07*ee,h),or(.1*ee,h+k/2));let ae=[.32,0,0,.12,.22,0,.16,.1][m];W==="puls"?m%4===2&&ie(B,.12*ee,h):ae&&ie(B,ae*ee,h),m===0&&B-12>=28&&ie(B-12,(T?.2:.12)*ee,h),so(h,m,b,R,(.03+.03*S)*ee,!0),(W==="puls"||S>.6)&&m%2&&Jn((.01+.02*S)*ee,h),m===0&&(xr(b,55,84).slice(0,u?3:6).forEach((G,He)=>Zr(G,(.018+.022*S)*ee*(1-.06*He),h,k*7.8,.12)),le(R,(.035+.02*S)*ee,h,k*7.6,.1,4.4),le(R+7,(.02+.012*S)*ee,h,k*7.6,.12,4),W==="trailer"&&g%2===0&&le(B,.05*ee,h,k*3,.03,3.2),Lg(g,h,(.055+.035*S)*ee,.55,S>.55||T?.3:0),g%4===0&&Ur((T&&g===0?.045:.02)*ee,h,2.4)),m===6&&g%4===3&&Ur(.012+.02*S,h,0,k*1.9)}function S3(h,m,g,b,S){let T=p(0,8*k,h-ro),R=(.62+.38*Jt)*(1-.7*gn)*(.4+.6*T),B=gp[g%4][m];if(B>=0){let W=xr(b,74,92);Et(qt(W[B%W.length])/un,.055*R,Math.max(0,h-f.currentTime),2.6,ln)}m===0&&(le(S+12,.018*R,h,k*7.6,.4,3.2),xr(b,60,72).slice(0,3).forEach(W=>Zr(W,.011*R,h,k*7.6,.5))),ar.stil==="puls"&&m%2===0&&Ca(xr(b,57,70)[(m>>1)%3],.012*R,h,.2)}function w3(){let h=Cn;if(h<X.werk1[0]-.01?Xn=0:h>X.werk2[1]+.012?Xn=2:h>X.werk1[1]+.012?Xn=h<X.werk2[0]-.01?1:Math.max(1,Xn):Xn=Math.min(1,Xn),Oe<4)return{m:Oe,e:0,bau:-1};if(Oe===4)return{m:3,e:Nn,bau:Nn};if(Xn===0){let m=_((h-Ne)/(dp-Ne),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(Xn===1&&h>X.werk1[2]){let m=_((h-X.werk1[2])/(pp-X.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let xp=-1;function E3(h){let m=w3();ge%8===0&&m.m===6&&xp===5&&(ge=0,xe=0,or(.2,h),ie(Yi(ht[0]),.2,h),Ur(.03,h,2.4)),xp=m.m;let g=ge%8,b=(ge>>3)%8,S=b%4,T=Jt;g===0&&b===0&&xe++,un!==1&&g===0&&(un=1,de=-1);let R=Oe===0||Oe===2?0:m.bau>=0?ar.dom:S,B=ht[R];if(g===0){let W=Oe<3?.4:Oe===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(W-xn)>.03&&(xn=W,_r(m.m===5?.5:1.1))}if(g===0&&R!==de&&jt(R,h),Oe===0)g===0&&ie(Yi(ht[0]),.04,h);else if(Oe===1)g===0&&(ie(Yi(B),.06+.08*T,h),le(B+12,.02+.014*mn,h,k*7,.3,3.2),Zr(B+24,.008+.01*mn,h,k*7.6,.5)),T>.12&&g%2===0&&Rt(B+12,.015+.025*T,h);else if(Oe===2){let W=p(X.ring[0],X.zuend,Cn),ee=ht[ar.dom];g%2===0&&ie(Yi(g%4?ee:B),.06+.18*W,h),Rt(B+(g%2?12:0),.025+.045*W,h),g===0&&(le(B+19,.035+.03*W,h,k*7,.2,3.2),Zr(B+24,.012+.015*W,h,k*7.6,.4))}else Oe===3?_3(h,g,b,R,B,T):m.bau>=0?b3(h,g,m.bau):m.m===4||m.m===6?M3(h,g,b,R,m.e,xe===1&&Tn&&b<4):S3(h,g,b,R,B);m.bau<0&&(on=-1),ge++}function T3(h,m,g){let b=k*2,S=ar.stil,T=ht[0],R=Yi(T),B=R-12>=28?R-12:R;if(h==="ring")xr(0,T+12,T+36).slice(0,6).forEach((W,ee)=>{le(W,.032-.003*ee,g+.02+ee*.07,b*3.5,.3,3.4),Zr(W+12,.022,g+.05+ee*.09,b*3.5,.4)}),ie(R,.24,g+.02),qr(g+.02,.02);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),y3(Math.min(7,m),g);else if(h==="zuenden2")un=1,ti(g),Gn(g),tt=0,Oe=3,ge=0,xe=0,Te=g+.03,Jt=Math.max(Jt,.7),ct=g+4*b,ie(B,.28,g+.02),or(.16,g+.02);else if(h==="bruch"){let W=S==="puls"?1:S==="trailer"?2:4,ee=g+W*b,re=g+.015;if(un=1,ti(g),Gn(g),Oe=5,Xn=0,ge=0,xe=0,Tn=!0,Te=ee,Jt=Math.max(Jt,.85),ct=ee+8*b,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),xn=.6,_r(.25),Cg(0,B,T+40,u?7:10).forEach((ae,G)=>le(ae,G<2?.042:.03,re,b*Math.max(1.6,W*.95),.04,ae<50?5:4)),xr(0,T+12,T+40).slice(0,u?4:7).forEach(ae=>Zr(ae,.03,re,b*Math.max(1.5,W*.95),.04)),or(.5,re),ie(R,.36,re),B!==R&&ie(B,.24,re),Ur(.07,re,3.4),qr(g,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(G){let He=g+G[1]*b;le(G[0],G[3],He,G[2]*b*.95,.04,4.6),le(G[0]-12,G[3]*.6,He,G[2]*b*.95,.05,4.6),ie(G[0]===60?36:41,.2+.06*G[1],He),or(.12+.04*G[1],He)});let ae=g+3*b;jt(1,ae),le(72,.09,ae,b*.98,.04,4.4),le(60,.05,ae,b*.98,.05,4.6),[36,48,55,64].forEach(G=>le(G,.04,ae,b*.98,.05,5)),xr(1,55,79).forEach(G=>Zr(G,.022,ae,b*.98,.06));for(let G=0;G<4;G++)ie(36,.14+.07*G,ae+G*k/2),Rt(36+(G%2?12:0),.06+.012*G,ae+G*k/2);Ur(.05,ae+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(ae=>le(ae,.06,re,b*1.9,.05,3));for(let ae=0;ae<4;ae++)or(.1+.05*ae,g+b+ae*k/2),ie(R,.1+.05*ae,g+b+ae*k/2);Ur(.05,g+b,0,b*.97)}else if(S==="puls")xr(0,57,76).slice(0,2).forEach((ae,G)=>Ca(ae,.05,g+b/2+G*k/2,.7)),or(.14,g+b/2),Ur(.035,g+.1,0,b*.85);else{for(let ae=0;ae<18;ae++)ie(R,.05+.016*ae,g+b+ae*k/3);le(T+12,.05,g+b,b*3,.3,4),le(T+19,.04,g+b,b*3,.3,4),Ur(.06,g+b,0,b*2.97)}}else if(h==="werk"){ti(g),Gn(g),Xn=m+1,un=1,ge=0,xe=0,Tn=!1,Te=g+2*b,ct=0,ro=g,xn=.12,_r(.45),on=-1,xp=5,jt(0,g);let W=g+.012;Cg(0,T,T+40,u?7:10).forEach(ee=>le(ee,.03,W,b*2.6,.04,ee<50?5:3.8)),xr(0,T+12,T+36).slice(0,u?3:5).forEach(ee=>Zr(ee,.022,W,b*2.2,.04)),or(.42,W),ie(R,.36,W),B!==R&&ie(B,.2,W),Ur(.05,W,3),xr(0,76,92).slice(0,4).forEach((ee,re)=>Et(qt(ee)/un,[.08,.066,.056,.045][re],.015,4.5)),qr(g,.06)}}let yr=1,cu=0,zs=null,yp=0,V0=null,G0=null,_p=0,bp=0,Ig=0,$r=0,ao=0,Wo=-1,qo=0,A3=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],zg=.585,R3=2,Fg=.5,W0=.65;function Mp(h,m,g){let b=A3[h],S=[];for(let T=m;T<=g;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function C3(){let h=f.createBufferSource(),m=f.createBiquadFilter(),g=f.createBiquadFilter(),b=f.createGain();zs=f.createGain(),zs.gain.value=0,h.buffer=zr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,h.connect(m),m.connect(g),g.connect(zs);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(zs),b.gain.value=.3,zs.connect(L),zs.connect(b),b.connect(Z),h.start();let R=B=>{let W=f.createGain(),ee=f.createBiquadFilter(),re=f.createGain();return W.gain.value=0,ee.type="lowpass",ee.frequency.value=420,ee.Q.value=.4,ee.connect(W),B.forEach((ae,G)=>(u?[0]:[-6,6]).forEach(He=>{let gt=f.createOscillator(),nn=f.createGain();gt.type="sawtooth",gt.frequency.value=ae,gt.detune.value=He,nn.gain.value=[.5,.42,.3][G]*(u?1.6:1),gt.connect(nn),nn.connect(ee),gt.start()})),re.gain.value=.5,W.connect(re),re.connect(L),W.connect(Z),W.tp=ee,W};V0=R([73.42,110,146.83]),G0=R([65.41,98,130.81])}function P3(h,m,g){g>.03&&(g>.25||performance.now()-Ed<260)?cu=0:cu+=h;let b=cu<.45||m<ct?1:0;yr+=(b-yr)*(1-Math.exp(-h*(b>yr?14:2.6))),!b&&yr<.02&&(yr=0);{let B=yr<.5?1:0;B!==Sa&&(Sa=B,!ke&&ze&&L.gain.setTargetAtTime(Ai(),m,B?.9:.22))}let S=Cn;S<X.werk1[0]-.01?Xn=0:S>X.werk2[1]+.012?Xn=2:S>X.werk1[1]+.012?Xn=S<X.werk2[0]-.01?1:Math.max(1,Xn):Xn=Math.min(1,Xn);let T=0;if($r=0,ao=0,Oe===3?T=tt>=6?.1*(tt-5):0:Oe===4?T=.3+.7*Nn:Oe===5&&(Xn===0?(ao=_((S-zg)/(dp-zg),0,1),ao>0&&($r=1)):Xn===1?S<=X.werk1[2]?$r=2:($r=1,ao=_((S-X.werk1[2])/(pp-X.werk1[2]),0,1)):$r=2,$r===1&&(T=.8*ao)),Ig=T,!zs&&zr&&C3(),zs){let B=Math.pow(T,1.4)*yr;Math.abs(B-yp)>.006&&(yp=B,zs.gain.setTargetAtTime(R3*B*(M>=3?.35:1),m,.1));let W=M>=3?0:1,ee=Oe===4?Math.pow(_((Nn-.15)/.85,0,1),1.2)*yr*W:0,re=$r===1?Math.pow(ao,1.3)*yr*W:0;Math.abs(ee-_p)>.006&&(_p=ee,V0.gain.setTargetAtTime(Fg*ee,m,.09),V0.tp.frequency.setTargetAtTime(420+830*ee,m,.09)),Math.abs(re-bp)>.006&&(bp=re,G0.gain.setTargetAtTime(Fg*.85*re,m,.09),G0.tp.frequency.setTargetAtTime(420+700*re,m,.09))}let R=$r===2?.5:.4+.6*yr;Math.abs(R-xn)>.04&&(xn=R,_r(.8))}function L3(h,m,g){let b=k/2;Te<g-.5&&Go(g);let S=Te+Math.round((g+m-Te)/b)*b;for(;S<g+.004;)S+=b;S<Xt+k&&(S=Xt+k),Xt=S,tt=Math.max(tt,Math.min(8,h+1));let T=Math.max(0,ge+Math.round((S-Te)/k)),R=Oe===3?(T>>3)%4:de>=0&&de<4?de:0,B=Mp(R,55,86),W=B[Math.min(B.length-1,h)],ee=ht[R];return S-g>.07&&Pg(g,S,.02+.003*h),ie(Yi(ee),.1+.01*h,S),or(.08+.012*h,S),Zr(W,.05+.004*h,S,k*6,.03),Zr(W-12,.024,S,k*6,.05),le(W,.03+.003*h,S,k*3,.05,3),qr(S,.012+.002*h),S-g}function I3(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++;let b=h<ct?1:yr;if(vr!=="aus"&&Oe===5&&(b<=.08||Tg(h,m,g,b))){ge++;return}if(Oe===5&&$r){z3(h,m,b),ge++;return}Wo=-1,qo=0;let S=Nn,T=Oe===0||Oe===2||Oe===4&&S>.2,R=T?0:g,B=ht[R],W=Jt,ee=1-.7*gn;if(b<.03){Oe!==4&&(on=-1),ge++;return}if(m===0&&R!==de&&jt(R,h),Oe===0)m===0&&ie(38,.04*b,h);else if(Oe===1)m===0&&(ie(B,(.07+.1*W)*b,h),le(B+12,(.023+.016*mn)*b,h,k*7,.3)),W>.12&&Rt(B+(m%2?12:0),(.02+.035*W)*b,h);else if(Oe===2){let re=p(X.ring[0],X.zuend,Cn);m%2===0&&ie(m%4?45:38,(.06+.2*re)*b,h),Rt(38+(m%2?12:0),(.03+.05*re)*b,h),m===0&&le(57,(.04+.03*re)*b,h,k*7,.2)}else if(Oe===3)m===0?ie(B,(.16+.1*W)*b,h):m===4?ie(B,(.07+.06*W)*b,h):(tt>=6&&m===6||tt>=7&&m===3||tt>=8&&(m===2||m===7))&&ie(B,(.045+.012*(tt-5)+.04*W)*b,h),Rt(B+(m%2?12:0),(.03+.04*W)*b,h),m===0&&tt>=3&&le(B+12,(.01+.002*tt)*b,h,k*7.5,.3),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,(.05+.03*W+.004*tt)*b,tt>=7);else if(Oe===4){let re=(.9+.7*S)*b;m===0||m===4||S>.15&&(m===3||m===6)?ie(B,((m===0?.2:.12)+.14*S)*re,h):S>.3&&ie(38,W0*(.05+.3*(S-.3))*re,h),S>.55&&ie(38,W0*(.04+.4*(S-.55))*re,h+k/2),Rt(B+(m%2?12:0),(.045+.05*S)*re,h),S>.45&&Rt(B+12+(m%2?0:7),(.012+.03*S)*re,h+k/2),M>=3&&(Ug(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Pa(50,(.03+.3*(S-.45))*b,h+k/2)),S>.3&&(Jn((.008+.02*S)*b,h),Jn((.005+.015*S)*b,h+k/2));let ae=Math.min(3,Math.floor(S*4));if(ae!==on||m===0&&h-Gt>k*3.5){let G=ae!==on;on=ae,Gt=h,le([69,72,74,76][ae],(.06+.04*S)*re,h,k*(G&&m?5:7.5),.1),le([57,60,62,64][ae],(.03+.025*S)*re,h,k*(G&&m?5:7.5),.1,4),ae===3&&(le(64,.05*re,h,k*7.5,.12),le(57,.05*re,h,k*7.5,.12))}}else if(M>=3)B3(h,m,g,b);else{let re=(.25+.75*W)*ee*b,ae=[.4,0,0,.16,.28,0,.2,0][m],G=xe===1&&Tn;ae&&(gn<.6||m===0)&&ie(B,ae*re,h),G&&m===0&&ie(B-12,.19*re,h),gn<.6&&Rt(B+(m%2?12:0),(.03+.05*W)*ee*b,h),m===0&&(xe%2===1&&gn<.5?sr(g,h,k*2,(.05+.05*W)*ee*b,!0,G):le(B+24,(.035+.02*W)*ee*b,h,k*7.5,.25)),xe%2===0&&(m===2||m===5)&&gn<.6&&Et(Ye[4+ge*3%6],.03*re,Math.max(0,h-f.currentTime),2)}Oe!==4&&(on=-1),ge++}function z3(h,m,g){let b=ge>>3,S=Jt;if($r===1){if(qo=0,g<.03)return;let ae=ao;g*=.85+.75*ae,Wo<0&&(Gn(h),jt(3,h)),m%4===0?ie(36,((m===0?.15:.09)+.13*ae)*g,h):(m%2===0?ae>.15:ae>.4)&&ie(36,W0*(.035+.15*ae)*g,h),ae>.55&&ie(36,W0*(.035+.4*(ae-.55))*g,h+k/2),Rt(36+(m%2?12:0),(.035+.05*ae)*g,h),ae>.35&&Rt(48+(m%2?0:7),(.012+.03*ae)*g,h+k/2),M>=3&&(Ug(ae>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(ae,1.2))*g,h),M===5&&ae>.45&&Pa(50,(.03+.25*(ae-.45))*g,h+k/2));let G=Xn?[67,69,70,72]:[62,64,65,67],He=Math.min(3,Math.floor(ae*4));if(He!==Wo||m===0&&h-Gt>k*3.5){let gt=He!==Wo,nn=k*(gt&&m?5:7.5);Wo=He,Gt=h,le(G[He],(.05+.035*ae)*g,h,nn,.1),le(G[He]-12,(.03+.02*ae)*g,h,nn,.1,4),le(48,(.03+.02*ae)*g,h,nn,.15,4)}return}Wo=-1,m===0&&(yr<.5&&h>=ct?qo++:qo=0);let T=Math.max(g,1-p(8,16,qo)),R=p(0,8*k,h-ro),B=1.35*(.7+.3*S)*(1-.6*gn)*(.45+.55*R)*T;if(B<.02)return;let W=[2,3,0,1][b%4],ee=ht[W],re=(b>>2)%4;if(m===0&&(W!==de&&jt(W,h),le(ee+12,.02*B,h,k*7.6,.4,3.2),le(ee+19,.011*B,h,k*7.6,.5,3),b%2===0&&ie(Yi(ee),.045*B,h)),re%2===0){let ae=gp[(b+re)%4][m];if(ae>=0){let G=Mp(W,74,92);Et(qt(G[ae%G.length])/un,.05*B,Math.max(0,h-f.currentTime),2.6,ln)}}else m===0&&(re===1?Ra:Ol)[b%4].forEach(ae=>Et(qt(ae[0]+12)/un,.055*B,Math.max(0,h+ae[1]*k*2-f.currentTime),3,ln))}function F3(h,m,g){if((h==="bruch"||h==="werk")&&(zs&&([zs,V0,G0].forEach(R=>{R.gain.cancelScheduledValues(g),R.gain.setTargetAtTime(0,g,.025)}),yp=_p=bp=0),Wo=-1,cu=0),h==="muendung")return tt=Math.max(tt,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let R=k*2,B=g+2*R,W=g+.015,ee=M===4;if(ti(g),Gn(g),Oe=5,ge=0,xe=0,Tn=!0,Te=B,Jt=Math.max(Jt,.8),ct=B+8*R,on=-1,fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(ee?2:0,g),(ee?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((re,ae)=>le(re,.052-.003*ae,W,R*1.3,.03,3.6)),ie(ee?41:38,.34,W),or(.4,W),Ur(.05,W,3),M===3)[62,64,65,67,69,70,72,74].forEach((re,ae)=>Rt(re,.045+.006*ae,g+R+ae*k/4)),ie(45,.2,g+1.5*R),ie(45,.25,g+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(re=>{le(re[0],.06,g+re[1]*R,k*.9,.03,3.4),Pa(48,.12+.05*re[1],g+re[1]*R)});else for(let re=0;re<8;re++)Pa(re<4?43:50,.07+.025*re,g+R+re*k/4);return Aa(.03,g+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=k*2,S=g+.012,T=m?.95:.87;return ti(g),Gn(g),Xn=m+1,$r=2,ge=0,xe=0,Tn=!1,Te=g+2*b,Jt=Math.max(Jt,.6),ct=g+6*b,ro=g,qo=0,jt(2,g),xn=.5,_r(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>le(R[0],R[1]*T,S,b*(M>=3?1.5:2.6),.04,R[2])),ie(41,.4*T,S),M<3&&ie(29,.22*T,S),or(.4*T,S),M>=3&&Ur(.04*T,S,2.6),[77,81,84,89].forEach((R,B)=>Et(qt(R)/un,[.085,.07,.06,.045][B]*T,.015,4.5)),qr(g,.055),!0}function Pa(h,m,g){if(!ze||pe||!(m>0))return;m*=1.4;let b=Re(g),S=qt(h),T=f.createOscillator(),R=f.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let B=f.createGain();B.gain.value=.35,T.connect(R),R.connect(L),R.connect(B),B.connect(Z),T.start(b),T.stop(b+.45);let W=f.createBufferSource(),ee=f.createBiquadFilter(),re=f.createGain();W.buffer=Ir,ee.type="bandpass",ee.frequency.value=Math.min(1400,S*4),ee.Q.value=.8,re.gain.setValueAtTime(m*.8,b),re.gain.exponentialRampToValueAtTime(1e-4,b+.12),W.connect(ee),ee.connect(re),re.connect(L),re.connect(B),W.start(b),Fr(R,b,b+.45),Fr(re,b,b+.15)}function Hl(h,m,g){if(!ze||pe||!(m>0))return;m*=3;let b=Re(g),S=qt(h),T=f.createGain(),R=f.createBiquadFilter(),B=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,B.type="highpass",B.frequency.value=140,R.connect(B),B.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(re){let ae=f.createOscillator(),G=f.createGain();ae.type="sawtooth",ae.frequency.value=re[0],ae.detune.value=re[2],G.gain.value=re[1],ae.connect(G),G.connect(R),ae.start(b),ae.stop(b+.22)});let W=f.createGain();W.gain.value=.6,T.connect(W),W.connect(L);let ee=f.createGain();ee.gain.value=.5,T.connect(ee),ee.connect(Z),Fr(T,b,b+.22)}function Dg(h,m,g){h.forEach((b,S)=>le(b,m*(1-.08*S),g,k*.9,.02,3.4))}function Ug(h,m,g){m>.002&&h.forEach(b=>{Hl(b,m,g),Hl(b,m*.85,g+k/2)})}let D3=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],U3={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function B3(h,m,g,b){let S=Jt,T=1.25*(1-.7*gn),R=1.4*(.4+.6*S)*T*b,B=xe===1&&Tn,W=B?1.2:1;if(R<.02)return;let ee=M===4?[2,3,0,1][g]:g,re=ht[ee],ae=Yi(re),G=Mp(ee,re+12,re+26);if(m===0&&ee!==de&&jt(ee,h),M===3){let He=[re+12,re+12,re+24,re+12,re+19,re+12,re+24,re+19];gn<.7&&(Hl(He[2*m%8],(.03+.03*S)*T*b*(m%4===0?1.3:1),h),Hl(He[(2*m+1)%8],(.022+.024*S)*T*b,h+k/2)),(m===0||m===3||m===6)&&Pa(m===0?ae+7:ae+12,(m===0?.2:.13)*R*W,h),m===0?ie(ae,.28*R*W,h):m===4&&ie(ae,.12*R,h),xe%2===1&&gn<.5?m===0&&sr(g,h,k*2,(.05+.045*S)*T*b*W,!0):((m===0||m===3)&&gn<.6&&Dg(G.slice(0,3),(.04+.03*S)*R,h),m===0&&le(re+24,(.03+.02*S)*T*b,h,k*7.5,.25)),g===3&&m===4&&gn<.6&&Ur(.012+.02*S,h,0,k*3.9)}else if(M===4){if(gn<.7&&(Rt(re+12+(m%2?12:0),(.028+.03*S)*T*b,h),Hl(re+24+(m%2?7:0),(.014+.022*S)*T*b,h+k/2)),m===0?ie(ae,.26*R*W,h):m===4?ie(ae,.14*R,h):(m===2||m===6)&&Pa(43,.07*R,h),g%2===1&&m>=6&&gn<.6&&(Pa(m===6?43:47,.12*R,h),Pa(m===6?45:50,.14*R,h+k/2)),m===0&&g===0&&Ur((B?.035:.02)*R,h,2.4),m===0){let He=xe%2?Ra:Ol,gt=(.05+.04*S)*T*b*W;He[g].forEach(nn=>{let Pn=h+nn[1]*k*2,Ki=nn[2]*k*2*.95;le(nn[0],gt,Pn,Ki,.05,3.4),le(nn[0]+12,gt*.3,Pn,Ki,.07,2.6),xe%2&&Et(qt(nn[0]+12)/un,gt*.4,Math.max(0,Pn-f.currentTime),2,ln)}),le(re+19,(.016+.01*S)*T*b,h,k*7.5,.3,3)}}else{let He=D3[g];[He[2*m],He[2*m+1]].forEach((gt,nn)=>{let Pn=U3[gt];Pn&&(gn<.6||gt==="X")&&Pa(Pn[0],Pn[1]*R*W,h+nn*k/2)}),m===0&&ie(ae,.2*R*W,h),gn<.7&&(Rt(re+12+(m%2?7:0),(.03+.03*S)*T*b,h),Hl(re+24,(.014+.02*S)*T*b,h+k/2)),xe%2===1&&gn<.5?m===0&&sr(g,h,k*2,(.05+.04*S)*T*b*W,!0):gn<.6&&g%2===0&&m<2&&Dg([re+(m?31:24),re+(m?24:19)],(.05+.03*S)*R,h),m===0&&g===0&&xe%2===1&&Ur(.025*R,h,2.4)}}function N3(h,m,g){if(h==="station-wirbel"){k0=+m||0;return}if(h==="station-akzent"){l==="s"&&e3(m,g);return}if(h==="station"){l==="s"&&(t3(m,g),E&&m!=="aus"&&($r=0));return}if(be){T3(h,m,g);return}if(_t){x3(h,m,g);return}if(Fe){m3(h,m,g);return}if(Ve){f3(h,m,g);return}if(l==="t"){o3(h,m,g);return}if(l==="u"){c3(h,m,g);return}if(!(E&&F3(h,m,g))){if(h==="ring"?(le(45,.05,0,3.2,.3),le(52,.04,0,3.2,.3),ie(45,.22)):h==="muendung"&&(tt=Math.max(tt,Math.min(8,m+1))),h==="werk"&&l==="r"&&(ie(38,.45),ie(26,.25),m===0?(jt(3),[48,55,64].forEach(b=>le(b,.06,0,3,.1))):(jt(0),[50,57,62].forEach(b=>le(b,.06,0,3,.1))),ft=de,Le=1,Is=g),l==="r"){if(h==="zuenden2")tt=0,jt(0),ie(38,.45),ie(26,.28),sr(0,g+.06,.3,.085,!0),Is=g;else if(h==="muendung"){let b=m%4;jt(b),ie(ht[b],m>=4?.3:.16),sr(b,g+.03,.27,m>=4?.08:.06,m>=4),Is=g,Le=0}else if(h==="bruch"){Oe=5,Le=0,ft=0,Ee=0;let b=.7,S=4*b,T=g+.3;Ta=T+4*S+2.5;for(let B=0;B<4;B++){let W=T+B*S;jt(B,W),sr(B,W,b,.1,!0),ie(ht[B],.42,W),ie(ht[B],.2,W+2*b),ie(ht[B],.14,W+3.5*b);for(let ee=0;ee<8;ee++)Rt(ht[B]+(ee%2?12:0),.05,W+ee*b/2)}let R=T+4*S;jt(0,R),le(74,.11,R,3.2),le(62,.08,R,3.2),ie(38,.5,R),ie(26,.3,R),Et(qt(86),.06,R-f.currentTime,4)}}else if(h==="zuenden2")ti(g),tt=0,Oe=3,ge=0,Te=g+.03,ie(26,.28),sr(0,g+.04,k*2,.08,!0);else if(h==="muendung"){let b=Math.max(g,Te);for(;b-k>g+.01;)b-=k;b-Xt>k*.9&&(Xt=b,ie(ht[de],.14,b),Rt(ht[de]+12,.07,b))}else if(h==="bruch"){let b=k*2,S=g+2*b;ti(g),Oe=5,ge=0,xe=0,Tn=!0,Te=S,Jt=Math.max(Jt,.8),ct=S+8*b,on=-1,Gn(g),fi=0,ke||L.gain.setTargetAtTime(Ai(),g,.015),jt(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>le(T[0],T[1],g+.015,b*2.3,.045,T[2])),ie(38,.3,g+.015),ie(38,.15,g+b),Rt(38,.07,g+b),ie(45,.2,g+1.5*b),Rt(45,.08,g+1.5*b),ie(45,.25,g+1.75*b),Rt(50,.09,g+1.75*b),Aa(.035,g+.9*b,1.05*b)}else if(h==="werk"){let b=k*2,S=ht[de]||38,T=0;for(let R=Te-k;R>g+.012;R-=k)T++;ti(g),Gn(g);for(let R=1;R<=T;R++)(ge-R)%32===0&&xe--;ge=Math.max(0,ge-T),Te=g+.012,Qs=Te,Tn=!1,Jt=Math.max(Jt,.6),ct=g+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>le(R[0],R[1],g+.012,b*2.1,.04,R[2])),ie(S,.4,g+.012),ie(S-12,.2,g+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,B)=>Et(qt(R[0]),R[1],.015+B*.012,4.2));{let R=f.createBufferSource(),B=f.createBiquadFilter(),W=f.createGain();R.buffer=Zt(1.3,1.8),B.type="highpass",B.frequency.value=2600,B.Q.value=.5,W.gain.setValueAtTime(1e-4,g),W.gain.exponentialRampToValueAtTime(.055,g+.03),W.gain.exponentialRampToValueAtTime(1e-4,g+1.2),R.connect(B),B.connect(W),W.connect(L),W.connect(Z),R.start(g)}}}}function _r(h){if(!f)return;let m=f.currentTime,g=M>=3?1-.5*_(Je/.5,0,1):1,b=[.17*g,.13*g,.1*Je,.085*Je,.07*Je];Y.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*xn*up,m,h||1.4)}),q.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(Je,1.4),m,1)}function Bg(){if(pe||!f&&!Ci())return!1;if(f.state==="suspended"&&f.resume(),!ze){ze=!0,L.gain.setTargetAtTime(Ai(),f.currentTime,.9),_r();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Gr&&!io&&(io=setInterval(function(){ze&&!pe&&!ke&&!document.hidden&&f.state==="running"&&Mi>=0&&Go(f.currentTime)},90)),!0}return{start:Bg,laeuft:()=>ze&&!pe,aus:()=>pe,voraus:()=>f&&Gr?+(Te-f.currentTime).toFixed(3):null,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),ze=!1):Bg(),!pe},takt(h,m,g,b,S){if(!ze||pe)return;let T=f.currentTime;Math.abs((S||0)-Qe)>.02&&(Qe=S||0,ke||L.gain.setTargetAtTime(Ai(),T,2.2));let R=(Fe?.55:_t||be?.62:1)*(b?(.35+.65*p(Ne+.005,.62,m))*(1-.72*p(.84,.97,m))*((Ve||_t||be)&&Xn?.5:1):Ve&&m>=X.ring[0]?.2+.12*p(X.linie,Ne,m):0);Math.abs(R-Je)>.02&&(Je=R,_r());let B=Math.min(1,Math.abs(g)*9);me.gain.setTargetAtTime(B*.16,T,.12),ue.frequency.setTargetAtTime(350+B*1500,T,.2),rr&&Jx(h,m,g,b,T,B);{let W=m>=X.eng[0]&&m<X.zuend?Math.floor((m-X.eng[0])/(X.zuend-X.eng[0])*6):-1;W>bi&&W>=0&&g>0&&(Et(vn[W],.03+.006*W,0,1.3),rr&&ie(W%2?pn+7:pn,.1+.035*W)),bi=W}if(st+=h,!rr&&st>13&&(st=0,de=(de+1)%Fn.length,Y.forEach((W,ee)=>W.os.forEach(re=>re.frequency.setTargetAtTime(Fn[de][ee],T,1.3)))),cn-=h*(1+B*2)*(E?.35+.65*yr:1),cn<=0){cn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*Qe);let W=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Ve||_t||be)&&m>=X.ring[0])&&!(E&&$r===2)&&!(E&&(vr!=="aus"||yr<.3))&&Et(Ye[W]*(de===1&&!rr?.943874:1),(b?.05:.035)*(1-.5*Qe)*(E?.6+.4*yr:1),0,3)}},ereignis(h,m){if(!ze||pe)return;let g=f.currentTime;if(rr&&N3(h,m,g),h==="bruch"){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,g),b.frequency.exponentialRampToValueAtTime(30,g+1.5);let T=Ve||be?.36:Gr?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,g),S.gain.exponentialRampToValueAtTime(1e-4,g+2),b.connect(S),S.connect(L),b.start(g),b.stop(g+2.1);let R=f.createBufferSource(),B=f.createBiquadFilter(),W=f.createGain();R.buffer=Zt(1.6,1.5),B.type="lowpass",B.frequency.setValueAtTime(8e3,g),B.frequency.exponentialRampToValueAtTime(160,g+1.4),W.gain.value=.4*T,R.connect(B),B.connect(W),W.connect(L),W.connect(Z),R.start(g),(Ct==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Ct==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((ee,re)=>Et(ee,(Ve?.07:.11)*(T<1?.7:1),.03+re*.07,4.5)),Je=.5,_r()}else if(h==="werk"&&!Gr){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,g),b.frequency.exponentialRampToValueAtTime(41,g+1.2),S.gain.setValueAtTime(.55,g),S.gain.exponentialRampToValueAtTime(1e-4,g+1.6),b.connect(S),S.connect(L),b.start(g),b.stop(g+1.7);let T=f.createBufferSource(),R=f.createBiquadFilter(),B=f.createGain();T.buffer=Zt(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,g),R.frequency.exponentialRampToValueAtTime(5200,g+.5),B.gain.value=.16,T.connect(R),R.connect(B),B.connect(L),B.connect(Z),T.start(g),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((W,ee)=>Et(W,.1-ee*.012,.04+ee*.09,4.2))}else if(h==="ring"){Ct==="w"?(Et(1318.51,.075,0,3.6),Et(2637.02,.03,.02,3),Et(1760,.035,.09,3.2)):(Et(1174.66,.075,0,3.6),Et(2349.32,.04,.02,3),Et(1760,.035,.09,3.2));let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Zt(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.04,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1),b.connect(S),S.connect(T),T.connect(L),T.connect(Z),b.start(g)}else if(h==="enger")Et(Ct==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),S=f.createOscillator(),T=f.createGain();b.type="sine",S.type="sine",b.frequency.value=Ct==="v"?98:Ct==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=f.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.4,g+.02),T.gain.exponentialRampToValueAtTime(1e-4,g+1.4),b.connect(T),T.connect(L),T.connect(Z),b.start(g),S.start(g),b.stop(g+1.5),S.stop(g+1.5);let B=f.createBufferSource(),W=f.createBiquadFilter(),ee=f.createGain();B.buffer=Zt(.7,3),W.type="lowpass",W.frequency.value=1500,W.Q.value=.5,ee.gain.value=.13,B.connect(W),W.connect(ee),ee.connect(L),ee.connect(Z),B.start(g),(Ct==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((re,ae)=>Et(re[0],re[1],.02+ae*.045,4.2))}else if(h==="muendung"&&!Fe&&!_t&&!be&&!E){let b=Ye[2+m%8];Et(b,.05,0,3.4),Et(b*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.07,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1.6),S.connect(T),T.connect(L),S.start(g),S.stop(g+1.7)}else if(h==="zuenden")Et(1174.66,.11,0,3.6),Et(2349.32,.035,.015,2.2),Et(1760,.045,.11,3.2);else if(h==="welle")Et(Ye[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Et(Ye[4+m%9],.016,0,.8);else if(h==="funke")Et(1174.66,.09,0,3),Et(1760,.06,.12,3.4);else if(h==="feld")Et(1174.66,.045,0,2.6),Et(1760,.03,.12,2.8);else if(h==="bahn")Et(Ye[2+m%7],.04,0,2.2);else if(h==="idee")mn=_(m,0,1);else if(h==="wunsch"){let b=Kn[Math.min(Kn.length-1,Math.floor(mn*Kn.length))];gi(b,.13),Et(b*1.5,.04,.07,2.2)}},ducke(h){ke=h,f&&ze&&L.gain.setTargetAtTime(Ai(),f.currentTime,h?Gr?.7:.25:.8)},pegel(){if(!J)return 0;let h=new Float32Array(J.fftSize);J.getFloatTimeDomainData(h);let m=0;for(let g=0;g<h.length;g++)m+=h[g]*h[g];return Math.sqrt(m/h.length)},muendung(h,m){return E&&ze&&!pe&&f?L3(h,m,f.currentTime):null},sicht(h){if(!f)return;let m=f.currentTime;if(!h)L.gain.cancelScheduledValues(m),L.gain.setTargetAtTime(0,m,.06),ti(m),Gn(m),setTimeout(function(){document.hidden&&f.state==="running"&&f.suspend()},320);else if(ze&&!pe){let g=function(){let b=f.currentTime;Te=0,L.gain.cancelScheduledValues(b),L.gain.setTargetAtTime(Ai(),b,.7)};f.state==="suspended"?f.resume().then(g,g):g()}},s2(){return E?{wach:+yr.toFixed(2),mod:$r,bau:+ao.toFixed(2),spann:+Ig.toFixed(2),zu:tt,teil:Oe,nachWerk:Xn,steh:+cu.toFixed(1),ruhTakte:qo,st:vr,stAn:+k0.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},rate(){return f?Math.round(f.sampleRate/1e3)+" kHz":"aus"},messer(){return J},leiser(){return Qe},stille(h){Math.abs(h-is)<.01||(is=h,f&&ze&&!ke&&L.gain.setTargetAtTime(Ai(),f.currentTime,.6))},stilleWert(){return is}}})(s);function As(l){let M=l.length,E=[];for(let f=0;f<M;f++){let L=l[Math.max(0,f-1)],q=l[Math.min(M-1,f+1)],Z=(q[1]-L[1])/(q[0]-L[0]);if(f>0&&f<M-1){let J=(l[f][1]-L[1])/(l[f][0]-L[0]),Y=(q[1]-l[f][1])/(q[0]-l[f][0]);Z=J*Y<=0?0:Math.sign(J)*Math.min(Math.abs(Z),3*Math.abs(J),3*Math.abs(Y))}E.push(Z)}return function(f){let L=0;for(;L<M-2&&f>l[L+1][0];)L++;let q=l[L],Z=l[L+1],J=Z[0]-q[0],Y=_((f-q[0])/J,0,1),me=Y*Y,ue=me*Y;return(2*ue-3*me+1)*q[1]+(ue-2*me+Y)*J*E[L]+(-2*ue+3*me)*Z[1]+(ue-me)*J*E[L+1]}}let hx=1.35,y1=.25,Md=[5,5],Sd=null,Oc=null,_1=null,b1=null,M1=null,S1=null,w1=null,E1=null,T1=null,Pl=45,fx=112;function dx(){let l=mt.aspect,M=Math.tan(Pl*Math.PI/360),E=l<.8;Md=Xe.map(Je=>Math.max(Je.b/((E?.94:.7)*2*M*l),Je.h/(.62*2*M)));let[f,L]=Xe,q=Md,Z=qe,J=V,Y=X,me=E?1.25:1;Oc=As([[0,Ie],[Y.auftakt,Ie+.1],[Y.ideen[0],he],[.106,he+(Ce-he)*.205],[.13,he+(Ce-he)*.494],[.152,he+(Ce-he)*.759],[Y.ideen[1],Ce],[Y.zuend,Ge],[Y.schuss,Ge+Ue],[Y.loesungen,Ge+Ue+.55],[Y.linie,Be(vt-1)+.35],[.32,-2.3],[.347,-1.15],[Y.eintritt,_n-.05],[Y.bruch,0],[.378,3.4],[.392,5.2],[Y.faecher,7.6],[Y.lenken[0],je],[Y.lenken[1],ne],[Y.bahnen,ne+2.2],[.62,f.oben_s-2.8],[Y.werk1[0],f.oben_s],[Y.werk1[1],f.unten_s+.4],[Y.werk1[2],f.unten_s+1.3],[Y.andere,f.unten_s+4.8],[.762,L.oben_s-3.85],[Y.werk2[0],L.oben_s],[Y.werk2[1],L.unten_s+.4],[Y.werk2[2],L.unten_s+1.3],[.875,L.unten_s+5],[.915,J-2.5],[Y.schluss,J],[.945,J+1.5],[1,J+3]]);let ue=E?.74:1,pe=[[0,.05,4.4],[Y.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[Y.ideen[1],.03,6.4],[.1815,-.02,5.95],[Y.zuend,-.06,5],[Y.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Je=>[Je[0],Oc(Je[0])-Je[1]*2*Je[2]*ue*M,Je[2]*ue]),ze=Je=>[Je,Oc(Je)-hx];Sd=As(pe.map(Je=>[Je[0],Je[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ze(.408),ze(Y.faecher),ze(Y.lenken[0]),ze(Y.lenken[1]),ze(Y.bahnen),ze(.62),[.638,f.s-2.9],[Y.werk1[1],f.s-.12],[Y.werk1[2],f.s+.45],ze(Y.andere),ze(.762),[.779,L.s-3],[Y.werk2[1],L.s-.12],[Y.werk2[2],L.s+.45],ze(.875),[.915,J-3.2],[.935,J-.1],[1,J]]));let ke=E?(6*Qt+1.6)/(2*M*l):Math.max(_(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),Qe=6.2;fx=E?0:112,_1=As(pe.map(Je=>[Je[1],Je[2]]).concat([[-3.3,6.3*ue],[-1.6,(E?5.3:6)*me],[-.4,(E?5.35:5.45)*me],[1.5,5.6*me],[4.2,ke*.94],[6.5,ke],[f.s-6.2,ke],[f.s-1.6,q[0]],[f.s+.8,q[0]],[f.s+5.5,ke],[L.s-6.5,ke],[L.s-1.6,q[1]],[L.s+.8,q[1]]].concat(sn?[[L.s+5.5,ke],[Z-14,ke]]:[]).concat([[Z-2,Qe],[Z,Qe]]))),b1=As([[Ie-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Z,0]]),M1=As([[Ie-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[Z-6,.5],[Z-1,0],[Z,0]]),S1=As([[Ie-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[Z-6,1.5],[Z-1,0],[Z,0]]),I0=bg(),w1=As([[Ie-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,ut],[Z,ut]]),E1=As([[Ie-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,ut],[Z,ut]]),T1=As([[Ie-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[Z-3,.4],[Z-.5,.17],[Z,.17]]),y1=.04*2*4.5*ue*M*l,Ke.uRadK.value=E?.85:1,s0(E),Rx()}let mr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),E=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=L=>M?Ze+L*xt:en(L);return{el:l,von:f(+E[0]),bis:f(+E[1]),vonP:+E[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(L=>({el:L,ab:f(+L.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),A1=mr.find(l=>l.ort==="anfrage"),p0=A1?A1.vonP:.935;function R1(l){let M=mr.length?mr[0].ort:"";return mr.forEach(E=>{E.ort&&l>=E.von-.004&&(M=E.ort)}),M}u&&mr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let C1=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Uo=e.querySelector(".lw-weg"),Bo=0;function P1(){return Bo||(Bo=Math.max(1,(Uo?Uo.offsetHeight:i.scrollHeight)-innerHeight)),Bo}window.addEventListener("resize",function(){Bo=0}),window.addEventListener("load",function(){Bo=0});let Hc=1,px=0;function mx(){if(Hc>mr.length||px++%3)return;let l=Hc>1?mr[Hc-1]:null,M=mr[Hc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Hc++}let L1=-9,I1=-9,z1=0;function gx(l,M){let E=innerHeight;Math.abs(l-L1)<1e-6&&Math.abs(M-I1)<.004&&E===z1||(L1=l,I1=M,z1=E,mr.forEach((f,L)=>{let q=f.dv||(f.dv=1/Id(an(f.von))),Z=f.db||(f.db=1/Id(an(f.bis))),J=f.von<=0?1:p(f.von-.004*q,f.von+.012*q,l),Y=f.bis>=it-1e-6?1:1-p(f.bis-.012*Z,f.bis+.004*Z,l),me=Math.min(J,Y);if(me<=0&&f.sicht===0&&!(f.bleibt&&l>f.bis&&l<f.bis+.06))return;let ue=me;if(f.bleibt){let ze=1-p(f.bis+.03*Z,f.bis+.044*Z,l),ke=Math.min(J,ze);ue=Math.max(me,ke);let Qe=ue>.001?me/ue:0;f.el.style.setProperty("--lw-rest",Qe.toFixed(3)),f.el.style.setProperty("--lw-glanz",_((ke-me)*1.4,0,1).toFixed(3))}if(f.sicht=ue,f.el.style.opacity=ue.toFixed(3),u){let ze=ue>.001;ze!==f.daV&&(f.daV=ze,f.el.style.visibility=ze?"":"hidden")}let pe=L===0?-p(0,X.auftakt*1.12,l)*.12*E:(Y-J)*.07*E+((f.von+f.bis)/2-l)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",me>.6),f.spaet.forEach(ze=>{ze.el.style.opacity=(p(ze.ab,ze.ab+.014/Id(an(ze.ab)),l)*(f.bleibt&&ue>.001?me/ue:1)).toFixed(3)})}),C1.forEach(f=>{let L=Un(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(l-L)<.06?"true":"false")}))}function m0(l,M){window.scrollTo({top:H1(l)*P1(),behavior:M?"auto":"smooth"})}mr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||m0(M===0?0:(l.von+l.bis)/2,!0)})}),C1.forEach(l=>{l.addEventListener("click",function(){m0(Un(l.getAttribute("data-lw-sprung")))})});let F1=document.querySelector("#menue [data-kontakt]");F1&&F1.addEventListener("click",function(l){l.preventDefault(),m0(it)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=R1(Math.max(0,gr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Vc=e.querySelector(".lw-weiter"),wd=Vc?Vc.querySelector("span"):null,Ed=performance.now(),Td=!1,Ad=0,$S=e.querySelector(".lw-start"),qs=null;function va(){let l=hn.laeuft();i.classList.toggle("lw-ton-an",l),qs&&(qs.setAttribute("aria-pressed",l?"true":"false"),qs.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),qs.title=l?"Musik aus":"Musik an")}function g0(){i.classList.add("lw-gewaehlt"),Ad=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(qs=document.createElement("button"),qs.type="button",qs.className="rund lw-ton",qs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(qs,l.firstChild),qs.addEventListener("click",function(){hn.laeuft()||hn.aus()?hn.schalte():hn.start(),va(),g0()}));let M=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){hn.aus()?hn.schalte():hn.start(),va(),g0(),hn.ereignis("funke"),Ke.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){hn.aus()||hn.schalte(),va(),g0()});let f=J=>!!(J&&J.target&&J.target.closest&&J.target.closest(".lw-ton")),L="";try{L=sessionStorage.getItem("lw-ton")||""}catch{}if(L&&i.classList.add("lw-gewaehlt"),L==="an"){hn.start();let J=function(Y){f(Y)||(hn.start(),va(),window.removeEventListener("pointerdown",J,!0),window.removeEventListener("keydown",J,!0))};window.addEventListener("pointerdown",J,!0),window.addEventListener("keydown",J,!0)}let q=["pointerdown","pointerup","touchend","keydown","click"],Z=function(J){if(f(J)||hn.aus())return;let Y=hn.laeuft();hn.start(),va(),!Y&&hn.laeuft()&&g0(),hn.zustand()==="running"&&q.forEach(me=>window.removeEventListener(me,Z,!0))};q.forEach(J=>window.addEventListener(J,Z,!0)),va()})();let Rd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Hi=e.querySelector(".lw-live"),Cd=Hi?Hi.querySelector("iframe"):null,vx=Hi?Hi.querySelector("[data-lw-live-name]"):null,xx=Hi?Hi.querySelector("[data-lw-live-neu]"):null,ts=!1;function D1(l){let M=Xe[l],E=Rd[l];if(!Hi||ts)return;let f=E.getBoundingClientRect();Hi.style.setProperty("--x",f.left+"px"),Hi.style.setProperty("--y",f.top+"px"),Hi.style.setProperty("--w",f.width+"px"),Hi.style.setProperty("--h",f.height+"px"),vx.textContent=M.name,xx.href=M.url.split("?")[0],Cd.title="Website "+M.name,Cd.src=M.url,Hi.hidden=!1,Hi.offsetWidth,Hi.classList.add("lw-auf"),i.classList.add("lw-fest"),ts=!0,hn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=Hi.querySelector("[data-lw-live-zu]");L&&L.focus()}function v0(l){if(ts){if(ts=!1,Hi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),hn.ducke(!1),setTimeout(function(){ts||(Hi.hidden=!0,Cd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}tp.getDelta(),Ad=performance.now()+7e3}}if(Rd.forEach((l,M)=>{l.addEventListener("click",function(){hn.start(),va(),D1(M)})}),Hi){let l=Hi.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){v0(!1)})}window.addEventListener("popstate",function(){v0(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&ts&&v0(!1)});let $a=e.querySelector("form"),Ll=0,yx=0;function _x(){if(!$a)return;let l=E=>{let f=$a.querySelector('[name="'+E+'"]');return f&&f.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>Ll&&hn.ereignis("feld"),Ll=M,$a.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}$a&&($a.addEventListener("input",function(){Ke.uPuls.value=Math.min(1,Ke.uPuls.value+.5),hn.ereignis("tipp",yx++),_x()}),$a.addEventListener("focusin",function(){Ke.uPuls.value=Math.max(Ke.uPuls.value,.6),hn.start(),va()}));let Pd=!1,Ya=0,gr=0,x0=0,Gc=0,qn=-1,Wc=0,Ni=0,Ka=0,Ja=0,Xs=0,xa=0,Qa=!1,xs=null,U1=0,No=0,ja=0,qc=0;window.addEventListener("wheel",function(l){!ts&&l.deltaX&&(ja=_(ja+l.deltaX*.0018,-1,1)),!ts&&qn>.985&&l.deltaY&&(Zs=_(Zs+l.deltaY*.0011,0,1))},{passive:!0});let Zs=0,y0=null;window.addEventListener("touchstart",function(l){y0=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(y0===null||!l.touches[0]||qn<.985)return;let M=l.touches[0].clientY;Zs=_(Zs+(y0-M)*.0025,0,1),y0=M},{passive:!0}),document.addEventListener("keydown",function(l){qn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?Zs=_(Zs+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(Zs=_(Zs-.15,0,1)))}),document.addEventListener("keydown",function(l){ts||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?ja=_(ja-.55,-1,1):l.key==="ArrowRight"&&(ja=_(ja+.55,-1,1)))});let B1=1960,N1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],bx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],k1=l=>M=>{let E=0;for(;E<l.length-2&&M>l[E+1][0];)E++;let f=l[E],L=l[E+1];return f[1]+(L[1]-f[1])*p(f[0],L[0],M)},_0=pt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Ld=k1((l=>{if(!_0)return l;let M=l.findIndex(E=>E[0]>=_0[0][0]);return l.slice(0,M).concat(_0,l.slice(M)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(u?bx:N1)),$s={r:B1/1400},ya=4e3,Ys=new Float64Array(ya+1);{let l=1/ya,M=L=>{let q=0,Z=L(0);for(let J=1;J<=ya;J++){let Y=L(J*l);q+=(Z+Y)*l/2,Z=Y}return q};$s.f=1+($s.r-1)/M(k1(N1));let E=0,f=Ld(0);for(let L=1;L<=ya;L++){let q=Ld(L*l);E+=(f+q)*l/2,f=q,Ys[L]=E}if(u||_0||xt){$s.r=1+($s.f-1)*E;let L=($s.r+xt)*1400-B1;if(Uo&&L>.5){let q=document.createElement("div");q.style.height=L.toFixed(1)+"vh",Uo.appendChild(q),Bo=0}}for(let L=0;L<=ya;L++)Ys[L]=L*l+($s.f-1)*Ys[L]}function Id(l){return 1+($s.f-1)*Ld(l)}function zd(l){let M=_(l,0,1)*ya,E=Math.min(ya-1,Math.floor(M));return Ys[E]+(Ys[E+1]-Ys[E])*(M-E)}function O1(l){l=_(l,0,$s.r);let M=0,E=ya;for(;E-M>1;){let f=M+E>>1;Ys[f]<=l?M=f:E=f}return _((M+(l-Ys[M])/Math.max(1e-12,Ys[E]-Ys[M]))/ya,0,1)}let Mx=.87,Xc=$s.r+xt,Zc=Ae?zd(Mx):0;if(Ae&&Uo){let l=document.createElement("div");l.style.height=(100+(Xc*1400-100)*(Xc-Zc)/Xc).toFixed(1)+"vh",Uo.textContent="",Uo.appendChild(l),Bo=0,i.classList.add("lw-gewaehlt")}function H1(l){return l=_(l,0,it),_((zd(an(l))+(l>Ze?Math.min(l-Ze,xt):0)-Zc)/(Xc-Zc),0,1)}function Sx(l){let M=Zc+_(l,0,1)*(Xc-Zc),E=zd(Ze);return M<=E?O1(M):M<=E+xt?Ze+(M-E):O1(M-xt)+xt}function V1(l){return H1(en(l))}function b0(){Ya=xs!==null?xs:Sx(_((window.scrollY||i.scrollTop)/P1(),0,1)),Gc=an(Ya)}window.addEventListener("scroll",function(){b0(),Ed=performance.now(),(window.scrollY||0)>30&&(Td=!0,Gc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let M=778.4,E=Math.log(.78)/Math.log(.9),f="",L=-1,q=-1,Z=0,J=0,Y=0,me=[],ue=0,pe=null,ze=null,ke=0,Qe=function(){return Math.max(0,i.scrollHeight-innerHeight)},Je=function(){ue&&(cancelAnimationFrame(ue),ue=0)},de=function(Fe){for(let Ve=Fe;Ve&&Ve.nodeType===1;Ve=Ve.parentElement){let _t=getComputedStyle(Ve).touchAction;if(_t==="none"||_t==="pan-x"||_t==="pinch-zoom")return!1}return!0},st=function(Fe){for(let Ve=Fe;Ve&&Ve!==document.body&&Ve!==i&&Ve.nodeType===1;Ve=Ve.parentElement)if(Ve.scrollHeight>Ve.clientHeight+2&&/auto|scroll/.test(getComputedStyle(Ve).overflowY))return Ve;return null},cn=function(Fe){if(pe){let lt=pe.scrollTop;if(pe.scrollTop=lt+Fe,Fe-=pe.scrollTop-lt,Math.abs(Fe)<.5)return!0}let Ve=_(ke+Fe,0,Qe()),_t=Math.abs(Ve-ke)>.01;return ke=Ve,window.scrollTo(0,ke),_t};window.addEventListener("pointerdown",function(Fe){Fe.pointerType==="touch"&&(q=Fe.pointerId)},!0),window.addEventListener("touchstart",function(Fe){if(Je(),Fe.touches.length>1){f="viel";return}let Ve=Fe.touches[0];L=Ve.identifier,Z=Ve.clientX,J=Y=Ve.clientY,me=[[Fe.timeStamp,Ve.clientY]],ze=Fe.target,ke=window.scrollY||i.scrollTop||0,f=/^(TEXTAREA|INPUT|SELECT)$/.test(ze.tagName)&&document.activeElement===ze||!de(ze)?"fremd":"offen",pe=st(ze)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(Fe){if(f==="viel"){Fe.cancelable&&Fe.preventDefault();return}if(f==="fremd"||f==="")return;if(!Fe.cancelable){f="";return}let Ve=null;for(let lt=0;lt<Fe.touches.length;lt++)Fe.touches[lt].identifier===L&&(Ve=Fe.touches[lt]);if(!Ve)return;if(Fe.preventDefault(),f==="offen"){let lt=Math.abs(Ve.clientX-Z),be=Math.abs(Ve.clientY-J);if(lt<4&&be<4)return;if(be>=lt){f="mein",Y=J;try{ze.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:q,pointerType:"touch",isPrimary:!0}))}catch{}}else{f="quer";return}}if(f!=="mein")return;let _t=Fe.timeStamp;for(cn(Y-Ve.clientY),Y=Ve.clientY,me.push([_t,Ve.clientY]);me.length>2&&_t-me[0][0]>110;)me.shift()},{passive:!1,capture:!0});let Pt=function(Fe){if(Fe.touches.length){if(f==="viel")return;f="";return}let Ve=f;if(f="",Ve!=="mein"||me.length<2)return;let _t=me[0],lt=me[me.length-1],be=lt[0]-_t[0];if(be<8||Fe.timeStamp-lt[0]>90)return;let tn=_((_t[1]-lt[1])/be*1e3,-8e3,8e3);if(Math.abs(tn)<60)return;let Ct=Math.log(.35*Math.abs(tn)/M),Fn=1e3*Math.exp(Ct/(E-1)),Ye=M*Math.exp(E/(E-1)*Ct)*Math.sign(tn),vn=performance.now(),pn=0,Kn=function(){let xn=Math.min(1,(performance.now()-vn)/Fn),mn=Ye*(1-Math.pow(1-xn,E)),ci=cn(mn-pn);pn=mn,ue=xn<1&&ci?requestAnimationFrame(Kn):0};ue=requestAnimationFrame(Kn)};window.addEventListener("touchend",Pt,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){f=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(Fe){Fe.preventDefault()},{passive:!1})})();let _a=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,E=l.clientY/innerHeight*2-1;if(U1+=Math.hypot(M-Ka,E-Ja),Ka=M,Ja=E,Qa=!0,Pd=l.pointerType==="mouse",_a&&l.pointerType==="mouse"){_a.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",_a.classList.add("lw-an");let f=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;_a.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),_a.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Qa=!1,_a&&_a.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Qa=!1)});let M0=new ll,KS=w(),Rs=w(),G1=new Kr,Il=w();function wx(l,M,E){return M0.setFromCamera({x:l,y:-M},mt),mt.getWorldDirection(Rs),G1.setFromNormalAndCoplanarPoint(Rs,Il),M0.ray.intersectPlane(G1,E)}window.addEventListener("pointerdown",function(l){if(ts)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=wx(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,w());E&&(Ke.uWelle1.value.set(E.x,E.y,E.z,Ke.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!hn.aus()&&(hn.start(),va()),hn.ereignis("welle"))});let W1=e.querySelector(".lw-buehne"),Hr={w:0,h:0,pr:0,sch:0};function Fd(){let l=W1.clientWidth||innerWidth,M=W1.clientHeight||innerHeight,E=l/M,f=j.getPixelRatio(),L=M;u&&Hr.w===l&&Hr.pr===f&&Hr.sch===Ft&&Math.abs(M-Hr.h)<Hr.h*.22&&(L=Hr.h),(Hr.w!==l||Hr.h!==L||Hr.pr!==f||Hr.sch!==Ft)&&(Hr.w=l,Hr.h=L,Hr.pr=f,Hr.sch=Ft,j.setSize(l,L,!1),Cr.setPixelRatio(f),Cr.setSize(l,L),gd.setSize(Math.max(2,Math.round(l*f*wn)),Math.max(2,Math.round(L*f*wn)))),Fo.uniforms.uAufl.value.set(l*f,L*f),mt.aspect=E,Pl=E>=1.25?45:_(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),mt.fov=Pl,mt.updateProjectionMatrix();let q=L*f;Ke.uSeit.value=E,Ke.uTanH.value=Math.tan(Pl*Math.PI/360),Ke.uBildPx.value=q,Ke.leereGroesse.value=q*.012,Ke.staubGroesse.value=q*.014,Ke.ideenGroesse.value=q*.028,Ke.flussGroesse.value=q*.01,dx(),qn=-1,zl.forEach(Z=>{Z.breit=0}),typeof kl<"u"&&kl&&kl.groesse&&kl.groesse(E)}let q1=e.querySelector(".lw-schilder"),zl=[],$c=w();function Yc(l,M){let E=document.createElement("span");E.className="lw-schild"+(M?" "+M:""),E.innerHTML=l,q1&&q1.appendChild(E);let f={el:E,ort:w(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,q,Z){let J=_(L||0,0,1),Y=1;if(f.k=1,J>.004){$c.copy(f.ort).applyMatrix4(mt.matrixWorldInverse);let me=-$c.z;if(me<.3)J=0;else{J*=p(f.nah*.5,f.nah,me)*(1-p(f.fern*.7,f.fern,me)),Y=f.fest?1:_(5.5/me,f.kMin||.55,f.kMax||1.3),f.zug&&(Y*=1-.3*f.zug),f.k=Y,$c.applyMatrix4(mt.projectionMatrix),f.breit||(f.breit=Math.max(E.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let ue=f.breit*Y/2;f.x=f.randX?f.randX>0?innerWidth-16-ue:16+ue:_(($c.x*.5+.5)*innerWidth+(q||0)+f.seite*(ue+f.luft),ue+10,innerWidth-ue-10),f.y=(-$c.y*.5+.5)*innerHeight+(Z||0)+f.hoch,J*=p(u?112:64,u?150:104,f.y)}}if(J<=.004){f.da&&(f.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}f.da||(f.da=!0,E.style.visibility="visible"),E.style.opacity=J.toFixed(3),E.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+Y.toFixed(3)+")"}};return zl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){zl.forEach(l=>{l.breit=0})});let S0=e.querySelector(".lw-satzpunkt"),Fl=mr.length?mr[0].el:null,Fi=w(),Kc=w(),JS=w(),nr=w(),ko=0,QS=0,jS=0,ew=0,Ex=-1,Oo=0,tw=0,X1=0,Z1=0,$1=0,eo=w(),Y1=w(),nw=w(),Vr=w(),K1=w(),Dl=new Ei,J1=new Ei;function iw(l,M){if(ko<.3)return-1;let E=-1,f=u?38:26;for(let L=0;L<er;L++){let q=Nt[L];if(q.sx<-900)continue;let Z=Math.hypot(q.sx-l,q.sy-M);Z<f&&(f=Z,E=L)}return E}let Tx=null,rw=6,w0=-9,Dd=.5,Ud=2.2,E0=-1,Q1=0,Bd=!1,j1=0,eg=0,sw=null,Ul=-9,Nd=-99,kd=0,tg=.8,Ax=.02,ng=.095,ir=0,Cs=0,Ho=0,T0=Ti,Vo=null,Ks=-99,Od=-99,to=null,Hd=0,ig=new Ei,rg=new Ei,Vd=w(),sg=new Ei,Jc=0,Bl=0,Gd=-9,ag=!1,Qc=w(0,-Ge,0),jc=0,eu=0;function og(l,M){let E=p(Ie+.05,Ie+.7,l)*(1-p(he+.9,Ce-.45,l));return M.set(Math.sin((l-Ie)*1.9)*y1*E,-l,0)}function aw(l,M,E){M0.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},mt);let f=M0.ray;return Math.abs(f.direction.z)<1e-5?null:E.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function Rx(){Nt.forEach(function(l){og(he+(Ce-he)*l.g,l.heim).add(l.ab)})}let tu=Yc(nt.funke,u?"lw-marke lw-mittig":"lw-marke");u?tu.hoch=30:(tu.seite=1,tu.luft=20),tu.wo=function(){return tu.ort.copy(Fi),p(X.funke[0]+.001,X.funke[0]+.012,qn)*(1-p(X.funke[1]-.01,X.funke[1]+.001,qn))};function A0(l,M){let E=Yc(l,"lw-wunsch");return E.kMin=.98,u?(E.seite=M?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=M?1:-1,E.luft=13,E.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),E}let lg=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Cx=nt.fest.slice(),R0=[];function Px(){let l=Cx.shift();if(!l){let M=nt.versteckt.filter(E=>R0.indexOf(E)<0);l=M[Math.floor(Math.random()*M.length)]||nt.versteckt[0]}return R0.push(l),R0.length>10&&R0.shift(),l}let Lx=[];for(let l=0;l<6;l++){let M=A0("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let E=Nt[M.pt];M.ort.copy(E.ort);let f=E.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},Lx.push(M)}let $i=Nt.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),Wd=(function(){let l=nt.versteckt.slice();for(let M=l.length-1;M>0;M--){let E=Math.floor(H()*(M+1)),f=l[M];l[M]=l[E],l[E]=f}return nt.fest.concat(l).map(function(M){let E=A0(lg(M),!0);E.el.classList.add("lw-versteckt"),E.text=M,E.id=null,E.hoch0=E.hoch;let f=null;return E.wo=function(){let L=E.id;return!L||L.lbl<.004?(f=null,E.zug=0,0):(E.ort.copy(L.ort),f===null&&(f=L.sx>=Pr||L.sx<-900,E.seite=u?0:f?1:-1,E.breit=0,u||(E.el.classList.toggle("lw-nach-rechts",f),E.el.classList.toggle("lw-nach-links",!f)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(L.schieb||0),E.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*p(ns-8,ns-34,L.sy+E.hoch+12))},E})})(),C0=()=>Wd.find(l=>!l.id)||Wd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||Wd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function Ix(l){if(l.schild)return!0;let M=C0();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}Nt.forEach(function(l){if(!l.text)return;let M=A0(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let E=null,f=!1;M.wo=function(){if(l.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=lg(Px()),M.breit=0),M.ort.copy(l.ort);let L=l.sx>=innerWidth/2;return L!==E&&(E=L,M.seite=L?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),l.sicht}});let Pr=0,ba=0,qd=mr.find(l=>l.ort==="ideen")||null,cg=qd?qd.el.querySelector("h2"):null,ns=600,zx=["funke","linie","loesungen"].map(l=>mr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Fx(){let l=cg?cg.getBoundingClientRect().top-(qd.sicht<.5?innerHeight*.075:0):innerHeight*.74;zx.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),ns=l}function Xd(l,M){let E=innerWidth,f=innerHeight;if(l.sx<-900)return!1;let L=l.schild||C0(),q=(L&&(L.breit||L.el.offsetWidth)||230)*_(5.5/Math.max(.5,Ke.uFokus.value-l.nah),.98,1.3);if(u)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>ns-60:l.vz<.1||l.sy<120||l.sy>ns-26)?!1:!(Math.abs(l.sy-19-ba)<32&&Math.abs(_(l.sx,q/2+10,E-q/2-10)-Pr)<q/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(f*.69,ns-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>ns-30||l.sx<8||l.sx>E-8)return!1;let Z=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Pr;if((Z?E-l.sx:l.sx)<13+q+(M?18:0))return!1;let J=Z?l.sx:l.sx-13-q,Y=Z?l.sx+13+q:l.sx;return!(Math.abs(l.sy-ba)<34&&Pr>J-26&&Pr<Y+26)}function Dx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=ns-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>ns-30||l.sx<8||l.sx>M-8)return!1;let E=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+E*.9}let ug=new Ei,Zd=w(),hg=w(),nu=w();function Ux(l){let M=Oo;if(M<.05)return 1.5;hg.set(Vr.x/M,Vr.y/M,0),Zd.copy(l.weit).applyQuaternion(Dl);let E=innerHeight/(2*Math.tan(mt.fov*Math.PI/360)),f=Ke.uFokus.value,L=Math.max(.01,Zd.length()),q=0;for(let Z=1;Z<=6;Z++){let J=Z*.25;ug.setFromAxisAngle(hg,M*J),nu.copy(Zd).applyQuaternion(ug);let Y=E/Math.max(1,f-nu.z),me=Pr+nu.x*Y,ue=ba-nu.y*Y;if(nu.z/L<.06||ue<96||ue>ns-36||me<40||me>innerWidth-40)break;q=J}return q}function Bx(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>ns-56)return!1;if(u)return!0;let E=l.schild||C0(),f=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,L=l.sx>=Pr;if((L?M-l.sx:l.sx)<13+f+10)return!1;let q=L?l.sx:l.sx-13-f,Z=L?l.sx+13+f:l.sx;return!(Math.abs(l.sy-ba)<34&&Pr>q-26&&Pr<Z+26)}function Nx(l){let M=l.schild||C0(),E=(M&&M.breit||230)*1.1,f=l.sx>=Pr,L=u?_(l.sx,E/2+10,innerWidth-E/2-10)-E/2:f?l.sx:l.sx-15-E,q=L+E+(u?0:15),Z=l.sy+(u?-19:0);for(let J=0;J<$i.length;J++){let Y=Nt[$i[J]];if(Y===l||!(Y.zeigen&&Y.t===0||Y.lbl>.02)||Y.sx<-900)continue;if(Math.abs(Y.sy-l.sy)<26&&Math.abs(Y.sx-l.sx)<70)return!1;let me=Y.schild;if(!me)continue;let ue=(me.breit||230)*(me.k||1)/2,pe=me.da?me.x:Y.sx+(me.seite||0)*(ue+13),ze=me.da?me.y:Y.sy;if(Math.abs(ze-Z)<42&&L<pe+ue+16&&q>pe-ue-16)return!1}return!0}function fg(l){let M=l.schild;if(!M||l.sx<-900)return 0;let E=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(E+(M.luft||13));for(let L=0;L<$i.length;L++){let q=Nt[$i[L]];if(q===l||!(q.lbl>.03)||!q.schild||!q.schild.da)continue;let Z=q.schild,J=Z.breit*(Z.k||1)/2;for(let Y=1;Y<=5;Y++){let me=Y/6,ue=l.sx+(Pr-l.sx)*me+f,pe=l.sy+(ba-l.sy)*me+(M.hoch||0);if(Math.abs(ue-Z.x)<E+J+10&&Math.abs(pe-Z.y)<30)return 0}}return 1}pa.forEach(function(l,M){let E=A0(l.text,l.seite>0),f=Be(M),L=M===0,q=M===vt-1;E.el.classList.add("lw-antwort","lw-zufluss"),l.schild=E,u?(E.randX=l.seite,E.hoch=-34,E.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let Z=Ke.uFront.value,J=Z-f;return!(qn>X.zuend)||J<-Mt-bt||J>1.6?0:(E.ort.copy(l.p[0]),u?(L?p(-Mt+.05,-Mt+.3,J):p(-bt-.02,-bt+.08,J))*(1-(q?p(.25,.5,J):p(-.08,.02,J))):p(-Mt,-Mt+.28,J)*(1-p(.9,1.3,J)))}});let kx=1.9,dg=.14,Ox=.96,Hx=2.2,pg=.995,$d=l=>pg-ng-l*Ax,mg=-9,gg=0;function Vx(l,M,E){let f=Math.tan(mt.fov*Math.PI/360),L=_(E,Ie,_n);og(L,Kc),mt.getWorldDirection(Rs);let q=2*Math.max(.5,nr.copy(Kc).sub(mt.position).dot(Rs))*f/innerHeight,Z=1-p(he+.9,Ce-.45,L);Kc.x+=Xs*20*q*Z*No,Kc.y-=xa*12*q*Z*No,Fi.copy(Kc),Di.copy(Fi).project(mt),Pr=(Di.x*.5+.5)*innerWidth,ba=(-Di.y*.5+.5)*innerHeight;let J=El.material.uniforms,Y=1,me=0,ue=2.4,pe=M*.045/X.auftakt,ze=Math.exp(-Math.pow((pe-.036)/.0055,2));eg<.034&&pe>=.034&&pe<.05&&Ni>0&&(hn.ereignis("zuenden"),w0=Yt,Dd=Yt*7.31%1),eg=pe,pe<.05?(Y=p(.031,.037,pe),me=0,ue=2.4,S0&&(S0.style.opacity=(1-p(.016,.025,pe)).toFixed(3)),Fl&&(Fl.style.setProperty("--lw-weg",p(.004,.026,pe).toFixed(3)),Fl.style.setProperty("--lw-fort",p(.002,.012,pe).toFixed(3))),Bd=!1):Bd||(Bd=!0,S0&&(S0.style.opacity="0"),Fl&&(Fl.style.setProperty("--lw-weg","1"),Fl.style.setProperty("--lw-fort","1")));let ke=(E-he)/(Ce-he),Qe=Se(M),Je=Qe>0&&M<Me;kd=ke;let de=!Je&&M>=Me?er:0,st=0,cn=0,Pt=0,Fe=!1;{let Zt=_((M-X.ring[0])/(X.ring[1]-X.ring[0]),0,1);Ho=1-(1-Zt)*(1-Zt)*(1-Zt)}{let Zt=_((M-X.eng[0])/(X.zuend-X.eng[0]),0,1);ir=Zt*Zt*(.55+.45*Zt)}if(Cs=p(X.zuend-.003,X.zuend+.0015,M),T0=(da+(Ti-da)*Math.pow(1-ir,1.25))*(.1+.9*Ho),Je){let Zt=Ke.uZug.value*.18/(Ce-he),Ci=p(.03,.4,Math.abs(Ke.uZug.value)),Et=p(.3,1,Qe)*(1-p(Me-.0035,Me-4e-4,M));ko=p(a0[0],a0[1],ke)*(1-p(a0[2],a0[3],ke));{let qt=Qa?Ka-X1:0,Re=Qa?Ja-Z1:0;X1=Ka,Z1=Ja;let ht=Math.abs(qt)<.4&&Math.abs(Re)<.4?1:0,di=1-Math.exp(-l*5),ii=Math.max(l,.008),k=1-Math.exp(-l*9);jc+=(Ka-jc)*k,eu+=(Ja-eu)*k;let Oe=Math.max(Math.abs(jc),Math.abs(eu)),tt=Math.hypot(jc,eu)||1,Nn=kx*Math.pow(_((Oe-dg)/(Ox-dg),0,1),Hx)*No*(Pd?1:0),gn=(-(qt/ii)*1.35*ht-jc/tt*Nn-qc*1+(u?.3:.03))*Et,ki=(-(Re/ii)*1.35*ht-eu/tt*Nn-_(Ni*22,-.5,.5)*Et*(1-p(.45,.62,ke)))*Et;Vr.x+=(ki-Vr.x)*di,Vr.y+=(gn-Vr.y)*di;{let Cn=Math.hypot(Vr.x,Vr.y);Cn>3.4&&Vr.multiplyScalar(3.4/Cn)}let Jt=Math.hypot(Vr.x,Vr.y);Jt>1e-5&&(K1.set(Vr.x/Jt,Vr.y/Jt,0),J1.setFromAxisAngle(K1,Jt*l),Dl.premultiply(J1).normalize(),$1+=Jt*l),Oo=Jt}mt.getWorldDirection(Rs),Y1.copy(mt.position).sub(Fi).normalize(),Vd.set(0,-E,0),ig.copy(sg).invert().premultiply(no),sg.copy(no);let gi=ma;for(let qt=0;qt<er;qt++){let Re=Nt[qt],ht=_((ke-(Re.g-Re.reise))/Re.reise,0,1);ht>0&&!Re.los&&(Re.flugMit=!!(Re.zeigen&&Re.schild));let di=ht>0&&Re.flugMit,ii=di?ht*(.55+.45*ht):ht*ht*(.3+.7*ht);if(Re.eFlug=ii,ht>0&&ht<1){(Re.eAlt===null||Re.eAlt===void 0)&&(Re.eAlt=ii,Re.ev=0,Re.bew=0);let Cn=(ii-Re.eAlt)/Math.max(l,.001),Mi=Math.sign(Re.ev)*p(.05,.25,Math.abs(Re.ev));Re.eAlt=ii,Re.ev+=(Cn-Re.ev)*(1-Math.exp(-l*6)),Re.bew+=(Mi-Re.bew)*(1-Math.exp(-l*(Mi*Re.bew>=0&&Math.abs(Mi)>Math.abs(Re.bew)?7:4.5)))}else Re.eAlt=null,Re.ev=0,Re.bew=0;let k=p(Re.geb,Re.geb+.26,Qe);Re.eb=k;let Oe=.8+.2*Math.sin(Yt*(.45+Re.k%.9)+Re.k)+.55*Math.pow(Math.max(0,Math.sin(Yt*(.11+Re.k*7.7%.09)+Re.k*3.1)),60),tt=k*(1-p(.88,1,ht)),Nn=.024*(1-ii);if(eo.copy(Re.heim),!Re.text||Re.versteckt){Di.copy(Fi).addScaledVector(Re.weit,1+.6*(1-k)*(1-k)),eo.lerp(Di,ko);let Cn=Re.weit.dot(Y1),Mi=Cn/Math.max(.01,Re.weit.length());Re.dvz=(Re.dvz||0)+((Mi-(Re.vz||0))/Math.max(l,.001)-(Re.dvz||0))*(1-Math.exp(-l*4)),Re.vz=Mi,Re.nah=Cn}if(ht>0){if(Re.los||(Re.los=w().copy(eo),Re.tVor=ht,Re.tBew=Yt,ht<.7&&(Re.flugMit||Re.hell>1.2)&&(Re.schweif=Fc())),ht>Re.tVor+1e-6&&(Re.tBew=Yt),di){let Cn=p(0,.4,ht)*_((ht-Re.tVor)/Math.max(l,.001)/.25,0,1);Cn>.001&&(rg.identity().slerp(ig,Cn),Re.los.sub(Vd).applyQuaternion(rg).add(Vd))}Re.tVor=ht,eo.copy(Re.los)}else Re.los=null,Re.flugMit=!1;if((ht<=0||ht>=1)&&Re.schweif>=0){let Cn=Re.schweif*(dr+1)*2;for(let Mi=0;Mi<(dr+1)*2;Mi++)gi.aa[Cn+Mi]=0;u1(Re)}Re.t=ht;let gn=Math.exp(-Math.max(0,Yt-Re.klick)*1.6),ki=_(ht-Zt/Re.reise,0,1);Re.ort.set(eo.x+Math.sin(Yt*.33+Re.k)*Nn,eo.y+Math.sin(Yt*.29+Re.k*1.7)*Nn,eo.z).lerp(Fi,ii);{let Cn=di?ki*(.55+.45*ki):ki*ki*(.3+.7*ki);nr.copy(eo).lerp(Fi,Cn)}if(Re.schweif>=0&&Re.los){let Cn=Math.abs(Re.bew||0),Mi=(Re.bew||0)<0,yn=(di?.24:.17)*p(0,.7,Cn),Ee=tt*p(0,.09,ht)*(1-p(.8,.97,ht))*(di?.62:.2*Math.min(1.5,Re.hell))*p(0,.45,Cn),Le=(di?7.5:4.2)*(u?.8:1);Ma.copy(Fi).sub(Re.los).normalize();for(let ft=0;ft<=dr;ft++){let bn=(Re.schweif*(dr+1)+ft)*2,ri=ft*yn/dr,on=Mi?Math.min(1,ii+ri):Math.max(0,ii-ri);Di.copy(Re.los).lerp(Fi,on),gi.pos.set([Di.x,Di.y,Di.z,Di.x,Di.y,Di.z],bn*3),gi.tan.set([Ma.x,Ma.y,Ma.z,Ma.x,Ma.y,Ma.z],bn*3),gi.aa[bn]=gi.aa[bn+1]=(Mi?ii+ri<1:ii>ri)?Ee:0,gi.bb[bn]=gi.bb[bn+1]=Le*(1-.82*ft/dr)}Fe=!0}tt>.05?(Di.copy(Re.ort).project(mt),Re.sx=(Di.x*.5+.5)*innerWidth,Re.sy=(-Di.y*.5+.5)*innerHeight):Re.sx=-999,Re.hov=Re.lbl,h1.set([Re.ort.x,Re.ort.y,Re.ort.z,nr.x,nr.y,nr.z],qt*6);let Jt=Re.schweif>=0&&ht>0?p(0,.12,ht)*p(0,.5,Math.abs(Re.bew||0)):0;hd[qt*2]=tt*Re.hell*(Oe+1.3*ii)*(1+1.4*Re.hov+2.2*gn+(di?.9:.5)*Jt),hd[qt*2+1]=tt*Re.hell*(ht>0&&ht<1?1:0)*Ci*(Re.schweif>=0?.35:1),o0[qt*2]=Re.gr*(1+.6*Re.hov+.9*gn+(di?.35:.15)*Jt),fd[qt*2]=fd[qt*2+1]=Math.min(1,Re.hov*1.6+(di?1:0)),Re.sicht=Re.versteckt?Re.hov*tt:p(Re.auf,Re.auf+.07,ke)*(1-p(.55,.92,ht)),de+=p(0,.028,ke-Re.g);{let Cn=(ke-Re.g)/.06;Cn>0&&Cn<1&&(st+=Math.sin(Cn*Math.PI)*(1-Cn))}ke>=Re.g&&cn++,ht>=.94&&Pt++}st=Math.min(st,1.1),Bl+=(st-Bl)*(1-Math.exp(-l*5)),st=Bl;{let qt=u?2:6,Re=1-Math.exp(-l*7),ht=ke>tg,di=innerWidth,ii=Oo<.5,k=ii?1.5:.7;Fx(),ke<tg-.02&&Nt.forEach(yn=>{yn.fin=!1}),$i.forEach(yn=>{let Ee=Nt[yn];Ee.t>=.985?Ee.zeigen&&(Ee.zeigen=!1,Ee.sperre=Yt+2):Ee.t>0&&Ee.t<.9&&Ni<0&&Ee.flugMit&&!Ee.zeigen&&Ee.schild&&Ee.schild.id===Ee?(Ee.zeigen=!0,Ee.seit=Yt,Ee.dimm=1):Ee.zeigen&&Ee.t===0&&!(ht&&Ee.fin?Ee.sx>0&&Ee.sx<di&&Ee.sy>60&&Ee.sy<ns-24&&Ee.vz>-.3:Yt-Ee.seit<k?Dx(Ee):Xd(Ee,!1))&&(Ee.zeigen=!1,Ee.fin=!1,Ee.sperre=Yt+1.2)}),ke<Ul-.02&&(Ul=-9);let Oe=-1,tt=9;for(let yn=0;yn<er;yn++){let Ee=Nt[yn],Le=Ee.g-Ee.reise;Ee.t===0&&Le>ke&&Le<tt&&(tt=Le,Oe=yn)}let Nn=(yn,Ee)=>fg(Nt[Ee])-fg(Nt[yn])||Nt[yn].seit-Nt[Ee].seit,gn=yn=>!$i.some(Ee=>Nt[Ee].fin&&Nt[Ee].finPlatz===yn&&(Nt[Ee].zeigen||Nt[Ee].t>0&&Nt[Ee].t<1));if(ht){let yn=$i.filter(Ee=>{let Le=Nt[Ee];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(Nn);for(let Ee=yn.length-1;Ee>=0;Ee--){let Le=Nt[yn[Ee]],ft=0;for(;ft<qt&&!(gn(ft)&&$d(ft)>=ke+.003);)ft++;let bn=ft<qt?$d(ft):ke+.003,ri=Math.min(ng,pg-bn);if(ri<.03){Le.zeigen=!1;continue}Le.g=bn+ri,Le.reise=ri,Le.fin=!0,Le.finPlatz=ft<qt?ft:-1}}else if(Oe>=0&&!Nt[Oe].zeigen&&tt-ke<.03&&Ni>0&&tt-Ul>.055){let yn=$i.filter(Le=>Nt[Le].t>0&&Nt[Le].t<.985&&Nt[Le].flugMit&&Nt[Le].schild).map(Le=>Nt[Le].schild.seite),Ee=$i.filter(Le=>{let ft=Nt[Le];return ft.zeigen&&ft.t===0&&ft.lbl>.5&&Yt-ft.seit>.9&&(u?!yn.length:yn.indexOf(ft.schild.seite)<0)}).sort(Nn)[0];if(Ee!==void 0){let Le=Nt[Oe],ft=Nt[Ee];[Le.g,ft.g]=[ft.g,Le.g],[Le.reise,ft.reise]=[ft.reise,Le.reise],ft.reise=.17,ft.g=tt+.17,Ul=tt}}let ki=$i.filter(yn=>{let Ee=Nt[yn];return Ee.zeigen&&Ee.t===0||Ee.lbl>.02&&(!u||Ee.t===0)}).length,Jt=ii?Qe<.95?.4:.22:.14,Cn=!ht;if(ht)for(let yn=0;yn<qt;yn++)gn(yn)&&$d(yn)>=ke+.03&&(Cn=!0);let Mi=ht&&!Cn&&ki<2;if(Mi&&(Cn=!0),ki<qt&&Cn&&Qe>.2&&Yt-Gd>Jt){let yn=$i.filter(Ee=>{let Le=Nt[Ee];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Yt)&&(ht&&!Mi||Le.g-Le.reise-ke>(Mi?.015:.035))&&(ii?Xd(Le,!0):Bx(Le)&&(Le.dauer=Ux(Le))>=(ki<2?.5:.75))}).sort((Ee,Le)=>ii?Nt[Le].nah-Nt[Ee].nah:Nt[Le].dauer-Nt[Ee].dauer||Nt[Le].nah-Nt[Ee].nah);for(let Ee=0;Ee<yn.length&&ki<qt&&Yt-Gd>Jt;Ee++){let Le=Nt[yn[Ee]];if(Nx(Le)&&Ix(Le)&&(Le.zeigen=!0,Le.seit=Yt,Le.schieb=0,Le.dimm=1,Le.fin=Mi,Le.finPlatz=-1,Le.vzMin=ii?.1:-.02,ki++,Gd=Yt,Oo>.2&&Yt-mg>.28&&(mg=Yt,hn.ereignis("tipp",yn[Ee])),!ht)){let ft=null;for(let bn=0;bn<er;bn++){let ri=Nt[bn];!ri.zeigen&&ri.t===0&&(!ft||ri.g-ri.reise>ft.g-ft.reise)&&(ft=ri)}ft&&ft.g-ft.reise>Le.g-Le.reise&&([Le.g,ft.g]=[ft.g,Le.g],[Le.reise,ft.reise]=[ft.reise,Le.reise])}}}Nt.forEach(yn=>{yn.vorn=0}),$i.forEach(yn=>{let Ee=Nt[yn];Ee.dimmZ=1,Ee.schiebZ=0});{let yn=$i.filter(Ee=>Nt[Ee].lbl>.03&&Nt[Ee].schild&&Nt[Ee].schild.da);yn.forEach(Ee=>{let Le=Nt[Ee],ft=Le.schild,bn=ft.breit*(ft.k||1)/2+14,ri=11*(ft.k||1)+14;Math.abs(Pr-ft.x)<bn&&Math.abs(ba-ft.y)<ri&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Ee=0;Ee<yn.length;Ee++)for(let Le=Ee+1;Le<yn.length;Le++){let ft=Nt[yn[Ee]],bn=Nt[yn[Le]],ri=ft.schild,on=bn.schild,Ea=ri.y-(ft.schieb||0),Ta=on.y-(bn.schieb||0),Is=ft.t>0&&Yt-(ft.tBew||-9)<.4,Te=bn.t>0&&Yt-(bn.tBew||-9)<.4,ge=Is||Te;if(Math.abs(ri.x-on.x)>(ri.breit*(ri.k||1)+on.breit*(on.k||1))/2+(ge?34:12)||Math.abs(Ea-Ta)>=(ge?62:44))continue;if(ge){(Is&&Te?ft.t>bn.t?ft:bn:Is?bn:ft).dimmZ=0;continue}let xe=(44-Math.abs(Ea-Ta))/2,ct=Ea<=Ta?ft:bn,Xt=ct===ft?bn:ft;if(ct.schiebZ-=xe,Xt.schiebZ+=xe,Math.abs(ri.y-on.y)<(ii?21:34)&&Math.abs(ri.x-on.x)<(ri.breit*(ri.k||1)+on.breit*(on.k||1))/2+(ii?-4:10)){let Gt=ft.seit>bn.seit?ft:bn;Gt.dimmZ=0,ii||(Gt.dimm=Math.min(Gt.dimm===void 0?1:Gt.dimm,.5))}}$i.forEach(Ee=>{let Le=Nt[Ee];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}Jc=0,$i.forEach(yn=>{let Ee=Nt[yn];Ee.dimm=(Ee.dimm===void 0?1:Ee.dimm)+(Ee.dimmZ-(Ee.dimm===void 0?1:Ee.dimm))*(1-Math.exp(-l*(Ee.dimmZ<Ee.dimm?15:9))),Ee.schieb=(Ee.schieb||0)+(Ee.schiebZ-(Ee.schieb||0))*(1-Math.exp(-l*5));let Le=Ee.zeigen?(Ee.t>0?1:Ee.fin?p(-.35,-.05,Ee.vz):p(Ee.vzMin===void 0?.1:Ee.vzMin,(Ee.vzMin===void 0?.1:Ee.vzMin)+.2,Ee.vz))*p(.3,.7,ko):0;if(Ee.lbl+=(Le-Ee.lbl)*Re,Ee.t>0){let ft=Ee.sx>-900?Math.hypot(Ee.sx-Pr,Ee.sy-ba):0;(Ee.d0===null||Ee.d0===void 0)&&(Ee.d0=Math.max(ft,40));let bn=Math.min(p(.08,.26,ft/Ee.d0),p(22,58,ft))*(1-p(.9,.975,Ee.t));bn*=1-p(.15,.5,nr.copy(Ee.ort).distanceTo(mt.position)-Fi.distanceTo(mt.position)),Ee.lbl=Math.min(Ee.lbl,bn),Ee.zug=1-bn}else Ee.d0=null,Ee.zug=0;Ee.vorn=Ee.lbl,Ee.zeigen&&Ee.t>0&&(Ee.mit=!0),Ee.mit&&Ee.t<.985&&(Jc=Math.max(Jc,p(.8,.985,Ee.t))),Ee.mit&&Ee.t>=.95?(Ee.mit=!1,Ni>0&&!Ee.wTon&&(Ee.wTon=!0,Nd=Yt,hn.ereignis("wunsch",yn))):Ee.t===0&&(Ee.mit=!1,Ee.wTon=!1)})}gs.attributes.position.needsUpdate=!0,gs.attributes.aA.needsUpdate=!0,gs.attributes.aG.needsUpdate=!0,gs.attributes.aS.needsUpdate=!0,dd.striche.material.uniforms.uStrich.value=Ci,(Fe||gi.m.visible)&&["position","aTan","aA","aB"].forEach(qt=>{gi.g.attributes[qt].needsUpdate=!0}),gi.m.visible=Fe,Pt>E0&&E0>=0&&Ni>0&&Yt-Q1>.075&&(Q1=Yt,hn.ereignis("idee",Pt/er)),E0=Pt}else E0=ke<=-.02?0:er,ko=0,Ex=-1,Ul=-9,Jc=0,Oo=0,Vr.set(0,0,0),Bl*=Math.exp(-l*1.6),M<Me&&(Bl=0),st=Bl,ma.m.visible&&(ma.m.visible=!1,ma.aa.fill(0),Nt.forEach(u1)),$i.forEach(Zt=>{let Ci=Nt[Zt];Ci.zeigen=!1,Ci.lbl=0,Ci.mit=!1,Ci.zug=0});dd.punkte.visible=dd.striche.visible=Je;{let Zt=Je&&ko>.5&&!u;Zt!==ag&&(ag=Zt,i.classList.toggle("lw-o-wolke",Zt))}Vo!==null&&Vo<X.ring[0]&&M>=X.ring[0]&&M<X.eng[0]&&Ni>0&&(Od=Yt,hn.ereignis("ring")),Vo!==null&&Vo<X.eng[0]+.003&&M>=X.eng[0]+.003&&Ni>0&&hn.ereignis("enger"),Vo!==null&&Vo<X.zuend&&M>=X.zuend&&Ni>0&&(Ks=Yt,Ke.uWelle0.value.set(Qc.x,Qc.y,Qc.z,Yt),hn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Vo=M;let Ve=Yt-Ks,_t=Ks>0&&Ve>=0&&Ve<4,lt=_t?(1-Math.exp(-Ve*30))*Math.exp(-Ve*3):0,be=Yt-Od,tn=Od>0&&be>=0&&be<3&&M<X.zuend?(1-Math.exp(-be*20))*Math.exp(-be*2.4):0,Ct=Ri.material.uniforms;Ri.visible=Ho>.002&&Cs<1&&M<X.zuend+.004,Ri.visible&&(Ri.position.copy(Fi),Ct.uR.value=T0,Ct.uB.value=(u?.019:.0165)*(1-.4*ir)+.005,Ct.uA.value=p(0,.22,Ho)*(.8+2*ir*ir+.55*tn)*(1-Cs),Ct.uEng.value=ir,Ct.uInnen.value=.1*Ho+1.25*Math.pow(ir,1.5));let Fn=ps.material.uniforms;if(ps.visible=_t||ir>.02&&Cs<1,ps.visible){let Zt=_t?Qc:Fi,Ci=2*Math.max(.5,nr.copy(Zt).sub(mt.position).dot(Rs))*f/innerHeight;ps.position.copy(Zt),Fn.uPx.value=u?620:900,ps.scale.setScalar(Fn.uPx.value*Ci),Fn.uA.value=_t?Ve:-1,Fn.uEng.value=ir*ir*(1-Cs)}if(ms.visible=_t&&Ve<1,ms.visible){let Zt=ms.material.uniforms;ms.position.copy(Qc),Zt.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-Ve*4.5)),Zt.uB.value=.012+.03*Ve,Zt.uA.value=Math.exp(-Ve*5.5)*.55*(1-Math.exp(-Ve*40))}let Ye=fr.material.uniforms,vn=M>X.zuend,pn=0,Kn=-1,xn=0,mn=0;if(a&&(Hd+=((to===null?0:(E-to)/Math.max(l,.004))-Hd)*(1-Math.exp(-l*9))),pa.forEach(function(Zt,Ci){let Et=Be(Ci),gi=vn?_((E-(Et-Mt))/Mt,0,1):0;Zt.z.set(gi*gi*(3-2*gi)*.55+gi*.45,p(Et+.05,Et+1.05,E),p(Et-Mt+.3,Et-.2,E)*(1-p(Et+.9,Et+2.7,E)),vn?p(Et-Mt,Et-Mt+.32,E):0);let qt=a?Et-(Zt.vor||0):Et,Re=vn?p(qt,qt+.32,E):0;if(pn+=Re,a){if(E<qt-.3||!vn)Zt.tonDa=!1,Zt.blitzZeit=-99,Zt.tAn=-99;else if(!Zt.tonDa)if(to!==null&&to<qt&&Ni>0){let tt=Math.min(Hd,(E-to)/Math.max(l,.004)*1.5),Nn=E>=qt?0:tt>1e-4?(qt-E)/tt:9;if(Nn<.11){let gn=hn.muendung?hn.muendung(Ci,Nn):null;(gn!==null||Nn===0)&&(Zt.tonDa=!0,Zt.blitzZeit=Yt+(gn||0),Zt.tAn=-99)}}else E>=qt&&(Zt.tonDa=!0)}else to!==null&&to<Et&&E>=Et&&Ni>0&&vn?(Zt.blitzZeit=Yt,Zt.tAn=-99,hn.ereignis("muendung",Ci)):E<Et-.05&&(Zt.blitzZeit=-99,Zt.tAn=-99);let ht=Yt-Zt.blitzZeit,di=Zt.blitzZeit>0&&ht>=0&&ht<4,ii=di?Math.exp(-ht*2.1)*(1-Math.exp(-ht*16)):0,k=a&&Zt.pT?-Zt.pT.y:Et-Bn,Oe=di?k+ht*2.6:99;if(Zt.blitz=vn?.45*Math.exp(-Math.pow((E-qt)/.38,2))+.9*ii:0,di&&Oe>=E-.05&&Zt.tAn<0&&(Zt.tAn=Yt),Ye.uKom.value[Ci].set(k,Re,Oe,di?Math.exp(-ht*.9)*(1-Math.exp(-ht*25))*(1-p(E-.1,E+.3,Oe))*1.1:0),Zt.tAn>0){let tt=Yt-Zt.tAn;tt<2.5&&(mn=Math.max(mn,(1-Math.exp(-tt*14))*Math.exp(-tt*2.4)))}Zt.blitz>xn&&(xn=Zt.blitz,Kn=Ci)}),to=E,zc.visible=vn&&E>Be(0)-Mt-.05&&E<Be(vt-1)+2.8,es.visible=xn>.01,es.visible){let Zt=pa[Kn],Ci=a&&Zt.pT?Zt.pT:Zt.p[3],Et=es.material.uniforms,gi=2*Math.max(.5,nr.copy(Ci).sub(mt.position).dot(Rs))*f/innerHeight;Et.uStark.value=Math.min(.9,.75*xn),Et.uUnruhe.value=.15,Et.uGlimm.value=0,Et.uSplit.value.set(9,0),Et.uBunt.value=0,Et.uWeich.value=1,md(es,Ci,1.4+1.4*xn,(15+26*xn)*(u?.7:1),gi)}let ci=2*Math.max(.5,Math.hypot(mt.position.x,mt.position.z))*f/innerHeight;fr.visible=M>=X.zuend-.001&&E>Ge+.005&&E<30,fr.visible&&(Ye.uKern.value=(u?1.3:1.55)*ci,Ye.uEnde.value=E,Ye.uAn.value=1,Ye.uZuend.value=_t?Math.exp(-Ve*5)*.6:0,Ye.uBreit.value=Math.min(1.8,((Ye.uKern.value*(1+vt*Ye.uSchritt.value)*2.7+2*ci)*2+4*ci)*2.8*3.4));let bi=de/er,Ir=p(Ge,dt,E),zr=1-p(.5,.9,bi),fi=Math.abs(Ni);Ud-=l,(Ud<=0||fi>.02&&j1<=.02&&Yt-w0>.7)&&zr>0&&Y>.9&&(w0=Yt,Dd=Yt*7.31%1,Ud=3+Yt*3.7%1*1.4),j1=fi;let Gr=Yt-w0;J.uSplit.value.set(zr>0?Gr:9,Dd);let rr=Yt-Nd,un=Math.max(Jc,rr>=0&&rr<3.5?Math.exp(-rr*2.3):0)*1.45;J.uGlimm.value=(Math.exp(-Gr*5)*.55+Math.min(.6,fi*7))*(.35+.65*zr)+st*.7+Ke.uPuls.value*.5+ze*1.4+un*1.05+tn*.9+ir*ir*(1-Cs)*.8+lt*1.2+mn*.9,J.uGlimm.value+=.7*p(.92,1,bi)*(1-Cs),J.uUnruhe.value=(1-.62*bi)*(1-.5*Ir)+ir*(1-Cs)*.5,J.uFlach.value=me,J.uStark.value=Y*(1-p(-.2,4,E)*.85);let Wr=p(X.zuend-.0015,X.zuend+.0025,M),is=1-.5*Math.pow(ir,1.4),Sa=p(.92,1,bi)*(1-Wr),Ps=(pe<.05?ue:2.4+4.6*bi+.6*Ir+st*.9)*(1+.9*ze+.36*un+.3*tn+.25*mn),Ls=(13+37*bi+14*Ir)*(1+st*.12+1.5*ze+.42*un+.3*tn+.18*mn)*(u?.65:1)*is*(1+.3*Sa),Ai=(2.2+.22*pn)*(1+.35*mn)*(u?.85:1),wa=(13+1.6*pn)*(1+.45*mn+.35*lt)*(u?.75:1);md(El,Fi,Ps+(Ai-Ps)*Wr,Ls+(wa-Ls)*Wr,q),El.visible=J.uStark.value>.002,J.uWarm.value=p(0,.3,bi)*(1-Wr)*(1-.6*ir),Ke.uFunkeL.value.set(Fi.x,Fi.y,Fi.z,J.uStark.value*(.6+.9*bi+.5*tn+.5*ir*(1-Cs)+1.6*lt+.6*mn)),Ke.uRingL.value.set(Fi.x,Fi.y,Fi.z,T0),Ke.uRingHell.value=Ri.visible?p(0,.5,Ho)*(.35+2*ir)*(1-Cs):0,Ke.uStrahlL.value.set(Ge,E,fr.visible?(.42+.085*pn)*(1+1.5*lt):0,Ye.uKern.value*(1+Ye.uSchritt.value*pn)*2.7+2*ci),gg=pn}Xe.forEach(function(l){let M=l.b/2+.04,E=l.h/2+.04,f=[],L=[];[[0,E,M,E,0,.25],[M,E,M,-E,.25,.7],[M,-E,0,-E,.7,1]].forEach(J=>{[1,-1].forEach(Y=>{f.push(J[0]*Y,J[1],0,J[2]*Y,J[3],0),L.push(J[4],J[5])})});let q=new $n;q.setAttribute("position",new ui(f,3)),q.setAttribute("aL",new ui(L,1));let Z=new Oa(q,Bc.material.clone());Z.renderOrder=16,Z.frustumCulled=!1,l.gruppe.add(Z),l.rahmen=Z.material.uniforms});let vg=nt.farben.map(function(l,M){let E=Yc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let f={};return Q(li(M)).getRGB(f,wi),E.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),Nl=[],Yd=[],xg=new Float32Array(We),Kd=new Float32Array(We),Jd=w(),P0=w(),Di=w(),Ma=w();for(let l=0;l<We;l++)Nl.push(w()),Yd.push({x:0,y:0,w:0});let iu=new $n,yg=new Float32Array(We*6),Qd=new Float32Array(We*2);iu.setAttribute("position",new Wt(yg,3).setUsage(Es)),iu.setAttribute("aA",new Wt(Qd,1).setUsage(Es));let L0=new Oa(iu,new rn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},wt)));L0.frustumCulled=!1,L0.renderOrder=5,Bt.add(L0);let jd=-1,_g=0,I0=1.4,z0=null;function bg(){let l=Math.tan(Pl*Math.PI/360),M=mt.aspect<.8;!z0&&$a&&(z0=$a.closest(".lw-text"));let E=z0?z0.offsetTop:0;return(E>20?1-2*Math.max(M?120:96,E-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function Gx(l,M){let E=Math.tan(mt.fov*Math.PI/360),[f,L]=Xe,q=hs,Z=M>4.7&&M<L.oben_s-3||!!q&&M>L.unten_s+4.6&&M<q.oben_s-2.4,J=pt&&!u?p(ne+.62,ne+.9,M)*(1-p(ne+1.9,ne+2.3,M)):0;if(Z){mt.getWorldDirection(Rs),Jd.setFromMatrixColumn(mt.matrixWorld,0),P0.setFromMatrixColumn(mt.matrixWorld,1);let pe=0;for(let Qe=0;Qe<We;Qe++){let Je=Yd[Qe];ua(Qe,M,fa,Nl[Qe],Ma),Je.w=2*Math.max(.5,nr.copy(Nl[Qe]).sub(mt.position).dot(Rs))*E/innerHeight,nr.copy(Nl[Qe]).project(mt),Je.x=(nr.x*.5+.5)*innerWidth,Je.y=(-nr.y*.5+.5)*innerHeight,pe=Math.max(pe,Je.y),ua(Qe,M+.85,fa,Di,Ma),Di.project(mt),xg[Qe]=(Di.x*.5+.5)*innerWidth}let ze=pe+(u?46:70);for(let Qe=0;Qe<We;Qe++)Kd[Qe]=_(xg[Qe],70,innerWidth-70);let ke=1-p(ne+2.6,ne+4.2,M);for(let Qe=0;Qe<We;Qe++){let Je=vg[Qe],de=Yd[Qe],st=zt(Qe),cn=u?4.9+.5*Qe:5+.29*Qe,Pt,Fe;if(u)Pt=p(st-.83,st-.63,M)*(Qe<We-1?1-p(st-.05,st+.13,M):1-p(st+.35,st+.7,M)),Fe=p(st-.83,st-.63,M);else{Pt=p(st-.95,st-.45,M)*ke,Fe=p(st-.4,st-.15,M)*(Qe<We-1?1-p(st+Mn-.65,st+Mn-.42,M):pt?1-p(ne+.3,ne+.5,M):1)*(1-p(ne+1.6,ne+2.6,M)),Fe=Math.max(Fe,J);let be=_(Math.round((M-je)/Mn),0,We-1),tn=p(je-1.2,je-.7,M)*(1-p(ne+(pt?.3:.4),ne+(pt?.7:1.2),M));Qe!==be&&(Pt*=1-.55*tn)}let Ve=Qe===f.leit?f:L,_t=Qe===f.leit?p(fs+.05,fs+1.05,M)*(1-p(f.oben_s-3.9,f.oben_s-2.7,M)):Qe===L.leit?p(f.unten_s+5.2,f.unten_s+6.2,M)*(1-p(L.oben_s-3.9,L.oben_s-2.7,M)):0;if(q&&Qe===q.leit){let be=p(L.unten_s+5.2,L.unten_s+6.2,M)*(1-p(q.oben_s-3.9,q.oben_s-2.7,M));be>_t&&(_t=be,Ve=q)}Pt=Math.max(Pt,_t),Fe=Math.max(Fe,p(.5,1,_t));{let be=_t>.02?Ve.leitText:pt&&(u||M>ne+.56)?pt[Qe]:nt.farben[Qe][1];Je.platz.textContent!==be&&(Je.el.classList.toggle("lw-leit",_t>.02),Je.el.classList.toggle("lw-konz",!!pt&&be===pt[Qe]),Je.platz.textContent=be,Je.breit=Math.max(Je.el.offsetWidth,Je.platz.offsetWidth)+8||0)}Je.sicht=Pt,Je.ort.copy(Nl[Qe]).addScaledVector(Jd,(Kd[Qe]-de.x)*de.w).addScaledVector(P0,(de.y-ze)*de.w),Math.abs(Fe-Je.platzA)>.004&&(Je.platzA=Fe,Je.platz.style.opacity=Fe.toFixed(3));let lt=(ze-15-de.y-10)/Math.max(1,ze-de.y);nr.copy(Nl[Qe]).addScaledVector(P0,-10*de.w),Di.copy(nr).addScaledVector(Jd,(Kd[Qe]-de.x)*de.w*lt).addScaledVector(P0,-(ze-15-de.y-10)*de.w),yg.set([nr.x,nr.y,nr.z,Di.x,Di.y,Di.z],Qe*6),Qd[Qe*2]=Pt*.22,Qd[Qe*2+1]=Pt*.8}iu.attributes.position.needsUpdate=!0,iu.attributes.aA.needsUpdate=!0}else for(let pe=0;pe<We;pe++)vg[pe].sicht=0;L0.visible=!1;let Y=_(Math.floor((M-je)/Mn)+1,0,We);Y>jd&&jd>=0&&Ni>0&&Yt-_g>.09&&(_g=Yt,hn.ereignis("bahn",Y-1)),jd=Y;let me=p(qe-1.5,qe+1.2,M),ue=l0.material.uniforms;if(l0.visible=me>.001,l0.visible){mt.getWorldDirection(Rs);let pe=2*Math.max(.5,nr.copy(d1).sub(mt.position).dot(Rs))*E/innerHeight;I0+=(bg()-I0)*(1-Math.exp(-l*5)),ue.uStark.value=me,ue.uGlimm.value=Ke.uPuls.value*.7,ue.uUnruhe.value=.8-.1*Ll,ue.uBunt.value=.6+.1*Ll,md(l0,d1,3.2+Ll*1.5+Ke.uPuls.value*1.2,(24+Ll*13)*(u?.7:1),pe)}}let Mg=sn?As(sn.licht):null,Lr={t:0},kl=sn?sn.baue({szene:Bt,kamera:mt,renderer:j,U:Ke,KUNDE:cr,LEICHT:u,ADD:wt,weich:p,klemme:_,tafel:As,v3:w,spektrum:Q,zuf:H,BAHN_X:ut,S_ST:Xi,ZONE:hs,L3:$t,wurzel:e,html:i,Klang:hn,schild:Yc,leuchten:tr,korn:Do,param:n,bandOrt:(l,M,E,f)=>ua(l,M,fa,E,f)}):null;window.addEventListener("resize",Fd),Fd(),b0();let ru=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,su=null,F0=-1,ep=ru?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let E=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",l);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=f.map(function(Fe){let Ve=document.createElement("canvas"),_t=96,lt=_t/2,be=Ve.getContext("2d");Ve.width=Ve.height=_t;let tn=function(Ct,Fn,Ye,vn,pn){let Kn=be.createRadialGradient(0,0,0,0,0,Ye);Kn.addColorStop(0,vn),Kn.addColorStop(.3,pn),Kn.addColorStop(1,"rgba(0,0,0,0)"),be.save(),be.translate(lt,lt),be.scale(Ct,Fn),be.fillStyle=Kn,be.beginPath(),be.arc(0,0,Ye,0,6.2832),be.fill(),be.restore()};return be.globalCompositeOperation="lighter",tn(1,1,lt*.5,"#ffffff",Fe),tn(1,.085,lt,"#ffffff",Fe),tn(.085,1,lt,"#ffffff",Fe),Ve}),q=[],Z=1,J=0,Y=0,me=!0,ue=0,pe=Math.random(),ze=0,ke=0,Qe=0,Je=function(){Z=Math.min(u?1.25:1.5,window.devicePixelRatio||1),J=innerWidth,Y=innerHeight,l.width=Math.round(J*Z),l.height=Math.round(Y*Z),me=!0};Je(),window.addEventListener("resize",Je);let de=(Fe,Ve)=>Fe+(Ve-Fe)*Math.random(),st=(ru===2?120:64)*(u?.6:1),cn=ru===2?1.3:1;function Pt(Fe,Ve){let _t=Fe[2]-Fe[0],lt=Fe[3]-Fe[1],be=Ve%1*2*(_t+lt);return be<_t?[be-_t/2,-lt/2]:be<_t+lt?[_t/2,be-_t-lt/2]:be<2*_t+lt?[_t/2-(be-_t-lt),lt/2]:[-_t/2,lt/2-(be-2*_t-lt)]}return{stoss(Fe){let Ve=Fe[2]-Fe[0],_t=Fe[3]-Fe[1],lt=Math.hypot(Ve,_t)/2;ke=(Fe[0]+Fe[2])/2,Qe=(Fe[1]+Fe[3])/2;for(let be=0;be<st;be++){let tn=Math.random()*6.2832,Ct=de(.42,1.12)*lt*(Math.random()<.2?1.2:1),Fn=de(1.7,2.6);q.push({x:Math.cos(tn)*Ve*.04,y:Math.sin(tn)*_t*.04,vx:Math.cos(tn)*Ct*Fn,vy:Math.sin(tn)*Ct*Fn*.8-de(0,30),zug:Fn,fall:de(18,46)*cn,r:de(8,17)*(Math.random()<.14?1.6:1)*cn*(u?.8:1),alt:-de(0,.12),leben:de(1.3,2.5),f:be%f.length,ph:Math.random()*6.28,fl:de(7,15),a:de(.65,1)})}},bild(Fe,Ve,_t){if(Ve&&(ke=(Ve[0]+Ve[2])/2,Qe=(Ve[1]+Ve[3])/2),Ve&&_t){if(ue-=Fe,ue<=0){ue=(ru===2?.1:.2)*de(.5,1.5);let lt;if(Math.random()<.45){let be=Math.random()*6.2832,tn=u?12.5:14.4,Ct=Math.min(Ve[2]-Ve[0],tn*22)/2+de(6,22),Fn=tn*1.25+de(6,16);lt=[Math.cos(be)*Ct,(Ve[3]-Ve[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-tn*1.25+Math.sin(be)*Fn]}else lt=Pt(Ve,Math.random());q.push({x:lt[0],y:lt[1],vx:lt[0]*.012,vy:lt[1]*.012-4,zug:1,fall:0,r:de(8,15)*cn*(u?.8:1),alt:0,leben:de(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:de(5,9),a:de(.6,.95)})}if(ru===2&&(pe=(pe+Fe/4.4)%1,ze-=Fe,ze<=0)){ze=.014;let lt=Pt(Ve,pe);q.push({x:lt[0],y:lt[1],vx:0,vy:0,zug:1,fall:0,r:de(9,15),alt:0,leben:de(.4,.7),f:Math.random()<.5?7:Math.floor(pe*7),ph:0,fl:0,a:.85})}}if(!q.length){me||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),me=!0);return}me=!1,M.setTransform(Z,0,0,Z,0,0),M.clearRect(0,0,J,Y),M.globalCompositeOperation="lighter",q.length>320&&q.splice(0,q.length-320);for(let lt=q.length-1;lt>=0;lt--){let be=q[lt];if(be.alt+=Fe,be.alt>=be.leben){q.splice(lt,1);continue}if(be.alt<0)continue;let tn=Math.exp(-Fe*be.zug);be.vx*=tn,be.vy=be.vy*tn+be.fall*Fe,be.x+=be.vx*Fe,be.y+=be.vy*Fe;let Ct=be.alt/be.leben,Fn=be.a*Math.min(1,be.alt*14)*(Ct>.55?1-(Ct-.55)/.45:1)*(be.fl?.62+.38*Math.sin(be.ph+be.alt*be.fl):1),Ye=be.r*(1-.35*Ct);Fn<=.01||(M.globalAlpha=Fn,M.drawImage(L[be.f],ke+be.x-Ye,Qe+be.y-Ye,Ye*2,Ye*2))}M.globalAlpha=1}}})():null,tp=new ol,au=fe,np=!0,D0=!document.hidden,Yt=0,ou=null,U0=-99,ip=null,B0=0,Sg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){D0=!document.hidden,hn.sicht&&hn.sicht(D0),D0&&(tp.getDelta(),N0(1500),kt.letzt=0,requestAnimationFrame(op))}),window.addEventListener("resize",function(){N0(1500)});let rp=w(),Js=w(),lu=w(),sp=w(),no=new Ei,Wx=new Ei,qx=new Ei,Xx=new os,ap=w(),Zx=new Ei;function $x(l,M){let E=1-p(-1.5,1.5,l),f=M&&qn<X.zuend?1-p(Me+.0015,X.zuend-.005,qn):0,L=M?1-f:1;wl.a.material.uniforms.uDa.value=L,wl.b.visible=f>.002,wl.b.material.uniforms.uDa.value=f,Dc.a.visible=E*L>.001,Dc.a.material.uniforms.uHell.value=E*L,Dc.b.visible=E*f>.002,Dc.b.material.uniforms.uHell.value=E*f,f>.002&&(ap.set(0,-l,0),[wl.b,Dc.b].forEach(function(q){q.quaternion.copy(Dl),q.position.copy(ap).applyQuaternion(Dl).negate().add(ap)})),vs.quaternion.copy(M?Dl:Zx)}function op(){if(!D0)return;requestAnimationFrame(op);let l=Math.min(tp.getDelta(),.05);if(ts)return;Yt+=l,qn<0?(gr=Ya,Wc=gr):gr+=(Ya-gr)*(1-Math.exp(-l*6.5)),Math.abs(Ya-gr)<2e-5&&(gr=Ya),qn=an(gr),x0=Vt(gr),Ni+=((gr-Wc)/Math.max(l,.001)-Ni)*(1-Math.exp(-l*8)),Wc=gr;let M=Mg?Mg(x0):0,E=Sd(qn)+M,f=Oc(qn)+M;F(f,np?9:l),B0+=((f-(ip===null?f:ip))/Math.max(l,.001)-B0)*(1-Math.exp(-l*10)),ip=f,Ke.uZug.value=_(B0*.11,-1.3,1.3),Ke.uFront.value=f,Ke.uZeit.value=Yt,Do.uniforms.uZeit.value=Yt%10,Ke.uPuls.value*=Math.exp(-l*2.2),Ke.uFluss.value+=l*(.85+1.25*Math.max(0,B0)),Ke.uNebel.value=1-p(-3,2,f),vs.visible=Ke.uNebel.value>.001&&x.indexOf("nebel")<0,Xs+=(Ka-Xs)*(1-Math.exp(-l*3.5)),xa+=(Ja-xa)*(1-Math.exp(-l*3.5)),No+=((Qa?1:0)-No)*(1-Math.exp(-l*5)),Ke.uMausAn.value=No,Qa&&Ke.uMaus.value.set(Ka,-Ja),ja*=Math.exp(-l*1.4),qc+=(ja-qc)*(1-Math.exp(-l*5));let L=_(Xs+qc,-1.4,1.4);gx(gr,L),mx(),ou===null?f>=0&&i.classList.add("lw-gebrochen"):ou<0&&f>=0?(U0=Yt,i.classList.add("lw-gebrochen"),Ke.uWelle0.value.set(Xa.x,Xa.y,Xa.z,Yt),hn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&ou>=-.3&&i.classList.remove("lw-gebrochen"),ou=f,Sg!==null&&(U0=Yt-Sg,Ke.uWelle0.value.set(Xa.x,Xa.y,Xa.z,U0));let q=Yt-U0,Z=q<6?Math.exp(-q*1.7):0,J=q<2?Math.exp(-q*11):0,Y=q<3?Math.exp(-q*2.4)*(1-Math.exp(-q*22)):0,me=p(-2,-1.3,f),ue=p(-1.5,-1,f)*(1-p(14,22,f)),pe=.44*(1-p(-1.6,-.9,f)),ze=Math.exp(-Math.pow((f+.86)/.1,2));Bc.material.uniforms.uZeichne.value=me,Bc.material.uniforms.uAn.value=1-p(12,20,f)*.9+ze*1.5,Bc.visible=me>0&&f<24,Fo.uniforms.uLicht.value=ue,g1.uniforms.uLicht.value=ue,Fo.uniforms.uBruch.value=Z,Fo.uniforms.uGlut.value=p(_n-2.5,_n+.1,f)*(1-p(10,20,f)*.7)+Z*1.2,Fo.uniforms.uFarbig.value=p(-.1,.3,f),Uc.visible=vd.visible=ue>.002,Nc.material.uniforms.uInnen.value=_((f-_n)/-_n,0,1)*1.15,Nc.visible=f>_n&&f<26;let ke=p(-2,-1.3,f)*(1-p(.6,3.5,f)),Qe=fe+(Math.sin(Yt*.5)*.012+Xs*.13)*ke;Math.abs(Qe-au)>1e-5&&(au+=(Qe-au)*(1-Math.exp(-l*7)),rx(au)),Tl.rotation.z=au-fe+pe,Tl.rotation.x=xa*.1*ke,Tl.rotation.y=Math.sin(Yt*.3)*.03+Xs*.06*ke,ga.material.uniforms.uBruch.value=Z,ga.material.uniforms.uGrell.value=J,ga.material.uniforms.uRest.value=p(-.05,.4,f)*(1-p(3,7,f)),ga.visible=f>-.1&&f<8,Ws.material.uniforms.uR.value=q*.16,Ws.material.uniforms.uA.value=q<5?Math.exp(-q*1.1)*1.4:0,Ws.visible=q<5,Ke.bandHell.value=1+Z*.9;let Je=-1,de=-1,st=0,cn=0;if(Xe.forEach((Ye,vn)=>{let pn=_((f-Ye.oben_s)/(Ye.unten_s+.4-Ye.oben_s),0,1),Kn=p(Ye.s+1,Ye.s+2.6,E),xn=p(Ye.oben_s-2.2,Ye.oben_s-.3,f);Ye.auf=pn,Ye.fern=Kn,Ye.flaeche.uAuf.value=pn,Ye.schein.uAn.value=p(.1,1,pn),Ye.rahmen.uZeichne.value=xn,Ye.rahmen.uAn.value=1-.8*p(.05,.9,pn),Ye.gruppe.visible=!Ae&&xn>0&&E<Ye.s+9,pn>.985&&Kn<.03&&(Je=vn),!Ae&&pn>.3&&Kn<.6&&(de=vn),pn>.805&&!Ye.fertig?(Ye.fertig=!0,ou!==null&&Ni>1e-5&&(Ye.moment=Yt,Ke.uWelle0.value.set(ut,-Ye.s,0,Yt),Ke.uWelle1.value.set(ut,-Ye.s,0,Yt),hn.ereignis("werk",vn),F0=vn)):pn<.5&&(Ye.fertig=!1);let mn=Yt-Ye.moment,ci=mn<3?Math.exp(-mn*3.2)*(1-Math.exp(-mn*30)):0;Ye.flaeche.uBlitz.value=ci,Ye.schein.uAn.value*=1+2.6*ci,Ye.ring.visible=mn<4.5,Ye.ring.visible&&(Ye.ring.material.uniforms.uR.value=mn*.2+.12,Ye.ring.material.uniforms.uA.value=Math.exp(-mn*1.2)*1.1),st=Math.max(st,ci),cn=Math.max(cn,mn<3?Math.exp(-mn*2.6)*(1-Math.exp(-mn*22)):0);let bi=Je===vn?1:0;Ye.gruppe.rotation.y+=(Xs*.09*bi-Ye.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ye.gruppe.rotation.x+=(xa*.06*bi-Ye.gruppe.rotation.x)*(1-Math.exp(-l*4))}),!Ae&&f>ot[0]-9&&!Za.length&&(Za=bd.map(Ye=>h0(Ye,0))),Je===0&&Za.length){d0+=l;let Ye=Xe[0].flaeche;d0>4.2?(Ye.uBild.value=Za[f0],f0=(f0+1)%Za.length,Ye.uBild2.value=Za[f0],Ye.uMisch.value=0,d0=0):Ye.uBild2.value!==Cl&&(Ye.uMisch.value=p(3,4.2,d0))}if(!Ae&&f>ot[1]-12&&cx(),Rr){let Ye=Xe[1].auf>.5&&Xe[1].fern<.6;if(Ye&&Rr.paused){let pn=Rr.play();pn&&pn.catch&&pn.catch(function(){})}else!Ye&&!Rr.paused&&Rr.pause();let vn=Xe[1].flaeche;vn.uMisch.value+=((kc&&Ye?1:0)-vn.uMisch.value)*(1-Math.exp(-l*3))}let Pt=Ks>0&&Yt-Ks>=0&&Yt-Ks<2?Math.exp(-(Yt-Ks)*9)*.6:0;tr.strength=.5+.22*p(.3,1,qn)+J*.9+Z*.2+st*.45+Pt*.5,Do.uniforms.uSaum.value=7e-4*p(-.5,.5,f)+Z*.012+Math.min(.004,Math.abs(Ni)*.02)*p(-.6,.4,f);let Fe=T1(E),Ve=Yt-Ks,_t=Ks>0&&Ve>=0&&Ve<3?Math.exp(-Ve*2.6)*(1-Math.exp(-Ve*22)):0,lt=_1(E)+Y*1.3+cn*.55+_t*.45,be=b1(E)+L*.3*Fe+Math.sin(Yt*.17)*.015*Fe,tn=M1(E)-xa*.5*Fe+Math.sin(Yt*.23)*.03*Fe;if(Js.set(E1(E)+Math.sin(be)*lt,-E+tn,Math.cos(be)*lt),Il.set(w1(E)+L*.42*Fe,-E-S1(E)-p(qe-6,qe-1,E)*I0-xa*.2*Fe,0),Y>.001&&(Js.x+=Math.sin(q*41)*.05*Y,Js.y+=Math.cos(q*53)*.05*Y),_t>.001&&(Js.x+=Math.sin(Ve*37)*.025*_t,Js.y+=Math.cos(Ve*47)*.03*_t),u){let Ye=Xe[0],vn=p(fs-.2,fs+1.3,f)*(1-p(Ye.oben_s-7,Ye.oben_s-3.2,f))*1.05;Js.x-=vn,Il.x-=vn}{let Ye=p(.15,.85,Se(qn)),vn=qn>=Me,pn=Ye*No*(1-p(X.eng[0],X.zuend-.002,qn));no.identity(),sp.set(0,1,0),Ye>.001&&qn<X.zuend&&(lu.set(0,-f,0),vn||no.slerp(Wx.copy(Dl).invert(),Ye),no.multiply(qx.setFromEuler(Xx.set(xa*.05*pn,Xs*.07*pn,0))),Js.sub(lu).applyQuaternion(no).add(lu),Il.sub(lu).applyQuaternion(no).add(lu),sp.applyQuaternion(no)),$x(f,vn)}mt.position.copy(Js),mt.up.copy(sp),mt.lookAt(Il),vs.position.copy(Js),Ke.uFokus.value=Js.distanceTo(Il);let Ct=p(X.zuend-.004,X.zuend+.004,qn)*(1-p(Ne-.01,Ne+.02,qn));mt.rotateZ(_(Ni*1.4,-.07,.07)*(1-.7*p(1,6,E))*(1-Ct)-L*.055*Fe*(1-.6*Ct));let Fn=Pl+_(Math.abs(Ni)*70,0,7)+Y*6+cn*3.5+_t*2.5;Math.abs(mt.fov-Fn)>.01&&(mt.fov+=(Fn-mt.fov)*(1-Math.exp(-l*6)),mt.updateProjectionMatrix()),kl&&(Lr.t=x0,Lr.dt=l,Lr.zeit=Yt,Lr.front=f,Lr.tau=E,Lr.neig=L,Lr.zx=Xs,Lr.zy=xa,Lr.tempo=Ni,Lr.pp=gr,Lr.p=qn,Lr.hoch=mt.aspect<.8,Lr.seit=mt.aspect,Lr.ton=hn,kl.bild(Lr)),mt.updateMatrixWorld(),Vx(l,qn,f),Gx(l,f);for(let Ye=0;Ye<zl.length;Ye++){let vn=zl[Ye];vn.wo&&vn.zeige(vn.wo())}if(su=null,Rd.forEach((Ye,vn)=>{let pn=Xe[vn],Kn=de===vn;if(Kn){pn.gruppe.updateMatrixWorld();let xn=1e9,mn=1e9,ci=-1e9,bi=-1e9;for(let Ir=0;Ir<4;Ir++){rp.set((Ir%2?.5:-.5)*pn.b,(Ir<2?.5:-.5)*pn.h,0).applyMatrix4(pn.gruppe.matrixWorld).project(mt);let zr=(rp.x*.5+.5)*innerWidth,fi=(-rp.y*.5+.5)*innerHeight;xn=Math.min(xn,zr),mn=Math.min(mn,fi),ci=Math.max(ci,zr),bi=Math.max(bi,fi)}Ye.style.left=xn+"px",Ye.style.top=mn+"px",Ye.style.width=ci-xn+"px",Ye.style.height=bi-mn+"px",su=[xn,mn,ci,bi]}Ye.hidden===Kn&&(Ye.hidden=!Kn,!Kn&&_a&&_a.classList.remove("lw-tauchen"))}),ep&&(F0>=0&&(su&&de===F0&&ep.stoss(su),F0=-1),ep.bild(l,su,de>=0&&Xe[de].fertig&&!ts)),Vc){let Ye=performance.now(),vn=Ye-Ed,pn=!Td&&(Ae?qn<Ze-.002:qn<.02),Kn=Ye<Ad&&vn>250,xn=ko>.5&&qn<Me,mn=i.classList.contains("lw-selbst"),ci=(pn||Kn||vn>700&&qn<p0-.04)&&!ts&&qn<p0-.005;if(Vc.classList.toggle("lw-an",ci),Vc.classList.toggle("lw-gross",pn||Kn||xn&&vn>2600||!mn&&vn>3200),wd){let bi=pn?"Nach unten scrollen":de>=0&&Hi?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":mn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";wd.textContent!==bi&&(wd.textContent=bi)}}qn<p0-.01&&(Zs*=Math.exp(-l*.8)),hn.stille(Zs),hn.takt(l,qn,Ni,f>=0,p(.86,p0+.02,qn)),Uc.visible&&(x1.forEach(Ye=>{Ye.userData.s=Ye.visible,Ye.visible=!1}),j.setRenderTarget(gd),j.clear(),j.render(Bt,mt),j.setRenderTarget(null),x1.forEach(Ye=>{Ye.visible=Ye.userData.s})),x.indexOf("komp")>=0&&!v?j.render(Bt,mt):Cr.render(l),np&&(np=!1,i.classList.add("lw-bereit"),v?(Ke.uMenge.value=yt[kt.stufe].menge,kt.ruhBis=performance.now()+900,kt.einmessBis=performance.now()+13e3,kt.t=0,kt.n=0):N0(u?5e3:3500),Ae||setTimeout(function(){Za.length||(Za=bd.map((vn,pn)=>h0(vn,pn*450)))},3200)),Yx()}let kt={einmessBis:0,stufe:Dt,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function N0(l){kt.ruhBis=Math.max(kt.ruhBis,performance.now()+l),kt.t=0,kt.n=0}function lp(l){let M=kt.stufe,E=yt[M],f=yt[l],L=performance.now();if(l>M&&L-kt.hochZeit<2e4&&(kt.gesperrt[M]=!0),l<M&&(kt.hochZeit=L),kt.stufe=l,kt.gut=0,kt.schlecht=0,kt.wechsel++,i.setAttribute("data-lw-stufe",l),Ke.uMenge.value=f.menge,Cr.glaettung&&Cr.glaettung(f.ms||0),v&&!u&&(wn=f.ms?.75:.5,i.toggleAttribute("data-lw-spar",!f.ms)),f.pr!==E.pr||f.schein!==E.schein){Ft=f.schein,j.setPixelRatio(f.pr);let q=qn;Fd(),qn=q,Wc=q}v&&L<kt.einmessBis?(kt.ruhBis=L+450,kt.t=0,kt.n=0):N0(1500)}let wg=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,pr={t:0,n:0,mx:0,tief:999,hg:0};function Yx(){if(n.has("fest"))return;let l=performance.now(),M=kt.letzt?(l-kt.letzt)/1e3:0;if(kt.letzt=l,wg&&M&&(pr.t+=M,pr.n++,M>pr.mx&&(pr.mx=M),M>.1&&pr.hg++,pr.t>=.5)){let L=pr.n/pr.t,q=yt[kt.stufe];l>kt.ruhBis+2e3&&L<pr.tief&&(pr.tief=L),wg.textContent=Math.round(L)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(pr.mx*1e3)+` ms
Stufe `+(kt.stufe+1)+"/"+yt.length+" \xB7 Dichte "+q.pr+" von "+Math.round(Pe*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(pr.tief<999?Math.round(pr.tief):"\u2013")+" \xB7 H\xE4nger "+pr.hg+" \xB7 Ton "+(hn.rate?hn.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),pr.t=0,pr.n=0,pr.mx=0}if(!M||l<kt.ruhBis){kt.t=0,kt.n=0;return}if(v?M>1.5:M>.2){kt.t=0,kt.n=0;return}kt.t+=M,kt.n||(kt.liste.length=0),kt.n++,kt.liste.push(M);let E=v&&l<kt.einmessBis;if(kt.t<(v?E?.6:1:2)||v&&kt.n<3)return;let f=v?1/kt.liste.sort((L,q)=>L-q)[kt.liste.length>>1]:kt.n/kt.t;if(kt.bps=f,kt.t=0,kt.n=0,kt.pruef&&(f<kt.pruef*1.1&&!(v&&f<26)&&(kt.fest=!0),kt.pruef=0),f<(E?48:u||v?42:30)){if(kt.gut=0,++kt.schlecht>=(E||v&&f<22?1:u||v?2:3)&&kt.stufe<yt.length-1&&!kt.fest){let L=v?f<12?3:f<24?2:1:1;lp(Math.min(yt.length-1,kt.stufe+L)),kt.pruef=f}}else f>50?(kt.schlecht=0,++kt.gut>=(u?8:5)&&kt.stufe>0&&!kt.gesperrt[kt.stufe-1]&&(kt.fest=!1,lp(kt.stufe-1))):(kt.schlecht=0,kt.gut=0)}n.has("p")&&(xs=_(parseFloat(n.get("p"))||0,0,it),Ya=xs,Gc=an(xs));let cp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Kx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(cp&&xs===null){let l=mr.find(M=>M.ort===cp[1])||mr.find(M=>M.ort===Kx[cp[1]]);l&&l.von>0&&(m0((l.von+l.bis)/2,!0),b0(),Td=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:qn,pp:gr,t3:x0,ppMax:it,pS:Ze,ort:R1(Math.max(0,gr)),tau:Sd(Math.max(0,qn)),front:Ke.uFront.value,leicht:u,abstand:Md,ton:hn.zustand(),pegel:hn.pegel(),voraus:hn.voraus?hn.voraus():null,tonAn:hn.laeuft(),leiser:hn.leiser(),neigung:Xs+qc,sEin:_n,funke:[Fi.x,Fi.y,Fi.z],punktOk:Tx}},wolke:function(){return Nt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return $i.map(l=>[+Nt[l].vz.toFixed(2),+(Nt[l].g-Nt[l].reise).toFixed(3),+Nt[l].t.toFixed(2),Math.round(Nt[l].sx),Math.round(Nt[l].sy),Nt[l].zeigen?1:0,+Nt[l].lbl.toFixed(2),+(Nt[l].nah||0).toFixed(2),(Nt[l].spruch||"").replace(/<[^>]+>/g,""),+(Nt[l].bew||0).toFixed(2),Nt[l].schweif])},wolkeStand:function(){return{g:(Oc(Math.max(0,qn))-he)/(Ce-he),geburt:Se(Math.max(0,qn)),wunschLetzt:Ul,wunschAb:Nd,zeit:Yt,roh:V1(Math.max(0,qn)),dehnF:$s.f}},roh:function(l){return V1(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Oo.toFixed(2)};return $i.forEach(M=>{let E=Nt[M];if(E.zeigen){l.zeigen++;return}if(E.t>0){l.fliegt++;return}if(E.sperre>Yt){l.sperre++;return}if(!(E.g-E.reise-kd>.035)){l.baldLos++;return}if(!Xd(E,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return $i.forEach(M=>{let E=Nt[M],f=E.schild;if(!f||!f.da)return;let L=+f.el.style.opacity;if(!(L>.05))return;let q=f.el.getBoundingClientRect();l.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(q.left),y0:Math.round(q.top),x1:Math.round(q.right),y1:Math.round(q.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(ns),funke:[Math.round(Pr),Math.round(ba)],tempo:+Oo.toFixed(3),g:+kd.toFixed(3),winkel:+$1.toFixed(3),punkte:Nt.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Ho.toFixed(3),kEng:+ir.toFixed(3),koll:+Cs.toFixed(3),rRing:+T0.toFixed(3),ring:Ri.visible,front:+Ke.uFront.value.toFixed(3),sZuend:Ge,zuendZeit:Ks,strahl:fr.visible,eingemuendet:+gg.toFixed(2),funke:[El.visible,+El.material.uniforms.uStark.value.toFixed(3),+El.scale.x.toFixed(4)],zufluesse:pa.map(l=>[+Be(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:fr.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:qn>=Me,umweltGedreht:wl.b.visible?+wl.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=yt[kt.stufe];return{stufe:kt.stufe,von:yt.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(kt.bps),wechsel:kt.wechsel,gesperrt:Object.keys(kt.gesperrt).join(",")}},stufe:function(l){return lp(_(l|0,0,yt.length-1)),yt[kt.stufe]},szene:Bt,oeffne:D1,zu:v0,klang:hn,schild:Yc,schilder:zl,kamera:mt,zeiger:function(l,M){Ka=l,Ja=M,Qa=!0,Pd=!0,U1+=.05},setze:function(l,M){if(l===null){xs=null,b0();return}xs=_(+l||0,0,it),Ya=xs,Gc=an(xs),M&&(gr=xs,qn=Gc,Wc=xs)}},(function(){let M=[],E=[],f=null,L=!1,q=function(J){try{i.style.setProperty("--lw-lade",J.toFixed(3)),i.classList.add("lw-lade-js");let Y=document.querySelector(".lw-lade b");Y&&(Y.textContent=Math.round(J*100)+" %")}catch{}},Z=function(){if(!L){L=!0;try{j.setRenderTarget(f),j.render(Bt,mt)}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J)}try{j.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(J){J.visible=!1}),E.forEach(function(J){J.frustumCulled=!0}),q(1),requestAnimationFrame(op)}};try{if(Bt.traverse(function(J){J.visible||(M.push(J),J.visible=!0),J.frustumCulled&&(E.push(J),J.frustumCulled=!1)}),f=new Li(32,32,{type:Wi}),q(.3),j.compileAsync&&j.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){j.setRenderTarget(f);let J=j.compileAsync(Bt,mt);j.setRenderTarget(null);let Y=function(){clearInterval(me),Z()},me=setInterval(function(){let ue=j.info.programs||[],pe=0;ue.forEach(function(ze){(!ze.isReady||ze.isReady())&&pe++}),q(.3+.65*(ue.length?pe/ue.length:1)),pe>=ue.length&&Y()},120);J.then(Y,Y),setTimeout(Y,4e4)}else Z()}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J),Z()}})()})();})();
